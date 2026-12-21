# ADR 0028: Clear to build and the shortage report

Date: 2026-12-21 · Status: accepted · Data: all [mock]

## Context

A materials planner's weekly question is: can we build what is planned, and if not,
which part is stopping us and when will it be fixed? The Materials page answered it per
material (cover vs lead time). It didn't answer it per production order: how much each
order can make now, which part limits it, and what revenue is blocked.

## Decision

1. **Engine** (`src/ppsim/ctb.py`, pure). Builds are sorted by need date, then priority.
   Supply (on hand + open PO lines due by the need date) is allocated to builds in that
   order, so a shared part goes to the earlier build and is never counted twice.
   Can-do = min over parts of floor(allocated ÷ (qty per × (1 + attrition))); the part
   giving the min is the limiting part. Revenue at risk = (planned − can do) × sell price.
2. **Recovery PO.** The first open PO due after the need date by which cumulative supply
   covers the cumulative requirement of this build and every build before it. Later builds
   queue behind, so they don't count.
3. **Each production order is checked at its own level, not as a phantom.** The request
   was to explode to purchased parts with subassemblies as phantoms. In this plant that
   hides the real timing: glucose and the media are consumed when the fermentation batch
   starts, one to two weeks before the powder run. With phantoms all 12 orders came out
   clear while glucose runs out on 14 December. So a build is an MRP production order:
   fermentation batches need the media, powder runs need bags and membranes. Planned
   orders start in their MRP release week; firm orders in week 1. This also matches how
   Odoo has one manufacturing order per step.
4. **Flags.** Red: short. Yellow: clear, but a PO lands within 3 days of the start, or the
   part has one approved supplier. Green: clear. A short line is "inside lead time" when
   the need date is sooner than the supplier's lead time from today: no new PO can arrive.
5. **Prices and scope.** Sell price is the last 3 months' average per SKU; a fermentation
   batch is valued at the powder it becomes. Horizon 4 weeks. Utilities are left out (billed,
   not stocked). Attrition defaults to 0%. No quality-hold stock of purchased parts exists
   in the ERP, so on hand is all available.

## Consequences

- Dashboard: Materials › Clear to build (tiles, CTB by order, shortage report).
- Tables: `plan_ctb_builds`, `plan_ctb_shortages`, `plan_ctb_summary` from `plan_from_erp.py`.
- Tests: the two cases from the request (single build short by 30; two builds sharing part
  X) plus tie-breaks, attrition, flags and lead time (`tests/test_ctb.py`).
- Open: compare against Odoo's component status on manufacturing orders. Odoo has no open
  MOs today; creating them writes to `pps_live` and needs the user's OK.
