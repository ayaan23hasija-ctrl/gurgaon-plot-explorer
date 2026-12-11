# ID 110 step 1b - neighbour shift test (leave-one-colony-out, report only; nothing on the site moved)

Each gold colony's common shift (median block start->checked vector) is predicted as the median of the common shifts of the OTHER gold
colonies whose centre is within 3 km (S21/S22 count as one colony); skipped if < 2 neighbours. The prediction is applied rigidly to all its blocks.
Block-weighted. Start = the training start (GMDA / pre-fix positions), same as the LOCO evaluation.

## Pooled
| set | blocks | within 1 m no move | within 1 m neighbour shift | within 2 m no move | within 2 m shift | median no move | median shift |
|---|---|---|---|---|---|---|---|
| all | 2046 | 34.3% | 33.2% | 62.7% | 63.0% | 1.47 m | 1.48 m |
| DLF | 737 | 17.4% | 17.2% | 45.0% | 44.9% | 2.23 m | 2.22 m |
| non-DLF | 1309 | 43.8% | 42.2% | 72.7% | 73.2% | 1.16 m | 1.16 m |

## Per colony
| colony | blocks | neighbours (<=3 km) | predicted shift E,N m | within 1 m no move | within 1 m shift | median no move | median shift |
|---|---|---|---|---|---|---|---|
| GWC | 59 | S15I S31_32A S32_34 S39 S40 S44 S45 malibu_town south_city1 sushant_lok1 | +0.07, +0.17 | 50.8% | 47.5% | 0.97 | 1.04 |
| RWC | 77 | < 2 neighbours - skipped | | | | | |
| S10A | 81 | < 2 neighbours - skipped | | | | | |
| S15I | 31 | GWC S31_32A S32_34 S39 S40 south_city1 | +0.03, +0.00 | 58.1% | 54.8% | 0.98 | 0.96 |
| S17 | 72 | S22 dlf_phase2 dlf_phase4 south_city1 | +0.24, -0.13 | 30.6% | 27.8% | 1.44 | 1.56 |
| S21 | 97 | S23 S23A | -0.16, +0.15 | 35.1% | 33.0% | 1.25 | 1.34 |
| S22 | 22 | S17 S23 S23A | +0.00, +0.31 | 40.9% | 40.9% | 1.09 | 1.17 |
| S23 | 68 | S21 S22 S23A | +0.45, +0.00 | 66.2% | 54.4% | 0.78 | 0.91 |
| S23A | 59 | S21 S22 S23 | +0.45, +0.31 | 64.4% | 37.3% | 0.76 | 1.12 |
| S27_28 | 51 | S42 S44 dlf_phase1 dlf_phase2 dlf_phase4 dlf_phase5 sushant_lok1 | +0.00, +0.53 | 62.7% | 76.5% | 0.82 | 0.72 |
| S31_32A | 52 | GWC S15I S32_34 S39 S40 S44 S45 south_city1 sushant_lok1 | +0.06, +0.00 | 46.2% | 48.1% | 1.02 | 1.01 |
| S32_34 | 6 | GWC S15I S31_32A S39 S40 S45 malibu_town south_city1 | +0.03, +0.17 | 0.0% | 0.0% | 2.18 | 2.24 |
| S39 | 62 | GWC S15I S31_32A S32_34 S40 S44 S45 malibu_town south_city1 | +0.06, +0.00 | 72.6% | 72.6% | 0.58 | 0.56 |
| S40 | 56 | GWC S15I S31_32A S32_34 S39 S44 S45 malibu_town south_city1 sushant_lok1 | +0.07, +0.17 | 80.4% | 78.6% | 0.43 | 0.44 |
| S42 | 42 | S27_28 dlf_phase1 dlf_phase4 dlf_phase5 sushant_lok1 | +0.00, +0.53 | 38.1% | 38.1% | 1.42 | 1.39 |
| S44 | 15 | GWC S27_28 S31_32A S39 S40 S45 dlf_phase4 south_city1 sushant_lok1 | +0.06, +0.00 | 60.0% | 60.0% | 0.00 | 0.06 |
| S45 | 97 | GWC S31_32A S32_34 S39 S40 S44 dlf_phase4 malibu_town south_city1 sushant_lok1 | +0.03, +0.00 | 35.1% | 35.1% | 1.38 | 1.36 |
| S55_56 | 33 | < 2 neighbours - skipped | | | | | |
| S9A | 58 | < 2 neighbours - skipped | | | | | |
| dlf_phase1 | 206 | S27_28 S42 dlf_phase2 dlf_phase3 dlf_phase4 dlf_phase5 sushant_lok1 | +0.04, +0.43 | 16.5% | 18.9% | 1.95 | 1.91 |
| dlf_phase2 | 140 | S17 S27_28 dlf_phase1 dlf_phase3 dlf_phase4 | +0.00, +0.43 | 17.1% | 15.0% | 2.34 | 2.41 |
| dlf_phase3 | 242 | dlf_phase1 dlf_phase2 | +0.01, +0.39 | 11.2% | 10.3% | 2.74 | 2.69 |
| dlf_phase4 | 111 | S17 S27_28 S42 S44 S45 dlf_phase1 dlf_phase2 dlf_phase5 south_city1 sushant_lok1 | +0.00, +0.48 | 29.7% | 27.9% | 1.83 | 1.97 |
| dlf_phase5 | 38 | S27_28 S42 S55_56 dlf_phase1 dlf_phase4 sushant_lok1 | +0.04, +0.48 | 26.3% | 28.9% | 1.48 | 1.43 |
| malibu_town | 102 | GWC RWC S32_34 S39 S40 S45 | +0.00, +0.00 | 24.5% | 24.5% | 2.28 | 2.28 |
| south_city1 | 143 | GWC S15I S17 S31_32A S32_34 S39 S40 S44 S45 dlf_phase4 sushant_lok1 | +0.08, +0.00 | 46.2% | 45.5% | 1.14 | 1.11 |
| sushant_lok1 | 275 | GWC S27_28 S31_32A S40 S42 S44 S45 dlf_phase1 dlf_phase4 dlf_phase5 south_city1 | +0.00, +0.38 | 29.5% | 31.3% | 1.82 | 1.69 |
