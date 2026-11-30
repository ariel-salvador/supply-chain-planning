-- The FY2027 demand plan (ERP, ADR 0022) by month, beside the open new-business pipeline
-- (CRM, ADR 0023). An open deal adds its annual volume / 12 per month from the month after
-- its expected close; weighted = x its stage's win probability. Renewals are already in
-- the plan, so only new business is added.
with months as (
    select unnest(generate_series(date '2027-01-01', date '2027-12-01', interval 1 month)) as month
), plan as (
    select date_trunc('month', week) as month, sum(qty_kg) as plan_kg
    from fact_forecast_plan where version = 'FY2027 plan' group by 1
), deals as (
    select date_trunc('month', date_deadline) + interval 1 month as starts, expected_kg, weighted_kg
    from fact_pipeline
    where status = 'open' and kind like 'New business%'
)
select m.month,
       p.plan_kg,
       coalesce(sum(d.weighted_kg) / 12, 0) as weighted_new_kg,
       coalesce(sum(d.expected_kg) / 12, 0) as all_open_new_kg
from months m
join plan p using (month)
left join deals d on d.starts <= m.month
group by 1, 2
order by 1
