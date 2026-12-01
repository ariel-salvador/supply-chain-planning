# 0024: Re-plan from the ERP's position; the forward plan in the dashboard marts

- **Status:** accepted (2026-11-30).
- **Context:** The engine's own run starts on a fixed date (2027-01-04) from a mock demand
  series and mock opening stock. The dashboard's Supply section needs the plan a planner
  would actually run today: from the stock, open orders and demand plan in the ERP at the
  end of the actuals (2026-11-22), through next year. It must not put plotting or web code
  in the engine (house rule 4).
- **Decision:**
  1. **`ppsim.state.PlanState`** (pure): start Monday, weekly forecast, open customer orders
     by week, on hand by item, open receipts by item and week, S&OP months.
     `pipeline.run(..., state=)` applies it: the S&OP and MPS use the state's forecast and
     orders instead of the mock demand, and every item starts from the state's stock and
     receipts. Without a state the engine runs as before.
  2. **`scripts/plan_from_erp.py`** builds the state from the extracted marts (so from the
     ERP, read-only): the ERP demand plan (ADR 0022), open sales orders by promised week,
     stock in internal locations, open purchase-order lines by promised week (overdue ones
     in week 1). **Fermented broth on hand is work in process:** it becomes a firm powder
     receipt in week 1 at the cited yield, which is what the next downstream run produces.
     The S&OP runs through December of next year; the MPS and MRP 26 weeks.
  3. **Outputs go into the same marts** (`plan_sop`, `plan_mps`, `plan_rccp`, `plan_mrp`,
     `plan_messages`, `plan_scenarios`, `plan_meta`), so the dashboard reads actuals and the
     forward plan side by side. `make dashboard-extract` runs the plan after the extract.
  4. **Scenarios, one change each:** the ERP plan; plus the open new-business pipeline
     weighted by stage; plus every open deal; plus a fourth fermenter with every open deal.
     A deal adds its annual volume / 52 per week from the week after its expected close.
- **Result (2026-11-30 position):** the plan fits: 73% fermenter load over the next 13
  weeks, a peak month of 81% (Nov–Dec 2027), lowest projected stock 26 t against a 20 t
  safety stock. One exception: rebuilding cover needs 4 fermentation starts in the week of
  23 November against about 3.4 possible; leveling can't move a batch earlier than the
  current week, so it goes to the planner. The weighted pipeline takes the peak to 97%;
  every open deal needs more than a fourth fermenter (still 3 months short). All [mock].
- **Amendment (2026-12-01):** after the shop-floor rebuild (ADR 0025) the ERP position
  changed (45.6 t of powder on hand instead of 60.6 t), and the re-plan is tighter: 76%
  load over 13 weeks, projected stock about 11 t in the week of 30 November (below the
  20 t safety stock), fermenters over capacity in two of the first three weeks. The
  dashboard always shows the latest run.
- **Dashboard:** Supply planning (tiles, S&OP chart, fermenter load, projected stock with
  time fences, planner actions), drill-downs Master schedule and Scenarios.
- **Consequences:** the Materials section can use `plan_mrp` for projected shortages and
  the MRP exception queue. Plan versions are not kept (each run replaces the last), so
  frozen-zone changes and plan stability can't be measured yet.
