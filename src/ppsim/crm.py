"""MOCK sales pipeline for the ERP's CRM app, and the forward forecast (ADR 0020).

Pure: builds the opportunities the CRM should hold, consistent with the operating history.

- **Contract renewals**: one per customer per contract year. It opens
  ``renewal_open_months`` before the year and is won ``renewal_close_months`` before it.
  Volume is the customer's share of the plan's (noise-free) forecast for that year, at the
  list price in force when it opened, less the customer's discount. Next year's renewals
  are still open at the end of the history: the forward pipeline.
- **The launch**: the ``demand_spike`` event as a new-business opportunity on the spiking
  customer. It opens ``launch_open_weeks`` before the volume ships and is won
  ``launch_won_weeks`` before. The orders themselves arrive at short notice, so the CRM
  knew about the volume weeks before the order book did.
- **Prospects**: fictional companies with an outcome (won, lost with a reason, or open
  with a probability), from the config.
- **The funnel** (ADR 0023): generated leads that enter at New and either move on or are
  lost at each stage (New, Qualified, Sampling, Proposition, Negotiation), so the open
  pipeline is wide at the top and narrow at the bottom. The few small accounts won are
  served through the distributor, whose orders already carry that volume.

``forward_forecast`` extends the statistical forecast past the history for planning, and
``annual_plans`` cuts the forecast into yearly plan versions by customer, as the ERP holds
them (ADR 0022).
"""
from __future__ import annotations

from dataclasses import replace
from typing import List, Optional

import numpy as np
import pandas as pd

from . import demand as demand_mod
from .config import FunnelSpec, ProductConfig
from .history import NOON, History, list_price_on

STAGE_WON, STAGE_PROPOSITION, STAGE_QUALIFIED = "Won", "Proposition", "Qualified"


def stage_for(outcome: str, probability: float, funnel: Optional[FunnelSpec] = None, reason: str = "") -> str:
    """The stage a configured deal sits in: won; lost at the first stage that loses deals for
    its reason; open at the stage whose win probability is closest to its own."""
    if outcome == "won":
        return STAGE_WON
    if funnel is None:
        if outcome == "lost":
            return ""                   # lost opportunities are archived, stage untouched
        return STAGE_PROPOSITION if probability >= 0.5 else STAGE_QUALIFIED
    if outcome == "lost":
        return next((st.name for st in funnel.stages if reason in st.lost), funnel.stages[0].name)
    return min(funnel.stages, key=lambda st: (abs(st.probability - probability), -st.probability)).name


def forecast_kg(cfg: ProductConfig, first_monday: pd.Timestamp, weeks: int) -> float:
    """Noise-free plan forecast (trend x season, anchored at the plan start) over a span."""
    idx = demand_mod.periods(first_monday.strftime("%Y-%m-%d"), weeks, cfg.freq)
    fc = demand_mod.generate(replace(cfg.demand, noise_cv=0.0), idx, anchor=cfg.start)
    return float(fc["qty"].sum())


def monday_on_or_after(d: pd.Timestamp) -> pd.Timestamp:
    return d + pd.Timedelta(days=(7 - d.weekday()) % 7)


def forward_forecast(cfg: ProductConfig, after: pd.Timestamp) -> pd.DataFrame:
    """Weekly plan forecast for ``crm.forward_weeks`` weeks from the Monday after ``after``."""
    start = monday_on_or_after(after + pd.Timedelta(days=1))
    idx = demand_mod.periods(start.strftime("%Y-%m-%d"), cfg.history.crm.forward_weeks, cfg.freq)
    fc = demand_mod.generate(replace(cfg.demand, noise_cv=0.0), idx, anchor=cfg.start)
    return pd.DataFrame({"week": pd.date_range(start, periods=len(idx), freq="7D"), "forecast": fc["qty"].to_numpy()})


def pipeline(cfg: ProductConfig, hist: History) -> pd.DataFrame:
    h = cfg.history
    c = h.crm
    if c is None:
        raise ValueError("config has no history.crm section")
    end = hist.end + NOON
    names = dict((cid, cfg.customers[cid].name) for cid in h.customers)
    rows: List[dict] = []

    def row(**kw):
        base = {"is_prospect": False, "lost_reason": "", "contract_year": None, "date_closed": pd.NaT,
                "channel": "", "stage_entered": pd.NaT}
        base.update(kw)
        if "stage" not in kw:
            base["stage"] = stage_for(base["outcome"], base["probability"], c.funnel, base["lost_reason"])
        rows.append(base)

    # contract renewals, including next year's (still open at the end of the history)
    for year in range(hist.weeks[0].year, hist.end.year + 2):
        year_start = pd.Timestamp(f"{year}-01-01")
        opened = year_start - pd.DateOffset(months=c.renewal_open_months) + NOON
        won = year_start - pd.DateOffset(months=c.renewal_close_months) + NOON
        if opened > end:
            continue
        total = forecast_kg(cfg, monday_on_or_after(year_start), 52)
        for cid, p in h.customers.items():
            kg = round(total * p.share, -2)
            price = list_price_on(hist.price_list, opened) * (1 - p.discount)
            is_won = won <= end
            row(key=f"hist:crm:renewal:{cid}:{year}", kind="Renewal", partner=cid, partner_name=names[cid],
                name=f"{year} supply contract", contract_year=year, date_open=opened, date_deadline=won.normalize(),
                date_closed=won if is_won else pd.NaT, outcome="won" if is_won else "open",
                probability=1.0 if is_won else c.renewal_probability,
                expected_kg=kg, expected_revenue=round(kg * price, 2))

    # the launch: the demand-spike event as new business on the spiking customer
    for e in h.events:
        if e.kind != "demand_spike":
            continue
        ships = pd.Timestamp(e.start)
        p = h.customers[e.target]
        kg = round(forecast_kg(cfg, ships, e.weeks) * p.share * e.size, -2)
        opened = ships - pd.Timedelta(weeks=c.launch_open_weeks) + NOON
        won = ships - pd.Timedelta(weeks=c.launch_won_weeks) + NOON
        price = list_price_on(hist.price_list, opened) * (1 - p.discount)
        row(key=f"hist:crm:launch:{e.target}:{ships.date()}", kind="New business", partner=e.target,
            partner_name=names[e.target], name="Product launch volume", date_open=opened,
            date_deadline=won.normalize(), date_closed=won, outcome="won", probability=1.0,
            expected_kg=kg, expected_revenue=round(kg * price, 2))

    # new business: prospects, and expansions of existing customers
    for pr in c.prospects:
        opened = pd.Timestamp(pr.opened) + NOON
        expansion = bool(pr.customer)
        disc = h.customers[pr.customer].discount if expansion else 0.0
        price = list_price_on(hist.price_list, opened) * (1 - disc)
        prob = {"won": 1.0, "lost": 0.0}.get(pr.outcome, pr.probability)
        row(key=f"hist:crm:{'expansion' if expansion else 'prospect'}:{pr.id}", kind="New business",
            partner=pr.customer or pr.id, partner_name=names[pr.customer] if expansion else pr.name,
            is_prospect=not expansion, name=pr.name if expansion else "First supply agreement", date_open=opened,
            date_deadline=pd.Timestamp(pr.close), outcome=pr.outcome, probability=prob,
            date_closed=pd.Timestamp(pr.closed) + NOON if pr.closed else pd.NaT, lost_reason=pr.reason,
            expected_kg=float(pr.annual_kg), expected_revenue=round(pr.annual_kg * price, 2))

    if c.funnel is not None:
        for kw in funnel_leads(cfg, hist):
            row(**kw)

    df = pd.DataFrame(rows).sort_values(["date_open", "key"]).reset_index(drop=True)
    df["stage_entered"] = df["stage_entered"].fillna(df["date_closed"]).fillna(df["date_open"])
    df["weighted_kg"] = df["expected_kg"] * df["probability"].where(df["outcome"] == "open", 0.0)
    return df


def plan_made_on(year: int) -> pd.Timestamp:
    """A year's demand plan is signed off in the November before it: the Monday on or after
    the 15th (the forecast step of the yearly S&OP / budget cycle) [mock convention]."""
    return monday_on_or_after(pd.Timestamp(f"{year - 1}-11-15"))


def annual_plans(cfg: ProductConfig, hist: History, through_year: int) -> pd.DataFrame:
    """Weekly plan forecast by customer, one version per calendar year (ADR 0022).

    The total is the plan forecast the history was run against (noise-free trend x season),
    continued past the history by ``forward_forecast``; each customer gets its share. The
    plan for a year is made in the November before it, so FY<next> is the forward plan and
    earlier years can be compared with what was actually ordered.
    """
    past = hist.kpis[["week", "forecast"]]
    fwd = forward_forecast(cfg, hist.end)
    total = pd.concat([past, fwd[~fwd["week"].isin(past["week"])]], ignore_index=True)
    total = total[total["week"].dt.year <= through_year].sort_values("week")
    item = cfg.demand.item
    rows = []
    for r in total.itertuples():
        year = r.week.year
        made = plan_made_on(year)
        for cid, p in cfg.history.customers.items():
            rows.append({"key": f"hist:fc:FY{year}:{cid}:{r.week.date()}", "version": f"FY{year} plan",
                         "made_on": made, "week": r.week, "customer": cid, "item": p.sku or item,
                         "qty_kg": round(float(r.forecast) * p.share, 1)})
    return pd.DataFrame(rows)


def funnel_leads(cfg: ProductConfig, hist: History) -> List[dict]:
    """Generated leads, each walked through the funnel stages (ADR 0023). Pure, seeded.

    Leads arrive each quarter (Poisson, growing yearly) on a random weekday. In each stage a
    lead waits 0.5-1.5x the stage's average time, then moves on with the stage's advance
    share or is lost there with one of its reasons. A lead whose next move falls after the
    end of the history is still open, in that stage, at that stage's win probability.
    """
    f = cfg.history.crm.funnel
    rng = np.random.default_rng(f.seed)
    start, end = hist.weeks[0], hist.end + NOON
    expect_weeks = sum(st.weeks for st in f.stages)
    out: List[dict] = []
    n = 0
    for q in pd.date_range(start, hist.end, freq="QS"):
        q = max(q, start)
        years = (q - start).days / 365.25
        q_end = min(q + pd.offsets.QuarterBegin(1, startingMonth=1), hist.end)
        for _ in range(int(rng.poisson(f.leads_per_quarter * (1 + f.lead_growth) ** years))):
            opened = q + pd.Timedelta(days=int(rng.integers(0, max(1, (q_end - q).days)))) + NOON
            seg = f.segments[int(rng.integers(len(f.segments)))]
            kg = float(round(rng.uniform(f.kg_low, f.kg_high), -3))
            t, outcome, stage, reason, closed = opened, "open", f.stages[0].name, "", pd.NaT
            for st in f.stages:
                stage, entered = st.name, t
                t = t + pd.Timedelta(weeks=float(st.weeks * rng.uniform(0.5, 1.5)))
                moves_on = rng.random() < st.advance
                why = st.lost[int(rng.integers(len(st.lost)))]
                if t > end:
                    break                                       # still in this stage today
                if not moves_on:
                    outcome, reason, closed = "lost", why, t
                    break
            else:
                outcome, stage, closed, entered = "won", STAGE_WON, t, t
            if opened > end:
                continue
            n += 1
            prob = {"won": 1.0, "lost": 0.0}.get(outcome, next((st.probability for st in f.stages if st.name == stage), 0.0))
            lid = f"lead_{n:03d}"
            price = list_price_on(hist.price_list, opened)
            out.append(dict(
                key=f"hist:crm:lead:{lid}", kind="New business", partner=lid, partner_name=f"Lead - {seg} {n:03d} (fictional)",
                is_prospect=True, name="First supply agreement", date_open=opened,
                date_deadline=(opened + pd.Timedelta(weeks=expect_weeks)).normalize(), date_closed=closed,
                outcome=outcome, probability=prob, lost_reason=reason, stage=stage, stage_entered=entered,
                channel="Via distributor" if outcome == "won" else "", expected_kg=kg, expected_revenue=round(kg * price, 2)))
    return out
