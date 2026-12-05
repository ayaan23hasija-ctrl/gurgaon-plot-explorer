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
