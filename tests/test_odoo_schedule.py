"""Production schedule writer: batching, fermenter scheduling and status (ADR 0029)."""
from __future__ import annotations

import sys
from pathlib import Path

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import odoo_schedule as sc  # noqa: E402

START = pd.Timestamp("2026-11-23")
BATCH = {"BLG-FERM": 12_000.0, "BLG-PWD": 13_000.0, "BLG-PWD-BULK": 13_000.0}
LEAD = {"BLG-FERM": 7, "BLG-PWD": 7, "BLG-PWD-BULK": 7}


def mrp(rows):
    return pd.DataFrame([{"item": i, "week": pd.Timestamp(w), "row": r, "qty": q} for i, w, r, q in rows])


def test_orders_split_into_batches_with_status_by_fence():
    plan = mrp([("BLG-PWD", "2026-11-23", "scheduled_receipts", 20_000.0),     # firm, this week
                ("BLG-PWD", "2026-11-30", "scheduled_receipts", 9_000.0),      # not a release: skipped
                ("BLG-PWD", "2026-11-30", "planned_order_releases", 26_000.0),
                ("BLG-PWD", "2026-12-07", "planned_order_releases", 5_000.0),
                ("BLG-PWD", "2026-12-21", "planned_order_releases", 5_000.0),  # past 4 weeks
                ("GLUCOSE", "2026-11-23", "planned_order_releases", 9.0)])     # bought, not made
    out = sc.schedule(plan, START, BATCH, LEAD, fermenters=3, cycle_h=144)
    assert [(b["plan_week"].strftime("%m-%d"), b["qty"], b["status"]) for b in out] == [
        ("11-23", 10_000.0, "in progress"), ("11-23", 10_000.0, "in progress"),    # 20 t in two batches
        ("11-30", 13_000.0, "firm"), ("11-30", 13_000.0, "firm"),
        ("12-07", 5_000.0, "planned")]
    assert out[0]["key"] == "sched:BLG-PWD:2026-11-23:1@20261123" and out[1]["key"] == "sched:BLG-PWD:2026-11-23:2@20261123"


def test_fermenters_run_one_batch_at_a_time():
    plan = mrp([("BLG-FERM", "2026-11-23", "planned_order_releases", 48_000.0),   # 4 batches, 3 fermenters
                ("BLG-FERM", "2026-11-30", "planned_order_releases", 12_000.0)])
    out = sc.schedule(plan, START, BATCH, LEAD, fermenters=3, cycle_h=144)
    got = [(b["resource"], b["start"].strftime("%m-%d %H"), b["status"]) for b in out]
    assert got == [("Fermenter 1", "11-23 08", "in progress"), ("Fermenter 2", "11-23 08", "in progress"),
                   ("Fermenter 3", "11-23 08", "in progress"),
                   ("Fermenter 1", "11-29 08", "firm"),        # waits 144 h for fermenter 1
                   ("Fermenter 2", "11-30 08", "firm")]        # free on 29 Nov, starts in its own week
    assert out[0]["finish"] == pd.Timestamp("2026-11-29 08:00")


def test_held_lots_are_finished_powder_released_after_the_start():
    p = pd.DataFrame({"mo_ref": ["A", "B", "C", "D", "E"],
                      "product_code": ["BLG-PWD", "BLG-PWD", "BLG-FERM", "BLG-PWD-BULK", "BLG-PWD"],
                      "state": ["done"] * 5, "qty_produced": [1.0, 2.0, 3.0, 4.0, 5.0],
                      "date_finished": pd.to_datetime(["2026-11-20", "2026-11-20", "2026-11-20", "2026-11-21",
                                                       "2026-11-10"]),
                      "qa_result": ["pass", "pass", None, "pass", "pass"],
                      "qa_released": pd.to_datetime(["2026-11-24", "2026-11-21", None, None, "2026-11-12"])})
    assert sc.held_lots(p, START)["mo_ref"].tolist() == ["A", "D"]


def test_rerun_starts_from_busy_fermenters():
    """ADR 0030: firm batches hold their fermenters; a new batch takes the first one free."""
    plan = mrp([("BLG-FERM", "2026-11-30", "planned_order_releases", 12_000.0)])
    busy = {0: pd.Timestamp("2026-12-05 08:00"), 1: pd.Timestamp("2026-12-06 08:00"), 2: pd.Timestamp("2026-12-01 20:00")}
    out = sc.schedule(plan, START, BATCH, LEAD, fermenters=3, cycle_h=144, busy=busy)
    assert [(b["resource"], b["start"]) for b in out] == [("Fermenter 3", pd.Timestamp("2026-12-01 20:00"))]


def test_busy_fermenters_from_firm_orders():
    firm = pd.DataFrame({"product_code": ["BLG-FERM", "BLG-FERM", "BLG-PWD"],
                         "origin": ["Production schedule · Fermenter 2 [mock]", "Production schedule · Fermenter 2 [mock]",
                                    "Production schedule · Downstream [mock]"],
                         "date_finished": pd.to_datetime(["2026-11-29 08:00", "2026-12-05 08:00", "2026-12-06 20:00"])})
    assert sc.busy_fermenters(firm) == {1: pd.Timestamp("2026-12-05 08:00")}
