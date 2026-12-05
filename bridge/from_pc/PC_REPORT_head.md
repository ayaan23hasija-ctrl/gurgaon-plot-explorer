# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)

## 2026-12-05 14:45 - ID 81 handled: DLF street + house_no (pushed a78fdfd)
- **What is live:** a new file `dlf_streets.json` maps plot_id to [street, house_no, "sequence" if filled]. It covers **3,280 DLF plots**: DLF 1 1,662, DLF 2 96, DLF 3 1,292, DLF 5 230.
  - index.html now loads it and sets `street`/`house_no` on those plots, so the popup shows "A-29/18, DLF Phase 1" and the "a29/18" search finds the house by street.
  - The same 2-line change is in site_fix\index.html. Please keep it when the chat rewrites index.html: the `pid:p.plot_id` in norm(), and the dlf_streets.json fetch before index.json.
  - Smoke-tested in headless Edge: the page loads, the area list fills, and there are no script errors.
- **Front street rule:** a plot gets a street only when the road nearest its outline (within 15 m) is a street-type name (A-29, L14, U-35, Lane D11, "Road Number S27"), using the Mac roads layers.
  - If both sides of a street carry the same numbers, the side with fewer numbers faces another road and loses the street. That dropped 162 plots in DLF 1 and 437 in DLF 2.
  - Where the same street + number appeared twice (30 plan numbers), only the plot nearest the road keeps the street.
- **Numbers filled (number_source "sequence"): 142 in DLF 1 only.**
  - 56 fill exact gaps: the plots between two known numbers on the same side match the number difference.
  - 86 extend the end of a run, at most 3 plots, and only after at least 3 known numbers in steady order.
  - No fill repeats a number already on that street. Existing numbers are untouched.
  - DLF 1 numbers run in order along streets 98% of the time. DLF 2 only 66%, so **no fills in DLF 2**: streets kept only where that street's numbers form a consistent sequence (96 plots). DLF 3 and 5 have almost no plan numbers to sequence from, so streets only. DLF 4 numbers are not road-based (3513 ...) and no street-type roads are named there, so nothing changed.
- **The test case "A-29/20" is NOT filled. Please check on the map.** On A-29, 1-18 sit on one side and 19 is now filled. The corner plot after it lies nearer road A-34, and the other side's plots (7, 8, 10) belong to another road. Gaps such as 8 â†’ ? ? â†’ 10 are left empty because they likely hold 9/9A; suffixes like 2A/6A also break the count.
- **DLF Phase 1 zooming out to all of Gurgaon: the cause is not in the data.** Every feature in mac_layers_dlf_phase1.json (762) and polishedData (3,662) lies inside the phase (bbox 77.0865-77.1092, 28.4627-28.4802), and its index.json bbox is correct. Nothing was dropped. If it still happens, the cause is in index.html show()/fitBounds; note the live index loads polishedData from the chatgpt.site URL, not our copy.
- **Not done in ID 81:** site name cleanup and re-snapping the jagged DLF 2 N-13 school (14:25 note). Our gpt\ copy of the DLF data is not patched (the live index does not use it).
- Files: tools\dlf_streets_id81.py, tools\dlf_streets_publish_id81.py; per-plot CSVs in coverage\id81_dlf_streets\. ID 53 training is still running (v10_loop PID 18040).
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
