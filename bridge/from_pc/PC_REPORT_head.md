## 2026-12-13 23:38 - check-in: no new ID (113 handled); r15 fold 3/27
- Training: v10_loop PID 14852 / trainer 18956 alive, GPU 99%, no restart this run. Valorant open (since 21:20).
- r15 Rosewood City (77 blocks): mvgated median 0.81 vs 0.67 m no move, within 1 m 62.3 vs 71.4 (worse; r11 0.68, r14 0.67; red AUC 0.81). Sector 10A epoch 39/40. Round ETA ~05:00 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 973aa85. Note: plain `python` lacks numpy; use venv\Scripts\python.exe for status3_id83.py.
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.## 2026-12-13 23:08 - check-in: no new ID (113 handled); r15 fold 2/27
- Training: v10_loop PID 14852 / trainer 18956 alive, GPU 100%, no restart this run. Valorant open (since 21:20).
- r15 Greenwood City (59 blocks): mvgated median 1.02 vs 0.97 m no move, within 1 m 45.8 vs 50.8 (slightly worse; r11 was 1.31; red AUC 0.64). Rosewood City epoch 28/40 (~37 s/epoch). Round ETA ~05:00-06:00 14 Dec.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 46bb85b.
- NEXT: follow r15 folds; verdict from promotion_log; re-place only if PROMOTED.## 2026-12-13 22:38 - check-in: no new ID (113 handled); r14 NOT PROMOTED; r15 started
- Training: v10_loop PID 14852 alive (since 18:05); r14 final model done 22:24; r15_r18_e40_red2_mv1_s6_g20 (gold v20, seed 6) trainer PID 18956 started 22:24, fold 1 Greenwood City epoch 19/40, GPU 100%. No restart this run. Valorant still open.
- promotion_log: r14 not promoted [mvgated] median 1.29 vs 1.35, within1 38.5 vs 38.6 (fails >= rule by 0.1), worse>0.3m none. My verdict_r14_vs_r11.py used r11 gated w1 36.9 (wrong baseline); the loop check is official. Best stays r11.
- No re-placement, no site change. STATUS_3 pushed 920e4c1.
- NEXT: follow r15 folds; r15 verdict ~04:30-05:30 14 Dec; if promoted, dry run then re-place + smoke test + push. Fix verdict script baseline to match the loop (use best.json numbers).
## 2026-12-13 22:08 - check-in: no new ID (113 handled); r14 LOCO DONE, passes promotion vs r11; final model training
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 99%, no restart this run. Valorant open (since 21:20). All 25 folds done 22:01; final all-colony model epoch 8/40 (~22:25), then r15 (gold v20).
- Last fold Sushant Lok 1 (275 blocks): median 1.28 vs 1.82 m no move, within 1 m 38.6 vs 29.5 (red AUC 0.71). Round SUMMARY: within 1 m 43.7 -> 47.0 ungated (44.5 gated), within 2 m 73.0 -> 76.3, red recall@20 37.0.
- r14 verdict (tools\verdict_r14_vs_r11.py, 22 shared colonies): raw median 1.28 vs 1.35 m, within 1 m 40.5 vs 38.6, within 2 m 70.5 vs 70.2; gated 1.29 vs 1.35 m, 38.5 vs 36.9; no colony worse by > 0.3 m -> PROMOTE expected when the loop finishes the final model. Still worse than no move in S44 (3.31 vs 0.00 m), DLF 4/5, S39, S40.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 00363dc.
- NEXT: confirm PROMOTED line in models_v10\promotion_log.txt; then re-placement DRY RUN (gated r14, unchecked/draft/GMDA-draft, not rough fill, per slug) before any site change; then re-place + smoke test + push.
## 2026-12-13 21:36 - check-in: no new ID (113 handled); r14 fold 25/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 97%, no restart this run. Valorant restarted 21:20 (training survived).
- r14 Malibu Town (102 blocks): median 1.70 vs 2.28 m with no move, within 2 m 54.9 vs 42.2 (better), within 1 m 22.6 vs 24.5 (r11 1.88, r13 1.74; red AUC 0.73). On 24 colonies: r14 1.09 m / w1 43.4% / w2 72.6% (no move 1.42 / 37.6%); no colony worse than r11 by >0.3 m. South City 1 (last fold) epoch 34/40; round ends ~21:45; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed ed7299d.
- NEXT: r14 verdict (vs r11) next run; if promoted, re-place unchecked/draft colonies + smoke test + push.
## 2026-12-13 21:06 - check-in: no new ID (113 handled); r14 fold 24/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 49% at check, no restart this run. Valorant still open (since 17:59).
- r14 DLF Phase 5 (38 blocks): median 1.91 vs 1.48 m with no move, within 1 m 15.8 vs 26.3 (worse; moved 97%; red AUC 0.70). On 23 colonies: r14 1.09 m / w1 44.6% / w2 73.6% (no move 1.38 / 38.3%). Same 19 folds: r14 1.10 vs r11 1.14 m, none worse by >0.3 m; same 21: r14 1.06 vs r13 1.07. Malibu Town epoch 22/40. ETA ~22:00-22:45; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 7bab7c0.
- NEXT: last fold; r14 verdict (vs r11) at end of round.
## 2026-12-13 20:36 - check-in: no new ID (113 handled); r14 fold 23/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 99%, no restart this run. Valorant still open (since 17:59).
- r14 DLF Phase 4 (111 blocks): median 1.82 vs 1.83 m with no move, within 1 m 25.2 vs 29.7 (worse), within 2 m 55.9 vs 53.2 (red AUC 0.62; moved 95.5%). On 22 colonies: r14 0.89 m / w1 45.2% / w2 74.1%. Same 18 folds: r11 1.07 / 41.6%; same 20: r13 0.93 / 45.3%. DLF Phase 5 epoch 18/40. ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed a2fb2d8.
- NEXT: last 2-3 folds; r14 verdict (vs r11) at end of round.
## 2026-12-13 20:06 - check-in: no new ID (113 handled); r14 fold 21/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), no restart this run. Valorant still open (since 17:59).
- r14 DLF Phase 2 (140 blocks): median 1.77 vs 2.34 m with no move, within 1 m 22.1 vs 17.1 (better; r11 1.88, r13 1.79; red AUC 0.79). DLF Phase 3 (242 blocks): median 2.73 vs 2.74 m, within 1 m 9.5 vs 11.2 (no gain, same as r11/r13; red AUC 0.50). On 21 colonies: r14 0.89 m / w1 46.6% / w2 75.3%. Same 17 folds: r11 1.03 / 43.0%. DLF Phase 4 epoch 7/40. ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed d73cc08.
- NEXT: DLF 4-5 folds; r14 verdict (vs r11) at end of round.## 2026-12-13 19:37 - check-in: no new ID (113 handled); r14 fold 21/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 100%, no restart this run. Valorant still open (since 17:59).
- r14 DLF Phase 1 (206 blocks): median 1.56 vs 1.95 m with no move, within 1 m 29.1 vs 16.5, within 2 m 69.9 vs 52.4 (better than no move; red AUC 0.73), but slightly worse than r11 1.50 / r13 1.49 on this colony. On 19 colonies: r14 0.84 m / w1 56.9% / w2 85.8% (no move 0.98 / 47.4%). DLF Phase 2 epoch 31/40. ETA ~21:30-22:30; then r15 (gold v20).
- Site numbers unchanged; no site files changed. STATUS_3 pushed f689fa0.
- NEXT: follow r14 folds (DLF 2-5 left); r14 verdict (vs r11) at end of round.
## 2026-12-13 19:08 - check-in: no new ID (113 handled); r14 fold 20/25
- Training: v10_loop PID 14852 / trainer 17544 alive (since 18:05), GPU 99%, no restart this run. Valorant still open (since 17:59).
- r14 S9A (58 blocks): median 0.53 vs 0.71 m with no move, within 1 m 74.1 vs 70.7, within 2 m 96.6 vs 93.1 (better; red AUC 0.81). On 18 colonies: r14 0.83 m / w1 62.6% / w2 89.1% (no move 0.97 / 53.7%). DLF Phase 1 epoch 17/40 (~33 s/epoch). ETA ~21:30-22:30; then r15 (gold v20).
- Note: status3_id83.py needs venv\Scripts\python.exe (system python has no numpy). Site numbers unchanged; no site files changed. STATUS_3 pushed 01b7d18.
- NEXT: follow r14 folds (DLF next); r14 verdict (vs r11) at end of round.## 2026-12-13 18:40 - check-in: no new ID (113 handled); r14 fold 19/25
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
