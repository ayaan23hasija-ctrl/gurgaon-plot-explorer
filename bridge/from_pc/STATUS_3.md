# Status 2026-12-05 23:37 IST

NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: no trained model so far beats leaving the plots where they are on "within 1 m" (30% of blocks before the model, 19-25% after). Until one does, I will NOT re-run placement on the site even if a round is "promoted". Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 20448, trainer PID 1440, GPU 100%. Running since 22:07, when it resumed dlf_phase3 at epoch 21 from its checkpoint.
- Restarts today: 2. Both were clean power-offs started by SYSTEM through winlogon (event 1074, reason 0x500ff, then kernel event 109 "Shutdown Off"):
  - 03:30, back at 10:24.
  - 21:29, back on at 21:32. Training was not restarted until this run at 22:07, so 38 min were lost.
  - This looks like a power-button press or a shutdown from the lock screen, not Windows Update.
- Round r04 (resnet18, 40 epochs, red weight 2) started 17:31. All 18 folds finished at 23:28. The final model (trained on every colony) is at epoch 21/40, about 22 s per epoch, so it ends about 23:44. The promotion decision follows; I will report it in the next run (about 00:05).
- r04 folds so far (model vs no move, median / within 1 m): Greenwood 1.31 vs 0.97 m, 37% vs 51%; Rosewood 1.16 vs 0.67 m, 39% vs 71%; S17 1.23 vs 1.44 m, 40% vs 31%; S21 1.28 vs 1.25 m, 41% vs 35%; S22 1.08 vs 1.09 m, 45% vs 41%; S23 1.14 vs 0.78 m, 37% vs 66%; S27_28 0.82 vs 0.82 m, 57% vs 63%; S42 1.48 vs 1.42 m, 26% vs 38%; S45 0.99 vs 1.38 m, 51% vs 35%; S9A 0.93 vs 0.71 m, 59% vs 71%; dlf_phase1 1.57 vs 1.95 m, 28% vs 17% (206 blocks, the biggest fold); dlf_phase2 1.84 vs 2.34 m, 18% vs 17% (140 blocks); dlf_phase3 2.75 vs 2.74 m, 9% vs 11% (242 blocks); dlf_phase4 1.99 vs 1.83 m, 18% vs 30% (111 blocks); dlf_phase5 2.39 vs 1.48 m, 5% vs 26% (38 blocks); malibu_town 1.85 vs 2.28 m, 23% vs 25% (102 blocks); south_city1 1.88 vs 1.14 m, 19% vs 46% (143 blocks); sushant_lok1 1.46 vs 1.82 m, 31% vs 29% (275 blocks). r04 summary (each colony counted once): within 1 m 32.4% after vs 39.0% before; within 2 m 69.8% vs 69.1%; red flags catch 40.7% of bad blocks in the top 20%. Because within 1 m dropped, r04 will probably not be promoted. The pattern holds: where the plots were already close (Greenwood, Rosewood, S23, S27_28, S9A) the model makes them worse; where they were off (S17, S21, S22, S45, dlf_phase1, dlf_phase2) it helps. Red flags catch 14-80% of bad blocks in the top 20%.
- Gold in r04: 18 colonies, 1,900 blocks. Newest: Rosewood (77 blocks / 1,169 checked plots, added 15:08); Greenwood added 13:10. r04 is the first round judged by the standing promotion rule.
- Last rounds. All are leave-one-colony-out on the same 16 colonies (1,764 blocks), block-weighted median:
  - r01: median 1.67 m, within 1 m 22.8%, within 2 m 57.1%. Promoted: yes (current best).
  - r02: median 1.63 m, within 1 m 24.5%, within 2 m 57.7%. Promoted: no (old rule; weights not saved).
  - r03 (finished 17:31): median 1.90 m, within 1 m 18.7%, within 2 m 48.4%. Promoted: NO. It is worse than r01 on all three numbers, and 4 colonies are worse by more than 0.3 m (dlf_phase5 3.17 vs 2.36 m, S42 2.10 vs 1.66, south_city1 2.33 vs 1.96, malibu_town 2.70 vs 2.36).

## 2. ACCURACY
- Best model: r01 (promoted 4 Dec 23:28). Over 16 gold colonies and 1,764 blocks:
  - Median error 1.67 m (1.82 m before the model).
  - Within 1 m 22.8% (30.2% before). Within 2 m 57.1% (58.7% before).
  - Bad blocks caught: 29.4% (the checker's fixed blocks that fall in the model's top 20% of red flags).
  - Counts right: NOT measured. v10 predicts block shifts and red flags only; it does not count plots.
- Change vs previous best: none (r02 and r03 not promoted).
- Site plots (our files): 68,519. Checked 15,044, unchecked 32,892, draft 20,583, GMDA draft 0 (ID 76 B4 not done yet).
  - The checked areas hosted from the ChatGPT site are not in these counts (DLF 1-5, SL I, SC I, Malibu, S57/17/22).
- House numbers: 51,163 of 68,519 plots. Most missing: Palam Vihar 4,664 of 5,292; Lic 107/2010 1,486 of 1,486; Sector 52 1,128; Uppal 1,087; Vatika 2 1,072; Lic 199/2008 841 of 841; Mayfield 787; DLF Garden City 779 of 779.
- Outlines: 45 of 86 areas.
- Honest note:
  - The model makes the median a little better but within 1 m worse. It is not ready to move plots on its own; its useful output is the red flags.
  - The numbers cover the gold colonies only (HSVP sectors and DLF). Licence colonies far from any gold (Palam Vihar, Pataudi, S58-63A) have no measured accuracy.

## 3. GITHUB
- Last site push: 15:10, commit 8c3c013: Rosewood City checked (Jatin, 1,361 plots + roads/sites); Rosewood wins overlaps. Since then only bridge/status commits.
- Last status push: 23:37. Live check: not re-run this run (no site change). The last full headless check was at 14:45 and passed (page loads, clicks, 3 searches).
- Pushed today: about 30 commits, including 31 PC colonies, the classic layout, boundaries, overlaps, Greenwood, Mac packs, S9A, GMDA commercial, index.html updates, outlines, Palam Vihar numbers, DLF streets and Rosewood.
- Next push planned: status every 30 min. The r04 result comes at about 00:00; the site changes only if r04 is promoted AND beats no-move.

