NEEDS YOU: the 3 overnight power-offs (9 Dec 19:05, 10 Dec 04:12, 11 Dec 03:09) were manual shutdowns right after Valorant (power button or Shut down on the lock screen), not Windows Update. Fix for Vivaan: Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = "Do nothing", and ask whoever plays at night to leave the PC on.

# Status 2026-12-11 14:10 IST

## 1. TRAINING
- Running: yes (v10_loop PID 17664, since 12:31), GPU 99%. Restarts today (11 Dec): 1. The PC was powered off at 03:09 and was back at 12:15; the watchdog restarted the loop at 12:31. Cause (ID 110, coverage\id110\POWER_OFF.md): someone shut it down by hand, not Windows Update (see the NEEDS YOU line at the top).
- Round r13_r18_e40_red2_mv1_s4_g16 (r11 config + seed 4, gold v16) started 14:04, fold 1/23 (GWC) epoch 2/40, ETA ~22:00-00:00. Then r14 (gold v18). r12 finished 14:04: NOT promoted (see below).
- Gold: GOLD_INDEX v19 = v18 + Jatin's Sector 55-56. ID 110: S55-56 stays OUT of training. After removing its common shift (+6.9 E / -3.5 N m), the block residual median is still 6.53 m and within 1 m is 3.0% (gate: <= 2.0 m and >= 30%). So no v19b and no r15 queued.
- Last 5 rounds: r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22); r12 1.32 m / 33.8% NOT promoted (11 Dec 14:04): median 1.32 vs best 1.35 m (better) but within 1 m 33.8 vs 38.6% (no move 34.9%) on 22 common colonies, and 5 colonies got worse by > 0.3 m (GWC, RWC, S23, S42, DLF Phase 5).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). All 22 colonies, block-weighted: median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%. Bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- r12 vs r11: not promoted (within 1 m lower, 5 colonies worse). r11 stays best. Change r11 vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points (31.6 -> 36.3).
- ID 110: power-off cause = manual shutdown (winlogon/SYSTEM, 0x500ff, power button or lock-screen Shut down, each right after a Valorant session; not Windows Update); S55-56 residual 6.53 m -> gold v19b no; neighbour shift within 1 m 33.2% vs no move 34.3% (2,046 blocks; DLF 17.2 vs 17.4, non-DLF 42.2 vs 43.8), so it does not help; seq v3 runs exact 100.0% on 796 (below the 1,000 needed), ends exact 89.5% on 57, applied 0; real numbered 61.42% -> 61.42% (excl. rough fill); new pack south_city2 (1,852 plots, 1,486 with no number; for Jatin after sector15_ii; not sent).
- Site plots: checked 26,076, unchecked 36,619, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with any house number: 58,806 of 126,792. Areas with outlines: 62 of 346.
- Honest note: within 1 m is only ~37% overall and ~20% in DLF. r11 is worse than no move in 7 colonies, and no gate found so far can tell which ones. The 45,159 rough-fill plots have no plan and are a guess (all red). These numbers cover only the gold colonies.

## 3. GITHUB
- Last site push: user upload f473a67 (11 Dec 12:03), Sector 55-56 checked. Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no site files changed by the PC today; seq v3 applied nothing).
- Pushed today (11 Dec): STATUS_3 00:10-03:08 (7 times), 12:45, 13:15, 13:40; ID 110 reports (POWER_OFF, COLONY_SHIFTS, NEIGHBOUR_SHIFT, SEQFILL_V3) in bridge/from_pc.
- Site re-placement with r11: NOT done (ID 106/109: nothing moves; no gate helps).
- Pushed 14:10: STATUS_3 with the r12 verdict.
- Next push planned: STATUS_3 every 30 min; r13 fold results as they come (~14:40).
