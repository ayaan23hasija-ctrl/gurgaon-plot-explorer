NEEDS YOU: the PC was powered off again at 03:30 today (Windows "power off", 1074) and stayed off until 21:18. That is the 3rd power-off in 2 days, and training lost ~18 h. Please leave the PC on overnight, or tell me if these stops are planned.

# Status 2026-12-15 22:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16304, trainer PID 10676, since 21:26 today). Restarts today: 2 (00:05 after the 21:47 power-off; 21:26 after the 03:30 power-off, both by the watchdog). It picked up from its checkpoint, so no folds were lost.
- Now running: r16 = r11 config, seed 7, latest gold v20 (28 colonies, 2,345 blocks). Fold 14/27 (Sector 40), epoch 4/40, GPU 87%, ~26 s/epoch (folds 1-13 done). ETA about 06:00-08:00 16 Dec if the PC stays on.
- r16 folds done (move gate on, vs no move): Greenwood City 0.97 vs 0.97 m; Rosewood City 0.79 vs 0.67 m (worse); Sector 10A 0.89 vs 0.98 m (better); Sector 15 Part I 0.72 vs 0.98 m (better); Sector 17 1.07 vs 1.44 m (better); Sector 21 1.19 vs 1.25 m (better); Sector 22 0.80 vs 1.09 m (better); Sector 23 0.85 vs 0.78 m (worse); Sector 23A (59 blocks, 7 bad) 0.72 vs 0.76 m, within 1 m 67.8 vs 64.4% (better), but within 2 m 83.1 vs 88.1% and bad blocks caught only 29% (AUC 0.49); Sector 27-28 (51 blocks, 3 bad) 0.80 vs 0.82 m, within 1 m 64.7 vs 62.7% (better); Sector 31-32A (52 blocks, 8 bad) 0.81 vs 1.02 m, within 1 m 57.7 vs 46.2% (better); Sector 32-34 (6 blocks, 4 bad) 1.88 vs 2.18 m (better); Sector 39 (62 blocks, 5 bad) 0.91 vs 0.58 m, within 1 m 51.6 vs 72.6% (worse; moves hurt here).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The differences are within seed noise.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Rosewood City, Sector 23 and Sector 39 in r16). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (15 Dec): STATUS_3 only (00:08-03:06 every 30 min, then 21:36, 21:37, 22:08 and 22:38 after the power-off).
- Next push planned: STATUS_3 every 30 min. Site re-placement only if r16 is PROMOTED (verdict about 16 Dec morning).
