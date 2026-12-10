# ID 101 item 2 / ID 106 step 1: GMDA plot numbers as a second source (written by tools\gmda_numbers_id106.py)

Join: GMDA layer 34/31 plot centroid inside the site plot, one-to-one, area ratio 0.5-2 (site plots carry no GMDA objectid).

**Match test (checked areas, site real number vs GMDA real number): 17038 plots, exact 68.7% (11699).** Gate: >= 95% on >= 500 -> FAIL.

Mismatch patterns: off by 1-3 (neighbour plot / shifted row) 4666; different number 443; same digits, different letters/suffix 230

Test by area: sector_4_checked 1699/1723 (99%); sector_45_checked 947/1640 (58%); sector_10a_full 364/1482 (25%); sector_17_checked 896/1227 (73%); sector_43 771/1097 (70%); sector_9a_checked 781/1061 (74%); sector_31_32a 676/1000 (68%); sector_21_checked 880/953 (92%); sector_23a 792/912 (87%); sector_40 310/807 (38%); greenwood_city 510/760 (67%); sector_42_checked 488/745 (66%); sector_5 730/730 (100%); rosewood_city_full 234/719 (33%); sector_27_28_checked 580/715 (81%); sector_39 315/605 (52%); sector_15_i 371/507 (73%); sector_22_checked 275/275 (100%); sector_32_33_34_full 80/80 (100%)

Totals: site plots 80749, missing real number 31373 (placeholders 8529), one-to-one GMDA match 62394, GMDA has a real number 38111, would fill 826 (of which placeholders 598).

| area | slug | status | plots | missing | placeholders | GMDA would fill | of which placeholders |
|---|---|---|---|---|---|---|---|
| Palam Vihar | p1_palam_vihar_likely | draft | 5292 | 4552 | 0 | 0 | 0 |
| South City 2 | south_city_2 | unchecked | 1852 | 1486 | 0 | 1 | 0 |
| Anant Raj Estate | anant_raj_estate | unchecked | 1485 | 1485 | 0 | 0 | 0 |
| Sector 52 | sector_52 | unchecked | 2609 | 1338 | 248 | 45 | 43 |
| Sector 38 | sector_38 | unchecked | 1447 | 1298 | 1298 | 0 | 0 |
| Sushant Lok 3 | sushant_lok_3 | unchecked | 2155 | 1001 | 0 | 3 | 0 |
| Sectors 106 & 109 (Lic 199/2008) | p1_licence_199_of_2008_s106_s109 | draft | 841 | 841 | 0 | 0 | 0 |
| DLF Garden City | p1_dlf_garden_city | draft | 779 | 779 | 0 | 0 | 0 |
| Manesar M1A-M1C (Lic 66/2009) | p1_licence_66_of_2009_sm1a_sm1b_sm1c | draft | 773 | 773 | 0 | 0 | 0 |
| Saraswati Vihar | saraswati_vihar | unchecked | 1010 | 772 | 0 | 0 | 0 |
| Mayfield Garden | mayfield_garden_full | unchecked | 3217 | 747 | 54 | 11 | 10 |
| BPTP Amstoria | bptp_amstoria | unchecked | 679 | 679 | 0 | 0 | 0 |
| Vatika 2 | vatika_2 | unchecked | 1173 | 658 | 1 | 0 | 0 |
| Emaar Marbella | p1_emaar_marbella | draft | 640 | 640 | 0 | 0 | 0 |
| Astaire Garden | p1_astaire_garden | draft | 636 | 636 | 0 | 0 | 0 |
| Uppal Southend | uppal_southend | unchecked | 892 | 529 | 0 | 0 | 0 |
| Vatika 1 | vatika_1 | unchecked | 510 | 481 | 0 | 0 | 0 |
| Sector 4 | sector_4_checked | checked | 2191 | 464 | 464 | 0 | 0 |
| Esencia (Sector 67) | esencia_sector_67 | unchecked | 1004 | 461 | 0 | 215 | 0 |
| DLF Alameda | dlf_alameda | unchecked | 637 | 448 | 0 | 0 | 0 |
| Sector 21 | sector_21_checked | checked | 2199 | 419 | 418 | 6 | 6 |
| Vipul World | vipul_world | unchecked | 514 | 413 | 0 | 0 | 0 |
| Sector 45 | sector_45_checked | checked | 2444 | 394 | 303 | 64 | 64 |
| Vatika 5 | vatika_5 | unchecked | 495 | 364 | 1 | 0 | 0 |
| Sector 10A | sector_10a_full | checked | 2155 | 350 | 350 | 76 | 76 |
| Rosewood City | rosewood_city_full | checked | 1361 | 340 | 10 | 1 | 0 |
| Sector 71 (Lic 65/2009) | p1_licence_65_of_2009_s71 | draft | 599 | 332 | 0 | 0 | 0 |
| Sector 57 (GMDA plots, draft) | gmda_fill_sector_57 | gmda_draft | 537 | 315 | 37 | 0 | 0 |
| Sector 82 (GMDA plots, draft) | gmda_fill_sector_82 | gmda_draft | 314 | 314 | 0 | 0 | 0 |
| Sectors 81-85 (Lic 113/2008, near Vatika) | p1_licence_113_of_2008_and_71_of_2010_s81_s | draft | 301 | 301 | 0 | 0 | 0 |
| Pataudi Sector | p1_hsvp_sector_revd_demarcation_plan_of_res | draft | 1938 | 297 | 295 | 1 | 1 |
| Sector 31-32A | sector_31_32a | checked | 1359 | 285 | 285 | 19 | 19 |
| Sector 40 | sector_40 | checked | 1265 | 270 | 270 | 39 | 39 |
| Sector 9 | sector_9 | unchecked | 1419 | 268 | 265 | 26 | 26 |
| Sector 22 | sector_22_checked | checked | 1298 | 265 | 265 | 0 | 0 |
| Sector 17 | sector_17_checked | checked | 1528 | 256 | 251 | 25 | 25 |
| Emerald Floors | emerald_floors | unchecked | 755 | 254 | 0 | 0 | 0 |
| Sector 7 | sector_7 | unchecked | 1545 | 254 | 249 | 42 | 41 |
| Sector 15 Part II | sector_15_ii | unchecked | 1061 | 238 | 214 | 17 | 17 |
| Sector 43 | sector_43 | checked | 1390 | 234 | 212 | 22 | 22 |
| Sector 9A | sector_9a_checked | checked | 1334 | 231 | 226 | 14 | 14 |
| Oyster Greens (Sector 102A, DDJAY) | oyster_greens_102a | unchecked | 281 | 228 | 0 | 0 | 0 |
| Sector 27 & 28 | sector_27_28_checked | checked | 959 | 221 | 221 | 18 | 18 |
| Sector 29 | sector_29 | unchecked | 219 | 219 | 0 | 0 | 0 |
| Sector 39 | sector_39 | checked | 1013 | 211 | 209 | 23 | 22 |
| Sector 10 | sector_10 | unchecked | 1053 | 207 | 166 | 14 | 13 |
| Sector 49 (GMDA plots, draft) | gmda_fill_sector_49 | gmda_draft | 194 | 192 | 0 | 0 | 0 |
| Sector 14 | sector_14 | unchecked | 1068 | 188 | 188 | 5 | 5 |
| Sector 23A | sector_23a | checked | 1107 | 184 | 184 | 5 | 5 |
| Sector 5 | sector_5 | checked | 910 | 178 | 178 | 0 | 0 |
| Sushant Lok 2 | sushant_lok_2 | unchecked | 2477 | 168 | 168 | 11 | 11 |
| Sector 3 (Pockets A-H) | p1_hsvp_sector_3_part_layout_cum_dem_plan_o | draft | 167 | 167 | 0 | 0 | 0 |
| JMS Premier Floors (Sector 95, DDJAY) | jms_ddjay_95 | unchecked | 260 | 156 | 0 | 0 | 0 |
| Sector 47 | sector_47 | unchecked | 1084 | 155 | 144 | 55 | 55 |
| Sector 51 | sector_51 | unchecked | 791 | 149 | 144 | 34 | 33 |
| Suncity | suncity | unchecked | 896 | 139 | 0 | 0 | 0 |
| Sector 42 | sector_42_checked | checked | 909 | 139 | 139 | 11 | 11 |
| The Pearl (Sector 95, DDJAY) | pearl_95 | unchecked | 178 | 136 | 0 | 0 | 0 |
| Vatika 4 | vatika_4 | unchecked | 180 | 115 | 0 | 0 | 0 |
| Sector 15 Part I | sector_15_i | checked | 641 | 111 | 111 | 13 | 13 |
| Sector 47 (GMDA plots, draft) | gmda_fill_sector_47 | gmda_draft | 99 | 98 | 5 | 0 | 0 |
| Sector 6 | p1_hsvp_sector_6_demarcation_plan_of_sector | draft | 335 | 91 | 90 | 2 | 2 |
| Vatika 3 | vatika_3 | unchecked | 83 | 83 | 0 | 0 | 0 |
| Sector 52 HSVP (GMDA draft) | gmda_sector_52_hsvp | gmda_draft | 462 | 82 | 82 | 0 | 0 |
| ROF Insignia Park (Sector 93, DDJAY) | rof_insignia_93 | unchecked | 129 | 77 | 0 | 0 | 0 |
| Udyog Vihar | udyog_vihar | unchecked | 451 | 74 | 74 | 0 | 0 |
| Sector 12A | sector_12a | unchecked | 394 | 67 | 67 | 2 | 2 |
| Sector 50 (HSVP) | p1_hsvp_sector_50_layout_cum_demarcation_pl | draft | 174 | 66 | 66 | 0 | 0 |
| Sector 57 Part I (Blocks A-C) | p1_hsvp_sector_57_part_rev_dem_plan_of_bloc | draft | 117 | 64 | 29 | 0 | 0 |
| Sector 57 Part II | p1_hsvp_sector_57_revised_layout_demar_plan | draft | 83 | 53 | 37 | 0 | 0 |
| Sector 73 (Lic 88/2010) | p1_licence_88_of_2010_s73 | draft | 50 | 50 | 0 | 0 | 0 |
| Sector 3 HSVP (GMDA draft) | gmda_sector_3_hsvp | gmda_draft | 192 | 49 | 49 | 0 | 0 |
| Sector 33 (HSVP) | p1_hsvp_sector_33_layout_plan_of_sector_33 | draft | 46 | 46 | 0 | 0 | 0 |
| Avenue City (Sector 92, DDJAY) | avenue_city_92 | unchecked | 60 | 45 | 0 | 0 | 0 |
| Sector 81 (GMDA plots, draft) | gmda_fill_sector_81 | gmda_draft | 41 | 41 | 0 | 0 | 0 |
| Flora Avenue (Sector 88A, DDJAY) | flora_avenue_88a | unchecked | 137 | 39 | 0 | 0 | 0 |
| Sector 38 (GMDA plots, draft) | gmda_fill_sector_38 | gmda_draft | 37 | 37 | 37 | 0 | 0 |
| Ardee City, Sector 52 (likely) | p1_licence_1_9_of_1997_s52_likely_ardee_cit | draft | 34 | 34 | 0 | 0 | 0 |
| Sector 10A (GMDA plots, draft) | gmda_fill_sector_10a | gmda_draft | 51 | 32 | 32 | 0 | 0 |
| Sector 52 (GMDA plots, draft) | gmda_fill_sector_52 | gmda_draft | 45 | 32 | 24 | 0 | 0 |
| Sector 43 HSVP (GMDA draft) | gmda_sector_43_hsvp | gmda_draft | 52 | 31 | 31 | 0 | 0 |
| Sector 46 (GMDA plots, draft) | gmda_fill_sector_46 | gmda_draft | 36 | 31 | 31 | 0 | 0 |
| Sector 2 (Pockets A-J) | p1_hsvp_sector_2_demarcation_plan_of_sector | draft | 80 | 30 | 30 | 0 | 0 |
| Sector 55-56 | sector_55_56_full | unchecked | 82 | 28 | 28 | 0 | 0 |
| Sector 45 (GMDA plots, draft) | gmda_fill_sector_45 | gmda_draft | 58 | 28 | 21 | 0 | 0 |
| Other HSVP pocket | p1_hsvp_sector | draft | 28 | 23 | 0 | 0 | 0 |
| Sector 7 (GMDA plots, draft) | gmda_fill_sector_7 | gmda_draft | 27 | 22 | 20 | 0 | 0 |
| Sector 6 HSVP part 1 (GMDA draft) | gmda_sector_6_hsvp_part_1 | gmda_draft | 70 | 20 | 20 | 0 | 0 |
| Sector 38 HSVP (GMDA draft) | gmda_sector_38_hsvp | gmda_draft | 18 | 18 | 18 | 0 | 0 |
| Sector 50 (GMDA plots, draft) | gmda_fill_sector_50 | gmda_draft | 91 | 18 | 0 | 0 | 0 |
| Sector 51 (GMDA plots, draft) | gmda_fill_sector_51 | gmda_draft | 59 | 18 | 12 | 0 | 0 |
| Sector 47 (HSVP layout) | p1_hsvp_sector_47_layout_plan_of_sector_47 | draft | 74 | 16 | 16 | 3 | 3 |
| Pace City 2 | pace_city_2_full | unchecked | 662 | 14 | 14 | 1 | 1 |
| Sector 40 (GMDA plots, draft) | gmda_fill_sector_40 | gmda_draft | 35 | 14 | 14 | 0 | 0 |
| Sector 2 (HUDA pocket) | p1_hsvp_sector_2_layout_pln_of_vac_poc_acq_ | draft | 54 | 13 | 13 | 0 | 0 |
| Sector 24 (GMDA plots, draft) | gmda_fill_sector_24 | gmda_draft | 33 | 13 | 0 | 0 | 0 |
| Sector 43 (GMDA plots, draft) | gmda_fill_sector_43 | gmda_draft | 50 | 13 | 13 | 0 | 0 |
| Sector 47 (HSVP demarcation) | p1_hsvp_sector_47_demarcation_plan_of_secto | draft | 34 | 12 | 8 | 0 | 0 |
| Sector 13 (part) | p1_hsvp_sector_13_dem_plan_of_sec_12a_6_and | draft | 77 | 10 | 10 | 1 | 1 |
| Sector 48 (GMDA plots, draft) | gmda_fill_sector_48 | gmda_draft | 9 | 9 | 0 | 0 | 0 |
| Sector 1 (Pocket B) | p1_hsvp_sector_1_layout_of_vacant_pocket_ac | draft | 56 | 8 | 7 | 0 | 0 |
| Sector 43 HSVP part rev plan (GMDA draft) | gmda_sector_43_hsvp_b | gmda_draft | 31 | 8 | 8 | 0 | 0 |
| Sector 31 (GMDA plots, draft) | gmda_fill_sector_31 | gmda_draft | 11 | 7 | 7 | 0 | 0 |
| Sectors 58-63A (Lic 107/2010) | p1_licence_107_of_2010_s58_s59_s60_s61_s63a | draft | 6 | 6 | 0 | 0 | 0 |
| Sector 39 (GMDA plots, draft) | gmda_fill_sector_39 | gmda_draft | 14 | 6 | 6 | 0 | 0 |
| Sector 7 Extension | sector_7_ext | unchecked | 7 | 5 | 0 | 0 | 0 |
| Sector 51 HSVP part 1 (GMDA draft) | gmda_sector_51_hsvp_part_1 | gmda_draft | 31 | 5 | 5 | 0 | 0 |
| Sector 14 HSVP (GMDA draft) | gmda_sector_14_hsvp | gmda_draft | 17 | 5 | 5 | 0 | 0 |
| Sector 25A (GMDA plots, draft) | gmda_fill_sector_25a | gmda_draft | 44 | 5 | 0 | 0 | 0 |
| Sector 56 (GMDA plots, draft) | gmda_fill_sector_56 | gmda_draft | 9 | 5 | 3 | 0 | 0 |
| Sectors 42 & 54 (Lic 8-18/2000) | p1_licence_8_to_18_of_2000_s42_s54 | draft | 315 | 4 | 0 | 0 | 0 |
| Sector 17 (GMDA plots, draft) | gmda_fill_sector_17 | gmda_draft | 5 | 4 | 4 | 0 | 0 |
| Sector 9 (GMDA plots, draft) | gmda_fill_sector_9 | gmda_draft | 12 | 4 | 4 | 0 | 0 |
| Sector 6 HSVP part 2 (GMDA draft) | gmda_sector_6_hsvp_part_2 | gmda_draft | 22 | 3 | 3 | 0 | 0 |
| Sector 21 (GMDA plots, draft) | gmda_fill_sector_21 | gmda_draft | 15 | 3 | 3 | 0 | 0 |
| Sector 6 (GMDA plots, draft) | gmda_fill_sector_6 | gmda_draft | 7 | 3 | 3 | 0 | 0 |
| Sector 73 (GMDA plots, draft) | gmda_fill_sector_73 | gmda_draft | 3 | 3 | 0 | 0 | 0 |
| Nirvana Country | nirvana_country_full | unchecked | 1508 | 2 | 0 | 1 | 0 |
| Sector 49 (HSVP) | p1_hsvp_sector_49_part_revised_layotcum_dem | draft | 2 | 2 | 0 | 0 | 0 |
| Sector 14 (GMDA plots, draft) | gmda_fill_sector_14 | gmda_draft | 5 | 2 | 2 | 0 | 0 |
| Sector 41 (GMDA plots, draft) | gmda_fill_sector_41 | gmda_draft | 8 | 2 | 2 | 0 | 0 |
| Sector 54 (GMDA plots, draft) | gmda_fill_sector_54 | gmda_draft | 2 | 2 | 0 | 0 | 0 |
| Greenwood City | greenwood_city | checked | 821 | 1 | 1 | 0 | 0 |
| Eden Estate | p1_eden_estate | draft | 1 | 1 | 0 | 0 | 0 |
| Sector 10 HSVP (GMDA draft) | gmda_sector_10_hsvp | gmda_draft | 14 | 1 | 1 | 0 | 0 |
| Sector M1A (GMDA plots, draft) | gmda_fill_sector_m1a | gmda_draft | 1 | 1 | 0 | 0 | 0 |
| Sector 1 (GMDA plots, draft) | gmda_fill_sector_1 | gmda_draft | 1 | 1 | 0 | 0 | 0 |
| Sector 13 (GMDA plots, draft) | gmda_fill_sector_13 | gmda_draft | 1 | 1 | 1 | 0 | 0 |
| Sector 15 (GMDA plots, draft) | gmda_fill_sector_15 | gmda_draft | 1 | 1 | 1 | 0 | 0 |
| Sector 16 (GMDA plots, draft) | gmda_fill_sector_16 | gmda_draft | 1 | 1 | 0 | 0 | 0 |
| Sector 23 (GMDA plots, draft) | gmda_fill_sector_23 | gmda_draft | 3 | 1 | 1 | 0 | 0 |
| Sector 23A (GMDA plots, draft) | gmda_fill_sector_23a | gmda_draft | 1 | 1 | 1 | 0 | 0 |
| Sector 27 (GMDA plots, draft) | gmda_fill_sector_27 | gmda_draft | 7 | 1 | 1 | 0 | 0 |
| Sector 44 (GMDA plots, draft) | gmda_fill_sector_44 | gmda_draft | 4 | 1 | 1 | 0 | 0 |
| Sector 62 (GMDA plots, draft) | gmda_fill_sector_62 | gmda_draft | 2 | 1 | 0 | 0 | 0 |
