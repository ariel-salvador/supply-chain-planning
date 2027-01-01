# KPI catalog: from research to build

The bridge between the research (`knowledge/topics/supply-chain-kpis-and-dashboards.md`,
full report in `knowledge/research/reports/`) and the dashboard
(`dashboard/evidence/pages/`, data in `docs/dashboard/marts.md`). One row per KPI the
research recommends for an end-to-end planning dashboard, with where our data stands.

**Type:** D descriptive · Dg diagnostic · P predictive · Rx prescriptive.
**Status:** ✅ live · 🟢 data ready (marts or engine output), not yet shown · 🟡 needs a
small addition (extract column, engine export, derived calc) · 🔴 needs new data or
modelling · ⚪ not built on purpose (reason in the note). Targets for the mock case are [mock]/[estimate]; external benchmarks appear only
as dated context.

## Dashboard structure (decided 2026-11-29)

Six sections in planning-chain order; the research's nine pages fold into them:

| Section (page) | Catalog parts below |
|---|---|
| 1. S&OP summary (`sop.md`; the landing page is `index.md`) | 1, plus the customer-service outcome (7) as a tile and the exception list (9) |
| 2. Demand planning (`demand/`) | 2 |
| 3. Supply planning (`supply/`) | 3: capacity, master schedule, ATP, scenarios |
| 4. Production planning (`production/`) | 3: schedule attainment, batch outcomes, utilisation |
| 5. Materials planning & suppliers (`materials/`) | 4 and 6 |
| 6. Inventory & working capital (`inventory/`) | 5 and 8 |

Deferred (possible 7th and 8th): control tower as its own page, risk and resilience,
sustainability.

### Site layout: three levels (decided 2026-11-30 with the user)

Mirrors the research's metric hierarchy (assess → diagnose → correct): outcomes on top,
each drilling to the detail behind it.

| Level | Page | Holds |
|---|---|---|
| 0 | Landing (`index.md`) | the case study: what this is, where each role starts, what I built, findings, how honest the data is |
| 1 | S&OP summary (`sop.md`) | outcome tiles and one tile per section, each linking to it; trade-offs; the decision queue |
| 2 | Section page (`<section>/index.md`) | the section template below |
| 3 | Drill-down (`<section>/<topic>.md`) | diagnostics too detailed for the section page |
| – | Reference | How the plant works, Analysis notes, later a case-study landing page |

**Section template:** a question as the title → four KPI tiles (each links to its
drill-down) → three or four visuals labelled D / Dg / P / Rx, read from "what happened"
to "what's next" → definitions collapsed, plus buttons to the drill-downs.

**Drill-downs only where there is real depth**, never for symmetry. Planned:

| Section | Drill-downs |
|---|---|
| Demand planning | Forecast accuracy · Sales pipeline (built) |
| Supply planning | Master schedule (MPS, time fences, ATP) · Scenarios |
| Production planning | Production schedule · Batch log |
| Materials & suppliers | Clear to build · Supplier scorecard · Price variance (incl. the glucose outage) |
| Inventory & working capital | Receivables & payables |

Build order: Supply → Production → Materials and Inventory reworked to the template →
Home tiles linked to the sections.

## 1. Executive / S&OP summary (leadership, monthly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Customer OTIF (definition shown) | D | ✅ | `fact_sales`; Home + Service pages |
| Forecast accuracy (1 − WMAPE) | D | ✅ | S&OP tile vs target; bias on Demand (next) |
| Demand fill % / unmet demand | D | 🟢 | orders vs shipped by week (`fact_sales`); not shown, OTIF covers it |
| Inventory DIO | D | ✅ | S&OP tile and trend vs target (`sop_monthly`) |
| Cash-to-cash (DIO + DSO − DPO) | Dg | ✅ | S&OP tile; DPO on material purchases (stated) |
| Gross margin % | D | ✅ | S&OP tile and trend vs target |
| Total SCM cost % of revenue | D | 🔴 | no logistics / overhead costs modelled |
| Demand vs production vs capacity | D | ✅ | S&OP, history (`fact_capacity` from the ledger) |
| Forward plan through next year (forecast, S&OP plan, capacity) | P | ✅ | `plan_sop` re-planned from the ERP (ADR 0024), Supply page |
| Scenario comparison (pipeline, +1 fermenter; sucrose feed later) | P, Rx | ✅ | `plan_scenarios`, Supply › Scenarios |

## 2. Demand planning (demand planner, weekly)

Layout (2026-11-30, user feedback "fewer visuals"): the Demand page holds a four-tile KPI
strip (accuracy, bias, tracking signal, value added; each links to its detail) and four
visuals: demand trend, last quarter's forecast vs orders by customer, event impact (the
launch vs plan with CRM dates), and FY2027 plan + pipeline. Diagnostics move to drill-down
pages: `demand/accuracy` and `demand/pipeline`.

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| WMAPE / accuracy (monthly and rolling 12 months) vs target | D | ✅ | yearly plan versions in the ERP (ADR 0022); accuracy at the plan's lag, Demand page |
| % bias, trended | D | ✅ | Home |
| Tracking signal with ±4 limit and breach count | Dg, Rx | ✅ | rolling 12 months, Demand page |
| Forecast value added (plan vs naive) | Dg | ✅ | naive = same month last year, and last month; yearly, Demand page |
| Accuracy by segment (customer × XYZ variability) | Dg | ✅ | `demand_customer_monthly`, Demand page |
| Orders and accuracy by SKU (25 kg bag, bulk bag) | D, Dg | ✅ | `demand_sku_monthly` (ADR 0026), Demand › Forecast accuracy |
| Forecast fan chart (prediction intervals) | P | 🟡 | engine demand noise CV gives intervals; needs export |
| Error by lag | Dg | ✅ | statistical forecast backtested at lags 1–3 (`forecast_backtest`, `ppsim.forecasting`), Forecast accuracy page |
| Statistical forecast and FVA vs it | Dg | ✅ | Holt-Winters, refit monthly; plan vs statistical and naive, Forecast accuracy page |
| Weighted pipeline by expected month vs forecast | P | ✅ | FY2027 plan + open new business by month (`plan_2027`), Demand page |
| Pipeline-adjusted forecast vs statistical (would it have caught the launch?) | Dg, Rx | ✅ | launch deal dates on beverage orders vs plan (`launch_weekly`), Demand page |
| Win rate and lost reasons; funnel by stage and how far deals get | D, Dg | ✅ | `fact_pipeline` (ADR 0023), Demand page |

## 3. Supply / MPS and capacity (master scheduler, production planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| OEE (availability × performance × quality), fermenters | Dg | ✅ | `oee_base`; quarterly, tile, Production page |
| Fermenter utilisation and load vs capacity (RCCP) | D, P, Dg | ✅ | forward: `plan_rccp` (ADR 0024), Supply page; history: `production_monthly`, Production page |
| Batch yield, short and lost batches, lost output by cause | D, Dg | ✅ | `production_batches` (ADR 0025), Production page + Batch log |
| Schedule attainment (batches started in their planned week) and late-start reasons | D, Dg | ✅ | MO planned vs actual start (ADR 0025), Production page |
| QA right first time and retests by cause (powder lots) | D, Dg | ✅ | `qa_release` (ADR 0027), Production page |
| MPS grid with demand / planning time fences | D | ✅ | `plan_mps`, Supply › Master schedule |
| ATP by week | P | ✅ | `plan_mps`, Supply › Master schedule |
| ATP by SKU (planning-bill split) | P | ✅ | `plan_mps_sku` (ADR 0026), Supply › Master schedule |
| Capacity what-if (pipeline, add a fermenter) | P, Rx | ✅ | `plan_scenarios`, Supply › Scenarios |
| Production schedule: open orders by status (planned / firm / in progress), fermenter timeline, ERP component status, clear to build per order | D, Dg | ✅ | `plan_schedule` (ADR 0029), Production › Production schedule |
| Frozen-zone changes | Dg | 🔴 | no plan versions recorded; the operations agent (backlog #10) will save them |

## 4. Materials / MRP (MRP planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Projected on hand vs kanban min, first shortage date, cover vs lead time | P | ✅ | `plan_material_projection` / `plan_material_actions` (ADR 0024), Materials page |
| Covered by open orders, next 4 weeks (clear-to-build proxy) | P | ✅ | `plan_material_actions`, Materials page |
| Clear to build % by production order (order number, ERP status, resource), can-do qty, limiting part + other short parts, reason (next 4 weeks) | Dg | ✅ | `plan_ctb_builds` (ADR 0028/0030), Materials › Clear to build |
| Clear to build by week: orders clear / at risk / short | Dg | ✅ | `plan_ctb_builds`, Materials › Clear to build |
| Shortages by part: orders blocked, total short, supplier, action | Dg | ✅ | `plan_ctb_shortages`, Materials › Clear to build |
| Shortage report: part, order blocked, qty short, recovery PO, days late, revenue at risk | Rx | ✅ | `plan_ctb_shortages` (ADR 0028), Materials › Clear to build |
| Buyer action queue (expedite, order now, order soon; order-by date, suggested qty) | Rx | ✅ | `plan_material_actions`, Materials page; reschedule in/out later |
| Kanban min / max vs actual | Dg | ✅ | Materials › Supplier scorecard |
| Inventory record / BOM accuracy | D | 🔴 | no cycle counts in the mock |

## 5. Inventory (inventory planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Value and mix (raw / WIP / FG) | D | ✅ | Inventory page |
| Inventory by stage (raw, WIP, quality hold, finished free to ship, MRO spares) | D | ✅ | `plan_inventory_stage` (ADR 0029), Inventory page + Production schedule tiles |
| Turns and weeks of supply by material | D | ✅ | Inventory page |
| Health stratification (below SS, healthy, excess) | Dg | ✅ | latest on hand vs kanban levels, Inventory page |
| Carrying cost at a stated rate | D | 🟢 | `mock_carrying_cost_rate` (20%) × value |
| Recommended safety stock and order quantity | Rx | ✅ | kanban levels from `supplier_perf.reorder_levels` |
| Aging / E&O | Dg | ⚪ | not built: powder turns in 2–3 weeks against a shelf life over a year, so aging would show everything fresh (ADR 0027) |

## 6. Purchasing / supplier scorecard (buyer, monthly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Supplier on time / in full | D | ✅ | Materials page + Supplier scorecard |
| Spend by supplier, preferred share | D | ✅ | Materials › Supplier scorecard |
| PPV vs standard by quarter and material | Dg | ✅ | Materials page + Price variance |
| PPV split: market vs buying variance | Dg | ✅ | `ppv_split`, Materials › Price variance |
| Outage premium | Dg | ✅ | Materials › Price variance |
| Lead time actual vs quoted (days late when late) | Dg | ✅ | Materials › Supplier scorecard; variability later |
| Weighted supplier score, segmentation, single-source flag | Dg | 🟡 | engine scorecard / strategy outputs; tags in `dim_partner` |
| Open PO exceptions (late, at risk) | P, Rx | 🟢 | open POs past their promised date |
| Supplier risk and dual-source recommendation | Rx | 🟡 | engine `strategy` output; needs export |

## 7. Customer service (customer service, S&OP, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| OTIF vs promised date, definition shown | D | ✅ | Service page |
| Late-order root cause (rush vs held) | Dg | ✅ | Service page |
| On time by customer | Dg | ✅ | Service page |
| Order fulfilment cycle time (order to delivery) | D | 🟢 | `fact_sales` dates |
| Backlog and revenue at risk | P | 🟢 | open sales orders |
| Fill rates (order / line / unit) | D | 🟡 | every order ships whole, so all 100%: show it, say why |
| Perfect order components | Dg | 🔴 | no damage / documentation data |

## 8. Finance links (finance, S&OP, monthly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Gross margin by quarter, list vs paid vs standard | D | ✅ | Finance page |
| Receivables and payables by age | Dg | ✅ | Inventory › Receivables & payables |
| Cash-to-cash and its parts (DIO, DSO, DPO) | Dg | ✅ | Inventory page + Receivables & payables |
| Margin bridge from standard (PPV, yield / scrap, volume) | Dg | ✅ | `margin_actual` (ADR 0027): standard vs actual cost by year, Customer profitability page; volume variance needs a budget volume |
| Projected working capital from the plan | P | 🟡 | engine plan; needs export |
| Gross margin by SKU and customer | D | ✅ | `margin_mix`, `margin_actual`; contract and volume-tier pricing (ADR 0027); S&OP page (SKU) and Customer profitability page |
| Price realization (below list, by customer) | Dg | ✅ | `margin_actual`, Customer profitability page |
| Cost to serve by customer | Dg | 🔴 | no freight / service costs modelled (gross margin by customer is live) |

## 9. Control tower / exceptions (all planners, daily)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| One impact-ranked exception queue with owner and action | P, Rx | ✅ (v1) | on S&OP: below reorder point (Odoo), overdue POs / sales orders, tracking signal; capacity overloads and unpromisable orders need the forward plan |

## Summary and order of work

- **Live now:** 20 elements across Home, Service, Purchasing, Inventory, Finance.
- **Data ready (🟢), quick wins:** cash-to-cash, demand fill, tracking signal, FVA, customer
  segmentation, utilisation and batch success, inventory health, carrying cost, lead-time
  variability, open-PO exceptions, cycle time, backlog.
- **Small additions (🟡):** the biggest unlock is **exporting the engine's forward plan**
  (S&OP, MPS/ATP, MRP projections, RCCP, supplier strategy, scenarios) into the marts. That
  brings in the predictive and prescriptive layers the research says convince most.
- **Not modelled (🔴), state on a methodology page:** SCM cost %, frozen-zone
  changes, record accuracy, aging / E&O, perfect-order components, cost to serve.
