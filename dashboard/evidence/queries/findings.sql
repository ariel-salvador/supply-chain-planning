-- Headline numbers quoted in prose (home page, Analysis notes), computed from the data so
-- the text never drifts from the charts. Same definitions as each section's tiles.
with sop12 as (select * from pps.sop_monthly order by month desc limit 12),
dm12 as (select * from pps.demand_monthly order by month desc limit 12),
ferm12 as (
    select * from pps.production_batches
    where step = 'Fermentation'
      and date_start > (select max(date_start) from pps.production_batches) - interval 12 month
),
prod12 as (
    select * from pps.production_monthly
    where month > (select max(month) from pps.production_monthly) - interval 12 month
),
cust as (
    select customer, 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) as accuracy
    from pps.demand_customer_monthly
    where month > (select max(month) from pps.demand_customer_monthly) - interval 12 month
    group by 1
),
launch as (
    select max(deal_won) as won,
           min(week) filter (where week > deal_won and ordered_kg > plan_kg * 1.2) as surge
    from pps.launch_weekly
),
scen as (
    select scenario_no, max(utilization) as peak from pps.plan_scenarios
    where year(month) = (select max(year(month)) from pps.plan_scenarios) group by 1
),
lines12 as (
    select * from pps.purchase_lines
    where date_order > (select max(date_order) from pps.purchase_lines) - interval 12 month
),
latest as (select * from pps.sop_monthly order by month desc limit 1),
fc12 as (
    select d.month, d.ordered_kg as a, d.forecast_kg as plan, b.stat_forecast_kg as stat
    from pps.demand_monthly d join pps.forecast_backtest b on b.month = d.month and b.lag = 1
    where d.month > (select max(month) from pps.demand_monthly) - interval 12 month
),
oee12 as (select * from pps.oee_base where d > (select max(d) from pps.oee_base where produced > 0) - interval 12 month),
mm4 as (select * from pps.margin_mix where quarter > (select max(quarter) from pps.margin_mix) - interval 12 month),
ma4 as (select * from pps.margin_actual where quarter > (select max(quarter) from pps.margin_actual) - interval 12 month),
qa12 as (select * from pps.qa_release where date_finished > (select max(date_finished) from pps.qa_release) - interval 12 month),
sku12 as (select * from pps.demand_sku_monthly where month > (select max(month) from pps.demand_sku_monthly) - interval 12 month),
t as (select * from pps.targets)
select
    (select otif_ttm from pps.kpis)                                              as otif,
    (select target from t where kpi = 'otif')                                     as otif_target,
    1 - (select sum(cogs_usd) / sum(revenue_usd) from sop12)                      as gross_margin,
    (select target from t where kpi = 'gross_margin')                             as gross_margin_target,
    (select sum(batches_started) / sum(capacity_batches) from prod12)             as utilization,
    1 - (select sum(abs_error_kg) / sum(ordered_kg) from sop12)                   as forecast_accuracy,
    (select sum(forecast_kg - ordered_kg) / sum(ordered_kg) from dm12)            as bias,
    (select lower(customer) from cust order by accuracy limit 1)                         as least_accurate_customer,
    (select date_diff('week', won, surge) from launch)                            as launch_lead_weeks,
    (select peak from scen where scenario_no = (select min(scenario_no) from scen)) as peak_plan,
    (select peak from scen where scenario_no = (select min(scenario_no) + 1 from scen)) as peak_weighted,
    (select count(*) from pps.plan_rccp where version = 'plan' and overloaded)    as weeks_over_capacity,
    (select count(*) filter (where on_plan) / count(*) from ferm12)               as attainment,
    (select target from t where kpi = 'schedule_attainment')                      as attainment_target,
    (select sum(lost_usd) from ferm12)                                            as yield_loss_usd,
    (select lower(late_reason) from ferm12 where late_reason <> ''
      group by 1 order by count(*) desc, 1 limit 1)                               as top_late_reason,
    (select replace(lower(issue), 'ph ', 'pH ') from ferm12 where issue <> '' group by 1 order by sum(lost_kg) desc, 1 limit 1) as top_loss_cause,
    (select sum(spend_usd) filter (where product_code = 'GLUCOSE') / sum(spend_usd) from lines12) as glucose_share,
    (select sum(buying_var_usd) from pps.ppv_split)                               as buying_var_usd,
    (select sum(market_var_usd) / sum(ppv_usd) from pps.ppv_split)                as market_share_of_ppv,
    (select count(*) from pps.plan_material_actions where status in ('Expedite', 'Order now')) as orders_now,
    (select cash_to_cash from latest)                                             as cash_to_cash,
    (select target from t where kpi = 'cash_to_cash_days')                        as cash_to_cash_target,
    1 - (select sum(abs(a - stat)) / sum(a) from fc12)                             as stat_accuracy,
    1 - (select sum(abs(a - plan)) / sum(a) from fc12)                             as plan_accuracy_same_months,
    (select sum(run_h) / (sum(run_h) + sum(down_h)) * sum(produced) / sum(standard)
            * (sum(produced) - sum(scrapped)) / sum(produced) from oee12)          as oee,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = '25 kg bag') as gm_bag,
    (select 1 - sum(cogs_usd) / sum(revenue_usd) from mm4 where pack = 'Bulk bag')  as gm_bulk,
    (select 1 - sum(actual_cogs_usd) / sum(revenue_usd) from ma4)                  as gm_actual,
    (select avg(right_first_time::int) from qa12)                                  as right_first_time,
    (select count(*) filter (where not right_first_time) from qa12)                as qa_retests,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = '25 kg bag') as acc_bag,
    (select 1 - sum(abs(ordered_kg - plan_kg)) / sum(ordered_kg) from sku12 where pack = 'Bulk bag')  as acc_bulk,
    (select sku_safety_stock_kg / pooled_safety_stock_kg - 1 from pps.plan_meta)  as ss_pooling_uplift,
    (select month from latest)                                                    as as_of
