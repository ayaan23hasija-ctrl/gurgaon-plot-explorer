# Status 2026-12-11 12:45 IST

## 1. TRAINING
- Running: yes (v10_loop PID 17664, since 12:31), GPU 99%. Restarts today (11 Dec): 1. The PC was powered off at 03:09 (Windows shutdown by SYSTEM, event 1074, reason 0x500ff, so not a crash) and was back up at 12:15. The watchdog restarted the loop at 12:31; it resumed DLF Phase 4 at epoch 16. 9.5 h of training lost.
- Round r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16): 19 of 23 folds done, DLF Phase 4 epoch 36/40. ETA ~14:30-15:00 for the 4 folds left (DLF 5, Malibu Town, South City I, Sushant Lok I). Pooled so far (19 colonies, 1,572 blocks): within 1 m 38.1 vs no move 39.2, within 2 m 73.0 vs 70.2, so about equal to not moving. Next: r13 (gold v16), then r14 (gold v18).
- Gold: GOLD_INDEX v19 (11 Dec 13:00) = v18 + Jatin's Sector 55-56 (checked 11 Dec 11:52). Built: 33 blocks, 742 fixed plots. WARNING: GMDA is ~11 m from Jatin's positions here (median 11.05 m, within 1 m 3%; common shift ~7.5 m east-south-east), far outside the other gold (0-2 m). Only runs with gold_v>=19 load it, and none is queued yet (lead to decide).
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). All 22 colonies, block-weighted: median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%. Bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points (31.6 -> 36.3).
- Site plots: checked 26,076, unchecked 36,619, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with any house number: 58,806 of 126,792. Areas with outlines: 62 of 346. Change since 03:08: the user uploaded Jatin's checked Sector 55-56 (964 plots, 89 red) to the site at 12:03.
- Honest note: within 1 m is only ~37% overall and ~20% in DLF. r11 is worse than no move in 7 colonies, and no gate found yet can tell which ones. The 45,159 rough-fill plots have no plan and are a guess (all red). These numbers cover only the gold colonies.

## 3. GITHUB
- Last site push: user upload f473a67 (11 Dec 12:03): Sector 55-56 checked (index.json + sector_55_56_full.json). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (index.html unchanged; PC pushed no site files today).
- Pushed today (11 Dec): STATUS_3 00:10-03:08 (7 times), 12:45. No PC site files changed today.
- Site re-placement with r11: NOT done (ID 106/109: nothing moves; no gate helps).
- Next push planned: STATUS_3 at the next check-in (~13:15); r12 verdict ~15:00.
