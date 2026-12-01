---
sidebar_position: 2
title: Price variance
---

```sql lines
select * from pps.purchase_lines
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

<small>Detail behind Materials planning: purchase price variance = (price paid − standard cost) × quantity received. Standards are set each January from December's market prices, so variance shows how markets moved during the year.</small>

## Which materials drive the variance?

<small>Diagnostic · by year · glucose follows the corn index; nitrogen chemicals the fertilizer producer price index</small>

<BarChart data={by_material} x=year y=ppv_usd series=material type=stacked sort=false yFmt=usd0k
    colorPalette={['#236aa4', '#e8590c', '#45a1bf', '#8dacbf', '#9aa5b1', '#c9d6e3']}
    title="Price variance by material group and year" />

## What did the August 2025 glucose outage cost?

<small>Diagnostic · the backup's price against what the preferred mill was charging at the time</small>

<BigValue data={outage_total} value=premium_usd title="Premium paid to the backup" fmt=usd0k />
<BigValue data={outage_total} value=ppv_usd title="Variance vs standard" fmt=usd0k />
<BigValue data={outage_total} value=kg title="Glucose bought in the outage (kg)" fmt=num0 />

<DataTable data={outage}>
    <Column id=order_ref title="PO" />
    <Column id=supplier title="Supplier" />
    <Column id=date_order title="Ordered" fmt="d mmm yyyy" />
    <Column id=qty_received title="kg" fmt=num0 />
    <Column id=price_unit title="Paid $/kg" fmt='$0.000' />
    <Column id=preferred_price title="Mill's last $/kg" fmt='$0.000' />
    <Column id=premium_usd title="Premium" fmt=usd0 />
</DataTable>

<small>Against the yearly standard the emergency buys even look favorable, because corn had fallen below the January standard; the premium over the mill's price is the real cost.</small>
