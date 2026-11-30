# Status (handoff)

_Last updated: 2026-11-30 · branch **`demand-planning`** (`crm-pipeline` merged as PR #12) · repo
**`ariel-salvador/supply-chain-planning`**, public. The old repo
`production-planning-simulator-archive` stays private forever._

## Current state
- **Engine** M1–M6 merged (S&OP → MPS → MRP → purchasing → RCCP → sourcing). History:
  [`CHANGELOG.md`](../CHANGELOG.md).
- **ERP** (ADR 0017): `pps_live` is the system of record (append-only `pps-bot`, guarded
  restore/install, backups); `pps_demo` is disposable and used for rehearsals.
- **`pps_live` today** (rebuilt 2026-11-30 with ADR 0021): history 2023-01-02 → 2026-11-22:
  667 sales orders, 294 POs, 680 MOs, 138 monthly utility bills, invoices, payments, 36
  CRM opportunities; 10 suppliers (7 + 3 utilities); 21 products. All
  `check_history.py` checks pass (stock per item, revenue, spend, dates, CRM, plans).
- **Demand plan in the ERP** (ADR 0022): Manufacturing › Planning › Demand forecast;
  FY2023–FY2027 plan versions, weekly by customer; FY2027 = 1,676 t [mock].
- **CRM funnel** (ADR 0023): New → Qualified → Sampling → Proposition → Negotiation →
  Won; 247 opportunities (46 open new-business deals); Sales pipeline on the Demand page.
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
- Demand planning section built on branch `demand-planning` (to-do #4): accuracy, bias,
  tracking signal, FVA, accuracy by customer, the launch vs CRM, FY2027 plan + pipeline.
  Not yet published or merged.

## Next 3 steps
1. Publish the Demand page and merge `demand-planning` (with the user's OK).
2. To-do #5–#8: Google Sheets companion, remaining dashboard sections (Supply needs the
   forward-plan export), case-study landing page, Tableau (needs the user's account).
3. Tabled: demo database (#9), operations agent (#10).

## Open questions
- Powder lead time: downstream + QA is ~9–10 days vs 1 week in the plan (backlog).
- Utility and consumable rates are partly estimates or mocks (ADR 0021); SIP steam has no
  published figure.
- Company name keeps "(fictional)" until a new invented name is chosen (on hold).
- Tableau waits for the user's Tableau Public account. See `knowledge/backlog.md`.
