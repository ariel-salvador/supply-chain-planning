---
title: S&OP summary
sidebar_position: 0
---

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

```sql exceptions
select * from pps.exceptions
```

```sql late_orders
select outcome, count(*) as orders from pps.service_monthly where not on_time group by 1 order by 2 desc
```

A **mock** precision-fermentation plant run in an Odoo ERP · data to the end of <Value data={tiles} column=latest_month fmt='mmmm yyyy' />

## Are we serving customers profitably without tying up too much cash?

<small>Descriptive · last 12 months, or the latest month for inventory and cash · gap to target: green = better, red = worse</small>

<BigValue data={tiles_gap} value=otif title="Customer on time in full" fmt=pct1 comparison=otif_gap comparisonTitle="vs target" comparisonFmt=pct1 />
<BigValue data={tiles_gap} value=forecast_accuracy title="Forecast accuracy" fmt=pct1 comparison=forecast_accuracy_gap comparisonTitle="vs target" comparisonFmt=pct1 link="/demand" />
<BigValue data={tiles_gap} value=gross_margin title="Gross margin" fmt=pct1 comparison=gross_margin_gap comparisonTitle="vs target" comparisonFmt=pct1 link="/materials/price-variance" />
<BigValue data={tiles_gap} value=dio title="Days of inventory" fmt=num1 comparison=dio_gap comparisonTitle="vs target" comparisonFmt=num1 downIsGood=true link="/inventory" />
<BigValue data={tiles_gap} value=cash_to_cash title="Cash-to-cash days" fmt=num1 comparison=cash_to_cash_gap comparisonTitle="vs target" comparisonFmt=num1 downIsGood=true link="/inventory/receivables-payables" />

<div><small>Planning sections · each tile opens its section</small></div>

<BigValue data={sections} value=peak_load title="Supply · peak load" fmt=pct0 link="/supply" />
<BigValue data={sections} value=supply_actions title="Supply · plan exceptions" fmt=num0 link="/supply" />
<BigValue data={sections} value=attainment title="Production · on plan" fmt=pct1 link="/production" />
<BigValue data={sections} value=orders_now title="Materials · order now" fmt=num0 link="/materials" />

## Service, inventory and margin: are we trading one for another?

<small>Descriptive · Diagnostic · monthly, dashed line = target</small>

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

## Do demand, production and capacity line up?

<small>Descriptive · history · the forward plan through next year (Predictive) is on Supply planning</small>

<LineChart
    data={volume}
    x=month
    y={['customer_orders', 'powder_produced', 'plant_capacity']}
    yFmt=num0
    yAxisTitle="kg of powder per month"
    colorPalette={['#236aa4', '#45a1bf', '#8dacbf']}
    title="Monthly demand, production and capacity"
/>

<LinkButton url='/supply'>Forward plan and capacity: Supply planning</LinkButton>

## What needs a decision now?

<small>Prescriptive · open exceptions at the end of the history, by value at stake; each owned by a section</small>

<DataTable data={exceptions}>
    <Column id=section title="Owner" />
    <Column id=exception title="Exception" />
    <Column id=action title="Recommended action" />
    <Column id=value_usd title="Value at stake" fmt=usd0k />
</DataTable>

<Details title="Definitions and targets">

- **On time in full:** share of customer orders delivered in or before the promised week.
  Every order ships whole, so "in full" always holds. Since January 2023 the late orders were:
  <Value data={late_orders} column=outcome row=0 /> (<Value data={late_orders} column=orders row=0 />),
  <Value data={late_orders} column=outcome row=1 /> (<Value data={late_orders} column=orders row=1 />).
- **Forecast accuracy:** 1 − weighted absolute error, i.e. 1 − Σ|orders − forecast| ÷ Σ orders,
  by month.
- **Gross margin:** revenue minus cost of goods sold at standard cost (materials plus plant
  conversion), over revenue.
- **Days of inventory:** month-end inventory at standard cost ÷ cost of goods sold per day
  (trailing 3 months).
- **Cash-to-cash:** days of inventory + days of receivables − days of payables. Payables
  hold only material bills (plant conversion costs are not billed in the ERP), so days
  payable uses material purchases per day. For context, the 1,000 largest US public
  non-financial companies averaged 37 days in fiscal 2024
  ([Hackett Group 2025 survey](https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/)) [source].
- **Section tiles:** peak fermenter load in next year's plan; exceptions in the forward
  plan; fermentation batches started in their planned week (last 12 months); materials to
  order or expedite this week.
- **Targets** are set from the plant's own capability, as recommended practice, and are
  mock assumptions in the project's registry (`mock_target_*`).
- **Exceptions** come from the forward plan re-run from the ERP (materials to order or
  expedite, fermenters over capacity, powder projected below safety stock), overdue
  purchase and sales orders, and a forecast tracking signal outside ±4.

</Details>

---

<small>
Mock company, customers, suppliers and demand (all fictional). Commodity prices behind
costs and revenue are cited: IMF Primary Commodity Prices and US BLS Producer Price
Indices, via FRED (Federal Reserve Bank of St. Louis). Source and method:
github.com/ariel-salvador/supply-chain-planning.
</small>
