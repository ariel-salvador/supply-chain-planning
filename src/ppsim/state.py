"""Plan from a starting position: the ERP's stock, open orders and demand plan (ADR 0024).

The engine's own run starts from the config: a mock demand series and mock opening stock.
A planner instead re-plans every cycle from where the business stands. ``PlanState``
carries that position, and ``apply_state`` turns it into a config the engine runs as usual:

- ``start``: the Monday the plan starts (the week after the last actuals);
- ``forecast``: weekly demand plan from ``start`` (at least the S&OP span);
- ``orders``: open customer orders by week index (firm demand inside the demand time fence);
- ``on_hand``: stock per item at the start (items not listed start at zero);
- ``receipts``: open purchase and manufacturing orders, by item and week index.

Pure: no I/O. ``scripts/plan_from_erp.py`` builds the state from the dashboard marts.
"""
from __future__ import annotations

from dataclasses import dataclass, field, replace
from typing import Dict, Optional

import numpy as np
import pandas as pd

from .config import ProductConfig


@dataclass(frozen=True)
class PlanState:
    start: str
    forecast: np.ndarray
    orders: Dict[int, float] = field(default_factory=dict)
    on_hand: Dict[str, float] = field(default_factory=dict)
    receipts: Dict[str, Dict[int, float]] = field(default_factory=dict)
    sop_months: int = 0                      # 0: keep the config's span
    orders_by_sku: Dict[str, Dict[int, float]] = field(default_factory=dict)   # ADR 0026
    firm_starts: Dict[str, Dict[int, float]] = field(default_factory=dict)    # ADR 0030: item -> start week -> qty


def months_through_next_year(start: str) -> int:
    """S&OP months from ``start``'s month through December of the following year."""
    s = pd.Timestamp(start)
    return (s.year + 1 - s.year) * 12 + (12 - s.month) + 1


def apply_state(cfg: ProductConfig, state: PlanState) -> ProductConfig:
    s = pd.Timestamp(state.start)
    if s.weekday() != 0:
        raise ValueError(f"plan start {state.start} is not a Monday")
    items = {}
    for iid, it in cfg.items.items():
        p = replace(it.planning, on_hand=float(state.on_hand.get(iid, 0.0)),
                    scheduled_receipts={int(t): float(q) for t, q in state.receipts.get(iid, {}).items()},
                    firm_starts={int(t): float(q) for t, q in state.firm_starts.get(iid, {}).items()})
        items[iid] = replace(it, planning=p)
    return replace(cfg, start=s.strftime("%Y-%m-%d"), items=items, sop_months=state.sop_months or cfg.sop_months)


def orders_array(state: PlanState, weeks: int, sku: Optional[str] = None) -> np.ndarray:
    """Open orders by week: the family's, or one SKU's (ADR 0026)."""
    out = np.zeros(weeks)
    src = state.orders if sku is None else state.orders_by_sku.get(sku, {})
    for t, q in src.items():
        if 0 <= t < weeks:
            out[t] += q
    return out
