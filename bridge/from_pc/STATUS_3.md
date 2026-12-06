# Status 2026-12-06 19:45 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC was restarted at 17:30 from the Start menu (event 1074, user ayaan). That killed training (restarted 18:07 from its checkpoint). Please do not restart the PC while training runs. Earlier power-offs (04:22 today, 5 Dec 03:30 and 21:29) were SYSTEM via winlogon: set Power Options > "When I press the power button" = Do nothing.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.
NEEDS YOU (or the Mac): 8 pairs of colonies show the same plots twice, and both sides are Mac, covered or checked files, so the PC did not touch them: Sector 55-56 / Sushant Lok 2 (1,588 plots), Sector 7 / 7 Extension (901), Vatika 1 / Vatika 2 (790), Uppal Southend / Vipul World (724), Mayfield / Sector 51 (673), Mayfield / Nirvana (119), Vatika 2 / 4 (49), Vatika 3 / 4 (28). Say which copy wins, or let the Mac remove its duplicates.

## 1. TRAINING
- Running: yes. v10_loop PID 2120 (since 18:07), AboveNormal, GPU 100%, 5.8 GB. Restarts today: 2 (04:22 power-off, 17:30 user restart).
- Round r05 (resnet50, 40 epochs): fold 11/17 DLF Phase 1, epoch 28/40, about 83 s per epoch. ETA about 02:00 on 7 Dec (late by about 9 h vs the 17:00 ETA, because of the two stops).
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A + Sector 10A, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (10 folds done): S9A fold 0.92 m after vs 0.71 m with no move, within 1 m 55% vs 71%, red recall@20 75%. r05 still looks worse than r04 on placement. Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 16,489 (4,094 duplicates removed this run), GMDA draft 1,237 (total 65,659). Plots with house numbers: about 51,426 of 65,659. Areas with outlines: 63 of 115.
- Honest note: the model is still not safe to move plots on its own. Its red flags are the useful part. These numbers cover gold colonies only. Palam Vihar, Pataudi and S58-63A have no measured accuracy. GMDA draft plots are GMDA's own shapes, not aligned, so they are all red. About 4,900 plots are still shown twice in the 8 pairs above.

## 3. GITHUB
- Last site push: 6 Dec 19:43, commit 6a49f63: removed 4,094 duplicate plots from our pass-1 drafts where a Mac realbetter colony has the same plots (Anant Raj / Lic 107-2010 1,480; Emerald Floors / Emerald Hills 725; BPTP Amstoria / Eden Estate 678; DLF Alameda / S73 586; Udyog Vihar / S18+S19 Industrial 451; Sector 34 / S34 Tech Park 84; Vatika 3+1 / S81-85 90). Mac and checked files not edited. Rollback: coverage\rollback_20261206_id85dup.
- Live check: index.json, p1_emerald_hills.json (now 30 plots) and emerald_floors.json return 200. Data files only, index.html not changed. Browser search test not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths; 15:49 OSM roads for 48 areas; 16:20 outlines 47 -> 60; 16:44 GMDA drafts (1,237 plots, 14 areas); 18:15 house numbers +35; 18:50 OSM roads for 14 more areas; 19:06 outlines 60 -> 63; 19:08 Sector 3 roads; 19:43 duplicate draft plots removed.
- Backlog (ID 84/85-B): 1 road widths DONE; 5 OSM roads DONE 63 of 64 (Sushant Lok 2 left to the Mac); 3 outlines 63 of 115 (target 60 reached); 4 GMDA drafts DONE; duplicates DONE for drafts (8 Mac/covered pairs wait for a decision); 2 house numbers about 5% (sequence only; OCR still fills 0 even after a local shift. It needs a new OCR pass on registered brochure crops). Next: item 2 with a new OCR pass (Mayfield first).
- Next push: status every 30 min; house-number work when it passes its checks.
