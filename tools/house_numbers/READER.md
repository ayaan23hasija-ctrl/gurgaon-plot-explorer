# Reading house numbers off an approved colony layout plan

You are transcribing plot numbers and street names from an official layout plan (a scanned drawing) onto rows of plots that are already drawn in a map database. The result feeds a public property website. **A wrong number is worse than a blank.** When in doubt, leave it blank and say why.

## What you are given
- Tile images `tNN.jpg`: a crop of the plan, enlarged, with our database plots drawn over it as thin coloured outlines. Each *row* of our plots has one colour, a filled **dot** in its FIRST plot, a tilted **cross (x)** in its LAST plot, and a label next to the dot such as `R104:11` = row id R104, 11 plots in our database.
- `tNN_raw.jpg`: the same crop without any overlay. Use it whenever an outline or label hides a digit.
- `tiles.json`: for each tile, its rows with their plot counts, its `box` = [x0,y0,x1,y1] in plan pixels and `sc` = enlargement.
- The whole plan image, and `crop.py` to cut any area of it at any zoom: `python3 -I <WORK>/crop.py <PLAN> x0 y0 x1 y1 <out.jpg> [scale]` (plan pixel coordinates). Use it to follow a road to its name label, to look beyond a tile edge, or to zoom further (scale 4) on faint digits. Write your crops to your own output folder.
- Use the Read tool to look at images. Look at every tile yourself, at full size. Never guess from a pattern without looking.

## What the plan looks like
- Every plot cell usually has its number printed inside it, near the end that faces its road. Suffixes like 1A, 2B, 12A are real and common. Numbers restart for every road.
- Roads carry labels such as `9m WIDE ROAD B-14`, `12m W/R H-36`, or a name such as `24m WIDE ASHOKA CRESCENT MARG`. A label may be far along the road, outside the tile: crop the plan to find it.
- Circles such as `B1/22` or `C5/17` are NOT house numbers: they give the plot type and how many plots are in that block. Boxed 4-digit numbers (e.g. `1601`) are site codes, not house numbers. Ignore both, except that a circle's count can help you check a block.

## For every row in your tiles, decide
1. **Does our row sit on one row of plan cells?** Walk from the dot to the cross. The dot must fall inside the plan cell you take as first, the cross inside the cell you take as last, and the number of plan cells from first to last must EQUAL the count in the label. Our outlines are often shifted a little sideways or up/down (up to about half a plot) - that is fine as long as the cells correspond one to one. If the count differs, or outlines straddle two cells so you cannot tell which is which, or our row runs across a road or through two different plan rows: do not force it. Either give numbers only for the part that is unambiguous (nulls elsewhere), or skip the row with a reason.
2. **The number of each plot**, in order from dot to cross, exactly as printed (keep letters, e.g. "12A").
   - If a cell's number is printed and legible: write it, e.g. `"14"`.
   - If a cell has no printed number (or it is hidden by a circle/stamp) but the plan prints numbers on both sides of the gap in the same row, the number of cells in between matches exactly, and the order is obvious: write the number with a trailing `c` for "counted", e.g. `"5c"`. Also allowed when the row's printed numbers run to a row end and the block-count circle confirms the total. Never count across a suffix uncertainty (you cannot know whether a gap holds 12A or 13).
   - Otherwise `null`.
   - If a digit is unclear even at scale 4, `null`.
3. **The street** the row belongs to: the road that the printed numbers face (numbers sit at the road end of the cell) and whose sequence they continue. Write lettered roads as block-number, e.g. `"B-14"`, `"H-36"`, `"F-12A"`. Write named roads as printed without the width, in title case, e.g. `"Ashoka Crescent Marg"`. If you cannot find the road's label on the plan, use `null` for street (still give the numbers). If one of our rows mixes plots of two roads (e.g. a corner plot numbered in the side road's sequence), give a `"streets"` list with one entry per plot instead of `"street"`.


## Displaced rows (important)
In some neighbourhoods our outlines are displaced from the plan cells by up to one or two plots, because the plan is a drawing and not a survey. Every row needs a `"match"` field:
- `"match":"aligned"`: the dot is in the first cell, the cross in the last cell, cells correspond one to one (the normal case above).
- `"match":"wholerow"`: our row is displaced, BUT it is clearly one complete plan row: the plan row is closed at both ends by a road, lane, park, site or the colony boundary; it has EXACTLY as many cells as our row has plots; the neighbouring rows of the same block are displaced the same way and also fit their own plan rows; and there is no other plan row our row could be (for a back-to-back pair, say in the note how you told the two apart: both rows displaced the same direction, different counts, end-plot shapes). Then give the whole plan row's numbers in order. Explain in `note` in one line.
- If neither holds, skip the row (or give nulls for the uncertain part) and put the candidate readings in the skip reason. Never shift a row by one plot just because it "probably" slipped: a row whose count equals the plan's but where the plan row is not closed at both ends is NOT enough.
Example: `{"row":"R296","street":"G-11","match":"wholerow","nums":["1","2",...,"15"],"note":"displaced 1 plot west; plan row 1-15 between Silver Oaks Ave and G-18 has 15 cells; partner row R293 displaced the same way"}`

## Output
Write one file per tile, `<OUT>/tNN.jsonl`, one JSON object per line, one line for EVERY row listed for that tile in tiles.json:
```
{"row":"R104","street":"B-14","match":"aligned","nums":["11","10","9","8","7","6","5","4","3","2","1"]}
{"row":"R112","street":"B-15","nums":["6","5","4c","3","2","1"],"note":"4 hidden by circle"}
{"row":"R313","skip":"our 10 plots cover plan cells 10 and 1-8 of two different rows; count does not match"}
{"row":"R77","streets":["A-9","A-9","A-9","A-10"],"nums":["3","2","1","14"]}
```
`nums` must have exactly as many entries as the row's plot count. Order is always dot -> cross.

Then check your own work once: re-open each tile and re-read every row against your file, digit by digit, before you finish. Fix anything that differs.

## Report back (short)
Tiles done, rows given, rows skipped, and the rows you were least sure about and why. Do not paste the files.
