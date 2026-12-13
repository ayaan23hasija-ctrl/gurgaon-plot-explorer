NEEDS YOU: power-offs keep costing training time. 12 Dec 03:07 was an unclean power loss (PC off until 14:50). 12 Dec 19:01 was a normal manual shutdown (Valorant was open), and the PC stayed off until 13 Dec 15:32, which cost about 20.5 h. Please leave the PC on overnight, and check the power supply/UPS.

# Status 2026-12-13 16:35 IST

## 1. TRAINING
- Running: yes (v10_loop PID 7556, trainer PID 8120), restarted by the watchdog at 16:31. GPU ~50% while it warms up. Restarts today (13 Dec): 1. The PC was shut down normally at 19:01 on 12 Dec and booted at 15:32 today. The S39 fold resumed from its checkpoint at epoch 8/40.
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 13/25 folds done. Fold 14 (Sector 39) is at epoch 8/40. Sector 32-34 finished: median 1.96 vs 2.18 m with no move, but it has only 6 blocks (within 2 m 50 vs 33%). ETA for the whole round: ~21:00-22:00 today if the PC stays on. Then r15 (gold v20 = + Sector 52).
- Same 11 colonies so far (669 blocks): r14 median 0.74 m / within 1 m 64% (est.). r11 (best): 0.83 m / 60.1%. r13: 0.77 m / 63.1%. No move: 0.98 m / 52.3%. This is early, because the hard DLF colonies come later, so it is not a verdict.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 32.3% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). The DLF colonies stay at ~10-35% within 1 m. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (13 Dec): STATUS_3 only (PC was off 19:01 yesterday to 15:32 today).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~21:00-22:00.
