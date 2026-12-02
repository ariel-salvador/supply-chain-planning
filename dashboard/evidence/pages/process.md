---
sidebar_position: 90
title: How the plant works
---

```sql phases
select * from (values
    ('1 Lab inoculum',        -10, 3,  'Upstream'),
    ('2 Seed train (3 stages)', -7, 6, 'Upstream'),
    ('3 Main fermentation',     0, 5,  'Fermenter (constraint)'),
    ('4 Turnaround',            5, 1,  'Fermenter (constraint)'),
    ('5 Filter press (15 h)',   5.0, 0.63, 'Downstream'),
    ('6 Microfiltration (10 h)', 5.63, 0.42, 'Downstream'),
    ('7 UF / DF (15 h)',        6.04, 0.62, 'Downstream'),
    ('8 Spray dry + bag (19 h)', 6.67, 0.8, 'Downstream'),
    ('9 QA hold + release',     7.46, 7,  'Release')
) t(phase, start_day, days, area)
```

```sql gantt
select phase, start_day + 10 as wait_days, days, area from ${phases}
```

```sql bom
select * from (values
    ('Fermentation', 'Glucose', 59791, 'kg', 'material'),
    ('Fermentation', 'Ammonia (nitrogen + pH control)', 1680, 'kg', 'material'),
    ('Fermentation', 'Salts: ammonium sulfate, K-phosphate, Mg-sulfate, Ca-chloride', 984, 'kg', 'material'),
    ('Fermentation', 'Corn steep liquor', 2400, 'kg', 'material'),
    ('Fermentation', 'Antifoam (corn oil)', 221, 'kg', 'consumable'),
    ('Fermentation', 'Tween 80 + sulfur dioxide', 192, 'kg', 'material'),
    ('Turnaround', 'Cleaning: caustic + nitric acid (avg)', 400, 'kg', 'consumable'),
    ('Downstream', 'Filter-press cloths + MF membranes (wear)', 0.07, 'sets', 'consumable'),
    ('Downstream', 'UF/DF membrane set (wear)', 0.01, 'set', 'consumable'),
    ('Utilities', 'Process water (fermentation, diafiltration, CIP)', 530, 'm3', 'utility, billed monthly'),
    ('Packaging', '25 kg bags', 545, 'bags', 'packaging'),
    ('Utilities', 'Electricity', 95400, 'kWh', 'utility, billed monthly'),
    ('Utilities', 'Natural gas (dryer heat, steam)', 222, 'MMBtu', 'utility, billed monthly')
) t(phase, input, per_batch, unit, status)
```

```sql bom_view
select phase, input, case when per_batch < 1 then printf('%.2f', per_batch) else format('{:,}', cast(round(per_batch) as bigint)) end as per_batch, unit, status from ${bom}
```

From sugar to whey protein powder: one batch, in phases. Mock plant, published process data.

<div><svg role="img" aria-label="Process flow from lab inoculum through fermentation, filtration and drying to released powder" style="width:100%;height:auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 330" font-family="Inter, Helvetica, Arial, sans-serif"><defs><marker id="pa" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#45a1bf"/></marker></defs><rect x="14" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="91.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Lab inoculum</text><text x="91.0" y="103" text-anchor="middle" font-size="12" fill="#334155">2–3 days</text><line x1="169" y1="86.0" x2="179" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="182" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="259.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Seed train</text><text x="259.0" y="103" text-anchor="middle" font-size="12" fill="#334155">0.3 → 3 → 30 m³ · 6 d</text><line x1="337" y1="86.0" x2="347" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="350" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#e8590c" stroke-width="3"/><text x="427.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Main fermentation</text><text x="427.0" y="103" text-anchor="middle" font-size="12" fill="#334155">300 m³ · 5 days</text><line x1="505" y1="86.0" x2="515" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="518" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="595.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Filter press</text><text x="595.0" y="103" text-anchor="middle" font-size="12" fill="#334155">removes fungus · ≤ 24 h</text><line x1="673" y1="86.0" x2="683" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="686" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="763.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Filtration</text><text x="763.0" y="103" text-anchor="middle" font-size="12" fill="#334155">MF + UF/DF · ~1 day</text><line x1="841" y1="86.0" x2="851" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="854" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="931.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">Spray dry + bag</text><text x="931.0" y="103" text-anchor="middle" font-size="12" fill="#334155">~19 h · 25 kg + bulk bags</text><line x1="1009" y1="86.0" x2="1019" y2="86.0" stroke="#45a1bf" stroke-width="2" marker-end="url(#pa)"/><rect x="1022" y="46" width="154" height="80" rx="10" fill="#ffffff" stroke="#45a1bf" stroke-width="2"/><text x="1099.0" y="80" text-anchor="middle" font-size="15" font-weight="600" fill="#0f172a">QA hold + release</text><text x="1099.0" y="103" text-anchor="middle" font-size="12" fill="#334155">~7 days</text><text x="427.0" y="32" text-anchor="middle" font-size="13" font-weight="600" fill="#e8590c">Capacity constraint: 3 fermenters, 144 h per batch</text><rect x="144.0" y="218" width="104" height="52" rx="8" fill="#ffffff" stroke="#8dacbf" stroke-width="1.5"/><text x="196.0" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Glucose</text><text x="196.0" y="258" text-anchor="middle" font-size="11" fill="#334155">~60 t per batch</text><line x1="196.0" y1="218" x2="196.0" y2="174" stroke="#8dacbf" stroke-width="1.5"/><rect x="258.0" y="218" width="104" height="52" rx="8" fill="#ffffff" stroke="#8dacbf" stroke-width="1.5"/><text x="310.0" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Ammonia</text><text x="310.0" y="258" text-anchor="middle" font-size="11" fill="#334155">N source + pH</text><line x1="310.0" y1="218" x2="310.0" y2="174" stroke="#8dacbf" stroke-width="1.5"/><rect x="372.0" y="218" width="104" height="52" rx="8" fill="#ffffff" stroke="#8dacbf" stroke-width="1.5"/><text x="424.0" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Nutrients</text><text x="424.0" y="258" text-anchor="middle" font-size="11" fill="#334155">salts, corn steep</text><line x1="424.0" y1="218" x2="424.0" y2="174" stroke="#8dacbf" stroke-width="1.5"/><rect x="486.0" y="218" width="104" height="52" rx="8" fill="#ffffff" stroke="#8dacbf" stroke-width="1.5"/><text x="538.0" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Antifoam</text><text x="538.0" y="258" text-anchor="middle" font-size="11" fill="#334155">corn oil</text><line x1="538.0" y1="218" x2="538.0" y2="174" stroke="#8dacbf" stroke-width="1.5"/><line x1="196.0" y1="174" x2="538.0" y2="174" stroke="#8dacbf" stroke-width="1.5"/><line x1="427.0" y1="174" x2="427.0" y2="131" stroke="#8dacbf" stroke-width="1.5" marker-end="url(#pa)"/><text x="144.0" y="294" font-size="12" fill="#64748b">Inputs to each fermentation batch</text><rect x="635.0" y="218" width="150" height="52" rx="8" fill="#ffffff" stroke="#8dacbf" stroke-dasharray="4 3"/><text x="710.0" y="240" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Fungal biomass</text><text x="710.0" y="258" text-anchor="middle" font-size="11" fill="#334155">by-product, sold as feed</text><line x1="595.0" y1="128" x2="710.0" y2="215" stroke="#8dacbf" stroke-dasharray="4 3" stroke-width="1.5" marker-end="url(#pa)"/></svg></div>

## How long does one batch take?

<small>Descriptive · days, day 0 = main fermenter inoculated</small>

<BarChart
    data={gantt}
    x=phase
    y={['wait_days', 'days']}
    swapXY=true
    type=stacked
    sort=false
    colorPalette={['rgba(0,0,0,0)', '#236aa4']}
    legend=false
    xAxisTitle=false
    yAxisTitle="days from lab start"
    title="One batch: about 25 days from vial to released powder; 6 days in the fermenter"
/>

## What does one batch consume?

<small>Descriptive · per fermenter batch: 240 m³ broth → 12 t protein → 13.6 t powder</small>

<DataTable data={bom_view} rows=13>
    <Column id=phase title="Phase" />
    <Column id=input title="Input" />
    <Column id=per_batch title="Per batch" align=right />
    <Column id=unit title="Unit" />
    <Column id=status title="Type (all in the BOM and the standard cost)" />
</DataTable>

<Details title="Sources and the full guide">

Process numbers come from Behm et al. 2022 (open access) and NREL / Humbird et al. 2011;
downstream timing, QA release and sterilisation steam are estimates or mocks where nothing
is published. The full guide, with every phase, input, timing and its source, is in the
repository: docs/process/production-process-guide.md.

</Details>
