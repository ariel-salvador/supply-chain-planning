-- Things that need a decision now, at the end of the history, ranked by value at stake.
-- Each row: what, the section that owns it, the recommended action, and the value.
-- Stock and capacity exceptions come from the forward plan (ADR 0024), which supersedes
-- Odoo's replenishment view (kept as the `reorder` CTE for reference, not listed).
with history_end as (select max(week) + interval 6 day as d from (select * from fact_forecast where horizon = 'history')),
std as (select item, std_usd_per_uom from dim_standard_cost where year = (select year(d) from history_end)),
reorder as (   -- Odoo's replenishment view: forecast below the reorder point (kanban min)
    select case when p.purchase_ok then 'Materials planning' else 'Production planning' end as section,
           p.product_code || ' projected below reorder point' as exception,
           case when p.purchase_ok then 'Order ' || cast(round(r.qty_to_order) as bigint) || ' ' || p.uom_name || ' from the preferred supplier'
                else 'Release ' || cast(round(r.qty_to_order) as bigint) || ' kg of production' end as action,
           r.qty_to_order * coalesce(s.std_usd_per_uom, 0) as value_usd
    from fact_reorder r join dim_product p using (product_id) left join std s on s.item = p.product_code
    where r.qty_forecast < r.product_min_qty and r.qty_to_order > 0
), late_po as (
    select 'Materials planning' as section,
           order_ref || ' ' || product_code || ' from ' || vendor_name || ' overdue' as exception,
           'Expedite with the supplier or switch to the backup' as action,
           qty_ordered * price_unit as value_usd
    from fact_purchases, history_end
    where date_received is null and date_planned < history_end.d
), late_so as (
    select 'Production planning' as section,
           order_ref || ' for ' || customer_name || ' past its promised date' as exception,
           'Ship now or agree a new date with the customer' as action,
           amount as value_usd
    from fact_sales, history_end
    where date_delivered is null and date_promised < history_end.d
), bias as (   -- tracking signal over the last 6 whole months: cumulative error / mean absolute error
    select 'Demand planning' as section,
           'Forecast tracking signal ' || round(sum(e) / avg(abs(e)), 1) || ' (limit ±4)' as exception,
           'Review the forecast for bias and re-fit the model' as action,
           abs(sum(e)) * (select std_usd_per_uom from std where item = 'BLG-PWD') as value_usd
    from (
        select date_trunc('month', s.date_promised) as m, sum(s.qty_ordered) - any_value(f.fc) as e
        from fact_sales s
        join (select date_trunc('month', week) as m, sum(forecast) as fc from (select * from fact_forecast where horizon = 'history') group by 1) f
          on f.m = date_trunc('month', s.date_promised)
        where date_trunc('month', s.date_promised) < (select date_trunc('month', d) from history_end)
        group by 1 order by 1 desc limit 6
    )
    having abs(sum(e) / avg(abs(e))) > 4
), buy as (   -- the buyer's queue from the forward plan (ADR 0024)
    select 'Materials planning' as section,
           a.item || ': ' || lower(a.status) as exception,
           a.action || ' (' || cast(round(a.suggested_qty) as bigint) || ' ' || a.uom || ' from ' || a.supplier || ')' as action,
           a.suggested_qty * coalesce(s.std_usd_per_uom, 0) as value_usd
    from plan_material_actions a left join std s on s.item = a.item
    where a.status in ('Expedite', 'Order now')
), capacity as (   -- fermenters over capacity in the forward plan
    select 'Supply planning' as section,
           'Fermenters over capacity, week of ' || strftime(week, '%d %b %Y') as exception,
           'Move a batch start a week later or add a shift' as action,
           (load_h - capacity_h) / load_h * (select sum(planned_mps) / count(*) filter (where planned_mps > 0) from plan_mps)
             * (select std_usd_per_uom from std where item = 'BLG-PWD') as value_usd
    from plan_rccp where version = 'plan' and overloaded
), cover as (   -- projected powder below safety stock
    select 'Supply planning' as section,
           'Projected powder ' || cast(round(projected_available_balance / 1000, 1) as varchar) || ' t, below safety stock, week of ' || strftime(week, '%d %b %Y') as exception,
           'Firm the next batches or agree later dates for part of the booked orders' as action,
           (safety_stock - projected_available_balance) * (select std_usd_per_uom from std where item = 'BLG-PWD') as value_usd
    from plan_mps where projected_available_balance < safety_stock
)
select * from late_po union all select * from late_so union all select * from bias
union all select * from buy union all select * from capacity union all select * from cover
order by value_usd desc
