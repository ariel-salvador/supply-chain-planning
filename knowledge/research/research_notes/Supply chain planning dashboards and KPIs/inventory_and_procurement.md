# Inventory planning and procurement / buying KPIs and dashboards

Research date: 2026-11-29. All findings below are paraphrased. Benchmark years are flagged where the source gives one. Many APQC, Hackett and Ardent figures sit behind member paywalls. Where only a secondary summary was reachable, that is noted.

Legend used in Inferences: planning level = S (strategic), T (tactical), O (operational). Analytics type = Desc (descriptive), Diag (diagnostic), Pred (predictive), Presc (prescriptive). These classifications are the researcher's own judgment, not taken from a source.

## Inventory KPIs: definitions, formulas, benchmarks

### Takeaway
The core inventory KPI set is turns or days of supply, value and mix, E&O and slow-moving stock, inventory health against safety stock, record accuracy and carrying cost. Formulas are standard. Published benchmarks are thin and vary widely by industry. APQC's realized carrying-cost median (about 10% of inventory value) is well below the textbook 20-30% rate.

### Cited Findings
**Turns and days of supply**
- Days of inventory (DSI) = 365 / inventory turnover, so 4 turns is about 91 days and 6 turns about 61 days. A survey of about 400 operators put the median at 3-5 turns per year, with large variation by industry. — [inFlow, inventory metrics to benchmark](https://www.inflowinventory.com/blog/inventory-metrics-to-benchmark/)
- An analysis of more than 2,400 SMBs found that manufacturers average about 5.3 turns a year. Netstock advises trending your own turns over time rather than comparing against a universal benchmark. — [Netstock, inventory turnover by industry](https://www.netstock.com/blog/benchmark-inventory-turnover-by-industry/)
- Turns differ sharply by basis. One cited CSIMarket Q4 2025 total-market figure was 13.18 on a sales basis and 7.71 on a cost-of-sales basis. Always use COGS for turns. — [onramp funds, turnover benchmarks by industry](https://www.onrampfunds.com/resources/inventory-turnover-benchmarks-by-industry)
- Damodaran's NYU Stern working-capital dataset (updated January 2026, about 5,994 US public firms) gives inventory-to-sales by industry. It is the most consistent free public benchmark source. — [onramp funds](https://www.onrampfunds.com/resources/inventory-turnover-benchmarks-by-industry)
- APQC publishes a "raw material inventory turns" measure, which is useful for an ingredients or fermentation plant where raw materials dominate. — [APQC raw material inventory turns](https://www.apqc.org/knowledge-base/documents/raw-material-inventory-turns)
- Historical (backward) days of supply = on-hand / historical average daily usage. Forward-looking days of supply = (on hand + expected receipts − planned reservations) / forecast average daily demand over the planning horizon. — [Racklify, HDoS vs FLDoS](https://racklify.com/encyclopedia/hdos-vs-forward-looking-days-of-supply-fldos/)
- For planning, practitioners prefer forward weeks of supply. Backward weeks on hand misleads at demand inflections such as entering a peak season. Backward measures suit performance reviews and turn analysis. — [Toolio, weeks of supply](https://www.toolio.com/post/how-to-calculate-weeks-of-supply-and-set-target-levels); [Inventory Planner, weeks of supply](https://www.inventory-planner.com/weeks-of-supply/)
- ERP days-of-supply calculations step through future buckets, netting demand against projected inventory. — [Oracle JD Edwards, days of supply example](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/example-days-supply-calculation.html)

**Carrying cost**
- APQC's measure is carrying cost / average inventory value. Carrying cost covers cost of capital, storage, insurance, taxes, handling and administration, shrinkage and obsolescence. — [APQC measure page](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/inventory-carrying-cost-1000-revenue)
- APQC data (per SCMR/Logistics Management, undated, likely mid-2010s) puts median carrying cost at about 10% of annual inventory value. Top performers were about 7.3% and bottom performers about 16.4%. — [SCMR, Inventory optimization: show me the money](https://www.scmr.com/article/inventory_optimization_show_me_the_money)
- A secondary source contrasts APQC's roughly 10% realized median with the higher textbook range of about 20-30%. The textbook figure includes a full cost-of-capital charge. — [Eightx, carrying cost by vertical](https://eightx.co/blog/average-inventory-carrying-cost-by-vertical)

**E&O and slow-moving inventory**
- Excess is a quantity mismatch: stock above a coverage target. Obsolete is a usability or marketability problem: stock with no projected consumption, typically written down or scrapped. — [Hyperbots glossary](https://www.hyperbots.com/glossary/excess-and-obsolete-inventory)
- Thresholds are policy choices, not standards. A worked example sets excess at more than 8 weeks of coverage and obsolete at 12+ months with no movement or superseded status. Policies should be codified to avoid case-by-case debate. — [Cleverence, E&O analysis](https://www.cleverence.com/amp/articles/for-business/excess-and-obsolete-inventory-analysis-4829/)
- Reserves are often set by how far on-hand exceeds trailing-twelve-month usage, or with rising percentages by age band (0-12, 12-24, 24-36 months). The reserve is a contra-asset account. The alternative is a one-time write-off. — [CLA, reasonable inventory reserve](https://www.claconnect.com/en/resources/blogs/manufacturing/whats-a-reasonable-inventory-reserve-a-guide-for-businesses); [NetSuite, obsolete inventory](https://www.netsuite.com/portal/resource/articles/inventory-management/obsolete-inventory.shtml)

**Inventory health versus safety stock**
- Oracle's planning exceptions flag "Items Below Safety Stock" when the projected available balance in a bucket falls under safety stock, which signals a potential stockout. They flag "Items with Excess Inventory" when the projected balance is above the specified level. A shortage exception fires when on-hand is below requirements plus safety stock within a time fence. — [Oracle predefined supply planning exceptions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24c/faspf/predefined-supply-planning-exceptions.html); [Oracle MRP planning exceptions](https://docs.oracle.com/cd/A60725_05/html/comnls/us/mrp/planin09.htm)
- Newer Oracle inventory-optimization exceptions flag user-set safety stock below the recommended level, and segments whose service level is under target. — [Oracle 26C S&OP readiness](https://docs.oracle.com/en/cloud/saas/readiness/scm/26c/sop26c/26C-sales-ops-wn-f45788.htm)

**Record accuracy, ABC/XYZ**
- A common target is 95% or higher inventory record accuracy, with world class at 98% or more. Count tolerances are tiered by ABC class; one example uses ±0.2% for A, ±1% for B and ±5% for C items. — [CPIM study note, accuracy and cycle counting](https://trustedinstitute.com/concept/cpim/inventory-management/inventory-accuracy-cycle-counting/)
- MRP literature treats roughly 95% record accuracy as a prerequisite for MRP to work. — [Univ. of Arkansas IERC 2001 paper](https://bpb-us-e1.wpmucdn.com/wordpressua.uark.edu/dist/7/795/files/2016/08/ierc_2001_a_kurgand.pdf)
- Cycle-count frequency is usually set by ABC (Pareto) class. — [Wikipedia, cycle count](https://www.wikipedia.org/wiki/Cycle_count)
- XYZ classifies items by the coefficient of variation (CoV) of demand. One example uses CoV ≤ 0.10 for X, 0.10-0.25 for Y and > 0.25 for Z. Cutoffs of 0.33 and 0.50 are also used, so there is no single standard. — [ABC-XYZ analysis deck](https://www.slideshare.net/slideshow/inventory-optimization-using-abcxyz-analysis/255226295)

### Inferences
- Turns / DOH (backward): S/T, Desc. Supports working-capital targets and inventory policy reviews. Forward DOS/WOS: T/O, Pred. Supports expediting, deferring or cancelling receipts.
- Value and mix (raw / WIP / FG): T, Desc. Shows where cash is tied up and feeds the S&OP financial view. For a fermentation plant, the raw-material share (feedstocks) and FG (protein powder) dominate. WIP is batch-bound.
- E&O and slow-moving: T, Desc/Diag. Supports reserves, disposal, and demand-shaping decisions such as promotions. Aging buckets (0-90, 91-180, 181-365, >365 days since last issue) are a common practitioner convention. No source was found that fixes the buckets.
- Inventory health stratification (stockout / below SS / healthy / excess / E&O): O/T. Desc on current stock, Pred on projected stock. It can be built directly from Oracle-style projected-balance-versus-safety-stock exceptions.
- Record accuracy: O, Desc. A gating KPI, since MRP output is untrustworthy below about 95%.
- ABC/XYZ: T, Diag. Drives differentiated service levels, policy choice (AX: tight reorder point / kanban; CZ: make-to-order or minimal stock) and count frequency.
- Carrying cost rate: S. A parameter rather than a KPI. A model should label 20-30% as a textbook estimate and about 10% as APQC realized median.

### Gaps
- No primary APQC, Gartner or CSCMP numbers were found for turns or DOH in food, ingredients or specialty chemicals. Industry figures would need 10-K sampling or Damodaran's dataset.
- No authoritative published definition was found for "time below safety stock" or "safety stock attainment". These are practitioner metrics, typically % of SKU-days with projected or actual on-hand below SS.
- The current APQC percentile values for carrying cost could not be retrieved (member login required). The 10% / 7.3% / 16.4% figures are undated secondary reports.
- No authoritative benchmark for stock-out rate was found.

## Safety stock and replenishment policies (formulas, monitoring)

### Takeaway
Safety stock is z × σ, where σ combines demand variability and lead-time variability. The reorder point is lead-time demand plus safety stock. Policies (reorder point / min-max / two-bin kanban) are monitored through projected-balance exceptions, service attainment against the z target, and how often stock drops into safety stock.

### Cited Findings
- Demand-only form: SS = z × σ_demand × √LT. — [NC State SCM, safety stock analysis tutorial](https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial); [Amazon Business, safety stock](https://business.amazon.com/en/blog/safety-stock)
- Combined form, with independent demand and lead-time variability: σ = √(LT·σ_D² + D²·σ_LT²) and SS = k·σ, where k is the safety factor (Silver et al.). — [Wikipedia, safety stock](https://en.wikipedia.org/wiki/Safety_stock)
- Lead-time-only form: SS = z × σ_LT × average demand. It ignores demand variability. — [Shopify, safety stock](https://www.shopify.com/retail/safety-stock)
- Reorder point = average daily usage × lead time + safety stock. z ≈ 1.29 for 90%, 1.65 for 95% and 2.33 for 99% cycle service level. In Excel, NORMSINV returns z from a probability. — [NC State SCM tutorial](https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial)
- "Service level" in these formulas means cycle service level: the probability of no stockout per replenishment cycle. It is not fill rate. The formulas also assume a stable supply process. — [Wikipedia, safety stock](https://en.wikipedia.org/wiki/Safety_stock)
- Planning systems warn when projected inventory will violate safety stock and show the date. They propose supply orders to meet demand on its due date. — [Microsoft Dynamics NAV planning](https://learn.microsoft.com/en-us/previous-versions/dynamicsnav-2013/hh172630(v=nav.70))

### Inferences
- Monitoring a ROP / min-max policy: track (1) actual cycle service level against the z target, (2) % of SKUs or SKU-days below SS, (3) average on-hand against the theoretical SS + Q/2, and (4) the number of planner overrides. Two-bin kanban is monitored by bin-empty signals per period, replenishment lead time against the bin-sizing assumption, and stockouts. A kanban card count that keeps rising without demand growth indicates lead-time drift.
- Safety stock calculation: T, Presc. Monitoring: O, Desc/Pred.

### Gaps
- No authoritative published source for kanban monitoring KPIs was retrieved. The kanban monitoring above is the researcher's inference.

## Procurement / buying / supplier KPIs: definitions, formulas, benchmarks

### Takeaway
The standard buyer and procurement analyst set is supplier OTIF and lead-time adherence, supplier quality, PPV against standard cost, spend under management and spend cube views, savings, PO cycle time, maverick spend / contract compliance, and supplier concentration. Ardent's 2025 figures put average spend under management at about 71% and Best-in-Class at about 92%. APQC top performers issue POs in about 1 day, against about 2.5 days for others.

### Cited Findings
**Delivery and lead time**
- APQC measures supplier on-time delivery as the % of supplier orders delivered on time, where "on time" means the agreed delivery date. APQC lists it with average supplier lead time as the two popular supplier-performance measures. Public percentile values were not retrievable. — [APQC, percentage of supplier on-time delivery](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/percentage-supplier-time-delivery); [SDCExec, APQC metric of the month](https://www.sdcexec.com/home/article/12184169/apqc-metric-of-the-month-percentage-of-supplier-orders-delivered-on-time); [APQC, average supplier lead time](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/average-supplier-lead-time-days)
- APQC's perfect order index = % on time × % complete × % damage-free × % accurate documentation, a customer-side measure with a cited median of about 90. The same multiplicative structure applies to supplier OTIF. — [APQC, perfect order performance](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/perfect-order-performance)

**Cycle time**
- APQC: top-performing organizations issue a PO (requisition to PO) in about 1 day, while lower performers take about 2.5 days. Top performers were the top 10% of 514 organizations on five KPIs (51 orgs). A separate measure gives 8.0 hours median from requisition line to PO for top performers, against 11.0 hours for others. — [SCMR / APQC, how efficient is your procurement process](https://www.scmr.com/article/how-efficient-is-your-procurement-process); [SDCExec, APQC top performers](https://www.sdcexec.com/sourcing-procurement/article/11647230/apqc-top-performers-in-procurement-achieve-cycle-time-efficiency)
- APQC's PO cycle-time measure page shows a sample of 1,250 companies with a 25th percentile of about 2.0 days. Year not shown. — [APQC, cycle time to issue a PO](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/average-days-issue-purchase-order)

**Spend, savings and compliance (Ardent Partners CPO Rising)**
- 2025: average spend under management is about 71% of enterprise spend, the first time above 70% in about 20 years of the research. Each additional dollar under management yields 6-12% first-period savings. — [CPO Rising, Metrics that Matter 2025 part one](https://cporising.com/2025/10/20/the-metrics-that-matter-in-2025-part-one-spend-under-management-continues-rising/)
- Ardent CPO Rising 2025, based on 326 procurement executives, as summarized by Zycus. Best-in-Class versus all others:

  | Metric | Best-in-Class | All others |
  |---|---|---|
  | Spend under management | 91.7% | 61.1% |
  | Realized savings (2024) | 8.0% | 6.4% |
  | Contract compliance | 79.5% | 56.2% |

  — [Zycus summary of CPO Rising 2025](https://www.zycus.com/blog/procurement-technology/procurement-performance-benchmarks-cpo-rising-2025); [CPO Rising, defining Best-in-Class 2025](https://cporising.com/2025/06/25/procurement-in-2025-part-three-defining-best-in-class-procurement-in-2025/)
- A GEP page on 2026 metrics cites a lower average (69.3%) and Best-in-Class (90.2%) spend under management. The sources are inconsistent and the difference is unexplained. — [GEP, procurement metrics that matter 2026](https://www.gep.com/research-reports/procurement-metrics-that-matter-in-2026)

**Procurement cost (Hackett)**
- Hackett, July 2025: Digital World Class procurement teams deliver 2.6x the ROI of peers, with 31% fewer FTEs and 19% lower cost as a % of spend. The absolute cost-as-%-of-spend level was not public. — [Hackett press release (Nasdaq)](https://www.nasdaq.com/press-release/hackett-groupr-digital-world-classr-procurement-teams-achieve-26x-higher-roi-2025-07)

**Purchase price variance (PPV)**
- PPV = (actual unit price − standard unit price) × quantity purchased. The % form divides by the standard price. Sign conventions differ by company, so state favorable/unfavorable explicitly. — [AccountingTools, price variance](https://www.accountingtools.com/articles/price-variance?no_redirect=true); [Spendflo, what is PPV](https://www.spendflo.com/blog/what-is-ppv)
- The standard is the ERP standard cost or the agreed PO/contract price. Budget-stage estimates are also used. — [Precoro, PPV explained](https://precoro.com/blog/what-is-ppv-purchase-price-variance-explained/); [Oracle JDE, PPV](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoapm/purchase-price-variance.html)
- Companies commonly set tolerance bands, for example ±3% of standard. Unfavorable PPV is not always a buying failure; it can come from market moves or rush orders. — [GEP, PPV calculation](https://Www.Gep.com/blog/strategy/purchase-price-variance-calculation-factors-influence-explained); [Ramp, PPV](https://ramp.com/blog/purchase-price-variance)

**Supplier segmentation**
- Kraljic (HBR, 1983) argues purchasing must become strategic supply management. He segments purchases on profit impact × supply risk into four quadrants:
  - non-critical: low impact, low risk
  - leverage: high impact, low risk
  - bottleneck: low impact, high risk
  - strategic: high impact, high risk

  The original maps purchase categories. Practitioners also apply it to suppliers. — [Kraljic 1983 (PDF copy)](https://corsidilaurea.uniroma1.it/sites/default/files/kraljic_1983.pdf); [Wikipedia, Kraljic matrix](https://en.wikipedia.org/wiki/Kraljic_matrix); [MindTools, Kraljic model](https://www.mindtools.com/a4xtspf/the-kraljic-portfolio-purchasing-model)

### Inferences
- Supplier OTIF / on-time %: O/T, Desc to Diag (root cause by supplier or lane). Lead-time adherence (actual − quoted) and lead-time σ: T, Diag. They feed the σ_LT term of the safety stock formula directly, which links procurement data to inventory policy.
- PPV: T, Desc/Diag. Monthly in finance close. Standards are typically re-set at the annual budget (not confirmed by a source; see Gaps). For a feedstock-heavy fermentation BOM (sugar, ammonia, etc.), PPV against a FRED-indexed price is a natural diagnostic.
- Spend under management, contract compliance / maverick spend: S/T, Desc. Savings / cost avoidance: S, Desc. Cost avoidance is a negotiated reduction against a quoted increase and does not hit the P&L as reduced spend. No source was retrieved for that definition.
- Supplier concentration (top-supplier share of category spend, single-source count): S, Diag/Pred risk input. Kraljic bottleneck and strategic quadrants are where single-source risk matters most.
- PO cycle time: O, Desc. Process-efficiency KPI.

### Gaps
- No public benchmark found for supplier PPM defect rates or rejection rates. These are typically automotive / IATF contract targets and need a separate source.
- No public percentile values found for APQC supplier on-time delivery.
- No authoritative source retrieved for maverick-spend benchmarks, a cost-avoidance definition, a TCO methodology, or the preferred vs approved supplier definition. CAPS Research benchmarks were not reachable publicly.
- Not confirmed that standard costs are typically set annually.

## Best-practice inventory dashboards and supplier scorecards (including predictive / prescriptive elements)

### Takeaway
Supplier scorecards weight 4-5 dimensions (delivery, quality, cost, responsiveness) and keep to roughly 5-10 KPIs. Weights vary by category and no universal standard exists. Inventory planning views center on projected balance versus safety stock, with exception lists (below SS, excess, shortage, reschedule in/out) and suggested orders. These are the standard predictive and prescriptive elements in ERP and APS tools.

### Cited Findings
- Scorecard weights vary. One template puts delivery heaviest, with quality about 25-35%, cost about 20-25% and service/responsiveness about 10-15%. A starter set weights on-time delivery, defect rate, price and responsiveness at 35/30/20/15 on a 1-5 scale. — [Ramp, supplier scorecard metrics](https://ramp.com/blog/supplier-scorecard-metrics)
- An SPS Commerce template example weights on-time delivery 20%, defect rate 15%, cost competitiveness 15%, communication 10% and problem resolution 10%, plus fill rate, invoice accuracy and strategic alignment. It recommends different weight schemes per supplier category. — [SPS Commerce, effective supplier scorecard](https://www.spscommerce.com/community/articles/how-to-build-an-effective-supplier-scorecard)
- Guidance is to keep scorecards to about 5-10 KPIs. Cost should reflect total cost of ownership (freight, quality failures, stockouts), not unit price alone. — [Tipalti, supplier scorecard](https://tipalti.com/en-eu/procurement-hub/supplier-scorecard/); [Planergy, supplier scorecards](https://planergy.com/blog/supplier-scorecards/?print=pdf)
- ERPNext's scorecard has configurable weighted criteria. Its default score is smoothed linearly over the last 12 scoring periods. It defines RFQ responsiveness as responses within target time / RFQs sent, and maps score bands to standings that can block POs or RFQs. — [ERPNext supplier scorecard docs](https://docs.frappe.io/erpnext/user/manual/en/buying/supplier-scorecard)
- Gartner publishes a supplier scorecard framework page for supply chain leaders. Its content was not retrieved here. — [Gartner supplier scorecard](https://www.gartner.com/en/supply-chain/research/supplier-scorecard)
- Inventory planning exception workbenches flag:
  - items below safety stock and items with excess, from projected balance by bucket
  - shortages within a time fence
  - orders to reschedule in or out, or cancel

  Oracle's newer inventory-optimization exceptions add safety stock below the recommended level and service level below target by segment. — [Oracle predefined supply planning exceptions](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24c/faspf/predefined-supply-planning-exceptions.html); [Oracle 26C readiness](https://docs.oracle.com/en/cloud/saas/readiness/scm/26c/sop26c/26C-sales-ops-wn-f45788.htm)
- Projected stockouts work week by week: compare inventory to each future week's forecast rather than to one average. — [Inventory Planner, weeks of supply](https://www.inventory-planner.com/weeks-of-supply/); [Racklify FLDoS](https://racklify.com/encyclopedia/hdos-vs-forward-looking-days-of-supply-fldos/)

### Inferences
- A best-practice **inventory planning dashboard**, synthesized from the above, has these elements:
  1. **KPI tiles:** inventory value, forward DOS/WOS, turns (TTM COGS), % SKUs below SS, E&O value and %, record accuracy.
  2. **Mix:** value by raw / WIP / FG and by ABC class.
  3. **Health stratification:** a stacked bar of stockout / below SS / healthy / excess / E&O by count and value.
  4. **Aging:** buckets by days since last movement.
  5. **ABC×XYZ heatmap:** a 3×3 grid of value and service.
  6. **Projected on-hand chart:** per item, projected on-hand against SS and max over the horizon, marking the first projected stockout date (Pred).
  7. **Exception list:** below SS, excess, reschedule in/out, plus recommended order quantity and date (Presc).
- A best-practice **supplier scorecard**, synthesized from the above, has these elements:
  1. **Per-supplier weighted score:** delivery/OTIF, quality (reject %), cost (PPV, TCO), responsiveness, each with trend.
  2. **Spend context:** spend and share of category, single-source flag, Kraljic quadrant.
  3. **Lead time:** quoted versus actual distribution.
  4. **Ranking:** suppliers ranked by score band (preferred / approved / probation).
  5. **Predictive:** a risk score combining concentration, OTIF trend and lead-time variability (Pred).
  6. **Prescriptive:** a dual-source or safety-stock-uplift recommendation (Presc).
- For this repo's Odoo-backed marts, OTIF, lead-time actual versus planned, PPV and spend by supplier are all derivable from purchase orders and receipts. Kraljic quadrant and preferred/approved status need per-supplier attributes in config.

### Gaps
- No primary documentation was retrieved from Netstock, ToolsGroup, Kinaxis, Lokad, SAP Ariba or Coupa describing their dashboard composition. The dashboard layouts above are synthesized from ERP exception docs and practitioner guides.
- No published standard for supplier risk-score construction was found.
