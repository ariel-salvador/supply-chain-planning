# Runs inside `odoo shell -d pps_live` as the superuser (see scripts/odoo_admin.py
# init-live). Idempotent: rerunning only adds what is missing. Prints two lines that
# the caller captures into gitignored files:
#   PPS_BOT_API_KEY=...   -> .odoo-apikey-live
#   PPS_READER_API_KEY=... -> .odoo-apikey-reader
#   PPS_REFS={...}        -> .odoo-live-refs.json
# Secrets never go to the repo. ADR 0017.
import datetime
import json
import os

# --- admin password and fictional company ----------------------------------------
admin = env.ref("base.user_admin")
admin.password = os.environ["ODOO_ADMIN_PASSWORD"]
company = env.company
company.name = os.environ.get("PPS_COMPANY_NAME") or "Demo company (fictional)"
wh = env["stock.warehouse"].search([("company_id", "=", company.id)], limit=1)
if wh:
    wh.name = "Demo Plant (fictional)"

# --- settings that need admin rights (the bot deliberately has none) --------------
# replenishment look-ahead = the engine's planning horizon, so both see the same window
if os.environ.get("PPS_HORIZON_DAYS"):
    company.horizon_days = float(os.environ["PPS_HORIZON_DAYS"])
# 4 decimals so per-batch BOM quantities (e.g. 0.01 membrane set) don't round to zero
prec = env["decimal.precision"].search([("name", "=", "Product Unit")], limit=1)
if prec and prec.digits < 4:
    prec.digits = 4

# --- contact tags for the supplier master (ADR 0019) ------------------------------
# Creating tags needs "Contact Creation" rights, which the bot deliberately lacks; the
# bot only attaches them. Names come from the product config (PPS_PARTNER_TAGS).
for tag in json.loads(os.environ.get("PPS_PARTNER_TAGS") or "[]"):
    if not env["res.partner.category"].search([("name", "=", tag)], limit=1):
        env["res.partner.category"].create({"name": tag})

# --- x_pps_key: the stable key of every record a script creates -------------------
# A manual (x_) field, indexed, NOT copied on duplicate, so a record duplicated in the
# UI never inherits a script's key. Only on models the scripts write to.
KEYED_MODELS = [
    "res.partner", "product.template", "product.supplierinfo", "mrp.bom",
    "stock.warehouse.orderpoint", "uom.uom", "sale.order", "purchase.order",
    "mrp.production", "stock.picking", "stock.quant", "account.move", "account.payment",
    "crm.lead",
]
for model in KEYED_MODELS:
    if model not in env:
        continue
    model_rec = env["ir.model"]._get(model)
    if not env["ir.model.fields"].search([("model_id", "=", model_rec.id), ("name", "=", "x_pps_key")]):
        env["ir.model.fields"].create({
            "model_id": model_rec.id,
            "name": "x_pps_key",
            "field_description": "PPS key",
            "ttype": "char",
            "index": True,
            "copied": False,
            "help": "Stable key of a record created by a planning script (ADR 0017). Empty for records created by hand.",
        })

# --- CRM: expected volume on opportunities (ADR 0020), when the CRM app is installed --
if "crm.lead" in env:
    lead_model = env["ir.model"]._get("crm.lead")
    if not env["ir.model.fields"].search([("model_id", "=", lead_model.id), ("name", "=", "x_pps_expected_kg")]):
        env["ir.model.fields"].create({
            "model_id": lead_model.id, "name": "x_pps_expected_kg", "field_description": "Expected volume (kg)",
            "ttype": "float", "copied": True,
            "help": "Annual or total volume of the opportunity, in kg of powder (planning input).",
        })

# --- Shop floor (ADR 0025): planned start, issue and late-start reason on each batch ----
mo_model = env["ir.model"]._get("mrp.production")
for name, label, ttype in (("x_pps_planned_start", "Planned start", "datetime"),
                           ("x_pps_issue", "Batch issue", "char"),
                           ("x_pps_late_reason", "Late-start reason", "char"),
                           ("x_pps_qa_released", "QA released", "datetime"),       # ADR 0027
                           ("x_pps_qa_result", "QA result", "char")):
    if not env["ir.model.fields"].search([("model_id", "=", mo_model.id), ("name", "=", name)]):
        env["ir.model.fields"].create({"model_id": mo_model.id, "name": name, "field_description": label,
                                       "ttype": ttype, "copied": False})

# --- Demand forecast (ADR 0022): yearly plan versions, weekly by customer -----------
# Community has no forecast model (the MPS is Enterprise), so a manual x_ model holds it,
# with a menu under Manufacturing > Planning (or Sales) so it can be browsed in the UI.
FC = "x_pps_demand_forecast"
if not env["ir.model"].search([("model", "=", FC)]):
    def fld(name, label, ttype, **kw):
        return (0, 0, {"name": name, "field_description": label, "ttype": ttype, **kw})
    env["ir.model"].create({
        "name": "Demand forecast", "model": FC, "state": "manual",
        "info": "Weekly demand plan by customer, one version per year (planning scripts, ADR 0022).",
        "field_id": [
            fld("x_name", "Name", "char"),
            fld("x_version", "Plan version", "char", index=True),
            fld("x_made_on", "Made on", "date"),
            fld("x_week", "Week (Monday)", "date", index=True),
            fld("x_product_id", "Product", "many2one", relation="product.product"),
            fld("x_partner_id", "Customer", "many2one", relation="res.partner"),
            fld("x_qty_kg", "Forecast (kg)", "float"),
            fld("x_pps_key", "PPS key", "char", index=True, copied=False),
        ],
    })
fc_model = env["ir.model"]._get(FC)
for acl_name, group, write in (("pps_forecast_user", "base.group_user", False),
                               ("pps_forecast_planner", "stock.group_stock_manager", True)):
    if not env["ir.model.access"].search([("name", "=", acl_name)]):
        env["ir.model.access"].create({
            "name": acl_name, "model_id": fc_model.id, "group_id": env.ref(group).id,
            "perm_read": True, "perm_write": write, "perm_create": write, "perm_unlink": False,
        })
if not env["ir.actions.act_window"].search([("res_model", "=", FC)], limit=1):
    act = env["ir.actions.act_window"].create({"name": "Demand forecast", "res_model": FC, "view_mode": "list,form"})
    parent = (env.ref("mrp.mrp_planning_menu_root", raise_if_not_found=False)
              or env.ref("sale.sale_menu_root", raise_if_not_found=False))
    if parent:
        env["ir.ui.menu"].create({"name": "Demand forecast", "parent_id": parent.id, "action": f"ir.actions.act_window,{act.id}",
                                  "sequence": 50})

# --- CRM funnel stages (ADR 0023): open stages in order, then the won stage ------------
if "crm.stage" in env:
    stages = json.loads(os.environ.get("PPS_CRM_STAGES") or "[]")
    for seq, (name, prob) in enumerate(stages, start=1):
        st = env["crm.stage"].search([("name", "=", name)], limit=1)
        if not st:
            st = env["crm.stage"].create({"name": name})
        st.write({"sequence": seq})

# --- pps-bot: the only identity scripts write as ----------------------------------
# Operational manager rights only: no Settings, no Access Rights, no ability to grant
# itself more. No password, so it can't log into the UI; it authenticates by API key.
BOT_GROUPS = [
    "base.group_user",
    "product.group_product_manager",   # "Products / Create": products and units of measure
    "stock.group_stock_manager",
    "mrp.group_mrp_manager",
    "purchase.group_purchase_manager",
    "sales_team.group_sale_manager",
    "account.group_account_invoice",   # Invoicing / Billing: customer invoices, vendor bills, payments
]
groups = [env.ref(x, raise_if_not_found=False) for x in BOT_GROUPS]
groups = [g.id for g in groups if g]
bot = env["res.users"].with_context(active_test=False).search([("login", "=", "pps-bot")], limit=1)
if not bot:
    bot = env["res.users"].create({
        "name": "PPS Bot (scripts)",
        "login": "pps-bot",
        "group_ids": [(6, 0, groups)],
    })
else:
    bot.write({"active": True, "group_ids": [(6, 0, groups)]})

# a fresh 90-day key on every run; old keys keep working until they expire
expires = datetime.datetime.now() + datetime.timedelta(days=90)
key = env["res.users.apikeys"].with_user(bot).sudo()._generate("rpc", "pps-bot", expires)

# --- pps-reader: read-only identity for the dashboard extract ---------------------
# A custom group with READ-ONLY access to the business models the extract pulls. The
# user is internal (so it can hold an API key and read internal documents) but gets no
# operational groups, so it can't create or edit orders, stock, products or BOMs.
READ_MODELS = [
    "res.partner", "res.company", "res.currency", "uom.uom", "product.category",
    "product.template", "product.product", "product.supplierinfo", "mrp.bom", "mrp.bom.line",
    "mrp.production", "stock.warehouse", "stock.location", "stock.quant", "stock.move",
    "stock.picking", "stock.warehouse.orderpoint", "sale.order", "sale.order.line",
    "purchase.order", "purchase.order.line", "account.move", "account.move.line",
    "account.payment", "account.journal", "stock.scrap", "res.partner.category",
    "crm.lead", "crm.stage", "crm.lost.reason", "crm.tag", "x_pps_demand_forecast",
]
reader_group = env["res.groups"].search([("name", "=", "PPS Reader (read-only)")], limit=1)
if not reader_group:
    reader_group = env["res.groups"].create({"name": "PPS Reader (read-only)"})
for model in READ_MODELS:
    if model not in env:
        continue
    acl_name = f"pps_reader_{model.replace('.', '_')}"
    if not env["ir.model.access"].search([("name", "=", acl_name)]):
        env["ir.model.access"].create({
            "name": acl_name, "model_id": env["ir.model"]._get(model).id, "group_id": reader_group.id,
            "perm_read": True, "perm_write": False, "perm_create": False, "perm_unlink": False,
        })
reader_groups = [env.ref("base.group_user").id, reader_group.id]
reader = env["res.users"].with_context(active_test=False).search([("login", "=", "pps-reader")], limit=1)
if not reader:
    reader = env["res.users"].create({
        "name": "PPS Reader (dashboard extract)", "login": "pps-reader",
        "group_ids": [(6, 0, reader_groups)],
    })
else:
    reader.write({"active": True, "group_ids": [(6, 0, reader_groups)]})
reader_key = env["res.users.apikeys"].with_user(reader).sudo()._generate("rpc", "pps-reader", expires)

# --- xml ids the bot needs but can't resolve itself (no read on ir.model.data) -----
REFS = [
    "uom.product_uom_kgm", "uom.product_uom_unit",
    "mrp.route_warehouse0_manufacture", "purchase_stock.route_warehouse0_buy",
    "stock.warehouse0", "stock.stock_location_stock",
    "stock.stock_location_suppliers", "stock.stock_location_customers",
    "stock.picking_type_in", "stock.picking_type_out", "account.account_payment_term_30days",
]
refs = {}
for x in REFS:
    rec = env.ref(x, raise_if_not_found=False)
    if rec:
        refs[x] = rec.id

env.cr.commit()
print("PPS_BOT_API_KEY=" + key)
print("PPS_READER_API_KEY=" + reader_key)
print("PPS_REFS=" + json.dumps(refs, sort_keys=True))
