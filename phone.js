/* 2 Jan 2027 user: on phones a slim search bar stays at the top of the map, also while a card or sheet is open, and a new search replaces the open card.
   Only moves and styles things that are already on the page; the search itself lives in search.js and index.html. Loads before search.js. */
(() => { try {
  const q = document.getElementById('q'); if (!q || Math.min(screen.width, screen.height) >= 700) return;
  document.documentElement.classList.add('ph');
  const css = `.ph #topq{position:fixed;z-index:1250;top:calc(8px + env(safe-area-inset-top,0px));left:10px;right:10px;background:#fff;border-radius:13px;box-shadow:0 2px 12px rgba(10,23,40,.28)}
.ph #topq #q{display:block;height:46px;margin:0;padding-right:48px;border:1px solid #cfd9e8;border-radius:13px;font-size:16px;text-overflow:ellipsis}
.ph #topq .qx{position:absolute;right:1px;top:1px;width:44px;height:44px;border:0;background:none;color:#5b6b86;font-size:23px;line-height:1;cursor:pointer}.ph #topq #q:placeholder-shown~.qx{display:none}
.ph #topq #sgx{margin:0;border:0;border-top:1px solid #e1e7ef;border-radius:0 0 13px 13px;max-height:min(310px,42dvh);overscroll-behavior:contain}
.ph .leaflet-top{top:calc(56px + env(safe-area-inset-top,0px))}.ph .leaflet-bar a{width:40px!important;height:40px!important;line-height:40px!important}.ph .bsw{min-height:40px;padding:8px 12px}
.ph .load{top:calc(64px + env(safe-area-inset-top,0px));left:62px}
.ph #soccard:not(.half){top:calc(62px + env(safe-area-inset-top,0px))!important;max-height:calc(100dvh - 74px - env(safe-area-inset-top,0px))}
.ph .hd button{min-width:44px;height:44px}.ph .panel.min #min{width:auto;padding:0 14px;background:#eaf1ff;color:#1d4fb8;font:650 14px system-ui,-apple-system,sans-serif}
.ph body:has(#rcard.on) .panel,.ph body.soc-pin .panel{display:none}.ph #rcard .rx,.ph #lst .lx{width:44px;height:44px}
.ph .panel.min{padding-bottom:10px}.ph .panel.min .hd{margin-bottom:8px}.ph .panel.min .brand small{display:none}@media(max-width:350px){.ph #seg i{display:none}}.ph .panel.min .body{display:block}.ph .panel.min .body>*:not(#seg):not(#rchips){display:none!important}.ph .panel.min #seg{margin-bottom:0}.ph .panel.min #rchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:8px -12px 0 0;padding-right:12px}.ph .panel.min #rchips button{flex:none}
.ph .leaflet-popup-content:has(.hc){max-height:calc(100dvh - 150px);overflow:hidden auto;overscroll-behavior:contain}.ph .leaflet-container a.leaflet-popup-close-button{width:44px;height:44px;line-height:44px;font-size:22px;z-index:2}
.ph #rst,.ph #devs{min-height:40px;padding:0 4px}.ph .panel summary{padding:10px 0}.ph .chips2 button{min-height:40px}
@media(min-width:701px){.ph #topq{right:auto;width:304px;left:56px}.ph .panel{top:62px;max-height:calc(100% - 74px)}.ph .leaflet-top{top:6px}.ph #lst,.ph #rcard{max-height:calc(100dvh - 24px)}.ph #soccard:not(.half),.ph #soccard.half{left:auto!important;right:12px;top:12px!important;bottom:auto;width:330px;max-height:calc(100dvh - 24px)}.ph body:has(#rcard.on) .panel,.ph body.soc-pin .panel{display:block}.ph .load{left:376px;transform:none;top:12px}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), {textContent: css}));
  const bar = Object.assign(document.createElement('div'), {id: 'topq'}); bar.setAttribute('role', 'search'); document.body.appendChild(bar); bar.appendChild(q); q.setAttribute('enterkeyhint', 'search');
  const x = Object.assign(document.createElement('button'), {type: 'button', className: 'qx', textContent: '\u00d7'}); x.setAttribute('aria-label', 'Clear search'); bar.appendChild(x);
  const safe = f => { try { f(); } catch (e) { console.warn('phone bar', e); } };
  x.onclick = () => { q.value = ''; q.focus(); q.dispatchEvent(new Event('input', {bubbles: true})); };
  q.addEventListener('focus', () => { const v = q.value; if (v) setTimeout(() => { if (document.activeElement === q && q.value === v) q.select(); }, 30); });
  const panel = document.getElementById('panel'), min = document.getElementById('min');
  const fold = () => { if (innerWidth <= 700 && panel && !panel.classList.contains('min')) min.click(); };
  const shut = () => { safe(() => window.map && map.closePopup()); safe(() => window.SocCard && SocCard.close()); safe(() => window.Lst && Lst.close()); safe(() => { document.getElementById('scard').style.display = 'none'; }); fold(); };
  /* both ways to start a search: Enter, or a tap on a suggestion. Runs before the search itself */
  document.addEventListener('keydown', e => { if (e.target === q && e.key === 'Enter' && q.value.trim()) { shut(); setTimeout(() => q.blur(), 0); } }, true);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#sgx button')) shut(); }, true);
  /* the folded panel says what it holds, not just "+" */
  if (min) { const lab = () => { const m = panel.classList.contains('min'), t = m ? 'Filters' : '\u2212'; if (min.textContent !== t) { min.textContent = t; min.setAttribute('aria-label', m ? 'Show filters and areas' : 'Hide filters'); min.setAttribute('aria-expanded', !m); } }; new MutationObserver(lab).observe(min, {childList: true}); new MutationObserver(lab).observe(panel, {attributes: true, attributeFilter: ['class']}); lab(); }
  /* phones open on the map, with the panel folded to its name and the four main buttons */
  if (min && innerWidth <= 700) panel.classList.add('min');
  /* another area picked from the list: the old search words go */
  let sug = 0; document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#sgx button')) sug = Date.now(); }, true);
  const area = document.getElementById('area'); if (area) area.addEventListener('change', () => { if (Date.now() - sug > 800) q.value = ''; });
  /* a house card never stays under the bar or off the screen, whatever the map is still doing when it opens */
  const hold = () => { const el = document.querySelector('.leaflet-popup'); if (!el || !window.map || map._animatingZoom || el.querySelector('.he:focus-within')) return; const b = el.getBoundingClientRect(), top = 60, H = innerHeight - 8; let dy = 0, dx = 0; if (b.top < top) dy = b.top - top; else if (b.bottom > H && b.top > top) dy = Math.min(b.bottom - H, b.top - top); if (b.left < 6) dx = b.left - 6; else if (b.right > innerWidth - 6) dx = b.right - innerWidth + 6; if (Math.abs(dy) > 2 || Math.abs(dx) > 2) map.panBy([dx, dy], {animate: false}); };
  const wire = () => { if (!window.map || !map.on) return setTimeout(wire, 200); map.on('popupopen', () => [350, 900, 1700, 2800].forEach(t => setTimeout(() => safe(hold), t))); map.on('resize', () => setTimeout(() => safe(hold), 500)); }; wire();
  /* house cards open below the bar */
  if (window.L && L.Popup) L.Popup.mergeOptions({autoPanPaddingTopLeft: [8, 64], autoPanPaddingBottomRight: [8, 12]});
} catch (e) { console.warn('phone bar', e); } })();
