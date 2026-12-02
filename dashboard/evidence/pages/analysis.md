---
sidebar_position: 99
title: Analysis notes
---

<small>Written commentary, kept off the dashboard pages so they stay visual. A snapshot
as of the end of the history (November 2026): the numbers on the pages update with the
data, these notes do not until they are rewritten.</small>

## S&OP summary

- Read the three together: service bought with excess inventory, or margin protected by cutting stock until service slips, would show up here first.
- Service averaged about 93% of orders on time since January 2023 and about 96% in the last 12 months (target 95%), while inventory held near four weeks of cost and margin stayed mostly in a 24-28% band. Margin sits under its 30% target because the list price is reset from cost each quarter, bulk bags sell 5% below bags, and key accounts and the distributor get discounts on top. Costs include utilities and process consumables, so the margin is the full per-batch picture.
- The fermenters ran at about 50% of capacity since January 2023 and about 61% in the last 12 months: room for 15% yearly demand growth for now. Capacity dips every August for the one-week maintenance shutdown, and in March 2025 when a fermenter was offline after the contamination. Monthly capacity alternates because some months hold five production weeks and others four.

## Demand planning

- Accuracy, bias and the tracking signal tell a demand planner whether to trust the forecast, and where to spend review time.
- The yearly plan ran at about 86% accuracy over the last 12 months, just above the 85% target, with almost no bias (under 1%). The tracking signal has stayed within ±4 since its first full 12-month window (December 2023), so the plan needed no re-fit: its errors are noise, not drift.
- The plan beat both naive forecasts in 2024 and 2025, but in 2026 it fell just below "same month last year". The unforecast beverage launch in May and June explains the gap.
- The CRM had the launch: the deal was opened in December 2025 and won on 9 March 2026, about eight weeks before the extra orders arrived. Adding won deals to the plan when they close (a pipeline-adjusted forecast) would have caught it. That is the process change this data argues for.
- Steady accounts forecast best. The distributor, which orders every four weeks, is the most variable (Y) and the least accurate, about 82%; it is the account to review first, or to plan at a coarser grain.
- By SKU, about 35% of volume goes in bulk bags (beverage and co-packer). Each SKU forecasts a little less accurately than the total, as expected when demand is split.
- FY2027: the plan is 1,676 t. Open new business adds about 240 t weighted by stage (about 14%) and up to 715 t if every open deal won, mostly from the second half of the year, when expected closes turn into supply. The weighted figure is the upside to plan capacity against; the rest is a scenario, not a plan.

## Supply planning

- The supply plan turns the S&OP demand into a master schedule within the fermenters' capacity, with time fences that protect the near-term schedule.
- Re-planned from the ERP on 23 November 2026, the FY2027 demand plan fits over the year: the fermenters run at about 76% over the next 13 weeks and peak at 81% in November and December 2027.
- The near term is tight. Two weeks of booked orders take projected powder stock to about 19 t in the week of 30 November, below the 26-tonne safety stock for both SKUs, and rebuilding it calls for four fermentation starts in the week of 23 November, against about 3.4 that three fermenters can start. Leveling can only move batches earlier, so this goes to the planner: add a shift, or agree later dates for part of the booked orders. By SKU, both packs have nothing left to promise in that week; new orders wait for the next run.
- The pipeline is the capacity question for late 2027: weighted by stage, it takes the peak month to 97%. If every open deal were won, three fermenters fall short for five months and stock runs out in two; even a fourth fermenter leaves two months short. Capacity decisions should track the deals in Proposition and Negotiation.

## Production planning

- Schedule attainment, batch outcomes and fermenter utilisation show whether production delivers the plan.
- About 94% of fermentation batches started in their planned week over the last 12 months, just under the 95% target. Fermenter repairs and materials not released in time caused most slips; five batches waited for raw material that was short.
- Batches yielded about 97% of the standard 12,000 kg over the last 12 months; output lost against standard cost about $204k. Over four years, about a third of the loss is ordinary batch-to-batch spread and two thirds come from 25 short batches (foaming, pH excursions, low dissolved oxygen, slow growth) and the March 2025 contamination. Foaming is the largest single cause, so antifoam control is where to look first.
- The August shutdown works as planned: stock was built from about 61 to 92 tonnes in the four weeks before the 2026 shutdown, and every customer order in August shipped on time.
- Each batch is packed at the end of the dryer line: whole bulk bags for what bulk customers need, the rest in 25 kg bags (Batch log).

## Materials planning & suppliers

- Reorder levels and projected shortages tell the materials planner what to order; the supplier scorecard tells the buyer who to order from.
- Going into the week of 23 November 2026, three orders are due now: a filter-press cloth set and the two membrane sets, all below their one-spare minimum. The weekly chemicals, both bag types and the next glucose tanker must be ordered the following week: with only open orders, stock covers about two weeks against one- and two-week lead times. Nothing needs expediting.
- What the plant buys, from whom, and how prices and suppliers performed. Seven suppliers: four **preferred** partners that win the business by default, and three **approved** backups.
- The glucose mill carries about 80% of material spend and about one delivery in ten arrives late or short. The packaging converter, which now supplies both 25 kg and bulk bags, is the cheapest, but about one delivery in eight is late. The chemicals distributor costs more and has always delivered on time, with about 3% of lines short. That trade-off is why it is the preferred partner rather than the cheaper broadline distributor.
- In 2023 and 2024 corn fell after each January standard was set, so glucose came in under plan (favorable variance). From 2025 corn and nitrogen chemicals rose during the year with their markets (US producer price indices), and variance turned unfavorable.
- Utilities are billed monthly: about $1.2M in 2025, five-sixths of it electricity. Natural gas spend nearly doubled in 2025 as the Henry Hub price recovered from its 2024 low.
- The preferred mill could not deliver for four weeks in August 2025, overlapping the plant's maintenance shutdown. Production didn't run short of glucose: the buyer placed an emergency order with the backup supplier, who delivered in a week at a premium.
- Against the yearly standard these orders even look favorable, because corn had fallen below the January standard. The real cost of the outage is the premium over what the preferred mill was charging at the time.

## Inventory & working capital

- How much stock and cash the plant ties up, how fast it turns, and how quickly customers pay.
- How much stock the plant carries, how fast it turns, and whether the new reorder levels fit. Values at the year's standard cost.
- At the end of the history the plant holds about $1.0M of stock: 27 days of inventory, two days over its 25-day target, and a 25-day cash-to-cash cycle, inside its 30-day target. Every purchased material sits within its kanban levels except the filter-cloth and membrane sets (below their one-spare minimum) and glucose, just over its order-up-to level after a full tanker.
- **The cost of a second SKU.** Splitting finished stock into two packs loses risk pooling: with the same 20 t of safety stock, simulated service fell from about 96% to 93%. The plant holds 26 t instead (16.9 t of bags, 9.1 t of bulk), about 30% more, to keep service near 96%.
- The weekly saw-tooth is batch production: whole batches of about 13.6 tonnes of powder arrive, then ship over the following weeks. The contamination in March 2025 drew stock down from about 45 to 17 tonnes, below safety stock, and April service fell to about 82% while stock recovered.
- Fermentation broth and finished powder turn fastest: each batch moves on within a week or two. Finished powder still holds the most cash, about two weeks of demand at full cost. Glucose is next: it's bought in full 250-tonne lots with a 150-tonne safety stock. Membrane sets turn slowest: one set lasts about 100 batches, so a single spare covers about six months.
- Receivables are healthy: every open invoice is within its terms.
