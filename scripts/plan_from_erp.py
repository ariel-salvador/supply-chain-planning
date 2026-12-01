"""Re-plan from the ERP's position and add the forward plan to the dashboard marts (ADR 0024).

    .venv/bin/python scripts/plan_from_erp.py              # after `make dashboard-extract`
    .venv/bin/python scripts/plan_from_erp.py --source demo

Reads the extracted marts (read-only data from the ERP), builds the planning position,
runs the engine from it, and writes the plan back into the same marts folder (CSV and
DuckDB tables), so the dashboard reads ERP actuals and the forward plan side by side:

- start: the Monday after the last week of actuals;
- demand: the ERP's demand plan (``fact_forecast_plan``), weekly, through next year;
  open customer orders by promised week (firm demand inside the demand time fence);
- stock: on hand per product in internal locations (``fact_stock``);
- receipts: open purchase-order lines by promised week (overdue ones in week 1); fermented
  broth on hand is work in process, so it becomes a firm powder receipt in week 1 at the
  cited yield (it is what the next downstream run turns into powder).

Tables written: ``plan_sop`` (monthly), ``plan_mps`` (weekly, with zone and ATP),
``plan_rccp`` (weekly load vs capacity, before and after leveling), ``plan_mrp`` (item x
week x row), ``plan_messages`` (planner exceptions), ``plan_scenarios`` (monthly S&OP per
scenario) and ``plan_meta``.

Scenarios (same position, one change each): the ERP plan; plus the open new-business
pipeline weighted by stage; plus every open deal; one more fermenter. An open deal adds its
annual volume / 52 per week from the week after its expected close.
"""
from __future__ import annotations

import argparse
import datetime as dt
import sys
from pathlib import Path
from typing import Dict, Optional, Sequence

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from ppsim.config import load_config  # noqa: E402
from ppsim.mrp import to_long  # noqa: E402
from ppsim.pipeline import run  # noqa: E402
from dataclasses import replace  # noqa: E402

from ppsim.state import PlanState, months_through_next_year  # noqa: E402

MARTS = ROOT / "outputs" / "marts"
CONFIG = ROOT / "products" / "blg_whey_protein.yaml"


def week_index(dates: pd.Series, start: pd.Timestamp) -> pd.Series:
    """Week bucket of each date relative to the plan start (Monday); overdue -> 0."""
    monday = pd.to_datetime(dates).dt.normalize() - pd.to_timedelta(pd.to_datetime(dates).dt.weekday, unit="D")
    return ((monday - start).dt.days // 7).clip(lower=0).astype(int)


def build_state(tables: Dict[str, pd.DataFrame], cfg) -> PlanState:
    """The planning position from the marts. Pure (tested)."""
    fc = tables["fact_forecast"]
    start = pd.Timestamp(fc.loc[fc["horizon"] == "history", "week"].max()) + pd.Timedelta(days=7)
    plan = tables["fact_forecast_plan"]
    weekly = plan.groupby("week")["qty_kg"].sum().sort_index()
    forecast = weekly[weekly.index >= start].to_numpy()

    sales = tables["fact_sales"]
    open_so = sales[sales["date_delivered"].isna()]
    orders = open_so.groupby(week_index(open_so["date_promised"], start))["qty_ordered"].sum().to_dict()

    stock = tables["fact_stock"]
    stock = stock[stock["location_name"].str.startswith("WH/")]
    on_hand = stock.groupby("product_code")["quantity"].sum().to_dict()

    receipts: Dict[str, Dict[int, float]] = {}
    po = tables["fact_purchases"]
    po = po.assign(open_qty=po["qty_ordered"] - po["qty_received"].fillna(0))
    po = po[po["open_qty"] > 1e-6]
    for (item, t), q in po.groupby(["product_code", week_index(po["date_planned"], start)])["open_qty"].sum().items():
        receipts.setdefault(item, {})[int(t)] = receipts.get(item, {}).get(int(t), 0.0) + float(q)

    # fermented broth waiting for downstream: a firm powder receipt in week 1
    root = cfg.demand.item
    ferm = [b.component for b in cfg.bom if b.parent == root and cfg.items[b.component].type == "intermediate"]
    for f in ferm:
        wip = float(on_hand.pop(f, 0.0))
        if wip > 0:
            per = next(b.qty_per for b in cfg.bom if b.parent == root and b.component == f)
            receipts.setdefault(root, {})[0] = receipts.get(root, {}).get(0, 0.0) + wip / per
    return PlanState(start=start.strftime("%Y-%m-%d"), forecast=forecast, orders={int(k): float(v) for k, v in orders.items()},
                     on_hand={k: float(v) for k, v in on_hand.items()}, receipts=receipts,
                     sop_months=months_through_next_year(start.strftime("%Y-%m-%d")))


def pipeline_weekly(pipeline: pd.DataFrame, start: pd.Timestamp, weeks: int, weighted: bool) -> np.ndarray:
    """Weekly kg the open new-business pipeline would add from ``start``. Pure (tested)."""
    out = np.zeros(weeks)
    if pipeline is None or pipeline.empty:
        return out
    deals = pipeline[(pipeline["status"] == "open") & pipeline["kind"].str.startswith("New business")]
    for r in deals.itertuples():
        kg = (r.weighted_kg if weighted else r.expected_kg) / 52.0
        first = int((pd.Timestamp(r.date_deadline).normalize() - start).days // 7) + 1
        out[max(first, 0):] += kg
    return out


def scenarios(cfg, state: PlanState, pipeline: Optional[pd.DataFrame]) -> pd.DataFrame:
    """Monthly S&OP for each scenario (one change each against the ERP plan)."""
    start = pd.Timestamp(state.start)
    n = len(state.forecast)
    res_units = {k: r.units for k, r in cfg.resources.items()}
    one_more = replace(cfg, sop=replace(cfg.sop, capacity_per_week=cfg.sop.capacity_per_week * (sum(res_units.values()) + 1) / sum(res_units.values())),
                       resources={k: replace(r, units=r.units + 1) for k, r in cfg.resources.items()})
    runs = [
        ("ERP plan", cfg, state.forecast),
        ("+ weighted pipeline", cfg, state.forecast + pipeline_weekly(pipeline, start, n, True)),
        ("+ every open deal", cfg, state.forecast + pipeline_weekly(pipeline, start, n, False)),
        ("+1 fermenter, every open deal", one_more, state.forecast + pipeline_weekly(pipeline, start, n, False)),
    ]
    frames = []
    for order, (name, c, fc) in enumerate(runs):
        r = run(c, state=replace(state, forecast=fc), fetch_prices=False)
        df = r.sop.reset_index().rename(columns={"index": "month"})
        df["month"] = pd.to_datetime(df["month"].astype(str) + "-01")
        frames.append(df.assign(scenario=name, scenario_no=order + 1))
    return pd.concat(frames, ignore_index=True)


def monday(label: str) -> pd.Timestamp:
    return pd.Timestamp(str(label).split("/")[0])


def plan_tables(res, state: PlanState) -> Dict[str, pd.DataFrame]:
    cfg = res.cfg
    root = cfg.demand.item
    out: Dict[str, pd.DataFrame] = {}
    sop = res.sop.reset_index().rename(columns={"index": "month"})
    sop["month"] = pd.to_datetime(sop["month"].astype(str) + "-01")
    out["plan_sop"] = sop

    t = res.mps.table.T
    t.index = [monday(c) for c in t.index]
    t = t.rename_axis("week").reset_index()
    t["zone"] = res.mps.zones
    t["safety_stock"] = cfg.items[root].planning.safety_stock
    t["capacity"] = cfg.sop.capacity_per_week
    out["plan_mps"] = t

    frames = []
    for name, df in (("before leveling", res.rccp_before), ("plan", res.rccp)):
        if df is not None:
            frames.append(df.assign(version=name, week=[monday(p) for p in df["period"]]).drop(columns=["period"]))
    out["plan_rccp"] = pd.concat(frames, ignore_index=True)

    m = to_long(res.mrp)
    m["week"] = [monday(p) for p in m["period"]]
    out["plan_mrp"] = m.drop(columns=["period"])

    msgs = [{"kind": "warning", "message": w} for w in res.warnings]
    msgs += [{"kind": "capacity leveling", "message": w} for w in res.rccp_moves]
    out["plan_messages"] = pd.DataFrame(msgs, columns=["kind", "message"])

    out["plan_meta"] = pd.DataFrame([{
        "plan_start": pd.Timestamp(state.start), "sop_months": state.sop_months, "mps_weeks": cfg.horizon,
        "demand_time_fence": res.mps.dtf, "planning_time_fence": res.mps.ptf,
        "planned_at_utc": dt.datetime.now(dt.timezone.utc).replace(tzinfo=None, microsecond=0),
        "source": "engine run from the ERP position (mock plan)",
    }])
    return out


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", choices=("live", "demo"), default="live")
    args = ap.parse_args(argv)
    import duckdb

    folder = MARTS / ("pps_live" if args.source == "live" else "pps_demo")
    db = folder / "pps.duckdb"
    if not db.exists():
        raise SystemExit(f"{db} not found: run `make dashboard-extract` first")
    names = ["fact_forecast", "fact_forecast_plan", "fact_sales", "fact_stock", "fact_purchases", "fact_pipeline"]
    with duckdb.connect(str(db), read_only=True) as con:
        have = set(con.execute("select table_name from information_schema.tables").df()["table_name"])
        missing = [n for n in names if n not in have]
        if missing:
            raise SystemExit(f"marts lack {missing}: the forward plan needs the live extract with the ERP demand plan")
        tables = {n: con.execute(f"select * from {n}").df() for n in names}

    cfg = load_config(CONFIG)
    state = build_state(tables, cfg)
    res = run(cfg, state=state, offline=True)
    out = plan_tables(res, state)
    out["plan_scenarios"] = scenarios(cfg, state, tables.get("fact_pipeline"))
    with duckdb.connect(str(db)) as con:
        for name, df in out.items():
            df.to_csv(folder / f"{name}.csv", index=False)
            con.register("df", df)
            con.execute(f"create or replace table {name} as select * from df")
            con.unregister("df")
    print(f"planned from {state.start}: {state.sop_months} months S&OP, {cfg.horizon} weeks MPS -> "
          f"{folder.relative_to(ROOT)} ({', '.join(f'{k} {len(v)}' for k, v in out.items())})")
    for w in res.warnings:
        print(f"  {w}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
