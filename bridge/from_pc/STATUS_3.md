# Status 2026-12-11 01:10 IST

## 1. TRAINING
- Running: yes (v10_loop PID 5668, since 10 Dec 23:35), GPU 99%. Restarts today (11 Dec): 0. Yesterday 4, the last at 23:35 after training died at 23:03 while Valorant was running. Valorant + vgc are still running now (01:05), so it may die again (watchdog restarts it).
- Round r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16): 13 of 23 folds done, S42 epoch 39/40, ETA ~03:30. S40 done: within 1 m 66.1 vs no move 80.4, median 0.72 vs 0.43 m (worse). S39: within 1 m 37.1 vs no move 72.6, median 1.23 vs 0.58 m (worse). S31_32A 63.5 vs 46.2 (better). Within 1 m vs no move so far: GWC 33.9 vs 50.9, RWC 46.8 vs 71.4, S23 38.2 vs 66.2, S23A 49.2 vs 64.4, S39 37.1 vs 72.6, S40 66.1 vs 80.4 (worse); pooled 13 folds (787 blocks): within 1 m 51.6 vs no move 55.9, median 1.01 vs 0.97 m; S10A 69.1 vs 53.1, S15I 64.5 vs 58.1, S17 41.7 vs 30.6, S21 52.6 vs 35.1, S22 59.1 vs 40.9 (better). Next: r13_r18_e40_red2_mv1_s4_g16, then r14_r18_e40_red2_mv1_s5_g18 (r11 config, seed 5, gold v18; queued 22:38).
- Gold: GOLD_INDEX v18 (22:38, ID 109 step 3) = v17 + Sector 32-33-34 and Sector 44 now trainable: GMDA layer 31 polygon as start, new Esri z19 tiles. S32-33-34: 6 blocks, 90 plots, start offset median 2.18 m (within 1 m 0%, 2 m 33%). S44: 15 blocks, 136 plots, median 0.00 m (9 of 15 blocks Jatin left at the GMDA spot; within 1 m 60%, 2 m 67%). Only r14 onward uses v18.
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (20:22).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). All 22 colonies, block-weighted: median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%. Bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points (31.6 -> 36.3).
- ID 109: gating pooled within 1 m gated 38.6% vs no move 34.9% (nested per-colony threshold; = ungated 38.6%, the gate adds nothing). 7 colonies stay worse than no move (South City I, S23, S23A, RWC, DLF 3-5), and the model's confidence does NOT predict them (Spearman -0.40). Seq v2 test exact 100.0% on 1,038; applied 22 (only 22 plots have both row neighbours numbered). Real numbered 61.1% -> 61.2% (excl. rough fill). G4 two ways: all plots 49,398 of 125,910 = 39.2%; excluding the rough-fill red plots 49,398 of 80,751 = 61.2%.
- Site plots: checked 25,112, unchecked 36,701, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 125,910). Plots with any house number: 57,924 of 125,910. Areas with outlines: 62 of 346.
- Honest note: within 1 m is only ~37% overall and ~20% in DLF; r11 is worse than no move in 7 colonies and no gate found yet can tell which. The 45,159 rough-fill plots have no plan and are a guess (all red). Numbers cover only gold colonies.

## 3. GITHUB
- Last push: 22:12, d43ab6c: sequence v2 draft numbers on 22 plots in 7 areas. Before it 11b42da (22:08): rough fill, 64 empty outlines, 45,159 red plots (ID 108).
- Live check: index loads; 3 rough-fill files load as draft with matching counts (267 / 2,035 / 3,954); vatika_2 shows the 8 new numbers: pass. Search check not re-run (index.html unchanged).
- Pushed today (11 Dec): STATUS_3 00:10, 00:40, 01:10. Yesterday: STATUS_3 updates; NUMBERS_ID101; S43 OCR result; S44 check; r11 verdict + promotion; rough fill (ID 108); seq v2 numbers; GATING_ID109.md.
- Site re-placement with r11: NOT done (ID 106/109: nothing moves; no gate helps).
- Next push planned: STATUS_3 at the next check-in (~01:40); r12 verdict ~03:30. ID 109 all steps done; the r11 site dry run is skipped unless the lead still wants it (no gate helps).

