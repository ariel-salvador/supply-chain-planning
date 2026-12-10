---
title: End-to-end supply chain planning
queries:
  - findings.sql
---

<script>
    $: f = findings?.[0] ?? {};
    $: g = facts?.[0] ?? {};
    $: v = {
        first_month: fmt(g.first_month, 'mmmm yyyy'),
        last_month: fmt(g.last_month, 'mmmm yyyy'),
        launch_lead_weeks: fmt(f.launch_lead_weeks, 'num0'),
        peak_plan: fmt(f.peak_plan, 'pct0'),
        peak_weighted: fmt(f.peak_weighted, 'pct0'),
        buying_var_usd: fmt(f.buying_var_usd, 'usd1k'),
        ss_pooling_uplift: fmt(f.ss_pooling_uplift, 'pct0'),
    };
</script>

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

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={facts} value=months title="Months of history" fmt=num0 />
<BigValue data={facts} value=revenue_ttm title="Revenue, last 12 months" fmt=usd1m />
<BigValue data={facts} value=batches title="Batches produced" fmt=num0 />
<BigValue data={facts} value=opportunities title="CRM opportunities" fmt=num0 />
</div>

## Planning process

| Step | What it covers | Key metrics |
|---|---|---|
| 1. [Demand planning](/demand) | Demand plan, sales pipeline, forecast accuracy | Forecast accuracy, bias |
| 2. [Supply planning](/supply) | S&OP, master schedule, capacity, scenarios | Capacity utilization, ATP |
| 3. [Production planning](/production) | Batches, yield, downtime, schedule attainment | Schedule attainment, yield |
| 4. [Materials & suppliers](/materials) | Reorder points, purchasing, supplier scorecards, price variance | Supplier OTIF, PPV |
| 5. [Inventory & working capital](/inventory) | Inventory health, receivables, payables, cash-to-cash | Days of inventory, cash-to-cash |
| 6. [S&OP summary](/sop) | KPIs vs targets and open exceptions | OTIF, gross margin |

Process overview: [Manufacturing process](/process).

## System architecture

- **Planning engine (Python):** S&OP, master schedule, MRP, capacity, purchasing and
  sourcing, re-planned from the ERP's current stock and orders.
- **ERP (Odoo):** two SKUs, ten suppliers, five customers and four years of orders,
  production, invoices and payments.
- **Real-world disruptions:** yield swings, late starts, a contaminated batch, a supplier
  outage, a surprise customer launch, an annual shutdown.
- **Dashboard (Evidence):** six sections, KPIs on top, detail one click below.

## Key findings

- **Demand:** the CRM showed a customer launch {v.launch_lead_weeks} weeks before the orders came. [Demand planning](/demand)
- **Capacity:** the 2027 plan peaks at {v.peak_plan} of fermenter capacity; the weighted pipeline pushes it to {v.peak_weighted}. [Scenarios](/supply/scenarios)
- **Price variance:** nearly all of it is the corn market; buying added {v.buying_var_usd}. [Price variance](/materials/price-variance)
- **SKU mix:** splitting the powder into two SKUs took {v.ss_pooling_uplift} more safety stock to hold service. [Inventory](/inventory)

## Data

- **Mock:** the company, customers, suppliers, demand and shop-floor events.
- **Real:** commodity prices (FRED, EIA) and process parameters from published studies.
- Every number traces to a cited, estimated or mock source. Commentary: [Analysis notes](/analysis).

<small>Data from {v.first_month} to {v.last_month}.
Code and sources: github.com/ariel-salvador/supply-chain-planning.</small>
