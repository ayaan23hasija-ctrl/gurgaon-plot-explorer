# gurgaon-plot-explorer
Gurgaon plot explorer (propertybecho) - plot maps on satellite


## Before you publish (every chat)

Run the phone check before publishing `index.html` or any shared `.js` file, and again on the live site two minutes after:

    python3 tools/phone_check.py          # your copy
    python3 tools/phone_check.py --live   # the published site

It opens the page the way an iPhone does, checks for errors, the area list, one search and one tap on a plot, and takes under a minute. If it says FAIL, do not publish.

- `git fetch` right before pushing, and never force push.
- Phones read `sector_projects.json` and `sector_plans.json` through `light.js`. It always reads the original files, so edit those as usual; there is no second copy to update.
