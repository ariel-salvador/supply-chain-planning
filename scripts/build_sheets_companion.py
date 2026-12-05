"""Build the Google Sheets companion workbook (worked planning calculations) as .xlsx.

    .venv/bin/python scripts/build_sheets_companion.py   # -> outputs/sheets/supply-chain-planning-workbook.xlsx

Reads the live marts (the same data as the dashboard) and writes a workbook whose derived
numbers are spreadsheet formulas over labelled inputs, so a reader can click any cell and
trace it:

- Read me: what the workbook is, data date, mock vs sourced, how the tabs connect
- Forecast accuracy: monthly plan vs orders; WMAPE, bias, tracking signal, value added vs
  a naive forecast
- Safety stock & reorder point: the kanban calculation for ammonia (NH3)
- MRP: the glucose MRP grid over the plan horizon
- Price variance: purchase lines with variance split into market and buying
- Data Sources: where each table came from

The file is uploaded to Google Drive by the user's Drive connector (converted to a Google
Sheet). The sheet's link is never written to the repository.
"""
from __future__ import annotations

import datetime as dt
import sys
from pathlib import Path

import duckdb
import pandas as pd
from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
DB = ROOT / "outputs" / "marts" / "pps_live" / "pps.duckdb"
SRC = ROOT / "dashboard" / "evidence" / "sources" / "pps"
OUT = ROOT / "outputs" / "sheets" / "supply-chain-planning-workbook.xlsx"

FONT = "Arial"
HEAD_FILL = PatternFill("solid", fgColor="1F3A5F")
HEAD_FONT = Font(name=FONT, bold=True, color="FFFFFF")
BOLD = Font(name=FONT, bold=True)
INPUT = Font(name=FONT, color="0000FF")          # hardcoded inputs
LINK = Font(name=FONT, color="008000")           # links to other sheets
BODY = Font(name=FONT)
TITLE = Font(name=FONT, bold=True, size=14)
KG = '#,##0;(#,##0);"-"'
USD = '$#,##0;($#,##0);"-"'
USD4 = '$0.0000'
PCT = '0.0%;(0.0%);"-"'
NUM1 = '0.0;(0.0);"-"'


def q(con, name: str) -> pd.DataFrame:
    return con.execute((SRC / f"{name}.sql").read_text().rstrip().rstrip(";")).df()


def header(ws, row: int, col: int, labels, widths=None):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font, c.fill = HEAD_FONT, HEAD_FILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for i, w in enumerate(widths):
            ws.column_dimensions[get_column_letter(col + i)].width = w


def put(ws, row, col, value, fmt=None, font=BODY):
    c = ws.cell(row=row, column=col, value=value)
    c.font = font
    if fmt:
        c.number_format = fmt
    return c


def note(cell, text: str):
    cell.comment = Comment(text, "Workbook")


def read_me(ws, run_at: str, months: int):
    ws.title = "Read me"
    ws.column_dimensions["A"].width = 26
    ws.column_dimensions["B"].width = 100
    put(ws, 1, 1, "Supply chain planning: worked calculations", font=TITLE)
    rows = [
        ("What this is", "The planning calculations behind the dashboard, built as spreadsheet formulas. Blue cells are inputs; black cells are formulas over them."),
        ("Plant", "A fictional precision-fermentation plant making whey protein powder (rBLG), sold in 25 kg bags and 1,000 kg bulk bags."),
        ("Data", f"From the plant's ERP (Odoo), extracted {run_at}. {months} months of history from January 2023."),
        ("Mock vs sourced", "Company, customers, suppliers, demand and shop-floor events are mock. Commodity prices behind costs (corn, producer price indices) and process parameters are sourced."),
        ("Forecast accuracy", "Monthly plan vs customer orders: WMAPE, bias, tracking signal and forecast value added against a naive forecast (same month last year)."),
        ("Safety stock & reorder point", "The kanban (min/max) calculation for ammonia: safety stock from demand and lead-time variability at a 95% service level."),
        ("MRP", "The glucose MRP grid for the next 26 weeks: gross requirements, scheduled receipts, projected on hand, net requirements, planned orders."),
        ("Price variance", "Every received purchase line with price variance split into market (the market moved) and buying (price paid vs the market at the time)."),
        ("Data Sources", "Where each imported table came from."),
    ]
    for i, (k, v) in enumerate(rows, start=3):
        put(ws, i, 1, k, font=BOLD)
        c = put(ws, i, 2, v)
        c.alignment = Alignment(wrap_text=True, vertical="top")


def forecast_tab(ws, d: pd.DataFrame):
    ws.title = "Forecast accuracy"
    put(ws, 1, 1, "Forecast accuracy: plan vs customer orders, monthly (kg of powder)", font=TITLE)
    # inputs
    put(ws, 3, 1, "Accuracy target", font=BOLD); put(ws, 3, 2, 0.85, PCT, INPUT)
    put(ws, 4, 1, "Tracking signal limit (±)", font=BOLD); put(ws, 4, 2, 4, NUM1, INPUT)
    put(ws, 5, 1, "Months in window", font=BOLD); put(ws, 5, 2, 12, '0', INPUT)
    top = 15
    n = len(d)
    last = top + n
    first12 = last - 11
    # summary (last 12 months)
    put(ws, 7, 1, "Last 12 months", font=BOLD)
    labels = [("WMAPE", f"=SUM(F{first12}:F{last})/SUM(B{first12}:B{last})", PCT),
              ("Forecast accuracy (1 - WMAPE)", "=1-B8", PCT),
              ("Gap to target", "=B9-B3", PCT),
              ("Bias (+ = over-forecast)", f"=SUM(C{first12}:C{last})/SUM(B{first12}:B{last})-1", PCT),
              ("Tracking signal", f"=SUM(D{first12}:D{last})/AVERAGE(F{first12}:F{last})", NUM1),
              ("Naive forecast accuracy", f"=1-SUM(H{first12}:H{last})/SUM(B{first12}:B{last})", PCT)]
    for i, (lab, f, fmt) in enumerate(labels, start=8):
        put(ws, i, 1, lab); put(ws, i, 2, f, fmt)
    put(ws, 14, 1, "Forecast value added (accuracy vs naive)", font=BOLD)
    put(ws, 14, 2, "=B9-B13", PCT)
    header(ws, top, 1, ["Month", "Orders (kg)", "Plan (kg)", "Error (orders - plan)", "Abs error % of orders",
                        "Abs error (kg)", "Naive: same month last year (kg)", "Naive abs error (kg)",
                        "Tracking signal (12 months)"],
           [24, 14, 14, 16, 14, 14, 18, 16, 16])
    note(ws.cell(row=top, column=1), "Source: pps_live marts (demand_monthly), "
         f"{n} rows. Orders by promised date; plan = the yearly demand plan held in the ERP.")
    for i, r in enumerate(d.itertuples(), start=top + 1):
        put(ws, i, 1, r.month.strftime("%Y-%m"))
        put(ws, i, 2, float(r.ordered_kg), KG, INPUT)
        put(ws, i, 3, float(r.forecast_kg), KG, INPUT)
        put(ws, i, 4, f"=B{i}-C{i}", KG)
        put(ws, i, 5, f"=F{i}/B{i}", PCT)
        put(ws, i, 6, f"=ABS(D{i})", KG)
        if i - 12 > top:
            put(ws, i, 7, f"=B{i - 12}", KG, LINK)
            put(ws, i, 8, f"=ABS(B{i}-G{i})", KG)
        if i - 11 > top:
            put(ws, i, 9, f"=SUM(D{i - 11}:D{i})/AVERAGE(F{i - 11}:F{i})", NUM1)
    ws.freeze_panes = ws.cell(row=top + 1, column=2)


def kanban_tab(ws, lv: dict, erp: dict, hist: pd.DataFrame):
    ws.title = "Safety stock & reorder point"
    ws.column_dimensions["A"].width = 44
    ws.column_dimensions["B"].width = 16
    ws.column_dimensions["C"].width = 60
    put(ws, 1, 1, "Safety stock and reorder point (kanban min/max): ammonia (NH3)", font=TITLE)
    header(ws, 3, 1, ["Input", "Value", "Note"])
    inputs = [
        ("Planned weekly usage (kg)", lv["weekly_usage"], KG, "From the plan: average weekly use over the MRP horizon"),
        ("Demand variability (CV)", lv["cv"], PCT, "Coefficient of variation of weekly demand [mock]"),
        ("Supplier lead time (weeks)", lv["lead_time_weeks"], NUM1, "Awarded supplier's quoted lead time [mock]"),
        ("Lead-time variability (weeks, std dev)", lv["lead_time_sigma"], NUM1, "Awarded supplier's lead-time spread [mock]"),
        ("Service level (cycle)", 0.95, PCT, "Chance of not running out during a lead time"),
        ("Minimum order (kg)", lv["order_qty"], KG, "Supplier's minimum order, rounded to a buyable lot"),
        ("Safety stock floor (kg)", lv["ss_floor"], KG, "Planning minimum, if any"),
    ]
    for i, (lab, v, fmt, n) in enumerate(inputs, start=4):
        put(ws, i, 1, lab); put(ws, i, 2, float(v), fmt, INPUT); put(ws, i, 3, n)
    header(ws, 12, 1, ["Calculation", "Value", "Formula"])
    calcs = [
        ("Service factor z", "=NORM.S.INV(B8)", "0.000", "Standard normal quantile of the service level"),
        ("Safety stock (kg)", "=MAX(B10,B13*SQRT(B6*(B5*B4)^2+(B4*B7)^2))", KG, "z x sqrt(L x (CV x d)^2 + (d x sigma_L)^2)"),
        ("Reorder point = kanban min (kg)", "=ROUNDUP(B4*B6+B14,0)", KG, "Usage over the lead time + safety stock"),
        ("Kanban max (kg)", "=B15+B9", KG, "Min + one standard order"),
        ("Weeks of cover at the min", "=B15/B4", NUM1, ""),
        ("Orders per year", "=B4*52/B9", NUM1, ""),
    ]
    for i, (lab, f, fmt, n) in enumerate(calcs, start=13):
        put(ws, i, 1, lab); put(ws, i, 2, f, fmt); put(ws, i, 3, n)
    header(ws, 20, 1, ["Check against the ERP", "Value", ""])
    put(ws, 21, 1, "ERP reorder rule: min (kg)"); c = put(ws, 21, 2, float(erp["min"]), KG, INPUT)
    note(c, "Source: pps_live marts (fact_reorder), NH3 reorder rule in Odoo.")
    put(ws, 22, 1, "ERP reorder rule: max (kg)"); put(ws, 22, 2, float(erp["max"]), KG, INPUT)
    put(ws, 23, 1, "Difference in min (kg)"); put(ws, 23, 2, "=B15-B21", KG)
    put(ws, 24, 1, "Difference in max (kg)"); put(ws, 24, 2, "=B16-B22", KG)
    # recent weekly use, for context
    header(ws, 26, 1, ["Week", "Used (kg)", ""])
    note(ws.cell(row=26, column=1), f"Source: pps_live marts (inventory_weekly), NH3, {len(hist)} rows: actual weekly use, last 26 weeks.")
    for i, r in enumerate(hist.itertuples(), start=27):
        put(ws, i, 1, r.week.strftime("%Y-%m-%d")); put(ws, i, 2, float(r.used_qty), KG, INPUT)
    last = 26 + len(hist)
    put(ws, last + 1, 1, "Average weekly use, last 26 weeks (kg)", font=BOLD); put(ws, last + 1, 2, f"=AVERAGE(B27:B{last})", KG)
    put(ws, last + 2, 1, "Std dev of weekly use (kg)", font=BOLD); put(ws, last + 2, 2, f"=STDEV(B27:B{last})", KG)


def mrp_tab(ws, m: pd.DataFrame, oh: float, ss: float, lot: float, lt: int):
    ws.title = "MRP"
    put(ws, 1, 1, "MRP: glucose (kg), weekly, from the forward plan", font=TITLE)
    put(ws, 3, 1, "On hand at start (kg)", font=BOLD); put(ws, 3, 2, oh, KG, INPUT)
    put(ws, 4, 1, "Safety stock (kg)", font=BOLD); put(ws, 4, 2, ss, KG, INPUT)
    put(ws, 5, 1, "Order lot: one tanker (kg)", font=BOLD); put(ws, 5, 2, lot, KG, INPUT)
    put(ws, 6, 1, "Lead time (weeks)", font=BOLD); put(ws, 6, 2, lt, '0', INPUT)
    ws.column_dimensions["A"].width = 30
    weeks = list(m.columns)
    n = len(weeks)
    put(ws, 8, 1, "Week (Monday)", font=HEAD_FONT).fill = HEAD_FILL
    for j, w in enumerate(weeks, start=2):
        c = put(ws, 8, j, pd.Timestamp(w).strftime("%Y-%m-%d"), font=HEAD_FONT)
        c.fill = HEAD_FILL
        ws.column_dimensions[get_column_letter(j)].width = 12
    note(ws.cell(row=8, column=1), "Source: pps_live marts (plan_mrp), GLUCOSE gross requirements and scheduled "
         f"receipts, {n} weeks: the engine's re-plan from the ERP position.")
    rows = {"Gross requirements": 9, "Scheduled receipts": 10, "Projected on hand": 11,
            "Net requirements": 12, "Planned order receipts": 13, "Planned order releases": 14}
    for lab, r in rows.items():
        put(ws, r, 1, lab, font=BOLD)
    lastcol = get_column_letter(n + 1)
    for j in range(2, n + 2):
        col = get_column_letter(j)
        prev = "$B$3" if j == 2 else f"{get_column_letter(j - 1)}11"
        w = weeks[j - 2]
        put(ws, 9, j, float(m.loc["gross_requirements", w]), KG, INPUT)
        put(ws, 10, j, float(m.loc["scheduled_receipts", w]), KG, INPUT)
        put(ws, 12, j, f"=MAX(0,$B$4+{col}9-{col}10-{prev})", KG)
        put(ws, 13, j, f"=CEILING({col}12/$B$5,1)*$B$5", KG)
        put(ws, 11, j, f"={prev}+{col}10+{col}13-{col}9", KG)
        # a receipt in week t is released lead-time weeks earlier
        put(ws, 14, j, f"=IFERROR(INDEX($B$13:${lastcol}$13,1,COLUMN()-COLUMN($B$13)+1+$B$6),0)", KG)
    ws.freeze_panes = "B9"


def ppv_tab(ws, p: pd.DataFrame):
    ws.title = "Price variance"
    put(ws, 1, 1, "Purchase price variance: market vs buying", font=TITLE)
    years = sorted(p["year"].unique())
    top = 4 + len(years) + 4
    first, last = top + 1, top + len(p)
    header(ws, 3, 1, ["Year", "Spend ($)", "Price variance ($)", "Market variance ($)", "Buying variance ($)", "Check (should be 0)"],
           [12, 16, 16, 16, 16, 14])
    for i, y in enumerate(years, start=4):
        put(ws, i, 1, str(y))
        for k, col in zip(range(2, 6), ["K", "L", "M", "N"]):
            put(ws, i, k, f"=SUMIFS(${col}${first}:${col}${last},$F${first}:$F${last},$A{i})", USD)
        put(ws, i, 6, f"=C{i}-D{i}-E{i}", USD)
    tot = 4 + len(years)
    put(ws, tot, 1, "Total", font=BOLD)
    for k in range(2, 7):
        col = get_column_letter(k)
        put(ws, tot, k, f"=SUM({col}4:{col}{tot - 1})", USD)
    put(ws, tot + 2, 1, "Market price = the preferred supplier's average price for that material in the order month (or its latest earlier month).")
    header(ws, top, 1, ["PO", "Material", "Supplier", "Status", "Ordered", "Year", "Qty received", "Price paid ($/unit)",
                        "Standard ($/unit)", "Market price ($/unit)", "Spend ($)", "Price variance ($)",
                        "Market variance ($)", "Buying variance ($)"],
           [12, 16, 26, 11, 12, 8, 14, 14, 14, 14, 14, 14, 14, 14])
    note(ws.cell(row=top, column=1), f"Source: pps_live marts (ppv_split), {len(p)} rows: every received purchase-order "
         "line. Market price computed in the query from the preferred supplier's prices.")
    for i, r in enumerate(p.itertuples(), start=first):
        put(ws, i, 1, r.order_ref); put(ws, i, 2, r.product_code); put(ws, i, 3, r.supplier); put(ws, i, 4, r.supplier_status)
        put(ws, i, 5, r.date_order.strftime("%Y-%m-%d")); put(ws, i, 6, str(int(r.year)))
        put(ws, i, 7, float(r.qty_received), KG, INPUT); put(ws, i, 8, float(r.price_unit), USD4, INPUT)
        put(ws, i, 9, float(r.std_usd), USD4, INPUT); put(ws, i, 10, float(r.market_price), USD4, INPUT)
        put(ws, i, 11, f"=G{i}*H{i}", USD)
        put(ws, i, 12, f"=(H{i}-I{i})*G{i}", USD)
        put(ws, i, 13, f"=(J{i}-I{i})*G{i}", USD)
        put(ws, i, 14, f"=(H{i}-J{i})*G{i}", USD)
    ws.freeze_panes = ws.cell(row=top + 1, column=2)


def sources_tab(ws, rows):
    ws.title = "Data Sources"
    cols = ["Written to", "Source", "Object", "Obtained via", "Query or request", "Parameters", "Run at",
            "Requested by", "Row count", "Changes after retrieval", "Notes"]
    header(ws, 1, 1, cols, [30, 22, 28, 22, 40, 22, 20, 14, 10, 30, 30])
    for i, r in enumerate(rows, start=2):
        for j, v in enumerate(r, start=1):
            c = put(ws, i, j, v)
            c.alignment = Alignment(wrap_text=True, vertical="top")


def main() -> int:
    import warnings
    warnings.filterwarnings("ignore")
    from ppsim.config import load_config
    from ppsim.pipeline import run
    from ppsim.supplier_perf import reorder_levels

    con = duckdb.connect(str(DB), read_only=True)
    run_at = pd.Timestamp(con.execute("select planned_at_utc from plan_meta").fetchone()[0]).strftime("%Y-%m-%d %H:%M UTC")
    d = q(con, "demand_monthly")
    p = q(con, "ppv_split").sort_values(["date_order", "order_ref", "product_code"]).reset_index(drop=True)
    inv = q(con, "inventory_weekly")
    hist = inv[inv["product_code"] == "NH3"].sort_values("week").tail(26)
    erp = con.execute("select product_min_qty, product_max_qty from fact_reorder where product_code = 'NH3'").fetchone()
    mrp = con.execute("select row, week, qty from plan_mrp where item = 'GLUCOSE'").df().pivot(index="row", columns="week", values="qty")
    oh = float(con.execute("select sum(quantity) from fact_stock where product_code = 'GLUCOSE' and location_name like 'WH/%'").fetchone()[0])

    cfg = load_config(ROOT / "products" / "blg_whey_protein.yaml")
    res = run(cfg, offline=True)
    lv = reorder_levels(cfg, res.quotes, res.awards, res.usage).loc["NH3"].to_dict()
    lv.update(cv=cfg.demand.noise_cv, ss_floor=cfg.items["NH3"].planning.safety_stock)
    g = cfg.items["GLUCOSE"].planning

    wb = Workbook()
    read_me(wb.active, run_at, len(d))
    forecast_tab(wb.create_sheet(), d)
    kanban_tab(wb.create_sheet(), lv, {"min": erp[0], "max": erp[1]}, hist)
    mrp_tab(wb.create_sheet(), mrp, oh, g.safety_stock, g.lot_sizing.quantity, g.lead_time)
    ppv_tab(wb.create_sheet(), p)
    sources_tab(wb.create_sheet(), [
        ["Forecast accuracy!A15:C", "Plant ERP marts (DuckDB)", "demand_monthly", "Read-only extract, run by Claude",
         "dashboard/evidence/sources/pps/demand_monthly.sql", "Whole history months", run_at, "", len(d), "none", ""],
        ["Safety stock & reorder point!B4:B10", "Planning engine (ppsim)", "supplier_perf.reorder_levels", "Run by Claude",
         "Kanban inputs for NH3 from the forward plan and the awarded quote", "", run_at, "", 7, "none", "mock inputs"],
        ["Safety stock & reorder point!A26:B", "Plant ERP marts (DuckDB)", "inventory_weekly", "Read-only extract, run by Claude",
         "dashboard/evidence/sources/pps/inventory_weekly.sql", "NH3, last 26 weeks", run_at, "", len(hist), "filtered to NH3", ""],
        ["MRP!A8:AA10", "Plant ERP marts (DuckDB)", "plan_mrp, fact_stock", "Read-only extract, run by Claude",
         "Forward plan re-run from the ERP position (scripts/plan_from_erp.py)", "GLUCOSE", run_at, "", mrp.shape[1], "pivoted to weeks", ""],
        ["Price variance!A12:J", "Plant ERP marts (DuckDB)", "ppv_split", "Read-only extract, run by Claude",
         "dashboard/evidence/sources/pps/ppv_split.sql", "Received lines", run_at, "", len(p), "sorted by order date", ""],
    ])
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
