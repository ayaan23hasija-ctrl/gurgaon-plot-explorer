# Status 2026-12-06 16:46 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both (QGIS 3.44, opened from the unzipped zips in another folder, every layer valid and non-empty, relative paths, no macros). Each has the realbetter brochure on satellite + Esri z19 image. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC powered off again at 04:22 (event 1074, SYSTEM via winlogon, reason 0x500ff, same as 03:30 and 21:29 on 5 Dec) and was off until 12:58. Training lost about 9 h. Please set Power Options > "When I press the power button" = Do nothing, and avoid Shut down from the lock screen.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 2004 (restarted 13:15 after the 04:22 power-off), GPU 99%, 4.9 GB. Restarts today: 1 (power-off at 04:22).
- Round r05 (resnet50, 40 epochs): fold 9/17 S45, epoch 39/40, 82 s per epoch. ETA about 03:00 on 7 Dec (late by about 10 h vs the 17:00 ETA, because of the power-off).
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A 59 blocks + Sector 10A 81 blocks, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, block-weighted, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (8 folds done: GWC, RWC, S17, S21, S22, S23, S27_28, S42): per-fold medians 1.39 / 1.44 / 1.48 / 1.34 / 0.96 / 1.38 m, S42 1.79 m (no move 1.42). Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Over 18 gold colonies: median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 20,583, GMDA draft 1,237 (new 16:44; total 69,753). Plots with house numbers: 52,397 of 69,753. Areas with outlines: 60 of 115 (the 14 new GMDA draft areas have none yet).
- Front road: 59,972 of 69,753 plots have a front road width + facing. The 1,237 GMDA draft plots have none yet. Sector 70 (778 plots) still has no roads.
- Honest note: the model is still not safe to move plots on its own; its red flags are the useful part. Numbers cover gold colonies only; Palam Vihar, Pataudi, S58-63A have no measured accuracy. GMDA draft plots are GMDA's own shapes, not aligned. Raw GMDA is about 5-6 m off the houses, so they are all red.

## 3. GITHUB
- Last site push: 6 Dec 16:44, commit f0067c8: backlog item 4, GMDA drafts. 1,237 GMDA plots (layer 31 HSVP) that no site area showed, as 14 new areas named "<Sector> HSVP (GMDA draft)": Sector 52 (462), 30 (236), 3 (192), 6 (70 + 22), 41 (71), 43 (52 + 31), 51 (31 + 11 + 10), 38 (18), 14 (17), 10 (14). All red, with the GMDA plot number on every plot. Left out: plots overlapping a site plot by more than 5% (646), plots inside or within 15 m of a checked colony (998, the checker removed or never had them), and clusters of fewer than 8 plots (265). No layer-34 licence group was left with 8 or more uncovered plots, so every GMDA licensed colony is now on the site in some form. List: coverage\id85b4\summary.md; check picture coverage\id85b4\check_drafts.png. Rollback: coverage\index_before_id85b4.json + delete gmda_*.json.
- Live check: index.html, index.json, gmda_sector_52_hsvp.json all return 200, and index.json lists the gmda_draft areas. index.html was not changed, so the browser search test was not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths; 15:49 OSM roads for 48 areas; 16:20 outlines 47 -> 60; 16:44 GMDA drafts (1,237 plots, 14 areas).
- Backlog (ID 84/85-B), late by about 9 h because of the power-off: 1. road widths DONE; 5. OSM roads + names DONE for 48 of 49 areas (Sector 70 pending); 3. outlines DONE 60 of 115; 4. GMDA drafts DONE (1,237 plots); 2. realbetter house numbers 0%, next (Uppal, Sector 52, Mayfield, Vatika 2/4, Sector 51). Duplicate resolver: the new drafts were built with no overlap over 5%, so no re-run was needed.
- Next push: status every 30 min; item 2 (house numbers) as it passes.
