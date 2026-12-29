"""Write the production schedule and quality hold into pps_live (ADR 0029).

    make odoo-backup                                    # first
    .venv/bin/python scripts/odoo_schedule.py --dry-run # print what would be written
    .venv/bin/python scripts/odoo_schedule.py           # write (append-only, as pps-bot)

Reads the forward plan (``plan_mrp`` in the live marts, from ``plan_from_erp.py``) and writes
the next 4 weeks of batches as manufacturing orders, one per batch (the BOM's batch size),
with a status by week from the plan start:

- **in progress**: started at the snapshot (plan start, Monday noon): confirmed, materials
  issued (picked) to the batch;
- **firm**: starts inside the 2-week planning fence: confirmed, materials reserved;
- **planned**: later: draft, free to move.

Fermentation batches are finite-scheduled on the fermenters (one batch per fermenter at a
time, the cited 144 h cycle); the fermenter is named in the order's source document.

It also adds a Quality Hold location inside the warehouse and moves finished powder that
was still waiting for QA release at the plan start into it. Records are keyed
(``sched:``, ``qa:``), so a rerun skips what is there. After the weekly roll-forward
(``odoo_roll.py``, ADR 0030) it runs again from the new plan: firm and running orders stay,
fermenters are busy until their batches finish, and draft orders the new plan drops are
cancelled.
"""
from __future__ import annotations

import argparse
import math
import sys
from pathlib import Path
from typing import Dict, List, Optional, Sequence

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from odoo_client import PPS_KEY, Odoo  # noqa: E402
from plan_from_erp import MIN_BUILD, firm_orders, held_stock, mo_supply  # noqa: E402

FOLDER = ROOT / "outputs" / "marts" / "pps_live"
CTX = {"tracking_disable": True, "mail_notrack": True, "mail_create_nolog": True,
       "mail_auto_subscribe_no_notify": True}
MADE = ("BLG-FERM", "BLG-PWD", "BLG-PWD-BULK")
WEEKS = 4
FENCE_WEEKS = 2                    # planning time fence: inside it, batches are firm
QA_LOCATION = "Quality Hold"


def dt(ts: pd.Timestamp) -> str:
    return pd.Timestamp(ts).strftime("%Y-%m-%d %H:%M:%S")


def schedule(mrp: pd.DataFrame, start: pd.Timestamp, batch: Dict[str, float], lead_days: Dict[str, int],
             fermenters: int, cycle_h: float, weeks: int = WEEKS,
             held: Optional[Dict[str, float]] = None,
             busy: Optional[Dict[int, pd.Timestamp]] = None) -> List[dict]:
    """Batches to write from the plan, finite-scheduled on the fermenters. Pure (tested).

    Planned order releases and this week's firm receipts of each made item are split into
    equal batches no bigger than the BOM batch size. Each fermentation batch goes to the
    fermenter that is free first and starts at the later of its planned week (Monday 08:00)
    and that fermenter's free time, so no fermenter runs two batches at once. Powder runs
    start on their planned Monday. Status at the snapshot (plan start, Monday noon):
    started -> in progress; starting inside the 2-week planning fence -> firm; else planned.

    On a re-run (ADR 0030) ``held`` also carries this week's receipts that firm orders in the
    ERP already make, and ``busy`` the time each fermenter (0-based) is free of a firm or
    running batch. Keys carry the plan start (``@YYYYMMDD``), so each run's planned orders
    are its own.
    """
    m = mrp[mrp["item"].isin(MADE) & (mrp["qty"] > 1e-6) & (mrp["week"] < start + pd.Timedelta(weeks=weeks))]
    rows = m[(m["row"] == "planned_order_releases") | ((m["row"] == "scheduled_receipts") & (m["week"] == start))]
    rows = rows.groupby(["item", "week"], as_index=False)["qty"].sum()
    held = held or {}                    # this week's receipts include lots on QA hold: not production
    rows["qty"] = [q - (held.get(i, 0.0) if w == start else 0.0) for i, w, q in zip(rows["item"], rows["week"], rows["qty"])]
    rows = rows[rows["qty"] > MIN_BUILD]
    as_of = start + pd.Timedelta(hours=12)
    fence = start + pd.Timedelta(weeks=FENCE_WEEKS)
    free = [max(start + pd.Timedelta(hours=8), pd.Timestamp((busy or {}).get(k, start)))
            for k in range(int(fermenters))]
    out = []
    for r in rows.sort_values(["week", "item"]).itertuples():
        n = max(1, math.ceil(r.qty / batch[r.item] - 1e-6))
        monday = pd.Timestamp(r.week) + pd.Timedelta(hours=8)
        for i in range(n):
            if r.item == "BLG-FERM":
                f = min(range(len(free)), key=lambda k: (free[k], k))
                begin = max(monday, free[f])
                finish = begin + pd.Timedelta(hours=cycle_h)
                free[f] = finish
                resource = f"Fermenter {f + 1}"
            else:
                begin = monday
                finish = begin + pd.Timedelta(days=lead_days[r.item]) - pd.Timedelta(hours=12)
                resource = "Downstream"
            status = "in progress" if begin <= as_of else ("firm" if begin < fence else "planned")
            out.append({"key": f"sched:{r.item}:{pd.Timestamp(r.week):%Y-%m-%d}:{i + 1}@{start:%Y%m%d}", "product": r.item,
                        "qty": round(r.qty / n, 4), "start": begin, "finish": finish, "resource": resource,
                        "status": status, "plan_week": pd.Timestamp(r.week)})
    return out


def held_lots(production: pd.DataFrame, start: pd.Timestamp) -> pd.DataFrame:
    """Finished powder still waiting for QA release at the plan start. Pure (tested)."""
    p = production[(production["state"] == "done") & (production["product_code"] != "BLG-FERM")]
    done = pd.to_datetime(p["date_finished"]) < start
    waiting = p["qa_result"].notna() & (pd.to_datetime(p["qa_released"]).isna() | (pd.to_datetime(p["qa_released"]) >= start))
    return p[done & waiting][["mo_ref", "product_code", "qty_produced", "date_finished", "qa_released"]].reset_index(drop=True)


def write_schedule(o: Odoo, orders: List[dict]) -> List[dict]:
    prod = {p["default_code"]: p["id"] for p in o.search_read("product.product", [["default_code", "in", list(MADE)]],
                                                              ["default_code"])}
    bom = {r[PPS_KEY].split(":", 1)[1]: r["id"] for r in o.search_read("mrp.bom", [[PPS_KEY, "like", "bom:"]], [PPS_KEY])}
    done = []
    for b in orders:
        vals = {"product_id": prod[b["product"]], "product_qty": b["qty"], "bom_id": bom[b["product"]],
                "date_start": dt(b["start"]), "date_finished": dt(b["finish"]),
                "origin": f"Production schedule · {b['resource']} [mock]"}
        mid, created = o.ensure("mrp.production", b["key"], vals)
        state = o.call("mrp.production", "read", ids=[mid], fields=["state"])[0]["state"]
        if b["status"] != "planned" and state == "draft":
            o.call("mrp.production", "action_confirm", ids=[mid], context=CTX)
        if b["status"] == "in progress" and state in ("draft", "confirmed"):
            raws = o.search_read("stock.move", [["raw_material_production_id", "=", mid], ["state", "not in", ["done", "cancel"]]],
                                 ["product_uom_qty", "quantity"])
            for m in raws:                         # issue the batch's materials: picked, not yet consumed
                o.call("stock.move", "write", ids=[m["id"]], vals={"quantity": m["product_uom_qty"], "picked": True},
                       context=CTX)
        cur = o.call("mrp.production", "read", ids=[mid], fields=["date_start", "date_finished"])[0]
        # Odoo recomputes the finish from the start and the BOM lead time; the fermenter schedule
        # uses the cycle, so the finish is written on its own, after the start
        if cur["date_start"] != dt(b["start"]):
            o.call("mrp.production", "write", ids=[mid], vals={"date_start": dt(b["start"])}, context=CTX)
        if cur["date_finished"] != dt(b["finish"]) or cur["date_start"] != dt(b["start"]):
            o.call("mrp.production", "write", ids=[mid], vals={"date_finished": dt(b["finish"])}, context=CTX)
        mo = o.call("mrp.production", "read", ids=[mid], fields=["name", "state", "reservation_state",
                                                                 "date_finished"])[0]
        done.append({**b, "mo": mo["name"], "state": mo["state"], "created": created, "odoo_finish": mo["date_finished"]})
    return done


def busy_fermenters(firm: pd.DataFrame) -> Dict[int, pd.Timestamp]:
    """When each fermenter (0-based) is free of its firm or running batches. Pure (tested)."""
    f = firm[firm["product_code"] == "BLG-FERM"]
    unit = f["origin"].str.extract(r"Fermenter (\d+)")[0]
    f = f[unit.notna()].assign(unit=unit.dropna().astype(int) - 1)
    return {int(k): pd.Timestamp(v) for k, v in f.groupby("unit")["date_finished"].max().items()}


def retire_drafts(o: Odoo, keep: Sequence[str]) -> List[str]:
    """Cancel draft (planned) orders from earlier runs that this plan doesn't repeat.

    Planned orders are regenerated every run; firm and running ones are never touched.
    Cancelled, not deleted (append-only)."""
    drafts = o.search_read("mrp.production", [[PPS_KEY, "like", "sched:"], ["state", "=", "draft"]], [PPS_KEY, "name"])
    gone = [d for d in drafts if d[PPS_KEY] not in set(keep)]
    if gone:
        o.call("mrp.production", "action_cancel", ids=[d["id"] for d in gone], context=CTX)
    return [d["name"] for d in gone]


def write_qa_hold(o: Odoo, lots: pd.DataFrame) -> List[dict]:
    wh = o.search_read("stock.warehouse", [], ["view_location_id", "lot_stock_id", "int_type_id"])[0]
    parent = wh["view_location_id"][0]                  # locations carry no x_pps_key: find by name
    found = o.search_read("stock.location", [["name", "=", QA_LOCATION], ["location_id", "=", parent]], ["id"])
    loc = found[0]["id"] if found else o.call("stock.location", "create",
                                              vals_list=[{"name": QA_LOCATION, "usage": "internal",
                                                          "location_id": parent}], context=CTX)[0]
    prod = {p["default_code"]: p["id"] for p in o.search_read("product.product", [["default_code", "in", list(MADE)]],
                                                              ["default_code"])}
    out = []
    for r in lots.itertuples():
        when = dt(pd.Timestamp(r.date_finished))
        vals = {"picking_type_id": wh["int_type_id"][0], "location_id": wh["lot_stock_id"][0], "location_dest_id": loc,
                "origin": f"QA hold {r.mo_ref} [mock]", "scheduled_date": when,
                "move_ids": [[0, 0, {"product_id": prod[r.product_code], "product_uom_qty": round(r.qty_produced, 4),
                                     "location_id": wh["lot_stock_id"][0], "location_dest_id": loc}]]}
        pid, created = o.ensure("stock.picking", f"qa:hold:{r.mo_ref}", vals)
        state = o.call("stock.picking", "read", ids=[pid], fields=["state"])[0]["state"]
        if state == "draft":
            o.call("stock.picking", "action_confirm", ids=[pid], context=CTX)
        if state != "done":
            o.call("stock.picking", "action_assign", ids=[pid], context=CTX)
            for m in o.search_read("stock.move", [["picking_id", "=", pid]], ["product_uom_qty"]):
                o.call("stock.move", "write", ids=[m["id"]], vals={"quantity": m["product_uom_qty"], "picked": True},
                       context=CTX)
            o.call("stock.picking", "button_validate", ids=[pid], context={**CTX, "skip_backorder": True})
            # date the transfer when the lot finished, so stock history stays in sequence
            moves = o.search_read("stock.move", [["picking_id", "=", pid]], ["id"])
            ids = [m["id"] for m in moves]
            o.call("stock.move", "write", ids=ids, vals={"date": when}, context=CTX)
            lines = o.search_read("stock.move.line", [["move_id", "in", ids]], ["id"])
            o.call("stock.move.line", "write", ids=[l["id"] for l in lines], vals={"date": when}, context=CTX)
            o.call("stock.picking", "write", ids=[pid], vals={"date_done": when}, context=CTX)
        st = o.call("stock.picking", "read", ids=[pid], fields=["name", "state"])[0]
        out.append({"lot": r.mo_ref, "product": r.product_code, "kg": r.qty_produced, "picking": st["name"],
                    "state": st["state"], "created": created})
    return out


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args(argv)
    import duckdb
    with duckdb.connect(str(FOLDER / "pps.duckdb"), read_only=True) as con:
        mrp = con.execute("select * from plan_mrp").df()
        start = pd.Timestamp(con.execute("select plan_start from plan_meta").fetchone()[0])
        production = con.execute("select * from fact_production").df()
        stock = con.execute("select * from fact_stock").df()
    o = Odoo.live()
    boms = o.search_read("mrp.bom", [[PPS_KEY, "like", "bom:"]], [PPS_KEY, "product_qty", "produce_delay"])
    batch = {b[PPS_KEY].split(":", 1)[1]: b["product_qty"] for b in boms}
    lead = {b[PPS_KEY].split(":", 1)[1]: int(b["produce_delay"]) for b in boms}
    sys.path.insert(0, str(ROOT / "src"))
    from ppsim.config import load_config
    cfg = load_config(ROOT / "products" / "blg_whey_protein.yaml")
    bor = next(b for b in cfg.bill_of_resources if b.item == "BLG-FERM")
    firm = firm_orders(production)                       # ADR 0030: what the floor already has
    covered = held_stock(stock)
    rec, _ = mo_supply(production, None, start, cfg)
    for item, by_t in rec.items():
        covered[item] = covered.get(item, 0.0) + by_t.get(0, 0.0)
    orders = schedule(mrp, start, batch, lead, cfg.resources[bor.resource].units, bor.hours_per_unit * batch["BLG-FERM"],
                      held=covered, busy=busy_fermenters(firm))
    lots = held_lots(production, start)
    print(f"plan start {start:%Y-%m-%d}: {len(orders)} batches, {len(lots)} lots on QA hold")
    if args.dry_run:
        print(pd.DataFrame(orders)[["key", "qty", "resource", "start", "finish", "status"]].to_string())
        print(lots.to_string())
        return 0
    print("cancelled planned orders the new plan drops:", retire_drafts(o, [b["key"] for b in orders]))
    res = write_schedule(o, orders)
    print(pd.DataFrame(res)[["key", "mo", "status", "state", "finish", "odoo_finish", "created"]].to_string())
    print(pd.DataFrame(write_qa_hold(o, lots)).to_string())
    return 0


if __name__ == "__main__":
    sys.exit(main())
