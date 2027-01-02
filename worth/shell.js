/* The map's own search and house facts, without the map. The pieces in the middle are word for word from index.html; the small stand-ins here take the place of Leaflet and the page. */
window.Worth=(()=>{
const CUR={v:'__all'},$=id=>id==='area'?{get value(){return CUR.v},set value(x){CUR.v=x}}:id==='unit'?{value:'sqyd'}:{value:'',checked:true};
let S={hits:[],msg:'',proj:null};
const busy=t=>{if(/^(No |\d+ houses)/.test(t||''))S.msg=t},fillTypes=()=>{},style=0,shown=[],goSob=0,openPanel=()=>{};
const setTimeout=f=>{try{f()}catch(e){}};
const box=()=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;return{add(p){a=Math.min(a,p.lat);b=Math.min(b,p.lng);c=Math.max(c,p.lat);d=Math.max(d,p.lng)},getCenter:()=>({lat:(a+c)/2,lng:(b+d)/2})}};
const L={canvas(){},layerGroup(){const l=[];return{addLayer(x){l.push(x)},eachLayer(f){l.forEach(f)}}},
 featureGroup(h){S.hits=h.slice();return{getBounds(){}}},
 geoJSON(f){const g=f.geometry,ll=c=>typeof c[0]==='number'?{lat:c[1],lng:c[0]}:c.map(ll);let P=null;const l={getLatLngs:()=>P||(P=ll(g.coordinates)),getBounds(){const b=box();(function w(c){typeof c[0]==='number'?b.add({lat:c[1],lng:c[0]}):c.forEach(w)})(g.coordinates);return b},setStyle(){},bringToFront(){},bindPopup(){return l},on(){return l},openPopup(){S.hits=[l]}};return{getLayers:()=>[l]}}};
const map={fitBounds(){}};
/* the map's card function hands over its facts instead of drawing */
const HC={card:d=>d,front:()=>null};
/*MAP*/
/*CHOICES*/
/* ---- projects: names come from a small list. A project's own rate is read from the map's file, only when one of its plots is picked ---- */
let SPJ=null,LIST=[],BIG=null;
async function projs(sel){const l=(SPJ||{})[sel]||[];/* two projects keep their plots inside the big file itself */for(const p of l)if(p.inl&&!p.plots){const x=((await big())[sel]||[]).find(x=>x.id===p.id);p.plots=x&&x.plots||[]}await Promise.all(l.filter(p=>p.plotf&&!p.plots).map(async p=>{const a=await fetch(p.plotf).then(r=>r.ok?r.json():null).catch(()=>null);if(a)p.plots=a}));return l}
const big=()=>BIG||(BIG=fetch('sector_projects.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{BIG=null;throw e}));
async function goProj(s,id){S.proj={s,id}}
async function pltFind(sel,no,pid){for(const p of await projs(sel))if(!pid||p.id===pid)for(const r of p.plots||[])if(String(r[0]).toLowerCase()===no){S.hits=[{pj:p,r,sec:sel}];return true}return false}
/* the same files the map opens for an area, fetched side by side */
async function show(sel){const a=[sel,...(PART[sel]||[])];await Promise.all(a.map(n=>ensure(n)));a.forEach(n=>layerFor(n))}
let ready=null;
const load=()=>ready||(ready=(async()=>{const j=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
 const [ix,hid,pl,xp]=await Promise.all([j('index.json'),j('hide_plots.json').catch(()=>({})),j('worth/places.json').catch(()=>[]),j('extra_plots.json').catch(()=>({}))]);
 window.__HP=hid;wire(ix);SPJ={};LIST=pl;for(const x of pl)(SPJ[x.s]=SPJ[x.s]||[]).push({id:x.id,name:x.n,short:x.h||'',aka:x.a||[],plotf:x.f||xp[x.s+'|'+x.id],pc:x.pc,k:x.k,inl:x.i});
 Lst.init({map:{on(){}},box:()=>null,sizes:n=>[n,...(PART[n]||[])].flatMap(k=>(AREAS[k]||{}).feats||[]).filter(f=>f.p.L==='plots'&&f.p.a>0).map(f=>f.p.a),shapes:async()=>({}),canon:n=>WIN[n]||n,name:n=>LAB[n]||n,sel:()=>'__all'})})().catch(e=>{ready=null;throw e}));
function wire(ix){
/*AREAS*/
}
const ringLL=g=>(g.type==='MultiPolygon'?g.coordinates[0][0]:g.coordinates[0]).map(c=>[c[1],c[0]]);
/* one house: the map card's words, the facts that go into the price, and its outline */
async function house(h){let c,ring,at;if(h.pj){const J=await big(),p=(J[h.sec]||[]).find(x=>x.id===h.pj.id);if(!p)throw Error('project');c=plotPop({...p,plots:[]},h.r);ring=h.r[4];const la=ring.map(q=>q[0]),ln=ring.map(q=>q[1]);at={lat:(Math.min(...la)+Math.max(...la))/2,lng:(Math.min(...ln)+Math.max(...ln))/2}}
 else{c=popup(h.p,h.n);ring=ringLL(h.p._g);at=h.p._c}
 const t=document.createElement('div');t.innerHTML=c.est||'';const e=t.querySelector('.he'),o={title:c.title,sub:c.sub,sqm:c.sqm,type:h.p?h.p.t:'',block:h.p?h.p.sb||'':h.r[2]||'',warn:c.warn,ring,at,src:h,d:e?JSON.parse(e.dataset.d):null,h:null};
 if(o.d){let f=await HP.facts(o.d.lat,o.d.lng);if(!f&&o.d.plot)f={f:0,y:2005,kind:0,w:0,fc:''};else if(f)f.fc=HP.face(o.d,f.b);o.h=f}return o}
const price=(d,h)=>{const q=HP.place(d,h);return{q,c:HP.calc({...d,...h,pos:q.sum}),flat:HP.calc({...d,...h,pos:0})}};
const wrap=l=>l.pj?l:{p:l._p,n:nameOfLayer(l),sec:CUR.v};
const nameOfLayer=l=>{for(const n in layers){let y=false;layers[n].eachLayer(x=>{if(x===l)y=true});if(y)return n}return''};
/* what was typed -> {hits} or {msg} or {proj} or {area} */
async function find(v){await load();S={hits:[],msg:'',proj:null};CUR.v='__all';const r=S,ok=await smartSearch(v);return{hits:r.hits.map(wrap),msg:r.msg,proj:r.proj,area:CUR.v==='__all'?'':CUR.v,label:CUR.v==='__all'?'':LAB[CUR.v]||CUR.v,ok}}
const nz=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
/* areas with house plots on the map */
function areas(){const o=[];for(const w in LAB)if([w,...(PART[w]||[])].some(n=>AREAS[n]&&!AREAS[n].np&&(AREAS[n].pre||AREAS[n].pl>0))||(SPJ[w]||[]).some(p=>p.plotf))o.push(LAB[w]);return[...new Set(o)].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))}
/* a society by name: exact first, then a name that starts with or holds what was typed */
function society(v){const k=nz(v);if(k.length<3)return[];const o=[];for(const x of LIST){const N=[x.n,x.h,...(x.a||[])].filter(Boolean).map(nz);const s=Math.min(...N.map(n=>n===k?0:n.startsWith(k+' ')?1:n.startsWith(k)?2:(' '+n).includes(' '+k)?3:k.split(' ').every(w=>(' '+n).includes(' '+w))?4:9));if(s<9)o.push([s,x])}return o.sort((a,b)=>a[0]-b[0]||a[1].n.length-b[1].n.length).map(x=>({...x[1],score:x[0]}))}
/* houses of a like size close by, in the same colony: the same rule as the full house page */
async function near(o){const out=[];let l=[];const yd=o.d.yd,ll=o.at;
 if(o.src.pj)l=(o.src.pj.plots||[]).filter(r=>r!==o.src.r&&Math.abs(r[1]*1.19599/yd-1)<=.12).map(r=>{const la=r[4].map(q=>q[0]),ln=r[4].map(q=>q[1]);return{s:{pj:o.src.pj,r,sec:o.src.sec},c:{lat:(Math.min(...la)+Math.max(...la))/2,lng:(Math.min(...ln)+Math.max(...ln))/2}}});
 else for(const f of AREAS[o.src.n].feats){const p=f.p;if(p.L!=='plots'||p===o.src.p||!p.a||!p._c||!String(p.n||'').trim()||Math.abs(p.a*1.19599/yd-1)>.12)continue;l.push({s:{p,n:o.src.n,sec:o.src.sec},c:p._c})}
 l=l.map(x=>({...x,d:Math.hypot((x.c.lat-ll.lat)*110850,(x.c.lng-ll.lng)*97799)})).filter(x=>x.d>=9).sort((a,b)=>a.d-b.d).slice(0,14);const seen=new Set([o.title]);
 for(const x of l){const q=await house(x.s);if(!q.d||!q.h||!o.src.pj&&!q.h.f||seen.has(q.title))continue;seen.add(q.title);out.push({...q,dist:x.d,tot:price(q.d,q.h).c.tot});if(out.length===5)break}return out}
return{load,find,house,price,near,areas,society,FL,YR,D8,nz,isArea:v=>{const n=areaKeys().get(akey(v))||areaKeys().get(nrm(v));return n?LAB[n]||n:''}}})();
