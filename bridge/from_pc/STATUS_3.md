NEEDS YOU: the PC restarted at 03:35 on 16 Dec (started from Windows Settings, probably an update restart). Training did not restart until 15:56, after someone logged on, so ~12.5 h were lost. Please log on after restarts, or set Windows Update active hours / pause updates so it does not restart at night.

# Status 2026-12-16 19:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 19096, since 15:56 on 16 Dec; trainer PID 3280 since 16:16). GPU 100%, ~34 s/epoch. Restarts today (16 Dec): 1 (watchdog at 15:56, after the 03:35 Windows restart).
- r16 finished at 16:16: NOT promoted (median 1.35 m vs 1.35 m, within 1 m 37.0% vs 38.6%, no colony worse by >0.3 m; 22 common colonies).
- The queue is now empty, so the loop is re-running the best config (r11, seed 1) to measure seed noise: r11_..._g15_s1, fold 11 (Sector 42), epoch 38/40 at 19:05. Done so far: Sector 31-32A (median 0.82 m vs 1.02 m no move, within 1 m 62% vs 46%: better; bad-block AUC 0.62), Sector 27-28 (0.82 vs 0.82 m no move, within 1 m 61% vs 63%: about the same; bad-block AUC 0.88), Sector 17 (median 1.07 m vs 1.44 m no move, within 1 m 44% vs 31%), Sector 21 (1.15 vs 1.25 m, 46% vs 35%), Sector 22 (0.74 vs 1.09 m, 55% vs 41%), Sector 23 (0.94 vs 0.78 m, 53% vs 66%: worse), Sector 23A (0.75 vs 0.76 m, 64% vs 64%: same). It resumed an unfinished run from 14 Dec. Note: it uses r11's gold set (v15), not the newest (v20).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none (r16 not promoted).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Five rounds in a row have not beaten r11; more seeds of the same model are unlikely to help much. The model still makes some well-placed colonies worse (S44, S52, DLF Phase 5 in r16). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (16 Dec): STATUS_3 only (00:06-03:06 every 30 min, 16:02, 16:06, 16:40, 17:07, 17:36, 18:06, 18:36, 19:06).
- Next push planned: STATUS_3 at the next run (~19:35). Site re-placement only if a round is PROMOTED.
