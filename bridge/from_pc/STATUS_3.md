# Status 2026-12-06 04:07 IST

NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 was PROMOTED by the standing rule (it beats r01), but it still does worse than leaving the plots where they are on "within 1 m" (27.7% vs 30.2% on the same 1,764 blocks). So I did NOT re-run placement on the site. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 20448, trainer PID 12072 (r05), GPU 100%, 6.0 GB. Running since 22:07 (resumed after the 21:29 power-off). No restarts today (6 Dec).
- Restarts on 5 Dec: 2, both clean power-offs by SYSTEM via winlogon (event 1074, reason 0x500ff) at 03:30 and 21:29. That looks like a power-button press or a shutdown from the lock screen, not Windows Update.
- Note: the 02:05 and 02:35 check-ins did not run (Task Scheduler skipped them). There was no power event, and training carried on.
- Round r05 (resnet50, 40 epochs, batch 32) started 23:43.
  - Fold 1/17 (Greenwood): median 1.39 m (no move 0.97), within 1 m 32% (51%), bad blocks caught (top 20%) 37.5%.
  - Fold 2/17 (Rosewood), done 02:02: median 1.44 m (no move 0.67), within 1 m 30% (71%), bad blocks caught (top 20%) 0% (top 30%: 60%).
  - Fold 3/17 (S17), done 03:08: median 1.48 m (no move 1.44), within 1 m 32% (31%), bad blocks caught (top 20%) 40%.
  - Now on fold 4/17 (S21_22), epoch 39/40 (04:06), about 88 s per epoch. ETA about 17:00 on 6 Dec, including the final model.
- Gold: 18 colonies, 1,900 blocks (newest: Rosewood, added 5 Dec 15:08).
- Last rounds. All are leave-one-colony-out, block-weighted, on the same 16 colonies / 1,764 blocks (no move: 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%. Promoted 4 Dec.
  - r02: 1.63 m, 24.5%. Not promoted (old rule).
  - r03: 1.90 m, 18.7%. Not promoted.
  - r04 (resnet18, red weight 2, TTA 8): 1.57 m, 27.7%. PROMOTED 5 Dec 23:42.
  - r05: running. Worse than no move on Greenwood and Rosewood; about even on S17.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Leave-one-colony-out over 18 gold colonies (each colony counted once):
  - Median error 1.57 m block-weighted on the 16 common colonies (1.82 m before the model).
  - Within 1 m: 32.4% after vs 39.0% before.
  - Within 2 m: 69.8% after vs 69.1% before.
  - Bad blocks caught (red flags, top 20%): 40.7%.
  - Counts right: NOT measured. v10 predicts block shifts and red flags only; it does not count plots.
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots (our files, unchanged since 15:35): 68,519. Checked 15,044, unchecked 32,892, draft 20,583, GMDA draft 0. Plots with house numbers: 51,163 of 68,519. Areas with outlines: 45 of 86.
- Honest note:
  - The model is still not safe for moving plots on its own. Its red flags are the useful part.
  - These numbers cover the gold colonies only. Licence colonies far from any gold (Palam Vihar, Pataudi, S58-63A) have no measured accuracy.

## 3. GITHUB
- Last site push: 5 Dec 15:10, commit 8c3c013: Rosewood City checked. Since then there have been only bridge/status commits.
- Live check: not re-run, because the site has not changed. The last full headless check (5 Dec 14:45) passed: the page loads, clicks work, and the 3 searches work.
- Pushed today (6 Dec): status updates only (00:10, 00:40, 01:10, 01:38, 03:10, 03:37, 04:07).
- Next push: status every 30 min. The site changes only when a model beats "no move" on within 1 m (or you reply "re-run anyway"), or when new PC_NEXT work arrives.
