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
@media(min-width:701px){#uxw .uxt{flex-wrap:wrap;overflow:visible;margin-right:0;padding-right:0}#uxw .uxt button{min-height:34px}}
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
    w.innerHTML = '<p><b>Find any home, plot or project in Gurgaon.</b> <span>Search a name or a house number, or zoom in and tap the map.</span></p><div class="uxt"><i>Try</i>' + TRY.map(t => '<button type="button">' + t + '</button>').join('') + '</div>';
    const hd = panel.querySelector('.hd'); if (hd) hd.after(w); else panel.prepend(w);
    w.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const t = b.textContent; bye(); q.value = t; q.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true})); });
    q.addEventListener('input', bye);
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#seg,#rchips,#min,#sgx')) bye(); }, true);
    const wire = () => { if (typeof map === 'undefined' || !map.on) return setTimeout(wire, 300); map.on('click', bye); map.on('zoomend', () => { if (map.getZoom() >= 14) bye(); }); }; wire();
  }

  /* 2. the "No match" note is only for while typing */
  const stale = () => { const b = $('sgx'); if (b && !b.hidden && !b.querySelector('button')) b.hidden = true; };
  q.addEventListener('blur', () => setTimeout(stale, 200));
  document.addEventListener('keydown', e => { if (e.target === q && e.key === 'Enter') setTimeout(stale, 0); });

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
