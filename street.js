/* 2 Jan 2027 user: "the map should look like this at all costs" - at street level the photo must be clear.
   From zoom 17 on the satellite view (today's photo or the Google one):
   1. no colour fills at all, so nothing washes over the photo
   2. one thin white line per plot; sector, block, zone and project outlines that double up or cross plots are hidden or thinned
   3. from zoom 18 the house number sits on each plot that has one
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
    if (sh >= w + 3) return [cx, cy, 0]; if (bl < w + 5 || sh < h + 2) return null;
    if (ba > Math.PI / 2) ba -= Math.PI; else if (ba < -Math.PI / 2) ba += Math.PI; return [cx, cy, Math.abs(ba) < .12 ? 0 : ba]; }
  const num = (ctx, l) => { const p = l._p, o = l.options; if (!p || p.L !== 'plots' || !p.n || o.opacity === 0 || o.stroke === false || !l._parts || !l._parts[0]) return; const z = map.getZoom(); if (z < ZN) return;
    const t = String(p.n), s = spot(l._parts[0], tw(t, z), PX(z)); if (s) paint(ctx, t, s[0], s[1], s[2], z); };
  /* plots that come from the map tiles get the same numbers through the tile drawer's own label step */
  const NUM = { place(lay, g, f) { const t = f && f.props && f.props.n; if (!t || !g || !g[0]) return; const z = lay.zoom, w = tw(String(t), z), s = spot(g[0], w, PX(z)); if (!s) return;
    const a = g[0][0].clone ? g[0][0].clone() : {x: 0, y: 0}; a.x = s[0]; a.y = s[1]; const rx = s[2] ? w / 2 : w / 2, ry = s[2] ? w / 2 : PX(z) / 2 + 1;
    return [{anchor: a, bboxes: [{minX: s[0] - rx, minY: s[1] - ry, maxX: s[0] + rx, maxY: s[1] + ry}], draw: ctx => paint(ctx, String(t), 0, 0, s[2], z)}]; } };
  const tiles = () => { map.eachLayer(l => { if (!l.labelRules || !l.paintRules || l._stn) return; l._stn = 1; const P = l.paintRules;
    l.labelRules.push({dataLayer: 'plots', minzoom: ZN, symbolizer: NUM, filter: (z, f) => P.some(r => r.dataLayer === 'plots' && !(r.minzoom > z) && (!r.filter || r.filter(z, f)))}); }); };
  const wrap = r => { if (!r || r._stw) return; r._stw = 1; const f = r._fillStroke;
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
  sync();
  return {on, sync};
} catch (e) { console.warn('street', e); return null; } })();
