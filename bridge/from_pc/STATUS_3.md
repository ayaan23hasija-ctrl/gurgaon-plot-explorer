NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off (17:36 today: ~30 min lost; 12-13 Dec shutdown: ~20.5 h lost). Valorant was started again at 03:25; training is still alive but epochs slowed from ~26 s to ~37 s. Please leave the PC on overnight, and close Valorant when you are done if you can.

# Status 2026-12-14 03:36 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, since 18:05; r15 trainer PID 18956, since 22:24). GPU 99% at check. Restarts today (14 Dec): 0. (13 Dec: 2 - 16:31 after the shutdown; 18:05 after programs were stopped at 17:36.)
- Round r15_r18_e40_red2_mv1_s6_g20 (r11 config + seed 6, gold v20 = + Sector 52): fold 16/27 (Sector 44), epoch 1/40, ~37 s/epoch. Sector 42 (42 blocks): median 1.26 m (no move 1.42), within 1 m 38.1% (no move 38.1%), within 2 m 76.2% (no move 57.1%) - better there; bad blocks caught 39% (top 20%). Sector 40 (56 blocks): median 0.71 m (no move 0.43), within 1 m 67.9% (no move 80.4%) - worse there. Sector 39 (62 blocks): median 0.82 m (no move 0.58), within 1 m 58.1% (no move 72.6%) - worse there; bad blocks caught 60% (top 20%). Sector 32-33-34 (6 blocks only): 1.95 m (no move 2.18), within 1 m 0%. Sector 31-32A (52 blocks): median 0.91 m (no move 1.02), within 1 m 59.6% (no move 46.2%) - better there; bad blocks caught 25% (top 20%). Sector 27 & 28 (51 blocks): median 0.83 m (no move 0.82), within 1 m 60.8% (no move 62.7%) - no gain there; bad blocks caught 33% (top 20%). Sector 23 (68 blocks): median 0.94 m (no move 0.78) - worse there; within 1 m 55.9% (no move 66.2%). Sector 23A (59 blocks): 0.74 m (no move 0.76), within 1 m 62.7% (no move 64.4%). Sector 21 (97 blocks): median 1.12 m (no move 1.25), within 1 m 43.3% (no move 35.1%), bad blocks caught 70% (top 20%). Sector 22 (22 blocks): median 0.82 m (no move 1.09), within 1 m 59.1% (no move 40.9%). Sector 17: 1.11 m (no move 1.44), within 1 m 45.8%. Sector 15 Part I: 0.84 m (no move 0.98). Greenwood City: 1.02 m (no move 0.97). Rosewood City: 0.81 m (no move 0.67; r11 0.68) - worse there. Whole round ETA about 05:00-06:00 on 14 Dec (slower while Valorant runs).
- r14 finished at 22:24 (all 25 folds + final model).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% NO (13 Dec 22:24).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- r14 vs r11 (official loop check, move gate on, 22 shared colonies): median 1.29 vs 1.35 m (better), within 1 m 38.5% vs 38.6% (0.1 point lower), no colony worse by more than 0.3 m -> NOT PROMOTED. It fails only the "within 1 m higher or equal" rule. My earlier verdict script used a different r11 baseline (36.9%) and predicted a promotion, which was wrong. The loop's own check is the one that counts.
- r14 on all 26 colonies (no gate): median 1.28 m (no move 1.44), within 1 m 41.6%, within 2 m 71.2%, bad blocks caught 31.0%.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: numbers come only from gold colonies (leave-one-out). Models still make things worse than no move in some colonies (Sector 44, DLF Phase 4 and 5, Sectors 39 and 40) and add nothing in DLF Phase 3. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (14 Dec): STATUS_3 only (00:08, 00:37, 01:06, 01:36, 02:06, 02:36, 03:06, 03:36). 13 Dec: STATUS_3 only, every 30 min.
- Next push planned: no re-placement, because r14 was not promoted. The next chance is r15 (verdict ~05:30 on 14 Dec). STATUS_3 every 30 min.
