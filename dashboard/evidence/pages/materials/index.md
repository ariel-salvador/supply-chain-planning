---
sidebar_position: 4
title: Materials planning & suppliers
---

```sql actions
select item as material, status, action, supplier, lead_time_weeks, on_hand, kanban_min, kanban_max,
       order_by, first_shortage, suggested_qty, uom, weeks_of_cover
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

**Will we have the materials we need, and are suppliers delivering?**

<div><small>Buyer's view of the forward plan from the ERP: stock, open purchase orders and planned use, against each material's kanban reorder level · supplier figures last 12 months</small></div>

<BigValue data={tiles} value=covered_share title="Covered by open orders, 4 weeks" fmt=pct0 />
<BigValue data={tiles} value=order_now title="Orders to place this week" fmt=num0 />
<BigValue data={tiles} value=supplier_otif title="Supplier on time in full" fmt=pct1 link="/materials/suppliers" />
<BigValue data={tiles} value=ppv_usd title="Price variance vs standard" fmt=usd0k link="/materials/price-variance" />

## What should the buyer order?

<small>Prescriptive · every purchased material, most urgent first: order by the earlier of reaching the reorder level and the supplier's lead time before stock runs out; order up to the kanban max</small>

<DataTable data={actions} rows=16>
    <Column id=material title="Material" />
    <Column id=status title="Status" />
    <Column id=order_by title="Order by" fmt="d mmm yy" />
    <Column id=suggested_qty title="Suggested qty" fmt=num0 />
    <Column id=uom title="Unit" />
    <Column id=supplier title="Supplier" />
    <Column id=lead_time_weeks title="Lead time (wk)" />
    <Column id=first_shortage title="Runs out (no order)" fmt="d mmm yy" />
</DataTable>

## How long until each material runs out?

<small>Predictive · weeks of cover from stock and open orders only, against the supplier's lead time (26 = beyond the plan horizon) · where cover is barely longer than the lead time, the order can't wait</small>

<BarChart data={cover} x=material y={['weeks_until_empty', 'lead_time_weeks']} type=grouped swapXY=true sort=false
    colorPalette={['#236aa4', '#e8590c']} yAxisTitle="weeks" title="Weeks of cover vs supplier lead time" />

## Are suppliers delivering?

<small>Diagnostic · share of purchase-order lines delivered on time and in full, last 12 months</small>

<BarChart data={by_supplier} x=supplier y=otif swapXY=true sort=false yFmt=pct0 yMax=1
    colorPalette={['#236aa4']} title="Supplier on time in full" />

## Are we paying more or less than planned?

<small>Diagnostic · purchase price variance against the yearly standard, by quarter (above zero = paid more)</small>

<BarChart data={ppv_quarter} x=quarter y=ppv_usd series=material_group type=stacked yFmt=usd0k
    colorPalette={['#236aa4', '#e8590c', '#8dacbf']} title="Purchase price variance by quarter" />

<LinkButton url='/materials/suppliers'>Supplier scorecard and reorder-level history</LinkButton>
<LinkButton url='/materials/price-variance'>Price variance by material and the 2025 outage</LinkButton>

<Details title="Definitions">

- **Kanban levels:** each purchased material reorders at its **min** (usage over the
  supplier's lead time plus safety stock at a 95% service level) up to its **max** (min +
  one order lot); both are reorder rules in the ERP (ADR 0019).
- **Order by:** the earlier of the week stock reaches the min and the supplier's lead time
  before stock would run out; usage comes in whole batches, so stock can go from above the
  min to empty in one week. **Expedite:** runs out before a normal order could arrive.
- **Covered by open orders:** share of materials that don't run out in the next four weeks
  with only the purchase orders already open (most chemicals are bought weekly, so they
  rely on next week's order). **Supplier on time in full:** lines received by the promised
  week, at the ordered quantity.
- **Price variance:** (price paid − standard cost) × quantity received; standards are set
  each January.

</Details>
