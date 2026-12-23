"""Clear to build (CTB) and the shortage report (ADR 0028).

A planned build is clear when every purchased component on its bill is covered by supply
available by the build's need date. Supply is allocated to builds in need-date order
(then priority), so a component shared by two builds goes to the earlier one first and is
never counted twice.

For each build, in order:

    requirement  = build qty x qty per unit x (1 + attrition)
    available    = on hand + open PO qty due on or before the need date
                   - quantity already allocated to earlier builds
    allocated    = min(requirement, available);  short = requirement - allocated
    can-do       = min over components of floor(allocated / (qty per x (1 + attrition)))
    limiting part = the component that gives the min

The recovery PO for a short component is the first open PO due after the need date by
which cumulative supply (on hand + POs to date) covers the cumulative requirement of this
build and every build before it. Later builds don't count: they queue behind this one.

Pure: plain inputs in, two DataFrames out. No ERP or dashboard code here.
"""
from __future__ import annotations

import math
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Sequence, Tuple

import pandas as pd

EPS = 1e-9


@dataclass(frozen=True)
class Build:
    id: str
    product: str
    qty: float
    need_date: pd.Timestamp
    priority: int = 0              # lower runs first among builds with the same need date


@dataclass(frozen=True)
class OpenPO:
    po: str
    part: str
    qty: float
    due: pd.Timestamp              # supplier promise date if there is one, else the PO due date
    supplier: str = ""


@dataclass
class CTBInputs:
    builds: Sequence[Build]
    per_unit: Dict[str, Dict[str, float]]        # product -> {purchased part: qty per unit}
    on_hand: Dict[str, float]                    # available only: no QA hold, no rejects
    pos: Sequence[OpenPO]
    price: Dict[str, float] = field(default_factory=dict)        # product -> sell price per unit
    attrition: Dict[str, float] = field(default_factory=dict)    # part -> scrap factor (0.02 = 2%)
    suppliers: Dict[str, int] = field(default_factory=dict)      # part -> approved suppliers
    description: Dict[str, str] = field(default_factory=dict)
    supplier_name: Dict[str, str] = field(default_factory=dict)  # part -> usual supplier
    lead_time_days: Dict[str, int] = field(default_factory=dict)  # part -> days to get a new PO
    as_of: Optional[pd.Timestamp] = None         # today: for "needed inside lead time"
    buffer_days: int = 3                         # a PO landing this close to the need date has no buffer


def _floor(x: float) -> int:
    return int(math.floor(x + 1e-6))


def clear_to_build(inp: CTBInputs) -> Tuple[pd.DataFrame, pd.DataFrame]:
    """Allocate supply to builds in order. Returns (one row per build, one row per short part)."""
    builds = sorted(inp.builds, key=lambda b: (pd.Timestamp(b.need_date), b.priority, b.id))
    pos = sorted(inp.pos, key=lambda p: (pd.Timestamp(p.due), p.po))
    by_part: Dict[str, List[OpenPO]] = {}
    for p in pos:
        by_part.setdefault(p.part, []).append(p)
    used: Dict[str, float] = {}          # allocated to earlier builds
    cum_req: Dict[str, float] = {}       # requirement of earlier builds (for recovery)
    as_of = pd.Timestamp(inp.as_of) if inp.as_of is not None else None

    build_rows, short_rows = [], []
    for b in builds:
        need = pd.Timestamp(b.need_date)
        bill = inp.per_unit.get(b.product, {})
        price = float(inp.price.get(b.product, 0.0))
        lines = []
        for part in sorted(bill):
            q = bill[part] * (1.0 + inp.attrition.get(part, 0.0))
            if q <= EPS:
                continue
            req = b.qty * q
            due = [p for p in by_part.get(part, []) if pd.Timestamp(p.due) <= need]
            supply = inp.on_hand.get(part, 0.0) + sum(p.qty for p in due)
            avail = max(supply - used.get(part, 0.0), 0.0)
            alloc = min(req, avail)
            used[part] = used.get(part, 0.0) + alloc
            cum_req[part] = cum_req.get(part, 0.0) + req
            # how close the last PO this build relies on lands to the need date
            on_hand_left = max(inp.on_hand.get(part, 0.0) - (used[part] - alloc), 0.0)
            tight = None
            if req - on_hand_left > EPS and due:
                tight = (need - pd.Timestamp(due[-1].due)).days
            lines.append({"part": part, "q": q, "req": req, "alloc": alloc, "short": req - alloc,
                          "can_do": _floor(alloc / q), "tight_days": tight})
        shorts = [l for l in lines if l["short"] > EPS]
        can_do = min((l["can_do"] for l in lines), default=_floor(b.qty)) if shorts else b.qty
        limiting = min(lines, key=lambda l: (l["can_do"], l["part"]))["part"] if shorts else ""
        clear = not shorts
        no_buffer = [l["part"] for l in lines if l["tight_days"] is not None and l["tight_days"] <= inp.buffer_days]
        single = [l["part"] for l in lines if inp.suppliers.get(l["part"], 2) < 2]
        if not clear:
            flag, why = "red", f"Short: {limiting} limits the build to {can_do:,} of {_floor(b.qty):,}"
        elif no_buffer:
            flag, why = "yellow", f"Clear only because a PO lands within {inp.buffer_days} days: {', '.join(no_buffer)}"
        elif single:
            flag, why = "yellow", f"Clear; single supplier for {', '.join(single)}"
        else:
            flag, why = "green", "Clear"
        risk = max(b.qty - can_do, 0.0) * price if not clear else 0.0
        build_rows.append({"build": b.id, "product": b.product, "need_date": need, "planned_qty": b.qty,
                           "can_do_qty": float(can_do), "ctb": clear, "status": "Clear" if clear else "Short",
                           "flag": flag, "limiting_part": limiting, "short_parts": len(shorts),
                           "revenue_at_risk": risk, "reason": why})
        for l in shorts:
            part = l["part"]
            rec = None
            supply = inp.on_hand.get(part, 0.0)
            for p in by_part.get(part, []):
                supply += p.qty
                if pd.Timestamp(p.due) > need and supply >= cum_req[part] - EPS:
                    rec = p
                    break
            lt = inp.lead_time_days.get(part)
            inside_lt = bool(as_of is not None and lt is not None and need < as_of + pd.Timedelta(days=lt))
            if rec is not None:
                action = f"Pull in {rec.po}"
            elif inside_lt:
                action = "No PO covers it in time: expedite or buy from the backup supplier"
            elif lt is not None:
                action = f"No PO yet: order by {need - pd.Timedelta(days=lt):%d %b}"
            else:
                action = "No PO yet: place one"
            short_rows.append({
                "part": part, "description": inp.description.get(part, ""), "build": b.id, "product": b.product,
                "need_date": need, "qty_short": l["short"], "supplier": inp.supplier_name.get(part, ""),
                "recovery_po": rec.po if rec else None,
                "recovery_date": pd.Timestamp(rec.due) if rec else pd.NaT,
                "days_late": (pd.Timestamp(rec.due) - need).days if rec else None,
                "needed_inside_lead_time": inside_lt,
                "revenue_at_risk": max(b.qty - l["can_do"], 0.0) * price,
                "flag": "red", "action": action})
    cols_b = ["build", "product", "need_date", "planned_qty", "can_do_qty", "ctb", "status", "flag", "limiting_part",
              "short_parts", "revenue_at_risk", "reason"]
    cols_s = ["part", "description", "build", "product", "need_date", "qty_short", "supplier", "recovery_po",
              "recovery_date", "days_late", "needed_inside_lead_time", "revenue_at_risk", "flag", "action"]
    shorts_df = pd.DataFrame(short_rows, columns=cols_s)
    if len(shorts_df):
        shorts_df = shorts_df.sort_values(["need_date", "revenue_at_risk"], ascending=[True, False], kind="stable")
    return pd.DataFrame(build_rows, columns=cols_b), shorts_df.reset_index(drop=True)


def summary(builds: pd.DataFrame, shorts: pd.DataFrame) -> Dict[str, float]:
    """The tiles: CTB %, short lines (and how many are inside lead time), revenue at risk."""
    n = len(builds)
    return {"builds": n, "ctb_pct": float(builds["ctb"].mean()) if n else 1.0,
            "short_lines": len(shorts),
            "short_inside_lead_time": int(shorts["needed_inside_lead_time"].sum()) if len(shorts) else 0,
            "revenue_at_risk": float(builds["revenue_at_risk"].sum()) if n else 0.0}
