NEEDS YOU: 667 Mayfield plots inside Nirvana's licence boundary were removed at 15:10. Keep them removed, or restore them? (details in bridge\from_pc\STATUS_3.md)
NEEDS YOU: no model so far beats "no move" on within 1 m (30% before the model, 23-25% after), so I am not re-running placement on the site. Reply "re-run anyway" to change that.
## 2026-12-05 22:10 - check-in: no new ID; PC powered off 21:29, training RESTARTED 22:07; STATUS_3 pushed
- The PC was powered off cleanly at 21:29 (SYSTEM via winlogon, event 1074, reason 0x500ff), the same pattern as 03:30, and was back on at 21:32. r04 stopped at dlf_phase3 epoch 21. Restarted v10_loop at 22:07 (PID 20448, trainer 1440); it resumed from the checkpoint and the GPU is at 99%. 38 min were lost.
- New fold before the stop: dlf_phase2 median 1.84 m (no move 2.34), within 1 m 18% (17%). r04 ETA is now about 00:45. No site changes.
- To keep the PC from switching off: Control Panel > Power Options > "Choose what the power buttons do" > When I press the power button = Do nothing / Sleep, and do not use Shut down from the lock screen. Event 1074 here means a manual or power-button shutdown, not Windows Update.
## 2026-12-05 21:06 - check-in: no new ID; r04 training OK (fold 12/17); STATUS_3 pushed
- r04 PID 21928, GPU 98%. New folds: S9A median 0.93 m (no move 0.71), within 1 m 59% (71%); dlf_phase1 1.57 m (1.95), 28% (17%), 206 blocks. Now on dlf_phase2, epoch 3/40. ETA about 23:30 (DLF folds are bigger). No site changes.
## 2026-12-05 20:38 - check-in: no new ID; r04 training OK (fold 10/17); STATUS_3 pushed
- r04 PID 21928, GPU 99%. New fold: S45 median 0.99 m (no move 1.38), within 1 m 51% (35%) - the model's best fold so far. Now on S9A, epoch 34/40. 9 folds together: 1.16 m vs 1.25 m, within 1 m 42% vs 47%. ETA still about 23:10. No site changes.
## 2026-12-05 20:08 - check-in: no new ID; r04 training OK (fold 9/17); STATUS_3 pushed (e0aa27f)
- r04 PID 21928, GPU 99%. New fold: S42 median 1.48 m (no move 1.42), within 1 m 26% (38%). Now on S45, epoch 28/40. ETA still about 23:10. No site changes.
## 2026-12-05 19:40 - check-in: no new ID; r04 training OK (fold 8/17); STATUS_3 pushed
- r04 PID 21928, GPU 19-99%. New fold: S27_28 median 0.82 m (no move 0.82), within 1 m 57% (63%). Now on S42, epoch 21/40. ETA still about 23:10. No site changes.
## 2026-12-05 19:10 - check-in: no new ID; r04 training OK (fold 6/17); STATUS_3 pushed
- r04 PID 21928, GPU 99%. New folds: S21 1.28 m (no move 1.25), within 1 m 41% (35%); S22 1.08 m (1.09), 45% (41%); S23 1.14 m (0.78), 37% (66%). ETA moved to about 23:10 (folds take ~19-20 min). No site changes.
## 2026-12-05 18:40 - check-in: no new ID; r04 training OK (fold 4/17); STATUS_3 pushed
- r04 PID 21928. S17 fold: median 1.23 m (no move 1.44), within 1 m 40% (31%) - first r04 fold where the model helps. ETA about 22:10. No site changes.
## 2026-12-05 18:10 - check-in: no new ID; r04 training OK (fold 3/17); STATUS_3 pushed
- r04 PID 21928, GPU 100%. Folds done: Greenwood median 1.31 m (no move 0.97), within 1 m 37% (51%); Rosewood 1.16 m (0.67), 39% (71%). The model again makes placement worse on these; its red flags are the useful part (Rosewood 80% of bad blocks in top 20%). ETA 21:55. No site changes.
## 2026-12-05 17:40 - check-in: no new ID; r03 finished, NOT promoted; r04 started; STATUS_3 pushed (4c276c3)
- r03 final (16 colonies, 1,764 blocks): median 1.90 m, within 1 m 18.7%, within 2 m 48.4%. r01 (still best): 1.67 m / 22.8% / 57.1%. No move: 1.82 m / 30.2%. 4 colonies are worse than r01 by more than 0.3 m (dlf_phase5 3.17 vs 2.36, S42 2.10 vs 1.66, south_city1 2.33 vs 1.96, malibu_town 2.70 vs 2.36).
- r04 (resnet18, 40 epochs, red_w 2, 18 gold colonies incl. Greenwood + Rosewood, 1,900 blocks) started 17:31, PID 21928, GPU 95%. ETA about 21:55. It is the first round judged by the standing promotion rule. No site changes this run.
## 2026-12-05 17:08 - check-in: no new ID; training OK; STATUS_3 pushed (e365800)
- ID 53 r03 on fold 15 of 16 (south_city1, epoch 33/60), PID 18040, GPU 100%. ETA about 17:35, then r04 (with Greenwood + Rosewood) starts by itself.
- r03 on 14 colonies: median 2.10 m, within 1 m 19.3% (r01 1.78 m / 22.6%, r02 1.92 m / 24.8%, no move 1.95 m / 28.7%). Will very likely not be promoted. No site changes this run.
## 2026-12-05 16:39 - check-in: no new ID; training OK; STATUS_3 pushed (5c0bf96)
- ID 53 r03 on fold 13 of 16 (dlf_phase5, epoch 58/60), PID 18040. ETA about 17:40, then r04 (with Greenwood + Rosewood) starts by itself.
- r03 on 12 colonies: median 1.90 m, within 1 m 20.1% (r02 on the same: 1.63 m / 25.7%; no move 1.83 m / 29.1%). Will very likely not be promoted. No site changes this run.
## 2026-12-05 16:10 - check-in: no new ID; training OK; STATUS_3 pushed (2d89138)
- ID 53 r03 is on fold 12 of 16 (dlf_phase4, epoch 26/60). PID 18040, GPU at 99%. r03 should finish about 17:30.
- r03 is worse than r02 on the 11 colonies done so far: median 1.90 m vs 1.63 m, within 1 m 20.6% vs 26.7%. It will very likely not be promoted. r04 (with Greenwood and Rosewood) starts after it.
- No site changes in this run. Still open: ID 80, ID 79a, ID 81 site names, ID 76 B4.
## 2026-12-05 15:55 - ID 83/84: STATUS_3.md live (88e0e94); standing orders wired in; promotion rule in the trainer
- **STATUS_3.md** is in bridge\from_pc with the 3 sections (TRAINING / ACCURACY / GITHUB) and is pushed. It will be overwritten and pushed every run. Numbers come from tools\status3_id83.py, which writes coverage\status3_numbers.json.
- **pc_next_check.ps1:** every run now appends PC_STANDING_ORDERS.md to the claude prompt, plus step 8 (check training, write STATUS_3, push). Backup: pc_next_check_backup_id83.ps1. A parse check passed.
- **v10_train.py:** every round now trains and saves its final model. It is promoted only by the standing rule: lower block-weighted median, within 1 m equal or higher, and no colony worse by more than 0.3 m, compared on the colonies both rounds share. The log is models_v10\promotion_log.txt. Backup: v10_train_backup_id83.py. The change takes effect from r04; r03 (already running) keeps the old rule.
- **Training:** PID 18040 / 21092, r03 fold 9/15 (dlf_phase2, epoch 47/60), ETA about 17:45. Greenwood and Rosewood join in r04.
  - Leave-one-colony-out results so far: r01 median 1.67 m, within 1 m 22.8%; r02 1.63 m, 24.5%.
  - r03 partial (9 colonies) is worse than r02 on the same colonies: 1.48 m vs 1.36 m.
  - Before the model, the same blocks score 1.82 m and 30.2% within 1 m.
- The PC_NEXT.md header says ID 84, but the file has no ID 84 section; it ends inside ID 83 item 5 ("...inside Nirvana's"). I treated 84 as the ID 83 urgent block. If 84 was meant to be a separate job, please re-send it.
- Still open: ID 80 (register the other realbetter maps), ID 79a (front road width), ID 81 site-name cleanup / N-13 school, ID 76 B4 (GMDA drafts).
# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)
## 2026-12-05 15:35 - ID 82 done: Rosewood City (Jatin) is live as CHECKED (pushed 8c3c013)
- **What is live:** rosewood_city_full.json now holds Jatin's **1,361 plots**: all red=0, and 1,274 carry chk=1 (fixed=1). It also has his 157 roads and 47 sites, plus 134 road areas from the Mac pack (Jatin's file has none; there are no apartments in either). It replaces the 1,242-plot Mac draft, whose backup is coverage\rosewood_city_full_before_id82.json. index.json now says status "checked". The /gpt/ copy was rebuilt too.
- **The 2 red plots were NOT published.** Both are stacked duplicate copies that Jatin marked "delete": P96_1998-B211 (copy of g33782) and B212 (copy of g33792). Both lack a plot number.
- **House numbers: 11 of 341 empty filled, 330 still empty in 32 blocks.**
  - Fills: 8 from Jatin's own map-read numbers (map_no_suggest, "ns":"map label (Jatin file)") and 3 by row sequence ("ns":"sequence"). No fill reuses a number in its block.
  - Most empty: B018 26, B061 20, B100 20, B057 19, B092 18, B034 18, B059 15, B095 15, B014 14, B032 14.
  - Jatin's audit already read the georeferenced rosewood map and found numbers for only 8 of these plots, so the plan does not print them. A fresh OCR pass would not add much.
  - List: coverage\id82_rosewood\rosewood_unnumbered.csv.
- **Site names cleaned:** OCR junk such as "COMMU COMMERCIAL ( OMMUNITY..." is replaced with plain names: Senior Secondary School, Primary School, Nursery School, Creche, Nursing Home, Commercial Complex x2, Park, Green Belt, Open Space.
- **Overlaps, with Rosewood (checked) winning:** Nirvana lost 207 duplicate plots, Uppal 178, Mayfield 5.
  - **Please check:** the same resolver run also removed **667 Mayfield plots** that lie inside Nirvana's licence boundary. This is the ID 69 boundary rule; the Nirvana boundary was added in ID 78. This is the "Mayfield vs Nirvana 791" double I asked you about at 14:30.
  - To undo only that: restore mayfield_garden_full.json from a1607a6 (git checkout a1607a6 -- mayfield_garden_full.json).
  - All removals are logged in coverage\OVERLAP_RESOLVED.csv. 841 covered-vs-covered pairs are left that no rule decides.
- **Gold:** gold_v10\GOLD_INDEX_v12.md = v11 + Rosewood. Only fixed=1 plots count as gold; the 2 red duplicates are excluded. Note that Greenwood counted all plots, but for Rosewood nobody said that fixed=0 is accepted.
  - v10_build "RWC" gives 77 blocks, 1,169 plots, median shift 0.67 m, 93.5% within 2 m. blocks_RWC.pkl is in v10\data, so the next ID 53 round trains with it automatically.
  - Backup: v10_build_backup_id82.py.
