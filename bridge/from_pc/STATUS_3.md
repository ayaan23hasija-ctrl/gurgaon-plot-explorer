# Status 2026-12-11 01:40 IST

## 1. TRAINING
- Running: yes (v10_loop PID 5668, since 10 Dec 23:35), GPU 99%. Restarts today (11 Dec): 0. Yesterday 4, the last at 23:35 after training died at 23:03 while Valorant was running. Valorant/Vanguard processes are still running now (01:35), so it may die again (watchdog restarts it).
- Round r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16): 14 of 23 folds done, S9A epoch 11/40. Folds take ~31 min each, so the new ETA is ~06:30 (the earlier ~03:30 was too early). New: S42 within 1 m 21.4 vs no move 38.1, median 1.61 vs 1.42 m (worse); S45 within 1 m 46.4 vs no move 35.1, median 1.02 vs 1.38 m (better). Pooled 14 folds (15 colonies, 926 blocks): within 1 m 49.7 vs no move 52.9, within 2 m 86.4 vs 86.4, median 1.01 vs 0.98 m, bad blocks caught 43.7% (top 20%). So far r12 is slightly worse than not moving. Next: r13_r18_e40_red2_mv1_s4_g16, then r14_r18_e40_red2_mv1_s5_g18 (r11 config, seed 5, gold v18).
- Gold: GOLD_INDEX v18 (10 Dec 22:38) = v17 + Sector 32-33-34 (6 blocks, 90 plots) and Sector 44 (15 blocks, 136 plots). Only r14 onward uses v18.
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). All 22 colonies, block-weighted: median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%. Bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points (31.6 -> 36.3).
- Site plots: checked 25,112, unchecked 36,701, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 125,910). Plots with any house number: 57,924 of 125,910. Areas with outlines: 62 of 346.
- Honest note: within 1 m is only ~37% overall and ~20% in DLF; r11 is worse than no move in 7 colonies (South City I, S23, S23A, RWC, DLF 3-5) and no gate found yet can tell which. The 45,159 rough-fill plots have no plan and are a guess (all red). Numbers cover only gold colonies.

## 3. GITHUB
- Last site push: 10 Dec 22:12, d43ab6c: sequence v2 draft numbers on 22 plots in 7 areas. Before it 11b42da (22:08): rough fill, 64 empty outlines, 45,159 red plots (ID 108).
- Live check: index loads; rough-fill files load as draft with matching counts; vatika_2 shows the new numbers: pass. Search check not re-run (index.html unchanged).
- Pushed today (11 Dec): STATUS_3 00:10, 00:40, 01:10, 01:40. No site files changed today.
- Site re-placement with r11: NOT done (ID 106/109: nothing moves; no gate helps).
- Next push planned: STATUS_3 at the next check-in (~02:10); r12 verdict ~06:30.
