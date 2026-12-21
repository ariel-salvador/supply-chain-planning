---
sidebar_position: 1
title: Clear to build
---

```sql tiles
select ctb_pct, short_lines, short_inside_lead_time, revenue_at_risk, weeks, as_of from pps.plan_ctb_summary
```

```sql builds
select product, stage, need_date, planned_qty, can_do_qty, uom,
       case flag when 'green' then 'Clear' when 'yellow' then 'Clear, at risk' else 'Short' end as status,
       case flag when 'green' then 0 when 'yellow' then 1 else 2 end as flag_score,
       nullif(limiting_part, '') as limiting_part, revenue_at_risk, reason
from pps.plan_ctb_builds order by need_date, stage desc, product
```

```sql shortages
select part, description, build, need_date, qty_short, uom, supplier, recovery_po, recovery_date, days_late,
       action, revenue_at_risk, 2 as flag_score
from pps.plan_ctb_shortages order by need_date, revenue_at_risk desc, part
```

```sql notes
select count(*) filter (where not ctb)                                             as short_orders,
       count(*)                                                                    as orders,
       min(need_date) filter (where not ctb)                                       as first_short,
       count(distinct stage) filter (where not ctb)                                as short_stages,
       min(stage) filter (where not ctb)                                           as short_stage,
       (select count(*) from pps.plan_ctb_shortages where needed_inside_lead_time) as inside_lt,
       (select count(*) from pps.plan_ctb_shortages where recovery_po is not null) as with_po,
       (select min(action) from pps.plan_ctb_shortages)                           as first_action
from pps.plan_ctb_builds
```

<script>
    $: n = notes?.[0] ?? {};
    $: as_of = fmt(tiles?.[0]?.as_of, 'd mmm yyyy');
    $: v = {
        short: fmt(n.short_orders, 'num0'),
        orders: fmt(n.orders, 'num0'),
        first: fmt(n.first_short, 'd mmm'),
        where: n.short_stages == 1 ? 'all ' + (n.short_stage ?? '').toLowerCase() + ' batches' : 'across stages',
        lead: n.inside_lt > 0
            ? fmt(n.inside_lt, 'num0') + ' short lines are inside their lead time: expedite or buy from the backup supplier.'
            : 'None is inside its supplier lead time, so ordering by the dates shown clears every shortage.'
    };
</script>

<div><small>Production orders starting in the next 4 weeks · as of {as_of}</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=ctb_pct title="Clear to build" fmt=pct0 />
<BigValue data={tiles} value=short_lines title="Short part lines" fmt=num0 />
<BigValue data={tiles} value=short_inside_lead_time title="Short inside lead time" fmt=num0 />
<BigValue data={tiles} value=revenue_at_risk title="Revenue at risk" fmt=usd0k />
</div>

{#if n.short_orders > 0}

- {v.short} of {v.orders} orders are short, {v.where}, from {v.first}.
- {v.lead}

{/if}

## Clear to Build by Production Order

<small>Diagnostic · supply allocated to orders in start-date order</small>

<DataTable data={builds} rows=all>
    <Column id=product title="Product" />
    <Column id=status title="Status" contentType=colorscale scaleColumn=flag_score colorMin=0 colorMax=2
        colorScale={['#cfeedd', '#fff0b8', '#f9c9c9']} />
    <Column id=stage title="Stage" />
    <Column id=need_date title="Start" fmt="d mmm yy" />
    <Column id=planned_qty title="Planned (kg)" fmt=num0 />
    <Column id=can_do_qty title="Can do (kg)" fmt=num0 />
    <Column id=limiting_part title="Limiting part" />
    <Column id=revenue_at_risk title="Revenue at risk" fmt=usd0k />
</DataTable>

## Shortage Report

<small>Prescriptive · soonest need first</small>

<DataTable data={shortages} rows=12>
    <Column id=part title="Part" contentType=colorscale scaleColumn=flag_score colorMin=0 colorMax=2
        colorScale={['#cfeedd', '#fff0b8', '#f9c9c9']} />
    <Column id=description title="Description" />
    <Column id=build title="Blocks" />
    <Column id=need_date title="Needed" fmt="d mmm yy" />
    <Column id=qty_short title="Short" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=supplier title="Supplier" />
    <Column id=recovery_po title="Recovery PO" />
    <Column id=recovery_date title="PO due" fmt="d mmm yy" />
    <Column id=days_late title="Days late" fmt=num0 />
    <Column id=revenue_at_risk title="Revenue at risk" fmt=usd0k />
    <Column id=action title="Action" />
</DataTable>

<Details title="Definitions">

- **Clear to build (CTB):** every purchased part on the order is covered by stock or open POs due by its start date.
- **Can do:** units the order can make now: the lowest, over its parts, of allocated supply ÷ quantity per unit.
- **Limiting part:** the part that sets the can-do.
- **Allocation:** supply goes to orders in start-date order, so a shared part is never counted twice.
- **Recovery PO:** the first open PO after the start date that covers this order and the ones before it.
- **Revenue at risk:** (planned − can do) × sell price, last 3 months; a fermentation batch at the powder it makes.
- **Colours:** red short; yellow clear but a PO lands within 3 days of the start or the part has one supplier; green clear.

</Details>
