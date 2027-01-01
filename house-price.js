/* 2 Jan 2027 user: "add approx price of the house assuming its height and construction age".
   price = land (area rate, adjusted for plot size and position) + building (floors x floor area, by age). All at asking-price level.
   HP.calc() is the sum; HP.fill() puts it on an open house card; facts per plot come from house_est/ (made by building_age/house_est.py). */
window.HP=(()=>{
const NOW=2026;
/* no market rate found: worked out from the official 2026-27 collector rate x 2.1 to 2.7, the usual gap in neighbouring sectors that have both */
const CIRC={'Sector 3':1.3,'Sector 5':2,'Sector 6':1.2,'Sector 7':1.8,'Sector 12A':1.35,'Sector 22':2.45,'Sector 30':3.5,'Sector 41':3.6,'Sector 50':2.9,'Sector 55-56':3.2,'Uppal Southend':2.85};
/* asking rates not in the area table: rates.json of 23 Dec 2026, and plots for sale seen 2 Jan 2027 (Rosewood City, Vipul World) */
const MORE={'Sector 4':[1.5,2.1],'Sector 17':[2.2,3.4],'Sector 9A':[2,3.2],'Sector 47':[2.65,3.25],'Sector 51':[3.1,3.1],'Sector 52':[2.47,3.23],'Sector 57':[2.56,3.19],'Mayfield Garden':[3,3.5],'Sector 31':[2.38,3.49],'Rosewood City':[2.75,3.4],'Vipul World':[2.2,2.2]};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
/* an official rate only covers that sector's own government plots, so the exact name must match */
function rateOf(area){let r=window.Lst&&Lst.rateNum?Lst.rateNum(area):null;if(r)return r;const nm=window.Lst&&Lst.nameOf?Lst.nameOf(area):area;for(const n of[area,nm,String(area).replace(/ \((all sectors|brochure map|HSVP|HSVP layout|HSVP plan, lined up|older plots not yet rebuilt|HSVP plots, not checked)\)$/,'')]){if(MORE[n])return{lo:MORE[n][0],hi:MORE[n][1]};if(CIRC[n])return{lo:CIRC[n],hi:CIRC[n],off:1}}return null}
/* yd: plot sq yd; r: {lo,hi,ref,off} lakh per sq yd; f: floors; y: year built; plus: corner/park count; kind: how sure the facts are. Answers are in lakh */
function calc({yd,r,f,y,plus,kind}){const mid=(r.lo+r.hi)/2,ref=clamp(r.ref||250,100,360);
 const land=yd*mid*clamp(Math.pow(ref/yd,.15),.85,1.25)*(1+.05*Math.min(plus||0,2));
 const age=Math.max(0,NOW-y),cover=yd<=120?.75:yd<=300?.7:yd<=500?.62:.55,sqft=yd*9*cover*f;
 /* ordinary houses: building cost falling with age. Stilt + 4 floors (from about 2017) sell floor by floor, far above building cost, and follow the area's own price */
 const old=Math.max(700,4500*Math.pow(.95,age)),s4=f>=4&&y>=2012?10000*Math.pow(.94,age)*clamp(mid/2.9,.55,1.5):0;
 const bld=f?sqft*Math.max(old,s4)/1e5:0,tot=land+bld;
 const s=(r.hi-r.lo)/2/mid,w=Math.sqrt((.7*s)**2+.1**2+(kind===2?.1:0)**2+(kind===5?.1:0)**2+(r.off?.15:0)**2);
 return{land,bld,tot,lo:tot*(1-w),hi:tot*(1+w),sqft}}
const cr=(x,d)=>x>=100?'₹'+String(+(x/100).toFixed(d??(x>=1000?1:2)))+' Cr':'₹'+Math.round(x)+' lakh';
const T={};const tile=(i,j)=>T[i+'_'+j]||(T[i+'_'+j]=fetch('house_est/'+i+'_'+j+'.json?v=1a').then(r=>r.ok?r.json():[]).catch(()=>{delete T[i+'_'+j];return[]}));
async function facts(la,ln){const q=new Set();for(const a of[-5e-5,5e-5])for(const b of[-5e-5,5e-5])q.add(Math.floor((la+a)/.02+1e-9)+'_'+Math.floor((ln+b)/.02+1e-9));let best=null,bd=5;
 for(const k of q)for(const x of await tile(...k.split('_'))){const d=Math.hypot((x[0]/1e5-la)*110850,(x[1]/1e5-ln)*97799);if(d<bd){bd=d;best=x}}return best?{f:best[2],y:best[3],kind:best[4]}:null}
const FL=['No house','1 floor','2 floors','3 floors','4 floors'],YR=[[2026,'New'],[2022,'2 to 6 years'],[2015,'7 to 15 years'],[2005,'16 to 25 years'],[1995,'26 to 35 years'],[1985,'Over 35 years']];
const NOH=/commercial|industr|shop|\bsco\b|\bscf\b|shed|booth|school|office|institution|hospital|nursery|hotel|godown|petrol/i,NOA=/udyog|industr|pace city|imt |marble|tech park|sector 29$|sector 34$|sector 44$|housing board|\bM\d+/i;
const box=d=>{const ok=d.lat&&d.yd>=25&&d.yd<=2500&&!NOH.test(d.type||'')&&!(NOA.test(d.area||''))&&d.r;return ok?'<div class="he" data-d="'+JSON.stringify(d).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"><small>Estimated price</small><b>&hellip;</b><small>&nbsp;</small></div>':''};
const css=document.createElement('style');css.textContent=`
.hc .he{min-height:104px;box-sizing:border-box;margin:8px 0 0;background:#f2f6fe;border-radius:10px;padding:9px 11px}.hc .he>small{display:block;color:#5b6b86;font-size:11.5px;line-height:1.4}.hc .he>b{display:block;font-size:20px;letter-spacing:-.3px;margin:1px 0}
.hc .he details{border:0;margin:5px 0 0;padding:0}.hc .he summary{font-size:12px}.hc .he .hr{padding:4px 0}.hc .he label{display:block;flex:1;min-width:0;font-size:11.5px;color:#5b6b86}.hc .he .hf{display:flex;gap:8px;margin:7px 0 3px}.hc .he select{width:100%;height:36px;margin:2px 0 0;padding:0 6px;font-size:12.5px;border:1px solid #c6d3ea;border-radius:8px;background:#fff;color:#18283b}.hc .he p{margin:6px 0 0;color:#5b6b86;font-size:11.5px;line-height:1.4}`;
document.head.appendChild(css);
function draw(el,d,h){const v=h.kind===3||h.kind===4,c=calc({...d,...h}),mine=h.kind===9,ys=h.y>=2026?'new':h.y<=1985?'built by 1985':'built around '+h.y;
 const say=!h.f?(v?'Plot only. No house seen in our last photo check.':'Plot only.'):mine?FL[h.f]+', '+YR.find(q=>q[0]===h.y)[1].toLowerCase()+(h.y===2026?'':' old'):h.kind===2?'Assumes '+FL[h.f]+', '+ys+', like houses nearby':'Assumes '+FL[h.f]+', '+ys;
 const open=el.querySelector('details')&&el.querySelector('details').open;const yi=YR.reduce((a,q)=>Math.abs(q[0]-h.y)<Math.abs(a-h.y)?q[0]:a,2026);
 el.innerHTML='<small>'+(h.f?'Estimated price':'Estimated plot price')+'</small><b>'+cr(c.tot)+'</b><small>Likely '+cr(c.lo,1)+' to '+cr(c.hi,1)+'</small><small>'+say+'</small><details'+(open?' open':'')+'><summary>See how, or correct it</summary><div class="hf"><label>Floors<select data-k="f">'+FL.map((t,i)=>'<option value="'+i+'"'+(i===h.f?' selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Age<select data-k="y"'+(h.f?'':' disabled')+'>'+YR.map(q=>'<option value="'+q[0]+'"'+(q[0]===yi?' selected':'')+'>'+q[1]+'</option>').join('')+'</select></label></div><div class="hr"><span>Land</span><span>'+cr(c.land)+'</span></div>'+(h.f?'<div class="hr"><span>Building, about '+(Math.round(c.sqft/100)*100).toLocaleString('en-IN')+' sq ft</span><span>'+cr(c.bld)+'</span></div>':'')+'<p>'+(d.r.off?'No market rate found here, so land is worked out from the government rate. ':'Land uses asking rates seen online. ')+'Floors and age are read from satellite data up to 2023. A guide, not a valuation.</p></details>';
 el.querySelectorAll('select').forEach(s=>s.onchange=()=>{const f=+el.querySelector('[data-k=f]').value;draw(el,d,{f,y:+el.querySelector('[data-k=y]').value||2005,kind:9})});el._est=c}
async function fill(root,pop){const fit=()=>{try{pop._autopanning=false;pop._containerWidth=pop._container.offsetWidth;pop._adjustPan()}catch(e){}};const el=root&&root.querySelector('.he');if(!el||el._est)return;const d=JSON.parse(el.dataset.d);const h=await facts(d.lat,d.lng);if(!h){if(d.plot)draw(el,d,{f:0,y:2005,kind:0});else el.remove();return}draw(el,d,h);setTimeout(fit,350);el.addEventListener('toggle',fit,true)}
/* "₹2.70–3.40 lakh per sq yd" on a project's own card */
const parse=t=>{const m=String(t||'').replace(/,/g,'').match(/₹\s*([\d.]+)(?:\s*[–-]\s*₹?([\d.]+))?\s*(lakh)?/);if(!m||!/sq yd/.test(t))return null;const u=x=>+x>=1000?+x/1e5:+x,lo=u(m[1]),hi=m[2]?u(m[2]):lo;return lo>.2&&hi<9&&hi>=lo?{lo,hi}:null};
return{calc,rateOf,facts,box,fill,parse,cr}})();
