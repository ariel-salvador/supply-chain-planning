---
sidebar_position: 1
title: Master schedule
---

```sql mps
select week, zone,
       forecast / 1000 as forecast, customer_orders / 1000 as orders, projected_demand / 1000 as projected_demand,
       firm_mps / 1000 as firm, planned_mps / 1000 as planned, projected_available_balance / 1000 as projected_stock,
       atp / 1000 as atp, safety_stock / 1000 as safety_stock
from pps.plan_mps order by week
```

```sql atp
select week, atp as available_to_promise, orders as booked_orders from ${mps}
```

<small>Detail behind Supply planning: the master production schedule for powder, 26 weeks, re-planned from the ERP.</small>

## Available to promise

<small>Predictive · what sales can still promise each week on top of booked orders (tonnes)</small>

<BarChart data={atp} x=week y={['booked_orders', 'available_to_promise']} type=stacked sort=false yFmt=num1
    colorPalette={['#9aa5b1', '#236aa4']} yAxisTitle="tonnes" title="Booked orders and available to promise" />

## The schedule, week by week

<small>Descriptive · tonnes of powder · frozen = inside the demand time fence, slushy = inside the planning time fence</small>

<DataTable data={mps} rows=26>
    <Column id=week title="Week" fmt="d mmm yy" />
    <Column id=zone title="Zone" />
    <Column id=forecast title="Forecast" fmt=num1 />
    <Column id=orders title="Orders" fmt=num1 />
    <Column id=projected_demand title="Demand used" fmt=num1 />
    <Column id=firm title="Firm supply" fmt=num1 />
    <Column id=planned title="Planned supply" fmt=num1 />
    <Column id=projected_stock title="Projected stock" fmt=num1 contentType=colorscale scaleColor=blue />
    <Column id=atp title="ATP" fmt=num1 />
</DataTable>

<Details title="How to read it">

- **Demand used:** inside the frozen zone (demand time fence), booked orders only; after
  it, the greater of forecast and booked orders.
- **Firm supply:** fermented broth already made, finishing downstream this week, and
  any open manufacturing orders. **Planned supply:** what the plan schedules after the
  planning time fence; inside it the planner firms orders by hand.
- **ATP (available to promise):** supply not yet committed to booked orders, counted
  forward until the next supply arrives.

</Details>
