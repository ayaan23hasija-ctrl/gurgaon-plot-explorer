NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them? (details in bridge\from_pc\STATUS_3.md)
NEEDS YOU: no model so far beats "no move" on within 1 m (30% before the model, 23-25% after), so I am not re-running placement on the site. Reply "re-run anyway" to change that.
## 2026-12-05 15:55 - ID 83/84: STATUS_3.md live (88e0e94); standing orders wired in; promotion rule in the trainer
- **STATUS_3.md** is in bridge\from_pc with the 3 sections (TRAINING / ACCURACY / GITHUB) and is pushed. It will be overwritten and pushed every run. Numbers come from tools\status3_id83.py, which writes coverage\status3_numbers.json.
- **pc_next_check.ps1:** every run now appends PC_STANDING_ORDERS.md to the claude prompt, plus step 8 (check training, write STATUS_3, push). Backup: pc_next_check_backup_id83.ps1. A parse check passed.
- **v10_train.py:** every round now trains and saves its final model. It is promoted only by the standing rule: lower block-weighted median, within 1 m equal or higher, and no colony worse by more than 0.3 m, compared on the colonies both rounds share. The log is models_v10\promotion_log.txt. Backup: v10_train_backup_id83.py. The change takes effect from r04; r03 (already running) keeps the old rule.
- **Training:** PID 18040 / 21092, r03 fold 9/15 (dlf_phase2, epoch 47/60), ETA about 17:45. Greenwood and Rosewood join in r04.
  - Leave-one-colony-out results so far: r01 median 1.67 m, within 1 m 22.8%; r02 1.63 m, 24.5%.
  - r03 partial (9 colonies) is worse than r02 on the same colonies: 1.48 m vs 1.36 m.
  - Before the model, the same blocks score 1.82 m and 30.2% within 1 m.
- The PC_NEXT.md header says ID 84, but the file has no ID 84 section; it ends inside ID 83 item 5 ("...inside Nirvana's"). I treated 84 as the ID 83 urgent block. If 84 was meant to be a separate job, please re-send it.
- Still open: ID 80 (register the other realbetter maps), ID 79a (front road width), ID 81 site-name cleanup / N-13 school, ID 76 B4 (GMDA drafts).
# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)
## 2026-12-05 15:35 - ID 82 done: Rosewood City (Jatin) is live as CHECKED (pushed 8c3c013)
- **What is live:** rosewood_city_full.json now holds Jatin's **1,361 plots**: all red=0, and 1,274 carry chk=1 (fixed=1). It also has his 157 roads and 47 sites, plus 134 road areas from the Mac pack (Jatin's file has none; there are no apartments in either). It replaces the 1,242-plot Mac draft, whose backup is coverage\rosewood_city_full_before_id82.json. index.json now says status "checked". The /gpt/ copy was rebuilt too.
- **The 2 red plots were NOT published.** Both are stacked duplicate copies that Jatin marked "delete": P96_1998-B211 (copy of g33782) and B212 (copy of g33792). Both lack a plot number.
- **House numbers: 11 of 341 empty filled, 330 still empty in 32 blocks.**
  - Fills: 8 from Jatin's own map-read numbers (map_no_suggest, "ns":"map label (Jatin file)") and 3 by row sequence ("ns":"sequence"). No fill reuses a number in its block.
  - Most empty: B018 26, B061 20, B100 20, B057 19, B092 18, B034 18, B059 15, B095 15, B014 14, B032 14.
  - Jatin's audit already read the georeferenced rosewood map and found numbers for only 8 of these plots, so the plan does not print them. A fresh OCR pass would not add much.
  - List: coverage\id82_rosewood\rosewood_unnumbered.csv.
- **Site names cleaned:** OCR junk such as "COMMU COMMERCIAL ( OMMUNITY..." is replaced with plain names: Senior Secondary School, Primary School, Nursery School, Creche, Nursing Home, Commercial Complex x2, Park, Green Belt, Open Space.
- **Overlaps, with Rosewood (checked) winning:** Nirvana lost 207 duplicate plots, Uppal 178, Mayfield 5.
  - **Please check:** the same resolver run also removed **667 Mayfield plots** that lie inside Nirvana's licence boundary. This is the ID 69 boundary rule; the Nirvana boundary was added in ID 78. This is the "Mayfield vs Nirvana 791" double I asked you about at 14:30.
  - To undo only that: restore mayfield_garden_full.json from a1607a6 (git checkout a1607a6 -- mayfield_garden_full.json).
  - All removals are logged in coverage\OVERLAP_RESOLVED.csv. 841 covered-vs-covered pairs are left that no rule decides.
- **Gold:** gold_v10\GOLD_INDEX_v12.md = v11 + Rosewood. Only fixed=1 plots count as gold; the 2 red duplicates are excluded. Note that Greenwood counted all plots, but for Rosewood nobody said that fixed=0 is accepted.
  - v10_build "RWC" gives 77 blocks, 1,169 plots, median shift 0.67 m, 93.5% within 2 m. blocks_RWC.pkl is in v10\data, so the next ID 53 round trains with it automatically.
  - Backup: v10_build_backup_id82.py.
- **QGIS label style:** noted for every future pack (yellow bold numbers with a black halo). No pack was sent in this ID.
- **Also pushed:** the chat's 15:02 index.html (apartments blue #2f7bff); it matches site_fix and keeps dlf_streets.
- ID 53 training is still running (v10_loop PID 18040). Still open: ID 80 (register the other realbetter maps), ID 79a (front road width), ID 81 (site-name cleanup for the other areas, DLF 2 N-13 school).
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
