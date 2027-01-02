/* 2 Jan 2027 user: the phone's own dropdown showed 333 names in one see-through list.
   This picker is a solid sheet with a search box and the sectors grouped by place. The <select> stays as the source of truth. */
(() => {
  const sel = document.getElementById('area'); if (!sel || document.getElementById('apk')) return;
  const css = `#areab{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;margin:0 0 12px;padding:9px 13px;border:1px solid #cbd6e6;border-radius:12px;background:#fff;color:#18283b;font:600 14.5px/1.3 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer}
#areab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#areab::after{content:'';flex:none;width:8px;height:8px;margin:-4px 3px 0 0;border:solid #5b6b86;border-width:0 2px 2px 0;transform:rotate(45deg)}
#areab:focus-visible,#apk button:focus-visible,#apk input:focus-visible{outline:3px solid #9dbcf5;outline-offset:1px}
#apk{position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;background:rgba(10,20,35,.5);font:14px/1.35 system-ui,-apple-system,sans-serif;color:#18283b}#apk[hidden]{display:none}
#apk .b{display:flex;flex-direction:column;width:min(520px,calc(100vw - 32px));height:min(680px,calc(100dvh - 48px));background:#fff;border-radius:18px;box-shadow:0 20px 60px rgba(10,20,35,.4);overflow:hidden}
#apk .t{display:flex;align-items:center;justify-content:space-between;padding:14px 10px 8px 18px;font-size:18px;font-weight:700}
#apk .t button{width:44px;height:44px;border:0;border-radius:50%;background:#eef2f8;color:#18283b;font-size:24px;line-height:1;cursor:pointer}
#apk input{margin:0 16px 10px;padding:11px 14px;border:1px solid #cbd6e6;border-radius:12px;background:#fff;color:#18283b;font:16px/1.3 system-ui,-apple-system,sans-serif}
#apk .g{display:flex;gap:7px;padding:0 16px 10px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid #e8edf4}#apk .g::-webkit-scrollbar{display:none}
#apk .g button{flex:none;min-height:40px;padding:8px 14px;border:1px solid #d5deec;border-radius:20px;background:#fff;color:#18283b;font:600 14px/1.2 inherit;font-family:inherit;cursor:pointer}#apk .g button[aria-pressed=true]{background:#235ed8;border-color:#235ed8;color:#fff}
#apk .l{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:12px 16px calc(20px + env(safe-area-inset-bottom))}
#apk h4{margin:14px 0 8px;font-size:13px;font-weight:650;color:#5b6b86}#apk h4:first-child{margin-top:0}
#apk .n{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:8px}
#apk .n button{min-height:44px;padding:4px;border:1px solid #d5deec;border-radius:11px;background:#fff;color:#18283b;font:600 14.5px/1.2 inherit;font-family:inherit;cursor:pointer}
#apk .r button{display:block;width:100%;min-height:46px;padding:11px 4px;border:0;border-bottom:1px solid #edf1f6;background:none;color:#18283b;font:500 15px/1.35 inherit;font-family:inherit;text-align:left;cursor:pointer}
#apk .l button.c{background:#eaf1ff;border-color:#235ed8;color:#1b4db8}#apk .l button:active{background:#eaf1ff}#apk .e{padding:24px 4px;color:#5b6b86}
@media(max-width:700px){#apk{align-items:flex-end}#apk .b{width:100%;height:88dvh;border-radius:18px 18px 0 0}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), {textContent: css}));
  const btn = Object.assign(document.createElement('button'), {type: 'button', id: 'areab'}); btn.setAttribute('aria-haspopup', 'dialog'); btn.appendChild(document.createElement('span'));
  sel.style.display = 'none'; sel.after(btn);
  const box = Object.assign(document.createElement('div'), {id: 'apk', hidden: true});
  box.innerHTML = '<div class="b" role="dialog" aria-modal="true" aria-label="Choose an area"><div class="t"><span>Choose an area</span><button type="button" aria-label="Close">&times;</button></div><input type="search" placeholder="Sector number or colony" aria-label="Find an area" autocomplete="off"><div class="g"></div><div class="l"></div></div>';
  document.body.appendChild(box);
  const inp = box.querySelector('input'), tabs = box.querySelector('.g'), list = box.querySelector('.l');
  const clean = s => s.replace(/\s*\(auto houses\)$/, '').replace(/\(\s+/g, '(').replace(/(\S)\(PART/gi, '$1 (Part').replace(/\(PART-?\s*/gi, '(Part ').replace(/Nagr\b/, 'Nagar').replace(/Nager\b/, 'Nagar').trim();
  const nat = (a, b) => a.s.localeCompare(b.s, undefined, {numeric: true});
  const items = () => [...sel.options].map(o => { const v = o.value, t = clean(o.textContent); let g = 'Colonies', s = t, m;
    if (v === '__all') g = '';
    else if (m = v.match(/^Pataudi Sector (\w+)$/)) { g = 'Pataudi'; s = m[1]; }
    else if (m = v.match(/^Sohna Sector (\w+)$/)) { g = 'Sohna'; s = m[1]; }
    else if (m = v.match(/^Dharuhera Sector (\w+)$/)) { g = 'Dharuhera'; s = m[1]; }
    else if (m = v.match(/^Sector (M\w+)$/)) { g = 'Manesar'; s = m[1]; }
    else if (/^Sector /.test(v)) { g = 'Gurgaon'; s = t.replace(/^Sector /, '').replace('Extension', 'Ext').replace(/Part /, 'Pt '); }
    else if (/\(auto houses\)$/.test(v)) g = 'Villages';
    return {v, t, s, g}; });
  const G = ['Gurgaon', 'Colonies', 'Manesar', 'Sohna', 'Pataudi', 'Dharuhera', 'Villages'], NUM = new Set(['Gurgaon', 'Manesar', 'Sohna', 'Pataudi', 'Dharuhera']);
  let tab = 'Gurgaon';
  const full = x => x.g === 'Pataudi' || x.g === 'Sohna' || x.g === 'Dharuhera' ? x.g + ' Sector ' + x.s : x.g === 'Manesar' ? 'Manesar Sector ' + x.s : x.t;
  const mk = (x, label) => { const b = Object.assign(document.createElement('button'), {type: 'button', textContent: label}); b.setAttribute('aria-label', full(x)); if (x.v === sel.value) b.className = 'c'; b.onclick = () => pick(x.v); return b; };
  const block = (cls, xs, f) => { const d = document.createElement('div'); d.className = cls; xs.forEach(x => d.appendChild(mk(x, f(x)))); return d; };
  function draw() {
    const all = items(), q = inp.value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); list.textContent = ''; tabs.textContent = '';
    tabs.hidden = !!q; tabs.style.display = q ? 'none' : '';
    if (q) {
      const w = q.split(' '), num = q.replace(/^(sector|sec)\s*/, '');
      const hit = all.filter(x => x.g).map(x => { const k = full(x).toLowerCase().replace(/[^a-z0-9]+/g, ' '), p = k.split(' '); if (!w.every(a => p.some(b => b.startsWith(a)) || k.includes(a) && a.length > 2)) return null; return {x, r: x.s.toLowerCase() === num ? 0 : k.startsWith(q) ? 1 : 2}; }).filter(Boolean).sort((a, b) => a.r - b.r || full(a.x).localeCompare(full(b.x), undefined, {numeric: true})).slice(0, 60);
      if (hit.length) list.appendChild(block('r', hit.map(h => h.x), full)); else list.appendChild(Object.assign(document.createElement('div'), {className: 'e', textContent: 'No area matches. Try a sector number, such as 65, or part of the name.'}));
      list.scrollTop = 0; return;
    }
    G.forEach(g => { const b = Object.assign(document.createElement('button'), {type: 'button', textContent: g}); b.setAttribute('aria-pressed', g === tab); b.onclick = () => { tab = g; draw(); list.scrollTop = 0; }; tabs.appendChild(b); });
    const xs = all.filter(x => x.g === tab).sort(nat);
    if (tab === 'Gurgaon') { const a = all.find(x => x.v === '__all'); if (a) list.appendChild(block('r', [a], () => 'All areas')); }
    if (NUM.has(tab)) { const h = document.createElement('h4'); h.textContent = (tab === 'Gurgaon' ? '' : tab + ' ') + 'Sectors'; if (tab !== 'Gurgaon') h.textContent = tab + ' sectors'; list.appendChild(h); const wide = xs.filter(x => x.s.length > 7); list.appendChild(block('n', xs.filter(x => x.s.length <= 7), x => x.s)); if (wide.length) list.appendChild(block('r', wide, x => x.t)); }
    else list.appendChild(block('r', xs, x => x.t));
  }
  const label = () => { const o = sel.selectedOptions[0], x = o && items().find(i => i.v === o.value); btn.firstChild.textContent = x ? (x.v === '__all' ? 'All areas' : full(x)) : 'Choose an area'; btn.setAttribute('aria-label', 'Area: ' + btn.firstChild.textContent); };
  function open() { const x = items().find(i => i.v === sel.value); tab = x && x.g || 'Gurgaon'; inp.value = ''; draw(); box.hidden = false; list.scrollTop = 0; const c = list.querySelector('.c'); if (c) c.scrollIntoView({block: 'center'}); if (innerWidth > 700) inp.focus(); }
  function close() { box.hidden = true; btn.focus({preventScroll: true}); }
  function pick(v) { close(); sel.value = v; label(); last = sel.value; sel.dispatchEvent(new Event('change', {bubbles: true})); if (innerWidth <= 700) { const p = document.getElementById('panel'), m = document.getElementById('min'); if (p && m && !p.classList.contains('min')) setTimeout(() => m.click(), 50); } }
  btn.onclick = open; inp.oninput = draw; box.querySelector('.t button').onclick = close;
  inp.onkeydown = e => { if (e.key === 'Enter') { const b = list.querySelector('button'); if (b && inp.value.trim()) b.click(); } };
  box.addEventListener('click', e => { if (e.target === box) close(); }); box.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); });
  let last = null, n = 0; setInterval(() => { if (sel.value !== last || sel.options.length !== n) { last = sel.value; n = sel.options.length; label(); } }, 300); label();
})();
