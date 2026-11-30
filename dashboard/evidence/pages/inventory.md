---
sidebar_position: 5
title: Inventory & working capital
---

```sql ar
select * from pps.receivables
```

```sql ar_buckets
select bucket, sum(open_usd) as open_usd, count(*) as invoices from ${ar} group by 1 order by 1
```

```sql ar_total
select sum(open_usd) as open_usd, count(*) as invoices,
       sum(case when days_past_due > 0 then open_usd else 0 end) as past_due_usd
from ${ar}
```

```sql fg
select * from pps.fg_weekly
```

```sql weekly
select * from pps.inventory_weekly
```

```sql by_material
-- trailing 52 weeks: turns = usage / average on hand; weeks of supply = on hand / weekly usage
with last52 as (
    select * from ${weekly}
    where week > (select max(week) from ${weekly}) - interval 52 week
)
select product_code as material, any_value(uom) as uom,
       avg(on_hand)                                  as avg_on_hand,
       sum(used_qty)                                 as used_52w,
       sum(used_qty) / nullif(avg(on_hand), 0)       as turns,
       avg(on_hand) / nullif(avg(used_qty), 0)       as weeks_of_supply,
       avg(value_usd)                                as avg_value_usd
from last52
group by 1
having sum(used_qty) > 0
order by avg_value_usd desc
```

```sql value_weekly
select week,
       case when product_code = 'BLG-PWD' then 'Finished powder'
            when product_code = 'BLG-FERM' then 'Fermented broth (WIP)'
            when product_code = 'GLUCOSE' then 'Glucose'
            else 'Other materials' end as category,
       sum(value_usd) as value_usd
from ${weekly} group by 1, 2 order by 1
```


```sql value_now
select sum(value_usd) as value_usd from ${weekly} where week = (select max(week) from ${weekly})
```

**Is inventory right-sized, and what does it cost us?** How much stock and cash the plant
ties up, how fast it turns, and how quickly customers pay.

<Details title="Planned for this section">

| KPI / visual | Analytics type | Data |
|---|---|---|
| Inventory health: below reorder point, healthy, excess, by material | Diagnostic | ready |
| Cash-to-cash bridge: days of inventory + receivables − payables | Diagnostic | ready |
| Carrying cost at a stated rate | Descriptive | ready |
| Aging and obsolete stock | Diagnostic | gap: no lots or expiry |

</Details>

How much stock the plant carries, how fast it turns, and whether the new reorder levels
fit. Values at the year's standard cost.

<BigValue data={value_now} value=value_usd title="Inventory value, latest week" fmt=usd0k />

## Is finished-goods stock above safety stock?

<small>Descriptive · weekly</small>

<AreaChart
    data={fg}
    x=week
    y=on_hand_kg
    yFmt=num0
    yAxisTitle="kg on hand"
    title="Finished-goods powder vs safety stock"
>
    <ReferenceLine data={fg.slice(0, 1)} y=safety_stock_kg label="Safety stock (reorder rule)" color=negative/>
    <ReferenceArea xMin='2025-03-10' xMax='2025-03-23' label="Contaminated batch" color=negative/>
</AreaChart>

The weekly saw-tooth is batch production: whole batches of about 13.6 tonnes of powder
arrive, then ship over the following weeks. The contamination in March 2025 drew stock down
from about 58 to 29 tonnes, and safety stock absorbed it: no customer order was missed.

## How fast does each material turn?

<small>Descriptive · last 52 weeks</small>

Last 52 weeks. Turns = quantity used ÷ average on hand; weeks of supply = average on hand
÷ average weekly use.

<DataTable data={by_material}>
    <Column id=material title="Material" />
    <Column id=uom title="Unit" />
    <Column id=avg_on_hand title="Avg on hand" fmt=num0 />
    <Column id=turns title="Turns / year" fmt=num1 contentType=colorscale />
    <Column id=weeks_of_supply title="Weeks of supply" fmt=num1 />
    <Column id=avg_value_usd title="Avg value" fmt=usd0k />
</DataTable>

Fermentation broth and finished powder turn fastest: each batch moves on within a week or
two. Finished powder still holds the most cash, about two weeks of demand at full cost.
Glucose is next: it's bought in full 250-tonne lots with a 150-tonne safety stock. Membrane
sets turn slowest: one set lasts about 100 batches, so a single spare covers about six
months.

<AreaChart
    data={value_weekly}
    x=week
    y=value_usd
    series=category
    yFmt=usd0k
    title="Inventory value by category"
    colorPalette={['#236aa4', '#45a1bf', '#e8590c', '#8dacbf']}
/>


## Are customers paying on time?

<small>Diagnostic · open invoices at the end of the history</small>

Open invoices at the end of the history, by days past their 30-day due date. Receivables
are healthy: two invoices are a couple of days past due, and nothing is older.

<BarChart
    data={ar_buckets}
    x=bucket
    y=open_usd
    yFmt=usd0k
    title="Receivables by age"
    colorPalette={['#236aa4']}
/>

<DataTable data={ar}>
    <Column id=invoice title="Invoice" />
    <Column id=customer title="Customer" />
    <Column id=invoice_date title="Invoiced" fmt=mmm-d-yyyy />
    <Column id=invoice_date_due title="Due" fmt=mmm-d-yyyy />
    <Column id=open_usd title="Open" fmt=usd0 />
    <Column id=days_past_due title="Days past due" contentType=colorscale />
</DataTable>
