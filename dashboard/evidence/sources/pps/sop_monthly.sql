-- S&OP summary by month (history only; the forward plan is not exported yet).
-- Service, forecast accuracy, margin, and the working-capital days behind cash-to-cash:
--   DIO = month-end inventory at standard / (cost of goods sold per day, trailing 3 months)
--   DSO = month-end receivables / (revenue per day, trailing 3 months)
--   DPO = month-end payables / (material purchases per day, trailing 3 months); payables
--         hold only material bills (plant conversion costs are not billed in the ERP)
with months as (
    select distinct date_trunc('month', week) as month from (select * from fact_forecast where horizon = 'history')
), sales as (
    select date_trunc('month', date_delivered) as month,
           sum(qty_delivered) as shipped_kg,
           sum(qty_delivered * price_unit) as revenue_usd,
           sum(qty_delivered * s.std_usd_per_uom) as cogs_usd,
           avg(case when date_trunc('week', date_delivered) <= date_trunc('week', date_promised) then 1.0 else 0 end) as otif
    from fact_sales f join dim_standard_cost s on s.item = f.product_code and s.year = year(f.date_delivered)
    where date_delivered is not null group by 1
), orders as (
    select date_trunc('month', date_promised) as month, sum(qty_ordered) as ordered_kg from fact_sales group by 1
), fc as (
    select date_trunc('month', week) as month, sum(forecast) as forecast_kg from (select * from fact_forecast where horizon = 'history') group by 1
), made as (
    select date_trunc('month', date_finished) as month, sum(qty_produced) as produced_kg
    from fact_production where product_code like 'BLG-PWD%' and state = 'done' group by 1
), cap as (
    select date_trunc('month', week) as month, sum(powder_capacity_kg) as capacity_kg from fact_capacity group by 1
), buys as (
    select date_trunc('month', invoice_date) as month, sum(amount_total) as purchases_usd
    from fact_invoices where kind = 'vendor_bill' group by 1
), inv as (   -- inventory value at the last week of each month, at that year's standard
    select date_trunc('month', week) as month, sum(on_hand * s.std_usd_per_uom) as inventory_usd
    from (
        select product_code, week, on_hand,
               row_number() over (partition by product_code, date_trunc('month', week) order by week desc) as rn
        from (
            select d.product_code, w.week,
                   sum(coalesce(m.chg, 0)) over (partition by d.product_code order by w.week) as on_hand
            from dim_product d
            cross join (select week from (select * from fact_forecast where horizon = 'history') union select distinct date_trunc('week', date) from fact_stock_moves) w
            left join (select product_code, date_trunc('week', date) as week, sum(on_hand_change) as chg
                       from fact_stock_moves group by 1, 2) m using (product_code, week)
            where d.is_storable                  -- utilities are metered, not stocked
        )
    ) x join dim_standard_cost s on s.item = x.product_code and s.year = year(x.week)
    where rn = 1 group by 1
), month_end as (
    select m.month, last_day(m.month) as d from months m
), ar as (
    select me.month,
           (select coalesce(sum(amount_total), 0) from fact_invoices where kind = 'customer_invoice' and invoice_date <= me.d)
         - (select coalesce(sum(amount), 0) from fact_payments where payment_type = 'inbound' and date <= me.d) as ar_usd,
           (select coalesce(sum(amount_total), 0) from fact_invoices where kind = 'vendor_bill' and invoice_date <= me.d)
         - (select coalesce(sum(amount), 0) from fact_payments where payment_type = 'outbound' and date <= me.d) as ap_usd
    from month_end me
), base as (
    select m.month, o.ordered_kg, fc.forecast_kg, s.shipped_kg, made.produced_kg, cap.capacity_kg,
           s.revenue_usd, s.cogs_usd, s.otif, b.purchases_usd, inv.inventory_usd, ar.ar_usd, ar.ap_usd,
           sum(s.cogs_usd) over w3 as cogs_3m, sum(s.revenue_usd) over w3 as revenue_3m,
           sum(b.purchases_usd) over w3 as purchases_3m,
           sum(date_diff('day', m.month, last_day(m.month)) + 1) over w3 as days_3m
    from months m
    left join sales s using (month) left join orders o using (month) left join fc using (month)
    left join made using (month) left join cap using (month) left join buys b using (month)
    left join inv using (month) left join ar using (month)
    window w3 as (order by m.month rows between 2 preceding and current row)
)
select month, ordered_kg, forecast_kg, shipped_kg, produced_kg, capacity_kg, revenue_usd, cogs_usd,
       otif, 1 - abs(ordered_kg - forecast_kg) / ordered_kg as forecast_accuracy,
       abs(ordered_kg - forecast_kg) as abs_error_kg, ordered_kg - forecast_kg as error_kg,
       1 - cogs_usd / revenue_usd as gross_margin_pct,
       inventory_usd, ar_usd, ap_usd,
       inventory_usd / (cogs_3m / days_3m) as dio,
       ar_usd / (revenue_3m / days_3m) as dso,
       ap_usd / (purchases_3m / days_3m) as dpo,
       inventory_usd / (cogs_3m / days_3m) + ar_usd / (revenue_3m / days_3m) - ap_usd / (purchases_3m / days_3m) as cash_to_cash
from base
where month < (select date_trunc('month', max(week)) from (select * from fact_forecast where horizon = 'history'))   -- whole months only
order by month
