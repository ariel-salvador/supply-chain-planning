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

```sql atp_sku
select week, case when sku = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack, atp / 1000 as atp_t
from pps.plan_mps_sku order by week, pack
```

<small>Master production schedule, next 26 weeks.</small>

## Available to promise

<small>Predictive · what sales can still promise each week</small>

<BarChart data={atp} x=week y={['booked_orders', 'available_to_promise']} type=stacked sort=false yFmt=num1
    colorPalette={['#9aa5b1', '#236aa4']} yAxisTitle="tonnes" title="Booked orders and available to promise" />

## Available to promise by SKU

<small>Predictive · schedule split by SKU mix · zero means new orders wait for the next run</small>

<BarChart data={atp_sku} x=week y=atp_t series=pack type=grouped sort=false yFmt=num1 yAxisTitle="tonnes"
    colorPalette={['#236aa4', '#e8590c']} title="Available to promise, 25 kg bag vs bulk bag" />

## The schedule, week by week

<small>Descriptive · tonnes of powder</small>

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

- **Demand used:** orders only in the frozen zone, then the greater of forecast and orders.
- **Firm supply:** open manufacturing orders. **Planned supply:** scheduled by the plan.
- **ATP:** supply not yet committed to orders, until the next supply arrives.

</Details>
