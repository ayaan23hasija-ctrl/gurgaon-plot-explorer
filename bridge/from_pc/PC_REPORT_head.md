# PC report (newest first; local copy because Drive is not mounted. Older entries: bridge_logs\PC_REPORT_bak_0536.md)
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
  - The six Mac colonies (Emerald Hills, Eden Estate, Marbella, Astaire, Alura, DLF Garden City) are listed as their ID 59 drafts. The Mac versions replace them when they arrive.
- ID 53: v10_loop (PID 7016) and v10_train r02_r34_e40 (PID 18388) are still running. No colony worker is running: worker A and worker B are both finished.
- Still to do: at 07:30, refresh ALL_COLONIES.md so it shows the pass-2 brochure colonies. NEEDS: same as the 01:00 entry (OCR engine, better brochures).
## 2026-12-05 01:00 - ID 60/61/62 status: worker A (brochure) pass done for every usable brochure; training kept at full power
- **Brochure applied (4 colonies, 6,708 plots):** Pataudi (1,809 typed, 1.8 m residual), S57 Part II (1,932 typed, 2.7 m), S47 layout (780 typed, 3.8 m), S57 Part I blocks A-C (604 typed, 2.5 m).
  - Type comes from the brochure colour, read block by block after a local shift. Pataudi type counts match the legend table within 1-3 plots, except 4 Marla (317 vs 396; narrow plots and the watermark leave them unclear).
  - Plots with an unclear type stay red. Plot numbers are still GMDA's: there is no OCR engine on the PC.
- **Not applied:**
  - The Mac does Emerald Hills, Eden Estate, Marbella, Astaire, Alura and DLF Garden City.
  - 107/2010: the S63A VP pdf is a 62-page Godrej marketing deck (Canva), not a layout plan.
  - 113/2008 S81-85: vatika-1's legend colours do not match its map; vatika-3 does not register, because GMDA files most of 82A as 82; vatika-5 is S84, outside the colony.
  - Manesar 66/2009: the realbetter manesar map is the IMT industrial master plan (ncc 0.25).
  - S6 demarcation of S5: realbetter sector-5 was rejected by the quality gate (7.3 m residual).
  - S47 demarcation (36 plots) is not on the brochure. Ardee City (1-9/1997) is drawn uncoloured on sector-52.
  - Those colonies stay on the ID 59 version.
