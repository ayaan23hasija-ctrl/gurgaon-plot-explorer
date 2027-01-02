/* 2 Jan 2027: phones ran out of memory holding every project outline and note as loose objects.
   A helper thread reads the ORIGINAL sector_projects.json and sector_plans.json, packs the outlines and long texts into a few tight blocks, and hands those over.
   Nothing is pre-made or stored, so it can never go out of date: any new field or edit in those two files shows at once.
   To the rest of the page a project looks the same as before: p.shape, p.rows, p.note, p.src and p.links are unpacked when somebody asks.
   If anything here fails, the page loads the two files the old way. */
(() => {
  if (Math.min(screen.width, screen.height) >= 700 && !/[?&]light=1/.test(location.search)) return;
  if (!window.JF || !window.Worker || !window.TextDecoder || /[?&]light=0/.test(location.search)) return;
  const COLD = ['rows', 'note', 'src', 'links'];
  const work = function () {
    const enc = new TextEncoder();
    onmessage = async e => { try {
      const {u, kind, COLD} = e.data, r = await fetch(u); if (!r.ok) throw Error(r.status); const J = await r.json();
      const parts = []; let at = 0; const put = o => { const b = enc.encode(JSON.stringify(o)); parts.push(b); const a = at; at += b.length; return [a, at]; };
      const join = () => { const B = new Uint8Array(at); let i = 0; for (const b of parts) { B.set(b, i); i += b.length; } return B; };
      if (kind === 'plans') {
        const ix = {}, bb = {};
        for (const s in J) { ix[s] = put(J[s]); const b = [90, 180, -90, -180]; (function w(c) { if (typeof c[0] === 'number') { if (c[1] < b[0]) b[0] = c[1]; if (c[0] < b[1]) b[1] = c[0]; if (c[1] > b[2]) b[2] = c[1]; if (c[0] > b[3]) b[3] = c[0]; } else c.forEach(w); })((J[s].features || []).map(f => f.geometry.coordinates).filter(c => c.length)); bb[s] = b; }
        const B = join(); postMessage({ix, bb, B}, [B.buffer]); return;
      }
      let n = 0; for (const s in J) for (const p of J[s]) for (const g of p.shape || []) { n += 1; for (const q of g) n += 1 + 2 * q.length; }
      const N = new Int32Array(n), M = 1e7; let i = 0;
      for (const s in J) for (const p of J[s]) {
        const sh = p.shape, i0 = i, b = [90, 180, -90, -180]; let ok = Array.isArray(sh);
        if (ok) out: for (const g of sh) { N[i++] = g.length; for (const q of g) { N[i++] = q.length; for (const c of q) { const y = Math.round(c[0] * M), x = Math.round(c[1] * M); if (c.length !== 2 || y / M !== c[0] || x / M !== c[1]) { ok = false; break out; } N[i++] = y; N[i++] = x; if (c[0] < b[0]) b[0] = c[0]; if (c[1] < b[1]) b[1] = c[1]; if (c[0] > b[2]) b[2] = c[0]; if (c[1] > b[3]) b[3] = c[1]; } } }
        if (ok) { p._s = [i0, sh.length]; if (i > i0) p._bb = b; delete p.shape; } else i = i0; /* an outline that does not pack exactly stays as it is */
        const c = {}; let any = 0; for (const k of COLD) if (k in p) { c[k] = p[k]; delete p[k]; any = 1; } if (any) p._c = put(c);
      }
      const B = join(), N2 = N.slice(0, i); postMessage({J, N: N2, B}, [B.buffer, N2.buffer]);
    } catch (x) { postMessage({err: String(x)}); } };
  };
  const ask = (u, kind) => new Promise((ok, no) => { const url = URL.createObjectURL(new Blob(['(' + work + ')()'], {type: 'text/javascript'})), w = new Worker(url), end = () => { clearTimeout(t); w.terminate(); URL.revokeObjectURL(url); }, t = setTimeout(() => { end(); no(Error('slow')); }, 90000);
    w.onmessage = e => { end(); e.data.err ? no(Error(e.data.err)) : ok(e.data); }; w.onerror = e => { end(); no(Error(e.message || 'worker')); }; w.postMessage({u: new URL(u, location.href).href, kind, COLD}); });
  const dec = new TextDecoder(), text = (B, a) => JSON.parse(dec.decode(B.subarray(a[0], a[1])));
  /* keeps the last few unpacked ones at hand */
  const keep = (max, make) => { const m = new Map(); return k => { let v = m.get(k); if (v !== undefined) return v; v = make(k); if (m.size >= max) { let n = max >> 2; for (const o of m.keys()) { m.delete(o); if (!--n) break; } } m.set(k, v); return v; }; };
  async function projects(u) {
    const {J, N, B} = await ask(u, 'projects');
    const shape = keep(500, p => { let [i, n] = p._s; const o = []; for (; n; n--) { const g = []; for (let k = N[i++]; k; k--) { const q = []; for (let c = N[i++]; c; c--) { q.push([N[i] / 1e7, N[i + 1] / 1e7]); i += 2; } g.push(q); } o.push(g); } return o; });
    const cold = keep(120, p => text(B, p._c)), proto = {};
    const def = (k, get) => Object.defineProperty(proto, k, {get, set(v) { Object.defineProperty(this, k, {value: v, writable: true, configurable: true, enumerable: true}); }, configurable: true});
    def('shape', function () { return this._s ? shape(this) : undefined; }); for (const k of COLD) def(k, function () { return this._c ? cold(this)[k] : undefined; });
    for (const s in J) for (const p of J[s]) Object.setPrototypeOf(p, proto); return J;
  }
  async function plans(u) { const {ix, bb, B} = await ask(u, 'plans'), get = keep(45, s => text(B, ix[s])), o = {}; for (const s in ix) Object.defineProperty(o, s, {enumerable: true, configurable: true, get: () => get(s)}); Object.defineProperty(o, '_bb', {value: bb}); return o; }
  const old = window.JF, L = {};
  window.JF = u => { const f = /^sector_projects\.json/.test(u) ? projects : /^sector_plans\.json/.test(u) ? plans : null; if (!f) return old(u); return L[u] || (L[u] = f(u).catch(e => { console.info('light copy not used:', e.message); return old(u); }).then(v => { if (!Object.keys(v).length) delete L[u]; return v; })); };
})();
