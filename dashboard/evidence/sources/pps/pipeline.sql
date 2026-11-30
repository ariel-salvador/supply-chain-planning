-- CRM opportunities with the funnel position each reached (ADR 0020, 0023).
-- stage_no: 1 New .. 5 Negotiation, 6 Won; a lost deal keeps the stage it was lost at.
select
    opportunity,
    partner_name                                   as account,
    case when kind like 'Renewal%' then 'Renewal' else 'New business' end as deal_type,
    kind like '%Via distributor%'                  as via_distributor,
    status,
    stage_name                                     as stage,
    case stage_name when 'New' then 1 when 'Qualified' then 2 when 'Sampling' then 3
                    when 'Proposition' then 4 when 'Negotiation' then 5 when 'Won' then 6 end as stage_no,
    lost_reason_name                               as lost_reason,
    probability,
    expected_kg,
    weighted_kg,
    expected_revenue,
    weighted_revenue,
    date_open,
    date_deadline,
    date_closed
from fact_pipeline
