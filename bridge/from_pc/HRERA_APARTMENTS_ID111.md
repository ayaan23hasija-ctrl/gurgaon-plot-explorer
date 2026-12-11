# ID 111 step 4 - HRERA projects joined to the site's apartment polygons (report only, nothing published)

Inputs: HRERA Gurugram list (coverage\id105_hrera\hrera_ggm_projects.csv, 1,062 projects); site apartment polygons (layer 'apartments' in all site files, deduplicated: 336); OSM society names (pc_bundle_4dec\apartments, 413 named polygons) for the site polygons with a generic name.

Method: same sector (site 'sec' field or area name) + name similarity (difflib ratio or shared-token share, sector-less pairs x0.85).

## Counts

- Apartments on the site: **336** (generic name and no OSM name, so they cannot be matched by name: 182)
- Matched >= 0.9: **3**
- Matched 0.7-0.9: **1** (check by eye)
- Unmatched: **332**
- HRERA projects matched to >= 1 polygon (score >= 0.7): 4
- HRERA projects that are not obviously commercial and have NO polygon on the site: **948** of 952

Honest note: most site apartment polygons are labelled only 'Group housing'. Name matching cannot place them; the next step
(after 31 Dec) needs HRERA site coordinates or the licence number per polygon. Scores 0.7-0.9 are guesses until a human checks them.
Most named site apartments are old HSVP-sector societies (Meghdoot, Shivalik, ... in S10A etc.) built before RERA (2017), so they are not
on the HRERA list at all; and most HRERA projects sit in the new sectors (58-115) where the site has no apartment polygons yet.

## Matches >= 0.7 (first 40)

| site slug | apartment | HRERA reg | project | promoter | score |
|---|---|---|---|---|---|
| outlines_sector_37d | Signature Global (India) - LC-3282 (Affordable group housing) | RERA-GRG-863-2021 | SIGNATURE GLOBAL CITY 37D | SIGNATUREGLOBAL DEVELOPERS PVT. LTD. | 1.0 |
| gmda_outlines_sector_99 | Pivotal Infrastructure Pvt. Ltd. - LC_3074 (Group housing) | RERA-GRG-411-2019 | RIDDHI SIDDHI | PIVOTAL INFRASTRUCTURE PVT. LTD. | 1.0 |
| outlines_sector_37d | COUNTRYWIDE PROMOTERS PVT LTD - LC-1674 (Group housing) | RERA-GRG-660-2020 | PARK GENERATION (GROUP HOUSING PROJECT) | BPTP LIMITED | 0.952 |
| outlines_sector_68 | Om Parkash & others - LC-2914 (Group housing) | RERA-GRG-1479-2023 | VATIKA INDIA NEXT 2 | M/S VATIKA LIMITED | 0.85 |
