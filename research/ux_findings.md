# UX findings, 2 Jan 2027 (UI and UX chat)

Walked the live site as four people on an iPhone-size screen (Chromium with iPhone 13 settings; WebKit is not installed in this workspace), then 360px Android and desktop.

## For "Search: find every house by its number" (search matching, not changed by me)
1. "f12 something house in dlf phase 1" opens the DLF Phase 1 area card. No F-12 house and no note saying the house was not found.
2. "sushant lok c block 245" + Enter: nothing opens and no message stays on screen.
3. "flat in sector 57": the suggestion box says No match while Enter opens Sector 57. Filler words (flat, house, plot, in, near) should be ignored when suggesting.
4. "3 crore plot" offers "Find house 3 crore plot, Search by house number". A price is not a house number. There is no way to search by budget at all.
5. Suggestions list non-homes: "Site yard beside M3M Golf Hills", "Trees beside M3M Golf Estate", "Worker rooms beside M3M Golf Hills", "Sheds beside South City I". They should not be offered to a buyer.
6. Message "No house flat in found in Sector 57" reads broken.
7. Not-found messages vanish after 4 seconds; a slow reader misses them.

## For "Every plot clickable"
1. After a house search, closing the house card leaves no mark on the found plot; the sector card opens instead and the house is lost among white outlines.

## For "Phone: keep the site working on iPhones"
1. phone.js calls `window.map`, but `map` is a `const` in index.html and is not on `window`, so `map.closePopup()` and the popup-hold code in phone.js may never run.
2. At first zoom the sector outlines have no numbers. Sector numbers at zoom 12 to 13 would help, if memory allows.

## Fixed by me (ux.js, index.html)
- First screen says what the site is, with four places to try. Phones open on Gurgaon city, not on empty hills south of it.
- Phone Back button closes the open card or the filters instead of leaving the site.
- Stale "No match" box under the search bar goes away after Enter.
- Buttons a thumb must hit are 44px; no text under 12px.
- Phones: "Homes for sale" (price labels on the map, budget and type filters) was hidden inside Filters. It now has its own button under Satellite and in the first-visit line, plus "Budget and type" once it is on. It is still off until tapped.
- A search that finds nothing now leaves a note that stays, with four searches that work.
- After Residential, Commercial or Land is picked while zoomed out, the folded phone panel says "Zoom in to see projects and plots".
- The Filters panel keeps its name and close button in view while it scrolls.
- One look for every card on phones: the area price sheet floats like the other cards, and every card has the same round grey close button.
- Web design guidelines pass on index.html, society-cards.js, area-picker.js, phone.js: taps answer without the double-tap delay, a card's scroll no longer drags the map page, browser bar colour set, map servers connected early. Images have alt text, focus rings are in place, no blocked zoom. Left alone: no h1 on the page (brand is an h2), placeholder has no example.

## Street-level look (4:25 pm: "the map should look like this at all costs")
- Steps 1 and 2 live in street.js: from zoom 17 on satellite, no colour fills; one thin white line per plot; sector, block, zone, road-strip and plotted-colony outlines hidden; flats and shops keep one thin white outline; the chosen house keeps its yellow outline. Nothing is restyled or created: the change happens at the moment of drawing, so memory does not rise and zooming out brings the colours back.
- tools/phone_check.py is not in the repository, so the memory check could not be run with it. Checked by hand: no new layers, markers or listeners per plot.
- Seen while testing, not mine: on the plain Map view at zoom 18 and 19 the background says "Map data not yet available" (that map has no pictures that close).
- The Ivy (Sector 28): its project outline cuts across drawn plots next to A-1082. Shape data, for the plot chats.
- Step 3 live: house number on each plot from zoom 18, white with a dark edge, painted into the map picture itself (no page objects, so memory stays flat). Only where the number fits inside its plot; turned along narrow plots; nothing where there is no number. Shows the bare number (1082, not A-1082) because the map tiles carry only that.
- Step 4 live: small dark rounded label under the house number with the site's own estimate (the same sum the house card shows, rounded, e.g. 10.5 Cr), plus the line "Prices on houses are estimates" at the top right. Only where number and price both fit in the plot, so crowded views show fewer. Real homes for sale keep their red labels. One small edit in index.html: each plot shape now knows its area name (l._ar).
- Limit: prices show where the area's full plot file is in memory (an area picked, or reached by a house search). On the all-areas view plots come from the light map tiles, which carry only the number, so they show numbers without prices. Loading area files just for labels would raise phone memory: for the phone chat to decide.
- tools/phone_check.py: passes on the local copy, run in Chromium because WebKit is not installed in this workspace.
- Step 5 live, in part: at street level the road-name layer is shown at full strength (it was faded to 45%), so names read as white letters with a dark edge along the road. Limit: the names come from the map provider's picture tiles, so lanes it has no name for stay blank (inside Sushant Lok 1, for instance). Naming every lane needs a road-name data file: not made up here.
- Step 6 checked: a chosen house keeps its yellow box; a chosen project keeps its yellow line with a dark edge, photo clear inside.

## Cards (6 pm queue)
- House card: the estimate now reads as a range first ("₹1.6 Cr to ₹2.7 Cr"), then "Most likely ₹2.17 Cr". Same figures as before; saved houses and the full page still read them.
- Project card: price, then project size (acres, towers, floors, open area), then "Check before you buy", then developer, then homes for sale. "View home" links that open another site are quiet outline buttons; the source line stays small and grey.

## Walk at 6:30 pm on the live site (iPhone, 360px Android, desktop sizes; Chromium)
- Nobody got stuck. House and project cards open, close and go Back on all three sizes; no page errors.
- Desktop fixed: the first-visit line pushed the search box down and the panel off the screen. Search now stays on top, the line is compact under it, and the second Homes for sale button is gone there.
- Still open, for the search chat: "3 crore plot" offers "Find house 3 crore plot"; "flat in sector 57" says "No house flat in found in Sector 57" although Sector 57 opens; suggestions still list sheds, trees, site yards and worker rooms.
- Still open, mine: desktop house card is a small map bubble rather than a side card like the project card; to look at next.

## Round at 6:35 pm, live site (ux.js v6, street.js v4, house-price.js v8)
- Street level re-checked at A-1082 Sushant Lok 1, F-12/3 DLF Phase 1, Sector 23 and South City 2, phone and desktop: clear photo, thin white lines, numbers, price labels, yellow highlight. No page errors.
- Desktop house card at 1366 and 1920 wide: fits the screen and points at the plot. Left as a bubble; turning it into a side card would change the layout idea and touch plot taps.
- For the search chat (house-find.js): on desktop, "F-12/3 DLF Phase 1" opens the right card but the map stays at zoom 15, so the house itself cannot be seen. "1204 Sector 45" zooms to 19 as it should. Same with Enter and with a tapped suggestion.
- For the phone chat: price labels need an area's own plot file in memory; the all-areas tile view shows numbers only. Not loading files just for labels.
- Nothing serious left in layout, wording or look. Rounds stopped here.

## Size being checked (6:45 pm accuracy fix)
- Rule: stored size and drawn plot area differ by more than 25% either way. Such a plot shows "Size being checked": no size, no dimensions, no estimate on the card, no price label on the map, and it is left out of "similar houses". Same rule for plots from project layout plans. No stored size, shape or estimate method changed.
- Count: 3,203 of 365,825 plots with a size, in 108 layer files (some colonies have two versions of the same plots, so the site-visible count is lower). Biggest: DLF Phase 1 367 of 3,662, DLF Phase 3 342, Malibu Town 267, Sushant Lok I 192 (193 by the file's own area_sqm_polygon field), DLF Phase 2 186, Vatika India Next 156, Sector 57 124, Sector 17 121.
- Full list per colony with plot, block, stored and drawn size: research/size_mismatch.json, for the price estimate chat.
- Tested: A-1050 Sushant Lok 1 (hidden), A-1082 (unchanged, ₹10.5 Cr), 890 Sector 57 and 3891 Sector 23 (hidden), Sector 17, Sector 22, Sector 45 and DLF Phase 1 plots with matching sizes (unchanged).

## Round at 7:00 pm, live site
- Found: a "Size being checked" plot still showed "Length and width 17.0 × 40.0 m" under More details and on the full page (A-1050 Sushant Lok 1). Now blank as well.
- House full page on phone, 1366 and 1920 wide: reads well, estimate as a range, nothing overlapping. Saved list shows A-1050 with no price. No page errors.
- Not checked yet: compare screen with two ticked houses, Homes for sale with no match, an area with no plots.

## Round at 7:15 pm, live site (release 98ca3f9), iPhone size, 360px Android, desktop
- A-1050 Sushant Lok 1: no size, no length and width, no price on the card. Confirmed live.
- Compare screen with A-1082 and A-1050 ticked: reads well on all three sizes; A-1050 shows "Size being checked" and "Not known" for price.
- Homes for sale: a budget that matches nothing says "No homes match. Try a wider price range or any type."; an empty part of the map says "None in this view, 606 elsewhere" and lists them.
- Slow connection (50 KB per second): search bar and the first-visit line are up by 8 seconds; the map picture takes 15 to 25 seconds and the area is plain grey until then, with no "Loading map" note on it. Minor; for the phone chat, which owns speed.
- No page errors. Nothing serious left in layout, wording or look. Rounds stopped here.
