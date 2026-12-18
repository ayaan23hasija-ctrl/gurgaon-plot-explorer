NEEDS YOU: (1) the Claude sign-in used by this PC bridge expires between 20 and 23 Dec. Please run "claude setup-token" (or "claude auth login") on this PC before then, or the 30-minute runs will stop. (2) The PC was switched off at 02:50 on 18 Dec and stayed off until 16:30, so training lost about 14 hours. The Riot Client is open again (since 16:35). Please leave the PC on at night and close Valorant when you finish.

# Status 2026-12-18 18:08 IST

## 1. TRAINING
- Running: yes. v10_loop PID 8076 (since 17:36, restarted by me then so the new round started at once), GPU busy (31% at the moment of the check; ~39 s/epoch). Restarts today (18 Dec): 2 crashes (00:36 Valorant; PC off 02:50-16:30) + the 17:36 planned restart. None since.
- Re-seed 3 of the best setup (r11_..._g15_s3) finished 17:33: NOT promoted. That was the 3rd and last re-seed, so the queue was empty.
- New round r17 (resnet34 + move head, gold v20) started 17:36. It is the first resnet34 run with the move head and the first big model on the newest gold. Fold 1/27 (GWC) epoch 38/40 at 18:05, ~39-47 s/epoch, ETA about 06:00-09:00 on 19 Dec if the PC stays on. Gold: v20, 28 colonies, 2,345 blocks (newest: Sector 52, added 11 Dec).
- Last 5 rounds (median / within 1 m / promoted): r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 s1 1.30 m / 36.5% no; r11 s2 1.40 m / 36.3% no; r11 s3 1.34 m / 37.6% no.

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none. s3 had a lower median (1.34 vs 1.35 m) but within 1 m fell (37.6 vs 38.6%), so it failed the rule.
- Site plots (unchanged, no new site commits): checked 28,685, unchecked 34,010, draft 60,895, GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Across the three r11 re-seeds the median ranged from 1.30 to 1.40 m, so changes under ~0.1 m are noise. Sector 55-56 (GMDA ~10 m off), colonies with no gold nearby and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (18 Dec): STATUS_3 only (00:08, 01:10, 01:36, 02:06, 02:36, 17:08, 17:40, 18:08).
- Next push planned: STATUS_3 at the next run (~18:36). Site re-placement only if r17 is PROMOTED.
