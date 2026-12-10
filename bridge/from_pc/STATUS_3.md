# Status 2026-12-10 16:15 IST

## 1. TRAINING
- GPU: BUSY, 99%. r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued).
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Folds done 5 of 21 (GWC, RWC, S10A, S15I, S17); fold 6 S21_22 epoch 22/40. ETA ~20:45 IST.
- Early r11 signal (5 folds only, NOT a result): ungated model median 0.78 m, within 1 m 62.2% vs no move 52.5% on the same folds (r10 on those folds: 51.3%). Head-gated: GWC 52.5, RWC 67.5, S10A 61.7, S15I 61.3, S17 43.1. The other 16 folds (incl. the DLF phases, where earlier rounds lost) can still undo this.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4) on GOLD v16 (v15 + Jatin's Sector 39 + 40 fixed blocks).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec. 8 rounds in a row not promoted.
- Honest: "no move" gives within 1 m 34.6%; every finished model is WORSE than not moving on within 1 m. Site placement was NOT re-run with any model.
- Site plots: checked 24,974, unchecked 36,839, draft 15,736, GMDA draft 3,202 (total 80,751; Sector 43 now checked). Plots with house numbers: 57,906 of 80,751 (71.7%). Areas with outlines: 62 of 346.
- Most plots with no number: Palam Vihar 4,552, South City 2 1,486, Anant Raj Estate 1,485, Sector 52 1,090, Sushant Lok 3 1,001.
- G2 empty sectors CLOSED (honest list): 2 of 9 visible (115, M2); 87, 96, 97, 98, 100, 101, M12 have nothing in OSM, GMDA or HRERA. coverage\id98\EMPTY_SECTORS.md.

## 3. GITHUB
- Last push: this file (16:15). Last site change: 9d91354 (10 Dec 15:40) Sector 43 checked (by the chat).
- Live check: not re-run (no site change this run).
- New checker pack (ID 103 step 3): to_checkers\sector15_ii "for: Jatin" - Sector 15 Part II, 1,061 plots, 90 red, 24 with no number, 69 blocks, realbetter brochure jpg, 3 zips 1.26 / 3.28 / 5.72 MB, LOAD TEST pass. Not sent: Jatin already has 3 out (Sector 47, Mayfield, Sector 52); the mail task decides when.
- Next: ID 101 items 5 (G1_STATUS.md), 2 (GMDA numbers), 3 (S32-33-34 trainable), OCR test on S43, F gating study on CPU while r11 trains; r11 result ~20:45.
