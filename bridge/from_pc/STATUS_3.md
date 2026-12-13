NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off. At 17:36 today the trainer, Google Drive and Razer were all stopped together, just before Valorant started (17:58). The watchdog restarted training at 18:05, so about 30 min were lost. Earlier, the PC was shut down at 19:01 on 12 Dec and stayed off until 15:32 today (about 20.5 h lost). Valorant was started again at 21:20 and is open now. Training is still alive. Please leave the PC on overnight, and close Valorant when you are done if you can.

# Status 2026-12-13 21:36 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, trainer PID 17544, since 18:05). GPU 97%. Valorant open (restarted 21:20). Restarts today (13 Dec): 2 (16:31 after the shutdown; 18:05 after programs were stopped at 17:36).
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 24/25 folds done. The last fold (South City 1) is at epoch 34/40 (~35 s/epoch). Round ends ~21:45 with the verdict soon after. Then r15 (gold v20 = + Sector 52).
- New fold: Malibu Town (102 blocks): median 1.70 m vs 2.28 m with no move, within 2 m 54.9% vs 42.2% (better), within 1 m 22.6% vs 24.5% (slightly worse). r11 got 1.88 m and r13 1.74 m here. Red AUC 0.73.
- On the 24 colonies done so far, r14 is 1.09 m / within 1 m 43.4% / within 2 m 72.6% (no move: 1.42 m / 37.6%). No colony is worse than r11 by more than 0.3 m. r11 on these colonies: 1.25 m / 40.1% (20 shared). This is not a verdict yet.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 33.0% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). The model adds nothing in DLF Phase 3 and 4, and makes DLF Phase 5 worse. Sector 44 shows the model can move blocks that were already right. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (13 Dec): STATUS_3 only, every 30 min (the PC was off from 19:01 yesterday to 15:32 today).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~22:00. If r14 is promoted, the site re-placement and push follow.
