# Demand planning and S&OP / IBP KPIs and dashboards

Researched 2026-11-29. All text is paraphrased. Benchmark figures carry their survey year; most published cross-company benchmarks are old (2004 to 2007) or behind IBF registration. Classifications by planning level and analytics type are marked as inferences where no source states them.

## Forecast accuracy metrics: definitions, formulas, pros/cons, aggregation level

### Takeaway
MAPE is the best-known metric but behaves badly with low or zero volumes. Use a volume-weighted error (WMAPE, the same as MAD/Mean, with accuracy = 1 - WMAPE) as the headline, bias or tracking signal to catch systematic error, and FVA against a naive forecast to judge whether the process adds value. Measure at the lag that matches the supply lead time, and at the level where decisions are made.

### Cited Findings
**Core error measures (e_t = actual - forecast, y_t = actual)**
- MAE (MAD) = mean(|e_t|). It is in the data's units (scale-dependent), easy to explain, and minimizing it yields median forecasts — [Hyndman & Athanasopoulos, FPP3 sec. 5.8](https://otexts.com/fpp3/accuracy.html)
- RMSE = sqrt(mean(e_t^2)). Also scale-dependent; minimizing it yields mean forecasts; harder to interpret — [FPP3](https://otexts.com/fpp3/accuracy.html)
- MAPE = mean(|100 e_t / y_t|). It is unit-free but undefined when any actual is zero, explodes near zero, and penalizes negative errors (over-forecasts) more than positive ones — [FPP3](https://otexts.com/fpp3/accuracy.html)
- sMAPE was meant to fix MAPE's asymmetry but is unstable near zero and can go negative. Hyndman & Koehler advise against it — [FPP3](https://otexts.com/fpp3/accuracy.html)
- MASE = MAE of the forecast / in-sample MAE of the one-step naive forecast (or seasonal naive for seasonal data). Below 1 means better than the naive in-sample. It is scale-free, so it can compare across series. Proposed by Hyndman & Koehler (2006), *International Journal of Forecasting* 22(4):679-688, who found many common measures can be infinite, undefined or misleading — [DOI 10.1016/j.ijforecast.2006.03.001](https://www.doi.org/10.1016/J.IJFORECAST.2006.03.001); [Wikipedia: MASE](https://en.wikipedia.org/wiki/Mean_absolute_scaled_error)
- One critique: MASE is equivalent to an arithmetic mean of relative MAEs and tends to overrate the benchmark method — [Lancaster University eprint](https://eprints.lancs.ac.uk/id/eprint/49008/1/Document.pdf) (via search summary; full text not read)
- SAP practitioners note that MASE may suit seasonal planning objects better than MAPE/MPE — [SAP Community Q&A](https://answers.sap.com/t5/supply-chain-management-q-a/sap-ibp-error-measures/qaq-p/12723161)
- Kolassa & Schütz wrote "Advantages of the MAD/MEAN Ratio Over the MAPE" (*Foresight*, Spring 2007). MAD/Mean = sum|e| / sum(actual), which is the same calculation as WMAPE/WAPE — [Foresight Issue 11, 2008, author bio p.6](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- WMAPE weights each item's error by volume or value, so high-volume or high-value items drive the result. One practitioner convention uses WAPE for unit-weighted error and WMAPE for value-weighted error. Low-volume items have an outsized effect on plain MAPE — [NTT Data 2022](https://us.nttdata.com/en/blog/2022/march/measuring-forecast-accuracy-keeping-score-on-keeping-score); [Umbrex: Demand Forecast Accuracy](https://umbrex.com/resources/company-analysis/supply-chain-logistics/demand-forecast-accuracy/)
- Even similar-sounding metrics (MAPE, weighted MAPE, symmetric MAPE) can give very different values on the same data, so a reported benchmark must state its metric — [SAS blog, Gilliland 2012](https://blogs.sas.com/content/forecasting/2012/08/27/more-on-forecasting-benchmarks)
- University of Twente thesis defines forecast accuracy as 1 - wMAPE when setting segment thresholds — [Noordstar, Univ. of Twente](https://essay.utwente.nl/fileshare/file/79730/Noordstar_IEM_BMS.pdf)

**Bias and tracking signal**
- Bias measures whether forecasts are consistently too high or too low. It is usually computed as mean forecast error (MFE) = mean(e_t); percent bias = sum(e)/sum(actual) — [Umbrex: Demand Forecast Bias](https://umbrex.com/resources/company-analysis/supply-chain-logistics/demand-forecast-bias/)
- Tracking signal = running sum of forecast errors (RSFE) / MAD, i.e. how many MADs the cumulative error has drifted from zero. It flags bias when a model's validity is in doubt — [Wikipedia: Tracking signal](https://en.wikipedia.org/wiki/Tracking_signal); [Trusted Institute CPIM notes](https://trustedinstitute.com/concept/cpim/demand-planning/forecast-error-tracking/)
- Control limits of ±4 (MADs) are the usual default. Some firms use ±3 or ±6 depending on how sensitive they want the alarm — [Trusted Institute CPIM notes](https://trustedinstitute.com/concept/cpim/demand-planning/forecast-error-tracking/). SAP's forecast monitoring sets a default tracking limit of 4.00, which users can change — [SAP Help (APO/R3 4.6C)](https://help.sap.com/saphelp_46C/helpdata/EN/7d/c27422454011d182b40000e829fbfe/content.htm)
- 1 MAD ≈ 0.8 sigma for normal errors, so ±4 MAD ≈ ±3.2 sigma — [USPTO patent 9208209](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9208209)
- MAD in the denominator may be a cumulative mean or exponentially smoothed, depending on the implementation. Results differ accordingly — [MetricGate calculator](https://metricgate.com/calculator/mad-tracking-signal)
- SAP IBP can correct historical forecasts for estimated bias, with a configurable confidence interval and upper/lower bias bounds. A course example cut the forecast-error CV from 1.2 to 0.74 after bias correction — [SAP Learning: IBP Inventory, forecast error calculation](https://learning.sap.com/courses/mastering-sap-ibp-for-inventory-planning-and-optimization/forecast-error-calculation_d29e718e-1a81-4ad8-a662-e486272b6976)
- Gartner research frames forecast bias as a key problem in both demand and financial forecasts — [Gartner abstract 4002670 (2021)](https://www.gartner.com/en/documents/4002670)

**Forecast Value Added (FVA)**
- FVA (Gilliland, 2002) is the change in a forecast performance metric that can be attributed to a particular process step or participant. Any step that does not improve accuracy is process waste — [SAS / Gilliland, via Forecasting: theory and practice (arXiv 2012.03854)](https://arxiv.org/pdf/2012.03854)
- The baseline is a naive "no change" forecast, lagged by the supply lead time (e.g. with a 2-month lead time, the forecast equals the actual from two months earlier) or a seasonal random walk. The target is FVA ≥ 0, i.e. do no worse than naive. Short windows can show negative FVA even for good methods — [SAS blog, FVA Q&A](https://blogs.sas.com/content/forecasting/2013/07/01/forecast-value-added-qa-part-4); [Gilliland, "FVA: A Reality Check", Foresight 29, Spring 2013](https://forecasters.org/wp-content/uploads/FVA_A-Reality-Check_Foresight29.pdf) (PDF returned 403; content via search summary)
- Example: at Newell Rubbermaid the naive (random walk) forecast averaged 60% accuracy. The statistical forecast added about 5 points, and management review/adjustment then reduced accuracy (negative FVA) — [SAS insights: Practical advice for better business forecasting](https://www.sas.com/en_us/insights/articles/analytics/practical-advice-for-better-business-forecasting.html)
- A "stairstep" FVA report compares each version (naive → statistical → sales/marketing override → consensus). SAP IBP and APO/BW tutorials describe measuring accuracy at each step of the process to run FVA — [SAP Learning: Measuring Forecast Performance](https://learning.sap.com/courses/mastering-sap-ibp-for-demand/measuring-forecast-performance_d9110125-e6ae-4543-a3f1-fef3f1e4959a); [SAPinsider: APO and BW](https://sapinsider.org/how-to-measure-forecast-accuracy-with-sap-apo-and-sap-bw/)
- IMD calls FVA a storytelling tool that complements, but does not replace, accuracy and bias metrics — [IMD](https://www.imd.org/ibyimd/leadership/how-a-new-approach-to-demand-planning-can-redefine-success/)

**Lag and aggregation level**
- The production or supply lead time sets which forecast lag to score: a longer lead time means a longer lag. Accuracy should be measured on the forecast snapshot taken one lead time before the period — [Demand Planning LLC, Forecast Accuracy Presentation 2023](https://demandplanning.net/wp-content/uploads/2023/12/Forecast_Accuracy_Presentation_2023.pdf); [Anaplan Community](https://community.anaplan.com/discussion/112092/improving-forecast-accuracy)
- Measure at the level where decisions are made and align the horizon with actual lead times — [RELEX: Measuring forecast accuracy](https://www.relexsolutions.com/resources/measuring-forecast-accuracy/)
- A good lag-1 score does not mean the full horizon is accurate. Accuracy generally degrades with horizon — [NTT Data 2022](https://us.nttdata.com/en/blog/2022/march/measuring-forecast-accuracy-keeping-score-on-keeping-score); [SPS Commerce](https://www.spscommerce.com/blog/what-is-forecast-accuracy-degradation-and-how-to-improve-it/)
- Oracle's S&OP Demand Review "Consensus Waterfall" worksheet shows actual vs forecast at 4-, 8- and 13-week lags with error and deviation by category — [Oracle EBS S&OP guide](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm)
- Error falls with aggregation: aggregate < category < SKU (IBF surveys) — [Kolassa, Foresight 11, 2008, p.8](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)

### Inferences
- Suggested level and analytics type: WMAPE, MAPE, MAD, RMSE and bias are descriptive and operational/tactical. Tracking signal and FVA are diagnostic, because they explain *why* error exists and *who* added it. MASE is diagnostic (comparison to naive). Lag-based accuracy connects demand planning to the MPS frozen or lead-time horizon.
- For a weekly-bucket engine like ppsim, a defensible set is WMAPE at lag = supply lead time, measured at SKU-week and at aggregate-month, plus percent bias, a tracking signal with ±4 limits and a FVA stairstep vs seasonal naive.
- "Frozen horizon" was not defined in any source found. Scoring at the lag equal to the frozen or lead-time fence follows from the lead-time guidance above.

### Gaps
- Gilliland's Foresight 29 FVA paper (403) and the Hyndman & Koehler full text were not read directly; claims come from abstracts, the FPP3 textbook and SAS pages.
- The original APICS/ASCM Dictionary definitions were not retrieved (paywalled).

## Published forecast accuracy/error benchmarks

### Takeaway
The open cross-company benchmarks are old IBF conference surveys (2004 to 2007) and the McCarthy et al. surveys (1984/1995/2006). They show monthly MAPE of about 26% at SKU, 18% at category and 13% at aggregate one month ahead (2006). Experts such as Kolassa and Gilliland warn that these numbers are not valid targets. Prefer internal baselines, the naive forecast and forecastability. IBF's newest report (Jain, #22, 2023-2024) is gated.

### Cited Findings
- **IBF conference survey (Jain & Malehorn 2006, Table 6.2), MAPE of the monthly sales forecast, overall across industries.** 1 month ahead: SKU 26% (n=94), category 18% (n=68), aggregate 13% (n=80). 2 months: 27% / 20% / 15%. 1 quarter: 30% / 19% / 17%. 1 year: 29% / 21% / 16%. Sample sizes per cell are often 1 to 10 — [Kolassa, Foresight 11, Fall 2008, Table 2](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
  - Same table, 1-month SKU MAPE by industry: Consumer Products 27% (n=35), Food/Beverages 26% (n=16), Healthcare 25%, Industrial 22%, Pharma 26% (n=5), Retail 24%, Computer/Tech 19% — [Foresight 11, Table 2](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- **IBF 2007 conference survey (Jain 2007), MAPE, SKU / category / aggregate.** Consumer Products 1 month: 29% / 19% / 16%; 1 year: 35% / 28% / 21%. Food & Beverages 1 month: 27% / 24% / 24%. Industrial Products 1 month: 19% / 17% / 16%. Respondent counts were not reported — [Foresight 11, Table 3](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- **McCarthy et al. (2006) practitioner surveys, MAPE, 1984 vs 1995 vs 2006.** SKU-level MAPE at horizons up to 3 months: 16% → 18% → 21%. At 4-24 months: 21% → 21% → 36%. SKU-by-location at up to 3 months: 24% (1995) → 34% (2006). The weighted average for short horizons was 15% → 16% → 24%, i.e. short-term accuracy got *worse*. The 2006 sample was small (often n<10 per cell) — [Foresight 11, Table 1](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- **M2-Competition (Makridakis et al. 1993), 23 company series.** Best-method MAPE 1 year ahead ranged from 3.8% (paper) to 23% (pharma). Simple methods (seasonal naive, damped-trend smoothing) often beat complex ones and judgmental adjustment — [Foresight 11, Table 4](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- **Kolassa (2008) critique.** Survey benchmarks are not comparable across product, process, time frame, granularity and KPI definition. IBF respondents are conference attendees and probably better than average. Some cells show 1-year error lower than 1-month error, which is implausible. He recommends internal benchmarks and process-oriented targets instead — [Foresight 11, pp.6-9](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- **Retail (IBF surveys, "last five years", posted 2018).** The article gives SKU / category / aggregate error at 1 month, 2 months and 1 quarter (1-month SKU about 30%). The metric is not named, and the table as rendered is garbled: errors appear to *fall* with horizon. Treat it as unreliable — [Demand-Planning.com, Ask Dr. Jain, 2018](https://demand-planning.com/2018/06/22/what-are-the-benchmarks-in-retail-forecasting-accuracy/)
- **IBF Research Report #22, "Benchmarking Forecast Errors: 2023-2024" (Chaman L. Jain).** It covers SKU and category level for all industries and for Consumer Products, Food & Beverages, Industrial, Pharma and Retail. It includes weighted-average errors by industry and a 2017-19 vs 2020-22 vs 2023-24 comparison. The figures are behind registration — [IBF](https://ibf.org/knowledge/reports/benchmarking-forecast-errors-2023-2024). There is also an IBF COVID-period report — [IBF](https://ibf.org/knowledge/reports/benchmarking-forecast-error-during-covid19)
- A different survey reported average forecast error of 39% in CPG and 36% in chemicals. Gilliland notes the calculation method was unclear — [SAS blog 2012](https://blogs.sas.com/content/forecasting/2012/08/27/more-on-forecasting-benchmarks)
- Gilliland reports that many companies, on the whole, forecast worse than a naive model — [SAS FVA Q&A](https://blogs.sas.com/content/forecasting/2013/07/01/forecast-value-added-qa-part-4)
- Recent Gartner research (2025-2026 abstracts) addresses root causes of error, setting *attainable* accuracy targets, and monetizing accuracy for high-value products — [Gartner abstracts via search](https://www.gartner.com/en/documents/6892666)

### Inferences
- A portfolio dashboard should show benchmarks as *context* bands (e.g. SKU-month lag-1 MAPE of roughly 20-30% in old IBF surveys), always labeled with year and metric. Targets should come from the item's own naive error and forecastability class.
- A mock rBLG product has no meaningful external peer group. For it, FVA vs naive is the right "benchmark" (label it [mock]).

### Gaps
- No current (2024-2026) openly published benchmark numbers were found. IBF #22, APQC Open Standards Benchmarking forecast-accuracy measures and Gartner peer data are all gated.
- APQC was not searched in depth in this pass.

## Forecastability segmentation (ABC/XYZ, CoV) and accuracy targets

### Takeaway
Segment by value (ABC) and by variability (XYZ, via coefficient of variation = σ/μ of demand, or via achieved 1-WMAPE). Then set different accuracy targets and methods per cell. Cutoffs are company-specific, not standard.

### Cited Findings
- XYZ uses CoV = std dev / mean of demand. One common cut is X ≤ 10%, Y 10-25%, Z > 25%, with the note that there is no single criterion and limits must be adapted to each firm — [Mecalux: ABC XYZ](https://www.mecalux.com/blog/abc-xyz)
- Other guides use CoV cutoffs of 0.5 and 1.0 as starting points. Calibrate on the CoV histogram's natural breaks. Intermittent SKUs (structural zeros) belong in Z whatever their CoV — [SCM Dojo guide](https://www.scmdojo.com/blog/abc-xyz-analysis-complete-guide/); [MetricGate XYZ](https://metricgate.com/docs/xyz-demand-classification/)
- One guide claims X items (CoV < 0.5) reach > 95% accuracy with standard methods. This is a rule of thumb only — [SCM Dojo](https://www.scmdojo.com/blog/abc-xyz-analysis-complete-guide/)
- A Twente thesis classed forecastability by achieved statistical accuracy (1 - wMAPE): X ≥ 80% and Y ≥ 65% in a stable market, and X ≥ 65% and Y ≥ 50% in volatile markets. Targets therefore differ by market — [Noordstar, Univ. of Twente](https://essay.utwente.nl/fileshare/file/79730/Noordstar_IEM_BMS.pdf)
- SAP APO practice uses ABC/XYZ to choose forecast models and planner attention — [SAP blog 2019](https://blogs.sap.com/2019/11/28/using-abc-xyz-analysis-to-optimise-your-forecast-in-sap-apo/)
- Forecastability differs by product (e.g. seasonal lawn mowers vs canned soup), which is a main reason cross-company benchmarks mislead — [Kolassa, Foresight 11](https://bauer.uh.edu/egardner/4365%20Forecasting/2008-11_Fall_Issue11[1].pdf)
- For seasonal or intermittent items, prefer MASE or WAPE over MAPE — [Umbrex](https://umbrex.com/resources/company-analysis/supply-chain-logistics/demand-forecast-accuracy/); [SAP Q&A](https://answers.sap.com/t5/supply-chain-management-q-a/sap-ibp-error-measures/qaq-p/12723161)

### Inferences
- Typical use: AX gets a tight target, a statistical forecast and touch-less planning. AZ gets planner focus and more safety stock or make-to-order. CZ gets a simple method or no forecast, and buffers. This is a diagnostic/prescriptive input to safety stock and planner workload (tactical).
- A "forecastability" tile (naive MASE or CoV per item) explains why a segment misses target, which makes it diagnostic.

### Gaps
- No authoritative (ASCM/IBF) standard CoV cutoffs exist. All thresholds found are practitioner rules of thumb.
- Demand sensing (short-horizon, downstream-signal forecasting) has no openly cited accuracy-uplift figures. Vendor claims were not verified.

## S&OP / IBP KPIs, maturity models and executive dashboard content

### Takeaway
IBP is a monthly 5-step cycle (portfolio → demand → supply → integrated reconciliation → management business review) over a 24+ month horizon. Its KPIs reconcile volume and value: aggregate forecast accuracy and bias, demand fill or unmet demand (the gap), production/inventory plan adherence, service, and plan-vs-budget revenue/margin. The executive view compares scenarios and tracks gap closure to the business plan.

### Cited Findings
**Process and horizon**
- The Oliver Wight IBP monthly cycle has five sequential steps: Product Portfolio Management Review, Demand Management Review, Supply Chain Review, Integrated Reconciliation Review and Management Business Review. Older naming: Product/Demand/Supply Management Reviews — [Oliver Wight ConnectStrat IBP whitepaper](https://supplychainbrain.com/ext/resources/0-whitepapers/Oliver-Wight/Oliver_Wight_ConnectStratIBP.pdf); [MHD Supply Chain 2018](https://mhdsupplychain.com.au/2018/02/16/weeks-mhd-article/)
- The product step comes first because a credible demand plan needs portfolio plans. Supply responds once demand is defined — [Oliver Wight DIY IBP whitepaper](https://www.supplychainbrain.com/ext/resources/0-whitepapers/Oliver-Wight/OliverWight_DIY_IBP_Lee.pdf)
- The integrated plan covers the agreed IBP horizon, minimum 24 months. The MBR is where leadership approves the plans and sets direction — [Umbrex IBP framework](https://umbrex.com/resources/frameworks/supply-chain-frameworks/integrated-business-planning-ibp-framework/); [Oliver Wight MBR whitepaper page](https://oliverwight-americas.com/whitepapers/the-management-business-review-deploying-strategy-with-integrated-business-planning/)

**KPIs by review (Oracle S&OP reference design)**
- *Demand review:* consensus waterfall (lag 4/8/13-week accuracy), marketing and sales forecasts vs consensus, consensus forecast vs budget in units and currency, and real-time bookings vs consensus exceptions — [Oracle EBS S&OP worksheets](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm)
- *Supply review:* consensus vs constrained forecast, **unmet demand, Demand Fill %, unmet revenue** (the demand-supply gap), resource and supplier rough-cut capacity (utilization %), **production plan accuracy** (planned vs actual production), **inventory adherence %** and periods on hand, projected backlog, and a consolidated demand/supply/inventory view — [Oracle](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm)
- *Financial review:* consensus value vs financial forecast and budget (quarterly), and an operational plan vs budget P&L (revenue, cost, profit, margin %) — [Oracle](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm)
- *Executive review:* cumulative YTD constrained plan vs budget, a KPI dashboard by scenario and category (Demand Fill %, margin %, revenue, cost, profit, inventory, backlog, accuracy) and a side-by-side KPI scenario comparison — [Oracle](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm); [Oracle Cloud S&OP Executive Reviews](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25b/fasop/executive-reviews.html)
- An executive S&OP adherence dashboard uses red/amber/green status for volume, mix, inventory, service and capacity adherence — [Umbrex: S&OP Plan Adherence](https://umbrex.com/resources/company-analysis/supply-chain-logistics/sop-plan-adherence/)
- o9 frames executive views around a shared KPI set (OTIF, order cycle time, inventory value, service level) tied to a business-unit P&L — [o9 supply chain analytics](https://o9solutions.com/solutions/supply-chain-analytics/)
- Gartner research ties S&OP decisions to financial targets to drive **gap closure** — [Gartner abstract 5909975](https://www.gartner.com/en/documents/5909975)
- Start with 3-5 core S&OP KPIs linked to service, cash and cost before expanding — [GoComet](https://www.gocomet.com/blog/sop-kpis-evaluating-effectiveness-leveraging-effort/)
- Common failure modes are mistrust of data and weak executive buy-in — [SupplyChainBrain](https://www.supplychainbrain.com/blogs/1-think-tank/post/23351-so-your-sop-initiative-isnt-working-out-heres-why)
- Per an ISM article, Gartner's supply chain metrics pyramid places demand forecast error/accuracy at the top level — [ISM, Jan 2024](https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2024/2024-01/the-monthly-metric-demand-forecast-error-percentage/)

**Maturity models**
- Gartner's S&OP maturity model has 5 stages. Third parties name them React, Anticipate, Integrate, Collaborate, Orchestrate, assessed across dimensions such as outcome, process focus, organization, metrics, time horizon and technology. Most firms are at stages 1-2 or 1-3. The Gartner primary page is gated, so the stage names are not confirmed from Gartner directly — [Gartner S&OP maturity page](https://www.gartner.com/en/supply-chain/trends/sales-operations-planning-sop-maturity); [Jedox summary](https://jedox.com/en/blog/5-sop-maturity-levels); [Kinaxis](https://kinaxis.com/ja/node/2209)
- ASCM refers to a Gartner model with four higher-maturity stages, which conflicts with the five-stage version. This is unresolved — [ASCM: S&OP and the digital supply chain](https://www.ascm.org/ascm-insights/sop-and-the-digital-supply-chain/)
- Grimson & Pyke (2007) is an academic 5-stage model: no S&OP → reactive → standard → advanced → proactive — [Grimson & Pyke 2007 (Aalto course copy)](https://mycourses.aalto.fi/pluginfile.php/1938344/mod_folder/content/0/Session%205%20Gymson%20and%20Pyke%202007%20Sales%20and%20Operations%20Planning.pdf)
- Oliver Wight runs a Class A certification / IBP maturity framework. Details were not retrieved — [Oliver Wight ConnectStrat IBP](https://supplychainbrain.com/ext/resources/0-whitepapers/Oliver-Wight/Oliver_Wight_ConnectStratIBP.pdf)

### Inferences
- Planning level: S&OP/IBP KPIs are tactical (monthly, 3-24+ months, product family). Aggregate (family-month) accuracy is the S&OP accuracy KPI, while SKU-week accuracy belongs to the demand planner and MPS (operational).
- Analytics type: plan vs actual (adherence, attainment, revenue vs budget) is descriptive. Gap waterfalls and unmet-demand drivers are diagnostic. Projected inventory and backlog over the horizon are predictive. Scenario comparison with a recommended scenario for MBR decision is prescriptive.
- A minimal executive S&OP page for this repo: (1) 24-month family volume chart (actuals + consensus + constrained + budget), (2) demand-supply gap / Demand Fill % with unmet revenue, (3) revenue and margin plan vs budget (cumulative), (4) aggregate accuracy and bias trend, (5) production and inventory plan adherence (RAG), (6) scenario comparison table, (7) decisions/assumptions log.

### Gaps
- No published numeric targets for production plan adherence or S&OP plan attainment were found from a primary source. Practitioner figures (e.g. ±5-10%) would need verification.
- The Gartner and Oliver Wight primary documents are gated, so stage names and MBR agenda content come from secondary sources.

## Predictive and prescriptive elements in demand planning dashboards

### Takeaway
Best-practice demand dashboards go beyond error reporting. They show forecasts with prediction intervals (scored by pinball/Winkler/CRPS), bias alerts with recommended corrections, FVA by step, exception lists (bookings outpacing forecast) and scenario comparisons.

### Cited Findings
- Prediction intervals and quantile forecasts are scored by the quantile (pinball) score. The Winkler score covers interval width plus a penalty of 2/α times any miss. CRPS averages quantile scores over the whole distribution. Skill scores compare these to a naive benchmark — [FPP3 sec. 5.9-5.10](https://otexts.com/fpp3/accuracy.html)
- SAP IBP scales a time-phased forecast-error standard deviation from the error CV, an uncertainty input to inventory optimization. It can filter outliers before estimating bias and CV — [SAP Learning: IBP inventory forecast error](https://learning.sap.com/courses/mastering-sap-ibp-for-inventory-planning-and-optimization/forecast-error-calculation_d29e718e-1a81-4ad8-a662-e486272b6976)
- SAP IBP's forecast error dashboard tracks FVA by comparing forecast versions — [SAP Learning: Measuring Forecast Performance](https://learning.sap.com/courses/mastering-sap-ibp-for-demand/measuring-forecast-performance_d9110125-e6ae-4543-a3f1-fef3f1e4959a)
- Bias correction is a prescriptive control: IBP can automatically adjust historical forecasts for bias (positive/negative/both) within set bounds — [SAP Learning](https://learning.sap.com/courses/mastering-sap-ibp-for-inventory-planning-and-optimization/forecast-error-calculation_d29e718e-1a81-4ad8-a662-e486272b6976)
- Demand sensing responds to short-term drivers (promotions, weather, viral trends, retailer inventory moves) that shift demand within days — [SAPinsider](https://sapinsider.org/articles/elevating-consumer-products-forecast-accuracy-with-sap-ibp/?hs-embed-af=t)
- An exception view tracks future bookings vs consensus at item level to catch orders outrunning the forecast — [Oracle S&OP](https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506366.htm)
- A tracking signal outside ±4 means the forecast is biased and should be re-fit (a recommended action) — [MetricGate](https://metricgate.com/calculator/mad-tracking-signal)

### Inferences
- A best-practice **demand planning dashboard** (operational/tactical) contains:
  - Headline WMAPE accuracy and % bias at lag = lead time, trended (descriptive).
  - Accuracy by ABC/XYZ cell vs segment target (diagnostic).
  - A FVA stairstep vs naive (diagnostic).
  - A tracking-signal exception list with ±4 limits and suggested actions: re-fit model, remove override, review the source of bias (prescriptive).
  - Forecast fan chart with 80/95% intervals and interval coverage (predictive).
  - An error waterfall by lag (diagnostic).
  - Bookings-vs-forecast short-term sensing alerts (predictive).
- For ppsim's mock rBLG case, all accuracy targets and benchmark bands should be labeled [mock] or [estimate] and the cited survey figures [source], per the house rules.

### Gaps
- No vendor-neutral, primary-source specification of a "standard" demand planning dashboard layout was found. The layout above is synthesized from Oracle, SAP and practitioner sources.
- Published demand-sensing accuracy uplift claims were not found from independent sources.
