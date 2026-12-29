# INDEX

One line per doc: what it is, and when to read it. Start with `docs/status.md`.

## Start here
- `docs/status.md`: handoff: milestone, next steps, open questions. **Every session, first.**
- `CLAUDE.md`: purpose, house rules, commands, skills. Read when unsure of a rule.
- `CHANGELOG.md`: milestone history, one entry per merged milestone. Read for the project's story.
- `README.md`: public overview and quick start. Read when explaining the project.

## Design
- `docs/public-launch-checklist.md`: what must happen before the repo goes public (identity rewrite, new repo, presentation).
- `docs/architecture.md`: engine / config / UI split, data flow, module map. Read before adding a module.
- `docs/decisions/0001-engine-config-ui-separation.md`: why the engine has no UI or product logic.
- `docs/decisions/0002-assumptions-registry.md`: why every number is a registry id, and what the loader enforces.
- `docs/decisions/0003-fred-data-not-committed.md`: IMF copyright, runtime fetch, citation on charts.
- `docs/decisions/0004-blg-yield-interpretation.md`: 0.223 g/g read as total protein (conservative).
- `docs/decisions/0005-licensing.md`: MIT for code, CC BY 4.0 for docs/ and knowledge/; holder is the GitHub handle.
- `docs/decisions/0006-fermenters-as-rough-cut-constraint.md`: capacity basis for S&OP/MPS; DSP assumed unconstrained until sourced.
- `docs/decisions/0007-sop-to-mps-linkage.md`: month/week split, cover targets, time fences, catch-up, MPS → MRP.
- `docs/decisions/0008-mock-quantities-for-consumables.md`: [mock] BOM lines allowed only for consumables (membranes).
- `docs/decisions/0009-odoo-community-scope.md`: why Odoo Community; S&OP/MPS/capacity stay in Python (verified limits).
- `docs/decisions/0010-rccp-bill-of-resources-and-leveling.md`: RCCP load in release week; pull-forward leveling.
- `docs/decisions/0011-purchasing-spend-scenarios.md`: PO schedule; spend only from public price series; p10/p50/p90.
- `docs/decisions/0012-supplier-master.md`: supplier master vs the Odoo vendor list; archetypes; award drives the POs.
- `docs/decisions/0013-rfq-scoring-and-award.md`: range-normalised weighted scoring, written rationale, mock quotes as a should-cost index.
- `docs/decisions/0014-should-cost-build-up.md`: should-cost = material + conversion + margin; TCO adds landed, MOQ and quality cost.
- `docs/decisions/0015-supplier-performance-and-risk.md`: simulated delivery history, PPV, exposure-based single vs dual source.
- `docs/decisions/0016-odoo-sourcing-mirror.md`: multi-vendor price lists and draft RFQs in Odoo Community (unverified).
- `docs/decisions/0017-odoo-system-of-record.md`: two databases, guarded ops, pps-bot, append-only `ensure()`, backups. Read before writing to Odoo.
- `docs/decisions/0018-mock-operating-history.md`: the 3-year history: how it's simulated, priced (real indices) and written into Odoo.
- `docs/decisions/0019-supplier-consolidation-and-kanban.md`: 7 suppliers (preferred / approved tags), buyable minimums, kanban reorder levels, live migration.
- `docs/decisions/0020-crm-pipeline-and-forward-forecast.md`: Odoo CRM pipeline (renewals, launch, prospects) and the 52-week forward forecast.
- `docs/decisions/0021-utilities-and-consumables-in-the-bom.md`: consumables stocked and bought, utilities metered and billed monthly; both in standard cost and COGS.
- `docs/decisions/0022-demand-plan-in-the-erp.md`: Demand forecast model in Odoo; yearly plan versions by customer (FY2023–FY2027).
- `docs/decisions/0023-crm-funnel.md`: CRM funnel stages (Sampling, Negotiation) and generated leads; lost deals keep their stage.
- `docs/decisions/0024-plan-from-the-erp-position.md`: re-plan from the ERP's stock, open orders and demand plan; forward plan and scenarios in the marts.
- `docs/decisions/0025-shop-floor-variation.md`: batch yields, short batches, durations, late starts and a yearly shutdown in the history and the ERP.
- `docs/decisions/0026-bulk-bag-sku.md`: proposed second SKU: the same powder in 1,000 kg bulk bags (design for approval).
- `docs/decisions/0027-pricing-order-variability-qa-release.md`: contract and volume-tier pricing, lumpy bulk orders, QA release holds, margin at actual cost.
- `docs/decisions/0028-clear-to-build.md`: clear to build by production order and the shortage report; checked against Odoo.
- `docs/decisions/0029-production-schedule-and-inventory-stages.md`: open batches in the ERP (planned / firm / in progress), fermenter scheduling, quality hold, inventory by stage.
- `docs/decisions/0030-weekly-roll-forward.md`: weekly roll-forward of the ERP, the plan reading firm orders as receipts, firm orders taking capacity first, the clock in the ERP.
- `.github/workflows/checks.yml`: CI: tests and the pre-push check on every pull request.
- `docs/process/production-process-guide.md`: the production process for planners: flowchart, phases and times, BOM by phase and per kg, utilities, batch timeline, planning implications.
- `docs/odoo/README.md`: Odoo demo: run it, config→Odoo mapping, screens, lessons.
- `docs/odoo/comparison.md`: generated Odoo vs engine plan comparison.
- `LICENSE`, `LICENSE-docs`: license texts and scope.

## Knowledge
- `knowledge/assumptions.csv`: every model number with status/source/url. Read before using or adding a number.
- `knowledge/backlog.md`: prioritized open questions. Read when choosing research.
- `knowledge/topics/precision-fermentation-process.md`: Case 1 process train and BOM derivation. Read before touching the BLG config.
- `knowledge/topics/tff-scale-up.md`: MF/UF/DF/drying parameters and DSP capacity gaps. Read for RCCP (M4).
- `knowledge/topics/mrp-concepts.md`: MRP, S&OP, MPS and RCCP logic as implemented. Read before changing `mrp.py`, `sop.py`, `mps.py` or `rccp.py`.
- `knowledge/topics/sourcing-concepts.md`: should-cost, RFQ scoring, TCO and incoterms, OTIF/PPV, single vs dual source, as implemented. Read before changing `sourcing.py` or `supplier_perf.py`.
- `knowledge/topics/commodity-feedstocks.md`: FRED series, corn→glucose and cents/lb conversions, cost/kg. Read for purchasing (M3).
- `knowledge/notes/behm-2022-rblg-lca.md`: primary Case 1 source (rBLG by *T. reesei*, CC BY).
- `knowledge/notes/humbird-2011-nrel-biochemical-design.md`: NREL *T. reesei* enzyme area: working volume, cycle, seed train, nutrients, uptime.
- `knowledge/notes/odoo-19-community-scope.md`: Odoo 19 Community vs Enterprise modules, JSON-2 API, image pins. Read before Odoo work.
- `knowledge/notes/usda-dme1-dairy-powder-packaging.md`: 25 kg multiwall bag spec (analog dairy powder).
- `knowledge/notes/ornua-wpc35-spec-packaging.md`: supplier sheet: 25 kg bag and 1,000 kg bulk bag, 40 bags per pallet.
- `knowledge/notes/usda-dmn-dry-products-price-summary.md`: USDA weekly dairy powder prices; bags and totes priced together.
- `knowledge/notes/big-bag-filling-equipment.md`: big-bag filling station rates (vendor claims).
- `knowledge/notes/usda-ams-flour-awards-bulk-vs-bag.md`: USDA flour awards: bulk vs bagged prices (comparable for the bulk discount).
- `knowledge/topics/packaging-and-skus.md`: packaging formats and SKU planning for the powder (bulk-bag SKU).
- `knowledge/notes/epa-ap42-corn-wet-milling.md`: corn → starch yield.
- `knowledge/topics/supply-chain-kpis-and-dashboards.md`: end-to-end planning KPIs, SCOR/Gartner/APQC, analytics types, dashboard design rules. **Read before changing the dashboard.**
- `knowledge/research/`: deep-research notes and the full cited report behind it (Supply chain planning dashboards and KPIs).
- `docs/dashboard/kpi-catalog.md`: every recommended KPI by dashboard page, analytics type, and build status (live / data ready / needs work).
- `knowledge/notes/fred-imf-commodity-prices.md`: series, units, license, fetch quirks.
- `knowledge/notes/bls-ppi-input-price-indices.md`: BLS producer price indices (via FRED) that move the non-commodity input prices; fit of each proxy.
- `knowledge/notes/process-timing-and-utilities-sources.md`: downstream/QA timing, media consumables (CSL, antifoam), cleaning chemicals and utilities: what's published and what's estimated.
- `knowledge/notes/unit-constants.md`: lb/kg, molar masses.

## Code and data
- `products/blg_whey_protein.yaml`: Case 1 config (structure + assumption ids).
- `src/ppsim/`: engine (see architecture.md for the module map).
- `scripts/fetch_data.py`: dataset provenance and license; fetches into `data/raw/`.
- `scripts/pre_push_check.py`: pre-push gate used by `/pre-push-check`.
- `scripts/odoo_client.py`, `odoo_seed.py`, `odoo_run.py`, `odoo_sourcing.py`, `compare_plans.py`: Odoo JSON-2 demo (`make odoo-demo`). `odoo_sourcing.py` runs last on purpose (ADR 0016).
- `src/ppsim/history.py` + `scripts/odoo_history.py`: weekly mock history → backdated Odoo documents (`make odoo-history[-rehearse]`); `scripts/check_history.py` verifies Odoo against the ledger.
- `scripts/odoo_extract.py`: Odoo → marts (CSV + DuckDB), read-only. `docs/dashboard/marts.md`: data dictionary for Tableau/Evidence.
- `scripts/odoo_schedule.py` (ADR 0029/0030) writes the next 4 weeks of batches; `scripts/odoo_roll.py` (ADR 0030, `make odoo-roll`) plays one week from the ERP's open documents and writes it back.
- `scripts/odoo_master.py`: master data config → pps_live (append-only; diff, apply only on request).
- `scripts/odoo_admin.py`: guarded DB operations (drop refuses pps_live, verified backups, restore test, nuke guard). `odoo/bootstrap_live.py`: pps_live setup.
- `docker-compose.yml`, `Makefile`, `.env.example`, `odoo/bootstrap.py`: local Odoo stack.
- `reports/build_report.py`, `reports/template.html`: static chart report (`make report`).
- `data/processed/README.md`: what may be committed there.
- `tests/`: offline pytest suite.

## Skills
- `.claude/skills/research/SKILL.md`: `/research <question>`.
- `.claude/skills/log-session/SKILL.md`: `/log-session`.
- `.claude/skills/pre-push-check/SKILL.md`: `/pre-push-check`.
