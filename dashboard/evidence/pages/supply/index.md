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

**Can we make what's planned over the next 12 months, and where is the constraint?**

<div><small>Forward plan re-run from the ERP: stock on hand, open orders and the FY2027 demand plan · each tile opens its detail</small></div>

<BigValue data={tiles} value=load_13w title="Fermenter load, next 13 weeks" fmt=pct0 link="/supply/master-schedule" />
<BigValue data={tiles} value=peak_month_util title="Peak month, FY2027" fmt=pct0 comparison=peak_month comparisonTitle="" link="/supply/scenarios" />
<BigValue data={tiles} value=min_stock_t title="Lowest projected stock (t)" fmt=num1 comparison=min_stock_vs_ss comparisonTitle="t above safety stock" comparisonFmt=num1 link="/supply/master-schedule" />
<BigValue data={tiles} value=open_actions title="Planner actions" fmt=num0 link="/supply/master-schedule" />

## Demand, production and capacity

<small>Predictive · S&OP by month: the production plan chases the demand plan within fermenter capacity</small>

<LineChart data={sop} x=month y={['demand', 'production', 'capacity']} yFmt=num0 yAxisTitle="tonnes of powder"
    colorPalette={['#e8590c', '#236aa4', '#9aa5b1']} title="Demand plan vs production plan vs capacity" />

## Fermenter load vs capacity

<small>Predictive · rough-cut capacity, next 26 weeks: the fermenters are the plant's constraint</small>

<BarChart data={load} x=week y=load_h series=status sort=false yAxisTitle="fermenter hours"
    colorPalette={['#c92a2a', '#236aa4']} title="Weekly fermenter hours needed">
    <ReferenceLine data={load.slice(0, 1)} y=capacity_h label="Capacity" color=warning lineType=dashed />
</BarChart>

## Projected finished stock

<small>Predictive · projected available balance against safety stock · frozen and slushy zones are inside the time fences</small>

<LineChart data={stock} x=week y=projected_stock yFmt=num0 yAxisTitle="tonnes" colorPalette={['#236aa4']}
    title="Projected powder stock vs safety stock">
    <ReferenceLine data={stock.slice(0, 1)} y=safety_stock label="Safety stock" color=negative lineType=dashed />
    <ReferenceArea data={meta} xMin=plan_start xMax=dtf_end label="Frozen" color=info />
    <ReferenceArea data={meta} xMin=dtf_end xMax=ptf_end label="Slushy" color=warning />
</LineChart>

## What should the planner do?

<small>Prescriptive · exceptions from the plan and the scenarios, with a suggested action</small>

<DataTable data={actions} rows=10>
    <Column id=week title="Week" fmt="d mmm yyyy" />
    <Column id=exception title="Exception" />
    <Column id=detail title="Detail" />
    <Column id=action title="Suggested action" />
</DataTable>

<LinkButton url='/supply/master-schedule'>Master schedule: week by week, available-to-promise</LinkButton>
<LinkButton url='/supply/scenarios'>Scenarios: pipeline and a fourth fermenter</LinkButton>

<Details title="Definitions">

- **Forward plan:** the engine re-run from the ERP position at the end of the actuals:
  stock on hand, open customer and purchase orders, fermented broth waiting for downstream
  (a firm powder receipt in week 1), and the ERP demand plan through December 2027.
- **S&OP (chase):** monthly production follows demand while keeping half a month of
  cover, capped by fermenter capacity (3 × 300 m³, 144 h per batch, 96% uptime).
- **Rough-cut capacity:** fermenter hours needed per week for the planned batches vs
  hours available. Batches move earlier to smooth peaks; the current week can't move.
- **Time fences:** frozen = inside the demand time fence (customer orders only, no
  changes); slushy = inside the planning time fence (changes need a planner's approval).
- **Projected stock:** on hand + firm + planned supply − projected demand: booked orders
  only inside the demand time fence, then the greater of forecast and orders.

</Details>
