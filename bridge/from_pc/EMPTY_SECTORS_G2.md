# G2 empty sectors (ID 98D / ID 103 step 2) - 10 Dec 15:15 IST, PC run on ID 105
Script: tools\empty_sectors_id98d.py (dry run; raw OSM in coverage\id98d\, per-sector numbers in coverage\id98d\report.json).
Sector shape = site_repo\ddp_sectors.json (DDP); Sector 87 is not in that file -> OSM polygon named "Sector 87" (found, 1.28 km2).
OSM kept: landuse residential/commercial/retail/industrial + any NAMED building/amenity/leisure/landuse polygon >= 300 m2,
centre inside the sector, not already on the site. GMDA layers 31/32/34/35/37/38 (ID 91) and licence layer 1 (ID 92) were
already searched for these sectors: nothing there (no licence parcels, no plots).

| sector | km2 | already on site | OSM polygons in bbox | inside sector & new | result |
|---|---|---|---|---|---|
| 87 | 1.28 | 0% | 5 | 0 (all 5 centres outside) | nothing in OSM |
| 96 | 1.54 | 0% | 4 | 0 (all outside) | nothing in OSM |
| 97 | 1.27 | 0% | 0 | 0 | nothing in OSM |
| 98 | 0.60 | 0% | 0 (OSM API fallback, Overpass 502) | 0 | nothing in OSM |
| 100 | 0.53 | 0% | 4 | 0 (all outside) | nothing in OSM |
| 101 | 0.85 | 0% | 1 | 0 (outside) | nothing in OSM |
| 115 | 5.61 | 12.8% (180 GMDA draft plots + 10 apartments already live) | 22 | 0 (4 centre already on site, 1 covered, 17 outside) | already visible |
| M2 | 0.26 | 100% (1 apartment outline already live) | 2 | 0 (outside) | already visible |
| M12 | 0.45 | 0% | 0 | 0 | nothing in OSM |

So far: 2 of 9 visible (115, M2, from earlier work); 0 new outline files, because OSM maps nothing inside the other 7.
Not tried yet: HRERA registered projects for these 7 sectors (name, promoter; geocode with OSM/Nominatim or the
project's own site plan only). That is the next run's step, due before 20:00 today. If HRERA gives no placeable project,
this list is the final honest G2 answer for these sectors.

## HRERA step (10 Dec 15:45 IST, ID 105) - G2 CLOSED with this honest list
Source: HRERA Gurugram registered-projects list (haryanarera.gov.in/admincontrol/registered_projects/2), 1,062 projects incl.
lapsed ones; raw HTML + CSV in coverage\id105_hrera\ (hrera_ggm_projects.csv, sectors parsed from the address column).
Projects in 87: 0, 96: 0, 97: 0, 98: 0, 100: 0, 101: 0, M12: 0. Nearest listed: 86, 88/88A/88B, 95/95A/95B, 99/99A, 102;
Manesar only M1, M1A, M1D and M9/M10/M13/M14 (combined). So no project to geocode, no site plan, no outline.
FINAL G2: 2 of 9 visible (115, M2, from earlier work). 87, 96, 97, 98, 100, 101, M12 have nothing in OSM, HRERA or the
GMDA layers on disk (no licence parcels, no plots) - they are most likely still farmland / unlicensed. Nothing was pushed for them.
Below the >= 5 of 9 target: the honest reason is that no allowed source holds any colony there.
