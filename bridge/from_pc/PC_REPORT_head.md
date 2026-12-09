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
## 2026-12-09 03:40 - check-in: no new ID (97 done); ID 97 detector FAILS calibration (44.7% vs 90%); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full. No new checker files in gold_v10.
- ID 97 all 9 folds done: SL I 61.5% of 52 (AUC 0.53), S23 50% of 2. Pooled 44.7% of 302 blocks moved 3-5 m prefer your position; AUC yours vs pre-fix ~0.5, vs random shift ~0.68. FAIL -> nothing moved/flagged. coverage\id97\CALIBRATION_ID97.md. Final all-colony model finishing ~03:55 (PID 11828), kept but unused.
- r08: S23A 1.12 vs 0.76 no move (worse). Fold 9 S27/28 ep 37/60 at 03:36, 23 s/ep, GPU 100%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.## 2026-12-09 03:08 - check-in: no new ID (97 running); training OK; ID 97 detector fails on 7 of 7 folds so far; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full, nothing built. No new checker files in gold_v10.
- ID 97 detector (PID 11828, CPU): SC I 27.6% of 29 blocks moved 3-5 m (AUC 0.45, search median 1.88 m). 7 of 7 below the 90% target. Fold 8 SL I ep 13/18 at 03:05, then S23; ETA ~03:35. Nothing moved/flagged.
- r08: S23 1.21 vs 0.78 no move (worse). Fold 8 S23A ep 21/60 at 03:06, 23 s/ep, GPU 98%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 02:38 - check-in: no new ID (97 running); training OK; ID 97 detector fails on 6 of 6 folds so far; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9) - full, nothing built. No new checker files in gold_v10.
- ID 97 detector (PID 11828, CPU): DLF5 28.6% of 7 blocks moved 3-5 m (AUC 0.39, search median 2.46 m), Malibu 48.0% of 25 (AUC 0.58, 1.86 m). All 6 so far below the 90% target. Fold 7 SC I running, ETA ~03:35. Nothing moved/flagged.
- r08: S17 1.15 vs 1.44, S21 1.07 vs 1.25, S22 0.83 vs 1.09 (all better than no move). Fold 7 S23 ep 5/60 at 02:35, 23 s/ep, GPU 99%, loop PID 17448. ETA ~09:00-10:00. Best stays r06.
## 2026-12-09 02:08 - check-in: no new ID (97 running); training OK; ID 97 detector fails on 4 of 4 folds so far; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0. Checker queue: 4 READY, none SENT (sector38/40/43/9), so it is full and nothing was built. No new checker files in gold_v10.
- ID 97 detector (PID 11828, CPU): DLF4 prefers your position for 43.3% of 30 blocks moved 3-5 m (AUC 0.46, +-6 m search 24.8% within 1 m, median 1.82 m). So far: DLF1 60%, DLF2 53%, DLF3 27%, DLF4 43%, against a 90% target. Fold 5 DLF5 is running; ETA ~03:30. Nothing moved or flagged.
