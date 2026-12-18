NEEDS YOU: (1) the Claude sign-in used by this PC bridge expires between 20 and 23 Dec. Please run "claude setup-token" (or "claude auth login") on this PC before then, or the 30-minute runs will stop. (2) The PC was switched off at 02:50 on 18 Dec and stayed off until 16:30, so training lost about 14 hours. The Riot Client is open again (since 16:35). Please leave the PC on at night and close Valorant when you finish.

# Status 2026-12-18 17:08 IST

## 1. TRAINING
- Running: yes. The watchdog restarted v10_loop at 17:05 (PID 18764, trainer PID 20252), GPU 100%. Restarts today (18 Dec): 2 (00:36 Valorant, restarted 01:05; PC switched off 02:50 to 16:30, restarted 17:05).
- Round r11_..._g15_s3 (re-seed 3 of the best setup): fold 19/21 (sushant_lok1), resuming from about epoch 20/40, ~32 s/epoch. ETA about 18:30-19:30 on 18 Dec if the PC stays on. Gold: v15, 22 colonies, 2,123 blocks.
- Done folds so far (move gate on vs no move): 12 of 18 have a better median. south_city1 is worse (1.75 vs 1.14 m, within 1 m 21.0 vs 46.2%). Full per-fold list is in PC_REPORT.md.
- Last 5 rounds (median / within 1 m / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 s1 1.30 m / 36.5% no; r11 s2 1.40 m / 36.3% no.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots (unchanged, no new site commits): checked 28,685, unchecked 34,010, draft 60,895, GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05-0.1 m median, so small differences mean little. Sector 55-56 (GMDA ~10 m off), colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (18 Dec): STATUS_3 only (00:08, 01:10, 01:36, 02:06, 02:36, 17:08).
- Next push planned: STATUS_3 at the next run (~17:36). Site re-placement only if a round is PROMOTED.
