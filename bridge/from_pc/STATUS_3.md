NEEDS YOU: the PC went off without shutting down cleanly AGAIN at 03:07 on 12 Dec (event 41/6008: a power cut or hard crash) and stayed off until 14:50. That cost ~12 h of training. The same thing happened at 20:08 on 11 Dec. Please check the power supply/UPS. Training also stops whenever Valorant/Vanguard runs (it stopped again ~17:01 today with Valorant open since 15:02).

# Status 2026-12-12 17:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 18208, trainer PID 15624, restarted by the watchdog at 17:05), GPU 99%. Restarts today (12 Dec): 4 (00:08 Valorant/Riot stop; 03:07 power loss, PC off until 14:50; 15:01 watchdog restart; ~17:01 silent stop, no error in logs, Valorant running -> watchdog restart 17:05, resumed at epoch 9, ~4 min lost).
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 9/25 folds done, fold 10 (Sector 27-28) epoch 10/40 at 17:35. Newest fold: Sector 23A median 0.74 vs 0.76 m with no move (within 1 m 67.8 vs 64.4%) - slightly better; red AUC 0.48 (no skill there). About 17-21 min per fold, so ETA ~22:30-23:30. Then r15 (gold v20 = + Sector 52).
- Same 9 colonies so far (566 blocks): r14 median 0.85 m / within 1 m 62.9%; r11 (best) 0.84 m / 59.0%; r13 0.87 m / 62.2%; no move 0.98 m / 51.9%. Early, not a verdict.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 32.3% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). DLF colonies stay at ~10-35% within 1 m. The G3 red flags (1,868 of 3,983 blocks) are only likely-bad: the red head agrees with the checkers on 72% of gold blocks.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (12 Dec): STATUS_3 every 30 min (none 03:07-15:00, PC off); G3_DRYRUN_ID112.md (f556c97).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~23:00.
