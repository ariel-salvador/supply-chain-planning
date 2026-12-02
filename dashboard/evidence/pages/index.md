---
title: End-to-end supply chain planning
---

```sql facts
select
    (select count(*) from pps.sop_monthly)                                          as months,
    (select min(month) from pps.sop_monthly)                                        as first_month,
    (select max(month) from pps.sop_monthly)                                        as last_month,
    (select revenue_ttm_usd from pps.kpis)                                          as revenue_ttm,
    (select count(*) from pps.production_batches where step = 'Fermentation')       as batches,
    (select count(*) from pps.pipeline)                                             as opportunities,
    (select count(*) from pps.purchase_lines)                                       as po_lines
```

<div><small>A portfolio case study · mock company, real commodity prices, published process data</small></div>

I built a working supply chain planning system for a plant that makes whey protein by
precision fermentation: a fungus fed on sugar secretes the milk protein beta-lactoglobulin,
which is filtered and spray-dried into powder. The plant is fictional; the planning
methods are standard practice. It runs in an ERP, a planning engine I wrote re-plans it
every cycle, and this dashboard reports the KPIs a planning team would track.

<BigValue data={facts} value=months title="Months of operating history" fmt=num0 />
<BigValue data={facts} value=revenue_ttm title="Revenue, last 12 months" fmt=usd1m />
<BigValue data={facts} value=batches title="Fermentation batches in the ERP" fmt=num0 />
<BigValue data={facts} value=opportunities title="CRM opportunities" fmt=num0 />

## Planning process

Each step feeds the next. I built every one of them, from the model to the ERP data to
the dashboard.

| Step | What I built | Key question |
|---|---|---|
| 1. [Demand planning](/demand) | Annual demand plans in the ERP, a CRM sales pipeline, forecast accuracy, bias and forecast value added | How good is the forecast, and what is coming? |
| 2. [Supply planning](/supply) | Re-planning from ERP stock and open orders: S&OP, master production schedule, rough-cut capacity, scenarios | Can we make next year's plan, and where is the constraint? |
| 3. [Production planning](/production) | Manufacturing orders with yield variance, late starts and downtime; schedule attainment | Are we executing the schedule, and what goes wrong? |
| 4. [Materials & suppliers](/materials) | Reorder points (kanban min/max), purchase recommendations, supplier scorecards, price variance | What must we order this week, and are suppliers delivering? |
| 5. [Inventory & working capital](/inventory) | Inventory health, days of inventory, receivables and payables, cash-to-cash | How much cash is tied up, and is the stock healthy? |
| 6. [S&OP summary](/sop) | KPIs vs targets for every step above, and open exceptions | Are we serving customers profitably without tying up too much cash? |

Process overview: [How the plant works](/process), one batch from inoculum to bagged powder.

## System architecture

- **Planning engine (Python):** S&OP → master schedule → MRP → rough-cut capacity →
  purchasing → supplier sourcing. It re-plans from the ERP's current position: stock on
  hand, open orders and the demand plan.
- **ERP (Odoo 19 Community):** products (two finished SKUs: 25 kg bags and 1,000 kg bulk
  bags of the same powder), bills of materials, ten fictional suppliers and five customers, and nearly four years of transactions written by script:
  sales and purchase orders, manufacturing orders, invoices, payments, monthly utility
  bills, a CRM pipeline and yearly demand plans. Every document is checked against the
  simulation it came from.
- **Operational variability:** yields vary, some batches run short, starts slip,
  a batch gets contaminated, a supplier goes down for four weeks, a customer launches a
  product without warning, and the plant shuts for maintenance every August.
- **Dashboard (Evidence, SQL on DuckDB):** six planning sections in the order a plan
  flows, each with a few KPIs on top and the detail one click below. Every chart says
  whether it describes what happened, diagnoses why, predicts what's next, or prescribes an
  action.

## Key findings

- **Demand:** the CRM showed the customer launch before the forecast did. The beverage customer's launch deal
  was won about eight weeks before the extra orders arrived. A forecast that adds won deals
  at close would have caught it. [Demand planning](/demand)
- **Capacity:** the 2027 plan fits three fermenters, but the open
  pipeline, weighted by stage, takes the peak month to about 97%; winning everything would
  need more than a fourth. [Scenarios](/supply/scenarios)
- **Purchase price variance:** mostly the corn market, not buying performance. Standards set after the 2022
  price spike made 2023–24 look favorable; since 2025 variance has turned. [Price variance](/materials/price-variance)
- **SKU mix:** adding a bulk-bag SKU split finished stock in two, and holding service took
  about 30% more safety stock (risk pooling). [Inventory](/inventory)
- **Cost drivers:** glucose is about 60% of everything the plant buys; electricity is
  second. [How the plant works](/process)

## Data sources and assumptions

- **Mock:** the company, customers, suppliers, demand and the shop-floor events. Every mock
  value is labelled in the project's assumptions registry.
- **Sourced:** commodity prices behind costs and revenue (corn, sugar and US producer price
  indices from FRED; natural gas from the EIA) and the process parameters, from published
  techno-economic and life-cycle studies, each cited.
- **Traceability:** every number in the model traces to a row in the registry marked cited,
  estimate or mock. Written commentary sits in the [Analysis notes](/analysis), separate from
  the charts.

<small>Data from <Value data={facts} column=first_month fmt='mmmm yyyy' /> to <Value data={facts} column=last_month fmt='mmmm yyyy' />.
Code, decisions and sources: github.com/ariel-salvador/supply-chain-planning.</small>
