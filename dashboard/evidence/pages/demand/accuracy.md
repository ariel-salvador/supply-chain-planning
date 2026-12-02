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
)
select cast(year(month) as varchar) as year,
       1 - sum(abs(a - f)) / sum(a)   as our_plan,
       1 - sum(abs(a - n12)) / sum(a) as same_month_last_year,
       1 - sum(abs(a - n1)) / sum(a)  as last_month
from m where n12 is not null
group by 1 order by 1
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

<small>Detail behind the Demand planning tiles. All on the yearly plan held in the ERP.</small>

## Accuracy over time

<small>Descriptive · each month and rolling 12 months</small>

<LineChart data={acc} x=month y={['accuracy', 'accuracy_12m']} yFmt=pct0 yMin=0.5
    colorPalette={['#236aa4', '#9ec5e3']} title="Forecast accuracy vs target">
    <ReferenceLine data={acc.slice(0, 1)} y=target label="Target" color=warning lineType=dashed />
</LineChart>

## Tracking signal

<small>Diagnostic · rolling 12 months; outside ±4 the error is one-sided: re-fit the forecast</small>

<LineChart data={tsig} x=month y=tracking_signal yFmt=num1 colorPalette={['#236aa4']} yMin=-5 yMax=5
    title="Tracking signal">
    <ReferenceLine y=4 label="+4: under-forecasting" color=negative lineType=dashed />
    <ReferenceLine y=-4 label="−4: over-forecasting" color=negative lineType=dashed />
</LineChart>

## Forecast value added

<small>Diagnostic · yearly accuracy of the plan against two naive forecasts</small>

<BarChart data={fva_year} x=year y={['our_plan', 'same_month_last_year', 'last_month']} type=grouped sort=false
    yFmt=pct0 yMin=0.6 colorPalette={['#236aa4', '#9ec5e3', '#c9d6e3']} title="Plan vs naive forecasts" />

## By customer

<small>Diagnostic · last 12 months · XYZ by order variability</small>

<DataTable data={by_customer} rows=5>
    <Column id=customer title="Customer" />
    <Column id=xyz title="Segment" />
    <Column id=accuracy fmt=pct1 title="Accuracy" />
    <Column id=bias fmt=pct1 title="Bias" />
    <Column id=order_variability fmt=pct0 title="Variability" />
    <Column id=tonnes fmt=num0 title="Orders (t)" />
</DataTable>

## By SKU

<small>Descriptive · orders by pack each month, and the last 12 months' accuracy by SKU · SKU-level accuracy runs a little below the total's</small>

<BarChart data={sku_monthly} x=month y=orders_t series=pack type=stacked yFmt=num0 yAxisTitle="tonnes"
    colorPalette={['#236aa4', '#e8590c']} title="Orders by SKU" />

<DataTable data={by_sku} rows=2>
    <Column id=pack title="SKU" />
    <Column id=mix title="Share of orders" fmt=pct0 />
    <Column id=accuracy title="Accuracy" fmt=pct1 />
    <Column id=bias title="Bias" fmt=pct1 />
    <Column id=tonnes title="Orders (t)" fmt=num0 />
</DataTable>
