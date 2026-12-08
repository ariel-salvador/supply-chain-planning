---
sidebar_position: 1
title: Customer profitability
---

```sql by_customer
-- last four whole quarters
select replace(replace(customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       string_agg(distinct pack, ', ' order by pack)       as sku,
       sum(kg) / 1000                                       as tonnes,
       sum(revenue_usd)                                     as revenue_usd,
       sum(revenue_usd) / sum(kg)                           as price_per_kg,
       1 - sum(revenue_usd) / sum(list_revenue_usd)         as off_list,
       1 - sum(std_cogs_usd) / sum(revenue_usd)             as margin_standard,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)          as margin_actual
from pps.margin_actual
where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month
group by 1 order by revenue_usd desc
```

```sql by_customer_long
select customer, 'At standard cost' as basis, margin_standard as gross_margin from ${by_customer}
union all
select customer, 'At actual cost', margin_actual from ${by_customer}
```

```sql margin_q
select quarter, 'At standard cost' as basis, 1 - sum(std_cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_actual group by 1
union all
select quarter, 'At actual cost', 1 - sum(actual_cogs_usd) / sum(revenue_usd) from pps.margin_actual group by 1
order by 1, 2
```

```sql bridge
select cast(year(quarter) as varchar)                  as year,
       sum(revenue_usd)                                as revenue_usd,
       1 - sum(std_cogs_usd) / sum(revenue_usd)        as margin_standard,
       -sum(ppv_usd) / sum(revenue_usd)                as ppv_pts,
       -sum(yield_var_usd) / sum(revenue_usd)          as yield_pts,
       1 - sum(actual_cogs_usd) / sum(revenue_usd)     as margin_actual
from pps.margin_actual group by 1 order by 1
```

<small>Gross margin by customer at standard and actual cost. Freight and other cost to serve aren't modeled.</small>

## Gross Margin by Customer

<small>Descriptive · last four quarters</small>

<BarChart data={by_customer_long} x=customer y=gross_margin series=basis type=grouped sort=false yFmt=pct0
    colorPalette={['#236aa4', '#e8590c']} title="Gross margin by customer" />

<DataTable data={by_customer}>
    <Column id=customer title="Customer" />
    <Column id=sku title="SKU" />
    <Column id=tonnes title="Tonnes" fmt=num0 />
    <Column id=revenue_usd title="Revenue" fmt=usd1m />
    <Column id=price_per_kg title="Price ($/kg)" fmt=usd2 />
    <Column id=off_list title="Below list" fmt=pct1 />
    <Column id=margin_standard title="Margin (standard)" fmt=pct1 />
    <Column id=margin_actual title="Margin (actual)" fmt=pct1 />
</DataTable>

## Gross Margin: Standard vs Actual Cost

<small>Diagnostic · by quarter · actual = standard + price and yield variances</small>

<LineChart data={margin_q} x=quarter y=gross_margin series=basis yFmt=pct0 yMin=0.15
    colorPalette={['#e8590c', '#236aa4']} title="Gross margin, standard vs actual cost" />

<DataTable data={bridge}>
    <Column id=year title="Year" />
    <Column id=revenue_usd title="Revenue" fmt=usd1m />
    <Column id=margin_standard title="Margin at standard" fmt=pct1 />
    <Column id=ppv_pts title="Price variance" fmt=pct1 />
    <Column id=yield_pts title="Yield variance" fmt=pct1 />
    <Column id=margin_actual title="Margin at actual" fmt=pct1 />
</DataTable>

<Details title="Definitions">

- **Gross margin at standard:** revenue − kg delivered × the SKU's standard cost for the year.
- **Gross margin at actual:** also takes off the quarter's purchase price variance and
  fermentation yield variance, spread over its shipments by kg.
- **Price variance:** (price paid − standard) × kg received. The table shows each
  variance's effect on margin: positive adds margin.
- **Yield variance:** (standard − actual batch output) × standard cost; a scrapped batch counts whole.
- **Below list:** how far the average price sits under the 25 kg bag list price on the
  order date: bulk-bag, account and volume discounts, and contract prices set months earlier.
- **Contracts:** four customers hold a yearly price, renewing in different months; the
  distributor buys at the current list price. Orders of 5 t or more earn a volume discount [mock].

</Details>
