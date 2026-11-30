# 0022: The demand plan lives in the ERP, one version per year

- **Status:** accepted (2026-11-30). Written to `pps_live` and checked.
- **Context:** The plan forecast existed only in the engine's ledger (`outputs/history/`),
  and only to 52 weeks past the history. With 2026 nearly over, the user wants the 2027
  forecast in the ERP, so actuals can be compared with what was planned further out, and
  the ERP is the system of record (ADR 0017). Odoo Community has no forecast model: the
  Master Production Schedule's demand forecast is an Enterprise feature.
- **Decision:**
  1. **A manual model `x_pps_demand_forecast` ("Demand forecast")**, created by the
     admin bootstrap, with week (Monday), product, customer, kg, plan version, the date
     the plan was made, and `x_pps_key`. It sits under Manufacturing › Planning ›
     Demand forecast in the UI. Internal users read it; stock managers (which includes
     `pps-bot`) create and edit; nobody deletes through the API (append-only); the
     read-only `pps-reader` can extract it.
  2. **One plan version per calendar year, made the November before it**
     (`crm.plan_made_on`: the Monday on or after 15 November, the forecast step of a
     yearly S&OP / budget cycle) [mock convention]. FY2023–FY2026 hold the forecast the
     history actually ran on; **FY2027 (made 2026-11-16) is the forward plan:
     1,676 t, about 15% over 2026** [mock].
  3. **Weekly by customer:** the plan total × each customer's share. That is the grain a
     demand planner reviews, and the 2027 contract renewals in the CRM use the same
     volumes.
  4. **Written like the rest of the history:** `odoo_history.py --only forecast` adds
     missing rows (keyed `hist:fc:FY<year>:<customer>:<week>`); a rerun creates nothing.
     `check_history.py` compares row counts and kg for each version.
  5. **The extract reads the ERP:** `fact_forecast_plan` (every version, by customer) and
     `fact_forecast` (weekly totals from the ERP, beside the ledger's simulated demand and
     orders, `horizon` history/forward). The ledger stays the fallback.
- **Alternatives:** keep the forecast in the ledger only (not in the system of record);
  draft sales orders or quotations as forecast (they would pollute the order book and
  ATP); Odoo Enterprise MPS (not open source).
- **Consequences:** forecast accuracy can be measured at the yearly-plan lag, and once
  the weeks advance (the tabled operations agent, backlog #10), FY2027 can be compared
  with real 2027 orders as they arrive. Monthly re-forecasts (versions with shorter lags)
  would fit the same model later.
