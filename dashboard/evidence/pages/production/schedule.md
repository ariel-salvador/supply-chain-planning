---
sidebar_position: 1
title: Production schedule
---

```sql orders
select mo_ref, product_code, status, status_order, resource, qty, start, finish,
       coalesce(erp_availability, '-') as erp_availability,
       coalesce(ctb_status, '-') as ctb_status,
       case ctb_status when 'Clear' then 0 when 'Short' then 2 else 1 end as ctb_score,
       nullif(limiting_part, '') as limiting_part,
       -- broth is due downstream the Monday after its planned week
       case when product_code = 'BLG-FERM'
            then greatest(0, date_diff('hour', plan_week + interval 7 day + interval 8 hour, finish)) / 24.0 end as days_late
from pps.plan_schedule order by start, resource, mo_ref
```

```sql stage
select stage, stage_order, sum(value_usd) as value_usd, sum(qty) filter (where uom = 'kg') as kg
from pps.plan_inventory_stage group by 1, 2 order by 2
```

```sql tiles
select count(*) filter (where status = 'In progress')                       as in_progress,
       count(*) filter (where status = 'Firm')                              as firm,
       (select value_usd from ${stage} where stage = 'Work in Process')     as wip_usd,
       (select kg from ${stage} where stage = 'Quality Hold')               as held_kg,
       count(*) filter (where ctb_status = 'Short')                         as short,
       count(*)                                                             as total,
       count(*) filter (where days_late > 0)                                as ferm_late,
       count(*) filter (where product_code = 'BLG-FERM')                    as ferm,
       max(days_late)                                                       as max_late,
       min(start) filter (where ctb_status = 'Short')                       as first_short,
       arg_min(limiting_part, start) filter (where ctb_status = 'Short')    as first_part,
       (select min(start) from pps.plan_schedule)                           as as_of
from ${orders}
```

```sql ferm
select resource, mo_ref, status, start, finish from ${orders}
where resource like 'Fermenter%' order by resource, start
```

<script>
    $: t = tiles?.[0] ?? {};
    $: v = {
        as_of: fmt(t.as_of, 'd mmm yyyy'),
        late: fmt(t.ferm_late, 'num0'), ferm: fmt(t.ferm, 'num0'), max: fmt(t.max_late, 'num0'),
        short: fmt(t.short, 'num0'), total: fmt(t.total, 'num0'),
        first: fmt(t.first_short, 'd mmm'), part: t.first_part
    };
    const colour = { 'In progress': '#236aa4', 'Firm': '#45a1bf', 'Planned': '#bcd3e0' };
    $: rows = ['Fermenter 3', 'Fermenter 2', 'Fermenter 1'];
    $: gantt = {
        tooltip: { formatter: (p) => `${p.data.name}<br/>${p.data.status}` },
        grid: { left: 90, right: 24, top: 8, bottom: 28 },
        // numeric axis in ms so ticks fall on each Monday
        xAxis: { type: 'value', min: ferm?.length ? new Date(ferm[0].start).setHours(0, 0, 0, 0) : undefined,
                 interval: 7 * 864e5, splitLine: { show: true },
                 axisLabel: { formatter: (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) } },
        yAxis: { type: 'category', data: rows, axisTick: { show: false } },
        series: [{
            type: 'custom',
            renderItem: (params, api) => {
                const y = api.coord([0, api.value(0)])[1];
                const a = api.coord([api.value(1), 0])[0];
                const b = api.coord([api.value(2), 0])[0];
                const h = api.size([0, 1])[1] * 0.6;
                return { type: 'rect', shape: { x: a + 2, y: y - h / 2, width: Math.max(b - a - 4, 1), height: h, r: 2 },
                         style: { fill: api.visual('color') } };
            },
            encode: { x: [1, 2], y: 0 },
            data: (ferm ?? []).map((r) => ({
                name: r.mo_ref, status: r.status,
                value: [rows.indexOf(r.resource), new Date(r.start).getTime(), new Date(r.finish).getTime()],
                itemStyle: { color: colour[r.status] }
            }))
        }]
    };
</script>

<div><small>Open production orders, next 4 weeks · as of {v.as_of}</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=in_progress title="Batches in progress" fmt=num0 />
<BigValue data={tiles} value=firm title="Firm batches" fmt=num0 />
<BigValue data={tiles} value=wip_usd title="Work in process" fmt=usd0k link="/inventory" />
<BigValue data={tiles} value=held_kg title="On quality hold (kg)" fmt=num0 link="/inventory" />
</div>

- {v.late} of {v.ferm} fermentation batches finish after their broth is due downstream, up to {v.max} days late: the fermenters are full.
- {v.short} of {v.total} batches are short of a part, from {v.first}; the first limiting part is {v.part}.

## Fermenter Schedule

<small>Descriptive · one batch per fermenter at a time · dark in progress, mid firm, light planned</small>

<ECharts config={gantt} height="170px" />

## Production Schedule by Order

<small>Diagnostic · ERP component status and clear to build per order</small>

<DataTable data={orders} rows=all>
    <Column id=mo_ref title="Order" />
    <Column id=product_code title="Product" />
    <Column id=status title="Status" />
    <Column id=resource title="Resource" />
    <Column id=qty title="Qty (kg)" fmt=num0 />
    <Column id=start title="Start" fmt="d mmm HH:MM" />
    <Column id=finish title="Finish" fmt="d mmm HH:MM" />
    <Column id=days_late title="Days late" fmt=num1 />
    <Column id=erp_availability title="ERP status" />
    <Column id=ctb_status title="Clear to build" contentType=colorscale scaleColumn=ctb_score colorMin=0 colorMax=2
        colorScale={['#cfeedd', '#fff0b8', '#f9c9c9']} />
    <Column id=limiting_part title="Limiting part" />
</DataTable>

<LinkButton url='/materials/clear-to-build'>Clear to build</LinkButton>

<Details title="Definitions">

- **Planned:** outside the 2-week planning fence; draft in the ERP and free to move.
- **Firm:** starts inside the fence; confirmed, materials reserved.
- **In progress:** started; materials issued to the batch.
- **ERP status:** the ERP's own check of the order's components: Ready, Expected (on an open PO) or Late.
- **Clear to build:** every purchased part covered by stock or open POs due by the order week's start.
- **Days late:** for fermentation, how long after its broth is due downstream (the Monday after its planned week) the batch finishes.
- **Work in process:** materials issued to running batches plus broth waiting for downstream, at standard cost.
- **Quality hold:** finished powder waiting for QA release; not available to ship.

</Details>
