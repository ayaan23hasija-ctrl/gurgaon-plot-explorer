# Status 2026-12-05 16:38 IST

NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: no trained model so far beats leaving the plots where they are on "within 1 m" (30% of blocks before the model, 21-25% after). Until one does, I will NOT re-run placement on the site even if a round is "promoted". Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 18040, trainer PID 21092, GPU 48-99%, 4.3 GB used. Running since 11:24.
- Restarts today: 1. The PC was shut down cleanly at 03:30 (SYSTEM/winlogon power-off, event 1074, reason 0x500ff). It came back on at 10:24, and training resumed from its checkpoint at 11:24.
- Round r03 (resnet18, 60 epochs, ±8 m): fold 13 of 16 (dlf_phase5), epoch 58/60. Three folds left (malibu_town, south_city1, sushant_lok1) at about 20 min each, so r03 should finish about 17:40.
- Gold in r03: 16 colonies, 1,764 blocks. Greenwood (added 13:10) and Rosewood (newest, 77 blocks / 1,169 checked plots, added 15:08) join in r04. r04 starts automatically after r03.
- Last rounds. All are leave-one-colony-out, with a block-weighted median:
  - r01: median 1.67 m, within 1 m 22.8%, within 2 m 57.1%. Promoted: yes, and it is the current best.
  - r02: median 1.63 m, within 1 m 24.5%, within 2 m 57.7%. Promoted: no (old rule). Its final weights were not saved.
  - r03 (partial, 12 of 16 colonies): median 1.90 m, within 1 m 20.1%, within 2 m 50.7%. On the same 12 colonies, r01 got 1.67 m / 23.2% and r02 got 1.63 m / 25.7% (no move: 1.83 m / 29.1%), so r03 will very likely be "not promoted".

## 2. ACCURACY
- Best model: r01 (promoted 4 Dec 23:28). Over 16 gold colonies and 1,764 blocks:
  - Median error 1.67 m (1.82 m before the model).
  - Within 1 m 22.8% (30.2% before). Within 2 m 57.1% (58.7% before).
  - Bad blocks caught: 29.4% (the checker's fixed blocks that fall in the model's top 20% of red flags).
  - Counts right: NOT measured. v10 predicts block shifts and red flags only; it does not count plots.
- Change vs previous best: none yet (r01 is the first promoted model).
- Site plots (our files): 68,519. Checked 15,044, unchecked 32,892, draft 20,583, GMDA draft 0 (ID 76 B4 not done yet).
  - The checked areas hosted from the ChatGPT site are not in these counts (DLF 1-5, SL I, SC I, Malibu, S57/17/22).
- House numbers: 51,163 of 68,519 plots. Most missing: Palam Vihar 4,664/5,292; Lic 107/2010 1,486/1,486; Sector 52 1,128; Uppal 1,087; Vatika 2 1,072; Lic 199/2008 841/841; Mayfield 787; DLF Garden City 779/779.
- Outlines: 45 of 86 areas.
- Honest note:
  - The model makes the median a little better but within 1 m worse. It is not ready to move plots on its own; its useful output is the red flags.
  - The numbers cover the gold colonies only (HSVP sectors and DLF). Licence colonies far from any gold (Palam Vihar, Pataudi, S58-63A) have no measured accuracy.

## 3. GITHUB
- Last site push: 15:10, commit 8c3c013: Rosewood City checked (Jatin, 1,361 plots + roads/sites); Rosewood wins overlaps. Since then only bridge/status commits.
- Live check: not re-run this run (no site change). The last full headless check was at 14:45 and passed (page loads, clicks, 3 searches). HTTP check at 15:55 passed.
- Pushed today: about 30 commits, including 31 PC colonies, the classic layout, boundaries, overlaps, Greenwood, Mac packs, S9A, GMDA commercial, index.html updates, outlines, Palam Vihar numbers, DLF streets and Rosewood.
- Next push planned: the r03 result at about 17:40 (evaluation only; no site change unless a model is promoted AND beats no-move). Pending colony work on the 30-min runs: ID 80 numbers and ID 79a road width.
