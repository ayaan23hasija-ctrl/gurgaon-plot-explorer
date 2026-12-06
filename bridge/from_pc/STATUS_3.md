# Status 2026-12-06 14:50 IST

JATIN PACKS READY (ID 88): C:\plan2map_gpu\to_jatin_6dec\ - mayfieldgarden_1of3_pack.zip 7.99 MB, mayfieldgarden_2of3_esri.zip 6.70 MB, mayfieldgarden_3of3_esri.zip 6.49 MB; sector52_1of2_pack.zip 4.52 MB, sector52_2of2_esri.zip 6.79 MB. LOAD TEST: pass for both (QGIS 3.44, opened from the unzipped zips in another folder, every layer valid and non-empty, relative paths, no macros). Each has the realbetter brochure on satellite + Esri z19 image. Jatin must unzip all zips of a colony into one folder.
NEEDS YOU: the PC powered off again at 04:22 (event 1074, SYSTEM via winlogon, reason 0x500ff, same as 03:30 and 21:29 on 5 Dec) and was off until 12:58. Training lost about 9 h. Please set Power Options > "When I press the power button" = Do nothing, and avoid Shut down from the lock screen.
NEEDS YOU: 667 Mayfield plots that lie inside Nirvana's licence boundary were removed at 15:10 on 5 Dec (ID 69 rule). Keep that, or restore them? Undo: git checkout a1607a6 -- mayfield_garden_full.json
NEEDS YOU: r04 is promoted but still worse than "no move" on within 1 m (27.7% vs 30.2%), so placement on the site was NOT re-run. Reply "re-run anyway" to change that.

## 1. TRAINING
- Running: yes. v10_loop PID 2004 (restarted 13:15 after the 04:22 power-off), GPU 100%, 4.2 GB. Restarts today: 1 (power-off at 04:22).
- Round r05 (resnet50, 40 epochs): fold 7/17 S27_28, epoch 28/40, 82 s per epoch. ETA about 03:00 on 7 Dec (late by about 10 h vs the 17:00 ETA, because of the power-off).
- Next: r06 (r04 settings, gold v13 = + Sector 23A + Sector 10A) is queued and starts by itself after r05.
- Gold: v12 in r05 = 18 colonies, 1,900 blocks. v13 (from r06) = 20 colonies, 2,040 blocks (newest: Sector 23A 59 blocks + Sector 10A 81 blocks, added 6 Dec 13:20).
- Last rounds (leave-one-colony-out, block-weighted, same 16 colonies / 1,764 blocks; no move 1.82 m, 30.2%):
  - r01: 1.67 m, within 1 m 22.8%, promoted 4 Dec.
  - r02: 1.63 m, 24.5%, not promoted.
  - r03: 1.90 m, 18.7%, not promoted.
  - r04: 1.57 m, 27.7%, PROMOTED 5 Dec 23:42.
  - r05 (6 folds so far: GWC, RWC, S17, S21, S22, S23): per-fold medians 1.39 / 1.44 / 1.48 / 1.34 / 0.96 / 1.38 m. Full result after the last fold.

## 2. ACCURACY
- Best model: r04 (promoted 5 Dec 23:42). Over 18 gold colonies: median 1.57 m on the 16 common colonies (1.82 m before), within 1 m 32.4% (39.0% before), within 2 m 69.8% (69.1% before), bad blocks caught (top 20%) 40.7%. Counts right: not measured (v10 does not count plots).
- Change vs previous best (r01): median -0.10 m, within 1 m +4.9 points.
- Site plots: checked 18,306, unchecked 29,627, draft 20,583, GMDA draft 0 (total 68,516). Plots with house numbers: 51,160 of 68,516. Areas with outlines: 45 of 86.
- Front road (new 14:45): 28,879 of 68,516 plots have a road width from their front road; 3,647 more have facing + road but the road has no width; 735 have no road within 20 m. 36,000+ plots are in 47 areas with no roads layer, so they have no front road yet (backlog item 5).
- Honest note: the model is still not safe to move plots on its own; its red flags are the useful part. Numbers cover gold colonies only; Palam Vihar, Pataudi, S58-63A have no measured accuracy. Road widths are only as good as the roads layer: an unnamed road's width comes from the Mac/Jatin road layer, not from a survey.

## 3. GITHUB
- Last site push: 6 Dec 14:45, commit da30195: per-plot front road width, road name and facing (ID 79a / backlog 1), 38 areas, 27 files. The front road is the road the plot's FRONT edge faces (smallest gap to the road edge; when two roads are about equally close, the narrower one wins). Greenwood plot 45 (B006) was 39.1 m, now 10 m.
- Live check: index.html loads (200); greenwood_city.json serves the new facing values. Geometry and feature counts are the same in all 27 files (checked against rollback copies in coverage\rollback_20261206_roadw). index.html was not changed, so the browser search test was not re-run (last full pass 5 Dec 14:45).
- Pushed today: status updates 00:10-04:07; 13:18 Sector 23A + 10A checked; 14:29 ID 88 status; 14:45 front road widths.
- Backlog (ID 84/85-B), all late by about 9 h because of the power-off: 1. road widths DONE for the 38 areas with roads (100% of what is possible without roads); 2. realbetter house numbers 0%; 3. outlines 45 of 86 (target 60); 4. GMDA drafts 0%; 5. road names / roads for the 47 areas with none 0%. Next run: item 5 (OSM roads with names + widths for the areas with no roads, which also gives them front road widths), then 3.
- Next push: status every 30 min; backlog items as they pass.
