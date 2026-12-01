-- Fermentation by month: batches started vs capacity (from the history ledger's weekly
-- capacity, 0 in shutdown weeks), batches planned and started on plan, yield.
with f as (select * from fact_production where product_code = 'BLG-FERM' and state = 'done'),
cap as (select date_trunc('month', week) as month, sum(batch_capacity) as capacity_batches,
               count(*) filter (where batch_capacity = 0) as shutdown_weeks
        from fact_capacity group by 1),
started as (select date_trunc('month', date_start) as month, count(*) as batches_started,
                   sum(qty_produced) as produced_kg, sum(standard_qty) as standard_kg
            from f group by 1),
planned as (select date_trunc('month', x_week) as month, count(*) as batches_planned,
                   count(*) filter (where on_plan) as started_on_plan
            from (select date_trunc('week', planned_start) as x_week,
                         date_trunc('week', date_start) = date_trunc('week', planned_start) as on_plan from f) group by 1)
select c.month, c.capacity_batches, c.shutdown_weeks, coalesce(s.batches_started, 0) as batches_started,
       coalesce(s.batches_started, 0) / nullif(c.capacity_batches, 0) as utilization,
       p.batches_planned, p.started_on_plan, p.started_on_plan / nullif(p.batches_planned, 0) as attainment,
       s.produced_kg / nullif(s.standard_kg, 0) as yield_pct
from cap c left join started s using (month) left join planned p using (month)
where c.month < (select date_trunc('month', max(week)) from fact_capacity)
order by 1
