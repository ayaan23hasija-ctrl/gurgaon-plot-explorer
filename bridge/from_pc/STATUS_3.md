NEEDS YOU: training keeps getting killed when Valorant starts or the PC is switched off (17:36 today: ~30 min lost; 12-13 Dec shutdown: ~20.5 h lost). Valorant is open now (since 21:20); training is still alive. Please leave the PC on overnight, and close Valorant when you are done if you can.

# Status 2026-12-13 22:08 IST

## 1. TRAINING
- Running: yes (v10_loop PID 14852, trainer PID 17544, since 18:05). GPU 99%. Restarts today (13 Dec): 2 (16:31 after the shutdown; 18:05 after programs were stopped at 17:36).
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): all 25 leave-one-out folds DONE at 22:01. Now training the final model on all colonies (epoch 8/40, ~30 s/epoch, ends ~22:25). Then r15 (gold v20 = + Sector 52).
- Last fold, Sushant Lok 1 (275 blocks): median 1.28 m vs 1.82 m with no move, within 1 m 38.6% vs 29.5% (better; red AUC 0.71).
- Last 5 rounds (median / within 1 m / promoted): r11 1.35 m / 38.6% YES (10 Dec); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 1.28 m / 41.6% (26 colonies) -> passes the promotion rule (see 2).

## 2. ACCURACY
- r14 verdict vs best (r11), 22 shared colonies: median 1.28 vs 1.35 m, within 1 m 40.5% vs 38.6%, within 2 m 70.5% vs 70.2%, no colony worse by more than 0.3 m -> PROMOTE. Same with the move gate: 1.29 vs 1.35 m, 38.5% vs 36.9%. The loop writes the promotion itself when the final model ends (~22:25).
- Best model until then: r11 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- r14 on all 26 colonies: median 1.28 m (no move 1.44), within 1 m 41.6% (no move 37.1%), within 2 m 71.2% (no move 65.7%), bad blocks caught 31.0% (top 20%).
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: numbers come only from gold colonies (leave-one-out). r14 is still worse than no move in some colonies: Sector 44 (3.31 m vs 0.00 m; it moved blocks that were already right), DLF Phase 4 and 5, Sectors 39 and 40, and adds nothing in DLF Phase 3. Colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (the PC changed no site files).
- Pushed today (13 Dec): STATUS_3 only, every 30 min.
- Next push planned: after r14 is promoted (~22:25): a dry run first (which unchecked/draft blocks r14 would move, per colony, with the move gate), then the re-placement of unchecked/draft colonies (rigid block moves only, checked plots untouched), smoke test, and push. Earliest ~23:00-00:00.
