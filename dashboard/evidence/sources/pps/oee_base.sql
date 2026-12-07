-- OEE inputs (fermenters): one row per fermentation batch and per week a fermenter was out
-- of service. 3 fermenters, 144 h batch slot (5 days fermenting + turnaround). Planned
-- shutdown weeks and idle time with no demand are not planned production time.
with cap as (select week, batch_capacity, max(batch_capacity) over () as full_cap from fact_capacity)
select p.date_start                                                   as d,
       144.0                                                          as run_h,
       greatest(epoch(p.date_start - p.planned_start) / 3600.0, 0)    as down_h,
       p.qty_produced                                                 as produced,
       p.standard_qty                                                 as standard,
       case when p.issue = 'Contamination' then p.qty_produced else 0 end as scrapped
from fact_production p
where p.state = 'done' and p.product_code = 'BLG-FERM'
union all
select week, 0, (full_cap - batch_capacity) / full_cap * 3 * 168, 0, 0, 0
from cap where batch_capacity > 0 and batch_capacity < full_cap
