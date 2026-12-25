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

```sql oee_base
select * from pps.oee_base
```

```sql oee_q
with q as (
    select date_trunc('quarter', d) as quarter, sum(run_h) as run_h, sum(down_h) as down_h,
           sum(produced) as produced, sum(standard) as standard, sum(scrapped) as scrapped
    from ${oee_base} group by 1
)
select quarter,
       run_h / (run_h + down_h)                 as availability,
       produced / standard                      as performance,
       (produced - scrapped) / produced         as quality,
       run_h / (run_h + down_h) * produced / standard * (produced - scrapped) / produced as oee
from q
where quarter < (select date_trunc('quarter', max(date_start)) from ${ferm})   -- whole quarters
order by 1
```

```sql oee_12
select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
         * (sum(produced) - sum(scrapped)) / sum(produced) as oee
from ${oee_base} where d > (select max(date_start) from ${ferm}) - interval 12 month
```

```sql qa_q
select date_trunc('quarter', date_finished) as quarter,
       avg(release_days)                     as release_days,
       avg(right_first_time::int)            as right_first_time
from pps.qa_release
where date_finished < (select date_trunc('quarter', max(date_finished)) from pps.qa_release)   -- whole quarters
group by 1 order by 1
```

```sql qa_causes
select retest_cause as cause, count(*) as lots from pps.qa_release where retest_cause <> '' group by 1 order by 2 desc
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

```sql util
select month, batches_started / nullif(capacity_batches, 0) as utilization,
       case when month = '2025-08-01' then 'Shutdown + glucose outage'
            when month(month) = 8 then 'Planned shutdown'
            when month = '2025-03-01' then 'Contamination: fermenter down'
            else '' end as event
from ${monthly} order by month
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

<div><small>Fermentation, last 12 months</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=attainment title="Schedule attainment" fmt=pct1 comparison=attainment_gap comparisonTitle="vs 95% target" comparisonFmt=pct1 link="/production/batch-log" />
<BigValue data={oee_12} value=oee title="OEE" fmt=pct1 />
<BigValue data={tiles} value=lost_usd_k title="Yield loss ($k)" fmt=num0 link="/production/batch-log" />
<BigValue data={tiles} value=utilization title="Fermenter utilization" fmt=pct0 link="/production/batch-log" />
</div>

## Fermenter Utilization

<small>Descriptive · batches started ÷ capacity · hover a month for events</small>

<Chart data={util} x=month yFmt=pct0 yMax=1 title="Fermenter utilization by month"
    echartsOptions={{tooltip: {formatter: (params) => {
        const ps = Array.isArray(params) ? params : [params];
        const t = new Date(ps[0].axisValue);
        const row = util.find(r => new Date(r.month).getTime() === t.getTime());
        const v = Array.isArray(ps[0].value) ? ps[0].value[1] : ps[0].value;
        const out = ['<b>' + t.toLocaleDateString('en-US', {month: 'short', year: 'numeric', timeZone: 'UTC'}) + '</b>',
                     ps[0].marker + ' Utilization: ' + Math.round(v * 100) + '%'];
        if (row && row.event) out.push('<i>' + row.event + '</i>');
        return out.join('<br/>');
    }}}}>
    <Bar y=utilization fillColor='#236aa4' />
</Chart>

## Overall Equipment Effectiveness (OEE)

<small>Diagnostic · by quarter · OEE = availability × performance × quality · hover for the breakdown</small>

<Chart data={oee_q} x=quarter yFmt=pct0 yMin=0.5 yMax=1 legend=false title="Fermenter OEE by quarter"
    echartsOptions={{tooltip: {formatter: (params) => {
        const ps = Array.isArray(params) ? params : [params];
        const t = new Date(ps[0].axisValue);
        const row = oee_q.find(r => new Date(r.quarter).getTime() === t.getTime());
        if (!row) return '';
        const pc = (x) => (x * 100).toFixed(1) + '%';
        return ['<b>Q' + (Math.floor(t.getUTCMonth() / 3) + 1) + ' ' + t.getUTCFullYear() + '</b>',
                ps[0].marker + ' OEE: ' + pc(row.oee),
                'Availability: ' + pc(row.availability),
                'Performance: ' + pc(row.performance),
                'Quality: ' + pc(row.quality)].join('<br/>');
    }}}}>
    <Bar y=oee fillColor='#236aa4' />
</Chart>

## Quality Release

<small>Diagnostic · powder lots, by quarter · a failed test means a retest and a week's hold</small>

<BarChart data={qa_q} x=quarter y=right_first_time yFmt=pct0 yMin=0.7 yMax=1 sort=false colorPalette={['#236aa4']}
    title="Right first time" />

<BarChart data={qa_causes} x=cause y=lots swapXY=true sort=false colorPalette={['#e8590c']}
    title="Retests by cause, all years" />

## Schedule Attainment

<small>Descriptive · batches started in their planned week, by quarter</small>

<BarChart data={attain_q} x=quarter y=attainment yFmt=pct0 yMin=0.8 yMax=1 sort=false colorPalette={['#236aa4']}
    title="Batches started on plan">
    <ReferenceLine data={attain_q.slice(0, 1)} y=target label="Target" color=warning lineType=dashed />
</BarChart>

## Yield Loss by Cause

<small>Diagnostic · tonnes lost vs standard batch, all years</small>

<BarChart data={losses} x=cause y=lost_t swapXY=true sort=false yFmt=num0 yAxisTitle="tonnes of broth lost"
    colorPalette={['#c92a2a']} title="Yield loss by cause" />

## Late Starts by Reason

<small>Diagnostic · all years</small>

<BarChart data={late} x=reason y=batches swapXY=true sort=false colorPalette={['#e8590c']}
    title="Late starts by reason" />

<LinkButton url='/production/schedule'>Production schedule</LinkButton>
<LinkButton url='/production/batch-log'>Batch log</LinkButton>

<Details title="Definitions">

- **Schedule attainment:** batches started in their planned week ÷ batches planned. Target 95% [mock].
- **OEE:** availability × performance × quality, fermenters only; planned shutdowns and idle time with no demand are excluded.
- **Availability:** batch run time ÷ (run time + downtime: late starts and a fermenter out of service).
- **Performance:** output ÷ standard batch (12,000 kg), i.e. yield.
- **Quality:** good output ÷ output (the contaminated batch was scrapped).
- **Yield loss:** standard − actual output, at standard cost.
- **Right first time:** powder lots released by QA without a retest ÷ lots made.
- **QA release time:** lot finished to QA release, about 4 days, plus a week for a retest.
- **Utilization:** batches started ÷ batches the fermenters could run that month.
- Batch outcomes and causes are [mock].

</Details>
