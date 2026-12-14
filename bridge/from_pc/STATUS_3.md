NEEDS YOU: training stopped twice today. The PC was switched off from 04:46 to 15:07 (about 11 h lost), and at 16:07 training died again, 1 minute before Valorant started (16:08). Please leave the PC on overnight, and if you can, avoid running Valorant while training runs, or tell me if these stops are planned.

# Status 2026-12-14 18:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 6108, trainer PID 8040, since 16:35 today), GPU 99%. Restarts today: 2 (15:46 after the 04:46 shutdown; 16:35 after training died at 16:07 while Valorant was starting). No restart this run; Valorant is still open (~35 s/epoch).
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 22/27 (DLF Phase 3), epoch 26/40.
- Newest fold result: DLF Phase 2 (140 blocks, 79 fixed by the checker): median 1.79 m (no move 2.34), within 1 m 20.0% (no move 17.1%), within 2 m 55.7% (no move 43.6%). Bad blocks caught 33% (top 20%). Better than no move.
- r15 so far (22 colonies, 1,434 blocks, move gate on): median about 0.93 m (no move 1.02), within 1 m 46.2% (no move 44.8%), within 2 m 80.3% (no move 75.5%), bad blocks caught 38% (top 20%).
- Whole round ETA about 20:30-21:30 today (5 folds + final model left, slower while Valorant is open).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no (13 Dec 22:24); r15 running.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet. r15 can only be judged when all folds finish. The folds still to run (DLF Phases 3-5, South City 1, Malibu Town) are hard ones, so the r15 numbers will get worse.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Sector 52, 44, 39, 40). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:36, 15:55, 16:06, 16:38, 17:08, 17:40, and this run).
- Next push planned: re-placement only if r15 is PROMOTED (verdict about 20:30-21:30). STATUS_3 every 30 min.
