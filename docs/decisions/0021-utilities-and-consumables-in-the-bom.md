# 0021: Utilities and process consumables in the BOM

- **Status:** accepted (2026-11-30). ERP rebuild pending (needs Odoo up and a `pps_live`
  restore OK).
- **Context:** The BOM held only the main nutrients, the UF/DF membranes and bags. The
  process guide lists more inputs a real plant buys: corn steep liquor, antifoam, Tween 80,
  SO₂, CIP caustic and nitric acid, microfiltration membranes, filter-press cloths, and
  electricity, natural gas and water. Their cost sat inside a flat conversion cost, so
  per-batch profitability hid them and nobody planned or bought them.
- **Decision:**
  1. **Every input is a BOM line.** Fermentation (`BLG-FERM`): CSL, antifoam, Tween 80,
     SO₂, NaOH, HNO₃ (one acid wash every third batch, averaged), electricity, water and
     natural gas (sterilisation steam). Powder (`BLG-PWD`): MF membrane and filter-cloth
     sets (wear per kg), electricity, gas (dryer) and water (diafiltration, CIP).
  2. **A new item category, `utility`.** The loader keeps the rule that BOM math rests on
     `cited` rows, with one exception: a line on a `consumable` or `utility` component may
     say `basis: estimate|mock`. Nutrient and yield math stays cited-only.
  3. **Consumables are stocked and bought like any material**: kanban min/max, MOQ lots,
     PO → receipt → vendor bill, supplier-indexed prices. They join the consolidated
     suppliers (ADR 0019): sweeteners/chemicals/filtration preferred, with approved
     second sources.
  4. **Utilities are metered, not stocked.** Non-storable products in Odoo (no
     reorder rule, no stock moves). Use is metered per batch and billed **monthly** by a
     single fictional utility per service (`s_power`, `s_gas`, `s_water`): one vendor bill
     per month at the target price × the supplier's index, paid on terms.
  5. **Prices track real indices** where one exists: electricity on the BLS industrial
     power PPI (PCU22112222112243), natural gas on Henry Hub (EIA, MHHNGSP), chemicals and
     filtration on their PPIs, CSL and antifoam on the corn price. Bases are mocks.
  6. **Cost roll-up:** the standard cost now includes utilities and consumables, and the
     mock conversion cost (`mock_conversion_usd_per_kg_powder`) is lowered to exclude them,
     so COGS per batch = materials + consumables + utilities + conversion.
- **Results (simulation, 2023-01 to 2026-11):** materials $3.3–4.4 per kg powder, standard
  cost $10.2–11.3/kg against a list price of $14.7–15.3/kg, gross margin 26–29%; 16
  stocked purchased items; 138 monthly utility bills; every item balances every week. In
  2025 the plant used about 9.0 GWh of electricity (~$1.0M), 20.7k MMBtu of gas and
  49.5k m³ of water [mock plant, estimate].
- **Consequences:** the ERP needs the new products, the BOM lines replaced
  (`odoo_master.py --apply-diffs` now compares lines and rewrites them) and the history
  rebuilt; that is a guarded `pps_live` restore. Dashboard stock and S&OP queries filter
  to storable products, so utilities never show as inventory.
