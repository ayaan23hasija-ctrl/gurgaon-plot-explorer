NEEDS YOU: power-offs keep costing training time. 12 Dec 03:07 was an unclean power loss (PC off until 14:50). 12 Dec 19:01 was a normal manual shutdown (Valorant was open), and the PC stayed off until 13 Dec 15:32, which cost about 20.5 h. Please leave the PC on overnight, and check the power supply/UPS.

# Status 2026-12-13 17:08 IST

## 1. TRAINING
- Running: yes (v10_loop PID 7556, trainer PID 8120), restarted by the watchdog at 16:31. GPU 100%, still alive at 17:08. Restarts today (13 Dec): 1. The PC was shut down normally at 19:01 on 12 Dec and booted at 15:32 today. The S39 fold resumed from its checkpoint at epoch 8/40.
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 15/25 folds done. Fold 16 (Sector 42) is at epoch 1/40 (~26 s/epoch). ETA for the whole round: ~21:00-22:00 today if the PC stays on. Then r15 (gold v20 = + Sector 52).
- New folds: Sector 39 median 0.83 m after vs 0.58 m with no move (worse; r13 had 0.78). Sector 40 median 0.65 m vs 0.43 m with no move (worse; r13 had 0.62). Both colonies were already close before any move, so the model's moves hurt there. On the 11 colonies shared with r11, r14 was 0.74 m / within 1 m ~64% vs r11 0.83 m / 60.1%. The hard DLF colonies come later, so this is not a verdict yet.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 32.3% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). The DLF colonies stay at ~10-35% within 1 m. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (13 Dec): STATUS_3 only, every 30 min (PC was off 19:01 yesterday to 15:32 today).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~21:00-22:00.
