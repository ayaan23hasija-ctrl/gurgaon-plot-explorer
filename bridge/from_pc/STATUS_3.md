NEEDS YOU: the PC was powered off at 23:07 on 16 Dec (power button or "Shut down" on the lock screen, not Windows Update) and again at 03:35 earlier that day. Each one stops training until someone logs on. Please leave the PC on at night (sleep/shutdown off), or tell me if these power-offs are on purpose.

# Status 2026-12-17 04:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16740 + trainer PID 17076, since 23:35 on 16 Dec), GPU 99%. Valorant is still open; epochs take about 30-45 s (usual ~25-30 s). Restarts today (17 Dec): 0.
- Re-seed r11_..._g15_s2 (seed 2): folds GWC, RWC, S10A, S15I, S17, S21_22, S23, S23A, S27_28, S31_32A and S42 done. Fold 12 of 21 (S45) is at epoch 21/40. The full run (21 folds + final model) should finish about 09:00 on 17 Dec (later if Valorant stays open). It uses r11's gold set (v15).
- Fold results so far (move gate on vs no move): GWC 0.89 vs 0.97 m, within 1 m 55.9 vs 50.9%. RWC 0.73 vs 0.67 m, 67.5 vs 71.4%. S10A 0.84 vs 0.98 m, 64.2 vs 53.1%. S15I 0.93 vs 0.98 m, 54.8 vs 58.1%. S17 1.06 vs 1.44 m, 45.8 vs 30.6%. S21 1.10 vs 1.25 m, 46.4 vs 35.1%. S22 0.71 vs 1.09 m, 63.6 vs 40.9%. S23 0.95 vs 0.78 m, 55.9 vs 66.2% (worse). S23A 0.87 vs 0.76 m, 59.3 vs 64.4% (worse). S27_28 0.71 vs 0.82 m, 68.6 vs 62.7% (better). S31_32A 0.85 vs 1.02 m, 53.9 vs 46.2% (better). S42 1.29 vs 1.42 m, 28.6 vs 38.1% (mixed: median better, within 1 m worse).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 re-seed s1 1.30 m / 36.5% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05 m median and 2 points within 1 m, so small differences between rounds mean little. Colonies whose GMDA is ~10 m off (Sector 55-56), colonies with no gold nearby, and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (17 Dec): STATUS_3 only (00:06, 00:36, 01:06, 01:36, 02:06, 02:36, 03:06, 03:36, 04:06).
- Next push planned: STATUS_3 at the next run (~04:35). Site re-placement only if a round is PROMOTED.
