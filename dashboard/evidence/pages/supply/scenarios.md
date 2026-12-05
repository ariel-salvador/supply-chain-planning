---
sidebar_position: 2
title: Scenarios
---

```sql util
select month, scenario, utilization from pps.plan_scenarios where days >= 28 order by scenario_no, month
```

```sql summary
select scenario,
       sum(demand) filter (where year(month) = 2027) / 1000                     as demand_2027_t,
       sum(production) filter (where year(month) = 2027) / 1000                 as production_2027_t,
       max(utilization)                                                          as peak_utilization,
       count(*) filter (where capacity_limited)                                  as months_capacity_limited,
       count(*) filter (where stockout)                                          as months_with_stockout
from pps.plan_scenarios group by scenario, scenario_no order by scenario_no
```

<small>Same starting point, one change at a time.</small>

## Fermenter utilisation by scenario

<small>Predictive · monthly · 100% = all fermenters busy</small>

<LineChart data={util} x=month y=utilization series=scenario yFmt=pct0 yMax=1.05
    colorPalette={['#236aa4', '#e8590c', '#c92a2a', '#2f9e44']} title="Utilisation by month">
    <ReferenceLine y=1 label="Full" color=negative lineType=dashed />
</LineChart>

## What each scenario means

<DataTable data={summary} rows=4>
    <Column id=scenario title="Scenario" />
    <Column id=demand_2027_t title="Demand 2027 (t)" fmt=num0 />
    <Column id=production_2027_t title="Production 2027 (t)" fmt=num0 />
    <Column id=peak_utilization title="Peak utilisation" fmt=pct0 />
    <Column id=months_capacity_limited title="Months short of capacity" />
    <Column id=months_with_stockout title="Months with a stockout" />
</DataTable>

<Details title="Scenarios">

- **ERP plan:** the 2027 demand plan.
- **+ weighted pipeline:** open deals × win probability.
- **+ every open deal:** every open deal won.
- **+1 fermenter:** every open deal, with a fourth fermenter.

</Details>
