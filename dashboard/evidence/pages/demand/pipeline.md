---
sidebar_position: 2
title: Sales pipeline
---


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

<div><small>Descriptive · new business only · mock deals</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={pipe_tiles} value=open_deals title="Open deals" />
<BigValue data={pipe_tiles} value=open_tonnes fmt=num0 title="Open volume (t/yr)" />
<BigValue data={pipe_tiles} value=weighted_tonnes fmt=num0 title="Probability-weighted (t/yr)" />
<BigValue data={pipe_tiles} value=win_rate fmt=pct0 title="Win rate (closed deals)" />
</div>

<FunnelChart data={open_funnel} nameCol=stage valueCol=deals showPercent=true legend=false
    title="Open deals by stage" />

<small>Diagnostic · closed deals by the furthest stage reached</small>

<BarChart data={reach} x=stage y=share_reached yFmt=pct0 sort=false colorPalette={['#236aa4']}
    title="Share of closed deals reaching each stage" />

<BarChart data={lost} x=stage y=deals series=lost_reason type=stacked sort=false
    title="Where and why deals are lost" />

<Details title="Definitions">

- **Stages:** New → Qualified → Sampling → Proposition → Negotiation → Won. Lost deals keep the stage they were lost at.
- **Win rate:** won ÷ (won + lost). **Weighted volume:** annual kg × stage win probability.
- Small accounts are served through the distributor.

</Details>
