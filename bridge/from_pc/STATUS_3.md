NEEDS YOU: the PC lost power at 20:08 on 11 Dec (unclean: event 41, a power cut or hard crash). Please check the power supply/UPS. Training and the G3 job also stop whenever Valorant/Vanguard runs (00:08 today); earlier overnight offs (9-11 Dec) were manual shutdowns after Valorant: set Power Options > power button = "Do nothing".

# Status 2026-12-12 01:40 IST

## 1. TRAINING
- Running: yes (v10_loop PID 3780, trainer PID 7888, since 01:05), GPU 99%. Restarts today (12 Dec): 2 (00:08 stop while Valorant/Riot ran; the 00:36 run's restart died at 00:41 when that run ended; watchdog restart 01:05). About 1 h lost.
- Round r13_r18_e40_red2_mv1_s4_g16 (r11 config + seed 4, gold v16): last fold 23/23 (Sushant Lok 1) epoch 27/40, ETA ~01:50. Then r14 (gold v18), then r15 (gold v20 = + Sector 52).
- r13 Malibu Town: within 1 m 23.5% vs no move 24.5%, median 1.74 vs 2.28 m (within 2 m 57.8 vs 42.2; bad blocks AUC 0.76). South City I: within 1 m 19.6% vs 46.2%, median 1.70 vs 1.14 m (WORSE; AUC 0.69).
- r13 pooled so far (22 folds, 1,966 blocks): median 1.31 m vs 1.38 m no move, within 1 m 41.6% vs 38.2%, within 2 m 71.9%, bad blocks caught 32.5% (top 20%). Verdict next run.
- Last 5 rounds: r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22); r12 1.32 m / 33.8% no (11 Dec 14:04); r13 pending.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%, bad blocks caught 38% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r13 is not yet a promotion candidate: South City I is 0.56 m worse than no move, and per-colony checks vs r11 run at the end of the round.
- ID 112 G3 dry run DONE (01:10, report only, nothing on the site changed; r11 head, CPU): 1,868 of 3,983 blocks flagged red (19,925 of 47,095 plots). Unchecked 1,049/2,372 blocks (12,320 plots), draft 565/1,214 (5,391), GMDA draft 254/397 (2,214). Most red: South City 2 135/192, Sushant Lok 3 92/187, Vatika 2 87/100, Mayfield 76/227, Uppal 75/91, Anant Raj 71/114, Suncity 48/49. Sector 9: 0/62.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: the red head agrees with checkers on only 72% of gold blocks (66% for "pass all"), so the G3 red flags on drafts are likely-bad, not proven. Within 1 m is ~37-42% overall and ~20% in DLF. All accuracy numbers cover only the gold colonies.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (12 Dec): STATUS_3 every 30 min; G3_DRYRUN_ID112.md (this push).
- Next push planned: r13 verdict ~02:10; STATUS_3 every 30 min.
