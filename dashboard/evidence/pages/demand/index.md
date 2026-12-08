---
sidebar_position: 1
title: Demand planning
---

```sql demand
select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly
```

```sql acc
with m as (
    select month, ordered_kg as a, forecast_kg as f, ordered_kg - forecast_kg as e from pps.demand_monthly
)
select month,
       1 - abs(e) / a                                       as accuracy,
       1 - sum(abs(e)) over w / sum(a) over w               as accuracy_12m,
       sum(f - a) over w / sum(a) over w                    as bias_12m,
       sum(e) over w / (sum(abs(e)) over w / count(*) over w) as tracking_signal,
       count(*) over w                                      as months_in_window,
       (select target from pps.targets where kpi = 'forecast_accuracy') as target
from m
window w as (order by month rows between 11 preceding and current row)
order by month
```

```sql tsig
select month, tracking_signal, 4 as upper_limit, -4 as lower_limit
from ${acc} where months_in_window = 12
```

```sql fva_year
with m as (
    select month, ordered_kg as a, forecast_kg as f,
           lag(ordered_kg, 12) over (order by month) as n12,
           lag(ordered_kg, 1) over (order by month) as n1
    from pps.demand_monthly
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1
```

```sql tiles
select a.accuracy_12m, a.accuracy_12m - a.target as accuracy_gap, a.bias_12m, a.tracking_signal,
       (select count(*) from ${tsig} where abs(tracking_signal) > 4) as ts_breaches,
       (select our_plan - same_month_last_year from ${fva_year} order by year desc limit 1) as fva_latest
from ${acc} a order by month desc limit 1
```

```sql acc_spark
select month, accuracy_12m, accuracy_12m - target as accuracy_gap
from ${acc} where months_in_window = 12 order by month desc
```

```sql last_q
select customer, sum(plan_kg) / 1000 as forecast, sum(ordered_kg) / 1000 as orders,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 3 month
group by 1 order by orders desc
```

```sql launch
select week, ordered_kg as beverage_orders, plan_kg as beverage_plan from pps.launch_weekly
```

```sql launch_marks
select distinct deal_opened as week, 'CRM: deal opened' as label from pps.launch_weekly
union all
select distinct deal_won as week, 'CRM: deal won' as label from pps.launch_weekly
```

```sql plan27
select month, plan_kg / 1000 as plan,
       weighted_new_kg / 1000 as weighted_new_business,
       (all_open_new_kg - weighted_new_kg) / 1000 as if_every_open_deal_wins
from pps.plan_2027
```

<div><small>Last 12 months · forecast = the annual demand plan</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={acc_spark} value=accuracy_12m title="Forecast accuracy" fmt=pct1 sparkline=month sparklineType=line
    comparison=accuracy_gap comparisonTitle="vs 85% target" comparisonFmt=pct1 link="/demand/accuracy" />
<BigValue data={tiles} value=bias_12m title="Bias (+ = over-forecast)" fmt=pct1 link="/demand/accuracy" />
<BigValue data={tiles} value=tracking_signal title="Tracking signal (±4)" fmt=num1 link="/demand/accuracy" />
<BigValue data={tiles} value=fva_latest title="Value added vs naive forecast, 2026" fmt=pct1 link="/demand/accuracy" />
</div>

## Demand Trend: Orders vs Forecast

<small>Descriptive · monthly orders vs plan</small>

<LineChart data={demand} x=month y={['customer_orders', 'forecast']} colorPalette={['#236aa4', '#e8590c']}
    yFmt=num0 yAxisTitle="kg of powder" title="Customer orders vs forecast">
    <ReferenceArea xMin='2026-05-01' xMax='2026-06-30' label="Unforecast launch" color=warning/>
</LineChart>

## Forecast vs Actual by Customer, Last Quarter

<small>Diagnostic · last 3 months</small>

<BarChart data={last_q} x=customer y={['forecast', 'orders']} type=grouped sort=false yFmt=num0
    yAxisTitle="tonnes" colorPalette={['#e8590c', '#236aa4']} title="Forecast vs orders, tonnes" />

## Event Impact: Beverage Launch

<small>Diagnostic · orders vs plan, with the dates the CRM opened and won the deal</small>

<LineChart data={launch} x=week y={['beverage_orders', 'beverage_plan']} yFmt=num0
    colorPalette={['#236aa4', '#e8590c']} yAxisTitle="kg of powder" title="Beverage orders vs plan, weekly">
    <ReferenceLine data={launch_marks} x=week label=label color=positive lineType=dashed />
</LineChart>

## 2027 Demand Plan and Sales Pipeline

<small>Predictive · 2027 plan plus open CRM deals</small>

<BarChart data={plan27} x=month y={['plan', 'weighted_new_business', 'if_every_open_deal_wins']}
    type=stacked yFmt=num0 yAxisTitle="tonnes" colorPalette={['#236aa4', '#e8590c', '#f4c7a8']}
    title="Plan, weighted pipeline, and the rest of the open pipeline" />

<LinkButton url='/demand/pipeline'>Sales pipeline: funnel, win rate, lost reasons</LinkButton>

<Details title="Definitions">

- **Forecast accuracy:** 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly; target 85% [mock].
- **Bias:** Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.
- **Tracking signal:** Σ(orders − forecast) ÷ mean |orders − forecast|, last 12 months; beyond ±4, re-fit.
- **Value added:** plan accuracy minus the naive "same month last year" forecast's.
- **Statistical forecast:** Holt-Winters exponential smoothing (seasonal, damped trend), refit each month on the orders known then.
- **Pipeline:** each open deal adds its annual volume ÷ 12 per month after expected close,
  weighted by win probability. Renewals are already in the plan.

</Details>
