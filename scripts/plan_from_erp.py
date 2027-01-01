"""Re-plan from the ERP's position and add the forward plan to the dashboard marts (ADR 0024).

    .venv/bin/python scripts/plan_from_erp.py              # after `make dashboard-extract`
    .venv/bin/python scripts/plan_from_erp.py --source demo

Reads the extracted marts (read-only data from the ERP), builds the planning position,
runs the engine from it, and writes the plan back into the same marts folder (CSV and
DuckDB tables), so the dashboard reads ERP actuals and the forward plan side by side:

- start: the ERP clock (``dim_clock``, moved by the weekly roll-forward, ADR 0030), else the
  Monday after the last week of actuals;
- demand: the ERP's demand plan (``fact_forecast_plan``), weekly, through next year;
  open customer orders by promised week (firm demand inside the demand time fence);
- stock: on hand per product in internal locations (``fact_stock``);
- receipts: the ERP's pending inbound moves by expected week (overdue ones in week 1); fermented
  broth on hand is work in process, so it becomes a firm powder receipt in week 1 at the
  cited yield (it is what the next downstream run turns into powder);
- production orders: firm and running orders are scheduled receipts in the week after they
  finish, and what they still need is set aside from stock first (ADR 0030); drafts are
  planned orders and are planned again.

Tables written: ``plan_sop`` (monthly), ``plan_mps`` (weekly, with zone and ATP; the family),
``plan_mps_sku`` (the same by SKU, ADR 0026),
``plan_rccp`` (weekly load vs capacity, before and after leveling), ``plan_mrp`` (item x
week x row), ``plan_messages`` (planner exceptions), ``plan_scenarios`` (monthly S&OP per
scenario), ``plan_material_projection`` and ``plan_material_actions`` (the buyer's view:
each purchased material projected from stock and open orders against its kanban reorder
level, with an order-by date) and ``plan_meta``.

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
from ppsim.registry import load_registry  # noqa: E402
from dataclasses import replace  # noqa: E402

from ppsim.state import PlanState, months_through_next_year  # noqa: E402

MARTS = ROOT / "outputs" / "marts"
CONFIG = ROOT / "products" / "blg_whey_protein.yaml"
QA_HOLD = "Quality Hold"       # stock location for lots waiting on QA release (ADR 0029)
MIN_BUILD = 1.0                # kg: planning arithmetic leaves fractions of a gram; not a build


def week_index(dates: pd.Series, start: pd.Timestamp) -> pd.Series:
    """Week bucket of each date relative to the plan start (Monday); overdue -> 0."""
    monday = pd.to_datetime(dates).dt.normalize() - pd.to_timedelta(pd.to_datetime(dates).dt.weekday, unit="D")
    return ((monday - start).dt.days // 7).clip(lower=0).astype(int)


REG = load_registry(Path(__file__).resolve().parents[1] / "knowledge" / "assumptions.csv")
POOLED_SS = REG["mock_pwd_safety_stock"].value if "mock_pwd_safety_stock" in REG else None   # one-stock baseline [mock]


def held_stock(stock: pd.DataFrame) -> Dict[str, float]:
    """Quantity per product on quality hold (ADR 0029). Pure (tested)."""
    held = stock[stock["location_name"].str.startswith("WH/") & stock["location_name"].str.endswith(QA_HOLD)]
    return {k: float(v) for k, v in held.groupby("product_code")["quantity"].sum().items()}


def open_receipts(tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Receipts still to come: the ERP's pending inbound moves, with the PO's vendor. Pure (tested).

    Ordered minus received on a PO line is not supply: a line short-shipped and closed
    without a backorder has nothing pending (ADR 0028). Columns: order_ref, product_code,
    open_qty, date_planned, vendor_name.
    """
    r = tables["fact_open_receipts"]
    cols = ["order_ref", "product_code", "open_qty", "date_planned", "vendor_name"]
    if r is None or r.empty:
        return pd.DataFrame(columns=cols)
    vendor = tables["fact_purchases"].drop_duplicates("order_ref").set_index("order_ref")["vendor_name"]
    out = r.rename(columns={"qty": "open_qty", "date_expected": "date_planned"})
    out = out.assign(vendor_name=out["order_ref"].map(vendor).fillna(""))
    return out[out["open_qty"] > 1e-6][cols].reset_index(drop=True)


FIRM_STATES = ("confirmed", "progress", "to_close")     # released production orders (ADR 0030)


def firm_orders(production: Optional[pd.DataFrame]) -> pd.DataFrame:
    """Production orders released to the floor: firm or running. Drafts are planned orders,
    which the plan regenerates every run, so they are not read back."""
    if production is None or production.empty:
        return pd.DataFrame(columns=["mo_id", "mo_ref", "product_code", "product_qty", "date_start", "date_finished", "state"])
    return production[production["state"].isin(FIRM_STATES)].copy()


def scheduled_drafts(production: Optional[pd.DataFrame]) -> pd.DataFrame:
    """Planned production orders the schedule writer put in the ERP (ADR 0029): drafts keyed
    ``sched:``. Not supply (the plan regenerates them), but they are the orders on the
    schedule, so clear to build checks them by number. Pure (tested)."""
    if production is None or production.empty or "plan_key" not in production:
        return pd.DataFrame(columns=["mo_id", "mo_ref", "product_code", "product_qty", "date_start", "state"])
    key = production["plan_key"].fillna("").astype(str)
    return production[(production["state"] == "draft") & key.str.startswith("sched:")].copy()


def receipt_week(finish: pd.Series, start: pd.Timestamp) -> pd.Series:
    """Week bucket a production order's output can be used in. Pure (tested).

    The engine's convention: a receipt in bucket t serves bucket t from its first day, so
    output finished during a week counts from the next one. A batch done by Monday night
    still serves that week. Overdue orders land in week 0.
    """
    x = (pd.to_datetime(finish) - start - pd.Timedelta(days=1)) / pd.Timedelta(days=7)
    return (np.floor(x) + 1).clip(lower=0).astype(int)


def mo_supply(production: Optional[pd.DataFrame], comps: Optional[pd.DataFrame], start: pd.Timestamp,
              cfg) -> tuple:
    """Firm production orders as scheduled receipts, and the inputs they still need (ADR 0030). Pure (tested).

    Returns ({item: {week: qty}} receipts, {item: {week: qty}} needs). A need sits in the
    week the order starts (overdue: week 0). Utilities are metered, not stocked: left out.
    """
    firm = firm_orders(production)
    rec: Dict[str, Dict[int, float]] = {}
    if firm.empty:
        return rec, {}
    for (item, t), q in firm.groupby([firm["product_code"], receipt_week(firm["date_finished"], start)])["product_qty"].sum().items():
        # Odoo keeps quantities to 4 decimals, so batches split from a planned quantity add up a
        # hair short; round up to 10 g so the gap can't call for another whole batch
        q = np.ceil(float(q) * 100 - 1e-6) / 100
        rec.setdefault(item, {})[int(t)] = rec.get(item, {}).get(int(t), 0.0) + float(q)
    needs: Dict[str, Dict[int, float]] = {}
    if comps is not None and len(comps):
        c = comps[comps["mo_id"].isin(firm["mo_id"])]
        when = c["mo_id"].map(firm.set_index("mo_id")["date_start"])
        for (item, t), q in c.groupby([c["product_code"], week_index(when, start)])["qty_required"].sum().items():
            it = cfg.items.get(item)
            if it is None or it.category == "utility" or q <= 1e-9:
                continue
            needs.setdefault(item, {})[int(t)] = needs.get(item, {}).get(int(t), 0.0) + float(q)
    return rec, needs


def allocate(on_hand: Dict[str, float], receipts: Dict[str, Dict[int, float]],
             needs: Dict[str, Dict[int, float]]) -> tuple:
    """Set aside what firm orders still need. Pure (tested).

    Each need, earliest first, takes stock on hand, then receipts due by its week, then later
    receipts (it waits for them); anything left is a shortage now (negative stock, so the
    plan orders it). Returns (on_hand, receipts) after allocation.
    """
    on = dict(on_hand)
    rec = {k: dict(v) for k, v in receipts.items()}
    for item, by_t in needs.items():
        for t in sorted(by_t):
            q = by_t[t]
            take = min(max(on.get(item, 0.0), 0.0), q)
            on[item] = on.get(item, 0.0) - take
            q -= take
            for tr in sorted(rec.get(item, {}), key=lambda w: (w > t, w)):     # due by t first, then later
                if q <= 1e-9:
                    break
                take = min(rec[item][tr], q)
                rec[item][tr] -= take
                q -= take
            if q > 1e-9:
                on[item] = on.get(item, 0.0) - q
    rec = {k: {t: q for t, q in v.items() if q > 1e-9} for k, v in rec.items()}
    return on, {k: v for k, v in rec.items() if v}


def free_stock(stock: pd.DataFrame) -> Dict[str, float]:
    """On hand per product in the warehouse, less lots on QA hold. Pure."""
    stock = stock[stock["location_name"].str.startswith("WH/")]
    return stock[~stock["location_name"].str.endswith(QA_HOLD)].groupby("product_code")["quantity"].sum().to_dict()


def plan_start(tables: Dict[str, pd.DataFrame]) -> pd.Timestamp:
    """The Monday the plan starts: the ERP clock when the marts carry one (ADR 0030), else
    the Monday after the last week of actuals."""
    clock = tables.get("dim_clock")
    if clock is not None and len(clock):
        return pd.Timestamp(clock["as_of"].iloc[0]).normalize()
    fc = tables["fact_forecast"]
    return pd.Timestamp(fc.loc[fc["horizon"] == "history", "week"].max()) + pd.Timedelta(days=7)


def build_state(tables: Dict[str, pd.DataFrame], cfg) -> PlanState:
    """The planning position from the marts. Pure (tested)."""
    start = plan_start(tables)
    plan = tables["fact_forecast_plan"]
    weekly = plan.groupby("week")["qty_kg"].sum().sort_index()
    forecast = weekly[weekly.index >= start].to_numpy()

    sales = tables["fact_sales"]
    open_so = sales[sales["date_delivered"].isna()]
    wk = week_index(open_so["date_promised"], start)
    orders = open_so.groupby(wk)["qty_ordered"].sum().to_dict()
    orders_by_sku: Dict[str, Dict[int, float]] = {}        # by SKU (ADR 0026)
    if "product_code" in open_so:
        for (sku, t), q in open_so.groupby([open_so["product_code"], wk])["qty_ordered"].sum().items():
            orders_by_sku.setdefault(sku, {})[int(t)] = float(q)

    stock = tables["fact_stock"]
    held = held_stock(stock[stock["location_name"].str.startswith("WH/")])   # waiting for QA release (ADR 0029)
    on_hand = free_stock(stock)

    receipts: Dict[str, Dict[int, float]] = {k: {0: q} for k, q in held.items()}   # released this week
    po = open_receipts(tables)
    for (item, t), q in po.groupby(["product_code", week_index(po["date_planned"], start)])["open_qty"].sum().items():
        receipts.setdefault(item, {})[int(t)] = receipts.get(item, {}).get(int(t), 0.0) + float(q)

    # firm and running production orders are scheduled receipts; what they still need is set
    # aside from stock and receipts first (ADR 0030)
    mo_rec, needs = mo_supply(tables.get("fact_production"), tables.get("fact_mo_components"), start, cfg)
    for item, by_t in mo_rec.items():
        for t, q in by_t.items():
            receipts.setdefault(item, {})[t] = receipts.get(item, {}).get(t, 0.0) + q
    on_hand, receipts = allocate(on_hand, receipts, needs)
    firm = firm_orders(tables.get("fact_production"))
    firm_starts: Dict[str, Dict[int, float]] = {}           # their capacity is taken (ADR 0030)
    if len(firm):
        for (item, t), q in firm.groupby([firm["product_code"], week_index(firm["date_start"], start)])["product_qty"].sum().items():
            firm_starts.setdefault(item, {})[int(t)] = float(q)

    # fermented broth waiting for downstream: a firm powder receipt in week 1, packed into the
    # SKUs by mix (ADR 0026)
    root = cfg.demand.item
    ferm = [b.component for b in cfg.bom if b.parent == root and cfg.items[b.component].type == "intermediate"]
    for f in ferm:
        wip = float(on_hand.pop(f, 0.0))
        if wip > 0:
            per = next(b.qty_per for b in cfg.bom if b.parent == root and b.component == f)
            for sku, share in cfg.demand.skus().items():
                receipts.setdefault(sku, {})[0] = receipts.get(sku, {}).get(0, 0.0) + wip / per * share
    return PlanState(start=start.strftime("%Y-%m-%d"), forecast=forecast, orders={int(k): float(v) for k, v in orders.items()},
                     orders_by_sku=orders_by_sku, firm_starts=firm_starts,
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


def material_actions(weeks: Sequence[pd.Timestamp], gross: Dict[str, np.ndarray], receipts: Dict[str, np.ndarray],
                     on_hand: Dict[str, float], levels: Dict[str, tuple], lead: Dict[str, int],
                     supplier: Dict[str, str], lot=None) -> tuple:
    """Kanban view of each purchased material over the plan (ADR 0024). Pure (tested).

    Projected stock with no new orders = on hand + open receipts - planned requirements.
    The kanban says order when stock reaches its min (the min already covers lead-time
    usage plus safety stock), up to its max; and no later than the supplier's lead time
    before stock would run out (batch usage can take stock from above the min to empty in
    one week). If it runs out before an order placed now could arrive, expedite.
    Returns (weekly projection rows, one action row per material).
    """
    rows, acts = [], []
    for item in sorted(gross):
        mn, mx = levels.get(item, (0.0, 0.0))
        proj = on_hand.get(item, 0.0) + np.cumsum(receipts.get(item, np.zeros(len(weeks))) - gross[item])
        rows += [{"item": item, "week": w, "projected_on_hand": float(v), "kanban_min": mn, "kanban_max": mx}
                 for w, v in zip(weeks, proj)]
        below = [t for t, v in enumerate(proj) if v < mn - 1e-9]
        short = [t for t, v in enumerate(proj) if v < -1e-9]
        L = int(lead.get(item, 1))
        t_order = below[0] if below else None
        t_short = short[0] if short else None
        if t_short is not None:                     # an order must also land before stock runs out
            latest = max(t_short - L, 0)
            t_order = latest if t_order is None else min(t_order, latest)
        if on_hand.get(item, 0.0) < mn - 1e-9:
            t_order = 0
        qty = 0.0
        if t_order is not None:
            qty = max(mx - float(proj[t_order]), 0.0)
            qty = lot(item, qty) if lot else qty
        if t_short is not None and t_short < L:
            status, action = "Expedite", f"Runs out in week {t_short + 1}, inside the {L}-week lead time: expedite or buy from the runner-up"
        elif t_order is not None and t_order == 0:
            status, action = "Order now", "At or below its reorder level: place the order this week"
        elif t_order is not None and t_order < 4:
            status, action = "Order soon", f"Reaches its reorder level in {t_order} week(s)"
        else:
            status, action = "Covered", "Stock and open orders cover the next four weeks"
        weekly_use = float(np.mean(gross[item][:13])) if len(gross[item]) else 0.0
        acts.append({"item": item, "status": status, "action": action, "supplier": supplier.get(item, ""),
                     "lead_time_weeks": L, "on_hand": on_hand.get(item, 0.0), "kanban_min": mn, "kanban_max": mx,
                     "order_by": weeks[t_order] if t_order is not None else pd.NaT,
                     "first_shortage": weeks[t_short] if t_short is not None else pd.NaT,
                     "suggested_qty": qty, "weeks_of_cover": on_hand.get(item, 0.0) / weekly_use if weekly_use else None})
    order = {"Expedite": 0, "Order now": 1, "Order soon": 2, "Covered": 3}
    actions = pd.DataFrame(acts)
    if not actions.empty:
        actions = actions.sort_values(by=["status", "item"], key=lambda c: c.map(order) if c.name == "status" else c)
    return pd.DataFrame(rows), actions.reset_index(drop=True)


CTB_WEEKS = 4          # clear-to-build horizon (ADR 0028)


STAGES = ("Raw Materials", "Work in Process", "Quality Hold", "Finished Goods", "MRO Spares")
STATUS = {"draft": "Planned", "confirmed": "Firm", "progress": "In progress", "to_close": "In progress"}
ERP_AVAIL = {"available": "Ready", "expected": "Expected", "late": "Late", "unavailable": "Not available"}


def inventory_by_stage(cfg, stock: pd.DataFrame, comps: pd.DataFrame, production: pd.DataFrame,
                       std: Dict[str, float]) -> pd.DataFrame:
    """Stock by stage at standard cost (ADR 0029). Pure (tested).

    Work in process is what running batches have been issued (Odoo keeps it in stock until
    the order is done, so it is taken out of the stage it sits in), plus fermented broth
    waiting for downstream. Lots on QA hold are their own stage. Spare membranes and filter
    cloths are MRO spares. Valued at the year's standard cost per unit.
    """
    stock = stock[stock["location_name"].str.startswith("WH/")]
    running = set(production.loc[production["state"].isin(["progress", "to_close"]), "mo_id"])
    c = comps[comps["mo_id"].isin(running) & comps["picked"].astype(bool)] if len(comps) else comps
    issued = c.groupby("product_code")["qty_issued_or_reserved"].sum().to_dict() if len(c) else {}
    rows = []
    for (item, held), q in stock.groupby(["product_code", stock["location_name"].str.endswith(QA_HOLD)])["quantity"].sum().items():
        it = cfg.items.get(item)
        if it is None or q <= 1e-9:
            continue
        if held:
            rows.append((item, "Quality Hold", q))
            continue
        wip = min(issued.get(item, 0.0), q)
        free = q - wip
        home = ("Work in Process" if it.type == "intermediate" else "Finished Goods" if it.type == "finished"
                else "MRO Spares" if it.category == "consumable" else "Raw Materials")
        rows += [(item, "Work in Process", wip), (item, home, free)]
    df = pd.DataFrame(rows, columns=["item", "stage", "qty"])
    df = df[df["qty"] > 1e-9].groupby(["stage", "item"], as_index=False)["qty"].sum()
    df["uom"] = [cfg.items[i].uom for i in df["item"]]
    df["std_cost"] = [std.get(i) for i in df["item"]]
    df["value_usd"] = df["qty"] * df["std_cost"].fillna(0.0)
    df["stage_order"] = [STAGES.index(s) + 1 for s in df["stage"]]
    return df.sort_values(["stage_order", "value_usd"], ascending=[True, False]).reset_index(drop=True)


def schedule_table(production: pd.DataFrame, ctb: pd.DataFrame) -> pd.DataFrame:
    """Open production orders with status, fermenter, the ERP's component status and the
    clear-to-build result for their order week (ADR 0029). Pure (tested)."""
    p = production[production["state"].isin(list(STATUS))].copy()
    if p.empty:
        return pd.DataFrame(columns=["mo_ref", "product_code", "status", "resource", "qty", "start", "finish",
                                     "erp_availability", "ctb_status", "limiting_part"])
    p["status"] = p["state"].map(STATUS)
    p["resource"] = p["origin"].str.extract(r"· (.+?) \[")[0]
    p["plan_week"] = pd.to_datetime(p["plan_key"].str.split(":").str[2])
    p["erp_availability"] = p["erp_availability"].map(ERP_AVAIL)
    by_mo = ctb[ctb["build"].isin(p["mo_ref"])] if "build" in ctb else ctb.iloc[:0]
    c = ctb.drop(by_mo.index).rename(columns={"product": "product_code", "need_date": "plan_week", "status": "ctb_status"})
    c["plan_week"] = pd.to_datetime(c["plan_week"])
    c = c.sort_values("ctb_status", ascending=False).drop_duplicates(["product_code", "plan_week"])   # Short first
    p = p.merge(c[["product_code", "plan_week", "ctb_status", "limiting_part"]], on=["product_code", "plan_week"], how="left")
    if len(by_mo):                                       # firm orders: their own check (ADR 0030)
        m = by_mo.set_index("build")
        hit = p["mo_ref"].isin(m.index)
        p.loc[hit, "ctb_status"] = p.loc[hit, "mo_ref"].map(m["status"])
        p.loc[hit, "limiting_part"] = p.loc[hit, "mo_ref"].map(m["limiting_part"])
    p["status_order"] = p["status"].map({"In progress": 1, "Firm": 2, "Planned": 3})
    out = p.rename(columns={"product_qty": "qty", "date_start": "start", "date_finished": "finish"})
    return out[["mo_ref", "product_code", "status", "status_order", "resource", "qty", "start", "finish", "plan_week",
                "erp_availability", "ctb_status", "limiting_part"]].sort_values(["start", "mo_ref"]).reset_index(drop=True)


def ctb_tables(cfg, state: PlanState, mrp: pd.DataFrame, receipts: pd.DataFrame, sales: pd.DataFrame,
               awards: pd.DataFrame, weeks: int = CTB_WEEKS,
               held: Optional[Dict[str, float]] = None, firm_mos: Optional[pd.DataFrame] = None,
               on_hand: Optional[Dict[str, float]] = None,
               draft_mos: Optional[pd.DataFrame] = None) -> Dict[str, pd.DataFrame]:
    """Clear to build for the production orders due to start in the next ``weeks`` (ADR 0028). Pure (tested).

    A build is a production order at its own level: a fermentation batch (needs the media)
    or a powder run by SKU (needs bags and membranes). Planned orders start in their MRP
    release week; firm orders (scheduled receipts) in week 1. Each build is checked against
    its own purchased, stocked parts, so a part is needed in the week it is really used.
    Supply is stock on hand plus receipts still to come (``open_receipts``); lots on QA hold
    (``held``) are taken out of the firm orders. Firm and running production orders in the
    ERP (``firm_mos``, ADR 0030) are builds of their own, named by order, needed when they
    start, checked against stock before anything is set aside (``on_hand``). Once the
    schedule is in the ERP (``draft_mos``), its planned orders replace the plan's weekly
    totals, so every build is an order on the schedule, checked by number. Sell price is the last
    3 months' average per SKU; a fermentation batch is valued at the powder it becomes.
    """
    from ppsim.ctb import Build, CTBInputs, OpenPO, clear_to_build, summary

    start = pd.Timestamp(state.start)
    made = [i for i, it in cfg.items.items() if it.type in ("finished", "intermediate")]
    stocked = {i for i, it in cfg.items.items() if it.type == "purchased" and it.category != "utility"}
    m = mrp[mrp["item"].isin(made) & (mrp["week"] < start + pd.Timedelta(weeks=weeks)) & (mrp["qty"] > 1e-6)]
    firm = m[(m["row"] == "scheduled_receipts") & (m["week"] == start)]
    planned = m[m["row"] == "planned_order_releases"]
    held = held or {}                    # week-1 receipts include lots on QA hold: not production
    builds = [Build(f"{r.item} {pd.Timestamp(r.week):%d %b} (firm)", r.item, float(r.qty) - held.get(r.item, 0.0),
                    pd.Timestamp(r.week), 0)
              for r in firm.itertuples() if r.qty - held.get(r.item, 0.0) > MIN_BUILD]
    horizon_end = start + pd.Timedelta(weeks=weeks)
    d = draft_mos[pd.to_datetime(draft_mos["date_start"]) < horizon_end] if draft_mos is not None and len(draft_mos) else None
    if d is not None and len(d):         # the written schedule: orders by number (ADR 0030)
        builds += [Build(r.mo_ref, r.product_code, float(r.product_qty),
                         max(start, pd.Timestamp(r.date_start).normalize()), 1) for r in d.itertuples()]
    else:
        builds += [Build(f"{r.item} {pd.Timestamp(r.week):%d %b}", r.item, float(r.qty), pd.Timestamp(r.week), 1)
                   for r in planned.itertuples() if r.qty > MIN_BUILD]
    if firm_mos is not None and len(firm_mos):
        f = firm_mos[pd.to_datetime(firm_mos["date_start"]) < horizon_end]
        builds += [Build(r.mo_ref, r.product_code, float(r.product_qty),
                         max(start, pd.Timestamp(r.date_start).normalize()), 0) for r in f.itertuples()]
    per_unit: Dict[str, Dict[str, float]] = {}
    for line in cfg.bom:
        if line.parent in made and line.component in stocked:
            per_unit.setdefault(line.parent, {})[line.component] = per_unit.get(line.parent, {}).get(line.component, 0.0) + line.qty_per
    po = receipts
    pos = [OpenPO(r.order_ref, r.product_code, float(r.open_qty), pd.Timestamp(r.date_planned).normalize(),
                  r.vendor_name) for r in po.itertuples()]
    s = sales.assign(date_order=pd.to_datetime(sales["date_order"]))
    s = s[s["date_order"] >= start - pd.DateOffset(months=3)]
    price = ((s["qty_ordered"] * s["price_unit"]).groupby(s["product_code"]).sum()
             / s.groupby("product_code")["qty_ordered"].sum()).to_dict()
    mix = cfg.demand.skus()
    for f in made:                                   # a broth batch is worth the powder it makes
        if f not in price:
            per = {l.parent: l.qty_per for l in cfg.bom if l.component == f and l.parent in mix}
            if per:
                price[f] = sum(mix[k] * price.get(k, 0.0) / per[k] for k in per) / sum(mix[k] for k in per)
    n_sup = {i: sum(1 for sp in cfg.suppliers.values() if i in sp.supplies) for i in stocked}
    aw = awards if awards is not None else pd.DataFrame()
    inp = CTBInputs(builds=builds, per_unit=per_unit, on_hand=state.on_hand if on_hand is None else on_hand, pos=pos, price=price,
                    suppliers=n_sup, description={i: cfg.items[i].name for i in stocked},
                    supplier_name={i: aw.loc[i, "awarded_name"] for i in stocked if i in aw.index},
                    lead_time_days={i: 7 * int(aw.loc[i, "awarded_lead_time_weeks"]) for i in stocked if i in aw.index},
                    as_of=start)
    b, sh = clear_to_build(inp)
    b["uom"] = [cfg.items[p].uom for p in b["product"]]
    b["stage"] = ["Fermentation" if cfg.items[p].type == "intermediate" else "Powder" for p in b["product"]]
    sh["uom"] = [cfg.items[p].uom for p in sh["part"]]
    tiles = pd.DataFrame([{**summary(b, sh), "weeks": weeks, "as_of": start}])
    return {"plan_ctb_builds": b, "plan_ctb_shortages": sh, "plan_ctb_summary": tiles}


def monday(label: str) -> pd.Timestamp:
    return pd.Timestamp(str(label).split("/")[0])


def stat_forecast_backtest(tables: Dict[str, pd.DataFrame]) -> pd.DataFrame:
    """Monthly customer orders (by promised date, whole history months, as demand_monthly)
    and the statistical forecast's rolling backtest at lags 1-3."""
    from ppsim.forecasting import backtest

    fc = tables["fact_forecast"]
    hist = pd.to_datetime(fc.loc[fc["horizon"] == "history", "week"])
    first, last = hist.min(), hist.max()
    s = tables["fact_sales"].copy()
    s["date_promised"] = pd.to_datetime(s["date_promised"])
    s = s[s["date_promised"] < last + pd.Timedelta(days=7)]
    monthly = s.groupby(s["date_promised"].dt.to_period("M"))["qty_ordered"].sum()
    monthly = monthly[(monthly.index >= first.to_period("M")) & (monthly.index < last.to_period("M"))]
    bt = backtest(monthly.sort_index())
    for col in ("origin", "month"):
        bt[col] = bt[col].dt.to_timestamp()
    return bt.rename(columns={"forecast": "stat_forecast_kg", "actual": "ordered_kg"})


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
    t["safety_stock"] = sum(cfg.items[k].planning.safety_stock for k in cfg.demand.skus())   # the family
    t["capacity"] = cfg.sop.capacity_per_week
    out["plan_mps"] = t
    frames = []                                       # by SKU: the planning-bill split (ADR 0026)
    for sku, m in (res.mps_by_sku or {}).items():
        u = m.table.T
        u.index = [monday(c) for c in u.index]
        u = u.rename_axis("week").reset_index()
        frames.append(u.assign(sku=sku, zone=m.zones, safety_stock=cfg.items[sku].planning.safety_stock))
    if frames:
        out["plan_mps_sku"] = pd.concat(frames, ignore_index=True)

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
        # risk pooling (ADR 0026): safety stock held across the family's SKU stocks vs the
        # single pooled stock that gave the same service before the split
        "sku_safety_stock_kg": sum(cfg.items[s].planning.safety_stock for s in cfg.demand.skus()),
        "pooled_safety_stock_kg": POOLED_SS,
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
    names = ["fact_forecast", "fact_forecast_plan", "fact_sales", "fact_stock", "fact_purchases", "fact_pipeline",
             "fact_reorder", "fact_open_receipts", "fact_production", "dim_standard_cost"]
    with duckdb.connect(str(db), read_only=True) as con:
        have = set(con.execute("select table_name from information_schema.tables").df()["table_name"])
        missing = [n for n in names if n not in have]
        if missing:
            raise SystemExit(f"marts lack {missing}: the forward plan needs the live extract with the ERP demand plan")
        tables = {n: con.execute(f"select * from {n}").df() for n in names}
        for opt in ("fact_mo_components", "dim_clock"):          # optional: older extracts lack them
            if opt in have:
                tables[opt] = con.execute(f"select * from {opt}").df()

    cfg = load_config(CONFIG)
    state = build_state(tables, cfg)
    res = run(cfg, state=state, offline=True)
    out = plan_tables(res, state)
    out["plan_scenarios"] = scenarios(cfg, state, tables.get("fact_pipeline"))
    out["forecast_backtest"] = stat_forecast_backtest(tables)

    # the buyer's view: purchased, stocked materials against their ERP kanban levels
    from ppsim import sourcing as src
    labels = list(res.mrp[cfg.demand.item].table.columns)
    weeks = [monday(c) for c in labels]
    bought = [i for i in res.mrp if cfg.items[i].type == "purchased" and cfg.items[i].category != "utility"]
    gross = {i: res.mrp[i].table.loc["gross_requirements"].to_numpy(dtype=float) for i in bought}
    rcpt = {i: res.mrp[i].table.loc["scheduled_receipts"].to_numpy(dtype=float) for i in bought}
    reo = tables["fact_reorder"].set_index("product_code")
    levels = {i: (float(reo.loc[i, "product_min_qty"]), float(reo.loc[i, "product_max_qty"])) for i in bought if i in reo.index}
    aw = res.awards if res.awards is not None else pd.DataFrame()
    proj, acts = material_actions(weeks, gross, rcpt, state.on_hand, levels,
                                  {i: aw.loc[i, "awarded_lead_time_weeks"] for i in bought if i in aw.index},
                                  {i: aw.loc[i, "awarded_name"] for i in bought if i in aw.index},
                                  lot=lambda i, q: src.buyable(cfg, i, q))
    acts["uom"] = [cfg.items[i].uom for i in acts["item"]]
    out["plan_material_projection"], out["plan_material_actions"] = proj, acts
    firm = firm_orders(tables["fact_production"])
    mo_rec, _ = mo_supply(tables["fact_production"], tables.get("fact_mo_components"), pd.Timestamp(state.start), cfg)
    backed = held_stock(tables["fact_stock"])           # week-1 receipts that are not a new build
    for item, by_t in mo_rec.items():
        backed[item] = backed.get(item, 0.0) + by_t.get(0, 0.0)
    out.update(ctb_tables(cfg, state, out["plan_mrp"], open_receipts(tables), tables["fact_sales"], aw,
                          held=backed, firm_mos=firm, on_hand=free_stock(tables["fact_stock"]),
                          draft_mos=scheduled_drafts(tables.get("fact_production"))))
    if "fact_mo_components" in tables:                           # ADR 0029
        std = tables["dim_standard_cost"]
        std = std[std["year"] == std["year"].max()].set_index("item")["std_usd_per_uom"].to_dict()
        out["plan_inventory_stage"] = inventory_by_stage(cfg, tables["fact_stock"], tables["fact_mo_components"],
                                                         tables["fact_production"], std)
        out["plan_schedule"] = schedule_table(tables["fact_production"], out["plan_ctb_builds"])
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
