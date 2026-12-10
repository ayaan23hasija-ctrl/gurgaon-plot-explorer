# Status 2026-12-10 17:45 IST

## 1. TRAINING
- GPU: BUSY, 98%. r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued).
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Colonies done 12 of 22 (+ S31_32A, S42); S45 epoch 17/40. ETA ~20:45 IST.
- Early r11 signal (12 colonies, 711 blocks, NOT a result): ungated within 1 m 59.1% vs no move 51.5%; head-gated 55.3%. The DLF phases are still to come.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16). r13 gets queued after the r11 verdict (ID 106 step 3).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec.
- ID 106: GMDA numbers test exact 68.7% on 17,038; applied 0 drafts; real numbered 61.2% -> 61.2% (unchanged). FAIL (< 95%): most misses are off by 1-3, i.e. the GMDA centroid lands in the neighbour plot after our block moves (S4, S5, S22, S32-33-34 are 99-100%, so the GMDA numbers themselves are right where plots were not moved). Even a perfect join would fill only 826 plots: GMDA is blank wherever the site is blank. GMDA stopped. Fallback OCR test on Sector 43 is running (result next check-in).
- Site plots: checked 24,974, unchecked 36,839, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%; real numbers without placeholders ~49,400 = 61.2%). Areas with outlines: 62 of 346.
- Honest: "no move" beats every finished model on within 1 m. G1 house check stays on plan (c), checker review only.

## 3. GITHUB
- Last push: this file (17:45). Last site change: 9d91354 (10 Dec 15:40) Sector 43 checked (by the chat).
- Live check: not re-run (no site change this run).
- Pushed today: STATUS_3 updates; G2 empty-sector list; NUMBERS_ID101.md (GMDA numbers test).
- Next: S43 OCR score (~18:15); r11 verdict + r13 queue ~20:45; then the F gating study on r11 folds.
