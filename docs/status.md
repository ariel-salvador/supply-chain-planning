# Status (handoff)

_Last updated: 2026-12-28 · branch `backlog-dec28` (not pushed) · repo **`ariel-salvador/supply-chain-planning`**, public. The old repo
`production-planning-simulator-archive` stays private forever._

## Current state
- **Engine** M1–M6 merged, plus statistical forecast, clear to build (ADR 0028). Since
  ADR 0030 the plan reads firm and running orders from the ERP as scheduled receipts and
  lets them take capacity first.
- **ERP** (ADR 0017): `pps_live` is the system of record (append-only `pps-bot`). History
  2023-01-02 → 2026-11-22; ADR 0029 schedule; **one weekly roll** (ADR 0030) → clock
  **30 Nov 2026**. Backup before the roll: `backups/pps_live-20261228T202702Z.zip`.
  `check_history.py` now checks Odoo as of the history end: one known FRED failure.
- **Dashboard** live through ADR 0029 (PR #31, published 2026-12-25). The rolled week, the
  "1 Jan 70" fix and the schedule caption fix are local only.

## Done this block (2026-12-28)
- Materials page: a blank run-out date showed "1 Jan 70"; now "Beyond 26 wks".
- Plan reads firm MOs (receipts in the week after they finish; inputs set aside first);
  leveling, RCCP and the MPS count firm load first; CTB checks each firm order by name.
- `scripts/odoo_roll.py` + `make odoo-roll`: receipts, starts (fermenter and materials
  free), finishes with mock variation, QA hold/release, shipments, new customer orders,
  the planner's purchases, payments; clock in `roll:` keys → `dim_clock`.
- Schedule writer re-runs from busy fermenters, run-tagged keys, cancels dropped drafts.
- Findings: fermenters need 4 batches/week in weeks 1–2 vs 3.36 (119%); 8 of 13 batches
  finish after broth is due; WH/MO/01049 waits for broth; all 3 shipments on time.

## In progress
- Branch `backlog-dec28` committed locally; needs push, PR, merge and publish (ask first).

## Next 3 steps
1. Push / merge / publish when the user OKs it.
2. Fermenter capacity decision (user's call), then roll more weeks.
3. Roll-forward fidelity (QA scrap, payment delays, supplier lateness) and forecast
   accuracy for rolled weeks; FRED snapshot for check_history.

## Open questions
- Capacity: level harder, add overtime or a fourth fermenter, or accept late broth?
- Utility and consumable rates are partly estimates or mocks (ADR 0021).
- Company name keeps "(fictional)" until a new invented name is chosen (on hold).
