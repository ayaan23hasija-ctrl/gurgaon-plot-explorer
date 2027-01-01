/* 2 Jan 2027: every house has its own link. ?at=lat,lng opens the map on that plot with its card. Share.init(map) is called from index.html */
window.Share=(()=>{let M;
const css=document.createElement('style');css.textContent='.hc .hsr{display:block;width:100%;margin-top:8px;padding:10px 6px;border:1px solid #c6d3ea;border-radius:10px;background:#fff;color:#18283b;font:650 13px system-ui,-apple-system,sans-serif;cursor:pointer}.hc .hsr:hover{background:#f5f7fb}.hc .hsr:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}';document.head.appendChild(css);
const link=ll=>location.origin+location.pathname+'?at='+ll.lat.toFixed(6)+','+ll.lng.toFixed(6);
function add(pop){const el=pop.getElement(),c=el&&el.querySelector('.hc .hb');if(!c||c.querySelector('.hsr'))return;const u=link(pop.getLatLng()),b=document.createElement('button');b.type='button';b.className='hsr';b.textContent='Share this house';b.setAttribute('aria-live','polite');
 b.onclick=async()=>{const t=(c.querySelector('h3')||{}).textContent||'House';try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:t,url:u});return}await navigator.clipboard.writeText(u);b.textContent='Link copied';setTimeout(()=>b.textContent='Share this house',2000)}catch(e){if(e&&e.name==='AbortError')return;prompt('Copy this link',u)}};
 const a=c.querySelector('.ha'),d=c.querySelector('details:not(.he details)');a?a.after(b):d?d.before(b):c.appendChild(b)}
const at=()=>{const m=/^(-?\d+\.\d+),(-?\d+\.\d+)$/.exec(new URLSearchParams(location.search).get('at')||'');if(!m)return null;const a=+m[1],b=+m[2];return a>27.9&&a<28.8&&b>76.5&&b<77.5?L.latLng(a,b):null};
async function open(){const ll=at();if(!ll)return;
 /* the page sets its own first view and the plot drawings load in pieces, so keep to the house until its card opens; any touch by the visitor ends that */
 let mine=true;const stop=()=>{mine=false};for(const e of['pointerdown','wheel','keydown'])addEventListener(e,stop,{once:true,capture:true});
 for(let i=0;i<18&&mine;i++){if(document.querySelector('.hc'))return;if(M.getZoom()!==18||!M.getBounds().pad(-.2).contains(ll))M.setView(ll,18,{animate:false});await new Promise(r=>setTimeout(r,900));if(mine&&window.mbHit)await mbHit({latlng:ll})}}
return{init(m){M=m;m.on('popupopen',e=>add(e.popup));open()},link}})();
