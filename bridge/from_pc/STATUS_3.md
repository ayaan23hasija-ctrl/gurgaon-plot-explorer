# Status 2026-12-10 18:08 IST

## 1. TRAINING
- GPU: BUSY. r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued).
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Colonies done 14 of 22 (+ S45, S9A); now dlf_phase1 epoch 10/40. ETA ~20:45 IST.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16). r13 gets queued after the r11 verdict (ID 106 step 3).
- Gold: GOLD_INDEX v17 written 18:10 (= v16 + Sector 44, Jatin 10 Dec 17:47). Sector 44 is NOT trainable yet: all 138 plots come straight from GMDA (no pipeline start) and no Esri z19 tile fully covers it. This is the same case as Sector 32-33-34 (ID 101 item 3).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec.
- ID 106: GMDA numbers test exact 68.7% on 17,038; applied 0 drafts; real numbered 61.1% -> 61.1% (unchanged). Fallback OCR test on Sector 43 (realbetter brochure): exact 25.2% (28 of 111 plots that got an OCR number; only 8% of 1,390 plots got one), 23 off by 1-3. FAIL -> OCR stopped. Neither automatic number source is usable; G4 numbers now depend on checkers.
- Site plots: checked 25,112, unchecked 36,701, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%; real numbers without placeholders about 61%). Areas with outlines: 62 of 346.
- Honest: "no move" beats every finished model on within 1 m. G1 house check stays on plan (c), checker review only.

## 3. GITHUB
- Last site change: 6e24ab4 (10 Dec 17:51, upload by the user/chat): Sector 44 checked (Jatin), 138 plots, 1 red (ADD-14 plot 5). PC check: 0 plot overlaps with other areas (only 3 DDP sector-outline polygons, left as they are).
- Live check: not re-run (the PC changed no site files this run).
- Pushed today: STATUS_3 updates; G2 empty-sector list; NUMBERS_ID101.md (GMDA numbers test); this file (S43 OCR result, S44 check).
- Next: r11 verdict + r13 queue ~20:45; then the F gating study on r11 folds; ID 101 item 3 (S32-33-34 + S44 trainable) on CPU.
