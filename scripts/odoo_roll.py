"""Roll pps_live forward one week (ADR 0030).

    make odoo-roll                                        # backup, roll, re-plan, re-schedule
    .venv/bin/python scripts/odoo_roll.py --dry-run       # print the week's events, touch nothing
    .venv/bin/python scripts/odoo_roll.py                 # write them (append-only, as pps-bot)

The marts hold the ERP at the clock: Monday noon of the plan's first week. This script
plays that week hour by hour from the ERP's own open documents, then writes what happened,
backdated to when it happened:

- **receipts**: open purchase receipts due by the end of the week arrive (overdue ones on
  Monday) and are billed;
- **production**: firm batches start when their fermenter is free and their materials
  (broth, for a powder run) are in stock, otherwise they wait; running batches finish
  with the config's mock yield and cycle-time variation; powder lots go to QA hold and are
  released after the mock QA time;
- **shipments**: open customer orders due by the end of the week ship when finished stock
  covers them in full (earliest promise first), and are invoiced; the rest stay open, late;
- **new customer orders**: each customer orders on its cadence, for its demand-plan
  volume with the config's mock size variation, at its last price;
- **buying**: the planner's "Order now" purchases are placed with the awarded supplier;
- **payments**: invoices and bills due in the week are paid on the due date.

Then ``make odoo-roll`` re-extracts, re-plans from the new clock (the Monday after) and
re-schedules. Every document is keyed ``roll:<monday>:...`` (``qa:...`` for QA moves), so
a rerun skips what is written, and the extract reads the clock from those keys.
"""
from __future__ import annotations

import argparse
import math
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional, Sequence

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
sys.path.insert(0, str(ROOT / "scripts"))

from odoo_client import PPS_KEY, Odoo  # noqa: E402
from plan_from_erp import CONFIG, QA_HOLD, firm_orders, free_stock, plan_start  # noqa: E402

FOLDER = ROOT / "outputs" / "marts" / "pps_live"
MOCK = "[mock]"
STEP = pd.Timedelta(hours=1)
LATE_BROTH = "Broth not ready"                    # a powder run waits for its fermentation
LATE_MATERIAL = "Raw material not released"        # one of the config's late causes


@dataclass
class Week:
    """What happened in one week. Lists of dicts, in time order."""
    start: pd.Timestamp
    receipts: List[dict] = field(default_factory=list)
    starts: List[dict] = field(default_factory=list)
    finishes: List[dict] = field(default_factory=list)
    releases: List[dict] = field(default_factory=list)
    shipments: List[dict] = field(default_factory=list)
    orders: List[dict] = field(default_factory=list)
    purchases: List[dict] = field(default_factory=list)
    late: List[dict] = field(default_factory=list)        # due this week, not done by its end

    def counts(self) -> Dict[str, int]:
        return {k: len(getattr(self, k)) for k in ("receipts", "starts", "finishes", "releases", "shipments",
                                                    "orders", "purchases", "late")}


def mo_rng(seed: int, mo_id: int) -> np.random.Generator:
    """One stream per order, so a batch's draws don't depend on what else ran that week."""
    return np.random.default_rng([seed, 30, int(mo_id)])


def batch_outcome(cfg, product: str, qty: float, rng: np.random.Generator) -> dict:
    """Output, cycle-time factor and issue of one batch, from the config's mock shop-floor
    variation (ADR 0025). Powder runs make what they were planned to; fermentation yield varies."""
    pv = cfg.history.production
    if product != "BLG-FERM" or pv is None:
        return {"qty": qty, "time": 1.0, "issue": ""}
    time = float(np.clip(rng.normal(1, pv.ferm_time_cv), 0.8, 1.25))
    if rng.random() < pv.short_batch_rate:
        y = float(rng.uniform(pv.short_yield_low, pv.short_yield_high))
        issue = pv.short_causes[int(rng.integers(len(pv.short_causes)))]
    else:
        y, issue = float(np.clip(rng.normal(1, pv.yield_cv), 0.85, 1.1)), ""
    return {"qty": round(qty * y, 4), "time": time, "issue": issue}


def qa_outcome(cfg, rng: np.random.Generator) -> tuple:
    """Days on QA hold and the result, as in the history (ADR 0027)."""
    pv = cfg.history.production
    days = pv.qa_release_days * float(np.clip(rng.normal(1, pv.qa_release_cv), 0.6, 1.5))
    result = "Released"
    if rng.random() < pv.qa_retest_rate:
        days += pv.qa_retest_days
        result = "Retest: " + pv.qa_retest_causes[int(rng.integers(len(pv.qa_retest_causes)))]
    return days, result


def customer_orders(cfg, start: pd.Timestamp, forecast: pd.DataFrame, last_price: Dict[tuple, float],
                    names: Dict[str, str]) -> List[dict]:
    """Orders placed in the week: each customer on its cadence (as in the history), due
    ``order_lead_weeks`` out, sized from its demand plan with mock size noise. Pure (tested).

    ``forecast``: customer_name, product_code, week, qty_kg (the plan in force for each week).
    ``names``: customer id -> partner name. ``last_price``: (name, sku) -> price_unit.
    """
    from ppsim.history import ORDER_DAY, SHIP_DAY, _bom_per_batch, at
    h = cfg.history
    lead = h.order_lead_weeks
    root_batch, _ = _bom_per_batch(cfg, cfg.demand.item)
    out = []
    due_monday = start + pd.Timedelta(weeks=lead)
    due = (due_monday - pd.Timestamp(h.start)).days // 7
    for k, (cid, p) in enumerate(h.customers.items()):
        if (due - k % p.every_weeks) % p.every_weeks:
            continue                                        # not its week to order
        sku = p.sku or cfg.demand.item
        name = names.get(cid, cid)
        span = [due_monday + pd.Timedelta(weeks=i) for i in range(p.every_weeks)]
        f = forecast[(forecast["customer_name"] == name) & (forecast["product_code"] == sku) & forecast["week"].isin(span)]
        raw = float(f["qty_kg"].sum())
        cv = p.order_cv or cfg.demand.noise_cv
        rng = np.random.default_rng([h.seed, 31, due, k])
        if cv:
            raw *= float(np.exp(rng.normal(-cv ** 2 / 2, cv)))
        _, comps = _bom_per_batch(cfg, sku)
        units = [c for c in comps if cfg.items[c].category == "packaging" and cfg.items[c].uom == "unit"]
        pack = round(root_batch / comps[units[0]], 2) if units else 1.0
        qty = round(raw / pack) * pack
        price = last_price.get((name, sku))
        if qty <= 0 or price is None:
            continue
        out.append({"key": f"roll:{start.date()}:so:{cid}", "customer": cid, "sku": sku, "qty": float(qty),
                    "price_unit": price, "date_order": at(start, ORDER_DAY), "date_promised": at(due_monday, SHIP_DAY)})
    return out


def purchases(actions: pd.DataFrame, start: pd.Timestamp) -> List[dict]:
    """The planner's "Order now" lines, one purchase order per supplier. Pure (tested)."""
    now = actions[(actions["status"] == "Order now") & (actions["suggested_qty"] > 0)]
    out = []
    for sup, g in now.groupby("supplier", sort=True):
        lt = int(g["lead_time_weeks"].max())
        out.append({"key": f"roll:{start.date()}:po:{sup}", "supplier": sup, "date_order": start + pd.Timedelta(hours=9),
                    "lines": [{"item": r.item, "qty": float(r.suggested_qty),
                               "date_planned": start + pd.Timedelta(weeks=int(r.lead_time_weeks), hours=12)}
                              for r in g.itertuples()],
                    "lead_time_weeks": lt})
    return out


def simulate(cfg, start: pd.Timestamp, production: pd.DataFrame, comps: pd.DataFrame, stock: Dict[str, float],
             receipts: pd.DataFrame, open_sales: pd.DataFrame, held: pd.DataFrame,
             seed: int) -> Week:
    """Play one week hour by hour from the ERP's open documents. Pure (tested).

    ``stock``: free on hand (not on hold) at Monday noon. ``held``: lots on QA hold, with
    mo_ref, product_code, qty and qa_released. Materials issued to running batches are out
    of stock from the start; a firm batch takes its materials when it starts.
    """
    w = Week(start)
    t0, end = start + pd.Timedelta(hours=12), start + pd.Timedelta(days=7, hours=12)
    stocked = {i for i, it in cfg.items.items() if it.category != "utility"}
    s = {k: float(v) for k, v in stock.items()}
    firm = firm_orders(production).sort_values(["date_start", "mo_ref"])
    need: Dict[int, Dict[str, float]] = {}
    for r in comps.itertuples():
        if r.product_code not in stocked:
            continue
        if bool(r.picked):                                        # already issued to a running batch
            s[r.product_code] = s.get(r.product_code, 0.0) - float(r.qty_required)
        else:
            need.setdefault(int(r.mo_id), {})[r.product_code] = need.get(int(r.mo_id), {}).get(r.product_code, 0.0) + float(r.qty_required)

    events: List[tuple] = []                                      # (time, order, kind, payload)
    for r in receipts.itertuples():
        events.append((max(pd.Timestamp(r.date_expected), t0), 0, "receipt",
                       {"order_ref": r.order_ref, "product": r.product_code, "qty": float(r.qty)}))
    for r in held.itertuples():
        if pd.notna(r.qa_released):
            events.append((max(pd.Timestamp(r.qa_released), t0), 1, "release",
                           {"mo_ref": r.mo_ref, "product": r.product_code, "qty": float(r.qty)}))

    free_at: Dict[str, pd.Timestamp] = {}                         # fermenter -> free from
    running: List[dict] = []
    waiting: List[dict] = []
    for r in firm.itertuples():
        unit = str(r.origin or "").split("· ")[-1].split(" [")[0] if "Fermenter" in str(r.origin or "") else None
        o = {"mo_id": int(r.mo_id), "mo_ref": r.mo_ref, "product": r.product_code, "qty": float(r.product_qty),
             "planned_start": pd.Timestamp(r.date_start), "planned_finish": pd.Timestamp(r.date_finished),
             "unit": unit, "late_reason": ""}
        o["out"] = batch_outcome(cfg, o["product"], o["qty"], mo_rng(seed, o["mo_id"]))
        if r.state in ("progress", "to_close"):
            o["start"] = o["planned_start"]
            o["finish"] = (o["start"] + (o["planned_finish"] - o["planned_start"]) * o["out"]["time"]).round("min")
            running.append(o)
            if unit:
                free_at[unit] = max(free_at.get(unit, t0), o["finish"])
        else:
            waiting.append(o)

    def ship(t: pd.Timestamp) -> None:
        for so in open_sales.sort_values(["date_promised", "order_ref"]).itertuples():
            if so.order_ref in shipped or pd.Timestamp(so.date_promised) > t:
                continue
            if s.get(so.product_code, 0.0) + 1e-6 >= so.qty_ordered:
                s[so.product_code] -= float(so.qty_ordered)
                shipped.add(so.order_ref)
                w.shipments.append({"order_ref": so.order_ref, "sku": so.product_code, "qty": float(so.qty_ordered),
                                    "when": t, "promised": pd.Timestamp(so.date_promised)})

    shipped: set = set()
    events.sort(key=lambda e: (e[0], e[1]))
    t = t0
    while t < end:
        while events and events[0][0] <= t:                       # receipts and QA releases
            when, _, kind, d = events.pop(0)
            s[d["product"]] = s.get(d["product"], 0.0) + d["qty"]
            (w.receipts if kind == "receipt" else w.releases).append({**d, "when": when})
        for o in [o for o in running if o["finish"] <= t]:        # batches done
            running.remove(o)
            fin = o["finish"]
            rec = {**o, "when": fin, "qty_out": o["out"]["qty"], "issue": o["out"]["issue"]}
            if o["product"] == "BLG-FERM":
                s["BLG-FERM"] = s.get("BLG-FERM", 0.0) + o["out"]["qty"]
            else:                                                  # powder: on QA hold until released
                days, result = qa_outcome(cfg, mo_rng(seed + 1, o["mo_id"]))
                rec.update(qa_released=(fin + pd.Timedelta(days=days)).round("min"), qa_result=result)
                if rec["qa_released"] <= end:
                    events.append((max(rec["qa_released"], t + STEP), 1, "release",
                                   {"mo_ref": o["mo_ref"], "product": o["product"], "qty": o["out"]["qty"]}))
                    events.sort(key=lambda e: (e[0], e[1]))
            w.finishes.append(rec)
        for o in list(waiting):                                    # firm batches due to start
            if o["planned_start"] > t:
                continue
            if o["unit"] and free_at.get(o["unit"], t0) > t:
                continue
            req = need.get(o["mo_id"], {})
            short = [c for c, q in req.items() if s.get(c, 0.0) + 1e-6 < q]
            if short:
                o["late_reason"] = LATE_BROTH if "BLG-FERM" in short else LATE_MATERIAL
                continue
            for c, q in req.items():
                s[c] = s.get(c, 0.0) - q
            waiting.remove(o)
            o["start"] = t
            o["finish"] = (t + (o["planned_finish"] - o["planned_start"]) * o["out"]["time"]).round("min")
            if t - o["planned_start"] < pd.Timedelta(hours=12):
                o["late_reason"] = ""                               # on time: a short wait isn't a slip
            if o["unit"]:
                free_at[o["unit"]] = o["finish"]
            running.append(o)
            w.starts.append({k: o[k] for k in ("mo_id", "mo_ref", "product", "planned_start", "start", "finish", "late_reason")})
        ship(t)
        t += STEP

    for o in waiting:
        if o["planned_start"] < end:
            w.late.append({"what": "start", "ref": o["mo_ref"], "due": o["planned_start"], "why": o["late_reason"]})
    for so in open_sales.itertuples():
        if so.order_ref not in shipped and pd.Timestamp(so.date_promised) < end:
            w.late.append({"what": "shipment", "ref": so.order_ref, "due": pd.Timestamp(so.date_promised),
                           "why": f"{so.product_code} short"})
    return w


# -- writing it into Odoo -------------------------------------------------------------------
def write_week(o: Odoo, cfg, w: Week, names: Dict[str, str]) -> Dict[str, int]:
    from odoo_history import Writer, d, dt
    wr = Writer(o, cfg)
    vendor_days = cfg.history.vendor_terms_days
    customer_days = cfg.history.customer_terms_days
    tag = f"roll:{w.start.date()}"
    done: Dict[str, int] = {}

    def bump(k: str) -> None:
        done[k] = done.get(k, 0) + 1

    # receipts: one validation per purchase order, at its last line's time; then the bill
    for ref, g in pd.DataFrame(w.receipts).groupby("order_ref") if w.receipts else []:
        po = o.search_read("purchase.order", [["name", "=", ref]], ["id", "picking_ids", "invoice_ids", PPS_KEY])[0]
        when = pd.Timestamp(g["when"].max())
        qty = {wr.prod[p]: q for p, q in g.groupby("product")["qty"].sum().items()}
        for pk in po["picking_ids"]:
            if wr.read("stock.picking", pk, ["state"])["state"] not in ("done", "cancel"):
                wr.validate_picking(pk, qty, when)
        po = wr.read("purchase.order", po["id"], ["invoice_ids", "name"])
        if not po["invoice_ids"]:
            wr.c("purchase.order", "action_create_invoice", [po["id"]])
            po = wr.read("purchase.order", po["id"], ["invoice_ids", "name"])
        for mid in po["invoice_ids"]:
            wr.invoice_post(mid, f"{tag}:bill:{ref}", when, when + pd.Timedelta(days=vendor_days), ref=ref)
        bump("receipts")

    # batches that started this week: issue their materials
    for b in w.starts:
        raws = o.search_read("stock.move", [["raw_material_production_id", "=", b["mo_id"]], ["state", "not in", ["done", "cancel"]]],
                             ["product_uom_qty"])
        for m in raws:
            wr.c("stock.move", "write", [m["id"]], vals={"quantity": m["product_uom_qty"], "picked": True})
        vals = {"date_start": dt(b["start"]), "x_pps_planned_start": dt(b["planned_start"])}
        if b["late_reason"]:
            vals["x_pps_late_reason"] = b["late_reason"]
        wr.c("mrp.production", "write", [b["mo_id"]], vals=vals)
        # Odoo re-derives the finish from the start and the BOM lead time: write the expected finish after
        wr.c("mrp.production", "write", [b["mo_id"]], vals={"date_finished": dt(b["finish"])})
        bump("starts")

    # batches that finished: done at their output, inputs as issued, backdated
    for b in w.finishes:
        mid = b["mo_id"]
        if wr.read("mrp.production", mid, ["state"])["state"] != "done":
            wr.c("mrp.production", "write", [mid], vals={"qty_producing": b["qty_out"]})
            raws = o.search_read("stock.move", [["raw_material_production_id", "=", mid], ["state", "not in", ["done", "cancel"]]],
                                 ["product_uom_qty"])
            for m in raws:
                wr.c("stock.move", "write", [m["id"]], vals={"quantity": m["product_uom_qty"], "picked": True})
            wr.c("mrp.production", "button_mark_done", [mid], context={"skip_backorder": True})
        vals = {"date_start": dt(b["start"]), "date_finished": dt(b["when"]), "x_pps_planned_start": dt(b["planned_start"])}
        for k in ("issue", "late_reason", "qa_result"):
            if b.get(k):
                vals[f"x_pps_{k}"] = b[k]
        if b.get("qa_released") is not None:
            vals["x_pps_qa_released"] = dt(b["qa_released"])
        wr.c("mrp.production", "write", [mid], vals=vals, context={"force_date": True})
        wr.backdate_moves(["|", ["raw_material_production_id", "=", mid], ["production_id", "=", mid]], b["when"])
        if b["product"] != "BLG-FERM":
            qa_move(o, wr, f"qa:hold:{b['mo_ref']}", b["product"], b["qty_out"], b["when"], to_hold=True)
        bump("finishes")

    for r in w.releases:                                          # lots cleared by QA back to stock
        qa_move(o, wr, f"qa:release:{r['mo_ref']}", r["product"], r["qty"], r["when"], to_hold=False)
        bump("releases")

    for sh in w.shipments:                                        # ship and invoice
        so = o.search_read("sale.order", [["name", "=", sh["order_ref"]]], ["id", "picking_ids", "invoice_ids"])[0]
        for pk in so["picking_ids"]:
            if wr.read("stock.picking", pk, ["state"])["state"] not in ("done", "cancel"):
                wr.validate_picking(pk, {}, sh["when"])
        if not so["invoice_ids"]:
            ctx = {"active_model": "sale.order", "active_ids": [so["id"]], "active_id": so["id"]}
            wiz = wr.create("sale.advance.payment.inv", {"advance_payment_method": "delivered"}, context=ctx)
            wr.c("sale.advance.payment.inv", "create_invoices", [wiz], context=ctx)
            so = wr.read("sale.order", so["id"], ["invoice_ids"])
        for mid in so["invoice_ids"]:
            wr.invoice_post(mid, f"{tag}:inv:{sh['order_ref']}", sh["when"], sh["when"] + pd.Timedelta(days=customer_days), ref=None)
        bump("shipments")

    for so in w.orders:                                           # new customer orders
        sid, created = o.ensure("sale.order", so["key"], {
            "partner_id": wr.partner[so["customer"]], "date_order": dt(so["date_order"]),
            "commitment_date": dt(so["date_promised"]), "client_order_ref": f"Weekly order {MOCK}",
            "order_line": [[0, 0, {"product_id": wr.prod[so["sku"]], "product_uom_qty": so["qty"],
                                   "price_unit": so["price_unit"], "tax_ids": [[6, 0, []]]}]]})
        if wr.read("sale.order", sid, ["state"])["state"] in ("draft", "sent"):
            wr.c("sale.order", "action_confirm", [sid])
            wr.c("sale.order", "write", [sid], vals={"date_order": dt(so["date_order"])})
        bump("orders")

    partners = {p["name"]: p["id"] for p in o.search_read("res.partner", [[PPS_KEY, "like", "partner:"]], ["name"])}
    tmpl = {p["id"]: p["product_tmpl_id"][0] for p in o.search_read("product.product", [["id", "in", list(wr.prod.values())]],
                                                                    ["product_tmpl_id"])}
    for po in w.purchases:                                        # the buyer places the plan's orders
        vendor = partners[po["supplier"]]
        price = {r["product_tmpl_id"][0]: r["price"] for r in
                 o.search_read("product.supplierinfo", [["partner_id", "=", vendor]], ["product_tmpl_id", "price"])}
        lines = []
        for ln in po["lines"]:
            pp = wr.prod[ln["item"]]
            if tmpl[pp] not in price:
                raise SystemExit(f"{po['supplier']} has no price for {ln['item']}: fix the supplier price list first")
            lines.append([0, 0, {"product_id": pp, "product_qty": ln["qty"], "price_unit": price[tmpl[pp]],
                                 "date_planned": dt(ln["date_planned"]), "tax_ids": [[6, 0, []]]}])
        pid, created = o.ensure("purchase.order", po["key"], {
            "partner_id": vendor, "date_order": dt(po["date_order"]), "date_planned": dt(max(ln["date_planned"] for ln in po["lines"])),
            "origin": f"Weekly buy from the plan {MOCK}", "order_line": lines})
        if wr.read("purchase.order", pid, ["state"])["state"] in ("draft", "sent"):
            wr.c("purchase.order", "button_confirm", [pid])
            wr.c("purchase.order", "write", [pid], vals={"date_order": dt(po["date_order"]), "date_approve": dt(po["date_order"])})
            for pk in wr.read("purchase.order", pid, ["picking_ids"])["picking_ids"]:     # due when promised
                when = max(ln["date_planned"] for ln in po["lines"])
                wr.c("stock.picking", "write", [pk], vals={"scheduled_date": dt(when)})
        bump("purchases")

    # payments: invoices and bills due by the end of the week, paid on the due date
    end = w.start + pd.Timedelta(days=7, hours=12)
    due = o.search_read("account.move", [["state", "=", "posted"], ["move_type", "in", ["out_invoice", "in_invoice"]],
                                         ["payment_state", "in", ["not_paid", "partial"]],
                                         ["invoice_date_due", "<", d(end)]], ["invoice_date_due"])
    for mv in due:
        wr.pay(mv["id"], max(pd.Timestamp(mv["invoice_date_due"]) + pd.Timedelta(hours=12), w.start + pd.Timedelta(hours=12)))
        bump("payments")
    return done


def qa_move(o: Odoo, wr, key: str, product: str, qty: float, when: pd.Timestamp, to_hold: bool) -> None:
    """Move a lot into QA hold or back to stock: an internal transfer, keyed, backdated."""
    from odoo_history import dt
    wh = o.search_read("stock.warehouse", [], ["view_location_id", "lot_stock_id", "int_type_id"])[0]
    hold = o.search_read("stock.location", [["name", "=", QA_HOLD], ["location_id", "=", wh["view_location_id"][0]]], ["id"])[0]["id"]
    src, dst = (wh["lot_stock_id"][0], hold) if to_hold else (hold, wh["lot_stock_id"][0])
    pid, _ = o.ensure("stock.picking", key, {
        "picking_type_id": wh["int_type_id"][0], "location_id": src, "location_dest_id": dst,
        "origin": f"{'QA hold' if to_hold else 'QA release'} {key.split(':', 2)[2]} {MOCK}", "scheduled_date": dt(when),
        "move_ids": [[0, 0, {"product_id": wr.prod[product], "product_uom_qty": round(qty, 4),
                             "location_id": src, "location_dest_id": dst}]]})
    if wr.read("stock.picking", pid, ["state"])["state"] == "draft":
        wr.c("stock.picking", "action_confirm", [pid])
    wr.validate_picking(pid, {}, when)


# -- inputs from the marts ----------------------------------------------------------------
def load(con) -> Dict[str, pd.DataFrame]:
    names = ["fact_production", "fact_mo_components", "fact_stock", "fact_open_receipts", "fact_sales",
             "fact_forecast", "fact_forecast_plan", "plan_material_actions", "plan_meta"]
    have = set(con.execute("select table_name from information_schema.tables").df()["table_name"])
    t = {n: con.execute(f"select * from {n}").df() for n in names if n in have}
    if "dim_clock" in have:
        t["dim_clock"] = con.execute("select * from dim_clock").df()
    return t


def held_now(production: pd.DataFrame, stock: pd.DataFrame, start: pd.Timestamp) -> pd.DataFrame:
    """Lots on QA hold now: done powder lots with QA release still to come, matched to what
    sits in the hold location. Pure (tested)."""
    p = production[(production["state"] == "done") & (production["product_code"] != "BLG-FERM")
                   & production["qa_result"].notna()]
    rel = pd.to_datetime(p["qa_released"])
    p = p[(pd.to_datetime(p["date_finished"]) < start + pd.Timedelta(hours=12))
          & (rel.isna() | (rel >= start - pd.Timedelta(days=60)))]
    on_hold = stock[stock["location_name"].str.endswith(QA_HOLD)].groupby("product_code")["quantity"].sum()
    out, left = [], on_hold.to_dict()
    for r in p.sort_values("date_finished").itertuples():         # oldest lots are what is still there
        if left.get(r.product_code, 0.0) + 1e-6 >= r.qty_produced and (pd.isna(r.qa_released) or pd.Timestamp(r.qa_released) >= start):
            out.append({"mo_ref": r.mo_ref, "product_code": r.product_code, "qty": float(r.qty_produced),
                        "qa_released": pd.Timestamp(r.qa_released) if pd.notna(r.qa_released) else pd.NaT})
            left[r.product_code] -= r.qty_produced
    return pd.DataFrame(out, columns=["mo_ref", "product_code", "qty", "qa_released"])


def plan_in_force(plan: pd.DataFrame) -> pd.DataFrame:
    """For each week, the latest plan version made before it."""
    p = plan.sort_values("made_on")
    latest = p.groupby("week")["made_on"].transform("max")
    return p[p["made_on"] == latest]


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args(argv)
    import duckdb
    from ppsim.config import load_config
    cfg = load_config(CONFIG)
    with duckdb.connect(str(FOLDER / "pps.duckdb"), read_only=True) as con:
        t = load(con)
    start = plan_start(t)
    meta = pd.Timestamp(t["plan_meta"]["plan_start"].iloc[0]) if "plan_meta" in t else start
    if meta != start:
        raise SystemExit(f"the plan in the marts starts {meta:%Y-%m-%d}, the clock says {start:%Y-%m-%d}: "
                         "run plan_from_erp.py first")
    o = Odoo.live()
    names = {p[PPS_KEY].split(":", 1)[1]: p["name"] for p in o.search_read("res.partner", [[PPS_KEY, "like", "partner:"]],
                                                                          [PPS_KEY, "name"])}
    sales = t["fact_sales"]
    open_sales = sales[sales["date_delivered"].isna() & (sales["state"] == "sale")]
    s = sales.sort_values("date_order")
    last_price = {(r.customer_name, r.product_code): float(r.price_unit) for r in s.itertuples()}
    stock = free_stock(t["fact_stock"])
    w = simulate(cfg, start, t["fact_production"], t["fact_mo_components"], stock, t["fact_open_receipts"],
                 open_sales, held_now(t["fact_production"], t["fact_stock"], start), cfg.history.seed)
    w.orders = customer_orders(cfg, start, plan_in_force(t["fact_forecast_plan"]), last_price, names)
    w.purchases = purchases(t["plan_material_actions"], start)
    print(f"week of {start:%d %b %Y}: {w.counts()}")
    if args.dry_run:
        for k in ("receipts", "starts", "finishes", "releases", "shipments", "orders", "purchases", "late"):
            rows = getattr(w, k)
            if rows:
                df = pd.DataFrame(rows).drop(columns=[c for c in ("out", "lines") if c in rows[0]])
                print(f"\n{k}:\n{df.to_string(max_colwidth=40)}")
        return 0
    print(write_week(o, cfg, w, names))
    return 0


if __name__ == "__main__":
    sys.exit(main())
