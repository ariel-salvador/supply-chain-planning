"""Compare clear to build with Odoo's component status on the same orders (ADR 0028).

    .venv/bin/python scripts/odoo_ctb_check.py create   # back up first: make odoo-backup
    .venv/bin/python scripts/odoo_ctb_check.py cancel

``create`` writes one manufacturing order per planned build in ``plan_ctb_builds`` into
pps_live (append-only, as pps-bot, keyed ``ctb:<build>``), confirms them in start-date
order, reads Odoo's component status per order and per component line, and writes the
comparison to ``outputs/marts/pps_live/odoo_ctb_compare.csv`` (gitignored). ``cancel``
cancels those orders; they stay in the ERP as cancelled records. Rerunning ``create``
reuses existing orders, so the comparison reflects their current state.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path
from typing import Optional, Sequence

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from odoo_client import PPS_KEY, Odoo  # noqa: E402

FOLDER = ROOT / "outputs" / "marts" / "pps_live"
CTX = {"tracking_disable": True, "mail_notrack": True, "mail_create_nolog": True,
       "mail_auto_subscribe_no_notify": True}
MO_FIELDS = ["name", "state", "date_start", "product_qty", "reservation_state",
             "components_availability", "components_availability_state", PPS_KEY]
MOVE_FIELDS = ["product_id", "product_uom_qty", "quantity", "forecast_availability", "forecast_expected_date", "state"]


def builds() -> pd.DataFrame:
    import duckdb
    with duckdb.connect(str(FOLDER / "pps.duckdb"), read_only=True) as con:
        return con.execute("select * from plan_ctb_builds order by need_date, build").df()


def create(o: Odoo) -> pd.DataFrame:
    b = builds()
    prod = {p["default_code"]: p["id"] for p in o.search_read("product.product", [["default_code", "!=", False]],
                                                              ["default_code"])}
    code = {v: k for k, v in prod.items()}
    bom = {r[PPS_KEY].split(":", 1)[1]: r["id"] for r in o.search_read("mrp.bom", [[PPS_KEY, "like", "bom:"]], [PPS_KEY])}
    rows = []
    for r in b.itertuples():                       # in start-date order: Odoo reserves in confirm order
        vals = {"product_id": prod[r.product], "product_qty": round(float(r.planned_qty), 4), "bom_id": bom[r.product],
                "date_start": pd.Timestamp(r.need_date).strftime("%Y-%m-%d 08:00:00"),
                "origin": f"Clear-to-build check {r.build} [mock]"}
        mid, _ = o.ensure("mrp.production", f"ctb:{r.build}", vals)
        mo = o.call("mrp.production", "read", ids=[mid], fields=MO_FIELDS)[0]
        if mo["state"] == "draft":
            o.call("mrp.production", "action_confirm", ids=[mid], context=CTX)
        mo = o.call("mrp.production", "read", ids=[mid], fields=MO_FIELDS)[0]
        moves = o.search_read("stock.move", [["raw_material_production_id", "=", mid]], MOVE_FIELDS)
        for m in moves:
            rows.append({"build": r.build, "mo": mo["name"], "mo_state": mo["state"],
                         "odoo_status": mo["components_availability_state"],
                         "odoo_status_text": mo["components_availability"], "reservation_state": mo["reservation_state"],
                         "ctb_status": r.status, "can_do_qty": r.can_do_qty, "limiting_part": r.limiting_part,
                         "part": code.get(m["product_id"][0], m["product_id"][1]), "required": m["product_uom_qty"],
                         "reserved": m["quantity"], "part_forecast": m["forecast_availability"],
                         "part_expected": m["forecast_expected_date"], "move_state": m["state"]})
    out = pd.DataFrame(rows)
    out.to_csv(FOLDER / "odoo_ctb_compare.csv", index=False)
    return out


def cancel(o: Odoo) -> int:
    mos = o.search_read("mrp.production", [[PPS_KEY, "like", "ctb:"], ["state", "not in", ["done", "cancel"]]], ["id"])
    for m in mos:
        o.call("mrp.production", "action_cancel", ids=[m["id"]], context=CTX)
    left = o.search_read("mrp.production", [[PPS_KEY, "like", "ctb:"], ["state", "!=", "cancel"]], ["name"])
    print(f"cancelled {len(mos)} orders; not cancelled: {[m['name'] for m in left]}")
    return len(left)


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("action", choices=("create", "cancel"))
    args = ap.parse_args(argv)
    o = Odoo.live()
    if args.action == "cancel":
        return 1 if cancel(o) else 0
    out = create(o)
    summary = out.groupby("build", sort=False).first()[["mo", "odoo_status", "odoo_status_text", "ctb_status",
                                                          "can_do_qty", "limiting_part"]]
    print(summary.to_string())
    return 0


if __name__ == "__main__":
    sys.exit(main())
