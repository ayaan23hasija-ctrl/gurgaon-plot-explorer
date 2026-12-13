NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off. Today at 17:36 all background programs (trainer, Google Drive, Razer) were stopped together, right before Valorant started (17:58). The watchdog restarted training at 18:05, so about 30 min were lost. Earlier: the PC was shut down at 19:01 on 12 Dec and stayed off until 15:32 today (about 20.5 h lost). Valorant is still open now (since 17:59). Please leave the PC on overnight, and if you can, close Valorant when you are done.

# Status 2026-12-13 19:37 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, trainer PID 17544, since 18:05). GPU 100%, Valorant still open. Restarts today (13 Dec): 2 (16:31 after the shutdown; 18:05 after programs were stopped at 17:36, around the Valorant start).
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): 20/25 folds done. Fold 21 (DLF Phase 2) is at epoch 31/40 (~33 s/epoch). ETA for the whole round: ~21:30-22:30 today if the PC stays on. Then r15 (gold v20 = + Sector 52).
- New fold: DLF Phase 1 (206 blocks) got better: median 1.56 m vs 1.95 m with no move, within 1 m 29.1% vs 16.5%, within 2 m 69.9% vs 52.4% (red AUC 0.73), but slightly worse than r11 (1.50 m) and r13 (1.49 m) on this colony. Earlier: Sector 9A better (0.53 vs 0.71 m); Sector 44 worse (3.31 m vs 0.00 m; the model moved blocks that were already right).
- On the 19 colonies done so far, r14 is 0.84 m / within 1 m 56.9% / within 2 m 85.8% (no move: 0.98 m / 47.4%). The other hard DLF colonies (2-5) come next, so this is not a verdict yet.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 32.3% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r12 and r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). The DLF colonies stay at ~10-35% within 1 m. Sector 44 shows the model can move blocks that were already right. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (13 Dec): STATUS_3 only, every 30 min (PC was off 19:01 yesterday to 15:32 today).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~21:30-22:30.

