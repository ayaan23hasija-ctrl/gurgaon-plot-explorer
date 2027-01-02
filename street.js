/* 2 Jan 2027 user: "the map should look like this at all costs" - at street level the photo must be clear.
   From zoom 17 on the satellite view (today's photo or the Google one):
   1. no colour fills at all, so nothing washes over the photo
   2. one thin white line per plot; sector, block, zone and project outlines that double up or cross plots are hidden or thinned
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
  const wrap = r => { if (!r || r._stw) return; r._stw = 1; const f = r._fillStroke;
    r._fillStroke = function (ctx, l) { let q = null; try { if (on()) q = rule(l); } catch (e) {}
      if (!q) return f.call(this, ctx, l);
      const o = l.options, sv = {}; for (const k in q) { sv[k] = o[k]; o[k] = q[k]; }
      try { return f.call(this, ctx, l); } finally { for (const k in sv) o[k] = sv[k]; } }; };
  const all = () => { const s = new Set(); if (typeof rend !== 'undefined') s.add(rend); map.eachLayer(l => { if (l instanceof L.Canvas) s.add(l); else if (l._renderer instanceof L.Canvas) s.add(l._renderer); }); return s; };
  let was = null, wz = null, t = 0;
  /* a zoom redraws everything by itself; only a switch between map and satellite at the same zoom needs a redraw asked for */
  const sync = () => { t = 0; const s = all(); s.forEach(wrap); const n = on(), z = map.getZoom(); map.getContainer().classList.toggle('street', n);
    if (n !== was && z === wz) { s.forEach(r => { try { if (r._map && r._redraw) { r._redrawBounds = null; r._redraw(); } } catch (e) {} }); try { window.PMT && PMT.rerenderTiles && PMT.rerenderTiles(); } catch (e) {} }
    was = n; wz = z; };
  const soon = () => { if (!t) t = setTimeout(sync, 120); };
  map.on('zoomend layeradd', soon);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#bsw,#roadsref')) setTimeout(sync, 60); });
  sync();
  return {on, sync};
} catch (e) { console.warn('street', e); return null; } })();
