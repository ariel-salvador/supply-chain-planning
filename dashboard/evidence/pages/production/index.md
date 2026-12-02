---
sidebar_position: 3
title: Production planning
---

```sql monthly
select * from pps.production_monthly
```

```sql ferm
select * from pps.production_batches where step = 'Fermentation'
```

```sql tiles
with last12 as (
    select * from ${ferm} where date_start > (select max(date_start) from ${ferm}) - interval 12 month
)
select
    count(*) filter (where on_plan) / count(*)                       as attainment,
    count(*) filter (where on_plan) / count(*)
      - (select target from pps.targets where kpi = 'schedule_attainment') as attainment_gap,
    sum(qty_produced) / sum(standard_qty)                            as yield_pct,
    sum(lost_usd) / 1000                                             as lost_usd_k,
    (select sum(batches_started) / sum(capacity_batches) from pps.production_monthly
      where month > (select max(month) from pps.production_monthly) - interval 12 month) as utilization
from last12
```

```sql trend
select month, batches_started, capacity_batches, attainment,
       (select target from pps.targets where kpi = 'schedule_attainment') as target
from ${monthly}
```

```sql attain_q
select date_trunc('quarter', month) as quarter, sum(started_on_plan) / sum(batches_planned) as attainment,
       (select target from pps.targets where kpi = 'schedule_attainment') as target
from ${monthly} group by 1 order by 1
```

```sql losses
select issue as cause, count(*) as batches, sum(lost_kg) / 1000 as lost_t, sum(lost_usd) / 1000 as lost_usd_k
from ${ferm} where issue <> '' group by 1 order by lost_t desc
```

```sql late
select late_reason as reason, count(*) as batches from ${ferm} where late_reason <> '' group by 1 order by 2 desc
```

**Are we executing the schedule, and what goes wrong on the floor?**

<div><small>Fermentation, last 12 months · from the manufacturing orders in the ERP · each tile opens the batch log</small></div>

<BigValue data={tiles} value=attainment title="Schedule attainment" fmt=pct1 comparison=attainment_gap comparisonTitle="vs 95% target" comparisonFmt=pct1 link="/production/batch-log" />
<BigValue data={tiles} value=yield_pct title="Yield vs standard batch" fmt=pct1 link="/production/batch-log" />
<BigValue data={tiles} value=lost_usd_k title="Output lost vs standard ($k)" fmt=num0 link="/production/batch-log" />
<BigValue data={tiles} value=utilization title="Fermenter utilisation" fmt=pct0 link="/production/batch-log" />

## Fermenter use

<small>Descriptive · batches started vs capacity by month · capacity drops in August for the plant shutdown, and in March 2025 when a fermenter was down after the contamination</small>

<Chart data={trend} x=month yAxisTitle="batches" title="Batches started vs fermenter capacity">
    <Bar y=batches_started name="Batches started" fillColor='#236aa4' />
    <Line y=capacity_batches name="Capacity" lineColor='#e8590c' lineType=dashed />
</Chart>

## Schedule attainment

<small>Descriptive · share of planned fermentation starts that began in their planned week, by quarter</small>

<BarChart data={attain_q} x=quarter y=attainment yFmt=pct0 yMin=0.8 yMax=1 sort=false colorPalette={['#236aa4']}
    title="Batches started on plan">
    <ReferenceLine data={attain_q.slice(0, 1)} y=target label="Target" color=warning lineType=dashed />
</BarChart>

## What goes wrong on the floor?

<small>Diagnostic · output lost against the standard batch, by cause (all years) · contamination scraps a whole batch</small>

<BarChart data={losses} x=cause y=lost_t swapXY=true sort=false yFmt=num0 yAxisTitle="tonnes of broth lost"
    colorPalette={['#c92a2a']} title="Lost output by cause" />

<small>Diagnostic · why planned starts slipped a week (all years)</small>

<BarChart data={late} x=reason y=batches swapXY=true sort=false colorPalette={['#e8590c']}
    title="Late starts by reason" />

<LinkButton url='/production/batch-log'>Batch log: every batch, yields and cycle times</LinkButton>

<Details title="Definitions">

- **Schedule attainment:** fermentation batches started in the week the plan scheduled
  them ÷ batches planned. Target 95% [mock; practitioner bar from the KPI research].
- **Yield vs standard:** broth produced ÷ the BOM's standard batch (12,000 kg of rBLG),
  all batches including the contaminated one.
- **Output lost:** standard − actual output, valued at the year's standard cost of broth.
  Inputs are used in full whatever a batch yields, so lost output is a cost.
- **Utilisation:** batches started ÷ batches the fermenters could run (3 × 300 m³, 144 h
  per batch, 96% uptime; 0 in the shutdown week).
- All batch outcomes, causes and the yearly shutdown are [mock] (ADR 0025).

</Details>
