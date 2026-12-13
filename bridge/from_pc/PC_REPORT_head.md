## 2026-12-13 18:40 - check-in: no new ID (113 handled); r14 fold 19/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 100%, no restart this run. Valorant still open (since 17:59).
- r14 S44 (15 blocks): median 3.31 vs 0.00 m with no move, within 1 m 6.7 vs 60.0 (much worse: moved 100% of blocks; red AUC 0.66). S45 (97 blocks): median 0.84 vs 1.38 m, within 1 m 59.8 vs 35.1 (better; r13 0.89, r11 0.87). On 17 colonies: r14 0.83 m / w1 61.9% / w2 88.6%. S9A epoch 4/40. ETA ~21:30-22:30; then r15 (gold v20).
- Note: status3_id83.py prints only the first 6000 chars; read coverage\status3_numbers.json for the full numbers. Site numbers unchanged; no site files changed. STATUS_3 pushed 5f5e9e2.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-13 18:10 - check-in: no new ID (113 handled); r14 fold 17/25; trainer stopped 17:36, watchdog restarted 18:05
- Training: v10_loop PID 7556 / trainer 8120 stopped ~17:36 during S44 epoch 29 (Google Drive and Razer services were stopped at the same time; Valorant/vgk started 17:37-17:59). The watchdog restarted it at 18:05 (PID 14852, trainer 17544) and S44 resumed at epoch 29. GPU 100%. ~30 min lost.
- r14 S42: median 1.13 vs 1.42 m with no move, within 1 m 42.9 vs 38.1, within 2 m 78.6 vs 57.1 (better; red AUC 0.76). On the 15 colonies so far, r14 is 0.74 m / w1 63.1% (r13 0.77 / 62.4% on 14; r11 0.83 / 59.1% on 12). ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 1795752 (NEEDS YOU: Valorant / power-offs kill training).
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-13 17:08 - check-in: no new ID (113 handled); r14 fold 16/25
- Training: v10_loop PID 7556 / trainer PID 8120 alive (since 16:31), GPU 100%, no restart this run. r14 S39: median 0.83 vs 0.58 m no move, within 1 m 67.7 vs 72.6 (worse; r13 0.78; red AUC 0.79). S40: median 0.65 vs 0.43 m, within 1 m 69.6 vs 80.4 (worse; r13 0.62; red AUC 0.68). S42 epoch 1/40 (~26 s/epoch). ETA ~21:00-22:00; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed b1a86f6.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-13 16:38 - check-in: no new ID (113 handled); r14 fold 14/25
- Training: v10_loop PID 7556 / trainer PID 8120 alive (since 16:31), GPU 100%, no restart this run. S39 epoch 14/40 (~27 s/epoch). ETA ~21:00-22:00; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 71d94c1.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-13 16:35 - check-in: no new ID (113 handled); PC was off 12 Dec 19:01 -> 13 Dec 15:32; r14 resumed, fold 14/25
- The PC had a clean manual shutdown at 19:01 on 12 Dec (event 1074, winlogon; Valorant had been open since 15:02) and booted at 15:32 today. About 20.5 h of training lost. The watchdog restarted v10_loop at 16:31 (PID 7556, trainer 8120). S39 resumed from its checkpoint at epoch 8/40.
- r14 S32_34 (6 blocks): median 1.96 vs 2.18 m with no move, within 2 m 50 vs 33% (red AUC 0.25, tiny sample). Same 11 colonies: r14 0.74 m / w1 ~64% vs r11 0.83 / 60.1%, r13 0.77 / 63.1%. ETA ~21:00-22:00; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed b55fcb9 (NEEDS YOU: keep the PC on overnight / check power).
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 18:38 - check-in: no new ID (113 handled); r14 fold 13/25
- Training: v10_loop PID 18208 / trainer PID 15624 alive (since 17:05), GPU 99%, no restart this run. r14 S31_32A: within 1 m 65.4 vs no move 46.2, median 0.70 vs 1.02 m (better; red AUC 0.62). Same 11 colonies: r14 median 0.74 / w1 64.0% vs r11 0.83 / 60.1%, r13 0.77 / 63.1%. S32_34 epoch 14/40 (~48 s/epoch). ETA ~22:30-23:30; then r15 (gold v20). Valorant still open since 15:02.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 6a51137.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 18:08 - check-in: no new ID (113 handled); r14 fold 12/25
- Training: v10_loop PID 18208 / trainer PID 15624 alive (since 17:05), GPU 98%, no restart this run. r14 S27_28: within 1 m 74.5 vs no move 62.7, median 0.72 vs 0.82 m (better; red AUC 0.87). Same 10 colonies: r14 median 0.74 / w1 63.9% vs r11 0.83 / 59.6%, r13 0.77 / 62.6%. S31_32A epoch 10/40. ETA ~22:30-23:30; then r15 (gold v20). Valorant still open since 15:02.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 0c48d03.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.## 2026-12-12 17:38 - check-in: no new ID (113 handled); r14 fold 10/25
- Training: v10_loop PID 18208 / trainer PID 15624 alive (since 17:05), GPU 99%, no restart this run. r14 S23A: within 1 m 67.8 vs no move 64.4, median 0.74 vs 0.76 m (slightly better; red AUC 0.48). Same 9 colonies: r14 median 0.85 / w1 62.9% vs r11 0.84 / 59.0%, r13 0.87 / 62.2%. S27_28 epoch 10/40. ETA ~22:30-23:30; then r15 (gold v20). Valorant still open since 15:02.
- Site numbers unchanged; no site files changed. STATUS_3 pushed fc2c566.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 17:10 - check-in: no new ID (113 handled); r14 fold 9/25; loop stopped ~17:01, watchdog restarted 17:05
- Training: v10_loop PID 16616 stopped silently ~17:01 (S23A epoch 9; empty stderr, no app/system errors; Valorant open since 15:02). Watchdog restarted it 17:05 (PID 18208, trainer 15624), resumed at epoch 9, GPU 93%. ~4 min lost.
- r14 S23: within 1 m 61.8 vs no move 66.2, median 0.87 vs 0.78 m (worse; red AUC 0.80). Same 8 colonies: r14 median 0.85 / w1 62.3% vs r11 0.83 / 58.8%, r13 0.87 / 61.1%. ETA ~22:30-23:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed f62edcd.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.## 2026-12-12 16:36 - check-in: no new ID (113 handled); r14 fold 7/25
- Training: v10_loop PID 16616 alive (since 15:01), trainer PID 18492 (since 15:11), GPU 98%, no restarts since 15:11. r14 S21: within 1 m 54.6 vs no move 35.1, median 0.89 vs 1.25 m (red AUC 0.91). S22: 63.6 vs 40.9, median 0.71 vs 1.09 m. Same 7 colonies: r14 median 0.85 / w1 62.4% vs r11 0.83 / 59.5%. S23 epoch 12/40. ETA ~22:00-23:00; then r15 (gold v20).
- Note: status3_id83.py needs venv\Scripts\python.exe (system python has no numpy). Site numbers unchanged; no site files changed. STATUS_3 pushed 2b25ebd.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 16:07 - check-in: no new ID (113 handled); r14 fold 6/25
- Training: v10_loop PID 16616 alive (since 15:01), trainer PID 18492 (since 15:11), GPU 99%, no restarts since 15:11. r14 S15I: within 1 m 74.2 vs no move 58.1, median 0.67 vs 0.98 m. S17: 43.1 vs 30.6, median 1.09 vs 1.44 m (red AUC 0.85). Same 5 colonies: r14 median 0.71 / w1 64.7% vs r11 0.78 / 62.2%. S21_22 epoch 9/40. ETA ~22:00-23:00; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 4dcf2fe.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 15:36 - check-in: no new ID (113 handled); r14 fold 4/25
- Training: v10_loop PID 16616 alive (since 15:01), trainer PID 18492 (since 15:11), GPU 99%, no restarts since 15:11. r14 S15I epoch 37/40 at 15:35. ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 8ebb599.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 15:20 - check-in: POWER LOSS 03:07 (PC off until 14:50); r14 resumed, fold 4/25 restarted
- The PC went off without a clean shutdown at 03:07:31 (System event 41 + 6008), during the 03:05 bridge run, and booted at 14:50. Second power loss in 2 days -> NEEDS YOU in STATUS_3 (check power/UPS). ~12 h of training lost.
- The watchdog restarted v10_loop at 15:01 (PID 16616), but r14's ck_S15I.pt (written 03:07:30) was corrupt ("failed finding central directory") and the trainer hung. Renamed it to ck_S15I.pt.corrupt_poweroff_20261212 and killed the hung trainer. The loop retried at 15:11 and S15I restarted from epoch 0; GPU 100%. r14: 3/25 folds done (GWC, RWC, S10A; metrics as in the 03:07 entry). ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 705f7fa.
- NEXT: follow r14 folds; r14 verdict (vs r11) at the end of the round.
## 2026-12-12 03:07 - check-in: no new ID (113 handled); r14 fold 4/25
- Training: v10_loop PID 3780 alive (since 01:05), trainer PID 7820 (since 01:59), GPU 97%, no restarts since 01:05. r14 Sector 10A: within 1 m 81.5 vs no move 53.1, median 0.61 vs 0.98 m (better; red AUC 0.41). S15I epoch 34/40. ETA ~08:30-09:00; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 21ef01e.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.## 2026-12-12 02:37 - check-in: no new ID (113 handled); r14 fold 3/25
- Training: v10_loop PID 3780 alive (since 01:05), trainer PID 7820 (since 01:59), GPU 100%, no restarts since 01:05. r14 Greenwood City: within 1 m 57.6 vs no move 50.8, median 0.85 vs 0.97 m (better). Raheja Woods: 68.8 vs 71.4, median 0.71 vs 0.67 m (slightly worse; red AUC 0.87). S10A epoch 4/40. ~17 min/fold -> ETA ~08:30-09:00; then r15 (gold v20).
