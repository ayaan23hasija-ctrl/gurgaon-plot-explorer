NEEDS YOU: the PC restarted at 03:35 on 16 Dec (started from Windows Settings, probably an update restart). Training did not restart until 15:56, after someone logged on, so ~12.5 h were lost. Please log on after restarts, or set Windows Update active hours / pause updates so it does not restart at night.

# Status 2026-12-16 16:06 IST

## 1. TRAINING
- Running: yes (v10_loop PID 19096, trainer PID 19248, since 15:56 on 16 Dec). GPU 100%, ~31 s/epoch. Restarts today (16 Dec): 1 (watchdog at 15:56, after the 03:35 Windows restart).
- r16 (r11 config, seed 7, gold v20: 28 colonies, 2,345 blocks): all 27 leave-one-out folds done at 03:30. Final model on all colonies at epoch 21/40 (16:06), ends about 16:16. Then the promotion verdict.
- Last fold done, Sushant Lok I (275 blocks, 122 bad): 1.35 m vs 1.82 m with no move (better), within 1 m 33.5 vs 29.5%, within 2 m 66.9 vs 55.6%. Bad blocks caught: AUC 0.70.
- r16 overall (all 27 folds, move gate on): median 1.59 m, within 1 m 42.5% (no move 43.9%), within 2 m 72.5%. This includes new colonies, so it is not directly comparable with r11. The verdict compares the same colonies.
- Last 5 rounds (median / within 1 m, move gate on / promoted): r12 1.32 m / 33.8% no; r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 verdict pending (~16:20). Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none yet.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). The model still makes some well-placed colonies worse (S44, S52, DLF Phase 5 in r16). It can't correct colonies whose GMDA is ~10 m off (Sector 55-56). Colonies with no gold nearby, and empty plots, are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (16 Dec): STATUS_3 only (00:06-03:06 every 30 min, 16:02, 16:06).
- Next push planned: STATUS_3 at the next run (~16:30), with the r16 verdict. Site re-placement only if r16 is PROMOTED.