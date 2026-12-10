# Status 2026-12-10 22:15 IST

## 1. TRAINING
- Running: yes (v10_loop PID 10812, GPU 97%), since 14:37. Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued). None since.
- Round r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16): 7 of 23 folds done, S23 epoch 25/40, ETA ~03:00. Within 1 m vs no move so far: GWC 33.9 vs 50.9, RWC 46.8 vs 71.4 (worse); S10A 69.1 vs 53.1, S15I 64.5 vs 58.1, S17 41.7 vs 30.6, S21 52.6 vs 35.1, S22 59.1 vs 40.9 (better). Next: r13_r18_e40_red2_mv1_s4_g16 (queued).
- Gold: GOLD_INDEX v17 (= v16 + Sector 44, Jatin 10 Dec 17:47). Sector 44 and Sector 32-33-34 are not trainable yet (ID 109 step 3 -> v18).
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
- Pushed today: STATUS_3 updates; NUMBERS_ID101; S43 OCR result; S44 check; r11 verdict + promotion; rough fill (ID 108); seq v2 numbers; GATING_ID109.md.
- Site re-placement with r11: NOT done (ID 106/109: nothing moves; no gate helps).
- Next push planned: STATUS_3 at the next check-in (~22:40); ID 109 step 3 (gold v18) and the r11 site dry run when done.
