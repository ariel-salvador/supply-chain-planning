"""MOCK operating history: the weekly ledger behind the ERP backfill (ADR 0018).

Simulates the plant week by week from ``history.start`` to ``history.end`` and returns
every document the ERP should hold, plus the stock flows and KPIs that check it:

- **demand** backcasts the plan's trend (``demand.generate`` anchored at ``time.start``,
  with its own seed), split across the fictional customers by share and order cadence;
  one named event adds unforecast volume;
- **sales**: each order is placed ``order_lead_weeks`` ahead and shipped whole, first
  due first, when powder is on hand. Late orders ship as soon as stock allows;
- **production**: whole fermentation batches, at most what the fermenters can run in a
  week (from the bill of resources), sized to keep powder above safety stock after the
  booked orders. Each batch is turned into powder the following week. With
  ``history.production`` (ADR 0025) the shop floor varies: batch yields spread around
  standard and a few run short (with a cause), durations vary, some planned starts slip a
  week (with a reason), and a yearly maintenance shutdown stops the plant, with stock built
  ahead of it;
- **purchasing**: a reorder-point rule per purchased item from the awarded supplier,
  with its quoted lead time and minimum order (in weeks of usage). Deliveries are late
  or short at the supplier's quoted rates. An outage event makes the planner buy from
  the runner-up;
- **prices**: purchased items linked to a cited index (FRED) are bought at that month's
  should-cost target times the supplier's quote index; the rest at the mock base with
  the configured price drift. **Standard costs** are rolled every January from the
  December prices; the list price is cost / (1 - target margin), reset every few months.
  Contract customers pay the list price of their contract's start month for the term; all
  pay their account discount and an order-size (volume tier) discount (ADR 0027);
- **finance**: invoices on shipment, customer payments after their usual days-to-pay,
  vendor bills paid on terms. Anything that would be paid after ``end`` stays open.

Pure: no Odoo, no network. ``prices`` (monthly USD per item uom, from
``feedstock.item_prices``) and the sourcing result are passed in.
"""
from __future__ import annotations

import math
from dataclasses import dataclass, field, replace
from typing import Dict, List, Optional, Tuple

import numpy as np
import pandas as pd

from . import demand as demand_mod
from . import sourcing as src_mod
from .config import ProductConfig

# Hour-of-day for every document (noon, so no time zone moves a date across midnight)
NOON = pd.Timedelta(hours=12)
# Weekday offsets inside a week (Monday = 0)
ORDER_DAY, RECEIPT_DAY, SHIP_DAY, PWD_DONE_DAY, FERM_DONE_DAY = 0, 0, 2, 4, 5
QTY_DIGITS = 4          # the ERP's "Product Unit" precision
PRICE_DIGITS = 4


@dataclass
class History:
    weeks: pd.DatetimeIndex                 # Monday of each history week
    sales: pd.DataFrame                     # one row per sales order (one line each)
    purchases: pd.DataFrame                 # one row per purchase order line
    production: pd.DataFrame                # one row per manufacturing order
    flows: pd.DataFrame                     # week x item: opening, in, out, closing
    standards: pd.DataFrame                 # year x item standard cost
    price_list: pd.DataFrame                # list price of the finished item over time
    kpis: pd.DataFrame                      # weekly KPI series
    events: pd.DataFrame                    # what happened, when
    opening: Dict[str, float]
    notes: List[str] = field(default_factory=list)
    utility_bills: pd.DataFrame = field(default_factory=pd.DataFrame)   # monthly, per utility (ADR 0021)

    @property
    def end(self) -> pd.Timestamp:
        return self.weeks[-1] + pd.Timedelta(days=6)


def _round(x: float, d: int = QTY_DIGITS) -> float:
    return float(round(x, d))


def at(monday: pd.Timestamp, day: int) -> pd.Timestamp:
    return monday + pd.Timedelta(days=day) + NOON


def mondays(start: str, end: str) -> pd.DatetimeIndex:
    """Monday of every full week from the week of ``start`` to the week ending by ``end``."""
    s = pd.Timestamp(start)
    s = s - pd.Timedelta(days=s.weekday())
    e = pd.Timestamp(end)
    last = e - pd.Timedelta(days=(e.weekday() + 1) % 7)       # the Sunday on or before end
    return pd.date_range(s, last - pd.Timedelta(days=6), freq="7D")


def price_at(prices: pd.DataFrame, item: str, when: pd.Timestamp) -> Tuple[float, bool]:
    """Latest monthly price at or before ``when``; flag if it is carried past the data."""
    s = prices[item].dropna()
    s = s[s.index <= when]
    if s.empty:
        raise ValueError(f"no {item} price on or before {when.date()}")
    stale = (when - s.index[-1]).days > 62
    return float(s.iloc[-1]), stale


# ---------------------------------------------------------------------------
# costs and prices
# ---------------------------------------------------------------------------


def supplier_index(cfg: ProductConfig, supplier: str) -> float:
    return cfg.suppliers[supplier].quote.price_index


def target_prices(cfg: ProductConfig, prices: pd.DataFrame, when: pd.Timestamp) -> Dict[str, float]:
    """Should-cost target per quoted item at ``when`` (cited index where linked)."""
    latest = {c: price_at(prices, c, when)[0] for c in prices.columns}
    return src_mod.should_cost(cfg, latest)["target_price_usd"].to_dict()


def cost_at(cfg: ProductConfig, prices: pd.DataFrame, vendor_of: Dict[str, str], per_unit: Dict[str, Dict[str, float]],
            root: str, mid: str, when: pd.Timestamp) -> Dict[str, float]:
    """Cost per item at the prices of ``when``: awarded supplier's quote on the should-cost
    target for purchased items; ``mid`` carries its material only; ``root`` adds conversion."""
    tp = target_prices(cfg, prices, when)
    c = {i: tp[i] * supplier_index(cfg, s) for i, s in vendor_of.items()}
    c[mid] = sum(q * c[x] for x, q in per_unit[mid].items())
    for sku in [i for i in per_unit if i != mid]:            # every finished SKU (ADR 0026)
        c[f"{sku}:material"] = sum(q * c[x] for x, q in per_unit[sku].items())
        c[sku] = c[f"{sku}:material"] + cfg.history.conversion_usd_per_kg
    return c


def standards(cfg: ProductConfig, prices: pd.DataFrame, vendor_of: Dict[str, str], years: List[int],
              per_unit: Dict[str, Dict[str, float]], root: str, mid: str) -> pd.DataFrame:
    """Standard cost per item and year, rolled each January from the prior December's prices."""
    rows = []
    for y in years:
        for i, v in cost_at(cfg, prices, vendor_of, per_unit, root, mid, pd.Timestamp(f"{y - 1}-12-01")).items():
            rows.append({"year": y, "item": i, "std_usd_per_uom": v})
    return pd.DataFrame(rows)


def list_prices(cfg: ProductConfig, prices: pd.DataFrame, vendor_of: Dict[str, str],
                per_unit: Dict[str, Dict[str, float]], root: str, mid: str,
                start: pd.Timestamp, end: pd.Timestamp) -> pd.DataFrame:
    """The finished item's list price, reset every ``reprice_every_months`` from the prior
    month's input costs: cost / (1 - target margin), in cents. Customers pay it less their
    discount. Costs move with corn and the producer price indices, so prices do too."""
    h = cfg.history
    step = h.reprice_every_months
    first = pd.Timestamp(year=start.year, month=1, day=1)
    while first + pd.DateOffset(months=step) <= start:
        first += pd.DateOffset(months=step)
    rows, m = [], first
    while m <= end:
        c = cost_at(cfg, prices, vendor_of, per_unit, root, mid, m - pd.DateOffset(months=1))
        rows.append({"valid_from": m, "list_price": round(c[root] / (1 - h.gross_margin), 2),
                     "cost_basis": c[root]})
        m += pd.DateOffset(months=step)
    return pd.DataFrame(rows)


def list_price_on(table: pd.DataFrame, when: pd.Timestamp) -> float:
    return float(table[table["valid_from"] <= when]["list_price"].iloc[-1])


def contract_start(when: pd.Timestamp, month: int, term: int) -> pd.Timestamp:
    """Start of the contract in force on ``when``: terms of ``term`` months, renewing in
    ``month`` (ADR 0027)."""
    m = pd.Timestamp(year=when.year, month=month, day=1)
    while m > when:
        m -= pd.DateOffset(months=term)
    while m + pd.DateOffset(months=term) <= when:
        m += pd.DateOffset(months=term)
    return m


def base_price(table: pd.DataFrame, when: pd.Timestamp, contract_month: int, term: int) -> float:
    """What a customer pays before discounts: its contract price (the list price when the
    contract started, held for the term), or the current list price if it buys spot."""
    if not contract_month:
        return list_price_on(table, when)
    start = contract_start(when, contract_month, term)
    return list_price_on(table, max(start, table["valid_from"].iloc[0]))


def tier_discount(tiers, qty_kg: float) -> float:
    """Order-size discount: the highest tier whose minimum the order reaches."""
    d = 0.0
    for min_kg, disc in tiers:
        if qty_kg + 1e-9 >= min_kg:
            d = disc
    return d


# ---------------------------------------------------------------------------
# the simulation
# ---------------------------------------------------------------------------


def _bom_per_batch(cfg: ProductConfig, parent: str) -> Tuple[float, Dict[str, float]]:
    """Batch size and component quantities per batch, rounded as the ERP BOM stores them."""
    base = _round(cfg.items[parent].batch_size or 1.0)
    comps = {b.component: _round(b.qty_per * (cfg.items[parent].batch_size or 1.0))
             for b in cfg.bom if b.parent == parent}
    return base, comps


def _pack_split(out: float, skus: List[str], root: str, pack_kg: Dict[str, float],
                need: Dict[str, float]) -> Dict[str, float]:
    """Pack one batch's powder into SKUs (ADR 0026). Pure.

    Each SKU other than ``root`` gets whole packs up to what it needs (booked orders and
    safety stock not covered by stock); when the batch can't cover every SKU's need, each
    gets its proportional share instead. ``root`` (the 25 kg bag) takes the rest, so the batch
    is always fully packed. Returns kg by SKU (zero parts dropped).
    """
    parts: Dict[str, float] = {}
    left = out
    pos = {sku: max(need.get(sku, 0.0), 0.0) for sku in skus}
    total = sum(pos.values())
    for sku in skus:
        if sku == root:
            continue
        unit = pack_kg[sku]
        # enough for everyone: cover the need; short: share the batch in proportion to need
        want = pos[sku] if total <= out else out * pos[sku] / total
        kg = min(round(want / unit) * unit if total > out else math.ceil(want / unit) * unit,
                 math.floor(left / unit) * unit)
        if kg > 0:
            parts[sku] = float(kg)
            left -= kg
    if left > 1e-9:
        parts[root] = _round(left)
    return parts


def max_batches_per_week(cfg: ProductConfig, mid: str, batch: float) -> Tuple[int, float]:
    """Whole batches the constraining resource can run in a week, and the exact rate."""
    rate = math.inf
    for line in cfg.bill_of_resources:
        if line.item != mid:
            continue
        res = cfg.resources[line.resource]
        rate = min(rate, res.units * res.hours_per_week * res.availability / (line.hours_per_unit * batch))
    if not math.isfinite(rate):
        raise ValueError(f"{mid}: no bill-of-resources line, so no capacity limit")
    return int(math.floor(rate)), rate


def simulate(cfg: ProductConfig, prices: pd.DataFrame, quotes: pd.DataFrame, awards: pd.DataFrame) -> History:
    h = cfg.history
    if h is None:
        raise ValueError("config has no history section")
    root = cfg.demand.item
    makes = [b.component for b in cfg.bom if b.parent == root and cfg.items[b.component].type != "purchased"]
    if len(makes) != 1:
        raise ValueError(f"history expects one made intermediate under {root}; found {makes}")
    mid = makes[0]
    weeks = mondays(h.start, h.end)
    T = len(weeks)
    end = weeks[-1] + pd.Timedelta(days=6)
    lead = h.order_lead_weeks

    mid_batch, mid_comps = _bom_per_batch(cfg, mid)
    root_batch, root_comps = _bom_per_batch(cfg, root)
    # the family's finished SKUs (ADR 0026): same powder and downstream run, own packaging
    mix = cfg.demand.skus()
    skus = list(mix)
    sku_comps = {sku: _bom_per_batch(cfg, sku)[1] for sku in skus}
    per_unit = {mid: {c: q / mid_batch for c, q in mid_comps.items()}}
    for sku in skus:
        per_unit[sku] = {c: q / root_batch for c, q in sku_comps[sku].items() if c != mid}
        per_unit[sku][mid] = sku_comps[sku][mid] / root_batch
    cap, cap_rate = max_batches_per_week(cfg, mid, mid_batch)
    units = min(cfg.resources[ln.resource].units for ln in cfg.bill_of_resources if ln.item == mid)
    rate_down = cap_rate * (units - 1) / units                # one unit offline
    cap_down = int(math.floor(rate_down))
    purchased = list(dict.fromkeys(c for c in list(mid_comps) + [x for sku in skus for x in sku_comps[sku]]
                                   if cfg.items[c].type == "purchased"))
    # utilities are metered and billed monthly, never stocked or ordered (ADR 0021)
    utilities = [c for c in purchased if cfg.items[c].category == "utility"]
    stocked = [c for c in purchased if c not in utilities]
    mid_stock = {c: q for c, q in mid_comps.items() if c not in utilities}
    sku_stock = {sku: {c: q for c, q in sku_comps[sku].items() if c not in utilities} for sku in skus}
    pack_kg = {}                                          # kg of powder per pack unit, by SKU
    for sku in skus:
        units = [c for c in sku_comps[sku] if cfg.items[c].category == "packaging" and cfg.items[c].uom == "unit"]
        pack_kg[sku] = round(root_batch / sku_comps[sku][units[0]], 2) if units else 1.0
    sku_ss = {sku: cfg.items[sku].planning.safety_stock for sku in skus}
    utility_use: Dict[Tuple[pd.Timestamp, str], float] = {}

    def meter(monday: pd.Timestamp, comps: Dict[str, float]) -> None:
        month = monday.to_period("M").to_timestamp()
        for c in utilities:
            if comps.get(c):
                utility_use[(month, c)] = utility_use.get((month, c), 0.0) + comps[c]
    vendor_of = {i: awards.loc[i, "awarded_to"] for i in purchased}
    years = list(range(weeks[0].year - 1, end.year + 1))
    std = standards(cfg, prices, vendor_of, years, per_unit, root, mid)
    stdv = {(r.year, r.item): r.std_usd_per_uom for r in std.itertuples()}
    notes: List[str] = []

    # ---- demand and forecast (weekly, with room for orders placed ahead) ----
    extra = lead + max(p.every_weeks for p in h.customers.values())
    index = demand_mod.periods(weeks[0].strftime("%Y-%m-%d"), T + extra, cfg.freq)
    dem = demand_mod.generate(cfg.demand, index, anchor=cfg.start, seed=h.seed)["qty"].to_numpy()
    fc = demand_mod.generate(replace(cfg.demand, noise_cv=0.0), index, anchor=cfg.start)["qty"].to_numpy()
    week_of = {w: t for t, w in enumerate(pd.date_range(weeks[0], periods=T + extra, freq="7D"))}

    def wk(date: str) -> int:
        d = pd.Timestamp(date)
        return week_of[d - pd.Timedelta(days=d.weekday())]

    ev_rows = []
    spike = {c: np.zeros(T + extra) for c in h.customers}
    contamination_weeks: List[int] = []
    downtime = np.zeros(T + extra, dtype=bool)          # a fermenter offline (contamination investigation)
    dsp_down = np.zeros(T + extra, dtype=bool)          # powder line sanitised after a contamination
    outages: List[Tuple[str, str, int, int]] = []       # supplier, item, first week, end week (excl.)
    for e in h.events:
        s = wk(e.start)
        if e.kind == "demand_spike":
            spike[e.target][s:s + e.weeks] = e.size
        elif e.kind == "contamination":
            contamination_weeks += [s] * int(e.size or 1)
            downtime[s:s + e.weeks] = True
            dsp_down[s + 1] = True                          # the week the batch would have reached it
        elif e.kind == "supplier_outage":
            outages.append((e.target, e.item, s, s + e.weeks))
        ev_rows.append({"kind": e.kind, "start": weeks[s] if s < T else pd.NaT, "weeks": e.weeks,
                        "size": e.size, "target": e.target, "item": e.item, "note": e.note})

    # yearly maintenance shutdown (ADR 0025): the whole plant stops; stock is built ahead
    pv = h.production
    shutdown = np.zeros(T + extra, dtype=bool)
    prebuild = np.zeros(T + extra)                      # extra powder stock to hold, kg
    if pv is not None:
        for t0, w in enumerate(weeks):
            if w.month == pv.shutdown_month and w.day <= 7:
                shutdown[t0:t0 + pv.shutdown_weeks] = True
                dsp_down[t0:t0 + pv.shutdown_weeks] = True
                gap = fc[t0:t0 + pv.shutdown_weeks + 1].sum()     # no new powder for shutdown + 1 week
                P = pv.shutdown_prebuild_weeks
                for k in range(P):
                    if t0 - P + k >= 0:
                        prebuild[t0 - P + k] = gap * (k + 1) / P
                ev_rows.append({"kind": "maintenance_shutdown", "start": w, "weeks": pv.shutdown_weeks, "size": None,
                                "target": None, "item": None,
                                "note": "Planned maintenance shutdown, whole plant; stock built ahead [mock]"})

    # ---- the order book: every order placed by the end of the history ----
    plist = list_prices(cfg, prices, vendor_of, per_unit, root, mid,
                        weeks[0] - pd.Timedelta(weeks=lead), end)
    orders = []
    customer_dem = np.zeros(T + extra)
    rng_orders = np.random.default_rng([h.seed, 5])     # rush orders and shipment holds
    rng_size = np.random.default_rng([h.seed, 7])       # order-size variation (ADR 0027)
    for k, (cid, p) in enumerate(h.customers.items()):
        offset = k % p.every_weeks
        for due in range(offset, T + lead, p.every_weeks):
            span = range(due, min(due + p.every_weeks, T + extra))
            raw = sum(p.share * dem[d] * (1 + spike[cid][d]) for d in span)
            for d in span:
                customer_dem[d] += p.share * dem[d] * (1 + spike[cid][d])
            sku = p.sku or root
            unit = pack_kg[sku]
            if p.order_cv:                                  # lumpy buyers: mean-one lognormal size noise
                raw *= float(np.exp(rng_size.normal(-p.order_cv ** 2 / 2, p.order_cv)))
            qty = round(raw / unit) * unit
            rush = bool(rng_orders.random() < h.rush_order_share)
            hold = bool(rng_orders.random() < h.ship_hold_rate)
            rush = rush or bool(spike[cid][due] > 0)       # launch volume arrives at short notice
            placed_week = due - (min(1, lead) if rush else lead)
            placed = pd.Timestamp(weeks[0]) + pd.Timedelta(weeks=placed_week)
            if placed_week > T - 1 or qty <= 0:
                continue
            due_monday = weeks[0] + pd.Timedelta(weeks=due)
            base = base_price(plist, placed, p.contract_month, h.contract_months)
            listed = round(base * (1 - h.sku_discount.get(sku, 0.0)), 2)
            tier = tier_discount(h.volume_tiers, qty)
            orders.append({
                "key": f"hist:so:{cid}:{due_monday.date()}", "customer": cid, "due_week": due,
                "date_order": at(placed, ORDER_DAY), "date_promised": at(due_monday, SHIP_DAY),
                "qty": float(qty), "sku": sku,
                "list_price": listed, "tier_discount": tier,
                "price_unit": round(listed * (1 - p.discount) * (1 - tier), 2),
                "spike": bool(spike[cid][due] > 0), "rush": rush, "hold": hold, "placed_week": placed_week,
            })
    orders.sort(key=lambda o: (o["due_week"], o["key"]))

    # ---- simulation state ----
    opening = {i: float(cfg.items[i].planning.on_hand) for i in skus + [mid] + stocked}
    stock = dict(opening)
    flows = []
    batches: List[dict] = []
    waiting_mid: List[dict] = []         # finished intermediate batches not yet converted
    pos: List[dict] = []                 # purchase orders (one per supplier and week)
    rng_po = np.random.default_rng([h.seed, 2])
    rng_pay = np.random.default_rng([h.seed, 3])
    rng_drift = np.random.default_rng([h.seed, 4])
    rng_prod = np.random.default_rng([h.seed, 6])       # shop-floor variation (ADR 0025)
    rng_qa = np.random.default_rng([h.seed, 8])         # QA release of powder lots (ADR 0027)
    held: List[Tuple[pd.Timestamp, str, float, int]] = []   # (release time, SKU, kg, week made) not yet released
    slipped: List[dict] = []                            # planned starts waiting for next week
    quote = {(q.item, q.supplier): q for q in quotes.itertuples()}
    runner_up = {i: quotes[(quotes["item"] == i) & (quotes["rank"] == 2)]["supplier"].iloc[0]
                 for i in purchased if len(quotes[quotes["item"] == i]) > 1}
    unshipped = list(orders)
    kpi = []

    def outage(supplier: str, item: str, t: int) -> Optional[Tuple[int, int]]:
        for s, i, a, b in outages:
            if s == supplier and i == item and a <= t < b:
                return a, b
        return None

    for t, monday in enumerate(weeks):
        f = {i: {"opening": stock[i], "received": 0.0, "produced": 0.0, "consumed": 0.0, "shipped": 0.0,
                 "scrapped": 0.0} for i in stock}

        # 1. receipts due this week
        for po in pos:
            if po["arrival_week"] == t:
                for ln in po["lines"]:
                    ln["qty_received"] = _round(ln["qty"] * po["fill"])
                    stock[ln["item"]] += ln["qty_received"]
                    f[ln["item"]]["received"] += ln["qty_received"]
                po["date_received"] = at(monday, RECEIPT_DAY)

        # 2. convert last week's intermediate batches, packing the powder into SKUs (ADR 0026):
        #    whole bulk bags up to what bulk needs (booked orders + safety stock - stock), the
        #    rest in 25 kg bags; one manufacturing order per SKU per batch
        root_out = 0.0
        sku_out = {sku: 0.0 for sku in skus}
        still = []
        for b in waiting_mid:
            scale = b["qty"] / mid_batch
            out = _round(root_batch * scale)
            parts = _pack_split(out, skus, root, pack_kg, {
                sku: sku_ss[sku] + sum(o["qty"] for o in unshipped if o["sku"] == sku and o["due_week"] <= t + 2
                                       and o["placed_week"] <= t) - stock[sku] - sku_out[sku] for sku in skus})
            need_c: Dict[str, float] = {}
            part_c = {}
            for sku, kg in parts.items():
                frac = kg / out
                cc = {c: (_round(b["qty"] * frac) if c == mid else _round(q * scale * frac))
                      for c, q in sku_stock[sku].items()}
                part_c[sku] = cc
                for c, q in cc.items():
                    need_c[c] = need_c.get(c, 0.0) + q
            if not dsp_down[t] and all(stock[c] + 1e-9 >= q for c, q in need_c.items()):
                hours = PWD_DONE_DAY * 24.0 * (float(np.clip(rng_prod.normal(1, pv.dsp_time_cv), 0.8, 1.25)) if pv else 1.0)
                for sku, kg in parts.items():
                    frac = kg / out
                    for c, q in part_c[sku].items():
                        stock[c] -= q
                        f[c]["consumed"] += q
                    used = {c: (part_c[sku][c] if c in part_c[sku] else _round(q * scale * frac))
                            for c, q in sku_comps[sku].items()}
                    meter(monday, used)
                    root_out += kg
                    sku_out[sku] += kg
                    finished = at(monday, 0) + pd.Timedelta(hours=round(hours, 1))
                    released, qa_result = finished, ""
                    if pv is not None and pv.qa_release_days:     # QA hold until the lot is released (ADR 0027)
                        days = pv.qa_release_days * float(np.clip(rng_qa.normal(1, pv.qa_release_cv), 0.6, 1.5))
                        qa_result = "Released"
                        if rng_qa.random() < pv.qa_retest_rate:
                            days += pv.qa_retest_days
                            qa_result = "Retest: " + pv.qa_retest_causes[int(rng_qa.integers(len(pv.qa_retest_causes)))]
                        released = finished + pd.Timedelta(hours=round(days * 24.0, 1))
                        held.append((released, sku, kg, t))
                    batches.append({"key": f"hist:mo:{sku}:{b['batch']}", "product": sku, "batch": b["batch"],
                                    "qty": kg, "standard_qty": root_batch * frac, "date_start": at(monday, 0),
                                    "date_finished": finished, "qa_released": released if qa_result else pd.NaT,
                                    "qa_result": qa_result,
                                    "planned_start": at(monday, 0), "late_reason": "", "week": t, "scrapped": False,
                                    "issue": "", "consumes": used})
            else:
                still.append(b)
        waiting_mid = still

        # 3. ship whole orders, first due first, from powder made in earlier weeks and
        #    released by QA by the shipping day
        ship_at = at(monday, SHIP_DAY)
        held = [x for x in held if x[0] > ship_at]
        on_hold = {sku: sum(kg for _, k, kg, w in held if k == sku and w < t) for sku in skus}   # this week's lots aren't stocked yet
        shipped = on_time = due_qty = 0.0
        for o in list(unshipped):
            if o["due_week"] > t:
                break
            if o["hold"] and t == o["due_week"]:
                continue                                # carrier no-show: ships next week
            if stock[o["sku"]] - on_hold[o["sku"]] + 1e-9 < o["qty"]:
                break                                   # first-in-line waits; nothing jumps the queue
            stock[o["sku"]] -= o["qty"]
            f[o["sku"]]["shipped"] += o["qty"]
            o["ship_week"], o["date_shipped"] = t, at(monday, SHIP_DAY)
            shipped += o["qty"]
            on_time += o["qty"] if t == o["due_week"] else 0.0
            unshipped.remove(o)
        due_now = [o for o in orders if o["due_week"] == t]
        due_qty = sum(o["qty"] for o in due_now)

        # 4. start fermentation batches: cover safety stock after the booked orders
        # only orders already placed: a rush order is a surprise until it arrives
        booked = sum(o["qty"] for o in unshipped if o["due_week"] <= t + 2 and o["placed_week"] <= t)
        ss = sum(sku_ss.values())                       # the family's safety stock (ADR 0026)
        need = ss + booked + prebuild[t] - (sum(stock[sku] for sku in skus) + root_out)
        cap_t, rate_t = (cap_down, rate_down) if downtime[t] else (cap, cap_rate)
        if shutdown[t]:
            cap_t, rate_t = 0, 0.0
        # starts that slipped last week go first; then this week's new plan
        carry, slipped = slipped, []
        plan_new = max(0, min(cap_t, math.ceil(need / root_batch - 1e-9)) - len(carry))
        starts: List[dict] = []
        for d in carry:
            (starts if len(starts) < cap_t else slipped).append(d)
        late_now = 0
        for _ in range(plan_new):
            if pv is not None and rng_prod.random() < pv.late_start_rate:
                slipped.append({"planned": at(monday, 0), "late": pv.late_causes[int(rng_prod.integers(len(pv.late_causes)))]})
                late_now += 1
            else:
                starts.append({"planned": at(monday, 0), "late": ""})
        for c, q in mid_stock.items():
            fit = int((stock[c] + 1e-9) // q)
            if len(starts) > fit:                       # material short: the rest wait a week
                for d in starts[fit:]:
                    d["late"] = d["late"] or "Raw material short"
                slipped = starts[fit:] + slipped
                starts = starts[:fit]
        n = len(starts)
        scrapped = 0
        scrapped_qty = 0.0
        mid_out = 0.0
        for j, st in enumerate(starts):
            for c, q in mid_stock.items():
                stock[c] -= q
                f[c]["consumed"] += q
            meter(monday, mid_comps)
            bid = f"{monday.date()}-{j + 1}"
            # a contamination hits the first batch(es) started on or after its week
            lost = any(w <= t for w in contamination_weeks)
            if lost:
                contamination_weeks.remove(min(contamination_weeks))
            qty, issue, hours = mid_batch, "", 24.0 * FERM_DONE_DAY
            if pv is not None:
                hours = pv.ferm_hours * float(np.clip(rng_prod.normal(1, pv.ferm_time_cv), 0.85, 1.15))
                if lost:
                    issue = "Contamination"
                elif rng_prod.random() < pv.short_batch_rate:
                    qty = _round(mid_batch * rng_prod.uniform(pv.short_yield_low, pv.short_yield_high))
                    issue = pv.short_causes[int(rng_prod.integers(len(pv.short_causes)))]
                else:
                    qty = _round(mid_batch * float(np.clip(rng_prod.normal(1, pv.yield_cv), 0.9, 1.1)))
            elif lost:
                issue = "Contamination"
            batches.append({"key": f"hist:mo:{mid}:{bid}", "product": mid, "batch": bid, "qty": qty,
                            "standard_qty": mid_batch, "date_start": at(monday, 0),
                            "date_finished": at(monday, 0) + pd.Timedelta(hours=round(hours, 1)), "week": t,
                            "planned_start": st["planned"], "late_reason": st["late"], "issue": issue,
                            "scrapped": lost, "consumes": dict(mid_comps)})
            f[mid]["produced"] += qty
            mid_out += qty
            if lost:
                f[mid]["scrapped"] += qty
                scrapped += 1
                scrapped_qty += qty
            else:
                waiting_mid.append({"batch": bid, "qty": qty})

        # 5. purchasing: reorder point per item, one PO per supplier and week
        horizon = fc[t + 1:t + 5]
        rate = float(horizon.mean()) / root_batch if len(horizon) else n
        new_lines: Dict[str, List[dict]] = {}
        for i in stocked:
            per_batch = mid_comps.get(i, 0.0) + sum(mix[sku] * sku_comps[sku].get(i, 0.0) for sku in skus)
            use = rate * per_batch
            sup = vendor_of[i]
            if outage(sup, i, t) and i in runner_up:
                sup = runner_up[i]
            q = quote[(i, sup)]
            L = int(q.lead_time_weeks)
            open_qty = sum(ln["qty"] for po in pos if po["arrival_week"] > t - 1 and "date_received" not in po
                           for ln in po["lines"] if ln["item"] == i and not outage(po["supplier"], i, t))
            projected = stock[i] + open_qty - use * (L + 1)
            safety = max(cfg.items[i].planning.safety_stock, h.safety_cover_weeks * use)
            if projected >= safety:
                continue
            qty = max(max(h.min_cover_weeks, cfg.suppliers[sup].quote.moq_weeks) * use, safety - projected)
            lot = cfg.items[i].planning.lot_sizing
            if lot.rule == "fixed_order_quantity" and lot.quantity > 0:
                qty = math.ceil(qty / lot.quantity) * lot.quantity
            elif cfg.items[i].uom == "unit":
                qty = math.ceil(qty)
            new_lines.setdefault(sup, []).append({"item": i, "qty": _round(qty), "lead": L})
        for sup, lines in new_lines.items():
            L = max(ln["lead"] for ln in lines)
            q = cfg.suppliers[sup].quote
            on_rate = min(1.0, q.otif / (1 - q.short_ship_rate)) if q.short_ship_rate < 1 else 0.0
            late = 0 if rng_po.random() < on_rate else max(1, math.ceil(abs(rng_po.normal(0, q.lead_time_sigma))))
            fill = 1.0 if rng_po.random() >= q.short_ship_rate else cfg.sourcing.short_ship_fraction
            arrival = t + L + late
            for ln in lines:
                o = outage(sup, ln["item"], min(arrival, T - 1))
                if o and arrival < o[1]:
                    arrival = o[1]
                    late = arrival - t - L
            for ln in lines:
                indexed = ln["item"] in prices.columns
                tp = target_prices(cfg, prices, monday)[ln["item"]]
                price = tp * q.price_index
                if not indexed:
                    price *= 1 + cfg.sourcing.price_drift_cv * rng_drift.standard_normal()
                ln["price_unit"] = _round(price, PRICE_DIGITS)
                ln["std"] = stdv[(monday.year, ln["item"])]
                if indexed and price_at(prices, ln["item"], monday)[1]:
                    notes.append(f"{ln['item']}: price carried forward from the last published month "
                                 f"(from {monday.date()})")
            pos.append({"key": f"hist:po:{sup}:{monday.date()}", "supplier": sup, "week": t,
                        "date_order": at(monday, ORDER_DAY), "promised_week": t + L,
                        "date_promised": at(monday + pd.Timedelta(weeks=L), RECEIPT_DAY),
                        "arrival_week": arrival, "weeks_late": late, "fill": fill,
                        "emergency": sup != vendor_of[lines[0]["item"]], "lines": lines})

        # 6. end of week: this week's output becomes available next week
        for sku in skus:
            stock[sku] += sku_out[sku]
            f[sku]["produced"] += sku_out[sku]
        stock[mid] += mid_out - scrapped_qty              # a lost batch is made, then scrapped
        for i in stock:
            f[i]["closing"] = stock[i]
            if stock[i] < -1e-6:
                raise AssertionError(f"{i} negative in week {monday.date()}: {stock[i]}")
            flows.append({"week": monday, "item": i, **f[i]})
        late_backlog = sum(o["qty"] for o in unshipped if o["due_week"] <= t)
        y = monday.year
        kpi.append({
            "week": monday, "demand": customer_dem[t], "forecast": fc[t], "orders_due_qty": due_qty,
            "shipped_qty": shipped, "shipped_on_time_qty": on_time, "past_due_qty": late_backlog,
            "orders_due": len(due_now),
            "orders_on_time": sum(1 for o in due_now if o.get("ship_week") == t),
            "batches_started": n, "batches_scrapped": scrapped, "batch_capacity": rate_t,
            "batches_planned": plan_new + len(carry), "batches_on_plan": plan_new - late_now,
            "batches_new_plan": plan_new, "shutdown": bool(shutdown[t]),
            "utilisation": n / rate_t if rate_t else 0.0,
            "revenue": sum(o["qty"] * o["price_unit"] for o in orders if o.get("ship_week") == t),
            "cogs_std": sum(o["qty"] * stdv[(y, o["sku"])] for o in orders if o.get("ship_week") == t),
            "inventory_value_std": sum(stock[i] * stdv[(y, i)] for i in stock),
            **{f"stock_{i}": stock[i] for i in stock},
        })

    # ---- documents ----
    def pay_date(start: pd.Timestamp, days: float, cv: float) -> pd.Timestamp:
        d = max(1, int(round(days * (1 + cv * rng_pay.standard_normal()))))
        return (start + pd.Timedelta(days=d)).normalize() + NOON

    sales = pd.DataFrame(orders)
    for col in ("ship_week", "date_shipped"):
        if col not in sales:
            sales[col] = None
    sales["invoice_date"] = sales["date_shipped"].map(lambda d: d.normalize() if isinstance(d, pd.Timestamp) else pd.NaT)
    sales["invoice_due"] = sales["invoice_date"] + pd.Timedelta(days=h.customer_terms_days)
    pay = []
    for r in sales.itertuples():
        if pd.isna(r.invoice_date):
            pay.append(pd.NaT)
            continue
        d = pay_date(r.invoice_date, h.customers[r.customer].pay_days, h.pay_days_cv)
        pay.append(d if d <= end + NOON else pd.NaT)
    sales["date_paid"] = pay
    sales["amount"] = sales["qty"] * sales["price_unit"]

    plines = []
    for po in pos:
        if po["date_order"] > end + NOON:
            continue
        received = "date_received" in po
        bill = po["date_received"].normalize() if received else pd.NaT
        paid = bill + pd.Timedelta(days=h.vendor_terms_days) + NOON if received else pd.NaT
        if received and paid > end + NOON:
            paid = pd.NaT
        for ln in po["lines"]:
            plines.append({
                "key": po["key"], "supplier": po["supplier"], "item": ln["item"], "qty": ln["qty"],
                "qty_received": ln.get("qty_received", 0.0), "price_unit": ln["price_unit"], "std_usd_per_uom": ln["std"],
                "date_order": po["date_order"], "date_promised": po["date_promised"], "promised_week": po["promised_week"],
                "arrival_week": po["arrival_week"] if received else None, "weeks_late": po["weeks_late"] if received else None,
                "date_received": po.get("date_received", pd.NaT), "bill_date": bill,
                "bill_due": bill + pd.Timedelta(days=h.vendor_terms_days) if received else pd.NaT,
                "date_paid": paid, "short": po["fill"] < 1 and received, "emergency": po["emergency"],
            })
    purchases = pd.DataFrame(plines)

    # utility bills: one per utility and month, for the metered use; billed at month end at
    # that month's price (index-linked tariff), paid on terms; only months closed by the end
    ubills = []
    for (month, item), qty in sorted(utility_use.items()):
        bill_date = (month + pd.offsets.MonthEnd(0)).normalize()
        if bill_date + NOON > end + NOON:
            continue
        sup = vendor_of[item]
        price = target_prices(cfg, prices, month)[item] * supplier_index(cfg, sup)
        std_price = stdv[(month.year, item)]
        paid = bill_date + pd.Timedelta(days=h.vendor_terms_days) + NOON
        ubills.append({
            "key": f"hist:ubill:{sup}:{month.strftime('%Y-%m')}:{item}", "supplier": sup, "item": item,
            "month": month, "qty": _round(qty), "price_unit": _round(price, PRICE_DIGITS), "std_usd_per_uom": std_price,
            "amount": _round(qty, 4) * _round(price, PRICE_DIGITS), "bill_date": bill_date,
            "bill_due": bill_date + pd.Timedelta(days=h.vendor_terms_days),
            "date_paid": paid if paid <= end + NOON else pd.NaT,
        })
    utility_bills = pd.DataFrame(ubills)
    if not utility_bills.empty:
        utility_bills["ppv_usd"] = (utility_bills["price_unit"] - utility_bills["std_usd_per_uom"]) * utility_bills["qty"]
    purchases["ppv_usd"] = (purchases["price_unit"] - purchases["std_usd_per_uom"]) * purchases["qty_received"]

    production = pd.DataFrame(batches).sort_values(["date_start", "product", "batch"], ascending=[True, False, True])
    kpis = pd.DataFrame(kpi)
    rec = purchases.dropna(subset=["arrival_week"])
    rec = rec.assign(week=[weeks[int(a)] for a in rec["arrival_week"]], value=rec["qty_received"] * rec["price_unit"])
    by_week = rec.groupby("week")
    kpis = kpis.merge(by_week["value"].sum().rename("purchases_received_usd"), left_on="week", right_index=True, how="left")
    kpis = kpis.merge(by_week["ppv_usd"].sum().rename("ppv_usd"), left_on="week", right_index=True, how="left")
    kpis[["purchases_received_usd", "ppv_usd"]] = kpis[["purchases_received_usd", "ppv_usd"]].fillna(0.0)
    return History(utility_bills=utility_bills,
                   weeks=weeks, sales=sales, purchases=purchases, production=production.reset_index(drop=True),
                   flows=pd.DataFrame(flows), standards=std, price_list=plist, kpis=kpis, events=pd.DataFrame(ev_rows),
                   opening=opening, notes=_first_per_item(notes))


def _first_per_item(notes: List[str]) -> List[str]:
    seen: Dict[str, str] = {}
    for n in notes:
        seen.setdefault(n.split(":", 1)[0], n)
    return sorted(seen.values())


def conservation_errors(hist: History, tol: float = 1e-6) -> List[str]:
    """Rows where opening + received + produced - consumed - shipped - scrapped != closing."""
    f = hist.flows
    calc = f["opening"] + f["received"] + f["produced"] - f["consumed"] - f["shipped"] - f["scrapped"]
    bad = f[(calc - f["closing"]).abs() > tol]
    return [f"{r.week.date()} {r.item}: off by {c - r.closing:g}" for r, c in zip(bad.itertuples(), calc[bad.index])]
