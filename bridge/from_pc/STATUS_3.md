# Status 2026-12-07 10:25 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC powered off AGAIN at 22:18 on 6 Dec (event 1074, SYSTEM via winlogon, the same as 5 Dec 03:30 / 21:29 and 6 Dec 04:22) and stayed off until 09:54 on 7 Dec. About 12 h of training were lost. Training restarted 10:09 from its checkpoint. This is a power-off started at the machine (power button or Shut down from the lock/sign-in screen), not Windows Update. Please set Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = Do nothing (also "Sleep button" = Do nothing), and do not use Shut down on the lock screen.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.
NEEDS YOU (or the Mac): 8 pairs of colonies show the same plots twice, and both sides are Mac, covered or checked files, so the PC did not touch them: Sector 55-56 / Sushant Lok 2 (1,588 plots), Sector 7 / 7 Extension (901), Vatika 1 / Vatika 2 (790), Uppal Southend / Vipul World (724), Mayfield / Sector 51 (673), Mayfield / Nirvana (119), Vatika 2 / 4 (49), Vatika 3 / 4 (28). Say which copy wins, or let the Mac remove its duplicates.

## 1. TRAINING
- Running: yes. v10_loop PID 7904 (since 7 Dec 10:09), AboveNormal, GPU 99%, 4.3 GB. Restarts: 7 Dec 1 (power-off 6 Dec 22:18, PC off until 09:54); 6 Dec 2 (04:22 power-off, 17:30 user restart).
- Round r05 (resnet50, 40 epochs): fold 14/17 DLF Phase 4, resumed at epoch 15/40 at 10:14, about 88 s per epoch. ETA about 14:30 on 7 Dec (late by about 21 h vs the first 17:00 ETA on 6 Dec, because of three stops).
- DLF Phase 3 fold (done 21:56): median 3.01 m after vs 2.74 m with no move, within 1 m 7.0% vs 11.2%, red recall@20 18.5%. Worse than no move here.
- DLF Phase 2 fold (done 21:01): median 1.94 m after vs 2.34 m with no move, within 1 m 21.4% vs 17.1%, within 2 m 51.4% vs 43.6%, red recall@20 31.6%. Second big DLF colony where r05 beats "no move".
- DLF Phase 1 fold (just done): median 1.72 m after vs 1.95 m with no move, within 1 m 21.4% vs 16.5%, within 2 m 61.2% vs 52.4%, red recall@20 29.6%. This is the first big colony where r05 beats "no move".
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A + Sector 10A, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (11 folds done): mixed. Better than no move on DLF 1; worse on S9A, Rosewood, Greenwood. Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 16,489, GMDA draft 1,237 (total 65,659). Plots with house numbers: about 51,489 of 65,659 (+63 this run). Areas with outlines: 65 of 115.
- Honest note: the model is still not safe to move plots on its own. Its red flags are the useful part. These numbers cover gold colonies only. Palam Vihar, Pataudi and S58-63A have no measured accuracy. GMDA draft plots are GMDA's own shapes, not aligned, so they are all red. About 4,900 plots are still shown twice in the 8 pairs above.

## 3. GITHUB
- Last site push: 6 Dec 22:15, commit bdeb971: outlines 63 -> 65 (BPTP Amstoria = Eden Estate licence parcels, DLF Alameda = Sector 73 / Lic 88/2010 parcels). Live boundaries.json returns 200 with 65 areas; index.html not changed.
- Previous: 6 Dec 20:15, commit 0366ee0: +63 Mayfield house numbers from brochure OCR (3 rows, 2 runs; the commit message says +39 because 24 were filled in the run before it). Checked by eye against the brochure: 476-499, 500-523 and 215-230 all match the printed corner labels and directions. Geometry unchanged. Rollback: coverage\id85b2\rollback\mayfield_garden_full_before_v2_2050.json.
- Live check: mayfield_garden_full.json returns 200 and has the 63 OCR-filled plots. Data file only, index.html not changed. Browser search test not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths; 15:49 OSM roads for 48 areas; 16:20 outlines 47 -> 60; 16:44 GMDA drafts (1,237 plots, 14 areas); 18:15 house numbers +35; 18:50 OSM roads for 14 more areas; 19:06 outlines 60 -> 63; 19:08 Sector 3 roads; 19:43 duplicate draft plots removed; 20:15 Mayfield house numbers +63; 22:15 outlines 63 -> 65.
- Backlog (ID 84/85-B): 1 road widths DONE; 5 OSM roads DONE 63 of 64 (Sushant Lok 2 left to the Mac); 3 outlines 65 of 115 (target 60 reached; 22:15 twin rule: a Mac colony that is the same licence group as an area with an outline gets that outline; only 2 passed, Emerald Floors has 77% of plots inside Emerald Hills' outline, so not copied); 4 GMDA drafts DONE; duplicates DONE for drafts (8 Mac/covered pairs wait for a decision); 2 house numbers about 10% (Mayfield 764 -> 701 empty; Sector 52 still 1,090 empty). Finding: most empty Mayfield plots are whole blocks where the brochure prints only the 4 corner numbers. The source brochure is low-res (a 4 m plot is about 9 px), so OCR misses many corners even at 4x (e.g. "447"). 20:52: Uppal Southend brochure registered without a georef (new: OCR numbers matched to numbered plots, 71 agree, median 2.7 m), but the site's Uppal plots do not follow the brochure rows (e.g. row F 163-169 = 7 plots on the brochure, about 9 on the site, one row off), so only 3 plots passed the checks. Nothing published. Uppal needs a block rebuild from the brochure. 21:15: Vatika 2 registered the same way (42 matches, median 2.9 m) and a targeted OCR pass found 248 new numbers, but the fill is still 0. Of the 456 labels that land on an already-numbered plot, 367 disagree with that plot's number and 89 agree, so the rows don't line up, same as Uppal. Vatika 4 got only 13 matches (not trusted). Nothing published. Vatika 2 has 1,001 of 1,284 plots with no number, but it needs a rebuild from the brochure (pass 2), not number filling. It also overlaps Vatika 1 on 790 plots (waits for the decision above). 21:50: serpentine pair rule (2-column block, labels at one end only; tools\number_site_id85b2e.py) fills 0: no empty pair has end labels 2n-1 apart (Mayfield 8 pairs, S52 35), and the rule fits only 18 of 34 fully numbered Mayfield pairs. B2 is now blocked on brochure resolution. Next: item 3 outlines.
- Next push: status every 30 min; more house numbers when they pass the visual check.


