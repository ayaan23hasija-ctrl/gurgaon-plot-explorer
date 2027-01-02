/* 31 Dec user: click an outline, get buttons that open that place on the property sites. */
(function(){
let C=null,layer=null,cur=null,gen=0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* colony: [99acres, Square Yards, Housing] addresses; 0 = that site has no page for it, so its sector or city page is used */
const COL={'DLF Phase 1':['dlf-phase-1','dlf-phase-i','dlf-phase-1-gid/'],'DLF Phase 2':['dlf-phase-2','dlf-phase-ii','dlf-phase-2-gid/'],'DLF Phase 3':['dlf-phase-3',0,'dlf-phase-3-gid/'],'DLF Phase 4':['dlf-phase-4','dlf-phase-iv','dlf-phase-4-gid/'],'DLF Phase 5':['dlf-phase-5','dlf-phase-v','dlf-phase-5-gid/'],'Sushant Lok I':['sushant-lok-phase-1','sushant-lok-i','sushant-lok-phase-1-gid/'],'Sushant Lok 2':['sushant-lok-phase-2','sushant-lok-ii',0],'Sushant Lok 3':['sushant-lok-phase-3','sushant-lok-iii',0],'South City I':['south-city-1','south-city-1',0],'South City 2':['south-city-2','south-city-2',0],'Malibu Town':['malibu-town','malibu-town','malibu-town-sector-47-gid/'],'Palam Vihar':['palam-vihar','palam-vihar','palam-vihar-gid/']};
/* plot sizes (sq yd, middle 90% of the plots on this map), most common middle size, asking rate in lakh per sq yd (2026 broker and portal pages, checked 31 Dec 2026) */
const INFO={'DLF Phase 1':[150,500,500,3.75,5],'DLF Phase 2':[200,682,300,4,5.5],'DLF Phase 3':[60,500,60,3.5,4.5],'DLF Phase 4':[60,500,315,3.5,4.2],'DLF Phase 5':[60,500,269,4,5],'Sushant Lok I':[61,528,300,3,4.2],'Sushant Lok 2':[60,500,372,2.25,3.5],'Sushant Lok 3':[180,728,300,2.6,3.5],'South City I':[60,500,360,3,4],'South City 2':[60,500,275,2.6,3.85],'Malibu Town':[60,1005,275,2.4,3.35],'Palam Vihar':[66,622,265,2.08,2.6]};
/* more areas: asking rate in lakh per sq yd, low and high (same number = an average). Sizes come from the plots on this map. 99acres land-rate pages, propertynivesh.in, commercial-property.in and aqvathereserve.com, checked 31 Dec 2026 */
const RATE={'Greenwood City':[2.8,3.6],'Suncity':[3.5,4.2],'Sector 21':[2.06,2.3],'Sector 27 & 28':[3.85,3.85],'Sector 42':[3.53,4],'Nirvana Country':[4.03,4.66],'Vatika India Next':[1.75,2.5],'Sector 45':[2.25,3.5],'Sector 46':[2.25,3.5],'Sector 23':[2.16,2.88],'Sector 23A':[2.37,3.23],'Sector 43':[3.4,4.15],'Sector 10A':[1.52,2.79],'Sector 31-32A':[2.38,3.49],'Sector 38':[3.25,3.25],'Sector 39':[2.85,2.85],'Sector 40':[3.28,3.28],'Sector 9':[2.19,2.19],'Sector 10':[2.17,2.17],'Sector 14':[2.57,2.57],'Sector 15 Part I':[3,3],'Sector 15 Part II':[2.84,2.84]};
const n1=x=>String(+x.toFixed(1)),n2=x=>String(+x.toFixed(2));
function strip(a,s){if(s){const m=x=>x>=1e7?'₹'+n2(x/1e7)+' Cr':'₹'+n1(x/1e5)+' lakh';const c=[];if(s.price_min)c.push(['Asking price',m(s.price_min)+(s.price_max&&s.price_max!==s.price_min?' to '+m(s.price_max):''),s.psf_now?'About ₹'+Number(s.psf_now).toLocaleString('en-IN')+' per sq ft':'']);if(s.config_text)c.push(['Homes',s.config_text,'']);return tiles(c)}
 let i=INFO[a]||INFO[C.name(a)];if(!i){const v=C.sizes(a).sort((x,y)=>x-y);if(v.length<10){const t=RATE[a]||RATE[C.name(a)];return t?tiles([['Asking rate',(t[0]===t[1]?'About ₹'+n2(t[0]):'₹'+n2(t[0])+' to '+n2(t[1]))+' lakh','per sq yd of plot']]):''}const q=p=>Math.round(v[Math.floor(p*(v.length-1))]*1.19599);i=[q(.05),q(.95)];const t=RATE[a]||RATE[C.name(a)];if(t)i.push(q(.5),t[0],t[1])}
 const c=[];if(i[3])c.push(['Asking price',i[3]===i[4]?'About ₹'+n1(i[2]*i[3]/100)+' Cr':'₹'+n1(i[2]*i[3]/100)+' to '+n1(i[2]*i[4]/100)+' Cr','for a '+i[2]+' sq yd plot']);c.push(['Plot sizes',i[0]===i[1]?i[0]+' sq yd':i[0]+' to '+i[1]+' sq yd',i[3]?(i[3]===i[4]?'About ₹'+n2(i[3]):'₹'+n2(i[3])+' to '+n2(i[4]))+' lakh per sq yd':'']);
 return tiles(c)+(i[3]?'<div class="pwn">Asking rates seen online in 2026, not sale prices. Each site shows its own.</div>':'')}
const tiles=c=>c.length?'<div class="pwt">'+c.map(x=>'<div><small>'+x[0]+'</small><b>'+esc(x[1])+'</b><small>'+esc(x[2])+'</small></div>').join('')+'</div>':'';
const NO99=new Set(['19','20']),OK99=new Set(['3a','9a','10a','12a','23a','36a','37c','37d']);
const A99=s=>'https://www.99acres.com/property-in-'+s+'-gurgaon-ffid',SY=s=>'https://www.squareyards.com/sale/property-for-sale-in-'+(s?s+'-':'')+'gurgaon',HS=s=>'https://housing.com/in/buy/gurgaon/'+s;
const ALL='All of Gurgaon';
function rows(name,sec){const c=COL[name]||[],n=sec?sec.toLowerCase():'',b=n.replace(/[a-z]+$/,''),S=x=>'Sector '+x.toUpperCase();
 const sy=c[1]?[SY(c[1]),name]:n?[SY('sector-'+n),S(n)]:[SY(''),ALL];
 const n9=!n?'':OK99.has(n)?n:b;const a=c[0]?[A99(c[0]),name]:n9&&!NO99.has(n9)?[A99('sector-'+n9),S(n9)]:['https://www.99acres.com/property-in-gurgaon-ffid',ALL];
 const h=c[2]?[HS(c[2]),name]:n?[HS('sector-'+n+'-gid/'),S(n)]:[HS(''),ALL];
 return[['99acres','99','#1a56b0',...a],['MagicBricks','M','#c8232c','https://www.magicbricks.com/property-for-sale-in-gurgaon-pppfs',ALL],['Housing.com','H','#5b21c9',...h],['Square Yards','SY','#1c1c1c',...sy],['PropTiger','P','#0d5c8c','https://www.proptiger.com/gurgaon/property-sale',ALL]]}
/* exact listings, each opened and read by hand on the date given: [site, what, size, price, page, date]. A row drops off after 7 days unless it is checked again */
const EX={'DLF Phase 1':[['Square Yards','Plot','400 sq yd','₹13.51 Cr','https://www.squareyards.com/resale-400-sq-yd-plot-in-dlf-phase-i/10938431','2026-12-31'],['Housing.com','3 BHK floor, A Block','1,850 sq ft','₹3.45 Cr','https://housing.com/in/buy/resale/page/21070023-3-bhk-independent-floor-in-dlf-phase-1-for-rs-34500000','2026-12-31']],
'DLF Phase 2':[['Housing.com','3 BHK top floor','2,250 sq ft','₹4.85 Cr','https://housing.com/in/buy/resale/page/21343688-3-bhk-independent-floor-in-dlf-phase-2-for-rs-48500000','2026-12-31']],
'DLF Phase 3':[['Housing.com','4 BHK floor, T Block','2,450 sq ft','₹4.75 Cr','https://housing.com/in/buy/resale/page/21639887-4-bhk-independent-floor-in-sector-24-for-rs-47500000','2027-01-01']],
'DLF Phase 4':[['Housing.com','Plot','514 sq yd','₹15.42 Cr','https://housing.com/in/buy/resale/page/18580215-residential-plot-in-dlf-phase-4-for-rs-154200000-v2','2026-12-31']],
'Palam Vihar':[['Square Yards','Plot','270 sq yd','₹6 Cr','https://www.squareyards.com/resale-270-sq-yd-plot-in-palam-vihar-residents-association/10890898','2026-12-31'],['Housing.com','3 BHK floor, C1 Block','1,950 sq ft','₹2.79 Cr','https://housing.com/in/buy/resale/page/21138716-3-bhk-independent-floor-in-palam-vihar-for-rs-27900000','2026-12-31']],
'Sushant Lok I':[['Square Yards','Plot','222 sq yd','₹7.95 Cr','https://www.squareyards.com/resale-222-sq-yd-plot-in-sushant-lok-i/10898010','2026-12-31'],['Housing.com','3 BHK floor, C Block','1,930 sq ft','₹2.45 Cr','https://housing.com/in/buy/resale/page/21505487-3-bhk-independent-floor-in-sushant-lok-i-for-rs-24500000','2026-12-31']]};
const age=d=>Math.floor((Date.now()-Date.parse(d+'T00:00:00+05:30'))/864e5);
const exact=name=>{const l=(EX[name]||EX[C.name(name)]||[]).filter(x=>age(x[5])>=0&&age(x[5])<7);return l.length?'<div class="pwb"><h4>Listings for sale</h4><div class="pw px">'+l.map(x=>'<a href="'+esc(x[4])+'" target="_blank" rel="noopener noreferrer"><span><b>'+esc(x[2])+'</b><small>'+esc(x[1])+'</small><small>'+esc(x[0])+', checked '+(age(x[5])?age(x[5])+(age(x[5])>1?' days':' day')+' ago':'today')+'</small></span><strong>'+esc(x[3])+'</strong><em>View home</em></a>').join('')+'</div></div>':''};
/* 2 Jan 2027 user: no general 'see homes on 5 sites' button. Only links that open one exact home at its exact price */
const block=name=>exact(name);
/* asking rate of an area, in lakh per sq yd */
const rate=a=>{if(!C)return'';const i=INFO[a]||INFO[C.name(a)],r=i?[i[3],i[4]]:RATE[a]||RATE[C.name(a)];return r?(r[0]===r[1]?'About ₹'+n2(r[0]):'₹'+n2(r[0])+' to '+n2(r[1])):''};
const rateNum=a=>{if(!C)return null;const i=INFO[a]||INFO[C.name(a)],r=i?[i[3],i[4]]:RATE[a]||RATE[C.name(a)];return r?{lo:r[0],hi:r[1],ref:i?i[2]:0}:null},nameOf=a=>C?C.name(a):a;
const css=document.createElement('style');css.textContent=`
#lst{display:none;position:fixed;z-index:1150;right:16px;top:12px;width:370px;max-width:calc(100vw - 20px);max-height:calc(100vh - 24px);box-sizing:border-box;background:#fff;color:#18283b;border-radius:16px;box-shadow:0 14px 44px rgba(10,23,40,.38);overflow:auto;font-size:13px;padding:15px 16px 16px}
#lst.on{display:block}body.lst-on #rcard{display:none!important}#lst .lh{font-size:18px;font-weight:700;padding-right:40px}#lst .lx{position:absolute;right:12px;top:12px;width:32px;height:32px;border:0;border-radius:50%;background:#eef2f8;font-size:19px;cursor:pointer}
.pwt{display:flex;gap:8px;margin-top:11px}.pwt div{flex:1;min-width:0;background:#f2f6fe;border-radius:10px;padding:9px 11px}.pwt small{display:block;color:#5b6b86;font-size:11.5px}.pwt b{display:block;font-size:14.5px;margin:1px 0}.pwn{color:#5b6b86;font-size:11.5px;margin-top:6px}
.pwb h4{margin:12px 0 8px;font-size:13px;color:#46546b}.pw{border:1px solid #d9e0ea;border-radius:12px;overflow:hidden;background:#fff}
.pw a{display:flex;align-items:center;gap:9px;padding:11px 10px;color:#18283b;text-decoration:none;border-top:1px solid #d9e0ea}.pw a:first-child{border-top:0}.pw a:hover{background:#f5f7fb}.pw a:focus-visible{outline:3px solid #9dbcff;outline-offset:-3px}
.pw .lg{flex:none;width:32px;height:32px;border-radius:8px;display:grid;place-items:center;color:#fff;font:800 13px/1 system-ui,-apple-system,sans-serif}.pw span{flex:1;min-width:0}.pw b{display:block;white-space:nowrap;font-size:13px;font-weight:600;color:#18283b}.pw small{display:block;color:#5b6b86;font-size:11.5px}.pw strong{flex:none;color:#17734a;font-size:14.5px}.pw em{flex:none;font-style:normal;font-weight:650;font-size:12.5px;color:#235ed8;border:1px solid #a9bfe8;border-radius:18px;padding:6px 11px}
.pwd{border:0!important;margin:12px 0 0!important;padding:0!important}.pwd summary{list-style:none;text-align:center;padding:10px;border:1px solid #235ed8;border-radius:10px;color:#235ed8;font-weight:650;font-size:13px;cursor:pointer}.pwd summary::-webkit-details-marker{display:none}.pwd[open] summary{margin-bottom:9px}
.pwb{margin-bottom:12px}#lst .pwb{margin-bottom:0}
@media(max-width:700px){#lst{left:0;right:0;top:auto;bottom:0;width:100%;max-width:none;max-height:58%;border-radius:16px 16px 0 0;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}body.lst-on .panel{display:none}}`;
document.head.appendChild(css);
const el=document.createElement('aside');el.id='lst';el.setAttribute('aria-label','About this area');document.body.appendChild(el);
const inR=(x,y,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
const inG=(p,g)=>(g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]).some(q=>inR(p.lng,p.lat,q[0])&&!q.slice(1).some(h=>inR(p.lng,p.lat,h)));
const num=s=>(String(s).match(/^Sectors? (\d+[A-Z]?)\b/)||[])[1]||'';
const secAt=(p,B)=>{for(const k in B)if(num(k)&&inG(p,B[k]))return num(k);return ''};
const mid=a=>{const b=C.box(a);return b?{lng:(b[0]+b[2])/2,lat:(b[1]+b[3])/2}:null};
async function outline(){const g=++gen;if(layer){layer.remove();layer=null}if(!cur||C.sel()===cur)return;const a=cur,B=await C.shapes();if(g!==gen||!B[a])return;layer=L.geoJSON({type:'Feature',geometry:B[a],properties:{}},{interactive:false,style:()=>({color:'#2f7bff',weight:4,fill:true,fillColor:'#2f7bff',fillOpacity:.1})}).addTo(C.map)}
/* e: the map click, if there was one */
async function open(a,e,soc){if(!C)return;if(!soc)a=C.canon(a);cur=a;const B=await C.shapes();if(cur!==a)return;const p=(e&&e.latlng)||mid(a);const s=num(a)||(p?secAt(p,B):'')||num(soc&&soc.sec);
 const inner=strip(a,soc)+block(a);if(!inner)return close();
 el.innerHTML='<div class="lh">'+esc(C.name(a))+'</div><button type="button" class="lx" aria-label="Close">&times;</button>'+inner;el.querySelector('.lx').onclick=close;el.scrollTop=0;el.classList.add('on');document.body.classList.add('lst-on');outline();
 /* zoomed out, a click means the colony, not one plot */
 if(e&&!soc&&C.map.getZoom()<17)C.map.closePopup()}
function close(){cur=null;el.classList.remove('on');document.body.classList.remove('lst-on');if(C)outline()}
/* open ground or a road inside a colony outline counts as a click on it */
async function onMap(e){const B=await C.shapes();for(const a in COL)if(B[a]&&inG(e.latlng,B[a]))return open(a,e)}
function put(box,before,name,sec){if(!box||box.querySelector('.pwb'))return;const d=document.createElement('div');d.innerHTML=block(name,num(sec));if(!d.innerHTML)return;const x=before&&box.querySelector(before);x&&x.parentNode===box?box.insertBefore(d,x):box.appendChild(d)}
/* 2 Jan 2027 user: the size buttons on a project card open the exact home at the exact price. home_ads.json: 'Project|Sector' -> [what, size, price, page, site, date checked]. An ad drops off after 7 days unless it is checked again */
let HA={};const haReady=fetch('home_ads.json?d='+new Date().toISOString().slice(0,10)).then(r=>r.ok?r.json():{}).then(d=>{HA=d}).catch(()=>{});
const homes=(n,place)=>(HA[n+'|'+String(place||'').split(',')[0]]||[]).filter(x=>age(x[5])>=0&&age(x[5])<7).slice(0,8);
/* the price of the homes listed now, in rupees and as the one line every list, card and search result shows */
const rs=t=>{const s=String(t).replace(/,/g,''),m=/([\d.]+)\s*(cr|lakh|l)\b/i.exec(s);return m?+m[1]*(/^c/i.test(m[2])?1e7:1e5):0};
const price=(n,place)=>{const v=homes(n,place).map(x=>rs(x[2]));if(!v.length||!v.every(x=>x>0))return'';const a=Math.min(...v),b=Math.max(...v),c=x=>x>=1e7,t=x=>c(x)?(x/1e7).toFixed(2):String(+(x/1e5).toFixed(1)),u=x=>c(x)?' Cr':' lakh';return'₹'+t(a)+(b>a?(c(a)===c(b)?'':u(a))+' – '+t(b):'')+u(b)};
window.Lst={ready:haReady,rs,price,ads:()=>EX,rateNum,nameOf,homes,open,close,rate,inCard(name,sec){close();setTimeout(()=>put(document.querySelector('#soccard .bd'),'.fx,.wn,.bt',name,sec),0)},inSector(sec){close();put(document.getElementById('scard'),'h4',sec,sec)},
 area(sel,card){sel==='__all'||card?close():open(sel)},init(c){C=c;C.map.on('click',onMap)}};
})();
