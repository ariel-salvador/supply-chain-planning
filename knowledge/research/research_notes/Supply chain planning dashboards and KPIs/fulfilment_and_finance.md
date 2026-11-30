# Customer fulfilment / service KPIs and supply-chain finance KPIs

Research date: 2026-11-29. All benchmarks carry their publication year. Text is paraphrased; check primary sources before quoting. Several primary pages (APQC measure pages, PwC UK study, SupplyChain247 Walmart article) returned HTTP 403 to automated fetch, so some figures rest on search-result excerpts or secondary coverage; these are flagged.

## Fulfilment KPIs: OTIF, perfect order, fill rate, backorders, cycle time, promise accuracy, late-order root causes

### Takeaway
There is no single OTIF definition: the choices of unit (order, line or case/unit), reference date (requested or committed) and delivery window can change the reported number a great deal, so a dashboard must state its definition. SCOR's Perfect Order Fulfillment (RL.1.1) is the stricter umbrella metric. APQC puts the median at about 90% and the top quartile at 95% or above (figures cited by KPMG, 2026).

### Cited Findings
**OTIF definitions and variants**
- A McKinsey / Trading Partner Alliance survey of 24 North American retailers and CPG makers found no standard OTIF definition. There was no agreement on whether "in-full" is measured by order, line or case, and none on the on-time window. — [McKinsey, Defining OTIF in the consumer sector](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector)
- 79% of respondents preferred measuring in-full at case level. McKinsey proposed this definition: cases delivered by the requested delivery date, as a % of cases ordered. The requested date is the one set at order placement, adjusted for appointment delays caused by the retailer, measured to the end of the working day, with one day early allowed. Case level gives the supplier credit for a partial on-time delivery, which order or line fill does not. — [McKinsey](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector)
- McKinsey separately notes that some retailers are moving "in-full" from case fill to the stricter order or line fill. — [McKinsey, Speed and precision (PDF)](https://www.mckinsey.com/~/media/McKinsey/Business%20Functions/Operations/Our%20Insights/Deliver%20on%20time%20or%20pay%20the%20fine%20Speed%20and%20precision%20as%20the%20new%20supply%20chain%20drivers/Speed-and-precision-as-the-new-supply-chain-drivers.pdf)
- An academic paper shows that OTIF computed by order, by line or by quantity gives very different results for the same supplier. In its two-order example, strict order-level OTIF is 50% when one order is partly short. — [Cardiff University, OTIF calculation errors (LRN 2021)](https://orca.cardiff.ac.uk/id/eprint/147303/1/LRN%202021%20Final%20Paper.pdf)

**Walmart OTIF program (worked example of a customer-imposed definition)**
- 2020: Walmart set a uniform 98% OTIF requirement effective 15 Sep 2020. Before that it was 95% for general merchandise and 97.5% for food and consumables, and 87% on-time for prepaid and 95% for collect. Non-compliant goods are fined 3% of cost of goods. — [FreightWaves, 2020-09-11](https://www.freightwaves.com/news/walmart-tightens-on-time-in-full-requirements)
- 2024: effective 1 Feb 2024, Walmart lowered the targets to 90% on-time (prepaid) and 95% in-full. Some sources list 98% on-time for "collect ready" (pickup) orders. The 3% COGS fine applies to the non-compliant cases only, not the whole order. — [Logistics Viewpoints, 2024-02-05](https://logisticsviewpoints.com/2024/02/05/walmart-lowers-their-shipping-requirements-but-their-suppliers-still-struggle/); [SPS Commerce, Walmart OTIF metrics (updated Feb 2024)](https://www.spscommerce.com/community/articles/walmart-otif-metrics); [SPS Commerce, OTIF fundamentals](https://www.spscommerce.com/community/articles/walmart-otif-fundamentals)
- Measurement is case-based against a Must-Arrive-By-Date (MABD). Prepaid loads must arrive inside a MABD window that starts up to 3 days before the MABD; cases that arrive earlier are flagged "Prepaid Early". In-full is assessed separately for each merchandise alignment (for example, food and consumables). — [SPS Commerce, Walmart OTIF metrics](https://www.spscommerce.com/community/articles/walmart-otif-metrics)
- Conflict: some 2025 vendor blogs still quote a flat 98%. These look stale against the 2024 change. No official Walmart document was publicly retrievable. — [Orderful](https://www.orderful.com/blog/walmart-otif)

**Perfect order fulfillment (SCOR RL.1.1)**
- SCOR Level-1 metrics by attribute: RL.1.1 Perfect Order Fulfillment (Reliability), RS.1.1 Order Fulfillment Cycle Time (Responsiveness), CO.1.1 Total SCM Cost (Cost), AM.1.1 Cash-to-Cash Cycle Time (Asset management). — [CASRAI SCOR guide](https://casrai.org/guides/scor-model); [Scribd SCOR overview (secondary)](https://www.scribd.com/doc/239852988/SCOR-Overview-Web)
- Formula: perfect orders ÷ total orders. An order is perfect only if it is delivered complete, on time to the customer's request, undamaged, and with correct documentation (the four Level-2 components). — [CASRAI](https://casrai.org/guides/scor-model); [Scribd SCOR overview](https://www.scribd.com/doc/239852988/SCOR-Overview-Web)
- APQC's definition is broader. It covers taking the order correctly, allocating inventory immediately, delivering on time and invoicing accurately. — [APQC measure page](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/perfect-order-performance) (seen via search excerpt; the page itself returned 403)
- Benchmark: APQC median about 90%, top quartile 95% or above (as cited by KPMG, May 2026). KPMG's illustration: at $100M in orders, moving from median to top quartile is about $5M a year of orders that are no longer late, short, damaged or misbilled. — [KPMG 2026](https://kpmg.com/us/en/articles/2026/perfect-order-performance.html)
- The perfect-order rate behaves roughly like the product of its dimension pass rates. Five dimensions at 95% each give about 77%. — [KPMG 2026](https://kpmg.com/us/en/articles/2026/perfect-order-performance.html)
- KPMG's root causes of imperfect orders: data and systems fragmented across order capture, warehouse, transport and billing; legacy systems from acquisitions; handoffs between teams; manual workarounds; firefighting that leads to premium freight, credits and delayed payment. — [KPMG 2026](https://kpmg.com/us/en/articles/2026/perfect-order-performance.html)

**Fill rate variants**
- Order fill rate: % of orders shipped complete on the first attempt. This is the strictest, because one short line fails the whole order. Line fill rate: % of lines shipped complete (for example, 4 of 5 lines gives 80%). Unit (case) fill rate: % of units shipped (for example, 8 of 10 units gives 80%). These are not interchangeable, so report them side by side rather than averaging them. — [Racklify, order vs line fill rate](https://racklify.com/encyclopedia/order-fill-rate-vs-line-fill-rate-which-fulfillment-kpi-should-you-use/); [Racklify, fill rate](https://racklify.com/encyclopedia/what-is-fill-rate-and-how-to-calculate-it/)
- The service-level agreement (SLA) should state whether backorders, cancellations and substitutions count as filled, and whether the date tested is first pass, requested or promised. — [Racklify](https://racklify.com/encyclopedia/what-is-fill-rate-and-how-to-calculate-it/)
- APQC keeps an "order line fill rate" benchmark measure (values are members-only). — [APQC](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/order-line-fill-rate)

**Order fulfilment cycle time (SCOR RS.1.1)**
- Defined as the average actual cycle time consistently achieved to fulfil customer orders, from order receipt to customer acceptance. — [CASRAI](https://casrai.org/guides/scor-model); [Scribd SCOR metrics (secondary)](https://www.scribd.com/document/331036745/SCOR-Metrics)
- APQC data reported by Logistics Management: customer order cycle time median of 2 days for the top quartile vs 8 days for the bottom quartile (article undated in results, so treat as dated). — [Logistics Management / APQC](https://www.logisticsmgmt.com/article/benchmarks_with_becky_partida_sales_order_automation_benefits_the_supply_ch/CRM)
- An Esker/APQC 2026 report lists customer order cycle time, perfect order and OTIF among the top order-management KPIs. — [Esker/APQC PDF 2026](https://www.esker.com/sites/default/files/2026-06/Esker_Measuring%20Order%20Management%20Performance_FINAL.pdf)

### Inferences
- A dashboard should show OTIF with its definition visible (unit × reference date × window). It should also offer a "customer-requested" view and a "committed date" view: requested-date OTIF measures how well supply matches demand, while committed-date OTIF measures how reliable the promises are.
- For a B2B ingredient business like Case 1, line-level OTIF against the committed date plus unit fill rate is a reasonable default. A Walmart-style customer scorecard (case-based, MABD window, 3% penalty) can be modelled as a customer-specific variant, which turns OTIF misses directly into a revenue deduction.
- Planning level and analytics type: OTIF, fill rate and perfect order are operational and descriptive at order level; tactical when trended in S&OP; diagnostic when split by root cause.
- Root-cause categories for late orders. Supply shortage (material not available), capacity (plant/line), quality hold or release, transport/carrier, order entered inside quoted lead time, customer-caused (appointment or change) and master-data/documentation errors. This list is a synthesis consistent with KPMG's root causes and McKinsey's "retailer-caused delay" adjustment; I found no single authoritative public taxonomy.

### Gaps
- I found no public, authoritative definition or benchmark for promise accuracy (ATP/CTP hit rate) or backorder rate. I would define them as follows. Promise accuracy: % of order lines delivered on or before the first date promised (ATP/CTP). Backorder rate: backordered lines ÷ total lines. Backlog: open order quantity past its due date.
- The ASCM SCOR DS pages (scor.ascm.org) were not fetched, so the exact current SCOR DS wording of RL.1.1 and RS.1.1 is unconfirmed (version 14 exists).
- I could not verify Walmart's 2025–26 OTIF thresholds from an official Walmart source.
- I found no recent (2024+) Gartner or APQC public OTIF median.

## Finance KPIs linking supply chain to financial results

### Takeaway
Cash-to-cash (DIO + DSO − DPO) is SCOR's asset metric AM.1.1. Hackett's 2025 U.S. survey puts the CCC of the top 1,000 U.S. nonfinancial companies at 37 days, improving only because DPO rose to 59 days, while DSO and DIO got worse. European DIO hit a 10-year high of 68.9 days. Planners mainly influence DIO, carrying cost, standard-cost variances and cost-to-serve.

### Cited Findings
**Working-capital formulas**
- CCC = DIO + DSO − DPO. — [Corporate Finance Institute](https://corporatefinanceinstitute.com/resources/accounting/cash-conversion-cycle/); SCOR uses the same formula for AM.1.1 — [CASRAI](https://casrai.org/guides/scor-model)
- DIO = average inventory ÷ COGS × 365. DSO = average AR ÷ revenue (or credit sales) × 365. DPO = average AP ÷ COGS × 365. CCC is negative when DPO exceeds DIO + DSO, meaning suppliers are financing operations. — [Corpay](https://www.corpay.com/en-IE/resources/blog/cash-conversion-cycle); [BlackLine glossary](https://www.blackline.com/resources/glossaries/cash-conversion-cycle/)

**Benchmarks (with year)**
- Hackett 2025 U.S. Working Capital Survey (released Aug 2025, top 1,000 U.S. public nonfinancials, FY2024 data). CCC is 37 days, down 4%. DPO is 59 days, up 3%. DSO and DIO both worsened slightly; DSO for the second year running. Top performers collect 18 days faster than the median. Excess working capital is $1.7T, which is 35% of gross working capital and 11% of revenue. AR is the largest opportunity at about $600B. — [The Hackett Group 2025](https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/)
- Industry movers in the Hackett 2025 survey. CCC improved 34% in utilities, 10% in textiles/apparel/footwear and 6% in semiconductors. Computer hardware's CCC worsened 182%. — [Hackett 2025](https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/)
- Hackett 2025 Europe survey. DSO was 48.5 days, up 1%. DIO was 68.9 days, up 4% and the highest in a decade. — [Barchart / Hackett press release, Nov 2025](https://www.barchart.com/story/news/36025278/the-hackett-group-2025-working-capital-survey-europe-shows-deterioration-in-cash-conversion-cycle-as-financial-strain-deepens)
- Conflicting figure: a treasury news site reports a North American CCC of 29.1 days, DSO 41.9 and DIO 56.1 for 2025, which is probably a different sample or method. Do not mix it with Hackett's U.S. 37-day figure. — [CTMfile](https://ctmfile.com/story/mind-the-gap-us-treasurers-lose-ground-on-cash-discipline)
- APQC cross-industry DSO median is 38 days (n = 12,170). The 2026 CPG report gives a DSO median of 36 days (n = 1,508). Corpay, citing APQC (June 2024), gives top performers at 30 days or less, median 38 and bottom quartile 46 or more. — [APQC DSO measure](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/days-sales-outstanding); [APQC CPG credit & invoicing benchmarks](https://www.apqc.org/resource-library/resource/customer-credit-and-invoicing-key-benchmarks-consumer-productspackaged/html); [Corpay](https://www.corpay.com/en-SG/resources/blog/dso)
- PwC Working Capital Study 25/26: globally, collecting cash is taking longer (DSO is the pressure point), stockpiling without need is inefficient, and much cash is still releasable. Day-count figures were not retrievable (the page returned 403). — [PwC UK WCS (search excerpt)](https://www.pwc.co.uk/services/value-creation/insights/working-capital-study.html)

**Inventory carrying cost**
- Usually quoted as 20–30% of inventory value per year, with wider ranges of 15–30% and 12–35%. Components are capital cost, inventory service cost (insurance, taxes), storage space and risk (obsolescence, spoilage, shrink). Formula: annual holding cost ÷ average inventory value. These are vendor rules of thumb, not audited benchmarks. — [Zoho](https://www.zoho.com/finance/essential-business-guides/inventory/what-is-carrying-cost.html); [MRPeasy](https://www.mrpeasy.com/blog/carrying-cost); [NetSuite](https://www.netsuite.com/portal/resource/articles/inventory-management/inventory-carrying-costs.shtml)

**Standard costing and variances**
- A standard cost variance is the difference between standard and actual cost. — [AccountingTools](https://www.accountingtools.com/articles?offset=1787667060019)
- Purchase price variance (PPV) = (actual price − standard price) × actual quantity purchased. It is recognised at purchase, not at consumption, so it flags problems early. — [AccountingTools PPV](https://www.accountingtools.com/articles/purchase-price-variance?no_redirect=true); [Lumen, computing variances](https://courses.lumenlearning.com/suny-managacct/chapter/calculations-for-direct-materials-and-labor/)
- Material usage (quantity) variance = (actual quantity used − standard quantity allowed for actual output) × standard price. Production supervisors usually own it. — [OpenStax, materials variances](https://openstax.org/books/principles-managerial-accounting/pages/8-2-compute-and-evaluate-materials-variances); [Lumen](https://courses.lumenlearning.com/suny-managacct/chapter/calculations-for-direct-materials-and-labor/)
- Production volume variance is the fixed-overhead variance that arises because actual output differs from the normal volume used to set the standard rate. It is often of limited use for judging performance, because it is an allocation effect. — [AccountingCoach](https://accountingcoach.com/standard-costing/explanation/6); [McGraw-Hill glossary](https://highered.mheducation.com/sites/dl/free/0072396881/23718/defCh23.doc)
- ERP systems post PPV at receipt against the item's standard cost. — [Oracle JD Edwards docs](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoapm/purchase-price-variance.html); SAP analyses production-order variances against standard cost in the same way — [SAP blog](https://blogs.sap.com/2012/10/23/understanding-production-order-variance-part-1-performance-evaluvation-through-standard-costs/)

**Total SCM cost (SCOR CO.1.1) and cost-to-serve**
- Total SCM cost is the sum of plan, source, make, deliver and return costs plus overheads (all direct and indirect costs of running supply-chain processes). It is usually expressed as % of revenue. — [Brainscape SCOR flashcards (secondary)](https://www.brainscape.com/flashcards/scor-metrics-3333348/packs/5240822); [CASRAI](https://casrai.org/guides/scor-model)
- KPMG (2025) defines cost-to-serve as all direct and indirect, fixed and variable costs of delivering to an end customer. Its main use is finding outlier SKUs, regions and high-cost customers. — [KPMG 2025](https://kpmg.com/us/en/articles/2025/cost-serve-priority-supply-chain-leaders.html)
- Only 38% of respondents to a Deloitte/IMA survey use cost-to-serve analysis. — [Deloitte cost-to-serve PDF](https://www2.deloitte.com/content/dam/Deloitte/us/Documents/Advisory/us-advisory-cost-to-serve.pdf) (figure as reported in search excerpt)
- West Monroe recommends re-segmenting customers by profitability after cost-to-serve rather than by revenue. IMD notes that cost-to-serve results expose cross-functional conflict, which needs senior arbitration. — [West Monroe](https://www.westmonroe.com/insights/cost-to-serve-analysis-determine-a-customers-actual-value-to-your-business); [IMD](https://www.imd.org/research-knowledge/supply-chain/articles/the-hidden-cost-of-cost-to-serve/)
- McKinsey: logistics and similar costs consume much more margin in online channels than in stores. This is a channel cost-to-serve effect. — [McKinsey, Great service, but who's paying?](https://mckinsey.com/capabilities/operations/our-insights/great-service-but-whos-paying)
- MIT CTL article on activity-based "true profitability" by customer. — [MIT CTL PDF](https://ctl.mit.edu/sites/default/files/14.2%20mar.apr%20true%20profitablity.pdf)

### Inferences
- Gross margin = revenue − COGS, and gross margin % = gross margin ÷ revenue. These are standard accounting identities; no source was fetched for them. At standard cost, gross margin moves with PPV, usage/yield variance and volume variance. For a fermentation plant, a yield variance (actual titre or recovery vs standard) is the material usage variance and is likely the dominant one.
- Return on working capital ≈ EBIT ÷ (AR + inventory − AP). This is a common formulation but was not source-verified here.
- Planning levels. CCC, total SCM cost % of revenue and cost-to-serve segmentation are strategic or tactical, reviewed quarterly or in S&OP. Variances and carrying cost are tactical (monthly close). DIO by SKU and PPV at receipt are operational.
- Revenue or margin at risk = value of open orders (or forecast) whose projected availability or OTIF is below target. This is an exposure measure derived from MRP/ATP shortages. I found no standard published definition.

### Gaps
- No public Hackett or APQC industry tables for DIO and DPO by sector (the reports are gated).
- PwC 25/26 day counts were not retrieved.
- No public 2024+ benchmark for total SCM cost as % of revenue was found (APQC/SCOR values are members-only).
- The ASCM dictionary entries for the variances were not accessible, so the definitions come from accounting textbooks.

## Connecting operational KPIs to financial outcomes (metric / value trees)

### Takeaway
The standard approach is a driver tree. ROIC splits into operating margin (revenue, COGS, SCM cost) and capital efficiency (working capital, fixed assets). SCOR's four Level-1 metrics (reliability, responsiveness, cost, assets) and Gartner's Hierarchy of Supply Chain Metrics are both used to make the link visible.

### Cited Findings
- McKinsey splits ROIC into operating profitability and capital efficiency, and further into revenue, cost and capital-intensity drivers. Value is created only when ROIC exceeds WACC. ROIC is too high-level to steer daily work, so it must be translated into operational KPIs (for example, logistics cost intensity = total logistics cost ÷ output). — [McKinsey, P&L-linked KPIs](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/selecting-p-and-l-linked-kpis-for-industrial-transformations)
- SCMR argues that the supply chain can be a prime driver of shareholder value. It recommends a hierarchical driver tree that shows how each metric feeds the top goals, with inventory, forecast accuracy and availability owned jointly by demand and supply. — [SCMR, Game-changing trends Part II](https://www.scmr.com/article/game_changing_trends_in_supply_chain_part_ii/Metrics)
- Gartner's Hierarchy of Supply Chain Metrics is meant to show how metrics interact so trade-offs can be made. Its benchmarking tool lists customer service, working-capital optimisation via inventory reduction, cost and supply assurance as priorities. — [Gartner hierarchy](https://www.gartner.com/en/supply-chain/research/hierarchy-supply-chain-metrics-tool)
- A secondary summary of Gartner's hierarchy puts demand forecast accuracy and the cost vs customer-service trade-off at the top, and cash-to-cash and inventory days in the financial tier. — [SCDigest / Logility](https://www.scdigest.com/experts/Logility_17-11-09.php?cid=13257) (secondary; not Gartner text)
- McKinsey criticises supply-chain benchmarking for focusing too much on cost, with poor peer comparability and too little granularity. This argues for balanced service, cost and cash views. — [McKinsey, My supply chain is better than yours](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/my-supply-chain-is-better-than-yours-or-is-it)

### Inferences
- Example tree for the repo:
  - ROIC = NOPAT ÷ invested capital.
  - NOPAT is driven by revenue (OTIF, fill rate, lost sales, penalties), COGS (standard cost, PPV, yield variance, volume variance) and SCM cost (freight, premium freight, warehousing, carrying cost).
  - Invested capital is driven by working capital (DIO, which depends on safety stock, lot sizes and forecast accuracy; DSO, which depends on perfect order and invoice accuracy; DPO, which depends on supplier terms) and fixed assets (capacity utilisation from RCCP).
- The link from DSO to perfect order is supported by KPMG: imperfect orders cause credits and delayed payment. So a service dashboard and a finance dashboard should share the perfect-order metric.
- EVA (NOPAT − WACC × capital) is the same tree with a capital charge, and inventory carrying cost is the supply-chain-level proxy for that charge. No source on EVA was retrieved.

### Gaps
- No source was retrieved on EVA specifically, or on a published SCOR value tree diagram (ASCM content not fetched).

## Predictive and prescriptive elements (collections risk, projected working capital, service risk alerts)

### Takeaway
Public sources describe the descriptive and diagnostic layers well. Predictive and prescriptive elements (projected DIO/CCC, at-risk orders, collections risk) are mostly vendor practice, with little authoritative public benchmarking.

### Cited Findings
- Hackett 2025 positions generative AI and analytics as levers for the $1.7T trapped-cash opportunity, with AR the largest pool. — [Hackett 2025](https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/); [Barchart / Hackett Europe](https://www.barchart.com/story/news/36025278/the-hackett-group-2025-working-capital-survey-europe-shows-deterioration-in-cash-conversion-cycle-as-financial-strain-deepens)
- KPMG recommends exception workflows that catch failures before they reach customers, and applying AI only to clearly defined failure modes. — [KPMG 2026](https://kpmg.com/us/en/articles/2026/perfect-order-performance.html)

### Inferences
- Predictive items a planning engine like this repo can produce directly:
  - projected inventory and DIO from the MPS/MRP projected-on-hand
  - projected payables from planned purchase orders and supplier terms (DPO)
  - projected receivables from planned shipments and customer terms (DSO)
  - projected CCC from the three above
  - service risk: orders whose ATP date is later than the requested date
  - revenue at risk
  - AR collections risk: aging buckets plus payment-history scoring
- Prescriptive items:
  - expedite or reschedule messages (MRP exceptions)
  - safety-stock re-optimisation trading carrying cost against fill rate
  - customer allocation under shortage by margin or cost-to-serve
  - payment-term recommendations

### Gaps
- I found no authoritative public source on AR collections-risk models or on projected working-capital dashboards. The material that exists is vendor marketing.

## What best-practice customer-service and supply-chain-finance dashboards contain

### Takeaway
None of the sources gave a canonical dashboard layout. The consistent pattern is a headline service metric (OTIF/perfect order) with stated definitions, a decomposition by failure component and root cause, and a finance view that ties service and inventory to cash (CCC) and margin (variances, cost-to-serve).

### Cited Findings
- Define one shared perfect-order measure across supply chain, finance, commercial, logistics and customer service, and look beneath the headline rate at which dimensions cost the most. — [KPMG 2026](https://kpmg.com/us/en/articles/2026/perfect-order-performance.html)
- Report order, line and unit fill side by side rather than one blended number. — [Racklify](https://racklify.com/encyclopedia/order-fill-rate-vs-line-fill-rate-which-fulfillment-kpi-should-you-use/)
- Gartner and McKinsey frame metrics as trade-offs (service vs cost vs cash), not single targets. — [Gartner](https://www.gartner.com/en/supply-chain/research/hierarchy-supply-chain-metrics-tool); [McKinsey](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/my-supply-chain-is-better-than-yours-or-is-it)
- Use cost-to-serve to find outlier customers, SKUs and regions. — [KPMG 2025](https://kpmg.com/us/en/articles/2025/cost-serve-priority-supply-chain-leaders.html)

### Inferences (proposed contents; synthesis, not sourced layouts)
- **Customer service dashboard**
  - Headline KPIs: OTIF (line, committed date), OTIF vs requested date, perfect order %, unit/line/order fill, order fulfilment cycle time, promise accuracy, backorder lines and backlog value.
  - Trend views: weekly with target bands.
  - Breakdowns: OTIF by customer, product and site.
  - Diagnostics: Pareto of late or short lines by root cause (supply shortage, capacity, quality hold, transport, inside lead time, customer-caused, data/documentation); perfect-order component waterfall.
  - Customer penalties: fines or deductions (for example, the Walmart 3% COGS model).
  - Forward look: open orders at risk and revenue at risk.
  - Analytics types: descriptive (trends), diagnostic (root cause), predictive (at-risk orders).
- **Supply chain finance / working capital dashboard**
  - Cash cycle: CCC with a DIO/DSO/DPO bridge vs prior period and vs a benchmark (Hackett U.S. 2025: CCC 37, DPO 59).
  - Inventory: inventory value and DIO by category; carrying cost at a stated rate [estimate 20–30%]; excess and obsolete inventory.
  - Receivables: AR aging and DSO.
  - Payables: AP terms and DPO.
  - Margin: gross margin and GM% with a standard-cost variance bridge (PPV, usage/yield, volume).
  - Cost: total SCM cost % of revenue; cost-to-serve by customer and channel.
  - Forecasts: projected working capital and CCC from the plan.
  - Analytics types: descriptive (balances), diagnostic (variance bridge), predictive (projections), prescriptive (inventory and term levers).

### Gaps
- No primary source (Gartner, APQC, ASCM) publicly prescribes a dashboard layout. The contents above are a synthesis and should be labelled as such in the repo.
