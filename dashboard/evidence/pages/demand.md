---
sidebar_position: 1
title: Demand planning
---

```sql demand
select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly
```

**How good is our forecast, and is it biased?** Accuracy, bias and the tracking signal
tell a demand planner whether to trust the forecast, and where to spend review time.

<Details title="Planned for this section">

| KPI / visual | Analytics type | Data |
|---|---|---|
| Forecast accuracy (1 − weighted error) and bias % at the supply lead time | Descriptive | ready |
| Tracking signal over time with ±4 limits | Diagnostic | ready |
| Forecast value added: statistical vs naive forecast | Diagnostic | ready |
| Accuracy by customer, stable vs volatile demand | Diagnostic | ready |
| Forecast with a prediction band | Predictive | needs engine export |

</Details>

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
