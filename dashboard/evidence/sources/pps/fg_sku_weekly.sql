-- Finished goods by SKU (ADR 0026): on hand at week end, shipped and packed per week, and
-- the SKU's safety stock (its ERP reorder rule).
with sku as (
    select product_id, product_code from dim_product where product_code like 'BLG-PWD%'
), moves as (
    select m.product_id, date_trunc('week', m.date) as week,
           sum(m.on_hand_change) as change_kg,
           sum(case when m.kind = 'delivery' then m.quantity else 0 end) as shipped_kg,
           sum(case when m.kind = 'production' then m.quantity else 0 end) as packed_kg
    from fact_stock_moves m where m.product_id in (select product_id from sku)
    group by 1, 2
), weeks as (   -- history weeks plus the opening count's week (dated the Sunday before)
    select week from fact_forecast where horizon = 'history' union select week from moves
), grid as (
    select s.product_id, s.product_code, w.week from sku s cross join weeks w
), pos as (
    select g.product_id, g.product_code, g.week,
           sum(coalesce(m.change_kg, 0)) over (partition by g.product_id order by g.week) as on_hand_kg,
           coalesce(m.shipped_kg, 0) as shipped_kg, coalesce(m.packed_kg, 0) as packed_kg
    from grid g left join moves m using (product_id, week)
)
select g.product_code as sku,
       case when g.product_code = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack,
       g.week, g.on_hand_kg, g.shipped_kg, g.packed_kg,
       r.product_min_qty as safety_stock_kg
from pos g
left join fact_reorder r using (product_id)
where g.week >= (select min(week) from fact_forecast where horizon = 'history')
order by 1, 3
