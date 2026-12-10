## 2026-12-11 02:40 - check-in: no new ID (109 handled); r12 fold 18/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 99%. r12 DLF Phase 1 done: within 1 m 25.7 vs no move 16.5, median 1.51 vs 1.95 m (better). Pooled 17 colonies (1,190 blocks): within 1 m 46.1 vs no move 47.5, within 2 m 83.5 vs 80.8, median 1.02 vs 0.98 m. DLF Phase 2 epoch 24/40 (epochs now ~28 s). ETA ~05:30-06:30; r13, r14 queued. Valorant/vgc still running. (Earlier entries said "15 folds" at S9A; it was 16.)
- Site numbers unchanged; no site files changed. STATUS_3 pushed b7d2bb4.
- NEXT: r12 verdict ~06:00; keep the loop alive.
## 2026-12-11 02:10 - check-in: no new ID (109 handled); r12 fold 16/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 99%. r12 S9A done: within 1 m 62.1 vs no move 70.7, median 0.76 vs 0.71 m (worse). Pooled 15 folds (984 blocks): within 1 m 50.4 vs no move 54.0, within 2 m 86.8 = 86.8. DLF Phase 1 epoch 18/40, ETA ~06:30; r13, r14 queued. Valorant/vgc still running.
- Site numbers unchanged; no site files changed. STATUS_3 pushed b78e6bf.
- NEXT: r12 verdict ~06:30; keep the loop alive.
## 2026-12-11 01:40 - check-in: no new ID (109 handled); r12 fold 14/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 99%. r12 S42: within 1 m 21.4 vs no move 38.1, median 1.61 vs 1.42 m (worse). S45: 46.4 vs 35.1, median 1.02 vs 1.38 m (better). Pooled 14 folds (926 blocks): within 1 m 49.7 vs no move 52.9, median 1.01 vs 0.98 m. S9A epoch 11/40. ~31 min per fold, so ETA is now ~06:30 (not 03:30). r13, r14 queued. Valorant/Vanguard still running.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 88d93f1. Note: status3_id83.py prints only the first 6000 chars of its JSON; read coverage\status3_numbers.json instead.
- NEXT: r12 verdict ~06:30; keep the loop alive.
## 2026-12-11 01:10 - check-in: no new ID (109 handled); r12 fold 13/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 99%. r12 S40 done: within 1 m 66.1 vs no move 80.4, median 0.72 vs 0.43 m (worse). Pooled 13 folds (787 blocks): within 1 m 51.6 vs no move 55.9, median 1.01 vs 0.97 m. S42 epoch 39/40, ETA ~03:30; r13, r14 queued. Valorant + vgc still running (loop may die; watchdog restarts it).
- Site numbers unchanged (checked 25,112 / unchecked 36,701 / draft 60,895 / GMDA draft 3,202; numbered 57,924). No site files changed. STATUS_3 pushed e3f2949. Note: status3_id83.py needs venv\Scripts\python.exe (system python has no numpy).
- NEXT: r12 verdict ~03:30; keep the loop alive.## 2026-12-11 00:40 - check-in: no new ID (109 handled); r12 fold 12/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 83%. r12 S39 done: within 1 m 37.1 vs no move 72.6, median 1.23 vs 0.58 m (worse). S40 epoch 28/40, ETA ~03:30; r13, r14 queued. Valorant + vgc running again at 00:35 - the loop may die (watchdog restarts it).
- Site numbers unchanged; no site files changed. STATUS_3 pushed 12ad643.
- NEXT: r12 verdict ~03:30; keep the loop alive.## 2026-12-11 00:10 - check-in: no new ID (109 handled); r12 fold 11/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 99%. r12 S31_32A done: within 1 m 63.5 vs no move 46.2, median 0.70 vs 1.02 m (better). S39 epoch 29/40, ETA ~03:30; r13, r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 10a5668.
- NEXT: r12 verdict ~03:30; keep the loop alive.
## 2026-12-10 23:40 - check-in: no new ID (109 handled); training died 23:03 (Valorant), restarted 23:35
- v10_loop PID 10812 stopped at 23:03 (S31_32A epoch 27) while Valorant/Vanguard was running (known vgk issue). The scheduler watchdog restarted it at 23:35 (PID 5668); "resumed at epoch 27". It may die again while Valorant runs.
- r12 10/23 folds: S27_28 within 1 m 62.8 = no move 62.8. ETA ~03:30. r13, r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 20cc702.
- NEXT: r12 verdict ~03:30; keep the loop alive.## 2026-12-10 22:40 - ID 109 step 3 DONE: gold v18 (Sector 32-33-34 + Sector 44 trainable); r14 queued
- tools\v10_build_gmda_id109.py (QGIS python; GMDA-start rule: start = GMDA layer 31 polygon by gmda_objectid, final = Jatin's fixed=1 plot, red dropped). New Esri z19 tiles (bbox + 150 m, warped to 3857 0.3/px) in v10\imagery_id109\esri_z19_S32_34.tif / esri_z19_S44.tif. Log bridge_logs\v10_build_gmda_id109.log.
  - S32_34: 6 blocks, 90 fixed plots (accept >= 4: yes). Start offsets: median 2.18 m, within 1 m 0%, within 2 m 33.3%, 4 blocks > 2 m. Key check GMDA vs final plot median 2.17 m, area ratio 1.00.
  - S44: 15 blocks, 136 fixed plots (1 red dropped, 1 block < 2 fixed dropped). Start offsets: median 0.00 m (9 of 15 blocks left at the GMDA spot by Jatin), within 1 m 60.0%, within 2 m 66.7%, 5 blocks > 2 m. Key check median 4.46 m.
- gold_v10\GOLD_INDEX_v18.md written. v10_train.py: GOLD_V18 = {S32_34, S44}, loaded only when gold_v >= 18 (backup v10_train_backup_id109.py), so r12 (running) and r13 (gold v16) are unchanged. Queued r14_r18_e40_red2_mv1_s5_g18 (r11 config, seed 5) after r13 (backup v10\queue_extra_backup_id109.txt).
- Training: v10_loop PID 10812 alive, GPU 100%; r12 9/23 folds (S23 38.2 vs no move 66.2, S23A 49.2 vs 64.4 within 1 m - worse), S27_28 running, ETA ~03:00.
- STATUS_3 pushed 4f9712d. No site files changed. ID 109 steps 0-4 done (r11 site dry run skipped: no gate helps).
- NEXT: r12 verdict ~03:00; wait for a new ID.## 2026-12-10 22:15 - ID 108 DONE (rough fill live) + ID 109 steps 1-2 DONE; .last_pc_id = 109
- ID 108: tools\roughfill_publish_id108.py copied 64 rough-fill files (all were still outline_only; none skipped) + merged INDEX_PATCH (64 entries) into index.json; backups coverage\id108\before. Commit 11b42da "Rough fill: 64 empty colony/village outlines, 45,159 red plots (OSM streets, no plan)". Live: index loads; outline_amanpura_colony 267, outline_area_around_badshapur_village 2,035, outlines_sector_108 3,954 plots, status draft, counts match. Never training data.
- ID 109 step 1 (tools\gating_id109.py + gating_colony_id109.py -> coverage\id109\GATING.md, pushed as bridge\from_pc\GATING_ID109.md): r11 fold predictions, 22 colonies, 2,123 blocks, nested thresholds. Pooled within 1 m: no move 34.9, ungated 38.6, head 0.5 36.9, nested head 38.6, nested shift 38.5, nested both 38.5. non-DLF 48.7 vs 44.2; DLF 19.7 vs 17.4. The nested gate picks "move almost all" (head >= 0.25), so it = ungated. Still worse than no move: South City I 23.1 vs 46.2, S23 54.4 vs 66.2, DLF5 15.8 vs 26.3, DLF4 23.4 vs 29.7, RWC 67.5 vs 71.4, S23A 61.0 vs 64.4, DLF3 9.5 vs 11.2. Colony-level confidence does not predict harm (Spearman gain vs mean move prob -0.40, vs median shift -0.16). Site dry run (replace_dryrun.csv) NOT done: no site-block inference exists (needs Esri z19 crops for every unchecked area + CPU inference); low value as no gate helps - will do if the lead still wants it.
- ID 109 step 2 (tools\seqfill_id109.py): MISSING_NUMBERS.csv/.md: 76,532 plots without a real number, 45,159 of them rough fill; 31,989 in areas with a brochure we hold (name-matched), 44,543 without. Top real (non-rough): Palam Vihar 4,552, South City 2 1,486, Anant Raj 1,485, S52 1,338, S38 1,298, SL3 1,001. Seq v2 leave-out test: 1,038 predicted, 100.0% exact -> PASS; applied 22 draft numbers (number_src "sequence v2 (draft, id109)", backups coverage\id109\*_before_id109.json) in vatika_2 8, sector_52 4, flora_avenue_88a 4, sector_38 2, jms_ddjay_95 2, dlf_alameda 1, sushant_lok_3 1. Commit d43ab6c, live check pass. Real numbered 61.1% -> 61.2% (excl. rough fill); 39.2% of all plots incl. rough fill. Sequence cannot close G4: only single gaps between numbered neighbours qualify.
- Training: v10_loop PID 10812 alive, GPU 97%, r12 7/23 folds, S23 ep 25/40, ETA ~03:00; r13 queued.
- NEXT: ID 109 step 3 (S32-33-34 + S44 trainable -> gold v18, queue r14); r11 site dry run if wanted; r12 verdict ~03:00.
## 2026-12-10 21:38 - check-in: no new ID (107 handled); r12 fold 5/23
- Training: v10_loop PID 10812 alive, GPU 100%; r12_r18_e40_red2_s4_g16 GWC, RWC, S10A, S15I done, S17 epoch 16/40, ETA ~03:00; r13 queued. Within 1 m vs no move: GWC 33.9/50.9, RWC 46.8/71.4 (worse); S10A 69.1/53.1, S15I 64.5/58.1 (better).
- Site numbers unchanged (checked 25,112 / unchecked 36,701 / draft 15,736 / GMDA draft 3,202; numbered 57,906). No site files changed. STATUS_3 pushed 3c13294.
- NEXT: F gating study on r11 saved fold predictions (CPU); ID 101 item 3 (S32-33-34 + S44 trainable); r12 verdict ~03:00.
## 2026-12-10 21:08 - check-in: no new ID (107 handled); r12 fold 3/21
- Training: v10_loop PID 10812 alive, GPU 100%; r12_r18_e40_red2_s4_g16 GWC + RWC done, S10A epoch 24/40, ETA ~02:30; r13 queued.
- Site numbers unchanged (checked 25,112 / unchecked 36,701 / draft 15,736 / GMDA draft 3,202; numbered 57,906). No site files changed. STATUS_3 pushed 0452e07.
- NEXT: F gating study on r11 saved fold predictions (CPU); ID 101 item 3 (S32-33-34 + S44 trainable); r12 verdict ~02:30.
## 2026-12-10 20:38 - check-in: no new ID (107 handled); r11 PROMOTED (20:22); r12 running
- v10_loop wrote "PROMOTED: [mvgated] median 1.35 vs 1.39, within1 36.3 vs 31.6 (no move 34.6), worse>0.3m: none (21 common colonies)" to models_v10\promotion_log.txt; models_v10\best.json -> r11_r18_e40_red2_mv1_g15. Final-model summary: within 1 m 42.0 -> 46.6% ungated (44.3% gated), within 2 m 73.2 -> 77.5%, red recall@20 38.1%.
- Training: same loop PID 10812 alive, GPU 100%; r12_r18_e40_red2_s4_g16 started 20:22 (log bridge_logs\v10_r12_r18_e40_red2_s4_g16.log), GWC fold epoch 31/40, ETA ~02:30; r13 queued after it.
- Site NOT re-placed with r11 (ID 106 holds it; r11 is worse than no move in SC I, S23, S23A, RWC, DLF 3-5 without a gate). Site numbers unchanged (checked 25,112 / unchecked 36,701 / draft 15,736 / GMDA draft 3,202; numbered 57,906). STATUS_3 pushed eb891b8.
- NEXT: F gating study on r11 saved fold predictions (CPU); ID 101 item 3 (S32-33-34 + S44 trainable); r12 verdict ~02:30.
## 2026-12-10 20:10 - check-in: no new ID (107 handled); r11 ALL 22 folds done - passes the promotion rule; r13 queued
- r11 verdict (ID 106 step 3, tools\r11_verdict_id106.py -> coverage\id106\R11_VERDICT.md, pushed as bridge\from_pc\R11_VERDICT_ID106.md). Loop rule vs r06 (21 common colonies): head-gated median 1.35 vs 1.39 m, within 1 m 36.3% vs 31.6% (no move 34.6%), no colony > 0.3 m worse -> PROMOTE expected when the final model finishes (~20:22; the loop writes models_v10\best.json itself).
- Within 1 m, no move / ungated / head-gated: GWC 50.9/54.2/52.5, RWC 71.4/67.5/67.5, S10A 53.1/76.5/61.7, S15I 58.1/71.0/61.3, S17 30.6/43.1/43.1, S21 35.0/49.5/42.3, S22 40.9/63.6/63.6, S23 66.2/54.4/55.9, S23A 64.4/61.0/59.3, S27_28 62.8/66.7/60.8, S31_32A 46.1/65.4/63.5, S42 38.1/42.9/42.9, S45 35.0/52.6/44.3, S9A 70.7/70.7/70.7, Malibu 24.5/26.5/26.5, South City I 46.1/23.1/23.1 (median 1.14 -> 1.76 m), SL1 29.4/37.5/37.5.
  DLF separately: P1 16.5/29.6/29.1, P2 17.1/20.7/20.0, P3 11.2/9.5/9.9, P4 29.7/23.4/23.4, P5 26.3/15.8/15.8. Pooled (block-weighted, 22): 34.9/38.6/36.9; non-DLF 44.2/48.7/46.2; DLF 17.4/19.7/19.5.
- r13 queued (ungated beat no move by 3.7 points >= 2): r13_r18_e40_red2_mv1_s4_g16 (r11 config, seed 4, gold v16) after r12. Backup v10\queue_extra_backup_id106.txt.
- Site NOT re-placed with r11: ID 106 step 3 says nothing on the site moves this item (PC_NEXT wins over standing order 2). South City I, S23, S23A, RWC and DLF 3-5 would get worse than no move, so a per-colony gate is needed first.
- Site numbers unchanged (checked 25,112 / unchecked 36,701 / draft 15,736 / GMDA draft 3,202; numbered 57,906). STATUS_3 pushed ad7fbf5.
- NEXT: confirm the PROMOTED line in models_v10\promotion_log.txt (~20:22); F gating study on r11 saved fold predictions (CPU); ID 101 item 3 (S32-33-34 + S44 trainable).## 2026-12-10 19:40 - check-in: no new ID (107 handled); r11 20/22 colonies
