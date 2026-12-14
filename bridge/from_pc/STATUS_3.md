NEEDS YOU: training stopped 3 times on 14 Dec. The PC was switched off 04:46-15:07, training died at 16:07 as Valorant started, and the PC was powered off again at 21:47 (Windows "power off" by the user session) and came back at 23:33. Please leave the PC on overnight, or tell me if these stops are planned.

# Status 2026-12-15 03:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 9904, trainer PID 5528, since 00:05 today). Restarts today: 1 (00:05, by the watchdog after the 21:47 power-off). GPU 100%, ~37 s/epoch. Valorant is open, so there is a risk of another stop.
- Now running: r16 = r11 config, seed 7, latest gold v20. Fold 8/27 (Sector 23A), epoch 29/40 (folds 1-7 done). ETA about 02:00-04:00 16 Dec.
- r16 folds done (move gate on, vs no move): Greenwood City 0.97 vs 0.97 m; Rosewood City 0.79 vs 0.67 m (worse); Sector 10A 0.89 vs 0.98 m (better); Sector 15 Part I 0.72 vs 0.98 m (better); Sector 17 (72 blocks, 20 bad) 1.07 vs 1.44 m, within 1 m 44.4 vs 30.6%, within 2 m 90.3 vs 72.2% (better), bad blocks caught 50% (top 20%); Sector 21 (97 blocks, 20 bad) 1.19 vs 1.25 m, within 1 m 42.3 vs 35.1% (better); Sector 22 (22 blocks) 0.80 vs 1.09 m, within 1 m 59.1 vs 40.9% (better); Sector 23 (68 blocks, 7 bad) 0.85 vs 0.78 m, within 1 m 57.4 vs 66.2% (worse).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The differences are within seed noise.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Rosewood City and Sector 23 now; South City I, Sector 52, DLF Phase 5 in r15). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (15 Dec): STATUS_3 only (00:08, 00:36, 01:08, 01:36, 02:06, 02:36, 03:06).
- Next push planned: STATUS_3 every 30 min. Site re-placement only when a round is PROMOTED (next verdict: r16, about 16 Dec early morning).
