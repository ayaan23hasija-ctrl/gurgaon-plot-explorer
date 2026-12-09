# Status 2026-12-09 11:08 IST

ID 97 RESULT (no decision needed): the Esri house/plot-line detector FAILS. Over all 9 of your colonies (each left out in turn) it prefers your position for only 44.7% of the 302 blocks you moved 3-5 m (target 90%). The AUC for your position vs the pre-fix one is about 0.5 (chance). It does beat a random 3-5 m shift (AUC about 0.68), but the pre-fix positions look just as plausible to it. Per colony: DLF1 60%, DLF2 53%, DLF3 27%, DLF4 43%, DLF5 29%, Malibu 48%, SC I 28%, SL I 62%, S23 50% (2 blocks). Nothing was moved or flagged. Details: coverage\id97\CALIBRATION_ID97.md. A real roof detector would need hand-marked roof labels, and we have none (only "inside your plot").
NEEDS YOU: Sector 38 on the site has the placeholder number "1571-P" on 1,298 of 1,447 plots (since your 4 Dec upload; GMDA has no numbers either). The Sector 38 checker pack asks the checker to read them from the brochure.
NEEDS YOU (older, still open): Vipul/Uppal winner, power button setting, 667 Mayfield plots (with Jatin), r06 re-run, Mayfield/S51 + Vatika 2/4 winners.
JATIN PACKS READY (ID 96): 4 packs in C:\plan2map_gpu\to_checkers\. Each has <slug>_brochure.jpg (the realbetter map itself, 2.5-2.9 MB), every zip is under 6.5 MB, LOAD TEST: pass, BROCHURE: yes. for: Jatin = sector43 (1,390 plots, for 09:10 today) and sector40 (1,265 plots, for tomorrow). for: Ayaan = sector38 (1,447 plots, mostly reading numbers) and sector9 (1,419 plots).

## 1. TRAINING
- Running: yes. Loop PID 8092 (restarted 09:36, AboveNormal). Restarts today: 1. The loop (PID 17448) died with no error at about 09:06, during r09 fold 2 Rosewood epoch 1. There was no reboot (the PC has been up since 7 Dec 10:55). Valorant's anti-cheat driver (vgk) unloaded at 09:09. That matches the death at 17:13 yesterday, when Valorant was also running, so the game is the likely cause. r09_r18_e60_lr1e4_red2_g14 (resnet18, 60 epochs, learning rate 1e-4, gold v14) resumed. Fold 1 Greenwood: 1.25 m vs 0.97 m with no move (worse); fold 2 Rosewood: 1.19 m vs 0.67 m (worse); fold 3 Sector 10A: 1.02 m vs 0.98 m (slightly worse); fold 4 Sector 15 Part I: 0.99 m vs 0.98 m (equal; within 1 m 51.6% vs 58.1%). Fold 5 Sector 17 epoch 51/60 at 11:06, 23 s/epoch, GPU 64-100%. Result about 19:00.
- r08_r18_e60_red2_g14 DONE 08:12, NOT promoted: median 1.35 m vs 1.39 m for r06 (lower), but within 1 m was 31.5% vs 31.6% (lower by 0.1 point). No colony was worse by >0.3 m.
- Gold v14: 21 colonies, about 2,071 blocks (newest: Sector 15 Part I, added 7 Dec 15:09).
- Last 5 rounds (21 colonies, leave-one-colony-out; no move 1.82 m / 34.6% within 1 m):
  - r06: 1.39 m, within 1 m 31.6%, PROMOTED 7 Dec 22:36 (current best).
  - r06 s1: 1.49 m, 32.9%, not promoted.
  - r06 s2: 1.39 m, 32.4%, not promoted (median equal).
  - r06 s3: 1.35 m, 31.3%, not promoted (within 1 m lower; Sector 22 worse by >0.3 m).
  - r07 (resnet34): 1.39 m, 32.5%, NOT promoted 8 Dec 23:43 (median equal to r06, not lower).
  - r08 (resnet18, 60 ep): 1.35 m, 31.5%, within 2 m 66.9%, bad blocks caught 30.9%, NOT promoted 9 Dec 08:12 (within 1 m 0.1 point lower).

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median 1.39 m (no move 1.82 m), within 1 m 31.6% (no move 34.6%), within 2 m 66.7% (63.6%), bad blocks caught (top 20%) 38.0%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r04): median -0.11 m, within 1 m +0.9 points. r06 is still worse than "no move" on within 1 m, so the site was not re-run with it.
- Site plots (index.json sums, not de-duplicated): checked 18,947 (13 areas), unchecked 42,372, draft 15,736, GMDA draft 3,202; plus 107 outline-only areas and 22 new GMDA licence-outline areas (ID 92). Plots with house numbers: 57,054 of 80,257 (recount 9 Dec 01:10, incl. the new GMDA areas). Areas with outlines: 65 of 115 plotted areas (boundaries.json has 62 of the 346 area names incl. outline-only areas).
- ID 93: colonies 0 of M, blocks checked 1,325 (calibration only, your 9 colonies), moved 0, flagged 0, calibration pass rate 95.1% with a rule that catches only 4.9% of the pre-fix blocks that were > 1 m off, i.e. no real check. Per colony pass at that rule: DLF1 99.5, DLF2 95.7, DLF3 84.3, DLF4 95.4, DLF5 94.6, Malibu 95.9, SC I 97.9, SL I 98.9, S23 95.2. Empty-plot study (2b) not started: it needs a working house detector first.
- ID 97: detector trained Y (9 of 9 folds; final all-colony model done 03:51, kept but not used), calibration FAIL: 44.7% of 302 blocks moved 3-5 m (AUC your vs pre-fix ~0.5; vs random shift ~0.68); +-6 m search within 1 m 7-39%, median 1.2-3.1 m. Empty-plot median: not run (detector failed; plan/neighbour-only study still open). Nothing moved or flagged. MS footprints: not used in any step.
- Honest note: the accuracy numbers are against checked gold only; they say nothing about colonies far from gold (Manesar, new sectors) or about empty plots. MS footprints turned out to be unusable as a placement check here.
- Gates (ID 94): G1 10 Dec house check - AT RISK / likely late (MS check failed, Esri detector failed 44.7% vs 90%; needs roof labels or a new idea). G2 12 Dec every sector on the site - on track (PC sectors: 16 GMDA fill + 22 licence-outline files + your 47 outline files; 9 sectors still empty: 87, 96, 97, 98, 100, 101, 115, M2, M12 - no GMDA plots or licences there). G3-G6 - not started, on track by date.

## 3. GITHUB
- Last push: 00:12, commit fead855: ID 92 - 22 new draft area files gmda_outlines_sector_<n>.json (18 group-housing outlines blue, 28 commercial sites purple) from GMDA licence parcels (layer 1, licence holder + case no as name), skipping any parcel whose centre is already inside a site polygon (267 skipped) or > 50% covered (7). index.json 432 -> 454 entries (rollback coverage\id92\index_before_id92_1209_0008.json). Before it: c112e06 index.html roads overlay opacity 0.45 + grey (ID 92 23:55).
- Live check: not run this time (status-only push; last full smoke test 8 Dec 20:47 pass).
- Pushed today: c112e06 index.html roads subtle; fead855 ID 92 licence outlines; STATUS_3 updates (last 10:40, this one 11:08). git pull 11:07: nothing new; index merge 0/0. Checker queue full (4 READY, none has SENT.txt yet, including sector43, which was due at 09:10 - the mail task may not have run); no checker returns (gold_v10 newest file is still 7 Dec).
- Next push planned: STATUS_3 with r09 progress, about 11:40; any checker return first.
