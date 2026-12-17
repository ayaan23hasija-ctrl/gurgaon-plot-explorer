NEEDS YOU: the PC was off again from about 04:18 to 16:06 on 17 Dec (also 23:07 on 16 Dec and 03:35 on 16 Dec). Each time, training stops until someone logs on. Please leave the PC on at night (sleep/shutdown off), or tell me if these power-offs are on purpose.

# Status 2026-12-17 23:36 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16476 since 16:20; trainer PID 8056 since 20:04), GPU 100%. Restarts today (17 Dec): 1 (power-off 04:18-16:06; the trainer hung after the watchdog restart and was killed, then retried at 16:40). No restart this run. Valorant is closed; epochs take ~24 s.
- Re-seed r11_..._g15_s2 finished at 20:03: NOT promoted. Median 1.40 m vs best 1.35 m, within 1 m 36.3% vs 38.6% (no move 34.9%). No colony got worse by more than 0.3 m.
- The queue was empty, so the loop started the next re-seed of the best setup on its own: r11_..._g15_s3 (seed 3), fold 12/21 (S45), epoch 34/40 at 23:35. Epochs now ~24 s. Fold 1 GWC: move-gated 0.94 m vs 0.97 m no move (better). Fold 2 RWC: 0.68 vs 0.67 m, within 1 m 61.0% vs 71.4% (worse). Fold 3 S10A: 0.89 vs 0.98 m, within 1 m 58.0% vs 53.1% (better). Fold 4 S15I (31 blocks, 0 bad): 0.84 vs 0.98 m, within 1 m 64.5% vs 58.1% (better). Fold 5 S17 (72 blocks, 20 bad): 1.07 vs 1.44 m, within 1 m 43.1% vs 30.6% (better). Fold 6 S21 (97 blocks, 20 bad): 1.00 vs 1.25 m, within 1 m 50.5% vs 35.1% (better; bad-block AUC 0.89); S22 (22 blocks): 0.80 vs 1.09 m, within 1 m 63.6% vs 40.9% (better). Fold 7 S23 (68 blocks, 7 bad): 0.85 vs 0.78 m, within 1 m 60.3% vs 66.2% (worse). Fold 8 S23A (59 blocks, 7 bad): 0.85 vs 0.76 m, within 1 m 64.4% vs 64.4% (worse median). Fold 9 S27_28 (51 blocks, 3 bad): 0.81 vs 0.82 m, within 1 m 60.8% vs 62.7% (mixed; bad-block AUC 0.82). Fold 10 S31_32A (52 blocks, 8 bad): 0.87 vs 1.02 m, within 1 m 59.6% vs 46.2% (better). Fold 11 S42 (42 blocks, 18 bad): 1.27 vs 1.42 m, within 1 m 38.1% vs 38.1% (better median; bad-block AUC 0.74). 21 folds plus the final model. At ~24-45 s per epoch it should finish about 02:00-04:00 on 18 Dec, if the PC stays on overnight. Gold set v15 (22 colonies, 2,123 blocks).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 re-seed s1 1.30 m / 36.5% no; r11 re-seed s2 1.40 m / 36.3% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots (unchanged, no new site commits): checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05-0.1 m median and 2 points within 1 m (s1 1.30 m, s2 1.40 m with the same setup), so small differences between rounds mean little. No re-seed since r11 has beaten its within-1 m score. Colonies whose GMDA is ~10 m off (Sector 55-56), colonies with no gold nearby, and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (17 Dec): STATUS_3 only (00:06 to 04:06 every 30 min, then 16:45, 17:38, 19:08, 20:08, 20:38, 21:06, 21:36, 22:06, 22:36, 23:06 and 23:36 after the power-off).
- Next push planned: STATUS_3 at the next run (~00:06). Site re-placement only if a round is PROMOTED.
