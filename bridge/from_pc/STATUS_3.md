# Status 2026-12-10 21:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 10812, GPU 100%), since 14:37. Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued). None since.
- Round r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16) started 20:22; fold 5 of 23 (S17) epoch 16/40 (GWC, RWC, S10A, S15I done). ETA ~03:00. So far, within 1 m vs no move: GWC 33.9 vs 50.9%, RWC 46.8 vs 71.4% (worse); S10A 69.1 vs 53.1%, S15I 64.5 vs 58.1% (better). Then r13_r18_e40_red2_mv1_s4_g16 (r11 config, seed 4, gold v16).
- Gold: GOLD_INDEX v17 (= v16 + Sector 44, Jatin 10 Dec 17:47). Sector 44 and Sector 32-33-34 are not trainable yet (ID 101 item 3).
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (20:22).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Loop rule (21 common colonies, head-gated): median 1.35 m, within 1 m 36.3% (no move 34.6%). All 22 colonies, block-weighted: median 1.35 m, within 1 m 36.9%, within 2 m 69.9%. Bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points (31.6 -> 36.3). No colony worse than r06 by > 0.3 m. First round to beat no move on within 1 m.
- Site plots: checked 25,112, unchecked 36,701, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%; real numbers about 61%). Areas with outlines: 62 of 346.
- Honest note: within 1 m is still only ~37% overall and ~20% in DLF. r11 is WORSE than no move in South City I (23.1% vs 46.1% within 1 m), S23, S23A, RWC and DLF 3-5, so it needs a per-colony gate before it moves anything on the site. Numbers cover only gold colonies; colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site change: 6e24ab4 (10 Dec 17:51, upload by the user/chat): Sector 44 checked (Jatin).
- Live check: not re-run (no site files changed since 6e24ab4).
- Pushed today: STATUS_3 updates; G2 empty-sector list; NUMBERS_ID101.md; S43 OCR result; S44 check; r11 verdict (R11_VERDICT_ID106.md); r11 promotion (this file).
- Site re-placement with r11: NOT done. ID 106 says nothing on the site moves in this item (PC_NEXT wins over standing order 2), and r11 would make 7 colonies worse without a gate. It waits for the lead's go plus the F gating study.
- Next push planned: STATUS_3 at the next check-in (~22:10); F gating study result when ready.
