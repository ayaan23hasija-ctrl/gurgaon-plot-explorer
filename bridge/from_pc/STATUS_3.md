# Status 2026-12-10 17:12 IST

## 1. TRAINING
- GPU: BUSY, 100%. r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued).
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Colonies done 10 of 22 (GWC, RWC, S10A, S15I, S17, S21, S22, S23, S23A, S27_28); S31_32A epoch 13/40. ETA ~20:45 IST.
- Early r11 signal (10 colonies, 617 blocks, NOT a result): ungated model within 1 m 59.6% vs no move 52.8%; head-gated 55.4%. Worse than no move on S23 (54.4 vs 66.2%), S23A (61.0 vs 64.4%) and RWC (67.5 vs 71.4%). The 12 colonies left include the DLF phases, where earlier rounds lost.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4) on GOLD v16 (v15 + Jatin's Sector 39 + 40 fixed blocks).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec. 8 rounds in a row not promoted.
- Honest: "no move" gives within 1 m 34.6%; every finished model is WORSE than not moving on within 1 m. Site placement was NOT re-run with any model.
- Site plots: checked 24,974, unchecked 36,839, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%). Areas with outlines: 62 of 346.
- G1 house check is LATE and honest status is written: coverage\id101\G1_STATUS.md. MS footprints, the Esri detector and the road-edge fit all score at chance. Plan B options: (a) roof labels, (b) spot-check packs, (c) checker review only. The PC keeps (c) until told otherwise.

## 3. GITHUB
- Last push: this file (17:12). Last site change: 9d91354 (10 Dec 15:40) Sector 43 checked (by the chat).
- Live check: not re-run (no site change this run).
- Pushed today: STATUS_3 updates; G2 empty-sector list; Sector 31-32A + 32-33-34 checked (9 Dec).
- Next: ID 101 item 2 (GMDA numbers, >= 95% exact test first), item 3 (S32-33-34 trainable), OCR test on S43, F gating study; r11 result + promotion check ~20:45.
