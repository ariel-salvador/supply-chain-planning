# 0020: CRM pipeline in the ERP, and a forward forecast

- **Status:** accepted (2026-11-30).
- **Context:** Demand planning works from three sources: the order book (actual demand, in
  the ERP), the sales pipeline (expected deals not yet ordered, usually in a CRM) and the
  statistical forecast (usually in a planning tool). The project had the first and third
  (Odoo Sales, and the engine as the planning tool) but no pipeline. The forecast also
  stopped at the end of the history.
- **Decision:**
  1. **The pipeline lives in Odoo's CRM app** (Community; installed in `pps_live` with
     `odoo_admin.py install-modules`, which refuses on the live database without a backup
     less than an hour old). Opportunities carry expected revenue, probability, expected
     close date, stage, tags (Renewal / New business, `[mock]`), and a custom field
     `x_pps_expected_kg` (created by the admin bootstrap) so planners see volume, not
     only money.
  2. **`src/ppsim/crm.py` generates it (pure, tested), consistent with the history:**
     - a **renewal per customer per contract year**, opened 3 months before the year and
       won 1 month before, volume = the customer's share of the plan forecast for the year
       at the list price when it opened, less the discount. **2027 renewals are open at
       90%** at the end of the history: the forward pipeline;
     - **the 2026 beverage launch** (the demand-spike event) as a new-business opportunity,
       opened 20 weeks and won 8 weeks before the volume shipped. The orders arrived one
       week ahead (rush), so the CRM knew weeks before the order book did;
     - **four fictional prospects**: two lost on price (2024, 2025), two open for 2027
       (50% proposal, 25% qualified).
     All parameters are mock rows in the registry.
  3. **The forward forecast:** the plan forecast extends 52 weeks past the history, in
     `fact_forecast` with `horizon = forward` (history rows say `history`).
  4. **Written like the rest of the history:** `odoo_history.py --only crm` adds the
     pipeline as `pps-bot`, keyed (`hist:crm:...`), backdated (opened and closed dates are
     writable through the API although the UI shows them read-only), append-only.
- **Rehearsed and verified (2026-11-30):** backup `pps_live-20261130T084352Z.zip`, copied
  into `pps_demo`, CRM installed and written there first; then live. 25 opportunities, 43
  steps; a rerun creates nothing; `check_history.py` passes everything, including CRM
  count, outcomes and expected revenue ($81.25M) to the cent.
- **Consequences:** the extract adds `fact_pipeline` (open, won, lost; expected and
  probability-weighted kg and revenue). The Demand section can now compare forecast,
  orders and pipeline, e.g. whether a pipeline-adjusted forecast would have caught the
  launch, which is a forecast-value-added question. The dashboard visuals come later.

## Amendment: more future new business (2026-11-30)

New business can now be an **expansion of an existing customer** (`customer:` in the
config) as well as a prospect. Added: a 2023 lost prospect; for 2027 a ready-to-drink line
with the sports-nutrition customer (75%) and a ready-to-drink prospect (25%); for 2028 a
medical-nutrition prospect (25%), an export distributor (10%) and the food brand's
second-region rollout (25%). 36 opportunities in all. The forward forecast now runs 104
weeks (through November 2028), so the 2027-2028 pipeline can be read against it.
