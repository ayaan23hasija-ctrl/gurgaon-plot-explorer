NEEDS YOU: the 3 overnight power-offs (9 Dec 19:05, 10 Dec 04:12, 11 Dec 03:09) were manual shutdowns right after Valorant (power button or Shut down on the lock screen), not Windows Update. Fix for Vivaan: Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = "Do nothing", and ask whoever plays at night to leave the PC on.

# Status 2026-12-11 19:36 IST

## 1. TRAINING
- Running: yes (v10_loop PID 17664, since 12:31), GPU 84%. Restarts today (11 Dec): 1 (PC powered off by hand 03:09-12:15; the watchdog restarted the loop at 12:31).
- Round r13_r18_e40_red2_mv1_s4_g16 (r11 config + seed 4, gold v16) started 14:04, fold 19/23 (DLF Phase 3) epoch 5/40, ETA ~22:00-00:00. Then r14 (gold v18).
- r13 so far: GWC within 1 m 55.9% vs no move 50.8%, median 0.87 vs 0.97 m (better). RWC 66.2% vs 71.4%, median 0.77 vs 0.67 m (worse). S10A 81.5% vs 53.1%, median 0.60 vs 0.98 m (better). S15I 71.0% vs 58.1%, median 0.77 vs 0.98 m (better). S17 45.8% vs 30.6%, median 1.03 vs 1.44 m (better). S21 54.6% vs 35.1%, median 0.92 vs 1.25 m (better). S22 68.2% vs 40.9%, median 0.55 vs 1.09 m (better). S23 54.4% vs 66.2%, median 0.93 vs 0.78 m (worse). S23A 71.2% vs 64.4%, median 0.76 vs 0.76 m (mixed). S27_28 66.7% vs 62.7%, median 0.65 vs 0.82 m (better). S31_32A 69.2% vs 46.2%, median 0.68 vs 1.02 m (better; bad blocks AUC 0.65). S39 64.5% vs 72.6%, median 0.78 vs 0.58 m (worse; bad blocks AUC 0.83). S40 67.9% vs 80.4%, median 0.62 vs 0.43 m (worse; only 2 bad blocks, gold already close). S42 40.5% vs 38.1%, median 1.31 vs 1.42 m (better; within 2 m 73.8% vs 57.1%; bad blocks AUC 0.73). S45 59.8% vs 35.1%, median 0.89 vs 1.38 m (better; within 2 m 91.8% vs 84.5%; bad blocks AUC 0.75). S9A 74.1% vs 70.7%, median 0.59 vs 0.71 m (better; bad blocks AUC 0.77). NEW: DLF Phase 1 29.1% vs 16.5%, median 1.49 vs 1.95 m (better; within 2 m 70.4% vs 52.4%; bad blocks AUC 0.73). DLF Phase 2 21.4% vs 17.1%, median 1.79 vs 2.34 m (better; within 2 m 55.7% vs 43.6%; bad blocks AUC 0.81). Pooled 18 folds (~1,330 blocks): within 1 m ~53.2% vs no move ~44.3%.
- Gold: GOLD_INDEX v19 (v18 + Sector 55-56). S55-56 stays out of training (residual 6.53 m after the common shift, ID 110). Sector 52 was marked checked on the site (user upload cd88ebf, 16:54), but no checker zip is in gold_v10 yet, so it is not gold yet.
- Last 5 rounds: r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22); r12 1.32 m / 33.8% NOT promoted (11 Dec 14:04: within 1 m lower, 5 colonies worse by > 0.3 m).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%, bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points.
- Site plots: checked 28,685 (+2,609, Sector 52), unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792 (-24 vs 16:38, from the Sector 52 upload). Areas with outlines: 62 of 346.
- Honest note: r13 pooled numbers are the easier non-DLF folds so far; the DLF folds (where r12 was worse) are running now; DLF 1 and 2 improve on no move, but DLF within 1 m is still only 21-29%. Within 1 m for the best model is only ~37% overall and ~20% in DLF. These numbers cover only the gold colonies.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54), Sector 52 checked. Last PC site push: 10 Dec 22:12, d43ab6c. No site files changed by the PC today.
- Live check: not re-run (no PC site changes).
- Pushed today (11 Dec): STATUS_3 every 30 min; ID 110 and ID 111 reports in bridge/from_pc.
- Next push planned: STATUS_3 every 30 min; r13 verdict ~22:00-00:00.
