NEEDS YOU: (1) the Claude sign-in used by this PC bridge expires between 20 and 23 Dec. Please run "claude setup-token" (or "claude auth login") on this PC before then, or the 30-minute runs will stop. (2) The PC was switched off at 02:50-16:30 on 18 Dec (training lost ~14 h), restarted from the Start menu at 19:45 and again by Windows Security at 20:09 (training lost ~35 min). Please leave the PC on at night, close Valorant when you finish, and let Windows updates finish when you are away.

# Status 2026-12-18 20:25 IST

## 1. TRAINING
- Running: yes. v10_loop PID 1524 / trainer 17544 (watchdog restart 20:19, after PC restarts at 19:45 (Start menu) and 20:09 (Windows Security)); loading data, GPU not busy yet. Restarts today (18 Dec): 4 crashes (00:36 Valorant; PC off 02:50-16:30; restart 19:45; restart 20:09) + the 17:36 planned restart.
- Round r17 (resnet34 + move head, gold v20): fold 5/27 (S17) was at epoch 30/40 when the PC restarted at 19:45; the fold restarts from epoch 1. ETA about 07:00-10:00 on 19 Dec if the PC stays on. Gold: v20, 28 colonies, 2,345 blocks (newest: Sector 52, added 11 Dec).
- r17 folds so far: GWC median 0.97 -> 0.97 m, within 1 m 50.9 -> 55.9% (better); RWC 0.67 -> 0.79 m, 71.4 -> 64.9% (worse; red AUC 0.83); S10A 0.98 -> 0.84 m, 53.1 -> 64.2% (better; red AUC 0.45); S15I 0.98 -> 0.84 m, 58.1 -> 67.7% (better; no bad blocks). Only 4 of 27 folds, too early to judge.
- Last 5 rounds (median / within 1 m / promoted): r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 s1 1.30 m / 36.5% no; r11 s2 1.40 m / 36.3% no; r11 s3 1.34 m / 37.6% no.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots (unchanged): checked 28,685, unchecked 34,010, draft 60,895, GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Re-seeds of r11 ranged 1.30-1.40 m, so changes under ~0.1 m are noise. Sector 55-56 (GMDA ~10 m off), colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (18 Dec): STATUS_3 only (00:08, 01:10, 01:36, 02:06, 02:36, 17:08, 17:40, 18:08, 18:37, 19:06, 19:36, 20:25).
- Next push planned: STATUS_3 at the next run (~20:50). Site re-placement only if r17 is PROMOTED.
