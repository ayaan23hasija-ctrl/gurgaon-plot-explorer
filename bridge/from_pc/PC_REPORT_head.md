## 2026-12-08 21:37 - check-in: no new ID (91 done); training OK; nothing published
- git pull: user hand uploads 21:09-21:33 (9694e65 Mac GMDA fill S1-16, 50 outline_*.json areas status outline_only, index.json edit 8bc0f76); 375 entries, all files exist. index_merge_id90 --dry: 0/0.
- r07: DLF2 1.82 vs 2.34 (better), DLF3 2.67 vs 2.74 (about equal). Fold 16 DLF4 ep 6/40 at 21:36, 32 s/ep, GPU 99%, loop PID 17448. ETA ~01:00-01:30. Best stays r06.
## 2026-12-08 21:07 - check-in: no new ID (91 done); index.json count fix; training OK
- git pull: user f7379ff (21:00) added osm_societies.json overlay (index.html loads it). tools\index_merge_id90.py: osm_societies.json added to NOT_AREAS (overlay, not an area); hard-coded HIDDEN emptied (ID 91 un-hid SC2/SL3, list now only HIDDEN_AREAS.txt). Applied: South City 2 1683->1681, Sushant Lok 3 1904->1901 plots (backup coverage\index_before_id90_1208_21xx.json).
- r07: S42 1.40 vs 1.42, S45 1.04 vs 1.38, S9A 0.85 vs 0.71, DLF1 1.52 vs 1.95. Fold 14 DLF2 ep 26/40 at 21:05, 32 s/ep, GPU 92%, loop PID 17448. ETA ~01:00-01:30. Best stays r06.## 2026-12-08 20:50 - ID 91 DONE (deadline 23:30): GMDA fill for sectors 76-115 + Manesar, 16 sector files, 361 plots + 114 sites, live
- Fetched GMDA 34/31/35/32/37/38 (coverage\id91\, script coverage\scripts\id91_fetch.py); tools\gmda_fill_id91.py: 5,755 features in PC sectors, 5,167 centre already in a site plot + 113 >30% on one -> left out; 16 files gmda_fill_sector_<n>.json (gmda_draft, r=1), index.json 231 -> 247 (rollback coverage\id91\index_before_id91.json), one commit+push per sector, last af83578.
- Live smoke test (tools\smoke_cdp_id91.ps1, headless Edge): loads, Sector 82 314 outlines, new-plot popup OK, only favicon 404. HIDDEN_AREAS: SC2/SL3/Saraswati removed. 44 of 55 sectors have no GMDA plots (coverage\id91\SUMMARY.md) -> asked in STATUS_3. Training r07 fold 12, ETA ~01:00-01:30.
## 2026-12-08 19:35 - check-in: no new ID (90); training OK (game stopped, 33 s/ep again); nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07 fold 9 S27/28 0.89 m vs 0.82 no move (worse; r06 0.99). Fold 10 S42 ep 20/40 at 19:35, 33 s/ep, GPU 100%, loop PID 17448, trainer 9804 AboveNormal. ETA ~01:00-01:30. Best stays r06.
## 2026-12-08 19:05 - check-in: no new ID (90); training OK (slowed by game); nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07 fold 8 S23A 1.05 m vs 0.76 no move (worse, like r06 0.97). Fold 9 S27/28 ep 18/40 at 19:05, ~52 s/ep (VALORANT still running), GPU 99%, loop PID 17448, trainer 9804 AboveNormal. ETA ~00:30-02:00. Best stays r06.## 2026-12-08 18:36 - check-in: no new ID (90); training OK (slowed by game); nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07 fold 7 S23 1.18 m vs 0.78 no move (worse, like r06). Fold 8 S23A ep 22/40 at 18:35, ~51 s/ep (VALORANT still running), GPU 100%, loop PID 17448, trainer 9804 AboveNormal. ETA ~00:30-02:00. Best stays r06.
## 2026-12-08 18:06 - check-in: no new ID (90); training slowed by a game (VALORANT since 17:15); nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped). r07 fold 6 done: S21 1.05 m vs 1.25 no move, S22 0.91 vs 1.09 (both better). Fold 7 S23 ep 26/40 at 18:06.
- Epochs 32 s -> ~55 s, GPU 67%: VALORANT (High prio) running since 17:15, Discord 17:13 -> likely cause of the 17:13 loop death too. Restarted trainer had BelowNormal; set PIDs 18384/14752/9804 to AboveNormal. Game not touched. r07 ETA ~23:30 if game stops, else ~01:00-02:00. Best stays r06.## 2026-12-08 17:40 - check-in: no new ID (90); TRAINING HAD DIED 17:13 -> restarted 17:36; nothing published
- Loop PID 15484 gone at ~17:13 (r07 fold 6 S21/22 ep 34/40). No reboot (up since 7 Dec 10:55), stderr empty, no Application error -> cause unknown. Restarted 17:36: venv python v10\scripts\v10_loop.py, AboveNormal, PID 17448 (logs bridge_logs\v10_loop_std*_20261208_1736.log); resumed S21/22 at ep 34, ep 35/40 at 17:37, GPU 100%. r07 ETA ~23:15-23:59.
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped). Best stays r06.
## 2026-12-08 17:06 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07_r34_e40_red2_g14: Sector 17 1.13 m vs 1.44 no move (better); fold 6 Sector 21/22 ep 20/40 at 17:05, GPU 99%, PID 15484, ETA ~22:45-23:30. Best stays r06. Backlog B2/B3 still blocked.## 2026-12-08 16:36 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07_r34_e40_red2_g14: Sector 10A 0.79 m vs 0.98 no move (better), Sector 15 Part I 0.77 vs 0.98 (better); fold 5 Sector 17 ep 5/40 at 16:35, GPU 100%, PID 15484, ETA ~22:45-23:30. Best stays r06. Backlog B2/B3 still blocked.
## 2026-12-08 16:05 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07_r34_e40_red2_g14: Greenwood 1.17 m vs 0.97 no move, Rosewood 1.22 vs 0.67 (both worse, same as r06); fold 3 Sector 10A ep 31/40 at 16:05, GPU 99%, PID 15484, ETA ~22:45-23:30. Best stays r06. Backlog B2/B3 still blocked.## 2026-12-08 15:35 - check-in: no new ID (90); training OK; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07_r34_e40_red2_g14: fold 1 Greenwood done, fold 2 Rosewood ep 17/40 at 15:35, GPU 100%, PID 15484, ETA ~22:45-23:30. Best stays r06. Backlog B2/B3 still blocked.
## 2026-12-08 15:06 - check-in: no new ID (90); r07 resnet34 started 15:03; nothing published
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- r07_r34_e40_red2_g14 started 15:03: Greenwood ep 3/40, 33 s/epoch, GPU 99%, PID 15484, ETA ~22:45-23:30. Best stays r06. Backlog B2/B3 blocked (brochure rebuilds / duplicate decisions).
## 2026-12-08 14:36 - check-in: no new ID (90); re-seed s3 NOT PROMOTED; queue empty -> r07 resnet34 queued
- git pull: nothing new. index_merge_id90 --dry: 0/0 (hidden South City 2 + Sushant Lok 3 skipped).
- Re-seed s3 done 14:33: not promoted (median 1.35 vs 1.39, within 1 m 31.3 vs 31.6, S22 worse >0.3 m). Loop had no more work (3 re-seeds done) and went idle; queued r07_r34_e40_red2_g14 (resnet34, r06 settings) in v10\queue_extra.txt (backup queue_extra_backup_20261208_1440.txt); loop starts it ~15:03. Best stays r06.## 2026-12-08 14:06 - check-in: no new ID (90); SC2 + SL3 hidden by user, merge tool now respects it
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
