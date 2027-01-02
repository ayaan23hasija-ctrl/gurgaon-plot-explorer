# Heights and ages, version 2 (test only, nothing here feeds the site)

Started 2 Jan 2027. `house_est/`, `house_est.py` and `house-price.js` are not touched.

- `truth.json`: 323 houses with a dated occupation certificate on haryanarera.gov.in, matched to our plots by plot number and plot area. `set` = `tune` (163) or `test` (160). The split was fixed before any method was tried. `test` houses are for the final table only.
- `truth.py`: how that list was made. Papers with no date, a clashing number, or a plot area more than 10% off our map were left out.
- `floors` are living floors; an open parking level (stilt) is not counted.
- Lean of the papers: built 2016 to 2025, all 3 or 4 floors, all in private colonies. They say little about old HSVP houses or 1 and 2 floor houses.
- `heights.py`, `reread.py`: download and re-read the Google 2.5D heights with today's outlines. `wayback.py`: dated satellite photos.
- `photos.py`, `feats.py`, `seen.py`, `timeline.py`, `changed.py`: dated Esri photos (2009/2011 to late 2025) lined up with each other, a house / no-house reader checked on areas it had never seen (94 to 97% right, Alameda 80%), one history per plot, and a test for houses replaced with no empty photo in between. `photo_dates.json` lists the real photo dates.
- `relocate.py`: puts the certificate houses on today's outlines when another job moves plots. The split never changes.
- Rules set on `tune` houses only: 3 against 4 floors is cut at 14 m (the old cut is 12 m); year = first seen + 1; a split score of 0.25 or more = rebuilt.
