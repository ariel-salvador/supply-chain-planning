# Changelog

How the project grew, one entry per merged milestone. Work before 2026-11-24 happened in
a private repository; its commits carried over unchanged (same dates and messages), and
these entries summarise the pull requests that merged them.

## 2026-12-09: Realistic pricing, QA release, margin at actual cost; CI checks
- Four customers buy on yearly contracts renewing in different months; orders of 5 t and
  10 t earn volume discounts; the co-packer orders in campaigns, so bulk bags are harder to
  forecast; every powder lot waits for QA release and some are retested (ADR 0027).
  `pps_live` rebuilt; all checks pass.
- Customer profitability shows margin at standard and actual cost, the variance bridge by
  year and price below list; Production gains a Quality Release section.
- README rewritten; KPI catalog statuses; GitHub Actions runs the tests and the
  public-repo safety check on every pull request.

## 2026-12-08: Planning KPIs
- Statistical forecast (Holt-Winters) with forecast value added and accuracy by lag;
  fermenter OEE; revenue and gross margin by SKU; customer profitability page.

## 2026-12-07: Credibility fixes
- Analysis notes and home findings computed from the data, not typed; fermenter chart as
  utilisation with events on hover; phone-width and load-time checks.

## 2026-12-04: Plain copy and industry-standard headers
- Every page rewritten short and plain; question headers replaced with standard supply
  chain terms; the August 2025 shutdown and glucose outage explained on hover.

## 2026-12-02: Purchase price variance split
- Price variance split into the market's share and buying's share.

## 2026-12-02: Second SKU: bulk bags
- The same powder now sells in 25 kg bags and 1,000 kg bulk bags (beverage and co-packer
  buy bulk, 5% under the bag price). The engine plans the product family and splits it into
  SKUs with a planning bill; each batch is packed into SKUs at the dryer line (ADR 0026).
- Splitting finished stock into two SKUs needed about 30% more safety stock to hold service
  (risk pooling). `pps_live` rebuilt; all checks pass.
- SKU views on Demand, Supply, Production and Inventory; research notes on pack formats.

## 2026-12-01: Landing page; S&OP summary linked to every section
- The site opens on a case-study landing page: what this is, where each planning role
  starts, what I built, findings, and what is mock vs real. The S&OP summary moves to
  `/sop` with outcome tiles and section tiles that open each section; its decision queue
  now carries the forward plan's exceptions.

## 2026-12-01: Materials and Inventory sections on the section template; README link
- Materials: buyer's action queue from the forward plan against the ERP kanban levels
  (order-by dates, suggested quantities, expedite), weeks of cover vs lead time, supplier
  on time in full, price variance; drill-downs Supplier scorecard and Price variance.
- Inventory: value by category, finished stock vs safety stock, stock health by material,
  cash-to-cash; drill-down Receivables & payables (with payables aging).
- README opens with the live dashboard link; the repo's homepage field points to it.

## 2026-12-01: Production planning section; shop-floor variation
- The history now has batch yield spread, short batches with causes, variable cycle
  times, late starts with reasons and a yearly August shutdown with stock built ahead;
  the ERP records actual output, full inputs, planned start and issue on every
  manufacturing order (ADR 0025). `pps_live` rebuilt; all checks pass.
- Production planning page (attainment, yield, lost output, utilisation; fermenter use,
  attainment by quarter, losses by cause, late starts by reason) with a Batch log
  drill-down.

## 2026-11-30: Supply planning section; re-planning from the ERP
- The engine re-plans from the ERP's position (stock, open orders, demand plan) and writes
  the forward plan and four scenarios to the marts (ADR 0024).
- Supply planning page (S&OP, fermenter load, projected stock with time fences, planner
  actions) with Master schedule and Scenarios drill-downs; leaner Demand page with
  drill-downs; site layout recorded in the KPI catalog.

## 2026-11-30: Demand planning section
- Forecast accuracy and bias vs target, tracking signal with ±4 limits, forecast value
  added against two naive forecasts, accuracy by customer (XYZ), the 2026 launch against
  the CRM deal dates, and the FY2027 plan with the weighted pipeline.

## 2026-11-30: Utilities and consumables in cost; the demand plan in the ERP
- Process consumables (CSL, antifoam, cleaning chemicals, membranes, filter cloths) are
  stocked and bought; electricity, gas and water are metered and billed monthly. All roll
  into standard cost and COGS (ADR 0021). History rebuilt in the live ERP from Jan 2023.
- Yearly demand plans by customer, FY2023–FY2027, in a Demand forecast model in the ERP
  (ADR 0022); the dashboard extract reads the forecast from there.
- A real CRM funnel: Sampling and Negotiation stages, ~210 generated leads moving
  through them, lost reasons by stage; Sales pipeline visuals on the Demand page (ADR 0023).

## 2026-11-30: CRM pipeline and forward forecast; dashboard skeleton
- Odoo CRM in the live ERP with a mock pipeline consistent with the history: yearly
  renewals (2027 still open), the 2026 launch won weeks before its orders, prospects won
  and lost. The forecast extends 52 weeks forward.
- Dashboard reorganised into six planning sections; S&OP summary with targets and an
  exception list; deep-research KPI knowledge base and catalog.

## 2026-11-27: Believable customer service in the history
- Rush orders, shipment holds, and a contamination that takes a fermenter and the powder
  line offline: customer OTIF ~96% instead of 100%. `pps_live` rebuilt from its
  pre-history backup (new guarded `restore-live`) and re-verified.

## 2026-11-27: Consolidated suppliers, buyable minimums, kanban reorder levels
- 12 suppliers → 7, named for what they sell: four preferred partners and three approved
  backups covering several families. Status and traits are Odoo contact tags.
- Minimum order quantities round up to buyable lots (whole membrane sets, pallets of bags,
  tankers of glucose); kanban min/max reorder levels for every purchased item.
- Migrated in the live ERP with a reviewed, rehearsed script: three years of history kept
  and still verified to the cent.

## 2026-11-25: Three years of operating history in the live ERP
- `src/ppsim/history.py`: a weekly mock ledger, 2024-01 to 2026-11. Demand grows into the
  plan, whole fermentation batches run within capacity, reorder-point buying uses the
  awarded suppliers' late and short rates, and invoices and payments follow customer
  behaviour. Named events: a contaminated batch, a supplier outage, a demand spike.
- Prices move like real markets: FRED corn for glucose, BLS producer price indices for
  the other inputs, standard costs rolled each January, a quarterly list price with
  customer discounts.
- `make odoo-history` writes it into `pps_live` as ~3,200 backdated, closed documents
  (resumable, append-only); `make odoo-history-rehearse` tries it on a copy first;
  `scripts/check_history.py` proves Odoo matches the ledger. The extract gains invoices,
  payments, stock moves, forecast, standard costs and the price list.

## 2026-11-25: Read-only extract for the dashboards
- `make dashboard-extract` reads Odoo into tidy marts (CSV for Tableau, DuckDB for
  Evidence): products, partners, sales, purchases, production, stock and reorder rules,
  with week buckets and who created each document (script vs manual).
- Runs as `pps-reader`, read-only on the server (a custom group) and in the client (a
  `ReadOnlyOdoo` that refuses any write). Data dictionary in `docs/dashboard/marts.md`.

## 2026-11-25: Master data in the live ERP
- `make odoo-live-master` loads the case-1 master data into `pps_live` (65 records:
  units, partners, products, vendor price lists, BOMs, reorder rules) as `pps-bot`.
- Append-only and idempotent: reruns create nothing. A value changed in the Odoo UI is
  reported as a diff and left alone; `APPLY_DIFFS=1` reverts it to the config.
- Reorder rules use the manual trigger in the live system, so the planner runs
  replenishment rather than every sales order firing it.

## 2026-11-24: Dashboard Phase 0, Odoo as the system of record
- Two databases: `pps_demo` (disposable, rebuilt by `make odoo-demo`, which no longer
  deletes volumes) and `pps_live` (the system of record, never dropped).
- `scripts/odoo_admin.py`: guarded operations. `drop` refuses `pps_live`; `nuke`
  refuses without a fresh verified backup; backups in Odoo's zip format (database +
  filestore), verified on write; a restore test that proves the latest backup loads.
- Scripts write as a least-privilege `pps-bot` user through an append-only
  `ensure()`: stable `x_pps_key` per record, never edits or deletes, so manual work in
  the UI is never overwritten. Verified: the bot can't escalate its rights, and a full
  demo rebuild leaves `pps_live` identical.

## 2026-11-24: Public launch prep
- Repository renamed to **Supply Chain Planning**; commit identities normalised to the
  author's GitHub noreply address.
- `scripts/pre_push_check.py` now blocks any push whose commits use a non-noreply author
  or committer email, on every commit (not just the latest).
- Launch checklist, README opening, "How this was built", this changelog.

## 2026-11-23: Partner lists and the history plan
- Vendors and customers kept as separate lists; five fictional customer segments with
  functional names (food brand, beverage, sports nutrition, distributor, co-packer).
- Plan for three years of weekly operating history and a KPI dashboard
  (`docs/plan-history-and-dashboard.md`).

## 2026-11-12: M6, sourcing and supplier management
- Supplier master: 12 fictional bidders from three archetypes (incumbent, low-cost,
  premium), each with a lane, incoterm, risk tier and quoted terms.
- RFQ scoring and award on price, lead time, quality and risk, with a written rationale
  per item.
- Should-cost build-up (material + conversion + margin) and total cost of ownership
  (freight, duty, MOQ carrying cost, quality). The cheapest quote is not the lowest TCO
  on any of the 9 items.
- Supplier scorecard (OTIF, fill rate, lead-time variability, PPV) and strategy:
  single vs dual source, forward buy vs spot.
- Mirrored into Odoo and verified there; the run found two real issues (a draft RFQ
  suppresses replenishment; vendor selection respects MOQ) and both were fixed.

## 2026-10-04: Odoo ↔ SAP S/4HANA mapping
- Table mapping each Odoo concept in the demo to its SAP S/4HANA equivalent and
  transaction code (`docs/odoo/README.md`).

## 2026-09-19: M4 capacity, M3 purchasing, M5 report
- **M4:** rough-cut capacity with a bill of resources; pull-forward leveling cuts peak
  fermenter load from 119% to 89%.
- **M3:** purchase-order schedule from MRP; spend priced from FRED-linked commodity
  prices with p10/p50/p90 scenarios. Unpriced items are excluded, never guessed.
- **M5:** self-contained HTML chart report (`make report`).

## 2026-09-19: ERP, Case 1 in Odoo 19 Community
- Local Odoo 19 Community + Postgres stack (pinned images, localhost only, secrets in a
  gitignored `.env`); one command rebuilds it from scratch.
- Seeded from the product config through Odoo's JSON-2 API: products, routes, per-batch
  BOMs, vendors, reorder rules, stock, open orders, weekly sales orders.
- Comparison with the Python MRP: quantities agree within 7–9%; Odoo's reorder rules
  order the whole horizon up front while MRP phases it weekly.

## 2026-09-18: M2, S&OP → MPS
- Monthly S&OP (chase or level) capped by capacity; weekly MPS with demand and planning
  time fences, projected available balance and available-to-promise; MPS drives MRP.

## 2026-09-18: M1, foundations
- Planning engine: config loader that rejects uncited process numbers, BOM explosion,
  time-phased MRP with lot sizing and safety stock.
- FRED commodity prices (corn, sugar), seeded mock demand, cited process parameters for
  a precision-fermentation whey protein plant.
- Assumptions registry, research notes, ADRs, licences (MIT code, CC BY docs).
