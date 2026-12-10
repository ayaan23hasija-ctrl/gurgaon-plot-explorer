# Status 2026-12-10 20:10 IST

## 1. TRAINING
- GPU: BUSY (100%, 5.5 GB). r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued). None since.
- r11: all 22 leave-one-colony-out folds DONE (20:03). Now training the final model on all colonies, epoch 8/40, ETA ~20:22. Then the loop runs the promotion check itself.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16), then r13_r18_e40_red2_mv1_s4_g16 (r11 config, seed 4, gold v16; ID 106 rule: r11 ungated beat no move by >= 2 points).
- Gold: GOLD_INDEX v17 (= v16 + Sector 44, Jatin 10 Dec 17:47). Sector 44 and Sector 32-33-34 are not trainable yet (ID 101 item 3).
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 33.0% no; r11 (head-gated) 1.35 m / 36.3% - passes the promotion rule (loop confirms ~20:22).

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36), median 1.39 m, within 1 m 31.6%. r11 is expected to replace it at ~20:22.
- r11 vs r06 (21 common colonies, the loop's rule): head-gated median 1.35 vs 1.39 m, within 1 m 36.3% vs 31.6%, no move 34.6%. No colony worse than r06 by > 0.3 m. FIRST round to beat no move on within 1 m.
- r11, all 22 colonies (block-weighted): no move median 1.82 m / within 1 m 34.9% / within 2 m 64.2%; ungated 1.35 m / 38.6% / 70.2%; head-gated 1.35 m / 36.9% / 69.9%. Bad blocks caught 38% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Non-DLF (17 colonies): within 1 m no move 44.2%, ungated 48.7%, gated 46.2%. DLF 1-5: 17.4% / 19.7% / 19.5%.
- Worse than no move (within 1 m): South City I 23.1% vs 46.1% (median 1.76 vs 1.14 m), S23 55.9 vs 66.2, S23A 59.3 vs 64.4, RWC 67.5 vs 71.4, DLF 3, 4, 5. A per-colony gate (F study, next) should keep those unmoved.
- Site plots: checked 25,112, unchecked 36,701, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%; real numbers about 61%). Areas with outlines: 62 of 346.
- ID 106: GMDA numbers test exact 68.7% on 17,038; applied 0 drafts; real numbered 61.1% -> 61.1%.
- Honest: within 1 m is still only ~37% overall and ~20% in DLF. Numbers cover only gold colonies; colonies with no gold nearby and empty plots are not measured. The site placement is NOT re-run with r11 (ID 106: nothing on the site moves this item).

## 3. GITHUB
- Last site change: 6e24ab4 (10 Dec 17:51, upload by the user/chat): Sector 44 checked (Jatin).
- Live check: not re-run (the PC changed no site files this run).
- Pushed today: STATUS_3 updates; G2 empty-sector list; NUMBERS_ID101.md; S43 OCR result; S44 check; r11 verdict (R11_VERDICT_ID106.md); this file.
- Next: confirm r11 promotion ~20:22; F gating study on r11 folds (CPU); ID 101 item 3 (S32-33-34 + S44 trainable). A site re-placement with r11 waits for the lead's go (ID 106 holds it).
