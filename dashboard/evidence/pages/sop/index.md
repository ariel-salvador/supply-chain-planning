---
title: S&OP summary
sidebar_position: 0
---

<script>
    $: late_text = (late_orders ? Array.from(late_orders) : []).map(r => r.outcome.replace(/^late:\s*/i, '').toLowerCase() + ' (' + r.orders + ')').join(', ');
    $: latest_text = fmt(tiles?.[0]?.latest_month, 'mmmm yyyy');
</script>

<!--
Section 1 of 6 (Overview). Design: docs/dashboard/kpi-catalog.md, knowledge/topics/supply-chain-kpis-and-dashboards.md.
Each visual carries its analytics type: Descriptive (what happened), Diagnostic (why),
Predictive (what will happen), Prescriptive (what to do).
-->

```sql m
select * from pps.sop_monthly
```

```sql targets
select kpi, target from pps.targets
```

```sql tiles
with last12 as (select * from ${m} order by month desc limit 12),
     latest as (select * from ${m} order by month desc limit 1),
     t as (select * from ${targets})
select
    (select otif_ttm from pps.kpis)                                          as otif,
    (select target from t where kpi = 'otif')                                as otif_target,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from last12)             as forecast_accuracy,
    (select target from t where kpi = 'forecast_accuracy')                   as forecast_accuracy_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from last12)                as gross_margin,
    (select target from t where kpi = 'gross_margin')                        as gross_margin_target,
    (select dio from latest)                                                 as dio,
    (select target from t where kpi = 'dio_days')                            as dio_target,
    (select cash_to_cash from latest)                                        as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                   as cash_to_cash_target,
    (select month from latest)                                               as latest_month
```

```sql tiles_gap
select *,
       otif - otif_target                           as otif_gap,
       forecast_accuracy - forecast_accuracy_target as forecast_accuracy_gap,
       gross_margin - gross_margin_target           as gross_margin_gap,
       dio - dio_target                             as dio_gap,
       cash_to_cash - cash_to_cash_target           as cash_to_cash_gap
from ${tiles}
```

```sql trend
select month, otif, gross_margin_pct, dio, cash_to_cash, forecast_accuracy,
       (select target from ${targets} where kpi = 'otif')              as otif_target,
       (select target from ${targets} where kpi = 'gross_margin')      as gm_target,
       (select target from ${targets} where kpi = 'dio_days')          as dio_target
from ${m} order by month
```

```sql volume
select month, ordered_kg as customer_orders, produced_kg as powder_produced, capacity_kg as plant_capacity
from ${m} order by month
```

```sql sections
select
    (select max(utilization) from pps.plan_sop where year(month) = (select max(year(month)) from pps.plan_sop)) as peak_load,
    (select count(*) filter (where on_plan) / count(*) from pps.production_batches
      where step = 'Fermentation'
        and date_start > (select max(date_start) from pps.production_batches) - interval 12 month) as attainment,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select count(*) from pps.plan_material_actions where status = 'Order soon') as orders_soon,
    (select count(*) from pps.plan_messages) as supply_actions
```

```sql sku_q
select quarter, pack, sum(revenue_usd) as revenue_usd, 1 - sum(cogs_usd) / sum(revenue_usd) as gross_margin
from pps.margin_mix group by 1, 2 order by 1, 2
```

```sql exceptions
select * from pps.exceptions
```

```sql late_orders
select outcome, count(*) as orders from pps.service_monthly where not on_time group by 1 order by 2 desc
```

Mock plant · data through {latest_text}

## S&OP Scorecard

<div><small>Descriptive · last 12 months · green = better than target</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles_gap} value=otif title="Customer on time in full" fmt=pct1 comparison=otif_gap comparisonTitle="vs target" comparisonFmt=pct1 />
<BigValue data={tiles_gap} value=forecast_accuracy title="Forecast accuracy" fmt=pct1 comparison=forecast_accuracy_gap comparisonTitle="vs target" comparisonFmt=pct1 link="/demand" />
<BigValue data={tiles_gap} value=gross_margin title="Gross margin" fmt=pct1 comparison=gross_margin_gap comparisonTitle="vs target" comparisonFmt=pct1 link="/materials/price-variance" />
<BigValue data={tiles_gap} value=cash_to_cash title="Cash-to-cash days" fmt=num1 comparison=cash_to_cash_gap comparisonTitle="vs target" comparisonFmt=num1 downIsGood=true link="/inventory" />
</div>

<div><small>Click a tile to open its section</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={sections} value=peak_load title="Supply · peak load" fmt=pct0 link="/supply" />
<BigValue data={sections} value=supply_actions title="Supply · plan exceptions" fmt=num0 link="/supply" />
<BigValue data={sections} value=attainment title="Production · on plan" fmt=pct1 link="/production" />
<BigValue data={sections} value=orders_now title="Materials · order now" fmt=num0 link="/materials" />
</div>

## Service, Inventory and Margin Trends

<small>Descriptive · monthly · dashed line = target</small>

<Grid cols=3>
    <LineChart data={trend} x=month y=otif yFmt=pct0 yMin=0.6 title="On time in full" colorPalette={['#236aa4']}>
        <ReferenceLine data={trend.slice(0, 1)} y=otif_target color=warning lineType=dashed />
    </LineChart>
    <LineChart data={trend} x=month y=dio yFmt=num0 yMin=0 title="Days of inventory" colorPalette={['#45a1bf']}>
        <ReferenceLine data={trend.slice(0, 1)} y=dio_target color=warning lineType=dashed />
    </LineChart>
    <LineChart data={trend} x=month y=gross_margin_pct yFmt=pct0 yMin=0.2 title="Gross margin" colorPalette={['#e8590c']}>
        <ReferenceLine data={trend.slice(0, 1)} y=gm_target color=warning lineType=dashed />
    </LineChart>
</Grid>

## Revenue and Gross Margin by SKU

<small>Descriptive · by quarter, at standard cost</small>

<Grid cols=2>
    <BarChart data={sku_q} x=quarter y=revenue_usd series=pack type=stacked yFmt=usd0m
        colorPalette={['#236aa4', '#e8590c']} title="Revenue by SKU" />
    <LineChart data={sku_q} x=quarter y=gross_margin series=pack yFmt=pct0 yMin=0.15
        colorPalette={['#236aa4', '#e8590c']} title="Gross margin by SKU" />
</Grid>

<LinkButton url='/sop/profitability'>Customer profitability</LinkButton>

## Demand vs Production vs Capacity

<small>Descriptive · history; the forward plan is on Supply planning</small>

<LineChart
    data={volume}
    x=month
    y={['customer_orders', 'powder_produced', 'plant_capacity']}
    yFmt=num0
    yAxisTitle="kg of powder per month"
    colorPalette={['#236aa4', '#45a1bf', '#8dacbf']}
    title="Monthly demand, production and capacity"
/>

<LinkButton url='/supply'>Forward plan</LinkButton>

## Open Exceptions

<small>Prescriptive · open exceptions by value at stake</small>

<DataTable data={exceptions}>
    <Column id=section title="Owner" />
    <Column id=exception title="Exception" />
    <Column id=action title="Recommended action" />
    <Column id=value_usd title="Value at stake" fmt=usd0k />
</DataTable>

<Details title="Definitions and targets">

- **On time in full:** orders delivered by the promised week (all orders ship whole). Late orders since 2023:
  {late_text}.
- **Forecast accuracy:** 1 − Σ|orders − forecast| ÷ Σ orders, monthly.
- **Gross margin:** (revenue − standard cost of goods sold) ÷ revenue.
- **Days of inventory:** month-end inventory ÷ daily cost of goods sold (last 3 months).
- **Cash-to-cash:** days of inventory + days of receivables − days of payables. Large US
  companies averaged 37 days in 2024 ([Hackett Group](https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/)) [source].
- **Section tiles:** next year's peak fermenter load; plan exceptions; batches started on plan (last 12 months); materials to order this week.
- **Targets** are set from the plant's capability [mock].
- **Exceptions:** materials to order, capacity overloads, stock below safety stock, overdue orders, and a tracking signal outside ±4.

</Details>

---

<small>Mock company and demand. Commodity prices: IMF and US BLS via FRED.</small>
