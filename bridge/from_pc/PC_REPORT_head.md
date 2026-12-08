## 2026-12-08 14:06 - check-in: no new ID (90); SC2 + SL3 hidden by user, merge tool now respects it
- git pull: cc56e3e (13:49, Mac: Sushant Lok 3 2,137 draft plots, 36 Sector 57 copies removed; South City 2 -21 under Rosewood) and 6c58559 (13:54: South City 2 + Sushant Lok 3 removed from index.json, files kept, to be rebuilt).
- index_merge_id90 --dry wanted to re-add both, so it was NOT applied. Added a hidden list (coverage\HIDDEN_AREAS.txt, read by tools\index_merge_id90.py); dry run now 0/0. Re-seed s3 19/20 folds (South City I 1.83 vs 1.14 no move, worse); fold 20 Sushant Lok I ep 6/40, GPU 100%, PID 15484, ETA ~15:00. Best stays r06.## 2026-12-08 13:36 - check-in: no new ID (90); Mac pushed South City 2; overlaps found, not resolved
- git pull: Mac 0b6b55b (13:32) South City 2, 1,922 draft plots (all red), with its own index.json entry. index_merge_id90 --dry: 0 to add, 0 to update. 0 invalid geometries.
- tools\check_new_area_overlaps.py (read-only): South City 2 overlaps S50 HSVP draft 33, Nirvana 29, Rosewood (checked) 21, Mayfield 10 plots. Not applied; asked in STATUS_3 NEEDS YOU. Re-seed s3 17/20 folds (DLF Phase 5 2.42 vs 1.48 no move, worse); fold 18 Malibu ep 6/40, GPU 99%, PID 15484, ETA ~14:30. Best stays r06.## 2026-12-08 13:05 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new since the Mac's 12:30/12:31 pushes. tools\index_merge_id90.py --dry: 0 to add, 0 to update. Resolver not applied (waits for Vipul/Uppal winner).
- Re-seed r06_..._s3: 15 of 20 folds done. DLF Phase 2 2.00 m vs 2.34 m with no move (better), DLF Phase 3 2.74 vs 2.74 (same). Fold 16 (DLF Phase 4) epoch 7/40 at 13:05. GPU 88%, loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 12:36 - check-in: no new ID (90); Mac pushed itself; index.json +1 Mayfield count; resolver NOT applied
- git pull: Mac commits 70bdf2d (Mayfield -441 dup copies vs S51/Nirvana, Nirvana -31, S51 -8) and 28a10c0 (Uppal 892 + Vatika 2 1,173 rebuilt from brochures; S55-56 -857). 0 invalid geometries. index_merge_id90: Mayfield 3,563 -> 3,564 (pushed).
- resolve_pairs_id90 --dry: Vipul/Uppal 387 pairs (would cut 223 of the Mac's new Uppal), Mayfield/S51 246, Vatika 2/4 155, SL2/S55-56 129, Mayfield/Nirvana 65. NOT applied: Uppal is now the newer brochure build and the Mac is editing these files; asked in STATUS_3 NEEDS YOU.
- Re-seed s3: 13/20 folds (S9A 0.86 vs 0.71 worse, DLF Phase 1 1.46 vs 1.95 better); fold 14 DLF Phase 2 ep 8/40 at 12:36, GPU 100%, PID 15484, ETA ~14:30. Best stays r06.
## 2026-12-08 12:06 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s3: 11 of 20 folds done. Sector 42 1.51 m vs 1.42 m with no move (worse), Sector 45 1.02 vs 1.38 (better). Fold 12 (S9A) epoch 5/40 at 12:05. GPU 99%, loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 11:36 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s3: 9 of 20 folds done. Sector 23A 0.97 m vs 0.76 m with no move (worse), Sector 27/28 0.98 vs 0.82 (worse). Fold 10 (S42) epoch 7/40 at 11:36. GPU 100%, loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 11:05 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s3: 7 of 20 folds done. Sector 21 1.10 m vs 1.25 m with no move (better), Sector 22 1.09 vs 1.09 (same), Sector 23 1.21 vs 0.78 (worse). Fold 8 (S23A) epoch 10/40 at 11:05. Loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 10:35 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s3: 5 of 20 folds done. Sector 15 Part I 0.98 m vs 0.98 m with no move (same), Sector 17 1.18 vs 1.44 (better). Fold 6 (S21/22) epoch 12/40 at 10:35. GPU busy, loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 10:05 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s3: 3 of 20 folds done. Fold 4 (S15I) epoch 14/40 at 10:05. GPU 100%, loop PID 15484, ETA about 14:30. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 09:37 - check-in: no new ID (90); re-seed s2 NOT PROMOTED; s3 started; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2 done 09:13: not promoted (21 colonies: median 1.39 m vs r06 1.39, within 1 m 32.4% vs 31.6%, none worse >0.3 m). Best stays r06. Loop started re-seed s3 at 09:13, GPU 99%, PID 15484, ETA about 14:30. STATUS_3 updated and pushed.
## 2026-12-08 09:07 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: all 20 folds done. South City I 1.92 m vs 1.14 m with no move (worse), Sushant Lok I 1.39 vs 1.82 (better). Final model epoch 20/40 at 09:05, GPU 100%, loop PID 15484, ETA about 09:15, then the loop's promotion check. Best model stays r06. STATUS_3 updated and pushed.## 2026-12-08 08:37 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 18 of 20 folds done. DLF Phase 5 2.45 m vs 1.48 m with no move (worse), Malibu Town 1.93 vs 2.28 (better). Fold 19 (South City I) epoch 19/40 at 08:36. GPU 59%, loop PID 15484, ETA about 09:20. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 08:08 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 16 of 20 folds done. DLF Phase 3 2.70 m vs 2.74 m with no move (about equal), DLF Phase 4 2.05 vs 1.83 (worse). Fold 17 (DLF Phase 5) epoch 20/40 at 08:06. GPU 37%, loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 07:36 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 14 of 20 folds done. DLF Phase 1 1.60 m vs 1.95 m with no move (better), DLF Phase 2 1.87 vs 2.34 (better). Fold 15 (DLF Phase 3) epoch 19/40 at 07:36. GPU 54%, loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.## 2026-12-08 07:06 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 12 of 20 folds done. Sector 45 0.96 m vs 1.38 m with no move (better), Sector 9A 0.82 vs 0.71 (worse). Fold 13 (DLF Phase 1) epoch 17/40 at 07:06. Loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 06:35 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 10 of 20 folds done. Sector 27/28 0.92 m vs 0.82 m with no move (worse), Sector 42 1.43 vs 1.42 (same). Fold 11 (S45) epoch 17/40 at 06:35. GPU 100%, loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 06:07 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 8 of 20 folds done. Sector 23 1.18 m vs 0.78 m with no move (worse), Sector 23A 1.07 vs 0.76 (worse). Fold 9 (S27/28) epoch 19/40 at 06:05. GPU 99%, loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 05:37 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 6 of 20 folds done. Sector 17 1.16 m vs 1.44 m with no move (better), Sector 21 1.10 vs 1.25, Sector 22 0.93 vs 1.09 (better). Fold 7 (S23) epoch 22/40 at 05:36. GPU 100%, loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 05:05 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 4 of 20 folds done. Sector 10A 0.83 m vs 0.98 m with no move (better), Sector 15 Part I 0.81 vs 0.98 (better). Fold 5 (S17) epoch 22/40 at 05:05. Loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 04:35 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s2: 2 of 20 folds done. Greenwood 1.18 m vs 0.97 m with no move (worse), Rosewood 1.20 vs 0.67 (worse). Fold 3 (S10A) epoch 25/40 at 04:36. Loop PID 15484, ETA about 09:15. Best model stays r06. STATUS_3 updated and pushed.
## 2026-12-08 04:05 - check-in: no new ID (90); re-seed s1 NOT PROMOTED; s2 started; nothing published
- git pull: nothing new (the Mac's hand upload is still not in the repo). tools\index_merge_id90.py --dry: 0 to add, 0 to update.
- Re-seed r06_..._s1 done 03:55: Sushant Lok I 1.49 m vs 1.82 m with no move (better). Loop check: not promoted (21 colonies: median 1.49 vs r06 1.39 m, within 1 m 32.9% vs 31.6%). Best stays r06. Loop started re-seed s2 at 03:55 (Greenwood ep 27/40 at 04:05), GPU 100%, PID 15484, ETA about 09:15. STATUS_3 updated and pushed.## 2026-12-08 03:35 - check-in: no new ID (90); training OK; nothing published
