"""Extract Odoo into tidy tables (marts) for the dashboards. Read-only.

    .venv/bin/python scripts/odoo_extract.py                 # pps_live as pps-reader (default)
    .venv/bin/python scripts/odoo_extract.py --source demo   # pps_demo (read-only client)

Writes ``outputs/marts/<database>/``: one CSV per table (Tableau) and ``pps.duckdb``
with the same tables (Evidence). ``outputs/`` is gitignored: the marts are rebuilt from
Odoo on demand ("refresh on command"); every table carries the extraction timestamp
in ``meta``.

Tables
- ``dim_product``, ``dim_partner``: master data
- ``fact_sales``: sales order lines with their order's dates, customer and state
- ``fact_purchases``: purchase order lines with order dates, vendor and state
- ``fact_production``: manufacturing orders (open ones with the ERP's component status and
  the schedule key, ADR 0029)
- ``fact_mo_components``: materials of open orders: issued (picked) to running batches or
  reserved for firm ones
- ``fact_stock``: on-hand quantity per product and internal location (snapshot)
- ``fact_open_receipts``: receipts still to come (pending inbound stock moves) by expected date
- ``dim_clock``: the planning clock, the Monday after the last week the roll-forward closed
  (ADR 0030); absent before the first roll
- ``fact_reorder``: reorder rules with Odoo's forecast and suggested order quantity
- ``fact_invoices``: posted customer invoices and vendor bills, with due date, amount
  still open and payment state (receivables / payables aging)
- ``fact_payments``: customer receipts and vendor payments
- ``fact_stock_moves``: every done stock move, signed for on-hand (+ into an internal
  location, - out of one) and typed (receipt, delivery, production, consumption,
  scrap/adjustment): weekly inventory, turns and days of supply are built from it
- ``fact_forecast_plan``: the demand plan from the ERP's ``x_pps_demand_forecast`` model
  (ADR 0022): one version per year, weekly by customer, with the date it was made
- ``fact_forecast``: weekly plan total (from the ERP when it holds the plan, else the
  ledger) with the ledger's simulated demand and orders, ``horizon`` history / forward
- ``dim_standard_cost``, ``dim_price_list``, ``fact_capacity``: from the engine's history
  ledger (``outputs/history/``, written by ``scripts/odoo_history.py``) when present. Odoo
  Community holds no cost history
- ``fact_pipeline``: CRM opportunities (open, won, lost) with expected and weighted volume
- ``dim_target``: dashboard KPI targets, the registry's ``mock_target_*`` rows
- ``meta``: when, from which database, row counts

Every document row says who made it: ``created_by`` = ``script`` (pps-bot or a
``x_pps_key``), ``manual`` (someone in the UI) or ``demo`` (the disposable demo database).
"""
from __future__ import annotations

import argparse
import datetime as dt
import os
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from odoo_client import PPS_KEY, Odoo, OdooError, ReadOnlyOdoo  # noqa: E402

OUT = ROOT / "outputs" / "marts"
LEDGER = ROOT / "outputs" / "history"


# ---------------------------------------------------------------------------
# pure helpers (unit-tested)
# ---------------------------------------------------------------------------


def m2o_id(v: Any) -> Optional[int]:
    return v[0] if isinstance(v, (list, tuple)) and v else None


def m2o_name(v: Any) -> Optional[str]:
    return v[1] if isinstance(v, (list, tuple)) and len(v) > 1 else None


def odoo_date(v: Any) -> Optional[pd.Timestamp]:
    """Odoo sends False for empty dates and 'YYYY-MM-DD[ HH:MM:SS]' strings otherwise."""
    return pd.Timestamp(v) if v else None


def week_start(ts: Optional[pd.Timestamp]) -> Optional[pd.Timestamp]:
    """Monday of the ISO week, the bucket the planning engine uses."""
    if ts is None or pd.isna(ts):
        return None
    d = ts.normalize()
    return d - pd.Timedelta(days=d.weekday())


def created_by(rec: Dict[str, Any], script_uids: set, demo: bool) -> str:
    if demo:
        return "demo"
    if rec.get(PPS_KEY) or m2o_id(rec.get("create_uid")) in script_uids:
        return "script"
    return "manual"


def product_code(name: Optional[str]) -> Optional[str]:
    """'[BLG-PWD] rBLG protein powder' -> 'BLG-PWD'."""
    if name and name.startswith("[") and "]" in name:
        return name[1 : name.index("]")]
    return name


def lines_with_orders(lines: List[dict], orders: List[dict], line_map: Dict[str, str],
                      order_map: Dict[str, str], script_uids: set, demo: bool) -> pd.DataFrame:
    """Join order lines to their orders and flatten many2one fields."""
    by_id = {o["id"]: o for o in orders}
    rows = []
    for ln in lines:
        order = by_id.get(m2o_id(ln.get("order_id")))
        if order is None:
            continue
        row = {"line_id": ln["id"], "order_id": order["id"], "order_ref": order.get("name")}
        for out, src in order_map.items():
            row[out] = order.get(src)
        for out, src in line_map.items():
            row[out] = ln.get(src)
        row["created_by"] = created_by(order, script_uids, demo)
        rows.append(row)
    return pd.DataFrame(rows)


def supplier_status(tag_names: List[str]) -> Optional[str]:
    """'preferred' / 'approved' from a supplier's contact tags (ADR 0019), else None."""
    for status in ("preferred", "approved"):
        if f"{status.capitalize()} supplier" in tag_names:
            return status
    return None


def move_kind(src_usage: str, dst_usage: str) -> str:
    """Business meaning of a stock move from its location types."""
    if src_usage == "supplier":
        return "receipt"
    if dst_usage == "customer":
        return "delivery"
    if src_usage == "production":
        return "production"
    if dst_usage == "production":
        return "consumption"
    if "inventory" in (src_usage, dst_usage):
        return "scrap/adjustment"
    return "internal"


def on_hand_sign(src_usage: str, dst_usage: str) -> int:
    """+1 into the warehouse, -1 out of it, 0 for moves inside it."""
    return int(dst_usage == "internal") - int(src_usage == "internal")


def finish(df: pd.DataFrame, dates: Sequence[str], m2o: Sequence[str], week_from: Optional[str]) -> pd.DataFrame:
    """Flatten many2one columns into *_id / *_name, parse dates, add a week bucket."""
    if df.empty:
        return df
    df = df.copy()
    for col in m2o:
        if col in df:
            df[f"{col}_id"] = df[col].map(m2o_id)
            df[f"{col}_name"] = df[col].map(m2o_name)
            df = df.drop(columns=[col])
    if "product_name" in df:
        df["product_code"] = df["product_name"].map(product_code)
    for col in dates:
        if col in df:
            df[col] = df[col].map(odoo_date)
    if week_from and week_from in df:
        df["week"] = df[week_from].map(week_start)
    return df


# ---------------------------------------------------------------------------
# extract (reads Odoo)
# ---------------------------------------------------------------------------


def has_key_field(o: Odoo, model: str) -> bool:
    return PPS_KEY in o.call(model, "fields_get", allfields=[PPS_KEY], attributes=["type"])


def extract(o: Odoo, demo: bool) -> Dict[str, pd.DataFrame]:
    key = [PPS_KEY] if not demo and has_key_field(o, "sale.order") else []
    bots = o.search_read("res.users", [["login", "in", ["pps-bot"]]], ["id"]) if not demo else []
    script_uids = {u["id"] for u in bots}
    t: Dict[str, pd.DataFrame] = {}

    prods = o.search_read("product.product", [["active", "in", [True, False]]],
                          ["default_code", "name", "uom_id", "sale_ok", "purchase_ok", "is_storable"])
    t["dim_product"] = finish(pd.DataFrame(prods).rename(columns={"id": "product_id", "default_code": "product_code",
                                                                   "uom_id": "uom"}),
                              [], ["uom"], None)

    parts = o.search_read("res.partner", [["is_company", "=", True], ["active", "in", [True, False]]],
                          ["name", "supplier_rank", "customer_rank", "category_id", "active", "create_uid", *key])
    tag_name = {t["id"]: t["name"] for t in o.search_read("res.partner.category", [], ["name"])}
    dp = pd.DataFrame(parts)
    if not dp.empty:
        dp["role"] = [("supplier" if s else "") + ("+" if s and c else "") + ("customer" if c else "") or "other"
                      for s, c in zip(dp["supplier_rank"], dp["customer_rank"])]
        dp["created_by"] = [created_by(r, script_uids, demo) for r in parts]
        names = [[tag_name.get(i, "") for i in (r.get("category_id") or [])] for r in parts]
        dp["supplier_status"] = [supplier_status(n) for n in names]
        dp["tags"] = [", ".join(sorted(n)) for n in names]
        dp = dp.drop(columns=[c for c in ("create_uid", PPS_KEY, "category_id") if c in dp]).rename(
            columns={"id": "partner_id"})
    t["dim_partner"] = dp

    so = o.search_read("sale.order", [], ["name", "date_order", "commitment_date", "effective_date", "partner_id",
                                          "state", "create_uid", *key])
    sol = o.search_read("sale.order.line", [["order_id", "in", [r["id"] for r in so]]],
                        ["order_id", "product_id", "product_uom_qty", "qty_delivered", "price_unit", "price_subtotal"])
    t["fact_sales"] = finish(lines_with_orders(
        sol, so,
        {"product": "product_id", "qty_ordered": "product_uom_qty", "qty_delivered": "qty_delivered",
         "price_unit": "price_unit", "amount": "price_subtotal"},
        {"date_order": "date_order", "date_promised": "commitment_date", "date_delivered": "effective_date",
         "customer": "partner_id", "state": "state"},
        script_uids, demo), ["date_order", "date_promised", "date_delivered"], ["product", "customer"], "date_promised")

    po = o.search_read("purchase.order", [], ["name", "date_order", "effective_date", "partner_id", "state", "origin",
                                              "create_uid", *key])
    pol = o.search_read("purchase.order.line", [["order_id", "in", [r["id"] for r in po]]],
                        ["order_id", "product_id", "product_qty", "qty_received", "price_unit", "price_subtotal",
                         "date_planned"])
    t["fact_purchases"] = finish(lines_with_orders(
        pol, po,
        {"product": "product_id", "qty_ordered": "product_qty", "qty_received": "qty_received",
         "price_unit": "price_unit", "amount": "price_subtotal", "date_planned": "date_planned"},
        {"date_order": "date_order", "date_received": "effective_date", "vendor": "partner_id", "state": "state",
         "origin": "origin"},
        script_uids, demo), ["date_order", "date_planned", "date_received"], ["product", "vendor"], "date_planned")

    # receipts still to come: pending inbound stock moves (what Odoo itself counts). A PO line
    # short-shipped and closed without a backorder has nothing pending, so it is not supply.
    inc = o.search_read("stock.move", [["picking_code", "=", "incoming"], ["state", "not in", ["done", "cancel"]]],
                        ["product_id", "product_uom_qty", "date", "origin", "purchase_line_id"])
    t["fact_open_receipts"] = finish(pd.DataFrame(inc, columns=["id", "product_id", "product_uom_qty", "date", "origin",
                                                                  "purchase_line_id"]).rename(
        columns={"id": "move_id", "product_id": "product", "product_uom_qty": "qty", "date": "date_expected",
                 "origin": "order_ref", "purchase_line_id": "line"}).assign(line=lambda d: d["line"].map(m2o_id)),
        ["date_expected"], ["product"], "date_expected")

    shop = [f for f in ("x_pps_planned_start", "x_pps_issue", "x_pps_late_reason",      # ADR 0025
                        "x_pps_qa_released", "x_pps_qa_result")                         # ADR 0027
            if f in o.call("mrp.production", "fields_get", attributes=["type"])]
    mos = o.search_read("mrp.production", [], ["name", "product_id", "product_qty", "qty_produced", "date_start",
                                               "date_finished", "state", "origin", "bom_id", "create_uid", *key, *shop])
    mo = pd.DataFrame(mos)
    if not mo.empty:
        # open orders: the ERP's own component status, and the schedule key (ADR 0029)
        open_ids = [m["id"] for m in mos if m["state"] in ("draft", "confirmed", "progress", "to_close")]
        avail = {r["id"]: r["components_availability_state"] or None for r in
                 o.call("mrp.production", "read", ids=open_ids, fields=["components_availability_state"])} if open_ids else {}
        mo["erp_availability"] = mo["id"].map(avail)
        mo["plan_key"] = [r.get(PPS_KEY) if str(r.get(PPS_KEY) or "").startswith("sched:") else None for r in mos]
        bom_qty = {b["id"]: b["product_qty"] for b in o.search_read("mrp.bom", [], ["product_qty"])}
        mo["standard_qty"] = [bom_qty.get(m2o_id(b)) for b in mo["bom_id"]]       # the BOM's batch size
        mo["created_by"] = [created_by(r, script_uids, demo) for r in mos]
        for f in shop:
            mo[f] = mo[f].where(mo[f] != False, None)                            # Odoo sends False for empty
        mo = mo.drop(columns=[c for c in ("create_uid", PPS_KEY, "bom_id") if c in mo]).rename(
            columns={"id": "mo_id", "name": "mo_ref", "product_id": "product", "x_pps_planned_start": "planned_start",
                     "x_pps_issue": "issue", "x_pps_late_reason": "late_reason",
                     "x_pps_qa_released": "qa_released", "x_pps_qa_result": "qa_result"})
    t["fact_production"] = finish(mo, ["date_start", "date_finished"] + [c for c in ("planned_start", "qa_released") if c in mo],
                                  ["product"], "date_start")

    # materials issued to running batches and reserved for firm ones (ADR 0029)
    comp = o.search_read("stock.move", [["raw_material_production_id.state", "in", ["confirmed", "progress", "to_close"]],
                                        ["state", "not in", ["done", "cancel"]]],
                         ["raw_material_production_id", "product_id", "product_uom_qty", "quantity", "picked"])
    t["fact_mo_components"] = finish(pd.DataFrame(comp, columns=["id", "raw_material_production_id", "product_id",
                                                                  "product_uom_qty", "quantity", "picked"]).rename(
        columns={"id": "move_id", "raw_material_production_id": "mo", "product_id": "product",
                 "product_uom_qty": "qty_required", "quantity": "qty_issued_or_reserved"}), [], ["mo", "product"], None)

    quants = o.search_read("stock.quant", [["location_id.usage", "=", "internal"]],
                           ["product_id", "location_id", "quantity", "reserved_quantity"])
    t["fact_stock"] = finish(pd.DataFrame(quants).rename(columns={"id": "quant_id", "product_id": "product",
                                                                   "location_id": "location"}),
                             [], ["product", "location"], None)

    ops = o.search_read("stock.warehouse.orderpoint", [], ["product_id", "product_min_qty", "product_max_qty",
                                                          "trigger", "qty_on_hand", "qty_forecast", "qty_to_order"])
    t["fact_reorder"] = finish(pd.DataFrame(ops).rename(columns={"id": "orderpoint_id", "product_id": "product"}),
                               [], ["product"], None)
    inv = o.search_read("account.move", [["move_type", "in", ["out_invoice", "in_invoice", "out_refund", "in_refund"]],
                                          ["state", "=", "posted"]],
                        ["name", "move_type", "partner_id", "invoice_date", "invoice_date_due", "amount_untaxed",
                         "amount_total", "amount_residual", "payment_state", "invoice_origin", "create_uid", *key])
    fi = pd.DataFrame(inv)
    if not fi.empty:
        fi["kind"] = fi["move_type"].map({"out_invoice": "customer_invoice", "out_refund": "customer_credit",
                                          "in_invoice": "vendor_bill", "in_refund": "vendor_credit"})
        fi["created_by"] = [created_by(r, script_uids, demo) for r in inv]
        fi = fi.drop(columns=[c for c in ("create_uid", PPS_KEY) if c in fi]).rename(
            columns={"id": "move_id", "name": "move_ref", "partner_id": "partner"})
    t["fact_invoices"] = finish(fi, ["invoice_date", "invoice_date_due"], ["partner"], "invoice_date")

    pays = o.search_read("account.payment", [], ["name", "date", "amount", "payment_type", "partner_id", "state",
                                                 "create_uid"])
    fp = pd.DataFrame(pays)
    if not fp.empty:
        fp["created_by"] = [created_by(r, script_uids, demo) for r in pays]
        fp = fp.drop(columns=["create_uid"]).rename(columns={"id": "payment_id", "name": "payment_ref",
                                                             "partner_id": "partner"})
    t["fact_payments"] = finish(fp, ["date"], ["partner"], "date")

    usage = {r["id"]: r["usage"] for r in o.search_read("stock.location", [["active", "in", [True, False]]], ["usage"])}
    moves = o.search_read("stock.move", [["state", "=", "done"]],
                          ["date", "product_id", "quantity", "location_id", "location_dest_id", "reference",
                           "origin", "create_uid"])
    fm = pd.DataFrame(moves)
    if not fm.empty:
        src = [usage.get(m2o_id(v)) for v in fm["location_id"]]
        dst = [usage.get(m2o_id(v)) for v in fm["location_dest_id"]]
        fm["kind"] = [move_kind(a, b) for a, b in zip(src, dst)]
        fm["on_hand_change"] = [on_hand_sign(a, b) * q for a, b, q in zip(src, dst, fm["quantity"])]
        fm["created_by"] = [created_by(r, script_uids, demo) for r in moves]
        fm = fm.drop(columns=["create_uid"]).rename(columns={"id": "move_id", "product_id": "product",
                                                             "location_id": "from_location",
                                                             "location_dest_id": "to_location"})
    t["fact_stock_moves"] = finish(fm, ["date"], ["product", "from_location", "to_location"], "date")

    t["fact_pipeline"] = extract_pipeline(o, script_uids, demo)
    clock = extract_clock(o)
    if clock is not None:
        t["dim_clock"] = clock

    if not demo:
        for name, src in (("fact_forecast", "forecast.csv"), ("dim_standard_cost", "standards.csv"),
                          ("dim_price_list", "price_list.csv"), ("fact_capacity", "capacity.csv")):
            path = LEDGER / src
            if path.exists():
                df = pd.read_csv(path)
                for col in ("week", "valid_from"):
                    if col in df:
                        df[col] = pd.to_datetime(df[col])
                t[name] = df.assign(source="engine (mock)")
        t["dim_target"] = kpi_targets(ROOT / "knowledge" / "assumptions.csv")
        plan = extract_forecast_plan(o)
        if not plan.empty:
            t["fact_forecast_plan"] = plan
            if "fact_forecast" in t:
                t["fact_forecast"] = forecast_from_plan(plan, t["fact_forecast"])
    return t


ROLL_MODELS = ("sale.order", "purchase.order", "stock.picking", "mrp.production", "account.move")


def clock_from_keys(keys: Sequence[str]) -> Optional[pd.Timestamp]:
    """The Monday after the last week the roll-forward closed (``roll:<monday>:...`` keys,
    ADR 0030), or None before the first roll. Pure (tested)."""
    weeks = [pd.Timestamp(k.split(":")[1]) for k in keys if str(k).startswith("roll:")]
    return max(weeks) + pd.Timedelta(days=7) if weeks else None


def extract_clock(o: Odoo) -> Optional[pd.DataFrame]:
    """The ERP's planning clock (ADR 0030): one row, ``as_of``; None before the first roll."""
    keys: List[str] = []
    for model in ROLL_MODELS:
        keys += [r[PPS_KEY] for r in o.search_read(model, [[PPS_KEY, "like", "roll:"]], [PPS_KEY])]
    as_of = clock_from_keys(keys)
    return None if as_of is None else pd.DataFrame({"as_of": [as_of], "source": ["weekly roll-forward"]})


def extract_forecast_plan(o: Odoo) -> pd.DataFrame:
    """The yearly demand plans held in the ERP (ADR 0022); empty if the model is missing."""
    try:
        rows = o.search_read("x_pps_demand_forecast", [], ["x_version", "x_made_on", "x_week", "x_product_id",
                                                            "x_partner_id", "x_qty_kg"])
    except OdooError:
        return pd.DataFrame()
    if not rows:
        return pd.DataFrame()
    df = pd.DataFrame(rows).rename(columns={"id": "forecast_id", "x_version": "version", "x_made_on": "made_on",
                                            "x_week": "week", "x_product_id": "product", "x_partner_id": "customer",
                                            "x_qty_kg": "qty_kg"})
    df = finish(df, ["made_on", "week"], ["product", "customer"], None)
    return df.sort_values(["week", "customer_name"]).reset_index(drop=True).assign(source="ERP (mock plan)")


def forecast_from_plan(plan: pd.DataFrame, ledger: pd.DataFrame) -> pd.DataFrame:
    """Weekly plan total from the ERP, with the ledger's demand and orders beside it.

    Weeks up to the last history week are ``history``; later ones ``forward``. Forward weeks
    the ERP doesn't hold (past next year's plan) are dropped.
    """
    end = ledger.loc[ledger["horizon"] == "history", "week"].max()
    wk = plan.groupby("week", as_index=False)["qty_kg"].sum().rename(columns={"qty_kg": "forecast"})
    extra = [c for c in ("demand", "orders_qty") if c in ledger]
    out = wk.merge(ledger[["week"] + extra], on="week", how="left")
    out["horizon"] = ["history" if w <= end else "forward" for w in out["week"]]
    return out.assign(source="ERP plan + engine (mock)")


def extract_pipeline(o: Odoo, script_uids: set, demo: bool) -> pd.DataFrame:
    """CRM opportunities (open, won and lost) when the CRM app is installed (ADR 0020)."""
    try:
        fields = o.call("crm.lead", "fields_get", attributes=["type"])
    except OdooError:
        return pd.DataFrame()                       # CRM not installed
    want = ["name", "partner_id", "stage_id", "probability", "expected_revenue", "date_open", "date_deadline",
            "date_closed", "won_status", "active", "lost_reason_id", "tag_ids", "create_uid"]
    want += [f for f in ("x_pps_expected_kg", PPS_KEY) if f in fields]
    leads = o.search_read("crm.lead", [["type", "=", "opportunity"], ["active", "in", [True, False]]], want)
    if not leads:
        return pd.DataFrame()
    tag = {t["id"]: t["name"] for t in o.search_read("crm.tag", [], ["name"])}
    df = pd.DataFrame(leads)
    df["kind"] = [", ".join(tag.get(i, "") for i in ids if tag.get(i) != "[mock]") for ids in df["tag_ids"]]
    df["created_by"] = [created_by(r, script_uids, demo) for r in leads]
    df["status"] = df["won_status"].replace({"pending": "open"})
    df = df.rename(columns={"id": "opportunity_id", "name": "opportunity", "partner_id": "partner",
                            "stage_id": "stage", "lost_reason_id": "lost_reason", "x_pps_expected_kg": "expected_kg"})
    df["probability"] = df["probability"] / 100.0
    if "expected_kg" in df:
        df["weighted_kg"] = df["expected_kg"] * df["probability"].where(df["status"] == "open", 0.0)
    df["weighted_revenue"] = df["expected_revenue"] * df["probability"].where(df["status"] == "open", 0.0)
    df = df.drop(columns=[c for c in ("tag_ids", "create_uid", PPS_KEY, "won_status") if c in df])
    return finish(df, ["date_open", "date_deadline", "date_closed"], ["partner", "stage", "lost_reason"], "date_open")


def kpi_targets(registry: Path) -> pd.DataFrame:
    """Dashboard KPI targets: the registry's ``mock_target_*`` rows (mock, labelled)."""
    reg = pd.read_csv(registry)
    rows = reg[reg["id"].str.startswith("mock_target_")]
    return pd.DataFrame({"kpi": rows["id"].str.replace("mock_target_", "", regex=False), "target": rows["value"],
                         "unit": rows["unit"], "description": rows["name"], "status": rows["status"]})


def write(tables: Dict[str, pd.DataFrame], db: str, outdir: Path) -> Path:
    import duckdb

    target = outdir / db
    target.mkdir(parents=True, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    meta = pd.DataFrame([{"extracted_at_utc": now.isoformat(), "database": db,
                          **{f"rows_{k}": len(v) for k, v in tables.items()}}])
    tables = {**tables, "meta": meta}
    tmp = target / "pps.duckdb.tmp"
    tmp.unlink(missing_ok=True)
    con = duckdb.connect(str(tmp))
    for name, df in tables.items():
        df.to_csv(target / f"{name}.csv", index=False)
        con.register("df_view", df if not df.empty else pd.DataFrame({"empty": []}))
        con.execute(f"CREATE TABLE {name} AS SELECT * FROM df_view")
        con.unregister("df_view")
    con.close()
    os.replace(tmp, target / "pps.duckdb")  # atomic: readers never see a half-written file
    return target


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", choices=("live", "demo"), default="live")
    ap.add_argument("--out", type=Path, default=OUT)
    args = ap.parse_args(argv)
    if args.source == "live":
        o = Odoo.reader()
    else:
        o = ReadOnlyOdoo()  # the demo's admin key, but the client refuses anything but reads
    tables = extract(o, demo=args.source == "demo")
    target = write(tables, o.db, args.out)
    counts = ", ".join(f"{k} {len(v)}" for k, v in tables.items())
    print(f"extracted {o.db} -> {target.relative_to(ROOT)}  ({counts})")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except OdooError as e:
        print(f"odoo error: {e}", file=sys.stderr)
        sys.exit(1)
