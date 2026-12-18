## 2026-12-18 20:27 - check-in: no new ID (113 handled); PC restarted twice, r17 resumed at fold 5 epoch 30
- Training: v10_loop PID 8076 died at 19:45 when the PC was restarted from the Start menu (event 1074, 19:45:56). Windows Security (SecurityHealthService) restarted the PC again at 20:09 (boot 20:10). The watchdog restarted the loop at 20:08 and again at 20:19 (PID 1524, trainer 17544). r17_r34_e40_red2_mv1_g20 resumed S17 (fold 5/27) from its checkpoint at epoch 30 (20:23). GPU 100%, ~47 s/epoch. ETA ~06:30-09:30 19 Dec. Lost ~35 min. Riot Client open.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed b0815a2 + 27a81fd (NEEDS YOU kept: sign-in expiry 20-23 Dec; added: PC restarts 19:45/20:09).
- NEXT: follow r17; re-place only if PROMOTED.
## 2026-12-18 19:36 - check-in: no new ID (113 handled); r17 fold 5
- Training: v10_loop PID 8076 alive (since 17:36), GPU 99%, ~39 s/epoch, no restart this run. r17_r34_e40_red2_mv1_g20 fold 5/27 (S17) epoch 15/40, ETA ~06:00-09:00 19 Dec. Riot Client still open.
- r17 S15I (31 blocks, 0 bad): mvgated 0.84 vs 0.98 m no move, within 1 m 67.7 vs 58.1 (better). 3 of 4 folds better so far.
- Best still r11. Site numbers refreshed (unchanged); no site files changed. STATUS_3 pushed 1ec8eb0 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- NEXT: follow r17; re-place only if PROMOTED.
## 2026-12-18 19:06 - check-in: no new ID (113 handled); r17 fold 4
- Training: v10_loop PID 8076 alive (since 17:36), GPU 100%, ~40 s/epoch, no restart this run. r17_r34_e40_red2_mv1_g20 fold 4/27 (S15I) epoch 10/40, ETA ~06:00-09:00 19 Dec. Riot Client still open.
- r17 S10A (81 blocks, 5 bad): mvgated 0.84 vs 0.98 m no move, within 1 m 64.2 vs 53.1 (better; red AUC 0.45). 2 of 3 folds better so far.
- Best still r11. Site numbers refreshed (unchanged); no site files changed. STATUS_3 pushed 5536e56 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- NEXT: follow r17; re-place only if PROMOTED.
## 2026-12-18 18:37 - check-in: no new ID (113 handled); r17 fold 3
- Training: v10_loop PID 8076 alive (since 17:36), GPU 99%, ~39 s/epoch, no restart this run. r17_r34_e40_red2_mv1_g20 fold 3/27 (S10A) epoch 4/40, ETA ~06:00-09:00 19 Dec. Riot Client still open.
- r17 GWC: mvgated 0.97 vs 0.97 m no move, within 1 m 55.9 vs 50.9 (better). RWC (77, 5 bad): 0.79 vs 0.67 m, 64.9 vs 71.4 (worse; red AUC 0.83).
- Best still r11. Site numbers refreshed (unchanged); no site files changed. STATUS_3 pushed 43e11b8 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- NEXT: follow r17; re-place only if PROMOTED.
## 2026-12-18 18:08 - check-in: no new ID (113 handled); r17 fold 1 running
- Training: v10_loop PID 8076 alive (since 17:36), no restart this run. r17_r34_e40_red2_mv1_g20 fold 1/27 (GWC) epoch 38/40 at 18:05, ~39-47 s/epoch, ETA ~06:00-09:00 19 Dec. Riot Client open since 16:35 (risk of a crash like 00:36).
- Best still r11 (no new promotion_log line). Site numbers refreshed (status3_id83, unchanged); no site files changed. STATUS_3 pushed fe26143 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- Note: stray untracked file "113" in site_repo (not committed, left alone).
- NEXT: follow r17; re-place only if PROMOTED.
## 2026-12-18 17:40 - check-in: no new ID (113 handled); r11 re-seed s3 done, not promoted; queued r17
- Re-seed s3 finished 17:33: not promoted. Move gate on: median 1.34 vs 1.35 m, within 1 m 37.6 vs 38.6% (no move 34.9), no colony worse by >0.3 m (22 common). Three re-seeds of r11 gave medians from 1.30 to 1.40 m, so the seed noise is ~0.1 m.
- The loop had run out of work ("best re-seeded 3x", GPU idle). I added r17_r34_e40_red2_mv1_g20 to v10\queue_extra.txt (resnet34 + move head, gold v20 = 28 colonies, 2,345 blocks). I restarted v10_loop (old PID 18764 was only sleeping; new PID 8076) so it started at once (17:36). ~49 s/epoch, 27 folds, ETA ~06:00-09:00 19 Dec. Log: bridge_logs\v10_r17_r34_e40_red2_mv1_g20.log.
- Best still r11. No site files changed. STATUS_3 pushed 0be2019 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- NEXT: follow r17; re-place only if PROMOTED.## 2026-12-18 17:08 - check-in: no new ID (113 handled); PC was off 02:50-16:30, watchdog restarted training 17:05
- Training: v10_loop PID 19132 / trainer 21896 died at 02:49:44 (sushant_lok1 epoch 20/40) when the PC was switched off at 02:50 (event 1074: power off started by winlogon). Boot 16:30. Watchdog restarted the loop at 17:05 (PID 18764, trainer 20252), GPU 100%, resuming r11_..._g15_s3 fold 19/21 (sushant_lok1). ETA ~18:30-19:30 18 Dec. Riot Client open again since 16:35.
- Re-seed s3 south_city1 (143 blocks, 52 bad): mvgated 1.75 vs 1.14 m no move, within 1 m 21.0 vs 46.2 (worse; red AUC 0.67). 12 of 18 folds better so far.
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 17:06); no site files changed. STATUS_3 pushed 4cdfdf9 (NEEDS YOU kept: sign-in expiry 20-23 Dec + PC off at night / Valorant).
- NEXT: follow re-seed s3 to its verdict; re-place only if PROMOTED.## 2026-12-18 02:36 - check-in: no new ID (113 handled); r11 re-seed s3 fold 18
- Training: v10_loop PID 19132 / trainer 21896 alive (watchdog restart 01:05), GPU 99%, ~35 s/epoch, no restart this run. Valorant still open (since 00:59); loop has survived it 1.5 h. r11_..._g15_s3 fold 18/21 (south_city1) epoch 34/40, ETA ~04:00-05:00 18 Dec.
- Re-seed s3 malibu_town (102 blocks, 59 bad): mvgated 1.80 vs 2.28 m no move, within 1 m 23.5 vs 24.5 (better median, slightly worse within 1 m). 12 of 17 folds better so far.
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 02:36); no site files changed. STATUS_3 pushed 17a9446 (NEEDS YOU kept: sign-in expiry + Valorant/power-offs).
- NEXT: follow re-seed s3; re-place only if PROMOTED.
## 2026-12-18 02:06 - check-in: no new ID (113 handled); r11 re-seed s3 fold 17
- Training: v10_loop PID 19132 / trainer 21896 alive (watchdog restart 01:05), GPU 99%, ~33 s/epoch, no restart this run. Valorant still open (since 00:59); loop has survived it 1 h. r11_..._g15_s3 fold 17/21 (malibu_town) epoch 23/40, ETA ~04:00-05:00 18 Dec.
- Re-seed s3 dlf_phase5 (38 blocks, 14 bad): mvgated 2.07 vs 1.48 m no move, within 1 m 13.2 vs 26.3 (worse; red AUC 0.60). 11 of 16 folds better so far.
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 02:05); no site files changed. STATUS_3 pushed 71d49ff (NEEDS YOU kept: sign-in expiry + Valorant/power-offs).
- NEXT: follow re-seed s3; re-place only if PROMOTED.
## 2026-12-18 01:36 - check-in: no new ID (113 handled); r11 re-seed s3 fold 16
- Training: v10_loop PID 19132 / trainer 21896 alive (watchdog restart 01:05), GPU 99%, ~36 s/epoch, no restart this run. Valorant is still open (since 00:59) but the loop has survived it so far. r11_..._g15_s3 fold 16/21 (dlf_phase5) epoch 2/40, ETA ~04:00-05:00 18 Dec.
- Re-seed s3 dlf_phase3 (242 blocks, 162 bad): mvgated 2.64 vs 2.74 m no move, within 1 m 11.6 vs 11.2 (better; red AUC 0.53). dlf_phase4 (111, 52 bad): 1.92 vs 1.83 m, 25.2 vs 29.7 (worse; red AUC 0.61).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 01:36); no site files changed. STATUS_3 pushed 901cc92 (NEEDS YOU kept: sign-in expiry + Valorant/power-offs).
- NEXT: follow re-seed s3; re-place only if PROMOTED.
## 2026-12-18 01:10 - check-in: no new ID (113 handled); loop died 00:36 (Valorant), watchdog restarted 01:05
- Training: old v10_loop PID 16476 / trainer 8056 died at 00:36:03 with no error. Riot Client had started at 00:31 and Valorant is open again (00:59). No reboot. The watchdog restarted the loop at 01:05 (PID 19132, trainer 21896). It resumed r11_..._g15_s3 fold 14/21 (dlf_phase3) at epoch 32/40, GPU 100%. ETA ~03:30-05:00 18 Dec.
- The 00:36 bridge run exited after ~5 s and wrote no entry. Its stderr has only a warning: the Claude sign-in expires 20-23 Dec. I added this under NEEDS YOU (run "claude setup-token").
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 827f1e7.
- NEXT: follow re-seed s3 (check it survives Valorant); re-place only if PROMOTED.
## 2026-12-18 00:08 - check-in: no new ID (113 handled); r11 re-seed s3 fold 14
- Training: v10_loop PID 16476 / trainer 8056 alive (since 20:04), ~21 s/epoch, no restart this run. r11_..._g15_s3 fold 14/21 (dlf_phase1) epoch 33/40, ETA ~02:00-03:00 18 Dec.
- Re-seed s3 S45 (97 blocks, 15 bad): mvgated 1.05 vs 1.38 m no move, within 1 m 48.5 vs 35.1 (better). S9A (58, 4 bad): 0.66 vs 0.71 m, 72.4 vs 70.7 (better; red AUC 0.83).
- Best still r11 (no new promotion_log line). Site numbers unchanged (refreshed 00:07); no site files changed. STATUS_3 pushed c7ad03b (NEEDS YOU kept: night power-offs).
- NEXT: follow re-seed s3; re-place only if PROMOTED.
## 2026-12-17 23:36 - check-in: no new ID (113 handled); r11 re-seed s3 fold 12
- Training: v10_loop PID 16476 / trainer 8056 alive (since 20:04), GPU 100%, ~23 s/epoch, no restart this run. r11_..._g15_s3 fold 12/21 (S45) epoch 34/40, ETA ~02:00-04:00 18 Dec.
- Re-seed s3 S31_32A (52 blocks, 8 bad): mvgated 0.87 vs 1.02 m no move, within 1 m 59.6 vs 46.2 (better). S42 (42, 18 bad): 1.27 vs 1.42 m, 38.1 vs 38.1 (better median; red AUC 0.74).
