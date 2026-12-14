## 2026-12-14 21:08 - check-in: no new ID (113 handled); r15 NOT promoted; r11_s1 re-seed running, r16 (gold v20) queued
- r15 verdict (promotion_log 20:39): not promoted. Median 1.35 vs 1.35 m (r11), within 1 m 36.6 vs 38.6, worse>0.3m none (22 colonies). Best stays r11. No re-placement, no site push.
- Training: v10_loop PID 6108 alive (since 16:35); the queue was empty, so the loop auto-started the best re-seed r11_r18_e40_red2_mv1_g15_s1 (trainer PID 21056, 20:40, gold v15, 21 folds), RWC epoch 8/40, GPU 99%, ~32 s/epoch. ETA ~01:00-02:00 15 Dec. Valorant still open.
- Queued r16_r18_e40_red2_mv1_s7_g20 in v10\queue_extra.txt (r11 config, seed 7, latest gold v20) so the next round uses the newest gold.
- Site numbers unchanged. STATUS_3 pushed 6faf0ec (NEEDS YOU kept).
- NEXT: r11_s1 verdict ~01:00-02:00; then r16 starts automatically; re-place only if PROMOTED.## 2026-12-14 20:36 - check-in: no new ID (113 handled); r15 all folds done, final model 32/40
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 99%, no restart this run. Valorant still open, ~39 s/epoch.
- r15 Sushant Lok I (275 blocks, 122 bad): mvgated 1.35 vs 1.82 m no move, within 1 m 34.9 vs 29.5, within 2 m 67.3 vs 55.6 (better; red AUC 0.70). r15 all folds (status3 json, 28 colonies, 2,345 blocks): 1.39 vs 1.44 m, within 1 m 39.7 vs 37.7, within 2 m 70.4 vs 65.3. Final ALL model epoch 32/40; verdict ~20:45-21:00.
- Site numbers unchanged; no site files changed. STATUS_3 pushed d69435d (NEEDS YOU kept).
- NEXT: read r15 verdict in promotion_log; re-place + smoke test + push only if PROMOTED.
## 2026-12-14 20:06 - check-in: no new ID (113 handled); r15 fold 27/27 (last)
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 99%, no restart this run. Valorant still open, ~35 s/epoch.
- r15 South City I (143 blocks, 52 bad): mvgated 1.74 vs 1.14 m no move, within 1 m 24.5 vs 46.2, within 2 m 62.2 vs 63.6 (worse; moved 90%; red AUC 0.71). Sushant Lok I epoch 24/40. r15 so far (status3 json, 27 colonies, 2,070 blocks): 1.55 vs 1.38 m, within 1 m 40.2 vs 38.8, within 2 m 70.8 vs 66.6. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 66551ce (NEEDS YOU kept).
- NEXT: final model + verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 19:36 - check-in: no new ID (113 handled); r15 fold 26/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 100%, no restart this run. Valorant still open, ~36 s/epoch.
- r15 Malibu Town (102 blocks, 59 bad): mvgated 1.88 vs 2.28 m no move, within 1 m 24.5 vs 24.5, within 2 m 52.9 vs 42.2 (better; red AUC 0.72). South City I epoch 13/40. r15 so far (status3 json, 26 colonies, 1,927 blocks): 1.06 vs 1.42 m, within 1 m 41.5 vs 38.3, within 2 m 71.5 vs 66.8. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed ea9819d (NEEDS YOU kept).
- NEXT: follow last fold + final model; verdict from promotion_log; re-place only if PROMOTED.
## 2026-12-14 19:08 - check-in: no new ID (113 handled); r15 fold 25/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 100%, no restart this run. Valorant still open, ~34 s/epoch.
- r15 DLF Phase 4 (111 blocks, 52 bad): mvgated 1.78 vs 1.83 m no move, within 1 m 28.8 vs 29.7, within 2 m 57.7 vs 53.2 (about no-move; red AUC 0.64). DLF Phase 5 (38 blocks, 14 bad): 1.96 vs 1.48 m, within 1 m 15.8 vs 26.3 (worse; moved 97%). Malibu Town epoch 2/40. r15 so far (status3 json, 25 colonies, 1,825 blocks): 1.01 vs 1.38 m, within 1 m 42.4 vs 39.1, within 2 m 72.4 vs 68.2. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 35234db (NEEDS YOU kept).
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.
## 2026-12-14 18:37 - check-in: no new ID (113 handled); r15 fold 23/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 100%, no restart this run. Valorant still open, ~37 s/epoch.
- r15 DLF Phase 3 (242 blocks, 162 bad): mvgated 2.68 vs 2.74 m no move, within 1 m 9.1 vs 11.2, within 2 m 32.2 vs 33.1 (about no-move; red AUC 0.53). DLF Phase 4 epoch 38/40. r15 so far per status3 (23 colonies, 1,676 blocks): 0.97 vs 1.25 m, within 1 m 43.9 vs 40.0, within 2 m 73.9 vs 69.3. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 0d4c753 (NEEDS YOU kept).
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 18:06 - check-in: no new ID (113 handled); r15 fold 22/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 99%, no restart this run. Valorant still open, ~35 s/epoch.
- r15 DLF Phase 2 (140 blocks, 79 bad): mvgated 1.79 vs 2.34 m no move, within 1 m 20.0 vs 17.1, within 2 m 55.7 vs 43.6 (better; red AUC 0.77). DLF Phase 3 epoch 26/40. r15 so far (22 colonies, 1,434 blocks): ~0.93 vs 1.02 m, within 1 m 46.2 vs 44.8, within 2 m 80.3 vs 75.5. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 808820b (NEEDS YOU kept).
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.
## 2026-12-14 17:40 - check-in: no new ID (113 handled); r15 fold 21/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 99%, no restart this run. Valorant still open, ~40 s/epoch.
- r15 DLF Phase 1 (206 blocks, 98 bad): mvgated 1.53 vs 1.95 m no move, within 1 m 30.1 vs 16.5, within 2 m 69.9 vs 52.4 (better). DLF Phase 2 epoch 17/40. r15 so far (21 colonies, 1,294 blocks): ~0.96 vs 0.98 m, within 1 m 49.1 vs 47.8, within 2 m 83.0 vs 78.9. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed c70a9d6 (NEEDS YOU kept). Note: status3_id83.py needs venv\Scripts\python.exe (system python has no numpy).
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.
## 2026-12-14 17:08 - check-in: no new ID (113 handled); r15 fold 20/27
- Training: v10_loop PID 6108 / trainer 8040 alive (since 16:35), GPU 99%, no restart this run. Valorant still open, ~38 s/epoch.
- r15 Sector 9A (58 blocks): mvgated 0.64 vs 0.71 m no move, within 1 m 69.0 vs 70.7, within 2 m 96.6 vs 93.1 (red AUC 0.80). DLF Phase 1 epoch 11/40. r15 so far (20 colonies, 1,088 blocks): 0.91 vs 0.97 m, within 1 m 52.7 vs 53.8, within 2 m 85.5 vs 83.9. Round ETA ~20:30-21:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 5a82b9a (NEEDS YOU kept). Note: status3_id83.py stdout is cut at 6000 chars; read coverage\status3_numbers.json instead.
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.
## 2026-12-14 16:38 - check-in: no new ID (113 handled); training died 16:07, watchdog restarted 16:35
- Training stopped at 16:07 (S9A epoch 6/40), 1 minute before Valorant started (16:08; PC not rebooted, boot 15:07). This is the known Valorant problem. At 16:35 the watchdog restarted v10_loop (PID 6108, trainer 8040), and S9A resumed from epoch 6. GPU 99%. About 30 min lost.
- r15 numbers unchanged (19 colonies, 1,030 blocks): mvgated 0.94 vs 0.98 m no move, within 1 m 51.7 vs 52.8, within 2 m 84.9 vs 83.4. Round ETA now ~20:00-21:00 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 459c5fc (NEEDS YOU now covers the shutdown and the Valorant stop).
- NEXT: follow r15 folds; get the verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 16:06 - check-in: no new ID (113 handled); r15 fold 19/27
- Training: v10_loop PID 16804 / trainer 15644 alive (since 15:46), GPU 42% at check (fold switch), no restart this run. ~26 s/epoch.
- r15 Sector 55-56 (33 blocks, 31 bad): mvgated 10.62 vs 11.05 m no move, within 1 m 3 vs 3 (GMDA ~11 m off, beyond the model; red AUC 0.87). Sector 9A epoch 2/40. r15 so far (19 colonies, 1,030 blocks): 0.94 vs 0.98 m, within 1 m 51.7 vs 52.8, within 2 m 84.9 vs 83.4. Round ETA ~19:30-20:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed bdbf3fc (NEEDS YOU about shutdowns kept).
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 15:55 - check-in: PC was OFF 04:46-15:07; training resumed, r15 fold 18/27
- The PC had a clean manual shutdown at 04:46 (event 1074, winlogon). Valorant/vgk had closed at 04:40. It booted at 15:07, so about 11 h of training were lost. At 15:46 the watchdog restarted v10_loop (PID 16804, trainer 15644), and Sector 55-56 resumed from its checkpoint at epoch 3/40 (~27 s/epoch).
- r15 Sector 52 (50 blocks, finished 04:44): mvgated 0.97 vs 0.00 m no move, within 1 m 52 vs 88. This is worse than no move (82% of blocks moved; red AUC 0.80). r15 so far (18 colonies, 997 blocks): 0.94 vs 0.98 m, within 1 m 53.4 vs 54.5, within 2 m 87.6 vs 86.0. Round ETA ~19:30-20:30 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 6c5800c, with NEEDS YOU about the shutdowns.
- NEXT: follow r15 folds; get the verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 04:36 - check-in: no new ID (113 handled); r15 fold 17/27
- Training: v10_loop PID 14852 / trainer 18956 alive, GPU 99%, no restart this run. Valorant still open (since 03:25), ~36 s/epoch.
- r15 Sector 45 (97 blocks): mvgated 0.96 vs 1.38 m no move, within 1 m 50.5 vs 35.1 (better; red AUC 0.73). Sector 52 epoch 21/40. r15 so far (17 colonies, 947 blocks, block-weighted): 0.91 vs 0.98 m, within 1 m 53.4 vs 52.7. Round ETA ~09:00-10:00 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed fcd9b6b.
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.## 2026-12-14 04:06 - check-in: no new ID (113 handled); r15 fold 16/27
