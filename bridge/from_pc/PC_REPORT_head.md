# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)

## 2026-12-05 14:30 - ID 80 started; ID 79b part done; index.html 14:20 and 14:25 pushed (ea3001d, ef671ce, cb0b208)
- **index.html:** the chat's 14:20 version (one shared canvas, click fix) and its 14:25 version (neat site outlines) are both pushed unchanged; each matched site_fix\index.html.
- **ID 80 downloads: nothing new to download.** realbetter's sitemap lists exactly 75 Gurgaon maps. All 75 are already in coverage\pc_bundle_4dec\brochures, and each one is byte-identical in size to the full-size imagekit file (checked with a HEAD request per file). The list is in coverage\realbetter_5dec\gurgaon_maps.csv and the comparison in compare.csv.
- **ID 80 house numbers, Palam Vihar: 628 of 5,292 plots now numbered (live).**
  - Source: the orion palam-vihar-map.pdf. The PC now has an OCR engine: RapidOCR in a separate venv_ocr, so the training venv is untouched.
  - What the map shows: it prints only the first and last number of each plot row. OCR found 1,437 such labels.
  - Rule: a row is numbered only when the labels at its two ends differ by exactly (plots in the row - 1). Rows where two candidates claim the same numbers are dropped (23 rows).
  - A visual check against the brochure matched every row I could read, direction included (coverage\id80_numbers\check_pv_a.png).
  - Each filled plot carries "ns":"brochure OCR". The remaining 4,664 have no readable or consistent end labels. Unchecked plots stay red.
  - Tools: tools\ocr_labels_id80.py, number_rows_id80.py, patch_numbers_id80.py. Backup: ready_v2\palam_vihar_likely\*_website_pre_id80.geojson.
- **The other slugs are not done yet.** The OCR needs each brochure registered to the plots first. Today only Palam Vihar, Pataudi, S47 and S57 have that. The next step is to register uppal-southend, sector-52, mayfield-garden, vatika-2/4 and sector-51 (cov_id60 config needs legend boxes), and the same for the new-colony maps.

| slug | downloaded | numbers filled | built |
|---|---|---|---|
| Palam Vihar (orion) | had it | 628 / 5,292 | already built |
| uppal-southend, sector-52, mayfield-garden, vatika-2, vatika-4, sector-51 | had them | not yet | already built |
| vatika-1/3/5, sushant-lok-2/3/4, emerald-floors, dlf-alameda, raheja, vipul-world, anant-raj-estate, bptp-amstoria, saraswati-vihar, sector-29/7/34, udyog-vihar, south-city-2, dharuhera, manesar, sohna-masterplan | had them | - | not yet |

- **ID 79b doubled outlines (Greenwood / S45): fixed.** sector_45_checked held 373 exact copies of Jatin's Greenwood plots: same area, about 1 m apart, 93% overlap, from blocks P74_2010 = the Greenwood licence. They were removed from S45 under the ID 71 rule that Greenwood wins. The rows are logged in OVERLAP_RESOLVED.csv; backup: coverage\sector_45_checked_before_id79.json.
- **Other doubles still on the site. Please decide.** Neither rule decides these, because both copies come from checked or covered packs:
  - Sector 21 vs Sector 22: both checked, 1,002 plots.
  - Mayfield vs Nirvana: 791 plots.
  - Mayfield vs Sector 51: 673 plots.
  - Nirvana vs Rosewood: 194 plots.
  - Rosewood vs Uppal: 71 plots.
  - Vatika 2 vs Vatika 4: 49 plots.
  - Diagnostic tool: tools\diag_overlaps_id79.py.
- **Still open:** ID 79a (per-plot front_road_width_m and facing, wrong width_m on inner roads; sector_45 plots carry w = 41-42 m) and ID 79c. ID 81 (DLF street + house_no) is next.
- ID 53 training is still running (v10_loop PID 18040).

## 2026-12-05 13:55 - ID 76-78 handled (pushed: d691268, 83fdb8a, 3ddf659, b5eda2a, a0fff84, 031eb95)
- **ID 77/78 index.html:** the chat's versions are pushed (13:35, 13:44 and 13:49 copies; each matched site_fix\index.html).
- **ID 78 outlines:** boundaries.json now has **47 of 88 areas** (was 18). Methods: GMDA licence parcels for 21 areas (18 kept from ID 67, plus DLF 4, Nirvana and South City I at 91-94% of plots inside). OSM named polygons for 9: Sushant Lok I (the union of the 4 relations, 99% of plots inside), DLF Phase 2, Malibu Town, Sector 4, 5, 9, 9A, 14 and 40. Sector faces from OSM main roads for 17 sectors (10, 10A, 15 I/II, 17, 18 Ind, 22, 23, 27, 31-32A, 32-33-34, 38, 44, 45, 46, 52, 57).
  - Acceptance rule: at least 85-90% of the area's plots must sit inside the outline, and the plots must fill a plausible share of it. No hulls are drawn.
  - **No outline (41):** DLF Phase 1 and 3 (licence parcels hold only 72-79% of plots and no OSM polygon matches), DLF 5, Pace City 1/2, Uppal, Vatika 4, Sector 9-type HSVP sectors whose main-road face spans several sectors (12A, 21, 23A, 28, 39, 42, 43, 47, 51, 55-56, 6, 7 Ext), Pataudi, the licence drafts 107/2010, 113/2008, 199/2005 and 8-18/2000, and all small HSVP pockets. Full table: coverage\ID78_BOUNDARIES.md (also in bridge\from_pc).
- **ID 78 site snapping:** the 3,697 site polygons in our files were processed by tools\snap_sites_id78.py.
  - 198 were snapped to their road-bounded block: the site covered more than 60% of a closed face and no plot was inside it.
  - 974 were straightened to their minimum rectangle (area/rectangle above 0.85).
  - 1,678 were kept as they are and 847 tiny booths (under 20 m2) were skipped.
  - Each site carries "snap". Plots were not touched. The ChatGPT-hosted DLF/SL1/SC1 data was not edited.
- **ID 76 ChatGPT site:** the exact copy (index.html, all 13 data files, apartments\integration.js, candidates-29.js, boundaries.geojson, societies.json, sector9a-final.js) is now live at **site_repo\gpt\index.html** (GitHub Pages path /gpt/).
  - **I did NOT replace index.html with it:** IDs 77/78 make the chat's index.html the live page, so swapping it would undo them. To make the copy the main page: git mv index.html classic.html; copy gpt\* to the repo root.
  - 70 of our areas (59,703 plots: checked, READY packs and drafts) were added in its own data-*Data.js format. They appear in its area dropdown, load on demand so the page stays fast, and are coloured red for red=1, otherwise by type.
  - Search now accepts "sector 52 12", "dlf 1 c-12", "sl1 A-1082" etc. (Enter): it switches the area, then runs the site's own plot search.
  - Tested in headless Edge: no script errors, and the lazy load and search work.
  - Not done yet: B3 (the north pocket = South City I, see ID 75), B4 (GMDA drafts for every other colony), and roads, sites and road names in the gpt copy.
- ID 53 training is still running: r03 fold S27_28, epoch 30/60.
## 2026-12-05 13:15 - ID 70-75 handled (all pushed: 6198e11, 60c70a7, 248b107)
- **ID 75 Greenwood "missing" north pocket: NOT built as new plots. Please decide.** That pocket is the **South City I** part of GMDA licence **45 OF 2000, Sector 40** (pockets K/M/N/O/P/Q: F 403, C 217, E 120, D 59 = 799 GMDA plots). The brochure even prints "SOUTH CITY" across it. The live site already shows ~802 checked South City I plots there (data-sc1Data.js, the checked colony). Copying them into Greenwood would put the same houses in two areas and break the ID 69 rule, so I added nothing and did not email Jatin. The draft Sector 40 also held 820 copies of these plots; they are now removed (South City I wins). If you still want the pocket under the Greenwood name or sent to Jatin, say so and I will do it. The white 1K/14M blocks stay in Sector 40 (1,265 plots left).
- **ID 71 Greenwood (Jatin):** published as checked: 821 plots (red 0, all numbered) + his roads and sites + road areas from the Mac pack. It replaces the 445-plot draft. Gold: gold_v10\GOLD_INDEX_v11.md = v10 + Greenwood (no EXCLUDE). v10_build "GWC" gives 59 blocks, 797 plots, median shift 0.97 m. blocks_GWC.pkl is in v10\data, so the next ID 53 run (r04) trains with v11 automatically. The current run r03 keeps v10. Backup: v10_build_backup_id71.py.
- **ID 72 Sector 9A:** from sector9a-final.js: 21 group-housing outlines (apartments), 201 roads and 75 sites (categories kept, names = labels) are in sector_9a_layers.json. The checked plots are unchanged.
- **ID 73 Mac READY packs:** all 35 downloaded and valid (Mayfield parts joined).
  - Plots + all layers replaced the site file for 19 unchecked areas: Mayfield, Nirvana, Pace 1/2, Rosewood, S10, 10A, 12A, 14, 15 I/II, 23A, 31-32A, 32-33-34, 38, 39, 40, 43, 44, 47.
  - Checked or old-site areas got layers only (roads, road areas, sites, apartments) as extra files, with their checked plots untouched: DLF 1-5, Malibu, S4, S17, S21, S22, S23, S27-28 (attached to Sector 27), S42.
  - Greenwood: Jatin's plots win over the Mac pack.
  - **index.html change (also made in site_fix\index.html):** index.json entries with "extra":1 add their layers to an existing area, so a re-copy of site_fix keeps it.
  - After the overlap resolver re-ran (now also checking the live South City I data): 2,502 more duplicates removed, no ov flags.
- **ID 70:**
