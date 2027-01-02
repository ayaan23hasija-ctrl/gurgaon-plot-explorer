# Heights and ages, version 2 (test only, nothing here feeds the site)

Started 2 Jan 2027. `house_est/`, `house_est.py` and `house-price.js` are not touched.

- `truth.json`: 323 houses with a dated occupation certificate on haryanarera.gov.in, matched to our plots by plot number and plot area. `set` = `tune` (163) or `test` (160). The split was fixed before any method was tried. `test` houses are for the final table only.
- `truth.py`: how that list was made. Papers with no date, a clashing number, or a plot area more than 10% off our map were left out.
- `floors` are living floors; an open parking level (stilt) is not counted.
- Lean of the papers: built 2016 to 2025, all 3 or 4 floors, all in private colonies. They say little about old HSVP houses or 1 and 2 floor houses.
- `heights.py`, `reread.py`: download and re-read the Google 2.5D heights with today's outlines. `wayback.py`: dated satellite photos.
- `photos.py`, `feats.py`, `seen.py`, `timeline.py`, `changed.py`: dated Esri photos (2009/2011 to late 2025) lined up with each other, a house / no-house reader checked on areas it had never seen (94 to 97% right, Alameda 80%), one history per plot, and a test for houses replaced with no empty photo in between. `photo_dates.json` lists the real photo dates.
- `relocate.py`: puts the certificate houses on today's outlines when another job moves plots. The split never changes.
- Rules set on `tune` houses only: 3 against 4 floors is cut at 14 m (the old cut is 12 m); year = first seen + 1; a rebuild needs a split score of 0.25 or more AND the height going up by 3 m or more (the score alone was right only about half the time by eye).
- `estimate.py` makes the answers in `out/`, `score.py` scores them, `test_scores.txt` and `results.html` hold the result on the 160 test houses.
- Why plots were copied before: no reading of their own (plot added or moved later), or too small for the old 2 m trim. In the test areas copied or blank went from 45% to 13%.
- After the first test run two things changed, and the scores stayed the same: three Anant Raj photos that carried the wrong date were replaced, and the rebuild rule was made stricter.
- Dropped: using the change in look by itself to date rebuilds.
- Whole of Gurgaon: about 269 sq km of map squares against 18.5 sq km here, so roughly 8 to 10 hours of machine time in 30 minute runs, plus eye checks.
