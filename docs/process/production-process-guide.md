# Production process guide: rBLG whey protein by precision fermentation

How the (mock) plant turns sugar into whey protein powder: the phases, what each consumes,
how long it takes, and what that means for planning. It describes **Case 1**, a mock plant
whose process numbers come from published design studies (Behm et al. 2022; NREL /
Humbird et al. 2011). Every number carries a tag: **[source]** published value,
**[estimate]** reasoned from sources, **[mock]** illustrative. Ids refer to
`knowledge/assumptions.csv`; sources are in `knowledge/notes/` and
`knowledge/topics/precision-fermentation-process.md`.

This is a **process description for planners**, not an SOP (operator instructions) or a
batch record (the log of one batch).

## 1. What precision fermentation is (plain language)

A microorganism is given the gene for a target protein, here **β-lactoglobulin (BLG)**,
the main protein of whey, and grown in large tanks on sugar. The organism, the filamentous
fungus *Trichoderma reesei*, is a long-established industrial enzyme producer that
**secretes** proteins into the liquid around it, so the product doesn't have to be broken
out of cells. After fermentation the fungus is filtered off, and the protein is purified,
concentrated and spray-dried into a powder that is about 90 % pure protein [source: Behm
2022]. The result is a dairy-identical protein made without cows.

## 2. Process flow

```mermaid
flowchart LR
    subgraph UP[Upstream]
        V[Cell bank vial] --> L[Lab inoculum<br/>flasks, 2–3 d]
        L --> S1[Seed 0.3 m³<br/>2 d] --> S2[Seed 3 m³<br/>2 d] --> S3[Seed 30 m³<br/>2 d]
        M[Media prep and<br/>sterilisation] --> F
        S3 --> F[Main fermenter 300 m³<br/>fed-batch, 28 °C, 5 d]
        G[(Glucose feed)] --> F
        A[(Ammonia: nitrogen<br/>and pH control)] --> F
        AF[(Antifoam)] --> F
    end
    subgraph DOWN[Downstream]
        F --> FP[Filter press<br/>removes fungus]
        FP --> MF[Microfiltration<br/>0.2 µm]
        MF --> UF[Ultrafiltration /<br/>diafiltration 10 kDa]
        UF --> SD[Spray dryer]
        SD --> PK[Bag 25 kg]
        PK --> QA{QA test<br/>and release}
        QA --> FG[Finished goods]
    end
    FP -.-> BM[Fungal biomass<br/>sold as feed]
    F -.-> T[Turnaround: drain, clean,<br/>sterilise, 1 d] -.-> F
```

## 3. Phases

| # | Phase | What happens | Equipment | Duration | Key quality check | Planning implication |
|---|---|---|---|---|---|---|
| 1 | Lab inoculum | Spores from a frozen cell bank are grown in flasks | Lab | 2–3 days [estimate] | Purity (no contamination) | Starts ~8 days before the fermenter |
| 2 | Seed train | Culture is grown up 0.3 → 3 → 30 m³, each step seeding the next with 10 % of its volume | 3 seed vessels | 2 days each incl. cleaning, 6 days total [source: Humbird] | Growth, purity | Must be scheduled ahead of each batch; seed vessels are shared across fermenters |
| 3 | Media prep | Water, nutrients, corn steep liquor and antifoam are mixed and sterilised | Mix tanks, sterilizer | Within turnaround | Sterility | Media nutrients consumed per batch |
| 4 | **Main fermentation** | The fungus grows and secretes BLG; glucose is fed gradually; ammonia holds pH and supplies nitrogen; air is sparged and the broth stirred and cooled | 300 m³ fermenter (3 in the plant) | **120 h = 5 days** [source] | Titre (target 50 g/L), sterility | **The capacity constraint**: one batch = 12 t BLG; ~3.4 batches/week plant-wide |
| 5 | Turnaround | Drain, clean-in-place (caustic), sterilise-in-place (steam), refill | Fermenter | 24 h (48 h in Humbird) [source] | Cleaning verified | Fermenter cycle = 144 h; drives capacity |
| 6 | Filter press | Broth is pumped into plate chambers; the fungus forms a cake (40 % dry matter), squeezed and discharged; repeated in cycles | Membrane filter press | **~15 h**: 6 cycles × 2.5 h [estimate + mock]; filtrate must reach microfiltration within 24 h, max 30 [source: patent] | Filtrate clarity | Starts at harvest; time-critical (product degrades); cake sold as feed |
| 7 | Microfiltration | 0.2 µm membranes remove remaining particles; 97.5 % of the protein passes [source] | MF skid, ~400 m² [mock] | **~10 h**: 240 m³ at 60 L/m²/h [mock] | Protein recovery, clarity | Small yield loss; **MF membranes are consumed** (to add to the BOM) |
| 8 | Ultrafiltration / diafiltration | 10 kDa membranes keep the protein and push water, salts and sugar through; then washing with 5 volumes of water [source] | UF/DF skid, ~1,200 m² [mock] | **~15 h**: ~450 m³ of permeate at 25 L/m²/h [mock] | Purity, concentration (~25 % solids [estimate]) | **Membrane sets are consumed** (1 per ~100 batches [mock]) |
| 9 | Spray drying | Concentrate atomised into hot air; ~38 t of water evaporates; powder at 95 % dry matter [source] | Spray dryer, 2,000 kg water/h [mock] | **~19 h** [estimate] | Moisture, solubility | The busiest downstream step, ~38 % used at full fermenter output |
| 10 | Packaging | Powder filled into 25 kg multiwall bags | Bagging line, 300 bags/h [mock] | **~2 h**, alongside drying | Weight, labelling, metal detection | Consumes bags (545 per batch) |
| 10b | Downstream clean-in-place | Filter press, membranes and dryer cleaned between batches | All downstream | **~3 h** [mock] | Cleaning verified | Consumes cleaning chemicals |
| 11 | QA test and release | Lot held until microbiology (e.g. Salmonella) and specs pass | QC lab, warehouse | ~7 days [mock] | Certificate of analysis | Stock is **not available** until released |

### Downstream capacity check

At full fermenter output (3 fermenters × 144 h, 96 % uptime) a harvested batch arrives
about every **50 hours**. Each downstream step only has to finish one batch in that window:

| Step | Hours per batch | Share of the 50 h window |
|---|---|---|
| Filter press | 15 | 30 % |
| Microfiltration | 10 | 20 % |
| Ultrafiltration / diafiltration | 15 | 30 % |
| Spray drying | 19 | **38 %** (busiest) |
| Bagging | 2 | 4 % |

Run one after another, a batch spends **~62 h (2.6 days)** in downstream including cleaning,
but the steps overlap across batches, so downstream keeps up and **the fermenters stay the
constraint**. If titre rose or a fourth fermenter were added, the dryer would tighten first.
Equipment sizes are mock; with real fluxes this check is the first thing to redo.

## 4. Bill of materials

### By phase, per batch (one fermenter: 240 m³ working volume → 12,000 kg BLG → 13,636 kg powder)

| Phase | Input | Per batch | Basis | In the model's BOM today? |
|---|---|---|---|---|
| Fermentation | Glucose (carbon source) | 59,791 kg | yield 0.223 g/g [source] | ✅ |
| | Ammonia (nitrogen + pH control) | 1,680 kg | 7 g/L [source] | ✅ |
| | Ammonium sulfate | 336 kg | 1.4 g/L [source] | ✅ |
| | Potassium phosphate | 480 kg | 2.0 g/L [source] | ✅ |
| | Magnesium sulfate | 72 kg | 0.3 g/L [source] | ✅ |
| | Calcium chloride | 96 kg | 0.4 g/L [source] | ✅ |
| | Corn steep liquor (nutrient) | ~2,400 kg | 1 % w/w [source] | ❌ to add |
| | Corn oil (antifoam) | ~220 kg (240 L) | 0.1 % v/v [source] | ❌ to add |
| | Tween 80 (surfactant) | 48 kg | 0.2 g/L [source] | ❌ to add |
| | Sulfur dioxide (sulfur source) | 144 kg | 0.6 g/L [source] | ❌ to add |
| Turnaround | Caustic soda (NaOH) for cleaning | 300 kg | 1 %, 100 L/m³ of reactor [source] | ❌ to add |
| | Nitric acid (cleaning, every 3rd batch) | ~100 kg (average) | 1 % [source] | ❌ to add |
| Downstream | Diafiltration water | ~260 m³ | 5 volumes [source] × ~52 m³ retentate [estimate] | ❌ to add |
| | UF/DF membrane set | 0.01 set | 1 per 100 batches [mock] | ✅ |
| Packaging | 25 kg multiwall bags | 545 | 25 kg per bag [source] | ✅ |

### Utilities, per batch

| Utility | Per batch | Per kg powder | Basis | Status |
|---|---|---|---|---|
| Electricity, fermentation (air compressor, agitator, chiller) | ~85,000 kWh | ~6.2 kWh | Humbird Table 21, shared over 9 reactors × 144 h | [estimate] |
| Electricity, microfiltration | ~480 kWh | 0.04 kWh | 2 kWh/m³ [source] | [estimate] |
| Electricity, ultrafiltration / diafiltration | ~9,800 kWh | 0.7 kWh | 19.7 kWh/m³ [source] | [estimate] |
| Heat, spray dryer | ~187 GJ | ~14 MJ | 4.9 GJ per t water evaporated [source] × 38 t | [estimate] |
| Steam, sterilise-in-place | ~15 t | ~1.1 kg | 50 kg/m³ | [mock] |
| Process water (medium, cleaning, diafiltration) | ~530 m³ | ~39 L | 240 + 30 + 260 m³ | [estimate] |

### Rolled up, per kg of powder
**4.38 kg glucose**, 0.12 kg ammonia, 0.04 bags (≈ 1 bag per 25 kg), about 0.18 kg corn
steep liquor, 0.016 kg antifoam, 7.0 kWh electricity, about 14 MJ dryer heat and 39 L of
water. This is the "recipe" a buyer plans against.

## 5. Timeline of one batch

```mermaid
gantt
    title One batch, from vial to released powder (example: fermenter inoculated Mon 4 Jan 2027)
    dateFormat YYYY-MM-DDTHH:mm
    axisFormat %d %b
    section Upstream
    Lab inoculum (2-3 d)         :a1, 2026-12-25, 3d
    Seed 0.3 m3                  :a2, 2026-12-28, 2d
    Seed 3 m3                    :a3, after a2, 2d
    Seed 30 m3                   :a4, after a3, 2d
    section Fermenter
    Main fermentation (120 h)    :crit, f1, 2027-01-04, 5d
    Turnaround (24 h)            :f2, after f1, 1d
    section Downstream
    Filter press (15 h)          :d1, 2027-01-09T00:00, 15h
    Microfiltration (10 h)       :d2, after d1, 10h
    UF / DF (15 h)               :d3, after d2, 15h
    Spray dry + bag (19 h)       :d4, after d3, 19h
    Downstream clean (3 h)       :d5, after d4, 3h
    QA hold and release (~7 d)   :d6, after d4, 7d
```

| Milestone | Days from inoculation | Note |
|---|---|---|
| Start lab inoculum | about −10 | the true start of a batch |
| Inoculate the main fermenter | 0 | |
| Harvest | 5 | |
| Fermenter free for the next batch | 6 | 144 h cycle |
| Powder bagged | ~7.4 | downstream ~2.6 days |
| **Powder released (available to ship)** | **~15** | |

So a batch takes about **25 days from vial to released powder**, but it occupies the
**fermenter for only 6**. With three fermenters staggered, the plant starts a batch roughly
every two days, about 3.4 batches a week at 96 % uptime [source: uptime, cycle;
`powder_capacity_per_week` ≈ 45.8 t/week].

## 6. What this means for planning and the dashboard

- **Lead times:** the engine plans fermentation as 1 week and powder (downstream + release) as
  1 week, so about 2 weeks from fermenter start to available stock. That matches the ~15
  days above. But the **seed train starts ~10 days before the fermenter**, so the decision
  to make a batch is really taken about **3–4 weeks before the powder is needed**. That is
  the natural **planning time fence**.
- **The constraint is the fermenters** (144 h each per batch). Downstream and the dryer have
  spare capacity at the assumed rates (ADR 0006). Capacity KPIs belong on the fermenters.
- **Whole batches only:** a batch is 12 t of BLG (13.6 t of powder). Production is planned
  in multiples, which is why finished stock saw-tooths.
- **Yield and failure risk sit in fermentation:** titre, yield on sugar and contamination
  decide how much powder a batch gives. A lost batch costs its glucose and nutrients
  (~$30k of materials [estimate]) plus 6 days of fermenter time. Batch outcomes belong on the
  Production page.
- **Released vs on hand:** powder in QA hold is on hand but not available. Planning and
  available-to-promise should use **released** stock.
- **What buyers plan:** glucose dominates spend (~4.4 kg per kg of powder, priced off corn);
  nutrients, antifoam, cleaning chemicals and utilities follow per batch. Today's BOM
  covers glucose, ammonia, the four salts, bags and membranes. Corn steep liquor, antifoam,
  Tween 80, SO₂, cleaning chemicals, water and energy are on the to-do list.

## 7. Sources and gaps

Sources: `knowledge/notes/behm-2022-rblg-lca.md`, `humbird-2011-nrel-biochemical-design.md`,
`process-timing-and-utilities-sources.md`; topics `precision-fermentation-process.md` and
`tff-scale-up.md`. Not published for this product: downstream flux and equipment sizes, dryer
capacity, QA release time and sterilisation steam. These are estimates or mocks above and
open items in `knowledge/backlog.md`.
