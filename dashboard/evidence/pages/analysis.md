---
sidebar_position: 99
title: Analysis notes
queries:
  - findings.sql
---

<script>
    $: f = findings?.[0] ?? {};
    $: v = {
        as_of: fmt(f.as_of, 'mmmm yyyy'),
        stat_accuracy: fmt(f.stat_accuracy, 'pct0'),
        oee: fmt(f.oee, 'pct0'),
        gm_bag: fmt(f.gm_bag, 'pct0'),
        gm_bulk: fmt(f.gm_bulk, 'pct0'),
        otif: fmt(f.otif, 'pct1'),
        otif_target: fmt(f.otif_target, 'pct0'),
        gross_margin: fmt(f.gross_margin, 'pct1'),
        gross_margin_target: fmt(f.gross_margin_target, 'pct0'),
        utilization: fmt(f.utilization, 'pct0'),
        forecast_accuracy: fmt(f.forecast_accuracy, 'pct0'),
        bias: fmt(f.bias, 'pct1'),
        launch_lead_weeks: fmt(f.launch_lead_weeks, 'num0'),
        peak_plan: fmt(f.peak_plan, 'pct0'),
        peak_weighted: fmt(f.peak_weighted, 'pct0'),
        weeks_over_capacity: fmt(f.weeks_over_capacity, 'num0'),
        attainment: fmt(f.attainment, 'pct1'),
        attainment_target: fmt(f.attainment_target, 'pct0'),
        yield_loss_usd: fmt(f.yield_loss_usd, 'usd0k'),
        glucose_share: fmt(f.glucose_share, 'pct0'),
        buying_var_usd: fmt(f.buying_var_usd, 'usd1k'),
        orders_now: fmt(f.orders_now, 'num0'),
        cash_to_cash: fmt(f.cash_to_cash, 'num0'),
        cash_to_cash_target: fmt(f.cash_to_cash_target, 'num0'),
        least_accurate_customer: f.least_accurate_customer ?? '',
        top_late_reason: f.top_late_reason ?? '',
        top_loss_cause: f.top_loss_cause ?? '',
        gm_actual: fmt(f.gm_actual, 'pct1'),
        fva_pts: f.stat_accuracy == null ? '-' : fmt((f.plan_accuracy_same_months - f.stat_accuracy) * 100, 'num1'),
        right_first_time: fmt(f.right_first_time, 'pct0'),
        qa_retests: fmt(f.qa_retests, 'num0'),
        acc_bag: fmt(f.acc_bag, 'pct0'),
        acc_bulk: fmt(f.acc_bulk, 'pct0'),
        ss_pooling_uplift: fmt(f.ss_pooling_uplift, 'pct0'),
    };
</script>

<small>Data through {v.as_of}.</small>

## S&OP Summary
- On time in full is {v.otif} against a {v.otif_target} target; gross margin is {v.gross_margin} against {v.gross_margin_target}: bulk bags earn {v.gm_bulk} against {v.gm_bag} for 25 kg bags. At actual cost the margin is {v.gm_actual}.
- Fermenters ran at {v.utilization} of capacity over the last 12 months: room to grow.

## Demand Planning
- The plan is {v.forecast_accuracy} accurate with {v.bias} bias ({v.acc_bulk} for bulk bags, {v.acc_bag} for 25 kg bags); a statistical forecast scored {v.stat_accuracy}, so the plan adds {v.fva_pts} points over it.
- The CRM showed the beverage launch {v.launch_lead_weeks} weeks before the orders came.

## Supply Planning
- The 2027 plan peaks at {v.peak_plan} of fermenter capacity; the weighted pipeline pushes it to {v.peak_weighted}.
- Weeks over capacity in the near term: {v.weeks_over_capacity}. Move one batch start a week later.

## Production Planning
- {v.attainment} of batches started on plan against a {v.attainment_target} target; the most common cause of a late start was {v.top_late_reason}.
- OEE is {v.oee}; yield loss cost {v.yield_loss_usd} in the last 12 months, mostly from {v.top_loss_cause}. {v.right_first_time} of powder lots passed QA first time.

## Materials & Suppliers
- Glucose is {v.glucose_share} of material spend; nearly all price variance is the corn market (buying added {v.buying_var_usd}).
- {v.orders_now} materials need ordering now.

## Inventory & Working Capital
- Splitting the powder into two SKUs took {v.ss_pooling_uplift} more safety stock to hold service (risk pooling).
- Cash-to-cash is {v.cash_to_cash} days against a {v.cash_to_cash_target}-day target.
