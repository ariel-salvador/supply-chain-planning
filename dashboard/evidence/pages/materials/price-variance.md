---
sidebar_position: 2
title: Price variance
---

```sql lines
select * from pps.purchase_lines
```

```sql split
select cast(year as varchar) as year, sum(market_var_usd) as market, sum(buying_var_usd) as buying
from pps.ppv_split group by 1 order by 1
```

```sql split_tiles
select sum(market_var_usd) as market_usd, sum(buying_var_usd) as buying_usd, sum(ppv_usd) as total_usd
from pps.ppv_split
```

```sql by_material
select cast(year(date_order) as varchar) as year,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF', 'KPHOS', 'MGSULF', 'CACL2', 'SO2') then 'Nutrients and salts'
            when product_code in ('CSL', 'ANTIFOAM', 'TWEEN80') then 'Media additives'
            when product_code in ('NAOH', 'HNO3') then 'Cleaning chemicals'
            when product_code like '%-SET' then 'Membranes and cloths'
            else 'Packaging' end as material, sum(ppv_usd) as ppv_usd
from ${lines} group by 1, 2 order by 1, 3 desc
```

```sql outage
-- what the outage cost: the backup's price vs the preferred mill's most recent price
with preferred as (
    select date_order, price_unit as preferred_price from ${lines}
    where product_code = 'GLUCOSE' and supplier_status = 'preferred'
), em as (
    select * from ${lines} where emergency
)
select em.order_ref, em.supplier, em.date_order, em.qty_received, em.price_unit, p.preferred_price,
       (em.price_unit - p.preferred_price) * em.qty_received as premium_usd, em.ppv_usd
from em asof join preferred p on em.date_order >= p.date_order
order by em.date_order
```

```sql outage_total
select sum(premium_usd) as premium_usd, sum(qty_received) as kg, sum(ppv_usd) as ppv_usd from ${outage}
```

<small>Standards are set each January, so variance shows how prices moved during the year.</small>

## Market vs Buying Variance

<div><small>Diagnostic · market move vs buying decisions</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={split_tiles} value=total_usd title="Total price variance" fmt=usd0k />
<BigValue data={split_tiles} value=market_usd title="Market variance" fmt=usd0k />
<BigValue data={split_tiles} value=buying_usd title="Buying variance" fmt=usd0k />
</div>

<BarChart data={split} x=year y={['market', 'buying']} type=stacked sort=false yFmt=usd0k
    colorPalette={['#236aa4', '#e8590c']} title="Price variance by year: market vs buying" />

## PPV by Material

<small>Diagnostic · glucose tracks corn; nitrogen chemicals track fertilizer prices</small>

<BarChart data={by_material} x=year y=ppv_usd series=material type=stacked sort=false yFmt=usd0k
    colorPalette={['#236aa4', '#e8590c', '#45a1bf', '#8dacbf', '#9aa5b1', '#c9d6e3']}
    title="Price variance by material group and year" />

## Supply Disruption Cost: August 2025 Glucose Outage

<small>Diagnostic · backup supplier's price vs the preferred mill's</small>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={outage_total} value=premium_usd title="Premium paid to the backup" fmt=usd0k />
<BigValue data={outage_total} value=ppv_usd title="Variance vs standard" fmt=usd0k />
<BigValue data={outage_total} value=kg title="Glucose bought in the outage (kg)" fmt=num0 />
</div>

<DataTable data={outage}>
    <Column id=order_ref title="PO" />
    <Column id=supplier title="Supplier" />
    <Column id=date_order title="Ordered" fmt="d mmm yyyy" />
    <Column id=qty_received title="kg" fmt=num0 />
    <Column id=price_unit title="Paid $/kg" fmt='$0.000' />
    <Column id=preferred_price title="Mill's last $/kg" fmt='$0.000' />
    <Column id=premium_usd title="Premium" fmt=usd0 />
</DataTable>

<small>Against standard these buys look favorable because corn had fallen; the premium is the real cost.</small>

<Details title="Definitions">

- **Price variance** = (price paid − standard) × quantity. Above zero = paid more.
- **Market variance** = (market price − standard) × quantity.
- **Buying variance** = (price paid − market price) × quantity. The two add up to the total.
- **Market price** = the preferred supplier's price that month.

</Details>
