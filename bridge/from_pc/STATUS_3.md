NEEDS YOU: the 3 overnight power-offs (9 Dec 19:05, 10 Dec 04:12, 11 Dec 03:09) were manual shutdowns right after Valorant (power button or Shut down on the lock screen), not Windows Update. Fix for Vivaan: Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = "Do nothing", and ask whoever plays at night to leave the PC on.

# Status 2026-12-11 16:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 17664, since 12:31), GPU 100%. Restarts today (11 Dec): 1 (PC powered off by hand 03:09-12:15; the watchdog restarted the loop at 12:31).
- Round r13_r18_e40_red2_mv1_s4_g16 (r11 config + seed 4, gold v16) started 14:04, fold 11/23 (S31_32A) epoch 5/40, GPU 88%, ETA ~22:00-00:00. Then r14 (gold v18).
- r13 so far: GWC within 1 m 55.9% vs no move 50.8%, median 0.87 vs 0.97 m (better). RWC 66.2% vs 71.4%, median 0.77 vs 0.67 m (worse). S10A 81.5% vs 53.1%, median 0.60 vs 0.98 m (better; gated head 53.1%, mv-gated 65.4%). S15I 71.0% vs 58.1%, median 0.77 vs 0.98 m (better). S17 45.8% vs 30.6%, median 1.03 vs 1.44 m (better; bad blocks AUC 0.88). S21 54.6% vs 35.1%, median 0.92 vs 1.25 m (better; bad blocks AUC 0.89). S22 68.2% vs 40.9%, median 0.55 vs 1.09 m (better). S23 54.4% vs 66.2%, median 0.93 vs 0.78 m (worse). S23A 71.2% vs 64.4%, median 0.76 vs 0.76 m (mixed: within 2 m 79.7% vs 88.1%). S27_28 66.7% vs 62.7%, median 0.65 vs 0.82 m (better). Pooled 10 folds (617 blocks): within 1 m 62.6% vs no move 52.8%, within 2 m 89.3%.
- Gold: GOLD_INDEX v19 (v18 + Sector 55-56). S55-56 stays out of training (residual 6.53 m after the common shift, ID 110).
- Last 5 rounds: r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22); r12 1.32 m / 33.8% NOT promoted (11 Dec 14:04: within 1 m lower, 5 colonies worse by > 0.3 m).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%, bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points.
- ID 111: G4 best case 89.4% excl. rough fill at 22 Dec (A=20,236 with brochure, B=9,483 out/packed, C=1,774 no brochure; A+B+C = 31,493 live missing). Pace = Jatin's 2,078 plots/day returned since 5 Dec (Ayaan 0). 95% needs 27,411 numbers = 13.2 typing-days, 2.2 days past 22 Dec, even if every pack is typed. Brochures found: 6 of 12 searched (HRERA; 5 with readable plot numbers: S71 Good Earth, Oyster Greens, JMS Premier Floors, The Pearl, ROF Insignia = 927 numbers; Esencia too faint). Not found: S82, S49, S3, S6, S50, S73. New packs: sushant_lok3 (Jatin), anant_raj1 (Ayaan), saraswati_vihar (Jatin). Not sent. HRERA matched 4 of 336 apartments (3 >= 0.9, 1 at 0.7-0.9). 182 site apartments have only a generic name, and most named ones are older than RERA.
- Site plots: checked 26,076, unchecked 36,619, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Real house numbers: 50,140 (61.42% excl. rough fill). Areas with outlines: 62 of 346.
- Honest note: the G4 forecast assumes checkers type numbers as fast as they checked whole colonies so far. No typing-only pack has come back yet, so the real pace is unknown. Within 1 m is only ~37% overall and ~20% in DLF. These accuracy numbers cover only the gold colonies.

## 3. GITHUB
- Last site push: user upload f473a67 (11 Dec 12:03), Sector 55-56 checked. Last PC site push: 10 Dec 22:12, d43ab6c. No site files changed by ID 111.
- Live check: not re-run (no site files changed).
- Pushed today (11 Dec): STATUS_3 several times; ID 110 reports; now ID 111 reports in bridge/from_pc: G4_FORECAST_ID111.md, BROCHURE_HUNT_ID111.md, HRERA_APARTMENTS_ID111.md.
- Next push planned: STATUS_3 every 30 min; r13 fold results as they come.
