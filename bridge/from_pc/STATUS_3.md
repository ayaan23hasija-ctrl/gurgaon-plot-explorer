NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off (17:36 13 Dec: ~30 min lost; 12-13 Dec shutdown: ~20.5 h lost). Valorant was started again at 03:25 and is still open; training is alive but epochs slowed from ~26 s to ~37 s. Please leave the PC on, and close Valorant when you are done if you can.

# Status 2026-12-14 04:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, since 18:05 13 Dec; r15 trainer PID 18956, since 22:24). GPU 100% at check. Restarts today (14 Dec): 0. (13 Dec: 2 - 16:31 after the shutdown; 18:05 after programs were stopped at 17:36.)
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 16/27 (Sector 45), epoch 10/40, ~36 s/epoch. (Earlier reports counted one fold too many; Sector 44 was fold 15.)
- Newest fold result: Sector 44 (15 blocks): median 2.56 m (no move 0.00), within 1 m 0% (no move 60%) - clearly worse there; the model moved every block. Same problem as in earlier rounds.
- r15 so far (16 colonies, 850 blocks, move gate on): median 0.86 m (no move 0.97), within 1 m 58.8% (no move 54.7%), within 2 m 87.9% (no move 85.9%), bad blocks caught 43% (top 20%). Worse than no move in: Sector 44, Sector 39, Sector 40, Sector 23, Rosewood City.
- Whole round ETA now about 09:00-10:00 on 14 Dec (11 folds + final model left; slower while Valorant runs).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% NO (13 Dec 22:24); r15 running.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet. r14 missed promotion only on "within 1 m higher or equal" (38.5% vs 38.6%). r15 cannot be judged until all folds finish (the remaining DLF phases and South City 1 are the hard colonies, so its part-round numbers above will get worse).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: numbers come only from gold colonies (leave-one-out). The model still makes some colonies worse than no move (Sector 44, 39, 40, DLF Phase 4 and 5). Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08 to 04:06, every 30 min).
- Next push planned: re-placement only if r15 is PROMOTED (verdict about 09:00-10:00). STATUS_3 every 30 min.
