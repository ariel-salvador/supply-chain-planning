-- Every manufacturing order with its shop-floor record (ADR 0025): planned vs actual
-- start, output vs the BOM's standard batch, issue and late-start reason, duration, and
-- the cost of output lost against standard (at the year's standard cost); a contaminated
-- batch is lost whole.
select
    p.mo_ref,
    p.product_code                                              as product,
    case when p.product_code = 'BLG-FERM' then 'Fermentation' else 'Downstream' end as step,
    p.date_start,
    p.date_finished,
    p.planned_start,
    date_trunc('week', p.planned_start)                         as planned_week,
    date_trunc('week', p.date_start)                            as started_week,
    date_trunc('week', p.date_start) = date_trunc('week', p.planned_start) as on_plan,
    p.qty_produced,
    p.standard_qty,
    p.qty_produced / p.standard_qty                             as yield_pct,
    coalesce(p.issue, '')                                       as issue,
    coalesce(p.late_reason, '')                                 as late_reason,
    epoch(p.date_finished - p.date_start) / 3600.0              as hours,
    case when p.issue = 'Contamination' then p.qty_produced                -- made, then scrapped
         else greatest(p.standard_qty - p.qty_produced, 0) end as lost_kg,
    (case when p.issue = 'Contamination' then p.qty_produced
          else greatest(p.standard_qty - p.qty_produced, 0) end) * c.std_usd_per_uom as lost_usd
from fact_production p
left join dim_standard_cost c on c.item = p.product_code and c.year = year(p.date_start)
where p.state = 'done'
