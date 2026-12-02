---
sidebar_position: 1
title: Batch log
---

```sql ferm
select * from pps.production_batches where step = 'Fermentation' order by date_start desc
```

```sql yield_hist
select yield_pct as batch_yield from ${ferm}
```

```sql packing
select date_trunc('month', date_start) as month,
       case when product = 'BLG-PWD' then '25 kg bag' else 'Bulk bag' end as pack, sum(qty_produced) / 1000 as packed_t
from pps.production_batches where step = 'Downstream' group by 1, 2 order by 1, 2
```

```sql cycle
select date_start, hours, case when issue <> '' then 'Issue' else 'Normal' end as outcome
from ${ferm}
```

<small>Detail behind Production planning: every fermentation batch from the ERP's manufacturing orders.</small>

## How much does each batch yield?

<small>Descriptive · batches by yield, % of the standard batch · the left tail is the short batches (a process upset); above 100% the batch beat its standard</small>

<Histogram data={yield_hist} x=batch_yield xFmt=pct0 xAxisTitle="yield, share of the standard batch" colorPalette={['#236aa4']}
    title="Batches by yield" />

## How long does fermentation take?

<small>Descriptive · hours from start to harvest, each batch</small>

<ScatterPlot data={cycle} x=date_start y=hours series=outcome colorPalette={['#236aa4', '#c92a2a']}
    yAxisTitle="hours" title="Fermentation time by batch" />

## How was the powder packed?

<small>Descriptive · each batch is packed at the end of the dryer line: whole 1,000 kg bulk bags for what bulk customers need, the rest in 25 kg bags</small>

<BarChart data={packing} x=month y=packed_t series=pack type=stacked yFmt=num0 yAxisTitle="tonnes"
    colorPalette={['#236aa4', '#e8590c']} title="Powder packed by SKU, monthly" />

## Every batch

<DataTable data={ferm} rows=15 search=true>
    <Column id=mo_ref title="Order" />
    <Column id=planned_start title="Planned start" fmt="d mmm yy" />
    <Column id=date_start title="Started" fmt="d mmm yy" />
    <Column id=late_reason title="Late because" />
    <Column id=qty_produced title="Output (kg)" fmt=num0 />
    <Column id=yield_pct title="Yield" fmt=pct1 />
    <Column id=issue title="Issue" />
    <Column id=hours title="Hours" fmt=num0 />
    <Column id=lost_usd title="Lost ($)" fmt=num0 />
</DataTable>
