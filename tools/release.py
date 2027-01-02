#!/usr/bin/env python3
"""Nothing reaches visitors until it has passed the tests. How to use it: PUBLISHING.md.

  python3 tools/release.py                 test the newest "work" and, only if everything passes, publish it
  python3 tools/release.py check [commit]  the same tests on a commit of yours; never publishes
  python3 tools/release.py undo            put the last good version back (by a new commit)
  python3 tools/release.py undo --dry-run  only say what undo would do

Never force pushes and never rewrites history.
"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import site_check

MARK = 'Release-Check: passed'      # in the message of every tested release; undo looks for it
LIMIT_MB, WARN_MB = 950, 850        # GitHub Pages stops at 1,000 MB
for who in ('AUTHOR', 'COMMITTER'):
    os.environ.setdefault(f'GIT_{who}_NAME', 'Claude')
    os.environ.setdefault(f'GIT_{who}_EMAIL', 'noreply@anthropic.com')


class Stop(Exception):
    pass


def git(*a, ok=False, stdin=None):
    r = subprocess.run(['git', *a], capture_output=True, text=True, input=stdin)
    if r.returncode and not ok:
        raise Stop(f'git {a[0]} failed: {(r.stderr or r.stdout).strip()[-400:]}')
    return r if ok else r.stdout.strip()


def one(c):
    return git('log', '-1', '--format=%h by %an, %cd: %s', '--date=format:%d %b %H:%M', c)


def fetch():
    git('fetch', '-q', 'origin', '+refs/heads/main:refs/remotes/origin/main')
    r = git('fetch', '-q', 'origin', '+refs/heads/work:refs/remotes/origin/work', ok=True)
    if r.returncode:
        raise Stop('could not read the "work" branch: ' + r.stderr.strip()[-300:])


def common(a, b):
    """the clones are shallow: get more history until the two sides meet"""
    for _ in range(6):
        if git('merge-base', a, b, ok=True).returncode == 0:
            return
        git('fetch', '-q', '--deepen=300', 'origin', 'main', 'work')
    raise Stop('"work" and "main" share no history')


def merged(a, b):
    """the files of a and b joined, without touching any folder; stops when both changed the same lines"""
    common(a, b)
    r = git('merge-tree', '--write-tree', '--name-only', '--no-messages', a, b, ok=True)
    if r.returncode:
        names = [n for n in r.stdout.splitlines()[1:] if n]
        raise Stop('"work" and "main" changed the same lines in: ' + ', '.join(names) + '\n'
                   + '\n'.join('  last push to it on work: ' + one(c) for n in names if (c := git('log', '-1', '--format=%H', f'{a}..{b}', '--', n)))
                   + '\nThe chat that pushed it: git pull --no-rebase origin work, then git pull --no-rebase origin main, sort out those lines, push to work again.')
    return r.stdout.split()[0]


def commit(tree, parents, msg):
    return git('commit-tree', tree, *[x for p in parents for x in ('-p', p)], stdin=msg)


# ---------- did anything vanish or break in the files? ----------
def files(rev):
    return {l.split('\t', 1)[1]: (l.split()[2], int(l.split()[3])) for l in git('ls-tree', '-r', '-l', rev).splitlines()}


def load(rev, name):
    r = git('show', f'{rev}:{name}', ok=True)
    return json.loads(r.stdout) if r.returncode == 0 else {}


def layers(rev):
    """every layer and project visitors can see, with its plot count, by name"""
    out = {}
    for c in load(rev, 'index.json') or []:
        if not c.get('hidden'):
            out['layer ' + c['slug']] = c.get('plots') or 0
    for s, ps in load(rev, 'sector_projects.json').items():
        for p in ps:
            out[f"project {s}|{p['id']}"] = 0
    for k in load(rev, 'extra_plots.json'):
        out['extra plots ' + k] = 0
    html = git('show', f'{rev}:index.html', ok=True).stdout
    for src in re.findall(r'<script[^>]* src="([^":?]+)', html):
        out['script ' + src] = 0
    for t in re.findall(r"url:'([\w.-]+\.pmtiles)", html):
        out['tiles ' + t] = 0
    for m in re.findall(r'/\*FIXB slugs:([^*]*)\*/', html):
        for s in m.split(','):
            out['fixed layer ' + s.strip()] = 0
    return out


def file_check(live, new):
    """list of (what, file, problem)"""
    bad, a, b = [], files(live), files(new)
    agreed = set(x.strip() for x in re.findall(r'^Removes:\s*(.+)$', git('log', '--format=%B', f'{live}..{new}'), re.M))
    for f in a.keys() - b.keys():
        if f not in agreed and not f.endswith('.pyc'):
            bad.append(('file gone', f, 'is on the live site but not in this update'))
    for f in b:
        if f in a and a[f][0] == b[f][0]:
            continue
        ext = f.rsplit('.', 1)[-1]
        if f in a and ext in ('json', 'pmtiles', 'js', 'html') and a[f][1] > 20000 and b[f][1] < a[f][1] / 2 and f not in agreed:
            bad.append(('file shrank', f, f'lost more than half of itself ({a[f][1] // 1000} KB, now {b[f][1] // 1000} KB)'))
        if b[f][1] > 95e6:
            bad.append(('file too big', f, 'GitHub refuses files over 100 MB'))
        if ext == 'pmtiles':
            if subprocess.run(['git', 'cat-file', 'blob', b[f][0]], capture_output=True).stdout[:7] != b'PMTiles':
                bad.append(('broken file', f, 'is not a map tiles file'))
        elif ext in ('json', 'js', 'html', 'css'):
            text = subprocess.run(['git', 'cat-file', 'blob', b[f][0]], capture_output=True).stdout.decode('utf-8', 'replace')
            if re.search(r'^(<{7} |>{7} )', text, re.M):
                bad.append(('broken file', f, 'has unfinished merge marks in it'))
            elif ext == 'json':
                try:
                    json.loads(text)
                except ValueError as e:
                    bad.append(('broken file', f, f'cannot be read: {e}'))
    if not any(k == 'broken file' for k, *_ in bad):
        la, lb = layers(live), layers(new)
        for n in la:
            src = 'index.json' if n.startswith('layer') else 'sector_projects.json' if n.startswith('project') else 'extra_plots.json' if n.startswith('extra') else 'index.html'
            short = n.split(' ', 1)[1]
            if {n, short} & agreed:
                continue
            if n not in lb:
                bad.append(('vanished', src, f'{n} is on the live site but gone or hidden in this update'))
            elif la[n] > 50 and lb[n] < la[n] * .8:
                bad.append(('plots lost', src, f'{n} had {la[n]} plots, now {lb[n]}'))
    mb = sum(s for _, s in b.values()) / 1e6
    print(f'  site size {mb:.0f} MB of 1,000' + (' - getting full' if mb > WARN_MB else ''))
    if mb > LIMIT_MB:
        bad.append(('site too big', '', f'{mb:.0f} MB; GitHub Pages stops at 1,000'))
    return bad


# ---------- tests and blame ----------
def phone_check(rev, say=print):
    """the phone chat's own test, tools/phone_check.py. None: it could not run on this machine"""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        if not os.path.exists(pw.webkit.executable_path):
            say('  NOT RUN: it needs Playwright\'s own WebKit, which is not on this machine')
            return None
    code = subprocess.run(['git', 'show', f'{rev}:tools/phone_check.py'], capture_output=True)
    if code.returncode:
        return [('phone_check.py', 'tools/phone_check.py is gone')]
    with site_check.Site(rev) as s, tempfile.TemporaryDirectory() as d:
        (Path(d) / 'phone_check.py').write_bytes(code.stdout)
        r = subprocess.run([sys.executable, d + '/phone_check.py', s.url], capture_output=True, text=True, timeout=900)
    out = (r.stdout + r.stderr).strip()
    say('\n'.join('  ' + l for l in out.splitlines()[-25:]))
    return [] if r.returncode == 0 else [('phone_check.py', out[-300:])]


def blame_files(bad, live, new):
    for what, f, why in bad:
        print(f'  FAIL {what}: {f} {why}')
        c = f and git('log', '-1', '--no-merges', '--format=%H', f'{live}..{new}', '--', f)
        if c:
            print('       pushed by ' + one(c))
    gone = [f for k, f, w in bad if k in ('file gone', 'file shrank')] + \
           [re.match(r'.*?\b(?:layer|project|plots|script|tiles) (.+?) (?:is on|had) ', w)[1] for k, f, w in bad if k in ('vanished', 'plots lost')]
    if gone:
        print('  If this was meant, say so in a commit message on "work" (an empty commit will do), one line each:')
        print('\n'.join('    Removes: ' + g for g in gone))


def blame_page(step, live, new, test):
    """tries the pushes one half at a time until the first one that fails is left"""
    todo = git('rev-list', '--first-parent', '--reverse', f'{live}..{new}').split()
    if not todo:
        return
    print(f'  looking for the push that broke "{step}" among {len(todo)}')
    if test(live):
        print('  -> the live site fails this too: no push here caused it, and it needs fixing first')
        return
    lo, hi = 0, len(todo) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        lo, hi = (lo, mid) if test(todo[mid]) else (mid + 1, hi)
    print('  -> broken by ' + one(todo[lo]))


def quiet(*_):
    pass


def passes(live, new, tip):
    """tip: the newest push itself, used to find who broke it"""
    print('1. Files, layers and size')
    bad = file_check(live, new)
    if bad:
        blame_files(bad, live, new)
        return False
    print('  ok')
    print('2. Desktop (Chromium)')
    bad = site_check.desktop(new, live)
    if bad:
        step = bad[0][0]
        only = 'page opens' if step in ('area list', 'missing files') else step
        blame_page(step, live, tip, lambda c: any(n == step for n, _ in site_check.desktop(c, live if step == 'area list' else None, quiet, only)))
        return False
    print('3. iPhone size (WebKit, the engine of Safari)')
    bad = site_check.iphone(new)
    if bad:
        step = bad[0][0]
        only = 'page opens' if step == 'missing files' else step
        blame_page(step, live, tip, lambda c: any(n == step for n, _ in site_check.iphone(c, quiet, only)))
        return False
    print('4. tools/phone_check.py')
    if phone_check(new):
        blame_page('phone_check.py', live, tip, lambda c: bool(phone_check(c, quiet)))
        return False
    return True


# ---------- commands ----------
def release():
    for turn in range(3):
        fetch()
        live, work = git('rev-parse', 'origin/main'), git('rev-parse', 'origin/work')
        tree = merged(live, work)
        todo = git('log', '--no-merges', '--format=- %s (%h)', f'{live}..{work}').splitlines()
        if not todo or tree == git('rev-parse', live + '^{tree}'):
            print('Nothing new on "work". The live site is up to date.')
            return 0
        print(f'Testing {len(todo)} update(s), newest: {one(work)}')
        new = commit(tree, [live, work], f'Release: {len(todo)} update{"s" if len(todo) > 1 else ""}\n\n' + '\n'.join(todo) + f'\n\n{MARK}\n')
        if not passes(live, new, work):
            print('\nSTOPPED. The live site was left alone.')
            return 1
        if git('push', '-q', 'origin', f'{new}:refs/heads/main', ok=True).returncode == 0:
            git('push', '-q', 'origin', f'{new}:refs/heads/work', ok=True)   # fails harmlessly if someone pushed meanwhile
            print(f'\nPUBLISHED as {new[:7]}. Visitors see it in 1 to 3 minutes.')
            return 0
        print('\nSomeone updated main during the test. Testing again with that included.')
    print('\nSTOPPED. Main kept changing during the tests; nothing was published. Run it again later.')
    return 1


def undo(to=None, dry=False):
    for turn in range(3):
        fetch()
        live = git('rev-parse', 'origin/main')
        tree = lambda c: git('rev-parse', c + '^{tree}')
        if to:
            good = git('rev-parse', to + '^{commit}')
        else:
            for _ in range(4):
                tested = git('log', '--first-parent', '--format=%H', '--fixed-strings', f'--grep={MARK}', live).split()
                now = [i for i, c in enumerate(tested) if tree(c) == tree(live)]
                tested = tested[now[-1] + 1:] if now else tested
                if tested:
                    break
                git('fetch', '-q', '--deepen=300', 'origin', 'main', ok=True)
            if not tested:
                raise Stop('no earlier tested version yet. To go back to a version you choose: python3 tools/release.py undo <commit>')
            good = tested[0]
        if tree(good) == tree(live):
            print('The live site is already that version.')
            return 0
        print('Going back to ' + one(good))
        common(good, live)
        print('This takes off the live site:\n' + git('log', '--no-merges', '--format=- %s (%h, %an)', f'{good}..{live}'))
        if dry:
            print('Nothing was changed.')
            return 0
        new = commit(tree(good), [live], f'Undo: back to {good[:7]}\n\nThe updates since then are kept in the history and can be fixed and sent again.\n')
        if git('push', '-q', 'origin', f'{new}:refs/heads/main', ok=True).returncode:
            continue
        print(f'DONE as {new[:7]}. Visitors see the old version in 1 to 3 minutes.')
        try:   # take it off "work" too, or the next release would bring it back
            work = git('rev-parse', 'origin/work')
            both = commit(merged(new, work), [work, new], 'Undo on work too\n')
            git('push', '-q', 'origin', f'{both}:refs/heads/work')
        except Stop as e:
            print(f'But "work" still has the undone updates; fix that before the next release. {e}')
        return 0
    raise Stop('main kept changing; run it again')


def main(a):
    git('rev-parse', '--git-dir')
    if not a:
        return release()
    if a[0] == 'check' and len(a) < 3:
        git('fetch', '-q', 'origin', '+refs/heads/main:refs/remotes/origin/main')
        rev = git('rev-parse', (a[1] if len(a) > 1 else 'HEAD') + '^{commit}')
        live = git('rev-parse', 'origin/main')
        common(live, rev)
        new = commit(merged(live, rev), [live, rev], 'test only\n')
        ok = passes(live, new, rev)
        print('\nPASS' if ok else '\nFAIL', '- nothing was published, this was only a test')
        return 0 if ok else 1
    if a[0] == 'undo':
        rest = [x for x in a[1:] if x != '--dry-run']
        if len(rest) < 2 and not any(x.startswith('-') for x in rest):
            return undo(rest[0] if rest else None, '--dry-run' in a)
    print(__doc__)
    return 2


if __name__ == '__main__':
    try:
        sys.exit(main(sys.argv[1:]))
    except (Stop, site_check.Cannot) as e:
        print(f'\nSTOPPED. The live site was left alone. {e}')
        sys.exit(1)
