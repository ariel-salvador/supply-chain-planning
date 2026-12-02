# 0026: A second SKU: the same powder in 1,000 kg bulk bags

- **Status:** accepted by the user (2026-12-01); implemented 2026-12-02 (`pps_live` rebuilt, all checks pass; dashboard SKU views).
- **Context:** The plant sells one SKU: rBLG powder in 25 kg multiwall bags. Ingredient
  makers commonly sell the same powder in more than one pack, and planning by SKU (forecast,
  schedule, stock and packaging per SKU) is a core planning skill the dashboard can't show
  with one product. The user chose one new SKU, a bulk bag; an export-label SKU was dropped,
  and a higher-purity grade (Behm 2022 scenario 4, extra chromatography) was set aside
  because it adds a processing step.
- **Research:** `knowledge/topics/packaging-and-skus.md`. Dairy proteins ship in 25 kg bags
  and in 1,000 kg woven polypropylene bulk bags with a barrier liner; pallets hold 40 bags
  or one bulk bag [source: Ornua]. US dairy powders trade in bags and totes [source: USDA
  DMN]. Packing is the last station of the dryer line; a hygienic big-bag station fills
  about 4 bags/h [vendor claim], far above the dryer's ~0.7 t/h.

## Decision

1. **SKUs**

   | SKU | Code | Pack | Packaging material |
   |---|---|---|---|
   | 25 kg bag (existing) | `BLG-PWD` | 25 kg multiwall bag, 40 per pallet | `BAG-25KG` (existing) |
   | Bulk bag (new) | `BLG-PWD-BULK` | 1,000 kg bulk bag, 1 per pallet | `BULK-BAG-1000` (new) |

   The existing code keeps its meaning (the 25 kg SKU), so history, reports and dashboard
   queries stay valid; "finished powder" in reports becomes both SKUs together.
2. **Where the SKUs split:** at packing, at the end of the downstream run. Each finished
   batch is packed into one or both SKUs, by what the plan needs (orders due, then each
   SKU's safety stock). In the ERP that is one downstream manufacturing order per SKU per
   batch, both drawing on the same fermentation batch. Fermentation, filtration, drying,
   yields and capacity don't change.
3. **Who buys what** [mock]: the **beverage customer and the co-packer buy bulk bags** (large,
   steady users filling their own lines); the food brand, sports-nutrition customer and the
   distributor buy 25 kg bags. Bulk orders are whole bulk bags (multiples of 1,000 kg);
   bag orders stay whole bags. About 35% of volume goes bulk.
4. **Price:** bulk is **5 % below the 25 kg list price per kg** (`bulk_price_discount`)
   [estimate, low confidence]. No public dairy bag-vs-bulk price exists (USDA prices both
   together); the comparable is USDA flour purchase awards, where bulk runs about 10–12 %
   below 50 lb bags, scaled down for a high-value protein where packing and handling are a
   smaller share of price (packaging alone is about 0.2 %). The user asked for a volume
   discount larger than the packaging saving. Customer discounts apply on top (beverage
   3 % key account → 8 % in total; co-packer 5 %).
5. **Packaging material:** bulk bags bought from the packaging converter (the 25 kg bag
   supplier), with a kanban reorder level like other materials; material cost mock (no
   public price).
6. **Planning:**
   - **S&OP** stays at the product family in kg of powder; fermenter capacity unchanged.
   - **Demand plan** in the ERP by customer and SKU (it follows the customer's SKU).
   - **Master schedule, available-to-promise and safety stock** by SKU (the 20 t safety
     stock split by each SKU's share of demand).
   - **MRP** explodes each SKU's packaging; the buyer's queue includes bulk bags.
7. **Rebuild:** `pps_live` rebuilt from the master-data baseline with the new products,
   BOMs and history (needs the user's restore OK at that step).
8. **Dashboard** (no new section): Demand (orders, forecast and accuracy by SKU), Supply
   (master schedule and ATP by SKU), Production (packing split by SKU), Materials (bulk bags
   in the queue), Inventory (stock and safety stock by SKU), S&OP summary (family totals).

## Implementation notes (step 2, 2026-12-01)

- **Engine:** `DemandSpec.mix` (derived from the customers' SKUs: 65 % bag, 35 % bulk) is a
  planning bill. S&OP and the family master schedule run on the SKUs' summed stock, receipts
  and safety stock as before; `_split_mps` gives each SKU its share of forecast and planned
  supply, its own booked orders, stock and receipts (`RunResult.mps_by_sku`); MRP explodes
  each SKU's own packaging. One SKU gives exactly the old plan.
- **Packing rule (history):** each batch's powder goes first to whole bulk bags up to the
  bulk SKU's need (booked orders in the next two weeks + safety stock − stock); when the
  batch can't cover both SKUs' needs, each gets its share in proportion to need; the rest is
  bagged. One manufacturing order per SKU per batch, both drawing on the batch's broth.
- **Risk pooling:** with the same 20 t safety stock split across two SKU stocks, simulated
  service fell from 96.6 % to 93 % on time in full. 26 t restores 96 % (`sku_pooling_ss_factor`
  = 1.3, estimate from the simulation), holding about 5 t more finished stock on average:
  the classic cost of adding a SKU. The engine's mock opening stock rose from 60 to 62 t so
  the mock base plan starts above the higher safety stock.

- **Rebuild result (2026-12-02):** 667 sales orders (359 bag, 308 bulk), 1,032 manufacturing
  orders (348 fermentation, 344 bag packing, 340 bulk packing); every check passes, including
  both SKUs' stock and the bulk bags. Service: about 96% of quantity on time; by orders, 93%
  since 2023 and 96% in the last 12 months. The packing step draws on the shop-floor random
  stream, so batch outcomes differ from the one-SKU history (25 short batches instead of 14).
- **Dashboard:** orders and accuracy by SKU (Demand › Forecast accuracy), available-to-promise
  by SKU (Supply › Master schedule, from `plan_mps_sku`), packing by SKU (Production › Batch
  log), finished stock by SKU (Inventory, from `fg_sku_weekly`); bulk bags in the buyer's
  queue. Finished-goods queries read both SKUs as one family.

## Alternatives considered
- **Unpacked powder as its own item** (dryer → powder → packing order per SKU): closer to
  plants that store powder in silos before packing, but adds an item and a packing order
  per batch for no planning insight here. Not chosen.
- **Co-products on one manufacturing order:** fixed output ratios per bill of materials
  don't fit a mix that changes batch to batch. Not chosen.
- **Export-label SKU, higher-purity grade:** dropped or set aside (see Context).

## Consequences
- Every finished-goods query and KPI reads both SKUs; forecast accuracy and stock can be
  shown by SKU, and the classic risk appears: powder in the wrong pack.
- One more purchased material and reorder rule; a little more packing time (not a
  constraint).
- History, ERP and marts change shape; the `pps_live` rebuild takes about 20 minutes.
