NEEDS YOU: the PC restarted at 03:35 on 16 Dec (started from Windows Settings, probably an update restart). Training did not restart until 15:56, after someone logged on, so ~12.5 h were lost. Please log on after restarts, or set Windows Update active hours / pause updates so it does not restart at night.

# Status 2026-12-16 23:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 19096, since 15:56 on 16 Dec; new trainer PID 20080 since 22:46). GPU 99%, ~32 s/epoch. Restarts today (16 Dec): 1 (watchdog at 15:56, after the 03:35 Windows restart).
- Re-seed r11_..._g15_s1 finished at 22:46: NOT promoted. Median 1.30 m vs 1.35 m (lower), but within 1 m 36.5% vs 38.6% (lower, so it fails the rule). No colony worse by >0.3 m (22 common colonies).
- The queue is still empty, so the loop started a second re-seed of r11 (seed 2): r11_..._g15_s2, fold 1 of 21 (GWC), epoch 33/40 at 23:05. Full run (21 folds + final model) ETA ~06:30 on 17 Dec. It uses r11's gold set (v15), not the newest (v20).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 re-seed s1 1.30 m / 36.5% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none (re-seed s1 not promoted).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Six rounds in a row, plus one re-seed, have not beaten r11. The re-seed moved the median by 0.05 m and within 1 m by 2 points, so differences of this size between rounds are mostly seed noise. More seeds of the same model are unlikely to help. The model still makes some well-placed colonies worse (in re-seed s1: S23, DLF Phase 4, DLF Phase 5, South City I). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (16 Dec): STATUS_3 only (00:06-03:06 every 30 min, 16:02, 16:06, 16:40, then every 30 min to 23:06).
- Next push planned: STATUS_3 at the next run (~23:35). Site re-placement only if a round is PROMOTED.
