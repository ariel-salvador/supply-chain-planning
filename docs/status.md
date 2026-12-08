# Status (handoff)

_Last updated: 2026-12-08 · branch **`data-realism`** (not pushed; PR #26 merged and
published) · repo **`ariel-salvador/supply-chain-planning`**, public. The old repo
`production-planning-simulator-archive` stays private forever._

## Current state
- **Engine** M1–M6 merged (S&OP → MPS → MRP → purchasing → RCCP → sourcing), plus a
  Holt-Winters statistical forecast with a backtest by lag. 276 tests pass.
- **ERP** (ADR 0017): `pps_live` is the system of record (append-only `pps-bot`).
  **Rebuilt 2026-12-08** with ADR 0027 (contract pricing, volume tiers, lumpy co-packer
  orders, QA release holds): history 2023-01-02 → 2026-11-22, 667 sales orders, 322 POs,
  1,020 MOs, 247 CRM opportunities. All `check_history.py` checks pass. Backup of the
  previous state: `backups/pps_live-20261208T090246Z.zip`.
- **Dashboard** (Evidence) live at https://ariel-salvador.github.io/supply-chain-planning/
  with groups 1–2 (credibility fixes, planning KPIs). Group 3–4 changes are local only.

## Done this block (2026-12-07 → 08)
- Group 2 published (PR #26): statistical forecast and FVA, accuracy by lag, OEE,
  margin by SKU and customer.
- Group 3 (ADR 0027): contract and volume-tier pricing, lumpy bulk orders, QA release
  with retests; margin at actual cost (`margin_actual`), price realization, Quality
  Release section; analysis notes from data. Aging/E&O not built (powder turns in weeks).
- Group 4: README rewritten; KPI catalog statuses; `.github/workflows/checks.yml` (tests
  + pre-push check on every PR; deny-list from optional secret `PPS_DENYLIST`).
- New numbers: OTIF 92.9% (was 95.9%), gross margin 25.4% (24.4% at actual), bulk-bag
  accuracy 84% vs 86% for 25 kg bags, QA right first time 93%.

## In progress
- Waiting for the user's review of groups 3–4 in the local preview, then push, merge,
  publish.

## Next 3 steps
1. User review → push `data-realism`, PR, merge, publish.
2. Decide the CI email allowlist (`support@evidence.dev` in `scripts/publish_evidence.py`
   fails the `--all` scan); otherwise the new GitHub check fails.
3. Then: tabled items (#10 operations agent, #13 second project review 2027-01-06, #8 Tableau).

## Open questions
- SKU margin lines still run fairly parallel (gap 3–4 pts): corn was stable in 2025–26,
  so contract lag adds little. More spread would need stronger price swings or bigger
  tier steps; ask the user.
- OTIF now sits below its 95% target: keep (it's the story QA holds and lumpy orders
  tell) or raise bulk safety stock?
- Utility and consumable rates are partly estimates or mocks (ADR 0021).
- Company name keeps "(fictional)" until a new invented name is chosen (on hold).
