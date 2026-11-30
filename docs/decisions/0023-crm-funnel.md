# 0023: A CRM funnel with stages and a stream of generated leads

- **Status:** accepted (2026-11-30). Written to `pps_live` and checked.
- **Context:** The CRM (ADR 0020) held 36 hand-made opportunities on Odoo's default
  stages (New, Qualified, Proposition, Won). A real B2B ingredient pipeline is a funnel:
  many leads, most lost early, a sampling step where the customer trials the ingredient
  in their own product, and few wins. The user asked for more early-stage deals and a
  stage between Qualified and Proposition.
- **Decision:**
  1. **Stages:** New → Qualified → **Sampling** → Proposition → **Negotiation** → Won.
     The admin bootstrap creates the two new stages and orders all of them from the config
     (`history.crm.funnel.stages`). Each open stage has a win probability [mock]: 10%,
     25%, 35%, 50%, 70%.
  2. **Generated leads** (`crm.funnel_leads`, pure and seeded): Poisson arrivals, 10 a
     quarter in 2023, growing 25% a year; fictional names by segment (`Lead - Bakery 014
     (fictional)`); 5–40 t/yr each. In each stage a lead waits 0.5–1.5× the stage's
     average (6, 8, 10, 6, 6 weeks), then moves on with the stage's advance share (60%,
     60%, 50%, 70%, 60%) or is lost there with one of that stage's reasons (no response, no
     budget or timing, failed sampling, chose a competitor, too expensive). Leads whose next
     move falls after the history end are open in that stage. All rates are mock rows.
  3. **Wins stay consistent with the order book:** generated leads are small brands; the
     few won are served **through the distributor** (tag *Via distributor*), whose orders
     already carry that volume. The large deals remain the named prospects and expansions.
     Seed 25 was chosen (from 23–27) for a funnel that narrows at every open stage and whose
     wins (179 t/yr in total, 33 t by 2025) fit within the distributor's volume
     (190 t in 2025).
  4. **Configured deals join the funnel:** an open deal sits at the stage whose win
     probability is closest to its own (2027 renewals at 90% → Negotiation); a lost one at
     the first stage that loses deals for its reason (*Too expensive* → Proposition).
  5. **A lost deal keeps the stage it was lost at**, so "where and why deals are lost" is
     readable from Odoo itself. Stage history is not stored (tracking is off for backdated
     writes); `date_last_stage_update` holds when the deal entered its current stage.
- **Result (pps_live, 2026-11-30):** 247 opportunities. New business: 46 open (24 New,
  10 Qualified, 7 Sampling, 4 Proposition, 1 Negotiation), 8 won, 168 lost (82 at New);
  open volume 1,809 t/yr, 451 t/yr weighted; win rate 5% of closed deals [mock]. All
  `check_history.py` checks pass, including each open deal's stage.
- **Dashboard:** Demand page › Sales pipeline: tiles, open deals by stage (funnel), how far
  deals get, where and why deals are lost (`pipeline.sql`).
- **Consequences:** the pipeline-adjusted forecast (to-do #4) can weight open new business
  by stage. Stage-to-stage velocity would need stage history: a later addition.
