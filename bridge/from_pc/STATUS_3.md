NEEDS YOU: the PC was switched off again at 04:46 today (a normal shutdown, 6 minutes after Valorant closed) and was off until 15:07. About 11 h of training were lost. It is the third shutdown in 3 days. Please leave the PC on overnight, or tell me if these shutdowns are planned.

# Status 2026-12-14 15:55 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16804, trainer PID 15644, since 15:46 today). The GPU was at 0% while the model loaded, and training then resumed. Restarts today: 1. The PC was switched off at 04:46 (normal Windows shutdown, event 1074) and came back on at 15:07. The watchdog restarted training at 15:46, and Sector 55-56 resumed at epoch 3/40.
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 18/27 (Sector 55-56), epoch 3/40, ~27 s/epoch.
- Newest fold result: Sector 52 (50 blocks): median 0.97 m (no move 0.00), within 1 m 52% (no move 88%). This is worse than no move: the model moved 82% of blocks that were mostly already right. Bad blocks caught: 60% (top 20%).
- r15 so far (18 colonies, 997 blocks, move gate on, block-weighted): median 0.94 m (no move 0.98), within 1 m 53.4% (no move 54.5%), within 2 m 87.6% (no move 86.0%), bad blocks caught 44% (top 20%).
- Whole round ETA about 19:30-20:30 today (9 folds + final model left).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no (13 Dec 22:24); r15 running.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet. r15 cannot be judged until all folds finish. The folds still to run (DLF phases, South City 1, Malibu Town) are the hard ones, so the r15 numbers will get worse.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than not moving anything (Sector 52, 44, 39, 40, DLF Phase 4 and 5). Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:36, then this run).
- Next push planned: re-placement only if r15 is PROMOTED (verdict about 19:30-20:30). STATUS_3 every 30 min.
