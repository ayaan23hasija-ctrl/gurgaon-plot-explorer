# Status 2026-12-10 18:40 IST

## 1. TRAINING
- GPU: BUSY (100%). r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued). None since.
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Colonies done 16 of 22 (+ dlf_phase1, dlf_phase2); now dlf_phase3 epoch 6/40. ETA ~20:45 IST.
- r11 so far (16 colonies, 1,212 blocks, model without gate): median 0.95 m vs 1.25 m with no move; within 1 m 49.7% vs 41.2%; within 2 m 81.9% vs 75.2%; bad blocks caught 38%. DLF Phase 2: 1.88 m (no move 2.34 m), within 1 m 20.7% vs 17.1%. Not final; the verdict comes when all 22 are done.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16). r13 gets queued after the r11 verdict (ID 106 step 3).
- Gold: GOLD_INDEX v17 (= v16 + Sector 44, Jatin 10 Dec 17:47). Sector 44 and Sector 32-33-34 are not trainable yet (GMDA start, no full Esri z19 tile; ID 101 item 3).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec. r11 is compared at ~20:45 (it uses gold v15, so the fold set differs from r06; the verdict uses the same folds for both).
- Site plots: checked 25,112, unchecked 36,701, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%; real numbers without placeholders about 61%). Areas with outlines: 62 of 346.
- Honest: the r11 numbers above are partial (16 of 22 colonies). Until now "no move" beat every finished model on within 1 m. Numbers cover only gold colonies; colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site change: 6e24ab4 (10 Dec 17:51, upload by the user/chat): Sector 44 checked (Jatin).
- Live check: not re-run (the PC changed no site files this run).
- Pushed today: STATUS_3 updates; G2 empty-sector list; NUMBERS_ID101.md (GMDA numbers test); S43 OCR result; S44 check; this file.
- Next: r11 verdict + r13 queue ~20:45; then the F gating study on r11 folds; ID 101 item 3 (S32-33-34 + S44 trainable) on CPU.
