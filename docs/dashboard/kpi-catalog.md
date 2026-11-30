# KPI catalog: from research to build

The bridge between the research (`knowledge/topics/supply-chain-kpis-and-dashboards.md`,
full report in `knowledge/research/reports/`) and the dashboard
(`dashboard/evidence/pages/`, data in `docs/dashboard/marts.md`). One row per KPI the
research recommends for an end-to-end planning dashboard, with where our data stands.

**Type:** D descriptive · Dg diagnostic · P predictive · Rx prescriptive.
**Status:** ✅ live · 🟢 data ready (marts or engine output), not yet shown · 🟡 needs a
small addition (extract column, engine export, derived calc) · 🔴 needs new data or
modelling. Targets for the mock case are [mock]/[estimate]; external benchmarks appear only
as dated context.

## 1. Executive / S&OP summary (leadership, monthly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Customer OTIF (definition shown) | D | ✅ | `fact_sales`; Home + Service pages |
| Forecast accuracy (1 − WMAPE) and % bias | D | 🟡 | MAPE + bias live; WMAPE is a page-SQL change |
| Demand fill % / unmet demand | D | 🟢 | orders vs shipped by week (`fact_sales`) |
| Inventory DIO | D | 🟢 | stock moves × yearly standard (`inventory_weekly`) over COGS |
| Cash-to-cash (DIO + DSO − DPO) | Dg | 🟢 | `fact_invoices` + `fact_payments` give DSO / DPO |
| Gross margin % | D | ✅ | Finance page |
| Total SCM cost % of revenue | D | 🔴 | no logistics / overhead costs modelled |
| 24-month volume: actual, forecast, S&OP plan | D, P | 🟡 | history in marts; forward S&OP / MPS are engine outputs not yet exported to marts |
| Scenario comparison (e.g. glucose vs sucrose feed, +1 fermenter) | P, Rx | 🟡 | engine variants and capacity parameter exist; needs a scenario export |

## 2. Demand planning (demand planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| WMAPE / accuracy at lag = lead time | D | 🟡 | forecast is one static baseline; lagged vintages not stored |
| % bias, trended | D | ✅ | Home |
| Tracking signal with ±4 limit and breach list | Dg, Rx | 🟢 | `fact_forecast` vs orders |
| Forecast value added (statistical vs naive) | Dg | 🟢 | naive = last-year same week from history |
| Accuracy by segment (customer × XYZ variability) | Dg | 🟢 | single product, so segment by customer order variability |
| Forecast fan chart (prediction intervals) | P | 🟡 | engine demand noise CV gives intervals; needs export |
| Error by lag | Dg | 🔴 | needs forecast snapshots per lag (simulate vintages) |

## 3. Supply / MPS and capacity (master scheduler, production planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Fermenter utilisation and load vs capacity (RCCP) | D, Dg | 🟢 | `fact_production` + history `kpis.csv` capacity; engine RCCP for forward |
| Batch success rate (scrapped batches) | D | 🟢 | production + scrap moves |
| Schedule attainment (planned vs completed batches) | D | 🟡 | needs the weekly plan snapshot exported from the ledger |
| MPS grid with demand / planning time fences | D | 🟡 | engine MPS table; needs export |
| ATP by week | P | 🟡 | engine MPS; needs export |
| Capacity what-if (add a fermenter) | P, Rx | 🟡 | engine parameter; needs a scenario run + export |
| Frozen-zone changes | Dg | 🔴 | no plan versions recorded |

## 4. Materials / MRP (MRP planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Projected on hand vs safety stock / kanban min, first shortage date | P | 🟡 | Odoo forecast in `fact_reorder`; engine MRP projected balance for horizon |
| Clear-to-build % next N weeks | P | 🟡 | engine MRP gross requirements vs projected stock |
| MRP exception queue (reschedule in / out, cancel, release now) | Rx | 🟡 | engine MRP has planned orders; action messages to derive |
| Kanban min / max vs actual | Dg | ✅ | Inventory page |
| Inventory record / BOM accuracy | D | 🔴 | no cycle counts in the mock |

## 5. Inventory (inventory planner, weekly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Value and mix (raw / WIP / FG) | D | ✅ | Inventory page |
| Turns and weeks of supply by material | D | ✅ | Inventory page |
| Health stratification (below SS, healthy, excess) | Dg | 🟢 | weekly on hand vs kanban min / max |
| Carrying cost at a stated rate | D | 🟢 | `mock_carrying_cost_rate` (20%) × value |
| Recommended safety stock and order quantity | Rx | ✅ | kanban levels from `supplier_perf.reorder_levels` |
| Aging / E&O | Dg | 🔴 | no lots or expiry modelled |

## 6. Purchasing / supplier scorecard (buyer, monthly)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| Supplier on time / in full | D | ✅ | Purchasing page |
| Spend by supplier, preferred share | D | ✅ | Purchasing page |
| PPV vs standard by quarter and material | Dg | ✅ | Purchasing page |
| Outage premium | Dg | ✅ | Purchasing page |
| Lead time actual vs quoted, variability | Dg | 🟢 | `purchase_lines` dates |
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
| Receivables by age | Dg | ✅ | Finance page |
| Cash-to-cash bridge (DIO, DSO, DPO) | Dg | 🟢 | see page 1 |
| Margin bridge from standard (PPV, yield / scrap, volume) | Dg | 🟡 | PPV ✅, scrap cost 🟢, volume variance needs a budget volume |
| Projected working capital from the plan | P | 🟡 | engine plan; needs export |
| Cost to serve by customer | Dg | 🔴 | no freight / service costs modelled |

## 9. Control tower / exceptions (all planners, daily)

| KPI / element | Type | Status | Data / note |
|---|---|---|---|
| One impact-ranked exception queue with owner and action | P, Rx | 🟡 | combine: items under kanban min (`fact_reorder`), late open POs, tracking-signal breaches, RCCP overloads, unpromisable orders |

## Summary and order of work

- **Live now:** 20 elements across Home, Service, Purchasing, Inventory, Finance.
- **Data ready (🟢), quick wins:** cash-to-cash, demand fill, tracking signal, FVA, customer
  segmentation, utilisation and batch success, inventory health, carrying cost, lead-time
  variability, open-PO exceptions, cycle time, backlog.
- **Small additions (🟡):** the biggest unlock is **exporting the engine's forward plan**
  (S&OP, MPS/ATP, MRP projections, RCCP, supplier strategy, scenarios) into the marts. That
  brings in the predictive and prescriptive layers the research says convince most.
- **Not modelled (🔴), state on a methodology page:** SCM cost %, error by lag, frozen-zone
  changes, record accuracy, aging / E&O, perfect-order components, cost to serve.
