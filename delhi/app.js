(async()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const phone=()=>innerWidth<=700,V='1';
const get=(u,d)=>fetch(u+'?v='+V,{cache:'no-cache'}).then(r=>r.ok?r.json():d).catch(()=>d);
const map=L.map('map',{minZoom:9,preferCanvas:true,renderer:L.canvas({padding:.4,tolerance:3})}).setView([28.64,77.1],11);window._map=map;
/* ---- base map: street map first, satellite when zoomed in (same rule as Gurgaon) ---- */
const E='https://server.arcgisonline.com/ArcGIS/rest/services/',opt=(a,c)=>({maxZoom:20,maxNativeZoom:19,attribution:a,className:c||''});
const satL=L.tileLayer(E+'World_Imagery/MapServer/tile/{z}/{y}/{x}',opt('Tiles &copy; Esri and imagery providers')),mapL=L.tileLayer(E+'World_Street_Map/MapServer/tile/{z}/{y}/{x}',opt('Map &copy; Esri, OpenStreetMap contributors','strm')),roadL=L.tileLayer(E+'Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',{...opt('Roads &copy; Esri','roadsref'),opacity:.5});
map.attributionControl.addAttribution('Outlines &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>');
let base='auto';const sat=()=>base==='sat'||base==='auto'&&map.getZoom()>=16;
function setBase(){const s=sat(),on=(l,b)=>{if(b&&!map.hasLayer(l))l.addTo(map);if(!b&&map.hasLayer(l))map.removeLayer(l)};on(s?satL:mapL,true);on(s?mapL:satL,false);on(roadL,s);(s?satL:mapL).bringToBack();map.getContainer().classList.toggle('sat',s);const b=$('bsw');if(b)b.textContent=s?'Map':'Satellite'}
{const C=L.control({position:phone()?'topleft':'bottomright'});C.onAdd=()=>{const b=L.DomUtil.create('button','bsw');b.type='button';b.id='bsw';L.DomEvent.disableClickPropagation(b);b.onclick=()=>{base=sat()?'map':'sat';setBase();style()};return b};C.addTo(map)}
setBase();
/* ---- data ---- */
const [A,D,M,P]=await Promise.all([get('data/areas.json',{features:[]}),get('data/districts.json',{features:[]}),get('data/metro.json',{stations:[]}),get('data/plots/index.json',{areas:{}})]);
const info=await get('data/info.json',{areas:{}}); /* owned by the "projects, colonies and prices" chat */
const KIND={colony:['Colonies','#2f7bff'],sector:['Sectors','#00a396'],village:['Villages','#c9821a']},SMALL={block:'Block or pocket',society:'Housing society'};
const ONE={colony:'Colony',sector:'Sector',village:'Village',...SMALL};
const items=A.features.map(f=>({...f.properties,f})),byId=Object.fromEntries(items.map(a=>[a.id,a]));
let kind='',dist='',sel=null;
const shown=a=>SMALL[a.k]?($('sSoc').checked&&!kind||sel===a)&&(!dist||a.d===dist):(!kind||a.k===kind)&&(!dist||a.d===dist);
const col=a=>SMALL[a.k]?'#7a8798':KIND[a.k][1];
const areaL=L.geoJSON(A,{style:f=>sty(byId[f.properties.id]),onEachFeature:(f,l)=>{const a=byId[f.properties.id];a.l=l;l.on('click',e=>{L.DomEvent.stop(e);pick(a,false)})}}).addTo(map);
function sty(a){const s=sat(),z=map.getZoom(),on=sel===a;if(!shown(a))return{stroke:false,fill:false,interactive:false};
 return{stroke:true,fill:true,color:on?(s?'#ffd400':'#0b3fbf'):s?(SMALL[a.k]?'#dfe6ef':'#ffffff'):col(a),weight:on?3.5:z>=14?2:z>=12?1.3:.8,opacity:on?1:.85,fillColor:col(a),fillOpacity:on?(s?.08:.2):s?0:.1}}
function line(d,c,w,da){return L.geoJSON(d,{interactive:false,style:{color:c,weight:w,opacity:.75,fill:false,dashArray:da}})}
const distL=line(D,'#17408f',2.2);
function style(){areaL.eachLayer(l=>l.setStyle(sty(byId[l.feature.properties.id])));names()}
/* ---- names, never on top of each other ---- */
const nameG=L.layerGroup().addTo(map),metroG=L.layerGroup().addTo(map);
function names(){nameG.clearLayers();metroG.clearLayers();const z=map.getZoom(),b=map.getBounds(),boxes=[];
 const put=(ll,t,cls,force)=>{const p=map.latLngToContainerPoint(ll),w=t.length*(cls?8:6.6)/2+5,h=10,r=[p.x-w,p.y-h,p.x+w,p.y+h];if(!force&&boxes.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))return;boxes.push(r);L.marker(ll,{interactive:false,keyboard:false,icon:L.divIcon({className:'rl '+(cls||''),html:'<span>'+esc(t)+'</span>',iconSize:null})}).addTo(nameG)};
 if(sel)put(L.latLng(sel.c[1],sel.c[0]),sel.s,'pill',true);
 if(z<=12&&$('sDist').checked)D.features.forEach(f=>put(L.latLng(f.properties.c[1],f.properties.c[0]),f.properties.n,'dl'));
 if($('sMetro').checked&&z>=12)M.stations.forEach(s=>{if(!b.contains([s.y,s.x]))return;const m=L.circleMarker([s.y,s.x],{radius:z>=15?7:z>=14?5.5:3.5,color:'#fff',weight:z>=14?2:1,fillColor:'#c8102e',fillOpacity:1});m.bindTooltip('Metro: '+esc(s.n),{className:'mt',direction:'top'});m.on('click',e=>{L.DomEvent.stop(e);m.openTooltip()});m.addTo(metroG);if(z>=15)boxes.push(((p)=>[p.x-9,p.y-9,p.x+9,p.y+9])(map.latLngToContainerPoint([s.y,s.x])))});
 if($('sNames').checked&&z>=12&&sat())[...items].filter(a=>a!==sel&&shown(a)&&b.contains([a.c[1],a.c[0]])).sort((x,y)=>y.ha-x.ha).forEach(a=>{const px=Math.sqrt(a.ha*1e4)/(156543*Math.cos(28.6*Math.PI/180)/2**z);if(px>Math.min(a.s.length*5.2,70))put(L.latLng(a.c[1],a.c[0]),a.s)})}
/* ---- area card ---- */
function row(k,v){return '<div class="sr"><span>'+k+'</span><span>'+v+'</span></div>'}
function near(a){let b=null,m=1e9;for(const s of M.stations){const d=map.distance([a.c[1],a.c[0]],[s.y,s.x]);if(d<m){m=d;b=s}}return b&&m<15e3?esc(b.n)+', '+(m/1000).toFixed(1)+' km':'Not known'}
function card(a){const x=(info.areas||{})[a.id]||{},p=P.areas[a.id],ac=a.ha*2.47105;let h='<button class="rx" type="button" aria-label="Close">&times;</button><h3>'+esc(a.n)+'</h3><div class="mu">'+ONE[a.k]+(a.d?' in '+esc(a.d)+' district':'')+'</div><div style="height:8px"></div>';
 h+=row('Size of outline','about '+(ac<10?ac.toFixed(1):Math.round(ac))+' acres')+row('Nearest metro',near(a));if(a.z)h+=row('MCD zone',esc(a.z));
 h+=row('Approved colony?',esc(x.status||'Not known'));if(x.category)h+=row('Circle rate category',esc(x.category));
 for(const r of x.rows||[])h+=row(esc(r.k),esc(r.v)+(r.src?'<div class="sf" style="margin:0">'+(r.url&&/^https:/.test(r.url)?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.src)+'</a>':esc(r.src))+(r.date?', '+esc(r.date):'')+'</div>':''));
 h+=row('Plots on this map',p?p.count+' plots':'None yet');
 if(x.note)h+='<div class="warn">'+esc(x.note)+'</div>';
 h+='<div class="sf">Outline: <a href="https://www.openstreetmap.org/'+esc(a.o)+'" target="_blank" rel="noopener">OpenStreetMap</a>, '+esc(A.date||'')+'. Approximate, not checked on site. Metro distance is a straight line from the middle of the area.</div>';
 const c=$('rcard');c.innerHTML=h;c.classList.add('on');c.scrollTop=0;c.querySelector('.rx').onclick=()=>pick(null);if(phone())$('panel').style.visibility='hidden'}
function pick(a,zoom=true){sel=a;if(!a){$('rcard').classList.remove('on');$('panel').style.visibility='';$('area').value='';$('q').value='';style();count();history.replaceState(null,'',location.pathname+location.search);return}
 if(dist&&a.d!==dist){dist='';$('dist').value='';fillAreas()}if(kind&&a.k!==kind){kind='';cats();fillAreas()}
 $('area').value=a.id;card(a);if(zoom)fit(a.l.getBounds());a.l.bringToFront();style();count();plots(a);history.replaceState(null,'','#a='+encodeURIComponent(a.id))}
function fit(b){phone()?map.fitBounds(b,{paddingTopLeft:[20,60],paddingBottomRight:[20,innerHeight*.48],maxZoom:17}):map.fitBounds(b,{paddingTopLeft:[380,40],paddingBottomRight:[370,40],maxZoom:17})}
/* ---- plots: only where an official plan has been drawn (none published yet) ---- */
let plotL=null;const pc={};
async function plots(a){if(plotL){map.removeLayer(plotL);plotL=null}if(!P.areas[a.id])return;const g=pc[a.id]||(pc[a.id]=await get('data/plots/'+P.areas[a.id].file,null));if(!g||sel!==a)return;
 plotL=L.geoJSON(g,{style:{color:'#00b3a4',weight:1.5,fillColor:'#00b3a4',fillOpacity:.08},onEachFeature:(f,l)=>{const p=f.properties;l.bindPopup('<b>Plot '+esc(p.no)+(p.block?', Block '+esc(p.block):'')+'</b><br>'+(p.sqm?esc(p.sqm)+' sq m on the plan':'Size not known')+'<br><small>'+esc(g.source||'')+(g.source_date?', '+esc(g.source_date):'')+'. Not checked on site.</small>')}}).addTo(map)}
async function goPlot(a,no){pick(a);await plots(a);plotL&&plotL.eachLayer(l=>{if(String(l.feature.properties.no).toLowerCase()===no){map.setView(l.getBounds().getCenter(),19);l.openPopup()}})}
/* ---- panel ---- */
function cats(){const n={};items.forEach(a=>n[a.k]=(n[a.k]||0)+1);$('cat').innerHTML='<button type="button" data-k="" class="'+(kind?'':'on')+'">All</button>'+Object.entries(KIND).filter(([k])=>n[k]).map(([k,v])=>'<button type="button" data-k="'+k+'" class="'+(kind===k?'on':'')+'"><i style="background:'+v[1]+'"></i>'+v[0]+'</button>').join('');$('cat').querySelectorAll('button').forEach(b=>b.onclick=()=>{kind=b.dataset.k;if(sel)pick(null);cats();fillAreas();style();count()})}
const nat=new Intl.Collator('en',{numeric:true}).compare;
function fillAreas(){const l=items.filter(a=>!SMALL[a.k]&&(!kind||a.k===kind)&&(!dist||a.d===dist)).sort((a,b)=>nat(a.n,b.n));$('area').innerHTML='<option value="">All areas ('+l.length+')</option>'+l.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.n)+'</option>').join('')}
function count(){const n=items.filter(a=>!SMALL[a.k]&&shown(a)).length;$('cnt').textContent=sel?'Showing '+sel.n:n.toLocaleString('en-IN')+' areas'+(dist?' in '+dist:'')}
$('dist').innerHTML+=D.features.map(f=>f.properties.n).sort().map(n=>'<option>'+esc(n)+'</option>').join('');
$('dist').onchange=e=>{dist=e.target.value;if(sel)pick(null);fillAreas();style();count();const f=D.features.find(f=>f.properties.n===dist);fit(f?L.geoJSON(f).getBounds():distL.getBounds())};
$('area').onchange=e=>e.target.value?pick(byId[e.target.value]):pick(null);
$('min').onclick=()=>{const m=$('panel').classList.toggle('min');$('min').textContent=m?'+':'−';$('min').setAttribute('aria-label',m?'Open panel':'Collapse panel')};
const tog=()=>{$('sDist').checked?distL.addTo(map):map.removeLayer(distL);style()};
['sMetro','sNames','sDist','sSoc'].forEach(i=>$(i).onchange=tog);
/* ---- search ---- */
const ROM={1:'i',2:'ii',3:'iii',4:'iv',5:'v'},nz=s=>s.toLowerCase().replace(/\bgk\b[\s-]*/g,'greater kailash ').replace(/\bcr park\b/g,'chittaranjan park').replace(/\bsda\b/g,'safdarjung development area').replace(/\bnfc\b/g,'new friends colony').replace(/\bsec(tor)?[\s-]*(?=\d)/g,'sector ').replace(/\bph(ase)?[\s-]*(?=[\divx])/g,'phase ').replace(/[^a-z0-9]+/g,' ').trim();
const ix=[...items.map(a=>({t:a.n,s:ONE[a.k]+(a.d?' in '+a.d:''),q:' '+nz(a.n+' '+(a.alt||'')),w:SMALL[a.k]?2:0,go:()=>pick(a)})),...M.stations.map(s=>({t:s.n+' metro',s:'Delhi Metro station',q:' '+nz(s.n+' metro station'),w:1,go:()=>{if(sel)pick(null);map.setView([s.y,s.x],15)}})),...D.features.map(f=>({t:f.properties.n+' district',s:'District',q:' '+nz(f.properties.n+' district'),w:1,go:()=>{$('dist').value=f.properties.n;$('dist').onchange({target:$('dist')})}}))];
let rows=[],cur=-1;const q=$('q'),sg=$('sg');
function find(v){const t=nz(v).split(' ').filter(Boolean);const r=ix.filter(x=>t.every(w=>/^(\d+|i{1,3}|iv|v)$/.test(w)?(x.q+' ').includes(' '+w+' ')||ROM[w]&&(x.q+' ').includes(' '+ROM[w]+' '):x.q.includes(' '+w))).sort((a,b)=>a.w-b.w||(b.q.startsWith(' '+nz(v))-a.q.startsWith(' '+nz(v)))||a.t.length-b.t.length||nat(a.t,b.t)).slice(0,8);
 const m=/^(?:plot\s*(?:no\.?)?\s*)?([a-z]?[\s/-]?\d+[a-z]?)[\s,]+(.+)$/i.exec(v.trim());if(m)for(const a of items)if(P.areas[a.id]&&nz(a.n).includes(nz(m[2])))r.unshift({t:'Plot '+m[1]+', '+a.n,s:'Plot on an official plan',go:()=>goPlot(a,m[1].toLowerCase())});return r}
function draw(){const v=q.value.trim();cur=-1;if(v.length<2){hide();return}rows=find(v);sg.innerHTML=rows.length?rows.map((r,i)=>'<button type="button" role="option" data-i="'+i+'"><b>'+esc(r.t)+'</b><small>'+esc(r.s)+'</small></button>').join(''):'<p>No match for "'+esc(v)+'". Try a colony, a sector or a metro station.</p>';sg.hidden=false;$('panel').classList.toggle('open',!phone());q.setAttribute('aria-expanded','true')}
function hide(){sg.hidden=true;$('panel').classList.remove('open');q.setAttribute('aria-expanded','false')}
function take(i){const r=rows[i];if(!r)return;q.value=r.t;hide();q.blur();r.go()}
q.oninput=draw;q.onfocus=()=>q.value&&draw();sg.onmousedown=e=>{const b=e.target.closest('button');e.preventDefault();if(b)take(+b.dataset.i)};q.onblur=()=>setTimeout(hide,150);
q.onkeydown=e=>{if(e.key==='Enter')take(Math.max(cur,0));else if(e.key==='Escape')hide();else if(/Arrow(Up|Down)/.test(e.key)&&rows.length){e.preventDefault();cur=(cur+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;sg.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===cur));sg.children[cur].scrollIntoView({block:'nearest'})}};
/* ---- start ---- */
map.on('zoomend',()=>{setBase();style();count()});map.on('moveend',names);map.on('click',()=>sel&&pick(null));
cats();fillAreas();tog();count();
const h=/^#a=(.+)/.exec(location.hash),h0=h&&byId[decodeURIComponent(h[1])];if(h0)pick(h0);else if(D.features.length){const b=distL.getBounds();phone()?map.fitBounds(b,{paddingTopLeft:[0,10],paddingBottomRight:[0,innerHeight*.45]}):map.fitBounds(b,{paddingTopLeft:[300,0]})}
window._pick=id=>pick(byId[id]);window._items=items;
})();
