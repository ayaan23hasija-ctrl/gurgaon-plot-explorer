NEEDS YOU: (1) the Claude sign-in used by this PC bridge expires between 20 and 23 Dec. Please run "claude setup-token" (or "claude auth login") on this PC before then, or the 30-minute runs will stop. (2) Training dies when Valorant runs. It stopped at 00:36 on 18 Dec, after the Riot Client started at 00:31, and the watchdog restarted it at 01:05. The PC was also off from 04:18 to 16:06 on 17 Dec. Please leave the PC on at night.

# Status 2026-12-18 01:10 IST

## 1. TRAINING
- Running: yes. v10_loop PID 19132 was restarted by the watchdog at 01:05. Trainer PID 21896, GPU 100%. Restarts today (18 Dec): 1. The old loop (PID 16476) died at 00:36 with no error. Riot Client had started at 00:31 and Valorant is open now, so the loop may die again.
- Round r11_..._g15_s3 (re-seed 3 of the best setup) resumed from its checkpoint at fold 14/21 (dlf_phase3), epoch 32/40, at 01:06. With Valorant open, epochs may be slower (25-45 s). ETA is about 03:30-05:00 on 18 Dec if the PC stays on and the game doesn't kill it again. Gold: v15, 22 colonies, 2,123 blocks.
- Done folds so far (move gate on vs no move): 10 of 13 have a better median. RWC, S23 and S23A are worse. Full per-fold list is in PC_REPORT.md.
- Last 5 rounds (median / within 1 m / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 s1 1.30 m / 36.5% no; r11 s2 1.40 m / 36.3% no.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots (unchanged, no new site commits): checked 28,685, unchecked 34,010, draft 60,895, GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05-0.1 m median, so small differences mean little. Sector 55-56 (GMDA ~10 m off), colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (18 Dec): STATUS_3 only (00:08, 01:10).
- Next push planned: STATUS_3 at the next run (~01:36). Site re-placement only if a round is PROMOTED.
