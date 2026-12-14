NEEDS YOU: training stopped 3 times on 14 Dec. The PC was switched off 04:46-15:07, training died at 16:07 as Valorant started, and the PC was powered off again at 21:47 (Windows "power off" by the user session) and came back at 23:33. Please leave the PC on overnight, or tell me if these stops are planned.

# Status 2026-12-15 00:36 IST

## 1. TRAINING
- Running: yes (v10_loop PID 9904, trainer PID 5528, since 00:05 today). Restarts today: 1 (00:05, by the watchdog after the 21:47 power-off). GPU 100%, ~37 s/epoch. Valorant is open again (since 23:42), so expect a risk of another stop.
- Lost in the power-off: r11_s1 (seed-noise re-run of the best model r11) was at fold 4/21. Folds done: Greenwood City 1.05 m vs 0.97 m no move, Rosewood City 0.83 vs 0.67 m, Sector 10A 0.79 vs 0.98 m (within 1 m 70.4 vs 53.1%). It is dropped; it was only a filler run.
- Now running: r16 = r11 config, seed 7, latest gold v20 (22+ colonies incl. Sector 39/40, 32-33-34, 44, 55-56, 52). Fold 1 Greenwood City done: 0.97 m vs 0.97 m no move, within 1 m 52.5 vs 50.8% (move gate on). Now fold 2 (Rosewood City), epoch 6/40. ETA about 02:00-04:00 16 Dec.
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The differences are within seed noise.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (South City I, Sector 52, DLF Phase 5 in r15). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (15 Dec): STATUS_3 only (00:08, 00:36).
- Next push planned: STATUS_3 every 30 min. Site re-placement only when a round is PROMOTED (next verdict: r16, about 16 Dec early morning).
