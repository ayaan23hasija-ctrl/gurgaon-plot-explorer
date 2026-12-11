# ID 110 step 2 - sequence v3 (runs + row ends)

Leave-out test: checked areas, contiguous runs of 1-4 plots (row order) hidden = 2,152 real numbers (~10%), seed 0.

## (i) RUNS k=2..6
- Test N 796; exact 796 = 100.0%. Gate >= 95% on >= 1,000 -> FAIL.
- Top failure patterns: none
- Examples (slug, block, predicted, truth): none
- Candidates on unchecked/draft/GMDA-draft: 23; top: saraswati_vihar 9, uppal_southend 6, south_city_2 4, p1_hsvp_sector_6_demarcation_plan_of_sector 2, flora_avenue_88a 2

## (ii) ROW ENDS <= 2
- Test N 57; exact 51 = 89.5%. Gate >= 95% on >= 1,000 -> FAIL.
- Top failure patterns: off by 1 (6)
- Examples (slug, block, predicted, truth): sector_15_i S15-B006 144 vs 145; sector_39 S39-B034 583 vs 584; sector_39 S39-B034 582 vs 583; sector_42_checked S42-B008 210 vs 209; sector_42_checked S42-B008 211 vs 210; sector_21_checked B007 1579 vs 1580
- Candidates on unchecked/draft/GMDA-draft: 1,412; top: p1_hsvp_sector_revd_demarcation_plan_of_res 178, sector_7 177, sector_9 165, sector_47 133, sector_52 123, sushant_lok_2 119, sector_14 115, sector_10 96

Applied: 0 (dry run; conflicts skipped 0) - 
Real numbered excl. rough fill: 50,140 / 81,631 = 61.42% -> 50,140 = 61.42%. All plots incl. rough fill: 39.55% -> 39.55%.
