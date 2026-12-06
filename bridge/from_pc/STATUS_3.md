# Status 2026-12-06 18:53 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC was restarted at 17:30 from the Start menu (event 1074, user ayaan, "Other (Unplanned)"). That killed training. I restarted it at 18:07 and it resumed from its checkpoint (about 1 h lost). Please do not restart the PC while training runs, or tell the chat first. Earlier power-offs (04:22 today, 5 Dec 03:30 and 21:29) were SYSTEM via winlogon: set Power Options > "When I press the power button" = Do nothing.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 2120 (restarted 18:07 after the 17:30 user restart), AboveNormal, GPU 100%, 6.9 GB. Restarts today: 2 (04:22 power-off, 17:30 user restart from the Start menu).
- Round r05 (resnet50, 40 epochs): fold 10/17 S9A, resumed at epoch 14, now 35/40, about 120 s per epoch. ETA about 03:30 on 7 Dec (late by about 10.5 h vs the 17:00 ETA, because of the two stops).
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A 59 blocks + Sector 10A 81 blocks, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, block-weighted, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (9 folds done: GWC, RWC, S17, S21_22, S23, S27_28, S42, S45): pooled median 1.38 m vs no move 1.25 m on these folds; r04 had 1.16 m on the same folds. S45 fold: 1.24 m (no move 1.38). r05 looks worse than r04 so far. Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 20,583, GMDA draft 1,237 (total 69,753). Plots with house numbers: 52,432 of 69,753 (+35 this run). Areas with outlines: 60 of 115.
- Honest note: the model is still not safe to move plots on its own. Its red flags are the useful part. These numbers cover gold colonies only. Palam Vihar, Pataudi and S58-63A have no measured accuracy. GMDA draft plots are GMDA's own shapes, not aligned, so they are all red.

## 3. GITHUB
- Last site push: 6 Dec 18:50, commit 35a8cbb: OSM roads for Sector 70 (Lic 66/2011) and 13 GMDA-draft HSVP areas (14 new *_roads_osm.json files + index.json). Front road width/facing set on 1,112 of 2,015 plots in them; 711 have no OSM road within 20 m (Sector 70: 631 of 778, because the GMDA draft sits about 10 m off the roads). Geometry unchanged (checked vs rollback_20261206_osmroads). Sushant Lok 2 skipped (a Mac colony). Sector 3 HSVP: Overpass failed again.
- Previous push 18:15, backlog item 2 (house numbers): Uppal Southend +32 and Mayfield Garden +3 numbers, filled by strict row sequence (ns="sequence"). No geometry changed. Rollback: coverage\id85b2\rollback\.
- Item 2 result, honestly: the brochure OCR route filled nothing. Bug found and fixed: the OCR labels had been saved in Web Mercator metres, not lon/lat (converted copies: coverage\id85b2\*_4326.json). Even after that fix, the brochure registration is 10-40 m off and changes across the colony. Also, most rows that still have no numbers have no readable number near either end: Mayfield 3 of 39 empty rows, S52 1 of 111. Sector 51 has only 6 empty plots. Vatika 2/4 have no OCR labels yet. Proper fix: register each brochure block by block (local fit) and OCR the rows inside the blocks, not just the row ends.
- Live check: index.json and sector_70_lic_66_2011_roads_osm.json return 200. Data files only, index.html not changed. Browser search test not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths; 15:49 OSM roads for 48 areas; 16:20 outlines 47 -> 60; 16:44 GMDA drafts (1,237 plots, 14 areas); 18:15 house numbers +35; 18:50 OSM roads for 14 more areas.
- Backlog (ID 84/85-B): 1 road widths DONE; 5 OSM roads DONE 62 of 64 (Sector 3 HSVP pending; Sushant Lok 2 left to the Mac); 3 outlines DONE 60 of 115; 4 GMDA drafts DONE; 2 house numbers about 5% (sequence only; OCR blocked by brochure registration). Next run: outlines for the 14 GMDA-draft areas, Sector 3 roads retry.
- Next push: status every 30 min.

