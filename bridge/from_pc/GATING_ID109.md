# ID 109 F gating study - r11_r18_e40_red2_mv1_g15 saved fold predictions (22 colonies, 2123 blocks)

Nested leave-one-colony-out: each colony's gate threshold is chosen on the other colonies only (maximise pooled within 1 m).
Gates: head = move-head prob >= t; shift = predicted shift >= s m; both = both. head05 = the loop's fixed 0.5 gate (not nested).
Truth = checker positions in the v10 block data (gold v15). Within 1 m = % of blocks whose position error after the gate is <= 1 m.

## Pooled within 1 m (block-weighted)

| set | blocks | no move | ungated | head 0.5 | nested head | nested shift | nested both |
|---|---|---|---|---|---|---|---|
| ALL | 2123 | 34.9 | 38.6 | 36.9 | 38.6 | 38.5 | 38.5 |
| non-DLF | 1386 | 44.2 | 48.7 | 46.2 | 48.7 | 48.7 | 48.7 |
| DLF 1-5 | 737 | 17.4 | 19.7 | 19.5 | 19.7 | 19.3 | 19.3 |

## Per colony within 1 m (%) and nested threshold (t, s m) / % blocks moved

| colony | blocks | no move | ungated | head 0.5 | nested head | nested shift | nested both | both thr | both moved % | med no move | med both |
|---|---|---|---|---|---|---|---|---|---|---|---|
| GWC | 59 | 50.8 | 54.2 | 52.5 | 54.2 | 54.2 | 54.2 | 0.25, 0.00 | 100 | 0.97 | 0.83 |
| RWC | 77 | 71.4 | 67.5 | 67.5 | 67.5 | 67.5 | 67.5 | 0.25, 0.00 | 100 | 0.67 | 0.68 |
| S10A | 81 | 53.1 | 76.5 | 61.7 | 76.5 | 76.5 | 76.5 | 0.25, 0.00 | 96 | 0.98 | 0.65 |
| S15I | 31 | 58.1 | 71.0 | 61.3 | 71.0 | 71.0 | 71.0 | 0.25, 0.00 | 100 | 0.98 | 0.78 |
| S17 | 72 | 30.6 | 43.1 | 43.1 | 43.1 | 43.1 | 43.1 | 0.25, 0.00 | 100 | 1.44 | 1.07 |
| S21 | 97 | 35.1 | 49.5 | 42.3 | 49.5 | 49.5 | 49.5 | 0.25, 0.00 | 100 | 1.25 | 1.03 |
| S22 | 22 | 40.9 | 63.6 | 63.6 | 63.6 | 63.6 | 63.6 | 0.25, 0.00 | 100 | 1.09 | 0.80 |
| S23 | 68 | 66.2 | 54.4 | 55.9 | 54.4 | 54.4 | 54.4 | 0.25, 0.00 | 100 | 0.78 | 0.95 |
| S23A | 59 | 64.4 | 61.0 | 59.3 | 61.0 | 61.0 | 61.0 | 0.25, 0.00 | 98 | 0.76 | 0.84 |
| S27_28 | 51 | 62.7 | 66.7 | 60.8 | 66.7 | 66.7 | 66.7 | 0.25, 0.00 | 96 | 0.82 | 0.73 |
| S31_32A | 52 | 46.2 | 65.4 | 63.5 | 65.4 | 65.4 | 65.4 | 0.25, 0.00 | 100 | 1.02 | 0.67 |
| S42 | 42 | 38.1 | 42.9 | 42.9 | 42.9 | 42.9 | 42.9 | 0.25, 0.00 | 100 | 1.42 | 1.25 |
| S45 | 97 | 35.1 | 52.6 | 44.3 | 52.6 | 52.6 | 52.6 | 0.25, 0.00 | 98 | 1.38 | 0.87 |
| S9A | 58 | 70.7 | 70.7 | 70.7 | 70.7 | 70.7 | 70.7 | 0.25, 0.00 | 98 | 0.71 | 0.57 |
| malibu_town | 102 | 24.5 | 26.5 | 26.5 | 26.5 | 26.5 | 26.5 | 0.25, 0.00 | 100 | 2.28 | 1.88 |
| south_city1 | 143 | 46.2 | 23.1 | 23.1 | 23.1 | 23.1 | 23.1 | 0.25, 0.00 | 100 | 1.14 | 1.76 |
| sushant_lok1 | 275 | 29.5 | 37.5 | 37.5 | 37.5 | 37.5 | 37.5 | 0.25, 0.00 | 100 | 1.82 | 1.35 |
| dlf_phase1 | 206 | 16.5 | 29.6 | 29.1 | 29.6 | 28.2 | 28.2 | 0.25, 0.25 | 93 | 1.95 | 1.51 |
| dlf_phase2 | 140 | 17.1 | 20.7 | 20.0 | 20.7 | 20.7 | 20.7 | 0.25, 0.00 | 100 | 2.34 | 1.88 |
| dlf_phase3 | 242 | 11.2 | 9.5 | 9.9 | 9.5 | 9.5 | 9.5 | 0.25, 0.00 | 100 | 2.74 | 2.74 |
| dlf_phase4 | 111 | 29.7 | 23.4 | 23.4 | 23.4 | 23.4 | 23.4 | 0.25, 0.00 | 100 | 1.83 | 1.88 |
| dlf_phase5 | 38 | 26.3 | 15.8 | 15.8 | 15.8 | 15.8 | 15.8 | 0.25, 0.00 | 100 | 1.48 | 2.02 |

## Verdict

- Best nested gate: head. Pooled within 1 m gated 38.6% vs no move 34.9% (+3.7 points); ungated 38.6%.
- non-DLF: gated 48.7% vs no move 44.2%; DLF 1-5: gated 19.7% vs no move 17.4%.
- Colonies where the nested gate is still worse than no move: RWC (67.5 vs 71.4), S23 (54.4 vs 66.2), S23A (61.0 vs 64.4), dlf_phase3 (9.5 vs 11.2), dlf_phase4 (23.4 vs 29.7), dlf_phase5 (15.8 vs 26.3), south_city1 (23.1 vs 46.2).
- BEATS no move pooled. Honest note: thresholds are nested, so this is an out-of-colony estimate; it covers only the 22 gold colonies' blocks (houses already built), not empty plots or colonies far from gold.

## Colony-level signal (can we tell which colonies r11 hurts?)

| colony | ungated gain vs no move (points) | mean move-head prob | median predicted shift m |
|---|---|---|---|
| south_city1 | -23.1 | 0.79 | 1.34 |
| S23 | -11.8 | 0.65 | 0.87 |
| dlf_phase5 | -10.5 | 0.84 | 1.14 |
| dlf_phase4 | -6.3 | 0.81 | 1.12 |
| RWC | -3.9 | 0.67 | 0.75 |
| S23A | -3.4 | 0.64 | 1.01 |
| dlf_phase3 | -1.7 | 0.79 | 1.33 |
| S9A | +0.0 | 0.59 | 0.71 |
| malibu_town | +2.0 | 0.84 | 1.63 |
| GWC | +3.4 | 0.69 | 0.90 |
| dlf_phase2 | +3.6 | 0.87 | 1.79 |
| S27_28 | +3.9 | 0.63 | 0.95 |
| S42 | +4.8 | 0.83 | 1.64 |
| sushant_lok1 | +8.0 | 0.78 | 1.19 |
| S17 | +12.5 | 0.80 | 1.34 |
| S15I | +12.9 | 0.63 | 1.08 |
| dlf_phase1 | +13.1 | 0.79 | 1.19 |
| S21 | +14.4 | 0.71 | 1.13 |
| S45 | +17.5 | 0.60 | 0.87 |
| S31_32A | +19.2 | 0.67 | 0.99 |
| S22 | +22.7 | 0.59 | 0.77 |
| S10A | +23.5 | 0.51 | 0.82 |

- Spearman gain vs mean move prob: -0.40 (p 0.07); gain vs median predicted shift: -0.16 (p 0.46), 22 colonies.
