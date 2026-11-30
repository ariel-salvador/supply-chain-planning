# Supply planning / MPS, MRP, and production & capacity KPIs and dashboards

Research date: 2026-11-29. All findings are paraphrased. Benchmarks are flagged with their year or origin. Vendor sources are marked as vendor claims. Labels for planning level (strategic / tactical / operational) and analytics type (descriptive / diagnostic / predictive / prescriptive) are researcher classifications. They are inferences, not cited facts, and are listed under Inferences.

## MPS / supply planning KPIs: schedule attainment, MPS stability and time fences, planned vs actual, ATP, supply-vs-demand gap

### Takeaway
The core MPS KPIs are schedule attainment (planned vs actual), schedule stability (changes inside the frozen or planning time fence), and ATP-based promise reliability. One practitioner source puts world-class schedule achievement at 95% or more and treats anything under 90% as a warning sign. APQC tracks production schedule attainment as a standard measure, but its benchmark values are behind membership, so I found no public APQC number.

### Cited Findings
- **Production schedule attainment (APQC):** APQC's Open Standards Benchmarking measures average production schedule attainment for a planning period on primary (high-level) products. The unit is percent, and the measure sits under process efficiency in APQC's manufacturing measures list. The measure page returned HTTP 403 and the search excerpts showed no median or quartile values. — [APQC measure](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/production-schedule-attainment-during); [APQC Manufacturing measures list (2012 PDF)](https://www.apqc.org/sites/default/files/files/OSB/measureLists/20120812/Measures%20List%20-%20Manufacturing.pdf)
- **Schedule attainment formula (vendor):** Completed planned work ÷ planned work. "Completed" means orders produced and shipped within the original lead time. — [MachineMetrics](https://www.machinemetrics.com/blog/schedule-attainment)
- **Schedule achievement target (practitioner):** The share of MPS quantities produced as planned. 95%+ is called world-class, and below 90% points to unrealistic scheduling or execution problems. The source does not publish its own benchmark data. — [Rework: Master Production Scheduling](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling)
- **MPS stability measures (practitioner):** The suggested measures are the share of the schedule changed inside the frozen zone, the average size of quantity changes, and how often due dates change. Frequent frozen-zone violations suggest the horizon or time-fence policy is inadequate. Changes inside the frozen zone need senior approval. — [Rework](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling)
- **Weekly schedule attainment as the first MPS metric:** It is measured by locking the schedule at the end of each week and comparing actuals against it (Sheldon / Proud master-scheduling texts, summarized in search excerpts; full text not retrieved). — [GlobalSpec: World Class Master Scheduling ch. 9](https://www.globalspec.com/reference/47620/203279/chapter-9-measuring-the-master-production-scheduling-process)
- **Oliver Wight Class A:** The ABCD Checklist asks whether the MPS is realistic and achievable and whether valid material plans exist for all components of MPS items. The Class A Standard for Business Excellence (7th ed.) replaced the earlier checklist. I could not retrieve the standard's numeric MPS-performance threshold. — [Oliver Wight Americas](https://oliverwight-americas.com/?p=1203); [Wiley: Master Planning & Scheduling, App. A, performance standards](https://www.oreilly.com/library/view/master-planning-and/9781119809418/b03.xhtml)
- **Demand time fence (APICS definition, as quoted by Oracle NetSuite):** The point inside which the forecast is no longer included in total demand. Inside it, actual customer orders drive the plan. — [Oracle NetSuite Supply Planning Glossary](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_163664509886.html); [NetSuite Demand Time Fences](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_3848105396.html)
- **Planning time fence (vendor wording):** Inside it, the planning run does not automatically change the current material plan or master schedule. Beyond it, the master scheduler or the system may change the schedule freely. — [Oracle EBS Time Fence Control](https://docs.oracle.com/cd/E18727_01/doc.121/e15188/T478564T479135.htm); [IFS Time Fence Demand and Planning](https://ifshelp.instron.com/ifsdoc/documentation/en/MasterScheduling/AboutTimeFenceDemandAndPlanning.htm); [JD Edwards Time Fences](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/time-fences-and-the-time-series.html)
- **Typical time-fence lengths (practitioner, not a standard):** Rework gives the demand time fence as typically 4–8 weeks (order-driven inside, forecast-driven beyond) and the planning time fence as 2–4 weeks (schedule frozen inside). A separate vendor source says the demand time fence usually runs to the end of the part's lead time. The two sources disagree on which fence is shorter, so treat these ranges as illustrative. — [Rework](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling); [IFS](https://ifshelp.instron.com/ifsdoc/documentation/en/MasterScheduling/AboutTimeFenceDemandAndPlanning.htm)
- **Available-to-promise (APICS/CPIM):** ATP is the uncommitted portion of inventory and planned production in the master schedule, used to support order promising. Forecasts are excluded. There are three methods: discrete, cumulative without look-ahead, and cumulative with look-ahead. Discrete ATP is computed for the first period and for each period with an MPS receipt. First-period ATP = on-hand minus due and overdue customer orders. — [ASCM CPIM 2019 excerpt (PDF)](https://learningsystem.ascm.org/wp-content/uploads/2018/11/APICS_CPIM_2019_Excerpt.pdf)
- **Cumulative ATP:** Carries unreserved quantity forward into later periods and can go negative. In Infor's worked example, discrete ATP for periods 0 and 1 is 40 and 50, and cumulative ATP is 40 and 90. — [Infor M3 ATP](https://docs.infor.com/m3udi/2026.10/en-us/m3beud/scplanhs/cts090.html); [Infor LN cumulative ATP](https://docs.infor.com/ln/2023.x/en-us/lnolh/cpolh/cpom000332.html)
- **ATP accuracy KPI (practitioner):** Whether ATP promises match actual delivery. Frequent missed promises point to problems with ATP logic or inventory records. — [Rework](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling)
- **Data accuracy as an MPS prerequisite (practitioner):** BOM, inventory and lead-time accuracy of 95%+ works well, and below 90% causes the MPS to fail. — [Rework](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling)

### Inferences
- **Schedule attainment:** Operational and tactical. Descriptive, and diagnostic when broken down by reason code. It answers "is the MPS realistic and is the plant executing it?"
- **MPS stability / frozen-zone changes:** Tactical. Descriptive and diagnostic. It supports the decision to tighten time-fence policy or change who approves changes.
- **ATP:** Operational. Descriptive, and prescriptive when used to promise orders. It answers "can I accept this order for this date?"
- **Supply plan vs demand plan gap:** Tactical (S&OP / MPS). Descriptive, and predictive across the horizon. It answers whether to add capacity, build ahead, or reshape demand. I found no dedicated public definition beyond vendor alert descriptions (see the predictive section).
- **Formulas a simulator could use:** attainment = Σ min(actual, planned) ÷ Σ planned per bucket (the min() stops overproduction from masking a miss). Stability = count or volume of changes to MPS quantities or dates inside the planning time fence ÷ total MPS lines or volume in that window. The min() variant is common practice, but I did not find a source for it.

### Gaps
- No public APQC median or top-quartile value for production schedule attainment (membership paywall).
- No retrieved ASCM Dictionary wording for "planning time fence" (only vendor paraphrases), and no official numeric Class A MPS-performance threshold (Oliver Wight standard not public).
- No published benchmark for MPS stability or frozen-zone change rate.

## Materials planning / MRP KPIs: material availability and clear-to-build, exception messages, nervousness, data accuracy

### Takeaway
MRP planners are judged on material availability or clear-to-build, on how promptly they clear exception messages, on plan nervousness, and on master-data accuracy. The most-quoted data-accuracy bars are inventory record accuracy of 95% (acceptable) to 98% (robust), and BOM accuracy of at least 98% (99%+ is "good" Class A). Cycle-count tolerances are set by ABC class.

### Cited Findings
- **Clear-to-build (CTB):** No single standard definition exists. Each vendor defines it differently.
  - LeanDNA: an order counts as clear to build only when every component passes its availability checks, and site dashboards show a rolled-up CTB %. — [LeanDNA](https://www.leandna.com/?p=22701)
  - Oracle Cloud SCM uses a quantity basis: Ready-to-Build % = ready-to-build quantity ÷ supply quantity, counting only components flagged for CTB. — [Oracle Cloud: Ready to Build](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24b/fausp/how-you-prioritize-work-orders-with-ready-to-build-items.html)
  - Nectari/Acumatica uses the inverse: the % of active production orders blocked by material shortages. — [Nectari Material Readiness & Constraints](https://onlinehelp.nectari.com/2026.R4/predefined-analysis/acumatica/dashboards/Manufacturing/material-readiness-and-constraints)
  - CTB can also be stated as a quantity, e.g. clear to build 75 of 100 units because of one constrained part. — [SourceDay](https://sourceday.com/blog/clear-to-build-and-your-supply-chain-what-you-need-to-know/)
- **MRP exception messages (SAP):** Exception codes include 10 = reschedule in, 15 = reschedule out, and 20 = cancel process. "Cancel" is raised when no future requirement needs a receipt. The rescheduling horizon is measured from the MRP date. — [SAP Help: Rescheduling Check](https://help.sap.com/doc/9dadce5314894208e10000000a174cb4/3.6/en-US/0a98b6535fe6b74ce10000000a174cb4.html)
- **Infor:** Move-in and move-out messages carry a suggested date, and tolerance factors on the planning parameters set when a message is raised. Infor LN's planner workspace has an Exception Messages widget that lists reschedule-in, reschedule-out and cancel records for the logged-in planner's items. This is an exception-driven work queue. — [Infor CSI About Exception Messages](https://docs.infor.com/csi/2026.10/en-us/csbiolh/inventory_user_cl_sl/lsm1454144400736.html); [Infor LN Exception Messages widget](https://docs.infor.com/lnwidg/ce/en-us/lnwidgolh/pages/infor_ln_exception_messages.html)
- **Oracle:** The Planner Workbench groups exceptions by type. Exception filters reduce how many messages the planning engine issues, which is the noise-control lever. — [Oracle EBS planning exceptions](https://docs.oracle.com/cd/E18727_01/doc.121/e13358/T309464T309475.htm)
- **NetSuite:** Exposes reschedule action messages through saved searches that feed reminders and dashboards. — [NetSuite Planning Action Messages](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3865354301.html)
- **SAP S/4HANA Fiori:** "Monitor Material Coverage" filters materials by area of responsibility and by a shortage definition, and links to "Manage Material Coverage" for solving them. It shows only shortages inside a shortage evaluation period. A 2022 community blog notes it does not manage MRP exception messages the way the classic MD07 transaction does, and exceptions go through situation handling ("Detect MRP Situations"). — [SAP Help Fiori Monitor Material Coverage](https://help.sap.com/fiori_bs2013/helpdata/en/58/fca552d161224fe10000000a445394/content.htm); [SAP blog 2022 MD07/MD04 vs Monitor Material Coverage](https://blogs.sap.com/2022/12/27/comparing-md07-md04-vs-monitor-material-coverage-app-1-2/)
- **MRP nervousness:** Instability in the quantity or timing of planned orders from one planning run to the next. Inderfurth (2024 working paper) separates quantity-oriented from setup-oriented stability, and short-term (first period) from long-term (several periods weighted), giving four measures. — [Inderfurth 2024, OVGU FEMM working paper](https://fww.ovgu.de/fww_media/femm/femm_2024/2024_05.pdf)
- **Dampening nervousness:** Blackburn, Kropp & Millen (1986, Management Science) found that freezing the schedule within the horizon, or adding a change cost, dominated under most conditions. Safety stock and lot-for-lot were not cost-effective against rolling-horizon nervousness. — [INFORMS: Mgmt Sci 32(4):413–429](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.32.4.413)
- **Practitioner dampeners:** Time fences, firm planned orders (the planner locks quantity or date so MRP will not rewrite them), and controlled regeneration. — [Open Exam Prep CPIM 7.3](https://open-exam-prep.com/study-guides/cpim/mrp-capacity/changes-supply-disruptions)
- **Accuracy thresholds (Class A and CPIM study material, secondary):**
  - Inventory record accuracy: 95% is acceptable and 98% is robust. A CPIM guide recommends ≥95% and calls ≥98% world-class.
  - BOM accuracy: at least 98%, with 99%+ "good" for Class A.
  - Some other practitioner sources treat 90% as good and 95% as world-class, so thresholds vary by source.
  - Sources: [Trusted Institute CPIM: Inventory accuracy & cycle counting](https://trustedinstitute.com/concept/cpim/inventory-management/inventory-accuracy-cycle-counting/); [GlobalSpec: World Class Master Scheduling, Data accuracy (403 on fetch; search excerpt only)](https://www.globalspec.com/reference/47612/203279/data-accuracy)
- **Cycle-count tolerances (example, CPIM guide):** ±0.2% for A items, ±1% for B items, ±5% for C items. A count is "accurate" if its variance falls within tolerance. — [Trusted Institute CPIM](https://trustedinstitute.com/concept/cpim/inventory-management/inventory-accuracy-cycle-counting/)
- **The "98% for MRP" rule:** It is a rule of thumb, not a hard requirement. MRP can work with lower accuracy, but at a cost in availability or extra inventory. — [TechTarget](https://www.techtarget.com/enterprise-software/answer/Can-MRP-be-successful-without-98-percent-inventory-accuracy)
- **ISM** treats inventory accuracy rate as a monthly supply-management metric (2024). — [ISM Monthly Metric: Inventory Accuracy Rate (2024)](https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2024/2024-03/the-monthly-metric-inventory-accuracy-rate/)

### Inferences
- **Clear-to-build / material availability %:** Operational. Descriptive, and predictive when projected forward over the horizon. It answers "which orders can I release or start now, and which parts do I expedite?"
- **Exception message counts and age:** Operational. Diagnostic. They measure planner workload and plan health. The decision is which supply order to expedite, de-expedite, or cancel.
- **Planned-order release on time:** % of planned orders converted or released by their release date; the inverse is past-due releases. Operational. Descriptive. I found no public benchmark.
- **Nervousness:** Tactical. Diagnostic. It tells you whether to firm orders, widen fences, or change lot-sizing.
- **Inventory record, BOM and lead-time accuracy:** Tactical master-data KPIs. Descriptive and diagnostic. They answer whether the MRP output can be trusted and where cycle counts or data clean-up should focus.
- **A simple lead-time accuracy measure:** % of receipts whose actual lead time falls within ±X% of the planned lead time. I found no published standard X.
- **For this repo's engine:** Exception messages (reschedule in, out, cancel, release past due) can be generated directly from the MRP grid by comparing scheduled-receipt due dates with net-requirement dates. CTB per planned order is a direct by-product of netting component availability.

### Gaps
- No public benchmark for MRP exception rate (e.g. exceptions per item per run), planned-order release on-time %, or lead-time accuracy targets.
- No ASCM Dictionary primary text retrieved for record-accuracy thresholds. The 95%/98% figures come from secondary Class A and CPIM material.

## Production planning, scheduling and capacity KPIs: RCCP/CRP, utilisation, bottlenecks (TOC), OEE, yield, scrap, changeover, batch failures

### Takeaway
RCCP checks the MPS against critical resources using bills of resources. CRP checks detailed MRP orders against all work centres. OEE (availability × performance × quality) is the headline equipment KPI. The 85% world-class figure dates from Nakajima's TPM work (book published 1984) and applies to discrete manufacturing, while typical plants run near 60%. For biomanufacturing, BioPlan surveys show batch failures roughly once every 58–63 weeks per facility (2021–2022), led by operator error, equipment failure and contamination. No public industry-wide contamination rate exists for precision fermentation.

### Cited Findings
- **RCCP:** Compares MPS resource requirements with available capacity at critical work centres, typically key resources only. It is a gross technique that ignores scheduled receipts and on-hand stock. Routing-based RCCP uses MPS quantities and bills of resources. — [Oracle EBS Capacity Planning](https://docs.oracle.com/cd/E18727_01/doc.121/e15189/T473818T473824.htm); [Oracle Overview of Capacity Planning](https://docs.oracle.com/cd/A60725_05/html/comnls/us/crp/ovwcp.htm)
- **CRP:** More detailed than RCCP. It accounts for scheduled receipts and on-hand stock and checks all resources needed by the material plan. — [Oracle EBS CRP](https://docs.oracle.com/cd/E18727_01/doc.121/e15189/T473818T474891.htm)
- **RCCP methods:** Capacity planning using overall factors (CPOF), capacity bills, and resource profiles. Infor calls the linking key the "resource requirements profile". — [Smartsheet RCCP](https://www.smartsheet.com/content/rough-cut-capacity-planning); [Infor M3 RCCP](https://docs.infor.com/m3udi/16.x/en-us/m3beud/scplanhs/qqf1567522037446.html)
- **Theory of Constraints:**
  - The five focusing steps are identify, exploit, subordinate, elevate, and repeat if the constraint moves (avoid inertia). — [leanproduction.com TOC](https://leanproduction.com/theory-of-constraints)
  - Drum-buffer-rope: the drum is the constraint's pace, the buffer is time or inventory in front of the constraint, and the rope throttles material release. — [BDC: Drum-Buffer-Rope](https://www.bdc.ca/en/articles-tools/operations/operational-efficiency/production-planning-drum-buffer-rope)
  - Improving non-constraints adds little unless it helps the constraint. — [Umbrex TOC](https://umbrex.com/resources/frameworks/project-management-frameworks/theory-of-constraints-toc/)
- **OEE definition:** Fully productive time ÷ planned production time = Availability × Performance × Quality. The factors multiply, so 90% on each gives only about 73%. — [OEE.com World-Class OEE (Vorne)](https://www.oee.com/world-class-oee/)
- **World-class OEE benchmark: 85%.** The component targets are 90% availability, 95% performance and 99% quality. OEE.com gives 99%, while Tractian gives 99.9% quality (0.90 × 0.95 × 0.999 ≈ 85.4%).
  - **Origin:** Seiichi Nakajima, *Introduction to TPM* (1984; English edition 1988). Japanese Distinguished Plant Prize winners all exceeded 85%.
  - **Caveats:** It reflects 1970s Japan and automotive, and applies to discrete manufacturing, not process industries.
  - **Typical plants:** Most are closer to 60%, and Vorne says it sees more plants below 45% than above 85%.
  - Sources: [OEE.com](https://www.oee.com/world-class-oee/); [Tractian](https://tractian.com/en/blog/world-class-oee)
  - **Conflicting split:** Fluke says each factor needs about 95% to reach 85%. That split is inconsistent with the 90/95/99 version. — [Fluke](https://www.fluke.com/en-us/learn/blog/predictive-maintenance/oee)
- **Setting OEE targets:** Pick a target reachable in about 3–4 months. Use separate targets for dissimilar lines, because high-mix lines carry more changeover loss. — [OEE.com](https://www.oee.com/world-class-oee/)
- **APQC related measures:**
  - Actual production rate as a % of the maximum capable rate; the goal is close to 100%. — [APQC](https://www.apqc.org/resource-library/resource/benchmarking-actual-vs-maximum-production-rate)
  - Unplanned machine downtime as a % of scheduled run time. — [APQC](https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/unplanned-machine-downtime-percentage)
- **First-pass yield (FPY):** Good units ÷ units entering the step. **Rolled throughput yield (RTY):** the product of each step's FPY. In Wikipedia's worked example, 0.85 × 0.889 × 0.8125 × 0.827 ≈ 0.51. Sources differ on whether FPY and "throughput yield" mean the same thing. High-volume electronics often targets FPY ≥ 99% (vendor claim). — [Wikipedia FPY](https://en.wikipedia.org/wiki/First-pass_yield); [MRPeasy](https://www.mrpeasy.com/blog/first-pass-yield/)
- **SMED / changeover:** Lean Enterprise Institute defines SMED as changing over equipment between part numbers in as little time as possible, with a target under 10 minutes. The key step is to separate internal setup (machine stopped) from external setup (machine running) and convert internal steps to external. Shingo's book on SMED was published in 1985. Reported reductions vary: about 94% average (Reliable Plant) versus 50–80% typical (Tractian). — [LEI Lexicon](https://www.lean.org/lexicon-terms/single-minute-exchange-of-die/); [leanproduction.com SMED](https://leanproduction.com/smed); [Reliable Plant](https://www.reliableplant.com/Articles/Print/14965); [Tractian SMED](https://tractian.com/en/glossary/single-minute-exchange-of-dies-smed)
- **Biomanufacturing batch failures (BioPlan surveys):**
  - **Mean time between failures per facility:** about 40 weeks roughly 15 years earlier (5th survey), 63 weeks in 2021, 58 weeks in 2022, and a projected 70 weeks over the next decade.
  - **Causes in 2022:** Operator error is the top cause at 3.8% (commercial and clinical), equipment failure is second at 3.3% (commercial), and contamination is third at commercial scale. The article does not state the denominator for these percentages.
  - Source: Ranck, BioPlan 19th Annual Report, April 2022 — [BioProcess Online, 2022](https://www.bioprocessonline.com/doc/bioprocessing-sees-continued-improvements-in-batch-failure-reductions-in-0001)
  - **Older BioPlan figure:** For facilities of 1,000 L and larger, contamination was the highest failure cause, at 2.3%. — [Pharmaceutical Manufacturing](https://www.pharmamanufacturing.com/home/article/11358453/biopharm-biomanufacturing-shows-signs-of-maturity-pat-adoption-pharmaceutical-manufacturing)
  - **22nd report (2025):** Operator error is still the most persistent cause, and contamination remains among the top causes at commercial scale. — [BioProcess Online, Dec 2025](https://www.bioprocessonline.com/doc/survey-sus-insufficient-for-of-biopharma-0001)
- **Industrial (enzyme) fermentation, single plant:** An ML contamination-detection study used Novonesis Salem, VA data with 23 contaminated batches out of 246 (about 9%). This is one site's dataset, not a benchmark. The study also notes that plants usually detect contamination with simple threshold rules. — [Virginia Tech thesis](https://vtechworks.lib.vt.edu/items/4e560cdc-5369-4ade-98fd-96670d974567)

### Inferences
- **Load vs capacity (RCCP/CRP):** Tactical for RCCP, operational for CRP. Descriptive and predictive. It answers whether to add shifts, overtime or outsourcing, or to level the MPS. Utilisation = load ÷ available capacity. Under TOC logic, only the constraint's utilisation needs to be near 100%.
- **OEE:** Operational. Descriptive and diagnostic (loss tree). It answers where to focus maintenance, SMED or quality work.
- **FPY / scrap / batch success rate:** Operational. Descriptive and diagnostic. For a fermentation plant, "batch success rate" (1 − failed batches ÷ batches started) is the natural yield KPI. Batch failure intervals of about 58–63 weeks per facility (BioPlan) are biopharma figures. Food-grade precision fermentation at large scale may differ, and no public number exists.
- **Contamination rate for this repo:** The approximately 9% single-plant enzyme-fermentation figure should be labeled `estimate` with heavy caveats, or modeled as `mock`.
- **Changeover time:** Operational. Diagnostic. It drives lot-size and campaign decisions. In fermentation the analogue is clean-in-place / sterilise-in-place turnaround between batches. I found no source for that in this pass.
- **Manufacturing cycle time:** Operational. Descriptive. I did not find a dedicated authoritative source in this pass.

### Gaps
- No public, cited rate (% of batches) for contamination or failed batches in precision fermentation or food-grade fermentation. BioPlan's percentages have an unclear denominator.
- No authoritative scrap-rate benchmark and no APQC public numbers for capacity utilisation.
- No source retrieved on fermentation turnaround (CIP/SIP) times or a typical fermentation-plant OEE.

## Best-practice dashboards for the master scheduler, MRP planner and production planner, plus predictive and prescriptive features

### Takeaway
Vendor documentation converges on exception-driven work queues scoped to the planner's own items: reschedule in, out and cancel lists, shortage monitors filtered by area of responsibility, and CTB percentages. Load-vs-capacity charts come from RCCP and CRP, and trend tiles track schedule attainment, stability and data accuracy. Predictive and prescriptive features in commercial tools are projected shortages, what-if capacity scenarios, and consequence analysis. These are mostly vendor marketing claims.

### Cited Findings
- **Infor LN:** The planner widget lists reschedule-in, reschedule-out and cancel exceptions only for items linked to the logged-in planner. — [Infor LN](https://docs.infor.com/lnwidg/ce/en-us/lnwidgolh/pages/infor_ln_exception_messages.html)
- **SAP Fiori:** Monitor Material Coverage scopes by area of responsibility and shortage definition, and hands off to a "manage" app for solving. — [SAP Help](https://help.sap.com/fiori_bs2013/helpdata/en/58/fca552d161224fe10000000a445394/content.htm)
- **Oracle:** The Planner Workbench groups exceptions by type and supports filtering. — [Oracle](https://docs.oracle.com/cd/E18727_01/doc.121/e13358/T309464T309475.htm)
- **LeanDNA:** Site dashboards roll up clear-to-build %. — [LeanDNA](https://www.leandna.com/?p=22701)
- **Nectari:** The "Material Readiness & Constraints" dashboard shows % of production orders blocked by shortages. — [Nectari](https://onlinehelp.nectari.com/2026.R4/predefined-analysis/acumatica/dashboards/Manufacturing/material-readiness-and-constraints)
- **Suggested MPS exception alerts (practitioner):** Inventory below safety stock, lead time above plan, capacity utilisation above a threshold, and orders that cannot be met from ATP. — [Rework](https://resources.rework.com/libraries/manufacturing-growth/master-production-scheduling)
- **Kinaxis (vendor claims):**
  - Exception-based alerts on gaps in forecasts, orders, material, capacity and shipments.
  - What-if scenarios with consequence analysis.
  - Concurrent planning that propagates a change across the network.
  - A capacity add-on for operational capacity decisions.
  - Sources: [Kinaxis supply planning](https://www.kinaxis.com/node/2885); [Kinaxis supply ebook (PDF)](https://www.kinaxis.com/sites/default/files/resources/ebook-supply-application-kinaxis.pdf)
- **Independent view:** Scenario tools can make trade-offs visible, but leaders still have to choose. — [Manufacturing Today](https://manufacturing-today.com/tech-brief/supply-chain-planning-warnings-decisions/)

### Inferences
These layouts are a synthesis by the researcher, not a published standard.

- **Master scheduler dashboard:**
  - KPI row: schedule attainment trend against a 95% target and 90% floor; frozen-zone changes per week; ATP promise reliability; supply-vs-demand gap by family over the horizon.
  - Main panel: MPS grid with the demand time fence (DTF) and planning time fence (PTF) drawn on it, plus RCCP load vs capacity for critical resources by week.
  - Work queue: orders that cannot be promised from ATP, and MPS lines violating a time fence.
- **MRP / materials planner dashboard:**
  - Work queue: exception messages by type (expedite / reschedule in, de-expedite / out, cancel, release past due) with age and value, filtered to "my items".
  - Tiles: CTB % for the next N weeks, projected shortages by date, and inventory record accuracy against the 95–98% bars and BOM accuracy against 98%.
  - Trends: nervousness (planned-order changes run over run) and exception count.
- **Production planner dashboard:**
  - CRP load vs capacity by work centre or vessel, with the constraint highlighted.
  - OEE and its three factors against site targets (world-class 85% as reference only).
  - Batch success rate / FPY, changeover or turnaround time, and schedule adherence by line.
- **Predictive and prescriptive features suitable for this engine:**
  - Projected shortages from a forward MRP run. Predictive.
  - Capacity scenarios (add a fermenter, add a shift) re-running RCCP. Predictive what-if.
  - Recommended exception actions straight from MRP logic, plus constrained rescheduling at the bottleneck (drum-buffer-rope). Prescriptive.

### Gaps
- No vendor-neutral or standards-body (ASCM/APQC) specification of a planner dashboard layout was found. The layouts above are synthesis.
- Kinaxis and other vendors give no detail on how predicted-shortage alerts are computed or thresholded.
- Siemens Opcenter and Plex scheduler dashboards were not reviewed in this pass.
