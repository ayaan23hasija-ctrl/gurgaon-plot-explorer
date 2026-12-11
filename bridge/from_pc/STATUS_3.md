NEEDS YOU: the PC lost power at 20:08 on 11 Dec (unclean: event 41, a power cut or hard crash). Please check the power supply/UPS. Training also stops whenever Valorant/Vanguard runs (00:08 on 12 Dec). Earlier overnight offs (9-11 Dec) were manual shutdowns after Valorant: set Power Options > power button = "Do nothing".

# Status 2026-12-12 03:07 IST

## 1. TRAINING
- Running: yes (v10_loop PID 3780 since 01:05, trainer PID 7820 since 01:59), GPU 97%. Restarts today (12 Dec): 2 (00:08 stop while Valorant/Riot ran; watchdog restart 01:05). About 1 h lost. No restarts since.
- Round r14_r18_e40_red2_mv1_s5_g18 (r11 config + seed 5, gold v18): fold 4/25 (Sector 15 Part I) epoch 34/40 at 03:05. Greenwood City: median 0.85 m vs 0.97 no move, within 1 m 57.6% vs 50.8% (better). Raheja Woods (RWC): median 0.71 vs 0.67 m, within 1 m 68.8% vs 71.4% (slightly worse; red AUC 0.87). Sector 10A: median 0.61 vs 0.98 m, within 1 m 81.5% vs 53.1% (better; red AUC 0.41). About 17 min per fold, so ETA ~08:30-09:00. Then r15 (gold v20 = + Sector 52).
- r13 FINISHED 01:59: NOT PROMOTED. On the 22 colonies it shares with r11, head-gated: median 1.37 m vs r11 1.35 m (worse), within 1 m 37.2% vs 38.6% (worse). No colony got worse by more than 0.3 m. Over all 24 colonies: median 1.37 m vs 1.44 m no move, within 1 m 40.8% vs 37.1%, within 2 m 71.2%.
- Last 5 rounds (median / within 1 m / promoted): r10 1.42 m / 32.3% no; r11 1.35 m / 38.6% YES (10 Dec 20:22); r12 1.32 m / 34.7% no; r13 1.37 m / 40.8% no; r14 running.

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m, within 1 m +4.7 points. r13 did not beat it.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from the gold colonies (leave-one-out). DLF colonies stay at ~10-35% within 1 m, and in r13 the model made South City I worse than no move (1.70 vs 1.14 m). The G3 red flags (1,868 of 3,983 blocks) are likely-bad, not proven bad: the red head agrees with checkers on only 72% of gold blocks.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (12 Dec): STATUS_3 every 30 min; G3_DRYRUN_ID112.md (f556c97).
- Next push planned: STATUS_3 every 30 min. r14 verdict ~08:30-09:00.
