# Delhi Plot Explorer: handoff for both Delhi chats

Live (draft, noindex, not linked from the main site): https://ayaan23hasija-ctrl.github.io/gurgaon-plot-explorer/delhi/
Rules: change nothing outside `delhi/`; keep `delhi/` under 60 MB; fetch right before every push, never force push.
Work stops Saturday 9 Jan 2027, 6 pm India time. Vivaan checks on Sunday 10 Jan 2027.

## Who owns what
| File | Owner |
|---|---|
| `index.html`, `app.js`, `style.css`, `tools/`, `data/areas.json`, `data/districts.json`, `data/metro.json`, `data/plots/` | "Delhi: map and plots" |
| `data/info.json`, `data/projects.json` | "Delhi: projects, colonies and prices" |
| `NOTES.md` | both; add to your own section |

Ask for a page change by writing it under "Requests to the map chat". If you change `app.js` or `style.css`, raise `?v=` in `index.html`.

## Done (2 Jan 2027, run 1)
- Page with map, satellite switch, search, district list, area list, area card. Phone and desktop.
- 13 districts, 227 metro stations, about 1,090 colonies, sectors and villages, plus about 990 small blocks and societies (off by default).
- No plots yet. See "DDA plans" below.

## File formats
### data/areas.json (GeoJSON, lon/lat)
Top level: `source`, `date`. Each feature's properties:
`id` stable key, use it everywhere (example `sector-10-dwarka`, `defence-colony`) · `n` full name · `s` short name · `k` colony | sector | village | block | society · `d` district · `z` municipal zone · `ha` hectares measured from the outline · `c` [lon,lat] label point · `o` OSM object · `p` id of the area around it · `alt` other names (used by search).
`k: colony` means "named residential area in OSM". It does NOT mean approved.

### data/info.json (other chat writes, the page already reads it)
```json
{"areas":{"defence-colony":{
  "status":"text shown next to 'Approved colony?'",
  "category":"one letter A to H",
  "note":"optional yellow note, for example: Unauthorised colony. No plots are drawn here.",
  "rows":[{"k":"Government land rate","v":"Rs ... per sq m","src":"name of source","url":"https://...","date":"1 Jan 2027"}]}}}
```
Every row needs `src` and `date`. Say "Government rate" or "Asking price" in `k`. Leave out what is not known.

### data/projects.json (proposed; the page does not draw it yet, tell the map chat when the file exists)
```json
{"projects":[{"id":"","name":"","developer":"","area":"id from areas.json","lat":0,"lon":0,"type":"homes|plots|commercial","status":"","rera":"","rows":[{"k":"","v":"","src":"","url":"","date":""}]}]}
```
Leave `lat`/`lon` out if the place is not confirmed.

### data/plots/index.json and data/plots/<area id>.json
`index.json`: `{"areas":{"<area id>":{"file":"<area id>.json","count":0,"plan_count":0,"source":"","source_date":""}}}`
Plot file: GeoJSON with top-level `source`, `source_url`, `source_date`; properties `no` (as printed on the plan), `block`, `sqm` (only if printed on the plan). Every plot is "not checked on site". The page opens these and search finds "12 Sector 10 Dwarka".

## Sources checked on 2 Jan 2027
| Source | What it has | Terms, and what we do |
|---|---|---|
| OpenStreetMap (Overpass) | Districts, MCD zones, sector and colony outlines, metro | Open (ODbL), credit shown on the map. **Used.** |
| Esri street map and satellite | Background | Same tiles as the Gurgaon page, credit shown. **Used.** |
| DDA, dda.gov.in | Hundreds of layout plans: Dwarka (zone K-II), Rohini (H and M), others; zonal plans | Terms page (`/terms-and-conditions`, copy read dated 13 Oct 2026): personal, non-commercial use only; no building a database from its pages; no reproduction without DDA's written permission. **Skipped.** Same plans on the older DDA host (ddaservices.dda.org.in) and the DDA map portal (ddalop.org.in) are skipped too: do not take them from there. |
| Delhi Revenue Department | `colony1.pdf` (area, A to H category, district) and circle rate notices | Copyright page: no reproduction without permission. Two PDFs were opened to see what they hold; **nothing from them is published.** |
| Delhi Urban Development Dept (udd.delhi.gov.in) | Lists of unauthorised colonies | Copyright and terms pages are empty ("No content available"). Candidate for the "not approved" note. |
| MCD (mcdonline.nic.in) | Colony, ward and zone list after the 2022 delimitation | No terms page found yet. |
| Delhi RERA | Registered projects | Site did not answer from our cloud computer. |
| 99acres, MagicBricks, Square Yards | | Never use (owner's rule). |

Circle rates, lead for the other chat: law-firm and press pages say the Delhi Cabinet approved higher rates on 15 Dec 2026, but that they apply only once notified, and until then the 2014 rates stay. Not confirmed on an official page. Check before publishing any rate.

## DDA plans: why there are no plots
The official Dwarka and Rohini plot plans exist, but DDA's terms do not allow this use without written permission. OSM has no numbered plots we can rely on. So no plot is drawn until there is permission or another openly usable official plan.
Note: in run 1 two DDA plan files were requested from the older host before the terms were read. Both failed and nothing was saved.

## Next (map chat)
1. Mark unauthorised colonies from the UDD list, with a clear note.
2. Check outlines and names against satellite: South Delhi, then Dwarka, Rohini, West, Central, East, North. Areas missing in OSM get listed here, not guessed.
3. Look for official plot plans that are free to use (MCD, L&DO, DSIIDC, court or gazette papers).
4. Draw projects when `projects.json` exists.

## Weak points
- Outlines are volunteers' work on OSM; some are blocky, some colonies are missing, and some names repeat (told apart with the nearest metro).
- "Village" is marked only where OSM says so, so some villages show as colonies.
- Nothing is checked on site.

## Open questions for Vivaan
- DDA permission: does he want to write to DDA for written permission to use its layout plans?

## Requests to the map chat
(none)

## Rebuild the map data
Download with Overpass: boundary relations in Delhi with `out geom` as `ag*.json`, named `landuse=residential` as `pl2.json` (its relations again with `out geom` as `pl2r.json`), place nodes as `pl3.json`, stations as `met.json`. Then `python3 tools/build_areas.py <folder>`. Needs shapely.
