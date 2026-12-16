## 2026-12-16 16:40 - check-in: no new ID (113 handled); r16 NOT promoted; r11 re-seed started
- r16 verdict (16:16): not promoted - mvgated median 1.35 vs 1.35 m, within 1 m 37.0 vs 38.6%, worse>0.3m none (22 common colonies). Best stays r11. No re-placement, no site push.
- Training: v10_loop PID 19096 alive (since 15:56). Queue empty, so the loop re-seeds best: r11_r18_e40_red2_mv1_g15_s1 (trainer PID 3280, resumed 14 Dec run), fold S17 ep 3/40 at 16:37; S15I done (mvgated 0.89 vs 0.98 m). Note it uses gold v15, not v20.
- STATUS_3 pushed f3e80ce. Site numbers unchanged. Untracked file "113" in site_repo left alone.
- NEXT: follow re-seed; consider adding a new config to v10\queue_extra.txt (gold v20) since 5 rounds failed to beat r11.
## 2026-12-16 16:06 - check-in: no new ID (113 handled); r16 final model ep 21/40
- Training: v10_loop PID 19096 / trainer 19248 alive (since 15:56), GPU 100%, ~31 s/epoch, no restart this run. Final model ends ~16:16, then verdict.
- Best still r11 (no r16 line in promotion_log yet). Site numbers unchanged (last refresh 16:02); no site files changed. STATUS_3 pushed 4da0c66.
- NEXT: read r16 verdict; re-place + smoke test + push only if PROMOTED.
## 2026-12-16 16:02 - check-in: no new ID (113 handled); PC restarted 03:35, training resumed 15:56
- Windows restart at 03:35 16 Dec (event 1074, SystemSettingsAdminFlows = Settings/Update restart). Booted 03:37, but the bridge/watchdog did not run until 15:53 (no logon?). About 12.5 h lost. Watchdog restarted v10_loop at 15:56 (PID 19096, trainer 19248); r16 final model resumed at epoch 10/40 from checkpoint, GPU ~100%.
- r16 all 27 folds done 03:30. Last fold Sushant Lok I (275 blocks, 122 bad): mvgated 1.35 vs 1.82 m no move, within 1 m 33.5 vs 29.5 (better; red AUC 0.70). Overall mvgated median 1.59 m, within 1 m 42.5 (no move 43.9); the verdict compares common colonies.
- Best still r11 (no r16 line in promotion_log yet). Site numbers unchanged; no site files changed. STATUS_3 pushed a1c8c08 (NEEDS YOU updated: night restart + logon).
- NEXT: read r16 verdict (~16:20); re-place + smoke test + push only if PROMOTED.## 2026-12-16 03:06 - check-in: no new ID (113 handled); r16 last fold 27/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 48%, ~25 s/epoch, no restart this run. South City I epoch 18/40 (last fold).
- r16 DLF Phase 5 (38 blocks, 14 bad): mvgated 1.96 vs 1.48 m no move, within 1 m 15.8 vs 26.3 (worse, moved 100%; red AUC 0.66). Malibu Town (102 blocks, 59 bad): 1.72 vs 2.28 m, within 1 m 27.5 vs 24.5, within 2 m 55.9 vs 42.2 (better; red AUC 0.73). Round ends ~03:15.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 5c32c47 (NEEDS YOU kept: power-offs).
- NEXT: read r16 verdict in promotion_log; re-place + smoke test + push only if PROMOTED.
## 2026-12-16 02:37 - check-in: no new ID (113 handled); r16 fold 24/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 47%, ~27 s/epoch, no restart this run. DLF Phase 5 epoch 29/40.
- r16 DLF Phase 4 (111 blocks, 52 bad): mvgated 1.77 vs 1.83 m no move, within 1 m 24.3 vs 29.7 (worse), within 2 m 57.7 vs 53.2 (better; red AUC 0.67). Round ETA ~04:00-05:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed e751814 (NEEDS YOU kept: power-offs).
- Note: a first edit attempt wrote the same STATUS text changes into the older copy C:\plan2map_gpu\STATUS_3.md (relative .NET path); the repo file was then fixed with an absolute path.
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-16 02:06 - check-in: no new ID (113 handled); r16 fold 22/27 done
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), ~24 s/epoch, no restart this run. Folds 1-22 done.
- r16 DLF Phase 2 (140 blocks, 79 bad): mvgated 1.74 vs 2.34 m no move, within 1 m 20.7 vs 17.1, within 2 m 57.9 vs 43.6 (better; red AUC 0.78). DLF Phase 3 (242 blocks, 162 bad): 2.68 vs 2.74 m, within 1 m 9.5 vs 11.2 (worse; red AUC 0.53). Round ETA ~04:00-06:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 83d251d (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-16 01:36 - check-in: no new ID (113 handled); r16 fold 21/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 99%, ~35 s/epoch (Valorant open), no restart this run. DLF Phase 2 epoch 11/40.
- r16 DLF Phase 1 (206 blocks, 98 bad): mvgated 1.55 vs 1.95 m no move, within 1 m 31.6 vs 16.5, within 2 m 66.0 vs 52.4 (better; red AUC 0.72). Round ETA ~04:30-06:30 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 2d8f62d (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-16 01:08 - check-in: no new ID (113 handled); r16 fold 20/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 46%, ~30-38 s/epoch (Valorant open), no restart this run. Fold 20/27 just started.
- r16 Sector 55-56 (33 blocks, 31 bad): mvgated 10.61 vs 11.05 m no move (GMDA ~11 m off, not fixable). Sector 9A (58 blocks, 4 bad): 0.63 vs 0.71 m, within 1 m 67.2 vs 70.7 (worse), within 2 m 94.8 vs 93.1 (red AUC 0.81). Round ETA ~04:30-06:30 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 1e9d106 (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-16 00:37 - check-in: no new ID (113 handled); r16 fold 18/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 79%, ~39 s/epoch (Valorant open), no restart this run. S55_56 epoch 30/40 (fold 18; previous entry's "19/27" was off by one).
- r16 Sector 52 (50 blocks, 5 bad): mvgated 0.96 vs 0.00 m no move, within 1 m 54.0 vs 88.0 (worse, moved 78%; red AUC 0.80). Round ETA ~05:00-07:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 59d1646 (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-16 00:06 - check-in: no new ID (113 handled); r16 fold 19/27
- Training: v10_loop PID 15196 / trainer 18292 alive (since 23:35), GPU 100%, ~38 s/epoch (Valorant open), no restart this run. S52 epoch 19/40.
- r16 Sector 45 (97 blocks, 15 bad): mvgated 1.09 vs 1.38 m no move, within 1 m 48.5 vs 35.1 (better; red AUC 0.73). Round ETA ~06:00-08:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed c075a3c (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-15 23:38 - check-in: no new ID (113 handled); loop stopped ~23:32 (Valorant running), watchdog restarted 23:35; r16 fold 17/27
- Training: v10_loop stopped between 23:31 and 23:35 with no error in log or event log; Valorant was running (same pattern as before). Watchdog restarted 23:35 (v10_loop PID 15196, trainer 18292); S45 resumed at epoch 10/40 from checkpoint, no folds lost. GPU 81%.
- r16 Sector 42 (42 blocks, 18 bad): mvgated 1.17 vs 1.42 m no move (better), within 1 m 35.7 vs 38.1. Sector 44 (15 blocks, 5 bad): 2.53 vs 0.00 m, within 1 m 13.3 vs 60.0 (much worse, moved 100%; red AUC 0.60). Round ETA ~06:00-08:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed 48380ac (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.
## 2026-12-15 23:08 - check-in: no new ID (113 handled); r16 fold 15/27
- Training: v10_loop PID 16304 / trainer 10676 alive (since 21:26), GPU 100%, ~26 s/epoch, no restart this run. S42 epoch 32/40.
- r16 Sector 40 (56 blocks, 2 bad): mvgated 0.70 vs 0.43 m no move, within 1 m 69.6 vs 80.4 (worse), within 2 m 100 vs 96.4 (red AUC 0.76). Round ETA ~06:00-08:00 16 Dec.
- Best still r11 (no new promotion_log line). Site numbers unchanged; no site files changed. STATUS_3 pushed e2c3af5 (NEEDS YOU kept: power-offs).
- NEXT: follow r16 folds; re-place only if PROMOTED.## 2026-12-15 22:38 - check-in: no new ID (113 handled); r16 fold 14/27
- Training: v10_loop PID 16304 / trainer 10676 alive (since 21:26), GPU 87%, ~26 s/epoch, no restart this run. S40 epoch 4/40.
