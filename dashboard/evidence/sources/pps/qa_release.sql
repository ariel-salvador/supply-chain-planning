-- QA release of finished powder lots (ADR 0027): one row per powder manufacturing order,
-- from finished to released by QA, and whether every test passed first time.
select p.mo_ref,
       case when p.product_code = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack,
       p.date_finished,
       p.qa_released,
       epoch(p.qa_released - p.date_finished) / 86400.0          as release_days,
       p.qa_result,
       p.qa_result = 'Released'                                  as right_first_time,
       case when p.qa_result like 'Retest: %' then substr(p.qa_result, 10) else '' end as retest_cause,
       p.qty_produced                                            as kg
from fact_production p
where p.state = 'done' and p.product_code <> 'BLG-FERM' and p.qa_result is not null
