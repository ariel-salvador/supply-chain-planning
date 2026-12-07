---
sidebar_position: 2
title: Supply planning
---

```sql meta
select plan_start, demand_time_fence, planning_time_fence, mps_weeks,
       plan_start + to_weeks(cast(demand_time_fence as integer)) as dtf_end,
       plan_start + to_weeks(cast(planning_time_fence as integer)) as ptf_end
from pps.plan_meta
```

```sql sop
select month, demand / 1000 as demand, production / 1000 as production, capacity / 1000 as capacity, utilization
from pps.plan_sop where days >= 28 order by month   -- whole months (the plan starts late in November)
```

```sql load
select week, load_h, capacity_h, load_h / capacity_h as utilization,
       case when overloaded then 'Over capacity' else 'Within capacity' end as status
from pps.plan_rccp where version = 'plan' order by week
```

```sql stock
select week, projected_available_balance / 1000 as projected_stock, safety_stock / 1000 as safety_stock, zone
from pps.plan_mps order by week
```

```sql tiles
select
    (select sum(load_h) / sum(capacity_h) from (select * from pps.plan_rccp where version = 'plan' order by week limit 13)) as load_13w,
    (select max(utilization) from pps.plan_sop where year(month) = year(max_month)) as peak_month_util,
    (select strftime(month, '%b %Y') from pps.plan_sop order by utilization desc limit 1) as peak_month,
    (select min(projected_available_balance) / 1000 from pps.plan_mps) as min_stock_t,
    (select (min(projected_available_balance) - max(safety_stock)) / 1000 from pps.plan_mps) as min_stock_vs_ss,
    (select count(*) from ${actions}) as open_actions
from (select max(month) as max_month from pps.plan_sop)
```

```sql actions
select week, 'Fermenters over capacity' as exception,
       printf('%.0f fermenter hours needed vs %.0f available', load_h, capacity_h) as detail,
       'Start the extra batch the following week, or add a shift; check stock stays above safety stock' as action
from pps.plan_rccp where version = 'plan' and overloaded
union all
select week, 'Stock below safety stock',
       printf('%.1f t projected vs %.1f t safety stock', projected_available_balance / 1000, safety_stock / 1000),
       'Expedite the next batch or confirm a later date with the customer'
from pps.plan_mps where projected_available_balance < safety_stock
union all
select week, 'Orders exceed available-to-promise',
       printf('ATP %.1f t', atp / 1000), 'Promise new orders from the next free week'
from pps.plan_mps where atp < 0
union all
select (select min(month) from pps.plan_scenarios where scenario = '+ weighted pipeline' and utilization >= 0.95),
       'Pipeline pushes fermenters above 95%',
       printf('%.0f%% peak with the weighted pipeline', 100 * (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline')),
       'Decide on extra shifts or a fourth fermenter before late-2027 deals close'
where (select max(utilization) from pps.plan_scenarios where scenario = '+ weighted pipeline') >= 0.95
order by week
```

<div><small>Forward plan from current ERP stock, orders and the 2027 demand plan</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=load_13w title="Fermenter load, next 13 weeks" fmt=pct0 link="/supply/master-schedule" />
<BigValue data={tiles} value=peak_month_util title="Peak month, 2027" fmt=pct0 comparison=peak_month comparisonTitle="" link="/supply/scenarios" />
<BigValue data={tiles} value=min_stock_t title="Lowest projected stock (t)" fmt=num1 comparison=min_stock_vs_ss comparisonTitle="t above safety stock" comparisonFmt=num1 link="/supply/master-schedule" />
<BigValue data={tiles} value=open_actions title="Planner actions" fmt=num0 link="/supply/master-schedule" />
</div>

## S&OP Plan: Demand, Production and Capacity

<small>Predictive · monthly S&OP plan</small>

<LineChart data={sop} x=month y={['demand', 'production', 'capacity']} yFmt=num0 yAxisTitle="tonnes of powder"
    colorPalette={['#e8590c', '#236aa4', '#9aa5b1']} title="Demand plan vs production plan vs capacity" />

## Rough-Cut Capacity: Fermenter Load

<small>Predictive · next 26 weeks · fermenters are the constraint</small>

<BarChart data={load} x=week y=load_h series=status sort=false yAxisTitle="fermenter hours"
    colorPalette={['#c92a2a', '#236aa4']} title="Weekly fermenter hours needed">
    <ReferenceLine data={load.slice(0, 1)} y=capacity_h label="Capacity" color=warning lineType=dashed />
</BarChart>

## Projected Available Balance

<small>Predictive · projected stock vs safety stock</small>

<LineChart data={stock} x=week y=projected_stock yFmt=num0 yAxisTitle="tonnes" colorPalette={['#236aa4']}
    title="Projected powder stock vs safety stock">
    <ReferenceLine data={stock.slice(0, 1)} y=safety_stock label="Safety stock" color=negative lineType=dashed />
    <ReferenceArea data={meta} xMin=plan_start xMax=dtf_end label="Frozen" color=info />
    <ReferenceArea data={meta} xMin=dtf_end xMax=ptf_end label="Slushy" color=warning />
</LineChart>

## Planner Action Messages

<small>Prescriptive · plan exceptions and suggested actions</small>

<DataTable data={actions} rows=10>
    <Column id=week title="Week" fmt="d mmm yyyy" />
    <Column id=exception title="Exception" />
    <Column id=detail title="Detail" />
    <Column id=action title="Suggested action" />
</DataTable>

<LinkButton url='/supply/master-schedule'>Master schedule</LinkButton>
<LinkButton url='/supply/scenarios'>Scenarios</LinkButton>

<Details title="Definitions">

- **Forward plan:** re-run from current ERP stock, open orders and the demand plan through 2027.
- **S&OP (chase):** production follows demand plus half a month of cover, up to capacity (3 × 300 m³ fermenters).
- **Rough-cut capacity:** fermenter hours needed vs available each week.
- **Time fences:** frozen = no changes; slushy = changes need planner approval.
- **Projected stock:** on hand + supply − demand (orders only inside the frozen zone, then the greater of forecast and orders).

</Details>
