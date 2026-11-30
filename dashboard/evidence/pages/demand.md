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

```sql by_customer
select customer,
       1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       stddev_samp(ordered_kg) / avg(ordered_kg)            as order_variability,
       sum(ordered_kg) / 1000                               as tonnes,
       sum(plan_kg - ordered_kg) / sum(ordered_kg)          as bias,
       case when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.25 then 'X: steady'
            when stddev_samp(ordered_kg) / avg(ordered_kg) < 0.5 then 'Y: variable' else 'Z: erratic' end as xyz
from pps.demand_customer_monthly
where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
group by 1 order by 2 desc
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

```sql plan27_tiles
select sum(plan_kg) / 1000 as plan_t, sum(weighted_new_kg) / 1000 as weighted_t,
       sum(all_open_new_kg) / 1000 as all_open_t,
       sum(weighted_new_kg) / sum(plan_kg) as weighted_uplift
from pps.plan_2027
```

**How good is our forecast, is it biased, and what does the pipeline add?**

<div><small>Descriptive · last 12 whole months · forecast = the yearly demand plan held in the ERP (made each November)</small></div>

<BigValue data={tiles} value=accuracy_12m title="Forecast accuracy" fmt=pct1 comparison=accuracy_gap comparisonTitle="vs target" comparisonFmt=pct1 />
<BigValue data={tiles} value=bias_12m title="Bias (+ = over-forecast)" fmt=pct1 />
<BigValue data={tiles} value=tracking_signal title="Tracking signal (limit ±4)" fmt=num1 />
<BigValue data={tiles} value=fva_latest title="Value added vs naive (2026)" fmt=pct1 />

## Customer orders vs forecast

<small>Descriptive · monthly</small>

<LineChart
    data={demand}
    x=month
    y={['customer_orders', 'forecast']}
    colorPalette={['#236aa4', '#e8590c']}
    yFmt=num0
    yAxisTitle="kg of powder"
    title="Monthly customer orders vs forecast"
>
    <ReferenceArea xMin='2026-05-01' xMax='2026-06-30' label="Unforecast launch volume" color=warning/>
</LineChart>

## Accuracy and bias

<small>Descriptive · monthly accuracy and its rolling 12-month value against the target</small>

<LineChart data={acc} x=month y={['accuracy', 'accuracy_12m']} yFmt=pct0 yMin=0.5
    colorPalette={['#9ec5e3', '#236aa4']} title="Forecast accuracy: each month and rolling 12 months">
    <ReferenceLine data={acc.slice(0, 1)} y=target label="Target" color=warning lineType=dashed />
</LineChart>

<small>Diagnostic · rolling 12 months; outside ±4 means the forecast is systematically off and needs re-fitting</small>

<LineChart data={tsig} x=month y=tracking_signal yFmt=num1 colorPalette={['#236aa4']} yMin=-5 yMax=5
    title="Tracking signal: running error ÷ average absolute error">
    <ReferenceLine y=4 label="+4: under-forecasting" color=negative lineType=dashed />
    <ReferenceLine y=-4 label="−4: over-forecasting" color=negative lineType=dashed />
</LineChart>

## Does the plan beat a naive forecast?

<small>Diagnostic · forecast value added: yearly accuracy of our plan against two naive forecasts</small>

<BarChart data={fva_year} x=year y={['our_plan', 'same_month_last_year', 'last_month']} type=grouped sort=false
    yFmt=pct0 yMin=0.6 colorPalette={['#236aa4', '#9ec5e3', '#c9d6e3']}
    title="Accuracy by year: our plan vs naive forecasts" />

## Accuracy by customer

<small>Diagnostic · last 12 months · steadier customers forecast better; XYZ by order variability</small>

<BubbleChart data={by_customer} x=order_variability y=accuracy size=tonnes series=customer
    xFmt=pct0 yFmt=pct0 xAxisTitle="Order variability (CoV of monthly orders)" yAxisTitle="Accuracy"
    title="Accuracy vs order variability, bubble = volume" />

<DataTable data={by_customer} rows=5>
    <Column id=customer title="Customer" />
    <Column id=xyz title="Segment" />
    <Column id=accuracy fmt=pct1 title="Accuracy" />
    <Column id=bias fmt=pct1 title="Bias" />
    <Column id=order_variability fmt=pct0 title="Variability" />
    <Column id=tonnes fmt=num0 title="Orders (t)" />
</DataTable>

## Did the pipeline see the launch coming?

<small>Diagnostic · beverage customer, weekly · the CRM won the launch deal weeks before the orders arrived</small>

<LineChart data={launch} x=week y={['beverage_orders', 'beverage_plan']} yFmt=num0
    colorPalette={['#236aa4', '#e8590c']} yAxisTitle="kg of powder"
    title="Beverage orders vs plan, with the CRM launch deal">
    <ReferenceLine data={launch_marks} x=week label=label color=positive lineType=dashed />
</LineChart>

## FY2027 plan and the pipeline

<div><small>Predictive · FY2027 plan (ERP) plus open new business from the CRM, from the month after each deal's expected close</small></div>

<BigValue data={plan27_tiles} value=plan_t fmt=num0 title="FY2027 plan (t)" />
<BigValue data={plan27_tiles} value=weighted_t fmt=num0 title="+ weighted new business (t)" />
<BigValue data={plan27_tiles} value=weighted_uplift fmt=pct1 title="Weighted uplift on the plan" />
<BigValue data={plan27_tiles} value=all_open_t fmt=num0 title="If every open deal wins (t)" />

<BarChart data={plan27} x=month y={['plan', 'weighted_new_business', 'if_every_open_deal_wins']}
    type=stacked yFmt=num0 yAxisTitle="tonnes" colorPalette={['#236aa4', '#e8590c', '#f4c7a8']}
    title="FY2027 by month: plan, weighted pipeline, and the rest of the open pipeline" />

<Details title="Definitions">

- **Forecast accuracy:** 1 − Σ|orders − forecast| ÷ Σ orders (1 − WMAPE), monthly, orders
  by promised date. Target 85% [mock].
- **Bias:** Σ(forecast − orders) ÷ Σ orders; positive = over-forecast.
- **Tracking signal:** Σ(orders − forecast) ÷ mean |orders − forecast| over the last 12
  months; beyond ±4 the error is one-sided enough to re-fit the forecast.
- **Forecast value added:** accuracy of our plan minus a naive forecast's. Naive: the same
  month last year, or last month's orders. A negative value means the process did worse
  than doing nothing.
- **XYZ:** coefficient of variation of monthly orders: X below 25%, Y 25–50%, Z above
  50% [convention].
- **Pipeline in the plan:** each open new-business deal adds its annual volume ÷ 12 per
  month from the month after its expected close; weighted by its stage's win probability.
  Renewals are already in the plan.

</Details>

## Sales pipeline

```sql open_funnel
select stage_no, stage, count(*) as deals, sum(expected_kg) / 1000 as tonnes, sum(weighted_kg) / 1000 as weighted_tonnes
from pps.pipeline
where deal_type = 'New business' and status = 'open'
group by 1, 2 order by 1
```

```sql reach
with s as (select * from (values (1, 'New'), (2, 'Qualified'), (3, 'Sampling'), (4, 'Proposition'),
                                 (5, 'Negotiation'), (6, 'Won')) t(stage_no, stage)),
     d as (select stage_no from pps.pipeline where deal_type = 'New business' and status <> 'open')
select s.stage_no, s.stage, count(d.stage_no) as deals,
       count(d.stage_no) / (select count(*) from d) as share_reached
from s left join d on d.stage_no >= s.stage_no
group by 1, 2 order by 1
```

```sql lost
select stage_no, stage, lost_reason, count(*) as deals
from pps.pipeline
where deal_type = 'New business' and status = 'lost'
group by 1, 2, 3 order by 1, 4 desc
```

```sql pipe_tiles
select count(*) filter (where status = 'open') as open_deals,
       sum(expected_kg) filter (where status = 'open') / 1000 as open_tonnes,
       sum(weighted_kg) filter (where status = 'open') / 1000 as weighted_tonnes,
       count(*) filter (where status = 'won') / count(*) filter (where status <> 'open') as win_rate
from pps.pipeline where deal_type = 'New business'
```

<div><small>Descriptive · new business only (contract renewals run separately) · CRM in the ERP, mock deals</small></div>

<BigValue data={pipe_tiles} value=open_deals title="Open deals" />
<BigValue data={pipe_tiles} value=open_tonnes fmt=num0 title="Open volume (t/yr)" />
<BigValue data={pipe_tiles} value=weighted_tonnes fmt=num0 title="Probability-weighted (t/yr)" />
<BigValue data={pipe_tiles} value=win_rate fmt=pct0 title="Win rate (closed deals)" />

<FunnelChart data={open_funnel} nameCol=stage valueCol=deals showPercent=true legend=false
    title="Open deals by stage" />

<small>Diagnostic · every closed new-business deal, by the furthest stage it reached</small>

<BarChart data={reach} x=stage y=share_reached yFmt=pct0 sort=false colorPalette={['#236aa4']}
    title="How far deals get: share of closed deals that reached each stage" />

<BarChart data={lost} x=stage y=deals series=lost_reason type=stacked sort=false
    title="Where and why deals are lost" />

<Details title="Definitions">

- **Stages:** New (lead logged) → Qualified (need and volume confirmed) → Sampling (sample
  shipped, customer trials it in their product) → Proposition (price and supply offer) →
  Negotiation (contract terms) → Won. A lost deal keeps the stage it was lost at.
- **Win rate:** won ÷ (won + lost) new-business deals. **Weighted volume:** expected annual
  kg × the stage's win probability.
- Small accounts won are served through the distributor, so their volume shows up in the
  distributor's orders.

</Details>
