NEEDS YOU: the PC was powered off again at 03:30 today (Windows "power off", 1074) and stayed off until 21:18. That is the 3rd power-off in 2 days, and training lost ~18 h. Please leave the PC on overnight, or tell me if these stops are planned.

# Status 2026-12-15 23:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 15196, trainer PID 18292, since 23:35 today). Restarts today: 3 (00:05 after the 21:47 power-off; 21:26 after the 03:30 power-off; 23:35 after the loop stopped at about 23:32 with no error in the log while Valorant was running, as before). All by the watchdog. Each time it picked up from its checkpoint, so no folds were lost.
- Now running: r16 = r11 config, seed 7, latest gold v20 (28 colonies, 2,345 blocks). Fold 17/27 (Sector 45), resumed at epoch 10/40, GPU 81%, ~26 s/epoch (folds 1-16 done). ETA about 06:00-08:00 16 Dec if the PC stays on.
- r16 folds done (move gate on, vs no move): Greenwood City 0.97 vs 0.97 m; Rosewood City 0.79 vs 0.67 m (worse); Sector 10A 0.89 vs 0.98 m (better); Sector 15 Part I 0.72 vs 0.98 m (better); Sector 17 1.07 vs 1.44 m (better); Sector 21 1.19 vs 1.25 m (better); Sector 22 0.80 vs 1.09 m (better); Sector 23 0.85 vs 0.78 m (worse); Sector 23A 0.72 vs 0.76 m (better); Sector 27-28 0.80 vs 0.82 m (better); Sector 31-32A 0.81 vs 1.02 m (better); Sector 32-34 1.88 vs 2.18 m (better); Sector 39 0.91 vs 0.58 m (worse); Sector 40 (56 blocks, 2 bad) 0.70 vs 0.43 m, within 1 m 69.6 vs 80.4% (worse; within 2 m 100 vs 96.4%); Sector 42 (42 blocks, 18 bad) 1.17 vs 1.42 m (better; within 1 m 35.7 vs 38.1%); Sector 44 (15 blocks, 5 bad) 2.53 vs 0.00 m, within 1 m 13.3 vs 60.0% (much worse: it moved every block of an already well-placed colony).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The differences are within seed noise.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Rosewood City, Sector 23, Sector 39, Sector 40 and Sector 44 in r16 - mostly colonies that were already well placed). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (15 Dec): STATUS_3 only (00:08-03:06 every 30 min, then 21:36-23:38 every 30 min after the power-off).
- Next push planned: STATUS_3 every 30 min. Site re-placement only if r16 is PROMOTED (verdict about 16 Dec morning).
