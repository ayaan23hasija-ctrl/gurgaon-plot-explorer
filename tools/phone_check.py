#!/usr/bin/env python3
"""Quick phone check (about 40 seconds). Run it before publishing index.html or any shared .js file, and after on the live site.

  python3 tools/phone_check.py            checks the files in this folder
  python3 tools/phone_check.py --live     checks the published site
  python3 tools/phone_check.py --break    also makes each data file fail in turn: map, search and clicks must survive

First time: pip install playwright && python3 -m playwright install webkit
Opens the page in WebKit (the iPhone Safari engine) at iPhone size. Prints OK or FAIL, exit code 1 on a failure."""
import sys, os, re, io, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIVE = 'https://ayaan23hasija-ctrl.github.io/gurgaon-plot-explorer/index.html'

class H(http.server.SimpleHTTPRequestHandler):
    """plain file server that also answers part requests, which the .pmtiles files need"""
    protocol_version = 'HTTP/1.1'
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def send_head(self):
        m, p = re.match(r'bytes=(\d+)-(\d*)', self.headers.get('Range') or ''), self.translate_path(self.path)
        if not m or not os.path.isfile(p): return super().send_head()
        n = os.path.getsize(p); a = int(m[1]); b = min(int(m[2] or n - 1), n - 1)
        with open(p, 'rb') as f: f.seek(a); d = f.read(b - a + 1)
        self.send_response(206); self.send_header('Content-Range', f'bytes {a}-{b}/{n}'); self.send_header('Content-Length', str(len(d))); self.end_headers(); return io.BytesIO(d)

def check(pw, url, broken=None):
    bad, br = [], pw.webkit.launch()
    dev = {k: v for k, v in pw.devices['iPhone 14'].items() if k != 'default_browser_type'}
    p = br.new_context(**dev).new_page(); p.set_default_timeout(25000)
    p.on('pageerror', lambda e: bad.append('error on the page: ' + str(e)[:200]))
    if broken: p.route(re.compile(re.escape(broken)), lambda r: r.abort())
    def step(name, f):
        try: f()
        except Exception as e: bad.append(name + ': ' + str(e).split('\n')[0][:160])
    def opened():
        p.goto(url); p.wait_for_function("()=>window.map&&document.querySelectorAll('.leaflet-tile-loaded').length>2")
    def areas(): p.wait_for_function("()=>document.getElementById('area').options.length>100")
    def far(): p.wait_for_function("()=>document.querySelectorAll('.leaflet-far-pane path').length>100")
    def go(t): p.click('#q'); p.fill('#q', ''); p.type('#q', t, delay=25); p.wait_for_timeout(1500); p.keyboard.press('Enter')
    def search():
        go('Sector 45'); p.wait_for_function("()=>document.getElementById('area').value==='Sector 45'&&map.getZoom()>=14"); p.wait_for_timeout(2500)
        top = p.evaluate("()=>{const q=document.getElementById('q'),b=q.getBoundingClientRect();return document.elementFromPoint(b.left+60,b.top+b.height/2)===q}")
        if not top: raise Exception('the search box is covered')
    def click():
        x = p.locator('#rcard.on .rx, #lst.on .lx')
        if x.count(): x.first.click()
        p.evaluate("()=>{map.setView([28.4445,77.0665],18,{animate:false})}"); p.wait_for_timeout(5000)
        v = p.viewport_size; p.touchscreen.tap(v['width'] * .55, v['height'] * .42)
        p.wait_for_function("()=>{const e=document.querySelector('.leaflet-popup .hc, #soccard.on');return e&&e.textContent.length>20}")
    step('the map does not show', opened)
    if broken != 'index.json': step('the area list is empty', areas)
    if not broken: step('no sector outlines on the far map', far)
    if broken != 'index.json': step('searching Sector 45', search)
    step('tapping a plot in Sector 45', click)
    br.close(); return bad

def main():
    a = sys.argv[1:]; url = next((x for x in a if x.startswith('http')), LIVE if '--live' in a else None)
    if not url:
        s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=s.serve_forever, daemon=True).start(); url = f'http://127.0.0.1:{s.server_port}/index.html'
    ONLY = [x[7:] for x in a if x.startswith('--only=')]; runs = ONLY or [None] + (['sector_projects.json', 'sector_plans.json', 'boundaries.json', 'apartments.json', 'society_details.json', 'sector_cards.json', 'hide_plots.json', 'brochure_photos.json', 'developers.json', 'streets.json', 'home_ads.json', 'index.json', 'light.js', 'phone.js', 'ux.js', 'area-picker.js', 'search.js', 'house-find.js', 'society-cards.js', 'house-card.js', 'house-price.js', 'share.js', 'house-page.js', 'for-sale.js', 'saved.js', 'portals.js', 'protomaps', '.pmtiles'] if '--break' in a else [])
    fail = 0
    with sync_playwright() as pw:
        for b in runs:
            bad = check(pw, url, b); fail += bool(bad); print('FAIL' if bad else 'OK  ', 'without ' + b if b else url, *['\n       - ' + x for x in bad], flush=True)
    print('\nDo not publish: fix the lines above first.' if fail else '\nAll good.'); sys.exit(bool(fail))
main()
