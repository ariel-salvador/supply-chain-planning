# Supply Chain Planning

**[▶ Live dashboard](https://ariel-salvador.github.io/supply-chain-planning/)**: demand, supply, production, materials and inventory planning for a mock precision-fermentation plant, built on its ERP data.

[![S&OP summary: scorecard vs targets, service, inventory and margin trends, revenue and margin by SKU](docs/dashboard/sop-summary.png)](https://ariel-salvador.github.io/supply-chain-planning/sop/)

**The problem:** a manufacturer has to turn a demand forecast into a plan it can run:
how much to make each week, which materials to buy and from whom, and whether the plant
has the capacity. Then it has to run that plan in an ERP and measure how it went.

**What I built:** an end-to-end planning system for a mock plant that makes whey protein
by precision fermentation:
- **Planning engine (Python):** S&OP → master schedule → MRP → rough-cut capacity →
  purchasing → supplier sourcing. Product-agnostic: each product is one config file.
- **ERP (Odoo):** the system of record. Four years of orders, production, purchasing,
  invoices, payments and a CRM pipeline, with disruptions: yield swings, a contaminated
  batch, a supplier outage, QA retests, a surprise customer launch.
- **Dashboard (Evidence):** KPIs for each planning step, from demand accuracy to
  cash-to-cash, read from the ERP and re-planned from its current position.

**What it shows** [mock demand, real commodity prices]:
- Leveling fermentation batches cuts peak fermenter load from **119% to 89%** of capacity.
- The cheapest supplier quote is **not** the lowest total cost on **9 of 9** purchased
  items once freight, duty, MOQ carrying cost and quality are counted.
- Nearly all purchase price variance is the corn market, not buying decisions; the
  dashboard splits the two.

**Integrity rules:** no personal information and no company's internal data. Every
number lives in [`knowledge/assumptions.csv`](knowledge/assumptions.csv), labeled
`cited` (public source + locator), `estimate` or `mock`, and the loader rejects process
math resting on anything uncited. Feedstock prices are real (FRED).

**Jump to:** [Dashboard](#dashboard) · [Sourcing](#sourcing) ·
[Case 1 at a glance](#case-1-at-a-glance-per-kg-of-powder) · [ERP](#erp) ·
[Decisions (ADRs)](docs/decisions/) · [How this was built](#how-this-was-built)

## Dashboard

| Section | Key metrics |
|---|---|
| Demand planning | Forecast accuracy and bias, tracking signal, forecast value added, accuracy by lag, customer and SKU |
| Supply planning | S&OP, master schedule, rough-cut capacity, scenarios, planner action messages |
| Production | Schedule attainment, OEE, yield loss by cause, QA right first time |
| Materials and suppliers | Reorder points, supplier OTIF, price variance (market vs buying) |
| Inventory and working capital | Days of inventory, receivables, payables, cash-to-cash |
| S&OP summary | OTIF, gross margin by SKU and customer, standard vs actual cost |

Status and next steps: [`docs/status.md`](docs/status.md) · map of all docs: [`INDEX.md`](INDEX.md).

## Quick start

```bash
python3 -m venv .venv && .venv/bin/pip install -e ".[dev]"
.venv/bin/pytest
.venv/bin/python scripts/fetch_data.py                     # FRED → data/raw/ (not committed)
.venv/bin/python -m ppsim run products/blg_whey_protein.yaml
.venv/bin/python -m ppsim run products/blg_whey_protein.yaml --variant sucrose
make report      # outputs/report/index.html: 13 interactive static charts, opens in any browser
```

Outputs go to `outputs/<product>[-<variant>]/`: `demand_mock.csv`, `sop_plan.csv`,
`mps_<ITEM>.csv`, `rccp_load.csv`, `po_schedule.csv`,
`spend_by_scenario.csv`, `bom_explosion.csv`, `mrp_<ITEM>.csv`, `mrp_long.csv`, `parameters.csv` (every number
used, with status and citation), `feedstock_*.csv`, the sourcing set
(`sourcing_should_cost.csv`, `sourcing_quotes_scored.csv`, `sourcing_awards.csv` with a
written rationale per item, `sourcing_tco.csv`, `supplier_scorecard.csv`,
`sourcing_strategy.csv`, `sourcing_forward_buy.csv`), and `manifest.json`.

## How it works

```
knowledge/assumptions.csv ─► config loader ─► mock demand ─► S&OP ─► MPS ─► MRP ─► outputs/*.csv ─► static charts
products/<id>.yaml ─────────┘  (rejects uncited     (monthly)  (weekly,         ▲
                                process numbers)                fences, ATP)     │
FRED CSV ─► data/raw/ ─► feedstock prices ─► cost per kg ────────────────────────┘
```

- **Engine** (`src/ppsim/`): pure Python + pandas, no plotting or UI imports.
- **Configs** (`products/<id>.yaml`): items, BOM, policies and demand spec, written as
  *assumption ids*, never raw numbers. BOM quantities are expressions over `cited`
  ids, and the loader enforces that.
- **MRP:** gross → net → lot-size (lot-for-lot, fixed order quantity, periods of supply,
  min/multiple) → lead-time offset, in low-level-code order, with safety stock and
  past-due flags.

More: [`docs/architecture.md`](docs/architecture.md), and the decisions in
[`docs/decisions/`](docs/decisions/).

## Clear to Build

The weekly materials question: can we build what's planned, and if not, what's stopping us?

- **Clear to build (CTB):** a production order is clear when every purchased part on it
  is covered by stock or open POs due by its start date.
- **Can do:** how much the order can make now: the lowest, across its parts, of supply
  allocated ÷ quantity per unit. The part that sets it is the **limiting part**.
- **Allocation in order:** supply goes to orders by start date, so a part shared by two
  orders goes to the earlier one and is never counted twice.
- **Shortage report:** each short part, the order it blocks, the PO that fixes it and how
  late that PO is, and the revenue at risk, so the biggest shortage gets worked first.
- **Each step is its own order.** Fermentation batches need the media; powder runs need
  bags and membranes. Exploding straight to the powder would check glucose a week or two
  after it is used.
- **Checked against Odoo.** The same 12 orders in Odoo: every order Odoo called "Not
  Available" was short in CTB, with the same quantities. Odoo says "Expected" where CTB
  says clear when stock is still on a PO or in an earlier batch: Odoo reserves what is
  on the shelf now, CTB plans across orders. The check also caught a bug: short-shipped
  PO lines had been counted as supply still to come. ([ADR 0028](docs/decisions/0028-clear-to-build.md))

## Production Schedule and Inventory by Stage

The next 4 weeks of batches are real orders in the ERP, so the plant has work in progress.

- **Status by planning fence:** in progress (started, materials issued), firm (inside the
  2-week fence, materials reserved) and planned (free to move).
- **Fermenters scheduled one batch at a time.** The schedule shows batches finishing
  after their broth is due downstream when the plan asks for more than three fermenters
  can run.
- **Quality hold.** Powder waiting for QA release sits in its own location and doesn't
  count as available.
- **Inventory by stage:** raw materials, work in process, quality hold, finished goods and
  spares, at standard cost. ([ADR 0029](docs/decisions/0029-production-schedule-and-inventory-stages.md))

## Weekly Roll-Forward

The plant runs week by week. Each roll plays the coming week from the ERP's open orders
and writes what happened back into it, dated when it happened:

- receipts arrive and are billed; batches start when the fermenter and materials are free,
  finish with mock yield and time variation, and go through QA hold;
- customer orders ship when stock covers them; new orders arrive on each customer's cadence;
  the buyer places the plan's purchase orders; invoices are paid when due.

Then the plan re-reads the ERP. Firm and running batches are supply it already has, and
they hold their fermenters, so a late batch or a busy fermenter shows up in the plan.
([ADR 0030](docs/decisions/0030-weekly-roll-forward.md))

## Sourcing

The planning engine decides how much to buy and when. **M6 decides who from and at what
cost**, which is the half that a buyer or sourcing analyst is actually measured on.

| Step | What it produces |
|---|---|
| **Supplier master** | every bidder per purchased item: lane, incoterm, risk tier, quoted price, lead time, MOQ, defect ppm, OTIF |
| **Should-cost** | material (cited commodity index where one is linked, else a labelled mock base) + conversion + margin = target price, and the gap to each quote |
| **RFQ → award** | price / lead time / quality / risk, range-normalised inside the bid set and weighted by policy, with a one-sentence rationale naming the criterion that decided it |
| **Total cost of ownership** | quote + freight and duty **by incoterm** + carrying cost of the MOQ + cost of defects. In case 1 the cheapest quote on every item is an import bid, and it loses on total cost every time |
| **Supplier scorecard** | a simulated delivery history gives OTIF, fill rate, lead-time variance and purchase price variance against standard cost |
| **Category strategy** | single vs dual source priced against the expected value of supply at risk; the safety-stock cost of an erratic lead time; forward buy vs spot through the p10/p50/p90 price scenarios |

Suppliers, quotes and performance are **fictional and [mock]**, and every output says
so; commodity prices stay cited. Concepts and vocabulary:
[`knowledge/topics/sourcing-concepts.md`](knowledge/topics/sourcing-concepts.md).

## Case 1 at a glance (per kg of powder)

| Step | Quantity | Basis |
|---|---|---|
| rBLG secreted in fermentation | 0.880 kg | 85.8 % rBLG in product ÷ 97.5 % MF recovery [source → derived] |
| Glucose (or sucrose) fed | 4.38 kg | 0.223 g protein/g sugar, 90 % rBLG share [source → derived] |
| Corn, as glucose feedstock | ≥ 7.05 kg | EPA AP-42 starch yield + hydrolysis stoichiometry [source → derived] |

Process background: [`knowledge/topics/precision-fermentation-process.md`](knowledge/topics/precision-fermentation-process.md).

## ERP

Case 1 runs in **Odoo** (local Docker), seeded from the same `product.yaml` through
Odoo's API, so there's no manual data entry and the company, vendors and customers are
fictional. A disposable demo copy rebuilds from scratch with one command:

```bash
make odoo-demo    # reset → up → init → seed → run scheduler → compare (~1 min)
```

Odoo covers the transaction flow: products, per-batch BOMs, vendor price lists (one line
per bidder, the awarded supplier first), the RFQ round as draft purchase orders,
reorder rules, replenishment runs, and the MOs and POs they generate. Two things the
sourcing build only learned by running it: a **draft RFQ already counts as replenishment
in progress**, so a bid round seeded before the scheduler stops it raising any PO at
all; and **vendor selection respects the minimum order quantity**, so awarding the
cheapest bid to a supplier asking six weeks of cover means weekly orders quietly go to
the runner-up instead. S&OP, the MPS
and capacity stay in the Python engine, because they're Enterprise-only in Odoo
(ADR 0009). The [comparison](docs/odoo/comparison.md) shows the key difference:
reorder rules replenish the whole 26-week window **now**, while the engine's MRP
releases each order in the week it's needed. Quantities agree to within 7–9 %, and
that gap is the engine's S&OP inventory build. Details and lessons:
[`docs/odoo/README.md`](docs/odoo/README.md).

| Bill of materials (one 12,000 kg batch) | Reorder rules |
|---|---|
| ![BOM](docs/odoo/bom.png) | ![Reorder rules](docs/odoo/reorder-rules.png) |
| **Replenishment run: MOs all start today** | **A generated MO (3-batch multiple)** |
| ![Replenishment run](docs/odoo/replenishment-run.png) | ![Manufacturing order](docs/odoo/mo.png) |
| **A generated RFQ (fictional vendor)** | **Odoo vs engine comparison** |
| ![RFQ](docs/odoo/po.png) | ![Comparison](docs/odoo/comparison.png) |

## How this was built

I designed this project and made the decisions; I wrote the code with
[Claude Code](https://claude.com/claude-code) as a pair programmer. Concretely:

- **I set the scope and the rules:** which planning steps to model, which public sources
  are acceptable, that demand stays mock, and that no employer or personal data enters
  the repo.
- **Every design choice is recorded** as an [ADR](docs/decisions/) (context, decision,
  alternatives, consequences). That's where my reasoning is, in my words.
- **Numbers are verified, not assumed:** parameters trace to cited sources or carry a
  `mock` label, the engine has about 280 hand-checkable tests, and every ERP rebuild is
  checked for stock balance, revenue, spend and dates.
- **Guardrails are automated:** `scripts/pre_push_check.py` (locally and on every pull
  request) runs the tests, audits citations, and blocks pushes containing personal emails, phone numbers, API keys,
  private terms or non-noreply commit identities.
- **The AI workflow is part of the repo:** [`CLAUDE.md`](CLAUDE.md) and the skills
  in `.claude/skills/` are the instructions I gave it; commits it co-wrote carry a
  `Co-Authored-By: Claude` trailer.

## Data sources and licensing

- Behm et al. (2022), *Int J Life Cycle Assess* 27:1017–1034, CC BY 4.0.
- US EPA AP-42 §9.9.7 Corn Wet Milling.
- IMF Primary Commodity Prices via FRED: `PMAIZMTUSDM`, `PSUGAISAUSDM`. These are
  copyrighted by the IMF and must be cited. They're fetched at runtime and not
  redistributed here (see `scripts/fetch_data.py`).

## License

- **Code** (everything outside `docs/` and `knowledge/`): [MIT](LICENSE).
- **Documentation and research content** (`docs/`, `knowledge/`):
  [CC BY 4.0](LICENSE-docs). Reuse is welcome with attribution to
  *ariel-salvador, supply-chain-planning*.
- **Third-party material is not covered by either license.** Cited papers, EPA
  documents and the IMF/FRED price series keep their own terms. The price data is
  not redistributed here, and published charts must cite "International Monetary
  Fund, retrieved from FRED, Federal Reserve Bank of St. Louis."
