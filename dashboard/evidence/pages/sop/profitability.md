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
       sum(revenue_usd) - sum(cogs_usd)                     as gross_margin_usd,
       1 - sum(cogs_usd) / sum(revenue_usd)                 as gross_margin
from pps.margin_mix
where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month
group by 1 order by revenue_usd desc
```

<small>Gross margin at standard cost by customer, last four quarters. Freight and other cost to serve aren't modeled.</small>

## Gross Margin by Customer

<small>Descriptive · last four quarters</small>

<BarChart data={by_customer} x=customer y=gross_margin yFmt=pct0 sort=false colorPalette={['#236aa4']}
    title="Gross margin by customer" />

<DataTable data={by_customer}>
    <Column id=customer title="Customer" />
    <Column id=sku title="SKU" />
    <Column id=tonnes title="Tonnes" fmt=num0 />
    <Column id=revenue_usd title="Revenue" fmt=usd1m />
    <Column id=price_per_kg title="Price ($/kg)" fmt=usd2 />
    <Column id=gross_margin_usd title="Gross margin" fmt=usd1m />
    <Column id=gross_margin title="Margin %" fmt=pct1 />
</DataTable>

<Details title="Definitions">

- **Gross margin:** revenue − kg delivered × the SKU's standard cost for the year.
- **Price:** average price paid per kg, after the bulk-bag and key-account discounts.

</Details>
