-- Gross margin at actual cost by quarter, customer and SKU (ADR 0027). Standard costing:
-- the quarter's variances are period costs, spread over that quarter's shipments by kg.
--   price variance (PPV) = (price paid - standard) x kg received, at receipt
--   yield variance      = (standard output - actual output) x standard cost, per fermentation batch;
--                         a contaminated batch is lost whole; batches over standard count
--                         as favourable
-- Actual COGS = standard COGS + both variances. list_revenue_usd = the same kg at the 25 kg
-- bag list price on the order date (price realization). Whole quarters only.
with sales as (
    select date_trunc('quarter', f.date_delivered)                       as quarter,
           f.customer_name                                               as customer,
           case when f.product_code = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack,
           sum(f.qty_delivered)                                          as kg,
           sum(f.qty_delivered * f.price_unit)                           as revenue_usd,
           sum(f.qty_delivered * s.std_usd_per_uom)                      as std_cogs_usd,
           sum(f.qty_delivered * l.list_price)                           as list_revenue_usd
    from fact_sales f
    join dim_standard_cost s on s.item = f.product_code and s.year = year(f.date_delivered)
    asof left join dim_price_list l on f.date_order >= l.valid_from    -- 25 kg bag list price when ordered
    where f.date_delivered is not null
    group by 1, 2, 3
), ppv as (
    select date_trunc('quarter', p.date_received) as quarter,
           sum((p.price_unit - s.std_usd_per_uom) * p.qty_received) as ppv_usd
    from fact_purchases p
    join dim_standard_cost s on s.item = p.product_code and s.year = year(p.date_received)
    where p.date_received is not null
    group by 1
), yv as (
    select date_trunc('quarter', p.date_finished) as quarter,
           sum((case when p.issue = 'Contamination' then p.qty_produced
                     else p.standard_qty - p.qty_produced end) * c.std_usd_per_uom) as yield_var_usd
    from fact_production p
    join dim_standard_cost c on c.item = p.product_code and c.year = year(p.date_finished)
    where p.state = 'done' and p.product_code = 'BLG-FERM'   -- downstream orders are split by SKU
    group by 1
), q as (
    select quarter, sum(kg) as q_kg from sales group by 1
)
select s.quarter, s.customer, s.pack, s.kg, s.revenue_usd, s.list_revenue_usd, s.std_cogs_usd,
       coalesce(ppv.ppv_usd, 0) * s.kg / q.q_kg        as ppv_usd,
       coalesce(yv.yield_var_usd, 0) * s.kg / q.q_kg   as yield_var_usd,
       s.std_cogs_usd + (coalesce(ppv.ppv_usd, 0) + coalesce(yv.yield_var_usd, 0)) * s.kg / q.q_kg as actual_cogs_usd
from sales s
join q using (quarter)
left join ppv using (quarter)
left join yv using (quarter)
where s.quarter < (select date_trunc('quarter', max(week)) from fact_forecast where horizon = 'history')
order by 1, 2, 3
