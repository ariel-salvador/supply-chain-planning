---
sidebar_position: 1
title: Supplier scorecard
---

```sql lines
select * from pps.purchase_lines
```

```sql by_supplier
select supplier, supplier_status,
       sum(spend_usd)                                               as spend_usd,
       count(distinct order_ref)                                    as orders,
       avg(case when on_time then 1.0 else 0 end)                   as on_time_pct,
       avg(case when in_full then 1.0 else 0 end)                   as in_full_pct,
       avg(case when on_time and in_full then 1.0 else 0 end)       as otif_pct,
       avg(greatest(date_diff('day', date_promised, date_received), 0)) filter (where not on_time) as avg_days_late,
       sum(ppv_usd)                                                 as ppv_usd
from ${lines} group by 1, 2 order by spend_usd desc
```

```sql weekly
select * from pps.inventory_weekly
```

```sql materials
select distinct product_code from ${weekly}
where kanban_max > 0 and product_code not like 'BLG-PWD%' order by 1
```

```sql kanban
select week, on_hand, kanban_min, kanban_max
from ${weekly} where product_code = '${inputs.material.value}' order by week
```

<small>Detail behind Materials planning: every purchase-order line since January 2023, from the ERP. Utilities are billed monthly and not scored.</small>

## Scorecard

<small>Diagnostic · preferred partners win the business by default; approved suppliers are the backups</small>

<DataTable data={by_supplier} rows=10>
    <Column id=supplier title="Supplier" />
    <Column id=supplier_status title="Status" />
    <Column id=spend_usd title="Spend" fmt=usd0k />
    <Column id=orders title="Orders" />
    <Column id=on_time_pct title="On time" fmt=pct0 contentType=colorscale />
    <Column id=in_full_pct title="In full" fmt=pct0 contentType=colorscale />
    <Column id=avg_days_late title="Days late (when late)" fmt=num1 />
    <Column id=ppv_usd title="Price variance" fmt=usd0k />
</DataTable>

## Would the kanban levels have fit the past?

<small>Diagnostic · stock history against the reorder levels set in November 2026 (they postdate the history)</small>

<Dropdown name=material data={materials} value=product_code defaultValue="NH3" title="Material" />

<LineChart data={kanban} x=week y=on_hand yFmt=num0 colorPalette={['#236aa4']} title="On hand vs kanban levels">
    <ReferenceLine data={kanban.slice(-1)} y=kanban_min label="Reorder at (min)" color=negative />
    <ReferenceLine data={kanban.slice(-1)} y=kanban_max label="Order up to (max)" color=positive />
</LineChart>
