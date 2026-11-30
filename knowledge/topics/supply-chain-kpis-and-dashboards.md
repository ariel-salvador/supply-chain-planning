# Supply chain KPIs and dashboards (end-to-end planning)

The reference to re-read before changing the dashboard. Distilled from the full report
`knowledge/research/reports/Supply chain planning dashboards and KPIs.md` (2026-11-29),
which cites a URL for every claim; per-topic research notes are in
`knowledge/research/research_notes/Supply chain planning dashboards and KPIs/`. The build
plan that applies this is `docs/dashboard/kpi-catalog.md`.

## One metric pyramid, three vocabularies

- **ASCM SCOR Digital Standard (v14.0, 2025)**: 8 performance attributes in three groups:
  resilience (reliability, responsiveness, agility), economic (cost, profit, assets) and
  sustainability (environmental, social). About 20 level-1 metrics, e.g. Perfect Order
  Fulfillment RL.1.1, Order Fulfillment Cycle Time RS.1.1, Total SCM Cost CO.1.1,
  Cash-to-Cash AM.1.1. Level-2 and level-3 metrics *diagnose* the level above. [source]
- **Gartner hierarchy**: assess (forecast accuracy, perfect order, SCM cost) → diagnose
  (e.g. cash-to-cash) → correct (functional metrics). The 2026 Top 25 shifted towards
  inventory as % of revenue and gross-margin change. [source, secondary]
- **APQC**: open measure definitions; current percentiles are members-only. [source]

## Four analytics types (label every dashboard element)

| Type | Question | Planning examples |
|---|---|---|
| Descriptive (D) | What happened? | OTIF last month, turns, spend |
| Diagnostic (Dg) | Why? | late-order root cause, PPV by material, accuracy by segment |
| Predictive (P) | What will happen? | projected on-hand vs safety stock, forecast intervals, ATP |
| Prescriptive (Rx) | What should we do? | MRP reschedule messages, recommended safety stock, re-fit on tracking-signal breach |

Strategic dashboards (S&OP, executive) are mostly D + P with scenarios; tactical (planners)
mix all four; operational / control tower is exception-driven P + Rx with an owner and a
status per exception. A control tower closes the loop; a reporting dashboard only shows
status. [inference from sourced definitions]

## Design rules

1. **Metric tree**: a few lagging outcomes on top, 3–6 drivers each, leading indicators
   below; every tile drills to the transactions. [source, secondary]
2. **Pair trade-offs** on one view (service with inventory, price variance with supplier
   reliability) so nobody celebrates one while another slides. [inference]
3. **Exception first**: planners work filtered queues, not full lists. [source]
4. **About 10 KPIs or fewer per audience**; executive top tier ~3–8. [source, secondary]
5. **Targets from your own process capability**; external benchmarks only as dated context
   bands. Forecast targets against a naive baseline. No sourced RAG-setting method exists:
   state ours. [source + gap]
6. **State definitions on the page**, especially OTIF: order vs line vs case and
   requested vs committed date change the number a lot. [source]

## Core KPIs by segment (formulas and benchmarks: see the report)

- **Demand**: WMAPE and accuracy = 1 − WMAPE at lag = supply lead time; % bias; tracking
  signal (limit ±4 MAD); forecast value added vs naive; accuracy by ABC×XYZ segment.
  Public forecast-error benchmarks are 2006–07 surveys and not valid as targets.
- **S&OP/IBP**: 24-month horizon; forecast accuracy at several lags; demand fill % and
  unmet revenue (the gap); production plan accuracy; inventory adherence; plan vs budget;
  scenario comparison.
- **MPS / supply**: schedule attainment (≥95% practitioner bar); frozen-zone changes;
  time fences (DTF, PTF); ATP.
- **MRP / materials**: exception queue (reschedule in/out, cancel, past-due release);
  clear-to-build %; projected shortages; inventory-record (95–98%) and BOM accuracy.
- **Production / capacity**: load vs capacity at the constraint (RCCP); utilisation;
  batch success / failure rate (biomanufacturing: a failure every ~58–63 weeks per
  facility, BioPlan 2021–22); OEE's 85% "world class" is from discrete manufacturing:
  don't use it as a fermentation target.
- **Inventory**: value and mix (raw / WIP / FG); forward weeks of supply; turns; health
  stratification (stock-out, below SS, healthy, excess, E&O); projected on-hand vs SS;
  recommended SS and order quantity.
- **Procurement**: supplier OTIF; lead time actual vs quoted and its variability; PPV vs
  standard; spend by supplier and under management (~71% average, Ardent 2025);
  segmentation (Kraljic; preferred vs approved); scorecard weights.
- **Fulfilment**: OTIF with its definition shown; fill rates (order / line / unit);
  order fulfilment cycle time; backlog; late-order root-cause Pareto; perfect order
  (APQC median ~90%, top quartile ≥95%, via KPMG 2026).
- **Finance links**: cash-to-cash = DIO + DSO − DPO (US 2025: 37 days, Hackett);
  gross margin bridge from standard (PPV, usage/yield, volume variances); carrying cost;
  E&O; cost to serve; projected working capital.

## What convinces a hiring manager (the report's conclusion)

Competence shows less in hitting an external number and more in the **definition, the
baseline, and the drill path** from a lagging outcome to the leading indicator and the
action that would move it. Predictive and prescriptive layers already exist in textbook
planning logic (projected available balance, ATP, MRP messages, RCCP what-ifs, safety
stock); label them honestly and route them into an owned exception queue.

## Open gaps (state them on a methodology page)

No sourced RAG-threshold method; no public fermentation OEE or turnaround benchmark; no
first-hand Gartner hierarchy text; current APQC percentiles are gated.
