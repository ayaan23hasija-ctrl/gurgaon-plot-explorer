/* 2 Jan 2027 user: "the map should look like this at all costs" - at street level the photo must be clear.
   From zoom 17 on the satellite view (today's photo or the Google one):
   1. no colour fills at all, so nothing washes over the photo
   2. one thin white line per plot; sector, block, zone and project outlines that double up or cross plots are hidden or thinned
   3. from zoom 18 the house number sits on each plot that has one
   5. road names in bold white with a dark edge (the road-name layer at full strength, not faded)
   4. under it, a small dark label with the site's own estimate for that house, where there is one and it fits
   Further out nothing changes: teal plotted colonies and blue projects stay separate colours.
   How: the shapes are not touched. Only the moment of drawing is changed, so taps, cards, estimates, plot shapes and memory stay as they were,
   and zooming out brings every colour back by itself. Loads after the page's own map code. */
window.Street = (() => { try {
  if (typeof map === 'undefined' || !window.L) return null;
  const Z = 17, on = () => map.getZoom() >= Z && (typeof satOn !== 'function' || satOn());
  const white = c => /^#fff(fff)?$/i.test(c || ''), gold = c => /^#ff[c-e][0-9a-f]0[0-9a-f]$/i.test(c || '');
  const HIDE = {fill: false, stroke: false}, LINE = {fill: false, weight: 1, opacity: .95, dashArray: null, _dashArray: null};
  /* what to draw instead, or null to draw as usual */
  function rule(l) { const o = l.options;
    if (/^#101828$/i.test(o.color || '') && !o.fill) return null;                            /* the dark edge under a chosen project's yellow line */
    if (gold(o.color)) return o.fill && o.fillOpacity ? {fill: false} : null;            /* the chosen house or project: keep its highlight, clear inside */
    if (l._p && l._p.L === 'plots') return null;                                          /* house plots: already one thin white line */
    if (l._p) return o.opacity === 0 || o.stroke === false ? null : {fill: false, color: '#ffffff', weight: Math.min(o.weight || 1, 1)};   /* flats, shops and sites in an area's own file */
    if (white(o.color) && o.stroke !== false && o.weight <= 1.3 && o.interactive !== false) return o.fill && o.fillOpacity ? {fill: false} : null;   /* a project's own plots */
    if (l._pk || l._pid) return l._pf ? HIDE : o.weight >= 3.5 ? {fill: false} : LINE;   /* projects: a thin line; none where its plots are drawn one by one (the page marks those _pf from zoom 17) */
    return HIDE;                                                                           /* sector, block, zone and road-strip shapes */
  }
  /* 3. the house number on each plot, from zoom 18, painted into the same picture as the plot lines: no extra objects on the page, so memory stays flat.
     Shown only where the number fits inside its own plot (turned along the plot when the plot is narrow), and nothing where there is no number. */
  const ZN = 18, PX = z => z >= 19 ? 12 : 11, FONT = z => '700 ' + PX(z) + 'px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif', tw = (t, z) => t.length * PX(z) * .6 + 3;
  function paint(ctx, t, x, y, ang, z) { ctx.save(); ctx.translate(x, y); if (ang) ctx.rotate(ang); ctx.globalAlpha = 1; ctx.font = FONT(z); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (ctx.setLineDash) ctx.setLineDash([]);
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,18,30,.88)'; ctx.strokeText(t, 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(t, 0, 0); ctx.restore(); }
  /* where a number of width w goes on a plot given as screen points: [x, y, angle], or null when it does not fit */
  function spot(R, w, h) { const n = R.length; if (n < 3) return null; let A = 0, cx = 0, cy = 0, bl = 0, ba = 0;
    for (let i = 0; i < n; i++) { const p = R[i], q = R[(i + 1) % n], k = p.x * q.y - q.x * p.y, dx = q.x - p.x, dy = q.y - p.y, d = dx * dx + dy * dy; A += k; cx += (p.x + q.x) * k; cy += (p.y + q.y) * k; if (d > bl) { bl = d; ba = Math.atan2(dy, dx); } }
    if (Math.abs(A) < 40) return null; cx /= 3 * A; cy /= 3 * A; bl = Math.sqrt(bl); const sh = Math.abs(A) / 2 / bl;
    if (ba > Math.PI / 2) ba -= Math.PI; else if (ba < -Math.PI / 2) ba += Math.PI;
    if (sh >= w + 3) return [cx, cy, 0, sh, bl, ba]; if (bl < w + 5 || sh < h + 2) return null;
    return [cx, cy, Math.abs(ba) < .12 ? 0 : ba, sh, bl, ba]; }
  /* 4. a small dark price label under the number, where the site already has an estimate for that house. It is the very figure the house card shows
     (same inputs, same sum in house-price.js), rounded. Worked out once per plot, a few at a time, and kept as a short text on the plot: no page objects.
     Shown only where both the number and the price fit inside the plot, so a crowded view shows fewer. Real homes for sale keep their own red labels. */
  const FC = {N: 'North', S: 'South', E: 'East', W: 'West', NE: 'North-East', NW: 'North-West', SE: 'South-East', SW: 'South-West'};
  const short = x => x >= 10000 ? Math.round(x / 100) + ' Cr' : x >= 100 ? (+(x / 100).toFixed(1)) + ' Cr' : Math.round(x) + ' L';
  const Q = []; let busy = 0, cap = null; const RS = new Set();
  const again = () => RS.forEach(r => { try { if (r._map && r._redraw) { r._redrawBounds = null; r._redraw(); } } catch (e) {} });
  async function work() { if (busy) return; busy = 1; let n = 0; try { while (Q.length) { const l = Q.shift(), p = l._p; let t = '';
      if (p._sz) { p._pl = ''; continue; }   /* size being checked: no price */
      try { const fc = facingOf(p, l._ar), d = {lat: p._c.lat, lng: p._c.lng, yd: (p.a || HP.area(p._g)) * 1.19599, m: p.a ? 0 : 1, area: l._ar, type: p.t, r: HP.rateOf(l._ar), corner: p.c ? 1 : 0, park: p.pk ? 1 : 0, fr: p.f ? 1 : 0, fc: fc ? (FC[String(fc).toUpperCase().replace(/\W/g, '')] || fc) : ''};
        if (HP.box(d)) { const h = await HP.facts(d.lat, d.lng); if (h) { h.fc = HP.face(d, h.b); const c = HP.calc({...d, ...h, pos: HP.place(d, h).sum}); if (c && c.tot > 0) t = short(c.tot); } } } catch (e) {}
      p._pl = t; if (++n % 30 === 0) await new Promise(r => setTimeout(r, 0)); } } finally { busy = 0; again(); } }
  function pill(ctx, t, x, y) { const w = t.length * 6.3 + 12; ctx.save(); ctx.globalAlpha = 1; if (ctx.setLineDash) ctx.setLineDash([]); ctx.beginPath(); const r = 8, x0 = x - w / 2, y0 = y - 8;
    ctx.moveTo(x0 + r, y0); ctx.arcTo(x0 + w, y0, x0 + w, y0 + 16, r); ctx.arcTo(x0 + w, y0 + 16, x0, y0 + 16, r); ctx.arcTo(x0, y0 + 16, x0, y0, r); ctx.arcTo(x0, y0, x0 + w, y0, r); ctx.closePath();
    ctx.fillStyle = 'rgba(14,24,40,.9)'; ctx.fill(); ctx.font = '700 11px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(t, x, y + .5); ctx.restore();
    if (cap && cap.hidden) cap.hidden = false; }
  const num = (ctx, l) => { const p = l._p, o = l.options; if (!p || p.L !== 'plots' || !p.n || o.opacity === 0 || o.stroke === false || !l._parts || !l._parts[0]) return; const z = map.getZoom(); if (z < ZN) return;
    const t = String(p.n), s = spot(l._parts[0], tw(t, z), PX(z)); if (!s) return;
    if (p._pl === undefined && l._ar && p._c && window.HP && typeof facingOf === 'function') { p._pl = null; Q.push(l); if (!busy) setTimeout(work, 60); }
    const pw = p._pl ? p._pl.length * 6.3 + 12 : 0;
    const ab = Math.abs(s[5]), W = ab < .3 ? s[4] : s[3], H = ab < .3 ? s[3] : ab > 1.27 ? s[4] : s[3];   /* room across and down the screen */
    if (pw && s[2] === 0 && W >= pw + 4 && H >= 32) { paint(ctx, t, s[0], s[1] - 8, 0, z); pill(ctx, p._pl, s[0], s[1] + 8); }
    else paint(ctx, t, s[0], s[1], s[2], z); };
  /* plots that come from the map tiles get the same numbers through the tile drawer's own label step */
  const NUM = { place(lay, g, f) { const t = f && f.props && f.props.n; if (!t || !g || !g[0]) return; const z = lay.zoom, w = tw(String(t), z), s = spot(g[0], w, PX(z)); if (!s) return;
    const a = g[0][0].clone ? g[0][0].clone() : {x: 0, y: 0}; a.x = s[0]; a.y = s[1]; const rx = s[2] ? w / 2 : w / 2, ry = s[2] ? w / 2 : PX(z) / 2 + 1;
    return [{anchor: a, bboxes: [{minX: s[0] - rx, minY: s[1] - ry, maxX: s[0] + rx, maxY: s[1] + ry}], draw: ctx => paint(ctx, String(t), 0, 0, s[2], z)}]; } };
  const tiles = () => { map.eachLayer(l => { if (!l.labelRules || !l.paintRules || l._stn) return; l._stn = 1; const P = l.paintRules;
    l.labelRules.push({dataLayer: 'plots', minzoom: ZN, symbolizer: NUM, filter: (z, f) => P.some(r => r.dataLayer === 'plots' && !(r.minzoom > z) && (!r.filter || r.filter(z, f)))}); }); };
  const wrap = r => { if (!r || r._stw) return; r._stw = 1; RS.add(r); const f = r._fillStroke;
    r._fillStroke = function (ctx, l) { let q = null; try { if (on()) q = rule(l); } catch (e) {}
      if (!q) { const v = f.call(this, ctx, l); try { num(ctx, l); } catch (e) {} return v; }
      const o = l.options, sv = {}; for (const k in q) { sv[k] = o[k]; o[k] = q[k]; }
      try { return f.call(this, ctx, l); } finally { for (const k in sv) o[k] = sv[k]; } }; };
  const all = () => { const s = new Set(); if (typeof rend !== 'undefined') s.add(rend); map.eachLayer(l => { if (l instanceof L.Canvas) s.add(l); else if (l._renderer instanceof L.Canvas) s.add(l._renderer); }); return s; };
  let was = null, wz = null, t = 0;
  /* a zoom redraws everything by itself; only a switch between map and satellite at the same zoom needs a redraw asked for */
  const sync = () => { t = 0; const s = all(); s.forEach(wrap); try { tiles(); } catch (e) {} const n = on(), z = map.getZoom(); map.getContainer().classList.toggle('street', n);
    if (n !== was && z === wz) { s.forEach(r => { try { if (r._map && r._redraw) { r._redrawBounds = null; r._redraw(); } } catch (e) {} }); try { window.PMT && PMT.rerenderTiles && PMT.rerenderTiles(); } catch (e) {} }
    was = n; wz = z; };
  const soon = () => { if (!t) t = setTimeout(sync, 120); };
  map.on('zoomend layeradd', soon);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#bsw,#roadsref')) setTimeout(sync, 60); });
  /* the one visible line that says what the dark labels are */
  try { const C = L.control({position: 'topright'}); C.onAdd = () => { cap = L.DomUtil.create('div', 'stcap'); cap.textContent = 'Prices on houses are estimates'; cap.hidden = true; return cap; }; C.addTo(map);
    document.head.appendChild(Object.assign(document.createElement('style'), {textContent: '.stcap{padding:5px 10px;border-radius:14px;background:rgba(14,24,40,.88);color:#fff;font:600 12px/1.3 system-ui,-apple-system,sans-serif;pointer-events:none}.stcap[hidden]{display:none}/* 5. road names: the road-name layer at full strength on the clear photo, white letters with their dark edge */.street .roadsref{opacity:1!important;filter:contrast(1.25) brightness(1.08)!important}@media(max-width:700px){.leaflet-container:has(.leaflet-popup) .stcap{display:none}}'}));
    map.on('zoomend', () => { if (cap && map.getZoom() < ZN) cap.hidden = true; }); } catch (e) {}
  sync();
  return {on, sync};
} catch (e) { console.warn('street', e); return null; } })();
