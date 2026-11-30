"""MOCK CRM pipeline and forward forecast (ADR 0020)."""
import pandas as pd
import pytest

from ppsim import crm
from test_history import case  # noqa: F401


@pytest.fixture(scope="module")
def pipe(case):  # noqa: F811
    cfg, _, _, hist = case
    return cfg, hist, crm.pipeline(cfg, hist)


def test_one_renewal_per_customer_per_year_next_year_open(pipe):
    cfg, hist, p = pipe
    ren = p[p["kind"] == "Renewal"]
    years = range(hist.weeks[0].year, hist.end.year + 2)
    assert len(ren) == len(cfg.history.customers) * len(years)
    nxt = ren[ren["contract_year"] == hist.end.year + 1]
    assert (nxt["outcome"] == "open").all() and (nxt["probability"] == cfg.history.crm.renewal_probability).all()
    assert (ren[ren["contract_year"] <= hist.end.year]["outcome"] == "won").all()
    # volumes split by customer share
    y = ren[ren["contract_year"] == 2025]
    shares = y.set_index("partner")["expected_kg"] / y["expected_kg"].sum()
    for cid, prof in cfg.history.customers.items():
        assert abs(shares[cid] - prof.share) < 0.002


def test_launch_was_won_before_its_orders_were_placed(pipe):
    cfg, hist, p = pipe
    launch = p[p["key"].str.startswith("hist:crm:launch:")].iloc[0]
    first_order = hist.sales[hist.sales["spike"]]["date_order"].min()
    assert launch["outcome"] == "won" and launch["date_closed"] < first_order - pd.Timedelta(weeks=4)
    assert launch["date_open"] < launch["date_closed"]


def test_prospects_and_weighted_pipeline(pipe):
    cfg, hist, p = pipe
    nb = p[p["kind"] == "New business"].assign(pid=lambda d: d["key"].str.split(":").str[-1]).set_index("pid")
    for pr in cfg.history.crm.prospects:
        assert nb.loc[pr.id, "outcome"] == pr.outcome
        assert nb.loc[pr.id, "is_prospect"] == (not pr.customer)          # expansions sit on the customer
        if pr.customer:
            assert nb.loc[pr.id, "partner"] == pr.customer
    lost = nb[nb["outcome"] == "lost"]
    assert (lost["lost_reason"] != "").all() and (lost["weighted_kg"] == 0).all()
    open_ = p[p["outcome"] == "open"]
    assert (open_["weighted_kg"] == open_["expected_kg"] * open_["probability"]).all()
    assert (p[p["outcome"] != "open"]["weighted_kg"] == 0).all()
    assert (p["date_open"] <= hist.end + pd.Timedelta(hours=12)).all()


def test_forward_forecast_continues_after_the_history(pipe):
    cfg, hist, _ = pipe
    f = crm.forward_forecast(cfg, hist.end)
    assert len(f) == cfg.history.crm.forward_weeks
    assert f["week"].iloc[0] == hist.end + pd.Timedelta(days=1) and f["week"].iloc[0].weekday() == 0
    assert (f["forecast"] > 0).all()


def test_annual_plans_split_the_forecast_by_customer_one_version_per_year(pipe):
    cfg, hist, _ = pipe
    nxt = hist.end.year + 1
    p = crm.annual_plans(cfg, hist, through_year=nxt)
    assert p["key"].is_unique
    assert sorted(p["version"].unique()) == [f"FY{y} plan" for y in range(hist.weeks[0].year, nxt + 1)]
    # every week of each year, every customer, with the version's year
    assert (p["week"].dt.year == p["version"].str[2:6].astype(int)).all()
    assert (p.groupby("week")["customer"].nunique() == len(cfg.history.customers)).all()
    assert p["week"].max().year == nxt and (p["week"].dt.weekday == 0).all()
    # a plan is made in the November before its year, and history weeks keep the forecast they ran on
    made = p.groupby("version")["made_on"].first()
    assert made["FY2027 plan"] == pd.Timestamp("2026-11-16")
    assert all(m.month == 11 and m.year == int(v[2:6]) - 1 and m.weekday() == 0 for v, m in made.items())
    wk = p.groupby("week")["qty_kg"].sum()
    past = hist.kpis.set_index("week")["forecast"]
    assert ((wk.loc[past.index] - past).abs() <= 0.05 * len(cfg.history.customers)).all()   # 0.1 kg rounding
    fwd = crm.forward_forecast(cfg, hist.end).set_index("week")["forecast"]
    later = wk.index[wk.index > hist.end]
    assert ((wk.loc[later] - fwd.loc[later]).abs() <= 0.05 * len(cfg.history.customers)).all()
    # customer shares
    c = p[p["version"] == "FY2025 plan"].groupby("customer")["qty_kg"].sum()
    for cid, prof in cfg.history.customers.items():
        assert abs(c[cid] / c.sum() - prof.share) < 1e-4


def test_funnel_leads_walk_the_stages_in_order(pipe):
    cfg, hist, p = pipe
    f = cfg.history.crm.funnel
    names = [s.name for s in f.stages]
    g = p[p["key"].str.contains(":lead:")]
    assert len(g) > 100 and g["key"].is_unique
    assert g.equals(crm.pipeline(cfg, hist).pipe(lambda x: x[x["key"].str.contains(":lead:")]))   # seeded
    # lost at a funnel stage, with one of that stage's reasons
    lost = g[g["outcome"] == "lost"]
    for r in lost.itertuples():
        st = f.stages[names.index(r.stage)]
        assert r.lost_reason in st.lost and r.date_open <= r.date_closed <= hist.end + crm.NOON
    # open: in a funnel stage at its win probability, entered after it opened
    op = g[g["outcome"] == "open"]
    prob = {s.name: s.probability for s in f.stages}
    assert (op["probability"] == op["stage"].map(prob)).all() and (op["stage_entered"] >= op["date_open"]).all()
    # won through the distributor; volumes inside the configured range
    won = g[g["outcome"] == "won"]
    assert (won["stage"] == crm.STAGE_WON).all() and (won["channel"] == "Via distributor").all()
    assert g["expected_kg"].between(f.kg_low, f.kg_high).all()
    # a funnel: fewer open deals at each later stage, most leads lost early
    counts = op["stage"].value_counts().reindex(names).fillna(0).tolist()
    assert counts[0] == max(counts) and counts[0] > counts[-1]
    assert (lost["stage"] == names[0]).sum() == lost["stage"].value_counts().max()


def test_configured_deals_map_onto_the_funnel_stages(pipe):
    cfg, _, p = pipe
    f = cfg.history.crm.funnel
    assert crm.stage_for("open", 0.9, f) == "Negotiation"          # renewals: closest stage by probability
    assert crm.stage_for("open", 0.25, f) == "Qualified"
    assert crm.stage_for("lost", 0.0, f, "Too expensive") == "Proposition"   # first stage losing for that reason
    assert crm.stage_for("won", 1.0, f) == crm.STAGE_WON
    assert crm.stage_for("open", 0.5) == crm.STAGE_PROPOSITION                # without a funnel: as before
    ren = p[(p["kind"] == "Renewal") & (p["outcome"] == "open")]
    assert (ren["stage"] == "Negotiation").all()
