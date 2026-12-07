# Backlog: open questions (prioritized)

P1 blocks the next milestone, P2 improves fidelity, P3 is nice to have.

## To-do list (the user's priorities; reorder here)

**Milestone: MVP live** (set and reached 2026-12-02, PR #20): finish the bulk-bag SKU (#11) and a quality pass of the dashboard, then share (application material is the user's, written elsewhere).

Working list agreed with the user. Top = next. Items below it in P1–P3 are engineering detail.

1. [x] ~~**Production process guide**~~ (done 2026-11-30: `docs/process/`, dashboard page): flowchart, phases with inputs, outputs and
   times, BOM by phase and rolled up, batch timeline, planning implications; repo doc plus
   a "How the plant works" page on the dashboard. Research downstream and QA timing.
2. [x] ~~**Utilities and process consumables into the model**~~ (in `pps_live` since 2026-11-30, ADR 0021): engine, tests and ADR 0021
   done 2026-11-30 (BOM, purchasing, kanban, monthly utility bills, standard cost/COGS).
   Left: rebuild `pps_live` (needs Odoo up and a restore OK), extract, republish.
3. [x] ~~**CRM funnel**~~ (done 2026-11-30, ADR 0023): Sampling and Negotiation stages, generated
   leads, lost reasons by stage, Sales pipeline visuals on the Demand page. Pipeline-adjusted
   forecast moves to #4.
4. [x] ~~**Demand planning section**~~ (done 2026-11-30): accuracy and bias vs target, tracking
   signal, forecast value added vs two naive forecasts, accuracy by customer (XYZ), the
   launch against the CRM deal dates, FY2027 plan + weighted pipeline. Later: error by lag
   (needs monthly re-forecast versions), a forecast fan chart.
5. [ ] **Google Sheets companion** (built 2026-12-03, private in the user's Drive; builder
   `scripts/build_sheets_companion.py`). Link stays out of the repo and dashboard until the
   user says it's ready. Later edits need the Google Sheets connector on.
6. [x] ~~**Remaining dashboard sections**~~ (all six on the section template, 2026-12-01) (layout: three levels, KPI catalog): Supply ✅
   (2026-11-30, ADR 0024); Production ✅ (2026-12-01, ADR 0025); Materials and Inventory ✅
   (2026-12-01); Home tiles linked ✅ (2026-12-01).
   Later: keep plan versions to measure frozen-zone changes; sucrose-feed scenario.
7. [x] ~~**Case-study landing page**~~ (published 2026-12-01, PR #19): site home, plain industry terms.
8. [ ] **Tableau Public** once the account exists.
9. [ ] *(tabled by the user, 2026-11-30)* **Demo database (`pps_demo`)**: work happens in `pps_live` only for now; rehearsals and `make odoo-demo` are optional.
10. [ ] *(tabled, 2026-11-30)* **Operations agent**: an AI agent that runs the plant's
    weekly cycle in `pps_live` so the data keeps moving like a real system. Each week:
    take new customer orders, confirm and ship them, invoice, receive and pay supplier
    bills, release reorder-point POs, run MRP and the MPS for the coming months, record
    batches and utility bills, then extract and refresh the dashboard. Portfolio value:
    shows agent design (tools, guardrails, scheduling, audit trail) as well as planning.
    Design questions: build on the history generator's rules, so the agent drives
    the same simulation forward one week at a time, or have it decide like a planner
    (LLM + tools over the Odoo API); schedule (Claude Code scheduled task or GitHub Actions
    vs. on demand); guardrails (append-only `pps-bot`, backup before each run, per-week
    run log and a human review step); how it handles exceptions (late supplier, short
    stock, demand spike).
11. [x] ~~**Bulk-bag SKU**~~ (done 2026-12-02, ADR 0026): second SKU, same powder in 1,000 kg bulk bags; export-label SKU dropped by the user. Earlier note: **More SKUs, channels and regions**: today one finished
    product (25 kg bags of rBLG powder) and five customers, so demand KPIs are by customer
    only. Candidates: pack sizes (25 kg bags vs 500 kg totes), grades (isolate vs
    concentrate, or a heat-stable variant), and a region or channel split (direct vs
    distributor; domestic vs export). Unlocks SKU-level accuracy, ABC×XYZ by SKU, and a
    "declining core vs growing niche" demand-trend view. Promotions don't apply to a B2B
    ingredient; the equivalent is customer launch events, already shown as lift vs plan.
12. [ ] **Automated checks (GitHub Actions)** (raised 2026-12-03; the user will circle back):
    run `pytest` and `scripts/pre_push_check.py` on every pull request so the guardrails run
    on GitHub, not only locally. Open: how the deny-list scan runs in CI without committing
    the list (a repository secret, or skip that step in CI).
13. [ ] **Second project: supplier risk scorecard** (scoped 2026-12-06; **review 2027-01-06**,
    after a month of applications). Separate repo and site. Public FDA data (enforcement
    reports, inspections, warning letters, drug shortages) for one biopharma material
    category; Excel (Power Query) scoring model + Tableau Public dashboard (covers #8) +
    a one-page buyer write-up (which suppliers to dual-source and why). ~3 h/week for 6–8
    weeks. Week 1 is a go/no-go on data coverage: many consumable/polymer suppliers are not
    FDA-inspected, so the category may need to shift to one the data covers.

## P1
- [x] ~~Bioreactor working volume~~: 80 % final / 50 % initial (Humbird 2011). Batch = 12,000 kg rBLG.
- [x] ~~Seed-train cycle time~~: 48 h per seed vessel, 4 trains per 9 reactors (Humbird 2011).
- [ ] **DSP cycle times / throughput** (filter press, MF, UF/DF, spray dryer). Not in
  Behm or Humbird. Cunniffe et al. 2025 (FDH TEA, CC BY) was checked and has no DSP
  times. Next: open-access whey-protein UF/DF scale-up or SuperPro-based
  recombinant-protein TEAs.
- [ ] **UF/DF flux, membrane area, dryer evaporation capacity** for DSP capacity
  (see `topics/tff-scale-up.md`).

- [x] ~~RCCP at batch level (M4)~~: bill of resources + pull-forward leveling (ADR 0010); peak 119 % → 89 %.

- [ ] P2: a public source for the bulk-bag vs 25 kg price difference per kg (USDA DMN prices bags and totes together); bulk-bag material price.

## P2
- [ ] Behm 0.223 g/g: total protein or rBLG only? (ADR 0004; total, now supported by the Humbird cross-check.)
- [ ] Offline time: Behm 24 h vs Humbird 48 h. Is there a source for modern CIP/SIP turnaround at 300 m³?
- [ ] Plant uptime for a food-grade protein plant (Humbird's 96 % is for an ethanol biorefinery).
- [ ] A public **dextrose / glucose syrup price** or a published wet-milling cost, so
  glucose isn't priced at corn content only (M3).
- [x] ~~Media inputs per kg~~: NH₃ and salts from Humbird Table 20 are in the BOM (CSL and Tween are not yet, since CSL is given as % w/w).
- [ ] Sucrose uptake by *T. reesei*: does scenario 2 imply an engineered strain or an
  invertase step? Is the yield the same?
- [ ] Unfavourable-side sensitivity values (Behm Fig. 4) for `low`/`high` ranges.

- [ ] Compare `chase` vs `level` S&OP (inventory vs utilization trade-off) once charts exist.
- [ ] More realistic mock order book (order sizes and lumpiness, not a smooth share of forecast).

- [ ] UF/DF membrane life / replacement rate: public source needed to replace the [mock] row (ADR 0008).
- [ ] Odoo: demonstrate rolling time-phasing (short horizon + scheduler per simulated day) vs one-shot run.
- [x] ~~Run `make odoo-demo` to verify the M6 Odoo mirror~~ **done 2026-10-04**: found
  two real bugs (a seeded draft RFQ round suppressed every PO; the engine ignored the
  awarded supplier's MOQ), both fixed; `docs/odoo/comparison.md` regenerated (ADR 0016).
- [ ] Odoo screenshots for M6: the RFQ round and a multi-vendor price list (the existing
  screenshots predate it).
- [ ] Lot-sizing to match an awarded MOQ: bags are awarded to a supplier asking six weeks
  of cover while the plan orders weekly. Try periods-of-supply lot sizing on BAG-25KG and
  show the trade-off (fewer, larger orders and more inventory vs the awarded price).
- [ ] Odoo purchase agreements (blanket orders) need the `purchase_requisition` module;
  decide whether the demo is worth a fifth app (ADR 0016).
- [ ] Sourcing: public data for the should-cost **conversion and margin shares**, which
  are mock today — an industry cost structure for wet milling or for bulk salts would
  replace two of the weakest rows in the registry (ADR 0014).
- [ ] Sourcing: should the award feed back into planning automatically? Today an awarded
  lead time that differs from the planning parameter is reported in `sourcing_notes` and
  left to a human (ADR 0012). A second MRP pass would show the inventory effect.
- [ ] Sourcing: a dual-source model **with backfill** (the alternate covers part of the
  disrupted share), which would change the single-vs-dual conclusions (ADR 0015).
- [ ] Sourcing: sensitivity of the award to the RFQ weights — at price 60% the packaging
  and nutrient awards flip. Worth a small table in the report.

- [ ] Public price series for ammonia, salts or packaging (e.g. USDA ERS fertilizer prices for NH3) to extend spend coverage.

- [ ] Dashboard (see `docs/dashboard/kpi-catalog.md`): export the engine's forward plan
  (S&OP, MPS/ATP, MRP projections, RCCP, supplier strategy, scenarios) to the marts. It
  unlocks the predictive and prescriptive layer.
- [ ] Dashboard quick wins from data already in the marts: cash-to-cash bridge, tracking
  signal and FVA, demand fill, inventory health, lead-time variability, open-PO and
  backlog exceptions, a control-tower exception queue.
- [ ] Dashboard methodology page: KPI definitions, baselines, RAG method, and what the
  mock does not model (SCM cost %, error by lag, E&O, perfect-order components).

- [ ] Powder lead time: downstream + QA release is ~9-10 days in the process guide vs the
  engine's 1 week; the seed train adds ~10 days before the fermenter. Decide whether to
  lengthen `mock_pwd_lead_time` and model the seed train as a planning time fence.
- [ ] Analysis notes: refresh the numbers after the 2023 history rebuild.
- [ ] Sourced QA release time; steam and cooling-water balances (process note gaps).

## P3
- [ ] Filter-press cake dry content (40 %) → add to the registry when the biomass side
  stream is modelled.
- [x] ~~Choose a repo license~~ (ADR 0005)
- [ ] A second product config, to prove the engine is product-agnostic.
