## 2026-12-06 15:50 - backlog 85-B5: OSM roads with names + widths for 48 areas that had none (86e944f, live)
- 48 of the 49 areas with plots but no roads now have a roads layer: OSM centrelines (Overpass), cut to the stretch that runs among the area's plots. Each is an extra file <area>_roads_osm.json, listed in index.json; index.html was not changed. 4,042 road pieces, 200 with an OSM name, 1,270 with a measured width (the rest use the class default) (most inner roads in OSM have no name). Sector 70 (Lic 66/2011) failed: Overpass returned 502 on 4 tries. Next run tries again.
- Width = the gap between the plot rows on both sides (probes every 8 m, median); else a class default (residential 9, unclassified 12, tertiary 24, secondary 30, primary 45, trunk 60). Inner roads with a gap over 30 m (a park on one side) use the default. Field w_src says which. Median measured inner width is 10-12 m in most areas.
- Front road re-run on those areas: 31,093 more plots have width + facing (+ road name where OSM has one). 3,384 have no road within 20 m: mostly Pataudi 833, S58-63A 826 and Manesar 530, where the GMDA drafts sit off the OSM roads. Geometry and counts are the same in all 48 plot files (rollback: coverage\rollback_20261206_osmroads; index backup coverage\index_before_id85b5_1548.json). Live check: index.html, index.json and palam_vihar_roads_osm.json all return 200.
- Honest note: the class-default widths are not measured. A 9 m default on an unmeasured residential road is a guess.
- Training: r05 fold 8/17 S42, epoch 38/40, GPU 99%. ETA about 03:00 on 7 Dec. Next backlog: outlines (item 3), then GMDA drafts (item 4).
## 2026-12-06 14:50 - backlog 85-B1 (ID 79a): front road width / name / facing pushed (da30195); ID 88 marked handled
- ID 88 was finished at 14:30 (packs in to_jatin_6dec). .last_pc_id is now 88.
- **Front road per plot:** the road the plot's FRONT edge faces = the plot edge with the smallest gap to a road edge (centreline distance minus half the width, max 20 m). When two roads are within 3 m of each other, the narrower one wins, because rows back onto wide sector roads. Sets w (m), rn (road name, if it has a real name) and f (facing, e.g. "South-West"). 38 areas, 68,516 plots looked at: width set on 28,879; 3,647 face a road that has no width (facing only); 735 have no road within 20 m. The old w values changed on 10,243 plots. Greenwood plot 45 (B006) was 39.1 m, now 10 m. Most front widths are now 6-12 m (10 m on 9,407 plots).
- Only these fields changed. Geometry and counts are the same in all 27 files, checked against the rollback copies in coverage\rollback_20261206_roadw (tools\check_front_road_id85b1.py). Checked colonies only got the three popup fields; no plot moved. Live: greenwood_city.json serves the new values; index.html was not changed.
- Not covered: the 47 areas with no roads layer (Sector 45/52/51, Palam Vihar, Pataudi, all the GMDA-based colonies) keep their old w or none. They need OSM roads first (backlog item 5, next run).
- Training: r05 fold 7/17 S27_28, epoch 28/40, GPU 100%, ETA about 03:00 on 7 Dec. r06 (gold v13) is queued.## 2026-12-06 14:30 - ID 88: Jatin checking packs READY - Mayfield Garden + Sector 52 (to_jatin_6dec, LOAD TEST pass)
- **Files** (C:\plan2map_gpu\to_jatin_6dec): mayfieldgarden_1of3_pack.zip 7.99 MB + 2of3_esri 6.70 MB + 3of3_esri 6.49 MB; sector52_1of2_pack.zip 4.52 MB + 2of2_esri 6.79 MB. Format like Rosewood: <slug>_audit.gpkg (plots, blocks, roads, sites, apartments), <slug>.qgz, <slug>_map_on_satellite.jpg/.jgw/.prj (realbetter brochure), Esri z19 image (files, split into parts), README.txt, <slug>_TO_CHECK.txt.
- **Mayfield Garden:** 4,004 plots (228 red, 787 with no number), 299 blocks (74 with red plots), 557 roads, 248 sites, 11 OSM apartments (blue, unverified). The 667 plots removed inside Nirvana's licence are in a separate QUESTION layer, with their exact shapes from the git version before 15:10 (b5eda2a). All 667 matched.
- **Sector 52:** 2,609 plots (1,529 red, 1,128 with no number), 162 blocks (109 with red plots), 39 OSM roads, 5 OSM apartments. Only 1 site (commercial) is drawn: the brochure's schools, parks, shopping centre and college are not in the pack yet (noted in README).
- **Style:** plot numbers yellow bold with a black halo. Editing a plot sets fixed=1 and turns its block green (cached array_agg rule, so it stays fast with 4,000 plots). Red plots red, apartments blue.
- **LOAD TEST: pass.** Each colony's zips were unzipped into a temp folder and the .qgz opened with PyQGIS 3.44: every layer valid and non-empty, all paths relative, no macros. Check renders saved: coverage\id88_work\check_*.jpg.
- **Honest note:** the brochure overlays come from the 4 Dec v4 registration. They are about 5-10 m off in places (Mayfield crop near 158A-D), so they are good for numbers, counts and types, not for positions. README says so.
- Training: r05 is on fold S27_28, epoch 20/40, GPU 87%. Backlog ID 84/85-B (road widths first) starts next run.
## 2026-12-06 13:25 - ID 85A/87: Jatin's Sector 23A + Sector 10A LIVE as CHECKED (abadde6); training restarted; gold v13 queued
NEEDS YOU: the PC powered off at 04:22 (event 1074, SYSTEM via winlogon, 0x500ff - same as 5 Dec 03:30 and 21:29) and was off until 12:58. Set Power Options > power button = Do nothing; avoid Shut down from the lock screen.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
- **Training:** v10_loop restarted 13:15 (PID 2004, AboveNormal); r05 resumed at fold S23 epoch 9, GPU up to 99%. r05 ETA about 03:00 on 7 Dec.
- **Sector 23A** (Jatin 5 Dec 15:49): 1,107 plots, all numbered, 1,100 checked + 7 red (number checks: 4594 used 3x; map prints 901A x2, 1120A, 1096A). Roads 112, sites 45 (2 commercial), road areas 110 kept from the Mac pack. The old 4 Dec draft had 1,110 plots.
- **Sector 10A** (Jatin 5 Dec 17:39): 2,155 plots, all numbered, 1,796 checked + 178 red stay red on the site. The red ones: 73 inside a road on the map, 39 overlap another plot, 29 inside a park, 8 inside a school, 2 added from the map, about 27 where the map number differs (list: coverage\id87_jatin\sector_10a_full_red.csv). His MISSING.md: 4 numbers printed on the map but not drawn (4831, 484, 8541, 996), and numbering gaps 447-449, 485-486, 942-947, 962-968, 970-971, 993-995, 997, 999-1003, 1009-1012, 1037-1048, 1606. Roads 167, sites 62 (5 commercial), road areas 139, apartments 15.
- Overlap resolver re-run: no other area's plots overlap 23A or 10A by more than 20%, so nothing was removed. Backups: coverage\sector_23a_before_id87.json, coverage\sector_10a_full_before_id87.json.
- **Live:** index.json shows both as checked, data files served. index.html was not changed.
- **Jatin colonies, all live as his latest file:** Greenwood 5 Dec / 821 plots / 0 red; Rosewood 5 Dec / 1,361 / 0; Sector 21 4 Dec v2 / 2,199 / 129 (his file has 111 red); Sector 42 3 Dec / 909 / 0; Sector 9A 3 Dec / 1,334 / 11; Sector 23A 5 Dec / 1,107 / 7; Sector 10A 5 Dec / 2,155 / 178.
- **Gold:** GOLD_INDEX_v13 = v12 + Sector 23A (59 blocks, the 7 red left out) + Sector 10A (81 blocks, fixed=1 only, the 178 red left out). r05 keeps v12 (gold_v gate in v10_train.py; backups *_backup_id87.py). r06 (r04 settings + gold v13) is queued in v10\queue_extra.txt.
- Backlog ID 84/85-B not started yet (late by about 9 h because of the power-off). Next run: road widths.
## 2026-12-06 04:07 - check-in: no new ID; r05 training OK (fold 4/17 S21_22, epoch 39/40); STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 100%, 6.0 GB, about 88 s per epoch. S21_22 fold result comes at the next check-in. ETA still about 17:00 on 6 Dec. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
## 2026-12-06 03:37 - check-in: no new ID; r05 training OK (fold 4/17 S21_22, epoch 18/40); STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 99%, 6.0 GB, about 88 s per epoch. S17 fold: median 1.48 m (no move 1.44), within 1 m 32% (31%), red recall@20 40%. ETA still about 17:00 on 6 Dec. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
## 2026-12-06 03:10 - check-in: no new ID; r05 training OK (fold 3/17 S17, epoch 38/40); STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 100%, 5.5 GB, about 90 s per epoch. Rosewood fold: median 1.44 m (no move 0.67), within 1 m 30% (71%), red recall@20 0% (@30 60%). ETA still about 17:00 on 6 Dec. No site changes.
- The 02:05 and 02:35 scheduled check-ins did not run. There was no power or sleep event, and training was not affected.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.## 2026-12-06 01:38 - check-in: no new ID; r05 training OK (fold 2/17 Rosewood, epoch 22/40); STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 100%, 5.1 GB, 87-88 s per epoch. ETA still about 17:00 on 6 Dec. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
## 2026-12-06 01:10 - check-in: no new ID; r05 fold 1 done, back to normal speed; STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 100%. Greenwood fold: median 1.39 m (no move 0.97), within 1 m 32% (51%), red recall@20 37.5%. Now on Rosewood, epoch 2/40, about 85 s per epoch again (the game has stopped).
- ETA about 17:00 on 6 Dec. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.## 2026-12-06 00:40 - check-in: no new ID; r05 training OK but slowed by a game; STATUS_3 pushed
- r05 PID 12072 (loop 20448), GPU 98%, fold 1/17 Greenwood, epoch 31/40. Since 00:24 epochs take 230-250 s instead of about 90 s, because Fortnite has been running since 00:20 and uses the CPU. Nothing was stopped.
- ETA at the normal speed is about 17:00 on 6 Dec. It slips while the game runs. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
## 2026-12-06 00:10 - check-in: no new ID; r04 PROMOTED (rule) but site NOT re-run; r05 started; STATUS_3 pushed
- r04 promoted 23:42: median 1.57 m vs r01 1.67, within 1 m 27.7% vs 22.8% (16 common colonies), no colony worse by >0.3 m. Still below no move (1.82 m but 30.2% within 1 m), so no placement re-run on the site.
- r05 (resnet50, 40 ep) started 23:43, PID 12072, GPU 100%, ~55 min per fold, ETA about 16:30 on 6 Dec. No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them?
