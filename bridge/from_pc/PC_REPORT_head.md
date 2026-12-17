## 2026-12-17 16:45 - check-in: no new ID (113 handled); power-off 04:18-16:06, training restarted
- Training: the PC was off from about 04:18 to 16:06 (boot 16:06). The watchdog restarted v10_loop at 16:20 (PID 16476), but the trainer (PID 9788) hung: 3 s of CPU in 20 min and no log line. ck_S9A.pt is fine (it loads; CUDA works). I killed the trainer, the loop retried at 16:40 (trainer PID 18832), and S9A resumed at epoch 3/40, GPU ~40%+.
- Re-seed s2 S45 (97 blocks, 15 bad): mvgated 1.08 vs 1.38 m no move, within 1 m 47.4 vs 35.1 (better; red AUC 0.70). 12/21 folds done; ETA ~23:30-00:30.
- Best is still r11 (no new promotion_log line). Site numbers are unchanged and no site files changed. STATUS_3 pushed 09474b8 (NEEDS YOU updated: third night power-off).
- NEXT: follow re-seed s2; re-place only if PROMOTED.## 2026-12-17 04:06 - check-in: no new ID (113 handled); r11 re-seed s2 fold 12
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, ~44 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 12/21 (S45) epoch 21/40, ETA ~09:00.
- Re-seed s2 S42 (42 blocks, 18 bad): mvgated 1.29 vs 1.42 m no move, within 1 m 28.6 vs 38.1 (mixed; red AUC 0.76).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 04:06); no site files changed. STATUS_3 pushed b97300d (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 03:36 - check-in: no new ID (113 handled); r11 re-seed s2 fold 11
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, 30-45 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 11/21 (S42) epoch 19/40, ETA ~09:00.
- Re-seed s2 S31_32A (52 blocks, 8 bad): mvgated 0.85 vs 1.02 m no move, within 1 m 53.9 vs 46.2 (better; red AUC 0.63).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 03:36); no site files changed. STATUS_3 pushed e65bee3 (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 03:06 - check-in: no new ID (113 handled); r11 re-seed s2 fold 10
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, ~44 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 10/21 (S31_32A) epoch 16/40, ETA ~09:00.
- Re-seed s2 S27_28 (51 blocks, 3 bad): mvgated 0.71 vs 0.82 m no move, within 1 m 68.6 vs 62.7 (better; red AUC 0.78).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 03:06); no site files changed. STATUS_3 pushed 242179c (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 02:36 - check-in: no new ID (113 handled); r11 re-seed s2 fold 9
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, ~44 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 9/21 (S27_28) epoch 12/40, ETA ~09:00.
- Re-seed s2 S23A (59 blocks, 7 bad): mvgated 0.87 vs 0.76 m no move, within 1 m 59.3 vs 64.4 (worse; red AUC 0.52 = chance).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 02:36); no site files changed. STATUS_3 pushed 5c39015 (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 02:06 - check-in: no new ID (113 handled); r11 re-seed s2 fold 8
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, 25-43 s/epoch (Valorant restarted 02:03), no restart this run. r11_..._g15_s2 fold 8/21 (S23A) epoch 10/40, ETA ~08:30-09:00.
- Re-seed s2 S23 (68 blocks, 7 bad): mvgated 0.95 vs 0.78 m no move, within 1 m 55.9 vs 66.2 (worse; red AUC 0.78).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 02:06); no site files changed. STATUS_3 pushed 9cd984d (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 01:36 - check-in: no new ID (113 handled); r11 re-seed s2 fold 7
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 99%, ~43 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 7/21 (S23) epoch 6/40, ETA ~09:00.
- Re-seed s2 S17 (72 blocks, 20 bad): mvgated 1.06 vs 1.44 m no move, within 1 m 45.8 vs 30.6 (better). S21 (97, 20 bad): 1.10 vs 1.25 m, 46.4 vs 35.1 (better; red AUC 0.90). S22 (22, 3 bad): 0.71 vs 1.09 m, 63.6 vs 40.9 (better).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 01:36); no site files changed. STATUS_3 pushed d8c4c46 (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.## 2026-12-17 01:06 - check-in: no new ID (113 handled); r11 re-seed s2 fold 5
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 100%, ~25 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 5/21 (S17) epoch 24/40, ETA ~07:30-08:00.
- Re-seed s2 S15I (31 blocks, 0 bad): mvgated 0.93 vs 0.98 m no move, within 1 m 54.8 vs 58.1 (mixed).
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 753f1ed (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 00:36 - check-in: no new ID (113 handled); r11 re-seed s2 fold 4
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 98%, ~43 s/epoch (Valorant open), no restart this run. r11_..._g15_s2 fold 4/21 (S15I) epoch 15/40, ETA ~08:00.
- Re-seed s2 S10A (81 blocks, 5 bad): mvgated 0.84 vs 0.98 m no move, within 1 m 64.2 vs 53.1 (better; red AUC 0.45 = chance).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 00:36); no site files changed. STATUS_3 pushed 538b745 (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-17 00:06 - check-in: no new ID (113 handled); r11 re-seed s2 fold 3
- Training: v10_loop PID 16740 / trainer 17076 alive (since 23:35), GPU 100% sampled, ~35 s/epoch (Valorant still open), no restart this run. r11_..._g15_s2 fold 3/21 (S10A) epoch 5/40, ETA ~07:30.
- Re-seed s2 GWC (59 blocks, 8 bad): mvgated 0.89 vs 0.97 m no move, within 1 m 55.9 vs 50.9 (better). RWC (77 blocks, 5 bad): 0.73 vs 0.67 m, 67.5 vs 71.4 (worse; red AUC 0.92).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 00:06); no site files changed. STATUS_3 pushed 24bef59 (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s2; re-place only if PROMOTED.
## 2026-12-16 23:38 - check-in: no new ID (113 handled); power-off at 23:07, training restarted
- PC powered off at 23:07 (event 1074, winlogon for SYSTEM, 0x500ff = power button or lock-screen Shut down; not Windows Update) and booted at 23:09. Watchdog restarted v10_loop at 23:35 (PID 16740, trainer 17076). Re-seed s2 fold 1 GWC resumed at epoch 36/40, no checkpoint corruption. About 30 min lost. Valorant is running since 23:22, so GPU is only ~20%.
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 23:38); no site files changed. STATUS_3 pushed 7d2823a (NEEDS YOU updated: night power-offs).
- NEXT: watch for loop death while Valorant runs; follow re-seed s2 (ETA ~07:00 17 Dec); re-place only if PROMOTED.## 2026-12-16 23:06 - check-in: no new ID (113 handled); r11 re-seed s1 verdict, s2 started
- Training: v10_loop PID 19096 alive (since 15:56); re-seed s1 trainer finished 22:46; loop auto-started r11_..._g15_s2 (trainer PID 20080, seed 2), fold 1 GWC epoch 33/40, GPU 99%, ~32 s/epoch, ETA ~06:30 17 Dec. No restart this run.
- Re-seed s1 verdict: NOT promoted. mvgated median 1.30 vs 1.35 m, within 1 m 36.5 vs 38.6 (no move 34.9), worse>0.3m: none (22 colonies). Seed noise about 0.05 m / 2 points.
- Best still r11. Site numbers unchanged (refreshed 23:06); no site files changed. STATUS_3 pushed 14f9fc8 (NEEDS YOU kept: night restart + logon).
- NEXT: follow re-seed s2; re-place only if PROMOTED.## 2026-12-16 22:36 - check-in: no new ID (113 handled); r11 re-seed final model
- Training: v10_loop PID 19096 / trainer 3280 alive (since 15:56 / 16:16), GPU 38% sampled, ~32 s/epoch, no restart this run. All re-seed folds done; final [ALL] model epoch 20/40, ETA ~22:46, then verdict.
- Re-seed South City I (143 blocks, 52 bad): mvgated 1.78 vs 1.14 m no move, within 1 m 21.7 vs 46.2 (worse; AUC 0.68). Sushant Lok I (275 blocks, 122 bad): 1.30 vs 1.82 m, 35.6 vs 29.5 (better; AUC 0.72). Re-seed SUMMARY: mvgated median 1.24 m, within 1 m 43.3 (no move 42.0), within 2 m 77.9.
- Best still r11. Site numbers unchanged (refreshed 22:36); no site files changed. STATUS_3 pushed c228fa5 (NEEDS YOU kept: night restart + logon).
- NEXT: read re-seed verdict in promotion_log; re-place only if PROMOTED.
