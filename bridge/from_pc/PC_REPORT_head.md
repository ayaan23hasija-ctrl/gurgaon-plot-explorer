## 2026-12-12 00:10 - check-in: no new ID (113 handled); r13 fold 22/23; G3 dry run 47/207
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
- Item 6 S52 publish: live sector_52.json = Jatin's zip (2,609 plots, same geometry within 0.1 m, same 1,529 red, 6 not-checked blocks have chk empty). Live holds 16 more house numbers than the zip (kept). Nothing to publish (coverage\id112\S52_COMPARE.md).
- Step 2 G3 DRY RUN not started (needs crops for every unchecked block + a head pass; GPU is busy with r13). Next run starts it on CPU.
- STATUS_3 pushed. No site files changed.
## 2026-12-11 19:36 - check-in: no new ID (111 handled); r13 fold 19/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 84%. r13 DLF Phase 1: within 1 m 29.1 vs no move 16.5, median 1.49 vs 1.95 m (better; within 2 m 70.4 vs 52.4, red AUC 0.73). DLF Phase 2: 21.4 vs 17.1, median 1.79 vs 2.34 m (better; red AUC 0.81). Pooled 18 folds (~1,330 blocks): within 1 m ~53.2 vs ~44.3. DLF Phase 3 epoch 5/40. ETA ~22:00-00:00; r14 queued.
- No new user upload; no S52 checker zip in gold_v10. Site numbers unchanged; no site files changed. STATUS_3 pushed 23f230d.
- NEXT: follow r13 DLF 3-5 + remaining folds; r13 verdict at end; build S52 gold when its zip arrives.
## 2026-12-11 19:06 - check-in: no new ID (111 handled); r13 fold 17/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 100%. r13 S9A: within 1 m 74.1 vs no move 70.7, median 0.59 vs 0.71 m (better; red AUC 0.77). Pooled 16 folds (984 blocks): within 1 m ~62.8 vs ~54.0. DLF Phase 1 epoch 30/40 (DLF folds now running). ETA ~22:00-00:00; r14 queued.
- No new user upload; site numbers unchanged; no site files changed. STATUS_3 pushed 534e5f6.
- NEXT: follow r13 DLF folds; r13 verdict at end; build S52 gold when its zip arrives.
## 2026-12-11 18:38 - check-in: no new ID (111 handled); r13 fold 16/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 89%. r13 S45: within 1 m 59.8 vs no move 35.1, median 0.89 vs 1.38 m (better; within 2 m 91.8 vs 84.5, red AUC 0.75). Pooled 15 folds (926 blocks): within 1 m 62.1 vs 52.9, within 2 m 89.2 vs 86.4, median 0.78 vs 0.98 m. S9A epoch 17/40. ETA ~22:00-00:00; r14 queued.
- No new user upload; no S52 checker zip in gold_v10. Site numbers unchanged; no site files changed. STATUS_3 pushed f01dbf5.
- NEXT: follow r13 folds (DLF folds last); keep the loop alive; build S52 gold when its zip arrives.
## 2026-12-11 18:08 - check-in: no new ID (111 handled); r13 fold 15/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 99%. r13 S40: within 1 m 67.9 vs no move 80.4, median 0.62 vs 0.43 m (worse; only 2 bad blocks). S42: 40.5 vs 38.1, median 1.31 vs 1.42 m (better; within 2 m 73.8 vs 57.1, red AUC 0.73). Pooled 14 folds (829 blocks): within 1 m 62.4 vs 55.0, within 2 m 88.9. S45 epoch 5/40. ETA ~22:00-00:00; r14 queued.
- No new user upload since cd88ebf; no S52 checker zip in gold_v10. Site numbers unchanged; no site files changed. STATUS_3 pushed 9255c20.
- NEXT: follow r13 folds; keep the loop alive; build S52 gold when its zip arrives.
## 2026-12-11 17:38 - check-in: no new ID (111 handled); r13 fold 13/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 99%. r13 S39: within 1 m 64.5 vs no move 72.6, median 0.78 vs 0.58 m (worse; red AUC 0.83). Pooled 12 folds (731 blocks): within 1 m 63.2 vs 54.0, within 2 m 88.9. S40 epoch 34/40. ETA ~22:00-00:00; r14 queued.
- No new user upload since cd88ebf; no S52 checker zip in gold_v10 yet. Site numbers unchanged; no site files changed. STATUS_3 pushed 2371eac.
- NEXT: follow r13 folds; keep the loop alive; build S52 gold when its zip arrives.
## 2026-12-11 17:08 - check-in: no new ID (111 handled); r13 fold 12/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 61%. r13 S31_32A: within 1 m 69.2 vs no move 46.2, median 0.68 vs 1.02 m (better). Pooled 11 folds (669 blocks): within 1 m 63.1 vs 52.3, within 2 m 89.4. S39 epoch 25/40. ETA ~22:00-00:00; r14 queued.
- User upload cd88ebf (16:54): Sector 52 checked on the site. Site now: checked 28,685, unchecked 34,010, draft 60,895, GMDA draft 3,202; numbered 58,782 of 126,792. No S52 checker zip in gold_v10 yet, so no gold v20.
- STATUS_3 pushed. No PC site files changed.
- NEXT: follow r13 folds; keep the loop alive; build S52 gold when its zip arrives.
## 2026-12-11 16:38 - check-in: no new ID (111 handled); r13 fold 11/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 88%. r13 S23A: within 1 m 71.2 vs no move 64.4, median 0.76 vs 0.76 m (mixed; within 2 m 79.7 vs 88.1). S27_28: 66.7 vs 62.7, median 0.65 vs 0.82 m (better). Pooled 10 folds (617 blocks): within 1 m 62.6 vs 52.8, within 2 m 89.3. S31_32A epoch 5/40. ETA ~22:00-00:00; r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 0990ea2.
- NEXT: follow r13 folds; keep the loop alive.## 2026-12-11 16:08 - check-in: no new ID (111 handled); r13 fold 8/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 100%. r13 S21: within 1 m 54.6 vs no move 35.1, median 0.92 vs 1.25 m (better, red AUC 0.89). S22: 68.2 vs 40.9, median 0.55 vs 1.09 m (better). S23: 54.4 vs 66.2, median 0.93 vs 0.78 m (worse). Pooled 8 folds (507 blocks): within 1 m 61.1 vs 50.5, median 0.87 vs 0.98 m (r12 same folds 49.7 / 1.01 m). S23A epoch 13/40. ETA ~22:00-00:00; r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 7dc420a. Note: system python has no numpy; status3_id83.py runs with venv\Scripts\python.exe.
- NEXT: follow r13 folds; keep the loop alive.
## 2026-12-11 15:40 - check-in: no new ID (111 handled); r13 fold 6/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 100%. r13 S15I: within 1 m 71.0 vs no move 58.1, median 0.77 vs 0.98 m (better). S17: 45.8 vs 30.6, median 1.03 vs 1.44 m (better; red AUC 0.88). Pooled 5 folds (320 blocks): within 1 m 64.1 vs 52.5, median 0.77 vs 0.98 m (r12 same folds 50.6 / 1.01 m). S21_22 epoch 20/40. ETA ~22:00-00:00; r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 458fa43.
- NEXT: follow r13 folds; keep the loop alive.## 2026-12-11 15:10 - check-in: no new ID (111 handled); r13 fold 4/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 76%. r13 S10A: within 1 m 81.5 vs no move 53.1, median 0.60 vs 0.98 m (better; gated 53.1, mv-gated 65.4). Pooled 3 folds (217 blocks): within 1 m 69.1 vs 59.0. S15I epoch 27/40. ETA ~22:00-00:00; r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 00d9750.
- NEXT: follow r13 folds; keep the loop alive.## 2026-12-11 14:52 - ID 111 steps 1-4 DONE; .last_pc_id = 111
- Step 1 G4 FORECAST (tools\g4_forecast_id111.py -> coverage\id111\G4_FORECAST.md + G4_SLUGS.csv; pushed as bridge\from_pc\G4_FORECAST_ID111.md). Live site: real numbered 61.42% excl. rough fill (50,140 of 81,633). Missing 31,493 = A 20,236 (brochure held, not out/packed) + B 9,483 (out with a checker or READY pack) + C 1,774 (no brochure); check A+B+C = live missing OK. Pace: Jatin 14,544 plots returned 5-11 Dec = 2,078/day, Ayaan 0. G4 at 22 Dec: best case 89.4% excl. rough fill, 57.6% incl.; 95% needs 27,411 numbers = 13.2 typing-days (2.2 extra days). NOTE: Palam Vihar, Anant Raj and Sushant Lok 3 are NOT "no brochure" (we hold orion/realbetter maps). Pataudi, S57 parts, 199/2008 and 113/2008 were also held (name-matching fixes).
- Step 2 BROCHURE HUNT (coverage\id111\BROCHURE_HUNT.md; tools\brochure_hunt_id111.py, brochure_check_id111.py; files in data\brochures_id111\<slug>\ + SOURCE.txt). Realbetter sitemap (75 Gurgaon maps) and orion map index: nothing new (all already held). HRERA: found 6 of 12. Plot numbers readable: S71 Good Earth 71 (2067-2025/960-2021), Oyster Greens 102A, JMS Premier Floors 95, The Pearl 95 (row ends + table), ROF Insignia 93. Esencia S67 found but too faint (NO_NUMBERS.txt). Not found: S82, S49, S3, S6, S50, S73. GMDA layers have no attachments. 81 files, 168 MB.
