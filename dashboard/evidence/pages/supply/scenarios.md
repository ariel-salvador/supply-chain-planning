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

<small>Same starting position, one change at a time. Prescriptive: where the constraint binds, and what it takes to relieve it.</small>

## Fermenter utilisation by scenario

<small>Predictive · S&OP utilisation by month; 100% = all three fermenters (four in the last scenario) busy</small>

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

- **ERP plan:** the FY2027 demand plan as held in the ERP.
- **+ weighted pipeline:** each open new-business deal adds its annual volume × its
  stage's win probability, from the week after its expected close.
- **+ every open deal:** an upper bound, every open deal won at full volume.
- **+1 fermenter, every open deal:** the same demand with a fourth 300 m³ fermenter.

</Details>
