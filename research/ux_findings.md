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
