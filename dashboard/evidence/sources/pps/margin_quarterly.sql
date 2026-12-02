-- Gross margin by quarter at standard cost: revenue of delivered orders vs kg shipped x
-- each SKU's standard cost (ADR 0026); average price paid vs the 25 kg bag list price in force.
with lines as (
    select date_trunc('quarter', f.date_delivered) as quarter, f.qty_delivered as kg,
           f.qty_delivered * f.price_unit as revenue_usd, f.qty_delivered * s.std_usd_per_uom as cogs_usd
    from fact_sales f join dim_standard_cost s on s.item = f.product_code and s.year = year(f.date_delivered)
    where f.date_delivered is not null
), sales as (
    select quarter, sum(kg) as kg, sum(revenue_usd) as revenue_usd, sum(cogs_usd) as cogs_std_usd from lines group by 1
), lp as (
    select date_trunc('quarter', valid_from) as quarter, list_price from dim_price_list
)
select s.quarter, s.kg, s.revenue_usd, s.cogs_std_usd,
       s.revenue_usd - s.cogs_std_usd                       as gross_margin_usd,
       1 - s.cogs_std_usd / s.revenue_usd                   as gross_margin_pct,
       s.revenue_usd / s.kg                                 as avg_price_usd,
       lp.list_price, s.cogs_std_usd / s.kg                 as std_cost_usd
from sales s
left join lp using (quarter)
where s.quarter < (select date_trunc('quarter', max(week)) from (select * from fact_forecast where horizon = 'history'))   -- whole quarters only
order by s.quarter
