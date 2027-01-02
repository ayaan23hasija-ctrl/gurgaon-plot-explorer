/* 2 Jan 2027, UI and UX chat. Small helpers for first-time visitors. Only adds things on top of the page:
   1. a first-visit line that says what the site is, with places to try
   2. the "No match" note under the search box goes away once the search has run
   3. the phone's Back button closes the open card instead of leaving the site
   Search matching (search.js), plot taps and phone.js are not touched. Loads last. */
(() => { try {
  const $ = id => document.getElementById(id), q = $('q'), panel = $('panel'); if (!q || !panel) return;
  const safe = f => { try { return f(); } catch (e) { console.warn('ux', e); } };
  const css = `#uxw{margin:0 0 10px;font-size:13.5px;line-height:1.4;color:#18283b}#uxw[hidden]{display:none}#uxw p{margin:0 0 8px}#uxw p span{color:#45556f}
#uxw .uxt{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;margin-right:-12px;padding-right:12px}#uxw .uxt::-webkit-scrollbar{display:none}
#uxw .uxt i{flex:none;font-style:normal;font-size:12.5px;font-weight:650;color:#45556f}
#uxw .uxt button{flex:none;min-height:40px;padding:0 13px;border:1px solid #b9cdf3;border-radius:20px;background:#f3f7ff;color:#1d4fb8;font:650 13.5px system-ui,-apple-system,sans-serif;cursor:pointer}#uxw .uxt button:active{background:#dfeaff}
@media(max-width:700px){.panel:not(.min) #uxw{display:none}.panel.min #uxw{margin:0 0 10px}}
@media(min-width:701px){#uxw{margin:0 0 12px;font-size:13px}#uxw .uxt{flex-wrap:wrap;overflow:visible;margin-right:0;padding-right:0}#uxw .uxt button{min-height:30px;padding:0 10px;font-size:12.5px}}
#uxw .uxt button.go{border-color:#c8372d;background:#c8372d;color:#fff}#uxw .uxt button.go:active{background:#9f261e}
.bsw[aria-pressed=true]{background:#c8372d;color:#fff}#uxb[hidden]{display:none}.leaflet-container:has(.leaflet-popup) #uxs,.leaflet-container:has(.leaflet-popup) #uxb{display:none}.leaflet-top.leaflet-left .bsw{display:block;clear:both}
#uxn{margin:0;padding:11px 12px 12px;border-top:1px solid #e1e7ef;font-size:14px;line-height:1.45;color:#18283b}#uxn[hidden]{display:none}#uxn b{display:block;margin-bottom:3px}#uxn span{color:#45556f}
#uxn div{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}#uxn button{min-height:40px;padding:0 13px;border:1px solid #b9cdf3;border-radius:20px;background:#f3f7ff;color:#1d4fb8;font:650 13.5px system-ui,-apple-system,sans-serif;cursor:pointer}
@media(min-width:701px){#uxn{margin:-4px 0 10px;border:1px solid #d5deec;border-radius:12px}#uxn button{min-height:34px}}
@media(max-width:700px){html .panel:not(.min) .hd{position:sticky;top:-12px;z-index:5;background:#fff;margin:-12px -12px 4px;padding:12px 12px 8px}}
html.ph .panel.min .body>#cnt.uxz{display:block!important;margin:9px 0 0;font-size:13px;color:#45556f}
/* taps answer at once, and a card's scroll never drags the page behind it */
button,a,summary,select,input,label{touch-action:manipulation;-webkit-tap-highlight-color:rgba(35,94,216,.14)}#rcard,#soccard,#lst,.panel{overscroll-behavior:contain}
/* one look for every card on phones: same floating sheet, same round close button */
@media(max-width:700px){html #lst{left:10px;right:10px;bottom:10px;width:auto;border-radius:16px;padding-bottom:16px;max-height:58dvh}
html #lst .lx,html #rcard .rx{width:40px;height:40px;border:0;border-radius:50%;background:#eef2f8;color:#18283b;font-size:20px;line-height:1}
html.ph .leaflet-container a.leaflet-popup-close-button{top:7px;right:7px;width:40px;height:40px;line-height:38px;border-radius:50%;background:#eef2f8;color:#18283b;font-size:20px;text-align:center;padding:0}}
/* project card: what a buyer asks first comes first: price, size of the project, what to check. Then the homes for sale. Links out to other sites are quiet outline buttons, not adverts */
#soccard .bd{display:flex;flex-direction:column}#soccard .bd>*{order:5;flex:none}#soccard .bd>.pr,#soccard .bd>.rt{order:1}#soccard .bd>.fx{order:2;margin-top:10px}#soccard .bd>.wn{order:3;margin:10px 0 12px}
#soccard .hl a em.own{background:#fff;color:#235ed8;border:1px solid #a9bfe8}
/* easy to read: nothing smaller than 12px */
html #scard .tg,html #scard .mu,html #scard .pr i,html #scard .sf,html #soccard .pr i,html #soccard figcaption,html #soccard .gal>small,html #soccard .fx span,html #lst small,html #lst .pwn,html .pw small,html #szlbl,html .brand small,html .pp .n{font-size:12.5px}
html #soccard figcaption,html #soccard div[style*="11.5px"]{font-size:12.5px!important}
/* easy to tap on phones: 44px for every button a thumb has to hit */
@media(max-width:700px){html #scard .dv{min-height:44px;align-items:center}html .seg.cat button{min-height:44px;min-width:48px;justify-content:center}html .panel details>summary{padding:13px 0}html .szh select{height:40px}
html .panel details label{min-height:40px;margin:0}html .panel details input[type=checkbox]{width:20px;height:20px}
html #soccard .ga{width:44px;height:44px}html #soccard .x{width:44px;height:44px}html #soccard .bt a{padding-top:13px;padding-bottom:13px}html #soccard .svb,html #soccard .hsr,html .hc .hfull,html .hc .svb,html .hc .hsr{min-height:44px}
html #soccard .md>summary,html .hc details>summary{padding-top:13px;padding-bottom:13px}html .hc .hf select{min-height:44px}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), {textContent: css}));

  /* 1. first visit: what this is, and four real places to try. Not shown when the link already points at a house or an area */
  const deep = (location.hash.length > 1 && location.hash !== '#__all') || /[?&](at|full)=/.test(location.search);
  const TRY = ['DLF Phase 1', 'Sector 57', 'M3M Golf Estate', 'South City I'];
  let w = null;
  const bye = () => { if (w) { w.hidden = true; w = null; } };
  if (!deep) {
    w = document.createElement('div'); w.id = 'uxw';
    w.innerHTML = '<p><b>Find any home, plot or project in Gurgaon.</b> <span>Search a name or a house number, or zoom in and tap the map.</span></p><div class="uxt">' + (innerWidth > 700 ? '<i>Try</i>' : '<button type="button" class="go" data-sale="1">Homes for sale</button><i>or try</i>') + TRY.map(t => '<button type="button">' + t + '</button>').join('') + '</div>';
    const hd = panel.querySelector('.hd'); /* desktop: the search box stays on top, the line sits under it */ if (innerWidth > 700 && panel.contains(q)) ($('sgx') || q).after(w); else if (hd) hd.after(w); else panel.prepend(w);
    w.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const t = b.textContent; bye(); if (b.dataset.sale) { const f = document.querySelector('.fsb'); if (f && f.getAttribute('aria-pressed') !== 'true') f.click(); return; } q.value = t; q.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true})); });
    q.addEventListener('input', bye);
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#seg,#rchips,#min,#sgx')) bye(); }, true);
    const wire = () => { if (typeof map === 'undefined' || !map.on) return setTimeout(wire, 300); map.on('click', bye); map.on('zoomend', () => { if (map.getZoom() >= 14) bye(); }); }; wire();
  }

  /* 2. the "No match" note is only for while typing */
  const stale = () => { const b = $('sgx'); if (b && !b.hidden && !b.querySelector('button')) b.hidden = true; };
  q.addEventListener('blur', () => setTimeout(stale, 200));
  document.addEventListener('keydown', e => { if (e.target === q && e.key === 'Enter') setTimeout(stale, 0); });

  /* 2b. a search that finds nothing: the note stays until the next try, with places that do exist (the page's own note goes after 4 seconds) */
  const ld = $('load');
  if (ld) { const n = document.createElement('div'); n.id = 'uxn'; n.hidden = true; n.setAttribute('role', 'status'); q.parentElement.appendChild(n);
    const off = () => { n.hidden = true; };
    new MutationObserver(() => { const t = ld.textContent.trim(); if (!/^Nothing found/.test(t)) return;
      const m = /^Nothing found for "(.*?)"/.exec(t), e = x => x.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
      n.innerHTML = '<b>' + e(m ? 'Nothing found for "' + m[1] + '"' : t) + '</b><span>Check the spelling, or search one of these ways:</span><div>' + ['Sector 57', 'DLF Phase 1', 'M3M Golf Estate', '1204 Sector 45'].map(x => '<button type="button">' + x + '</button>').join('') + '</div>';
      n.hidden = false; ld.style.display = 'none'; }).observe(ld, {childList: true, characterData: true, subtree: true});
    n.addEventListener('pointerdown', e => e.preventDefault());
    n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; off(); q.value = b.textContent; q.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true})); });
    q.addEventListener('input', off); document.addEventListener('keydown', e => { if (e.target === q && e.key === 'Enter') off(); }, true);
    const w2 = () => { if (typeof map === 'undefined' || !map.on) return setTimeout(w2, 300); map.on('click movestart', off); }; w2(); }

  /* 2c. phones: the folded panel says why the map looks empty after a filter is picked */
  const cnt = $('cnt'); if (cnt) { const z = () => cnt.classList.toggle('uxz', /^Zoom in/.test(cnt.textContent) && !!document.querySelector('#seg button.on:not([data-k=all])')); new MutationObserver(z).observe(cnt, {childList: true, characterData: true, subtree: true}); document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#seg,#rchips')) setTimeout(z, 50); }); }

  /* 2d. phones: Homes for sale (prices on the map) is one tap from the first screen, under the Satellite button */
  const sale = () => { if (innerWidth > 700) return; const f = document.querySelector('.fsb'); if (typeof map === 'undefined' || !window.L || !f) return setTimeout(sale, 300);
    const mk = (id, t, fn) => { const C = L.control({position: 'topleft'}); C.onAdd = () => { const b = L.DomUtil.create('button', 'bsw'); b.type = 'button'; b.id = id; b.textContent = t; L.DomEvent.disableClickPropagation(b); b.onclick = fn; return b; }; C.addTo(map); return $(id); };
    const s = mk('uxs', 'Homes for sale', () => { bye(); f.click(); });
    const b = mk('uxb', 'Budget and type', () => { if (panel.classList.contains('min')) $('min').click(); setTimeout(() => { panel.scrollTop = 0; }, 80); });
    const sync = () => { const on = f.getAttribute('aria-pressed') === 'true'; s.setAttribute('aria-pressed', on); s.textContent = (on ? '\u2713 ' : '') + 'Homes for sale'; b.hidden = !on; };
    new MutationObserver(sync).observe(f, {attributes: true, attributeFilter: ['aria-pressed']}); sync(); };
  sale();

  /* 3. Back closes the topmost open card. One extra history step is kept while anything is open */
  const on = s => !!document.querySelector(s), B = document.body.classList;
  const open = [
    [() => on('#hpg.on'), () => window.HousePage && HousePage.close()],
    [() => on('#cmp.on'), () => { const x = document.querySelector('#cmp .ct button'); if (x) x.click(); }],
    [() => on('.leaflet-popup'), () => map.closePopup()],
    [() => on('#soccard.on.pin'), () => window.SocCard && SocCard.close()],
    [() => B.contains('lst-on'), () => window.Lst && Lst.close && Lst.close()],
    [() => on('#rcard.on') && !B.contains('soc-pin'), () => { $('scard').style.display = 'none'; }],
    [() => innerWidth <= 700 && !panel.classList.contains('min') && getComputedStyle(panel).display !== 'none', () => $('min').click()]
  ];
  const top = () => open.find(o => safe(o[0]));
  let held = false, mute = 0, last = location.href;
  setInterval(() => { const o = !!top();
    if (o && !held) { held = true; safe(() => history.pushState({ux: 1}, '')); }
    else if (!o && held) { held = false; mute = Date.now(); last = location.href; safe(() => history.back()); }
    else last = location.href;
  }, 350);
  addEventListener('popstate', () => {
    const keep = last.replace(/([?&])full=1&?/, '$1').replace(/[?&]$/, '').replace(/[?&]#/, '#');
    if (Date.now() - mute < 1500) { mute = 0; safe(() => history.replaceState(null, '', keep)); return; }
    if (!held) return; held = false;
    const o = top(); if (o) safe(o[1]);
    safe(() => history.replaceState(null, '', keep));
  });
} catch (e) { console.warn('ux', e); } })();
