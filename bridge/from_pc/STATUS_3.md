NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off. At 17:36 today the trainer, Google Drive and Razer were all stopped together, just before Valorant started (17:58). The watchdog restarted training at 18:05, so about 30 min were lost. Earlier, the PC was shut down at 19:01 on 12 Dec and stayed off until 15:32 today (about 20.5 h lost). Valorant is still open (since 17:59). Please leave the PC on overnight, and close Valorant when you are done if you can.

# Status 2026-12-13 21:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, trainer PID 17544, since 18:05). GPU 49% at check (busy). Valorant still open. Restarts today (13 Dec): 2 (16:31 after the shutdown; 18:05 after programs were stopped at 17:36).
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 23/25 folds done. Fold 24 (Malibu Town) is at epoch 22/40 (~30-45 s/epoch). ETA for the whole round: ~22:00-22:45 today if the PC stays on. Then r15 (gold v20 = + Sector 52).
- New fold: DLF Phase 5 (38 blocks): median 1.91 m vs 1.48 m with no move, within 1 m 15.8% vs 26.3% (worse). Moved 97% of blocks and made them worse (red AUC 0.70).
- On the 23 colonies done so far, r14 is 1.09 m / within 1 m 44.6% / within 2 m 73.6% (no move: 1.38 m / 38.3%). On the same 19 colonies as r11: r14 1.10 m vs r11 1.14 m, no colony worse by more than 0.3 m. On the same 21 as r13: 1.06 vs 1.07 m. Malibu Town and 1 more fold still to come, so this is not a verdict yet.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 33.0% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). DLF Phase 3, 4 and 5 get nothing (or worse) from the model. Sector 44 shows the model can move blocks that were already right. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (13 Dec): STATUS_3 only, every 30 min (PC was off 19:01 yesterday to 15:32 today).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~22:00-22:45.
