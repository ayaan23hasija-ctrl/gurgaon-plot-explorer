# Status 2026-12-06 19:10 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC was restarted at 17:30 from the Start menu (event 1074, user ayaan). That killed training (restarted 18:07 from its checkpoint). Please do not restart the PC while training runs. Earlier power-offs (04:22 today, 5 Dec 03:30 and 21:29) were SYSTEM via winlogon: set Power Options > "When I press the power button" = Do nothing.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 2120 (since 18:07), AboveNormal, GPU 99%, 5.8 GB. Restarts today: 2 (04:22 power-off, 17:30 user restart).
- Round r05 (resnet50, 40 epochs): fold 11/17 DLF Phase 1, epoch 4/40, about 83 s per epoch. ETA about 02:00 on 7 Dec (late by about 9 h vs the 17:00 ETA, because of the two stops).
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A + Sector 10A, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (10 folds done): new S9A fold: 0.92 m after vs 0.71 m with no move, within 1 m 55% vs 71%, red recall@20 75%. r05 still looks worse than r04 on placement. Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 20,583, GMDA draft 1,237 (total 69,753). Plots with house numbers: 52,432 of 69,753. Areas with outlines: 63 of 115 (+3 this run).
- Honest note: the model is still not safe to move plots on its own. Its red flags are the useful part. These numbers cover gold colonies only. Palam Vihar, Pataudi and S58-63A have no measured accuracy. GMDA draft plots are GMDA's own shapes, not aligned, so they are all red.

## 3. GITHUB
- Last site push: 6 Dec 19:08, commit 7f47c6b: OSM roads for Sector 3 HSVP (GMDA draft). 31 road pieces. Front road width and facing set on all 192 plots. Geometry unchanged.
- Before that, 19:06, commit 625e02f: outlines for 3 GMDA-draft areas (Sector 30 HSVP, Sector 43 HSVP part rev plan, Sector 52 HSVP), so 60 of 115 areas now 63. The builder also proposed Sector 3, 38 and 41 HSVP. I dropped those 3 after looking at them: plots crossed the outline edge, or the outlines had big empty parts (picture: coverage\id85b3b_new_outlines.png). The other 8 GMDA-draft areas are too small or too scattered for a road-face outline.
- Live check: boundaries.json (63 areas), index.json and sector_3_hsvp_gmda_draft_roads_osm.json return 200. Data files only, index.html not changed. Browser search test not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths; 15:49 OSM roads for 48 areas; 16:20 outlines 47 -> 60; 16:44 GMDA drafts (1,237 plots, 14 areas); 18:15 house numbers +35; 18:50 OSM roads for 14 more areas; 19:06 outlines 60 -> 63; 19:08 Sector 3 roads.
- Backlog (ID 84/85-B): 1 road widths DONE; 5 OSM roads DONE 63 of 64 (Sushant Lok 2 left to the Mac); 3 outlines 63 of 115 (target 60 reached); 4 GMDA drafts DONE; 2 house numbers about 5% (sequence only; OCR blocked by brochure registration). Next: item 2, block-by-block brochure registration for house-number OCR (Mayfield first). Duplicate-plot resolver re-check after that.
- Next push: status every 30 min; house-number work when it passes its checks.
