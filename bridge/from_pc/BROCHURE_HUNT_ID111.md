# ID 111 step 2 - brochure hunt for group C (11 Dec 2026, ~14:40 IST)

Sources searched (only these): realbetter.com (planner-map sitemap: 75 Gurgaon maps), orionrealtors.com (gurgaon-sector-maps.php: all map files),
HRERA Gurugram project pages (haryanarera.gov.in, public "project preview" uploaded documents), GMDA OneMap (layers 31/34).
No Google, no Microsoft data, no logins, no paid downloads. Files: `data\brochures_id111\<slug>\` with SOURCE.txt (URL, date, source) per slug.
Scripts: tools\brochure_hunt_id111.py (HRERA download), tools\brochure_check_id111.py (text + previews in coverage\id111\previews).

Note on the lead's list: Palam Vihar, Anant Raj Estate and Sushant Lok 3 are NOT group C. We already hold a brochure for each
(orion palam-vihar-map.pdf, realbetter anant-raj-estate.jpg, realbetter + orion Sushant Lok 3). They are group A (typing work).
Realbetter: all 75 Gurgaon maps on the site are already in the bundle, so nothing new. Orion: nothing new for any group-C slug.
GMDA: the public REST layers hold vectors only (hasAttachments = false), so there are no layout images.

| slug | missing | result | best file | notes |
|---|---|---|---|---|
| p1_licence_199_of_2008_s106_s109 | 841 | already held (HRERA 199/2008 Alura, bundle) | coverage\pc_bundle_4dec\brochures\199_OF_2008__3683_ALURA__IN_CASE_OF_PLOTTED.pdf | was C only because of name matching; now A |
| esencia_sector_67 | 461 | **found without readable plot numbers** | data\brochures_id111\esencia_sector_67\RERA_GRG_754_2020_12_..._LATEST_LAYOUT_PLAN.pdf | HRERA RERA-GRG-754-2020; low-res blue scan, numbers too faint (NO_NUMBERS.txt) |
| p1_licence_65_of_2009_s71 | 332 | **found, with plot numbers** | data\brochures_id111\p1_licence_65_of_2009_s71\RERA_GRG_2067_2025_9_..._LATEST_LAYOUT_PLAN.pdf | HRERA Good Earth 71 (RERA-GRG-2067-2025) + One Good Earth (960-2021), Sector 71. Every plot numbered (pink). Match to licence 65/2009 by sector only: check the plot count |
| gmda_fill_sector_82 | 314 | not found | - | HRERA S82 projects are commercial / group housing; no plotted layout |
| oyster_greens_102a | 228 | **found, with plot numbers** | data\brochures_id111\oyster_greens_102a\RERA_GRG_894_2021_5_..._LATEST_LAYOUT_PLAN.pdf | HRERA RERA-GRG-894-2021 + 1264-2023 (DDJAY). Every plot numbered (circled) |
| p1_licence_113_of_2008_and_71_of_2010_s81_s | 301 | already held (HRERA 113/2008, bundle) | coverage\pc_bundle_4dec\brochures\113_OF_2008__833_MARKET_WALK__FOLDER-_C11-ROAD_LAYOUT_PLAN.pdf | Market Walk / Town Square plans are commercial. Plot numbers unlikely |
| p1_hsvp_sector_revd_demarcation_plan_of_res (Pataudi) | 297 | already held (realbetter pataudi-sector-1) | coverage\pc_bundle_4dec\brochures\realbetter_pataudi-sector-1.jpg | was C only because of name matching; now A |
| gmda_fill_sector_49 | 192 | not found | - | no plotted HRERA project in S49 |
| p1_hsvp_sector_3_part_layout_cum_dem_plan_o | 167 | not found | - | HSVP sector: not on HRERA/realbetter/orion |
| jms_ddjay_95 | 154 | **found, with plot numbers** | data\brochures_id111\jms_ddjay_95\RERA_GRG_1552_2024_10_..._LATEST_LAYOUT_PLAN.pdf | HRERA JMS Premier Floors (1552-2024) + Premier Floors II (1714-2024). Every plot numbered (circled, A-series too) |
| pearl_95 | 136 | **found, row-end numbers + plot table** | data\brochures_id111\pearl_95\RERA_GRG_1481_2023_5_..._LATEST_LAYOUT_PLAN.pdf | HRERA RERA-GRG-1481-2023. Row ends are printed plus a "1 TO 7 ... 203 TO 217" table, so a typist can fill whole rows. Plan has 217 plots; the site has 178 |
| p1_hsvp_sector_6_demarcation_plan_of_sector | 91 | not found | - | HSVP sector |
| rof_insignia_93 | 77 | **found, with plot numbers** | data\brochures_id111\rof_insignia_93\RERA_GRG_1253_2022_4_..._LATEST_LAYOUT_PLAN.pdf | HRERA RERA-GRG-1253-2022 (DDJAY). Every plot numbered (A-/B-/C-xx) |
| p1_hsvp_sector_50_layout_cum_demarcation_pl | 66 | not found | - | HSVP sector |
| p1_hsvp_sector_57_* (Part I / Part II) | 117 | already held (realbetter sector-57) | coverage\pc_bundle_4dec\brochures\realbetter_sector-57.jpg | was C only because of name matching; now A |
| p1_licence_88_of_2010_s73 | 50 | not found | - | S73 HRERA projects are group housing / commercial |

**Found: 6 of 12 HRERA-searchable group-C slugs.** 5 have readable plot numbers (S71 Good Earth, Oyster Greens, JMS Premier Floors, The Pearl (row ends), ROF Insignia), and 1 has no readable numbers (Esencia).
These 5 cover 927 missing numbers. Not found: S82, S49, S3, S6, S50, S73 (the HSVP sectors are not on HRERA).
After the hunt, group C (no brochure) = 1,774 missing (was 2,701 after the name fixes, 4,257 at the first count).
