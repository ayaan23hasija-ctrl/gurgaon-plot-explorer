/* Society card. Details live in society_details.json, keyed by the society's name on the map. Opens on a click or tap. */
window.SocCard = (() => {
  const css = `
#soccard{position:fixed;z-index:1200;width:330px;max-width:calc(100vw - 20px);max-height:calc(100vh - 24px);overflow:hidden auto;overflow-wrap:anywhere;box-sizing:border-box;background:#fff;color:#18283b;border-radius:16px;box-shadow:0 14px 44px rgba(10,23,40,.38);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;visibility:hidden;opacity:0;transition:opacity .13s}
#soccard.on{visibility:visible;opacity:1}
#soccard .ph{position:relative;height:122px;overflow:hidden;background:#33465e center/cover}
#soccard .sat{position:absolute;inset:0}#soccard .sat img{position:absolute;max-width:none}#soccard .sat svg{position:absolute;inset:0;width:100%;height:100%}
#soccard .bk2{display:block;border:0;background:none;padding:0 0 8px;font:inherit;font-size:12.5px;font-weight:650;color:#235ed8;cursor:pointer}#soccard .rs{margin:9px 0 6px;border-top:1px solid #e8edf4;padding-top:5px}#soccard .rs .rw{padding:4px 0}#soccard .rs .rw span:first-child{flex:none}#soccard .rs .rw span:last-child{font-weight:600}
#soccard .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(9,18,32,.82))}
#soccard .ph small{position:absolute;z-index:1;left:10px;top:9px;padding:2px 7px;border-radius:6px;background:rgba(9,18,32,.62);color:#fff;font-size:10.5px}
#soccard .nm{position:absolute;z-index:1;left:15px;right:15px;bottom:10px;color:#fff}
#soccard .nm b{display:block;font-size:18px;line-height:1.2}
#soccard .nm span{font-size:12.5px;color:#e2e8f1}
#soccard .x{display:none;position:absolute;z-index:2;right:9px;top:9px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(9,18,32,.7);color:#fff;font-size:18px;line-height:1;cursor:pointer}
#soccard.pin .x{display:block}
@media(hover:none),(max-width:700px){#soccard .x{display:block;width:38px;height:38px;font-size:23px}}
#soccard .bd{padding:12px 15px 13px}
#soccard .pr{display:flex;justify-content:space-between;align-items:center;gap:8px}
#soccard .pr b{white-space:nowrap;font-size:19px;letter-spacing:-.3px}#soccard .pr b.lg{white-space:normal;overflow-wrap:break-word;font-size:15.5px;line-height:1.35;letter-spacing:-.1px}#soccard .pr b.lg span{display:block}#soccard .pr i{flex:none;max-width:48%}#soccard .pr i.fw{max-width:none}
#soccard .pr b.np{font-size:14px;color:#5b6b86;letter-spacing:0}
#soccard .pr i{font-style:normal;font-size:11.5px;font-weight:650;padding:3px 9px;border-radius:8px;background:#fff3d1;color:#7a5200;text-align:right}
#soccard .rt{color:#5b6b86;font-size:12px}
#soccard .dv{margin:9px 0 8px;padding:8px 11px;border-radius:10px;background:#f2f6fe;display:flex;align-items:center;gap:12px}
#soccard .dv img{height:54px;width:auto;max-width:110px;object-fit:contain;border-radius:7px;flex:none}
#soccard .dv b{display:block;font-size:14.5px}
#soccard .dv span{color:#5b6b86;font-size:12px}
#soccard .un{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#soccard .un div{padding:9px 4px 8px;border:1px solid #dbe4f3;border-radius:10px;background:#f8faff;text-align:center;font-variant-numeric:tabular-nums}
#soccard .un span{display:block;font-size:12px;font-weight:650;color:#235ed8}
#soccard .un b{display:block;margin:2px 0 1px;font-size:15px;letter-spacing:-.2px}
#soccard .un small{display:block;font-size:11.5px;color:#5b6b86}
#soccard .hu b{font-size:13.5px}#soccard .hu small+small{font-size:10.5px}
#soccard .fx{display:grid;grid-template-columns:repeat(auto-fit,minmax(60px,1fr));margin:9px 0;padding:8px 0;border-top:1px solid #e8edf4;border-bottom:1px solid #e8edf4;text-align:center}
#soccard .fx b{display:block;font-size:14px}#soccard .fx span{font-size:11px;color:#5b6b86}
#soccard .nt{font-size:12px;color:#40516a}
#soccard .gal{height:auto}#soccard .gal:after{display:none}#soccard .gs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}#soccard .gs::-webkit-scrollbar{display:none}#soccard .gs figure{flex:0 0 100%;margin:0;position:relative;scroll-snap-align:start}#soccard .gs img{display:block;width:100%;height:200px;object-fit:cover}#soccard .gs figcaption{position:absolute;right:9px;bottom:9px;padding:2px 8px;border-radius:7px;background:rgba(9,18,32,.72);color:#fff;font-size:11.5px}
#soccard .ga{position:absolute;z-index:2;top:82px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:#18283b;font-size:22px;line-height:1;cursor:pointer}#soccard .gp{left:8px}#soccard .gn{right:8px}#soccard .gal .nm{position:static;padding:12px 15px 0;background:#fff;color:#18283b}#soccard .gal .nm span{color:#5b6b86}
#soccard .uh{margin:11px 0 6px}#soccard .un a{display:block;padding:9px 4px 8px;border:1.5px solid #235ed8;border-radius:10px;background:#fff;text-align:center;text-decoration:none;color:inherit}#soccard .un a:hover{background:#eef4ff}#soccard .un a:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}#soccard .un a em{display:block;margin-top:5px;font-style:normal;font-size:12px;font-weight:700;color:#235ed8}#soccard .un.flat div{border-color:transparent;background:#f4f6fa}#soccard .un.flat span{color:#40516a}#soccard .uc{margin-top:6px;font-size:11.5px;color:#5b6b86}
#soccard .hl a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 11px;border:1px solid #d3dcea;border-radius:11px;margin-bottom:7px;color:inherit;text-decoration:none}#soccard .hl a:hover{background:#f4f7fd;border-color:#9db7ea}#soccard .hl a:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}#soccard .hl details{margin:2px 0 4px;padding:0;border:0}#soccard .hl summary{padding:4px 2px 8px;color:#235ed8;font-size:12.5px;font-weight:650}#soccard .hl b{display:block;font-size:16px;letter-spacing:-.2px}#soccard .hl small{display:block;color:#5b6b86;font-size:12px}#soccard .hl em{flex:none;font-style:normal;font-weight:650;font-size:12px;padding:8px 10px;border-radius:9px;background:#5b21c9;color:#fff}#soccard .hl em.sy{background:#1c1c1c}#soccard .hl em.own{background:#235ed8}
#soccard .wn{margin:9px 0;padding:9px 11px;border-radius:10px;background:#fff7e3;color:#5f4300;font-size:12.5px}#soccard .wn b{display:block;margin-bottom:2px;color:#7a5200}#soccard .md{margin:10px 0 0;padding-top:9px;border-top:1px solid #e8edf4}#soccard .md summary{color:#235ed8;font-size:12.5px;font-weight:650}#soccard .md .un{margin:8px 0}#soccard .md .nt{margin:6px 0}
#soccard .bt{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}
#soccard .bt a{flex:1 1 44%;box-sizing:border-box;text-align:center;padding:9px 8px;border-radius:9px;font-weight:650;text-decoration:none;border:1px solid #235ed8;color:#235ed8}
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
#soccard h5{margin:13px 0 5px;font-size:12.5px;color:#40516a}
#soccard .pj{display:flex;justify-content:space-between;gap:10px;width:100%;padding:8px 0;border:0;border-top:1px solid #e8edf4;background:none;font:inherit;color:inherit;text-align:left}
#soccard button.pj{cursor:pointer}#soccard button.pj:hover b{color:#235ed8}#soccard .pj b{display:block;font-size:13px}#soccard .pj small{color:#5b6b86;font-size:11.5px}#soccard .pj>span:last-child{white-space:nowrap;font-weight:650;font-size:12.5px;text-align:right}
body.soc-hover .leaflet-tooltip{display:none}
@media(prefers-reduced-motion:reduce){#soccard{transition:none}}
@media(max-width:700px){#soccard{left:10px!important;right:10px;top:10px!important;width:auto;max-height:calc(100dvh - 20px)}#soccard.half{top:auto!important;bottom:10px;max-height:54dvh}#soccard.half::before{content:'';position:sticky;display:block;top:6px;width:40px;height:5px;margin:0 auto -5px;border-radius:3px;background:rgba(255,255,255,.9);box-shadow:0 0 3px rgba(0,0,0,.5);z-index:5}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), {textContent: css}));
  const el = document.body.appendChild(Object.assign(document.createElement('div'), {id: 'soccard'}));
  el.setAttribute('role', 'dialog');
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const api = {};
  let raw = window.SOC_DATA || {}, data = {...raw}, cur = null, was = null, pinned = false, timer;
  const ready = window.SOC_DATA ? Promise.resolve() : fetch('society_details.json?v=2718zzzzzybabcdefggggizhizjhu0102qqp').then(r => r.ok ? r.json() : {}).then(d => { raw = d; data = Object.assign({}, d, data); }).catch(() => {});

  const get = k => typeof data[k] === 'function' ? (data[k] = data[k]()) : data[k];
  // small satellite photo of the land with its outline, from the same photo tiles as the map
  function sat(rings, H = 122) {
    const W = innerWidth <= 700 ? innerWidth - 20 : 330;
    const X = o => (o + 180) / 360, Y = a => { const s = Math.sin(a * Math.PI / 180); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };
    const P = rings.map(r => r.map(c => [X(c[1]), Y(c[0])])), A = P.flat(); if (!A.length) return '';
    const x0 = Math.min(...A.map(p => p[0])), x1 = Math.max(...A.map(p => p[0])), y0 = Math.min(...A.map(p => p[1])), y1 = Math.max(...A.map(p => p[1]));
    const f = Math.min(18.6, Math.log2(Math.min(W * .8 / Math.max(x1 - x0, 1e-9), (H - 34) * .86 / Math.max(y1 - y0, 1e-9)) / 256)), z = Math.min(19, Math.ceil(f)), sc = 256 * 2 ** f, t = 256 * 2 ** (f - z), n = 2 ** z;
    const ox = (x0 + x1) / 2 * sc - W / 2, oy = (y0 + y1) / 2 * sc - (H - 34) / 2;
    let s = '';
    for (let i = Math.floor(ox / t); i * t < ox + W; i++) for (let k = Math.floor(oy / t); k * t < oy + H; k++) if (i >= 0 && k >= 0 && i < n && k < n)
      s += `<img alt="" src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${k}/${i}" style="left:${(i * t - ox).toFixed(1)}px;top:${(k * t - oy).toFixed(1)}px;width:${(t + .6).toFixed(1)}px;height:${(t + .6).toFixed(1)}px">`;
    return `<div class="sat">${s}<svg viewBox="0 0 ${W} ${H}">${P.map(r => `<polygon points="${r.map(p => (p[0] * sc - ox).toFixed(1) + ',' + (p[1] * sc - oy).toFixed(1)).join(' ')}" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="2"/>`).join('')}</svg></div>`;
  }
  // the middle of the land's biggest outline; Google then opens its nearest street photo
  const midRing = R => { const r = R.slice().sort((a, b) => b.length - a.length)[0]; let y = 0, x = 0; for (const p of r) { y += p[0]; x += p[1]; } return {lat: y / r.length, lng: x / r.length, head: null}; };
  function html(n, d) {
    n = d.title || n;
    // buyer first: three sizes and the warnings in view, everything else one tap away
    const nt = window.HC ? HC.split(d.note) : {risk: '', rest: d.note}, live = window.Lst && Lst.homes ? Lst.homes(n, d.place) : [], more = live.length ? d.units || [] : (d.units || []).slice(3), fv = window.HC && d.rings && d.rings.length ? midRing(d.rings) : null;
    // 2 Jan 2027 user: don't promote the portals. Plain button in the site's own blue; the source is one small line under the list
    const ad = x => `<a href="${h(x[3])}" target="_blank" rel="noopener noreferrer" aria-label="View this ${h(x[0])} at ${h(x[2])}, opens ${h(x[4])}"><span class="ha1"><b>${h(x[2])}</b><small>${h(x[0])}<br>${h(x[1])}</small></span><em class="own">View home</em></a>`;
    // the headline price follows the homes actually listed
    const now = live.length ? Lst.price(n, d.place) : ''; let oldGuide = false;
    if (now) d = {...d, price: now};
    // 2 Jan 2027: and so does the rate under it; an earlier rate that is far off stays beside it, so the buyer can ask why
    if (now) {
      // a floor or villa priced over its whole plot is not a land rate, so only plots get one
      const yd = live.every(x => /^[\d,.]+ sq yd/.test(x[1]) && /plot/i.test(x[0])), rs = yd || live.every(x => /^[\d,.]+ sq ft/.test(x[1])) ? live.map(x => Lst.rs(x[2]) / (yd ? 1e5 : 1) / parseFloat(x[1].replace(/,/g, ''))) : [];
      if (rs.length && rs.every(v => v > 0 && isFinite(v))) {
        const r2 = v => yd ? v.toFixed(2) : (Math.round(v / 100) * 100).toLocaleString('en-IN'), a = r2(Math.min(...rs)), b = r2(Math.max(...rs)), old = String(d.rate || ''), on = (old.match(/\d[\d,]*\.?\d*/g) || []).map(x => parseFloat(x.replace(/,/g, ''))).slice(0, 2), same = on.length && /lakh/.test(old) === yd && (yd ? /sq yd/ : /sq ft/).test(old), far = same && (Math.min(...on) > Math.max(...rs) * 1.15 || Math.min(...rs) > Math.max(...on) * 1.15);
        oldGuide = far;
        d = {...d, rate: '₹' + a + (b !== a ? ' to ' + b : '') + (yd ? ' lakh per sq yd' : ' per sq ft') + (live.length > 1 ? ' in the homes listed now' : ' in the home listed now') + (far ? (/carpet/i.test(old) ? '. Guide rate on carpet area: ' + old.replace(/^about /i, '').replace(/ (of )?carpet( area)?/i, '') : '. Earlier rate: ' + old) : '')};
      }
    }
    // homes listed here are floors or villas: say that a per sq yd rate is for plots
    if (live.length && /^(about )?₹[^.;]*sq yd/i.test(d.rate || '') && !/listed now/.test(d.rate) && !live.some(x => /^plot/i.test(x[0]))) d = {...d, rate: 'Plots ' + d.rate[0].toLowerCase() + d.rate.slice(1)};
    const pics = d.photos || [];
    const unit = u => `<div><span>${h(u[0])}</span><b>${h(u[2])}</b><small>${h(u[1])}${u[3] ? '' : ' sq ft'}</small></div>`;
    const note = d.photoNote || (!d.photo && d.rings && d.rings.length ? 'Satellite photo' : '');
    return `<div class="ph${pics.length ? ' gal' : ''}"${!pics.length && d.photo ? ` style="background-image:url('${h(d.photo)}')"` : ''}>${pics.length ? `<div class="gs" tabindex="0" aria-label="Photos">${pics.map((p, i) => `<figure><img src="${h(p[0])}" alt="${h(p[1])}"${i ? ' loading="lazy"' : ''}><figcaption>${h(p[1])} &middot; ${i + 1} of ${pics.length}</figcaption></figure>`).join('')}</div><button type="button" class="ga gp" aria-label="Previous photo">&lsaquo;</button><button type="button" class="ga gn" aria-label="Next photo">&rsaquo;</button>` : !d.photo && d.rings ? sat(d.rings) : ''}${note ? `<small>${h(note)}</small>` : ''}<button class="x" type="button" aria-label="Close">&times;</button><div class="nm"><b>${h(n)}</b><span>${h(d.place)}</span></div></div>
<div class="bd">${d.back ? `<button type="button" class="bk2">&larr; ${h(d.back)}</button>` : ''}<div class="pr"><b${d.price ? (d.price.length > 18 ? ' class="lg"' : '') : ' class="np"'}>${d.price ? d.price.split(/, (?=[a-z])/).map(x => d.price.length > 18 ? `<span>${h(x[0].toUpperCase() + x.slice(1))}</span>` : h(x)).join('') : 'Price not published'}</b>${d.status && d.status.length <= 20 ? `<i>${h(d.status)}</i>` : ''}</div>${d.status && d.status.length > 20 ? `<div class="pr" style="margin-top:4px"><i class="fw" style="text-align:left">${h(d.status)}</i></div>` : ''}${d.rate ? `<div class="rt">${h(d.rate)}</div>` : ''}
${!d.developer ? '<div class="dv" style="display:none">' : d.dev && api.devInfo ? '<button type="button" class="dv">' : '<div class="dv">'}${d.developerLogo ? `<img src="${h(d.developerLogo)}" alt="${h(d.developer)} logo">` : ''}<div><span>Developer</span><b>${h(d.developer)}</b></div>${d.developer && d.dev && api.devInfo ? '<em>All projects &rsaquo;</em></button>' : '</div>'}
${live.length ? `<h5 class="uh">Homes for sale now</h5><div class="hl">${live.slice(0, 4).map(ad).join('')}${live.length > 4 ? `<details><summary>${live.length - 4} more ${live.length === 5 ? 'home' : 'homes'}</summary>${live.slice(4).map(ad).join('')}</details>` : ''}</div><div style="margin:6px 2px 0;color:#5b6b86;font-size:11.5px">Asking prices from ads on ${h([...new Set(live.map(x => x[4]))].join(' and '))}</div>` : (d.units || []).length ? `<h5 class="uh">Guide prices</h5><div class="un flat">${(d.units || []).slice(0, 3).map(unit).join('')}</div>` : ''}
${d.facts && d.facts.length ? `<div class="fx">${d.facts.map(f => `<div><b>${h(f[0])}</b><span>${h(f[1])}</span></div>`).join('')}</div>` : ''}
${nt.risk ? `<div class="wn"><b>Check before you buy</b>${h(nt.risk)}</div>` : ''}
<div class="bt">${fv ? `<a href="${h(HC.svLink(fv))}" target="_blank" rel="noopener">See street view</a>` : ''}${d.brochure ? `<a href="${h(d.brochure)}" target="_blank" rel="noopener">View brochure</a>` : ''}${(d.links || []).map(l => `<a href="${h(l[1])}" target="_blank" rel="noopener">${h(l[0])}</a>`).join('')}</div>
${nt.rest || d.source || more.length ? `<details class="md"><summary>More details</summary>${more.length ? `<h5 class="uh">${live.length ? (oldGuide ? 'Earlier guide prices, not single homes' : 'Guide prices, not single homes') : 'More guide prices'}</h5><div class="un flat">${more.map(unit).join('')}</div>` : ''}${nt.rest ? `<div class="nt">${h(nt.rest)}</div>` : ''}<div class="sf">${h(d.source)}</div></details>` : ''}</div>`;
  }
  function place(x, y) {
    const w = el.offsetWidth, t = el.offsetHeight;
    let l = x + 22; if (l + w > innerWidth - 10) l = x - w - 22;
    el.style.left = Math.max(10, l) + 'px';
    el.style.top = Math.max(12, Math.min(y - t / 2, innerHeight - t - 12)) + 'px';
  }
  function show(n, x, y) {
    clearTimeout(timer);
    if (cur !== n) { cur = n; const d = get(n); el.innerHTML = html(n, d); el.setAttribute('aria-label', d.title || n); const b2 = el.querySelector('.bk2'); if (b2) b2.onclick = close; el.querySelector('.x').onclick = close; const gs = el.querySelector('.gs'); if (gs) { const go = k => gs.scrollBy({left: k * gs.clientWidth, behavior: 'smooth'}); el.querySelector('.gp').onclick = () => go(-1); el.querySelector('.gn').onclick = () => go(1); } const dv = el.querySelector('button.dv'); if (dv) dv.onclick = () => openDev(get(n).dev, n); el.scrollTop = 0; }
    if (!el.classList.contains('on')) place(x, y);
    el.classList.add('on');
  }
  function close() { clearTimeout(timer); if (cur && cur[0] === '@' && api.devLeave) api.devLeave(); pinned = false; cur = null; el.classList.remove('on', 'pin'); document.body.classList.remove('soc-pin'); if (api.onShut) api.onShut(); const w = was; was = null; if (w && api.onClose) api.onClose(w); }
  /* phones: half height first so the land shows above it; scrolling the card opens it fully */
  el.addEventListener('scroll', () => { if (el.scrollTop > 30) el.classList.remove('half'); }, {passive: true});
  function leave() { clearTimeout(timer); if (!pinned) timer = setTimeout(close, 280); }   // time to reach the card
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', leave);
  document.addEventListener('keydown', e => e.key === 'Escape' && close());

  function open(name) {   // keep the card open on the right, out of the way of the side panel
    if (!data[name]) return false;
    if (cur && cur !== name) close();
    show(name, innerWidth, 12); pinned = true; openedAt = Date.now(); el.classList.add('pin'); document.body.classList.add('soc-pin'); was = name; el.classList.toggle('half', /^pj\|/.test(name)); if (api.onOpen) api.onOpen(name);
    el.style.left = Math.max(10, innerWidth - el.offsetWidth - 16) + 'px'; el.style.top = '12px';
    return true;
  }
  // developer profile: the same card turns into the developer, with every project
  async function openDev(id, from) {
    if (api.onOpen) api.onOpen('@' + id);
    const d = api.devInfo && await api.devInfo(id); if (!d) return false; was = '@' + id;
    clearTimeout(timer); cur = '@' + id; pinned = true; openedAt = Date.now();
    const row = (p, i) => `<${p.go ? 'button type="button"' : 'div'} class="pj"${p.go ? ` data-i="${i}"` : ''}><span><b>${h(p.name)}</b><small>${h(p.sub)}</small></span><span>${h(p.price)}</span></${p.go ? 'button' : 'div'}>`;
    el.innerHTML = `<div class="dh">${from ? `<button type="button" class="bk">&larr; ${h((get(from) || {}).title || from)}</button>` : ''}${d.logo ? `<img src="${h(d.logo)}" alt="">` : ''}<b>${h(d.name)}</b><span>${h(d.count)}</span><button class="x" type="button" aria-label="Close">&times;</button></div>
<div class="bd">${d.rows.map(r => `<div class="rw"><span>${h(r[0])}</span><span>${h(r[1])}</span></div>`).join('')}${d.web ? `<div class="bt"><a href="${h(d.web)}" target="_blank" rel="noopener">Company website</a></div>` : ''}
${d.groups.map(g => `<h5>${h(g[0])}</h5>${g[1].map(p => row(p, d.all.indexOf(p))).join('')}`).join('')}
<div class="sf" style="margin-top:10px">${h(d.source)}</div></div>`;
    el.setAttribute('aria-label', d.name); el.classList.remove('half'); el.scrollTop = 0; el.classList.add('on', 'pin'); document.body.classList.add('soc-pin');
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
    layer.on('click', e => {
      if (!data[name]) return;
      L.DomEvent.stopPropagation(e);
      open(name);
    });
    return layer;
  }
  Object.assign(api, {attach, close, open, has, openDev, ready, raw: n => raw[n], add: (k, v) => { data[k] = v; return k; }});
  return api;
})();
