NEEDS YOU: the PC was powered off on 15 Dec at 03:30 (Windows "power off", 1074) and stayed off until 21:18. That was the 3rd power-off in 2 days, and training lost ~18 h. Please leave the PC on overnight, or tell me if these stops are planned.

# Status 2026-12-16 03:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 15196, trainer PID 18292, since 23:35 on 15 Dec). GPU 48%, ~25 s/epoch. Restarts today (16 Dec): 0. Last restart 23:35 on 15 Dec, after the loop stopped while Valorant was running.
- Now running: r16 = r11 config, seed 7, latest gold v20 (28 colonies, 2,345 blocks). Folds 1-26 done; last fold 27/27 (South City I) at epoch 18/40. Round ends about 03:15; verdict follows soon after if the PC stays on.
- New r16 fold results (move gate on, vs no move):
  - DLF Phase 5 (38 blocks, 14 bad): 1.96 m vs 1.48 m (worse, moved 100%), within 1 m 15.8 vs 26.3% (worse). Bad blocks caught: AUC 0.66.
  - Malibu Town (102 blocks, 59 bad): 1.72 m vs 2.28 m (better), within 1 m 27.5 vs 24.5%, within 2 m 55.9 vs 42.2% (better). Bad blocks caught: AUC 0.73.
- Earlier r16 folds: DLF Phase 1, 2 better; DLF Phase 3, 4 about equal; Sector 55-56 10.61 vs 11.05 m (GMDA ~11 m off, not fixable). Worse than no move in Rosewood City, Sector 23, 39, 40, 44, 52 and DLF Phase 5 (it moves blocks that were already well placed).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The differences are within seed noise.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some already well-placed colonies worse than not moving anything. It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (16 Dec): STATUS_3 only (00:06, 00:37, 01:08, 01:36, 02:06, 02:37, 03:06).
- Next push planned: STATUS_3 every 30 min. Site re-placement only if r16 is PROMOTED (verdict expected next run, ~03:35).
