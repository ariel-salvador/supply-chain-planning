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

``forward_forecast`` extends the statistical forecast past the history for planning, and
``annual_plans`` cuts the forecast into yearly plan versions by customer, as the ERP holds
them (ADR 0022).
"""
from __future__ import annotations

from dataclasses import replace
from typing import List

import pandas as pd

from . import demand as demand_mod
from .config import ProductConfig
from .history import NOON, History, list_price_on

STAGE_WON, STAGE_PROPOSITION, STAGE_QUALIFIED = "Won", "Proposition", "Qualified"


def stage_for(outcome: str, probability: float) -> str:
    if outcome == "won":
        return STAGE_WON
    if outcome == "lost":
        return ""                       # lost opportunities are archived, stage untouched
    return STAGE_PROPOSITION if probability >= 0.5 else STAGE_QUALIFIED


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
        base = {"is_prospect": False, "lost_reason": "", "contract_year": None, "date_closed": pd.NaT}
        base.update(kw)
        base["stage"] = stage_for(base["outcome"], base["probability"])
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

    df = pd.DataFrame(rows).sort_values(["date_open", "key"]).reset_index(drop=True)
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
                         "made_on": made, "week": r.week, "customer": cid, "item": item,
                         "qty_kg": round(float(r.forecast) * p.share, 1)})
    return pd.DataFrame(rows)
