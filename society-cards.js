/* Society hover card. Details live in society_details.json, keyed by the society's name on the map.
   Hover shows the card; click keeps it open (and is how it opens on phones). */
window.SocCard = (() => {
  const css = `
#soccard{position:fixed;z-index:1200;width:330px;max-width:calc(100vw - 20px);max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;background:#fff;color:#18283b;border-radius:16px;box-shadow:0 14px 44px rgba(10,23,40,.38);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;visibility:hidden;opacity:0;transition:opacity .13s}
#soccard.on{visibility:visible;opacity:1}
#soccard .ph{position:relative;height:122px;background:#33465e center/cover}
#soccard .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 20%,rgba(9,18,32,.85))}
#soccard .ph small{position:absolute;z-index:1;left:10px;top:9px;padding:2px 7px;border-radius:6px;background:rgba(9,18,32,.62);color:#fff;font-size:10.5px}
#soccard .nm{position:absolute;z-index:1;left:15px;right:15px;bottom:10px;color:#fff}
#soccard .nm b{display:block;font-size:18px;line-height:1.2}
#soccard .nm span{font-size:12.5px;color:#e2e8f1}
#soccard .x{display:none;position:absolute;z-index:2;right:9px;top:9px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(9,18,32,.7);color:#fff;font-size:18px;line-height:1;cursor:pointer}
#soccard.pin .x{display:block}
@media(hover:none),(max-width:700px){#soccard .x{display:block;width:38px;height:38px;font-size:23px}}
#soccard .bd{padding:12px 15px 13px}
#soccard .pr{display:flex;justify-content:space-between;align-items:center;gap:8px}
#soccard .pr b{white-space:nowrap;font-size:19px;letter-spacing:-.3px}
#soccard .pr i{font-style:normal;font-size:11.5px;font-weight:650;padding:3px 9px;border-radius:8px;background:#fff3d1;color:#7a5200;white-space:nowrap}
#soccard .rt{color:#5b6b86;font-size:12px}
#soccard .dv{margin:9px 0 8px;padding:8px 11px;border-radius:10px;background:#f2f6fe;display:flex;align-items:center;gap:12px}
#soccard .dv img{height:54px;width:auto;max-width:110px;object-fit:contain;border-radius:7px;flex:none}
#soccard .dv b{display:block;font-size:14.5px}
#soccard .dv span{color:#5b6b86;font-size:12px}
#soccard .un{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#soccard .un div{padding:9px 4px 8px;border:1px solid #dbe4f3;border-radius:10px;background:#f8faff;text-align:center;font-variant-numeric:tabular-nums}
#soccard .un span{display:block;font-size:12px;font-weight:650;color:#235ed8}
#soccard .un b{display:block;margin:2px 0 1px;font-size:15px}
#soccard .un small{display:block;font-size:11.5px;color:#5b6b86}
#soccard .fx{display:grid;grid-template-columns:repeat(auto-fit,minmax(60px,1fr));margin:9px 0;padding:8px 0;border-top:1px solid #e8edf4;border-bottom:1px solid #e8edf4;text-align:center}
#soccard .fx b{display:block;font-size:14px}#soccard .fx span{font-size:11px;color:#5b6b86}
#soccard .nt{font-size:12px;color:#40516a}
#soccard .bt{display:flex;gap:8px;margin:10px 0 8px}
#soccard .bt a{flex:1;text-align:center;padding:9px 8px;border-radius:9px;font-weight:650;text-decoration:none;border:1px solid #235ed8;color:#235ed8}
#soccard .bt a:first-child{background:#235ed8;color:#fff}
#soccard .bt a:focus-visible,#soccard .x:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}
#soccard .sf{font-size:11px;color:#5b6b86}
#soccard button.dv{width:100%;border:0;font:inherit;color:inherit;text-align:left;cursor:pointer}
#soccard button.dv:hover{background:#e6eeff}#soccard button.dv:focus-visible,#soccard .pj:focus-visible,#soccard .bk:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}
#soccard .dv em{margin-left:auto;font-style:normal;font-size:12px;font-weight:650;color:#235ed8;white-space:nowrap}
#soccard .dh{padding:14px 52px 14px 15px;background:#12305f;color:#fff}#soccard .dh b{display:block;font-size:18px;line-height:1.25}#soccard .dh span{font-size:12.5px;color:#d5e0f3}
#soccard .dh img{display:block;width:78px;border-radius:8px;margin-bottom:9px}
#soccard .bk{border:0;background:none;padding:0 0 9px;font:inherit;font-size:12.5px;color:#d5e0f3;cursor:pointer}
#soccard .rw{display:flex;justify-content:space-between;gap:12px;padding:4px 0;font-size:12.5px}#soccard .rw span:first-child{color:#5b6b86}#soccard .rw span:last-child{text-align:right}
#soccard h5{margin:13px 0 3px;font-size:12.5px;color:#40516a}
#soccard .pj{display:flex;justify-content:space-between;gap:10px;width:100%;padding:8px 0;border:0;border-top:1px solid #e8edf4;background:none;font:inherit;color:inherit;text-align:left}
#soccard button.pj{cursor:pointer}#soccard button.pj:hover b{color:#235ed8}#soccard .pj b{display:block;font-size:13px}#soccard .pj small{color:#5b6b86;font-size:11.5px}#soccard .pj>span:last-child{white-space:nowrap;font-weight:650;font-size:12.5px;text-align:right}
body.soc-hover .leaflet-tooltip{display:none}
@media(prefers-reduced-motion:reduce){#soccard{transition:none}}
@media(max-width:700px){#soccard{left:10px!important;right:10px;top:10px!important;width:auto;max-height:calc(100dvh - 20px)}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), {textContent: css}));
  const el = document.body.appendChild(Object.assign(document.createElement('div'), {id: 'soccard'}));
  el.setAttribute('role', 'dialog');
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const api = {};
  let data = window.SOC_DATA || {}, cur = null, pinned = false, timer;
  const ready = window.SOC_DATA ? Promise.resolve() : fetch('society_details.json?v=2715l').then(r => r.ok ? r.json() : {}).then(d => { data = d; }).catch(() => {});

  function html(n, d) {
    return `<div class="ph"${d.photo ? ` style="background-image:url('${h(d.photo)}')"` : ''}>${d.photoNote ? `<small>${h(d.photoNote)}</small>` : ''}<button class="x" type="button" aria-label="Close">&times;</button><div class="nm"><b>${h(n)}</b><span>${h(d.place)}</span></div></div>
<div class="bd"><div class="pr"><b>${h(d.price)}</b>${d.status ? `<i>${h(d.status)}</i>` : ''}</div>${d.rate ? `<div class="rt">${h(d.rate)}</div>` : ''}
${d.dev && api.devInfo ? '<button type="button" class="dv">' : '<div class="dv">'}${d.developerLogo ? `<img src="${h(d.developerLogo)}" alt="${h(d.developer)} logo">` : ''}<div><span>Developer</span><b>${h(d.developer)}</b></div>${d.dev && api.devInfo ? '<em>All projects &rsaquo;</em></button>' : '</div>'}
<div class="un">${(d.units || []).map(u => `<div><span>${h(u[0])}</span><b>${h(u[2])}</b><small>${h(u[1])} sq ft</small></div>`).join('')}</div>
${d.facts ? `<div class="fx">${d.facts.map(f => `<div><b>${h(f[0])}</b><span>${h(f[1])}</span></div>`).join('')}</div>` : ''}
${d.note ? `<div class="nt">${h(d.note)}</div>` : ''}
<div class="bt">${d.brochure ? `<a href="${h(d.brochure)}" target="_blank" rel="noopener">View brochure</a>` : ''}${(d.links || []).map(l => `<a href="${h(l[1])}" target="_blank" rel="noopener">${h(l[0])}</a>`).join('')}</div>
<div class="sf">${h(d.source)}</div></div>`;
  }
  function place(x, y) {
    const w = el.offsetWidth, t = el.offsetHeight;
    let l = x + 22; if (l + w > innerWidth - 10) l = x - w - 22;
    el.style.left = Math.max(10, l) + 'px';
    el.style.top = Math.max(12, Math.min(y - t / 2, innerHeight - t - 12)) + 'px';
  }
  function show(n, x, y) {
    clearTimeout(timer);
    if (cur !== n) { cur = n; el.innerHTML = html(n, data[n]); el.setAttribute('aria-label', n); el.querySelector('.x').onclick = close; const dv = el.querySelector('button.dv'); if (dv) dv.onclick = () => openDev(data[n].dev, n); el.scrollTop = 0; }
    if (!el.classList.contains('on')) place(x, y);
    el.classList.add('on');
  }
  function close() { clearTimeout(timer); if (cur && cur[0] === '@' && api.devLeave) api.devLeave(); pinned = false; cur = null; el.classList.remove('on', 'pin'); }
  function leave() { clearTimeout(timer); if (!pinned) timer = setTimeout(close, 280); }   // time to reach the card
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', leave);
  document.addEventListener('keydown', e => e.key === 'Escape' && close());

  function open(name) {   // keep the card open on the right, out of the way of the side panel
    if (!data[name]) return false;
    if (cur && cur !== name) close();
    show(name, innerWidth, 12); pinned = true; openedAt = Date.now(); el.classList.add('pin');
    el.style.left = Math.max(10, innerWidth - el.offsetWidth - 16) + 'px'; el.style.top = '12px';
    return true;
  }
  // developer profile: the same card turns into the developer, with every project
  async function openDev(id, from) {
    const d = api.devInfo && await api.devInfo(id); if (!d) return false;
    clearTimeout(timer); cur = '@' + id; pinned = true; openedAt = Date.now();
    const row = (p, i) => `<${p.go ? 'button type="button"' : 'div'} class="pj"${p.go ? ` data-i="${i}"` : ''}><span><b>${h(p.name)}</b><small>${h(p.sub)}</small></span><span>${h(p.price)}</span></${p.go ? 'button' : 'div'}>`;
    el.innerHTML = `<div class="dh">${from ? `<button type="button" class="bk">&larr; ${h(from)}</button>` : ''}${d.logo ? `<img src="${h(d.logo)}" alt="">` : ''}<b>${h(d.name)}</b><span>${h(d.count)}</span><button class="x" type="button" aria-label="Close">&times;</button></div>
<div class="bd">${d.rows.map(r => `<div class="rw"><span>${h(r[0])}</span><span>${h(r[1])}</span></div>`).join('')}${d.web ? `<div class="bt"><a href="${h(d.web)}" target="_blank" rel="noopener">Company website</a></div>` : ''}
${d.groups.map(g => `<h5>${h(g[0])}</h5>${g[1].map(p => row(p, d.all.indexOf(p))).join('')}`).join('')}
<div class="sf" style="margin-top:10px">${h(d.source)}</div></div>`;
    el.setAttribute('aria-label', d.name); el.scrollTop = 0; el.classList.add('on', 'pin');
    el.style.left = Math.max(10, innerWidth - el.offsetWidth - 16) + 'px'; el.style.top = '12px';
    el.querySelector('.x').onclick = close;
    const bk = el.querySelector('.bk'); if (bk) bk.onclick = () => { if (api.devLeave) api.devLeave(); open(from); };
    el.querySelectorAll('button.pj').forEach(b => b.onclick = () => { const p = d.all[+b.dataset.i]; close(); p.go(); });
    return true;
  }
  const has = async name => { await ready; return !!data[name]; };

  const touch = () => matchMedia('(hover:none)').matches || innerWidth <= 700;
  let openedAt = 0;   // a tap anywhere outside the card closes it
  document.addEventListener('pointerdown', e => { if (pinned && touch() && Date.now() - openedAt > 400 && !el.contains(e.target)) close(); }, true);
  function attach(layer, name) {
    layer.on('mouseover', e => {
      if (!data[name]) return;
      if (touch()) return open(name);   // phones: the first tap only fires a hover, so open it properly with its close button
      document.body.classList.add('soc-hover');   // the card replaces the small name label
      if (!pinned) { if (cur && cur !== name) close(); show(name, e.originalEvent.clientX, e.originalEvent.clientY); }
    });
    layer.on('mouseout', () => { document.body.classList.remove('soc-hover'); leave(); });
    layer.on('click', e => {
      if (!data[name]) return;
      L.DomEvent.stopPropagation(e);
      open(name);
    });
    return layer;
  }
  Object.assign(api, {attach, close, open, has, openDev});
  return api;
})();
