---
sidebar_position: 1
title: Clear to build
---

```sql tiles
select ctb_pct, short_lines, short_inside_lead_time, revenue_at_risk, weeks, as_of from pps.plan_ctb_summary
```

```sql builds
select b.build                                                             as order_ref,
       b.product, b.stage,
       coalesce(o.status, 'Not released')                                  as erp_status,
       o.resource,
       b.need_date, b.planned_qty, b.can_do_qty, b.uom,
       case b.flag when 'green' then 'Clear' when 'yellow' then 'At risk' else 'Short' end as status,
       case b.flag when 'green' then 0 when 'yellow' then 1 else 2 end     as flag_score,
       case when b.short_parts > 1 then b.limiting_part || ' (+' || (b.short_parts::int - 1) || ' more)'
            else nullif(b.limiting_part, '') end                           as limiting_part,
       b.short_parts,
       case b.flag when 'green' then null
                   when 'red' then 'Short ' || b.short_parts::int || ' part' || case when b.short_parts > 1 then 's' else '' end
                        || '; can make ' || format('{:,.0f}', b.can_do_qty) || ' of ' || format('{:,.0f}', b.planned_qty) || ' ' || b.uom
                   else replace(b.reason, 'Clear only because a PO lands within 3 days: ', 'PO lands within 3 days of start: ') end as reason,
       b.revenue_at_risk
from pps.plan_ctb_builds b
left join pps.plan_schedule o on o.mo_ref = b.build
order by b.need_date, b.stage desc, b.build
```

```sql by_week
select strftime(date_trunc('week', need_date), 'Wk of %-d %b')              as week,
       date_trunc('week', need_date)                                       as week_start,
       case flag when 'green' then 'Clear' when 'yellow' then 'At risk' else 'Short' end as status,
       min(case flag when 'green' then 0 when 'yellow' then 1 else 2 end)  as status_order,
       count(*)                                                            as orders
from pps.plan_ctb_builds
group by all
order by week_start, status_order
```

```sql by_part
select part, any_value(description) as description, any_value(supplier) as supplier,
       count(distinct build)                                               as orders_blocked,
       sum(qty_short)                                                      as qty_short,
       any_value(uom)                                                      as uom,
       min(need_date)                                                      as first_need,
       min(action)                                                         as action
from pps.plan_ctb_shortages
group by part
order by orders_blocked desc, qty_short desc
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
       (select min(action) from pps.plan_ctb_shortages)                           as first_action,
       (select count(distinct part) from pps.plan_ctb_shortages)                  as short_parts,
       (select count(distinct supplier) from pps.plan_ctb_shortages)              as short_suppliers,
       (select any_value(supplier) from pps.plan_ctb_shortages)                   as short_supplier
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
        parts: fmt(n.short_parts, 'num0'),
        from_whom: n.short_suppliers == 1 ? 'all from ' + n.short_supplier : 'from ' + fmt(n.short_suppliers, 'num0') + ' suppliers',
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
<BigValue data={tiles} value=revenue_at_risk title="Revenue at risk" fmt=usd1m />
</div>

{#if n.short_orders > 0}

- {v.short} of {v.orders} orders are short, {v.where}, from {v.first}: {v.parts} parts, {v.from_whom}.
- {v.lead}

{/if}

## Clear to Build by Week

<small>Diagnostic · production orders by start week and material status</small>

<BarChart data={by_week} x=week y=orders series=status type=stacked yFmt=num0 sort=false yAxisTitle="Orders"
    seriesColors={{'Clear': '#2f9e6b', 'At risk': '#e0a800', 'Short': '#d64545'}} />

## Clear to Build by Production Order

<small>Diagnostic · every order on the schedule · supply allocated in start-date order</small>

<DataTable data={builds} rows=all>
    <Column id=order_ref title="Order" />
    <Column id=product title="Product" />
    <Column id=erp_status title="ERP status" />
    <Column id=resource title="Resource" />
    <Column id=need_date title="Start" fmt="d mmm yy" />
    <Column id=planned_qty title="Planned" fmt=num0 />
    <Column id=can_do_qty title="Can do" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=status title="Clear to build" contentType=colorscale scaleColumn=flag_score colorMin=0 colorMax=2
        colorScale={['#cfeedd', '#fff0b8', '#f9c9c9']} />
    <Column id=limiting_part title="Limiting part" />
    <Column id=reason title="Reason" />
    <Column id=revenue_at_risk title="Revenue at risk" fmt=usd0k />
</DataTable>

## Shortages by Part

<small>Diagnostic · orders each part blocks, next 4 weeks</small>

<DataTable data={by_part} rows=all>
    <Column id=part title="Part" />
    <Column id=description title="Description" />
    <Column id=supplier title="Supplier" />
    <Column id=orders_blocked title="Orders blocked" fmt=num0 />
    <Column id=qty_short title="Total short" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=first_need title="First needed" fmt="d mmm yy" />
    <Column id=action title="Action" />
</DataTable>

## Shortage Report

<small>Prescriptive · one line per part per order · soonest need first</small>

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
- **Order:** the production order number in the ERP. Each batch has its own; the lot number is assigned when it runs.
- **ERP status:** in progress (started, materials issued), firm (inside the 2-week fence, materials reserved), planned (free to move).
- **Can do:** how much the order can make now: the lowest, over its parts, of allocated supply ÷ quantity per unit.
- **Limiting part:** the part that sets the can-do; "+N more" counts the other short parts, listed in the Shortage Report.
- **At risk:** clear, but a PO it relies on lands within 3 days of the start, or a part has one supplier.
- **Allocation:** supply goes to orders in start-date order, so a shared part is never counted twice.
- **Recovery PO:** the first open PO after the start date that covers this order and the ones before it.
- **Revenue at risk:** (planned − can do) × sell price, last 3 months; a fermentation batch at the powder it makes.

</Details>
