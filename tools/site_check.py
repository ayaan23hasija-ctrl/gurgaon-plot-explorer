#!/usr/bin/env python3
"""Uses the site like a visitor and says what is broken. Called by tools/release.py; see PUBLISHING.md.

  python3 tools/site_check.py [commit]           test that commit at desktop size in Chromium (default: HEAD, your last local commit)
  python3 tools/site_check.py --iphone [commit]  the same visit at iPhone size in WebKit, the engine of Safari

The site is served on this machine straight from git, so what is tested is exactly what would be published.
Map photos and street tiles are replaced by a plain picture, so a slow tile server can't fail a good update.
"""
import glob, http.server, json, os, random, re, shutil, signal, struct, subprocess, sys, tempfile, threading, time, traceback, urllib.error, urllib.request, zlib
from urllib.parse import unquote, urlsplit

TYPES = {'html': 'text/html; charset=utf-8', 'js': 'text/javascript; charset=utf-8', 'json': 'application/json', 'css': 'text/css',
         'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp', 'svg': 'image/svg+xml'}
# runs before the site's own code: keeps every error the page throws
CATCH = b"""<script>window.__errs=[];addEventListener('error',e=>{if(e.message)__errs.push(e.message+' @'+(e.filename||'').split('/').pop()+':'+e.lineno)});
addEventListener('unhandledrejection',e=>__errs.push('promise: '+(e.reason&&e.reason.message||e.reason)));
window.__said=[];for(const k of ['warn','error']){const f=console[k];console[k]=(...a)=>{__said.push(a.map(x=>x&&x.message||String(x)).join(' ').slice(0,200));f.apply(console,a)}}</script>"""
LIBS = {}


def git(*a, **k):
    return subprocess.run(['git', *a], check=True, capture_output=True, **k).stdout


def tile():
    """a 256 px picture, so the browser spends the memory a real map tile would"""
    raw = b''.join(b'\0' + bytes(v for x in range(256) for v in (200 + x % 8, 210 + y % 8, 205)) for y in range(256))
    part = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    return b'\x89PNG\r\n\x1a\n' + part(b'IHDR', struct.pack('>IIBBBBB', 256, 256, 8, 2, 0, 0, 0)) + part(b'IDAT', zlib.compress(raw)) + part(b'IEND', b'')


TILE = tile()


def library(url):
    """the map code the page loads from unpkg.com; kept, because one dropped download must not fail a good update"""
    for wait in (1, 3, 9, 0):
        if url not in LIBS:
            try:
                LIBS[url] = urllib.request.urlopen(url, timeout=20).read()
            except Exception as e:
                if not wait:
                    raise OSError(str(e)) from e
                time.sleep(wait)
    return LIBS[url]


class Cannot(Exception):
    """the test itself could not be done; says nothing about the update"""


class Site:
    """with Site('abc123') as s: the files of that commit are at s.url; s.missing lists files the page asked for and didn't get"""

    def __init__(self, rev='HEAD'):
        self.rev = git('rev-parse', rev + '^{commit}').decode().strip()
        self.files = dict(reversed(l.split(b' ')[2].split(b'\t', 1)) for l in git('ls-tree', '-r', '-z', self.rev).split(b'\0') if l)
        self.files = {k.decode(): v.decode() for k, v in self.files.items()}
        self.missing, self.lib_errors, self.cache, self.lock = [], [], {}, threading.Lock()

    def read(self, name):
        sha = self.files.get(name)
        if sha is None:
            return None
        with self.lock:
            if sha not in self.cache:
                self.cache[sha] = git('cat-file', 'blob', sha)
            return self.cache[sha]

    def __enter__(self):
        site = self

        class H(http.server.BaseHTTPRequestHandler):
            protocol_version = 'HTTP/1.1'
            log_message = lambda *a: None

            def do_HEAD(self):
                self.do_GET()

            def do_GET(self):
                path = unquote(urlsplit(self.path).path).lstrip('/')
                if path.startswith('__tile/'):
                    return self.out(200, 'image/png', TILE)
                if path.startswith('__lib/'):
                    url = 'https://unpkg.com/' + path[6:]
                    try:
                        return self.out(200, TYPES.get(path.rsplit('.', 1)[-1], 'application/octet-stream'), library(url))
                    except OSError as e:
                        site.lib_errors.append(f'{url}: {e}')
                        return self.out(502, 'text/plain', b'')
                if path == '__phone':
                    return self.out(200, TYPES['html'], b'<!DOCTYPE html><body style="margin:0;overflow:hidden"><iframe src="/" style="border:0;width:390px;height:780px"></iframe>')
                if path == '' or path.endswith('/'):
                    path += 'index.html'
                body = site.read(path)
                if body is None:
                    if path != 'favicon.ico':
                        site.missing.append(path)
                    return self.out(404, 'text/plain', b'not found')
                ext = path.rsplit('.', 1)[-1].lower()
                if ext in ('html', 'js'):
                    body = body.replace(b'https://unpkg.com/', b'/__lib/').replace(b'https://server.arcgisonline.com/', b'/__tile/')
                if ext == 'html':
                    body = body.replace(b'<head>', b'<head>' + CATCH, 1)
                self.out(200, TYPES.get(ext, 'application/octet-stream'), body)

            def out(self, code, kind, body):
                size, rng = len(body), re.match(r'bytes=(\d+)-(\d*)$', self.headers.get('Range', ''))
                if code == 200 and rng and int(rng[1]) < size:   # the map's plot tiles are read in slices
                    a, b = int(rng[1]), min(int(rng[2] or size - 1), size - 1)
                    code, body = 206, body[a:b + 1]
                try:
                    self.send_response(code)
                    self.send_header('Content-Type', kind)
                    self.send_header('Content-Length', str(len(body)))
                    self.send_header('Accept-Ranges', 'bytes')
                    self.send_header('Last-Modified', 'Thu, 01 Jan 2026 00:00:00 GMT')
                    if code == 206:
                        self.send_header('Content-Range', f'bytes {a}-{b}/{size}')
                    self.end_headers()
                    if self.command != 'HEAD':
                        self.wfile.write(body)
                except (BrokenPipeError, ConnectionResetError):
                    pass

        self.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
        self.srv.daemon_threads = True
        self.srv.handle_error = lambda *a: None   # a browser hanging up early is normal
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.url = f'http://127.0.0.1:{self.srv.server_address[1]}/'
        return self

    def __exit__(self, *a):
        self.srv.shutdown()
        self.srv.server_close()


class Bad(Exception):
    """something a visitor would notice"""


AREA = "document.getElementById('area').value"
CARD = "(document.querySelector('.leaflet-popup .hc')||{}).innerText||''"
SIDE = "(e=>e.classList.contains('on')?e.innerText:'')(document.getElementById('rcard'))"


PLOT = "(l.getBounds&&(l._no!==undefined||l._p&&l._p.L==='plots'))"


class Visitor:
    def __init__(self, page, url):
        self.p, self.url = page, url

    def js(self, code):
        return self.p.evaluate(code)

    def wait(self, code, why, secs=30):
        """code must become true; the page must also keep answering"""
        try:
            self.p.wait_for_function(code, timeout=secs * 1000, polling=200)
        except Exception as e:
            raise Bad(why) from e

    def still(self):
        """until the map has stopped moving"""
        last = None
        for _ in range(40):
            now = self.js("map.getCenter().toString()+map.getZoom()+(map._animatingZoom||'')")
            if now == last:
                return
            last = now
            self.p.wait_for_timeout(300)

    def open(self):
        self.p.goto(self.url, wait_until='load', timeout=60000)
        self.wait("window.map&&document.getElementById('area').options.length>1", 'the map or the list of areas never appeared', 45)
        self.p.wait_for_timeout(2500)   # the page fetches its project list after about a second

    def search(self, text):
        self.js('map.closePopup();0')
        q = self.p.locator('#q')
        q.fill('', timeout=10000)
        q.press_sequentially(text, delay=15, timeout=20000)
        q.press('Enter', timeout=10000)

    def colony(self, text, area, least):
        """its plots must be drawn on the screen; area is what the Area button may then say (any of these)"""
        self.search(text)
        self.wait(f"{json.dumps(area)}.includes({AREA})&&(()=>{{let n=0;const v=map.getBounds();map.eachLayer(l=>{{if({PLOT}&&l.getBounds().isValid()&&v.contains(l.getBounds().getCenter()))n++}});return n>={least}}})()",
                  f'searching "{text}" did not show its plots on the map')
        self.still()

    def project(self, text):
        self.search(text)
        self.wait(f"{SIDE}.toLowerCase().includes({json.dumps(text.lower())})", f'searching "{text}" did not open its card')
        self.still()
        self.js("document.querySelector('#rcard .rx').click()")

    def house(self, text, number):
        self.search(text)
        self.wait(f"({CARD}).split('\\n').slice(0,4).join(' ').includes({json.dumps(number)})", f'searching "{text}" did not open house {number}')
        self.still()

    def pick(self, area):
        """through the Area button, as people do"""
        self.js('map.closePopup();0')
        if not self.p.locator('#areab').count():
            raise Bad('the Area button is missing')
        folded = self.js("!document.getElementById('areab').getClientRects().length")
        if folded:   # on a phone the button is behind Filters, and an open card hides both
            self.js("document.querySelectorAll('#rcard.on .rx,#lst.on .lx').forEach(b=>b.click())")
            self.p.wait_for_timeout(500)
            self.p.locator('#min').click(timeout=10000)
        self.p.locator('#areab').click(timeout=10000)
        self.p.locator('#apk input').fill(area, timeout=10000)
        self.p.locator(f'#apk .l button[aria-label="{area}"]').first.click(timeout=10000)
        self.wait(f"{AREA}==={json.dumps(area)}&&/^[1-9]/.test(document.getElementById('cnt').textContent)", f'picking {area} showed nothing')
        if folded:
            self.js("document.getElementById('panel').classList.contains('min')||document.getElementById('min').click()")
        self.p.wait_for_timeout(1500)
        self.still()

    def taps(self, n, seed):
        """taps n random plots of the open area; each must open a card with its size (a 'Loading' or 'nothing here' card is not enough)"""
        self.js('map.setZoom(17,{animate:false});0')   # plots from official plans show from here
        self.p.wait_for_timeout(1000)
        pts = self.js("""()=>{const o=[];map.eachLayer(l=>{if(%s){const b=l.getBounds();if(!b.isValid())return;const c=b.getCenter();o.push([c.lat,c.lng])}});return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}""" % PLOT)
        if len(pts) < n:
            raise Bad(f'{self.js(AREA)}: only {len(pts)} plots to tap')
        area = self.js(AREA)
        for lat, lng in random.Random(seed).sample(pts, n):
            for go in (1, 2):   # a second try, as a person would
                self.js(f"map.closePopup();document.querySelectorAll('#rcard.on .rx,#lst.on .lx').forEach(b=>b.click());map.setView([{lat},{lng}],18,{{animate:false}});0")
                self.p.wait_for_timeout(500)
                # bring the plot to a spot no panel covers
                x, y = self.js(f"""(()=>{{const s=map.getSize(),hit=(x,y)=>{{const e=document.elementFromPoint(x,y);return e&&document.getElementById('map').contains(e)&&!e.closest('.leaflet-control')}};
                  let to=null;for(const fy of[.35,.25,.5,.15,.65])for(const fx of[.5,.65,.8])if(!to&&hit(s.x*fx,s.y*fy))to=[s.x*fx,s.y*fy];if(!to)return[-1,-1];
                  const p=map.latLngToContainerPoint([{lat},{lng}]);map.panBy([p.x-to[0],p.y-to[1]],{{animate:false}});const q=map.latLngToContainerPoint([{lat},{lng}]);return[q.x,q.y]}})()""")
                if x < 0:
                    raise Bad('no free part of the map to tap: panels cover it')
                self.p.wait_for_timeout(300)
                self.p.mouse.click(x, y)
                try:
                    self.wait(f"/sq (yd|m|ft)/.test({CARD})", '', 10)
                    break
                except Bad:
                    if go == 2:
                        raise Bad(f'tapping a plot in {area} at {lat:.5f},{lng:.5f} did not open its card')

    def zoom_out(self):
        area = self.js(AREA)
        for z in range(17, 9, -1):
            t = time.time()
            self.js(f'map.setZoom({z});0')
            self.still()
            if time.time() - t > 15:
                raise Bad(f'zooming out with {area} open froze the page at zoom {z}')
        if self.js(AREA) != area:
            raise Bad('zooming out lost the picked area')

    def memory(self, heap):
        """three rounds of the same areas: a healthy page stops growing after the first"""
        seen = []
        for _ in range(3):
            for a in ('DLF Phase 2', 'Sector 46', 'South City I', 'Sohna Sector 2'):
                self.js(f"(()=>{{const s=document.getElementById('area');s.value={json.dumps(a)};s.dispatchEvent(new Event('change'))}})()")
                self.wait(f"{AREA}==={json.dumps(a)}&&/^[1-9]/.test(document.getElementById('cnt').textContent)", f'{a} did not open during the memory test')
                self.still()
                self.js('map.setZoom(13);0')
                self.still()
            seen.append(round(heap()))
        if seen[2] > seen[0] + self.grow or seen[2] > self.most:
            raise Bad(f'memory keeps growing: {seen} MB after each round')
        return f'{seen} MB'


def steps(v, heap):
    """each one stands on its own, so a single one can be run again to find the push that broke it"""
    dlf = lambda: v.colony('DLF Phase 1', ['DLF Phase 1', 'Sector 28'], 500)
    return [
        ('page opens', v.open),
        ('colony search', dlf),
        ('5 plot taps, DLF Phase 1', lambda: (v.pick('DLF Phase 1'), v.taps(5, 1))),
        ('zoom out with an area picked', lambda: (v.pick('DLF Phase 1'), v.zoom_out())),
        ('project search', lambda: v.project('Pioneer Araya')),
        ('house search 1', lambda: v.house('A-1082 Sushant Lok 1', '1082')),
        ('house search 2', lambda: v.house('2541 Sector 46', '2541')),
        ('5 plot taps, Sector 46', lambda: (v.colony('Sector 46', ['Sector 46'], 500), v.taps(5, 2))),
        ('5 plot taps, South City I', lambda: (v.colony('South City 1', ['South City I'], 300), v.taps(5, 3))),
        ('Sohna, and 5 plot taps there', lambda: (v.pick('Sohna Sector 2'), v.taps(5, 4))),
        ('memory steady', lambda: v.memory(heap)),
    ]


def area_list(rev, browser):
    with Site(rev) as s:
        page = browser.new_page()
        try:
            v = Visitor(page, s.url)
            v.open()
            return v.js("[...document.getElementById('area').options].map(o=>o.textContent)")
        finally:
            page.close()


def visit(page, site, size, crashed, say, only, most=700, grow=40):
    """goes through the steps; list of (step, what went wrong). size() is the memory in use, in MB"""
    bad, v, seen = [], Visitor(page, site.url), 0
    v.most, v.grow = most, grow
    for name, go in steps(v, size):
        if only and name not in (only, 'page opens'):
            continue
        t, why, note = time.time(), None, ''
        try:
            note = go()
        except Cannot:
            raise
        except Bad as e:
            why = str(e)
        except Exception as e:
            why = (str(e) or type(e).__name__).splitlines()[0]
        if crashed():
            why = 'the page crashed' + (f' ({why})' if why else '')
        else:
            try:
                errs = v.js('window.__errs||[]')
                if errs[seen:]:
                    why = (why + '; ' if why else '') + 'page error: ' + ' | '.join(dict.fromkeys(errs[seen:]))[:400]
                seen = len(errs)
                said = v.js('window.__said?__said.splice(0):[]')
                if why and said:
                    why += '; the page also said: ' + ' | '.join(dict.fromkeys(said))[:300]
            except Exception:
                why = why or 'the page stopped answering'
        say(f"  {'FAIL' if why else 'ok  '} {name} ({time.time() - t:.0f}s) {why or (note if isinstance(note, str) else '')}")
        if why:
            bad.append((name, why))
        if crashed() or (why and name == 'page opens'):
            break   # nothing after this can work
    if site.lib_errors:
        raise Cannot('the map code could not be downloaded, so nothing was really tested: ' + site.lib_errors[0])
    # data cells in folders may rightly not exist; code, tiles and top-level data may not be missing
    missing = sorted({m for m in site.missing if '/' not in m or re.search(r'\.(js|css|html|pmtiles)$', m)})
    if missing:
        bad.append(('missing files', 'the page asks for files that are not there: ' + ', '.join(missing[:10])))
        say('  FAIL missing files: ' + bad[-1][1])
    return bad


def desktop(rev, live=None, say=print, only=None):
    """empty list means all good"""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw, Site(rev) as site:
        b = pw.chromium.launch()
        page = b.new_page(viewport={'width': 1366, 'height': 768})
        dead = []
        page.on('crash', lambda *_: dead.append(1))
        cdp = page.context.new_cdp_session(page)

        def heap():
            cdp.send('HeapProfiler.collectGarbage')
            return cdp.send('Runtime.getHeapUsage')['usedSize'] / 1e6
        bad = visit(page, site, heap, lambda: dead, say, only)
        if live and not dead and not any(n == 'page opens' for n, _ in bad):
            gone = set(area_list(live, b)) - set(area_list(rev, b))
            say(f"  {'FAIL' if gone else 'ok  '} every area in the live list is still there")
            if gone:
                bad.append(('area list', 'areas gone from the list: ' + ', '.join(sorted(gone)[:12])))
        b.close()
    return bad


# ---------- iPhone: Ubuntu's own build of WebKit on a screen the size of an iPhone ----------
class Phone:
    """the few page commands Visitor uses, spoken to WebKit over its standard remote control (WebDriver)"""

    def __enter__(self):
        if not (shutil.which('WebKitWebDriver') and shutil.which('Xvfb')):
            if os.geteuid() == 0:
                for c in (['apt-get', 'update', '-qq'], ['apt-get', 'install', '-y', '-qq', 'webkit2gtk-driver', 'xvfb']):
                    subprocess.run(c, capture_output=True)
            if not shutil.which('WebKitWebDriver') or not shutil.which('Xvfb'):
                raise Cannot('WebKit is not on this machine: apt-get install webkit2gtk-driver xvfb')
        self.home, self.pid = tempfile.mkdtemp(), None
        r, w = os.pipe()
        self.x = subprocess.Popen(['Xvfb', '-displayfd', str(w), '-screen', '0', '780x1688x24'], pass_fds=[w], stderr=subprocess.DEVNULL)
        os.close(w)
        screen = os.read(r, 20).decode().strip()
        os.close(r)
        env = {**os.environ, 'DISPLAY': ':' + screen, 'GDK_SCALE': '2', 'GDK_BACKEND': 'x11', 'XDG_DATA_HOME': self.home, 'XDG_CACHE_HOME': self.home,
               'LIBGL_ALWAYS_SOFTWARE': '1', 'NO_AT_BRIDGE': '1'}
        self.port = random.randint(20000, 40000)
        self.d = subprocess.Popen(['WebKitWebDriver', '-p', str(self.port)], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        self.base = ''
        exe = (glob.glob('/usr/lib/*/webkit2gtk-4.1/MiniBrowser') + [''])[0]
        ask = {'capabilities': {'alwaysMatch': {'webkitgtk:browserOptions': {'binary': exe, 'args': ['--automation']}}}}
        for i in range(20):
            try:
                time.sleep(.5)
                self.base = '/session/' + self.cmd('POST', '/session', ask)['sessionId']
                break
            except urllib.error.URLError:
                if i == 19:
                    self.__exit__()
                    raise Cannot('WebKit did not start')
        self.cmd('POST', self.base + '/timeouts', {'script': 40000, 'pageLoad': 60000})
        self.cmd('POST', self.base + '/window/rect', {'x': 0, 'y': 0, 'width': 447, 'height': 844})
        return self

    def __exit__(self, *a):
        try:
            if self.base:
                self.cmd('DELETE', self.base)
        except Exception:
            pass
        for p in (self.d, self.x):
            p.terminate()
            p.wait()
        for pid in self.pages():   # it sometimes leaves its page running
            try:
                os.kill(pid, signal.SIGKILL)
            except OSError:
                pass
        shutil.rmtree(self.home, ignore_errors=True)

    def cmd(self, how, path, body=None):
        q = urllib.request.Request(f'http://127.0.0.1:{self.port}{path}', method=how, data=None if body is None else json.dumps(body).encode(),
                                   headers={'Content-Type': 'application/json'})
        try:
            return json.load(urllib.request.urlopen(q, timeout=90))['value']
        except urllib.error.HTTPError as e:
            v = json.load(e)['value']
            raise RuntimeError(f"{v.get('error')}: {v.get('message')}") from None

    def evaluate(self, code):
        return self.cmd('POST', self.base + '/execute/sync', {'script': 'const r=(0,eval)(arguments[0]);return typeof r==="function"?r():r', 'args': [code]})

    def wait_for_timeout(self, ms):
        time.sleep(ms / 1000)

    def wait_for_function(self, code, timeout=30000, polling=200):
        end = time.time() + timeout / 1000
        while not self.evaluate(f'!!({code})'):
            if time.time() > end:
                raise TimeoutError('waited too long')
            time.sleep(polling / 1000)

    def goto(self, url, **_):
        # this browser's window cannot be narrower than 447, so the site gets a frame of 390, an iPhone's width
        self.cmd('POST', self.base + '/url', {'url': url + '__phone'})
        self.cmd('POST', self.base + '/frame', {'id': 0})

    def locator(self, css):
        return Thing(self, css)

    @property
    def mouse(self):
        return self

    def click(self, x, y):
        self.cmd('POST', self.base + '/actions', {'actions': [{'type': 'pointer', 'id': 'finger', 'parameters': {'pointerType': 'mouse'}, 'actions': [
            {'type': 'pointerMove', 'duration': 0, 'x': round(x), 'y': round(y)}, {'type': 'pointerDown', 'button': 0}, {'type': 'pause', 'duration': 60}, {'type': 'pointerUp', 'button': 0}]}]})

    def memory(self):
        """MB used by the page's own process, the number an iPhone looks at when it kills a page"""
        return max([int(re.search(r'Pss:\s+(\d+)', open(f'/proc/{pid}/smaps_rollup').read())[1]) / 1000 for pid in self.pages()] or [0])

    def pages(self):
        """page processes started by this object, and no others"""
        out = []
        for p in glob.glob('/proc/[0-9]*/cmdline'):
            try:
                if b'WebKitWebProcess' in open(p, 'rb').read() and self.home.encode() in open(p.replace('cmdline', 'environ'), 'rb').read():
                    out.append(int(p.split('/')[2]))
            except OSError:
                pass
        return out


class Thing:
    def __init__(self, page, css):
        self.p, self.css, self.first = page, css, self

    def find(self, timeout=10000):
        end = time.time() + timeout / 1000
        while True:
            try:
                return '/element/' + list(self.p.cmd('POST', self.p.base + '/element', {'using': 'css selector', 'value': self.css}).values())[0]
            except RuntimeError:
                if time.time() > end:
                    raise Bad(f'{self.css} is not on the page') from None
                time.sleep(.2)

    def count(self):
        return self.p.evaluate(f'document.querySelectorAll({json.dumps(self.css)}).length')

    def click(self, timeout=10000):
        end = time.time() + timeout / 1000
        while True:
            try:
                return self.p.cmd('POST', self.p.base + self.find(timeout) + '/click', {})
            except RuntimeError as e:
                if time.time() > end:
                    raise Bad(f'{self.css} cannot be tapped: {e}') from None
                time.sleep(.3)

    def type(self, text):
        self.p.cmd('POST', self.p.base + self.find() + '/value', {'text': text})

    def fill(self, text, timeout=10000):
        self.click(timeout)
        self.p.cmd('POST', self.p.base + self.find() + '/clear', {})
        if text:
            self.type(text)

    def press_sequentially(self, text, **_):
        self.type(text)

    def press(self, key, **_):
        self.type({'Enter': '\ue007'}[key])


def iphone(rev, say=print, only=None):
    """empty list means all good"""
    with Site(rev) as site, Phone() as page:
        def dead():
            try:
                page.evaluate('1')
            except Exception:
                return True
        return visit(page, site, page.memory, dead, say, only, most=2200, grow=400)


if __name__ == '__main__':
    a = sys.argv[1:]
    test = iphone if '--iphone' in a else desktop
    try:
        bad = test(([x for x in a if x != '--iphone'] + ['HEAD'])[0])
    except Exception:
        traceback.print_exc()
        sys.exit(2)
    print('PASS' if not bad else 'FAIL')
    sys.exit(1 if bad else 0)
