# ID 112 step 1 - learned house check (bad-block head) on held-out colonies

Truth per block = the head's training label: start -> checked offset > 2 m = bad (should be red); else ok.
Score = r13 red-head logit (held-out fold, TTA 8); r11 for folds r13 has not finished yet (column run).
Threshold per colony chosen on the OTHER colonies only (nested), maximising block agreement. Agreement = ok called ok + bad called red. 'all ok' = agreement if every block were simply passed (baseline).

| colony | run / thr | blocks | bad | AUC | agreement % | all-ok baseline % | good passed % | bad caught % |
|---|---|---|---|---|---|---|---|---|
| GWC | r13 / +1.1 | 59 | 8 | 0.67 | 79.7 | 86.4 | 92.2 | 0.0 |
| RWC | r13 / +1.0 | 77 | 5 | 0.81 | 79.2 | 93.5 | 81.9 | 40.0 |
| S10A | r13 / +1.1 | 81 | 5 | 0.41 | 93.8 | 93.8 | 100.0 | 0.0 |
| S15I | r13 / +1.1 | 31 | 0 | nan | 100.0 | 100.0 | 100.0 | nan |
| S17 | r13 / +1.1 | 72 | 20 | 0.88 | 80.6 | 72.2 | 90.4 | 55.0 |
| S21 | r13 / +1.1 | 97 | 20 | 0.89 | 86.6 | 79.4 | 93.5 | 60.0 |
| S22 | r13 / +1.1 | 22 | 3 | 0.81 | 90.9 | 86.4 | 100.0 | 33.3 |
| S23 | r13 / +1.1 | 68 | 7 | 0.80 | 89.7 | 89.7 | 96.7 | 28.6 |
| S23A | r13 / +1.1 | 59 | 7 | 0.50 | 81.4 | 88.1 | 88.5 | 28.6 |
| S27_28 | r13 / +1.1 | 51 | 3 | 0.80 | 92.2 | 94.1 | 95.8 | 33.3 |
| S31_32A | r13 / +1.1 | 52 | 8 | 0.65 | 76.9 | 84.6 | 88.6 | 12.5 |
| S39 | r13 / +1.1 | 62 | 5 | 0.83 | 83.9 | 91.9 | 86.0 | 60.0 |
| S40 | r13 / +1.1 | 56 | 2 | 0.64 | 96.4 | 96.4 | 100.0 | 0.0 |
| S42 | r13 / +1.1 | 42 | 18 | 0.73 | 71.4 | 57.1 | 79.2 | 61.1 |
| S45 | r13 / +1.1 | 97 | 15 | 0.75 | 83.5 | 84.5 | 95.1 | 20.0 |
| S9A | r13 / +1.1 | 58 | 4 | 0.77 | 91.4 | 93.1 | 94.4 | 50.0 |
| dlf_phase1 | r13 / +1.0 | 206 | 98 | 0.73 | 68.4 | 52.4 | 90.7 | 43.9 |
| dlf_phase2 | r13 / +1.1 | 140 | 79 | 0.81 | 70.7 | 43.6 | 85.2 | 59.5 |
| dlf_phase3 | r13 / +1.1 | 242 | 162 | 0.53 | 41.3 | 33.1 | 73.8 | 25.3 |
| dlf_phase4 | r11 / +1.1 | 111 | 52 | 0.65 | 64.0 | 53.2 | 91.5 | 32.7 |
| dlf_phase5 | r11 / +1.1 | 38 | 14 | 0.63 | 65.8 | 63.2 | 79.2 | 42.9 |
| malibu_town | r11 / +1.1 | 102 | 59 | 0.73 | 61.8 | 42.2 | 65.1 | 59.3 |
| south_city1 | r11 / +1.1 | 143 | 52 | 0.69 | 67.8 | 63.6 | 90.1 | 28.8 |
| sushant_lok1 | r11 / +1.3 | 275 | 122 | 0.70 | 63.6 | 55.6 | 88.2 | 32.8 |

## Pooled (block-weighted)

| set | colonies | blocks | bad | AUC | agreement % | all-ok baseline % | good passed % | bad caught % |
|---|---|---|---|---|---|---|---|---|
| ALL | 24 | 2241 | 768 | 0.76 | 72.0 | 65.7 | 89.5 | 38.4 |
| non-DLF | 19 | 1504 | 363 | 0.79 | 78.3 | 75.9 | 90.9 | 38.8 |
| DLF 1-5 | 5 | 737 | 405 | 0.65 | 59.2 | 45.0 | 84.9 | 38.0 |
| user's 9 (G1) | 9 | 1325 | 645 | 0.69 | 62.8 | 51.3 | 86.2 | 38.1 |

- Pooled threshold fitted on all colonies (for the G3 dry run): logit >= +1.1 (p >= 0.75).
- User's 9 runs: dlf_phase1 r13, dlf_phase2 r13, dlf_phase3 r13, dlf_phase4 r11, dlf_phase5 r11, malibu_town r11, south_city1 r11, sushant_lok1 r11, S23 r13
- Blocks dropped (no longer in block data): 0.
- Honest note: agreement counts against the start positions (GMDA / pre-fix) of gold colonies only; the all-ok baseline shows how much comes from simply passing everything. Not covered: colonies with no gold, empty plots, offsets between 1 and 2 m (labelled ok).

G1 with learned check: 62.8% agreement on the user's blocks (target 90%) -> LATE by 27.2 points
