---
sidebar_position: 1
title: Forecast accuracy
---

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
), stat as (select month, stat_forecast_kg as s from pps.forecast_backtest where lag = 1)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - s)) / sum(a)   as statistical,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m left join stat using (month) where n12 is not null
group by 1 order by 1
```

```sql by_lag
-- same target months at every lag (last 12 months), so the lags compare like for like
with common as (
    select month from pps.forecast_backtest
    where month > (select max(month) from pps.forecast_backtest) - interval 12 month
    group by 1 having count(distinct lag) = 3
)
select 'Lag ' || cast(lag as integer) as lag, 1 - sum(abs(ordered_kg - stat_forecast_kg)) / sum(ordered_kg) as accuracy,
       (select 1 - sum(abs(ordered_kg - forecast_kg)) / sum(ordered_kg) from pps.demand_monthly
         where month in (select month from common)) as plan_accuracy
from pps.forecast_backtest where month in (select month from common)
group by lag order by lag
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

```sql by_sku
select pack, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy,
       sum(plan_kg - ordered_kg) / sum(ordered_kg) as bias, sum(ordered_kg) / 1000 as tonnes,
       sum(ordered_kg) / (select sum(ordered_kg) from pps.demand_sku_monthly
                          where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month) as mix
from pps.demand_sku_monthly
where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month
group by 1 order by tonnes desc
```

```sql sku_monthly
select month, pack, ordered_kg / 1000 as orders_t from pps.demand_sku_monthly order by month, pack
```

<small>Detail behind the Demand planning tiles.</small>

## Forecast Accuracy Trend

<small>Descriptive · each month and rolling 12 months</small>

<LineChart data={acc} x=month y={['accuracy', 'accuracy_12m']} yFmt=pct0 yMin=0.5
    colorPalette={['#236aa4', '#9ec5e3']} title="Forecast accuracy vs target">
    <ReferenceLine data={acc.slice(0, 1)} y=target label="Target" color=warning lineType=dashed />
</LineChart>

## Tracking Signal

<small>Diagnostic · rolling 12 months · outside ±4, re-fit the forecast</small>

<LineChart data={tsig} x=month y=tracking_signal yFmt=num1 colorPalette={['#236aa4']} yMin=-5 yMax=5
    title="Tracking signal">
    <ReferenceLine y=4 label="+4: under-forecasting" color=negative lineType=dashed />
    <ReferenceLine y=-4 label="−4: over-forecasting" color=negative lineType=dashed />
</LineChart>

## Forecast Value Added (FVA)

<small>Diagnostic · the plan vs a statistical forecast (1 month ahead) and two naive forecasts</small>

<BarChart data={fva_year} x=year y={['our_plan', 'statistical', 'same_month_last_year', 'last_month']} type=grouped sort=false
    yFmt=pct0 yMin=0.6 colorPalette={['#236aa4', '#e8590c', '#9ec5e3', '#c9d6e3']} title="Plan vs statistical and naive forecasts" />

## Accuracy by Lag

<small>Diagnostic · statistical forecast made 1, 2 and 3 months ahead, last 12 months · dashed line = the annual plan</small>

<BarChart data={by_lag} x=lag y=accuracy yFmt=pct0 yMin=0.6 sort=false colorPalette={['#e8590c']} title="Statistical forecast accuracy by lag">
    <ReferenceLine data={by_lag.slice(0, 1)} y=plan_accuracy label="Annual plan" color=info lineType=dashed />
</BarChart>

## Accuracy by Customer

<small>Diagnostic · last 12 months · XYZ by order variability</small>

<DataTable data={by_customer} rows=5>
    <Column id=customer title="Customer" />
    <Column id=xyz title="Segment" />
    <Column id=accuracy fmt=pct1 title="Accuracy" />
    <Column id=bias fmt=pct1 title="Bias" />
    <Column id=order_variability fmt=pct0 title="Variability" />
    <Column id=tonnes fmt=num0 title="Orders (t)" />
</DataTable>

## Accuracy by SKU

<small>Descriptive · orders by SKU and last 12 months' accuracy</small>

<BarChart data={sku_monthly} x=month y=orders_t series=pack type=stacked yFmt=num0 yAxisTitle="tonnes"
    colorPalette={['#236aa4', '#e8590c']} title="Orders by SKU" />

<DataTable data={by_sku} rows=2>
    <Column id=pack title="SKU" />
    <Column id=mix title="Share of orders" fmt=pct0 />
    <Column id=accuracy title="Accuracy" fmt=pct1 />
    <Column id=bias title="Bias" fmt=pct1 />
    <Column id=tonnes title="Orders (t)" fmt=num0 />
</DataTable>
