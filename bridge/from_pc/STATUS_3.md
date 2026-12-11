NEEDS YOU: the PC lost power at 20:08 today (unclean: event 41, no shutdown, so a power cut or a hard crash, not a manual shutdown). It was back at 20:42, but training only restarted at 22:36, and the power loss corrupted one checkpoint (fixed; ~13 min lost). Please check the power supply/UPS. The earlier overnight offs (9, 10, 11 Dec) were manual shutdowns after Valorant: set Power Options > power button = "Do nothing".

# Status 2026-12-12 01:10 IST

## 1. TRAINING
- Running: yes (v10_loop PID 3780, trainer PID 7888, since 01:05), GPU 100%. Restarts today (12 Dec): 2. Both the trainer and the G3 dry run stopped at 00:08-00:09 with no error (Valorant/Riot was in use then: Vanguard unloaded 01:02, the usual pattern); the 00:36 bridge run restarted them at 00:37-00:40 but they stopped again at 00:41 when that run ended; watchdog restarted training 01:05 and G3 was restarted 01:06. About 1 h of training lost. Yesterday (11 Dec): 3 (03:09 manual shutdown; 20:08 power loss, corrupt DLF Phase 4 checkpoint, fold restarted; 23:10 trainer stopped when the 23:05 bridge session ended, watchdog restarted it 23:35).
- Round r13_r18_e40_red2_mv1_s4_g16 (r11 config + seed 4, gold v16), fold 22/23 (Malibu Town), resumed at epoch 38/40, ETA ~02:00-02:30. Then r14 (gold v18), then r15 (gold v20).
- r13 DLF Phase 5 (finished 23:51): within 1 m 10.5% vs no move 26.3%, median 1.96 vs 1.48 m (worse; bad blocks AUC 0.65). DLF Phase 4: 25.2% vs 29.7%, median 1.86 vs 1.83 m (worse). r13 so far (21 colonies, 1,721 blocks): median 0.93 m vs 1.38 m no move, within 1 m 44.5% vs 38.3%, within 2 m 73.6%, bad blocks caught 33% (top 20%). DLF Phases 3-5 got worse or no better.
- Gold: GOLD_INDEX v20 = v19 + Sector 52 (Jatin, 11 Dec 15:27): 50 fully checked blocks, 844 plots; used from r15 on. Caveat: 44 of these 50 blocks needed no move.
- Last 5 rounds: r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no; r11 1.35 m / 36.3% PROMOTED (10 Dec 20:22); r12 1.32 m / 33.8% NOT promoted (11 Dec 14:04).

## 2. ACCURACY
- Best model: r11_r18_e40_red2_mv1_g15 (promoted 10 Dec 20:22). Median 1.35 m, within 1 m 36.9% (head-gated), within 2 m 69.9%, bad blocks caught 38% (top 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best (r06): median -0.04 m (1.39 -> 1.35), within 1 m +4.7 points.
- ID 112: learned house check agrees on 62.8% of the user's blocks (target 90%; passing every block would give 51.3%), so G1 is LATE by 27.2 points. G3 dry run running (r11 head on CPU, 207 unchecked/draft/GMDA-draft slugs, rough fill excluded; report only). Restarted 01:06 after the stops (resumes from saved parts); 77 of 207 slugs done at 01:07 (e.g. Palam Vihar draft 118 of 466 blocks red, S106/S109 68 of 109, S70 54 of 88, S99 41 of 85; DLF Garden City and Manesar M1 skipped: blocks >250 m / blank imagery). GMDA draft Sector 52: 24 of 24 red; unchecked Sector 10: 1 of 44 red. S52 residual 0.00 m, so gold v20 yes and r15 queued. G5: 3,109 red plots in checked colonies, about 1.5 checker-days.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. 45,159 rough-fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: the learned check is only a little better than "pass everything" (72% vs 66% overall, 59% vs 45% in DLF). The bad-block head works in some colonies (AUC 0.8-0.9) but is weak in DLF Phase 3 (0.53). Within 1 m is still only about 37% overall and about 20% in DLF. All numbers cover only the gold colonies; the G3 red flags on drafts are unproven.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54), Sector 52 checked. Jatin's Sector 52 zip matches the live file, so nothing new to publish. Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not re-run (no PC site changes).
- Pushed today (11 Dec): STATUS_3 every 30 min; ID 110 and ID 111 reports; ID 112 reports (G1_LEARNED_ID112.md, G5_FORECAST_ID112.md).
- Pushed today (12 Dec): STATUS_3 every 30 min.
- Next push planned: G3 dry run report (G3_DRYRUN_ID112.md) when it finishes, ~03:00; r13 verdict ~02:30; STATUS_3 every 30 min.
