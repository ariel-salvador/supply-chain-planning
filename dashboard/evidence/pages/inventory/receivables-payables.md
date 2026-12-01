---
sidebar_position: 1
title: Receivables & payables
---

```sql ar
select * from pps.receivables
```

```sql ar_buckets
select bucket, sum(open_usd) as open_usd, count(*) as invoices from ${ar} group by 1 order by 1
```

```sql ap
select * from pps.payables
```

```sql ap_buckets
select bucket, sum(open_usd) as open_usd, count(*) as bills from ${ap} group by 1 order by 1
```

```sql days
select month, dio, dso, dpo, cash_to_cash from pps.sop_monthly order by month
```

```sql totals
select (select sum(open_usd) from ${ar}) as ar_usd, (select sum(open_usd) from ${ap}) as ap_usd
```

<small>Detail behind Inventory & working capital: open items in the ERP at the end of the history. Customers pay on 30-day terms; suppliers are paid on theirs.</small>

<BigValue data={totals} value=ar_usd title="Open receivables" fmt=usd0k />
<BigValue data={totals} value=ap_usd title="Open payables" fmt=usd0k />

## Where do the cash-to-cash days come from?

<small>Diagnostic · days of inventory + receivables − payables, trailing three months, monthly</small>

<LineChart data={days} x=month y={['dio', 'dso', 'dpo']} yFmt=num0 yAxisTitle="days"
    colorPalette={['#45a1bf', '#236aa4', '#e8590c']} title="Inventory, receivable and payable days" />

## Are customers paying on time?

<small>Diagnostic · open invoices by days past due</small>

<BarChart data={ar_buckets} x=bucket y=open_usd yFmt=usd0k sort=false colorPalette={['#236aa4']} title="Receivables by age" />

<DataTable data={ar} rows=10>
    <Column id=invoice title="Invoice" />
    <Column id=customer title="Customer" />
    <Column id=invoice_date title="Invoiced" fmt="d mmm yyyy" />
    <Column id=invoice_date_due title="Due" fmt="d mmm yyyy" />
    <Column id=open_usd title="Open" fmt=usd0 />
    <Column id=days_past_due title="Days past due" contentType=colorscale />
</DataTable>

## Are we paying suppliers on time?

<small>Diagnostic · open supplier and utility bills by days past due</small>

<BarChart data={ap_buckets} x=bucket y=open_usd yFmt=usd0k sort=false colorPalette={['#e8590c']} title="Payables by age" />

<DataTable data={ap} rows=10>
    <Column id=bill title="Bill" />
    <Column id=supplier title="Supplier" />
    <Column id=invoice_date title="Billed" fmt="d mmm yyyy" />
    <Column id=invoice_date_due title="Due" fmt="d mmm yyyy" />
    <Column id=open_usd title="Open" fmt=usd0 />
    <Column id=days_past_due title="Days past due" />
</DataTable>
