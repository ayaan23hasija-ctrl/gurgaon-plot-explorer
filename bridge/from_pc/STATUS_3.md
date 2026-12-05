# Status 2026-12-05 15:55 IST

NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: no trained model so far beats leaving the plots where they are on "within 1 m" (30% of blocks before the model, 23-25% after). Until one does, I will NOT re-run placement on the site even if a round is "promoted". Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 18040, trainer PID 21092, GPU 62%, 3.9 GB used. Running since 11:24.
- Restarts today: 1. The PC was shut down cleanly at 03:30: SYSTEM/winlogon power-off, event 1074, reason 0x500ff. It was switched back on at 10:24, and training resumed from its checkpoint at 11:24.
- Round r03 (resnet18, 60 epochs, ±8 m). This is fold 9 of 15: dlf_phase2, epoch 47/60. Folds finish about every 20 min, so the ETA for r03 is about 17:45.
- Gold in r03: 16 colonies, 1,764 blocks. Greenwood (added 13:10) and Rosewood (newest: 77 blocks, 1,169 checked plots, added 15:08) join from r04, which starts automatically after r03.
- Last rounds. All are leave-one-colony-out; the median is block-weighted:
  - r01: median 1.67 m, within 1 m 22.8%, within 2 m 57.1%. Promoted yes; it is the current best.
  - r02: median 1.63 m, within 1 m 24.5%, within 2 m 57.7%. Promoted no: the old rule picked by a score that mixes red-flag recall with within-2 m gain. Under the new rule r02 would have won, but its final weights were not saved.
  - r03 (partial, 9 colonies): median 1.48 m, within 1 m 26.1%. On the same 9 colonies r01 got 1.41 m / 29.9% and r02 got 1.36 m / 34.4%, so r03 is heading for "not promoted".
- Changed this run: from r04 on, every round saves its model and is promoted only by the standing-order rule: lower median, within 1 m equal or higher, and no colony worse by more than 0.3 m. Decisions are logged in models_v10\promotion_log.txt. r03 still runs the old code.

## 2. ACCURACY
- Best model: r01 (promoted 4 Dec 23:28). Over 16 gold colonies, 1,764 blocks:
  - Median error 1.67 m (1.82 m before the model).
  - Within 1 m: 22.8% (30.2% before). Within 2 m: 57.1% (58.7% before).
  - Bad blocks caught: 29.4% of the checker's fixed blocks are in the model's top-20% red flags.
  - Counts right: NOT measured. v10 only predicts block shifts and red flags; it does not count plots.
- Change vs previous best: none yet (r01 is the first promoted model).
- Site plots (our files): 68,519 in total.
  - Checked 15,044; unchecked 32,892; draft 20,583; GMDA draft 0 (ID 76 B4 not done yet).
  - The checked ChatGPT-hosted areas are NOT in these counts: DLF 1-5, Sushant Lok I, South City I, Malibu, Sector 57/17/22.
- House numbers: 51,163 of 68,519 plots have one. Most missing: Palam Vihar 4,664 of 5,292; Lic 107/2010 1,486 of 1,486; Sector 52 1,128; Uppal 1,087; Vatika 2 1,072; Lic 199/2008 841 of 841; Mayfield 787; DLF Garden City 779 of 779.
- Outlines: 45 of 86 areas.
- Honest note:
  - The model makes the median slightly better but within 1 m worse. It is not ready to move plots on its own; red flags are its useful output.
  - The numbers cover only the gold colonies, which are mostly HSVP sectors and DLF. Licence colonies far from gold (Palam Vihar, Pataudi, S58-63A) have no measured accuracy.
  - Visual fit is not accuracy.

## 3. GITHUB
- Last push: 15:10, commit 8c3c013: Rosewood City checked (Jatin, 1,361 plots + roads/sites), Rosewood wins overlaps.
- Live check (15:55): the page, index.json and rosewood_city_full.json all load (HTTP 200).
  - The click and 3-search smoke test was NOT run this time. The last headless check was 14:45 and passed.
- Pushed today: about 30 commits. In order:
  - 31 PC colonies (11:39), classic layout (12:06), all layers (12:09), boundaries (12:12)
  - overlaps −13,853 (12:39), Greenwood + Mac packs + S9A (13:12), GMDA commercial 1,071 (13:14)
  - index.html updates (13:36-14:24), 47 outlines (13:45), site snapping (13:49), gpt/ copy (13:52)
  - Palam Vihar 628 numbers (14:24), DLF streets (14:41), Rosewood (15:10)
- Next push planned: this STATUS_3.md now; then at about 17:45 the r03 result (evaluation only, no site change unless promoted and it beats no-move); and pending colony work (ID 80 numbers, ID 79a road width) on the 30-min runs.
