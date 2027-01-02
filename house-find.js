/* 2 Jan 2027 user: every outlined house must be searchable, however the address is typed. F12/5, F-12/5, "f12 5", "house 5 f12 dlf 1", "dlf phase 1 f12/10".
   houses.json (built by tools/build_houses.js) lists the house numbers of every colony, for the suggestions and for "which area?". The map data itself decides what is opened. */
window.HF=(()=>{let C,ix=null,ixp=null,lit=[],box;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),sq=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const ROM={one:1,two:2,three:3,four:4,five:5,i:1,ii:2,iii:3,iv:4,v:5};
const css=document.createElement('style');css.textContent='#hfm{position:fixed;z-index:1099;left:380px;top:16px;max-width:min(430px,calc(100vw - 440px));box-sizing:border-box;background:#fff;color:#18283b;border-radius:14px;box-shadow:0 8px 30px rgba(10,23,40,.35);padding:12px 44px 12px 15px;font:14px/1.45 system-ui,-apple-system,sans-serif;max-height:46vh;overflow:auto}#hfm[hidden]{display:none}#hfm p{margin:0}#hfm .o{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}#hfm .o button{min-height:40px;padding:7px 12px;border:1px solid #b9cbef;border-radius:10px;background:#eef4ff;color:#1d4fb8;font:600 13.5px system-ui,-apple-system,sans-serif;cursor:pointer;text-align:left}#hfm .x{position:absolute;right:6px;top:6px;width:36px;height:36px;border:0;border-radius:50%;background:none;color:#45556f;font-size:22px;line-height:1;cursor:pointer}@media(max-width:700px){#hfm{left:50px;right:10px;top:12px;max-width:none;max-height:38vh}}';document.head.appendChild(css);
function msg(t,opts){if(!box){box=document.createElement('div');box.id='hfm';box.setAttribute('role','status');document.body.appendChild(box)}if(!t){box.hidden=true;return}box.innerHTML='<button type="button" class="x" aria-label="Close">&times;</button><p>'+esc(t)+'</p>'+(opts&&opts.length?'<div class="o">'+opts.map((o,i)=>'<button type="button" data-i="'+i+'">'+esc(o.t)+'</button>').join('')+'</div>':'');box.hidden=false;box.onclick=e=>{if(e.target.closest('.x'))return msg('');const b=e.target.closest('[data-i]');if(b){msg('');opts[+b.dataset.i].f()}};C.fold()}
/* ---- reading what was typed ---- */
function tidy(v){return ' '+String(v).toLowerCase().replace(/[–—]/g,'-').replace(/[,;:()#]|\.(?!\d)/g,' ').replace(/\b(haryana|india|\d{6})\b/g,' ').replace(/\s+/g,' ').trim()+' '}
/* DLF is typed a dozen ways: dlf 1, dlf ph-1, dlf phase one, dlf city phase I, dlfphase1, phase 1 */
function dlf(s){const N='([1-5]|i{1,3}|iv|v|one|two|three|four|five)',k=x=>ROM[x]||+x;let m=new RegExp('\\bdlf[\\s-]*(?:city)?[\\s-]*(?:phase|phas|ph|p)?[\\s-]*'+N+'(?=[\\s/-]|$)').exec(s)||new RegExp('\\b(?:phase|ph)[\\s-]*'+N+'[\\s-]*(?:of )?dlf(?: city)?\\b').exec(s);
 if(!m){m=new RegExp('(?:^|\\s)(?:phase|ph)[\\s-]*'+N+'(?=\\s|$)').exec(s);if(m&&/[a-z]{3}/.test((s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).replace(NOISE,' ')))m=null}
 if(!m)return null;return{nm:'DLF Phase '+k(m[1]),rest:tidy(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length).replace(/^-/,' ')).replace(/\bsector \d+[a-z]?\b/,' ')}}
const NOISE=/\b(house|home|plot|kothi|villa|flat|address|number|num|no|h\s?no|hno|street|st|road|rd|lane|gali|block|blk|gurgaon|gurugram|near|in|at|on|the|of|and)\b\.?/g;
function area(s){const d=dlf(s);if(d&&C.win(d.nm))return{nm:C.win(d.nm),rest:d.rest};
 const T=s.trim().split(' ');let b=null;for(let i=0;i<T.length;i++)for(let j=i+1;j<=T.length;j++){const sp=T.slice(i,j).join(' ');if(!/[a-z]/.test(sp)||!/[a-z]{3}|\bs(ec)?[\s-]?\d/.test(sp)||/\//.test(sp))continue;if(/^s-?\d/.test(sp)&&T.length-(j-i)===0)continue;const nm=C.areaOf(sp);if(nm&&(!b||sp.length>b.n))b={nm,n:sp.length,i,j}}
 return b?{nm:b.nm,rest:tidy(T.slice(0,b.i).concat(T.slice(b.j)).join(' ')).replace(/\b(sector|sec)[\s-]*\d+[a-z]?\b/,' ')}:{nm:null,rest:s}}
/* -> {st:'f12',no:'5'} a house on a street or in a numbered block; {st:'f12'} the street only; {b:'a',no:'1082'}; {no:'2541'}; raw = all of it squashed */
function house(r){r=r.replace(NOISE,' ').replace(/\s+/g,' ').trim();const raw=sq(r);if(!/\d/.test(raw))return null;const w=r.replace(/\b[a-z]{1,2}\b|\d+|[^a-z]/g,' ').match(/[a-z]{3,}/g)||[];let t=r;for(const x of w)t=t.replace(x,' ');t=t.replace(/\s*([\/-])\s*/g,'$1').replace(/\s+/g,' ').trim().replace(/^[\/-]+|[\/-]+$/g,'');let m;const o={raw:sq(t),w,txt:t.toUpperCase()};
 if(m=/^([a-z]{1,2})[\s-]?(\d{1,3}[a-z]?)[\s\/-]+(\d+[\s-]?[a-z]?(?:[\/-]\d+)?)$/.exec(t))return{...o,st:m[1]+m[2],no:sq(m[3]),L:m[1],sl:/\//.test(t)};
 if(m=/^(\d+[a-z]?)[\s\/-]+([a-z]{1,2})[\s-]?(\d{1,3}[a-z]?)$/.exec(t))return{...o,st:m[2]+m[3],no:m[1],L:m[2],rev:1};
 if(m=/^([a-z]{1,2})[\s\/-]?(\d+)[\s-]?([a-z]?)$/.exec(t))return{...o,b:m[1],no:m[2]+m[3],L:m[1]};
 if(m=/^(\d+)[\s-]?([a-z]?)[\s\/-]+([a-z]{1,2})$/.exec(t))return{...o,b:m[3],no:m[1]+m[2],L:m[3]};
 if(m=/^(\d+)[\s-]?([a-z]?)$/.exec(t))return{...o,no:m[1]+m[2]};
 return{...o,no:o.raw,odd:1}}
function read(v){const a=area(tidy(v)),h=house(a.rest);return{nm:a.nm,h}}
const show=h=>h.st?nice(h.st)+'/'+h.no.toUpperCase():h.b?h.b.toUpperCase()+'-'+h.no.toUpperCase():h.txt||h.no.toUpperCase();
const nice=s=>String(s).toUpperCase().replace(/^([A-Z]+)-?(\d)/,'$1-$2');
/* ---- matching one plot ---- */
/* real block names only; B057 or H197 are our own drawing numbers */
const BL=/^(?!add)[a-z]{1,3}([\s-]?[1-9]\d?[a-z]?)?$/i,blks=p=>[p.sb,p.b].map(x=>String(x||'').trim()).filter(x=>BL.test(x)&&!/^(s|sec)-?\d/i.test(x));
function keys(p){const n=sq(p.n),h=sq(p.hn2)||n,B=blks(p).map(sq);return{n,h,s:sq(p.str),B}}
/* 3 = exact, 2 = same number with the block left out or a loose reading, 0 = no */
function fits(h,k,p){if(!k.n&&!k.h)return 0;
 if(h.st){if((k.s===h.st||k.B.includes(h.st))&&k.h===h.no)return 3;const m=/^([a-z]{1,2})[\s-]*(\d{1,3}[a-z]?)[\s]*[\/-][\s]*(\w+)$/i.exec(String(p.n||'').trim());if(m&&sq(m[1]+m[2])===h.st&&sq(m[3])===h.no)return 3;if(k.n===h.raw&&!m&&!h.sl)return 3;if(k.B.some(b=>b+k.n===h.raw)&&!h.sl)return 2;return 0}
 if(h.b){if(k.n===h.b+h.no||k.n===h.no+h.b||k.B.includes(h.b)&&k.h===h.no&&!k.s)return 3;if(k.s[0]===h.b&&k.s.replace(/\d.*/,'')===h.b&&k.h===h.no||k.B.some(b=>b.replace(/\d.*/,'')===h.b)&&k.h===h.no)return 2;if(k.B.some(b=>b+k.n===h.raw))return 2;return 0}
 if(k.n===h.raw||k.n===h.no)return k.s?2:3;if(k.B.some(b=>b+k.n===h.raw)||k.h===h.no)return 2;return 0}
function plots(nm){const o=[];for(const[n,lg]of C.layers(nm))lg.eachLayer(l=>{if(l._p&&l._p.L==='plots')o.push({l,p:l._p,n,k:keys(l._p)})});return o}
const name=x=>C.addr(x.p,x.n).split(', ')[0];
function clear(){mark.t=(mark.t||0)+1;for(const[l,s]of lit)try{l.setStyle(s)}catch(e){}lit=[]}
function mark(X,z){clear();const b=L.latLngBounds([]);for(const x of X){const o=x.l.options;lit.push([x.l,{color:o.color,weight:o.weight,fillColor:o.fillColor,fillOpacity:o.fillOpacity}]);x.l.setStyle({color:'#ffd400',weight:3.5});x.l.bringToFront&&x.l.bringToFront();b.extend(x.l.getBounds())}const ph=innerWidth<=700,go=()=>C.map.fitBounds(b,{maxZoom:z||19,paddingTopLeft:[ph?30:370,ph?90:90],paddingBottomRight:[30,ph?110:40],animate:false}),t=mark.t=(mark.t||0)+1;go();/* again once the colony has finished drawing, unless the person has moved the map */let mv=0;const dn=()=>{mv=1};C.map.getContainer().addEventListener('pointerdown',dn,{once:true});for(const ms of[500,1400,2600])setTimeout(()=>{if(t!==mark.t)return;/* the page restyles plots once after a colony loads */for(const[l]of lit)l.setStyle({color:'#ffd400',weight:3.5});if(!mv&&!C.map._animatingZoom&&!document.querySelector('.leaflet-popup'))go()},ms)}
function open1(x){msg('');mark([x]);const t=mark.t;setTimeout(()=>{if(t===mark.t)x.l.openPopup()},1000);return true}
const opt=x=>({t:name(x),f:()=>open1(x)});
async function go(nm,h,why){if(!await C.show(nm))return true;const P=plots(nm),A=C.label(nm),R=P.map(x=>[fits(h,x.k,x.p),x]).filter(r=>r[0]);let best=R.filter(r=>r[0]===3).map(r=>r[1]);
 /* this area's own houses come before a neighbour's that loads with it */
 const own=X=>{const o=X.filter(x=>x.n===nm);return o.length?o:X};best=own(best);if(best.length===1)return open1(best[0]);
 if(best.length>1){mark(best);msg(best.length+' houses are numbered '+show(h)+' in '+A+'. They are shown in yellow. Tap the right one.');return true}
 const ST=h.st||h.b&&h.b+h.no,onS=ST?P.filter(x=>x.k.s===ST||h.st&&x.k.B.includes(ST)):[];
 /* "F 12" in a colony with streets means street F-12 first */
 if(!h.st&&h.b&&onS.length){mark(onS,18);const nb=[...new Set(onS.filter(x=>x.k.h).map(name))];msg('Street '+nice(ST)+', '+A+': '+onS.length+' houses, shown in yellow. Tap one, or add the house number, like '+(nb[0]||nice(ST)+'/5')+'.');return true}
 const two=own(R.map(r=>r[1]));if(two.length===1&&!h.st)return open1(two[0]);
 if(two.length){mark(two,18);msg(two.length+' houses in '+A+' are numbered '+show(h)+'. Which one?',two.length<=14?two.sort((a,b)=>name(a).localeCompare(name(b),undefined,{numeric:true})).map(opt):null);return true}
 if(h.st){if(onS.length){mark(onS,18);const nn=onS.filter(x=>!x.k.h).length,cl=h.no?onS.filter(x=>parseInt(x.k.h)>0).sort((a,b)=>Math.abs(parseInt(a.k.h)-parseInt(h.no))-Math.abs(parseInt(b.k.h)-parseInt(h.no))).slice(0,6).sort((a,b)=>parseInt(a.k.h)-parseInt(b.k.h)):[];if(!h.no){msg('Street '+nice(ST)+', '+A+': '+onS.length+' houses, shown in yellow. Tap one.');return true}msg('House '+h.no.toUpperCase()+' on '+nice(ST)+', '+A+' is not numbered on our map yet. All '+onS.length+' houses on '+nice(ST)+' are shown in yellow'+(nn?', '+nn+' of them without a number':'')+'. Tap yours'+(cl.length?', or pick a close number:':'.'),cl.map(opt));return true}
  const near=C.onRoad(nm,ST,P);if(near.length){mark(near,18);msg('House '+h.no.toUpperCase()+' on '+nice(ST)+', '+A+' is not numbered on our map yet. The houses along '+nice(ST)+' are shown in yellow. Tap yours.');return true}}
 /* nothing by that street: show the block, and the nearest numbers we do have */
 const L1=h.L,blk=L1?P.filter(x=>x.k.B.some(b=>b.replace(/\d.*/,'')===L1)||x.k.s.replace(/\d.*/,'')===L1):[];
 if(h.st&&blk.length){mark(blk,17);const ss=[...new Set(blk.map(x=>x.k.s).filter(s=>s&&s.replace(/\d.*/,'')===L1))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));msg('Street '+nice(ST)+' is not marked on our map of '+A+' yet. '+L1.toUpperCase()+' block is shown in yellow. Tap the house, or pick a street:',ss.slice(0,16).map(s=>({t:nice(s),f:()=>{const X=blk.filter(x=>x.k.s===s);mark(X,18);msg('Street '+nice(s)+', '+A+': '+X.length+' houses, shown in yellow.')}})));return true}
 const num=parseInt(h.no),nr=(blk.length?blk:P).filter(x=>parseInt(x.k.h)>0).map(x=>[Math.abs(parseInt(x.k.h)-num),x]).filter(r=>r[0]<=6).sort((a,b)=>a[0]-b[0]).slice(0,6).map(r=>r[1]);
 if(nr.length){mark(nr,18);msg(show(h)+' is not numbered on our map of '+A+' yet. The closest numbers are shown in yellow:',nr.map(opt));return true}
 clear();const np=P.length,nb=P.filter(x=>x.k.h).length;msg(np&&!nb?'Houses in '+A+' are outlined, but their numbers are not on our map yet. Zoom in and tap your house.':'We could not find '+show(h)+' in '+A+'.'+(nb?' Check the number, or zoom in and tap the house.':''));return true}
/* ---- all colonies at once ---- */
const load=()=>ixp||(ixp=fetch('houses.json?v=1').then(r=>r.ok?r.json():{}).then(j=>{ix={};for(const a in j){if(!C.win(a))continue;ix[a]={};for(const s in j[a])ix[a][s]=j[a][s].split(' ')}return ix}).catch(()=>{ixp=null;return ix={}}));
/* what the list knows: [area, label, how good] */
function scan(h,only,pre){const o=[];if(!ix||!h)return o;const W=h.w||[];for(const a in ix){if(only&&a!==only)continue;const al=C.label(a).toLowerCase();if(!only&&W.length&&!W.every(w=>al.includes(w)))continue;for(const s in ix[a]){const k=sq(s),l1=k.replace(/\d.*/,''),N=ix[a][s],put=(n,g)=>o.push({a,s,n,t:k?nice(s)+(/\d/.test(s)?'/':'-')+n:n,g});
  if(h.st){if(k===h.st){let hit=0;for(const n of N){const q=sq(n);if(q===h.no){put(n,0);hit=1}else if(pre&&q.startsWith(h.no))put(n,1)}if(!hit)o.push({a,s,n:'',t:'Street '+nice(s),g:2})}else if(!k)for(const n of N)if(sq(n)===h.raw&&!h.sl)put(n,0)}
  else if(h.b){const d=/\d/.test(k);if(k===h.b+h.no)o.push({a,s,n:'',t:'Street '+nice(s),g:.5});else if(pre&&d&&l1===h.b&&k.startsWith(h.b+h.no))o.push({a,s,n:'',t:'Street '+nice(s),g:2.5});for(const n of N){const q=sq(n);if(!k&&(q===h.raw)||k===h.b&&q===h.no)put(n,0);else if(d&&l1===h.b&&q===h.no)put(n,1.5);else if(pre&&(k===h.b&&q.startsWith(h.no)||!k&&q.startsWith(h.raw)))put(n,2)}}
  else for(const n of N){const q=sq(n);if(q===h.raw||q===h.no)put(n,k?1:0);else if(pre&&only&&q.startsWith(h.no))put(n,2)}}}
 return o.sort((x,y)=>x.g-y.g||C.label(x.a).localeCompare(C.label(y.a),undefined,{numeric:true})||x.t.localeCompare(y.t,undefined,{numeric:true}))}
const q0=r=>read(r.q).h;
return{init(c){C=c},/* just 'DLF Phase 1' */colony(v){const d=dlf(tidy(v));return d&&!d.rest.replace(NOISE,' ').trim()?C.win(d.nm):null},
 /* for tools/build_houses.js */async dump(){const o={},st={};for(const a of C.areas()){const F=(await C.feats(a)).filter(([n])=>n===a||!C.areas().includes(n)),g={};let N=0;for(const[,p]of F){const k=keys(p);if(!k.h)continue;N++;const s=p.str?String(p.str).toUpperCase():blks(p).find(x=>!sq(p.n).startsWith(sq(x)))||'',n=String(p.hn2||p.n).trim().replace(/\s+/g,'');(g[s]=g[s]||new Set()).add(n)}if(F.length)st[a]=[F.length,N,C.label(a)];if(N){o[a]={};for(const s of Object.keys(g).sort())o[a][s]=[...g[s]].join(' ')}}return{ix:o,st}},load,read,clear:()=>{msg('');clear()},
 /* rows for the list under the search box */
 sug(v){if(!ix||!/\d/.test(v))return[];const r=read(v);if(!r.h||r.h.odd)return[];if(r.h.no.length>6)return[];if(!r.nm&&!r.h.st&&!r.h.b&&r.h.no.length<3&&!C.cur())return[];const only=r.nm||null;let R=scan(r.h,only,true);const cur=C.cur();if(!only&&cur)R=R.filter(x=>x.a===cur).concat(R.filter(x=>x.a!==cur));if(!only&&!r.h.st&&R.some(x=>x.g<1))R=R.filter(x=>x.g<2);return R.slice(0,7).map(x=>({k:'n',t:x.t+', '+C.label(x.a),s:x.n?'House':'All houses on this street',x}))},
 pick(r){const x=r.x,s=sq(x.s);if(!x.n)return go(x.a,{st:s,no:'',L:s.replace(/\d.*/,''),raw:s,w:[],street:1});return go(x.a,/\d/.test(s)?{st:s,no:sq(x.n),L:s.replace(/\d.*/,''),raw:s+sq(x.n),w:[],sl:1}:s?{b:s,no:sq(x.n),L:s,raw:s+sq(x.n),w:[]}:{...(house(tidy(x.n))||{}),no:sq(x.n),raw:sq(x.n),w:[]})},
 async at(nm,w){msg('');clear();const h=house(tidy(w));return h&&!h.w.length?go(nm,h):false},
 /* true = handled */
 async run(v){msg('');clear();const r=read(v),h=r.h;if(!h)return false;if(r.nm){if(h.w.length||h.odd&&!h.raw)return false;if(!h.st&&await C.hasCards(r.nm))return false;return go(r.nm,h)}
  if(h.odd)return false;await load();const cur=C.cur();let R=scan(h,null,false);if(h.w.length&&!R.length&&!h.st)return false;
  if(cur&&!h.w.length){if(R.some(x=>x.a===cur&&x.g<2)||!R.some(x=>x.g<2))return go(cur,h)}
  const ex=R.filter(x=>x.g<1),U=ex.length?ex:R,as=[...new Set(U.map(x=>x.a))];
  if(as.length===1)return go(as[0],h);
  if(as.length>1){msg((ex.length||!h.st?show(h)+' is in '+as.length+' areas. Which one?':'We do not have '+show(h)+' yet, but street '+nice(h.st)+' is in these areas. Which one?'),as.slice(0,24).map(a=>({t:C.label(a),f:()=>go(a,h)})));return true}
  const fam=h.w.length?Object.keys(ix).filter(a=>h.w.every(w=>C.label(a).toLowerCase().includes(w))):[];
  if(fam.length===1)return go(fam[0],h);if(fam.length){msg(show(h)+' is not on our map yet. Which area is it in?',fam.slice(0,24).map(a=>({t:C.label(a),f:()=>go(a,h)})));return true}
  const bl=h.L&&h.st?Object.keys(ix).filter(a=>Object.keys(ix[a]).some(s=>/\d/.test(s)&&sq(s).replace(/\d.*/,'')===h.L)):[];
  msg('We do not know which area '+show(h)+' is in. '+(bl.length?'Is it one of these?':'Add the sector or colony, like '+show(h)+' DLF Phase 1.'),bl.slice(0,12).map(a=>({t:C.label(a),f:()=>go(a,h)})));return true}}})();
