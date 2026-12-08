# ADR 0027: Contract pricing, volume tiers, lumpy orders and QA release

Date: 2026-12-08 · Status: accepted · Data: all [mock]

## Context

Review of group 2 (user, 2026-12-07): gross margin by SKU moved in lockstep, about 3
points apart, and both SKUs had the same forecast accuracy (~86%). Every customer paid the
same quarterly list price less a fixed discount, and every customer's orders were a fixed
share of one demand series. Real B2B ingredient sales don't look like that.

## Decision

1. **Contract prices.** Four customers buy on 12-month contracts, each renewing in a
   different month (Jan, Apr, Jul, Oct). The contract price is the list price in force when
   the contract starts and is held for the term. The distributor buys spot at the current
   list price. When input costs move, contract margins lag and drift apart.
2. **Volume tiers.** Each order earns an order-size discount: 1.5% from 5 t, 3% from 10 t.
   This stacks with the account discount, so price varies order to order.
3. **Lumpy orders.** Two bulk-bag customers have order-to-order size noise (mean-one
   lognormal): the beverage customer ±10%, the co-packer ±45% (campaign runs). The demand
   plan doesn't know the noise, so bulk-bag accuracy falls below the 25 kg bag's.
4. **QA release.** Each finished powder lot is held for QA (about 4 days when every test
   passes, so it ships the next week). About 8% fail a test (microbiology, moisture,
   protein) and are retested, adding 7 days; those lots can't ship until released. The
   release time and result are on each powder manufacturing order in the ERP
   (`x_pps_qa_released`, `x_pps_qa_result`). The old 3% "shipment hold" covered quality
   release too; it is now carrier no-shows only (1.5%).
5. **Margin at actual cost** (dashboard, no ERP change): standard COGS plus the quarter's
   purchase price variance (at receipt) and fermentation yield variance (signed; the
   contaminated batch lost whole), spread over that quarter's shipments by kg. This is the
   usual standard-costing treatment of variances as period costs.

## Not done

- **Inventory aging and E&O.** Powder turns in two to three weeks against a shelf life
  well over a year, so an aging chart would show everything fresh. Left out rather than
  forcing slow movers into the data.

## Consequences

- `pps_live` needs a rebuild (restore from the pre-history backup, re-apply setup, rewrite
  the history); the bootstrap adds the two QA fields.
- Random draws for prices, order sizes and QA use their own streams, so rush orders,
  shipment holds and shop-floor events keep their old draws; stock and service shift a
  little because order sizes and release timing change.
