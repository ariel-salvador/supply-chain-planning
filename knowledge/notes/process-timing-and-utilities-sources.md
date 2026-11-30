# Process timing, consumables and utilities: sources found (2026-11-30)

Research for the production process guide (`docs/process/production-process-guide.md`).
Several values below have no published source for an rBLG-type plant; those are estimates
or mocks, and say so.

- **Retrieved:** 2026-11-30
- **reviewed:** false

## Sources and key facts (paraphrased)

1. **Humbird et al. 2011, NREL/TP-5100-47764** (already noted in
   `humbird-2011-nrel-biochemical-design.md`). Production medium beyond the nutrients in the
   BOM: corn steep liquor 1 % w/w, corn oil 0.1 % v/v (antifoam), Tween 80 0.2 g/L, SO₂
   about 0.6 g/L (Table 20, p. 39). Enzyme-area electricity: air compressor 1,408 kW,
   agitators 2,326 kW, chiller share 1,587 kW for 9 production reactors with their seed
   trains (Table 21, p. 40). NH₃ is fed stoichiometrically and also serves as the base that
   holds pH. Ids: `corn_steep_liquor_conc`, `corn_oil_antifoam_conc`, `tween80_conc`,
   `so2_conc`, `humbird_area400_*_kw`.
2. **Behm et al. 2022** (already noted in `behm-2022-rblg-lca.md`, §2.4). After each batch
   the fermenter is cleaned with 1 % NaOH at 75 °C, 100 L per m³ of reactor, then a hot-water
   rinse; a 1 % nitric-acid wash every third batch. Ids: `cip_naoh_conc`,
   `cip_volume_per_reactor_m3`, `cip_acid_every_batches`.
3. **US patent 11274122**, separation of *T. reesei* enzymes by filter press and tangential
   (cross-flow) filtration on a ceramic membrane. The filter-press filtrate should go to
   microfiltration within at most 30 h, preferably 24 h, before autolysis degrades it; the
   separation works less well above about 40 °C (description). Id: `filter_press_to_mf_max_h`
   (low confidence: one patent).
   URL: https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11274122
4. **T. reesei cellulase patent examples (search, 2026-11-30)**: lab inoculum stages of
   48–72 h (spore soak, then shake flask) before the fermenter; production runs of 5–7 days.
   No standard protocol. Id: `seed_lab_stage_time` (estimate).
5. **Spray drying of protein concentrates (secondary reference)**: protein isolates are
   commonly dried from about 25 % solids because viscosity limits higher concentration; dryer
   output depends on feed solids. Id: `spray_feed_solids` (estimate). No production dryer
   rate for rBLG is published, so the dryer capacity is a mock (`mock_dryer_evaporation_kg_h`).
6. **Hold-and-release testing**: FDA's Salmonella testing guidance and the US dairy
   hygienic-separation framework describe finished-product hold and test programs, but give
   no duration. The 7-day release is a mock (`mock_qa_release_days`).
   URLs: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-testing-salmonella-species-human-foods-and-direct-human-contact-animal-foods ;
   https://www.dairy.org/getmedia/6f3c70cb-9a43-41e1-b040-222801ddc579/Hygienic-Separation-Final-10212022.pdf
7. **Steam for sterilisation in place (SIP)**: no published kg-per-m³ figure found; a review
   notes continuous medium sterilisation uses 60–80 % less steam than batch. Mock:
   `mock_sip_steam_kg_per_m3`.
8. **Checked and not used**: a techno-economic analysis of recombinant β-glucosidase in
   *E. coli* (Biotechnology for Biofuels 2018, doi 10.1186/s13068-018-1077-0). Its
   downstream is intracellular (cell disruption), unlike our secreted product.

## Open questions
- DSP flux, membrane area and dryer size for a real capacity check (backlog P1).
- A sourced QA release time for food protein ingredients or enzymes.
- Steam and cooling-water balances (could be estimated from heat balances).
