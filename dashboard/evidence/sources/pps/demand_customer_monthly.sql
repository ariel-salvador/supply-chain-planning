-- Monthly plan (ERP demand plan, ADR 0022) vs customer orders (by promised date), per
-- customer. Whole history months only.
with hist_end as (select max(week) + interval 7 day as d from fact_forecast where horizon = 'history'),
orders as (
    select date_trunc('month', date_promised) as month, customer_name as customer, sum(qty_ordered) as ordered_kg
    from fact_sales
    where date_promised < (select d from hist_end)
    group by 1, 2
), plan as (
    select date_trunc('month', week) as month, customer_name as customer, sum(qty_kg) as plan_kg
    from fact_forecast_plan
    where week < (select d from hist_end)
    group by 1, 2
)
select p.month,
       replace(replace(p.customer, 'Customer - ', ''), ' (fictional)', '') as customer,
       p.plan_kg,
       coalesce(o.ordered_kg, 0) as ordered_kg
from plan p left join orders o using (month, customer)
where p.month < (select date_trunc('month', d - interval 7 day) from hist_end)
order by 1, 2
