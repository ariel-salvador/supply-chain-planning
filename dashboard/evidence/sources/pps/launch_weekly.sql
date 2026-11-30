-- The 2026 beverage launch: weekly orders (by promised date) vs the plan, with the dates
-- the CRM opened and won the launch opportunity (ADR 0020).
with bev as (select customer_id from fact_sales where customer_name like 'Customer - Beverage%' limit 1),
orders as (
    select date_trunc('week', date_promised) as week, sum(qty_ordered) as ordered_kg
    from fact_sales where customer_id = (select customer_id from bev) group by 1
), plan as (
    select week, sum(qty_kg) as plan_kg from fact_forecast_plan
    where customer_id = (select customer_id from bev) group by 1
), deal as (
    select date_trunc('week', date_open) as opened, date_trunc('week', date_closed) as won
    from fact_pipeline where opportunity = 'Product launch volume'
)
select p.week, p.plan_kg, coalesce(o.ordered_kg, 0) as ordered_kg,
       (select opened from deal) as deal_opened, (select won from deal) as deal_won
from plan p left join orders o using (week)
where p.week between date '2025-11-03' and (select max(week) from fact_forecast where horizon = 'history')
order by 1
