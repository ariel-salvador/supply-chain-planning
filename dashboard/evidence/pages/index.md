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

<div><small>Portfolio case study · mock company, real commodity prices</small></div>

A supply chain planning system for a fictional plant that makes whey protein by
fermentation. It runs on an ERP, a planning engine I wrote, and this dashboard.

<BigValue data={facts} value=months title="Months of history" fmt=num0 />
<BigValue data={facts} value=revenue_ttm title="Revenue, last 12 months" fmt=usd1m />
<BigValue data={facts} value=batches title="Batches produced" fmt=num0 />
<BigValue data={facts} value=opportunities title="CRM opportunities" fmt=num0 />

## Planning process

| Step | What it covers | Key question |
|---|---|---|
| 1. [Demand planning](/demand) | Demand plan, sales pipeline, forecast accuracy | How good is the forecast? |
| 2. [Supply planning](/supply) | S&OP, master schedule, capacity, scenarios | Can we make next year's plan? |
| 3. [Production planning](/production) | Batches, yield, downtime, schedule attainment | Are we hitting the schedule? |
| 4. [Materials & suppliers](/materials) | Reorder points, purchasing, supplier scorecards, price variance | What do we order this week? |
| 5. [Inventory & working capital](/inventory) | Inventory health, receivables, payables, cash-to-cash | How much cash is tied up? |
| 6. [S&OP summary](/sop) | KPIs vs targets and open exceptions | Are we serving customers profitably? |

New to the process? See [How the plant works](/process).

## System architecture

- **Planning engine (Python):** S&OP, master schedule, MRP, capacity, purchasing and
  sourcing, re-planned from the ERP's current stock and orders.
- **ERP (Odoo):** two SKUs, ten suppliers, five customers and four years of orders,
  production, invoices and payments.
- **Real-world disruptions:** yield swings, late starts, a contaminated batch, a supplier
  outage, a surprise customer launch, an annual shutdown.
- **Dashboard (Evidence):** six sections, KPIs on top, detail one click below.

## Key findings

- **Demand:** the CRM showed a customer launch eight weeks before the orders came. [Demand planning](/demand)
- **Capacity:** the 2027 plan fits three fermenters; the weighted pipeline pushes the peak to 97%. [Scenarios](/supply/scenarios)
- **Price variance:** nearly all of it is the corn market; buying added $4k. [Price variance](/materials/price-variance)
- **SKU mix:** the bulk-bag SKU needed 30% more safety stock to hold service. [Inventory](/inventory)

## Data

- **Mock:** the company, customers, suppliers, demand and shop-floor events.
- **Real:** commodity prices (FRED, EIA) and process parameters from published studies.
- Every number traces to a cited, estimated or mock source. Commentary: [Analysis notes](/analysis).

<small>Data from <Value data={facts} column=first_month fmt='mmmm yyyy' /> to <Value data={facts} column=last_month fmt='mmmm yyyy' />.
Code and sources: github.com/ariel-salvador/supply-chain-planning.</small>
