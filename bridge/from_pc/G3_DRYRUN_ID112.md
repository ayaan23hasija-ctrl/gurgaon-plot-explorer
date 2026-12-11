# ID 112 step 2 - G3 DRY RUN (report only; nothing on the site changed)

Model: r11_r18_e40_red2_mv1_g15 (best promoted; r13 has no verdict yet). Red head score = mean logit over 8 dihedral TTA, CPU. Threshold = step 1 pooled choice: logit >= +1.1 (p >= 0.75) -> red.
Blocks: site field 'b' (GMDA drafts without 'b': touching groups at 0.6 m, named auto-C*). Start = the block as it is on the live site now.
Excluded: rough-fill slugs (ID 108) and outline-only slugs, checked plots (chk=1), single-plot blocks, blocks > 250 m, blocks on blank imagery.
Expected quality: on gold colonies this head gave 72.0% block agreement pooled (all-ok baseline 65.7%), bad caught 38.4%, good passed 89.5% (G1_LEARNED.md). On drafts the share of truly bad blocks is unknown, so 'red' here = likely > 2 m off, not proven.

| slug | status | blocks | red blocks | plots in blocks | red plots | skipped |
|---|---|---|---|---|---|---|
| mayfield_garden_full | unchecked | 227 | 76 | 3,157 | 1,071 | single_plot_block 16, block_too_big_gt250m 1 |
| sushant_lok_2 | unchecked | 171 | 42 | 2,477 | 524 | - |
| sushant_lok_3 | unchecked | 187 | 92 | 2,025 | 932 | single_plot_block 130 |
| south_city_2 | unchecked | 192 | 135 | 1,706 | 1,251 | single_plot_block 146 |
| sector_7 | unchecked | 77 | 4 | 1,545 | 64 | - |
| nirvana_country_full | unchecked | 94 | 23 | 1,377 | 224 | block_too_big_gt250m 1, single_plot_block 5 |
| anant_raj_estate | unchecked | 114 | 71 | 1,481 | 894 | single_plot_block 4 |
| sector_38 | unchecked | 84 | 18 | 1,447 | 241 | - |
| sector_9 | unchecked | 62 | 0 | 1,418 | 0 | single_plot_block 1 |
| vatika_2 | unchecked | 100 | 87 | 1,147 | 1,060 | single_plot_block 26 |
| sector_47 | unchecked | 51 | 2 | 1,083 | 48 | single_plot_block 1 |
| sector_14 | unchecked | 50 | 3 | 1,064 | 64 | block_too_big_gt250m 1 |
| sector_15_ii | unchecked | 67 | 14 | 1,043 | 183 | block_too_big_gt250m 1, single_plot_block 1 |
| sector_10 | unchecked | 44 | 1 | 1,017 | 4 | block_too_big_gt250m 1, single_plot_block 2 |
| saraswati_vihar | unchecked | 73 | 39 | 920 | 450 | single_plot_block 90 |
| esencia_sector_67 | unchecked | 86 | 16 | 896 | 191 | single_plot_block 89, blank_imagery 7 |
| suncity | unchecked | 49 | 48 | 895 | 870 | single_plot_block 1 |
| uppal_southend | unchecked | 91 | 75 | 782 | 624 | block_too_big_gt250m 1, single_plot_block 57 |
| sector_51 | unchecked | 65 | 16 | 784 | 231 | single_plot_block 7 |
| emerald_floors | unchecked | 68 | 38 | 755 | 474 | - |
| bptp_amstoria | unchecked | 71 | 50 | 674 | 463 | single_plot_block 5 |
| pace_city_2_full | unchecked | 44 | 21 | 649 | 266 | block_too_big_gt250m 1 |
| dlf_alameda | unchecked | 41 | 23 | 636 | 364 | single_plot_block 1 |
| vipul_world | unchecked | 43 | 17 | 514 | 189 | - |
| vatika_1 | unchecked | 24 | 9 | 510 | 267 | - |
| vatika_5 | unchecked | 2 | 2 | 4 | 4 | single_plot_block 491 |
| udyog_vihar | unchecked | 31 | 28 | 355 | 305 | block_too_big_gt250m 2, single_plot_block 1 |
| sector_12a | unchecked | 24 | 7 | 333 | 67 | block_too_big_gt250m 1, single_plot_block 1 |
| oyster_greens_102a | unchecked | 19 | 8 | 280 | 78 | single_plot_block 1 |
| jms_ddjay_95 | unchecked | 17 | 13 | 244 | 216 | single_plot_block 16 |
| sector_29 | unchecked | 0 | 0 | 0 | 0 | single_plot_block 219 |
| vatika_4 | unchecked | 27 | 22 | 173 | 150 | single_plot_block 7 |
| pearl_95 | unchecked | 8 | 6 | 173 | 127 | single_plot_block 5 |
| pace_city_1_full | unchecked | 10 | 10 | 157 | 157 | single_plot_block 2 |
| flora_avenue_88a | unchecked | 15 | 7 | 135 | 66 | single_plot_block 2 |
| rof_insignia_93 | unchecked | 19 | 13 | 124 | 76 | single_plot_block 5 |
| sector_34 | unchecked | 10 | 9 | 83 | 81 | - |
| vatika_3 | unchecked | 8 | 2 | 83 | 14 | - |
| avenue_city_92 | unchecked | 5 | 2 | 56 | 30 | single_plot_block 4 |
| sector_7_ext | unchecked | 2 | 0 | 6 | 0 | single_plot_block 1 |
| p1_palam_vihar_likely | draft | 466 | 118 | 5,289 | 1,263 | single_plot_block 3 |
| p1_hsvp_sector_revd_demarcation_plan_of_res | draft | 0 | 0 | 0 | 0 | blank_imagery 132 |
| p1_licence_199_of_2008_s106_s109 | draft | 109 | 68 | 838 | 560 | single_plot_block 3 |
| p1_dlf_garden_city | draft | 0 | 0 | 0 | 0 | block_too_big_gt250m 4 |
| p1_licence_66_of_2011_s70 | draft | 88 | 54 | 778 | 389 | - |
| p1_licence_66_of_2009_sm1a_sm1b_sm1c | draft | 0 | 0 | 0 | 0 | blank_imagery 76 |
| p1_licence_95_of_2011_s99 | draft | 85 | 41 | 770 | 408 | single_plot_block 2 |
| p1_emaar_marbella | draft | 58 | 38 | 640 | 404 | - |
| p1_astaire_garden | draft | 48 | 23 | 633 | 334 | single_plot_block 3 |
| p1_licence_65_of_2009_s71 | draft | 53 | 39 | 598 | 422 | single_plot_block 1 |
| p1_licence_199_of_2005_s33_s48 | draft | 58 | 46 | 574 | 431 | - |
| p1_hsvp_sector_6_demarcation_plan_of_sector | draft | 28 | 19 | 335 | 203 | - |
| p1_licence_8_to_18_of_2000_s42_s54 | draft | 27 | 24 | 315 | 290 | bad_geom 1 |
| p1_licence_113_of_2008_and_71_of_2010_s81_s | draft | 39 | 35 | 286 | 261 | single_plot_block 15 |
| p1_hsvp_sector_50_layout_cum_demarcation_pl | draft | 28 | 12 | 174 | 94 | - |
| p1_hsvp_sector_3_part_layout_cum_dem_plan_o | draft | 18 | 5 | 167 | 54 | - |
| p1_hsvp_sector_57_part_rev_dem_plan_of_bloc | draft | 16 | 6 | 84 | 52 | single_plot_block 33 |
| p1_hsvp_sector_57_revised_layout_demar_plan | draft | 13 | 6 | 31 | 13 | single_plot_block 52 |
| p1_hsvp_sector_2_demarcation_plan_of_sector | draft | 13 | 3 | 79 | 15 | single_plot_block 1 |
| p1_hsvp_sector_13_dem_plan_of_sec_12a_6_and | draft | 7 | 3 | 77 | 50 | - |
| p1_hsvp_sector_47_layout_plan_of_sector_47 | draft | 9 | 1 | 65 | 8 | single_plot_block 9 |
| p1_hsvp_sector_1_layout_of_vacant_pocket_ac | draft | 4 | 1 | 55 | 14 | single_plot_block 1 |
| p1_hsvp_sector_2_layout_pln_of_vac_poc_acq_ | draft | 8 | 1 | 54 | 6 | - |
| p1_licence_88_of_2010_s73 | draft | 5 | 2 | 42 | 23 | single_plot_block 8 |
| p1_hsvp_sector_33_layout_plan_of_sector_33 | draft | 6 | 3 | 46 | 23 | - |
| p1_licence_18_of_2010_s67_s67a | draft | 5 | 2 | 32 | 12 | single_plot_block 9 |
| p1_hsvp_sector_47_demarcation_plan_of_secto | draft | 7 | 6 | 34 | 31 | - |
| p1_licence_1_9_of_1997_s52_likely_ardee_cit | draft | 5 | 3 | 21 | 10 | single_plot_block 13 |
| p1_emerald_hills | draft | 4 | 1 | 23 | 5 | single_plot_block 7 |
| p1_hsvp_sector | draft | 5 | 4 | 26 | 14 | single_plot_block 2 |
| p1_licence_74_of_2010_s45_s46 | draft | 1 | 0 | 3 | 0 | single_plot_block 4 |
| p1_licence_107_of_2010_s58_s59_s60_s61_s63a | draft | 0 | 0 | 0 | 0 | single_plot_block 6 |
| p1_hsvp_sector_49_part_revised_layotcum_dem | draft | 1 | 1 | 2 | 2 | - |
| p1_eden_estate | draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| p1_hsvp_sector_34_dem_plan_electronic_hardw | draft | 0 | 0 | 0 | 0 | bad_geom 1 |
| p1_hsvp_sector_18_lay_dem_plan_of_ind_area_ | draft | 0 | 0 | 0 | 0 | - |
| p1_hsvp_sector_19_lay_dem_plan_of_ind_area_ | draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_57 | gmda_draft | 42 | 30 | 498 | 399 | single_plot_block 39 |
| gmda_sector_52_hsvp | gmda_draft | 24 | 24 | 462 | 462 | - |
| gmda_fill_sector_82 | gmda_draft | 58 | 53 | 283 | 262 | single_plot_block 31 |
| gmda_sector_30_hsvp | gmda_draft | 9 | 9 | 236 | 236 | - |
| gmda_fill_sector_49 | gmda_draft | 33 | 15 | 162 | 84 | single_plot_block 32 |
| gmda_sector_3_hsvp | gmda_draft | 8 | 6 | 192 | 141 | - |
| gmda_fill_sector_47 | gmda_draft | 14 | 2 | 82 | 11 | single_plot_block 17 |
| gmda_fill_sector_50 | gmda_draft | 14 | 5 | 72 | 53 | single_plot_block 19 |
| gmda_sector_41_hsvp | gmda_draft | 4 | 3 | 70 | 43 | single_plot_block 1 |
| gmda_sector_6_hsvp_part_1 | gmda_draft | 5 | 3 | 70 | 54 | - |
| gmda_fill_sector_51 | gmda_draft | 7 | 1 | 21 | 2 | single_plot_block 13, block_too_big_gt250m 2 |
| gmda_fill_sector_45 | gmda_draft | 15 | 6 | 54 | 34 | single_plot_block 4 |
| gmda_sector_43_hsvp | gmda_draft | 3 | 3 | 52 | 52 | - |
| gmda_fill_sector_10a | gmda_draft | 13 | 2 | 41 | 4 | single_plot_block 10 |
| gmda_fill_sector_43 | gmda_draft | 9 | 3 | 26 | 14 | single_plot_block 4, block_too_big_gt250m 1 |
| gmda_fill_sector_52 | gmda_draft | 10 | 3 | 22 | 7 | single_plot_block 23 |
| gmda_fill_sector_25a | gmda_draft | 16 | 15 | 36 | 34 | single_plot_block 8 |
| gmda_fill_sector_81 | gmda_draft | 4 | 4 | 41 | 41 | - |
| gmda_fill_sector_38 | gmda_draft | 13 | 12 | 27 | 25 | single_plot_block 10 |
| gmda_fill_sector_40 | gmda_draft | 6 | 6 | 27 | 27 | bad_geom 1, single_plot_block 8 |
| gmda_fill_sector_46 | gmda_draft | 13 | 11 | 28 | 24 | single_plot_block 8 |
| gmda_fill_sector_25 | gmda_draft | 4 | 4 | 28 | 28 | single_plot_block 7 |
| gmda_fill_sector_24 | gmda_draft | 8 | 4 | 25 | 17 | single_plot_block 8 |
| gmda_sector_51_hsvp_part_1 | gmda_draft | 5 | 2 | 26 | 19 | single_plot_block 5 |
| gmda_sector_43_hsvp_b | gmda_draft | 2 | 2 | 31 | 31 | - |
| gmda_fill_sector_7 | gmda_draft | 9 | 3 | 18 | 6 | single_plot_block 9 |
| gmda_sector_6_hsvp_part_2 | gmda_draft | 3 | 2 | 22 | 15 | - |
| gmda_sector_38_hsvp | gmda_draft | 1 | 1 | 17 | 17 | single_plot_block 1 |
| gmda_sector_14_hsvp | gmda_draft | 2 | 2 | 17 | 17 | - |
| gmda_fill_sector_21 | gmda_draft | 2 | 0 | 11 | 0 | single_plot_block 4 |
| gmda_sector_10_hsvp | gmda_draft | 2 | 1 | 13 | 6 | single_plot_block 1 |
| gmda_fill_sector_39 | gmda_draft | 3 | 0 | 6 | 0 | single_plot_block 8 |
| gmda_fill_sector_9 | gmda_draft | 4 | 3 | 8 | 6 | single_plot_block 4 |
| gmda_sector_51_hsvp_part_2 | gmda_draft | 3 | 0 | 9 | 0 | single_plot_block 2 |
| gmda_fill_sector_31 | gmda_draft | 4 | 3 | 11 | 8 | - |
| gmda_sector_51_hsvp_part_3 | gmda_draft | 1 | 0 | 10 | 0 | - |
| gmda_fill_sector_28 | gmda_draft | 3 | 1 | 6 | 2 | single_plot_block 3 |
| gmda_fill_sector_33 | gmda_draft | 1 | 1 | 9 | 9 | - |
| gmda_fill_sector_48 | gmda_draft | 3 | 0 | 6 | 0 | single_plot_block 3 |
| gmda_fill_sector_56 | gmda_draft | 2 | 1 | 6 | 4 | single_plot_block 3 |
| gmda_fill_sector_41 | gmda_draft | 2 | 2 | 6 | 6 | single_plot_block 2 |
| gmda_fill_sector_27 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 2, block_too_big_gt250m 1 |
| gmda_fill_sector_37 | gmda_draft | 2 | 1 | 4 | 2 | single_plot_block 3 |
| gmda_fill_sector_6 | gmda_draft | 1 | 1 | 3 | 3 | single_plot_block 4 |
| gmda_fill_sector_10 | gmda_draft | 1 | 0 | 2 | 0 | single_plot_block 4 |
| gmda_fill_sector_99 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 5 |
| gmda_fill_sector_14 | gmda_draft | 2 | 1 | 4 | 2 | single_plot_block 1 |
| gmda_fill_sector_17 | gmda_draft | 2 | 0 | 4 | 0 | single_plot_block 1 |
| gmda_fill_sector_53 | gmda_draft | 2 | 1 | 5 | 2 | - |
| gmda_fill_sector_9a | gmda_draft | 1 | 0 | 2 | 0 | single_plot_block 3 |
| gmda_fill_sector_44 | gmda_draft | 1 | 1 | 3 | 3 | single_plot_block 1 |
| gmda_fill_sector_23 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 3 |
| gmda_fill_sector_65 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 3 |
| gmda_fill_sector_73 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 3 |
| gmda_fill_sector_54 | gmda_draft | 1 | 1 | 2 | 2 | - |
| gmda_fill_sector_62 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 2 |
| gmda_fill_sector_67a | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 2 |
| gmda_fill_sector_m1a | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_1 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_13 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_15 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_16 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_23a | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_26 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_42 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_67 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_69 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_72 | gmda_draft | 0 | 0 | 0 | 0 | single_plot_block 1 |
| gmda_fill_sector_102 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_106 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_109 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_102a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_85 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_83 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_91 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_82a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_92 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_81a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_m1b | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_m1c | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_11 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_11a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_12a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_18 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_2 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_20 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_22 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_29 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_3 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_30 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_32 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_34 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_36 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_3a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_4 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_5 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_52a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_55 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_58 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_59 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_61 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_64 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_66 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_70 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_70a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_71 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_72a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_fill_sector_9b | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_76 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_78 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_82a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_83 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_84 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_86 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_88a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_88b | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_91 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_92 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_95 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_95a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_99 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_99a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_102 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_103 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_104 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_105 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_110 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_110a | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_111 | gmda_draft | 0 | 0 | 0 | 0 | - |
| gmda_outlines_sector_m1a | gmda_draft | 0 | 0 | 0 | 0 | - |

| status | slugs | blocks | red blocks | plots | red plots |
|---|---|---|---|---|---|
| unchecked | 40 | 2,372 | 1,049 | 32,208 | 12,320 |
| draft | 37 | 1,214 | 565 | 12,071 | 5,391 |
| gmda_draft | 130 | 397 | 254 | 2,816 | 2,214 |
| TOTAL | 207 | 3,983 | 1,868 | 47,095 | 19,925 |

G3 dry run: 1,868 red of 3,983 blocks (19,925 of 47,095 plots). Minutes run: 4.
