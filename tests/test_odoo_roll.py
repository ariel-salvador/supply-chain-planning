"""Weekly roll-forward (ADR 0030): hand-checkable rules of the week's simulation."""
from __future__ import annotations

import sys
from pathlib import Path

import pandas as pd
import pytest

from conftest import BLG
from ppsim.config import load_config

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import odoo_extract as ex  # noqa: E402
import odoo_roll as rl  # noqa: E402

START = pd.Timestamp("2026-11-23")


@pytest.fixture(scope="module")
def cfg():
    return load_config(BLG)


def ts(x):
    return pd.Timestamp(x)


def production(rows):
    cols = ["mo_id", "mo_ref", "product_code", "state", "product_qty", "date_start", "date_finished", "origin"]
    df = pd.DataFrame(rows, columns=cols)
    df["date_start"], df["date_finished"] = pd.to_datetime(df["date_start"]), pd.to_datetime(df["date_finished"])
    return df


NO_RECEIPTS = pd.DataFrame(columns=["order_ref", "product_code", "qty", "date_expected"])
NO_SALES = pd.DataFrame(columns=["order_ref", "product_code", "qty_ordered", "date_promised"])
NO_HELD = pd.DataFrame(columns=["mo_ref", "product_code", "qty", "qa_released"])
NO_COMPS = pd.DataFrame(columns=["mo_id", "product_code", "qty_required", "picked"])


def test_clock_is_the_monday_after_the_last_rolled_week():
    assert ex.clock_from_keys(["hist:so:x", "qa:hold:WH/MO/1"]) is None
    assert ex.clock_from_keys(["roll:2026-11-23:so:c_brands", "roll:2026-11-30:po:Mill"]) == ts("2026-12-07")


def test_powder_waits_for_broth_from_the_fermenter(cfg):
    """A firm powder run starts only once the running batch has made its broth."""
    p = production([(1, "F1", "BLG-FERM", "progress", 12_000.0, "2026-11-23 08:00", "2026-11-26 08:00",
                     "Production schedule · Fermenter 1 [mock]"),
                    (2, "P1", "BLG-PWD", "confirmed", 9_000.0, "2026-11-24 08:00", "2026-11-28 08:00",
                     "Production schedule · Downstream [mock]")])
    comps = pd.DataFrame({"mo_id": [2], "product_code": ["BLG-FERM"], "qty_required": [7_920.0], "picked": [False]})
    w = rl.simulate(cfg, START, p, comps, {}, NO_RECEIPTS, NO_SALES, NO_HELD, seed=1)
    fin = {f["mo_ref"]: f for f in w.finishes}
    start = {s["mo_ref"]: s for s in w.starts}
    assert "F1" in fin and fin["F1"]["qty_out"] > 0
    assert start["P1"]["start"] >= fin["F1"]["when"]              # not before the broth exists
    assert start["P1"]["late_reason"] == rl.LATE_BROTH            # it slipped more than half a day


def test_fermenter_runs_one_batch_at_a_time(cfg):
    p = production([(1, "F1", "BLG-FERM", "progress", 12_000.0, "2026-11-23 08:00", "2026-11-29 08:00",
                     "Production schedule · Fermenter 1 [mock]"),
                    (2, "F2", "BLG-FERM", "confirmed", 12_000.0, "2026-11-24 08:00", "2026-11-30 08:00",
                     "Production schedule · Fermenter 1 [mock]")])
    w = rl.simulate(cfg, START, p, NO_COMPS, {}, NO_RECEIPTS, NO_SALES, NO_HELD, seed=1)
    f1 = next(f for f in w.finishes if f["mo_ref"] == "F1")
    f2 = next(s for s in w.starts if s["mo_ref"] == "F2")
    assert f2["start"] >= f1["when"]


def test_orders_ship_when_released_stock_covers_them(cfg):
    sales = pd.DataFrame({"order_ref": ["S1", "S2"], "product_code": ["BLG-PWD", "BLG-PWD"],
                          "qty_ordered": [5_000.0, 9_000.0],
                          "date_promised": pd.to_datetime(["2026-11-24 12:00", "2026-11-25 12:00"])})
    held = pd.DataFrame({"mo_ref": ["L1"], "product_code": ["BLG-PWD"], "qty": [8_000.0],
                         "qa_released": pd.to_datetime(["2026-11-26 09:00"])})
    w = rl.simulate(cfg, START, production([]), NO_COMPS, {"BLG-PWD": 6_000.0}, NO_RECEIPTS, sales, held, seed=1)
    got = {s["order_ref"]: s["when"] for s in w.shipments}
    assert got["S1"] == ts("2026-11-24 12:00")                    # on time from stock
    assert got["S2"] == ts("2026-11-26 09:00")                    # waits for the QA release: 1,000 + 8,000
    assert not w.late


def test_unshipped_orders_are_reported_late(cfg):
    sales = pd.DataFrame({"order_ref": ["S1"], "product_code": ["BLG-PWD"], "qty_ordered": [5_000.0],
                          "date_promised": pd.to_datetime(["2026-11-24 12:00"])})
    w = rl.simulate(cfg, START, production([]), NO_COMPS, {"BLG-PWD": 100.0}, NO_RECEIPTS, sales, NO_HELD, seed=1)
    assert not w.shipments and w.late[0]["ref"] == "S1"


def test_receipts_arrive_when_due_and_overdue_ones_on_monday(cfg):
    r = pd.DataFrame({"order_ref": ["P1", "P2", "P3"], "product_code": ["GLUCOSE"] * 3, "qty": [1.0, 2.0, 3.0],
                      "date_expected": pd.to_datetime(["2026-11-10 12:00", "2026-11-26 12:00", "2026-12-08 12:00"])})
    w = rl.simulate(cfg, START, production([]), NO_COMPS, {}, r, NO_SALES, NO_HELD, seed=1)
    assert [(x["order_ref"], x["when"]) for x in w.receipts] == [("P1", ts("2026-11-23 12:00")),
                                                                 ("P2", ts("2026-11-26 12:00"))]


def test_customers_order_on_their_cadence(cfg):
    """Due weeks follow the history's cadence; size is the demand plan for the covered weeks."""
    h = cfg.history
    due = START + pd.Timedelta(weeks=h.order_lead_weeks)
    weeks = [due + pd.Timedelta(weeks=i) for i in range(8)]
    names = {cid: f"Customer {cid}" for cid in h.customers}
    fc = pd.DataFrame([{"customer_name": names[cid], "product_code": p.sku or cfg.demand.item, "week": w, "qty_kg": 1_000.0}
                       for cid, p in h.customers.items() for w in weeks])
    price = {(names[cid], p.sku or cfg.demand.item): 10.0 for cid, p in h.customers.items()}
    out = rl.customer_orders(cfg, START, fc, price, names)
    idx = (due - pd.Timestamp(h.start)).days // 7
    expect = [cid for k, (cid, p) in enumerate(h.customers.items()) if (idx - k % p.every_weeks) % p.every_weeks == 0]
    assert [o["customer"] for o in out] == expect
    for o in out:
        p = h.customers[o["customer"]]
        assert o["date_promised"] > o["date_order"] and o["key"].startswith("roll:2026-11-23:so:")
        if not (p.order_cv or cfg.demand.noise_cv):
            assert o["qty"] == pytest.approx(1_000.0 * p.every_weeks, abs=1_000)


def test_purchases_group_the_order_now_lines_by_supplier():
    a = pd.DataFrame({"item": ["A", "B", "C"], "status": ["Order now", "Order now", "Order soon"],
                      "supplier": ["S1", "S1", "S2"], "suggested_qty": [10.0, 5.0, 7.0], "lead_time_weeks": [1, 2, 1]})
    out = rl.purchases(a, START)
    assert len(out) == 1 and [ln["item"] for ln in out[0]["lines"]] == ["A", "B"]
    assert out[0]["lines"][1]["date_planned"] == ts("2026-12-07 12:00")


def test_held_now_matches_lots_to_the_hold_location():
    prod = pd.DataFrame({"mo_ref": ["A", "B", "C"], "product_code": ["BLG-PWD"] * 3, "state": ["done"] * 3,
                         "qty_produced": [100.0, 200.0, 300.0], "qa_result": ["Released"] * 3,
                         "date_finished": pd.to_datetime(["2026-11-18", "2026-11-20", "2026-11-21"]),
                         "qa_released": pd.to_datetime(["2026-11-20", "2026-11-24", "2026-11-25"])})
    stock = pd.DataFrame({"product_code": ["BLG-PWD"], "location_name": ["WH/Quality Hold"], "quantity": [500.0]})
    assert rl.held_now(prod, stock, START)["mo_ref"].tolist() == ["B", "C"]     # A was released before the week
