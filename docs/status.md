# Status (handoff)

_Last updated: 2026-12-24 · branch `production-schedule` (not pushed) · repo **`ariel-salvador/supply-chain-planning`**, public. The old repo
`production-planning-simulator-archive` stays private forever._

## Current state
- **Engine** M1–M6 merged, plus statistical forecast, clear to build (ADR 0028).
- **ERP** (ADR 0017): `pps_live` is the system of record (append-only `pps-bot`). History
  2023-01-02 → 2026-11-22 (1,020 done MOs). Since 2026-12-24 it also holds the forward
  schedule: 33 open MOs WH/MO/01034–01066 (7 in progress, 9 firm, 17 planned) and a
  `WH/Quality Hold` location with 2 held lots (ADR 0029). Backup before that write:
  `backups/pps_live-20261225T060240Z.zip`. `check_history.py`: one known FRED failure.
- **Dashboard** live at https://ariel-salvador.github.io/supply-chain-planning/ through
  Clear to Build (PR #30, published 2026-12-22). The schedule pages are local only.

## Done this block (2026-12-22 → 24)
- Application PDF rebuilt with corrected numbers (gitignored `outputs/application/`).
- ADR 0029: `scripts/odoo_schedule.py` (`make odoo-schedule`) writes the next 4 weeks of
  batches, finite-scheduled on 3 fermenters (144 h cycle), status by the 2-week fence;
  quality hold location; the planner counts held lots as a week-1 receipt and takes them
  out of firm orders. New marts `fact_mo_components`, `plan_schedule`,
  `plan_inventory_stage`. New page Production › Production schedule (fermenter timeline,
  orders with ERP status and CTB); Inventory by Stage on the Inventory page.
- Findings: inventory $930k = WIP $227k, QA hold $138k, FG free to ship $304k, raw $240k,
  spares $20k. 6 of 14 fermentation batches finish after broth is due, up to 5 days.
  Held stock had hidden two MPS warnings (bulk-bag powder 5,700 kg vs 9,100 SS).

## In progress
- Branch `production-schedule` committed locally; needs push, PR, merge and publish (ask first).

## Next 3 steps
1. Push / merge / publish ADR 0029 when the user OKs it.
2. Roll the clock forward weekly (finish due batches, receive POs, ship, re-plan); then
   have the plan read open MOs back as scheduled receipts.
3. Fix the "1 Jan 70" blank run-out date on the Materials page; FRED snapshot for check_history.

## Open questions
- Capacity: plan asks for 4 fermentation batches in some weeks vs ~3.5 that fit. Level
  harder, add overtime, or accept late broth? (user's call)
- Utility and consumable rates are partly estimates or mocks (ADR 0021).
- Company name keeps "(fictional)" until a new invented name is chosen (on hold).
