/* 2 Jan 2027 user: simple cards, in the order a buyer looks: front view, size, area rate, what is special, then the rest folded away.
   HC.card() draws the card for one house or plot. HC.front() works out which side of a plot faces the street. */
window.HC=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const n0=x=>Math.round(x).toLocaleString('en-IN');
const css=document.createElement('style');css.textContent=`
.leaflet-popup-content:has(.hc){margin:0;width:286px!important;min-width:0}.leaflet-popup-content-wrapper:has(.hc){overflow:hidden;padding:0}
.hc{font-size:13px;color:#18283b}.hc .hb{padding:14px 15px 13px}.hc h3{margin:0;padding-right:20px;font-size:18px;line-height:1.25;letter-spacing:-.2px}.hc .hs{color:#5b6b86;font-size:12.5px;margin-top:1px}
.hc iframe{display:block;width:100%;height:176px;border:0;background:#e9eef5}
.hc .hk{display:flex;gap:8px;margin:11px 0 0}.hc .hk div{flex:1;min-width:0;background:#f2f6fe;border-radius:10px;padding:8px 10px}.hc .hk small{display:block;color:#5b6b86;font-size:11.5px;line-height:1.35}.hc .hk b{display:block;font-size:16px;letter-spacing:-.2px;margin:1px 0}
.hc .hp{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.hc .hp span{background:#eaf7ef;color:#17603c;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:600}
.hc .ha{display:flex;gap:8px;margin-top:12px}.hc .ha a{flex:1;text-align:center;padding:10px 6px;border-radius:10px;font-weight:650;font-size:13px;text-decoration:none;border:1px solid #235ed8;color:#235ed8}.hc .ha a.go{background:#235ed8;color:#fff;flex:1.35}.hc .ha a:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}
.hc details{border-top:1px solid #e8edf4;margin:12px 0 0;padding-top:9px}.hc summary{font-size:12.5px;font-weight:650;color:#235ed8}.hc .hr{display:flex;justify-content:space-between;gap:12px;padding:5px 0;font-size:12.5px}.hc .hr span:first-child{color:#5b6b86}.hc .hr span:last-child{text-align:right;font-weight:600}
.hc .hw{margin-top:10px;padding:7px 10px;border-radius:8px;background:#fff3d1;color:#7a5200;font-size:12px;font-weight:600}.hc .hq{color:#5b6b86;font-size:11.5px;margin-top:6px}.hc .hn{color:#5b6b86;font-size:11.5px;margin-top:6px}
/* one card at a time: a picked house hides the colony's panel until it is closed */
body:has(.hc) #lst{display:none!important}body:has(.hc) .panel{display:block}
@media(max-width:700px){body:has(.hc) .panel,body:has(.hc) #rcard{display:none!important}.leaflet-popup-content:has(.hc){width:min(286px,calc(100vw - 50px))!important}.hc iframe{height:150px}}`;
document.head.appendChild(css);
const KX=97799,KY=110850;
/* ring: [[lng,lat],...]; taken(lng,lat): is another plot there; dir: known facing in degrees or null. Returns a point on the street and the way to look */
function front(ring,taken,dir){try{const o=ring[0],P=ring.map(p=>[(p[0]-o[0])*KX,(p[1]-o[1])*KY]);if(Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<.05)P.pop();
 let cx=0,cy=0,A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],k=a[0]*b[1]-b[0]*a[1];A+=k;cx+=(a[0]+b[0])*k;cy+=(a[1]+b[1])*k}if(!A)return null;cx/=3*A;cy/=3*A;
 const E=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<3)continue;let nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(nx*(mx-cx)+ny*(my-cy)<0){nx=-nx;ny=-ny}
  const at=d=>[o[0]+(mx+nx*d)/KX,o[1]+(my+ny*d)/KY],open=!taken(...at(2.5))&&!taken(...at(6));E.push({L,open,at,b:(Math.atan2(nx,ny)*180/Math.PI+360)%360})}
 const gap=(x,y)=>Math.abs((x-y+540)%360-180);let c;
 if(dir!=null){c=E.sort((x,y)=>gap(x.b,dir)-gap(y.b,dir))[0];if(!c||gap(c.b,dir)>50)c=null}
 else{c=E.filter(e=>e.open).sort((x,y)=>x.L-y.L)[0]}
 if(!c)return{lat:o[1]+cy/KY,lng:o[0]+cx/KX,head:null};
 const q=c.at(5);return{lat:q[1],lng:q[0],head:Math.round((c.b+180)%360)}}catch(e){return null}}
/* the official Google link needs no key, but it can't tell in advance whether a lane has a photo (about half do, tested 2 Jan 2027) */
const svLink=f=>'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+f.lat.toFixed(6)+','+f.lng.toFixed(6)+(f.head==null?'':'&heading='+f.head)+'&pitch=5&fov=80';
/* with the site's Google key, next to Google's own map: ask Google first, use only its own street photos within 35 m, and turn to face this house */
const keyed=()=>!!(window.GOOGLE_MAPS_KEY&&window.GON&&window.google&&google.maps&&google.maps.StreetViewService);
async function fill(el){const v=el&&el.querySelector('.hv');if(!v||!keyed())return;const lat=+v.dataset.lat,lng=+v.dataset.lng,hd=v.dataset.head,a=el.querySelector('a.go'),n=el.querySelector('.hq');try{
 const r=await new google.maps.StreetViewService().getPanorama({location:{lat,lng},radius:35,source:google.maps.StreetViewSource?google.maps.StreetViewSource.GOOGLE||'google':'google',preference:'nearest'}),d=r.data||r,p=d.location.latLng;
 /* look from the camera to a point 9 m inside the plot */
 let h=hd===''?null:+hd,y=lat,x=lng;if(h!=null){y+=14*Math.cos(h*Math.PI/180)/KY;x+=14*Math.sin(h*Math.PI/180)/KX}h=(Math.atan2((x-p.lng())*KX,(y-p.lat())*KY)*180/Math.PI+360)%360;
 v.innerHTML='<iframe title="Front view" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed/v1/streetview?key='+encodeURIComponent(window.GOOGLE_MAPS_KEY)+'&pano='+encodeURIComponent(d.location.pano)+'&heading='+h.toFixed(0)+'&pitch=5&fov=80"></iframe>';
 if(a)a.href='https://www.google.com/maps/@?api=1&map_action=pano&pano='+encodeURIComponent(d.location.pano)+'&heading='+h.toFixed(0)+'&pitch=5';if(n)n.remove()}
 catch(e){if(a)a.remove();if(n)n.textContent='No street photo of this house yet.'}}
const go=f=>'https://www.google.com/maps/dir/?api=1&destination='+f.lat.toFixed(6)+','+f.lng.toFixed(6);
function card(d){const f=d.front,yd=d.sqm*1.19599;return '<div class="hc">'+(f?'<div class="hv" data-lat="'+f.lat+'" data-lng="'+f.lng+'" data-head="'+(f.head==null?'':f.head)+'"></div>':'')+'<div class="hb"><h3>'+esc(d.title)+'</h3><div class="hs">'+esc(d.sub)+'</div>'
 +(d.sqm||d.rate||d.szchk?'<div class="hk">'+(d.szchk?'<div><small>Plot size</small><b>Size being checked</b><small>No size or price shown until it is</small></div>':'')+(d.sqm?'<div><small>Plot size</small><b>'+n0(yd)+' sq yd</b><small>'+n0(d.sqm)+' sq m &middot; '+n0(d.sqm*10.7639)+' sq ft</small></div>':'')+(d.rate?'<div><small>Asked in this area</small><b>'+esc(d.rate)+'</b><small>lakh per sq yd</small></div>':'')+'</div>':'')
 +(d.est||'')
 +(d.chips.length?'<div class="hp">'+d.chips.map(c=>'<span>'+esc(c)+'</span>').join('')+'</div>':'')
 +(f?'<div class="ha"><a class="go" href="'+svLink(f)+'" target="_blank" rel="noopener">See front view</a><a href="'+go(f)+'" target="_blank" rel="noopener">Directions</a></div>'+'<div class="hq">Opens on Google. Some lanes have no photo there yet.</div>':'')
 +(d.warn?'<div class="hw">'+esc(d.warn)+'</div>':'')
 +'<details><summary>More details</summary>'+d.more.filter(r=>r[1]).map(r=>'<div class="hr"><span>'+esc(r[0])+'</span><span>'+(r[2]?r[1]:esc(r[1]))+'</span></div>').join('')+'<div class="hn">'+esc(d.note)+'</div></details></div></div>'}
/* sentences a buyer must see stay in view; the rest folds away */
const RISK=/\b(do not|don't|not confirmed|court|case|dispute|illegal|unauthori[sz]ed|no (colony )?licen[cs]e|not found|lapsed|ended|expired|refus|reject|cancel|revok|suspend|razed|demoli|stay|ban|banned|check|ask|risk|restrict|depot|before you|careful|beware|only for|resale rules|not on the hrera|not approved|no approval|pending|delay|late|sewage|warning|insolven|bankrupt|nclt|fraud|arrest|complain|overdue|stalled|stuck|unpaid|dues|flood|high.tension|eviction|acquisition|encroach)/i;
function split(t){const S=String(t||'').match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]*\s*/g)||[];/* a warning that leans on the sentence before it keeps that sentence */const k=S.map(s=>RISK.test(s));for(let i=S.length-1;i>0;i--)if(k[i]&&/\b(it|its|this|that|these|those|they|them|both|there|so)\b/i.test(S[i]))k[i-1]=true;return{risk:S.filter((s,i)=>k[i]).join('').trim(),rest:S.filter((s,i)=>!k[i]).join('').trim()}}
return{card,front,svLink,split,fill}})();
