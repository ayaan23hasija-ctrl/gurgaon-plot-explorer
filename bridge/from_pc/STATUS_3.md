# Status 2026-12-10 15:45 IST

## 1. TRAINING
- GPU: BUSY, 100%. r11_r18_e40_red2_mv1_g15 running since 14:37 (v10_loop PID 10812). Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (watchdog: loop idle while r11 was queued).
- r11 = r06 config + "move / no move" head, gold v15 (22 colonies, 2,123 blocks). Folds done 3 of 21: within 1 m gated by the head vs no move: GWC 52.5% vs 50.8%, RWC 67.5% vs 71.4%, S10A 61.7% vs 53.1% (ungated model 76.5%). Fold 4 S15I epoch 32/40. ETA ~20:45 IST.
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4) on GOLD v16 (v15 + Jatin's Sector 39 + 40 fixed blocks).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none since 7 Dec. 8 rounds in a row not promoted.
- Honest: "no move" gives within 1 m 34.6%; every model so far is WORSE than not moving on within 1 m. Site placement was NOT re-run with any model.
- Site plots: checked 23,584, unchecked 38,229, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%). Areas with outlines: 62 of 346.
- G2 empty sectors CLOSED (honest list): 2 of 9 visible (115, M2). Sectors 87, 96, 97, 98, 100, 101 and M12 have nothing in any allowed source: OSM 0 polygons inside, GMDA 0 licence parcels / plots, HRERA 0 registered projects (checked all 1,062 Gurugram projects incl. lapsed). Most likely still farmland. No outlines made. coverage\id98\EMPTY_SECTORS.md.

## 3. GITHUB
- Last push: this file (15:45). Last site change: 429321a (10 Dec 11:59) Sector 5 checked (by the chat).
- Live check: not re-run (no site change this run).
- Next: ID 103 step 3 (one more for: Jatin pack), then ID 101 items 5, 2, 3 and the F gating study on CPU while r11 trains.
