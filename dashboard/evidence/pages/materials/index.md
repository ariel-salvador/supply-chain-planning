---
sidebar_position: 4
title: Materials planning & suppliers
---

```sql actions
select item as material, status, action, supplier, lead_time_weeks, on_hand, kanban_min, kanban_max,
       order_by, first_shortage, suggested_qty, uom, weeks_of_cover,
       -- text, not a date: a blank date column renders as 1 Jan 1970
       coalesce(strftime(first_shortage, '%-d %b %y'), 'Beyond 26 wks') as runs_out
from pps.plan_material_actions
```

```sql cover
-- weeks until each material runs out with only the open orders, vs the supplier's lead time
with start as (select min(week) as w from pps.plan_material_projection)
select item as material,
       coalesce(date_diff('week', (select w from start), first_shortage), 26) as weeks_until_empty,
       lead_time_weeks
from pps.plan_material_actions order by weeks_until_empty
```

```sql lines
select * from pps.purchase_lines
where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
```

```sql by_supplier
select supplier, supplier_status, avg(case when on_time and in_full then 1.0 else 0 end) as otif,
       sum(spend_usd) as spend_usd
from ${lines} group by 1, 2 order by spend_usd desc
```

```sql ppv_quarter
select quarter,
       case when product_code = 'GLUCOSE' then 'Glucose (corn index)'
            when product_code in ('NH3', 'AMSULF') then 'Nitrogen chemicals'
            else 'Other materials' end as material_group,
       sum(ppv_usd) as ppv_usd
from pps.purchase_lines group by 1, 2 order by 1
```

```sql tiles
select
    (select count(*) filter (where first_shortage is null
                                    or first_shortage >= (select min(week) from pps.plan_material_projection) + interval 28 day)
     from ${actions}) / (select count(*) from ${actions}) as covered_share,
    (select count(*) from ${actions} where status in ('Expedite', 'Order now')) as order_now,
    (select avg(case when on_time and in_full then 1.0 else 0 end) from ${lines}) as supplier_otif,
    (select sum(ppv_usd) from ${lines}) as ppv_usd
```

<div><small>Forward plan vs reorder levels · supplier figures last 12 months</small></div>

<div class="grid grid-cols-2 lg:grid-cols-4">
<BigValue data={tiles} value=covered_share title="Covered by open orders, 4 weeks" fmt=pct0 />
<BigValue data={tiles} value=order_now title="Orders to place this week" fmt=num0 />
<BigValue data={tiles} value=supplier_otif title="Supplier on time in full" fmt=pct1 link="/materials/suppliers" />
<BigValue data={tiles} value=ppv_usd title="Price variance vs standard" fmt=usd0k link="/materials/price-variance" />
</div>

## Purchase Recommendations

<small>Prescriptive · most urgent first</small>

<DataTable data={actions} rows=16>
    <Column id=material title="Material" />
    <Column id=status title="Status" />
    <Column id=order_by title="Order by" fmt="d mmm yy" />
    <Column id=suggested_qty title="Suggested qty" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=supplier title="Supplier" />
    <Column id=lead_time_weeks title="Lead time (wk)" />
    <Column id=runs_out title="Runs out (no order)" />
</DataTable>

## Weeks of Supply vs Lead Time

<small>Predictive · weeks of cover vs supplier lead time (26 = beyond the horizon)</small>

<BarChart data={cover} x=material y={['weeks_until_empty', 'lead_time_weeks']} type=grouped swapXY=true sort=false
    colorPalette={['#236aa4', '#e8590c']} yAxisTitle="weeks" title="Weeks of cover vs supplier lead time" />

## Supplier On Time In Full (OTIF)

<small>Diagnostic · PO lines on time in full, last 12 months</small>

<BarChart data={by_supplier} x=supplier y=otif swapXY=true sort=false yFmt=pct0 yMax=1
    colorPalette={['#236aa4']} title="Supplier on time in full" />

## Purchase Price Variance (PPV)

<small>Diagnostic · vs standard cost, by quarter (above zero = paid more)</small>

<BarChart data={ppv_quarter} x=quarter y=ppv_usd series=material_group type=stacked yFmt=usd0k
    colorPalette={['#236aa4', '#e8590c', '#8dacbf']} title="Purchase price variance by quarter" />

<LinkButton url='/materials/clear-to-build'>Clear to build</LinkButton>
<LinkButton url='/materials/suppliers'>Supplier scorecard</LinkButton>
<LinkButton url='/materials/price-variance'>Price variance</LinkButton>

<Details title="Definitions">

- **Kanban levels:** reorder at **min** (lead-time usage + safety stock at 95% service), order up to **max** (min + one lot).
- **Expedite:** runs out before a normal order could arrive.
- **Covered by open orders:** materials that last four weeks on open POs alone.
- **Supplier on time in full:** lines received by the promised week, in full.
- **Price variance:** (price paid − standard) × quantity; standards set each January.

</Details>
