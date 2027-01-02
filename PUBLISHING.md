# Publishing propertybecho

**Nobody pushes to `main`.** `main` is what visitors see. Push to `work`. The release script tests the newest `work` and only then updates `main`.

*(Not in force for a chat until Vivaan's work manager chat tells it to switch.)*

## Every time

```
git fetch origin && git checkout -B work origin/work      # start from the newest work, never from an old copy
...make your change, commit only the files you changed...
git pull --rebase origin work && git push origin work
python3 tools/release.py
```

- The release takes 5 to 10 minutes. Run it in the background or with a 20 minute limit; if it is cut off, nothing is published.
- To test before you push: `python3 tools/release.py check` (tests your last local commit, publishes nothing).
- It publishes everything waiting on `work`, not only your push.

## What it tests

1. **Files:** no file, layer, project or script that is on the live site has vanished; no layer lost a fifth of its plots; no data file is broken or has shrunk by half; the site is under 950 MB (GitHub stops at 1,000).
2. **Desktop, Chromium:** the page opens without errors, a colony search, a project search, two house searches, 20 random plot taps (DLF Phase 1, Sector 46, South City I, Sohna), zooming out with an area picked, Sohna, steady memory, and every area still in the list.
3. **iPhone size, WebKit (Safari's engine):** the same visit, step by step, on a 390 wide screen. The script installs what it needs from Ubuntu the first time.
4. **`tools/phone_check.py`,** the phone chat's own test. It needs Playwright's WebKit; on a machine without it the release says NOT RUN and relies on test 3.

Not tested: a real iPhone in a hand, pinching, slow mobile internet, the real map photos, Google Maps, and whether plots sit in the right place.

## If it says STOPPED

The live site was not touched. The message says what failed and which push caused it.

- **Your push:** fix it, or `git revert <commit>`, push to `work`, release again.
- **Another chat's push:** don't change their work. Tell Vivaan which push it was.
- **You meant to remove or hide something:** say so in a commit message, one line each, then push and release again:
  `git commit --allow-empty -m "Replaced by the new Astaire Garden layer" -m "Removes: p1_astaire_garden"`
- **Never** change a test so that your update passes.

## Put the last good version back

```
python3 tools/release.py undo             # live site goes back to the last tested version
python3 tools/release.py undo --dry-run   # only shows what that would take off
python3 tools/release.py undo <commit>    # go back to a version you choose
```

It makes a new commit, so nothing is lost, and takes the same updates off `work`. To bring one back later: fix it and push it to `work` as a new change.

## Never

- Force push, or rewrite pushed history.
- Copy whole files over from an old clone. That is how chats undo each other's work.
- Put a second copy of the map data in the repo.
