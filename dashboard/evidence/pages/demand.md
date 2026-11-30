---
sidebar_position: 1
title: Demand planning
---

```sql demand
select month, ordered_kg as customer_orders, forecast_kg as forecast from pps.demand_monthly
```

**How good is our forecast, and is it biased?**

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
