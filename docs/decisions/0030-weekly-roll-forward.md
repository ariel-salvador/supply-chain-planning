# ADR 0030: Weekly roll-forward and planning from open orders

Date: 2026-12-28 · Status: accepted · Data: all [mock]

## Context

After ADR 0029 the ERP held 4 weeks of batches, but time stood still at the history end
(23 Nov 2026). The plan regenerated every batch on each run instead of reading the orders
already released to the floor, so it couldn't see that a batch had started late, that a
fermenter was busy, or that materials were already issued. A planner's week is a cycle:
the week happens, the plan reads the new position, the schedule is updated.

## Decision

1. **The plan reads firm production orders back from the ERP** (`plan_from_erp.py`).
   Confirmed and running orders are scheduled receipts in the week after they finish (a
   batch done by Monday night still serves that week; the engine counts a receipt from the
   first day of its bucket). What they still need is set aside from stock, then from
   receipts due by their start, then later receipts; anything left is a shortage now.
   Drafts are planned orders and are planned again. Odoo keeps quantities to 4 decimals,
   so receipts are rounded up to 10 g; otherwise a 0.0001 kg gap called for a whole batch.
2. **Firm orders take capacity first.** Leveling and the RCCP load profile count firm
   orders' load in their start weeks (`Planning.firm_starts`). In the master schedule,
   S&OP volume that no longer fits beside firm receipts moves to the next weeks with room
   (`level_firm`, ERP plans only). It is not netted against them: S&OP already counts
   firm receipts as starting stock, so its volume is new production.
3. **Clear to build checks every order on the schedule by number**: firm orders, needed
   when they start, against stock before anything is set aside; once the schedule is in
   the ERP, its planned (draft) orders too, in place of the plan's weekly totals. Both
   pages then list the same orders. Volume the plan wants beyond the schedule (no
   fermenter free) shows as a capacity overload, not as an order to clear.
4. **Weekly roll-forward** (`scripts/odoo_roll.py`, `make odoo-roll`). The week is played
   hour by hour from the ERP's open documents and written back dated when it happened:
   - receipts due by the week's end arrive (overdue ones on Monday) and are billed;
   - firm batches start when their fermenter is free and their materials are in stock (a
     powder run waits for broth); running batches finish with the config's mock yield and
     cycle-time variation; powder goes to QA hold and is released after the mock QA time;
   - open customer orders ship when finished stock covers them in full, earliest promise
     first, and are invoiced; the rest stay open, late;
   - customers order on their history cadence, sized from the demand plan in force with
     the config's mock size noise, at their last price;
   - the planner's "Order now" purchases are placed with the awarded supplier at its
     price-list price;
   - invoices and bills due in the week are paid on the due date.
   Then it re-extracts, re-plans, re-schedules (busy fermenters held; draft orders the new
   plan drops are cancelled, never deleted) and re-plans again.
5. **The clock lives in the ERP's documents.** Roll documents are keyed
   `roll:<monday>:...`; the extract's `dim_clock` is the Monday after the latest one, and
   the plan starts there. The bot user can't write system parameters, and an admin step
   would break the "write only as pps-bot" rule (ADR 0017).
6. **`check_history.py` checks Odoo as of the history end**: stock at that date, ledger
   dates only for documents the ledger has, receivables open at the end (paid later
   counts as open).

## Alternatives

- **Re-simulate the history one week longer.** The ledger's random draws are not
  prefix-stable (order sizes are drawn customer by customer), and it would ignore the
  plan's own orders.
- **Net firm receipts out of the S&OP volume.** Tried: it removed the volume twice and
  left the balance below safety stock for 26 weeks.
- **Keep the clock in a config file.** The ERP is the system of record (ADR 0017).

## Consequences

- One roll on `pps_live` (backup `backups/pps_live-20261228T202702Z.zip` first): clock 30
  Nov 2026. The week: 12 receipt lines, 7 batches finished and 7 started, 2 lots released
  and 4 put on hold, 3 shipments on time, 2 customer orders, 4 purchase orders, 6
  payments. One powder run (WH/MO/01049) waits for broth.
- Fermenter load is now visible where it binds: weeks 1 and 2 need 4 batches against 3.36
  that fit (119%), and 8 of 13 fermentation batches finish after their broth is due.
- Not modelled yet: QA retest failures that scrap a lot, customer payment delays, partial
  shipments, supplier lateness, utility bills, CRM movement, and forecast accuracy for
  rolled weeks (the accuracy pages still end at the history end).
