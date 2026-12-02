-- Purchase price variance split in two (each received PO line):
--   market variance = (market price - standard) x received: the market moved, nobody's choice
--   buying variance = (price paid - market price) x received: what buying decided
--                     (backup or emergency suppliers, negotiated deviations)
-- Market price = the preferred supplier's average price for that material in the order month,
-- or its latest earlier month. The two parts add up to the total variance.
with pl as (
    select p.order_ref, p.product_code, p.vendor_name as supplier,
           coalesce(d.supplier_status, 'archived') as supplier_status,
           p.date_order, p.date_received, p.qty_received, p.price_unit,
           s.std_usd_per_uom as std_usd, p.origin like 'Emergency%' as emergency
    from fact_purchases p
    left join dim_partner d on d.partner_id = p.vendor_id
    left join dim_standard_cost s on s.item = p.product_code and s.year = year(p.date_received)
    where p.date_received is not null
), mkt as (
    select product_code, date_trunc('month', date_order) as month, avg(price_unit) as market_price
    from pl where supplier_status = 'preferred' group by 1, 2
), priced as (
    select pl.*, coalesce(mkt.market_price, pl.price_unit) as market_price
    from pl asof left join mkt
      on pl.product_code = mkt.product_code and date_trunc('month', pl.date_order) >= mkt.month
)
select *,
       (market_price - std_usd) * qty_received   as market_var_usd,
       (price_unit - market_price) * qty_received as buying_var_usd,
       (price_unit - std_usd) * qty_received      as ppv_usd,
       year(date_received)                         as year
from priced
