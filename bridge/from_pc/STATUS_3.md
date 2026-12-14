NEEDS YOU: training stopped twice today. The PC was switched off from 04:46 to 15:07 (about 11 h lost), and at 16:07 training died again, 1 minute before Valorant started (16:08). Please leave the PC on overnight, and if you can, avoid running Valorant while training runs, or tell me if these stops are planned.

# Status 2026-12-14 19:08 IST

## 1. TRAINING
- Running: yes (v10_loop PID 6108, trainer PID 8040, since 16:35 today), GPU 100%. Restarts today: 2 (15:46 after the 04:46 shutdown; 16:35 after training died at 16:07 while Valorant was starting). No restart this run; Valorant is still open (~34 s/epoch).
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 25/27 (Malibu Town), epoch 2/40.
- New fold results: DLF Phase 4 (111 blocks, 52 fixed by the checker): median 1.78 m (no move 1.83), within 1 m 28.8% (no move 29.7%), within 2 m 57.7% (no move 53.2%). About the same as not moving. DLF Phase 5 (38 blocks, 14 fixed): median 1.96 m (no move 1.48), within 1 m 15.8% (no move 26.3%). Worse than not moving (97% of blocks moved).
- r15 so far (25 colonies, 1,825 blocks, pooled): median 1.01 m (no move 1.38), within 1 m 42.4% (no move 39.1%), within 2 m 72.4% (no move 68.2%), bad blocks caught 32% (top 20%).
- Whole round ETA about 20:30-21:30 today (2 folds + final model left).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no (13 Dec 22:24); r15 running.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet. r15 can only be judged when all folds finish (promotion uses the per-colony median, not the pooled numbers above).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Sector 52, 44, DLF Phase 5; DLF Phase 3 within 1 m). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:36, 15:55, 16:06, 16:38, 17:08, 17:40, 18:06, 18:37, and this run).
- Next push planned: re-placement only if r15 is PROMOTED (verdict about 20:30-21:30). STATUS_3 every 30 min.
