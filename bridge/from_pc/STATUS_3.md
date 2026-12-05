# Status 2026-12-06 00:40 IST

NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 was PROMOTED by the standing rule (it beats r01), but it still does worse than leaving the plots where they are on "within 1 m" (27.7% vs 30.2% on the same 1,764 blocks). So I did NOT re-run placement on the site. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 20448, trainer PID 12072 (r05), GPU 98%, 6.6 GB. Running since 22:07 (resumed after the 21:29 power-off).
- Restarts today (5 Dec): 2, both clean power-offs by SYSTEM via winlogon (event 1074, reason 0x500ff) at 03:30 and 21:29. That looks like a power-button press or a shutdown from the lock screen, not Windows Update.
- Round r05 (resnet50, 40 epochs, batch 32) started 23:43. It is on fold 1/17 (Greenwood), epoch 31/40. Since 00:24 epochs take 230-250 s instead of about 90 s, because a game (Fortnite) is running on the PC and using the CPU. The GPU is fine (98%, 73 C). At the normal speed the ETA is about 17:00 on 6 Dec, including the final model. It will be later for as long as the game runs. Gold: 18 colonies, 1,900 blocks (newest: Rosewood, added 5 Dec 15:08).
- Last rounds. All are leave-one-colony-out, block-weighted, on the same 16 colonies / 1,764 blocks (no move: 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%. Promoted 4 Dec.
  - r02: 1.63 m, 24.5%. Not promoted (old rule).
  - r03: 1.90 m, 18.7%. Not promoted.
  - r04 (resnet18, red weight 2, TTA 8): 1.57 m, 27.7%. PROMOTED 5 Dec 23:42. No colony is worse than r01 by more than 0.3 m.
  - r05: running.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Leave-one-colony-out over 18 gold colonies (each colony counted once):
  - Median error 1.57 m block-weighted on the 16 common colonies (1.82 m before the model).
  - Within 1 m: 32.4% after vs 39.0% before.
  - Within 2 m: 69.8% after vs 69.1% before.
  - Bad blocks caught (red flags, top 20%): 40.7%; HSVP sectors 48.4%.
  - Counts right: NOT measured. v10 predicts block shifts and red flags only; it does not count plots.
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Where it helps and where it hurts:
  - It helps where the plots start off: dlf_phase1 1.95 -> 1.57 m, dlf_phase2 2.34 -> 1.84, S45 1.38 -> 0.99, sushant_lok1 1.82 -> 1.46, malibu 2.28 -> 1.85.
  - It hurts where they are already close: Rosewood 0.67 -> 1.16 m, south_city1 1.14 -> 1.88, dlf_phase5 1.48 -> 2.39, S23 0.78 -> 1.14.
- Site plots (our files, unchanged since 15:35): 68,519. Checked 15,044, unchecked 32,892, draft 20,583, GMDA draft 0. Plots with house numbers: 51,163 of 68,519. Areas with outlines: 45 of 86.
- Honest note:
  - The model is still not safe for moving plots on its own. Its red flags are the useful part.
  - These numbers cover the gold colonies only. Licence colonies far from any gold (Palam Vihar, Pataudi, S58-63A) have no measured accuracy.

## 3. GITHUB
- Last site push: 5 Dec 15:10, commit 8c3c013: Rosewood City checked. Since then there have been only bridge/status commits.
- Live check: not re-run, because the site has not changed. The last full headless check (5 Dec 14:45) passed: the page loads, clicks work, and the 3 searches work.
- Pushed today (6 Dec): status updates only (00:10, 00:40).
- Next push: status every 30 min. The site changes only when a model beats "no move" on within 1 m (or you reply "re-run anyway"), or when new PC_NEXT work arrives.
