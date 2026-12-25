# ADR 0029: Production schedule in the ERP and inventory by stage

Date: 2026-12-24 · Status: accepted · Data: all [mock]

## Context

Every manufacturing order in `pps_live` was done. The forward plan lived only in the
engine, so the ERP had no scheduled or running batches, no work in process, and finished
powder waiting on QA sat in `WH/Stock` as if it could ship. A planner works from open
orders in the ERP, and inventory is reported by stage (raw, WIP, finished).

## Decision

1. **Write the next 4 weeks of batches into Odoo** (`scripts/odoo_schedule.py`,
   append-only as `pps-bot`, keyed `sched:<item>:<plan week>:<n>`). One order per batch
   (the BOM batch size), from the plan's planned order releases and this week's firm
   receipts. Status at the snapshot (plan start, Monday noon):
   - **In progress:** started; confirmed and materials issued (picked) to the batch.
   - **Firm:** starts inside the 2-week planning fence; confirmed, materials reserved.
   - **Planned:** later; draft, free to move.
2. **Finite-schedule fermentation.** Each batch goes to the fermenter that is free first
   and starts at the later of its planned Monday and that fermenter's free time; it runs
   the cited 144 h cycle. Odoo recomputes the finish from the BOM lead time when the start
   is written, so the finish is written on its own afterwards. The fermenter is named in
   the order's source document.
3. **Quality Hold location** (`WH/Quality Hold`). Lots finished before the plan start and
   released after it were moved there by internal transfer dated at their finish. The
   planner counts held lots as a receipt in week 1 (release), not as stock on hand, and
   takes them out of the firm orders that Clear to Build and the schedule writer read.
4. **Inventory by stage** (`plan_inventory_stage`): raw materials, work in process
   (materials issued to running batches, which Odoo keeps in stock until the order is
   done, plus broth waiting for downstream), quality hold, finished goods, MRO spares
   (membranes, filter cloths). Standard cost of the latest year.
5. **Schedule table** (`plan_schedule`): each open order with status, fermenter, the
   ERP's own component status (`components_availability_state`) and the clear-to-build
   result of its order week. New page: Production › Production schedule.

## Results (plan start 23 Nov 2026)

- 33 orders WH/MO/01034–01066: 7 in progress, 9 firm, 17 planned. Two transfers
  WH/INT/00001–00002 moved 13,361 kg to quality hold.
- The plan is unchanged except where held stock was hiding something: projected
  balances and ATP are identical; two MPS warnings now show (bulk-bag powder 5,700 kg
  available vs 9,100 safety stock; negative in the week of 30 Nov).
- Inventory $930k, matching the Inventory page tile: WIP $227k, quality hold $138k,
  finished goods free to ship $304k.
- 6 of 14 fermentation batches finish after their broth is due downstream, up to 5 days:
  the plan asks for 4 batches in some weeks and three fermenters on a 144 h cycle fit
  about 3.5. The rough-cut check flags the same weeks.
- `check_history.py`: only the known FRED-revision mismatch fails.

## Not done (next)

- **Roll the clock forward weekly:** finish due batches (consume, produce, QA), receive
  due POs, ship orders, then re-plan. Until then this is a snapshot at 23 Nov.
- The plan doesn't yet read open orders back as scheduled receipts; it regenerates the
  same orders from the same position, so they agree at this snapshot only.
- WIP is valued at material cost; conversion cost of running batches isn't added.
