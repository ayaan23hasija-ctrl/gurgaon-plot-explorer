NEEDS YOU: the PC was off again from about 04:18 to 16:06 on 17 Dec (also 23:07 on 16 Dec and 03:35 on 16 Dec). Each time, training stops until someone logs on. Please leave the PC on at night (sleep/shutdown off), or tell me if these power-offs are on purpose.

# Status 2026-12-17 19:08 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16476, trainer PID 18832 since 16:40), GPU 99%. Restarts today (17 Dec): 1 (power-off 04:18-16:06; trainer hung after the watchdog restart and was killed, retried 16:40). No restart this run. Valorant is open, ~32 s/epoch.
- Re-seed r11_..._g15_s2 (seed 2): 19 of 21 folds done. Fold 20 (south_city1) is at epoch 19/40. 1 more fold and the final model to go. Should finish about 20:30-21:00 on 17 Dec if the PC stays on. It uses r11's gold set (v15).
- Newest folds (median with the move gate vs no move, within 1 m): dlf_phase2 1.72 vs 2.34 m, 18.6 vs 17.1% (better). dlf_phase3 2.67 vs 2.74 m, 10.3 vs 11.2% (mixed). dlf_phase4 1.82 vs 1.83 m, 22.5 vs 29.7% (worse). dlf_phase5 2.23 vs 1.48 m, 10.5 vs 26.3% (worse). malibu_town 1.71 vs 2.28 m, 25.5 vs 24.5% (better; red AUC 0.72).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r13 1.37 m / 37.2% no; r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 re-seed s1 1.30 m / 36.5% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots (unchanged, no new site commits): checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05 m median and 2 points within 1 m, so small differences between rounds mean little. Colonies whose GMDA is ~10 m off (Sector 55-56), colonies with no gold nearby, and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (17 Dec): STATUS_3 only (00:06 to 04:06 every 30 min, then 16:45, 17:38 and 19:08 after the power-off).
- Next push planned: STATUS_3 at the next run (~19:38). Site re-placement only if a round is PROMOTED.
