# Status (handoff)

_Last updated: 2026-11-30 · branch **`crm-pipeline`** (local commits, not pushed) · repo
**`ariel-salvador/supply-chain-planning`**, public. The old repo
`production-planning-simulator-archive` stays private forever._

## Current state
- **Engine** M1–M6 merged (S&OP → MPS → MRP → purchasing → RCCP → sourcing). History:
  [`CHANGELOG.md`](../CHANGELOG.md).
- **ERP** (ADR 0017): `pps_live` is the system of record (append-only `pps-bot`, guarded
  restore/install, backups); `pps_demo` is disposable and used for rehearsals.
- **`pps_live` today** (built before ADR 0021): history 2023-01-02 → 2026-11-22: 667 sales
  orders, 219 POs, 680 MOs, invoices, bills and payments, 36 CRM opportunities; 7
  suppliers (ADR 0019); all `check_history.py` checks pass.
- **Dashboard** (Evidence) published at https://ariel-salvador.github.io/supply-chain-planning/
  (not yet shared): S&OP summary, How the plant works, Demand, Supply, Production,
  Materials, Inventory, Analysis. Republished 2026-11-30 from the saved marts; queries
  now use history weeks only (the forecast runs 104 weeks forward).
- **Process guide** `docs/process/production-process-guide.md`: up- and downstream timings,
  BOM by phase, utilities.

## Done this block (2026-11-30)
- **ADR 0021, utilities and consumables in the BOM** (code done, tests pass): CSL,
  antifoam, Tween 80, SO₂, NaOH, HNO₃, MF membranes, filter cloths (stocked, kanban,
  bought on POs); electricity, natural gas, water (metered, billed monthly by 3 fictional
  utilities, priced on BLS power PPI / Henry Hub). Standard cost $10.2–11.3/kg, margin
  26–29% [mock plant]. Feedstock-only cost and forward buys exclude utilities.
- Dashboard forward-week fix; guide and process page show all inputs in the BOM.

## In progress
- **ERP rebuild for ADR 0021 is not done.** Odoo/OrbStack is unresponsive (Docker hangs);
  the user must quit and reopen OrbStack. The ERP and dashboard still show costs
  without utilities.

## Next 3 steps
1. Restart OrbStack, then `odoo_admin.py rehearse` and run the whole rebuild on `pps_demo`:
   restore → install crm → bootstrap (adds the *Utility* tag) → migrate suppliers →
   `odoo_master.py --apply-diffs` (new products, BOM lines) → full history (4,807 steps) →
   `check_history.py`.
2. With the user's **explicit OK to restore `pps_live`**, repeat on live, then extract and
   republish. Refresh the Analysis page numbers (stale since the 2023 rebuild).
3. Push `crm-pipeline` and merge (needs `/pre-push-check` and the user's OK); then to-do
   #3, the CRM funnel.

## Open questions
- Powder lead time: downstream + QA is ~9–10 days vs 1 week in the plan (backlog).
- Utility and consumable rates are partly estimates or mocks (ADR 0021); SIP steam has no
  published figure.
- Company name keeps "(fictional)" until a new invented name is chosen (on hold).
- Tableau waits for the user's Tableau Public account. See `knowledge/backlog.md`.
