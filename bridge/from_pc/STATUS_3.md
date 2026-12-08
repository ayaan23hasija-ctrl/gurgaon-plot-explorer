# Status 2026-12-09 03:08 IST

ID 97 (no decision needed): Microsoft footprints are no longer read anywhere (cov_id59 and house_check_id93 switched off; files kept). A detector for houses and plot lines on the Esri image is training on your 9 colonies, leaving one colony out at a time (CPU, so the GPU stays on r08). Results for 7 of 9 colonies (each left out in turn): it prefers your position for only 60% (DLF1), 53% (DLF2), 27% (DLF3), 43% (DLF4), 29% (DLF5), 48% (Malibu) and 28% (SC I) of the blocks you moved 3-5 m (target 90%); AUC 0.53 / 0.53 / 0.36 / 0.46 / 0.39 / 0.58 / 0.45 (0.5 = useless) - it FAILS on all 7 so far. 2 colonies to go (SL I running, then S23), all done about 03:35. Nothing is moved or flagged until the detector passes (>= 90%).
NEEDS YOU: Sector 38 on the site has the placeholder number "1571-P" on 1,298 of 1,447 plots (since your 4 Dec upload; GMDA has no numbers either). The Sector 38 checker pack asks the checker to read them from the brochure.
NEEDS YOU (older, still open): Vipul/Uppal winner, power button setting, 667 Mayfield plots (with Jatin), r06 re-run, Mayfield/S51 + Vatika 2/4 winners.
JATIN PACKS READY (ID 96): 4 packs in C:\plan2map_gpu\to_checkers\. Each has <slug>_brochure.jpg (the realbetter map itself, 2.5-2.9 MB), every zip is under 6.5 MB, LOAD TEST: pass, BROCHURE: yes. for: Jatin = sector43 (1,390 plots, for 09:10 today) and sector40 (1,265 plots, for tomorrow). for: Ayaan = sector38 (1,447 plots, mostly reading numbers) and sector9 (1,419 plots).

## 1. TRAINING
- Running: yes. Loop PID 17448 (since 8 Dec 17:36), r08 trainer started 00:13 (set to AboveNormal), GPU 100%, 3.3 GB, 23 s/epoch. Restarts today: 0. The GPU was idle 23:43-00:13 (r07 finished and the queue was empty; r08 queued at 00:10).
- Round r08_r18_e60_red2_g14 (resnet18, 60 epochs, gold v14): fold 1 Greenwood done (1.15 m vs 0.97 no move - worse), fold 2 Rosewood done (1.17 m vs 0.67 no move - worse), fold 3 Sector 10A done (0.80 m vs 0.98 no move - better), fold 4 Sector 15 Part I done (0.84 m vs 0.98 no move - better), fold 5 Sector 17 done (1.15 m vs 1.44 no move - better), fold 6 Sector 21/22 done (S21 1.07 vs 1.25, S22 0.83 vs 1.09 - both better), fold 7 Sector 23 done (1.21 m vs 0.78 no move - worse), fold 8 Sector 23A epoch 21/60 at 03:06. 20 folds + final model, ETA about 09:00-10:00 on 9 Dec.
- Gold v14: 21 colonies, about 2,071 blocks (newest: Sector 15 Part I, added 7 Dec 15:09).
- Last 5 rounds (21 colonies, leave-one-colony-out; no move 1.82 m / 34.6% within 1 m):
  - r06: 1.39 m, within 1 m 31.6%, PROMOTED 7 Dec 22:36 (current best).
  - r06 s1: 1.49 m, 32.9%, not promoted.
  - r06 s2: 1.39 m, 32.4%, not promoted (median equal).
  - r06 s3: 1.35 m, 31.3%, not promoted (within 1 m lower; Sector 22 worse by >0.3 m).
  - r07 (resnet34): 1.39 m, 32.5%, NOT promoted 8 Dec 23:43 (median equal to r06, not lower).

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median 1.39 m (no move 1.82 m), within 1 m 31.6% (no move 34.6%), within 2 m 66.7% (63.6%), bad blocks caught (top 20%) 38.0%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r04): median -0.11 m, within 1 m +0.9 points. r06 is still worse than "no move" on within 1 m, so the site was not re-run with it.
- Site plots (index.json sums, not de-duplicated): checked 18,947 (13 areas), unchecked 42,372, draft 15,736, GMDA draft 3,202; plus 107 outline-only areas and 22 new GMDA licence-outline areas (ID 92). Plots with house numbers: 57,054 of 80,257 (recount 9 Dec 01:10, incl. the new GMDA areas). Areas with outlines: 65 of 115 plotted areas (boundaries.json has 62 of the 346 area names incl. outline-only areas).
- ID 93: colonies 0 of M, blocks checked 1,325 (calibration only, your 9 colonies), moved 0, flagged 0, calibration pass rate 95.1% with a rule that catches only 4.9% of the pre-fix blocks that were > 1 m off, i.e. no real check. Per colony pass at that rule: DLF1 99.5, DLF2 95.7, DLF3 84.3, DLF4 95.4, DLF5 94.6, Malibu 95.9, SC I 97.9, SL I 98.9, S23 95.2. Empty-plot study (2b) not started: it needs a working house detector first.
- ID 97: detector trained N (7 of 9 folds; PID 11828 on the CPU, ETA about 03:35), calibration so far (% of blocks moved 3-5 m where it prefers your position, AUC your vs pre-fix, +-6 m search within 1 m / median): DLF1 60.4% of 48, AUC 0.53, 28% / 1.64 m; DLF2 52.9% of 34, AUC 0.53, 22% / 1.68 m; DLF3 26.7% of 75, AUC 0.36, 7% / 3.08 m; DLF4 43.3% of 30, AUC 0.46, 25% / 1.82 m; DLF5 28.6% of 7, AUC 0.39, 26% / 2.46 m; Malibu 48.0% of 25, AUC 0.58, 22% / 1.86 m; SC I 27.6% of 29, AUC 0.45, 19% / 1.88 m; empty-plot median - m (runs only after it passes). Nothing moved or flagged. MS footprints: no longer used in any step.
- Honest note: the accuracy numbers are against checked gold only; they say nothing about colonies far from gold (Manesar, new sectors) or about empty plots. MS footprints turned out to be unusable as a placement check here.
- Gates (ID 94): G1 10 Dec house check - AT RISK (the MS-based check fails; needs an Esri-based detector). G2 12 Dec every sector on the site - on track (PC sectors: 16 GMDA fill + 22 licence-outline files + your 47 outline files; 9 sectors still empty: 87, 96, 97, 98, 100, 101, 115, M2, M12 - no GMDA plots or licences there). G3-G6 - not started, on track by date.

## 3. GITHUB
- Last push: 00:12, commit fead855: ID 92 - 22 new draft area files gmda_outlines_sector_<n>.json (18 group-housing outlines blue, 28 commercial sites purple) from GMDA licence parcels (layer 1, licence holder + case no as name), skipping any parcel whose centre is already inside a site polygon (267 skipped) or > 50% covered (7). index.json 432 -> 454 entries (rollback coverage\id92\index_before_id92_1209_0008.json). Before it: c112e06 index.html roads overlay opacity 0.45 + grey (ID 92 23:55).
- Live check: not run this time (status-only push; last full smoke test 8 Dec 20:47 pass).
- Pushed today: c112e06 index.html roads subtle; fead855 ID 92 licence outlines; STATUS_3 updates (last 499f772 02:36, this one 03:08). git pull 03:07: nothing new; index merge 0/0. Checker queue full (4 READY, none sent); no checker returns.
- Next push planned: STATUS_3 with the remaining ID 97 folds and r08 folds, about 03:40 (final ID 97 result + CALIBRATION_ID97.md); any checker return first.
