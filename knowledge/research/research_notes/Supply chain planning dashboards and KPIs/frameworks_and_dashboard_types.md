# Supply chain performance frameworks, metric hierarchies, analytics types and dashboard design

Research date: 2026-11-29. All text paraphrased; quotes kept to short phrases. Several Gartner
and APQC pages returned HTTP 403 to automated fetching, so some Gartner/APQC findings rest on
search-result snippets or trade-press restatements; these are flagged "(secondary)".

## 1. ASCM SCOR Digital Standard (SCOR DS): performance attributes, level-1 metrics, decomposition

### Takeaway
The current SCOR DS (labelled SCOR Version 14.0, (c) 2025 ASCM) has **eight performance attributes
in three categories** (Resilience: Reliability, Responsiveness, Agility; Economic: Cost, Profit,
Assets; Sustainability: Environmental, Social) and about 20 level-1 "strategic" metrics. Older
SCOR (11.0/12.0) had only five attributes (RL, RS, AG, CO, AM) and different agility/cost level-1
metrics. Level-2 and level-3 metrics are explicitly *diagnostics* of the level above (metric
decomposition / root-causing).

### Cited Findings
- SCOR DS is organized around seven management processes: Orchestrate (level-0), and Plan, Order,
  Source, Transform, Fulfill, Return (level-1). — [ASCM, SCOR DS intro & front matter v14.0 (2025)](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- SCOR's Performance section has three elements: performance attributes (strategic
  characteristics used to prioritize and align supply chain performance with business strategy),
  metrics (a connected hierarchy of discrete measures), and process/practice maturity. — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- Attribute definitions (paraphrased) — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf):
  - **Reliability (RL)**: performing tasks as expected; predictability of outcome (on time, right quantity, right quality).
  - **Responsiveness (RS)**: speed of performing tasks and of supplying customers (cycle-time metrics).
  - **Agility (AG)**: ability to respond to external influences and market changes for competitive advantage.
  - **Costs (CO)**: cost of operating supply chain processes (labor, material, management, transportation).
  - **Profit (PR)**: financial benefit when revenue exceeds expenses, costs and taxes.
  - **Assets (AM)**: efficient use of assets (e.g., inventory reduction, insourcing vs outsourcing).
  - **Environmental (EV)**: operating with minimal environmental impact (materials, water, energy).
  - **Social (SC)**: operating in line with the organization's social values (diversity and inclusion, wages, training).
- Grouping: RL/RS/AG are customer ("resilience") focused; CO/PR/AM internally ("economic")
  focused; EV/SC outward ("sustainability") focused. Every attribute has at least one level-1
  (strategic) metric. — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- **SCOR DS level-1 metrics (Table 2 of v14.0)** — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf):
  | Attribute | Level-1 metrics |
  |---|---|
  | Reliability | Perfect Order Fulfillment (RL.1.1); Perfect Supplier Order (RL.1.2); Perfect Return Order Fulfillment (RL.1.3) |
  | Responsiveness | Order Fulfillment Cycle Time (RS.1.1) |
  | Agility | Supply Chain Agility (AG.1.1) |
  | Costs | Total Supply Chain Management Costs (CO.1.1); Cost of Goods Sold (CO.1.2) |
  | Profit | EBIT as a percent of revenue (PR.1.1); Effective Tax Rate (PR.1.2) |
  | Assets | Cash-to-Cash Cycle Time (AM.1.1); Return on Fixed Assets (AM.1.2); Return on Working Capital (AM.1.3) |
  | Environmental | Materials Used (EV.1.1); Energy Consumed (EV.1.2); Water Consumed (EV.1.3); GHG Emissions (EV.1.4); Waste Generation (EV.1.5) |
  | Social | Diversity and Inclusion (SC.1.1); Wage Level (SC.1.2); Training (SC.1.3) |
- ASCM's SCOR web page states SCOR recognizes 20 strategic (level-1) metrics. — [ASCM SCOR performance intro](https://scor.ascm.org/performance/introduction) (secondary: via search snippet; page is JS-rendered)
- Decomposition: SCOR has level-1, -2 and -3 metrics; level-2 metrics are diagnostics for level-1
  (explain gaps/improvements), level-3 diagnose level-2; called "metric decomposition or
  root-causing". Codes encode attribute + level + id, e.g., RL.1.1 Perfect Order Fulfillment
  (level 1) is diagnosed by RL.2.4 Customer Order Perfect Condition (level 2). — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- SCOR does not embed a prescribed maturity model; users are encouraged to draw on existing
  capability maturity models. — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- Changes in this revision: Orchestrate added; Source overhauled; warehouse and transportation
  planning formalized; Deliver split into Order and Fulfill; Make expanded to Transform; Return
  includes services; attributes expanded (customer-facing -> Resilience, internal -> Economic,
  Sustainability added); sustainability/circularity practices and metrics added; many level-2/3
  changes; open access with free ASCM login. — [ASCM SCOR DS v14.0](https://www.ascm.org/globalassets/ascm_website_assets/docs/scor/intro-and-front-matter-scor-digital-standard-2025.pdf)
- **Older SCOR (pre-DS) level-1 metrics** (APICS-era table): Order Fulfillment Cycle Time (RS.1.1);
  Agility as four metrics: Upside Supply Chain Flexibility (AG.1.1), Upside Supply Chain
  Adaptability (AG.1.2), Downside Supply Chain Adaptability (AG.1.3), Overall Value at Risk
  (AG.1.4); Total Cost to Serve (CO.1.001); Cash-to-Cash (AM.1.1), Return on Supply Chain Fixed
  Assets (AM.1.2), Return on Working Capital (AM.1.3). — [APICS SCOR metrics page](http://www.apics.org/apics-for-business/benchmarking/scormark-process/scor-metrics?iOS=) (secondary: via search snippet)
- Older/common descriptions list five attributes (RL, RS, AG, CO, AM) with >250 metrics across
  three levels; RL/RS/AG customer-focused, CO/AM internal. — [CIO.com](https://www.cio.com/article/222381/what-is-scor-a-model-for-improving-supply-chain-management.html); [SCMR glossary](https://www.scmr.com/glossary/what-is-scor-performance-attribute)
- Version history: SCOR 1.0 developed 1996 (PRTM, AMR Research); SCOR 11.0 Dec 2012; SCOR 12.0
  used Plan/Source/Make/Deliver/Return/Enable; SCOR DS released 2019, updated 2022. — [Wikipedia: SCOR](https://en.wikipedia.org/wiki/Supply_chain_operations_reference)
- Delivery performance (a SCOR-style reliability measure) counts products delivered on time and in
  full against a commit date. — [Wikipedia: SCOR](https://en.wikipedia.org/wiki/Supply_chain_operations_reference)

### Inferences
- For a planning dashboard, the SCOR level-1 set maps naturally to an executive tile row: Perfect
  Order (service), Order Fulfillment Cycle Time (speed), Total SCM Cost / COGS (cost), Cash-to-Cash
  and Return on Working Capital (assets), with Agility/EV/SC optional. Level-2 diagnostics (e.g.,
  % orders delivered in full, delivery performance to commit date, documentation accuracy,
  perfect condition for RL.1.1) become drill-downs.
- When citing SCOR in a public repo, name the version (v14.0 / SCOR DS) because Agility and Cost
  level-1 metrics changed (four AG metrics and "Total Cost to Serve" in older releases vs a
  single "Supply Chain Agility" and "Total SCM Costs + COGS" now).

### Gaps
- Exact published **formulas** for each level-1 metric (e.g., POF, OFCT, AG.1.1, RWC) are in the
  login-gated scor.ascm.org metric pages; I could not retrieve them. Commonly used textbook forms
  (POF = perfect orders / total orders; C2C = inventory days of supply + days sales outstanding -
  days payables outstanding) were not verified against SCOR DS text here.
- Full level-2/level-3 decomposition trees for each level-1 metric were not retrievable (gated).

## 2. Gartner Hierarchy of Supply Chain Metrics and Supply Chain Top 25 methodology

### Takeaway
Gartner's hierarchy is a three-tier "assess -> diagnose -> correct" structure: a few top-tier health
metrics (commonly cited as demand forecast accuracy, perfect order/service, and supply chain
management cost) for executives, a cash-flow diagnostic tier (cash-to-cash), and functional
correction metrics. The Top 25 ranking is a 50/50 blend of opinion and business metrics; its
financial component was reworked for 2026 (ROPA level dropped, inventory turns replaced).

### Cited Findings
- Gartner positions the hierarchy as a way to define, align and assess metrics so CSCOs make
  faster decisions, noting too many metrics cause confusion. — [Gartner abstract](https://www.gartner.com/en/documents/6548202) (secondary: search snippet; page 403)
- Gartner also publishes a "Use the Hierarchy of Metrics to Govern Supply Chain Trade-Offs" piece
  and a benchmarking tool for the hierarchy. — [Gartner abstract](https://www.gartner.com/en/documents/8620233); [Gartner hierarchy tool](https://www.gartner.com/en/supply-chain/research/hierarchy-supply-chain-metrics-tool) (secondary)
- Three tiers as described by a practitioner source: **top tier** = supply chain health
  assessment (three metrics for executive dashboards showing health and trade-offs); **mid tier**
  = diagnostic via one composite cash-flow metric; **bottom tier** = correction via functional
  metrics for root cause and targeted action; example labels "Assess", "Diagnose", "Correct". — [Tecsys blog](https://tecsys.com/blog/the-hierarchy-of-healthcare-supply-chain-metrics)
- Top-tier three health metrics named as service (perfect order, often proxied by OTIF), supply
  chain management cost, and demand forecast accuracy; forecast error placed at top as proxy for
  demand visibility because it propagates through the chain. — [SCMR](https://www.scmr.com/article/expand-supply-chain-metrics-to-cover-the-complete-customer-experience/Supply%20Chain) (secondary: search snippet)
- Another vendor source places demand volatility/forecast accuracy at the top, "Perfect Order"
  and "Costs" below, and a financial-diagnostic tier with cash-to-cash, AP/AR days and total
  inventory. Labels differ from SCMR. — [Logility via SCDigest](https://www.scdigest.com/experts/Logility_17-11-09.php?cid=13257) (secondary)
- **Top 25 2025 composite score**: Peer 25% + Gartner expert 25% + ROPA 5% + change in ROPA 10%
  + revenue growth 10% + inventory turns 5% + ESG 20%. — [Gartner newsroom, 2025-06-18](https://www.gartner.com/en/newsroom/2025-06-18-gartner-announces-2025-rankings-of-the-global-supply-chain-top-25) (secondary: search snippet; page 403)
- ROPA defined as operating income / (net property, plant and equipment + year-end inventory);
  change in ROPA evaluated over three years. — [Gartner Top 25 methodology FAQ](https://www.gartner.com/en/supply-chain/trends/supply-chain-top-25-methodology) (secondary: search snippet)
- **2026 change**: ROPA level removed, change in ROPA kept at 10%; inventory turns replaced by
  inventory as % of revenue (10%, "working capital utilization"); revenue growth 5% as a three-year
  weighted average plus change in gross margin % 5% ("profitable growth"); intent is to reflect
  supply chain impact and reduce industry differences. — [Gartner Top 25 methodology FAQ](https://www.gartner.com/en/supply-chain/trends/supply-chain-top-25-methodology) (secondary)
- Trade press reports three-year weighting 50/30/20 for the ROPA change. — [SCDigest First Thoughts 2026-07-31](https://www.scdigest.com/firstthoughts/26-07-31.php?cid=23179) (secondary)
- For 2027 Gartner flags updates to the sustainability component and Masters criteria. — [Gartner Top 25 methodology 2027 FAQ](https://www.gartner.com/technology/supply-chain/top25_methodology.jsp) (secondary)
- 2025 eligibility (as reported): >= $15B revenue; four years of public audited financials (S&P
  Capital IQ); manufacturing, retail, distribution focus; peer/expert vote thresholds; S&P ESG
  score threshold. ESG raised to 20% in 2024; social sub-score switched to S&P ESG Social Score in
  2025. — [SCDigest, Jan 2025](https://www.scdigest.com/ontarget/25-01-15_Gartner_Top_25_2025.php?cid=21708)

### Inferences
- Consultants typically use the Gartner hierarchy to pick 3 executive "health" KPIs that expose
  trade-offs (service vs cost vs demand-signal quality), one cash diagnostic, then functional
  metrics owned by planning/procurement/logistics. This maps cleanly onto SCOR level-1 -> level-2
  -> level-3.
- Top 25 metrics are enterprise financial outcomes (ROPA, inventory/revenue, growth, margin); for
  a plant-level portfolio dashboard they are useful only as context (e.g., inventory as % of
  revenue, return on physical assets proxy).

### Gaps
- Gartner's own hierarchy text is paywalled/403; exact tier membership could not be verified
  first-hand. Sources disagree on labels (forecast accuracy vs demand volatility).
- Full 2026 weight table (peer/expert/ESG shares after the financial rework) not confirmed
  first-hand.

## 3. APQC Open Standards Benchmarking (OSB): measures and public benchmarks

### Takeaway
APQC OSB groups measures by cost effectiveness, cycle time, process efficiency and staff
productivity, flagging KPIs. Its supply chain planning survey's flagged KPI is cash-to-cash cycle
time. Public benchmark figures exist only in older articles; current data is members-only.

### Cited Findings
- OSB supply chain planning measure list (2015): COGS as % of revenue (cost effectiveness);
  cash-to-cash cycle time in days (cycle time, marked KPI); finished goods inventory turns and
  return on assets = net income / total assets x 100 (process efficiency). Each measure has an ID,
  formula and KPI flag; participants get high/median/low performance ranges vs peers. — [APQC OSB Supply Chain Planning measure list (2015 PDF)](https://www.apqc.org/sites/default/files/osb/180%20-%20Supply%20Chain%20Planning%20Measure%20List_0.pdf)
- Demand and supply planning cost per $1,000 revenue: median $1.36; top-to-bottom gap $2.59.
  Total supply chain management cost per $1,000 revenue: top performers $15.92, bottom $109.92.
  Cash-to-cash median 60 days, top performers slightly over one month. (Post dated 2013, modified
  2020; no sample size or survey year given; post also contains an internally inconsistent
  figure.) — [APQC blog](https://www.apqc.org/blog/performance-measures-supply-chain-planning-optimization)
- Cash-to-cash: top performers 32 days, bottom performers 75 days. — [SCMR "Learn from the best"](https://www.scmr.com/article/learn_from_the_best/APQC) (secondary: search snippet)
- Forecast accuracy: top quartile ~95%, median ~90% (sample >400 organizations). — [SDCExec / APQC Metric of the Month](https://www.sdcexec.com/professional-development/blog/21072247/apqc-metric-of-the-month-how-top-performers-improve-forecast-accuracy-in-supply-chain-planning) (secondary: search snippet; APQC page 403)
- Current APQC benchmark collections (Supply Chain Planning Key Benchmarks, SCM Key Benchmarks
  Cross-Industry, CPG) exist but are members-only. — [APQC SCP Key Benchmarks](https://www.apqc.org/resource-library/resource-collection/supply-chain-planning-key-benchmarks); [APQC SCP benchmarking assessment](https://www.apqc.org/benchmarking-portal/osb/supply-chain-planning)
- APQC distinguishes KPIs from supporting indicators that provide drill-down on process
  performance and help find causes of gaps; ~10 or fewer measures suffice for one dashboard. — [SCMR, "Drive business success by picking the right metrics"](https://www.scmr.com/article/drive_business_success_by_picking_the_right_metrics) (secondary: search snippet; page 403)

### Inferences
- For a portfolio dashboard, APQC figures can annotate targets (e.g., forecast accuracy band
  90-95%, C2C 32-75 days) only if labelled with year and "secondary"; better to treat them as
  illustrative context, not as cited targets for model math.

### Gaps
- No public current (2024-2026) APQC medians/quartiles for inventory days of supply, perfect
  order, OTIF, or procurement cost found.
- Forecast-accuracy formula/aggregation basis used by APQC (e.g., 1-MAPE at SKU vs aggregate
  level) not confirmed.

## 4. Analytics types (descriptive, diagnostic, predictive, prescriptive) and planning levels

### Takeaway
The four-stage "analytic ascendancy" model runs from descriptive (what happened) through
diagnostic (why), predictive (what will happen) to prescriptive (what should we do), with rising
difficulty and value. Gartner's supply chain analytics maturity model is a separate five-stage
model whose top stage automates decisions (closest to "autonomous").

### Cited Findings
- Gartner's maturity model divides analytics into four development stages of increasing
  difficulty; predictive and prescriptive used for forecasting/decision support. — [OPTANO factsheet on the Gartner model](https://optano.com/wp-content/uploads/2022/04/Factsheet_OPTANO_Gartner_Model_EN.pdf) (secondary: search snippet)
- Supply chain examples: descriptive = tracking inventory levels, labor allocation, delivery
  times; diagnostic = root cause (e.g., heat maps of problem areas); predictive = forecasting
  demand and lead times; prescriptive = inventory optimization, advanced production scheduling,
  supply optimization, transport load and route optimization. — [IBM: supply chain analytics](https://www.ibm.com/au-en/topics/supply-chain-analytics); [SupplyChainBrain](https://supplychainbrain.com/articles/print/28737-five-ways-to-upgrade-your-business-planning-process-with-advanced-analytics) (secondary: search snippet)
- Gartner five-stage supply chain analytics maturity (per ToolsGroup): (1) single function,
  backward-looking, Excel; (2) functional decision support from ERP data, siloed; (3) internal
  supply chain with governed data, descriptive (e.g., cost to serve) plus predictive/prescriptive
  (e.g., simulating order variability on production plans); (4) extended supply chain using
  partner data (e.g., using retailer downstream data to adjust replenishment); (5) trading partner
  network, IoT/unstructured data, technology that automates decision making and execution (e.g.,
  optimal safety stock for networked suppliers). Seven dimensions: goal, data, skills, org
  structure, use cases, techniques, technology. — [ToolsGroup](https://www.toolsgroup.com/blog/gartners-five-stage-maturity-model-for-supply-chain-analytics/)
- Gartner research on analytics high performers emphasizes talent, technology and governance. — [Gartner supply chain analytics](https://www.gartner.com/en/supply-chain/insights/supply-chain-analytics) (secondary)

### Inferences (mapping to dashboard tiers; my synthesis, not a published standard)
- **Strategic / S&OP / executive**: mostly descriptive (level-1 KPI trends vs target) plus
  predictive (rolling 12-18 month demand/capacity projections, financial plan gap) and scenario
  comparison (prescriptive-lite: plan A vs B on service/cost/inventory).
- **Tactical / planning (MPS, MRP, inventory, buyer)**: diagnostic (forecast bias/error by SKU,
  service-loss root cause, supplier OTIF) and predictive (projected available balance, projected
  stockouts, lead-time forecasts) and prescriptive (recommended orders, safety-stock settings,
  reschedule-in/out messages - classic MRP action messages are prescriptive).
- **Operational / execution / control tower**: real-time descriptive + exception alerts
  (late POs, shipments at risk), predictive ETAs, prescriptive playbooks.
- Cognitive/autonomous: the only sourced anchor here is Gartner stage 5 "automate decision
  making and execution"; I found no authoritative source formally naming a fifth "cognitive" type.

### Gaps
- No primary Gartner document for the four-stage ascendancy diagram was retrievable.

## 5. Supply chain control towers

### Takeaway
A control tower is a combination of people, process, data, organization and technology giving
end-to-end visibility plus the ability to act: alerts/exceptions, impact/scenario analysis and
recommended or automated responses. A reporting dashboard only shows status; a control tower is
built to detect, decide and coordinate a response. There is no standardized definition.

### Cited Findings
- Gartner treats control towers as a concept combining people, process, data and organization,
  supported by technology-enabled capabilities for transparency and coordination; the term means
  many things to many people and has no standardized requirements. — [Supply Chain Dive (Gartner analyst)](https://www.supplychaindive.com/news/gartner-what-supply-chain-managers-should-know-about-control-towers/574098/) (secondary: search snippet)
- A 2018 Gartner report (as summarized) called vendor messaging hype-laden and described
  "solution towers" that both visualize data and control the process. — [ToolsGroup](https://www.toolsgroup.com/blog/gartner-supply-chain-control-towers/) (secondary)
- IBM: traditionally a connected, personalized dashboard of data, KPIs and events across the
  chain; a smarter tower adds end-to-end visibility (including external events), scenario modeling
  of upstream/downstream impacts, actionable suggestions, automatic flagging of problems and
  prescriptive support; quality data is a prerequisite. — [IBM: control towers](https://www.ibm.com/topics/control-towers)
- SAP: cloud solution using AI/ML/IoT to manage proactively; shared playbooks standardize response
  when an issue is detected; earlier analytical towers gave analysis without prescriptive
  guidance, and transport towers were siloed. — [SAP: supply chain control tower](https://www.sap.com/resources/supply-chain-control-tower)

### Inferences
- Distinguishing features vs a reporting dashboard: (a) event/exception-driven, not period-
  driven; (b) impact quantification (which orders/customers affected); (c) recommended action +
  owner + playbook; (d) closed loop (action logged, outcome tracked). A portfolio "control tower"
  page can be honest by showing exception queues and recommended MRP/purchasing actions from the
  engine rather than claiming real-time IoT visibility.

### Gaps
- No vendor-neutral standard capability list; sources are largely vendor (IBM, SAP) material.

## 6. Dashboard design best practices for supply chain

### Takeaway
Few's definition (single-screen, at-a-glance monitoring of the most important information for an
objective) plus metric-tree/pyramid design (few lagging outcome KPIs at top, drivers and leading
indicators below, drill-down to diagnostics), role-based views, ~10 or fewer KPIs per dashboard,
and threshold/anomaly-based alerts.

### Cited Findings
- Stephen Few (2004): a dashboard is a visual display of the most important information needed to
  achieve one or more objectives, consolidated on a single screen and monitored at a glance; his
  book adds it should fit one screen without scrolling; he distinguishes dashboards (monitoring)
  from "faceted analytical displays" (exploration/analysis). — [InformationWeek "Dashboard Confusion"](https://www.informationweek.com/government/dashboard-confusion-2); [UXmatters review](https://www.uxmatters.com/mt/archives/2007/04/book-review-information-dashboard-design.php); [Tableau whitepaper](https://www.tableau.com/sites/default/files/webinars/what_the_heck_is_a_dashboard_anyways.pdf) (secondary: search snippets)
- Single-screen rule is debated in a mobile/large-display world but concision still holds. — [The Data School](https://thedataschool.co.uk/dan-watt/dashboard-design-dashboard) (secondary)
- KPI pyramid: few lagging outcome KPIs at top, 3-6 direct drivers per top KPI in the middle,
  5-10 leading indicators at the base. — [Umbrex Supply Chain KPI Pyramid](https://umbrex.com/resources/frameworks/supply-chain-frameworks/supply-chain-kpi-pyramid/) (secondary: search snippet)
- Leading indicators flag problems early; lagging indicators prove results. — [search result, KPI article](https://www.ease.io/blog/kpis-for-supply-chain-management/) (secondary)
- AWS Supply Chain Lens: define and communicate KPIs across the chain; role-based dashboards for
  stakeholders; automated alerts based on performance thresholds and anomaly detection. — [AWS SCPERF05-BP01](https://docs.aws.amazon.com/wellarchitected/latest/supply-chain-lens/scperf05-bp01.html); [AWS SCOPS02-BP01](https://docs.aws.amazon.com/it_it/wellarchitected/latest/supply-chain-lens/scops02-bp01.html)
- APQC: KPIs supported by drill-down indicators to find causes; <=10 measures per dashboard. — [SCMR/APQC](https://www.scmr.com/article/drive_business_success_by_picking_the_right_metrics) (secondary)
- Gartner hierarchy's purpose is trade-off governance (balanced service/cost/demand metrics). — [Gartner abstract](https://www.gartner.com/en/documents/8620233) (secondary)

### Inferences (design checklist for the portfolio dashboard)
- Page 1 (executive/S&OP): 3-6 tiles following Gartner top tier + SCOR level-1 (perfect order or
  OTIF, forecast accuracy/bias, total SCM cost or COGS %, inventory days / C2C), each with target,
  RAG threshold, trend, owner.
- Drill path: tile -> SCOR level-2 diagnostic (e.g., OTIF -> on-time vs in-full vs supplier
  delay) -> transaction list (orders/POs) -> recommended action.
- Pair metrics that trade off (service vs inventory vs cost) on the same view to avoid local
  optimization.
- Exception-first operational views: list only items breaching thresholds, sorted by impact.
- Label each tile as descriptive/diagnostic/predictive/prescriptive to make analytics maturity
  visible to reviewers.

### Gaps
- No authoritative source found specifying RAG threshold-setting methods (e.g., sigma bands vs
  target +/- %) for supply chain KPIs; management-by-exception escalation design not covered by a
  primary source in this pass.
