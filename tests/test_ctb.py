"""Clear to build: hand-checkable cases (ADR 0028)."""
from __future__ import annotations

import pandas as pd
import pytest

from ppsim.ctb import Build, CTBInputs, OpenPO, clear_to_build, summary

W0 = pd.Timestamp("2027-01-04")          # week 0 (a Monday)


def wk(n: int) -> pd.Timestamp:
    return W0 + pd.Timedelta(weeks=n)


def spec_inputs(builds):
    """Part X: 120 on hand, PO 1 for 50 due week 2, PO 2 for 100 due week 5; 2 X per unit."""
    return CTBInputs(builds=builds, per_unit={"A": {"X": 2.0}, "B": {"X": 2.0}}, on_hand={"X": 120.0},
                     pos=[OpenPO("PO 1", "X", 50.0, wk(2)), OpenPO("PO 2", "X", 100.0, wk(5))],
                     price={"A": 10.0, "B": 10.0})


def test_spec_case_one_build_short():
    b, s = clear_to_build(spec_inputs([Build("A-w3", "A", 100, wk(3))]))
    row = b.iloc[0]
    # available by week 3 = 120 + 50 = 170 -> can-do floor(170 / 2) = 85, short 200 - 170 = 30
    assert row["can_do_qty"] == 85
    assert not row["ctb"] and row["flag"] == "red" and row["limiting_part"] == "X"
    assert row["revenue_at_risk"] == pytest.approx(15 * 10.0)
    assert len(s) == 1
    line = s.iloc[0]
    assert line["qty_short"] == pytest.approx(30)
    assert line["recovery_po"] == "PO 2" and line["recovery_date"] == wk(5)
    assert line["days_late"] == 14 and line["flag"] == "red"
    assert line["action"] == "Pull in PO 2"


def test_shared_part_goes_to_the_earlier_build_first():
    # B (week 4, 50 units = 100 X) listed first, but A needs it sooner (week 3)
    b, s = clear_to_build(spec_inputs([Build("B-w4", "B", 50, wk(4)), Build("A-w3", "A", 100, wk(3))]))
    a, bb = b.set_index("build").loc["A-w3"], b.set_index("build").loc["B-w4"]
    assert a["can_do_qty"] == 85                       # A takes all 170 available by week 3
    assert bb["can_do_qty"] == 0                       # nothing left for B: no double counting
    assert list(b["build"]) == ["A-w3", "B-w4"]
    # B's recovery: cumulative need 300 vs 270 of supply in total -> no PO covers it
    sb = s.set_index("build").loc["B-w4"]
    assert sb["qty_short"] == pytest.approx(100)
    assert sb["recovery_po"] is None and sb["action"] == "No PO yet: place one"
    assert summary(b, s)["revenue_at_risk"] == pytest.approx(15 * 10 + 50 * 10)


def test_priority_breaks_ties_on_the_same_need_date():
    inp = spec_inputs([Build("B", "B", 60, wk(3), priority=2), Build("A", "A", 60, wk(3), priority=1)])
    b, _ = clear_to_build(inp)
    got = b.set_index("build")["can_do_qty"]
    assert got["A"] == 60 and got["B"] == 25           # 170 - 120 = 50 X left -> 25 units


def test_limiting_part_is_the_scarcest_and_attrition_counts():
    inp = CTBInputs(builds=[Build("A", "A", 100, wk(1))], per_unit={"A": {"X": 1.0, "Y": 3.0}},
                    on_hand={"X": 100.0, "Y": 240.0}, pos=[], attrition={"X": 0.10})
    b, s = clear_to_build(inp)
    # X: 100 / 1.1 -> 90; Y: 240 / 3 -> 80, so Y limits
    assert b.iloc[0]["can_do_qty"] == 80 and b.iloc[0]["limiting_part"] == "Y"
    assert set(s["part"]) == {"X", "Y"}
    assert s.set_index("part").loc["X", "qty_short"] == pytest.approx(10.0)


def test_flags_green_and_yellow():
    base = dict(per_unit={"A": {"X": 1.0}}, price={"A": 1.0})
    on_hand = clear_to_build(CTBInputs(builds=[Build("A", "A", 10, wk(2))], on_hand={"X": 10.0}, pos=[], **base))[0]
    assert on_hand.iloc[0]["flag"] == "green"
    # clear only because a PO lands 2 days before the need date
    tight = clear_to_build(CTBInputs(builds=[Build("A", "A", 10, wk(2))], on_hand={},
                                     pos=[OpenPO("P", "X", 10, wk(2) - pd.Timedelta(days=2))], **base))[0]
    assert tight.iloc[0]["flag"] == "yellow"
    early = clear_to_build(CTBInputs(builds=[Build("A", "A", 10, wk(2))], on_hand={},
                                     pos=[OpenPO("P", "X", 10, wk(0))], **base))[0]
    assert early.iloc[0]["flag"] == "green"
    single = clear_to_build(CTBInputs(builds=[Build("A", "A", 10, wk(2))], on_hand={"X": 10.0}, pos=[],
                                      suppliers={"X": 1}, **base))[0]
    assert single.iloc[0]["flag"] == "yellow"


def test_needed_inside_lead_time():
    inp = spec_inputs([Build("A-w3", "A", 100, wk(3))])
    inp.pos = [OpenPO("PO 1", "X", 50.0, wk(2))]
    inp.as_of, inp.lead_time_days = W0, {"X": 28}
    _, s = clear_to_build(inp)
    assert bool(s.iloc[0]["needed_inside_lead_time"])
    assert s.iloc[0]["action"].startswith("No PO covers it in time")
    inp.lead_time_days = {"X": 7}                      # one-week lead time: still time to order
    _, s = clear_to_build(inp)
    assert not bool(s.iloc[0]["needed_inside_lead_time"])
    assert s.iloc[0]["action"] == f"No PO yet: order by {wk(2):%d %b}"
