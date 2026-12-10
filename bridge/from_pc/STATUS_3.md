# Status 2026-12-10 14:45 IST

## 1. TRAINING
- GPU BUSY AGAIN: r11_r18_e40_red2_mv1_g15 started 14:37 (GPU 77%). It had been idle 12:38-14:37 (r10 done, queue empty, bridge was hung).
- Running: yes, v10_loop PID 10812 (trainer under it), since 14:37. Restarts today: 3 - 01:35 and 10:55 (PC was off/asleep), 14:37 (by the new watchdog: loop idle while r11 was queued).
- r11 = r06 config + new "move / no move" head (target |shift| > 1 m; 30% of training samples with no random shift). It is judged ONLY on the gated output (move a block only if the head says move) and promoted only if within 1 m beats no move. Gold v15: 22 colonies, 2,123 blocks. ETA ~20:45 IST (22 folds + final x 40 epochs x ~24 s).
- Queued next: r12_r18_e40_red2_s4_g16 (r06 config, seed 4, gold v16 = takes Sector 39 + 40 fixed blocks if they are built before it starts).
- Last 5 rounds: r06_s3 1.35 m / within 1 m 31.3% no; r07 1.39 m / 32.5% no; r08 1.35 m / 31.5% no; r09 1.51 m / 29.1% no; r10 1.42 m / 32.3% no.

## 2. ACCURACY
- Best model: r06 (promoted 7 Dec 22:36). Median error 1.39 m, within 1 m 31.6%, within 2 m 66.7%, bad blocks caught 30.7% (when 20% flagged). Counts right: not measured (the model only moves blocks; it does not count plots).
- Change vs previous best: none since 7 Dec. 8 rounds in a row not promoted.
- Honest: "no move" gives within 1 m 34.6%; every model so far is WORSE than not moving on within 1 m (better only on median and within 2 m). That is why r11 has the move / no move gate. Site placement was NOT re-run with any model.
- Site plots: checked 23,584, unchecked 38,229, draft 15,736, GMDA draft 3,202 (total 80,751). Plots with house numbers: 57,906 of 80,751 (71.7%). Areas with outlines: 62 of 346.
- Not covered by these numbers: colonies with no gold nearby (most drafts), empty plots, Sector 39/40/5 gold not yet in a training round.

## 3. GITHUB
- Last push: this file (14:45). Last site change: 429321a (10 Dec 11:59) Sector 5 checked (by the chat).
- Live check: not re-run this check-in (no site change).
- Bridge fixed: the PC bridge runs again (first clean run 14:35). PC_REPORT.md cleaned (84 KB; the 182 MB copy archived). Watchdog no longer rewrites PC_REPORT (it appends to local_next\WATCHDOG_LOG.md); the bridge script now reads PC_REPORT as UTF-8 (was the cp1252 mojibake path).
- Next push planned: gold v16 (Sector 39 + 40 fixed blocks) + G2 empty-sector outlines (sectors 87, 96, 97, 98, 100, 101, 115, M2, M12), by 20:00 IST.
