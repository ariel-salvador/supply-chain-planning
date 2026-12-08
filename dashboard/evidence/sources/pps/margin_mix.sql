-- Revenue and gross margin at standard cost by quarter, customer and SKU: delivered orders,
-- kg x each SKU's standard cost for the year (ADR 0026). Whole quarters only.
select date_trunc('quarter', f.date_delivered)                       as quarter,
       f.customer_name                                               as customer,
       case when f.product_code = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack,
       sum(f.qty_delivered)                                          as kg,
       sum(f.qty_delivered * f.price_unit)                           as revenue_usd,
       sum(f.qty_delivered * s.std_usd_per_uom)                      as cogs_usd
from fact_sales f
join dim_standard_cost s on s.item = f.product_code and s.year = year(f.date_delivered)
where f.date_delivered is not null
  and date_trunc('quarter', f.date_delivered)
      < (select date_trunc('quarter', max(week)) from fact_forecast where horizon = 'history')
group by 1, 2, 3
order by 1, 2, 3
