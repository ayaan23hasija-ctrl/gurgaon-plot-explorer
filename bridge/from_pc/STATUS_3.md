NEEDS YOU: the PC was powered off at 23:07 on 16 Dec (power button or "Shut down" on the lock screen, not Windows Update) and again at 03:35 earlier that day. Each one stops training until someone logs on. Please leave the PC on at night (sleep/shutdown off), or tell me if these power-offs are on purpose.

# Status 2026-12-16 23:38 IST

## 1. TRAINING
- Running: yes (v10_loop PID 16740 + trainer PID 17076, restarted by the watchdog at 23:35). GPU ~20-30% right now because Valorant is running (started 23:22). Restarts today (16 Dec): 2 (15:56 after the 03:35 restart; 23:35 after the 23:07 power-off, which lost ~30 min).
- Re-seed r11_..._g15_s2 (seed 2) resumed fold 1 of 21 (GWC) at epoch 36/40, so no progress was lost. Full run (21 folds + final model) ETA ~07:00 on 17 Dec, later if the game keeps the GPU busy. It uses r11's gold set (v15).
- Last 5 rounds (median / within 1 m, move gate on / promoted): r14 1.29 m / 38.5% no; r15 1.35 m / 36.6% no; r16 1.35 m / 37.0% no; r11 re-seed s1 1.30 m / 36.5% no. Best is still r11 1.35 m / 38.6% (YES, 10 Dec).

## 2. ACCURACY
- Best model: still r11 (promoted 10 Dec 20:22). Median error 1.35 m, within 1 m 38.6%, within 2 m 70.2%, bad blocks caught 31% (top 20%). Counts right: not measured (the model only moves blocks).
- Change vs previous best: none.
- Site plots: checked 28,685, unchecked 34,010, draft 60,895 (incl. rough fill), GMDA draft 3,202 (total 126,792). Plots with a number: 58,782 of 126,792. Areas with outlines: 62 of 346.
- Honest note: these numbers come only from gold colonies (leave-one-out). Seed-to-seed noise is about 0.05 m median and 2 points within 1 m, so differences that small between rounds mean little. More re-seeds of r11 are unlikely to beat it by much. Colonies whose GMDA is ~10 m off (Sector 55-56), colonies with no gold nearby, and empty plots are not measured.

## 3. GITHUB
- Last site push: user upload cd88ebf (11 Dec 16:54, Sector 52 checked). Last PC site push: 10 Dec 22:12, d43ab6c.
- Live check: not run again (no model promoted, no site files changed).
- Pushed today (16 Dec): STATUS_3 only (00:06-03:06 every 30 min, 16:02, 16:06, 16:40, then every 30 min to 23:06, 23:38).
- Next push planned: STATUS_3 at the next run (~00:05). Site re-placement only if a round is PROMOTED.
