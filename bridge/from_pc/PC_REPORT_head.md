## 2026-12-12 17:38 - check-in: no new ID (113 handled); r14 fold 10/25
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
- Site numbers unchanged; no site files changed. STATUS_3 pushed e6b8563.
- NEXT: follow r14 folds; r14 verdict (vs r11) at end of round.
## 2026-12-12 02:10 - check-in: r13 FINISHED, NOT PROMOTED; r14 started 01:59
- r13 done 01:59. Not promoted (head-gated, 22 colonies shared with r11): median 1.37 vs r11 1.35 m, within 1 m 37.2 vs 38.6% (no move 34.9); no colony worse by >0.3 m. Sushant Lok 1 (last fold): within 1 m 34.9 vs no move 29.5, median 1.37 vs 1.82 m (better; red AUC 0.71). All 24 colonies: median 1.37 vs 1.44 m, within 1 m 40.8 vs 37.1, within 2 m 71.2.
- Training: v10_loop PID 3780 alive, trainer PID 7820 on r14_r18_e40_red2_mv1_s5_g18 (gold v18, 25 folds), GWC epoch 14/40 at 02:06, GPU 99%. ETA ~07:00-08:00; then r15 (gold v20). r11 stays best.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 22096c5.
- NEXT: follow r14 folds; r14 verdict at end of round.## 2026-12-12 01:40 - check-in: G3 dry run (ID 112 step 2) DONE and pushed; r13 on last fold
- G3 dry run finished 01:10 (4 min after resume): 1,868 red of 3,983 blocks (19,925 of 47,095 plots); unchecked 1,049/2,372, draft 565/1,214, GMDA draft 254/397. Report only, no site change. Pushed as bridge\from_pc\G3_DRYRUN_ID112.md (f556c97). ID 112/113 now fully done.
- Training: v10_loop PID 3780 alive, GPU 99%. r13 Malibu Town: within 1 m 23.5 vs no move 24.5, median 1.74 vs 2.28 m (AUC 0.76). South City I: 19.6 vs 46.2, median 1.70 vs 1.14 m (worse; AUC 0.69). Pooled 22 folds (1,966 blocks): median 1.31 vs 1.38 m, within 1 m 41.6 vs 38.2, within 2 m 71.9. Sushant Lok 1 (last fold) epoch 27/40, ETA ~01:50; then r14, r15.
- Site numbers unchanged; no site files changed. STATUS_3 pushed f556c97.
- NEXT: r13 verdict (promotion rules vs r11) next run.## 2026-12-12 01:10 - check-in: both jobs stopped 00:08 (Valorant), restarted; no new ID (113 handled)
- Training: trainer and G3 dry run both stopped 00:08-00:09 with no error; Riot/Vanguard was active (vgk unloaded 01:01:59, RiotClient started 01:02), same pattern as before. The 00:36 bridge run restarted both (trainer 00:37/00:40, G3 00:39) but they stopped again ~00:41 when that run ended (its log is empty). Watchdog restarted v10_loop 01:05 (PID 3780, trainer 7888), r13 Malibu Town resumed at epoch 38/40, GPU 100%. ~1 h lost. r13 ETA ~02:00-02:30, then r14, r15.
- G3 dry run restarted 01:06 detached (PID 15780, BelowNormal), log bridge_logs\g3_dryrun_id112_20261212_0106.log; resumed from parts, 77/207 at 01:07 (remaining industrial/HSVP pockets are 0-block).
- r13 metrics unchanged since 00:10. Site numbers unchanged; no site files changed. STATUS_3 pushed a62ec3c.
- NEXT: r13 verdict at end of round; push G3_DRYRUN_ID112.md when the dry run finishes.## 2026-12-12 00:10 - check-in: no new ID (113 handled); r13 fold 22/23; G3 dry run 47/207
- Training: v10_loop PID 11064 alive (since 23:35), GPU 98%, no restarts since. r13 DLF Phase 5 (23:51): within 1 m 10.5 vs no move 26.3, median 1.96 vs 1.48 m (worse; red AUC 0.65). r13 pooled 21 colonies (1,721 blocks): median 0.93 vs 1.38 m, within 1 m 44.5 vs 38.3, within 2 m 73.6. Malibu Town epoch 32/40; ETA ~01:00-01:30, then r14, r15.
- G3 dry run PID 7304 alive: 47/207 slugs at 00:05 (Palam Vihar draft 118/466 red, S106/109 68/109, S70 54/88, S99 41/85; DLF Garden City skipped blocks >250 m; Manesar M1 + HSVP revd plan blank imagery).
- Site numbers unchanged; no site files changed. STATUS_3 pushed d768daf.
- NEXT: r13 verdict at end of round; push G3_DRYRUN_ID112.md when the dry run finishes.
## 2026-12-11 23:45 - check-in: trainer died 23:10 (restarted), G3 dry run restarted detached
- Training: the trainer stopped at 23:10:12 with no error, the same second the 23:05 bridge session exited (likely killed with that session's process tree). Watchdog restarted v10_loop 23:35 (PID 11064); r13 DLF Phase 5 resumed from epoch 7 (~25 min lost). GPU 99%. r13 DLF Phase 4 (23:06): within 1 m 25.2 vs no move 29.7, median 1.86 vs 1.83 m (worse; red AUC 0.65). ETA ~02:00-03:00; then r14, r15.
- ID 112 step 2 G3 dry run: the 23:05 session's run was cut off after 2 slugs (GMDA draft S52: 24/24 red; S10: 1/44 red). Restarted 23:45 detached with Start-Process (PID 7304, BelowNormal, CPU only, r11 head, thr logit 1.1), log bridge_logs\g3_dryrun_id112_20261211_2345.log; 207 slugs (130 GMDA draft, 40 unchecked, 37 draft; 64 rough-fill slugs excluded). A WMI-launched attempt at 23:40 got a Ctrl+C right away.
- Site numbers unchanged; no site files changed. STATUS_3 pushed b722514.
- NEXT: when G3 finishes, push G3_DRYRUN_ID112.md; r13 verdict at end of round.
## 2026-12-11 22:52 - ID 112/113: steps 1, 3, 4 + item 6 DONE; step 2 (G3 dry run) pending; .last_pc_id = 113
- POWER LOSS 20:08: unclean (System event 41 + 6008 "previous shutdown at 8:08:07 PM was unexpected"): power cut or hard crash, NOT a manual shutdown this time. Booted 20:42; the 30-min task only ran again at 22:36. The 20:05 run was cut off after step 1.
- Training: watchdog restarted v10_loop 22:36, but r13's checkpoint ck_dlf_phase4.pt was corrupted by the power loss ("failed finding central directory") and the trainer hung after the error. Renamed it to ck_dlf_phase4.pt.corrupt_poweroff_20261211, killed the hung trainer; the loop retried 22:42 and DLF Phase 4 restarted from epoch 0 (lost ~13 min of training). GPU 99%. r13 DLF Phase 3 (19:55): within 1 m 10.7 vs no move 11.2, median 2.72 vs 2.74 m (no gain; red AUC 0.53). New r13 ETA ~01:30-02:30; then r14, r15.
- Step 1 G1 LEARNED (coverage\id112\G1_LEARNED.md, tools\house_check_id112.py; written 20:07): truth = start->checked offset > 2 m. Pooled 24 colonies, 2,241 blocks: AUC 0.76, agreement 72.0% vs all-ok baseline 65.7%; non-DLF 78.3% (baseline 75.9%); DLF 59.2% (45.0%). User's 9: AUC 0.69, agreement 62.8% (baseline 51.3%), good passed 86.2%, bad caught 38.1%. G1 with learned check: 62.8% (target 90%) -> LATE by 27.2 points. DLF 4/5, Malibu, SC1, SL1 use r11 folds (r13 not finished).
- Step 3 S52 -> GOLD v20 (coverage\id112\GOLD_INDEX_v20.md, tools\v10_build_s52_id112.py): start = 6 Dec pack sent to Jatin (plot_uid match 2,609/2,609); only blocks with every plot fixed and not red: 50 blocks, 844 plots. Residual median 0.00 m, within 1 m 88.0% -> gate PASS -> v20 = v19 + S52; v10_train.py GOLD_V20 (gold_v>=20 only, backup kept); r15_r18_e40_red2_mv1_s6_g20 queued after r14. CAVEAT: 44 of 50 blocks were not moved (the blocks that needed moves are red and excluded), so S52 mostly adds "no move" examples.
- Step 4 G5 (coverage\id112\G5_FORECAST.md, tools\g5_forecast_id112.py): 22 checked slugs, 28,685 plots; 3,109 red plots in 320 red blocks (S52 1,529, S45 437, S17 276, S10A 178, S21 129 ...); 2,467 of them in 155 blocks with no checked plot. G5 at 28 Dec: 3,109 red plots, ~1.5 checker-days at Jatin's 2,078/day (optimistic: red plots are the hard ones).
