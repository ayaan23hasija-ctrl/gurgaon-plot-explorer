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
NEEDS YOU: r04 is promoted but worse than "no move" on within 1 m; site placement not re-run. Reply "re-run anyway" to change that.
## 2026-12-05 23:37 - check-in: no new ID; r04 folds all done; final model training; STATUS_3 pushed
- r04 PID 20448 / trainer 1440, GPU 99%. Last folds: south_city1 median 1.88 m (no move 1.14), within 1 m 19% (46%); sushant_lok1 1.46 m (1.82), 31% (29%).
- r04 summary: within 1 m 32.4% vs 39.0% no move, within 2 m 69.8% vs 69.1%, red recall@20 40.7%. Final model epoch 21/40, done about 23:44; probably not promoted (within 1 m dropped). No site changes.
NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them? (details in bridge\from_pc\STATUS_3.md)
NEEDS YOU: no model so far beats "no move" on within 1 m (30% before the model, 23-25% after), so I am not re-running placement on the site. Reply "re-run anyway" to change that.
## 2026-12-05 23:07 - check-in: no new ID; r04 training OK (fold 17/17); STATUS_3 pushed
- r04 PID 20448 / trainer 1440, GPU 100%. New folds: dlf_phase5 median 2.39 m (no move 1.48), within 1 m 5% (26%), 38 blocks; malibu_town 1.85 m (2.28), 23% (25%), 102 blocks.
- Now on south_city1 (last fold), epoch 15/40. Folds end about 23:15; final model + promotion decision about 00:00. No site changes.
## 2026-12-05 22:40 - check-in: no new ID; r04 training OK (fold 15/17); STATUS_3 pushed
- r04 PID 20448 / trainer 1440, GPU 100%, running since the 22:07 restart. New folds: dlf_phase3 median 2.75 m (no move 2.74), within 1 m 9% (11%), 242 blocks; dlf_phase4 1.99 m (1.83), 18% (30%), 111 blocks.
- Now on dlf_phase5, epoch 17/40. ETA about 00:00 including the final model. No site changes.
## 2026-12-05 22:10 - check-in: no new ID; PC powered off 21:29, training RESTARTED 22:07; STATUS_3 pushed
- The PC was powered off cleanly at 21:29 (SYSTEM via winlogon, event 1074, reason 0x500ff), the same pattern as 03:30, and was back on at 21:32. r04 stopped at dlf_phase3 epoch 21. Restarted v10_loop at 22:07 (PID 20448, trainer 1440); it resumed from the checkpoint and the GPU is at 99%. 38 min were lost.
- New fold before the stop: dlf_phase2 median 1.84 m (no move 2.34), within 1 m 18% (17%). r04 ETA is now about 00:45. No site changes.
- To keep the PC from switching off: Control Panel > Power Options > "Choose what the power buttons do" > When I press the power button = Do nothing / Sleep, and do not use Shut down from the lock screen. Event 1074 here means a manual or power-button shutdown, not Windows Update.
## 2026-12-05 21:06 - check-in: no new ID; r04 training OK (fold 12/17); STATUS_3 pushed
- r04 PID 21928, GPU 98%. New folds: S9A median 0.93 m (no move 0.71), within 1 m 59% (71%); dlf_phase1 1.57 m (1.95), 28% (17%), 206 blocks. Now on dlf_phase2, epoch 3/40. ETA about 23:30 (DLF folds are bigger). No site changes.
## 2026-12-05 20:38 - check-in: no new ID; r04 training OK (fold 10/17); STATUS_3 pushed
