NEEDS YOU: training stopped twice today. The PC was switched off from 04:46 to 15:07 (about 11 h lost), and at 16:07 training died again, 1 minute before Valorant started (16:08). Please leave the PC on overnight, and if you can, avoid running Valorant while training runs, or tell me if these stops are planned.

# Status 2026-12-14 16:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 6108, trainer PID 8040, since 16:35 today), GPU 99%. Restarts today: 2 (15:46 after the 04:46 shutdown; 16:35 after training died at 16:07 while Valorant was starting).
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 19/27 (Sector 9A), restarted from its checkpoint at epoch 6/40, ~26 s/epoch (slower while Valorant is open).
- Newest fold result: Sector 55-56 (33 blocks, 31 of them fixed by the checker): median 10.62 m (no move 11.05). GMDA is ~11 m off there, beyond what the model can correct.
- r15 so far (19 colonies, 1,030 blocks, move gate on): median 0.94 m (no move 0.98), within 1 m 51.7% (no move 52.8%), within 2 m 84.9% (no move 83.4%), bad blocks caught 40% (top 20%).
- Whole round ETA about 20:00-21:00 today (8 folds + final model left; ~30 min lost at 16:07).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no (13 Dec 22:24); r15 running.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet. r15 can only be judged when all folds finish. The folds still to run (Sector 9A, DLF phases, South City 1, Malibu Town) are the hard ones, so the r15 numbers are expected to get worse.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Sector 52, 44, 39, 40, DLF Phase 4 and 5). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:36, 15:55, 16:06, and this run).
- Next push planned: re-placement only if r15 is PROMOTED (verdict about 20:00-21:00). STATUS_3 every 30 min.
