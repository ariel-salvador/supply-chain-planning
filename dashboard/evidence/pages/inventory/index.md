---
sidebar_position: 5
title: Inventory & working capital
---

```sql weekly
select * from pps.inventory_weekly
```

```sql pool
select sku_safety_stock_kg / 1000 as sku_t, pooled_safety_stock_kg / 1000 as pooled_t from pps.plan_meta
```

```sql value_weekly
select week,
       case when product_code like 'BLG-PWD%' then 'Finished powder'
            when product_code = 'BLG-FERM' then 'Fermented broth (WIP)'
            when product_code = 'GLUCOSE' then 'Glucose'
            else 'Other materials' end as category,
       sum(value_usd) as value_usd
from ${weekly} group by 1, 2 order by 1
```

```sql fg
select * from pps.fg_weekly
```

```sql stage
select stage, stage_order, sum(value_usd) as value_usd from pps.plan_inventory_stage group by 1, 2 order by 2
```

```sql stage_note
select (select value_usd from ${stage} where stage = 'Work in Process') as wip,
       (select value_usd from ${stage} where stage = 'Quality Hold') as held,
       (select value_usd from ${stage} where stage = 'Finished Goods') as fg,
       (select sum(value_usd) from ${stage}) as total
```

```sql fg_sku
select week, pack, on_hand_kg / 1000 as on_hand_t,
       (select sum(product_min_qty) from (select distinct sku, safety_stock_kg as product_min_qty from pps.fg_sku_weekly)) / 1000 as safety_stock_t
from pps.fg_sku_weekly order by week, pack
```

```sql health
-- latest week against the kanban levels; turns and weeks of supply over the last 52 weeks
with last52 as (
    select * from ${weekly} where week > (select max(week) from ${weekly}) - interval 52 week
), now as (
    select * from ${weekly} where week = (select max(week) from ${weekly})
)
select n.product_code as material, n.uom, n.on_hand, n.kanban_min, n.kanban_max, n.value_usd,
       case when n.kanban_max = 0 then 'No reorder rule'
            when n.kanban_min = n.kanban_max and n.on_hand < n.kanban_min then 'Below safety stock'
            when n.kanban_min = n.kanban_max then 'Above safety stock'     -- made to stock: a safety-stock rule
            when n.on_hand < n.kanban_min then 'Below reorder level'
            when n.on_hand > n.kanban_max then 'Above order-up-to (excess)'
            else 'Within levels' end as status,
       sum(l.used_qty) / nullif(avg(l.on_hand), 0)  as turns,
       avg(l.on_hand) / nullif(avg(l.used_qty), 0)  as weeks_of_supply
from now n join last52 l using (product_code)
group by all
having sum(l.used_qty) > 0
order by n.value_usd desc
```

```sql c2c
select month, dio, dso, dpo, cash_to_cash,
       (select target from pps.targets where kpi = 'cash_to_cash_days') as target
from pps.sop_monthly order by month
```

```sql tiles
with m as (select * from pps.sop_monthly order by month desc limit 1),
     t as (select * from pps.targets)
select (select sum(value_usd) from ${weekly} where week = (select max(week) from ${weekly})) as value_usd,
       (select dio from m) as dio,
       (select dio from m) - (select target from t where kpi = 'dio_days') as dio_gap,
       (select cash_to_cash from m) as cash_to_cash,
       (select cash_to_cash from m) - (select target from t where kpi = 'cash_to_cash_days') as c2c_gap,
       coalesce((select sum(open_usd) from pps.receivables where days_past_due > 0), 0) as ar_past_due
```

<div><small>At standard cost · days over the last 3 months</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=value_usd title="Inventory value" fmt=usd0k />
<BigValue data={tiles} value=dio title="Days of inventory" fmt=num0 comparison=dio_gap comparisonTitle="days vs 25 target" comparisonFmt=num0 downIsGood=true />
<BigValue data={tiles} value=cash_to_cash title="Cash-to-cash (days)" fmt=num0 comparison=c2c_gap comparisonTitle="days vs 30 target" comparisonFmt=num0 downIsGood=true link="/inventory/receivables-payables" />
<BigValue data={tiles} value=ar_past_due title="Receivables past due" fmt=usd0k link="/inventory/receivables-payables" />
</div>

## Inventory by Stage

<small>Descriptive · at the plan start, standard cost</small>

<BarChart data={stage} x=stage y=value_usd swapXY=true sort=false yFmt=usd0k colorPalette={['#236aa4']}
    title="Inventory value by stage" />

- Work in process is {fmt(stage_note[0]?.wip, 'usd0k')} and {fmt(stage_note[0]?.held, 'usd0k')} of powder is on quality hold, so {fmt(stage_note[0]?.fg, 'usd0k')} of finished goods is free to ship.

## Inventory Value by Category

<small>Descriptive · value by category, weekly</small>

<AreaChart data={value_weekly} x=week y=value_usd series=category yFmt=usd0k yMin=0
    colorPalette={['#236aa4', '#45a1bf', '#e8590c', '#8dacbf']} title="Inventory value by category" />

## Finished Goods vs Safety Stock

<small>Descriptive · built up before each August shutdown</small>

<AreaChart data={fg_sku} x=week y=on_hand_t series=pack type=stacked yFmt=num0 yAxisTitle="tonnes on hand"
    colorPalette={['#236aa4', '#e8590c']} title="Finished powder by SKU vs total safety stock">
    <ReferenceLine data={fg_sku.slice(0, 1)} y=safety_stock_t label="Safety stock (both SKUs)" color=negative/>
    <ReferenceArea xMin='2025-03-10' xMax='2025-04-06' label="Contamination" color=negative/>
</AreaChart>

## Inventory Health by Material

<small>Diagnostic · latest week vs reorder levels · turns over 52 weeks</small>

<DataTable data={health} rows=18>
    <Column id=material title="Material" />
    <Column id=status title="Status" />
    <Column id=on_hand title="On hand" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=kanban_min title="Min" fmt=num0 />
    <Column id=kanban_max title="Max" fmt=num0 />
    <Column id=weeks_of_supply title="Weeks of supply" fmt=num1 />
    <Column id=turns title="Turns / yr" fmt=num1 contentType=colorscale />
    <Column id=value_usd title="Value" fmt=usd0k />
</DataTable>

## Cash-to-Cash Cycle Time

<small>Diagnostic · monthly</small>

<LineChart data={c2c} x=month y=cash_to_cash yFmt=num0 yAxisTitle="days" colorPalette={['#236aa4']}
    title="Cash-to-cash, days">
    <ReferenceLine data={c2c.slice(0, 1)} y=target label="Cash-to-cash target" color=warning lineType=dashed />
</LineChart>

<LinkButton url='/inventory/receivables-payables'>Receivables & payables</LinkButton>

<Details title="Definitions">

- **Inventory value:** on hand × standard cost.
- **Stages:** raw materials; work in process (issued to running batches, plus broth waiting for downstream); quality hold (powder waiting for QA release); finished goods free to ship; MRO spares (membranes, filter cloths).
- **Days of inventory:** inventory ÷ daily cost of goods sold; target 25 [mock].
- **Cash-to-cash** = inventory days + receivable days − payable days; target 30 [mock].
- **Safety stock:** two SKU stocks hold <Value data={pool} column=sku_t fmt=num0 /> t vs <Value data={pool} column=pooled_t fmt=num0 /> t for one pooled stock at the same service (risk pooling).
- **Turns** = usage ÷ average on hand. **Weeks of supply** = average on hand ÷ weekly use.

</Details>
