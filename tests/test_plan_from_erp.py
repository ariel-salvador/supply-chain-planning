"""Re-planning from the ERP position (ADR 0024): hand-checkable state and scenario rules."""
import importlib.util
import sys

import numpy as np
import pandas as pd
import pytest

from conftest import BLG, ROOT
from ppsim.config import load_config
from ppsim.pipeline import run
from ppsim.state import PlanState, apply_state, months_through_next_year, orders_array

spec = importlib.util.spec_from_file_location("plan_from_erp", ROOT / "scripts" / "plan_from_erp.py")
pe = importlib.util.module_from_spec(spec)
sys.modules["plan_from_erp"] = pe
spec.loader.exec_module(pe)

START = pd.Timestamp("2026-11-23")


@pytest.fixture(scope="module")
def cfg():
    return load_config(BLG)


def tables():
    weeks = pd.date_range("2026-11-09", periods=70, freq="7D")
    plan = pd.DataFrame({"week": list(weeks) * 2, "qty_kg": [10_000.0] * 70 + [20_000.0] * 70})
    return {
        "fact_forecast": pd.DataFrame({"week": pd.to_datetime(["2026-11-09", "2026-11-16", "2026-11-23"]),
                                       "horizon": ["history", "history", "forward"]}),
        "fact_forecast_plan": plan,
        "fact_sales": pd.DataFrame({"date_promised": pd.to_datetime(["2026-11-25", "2026-12-02", "2026-11-18"]),
                                    "date_delivered": [pd.NaT, pd.NaT, pd.Timestamp("2026-11-18")],
                                    "qty_ordered": [5_000.0, 7_000.0, 9_000.0]}),
        "fact_stock": pd.DataFrame({"product_code": ["BLG-PWD", "BLG-FERM", "GLUCOSE", "GLUCOSE"],
                                    "location_name": ["WH/Stock", "WH/Stock", "WH/Stock", "Partners/Vendors"],
                                    "quantity": [60_000.0, 36_000.0, 500_000.0, 1.0]}),
        "fact_purchases": pd.DataFrame({"order_ref": ["P1", "P2", "P3", "P4"],
                                        "product_code": ["GLUCOSE", "GLUCOSE", "NH3", "NH3"],
                                        "date_planned": pd.to_datetime(["2026-12-03", "2026-11-10", "2026-11-12",
                                                                        "2026-11-16"]),
                                        "qty_ordered": [250_000.0, 250_000.0, 1_000.0, 500.0],
                                        "qty_received": [0.0, 100_000.0, 1_000.0, 0.0],
                                        "vendor_name": ["Mill", "Mill", "Chem", "Chem"]}),
        # pending inbound moves: P2 was short-shipped and closed (no backorder), so only P1
        # and the overdue P4 are still to come
        "fact_open_receipts": pd.DataFrame({"order_ref": ["P1", "P4"], "product_code": ["GLUCOSE", "NH3"],
                                            "qty": [250_000.0, 500.0],
                                            "date_expected": pd.to_datetime(["2026-12-03", "2026-11-16"])}),
    }


def test_state_starts_the_week_after_the_actuals(cfg):
    st = pe.build_state(tables(), cfg)
    assert st.start == "2026-11-23"
    assert st.forecast[0] == 30_000.0 and len(st.forecast) == 68          # weekly totals from the start
    assert st.orders == {0: 5_000.0, 1: 7_000.0}                          # open orders only, by promised week
    assert st.on_hand == {"BLG-PWD": 60_000.0, "GLUCOSE": 500_000.0}      # internal stock; broth is WIP
    # pending receipts by expected week; an overdue one lands in week 0; a PO line short-shipped
    # and closed without a backorder is not supply (ADR 0028)
    assert st.receipts["GLUCOSE"] == {1: 250_000.0}
    assert st.receipts["NH3"] == {0: 500.0}
    # fermented broth becomes a firm powder receipt at the cited yield
    per = next(b.qty_per for b in cfg.bom if b.parent == "BLG-PWD" and b.component == "BLG-FERM")
    wip = sum(st.receipts[k][0] for k in cfg.demand.skus())                      # packed into SKUs by mix
    assert wip == pytest.approx(36_000.0 / per)
    assert st.receipts["BLG-PWD-BULK"][0] == pytest.approx(36_000.0 / per * cfg.demand.skus()["BLG-PWD-BULK"])
    assert st.sop_months == 14                                            # Nov 2026 through Dec 2027


def test_quality_hold_is_a_receipt_not_stock(cfg):
    t = tables()
    t["fact_stock"] = pd.concat([t["fact_stock"], pd.DataFrame(
        {"product_code": ["BLG-PWD"], "location_name": ["WH/Quality Hold"], "quantity": [8_000.0]})])
    st = pe.build_state(t, cfg)
    assert st.on_hand["BLG-PWD"] == 60_000.0                              # held lots aren't available
    base = pe.build_state(tables(), cfg).receipts["BLG-PWD"][0]
    assert st.receipts["BLG-PWD"][0] == pytest.approx(base + 8_000.0)     # due at release, this week


def test_months_through_next_year():
    assert months_through_next_year("2026-11-23") == 14
    assert months_through_next_year("2027-01-04") == 24


def test_apply_state_replaces_stock_and_receipts(cfg):
    st = PlanState(start="2026-11-23", forecast=np.full(60, 1.0), on_hand={"GLUCOSE": 5.0},
                   receipts={"NH3": {2: 7.0}}, sop_months=14)
    c = apply_state(cfg, st)
    assert c.start == "2026-11-23" and c.sop_months == 14
    assert c.items["GLUCOSE"].planning.on_hand == 5.0 and c.items["BLG-PWD"].planning.on_hand == 0.0
    assert c.items["NH3"].planning.scheduled_receipts == {2: 7.0}
    assert c.items["GLUCOSE"].planning.scheduled_receipts == {}
    assert orders_array(PlanState("2026-11-23", np.zeros(1), orders={0: 3.0, 5: 4.0}), 3).tolist() == [3.0, 0.0, 0.0]
    with pytest.raises(ValueError, match="Monday"):
        apply_state(cfg, PlanState(start="2026-11-24", forecast=np.zeros(1)))


def test_engine_plans_from_the_state(cfg):
    st = pe.build_state(tables(), cfg)
    res = run(cfg, state=st, fetch_prices=False)
    assert str(res.sop.index[0]) == "2026-11" and len(res.sop) == 14
    t = res.mps.table
    assert t.loc["forecast"].iloc[0] == 30_000.0
    assert t.loc["customer_orders"].iloc[:2].tolist() == [5_000.0, 7_000.0]
    wip = sum(st.receipts[k][0] for k in cfg.demand.skus())
    assert t.loc["firm_mps"].iloc[0] == pytest.approx(wip)
    # inside the demand time fence only booked orders count; after it, the greater of forecast and orders
    assert t.loc["projected_demand"].iloc[0] == 5_000.0 and t.loc["projected_demand"].iloc[1] == 30_000.0
    assert t.loc["projected_available_balance"].iloc[0] == pytest.approx(60_000.0 + wip - 5_000.0)
    with pytest.raises(ValueError, match="forecast covers"):
        run(cfg, state=PlanState(start="2026-11-23", forecast=np.zeros(10), sop_months=14), fetch_prices=False)


def test_pipeline_adds_volume_from_the_week_after_expected_close():
    pipe = pd.DataFrame({"status": ["open", "open", "won", "open"],
                         "kind": ["New business", "New business, Via distributor", "New business", "Renewal"],
                         "date_deadline": pd.to_datetime(["2026-12-01", "2026-11-01", "2026-12-01", "2026-12-01"]),
                         "expected_kg": [52_000.0, 104_000.0, 52_000.0, 52_000.0],
                         "weighted_kg": [26_000.0, 52_000.0, 0.0, 46_800.0]})
    full = pe.pipeline_weekly(pipe, START, 4, weighted=False)
    assert full.tolist() == [2_000.0, 2_000.0, 3_000.0, 3_000.0]   # overdue deal from week 0; Dec-1 close from week 2
    assert pe.pipeline_weekly(pipe, START, 4, weighted=True).tolist() == [1_000.0, 1_000.0, 1_500.0, 1_500.0]
    assert pe.pipeline_weekly(None, START, 3, True).tolist() == [0.0, 0.0, 0.0]


def test_material_actions_follow_the_kanban_and_the_lead_time():
    weeks = list(pd.date_range("2026-11-23", periods=6, freq="7D"))
    gross = {"A": np.array([10.0] * 6), "B": np.array([0, 0, 60.0, 0, 0, 0]), "C": np.array([30.0] * 6),
             "D": np.array([1.0] * 6)}
    rcpt = {"A": np.array([0, 0, 0, 0, 0, 0.0])}
    on_hand = {"A": 45.0, "B": 50.0, "C": 20.0, "D": 100.0}
    levels = {"A": (25.0, 60.0), "B": (20.0, 80.0), "C": (40.0, 90.0), "D": (5.0, 120.0)}
    proj, acts = pe.material_actions(weeks, gross, rcpt, on_hand, levels, {"A": 1, "B": 1, "C": 2, "D": 1},
                                     {"A": "s1"}, lot=lambda i, q: float(np.ceil(q / 5) * 5))
    a = acts.set_index("item")
    # A: 35, 25, 15 ... falls below min 25 in week index 2 -> order then, up to max 60 (+45 -> lot of 5)
    assert a.loc["A", "status"] == "Order soon" and a.loc["A", "order_by"] == weeks[2]
    assert a.loc["A", "suggested_qty"] == 45.0 and a.loc["A", "supplier"] == "s1"
    # B: one batch takes it from 50 to -10 in week 2; above the min until then, so order by
    # the lead time before the shortage (week 1), not when it crosses the min (week 2)
    assert a.loc["B", "order_by"] == weeks[1] and a.loc["B", "first_shortage"] == weeks[2]
    # C: below its min already, and short in week 0, inside its 2-week lead time -> expedite
    assert a.loc["C", "status"] == "Expedite"
    assert a.loc["D", "status"] == "Covered" and pd.isna(a.loc["D", "first_shortage"])
    assert list(acts["status"]) == sorted(acts["status"], key=["Expedite", "Order now", "Order soon", "Covered"].index)
    assert len(proj) == 4 * 6 and proj[proj["item"] == "A"]["projected_on_hand"].iloc[0] == 35.0


def test_ctb_checks_each_order_at_its_own_level(cfg):
    """Fermentation batches need the media; powder runs need bags (ADR 0028)."""
    from ppsim.state import PlanState
    mrp = pd.DataFrame({"item": ["BLG-FERM", "BLG-PWD", "BLG-PWD", "BLG-FERM"],
                        "row": ["planned_order_releases", "scheduled_receipts", "planned_order_releases",
                                "planned_order_releases"],
                        "qty": [1_000.0, 2_500.0, 500.0, 9_999.0],
                        "week": pd.to_datetime(["2026-11-30", "2026-11-23", "2026-12-07", "2026-12-21"])})
    state = PlanState(start="2026-11-23", forecast=np.zeros(4), on_hand={"BAG-25KG": 100.0, "MF-MEMBRANE-SET": 9.0,
                                                                          "UFDF-MEMBRANE-SET": 9.0, "FILTER-CLOTH-SET": 9.0})
    po = pd.DataFrame({"order_ref": ["P1"], "product_code": ["BAG-25KG"], "open_qty": [20.0],
                       "date_planned": pd.to_datetime(["2026-12-01"]), "vendor_name": ["V"]})
    sales = pd.DataFrame({"date_order": pd.to_datetime(["2026-11-01"] * 2), "product_code": ["BLG-PWD", "BLG-PWD-BULK"],
                          "qty_ordered": [100.0, 100.0], "price_unit": [14.0, 13.0]})
    out = pe.ctb_tables(cfg, state, mrp, po, sales, None)
    b = out["plan_ctb_builds"].set_index("build")
    assert len(b) == 3                                  # the 21 Dec batch is past the 4-week horizon
    # 25 kg bags, one per 25 kg: the firm 2,500 kg run takes the 100 on hand
    assert b.loc["BLG-PWD 23 Nov (firm)", "ctb"]
    # the 7 Dec run needs 20 more bags: only the P1 receipt is left
    assert b.loc["BLG-PWD 07 Dec", "ctb"] and b.loc["BLG-PWD 07 Dec", "stage"] == "Powder"
    ferm = b.loc["BLG-FERM 30 Nov"]
    assert not ferm["ctb"] and ferm["stage"] == "Fermentation" and ferm["can_do_qty"] == 0
    s = out["plan_ctb_shortages"]
    assert "BAG-25KG" not in set(s["part"]) and "BLG-FERM" not in set(s["part"])
    assert "GLUCOSE" in set(s[s["product"] == "BLG-FERM"]["part"])
    assert ferm["revenue_at_risk"] > 1_000 * 13.0      # a kg of rBLG is worth more than a kg of powder


def test_open_receipts_carry_the_vendor():
    r = pe.open_receipts(tables())
    assert list(r["order_ref"]) == ["P1", "P4"] and list(r["vendor_name"]) == ["Mill", "Chem"]
    assert pe.open_receipts({**tables(), "fact_open_receipts": pd.DataFrame()}).empty


def test_inventory_by_stage(cfg):
    stock = pd.DataFrame({"product_code": ["GLUCOSE", "BLG-FERM", "BLG-PWD", "BLG-PWD", "MF-MEMBRANE-SET", "GLUCOSE"],
                          "location_name": ["WH/Stock", "WH/Stock", "WH/Stock", "WH/Quality Hold", "WH/Stock",
                                            "Partners/Vendors"],
                          "quantity": [1_000.0, 300.0, 500.0, 80.0, 1.0, 9.0]})
    production = pd.DataFrame({"mo_id": [1, 2], "state": ["progress", "confirmed"]})
    comps = pd.DataFrame({"mo_id": [1, 2, 1], "product_code": ["GLUCOSE", "GLUCOSE", "BLG-FERM"],
                          "qty_issued_or_reserved": [200.0, 400.0, 300.0], "picked": [True, False, True]})
    std = {"GLUCOSE": 0.5, "BLG-FERM": 3.0, "BLG-PWD": 10.0, "MF-MEMBRANE-SET": 1_000.0}
    df = pe.inventory_by_stage(cfg, stock, comps, production, std)
    got = {(r.stage, r.item): r.qty for r in df.itertuples()}
    assert got == {("Raw Materials", "GLUCOSE"): 800.0,          # 200 issued to the running batch
                   ("Work in Process", "GLUCOSE"): 200.0,        # reserved for a firm batch is still raw
                   ("Work in Process", "BLG-FERM"): 300.0,
                   ("Quality Hold", "BLG-PWD"): 80.0, ("Finished Goods", "BLG-PWD"): 500.0,
                   ("MRO Spares", "MF-MEMBRANE-SET"): 1.0}
    assert df["value_usd"].sum() == pytest.approx(1_000 * 0.5 + 300 * 3 + 580 * 10 + 1_000)
    assert df["stage"].tolist()[0] == "Raw Materials"


def test_schedule_table_joins_status_and_clear_to_build():
    production = pd.DataFrame({
        "mo_ref": ["M1", "M2", "M3", "M0"], "product_code": ["BLG-FERM", "BLG-FERM", "BLG-PWD", "BLG-PWD"],
        "state": ["progress", "confirmed", "draft", "done"], "product_qty": [12_000.0, 12_000.0, 9_000.0, 1.0],
        "origin": ["Production schedule · Fermenter 1 [mock]", "Production schedule · Fermenter 1 [mock]",
                   "Production schedule · Downstream [mock]", None],
        "plan_key": ["sched:BLG-FERM:2026-11-23:1", "sched:BLG-FERM:2026-11-23:2", "sched:BLG-PWD:2026-11-30:1", None],
        "erp_availability": ["available", "late", None, None],
        "date_start": pd.to_datetime(["2026-11-23 08:00", "2026-11-29 08:00", "2026-11-30 08:00", "2026-11-01 08:00"]),
        "date_finished": pd.to_datetime(["2026-11-29 08:00", "2026-12-05 08:00", "2026-12-06 20:00", "2026-11-02 08:00"])})
    ctb = pd.DataFrame({"product": ["BLG-FERM", "BLG-PWD"], "need_date": pd.to_datetime(["2026-11-23", "2026-11-30"]),
                        "status": ["Clear", "Short"], "limiting_part": ["", "BAG-25KG"]})
    t = pe.schedule_table(production, ctb)
    assert t["mo_ref"].tolist() == ["M1", "M2", "M3"]                    # done orders left out
    assert t["status"].tolist() == ["In progress", "Firm", "Planned"]
    assert t["resource"].tolist() == ["Fermenter 1", "Fermenter 1", "Downstream"]
    assert t["erp_availability"].tolist()[:2] == ["Ready", "Late"]
    assert t["ctb_status"].tolist() == ["Clear", "Clear", "Short"]       # the batch's order week
    assert t["limiting_part"].tolist()[2] == "BAG-25KG"


# -- firm production orders read back from the ERP (ADR 0030) ------------------------------
def test_receipt_week_counts_output_from_the_week_after_it_finishes():
    fin = pd.Series(pd.to_datetime(["2026-11-29 20:00",     # Sunday night: next week
                                    "2026-11-30 08:00",     # Monday morning: still that week
                                    "2026-12-01 08:00",     # Tuesday: the week after
                                    "2026-11-20 08:00",     # overdue: now
                                    "2026-11-23 00:00"]))
    assert pe.receipt_week(fin, START).tolist() == [1, 1, 2, 0, 0]


def _production():
    return pd.DataFrame({
        "mo_id": [1, 2, 3, 4], "mo_ref": ["M1", "M2", "M3", "M4"],
        "product_code": ["BLG-FERM", "BLG-PWD", "BLG-PWD", "BLG-PWD"],
        "state": ["progress", "confirmed", "draft", "done"], "product_qty": [12_000.0, 9_000.0, 9_000.0, 5.0],
        "date_start": pd.to_datetime(["2026-11-23 08:00", "2026-11-30 08:00", "2026-12-07 08:00", "2026-11-01 08:00"]),
        "date_finished": pd.to_datetime(["2026-11-29 08:00", "2026-12-06 20:00", "2026-12-13 20:00", "2026-11-02 08:00"])})


def _comps():
    return pd.DataFrame({"mo_id": [1, 2, 2, 1], "product_code": ["GLUCOSE", "BLG-FERM", "BAG-25KG", "ELECTRICITY"],
                         "qty_required": [100_000.0, 7_920.0, 360.0, 5_000.0]})


def test_mo_supply_reads_firm_orders_only(cfg):
    rec, needs = pe.mo_supply(_production(), _comps(), START, cfg)
    # the running batch lands next week; the firm run the week after; drafts and done orders aren't read
    assert rec == {"BLG-FERM": {1: 12_000.0}, "BLG-PWD": {2: 9_000.0}}
    # inputs by the week the order starts; utilities are metered, not stocked
    assert needs == {"GLUCOSE": {0: 100_000.0}, "BLG-FERM": {1: 7_920.0}, "BAG-25KG": {1: 360.0}}


def test_allocate_takes_stock_then_receipts_then_waits():
    on, rec = pe.allocate({"A": 50.0, "B": 0.0, "C": 0.0}, {"A": {1: 100.0}, "B": {3: 40.0}},
                          {"A": {1: 120.0}, "B": {1: 30.0}, "C": {0: 5.0}})
    assert on["A"] == 0.0 and rec["A"] == {1: 30.0}        # 50 from stock, 70 from the week-1 receipt
    assert rec["B"] == {3: 10.0} and on["B"] == 0.0        # waits for the later receipt rather than re-order
    assert on["C"] == -5.0                                 # nothing coming: short now, so the plan orders it


def test_state_reads_firm_orders_as_receipts(cfg):
    t = {**tables(), "fact_production": _production(), "fact_mo_components": _comps()}
    st = pe.build_state(t, cfg)
    base = pe.build_state(tables(), cfg)
    assert st.on_hand["GLUCOSE"] == base.on_hand["GLUCOSE"] - 100_000.0      # set aside for the running batch
    assert st.receipts["BLG-PWD"][2] == 9_000.0
    # broth: 36,000 on hand less the 7,920 the firm run needs is what's left to pack this week
    per = next(b.qty_per for b in cfg.bom if b.parent == "BLG-PWD" and b.component == "BLG-FERM")
    wip = sum(st.receipts[k][0] for k in cfg.demand.skus())
    assert wip == pytest.approx((36_000.0 - 7_920.0) / per)
    assert st.receipts["BLG-FERM"] == {1: 12_000.0}
    assert st.firm_starts == {"BLG-FERM": {0: 12_000.0}, "BLG-PWD": {1: 9_000.0}}


def test_clock_sets_the_plan_start(cfg):
    t = {**tables(), "dim_clock": pd.DataFrame({"as_of": [pd.Timestamp("2026-11-30")]})}
    assert pe.build_state(t, cfg).start == "2026-11-30"


def test_ctb_checks_firm_orders_by_name(cfg):
    from ppsim.state import PlanState
    mrp = pd.DataFrame({"item": ["BLG-PWD"], "row": ["planned_order_releases"], "qty": [0.00008],
                        "week": pd.to_datetime(["2026-11-30"])})
    state = PlanState(start="2026-11-23", forecast=np.zeros(4), on_hand={})
    stock = {"BAG-25KG": 400.0, "MF-MEMBRANE-SET": 9.0, "UFDF-MEMBRANE-SET": 9.0, "FILTER-CLOTH-SET": 9.0}
    sales = pd.DataFrame({"date_order": pd.to_datetime(["2026-11-01"]), "product_code": ["BLG-PWD"],
                          "qty_ordered": [100.0], "price_unit": [14.0]})
    out = pe.ctb_tables(cfg, state, mrp, pd.DataFrame(columns=["order_ref", "product_code", "open_qty",
                                                               "date_planned", "vendor_name"]),
                        sales, None, firm_mos=pe.firm_orders(_production()), on_hand=stock)
    b = out["plan_ctb_builds"].set_index("build")
    assert list(b.index) == ["M1", "M2"]                  # a rounding leftover is not a build
    assert b.loc["M2", "need_date"] == pd.Timestamp("2026-11-30") and b.loc["M2", "ctb"]   # 360 of 400 bags


def test_ctb_checks_scheduled_drafts_by_number(cfg):
    from ppsim.state import PlanState
    mrp = pd.DataFrame({"item": ["BLG-PWD"], "row": ["planned_order_releases"], "qty": [27_000.0],
                        "week": pd.to_datetime(["2026-12-07"])})
    state = PlanState(start="2026-11-23", forecast=np.zeros(4), on_hand={})
    stock = {"BAG-25KG": 400.0, "MF-MEMBRANE-SET": 9.0, "UFDF-MEMBRANE-SET": 9.0, "FILTER-CLOTH-SET": 9.0}
    sales = pd.DataFrame({"date_order": pd.to_datetime(["2026-11-01"]), "product_code": ["BLG-PWD"],
                          "qty_ordered": [100.0], "price_unit": [14.0]})
    prod = _production().assign(plan_key=[None, None, "sched:BLG-PWD:2026-12-07:1@20261123", None])
    no_po = pd.DataFrame(columns=["order_ref", "product_code", "open_qty", "date_planned", "vendor_name"])
    drafts = pe.scheduled_drafts(prod)
    assert list(drafts["mo_ref"]) == ["M3"]               # only the schedule writer's drafts
    out = pe.ctb_tables(cfg, state, mrp, no_po, sales, None, firm_mos=pe.firm_orders(prod), on_hand=stock,
                        draft_mos=drafts)
    b = out["plan_ctb_builds"].set_index("build")
    assert list(b.index) == ["M1", "M2", "M3"]            # the week's plan total gives way to the order
    assert b.loc["M3", "need_date"] == pd.Timestamp("2026-12-07") and not b.loc["M3", "ctb"]   # bags went to M2
    plan_only = pe.ctb_tables(cfg, state, mrp, no_po, sales, None, on_hand=stock)["plan_ctb_builds"]
    assert list(plan_only["build"]) == ["BLG-PWD 07 Dec"]   # no schedule yet: the plan's weekly total


def test_schedule_table_matches_firm_orders_by_name():
    production = _production().assign(origin="Production schedule · Downstream [mock]",
                                      plan_key=["sched:BLG-FERM:2026-11-23:1", "sched:BLG-PWD:2026-11-30:1",
                                                "sched:BLG-PWD:2026-12-07:1@20261123", None],
                                      erp_availability=None)
    ctb = pd.DataFrame({"build": ["M2", "BLG-PWD 30 Nov", "BLG-PWD 07 Dec"], "product": ["BLG-PWD"] * 3,
                        "need_date": pd.to_datetime(["2026-11-30", "2026-11-30", "2026-12-07"]),
                        "status": ["Short", "Clear", "Clear"], "limiting_part": ["BAG-25KG", "", ""]})
    t = pe.schedule_table(production, ctb).set_index("mo_ref")
    assert t.loc["M2", "ctb_status"] == "Short"           # its own check, not the planned row of that week
    assert t.loc["M3", "ctb_status"] == "Clear" and t.loc["M3", "plan_week"] == pd.Timestamp("2026-12-07")
