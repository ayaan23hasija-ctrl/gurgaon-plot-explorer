# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)

## 2026-12-05 12:39 - ID 69 done: overlapping plots resolved, no plot on the site carries overlap=1 (pushed, commit cf57319)
- **Push works now.** The push went through (d17ff06..cf57319), so the GitHub sign-in is in place. All earlier local commits (ID 63-68) are live too. The NEEDS YOU item about GitHub sign-in is cleared.
- **Rule** (tools\resolve_overlaps.py): a pair is two plots from different areas that overlap by more than 20% of the smaller plot. The owner is decided in this order: (1) a checked colony always wins: site *_checked files plus local references for DLF 1-5, SL I, SC I, Malibu, S23, S46 and S57. (2) The area whose boundaries.json boundary contains the overlap wins. (3) The brochure version wins, and covered colonies count as brochure-built. (4) A covered colony wins over a pass-1 draft. (5) A green plot wins over a red one. (6) If still tied, the bigger draft wins.
- **Result:** 21,276 pairs found; 13,853 duplicates removed from the losing area. Reasons: 5,822 boundary, 4,333 checked colony, 1,579 brochure, 1,050 covered over draft, 1,067 green over red, 2 bigger colony. Log: coverage\OVERLAP_RESOLVED.csv (copy in bridge\from_pc). No checked colony was touched.
  - Biggest removals: S57 Part II -2,593 (kept in checked Sector 57); Sector 51 -2,282 (kept in Mayfield, inside its licence boundary); S81-85 113/2008 -1,393 (kept in Vatika 2/4); Nirvana -1,181 (kept in Mayfield/Rosewood); Ardee 1-9/1997 -1,155 (kept in Sector 52); S47 HSVP layout -1,049 (kept in Sector 47); S57 Part I A-C -854; Lic 74/2010 -825 (kept in Greenwood/S45); Mayfield -715; Uppal -419; Vatika 4 -405; Greenwood -376.
  - Several drafts are now almost empty: S57 Part II 83 plots, Sector 49 2, Lic 74/2010 7, Ardee 34. They were mostly copies of covered or checked colonies.
- **Left alone:** 1,874 pairs between two covered (unchecked) colonies where no boundary or brochure decides and both plots are red. Neither copy is deleted, and they carry no ov flag. "ov left" = 0 across all site files.
- **To undo:** git revert cf57319 in site_repo. publish_site.py now skips plots listed in OVERLAP_RESOLVED.csv and runs the resolver after every publish. When the Mac versions of its 6 colonies arrive, the resolver runs again after they are published.
- ID 53 training is still running (v10_loop PID 18040).

## 2026-12-05 12:21 - ID 60 brochure: Palam Vihar (likely) (5308 plots; orionrealtors palam-vihar-map.pdf (https://www.orionrealtors.com/img/LICENSED%20COLONIES/palam-vihar-map.pdf))
- Registration: residual 4.4 m after the global fit (ncc 0.555, ECC 0.687); block shifts to the brochure, median 3.0 m; typed 2290/5292, unclear 3002.
- vs GMDA: +16 added from the brochure (no numbers yet), -0 removed (removed_plots layer), 95 school/commercial/green sites; overlap 702; red 5083.
- Types (GMDA-typed / legend count): Type II (8.5x17.0 m) 652/1348, Type IV (14.5x30.0 m) 504/718, Type III (12.0x25.0 m) 414/785, Type II(b) (10.25x22.0 m) 335/710, Type I (5.0x11.0 m) 193/1071, Type II(c) (10.25x22.5 m) 76/141, Type II(i) (9.0x22.675 m) 63/24, Type II(k) (10.0x18.0 m) 19/26, Type V (16.75x40.0 m) 11/149, Type III(c) (9.0x25.0 m) 10/20, Type II(f) (7.53x17.0 m) 4/12, Type VII (20.0x50.0 m) 3/3, Type III(a) (9.5x25.0 m) 3/20, Type II(e) (10.25x21.0 m) 1/18, Type II(m) (10.48x24.5 m) 1/5, Type II(g) (10.48x17.0 m) 1/13. Check FAIL(brochure fit weak, kept red). Numbers still from GMDA (no OCR on the PC).
NEEDS YOU: approve GitHub sign-in on the PC once (account ayaan23hasija-ctrl) so the PC can push. Open PowerShell and run: C:\plan2map_gpu\tools\mingit\cmd\git.exe -C C:\plan2map_gpu\site_repo push  and sign in in the browser window. 5 commits (ID 63-68) are waiting locally and go up with that push.
## 2026-12-05 12:35 - ID 64-68 done locally; the push is still blocked; Palam Vihar brochure pass running
- **Push:** still fails with "Cannot prompt because user interactivity has been disabled". Everything below is committed in site_repo and goes up with the first push. Commits: classic index.html (1110861), re-publish with all layers (5f9f530), boundaries (9d45418), plus the two from ID 63.
- **ID 65/68 index.html:** copied the latest site_fix\index.html (12:01). The portal design is safe as v2.html, which is identical to the old index.html.
- **ID 68 layers:** tools\publish_site.py now keeps every layer except removed_plots. Brochure school/commercial/green become layer "sites" with category school, commercial or park, so the site colours them. I re-published the 31 PC colonies (24,289 plots), and the 4 brochure colonies now carry 129 sites. from_mac\ready_web does not exist yet, so there were no Mac packs to publish.
- **ID 66 downloads:** all 12 Orion PDFs downloaded to coverage\brochures_orion (DOWNLOAD_LOG.txt has sizes) and rendered to JPG in coverage\id60_work.
  - The Palam Vihar map is a good colour plan: 26 plot types, legend total 5,346 vs GMDA 5,292.
  - Its brochure pass is running detached: cov_id60.py --only palam_vihar, PID 19244, log bridge_logs\cov_id60.log. The config backup is id60_config_backup_id66.json.
  - S52/Ardee, S33/48, S34 and the other Orion maps come next; they need legend boxes set up first.
- **ID 67 boundaries:** site_repo\boundaries.json has 18 areas. Each boundary is the union of GMDA licence parcels (OneMap layer 1, 978 parcels, saved as coverage\gmda_layer1_licences.geojson). Each parcel belongs to one area only, and covered colonies take priority over drafts.
  - Areas with a boundary: Greenwood, Mayfield, Rosewood, Suncity, Vatika 2, Palam Vihar, and the licence groups 199/2008, 18/2010, DLF Garden City, 66/2011, 66/2009, 95/2011, Emerald Hills, Eden Estate, Marbella, Astaire, 88/2010 and 65/2009.
  - No boundary is drawn for HSVP sectors: the GMDA REST catalogue returns 403 and Planning_GMDA has no sector layer. No boundary either for colonies whose plots are less than 60% inside their own parcels (Nirvana 56%, Uppal 18%, Ardee 46%, 107/2010, 199/2005, 113/2008, 74/2010, Pace City, Vatika 4).
  - Table: coverage\ID67_BOUNDARIES.md. index.html only gained drawBoundary() (#1f6feb, weight 3, no fill, not clickable). Note for chat-Claude: site_fix\index.html does not have this addition, so re-copying site_fix would drop it.
- **ID 53:** training is still running (v10_loop PID 18040, trainer 18152, GPU 99%).
- **Next:** finish Palam Vihar (quality gate, then publish), then set up the other Orion brochures, then NO_BROCHURE.md for 107/2010, 113/2008, M1, 66/2011, 95/2011, 18/2010, 88/2010 and 65/2009.## 2026-12-05 11:40 - ID 63 started: GitHub bridge set up; pushing is blocked until you sign in
- Git was not installed. I put portable MinGit 2.56.1 in C:\plan2map_gpu\tools\mingit (no admin rights needed, PATH unchanged). pc_next_check.ps1 now falls back to it and never waits for a prompt (backup: pc_next_check_backup_20261205_id63.ps1). The clone into site_repo worked.
- The test push failed: "Cannot prompt because user interactivity has been disabled". The PC has no stored GitHub login. Two commits are ready locally and go up with the first push: bridge\from_pc\STATUS.md ("bridge OK") and "PC: 31 colonies".
- Publishing: chat-Claude had already published 37 pass-1 drafts (commit 45468be, 4 Dec 23:27). The 31 PC colonies are now converted to the site format (tools\publish_site.py; p1_<slug>.json files plus index.json counts; only plots; red and ov/why fields kept): 24,289 plots. This adds the ID 59 alignment and the 4 brochure versions (Pataudi, S57 I, S47 layout, S57 blocks A-C). I did not touch the 6 Mac colonies or any other area. The list is in bridge\from_pc\PUBLISHED.md.
- Power-off at 03:30: this was a clean shutdown, not a crash or a power cut. winlogon started it on behalf of SYSTEM (event 1074, reason 0x500ff, type power off, no comment), followed by Kernel-Power 109 "Power Action Shutdown Off". No scheduled task, Windows Update restart or sleep timer was involved (sleep and hibernate are set to Never). The same signature appears on 2 Dec 02:30, 3 Dec 01:15, 4 Dec 02:23 and 4 Dec 19:39. This pattern is typical of the physical power button being pressed while it is set to "Shut down". Setting to change: Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = **Do nothing**. Also check whether someone presses the button or the PC case button is sticking. I did not change this setting.
- ID 53 training is still running (v10_loop PID 18040, trainer 18152, GPU 92%).## 2026-12-05 11:31 - bridge check (ID 62, no new ID): PC was off 03:30-10:24, ID 53 restarted
- At 03:30 the PC powered off. Windows logged a power-off by SYSTEM (winlogon, reason 0x500ff, no comment), not a crash. It was switched back on at 10:24. ID 53 stopped at dlf_phase4 epoch 28/40.
- I restarted ID 53 at 11:27 with venv python v10\scripts\v10_loop.py at AboveNormal priority (PID 18040, trainer 18152). It resumed at epoch 28 (batch 64, 35 s per epoch). The GPU is at 100%.
- The 07:30 step was missed because the PC was off. I checked it now: all 37 *_website.geojson files are in coverage\website_upload, none stale, and READY_TO_PUSH.txt has 37 rows. ALL_COLONIES.md already has the 4 pass-2 brochure colonies. No Mac colony files have arrived. NEEDS: find out why the PC powered off at 03:30 (power plan, UPS or scheduled shutdown); OCR engine; better brochures for 107/2010, 113/2008, M1, Palam Vihar.
## 2026-12-05 03:06 - bridge check (ID 62, no new ID)
- ID 53 is still training: v10_loop (PID 7016) and r02_r34_e40 (PID 18388). Fold dlf_phase2 is done. Fold dlf_phase3 is at epoch 34/40 (batch 64, about 40 s per epoch). The GPU is at 7.2 GB and 100%.
- No colony worker is running, because A and B are finished. No new colony files from the Mac in the last 30 min.
- Next step: refresh ALL_COLONIES.md and website_upload at 07:30. NEEDS: same as the 01:00 entry.
## 2026-12-05 02:36 - bridge check (ID 62, no new ID)
- ID 53 is still training: v10_loop (PID 7016) and r02_r34_e40 (PID 18388). Fold dlf_phase1 finished at 02:17. Fold dlf_phase2 is at epoch 30/40 (batch 64, about 45 s per epoch). The GPU is at 6.7 GB and 100%.
- No colony worker is running, because A and B are finished. No new colony files from the Mac in the last 30 min.
- Next step: refresh ALL_COLONIES.md and website_upload at 07:30. NEEDS: same as the 01:00 entry.
## 2026-12-05 02:06 - bridge check (ID 62, no new ID)
- ID 53 is still training: v10_loop (PID 7016) and r02_r34_e40 (PID 18388). Fold S9A finished at 01:52. Fold dlf_phase1 is at epoch 19/40 (batch 64, 43 s per epoch). The GPU is at 7.2 GB and 100%.
- No colony worker is running, because A and B are finished. No Mac colony files have arrived yet.
- Next step: refresh ALL_COLONIES.md and website_upload at 07:30. NEEDS: same as the 01:00 entry.

## 2026-12-05 01:36 - bridge check (ID 62, no new ID)
- ID 53 is still training: v10_loop (PID 7016) and r02_r34_e40 (PID 18388). Fold S45 is done and S9A is running. GPU is at 6.8 GB.
- No colony worker is running, because workers A and B are finished. No Mac colony files have arrived yet. Tesseract is still not installed.
- Next step: refresh ALL_COLONIES.md and website_upload at 07:30. NEEDS: same as the 01:00 entry.

## 2026-12-05 01:08 - bridge check (ID 62, no new ID)
- I added 33 rows to coverage\website_upload\READY_TO_PUSH.txt. These colonies were aligned and copied in ID 59, before the list existed. The list now covers all 37 colonies.
  - 21 pass the check and 12 fail and stay red.
