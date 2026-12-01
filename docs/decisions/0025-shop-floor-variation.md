# 0025: Shop-floor variation in the history

- **Status:** accepted (2026-12-01). `pps_live` rebuilt with it.
- **Context:** In the history every fermentation batch yielded exactly the standard
  12,000 kg, ran exactly 120 h and started the week it was planned; the only incident was
  the 2025 contamination. A Production section built on that would show flat lines:
  schedule attainment 100%, yield 100%, nothing to diagnose. A real plant has spread and
  upsets, and a production planner's job is to see and explain them.
- **Decision (all values mock rows in the registry, `history.production`):**
  1. **Yield:** each batch yields the standard × N(1, 4%), clipped to 90–110%. About 4% of
     batches **run short** (60–85% of standard) with a cause: foaming, low dissolved
     oxygen, pH excursion, slow growth. Inputs are used in full whatever the batch yields,
     so a short batch is lost output at full cost.
  2. **Durations:** fermentation runs the cited 120 h × N(1, 5%) (85–115%); the downstream
     run its 96 h × N(1, 8%).
  3. **Late starts:** about 5% of planned starts slip a week with a reason (cleaning or
     sterilisation overran, raw material not released, fermenter repair, seed train not
     ready); batches held back by a raw-material shortage slip with "Raw material short".
     Slipped batches start first the next week.
  4. **Yearly maintenance shutdown:** the first week of August, the whole plant (no
     fermentation, no downstream). The planner builds stock ahead over the four weeks
     before, enough for the shutdown and the week after it.
  5. **Downstream converts what each batch yielded:** powder = broth × the cited ratio;
     packaging and consumables scale with it.
  6. **In the ERP:** each manufacturing order's quantity is its actual output, its
     component moves carry the full batch inputs (BOMs set to flexible consumption), and
     three custom fields (bootstrap) hold the planned start, the batch issue and the
     late-start reason. The extract adds them, with the BOM's standard batch, to
     `fact_production`.
- **Result (2023-01 to 2026-11):** 345 fermentation batches, average yield 98.8% of
  standard, 14 short, 1 contaminated; 95.4% of planned starts on plan; four shutdowns;
  customer service still about 96.6% on time in full. Every item still balances every
  week, and the rebuilt `pps_live` matches the ledger.
- **Consequences:** Production planning can show schedule attainment, yield and lost
  output by cause, late-start reasons, and utilisation with the shutdowns. The 2025
  shutdown falls in the same week as the glucose supplier outage; both are kept. Yield
  loss is valued at standard on the dashboard; the ERP does not post production variances
  (Community, no automated valuation).
