NEEDS YOU: training stopped twice today. The PC was switched off from 04:46 to 15:07 (about 11 h lost), and at 16:07 training died again, 1 minute before Valorant started (16:08). Please leave the PC on overnight, and if you can, avoid running Valorant while training runs, or tell me if these stops are planned.

# Status 2026-12-14 21:40 IST

## 1. TRAINING
- Running: yes (v10_loop PID 6108, since 16:35 today; new trainer PID 21056 since 20:40), GPU 100%. Restarts today: 2 (15:46 after the 04:46 shutdown; 16:35 after training died at 16:07 while Valorant was starting). No restart this run. ~31 s/epoch.
- r15 finished at 20:39: NOT PROMOTED. Median 1.35 m vs 1.35 m (best r11), within 1 m 36.6% vs 38.6%, no colony worse by more than 0.3 m (22 common colonies). It failed the "within 1 m higher or equal" rule.
- Now running: r11_s1 (the best config r11 re-run with seed 1 on gold v15). The queue was empty, so the loop re-seeds the best model automatically. This measures seed noise. Fold 3/21 (Sector 10A), epoch 23/40. Done so far: Greenwood City 1.05 m vs 0.97 m no move; Rosewood City 0.83 m vs 0.67 m no move (both a bit worse than not moving). ETA about 01:00-02:00 15 Dec.
- Queued next: r16 = r11 config, seed 7, latest gold v20 (adds Sector 39/40, 32-33-34, 44, 55-56, 52). It starts by itself after r11_s1.
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no (14 Dec 20:39); best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. Four rounds in a row (r12-r15) have not beaten r11. The gains are within seed noise (r14 and r15 had a lower or equal median but slightly fewer blocks within 1 m).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (South City I, Sector 52, DLF Phase 5 in r15). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:36, 15:55, then every ~30 min to 21:08, and this run).
- Next push planned: STATUS_3 every 30 min. Site re-placement only when a round is PROMOTED (next verdict: r11_s1 about 01:00-02:00 15 Dec).
