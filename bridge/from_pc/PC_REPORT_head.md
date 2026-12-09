## 2026-12-09 12:45 - ID 100 DONE: Sector 31-32A pack cancelled; new Jatin pack = Sector 47 (1,084 plots, LOAD TEST pass)
- 1: to_checkers\sector31_32a renamed to to_checkers\_cancelled_sector31_32a. Nothing was deleted, and it has had no READY.txt since 12:20 (only READY_WITHDRAWN_id99.txt), so the mail task cannot send it.
- 2: before packing, checked gold_v10 + CHECKERS.md. Returned: Greenwood, Rosewood, 10A, 23A, 15 I, 31-32A, 32-33-34. Out: S43, Mayfield, S52 (Jatin); S10, S14 (Ayaan). Already packed: S38, S40, S9. Skipped Nirvana (1,508, next in size) because the Mayfield/Nirvana question is still with Jatin, and Vatika 2 (1,173) because its rows don't match the brochure and need a rebuild first.
- 3: NEW for: Jatin = to_checkers\sector47\: Sector 47, 1,084 plots, 11 red, 11 without a number, 52 blocks, 128 roads, 74 sites, 3 OSM apartments. Zips 1.05 / 4.38 / 2.90 MB (all < 6.5 MB). sector47_brochure.jpg = realbetter sector-47 map (2.38 MB). The v4 brochure is on the satellite. LOAD TEST: pass. Built with coverage\scripts\id95_make.ps1. Queue: sector40 (Jatin), sector47 (Jatin, 11 Dec), sector38 + sector9 (Ayaan) = 4 waiting (full).
- Training: r09 loop PID 8092 alive (watchdog OK). Fold S23A 1.07 m vs 0.76 m no move (worse). Fold S27_28 epoch 49/60 at 12:37, GPU 63%. Result ~19:00. ID 98 C2-4, D, F still to do.
## 2026-12-09 12:20 - ID 99: Jatin's Sector 31 & 32A + Sector 32-33-34 LIVE as CHECKED (3f5b032); gold v15; r10 queued on v15
- **Sector 31-32A** (mail 7 Dec 16:49, sector3132a_READY.gpkg): 1,359 plots, all numbered, 1,285 checked + 74 red (they stay red on the site). Roads 157, sites 45 (18 commercial; the old file had 20), road areas 125, 1 apartment. Replaces the 1,349-plot unchecked file (the 10 extra = plots outside the brochure map, red). Backup coverage\sector_31_32a_before_id99.json.
- **Sector 32-33-34** (mail 9 Dec 11:33, sector323334_READY.gpkg): 90 plots, all checked, all numbered, 0 red. Roads 120, sites 8 (8 commercial), road areas 70. Backup coverage\sector_32_33_34_full_before_id99.json. Script tools\publish_jatin_id99.py.
- **Overlaps:** checked versus every other site file (> 20% of the smaller plot): 0 plot overlaps. The only 6 hits were DDP sector/village outline polygons (ddp_sectors / ddp_villages, not plots), so nothing was removed (tools\overlap_id99.py, coverage\id99_jatin\overlaps.csv). Live check: index.json shows checked 1,359/74 and 90/0; the page loads; selecting Sector 31-32A and clicking a plot opens its popup; the only console error is the old favicon 404.
- **The 74 red** (coverage\id99_jatin\sector_31_32a_red.csv): 42 placeholder numbers (564 repeated in ADD-0 x24, ADD-1 x11, ADD-2 x4; 427 x3 in S31-B030), 12 inside a park on the map (S31-B003 10 and others), 10 outside the brochure map (ADD-3 8, ADD-4 2), 8 where the map prints a different number (1237A/1238, 1097/1118, 1189A/1190, 1106P/1107, 1041SP/1042 ...), 2 added from the map (2, 249: check shape).
- **MISSING / TO_CHECK** (these are our 5 Dec pre-check notes, sent back in the zip): S31-32A: on the map but not drawn inside the area: 144F, 160, 169, 170, 1742, 232, 5. Numbering gaps: 13, 159, 161-168, 173-178, 180-181, 183-188, 195-199, 202-203, 207-210, 223-228, 230-231, 233-236, 245-248, 250, 426, 428, 1310-1311. 12 plots mostly inside a site on the map. S32-33-34: plot 73 is printed but not drawn; gap 60; 0 red.
- **Gold:** GOLD_INDEX_v15 = v14 + Sector 31 & 32A (fixed=1 only, 74 red dropped). v10_build S31_32A: 52 blocks, 1,284 plots, block shift median 1.02 m, within 1 m 46.2%, within 2 m 84.6%. Sector 32-33-34 is in the index but NOT in the v10 build: its plots come straight from GMDA (there is no pipeline start pack) and no esri_z19 tile covers it. Gate gold_v>=15 in v10_train.py (backups *_backup_id99.py). Queued r10_r18_e40_red2_g15 (r06 config + gold v15) after r09 (backup v10\queue_extra_backup_id99.txt).
- **Pack withdrawn:** to_checkers\sector31_32a (the ID 98E "for: Jatin" pack) had not been sent. Jatin has already done this colony, so READY.txt is now READY_WITHDRAWN_id99.txt plus WITHDRAWN.txt, and the mail task will not send it. The queue is down to 3 waiting (S40 Jatin, S38 + S9 Ayaan). The next "for: Jatin" pack comes on a later check-in.
- Training: r09 loop PID 8092 alive (watchdog OK), fold S23A epoch 39/60 at 12:10, result ~19:00. ID 98 C2-4, D, F still to do.
## 2026-12-09 11:55 - ID 98 STARTED: A watchdog done; B road-edge fit FAILS (49.0%, AUC 0.50); C1 written; E pack built; C2-4, D, F next
- A: tools\loop_watchdog_id98.ps1 (restarts v10_loop with venv python, AboveNormal, if no v10_loop.py process; writes "WATCHDOG restart HH:MM" here). Called at the top of pc_next_check.ps1 (backup pc_next_check_backup_id98.ps1). Test: did nothing while PID 8092 runs (OK). Your game is never touched.
- B: road-edge fit on the same 302 blocks (moved 3-5 m) as ID 97: prefers your position 49.0% (AUC 0.50); combined with the ID 97 detector (leave-one-colony-out) 37.4% (AUC 0.48); +-6 m search within 1 m 4.1% (median 5.3 m). FAIL. Edges are everywhere on Esri, so the chamfer is ~0.7 m at both positions. Nothing moved/flagged. coverage\id98\CALIBRATION_ID98.md.
- C1: coverage\id98\UNNUMBERED_BY_AREA.csv: 135 areas, 31,731 of 80,257 plots lack a real number (8,528 of the 57,054 "numbered" are placeholders like 1338-P). Top: Palam Vihar 4,552, Anant Raj 1,485, SL3 1,431, SC2 1,414, S52 1,338, S38 1,298.
- E: to_checkers\sector43\SENT.txt already existed (11:22). New pack to_checkers\sector31_32a\ for: Jatin (11 Dec): 1,349 plots, 64 red, 4 zips (1.78/3.99/4.14/2.47 MB), brochure jpg 3.3 MB, LOAD TEST pass. Queue now 4 waiting (S38, S40, S9, S31-32A) = full.
- Training: r09 loop PID 8092 alive. Next check-ins: C2-4 OCR pilot (S38, test on S43/S40), D empty sectors, F gating study on r06/r08.## 2026-12-09 11:08 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, still no SENT.txt (sector43 was due 09:10). No new checker files in gold_v10.
- r09: S15I 0.99 vs 0.98 no move (equal). Fold 5 S17 ep 51/60 at 11:06, 23 s/ep, GPU 64-100%, loop PID 8092. ETA ~19:00. Best stays r06.
## 2026-12-09 10:40 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new (first try failed to connect, retry OK). index_merge_id90 --dry: 0/0. Checker queue: 4 READY, still no SENT.txt (sector43 was due 09:10). No new checker files in gold_v10.
- r09: S10A 1.02 vs 0.98 no move (slightly worse). Fold 4 S15I ep 34/60 at 10:36, 23 s/ep, GPU 100%, loop PID 8092. ETA ~19:00. Best stays r06.
## 2026-12-09 10:08 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, still no SENT.txt (sector43 was due 09:10). No new checker files in gold_v10.
- r09: Rosewood 1.19 vs 0.67 no move (worse). Fold 3 S10A ep 17/60 at 10:06, 23 s/ep, GPU 100%, loop PID 8092. ETA ~19:00. Best stays r06.
## 2026-12-09 09:40 - check-in: no new ID (97 done); TRAINING DIED ~09:06 -> restarted 09:36; nothing published
- Loop PID 17448 died with no error at ~09:06 (r09 fold 2 Rosewood, epoch 1). No reboot. Valorant's anti-cheat driver (vgk) unloaded at 09:09, the same pattern as the 8 Dec 17:13 death. Restarted: venv python v10\scripts\v10_loop.py, AboveNormal, PID 8092 (logs bridge_logs\v10_loop_std*_20261209_0936.log). Rosewood resumed, epoch 5/60 at 09:38, 23 s/epoch, GPU 100%. r09 fold 1 Greenwood 1.25 vs 0.97 with no move (worse). ETA ~19:00. Best stays r06.
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, no SENT.txt yet (sector43 was due 09:10). No new checker files in gold_v10.## 2026-12-09 08:40 - check-in: no new ID (97 done); r08 not promoted; r09 queued; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9), so it is full. No new checker files in gold_v10.
- r08 DONE 08:12, NOT promoted: 1.35 m vs 1.39 m (r06), within 1 m 31.5% vs 31.6%, within 2 m 66.9%, recall 30.9%. The GPU was idle from 08:12 (queue empty, best already re-seeded 3x). Queued r09_r18_e60_lr1e4_red2_g14 (backup v10\queue_extra_backup_20261209_0838.txt); the loop (PID 17448) starts it at about 08:42, ETA about 18:30. Best stays r06.
## 2026-12-09 08:08 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: SL I 1.35 vs 1.82 no move (better). All 20 folds done 07:48; final model ep 43/60 at 08:05, 24 s/ep, GPU 99%, loop PID 17448. Promotion check ~08:15. Best stays r06.
## 2026-12-09 07:38 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: South City I 1.83 vs 1.14 no move (worse). Fold 20 SL I ep 23/60 at 07:36, 21 s/ep, GPU 100%, loop PID 17448. Final model next; ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 07:10 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: DLF5 2.44 vs 1.48 no move (worse), Malibu 1.81 vs 2.28 (better). Fold 19 SC I ep 1/60 at 07:06, 22 s/ep, GPU 99%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 06:36 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: DLF4 1.93 vs 1.83 no move (worse). Fold 17 DLF5 ep 40/60 at 06:35, 23 s/ep, GPU 99%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 06:06 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: DLF2 1.85 vs 2.34 no move (better), DLF3 2.74 vs 2.74 (equal). Fold 16 DLF4 ep 21/60 at 06:05, 22 s/ep, GPU 100%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.## 2026-12-09 05:36 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: DLF1 1.49 vs 1.95 no move (better). Fold 14 DLF2 ep 56/60 at 05:35, 22 s/ep, GPU 99%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 05:08 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: S9A 0.90 vs 0.71 no move (worse). Fold 13 DLF1 ep 34/60 at 05:05, 21 s/ep, GPU 99%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 04:40 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- r08: S42 1.50 vs 1.42 no move (worse), S45 1.06 vs 1.38 (better). Fold 12 S9A ep 14/60 at 04:36, 23 s/ep, GPU 72-100%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 04:10 - check-in: no new ID (97 done); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- ID 97 final all-colony detector model finished 03:51 (coverage\id97\model_all.pt); kept but unused because calibration failed (44.7% vs 90%).
- r08: S27/28 0.88 vs 0.82 no move (worse). Fold 10 S42 ep 55/60 at 04:06, 23 s/ep, GPU 100%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
