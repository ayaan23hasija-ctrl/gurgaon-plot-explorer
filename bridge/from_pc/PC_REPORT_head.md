## 2026-12-11 14:10 - check-in: no new ID (110 handled); r12 NOT promoted, r13 started
- r12_r18_e40_red2_s4_g16 finished 14:04: median 1.32 vs best (r11) 1.35 m, within 1 m 33.8 vs 38.6% (no move 34.9%), 22 common colonies; worse by > 0.3 m: GWC, RWC, S23, S42, DLF Phase 5 -> not promoted. r11 stays best.
- Training: v10_loop PID 17664 alive (since 12:31), GPU 100%. r13_r18_e40_red2_mv1_s4_g16 started 14:04, GWC epoch 2/40, ETA ~22:00-00:00; r14 (gold v18) queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 9ee73dd.
- NEXT: follow r13 folds; keep the loop alive.## 2026-12-11 13:40 - check-in: no new ID (110 handled); r12 fold 23/23
- Training: v10_loop PID 17664 alive (since 12:31), GPU 99%. r12 Malibu Town: within 1 m 22.6 vs no move 24.5, median 1.84 vs 2.28 m (mixed). South City I: 30.1 (gated) vs 46.2, median 1.87 vs 1.14 m (worse). Last fold Sushant Lok I epoch 9/40, ETA ~13:50; r13, r14 queued.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 7239dfb.
- NEXT: r12 verdict (promote or not) at the next check-in; keep the loop alive.
## 2026-12-11 13:15 - ID 110 DONE (steps 0-4); .last_pc_id = 110
- Step 0 POWER-OFF (coverage\id110\POWER_OFF.md, read-only): the 3 overnight offs (9 Dec 19:05, 10 Dec 04:12, 11 Dec 03:09) are event 1074 winlogon.exe on behalf of SYSTEM, power off, 0x500ff = power button / Shut down on the lock screen. Each came right after Valorant ended (vgk unloaded 9 s, 34 s, 31 min before). Not Windows Update (the WU restart is 9 Dec 22:27, TrustedInstaller, KB5135566). 10 Dec 23:03 = ayaan picked Restart in the Start menu. No 41/6008 (no crash or power cut). Sleep never, hibernate off, WU active hours 10-04. Fix for Vivaan: Power Options > power button = "Do nothing"; ask whoever plays at night to leave the PC on. Nothing changed.
- Step 1 COLONY SHIFTS (tools\colony_shift_id110.py -> coverage\id110\COLONY_SHIFTS.csv, NEIGHBOUR_SHIFT.md): 27 gold colonies. Common shifts are 0-1.3 m everywhere except S55-56 (+6.90 E / -3.48 N, |7.72| m). (a) S55-56 residual median 6.53 m, within 1 m 3.0% -> fails the gate (<= 2.0 m and >= 30%), so no v19b and no r15. Its blocks disagree by several metres even after the common shift. (b) Neighbour shift (median of other gold colonies within 3 km), 2,046 blocks: within 1 m 33.2% vs no move 34.3%, median 1.48 vs 1.47 m; DLF 17.2 vs 17.4; non-DLF 42.2 vs 43.8. It does not help.
- Step 2 SEQ v3 (tools\seqfill_id110.py -> coverage\id110\SEQFILL_V3.md): leave-out test hid 2,152 numbers (runs of 1-4). (i) runs: 100.0% exact on 796, below the 1,000 needed -> NOT applied (only 23 candidates on the site anyway). (ii) row ends: 89.5% on 57 (failures are off by 1) -> FAIL, 1,412 candidates not applied. Applied 0. Real numbered excl. rough fill 61.42% -> 61.42%.
- Step 3 PACK: to_checkers\south_city2 (for: Jatin, after sector15_ii): South City 2, 1,852 plots, all red, 1,486 with no number, 338 blocks. Two brochure images (realbetter + orion), NOT georeferenced (none exists), shipped as separate zips. 5 zips (max 4.44 MB). Load test pass. Builder: coverage\scripts\id110_build_pack.py + id110_zip_test.ps1 + id110_make.ps1 (copies of id95). NOT sent: Jatin has 3 out.
- Training: v10_loop PID 17664 alive. r12 21/23 folds. DLF4 23.4 vs no move 29.7, DLF5 13.2 vs 26.3 within 1 m (worse). Malibu epoch 31/40, ETA ~14:15; r13, r14 queued.
- STATUS_3 + ID 110 reports pushed e441471. No site files changed.
- NEXT: r12 verdict ~14:15; keep the loop alive; wait for a new ID.
## 2026-12-11 12:45 - check-in: PC was off 03:09-12:15; loop resumed; gold v19 (Sector 55-56) built, NOT queued
- PC powered off at 03:09 (Windows shutdown by SYSTEM, event 1074, reason 0x500ff, so not a crash), back up at 12:15. The watchdog restarted v10_loop at 12:31 (PID 17664). r12 resumed DLF Phase 4 at epoch 16, now 36/40, GPU 99%. 4 folds left, ETA ~14:30-15:00. 9.5 h lost.
- User upload f473a67 (12:03): Jatin's checked Sector 55-56 on the site (964 plots, 89 red). Site numbers now: checked 26,076, unchecked 36,619, draft 60,895, GMDA draft 3,202; numbered 58,806 of 126,792.
- Gold v19 (standing order): sector55_56_jatin_final_20261211.zip (in gold_v10 since 12:29) extracted to v10\gold_x\sector55_56_jatin_final_20261211. tools\v10_build_gmda_s55_56.py (copy of the id109 builder; added plots dropped; the 12 m key gate is replaced by a per-block rigid-consistency check, spread <= 1 m) -> v10\data\blocks_S55_56.pkl, Esri z19 v10\imagery_id109\esri_z19_S55_56.tif (1,014 tiles). 33 blocks, 742 fixed plots; dropped 89 red, 9 duplicate keys, 8 inconsistent blocks (123 plots), 1 small block. WARNING: start offsets median 11.05 m, within 1 m 3.0%, within 2 m 6.1%; common vector +6.7 E / -3.5 N m (GMDA layer 31 ~7.5 m off). This is far outside the other gold, and many blocks exceed clip_m=12.
- v10_train.py: GOLD_V19 = {"S55_56"}, loaded only when gold_v >= 19 (backup v10_train_backup_id110s55.py), so r12/r13/r14 are unchanged. gold_v10\GOLD_INDEX_v19.md written. No gold_v=19 round queued: GOLD_INDEX says Claude (chat) approves new returns, and the 11 m offsets need a decision (train as is / clip / subtract the common shift).
- STATUS_3 pushed 56a0143.
- NEXT: r12 verdict ~15:00; keep the loop alive; queue a g19 round once the lead decides.
## 2026-12-11 03:08 - check-in: no new ID (109 handled); r12 fold 20/23
- Training: v10_loop PID 5668 alive (since 23:35), GPU 100%. r12 DLF Phase 2: within 1 m 18.6 vs no move 17.1, median 1.88 vs 2.34 m (better). DLF Phase 3: 9.9 vs 11.2, median 2.65 vs 2.74 m (mixed). Pooled 19 folds (1,572 blocks): within 1 m 38.1 vs no move 39.2, within 2 m 73.0 vs 70.2. DLF Phase 4 epoch 11/40, ETA ~04:30-05:00; r13, r14 queued. Valorant/vgc no longer running.
- Site numbers unchanged; no site files changed. STATUS_3 pushed 660b25c.
- NEXT: r12 verdict ~05:00; keep the loop alive.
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
