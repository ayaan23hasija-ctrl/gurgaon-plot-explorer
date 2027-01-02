/* 2 Jan 2027: every house has its own link. ?at=lat,lng opens the map on that plot with its card. ?p=Sector|id opens a project's card. Share.init(map, open) is called from index.html */
window.Share=(()=>{let M,GO;
const css=document.createElement('style');css.textContent='.hsr{display:block;width:100%;margin-top:8px;padding:10px 6px;border:1px solid #c6d3ea;border-radius:10px;background:#fff;color:#18283b;font:650 13px system-ui,-apple-system,sans-serif;cursor:pointer}.hsr:hover{background:#f5f7fb}.hsr:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}';document.head.appendChild(css);
const link=ll=>location.origin+location.pathname+'?at='+ll.lat.toFixed(6)+','+ll.lng.toFixed(6);
function btn(label,u,t){const b=document.createElement('button');b.type='button';b.className='hsr';b.textContent=label;b.setAttribute('aria-live','polite');
 b.onclick=async()=>{try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:t,url:u});return}await navigator.clipboard.writeText(u);b.textContent='Link copied';setTimeout(()=>b.textContent=label,2000)}catch(e){if(e&&e.name==='AbortError')return;prompt('Copy this link',u)}};return b}
/* project and colony cards */
function card(sec,id,name){const c=document.querySelector('#soccard .bd');if(!c)return;const o=c.querySelector('.hsr');if(o)o.remove();const b=btn('Share',location.origin+location.pathname+'?p='+encodeURIComponent(sec+'|'+id),name),a=c.querySelector('.bt');a?a.after(b):c.appendChild(b)}
function add(pop){const el=pop.getElement(),c=el&&el.querySelector('.hc .hb');if(!c||c.querySelector('.hsr'))return;const b=btn('Share this house',link(pop.getLatLng()),(c.querySelector('h3')||{}).textContent||'House');
 const a=c.querySelector('.hq')||c.querySelector('.ha'),d=c.querySelector('details:not(.he details)');a?a.after(b):d?d.before(b):c.appendChild(b)}
const at=()=>{const m=/^(-?\d+\.\d+),(-?\d+\.\d+)$/.exec(new URLSearchParams(location.search).get('at')||'');if(!m)return null;const a=+m[1],b=+m[2];return a>27.9&&a<28.8&&b>76.5&&b<77.5?L.latLng(a,b):null};
async function open(){const pj=(new URLSearchParams(location.search).get('p')||'').split('|');if(pj.length===2&&/^[\w .&()-]{2,60}$/.test(pj[0])&&/^[\w-]{1,40}$/.test(pj[1])){await new Promise(r=>setTimeout(r,2500));if(!document.querySelector('#soccard.on')&&GO)GO(pj[0],pj[1]);return}
 const ll=at();if(!ll)return;
 /* the page sets its own first view and the plot drawings load in pieces, so keep to the house until its card opens; any touch by the visitor ends that */
 let mine=true;const stop=()=>{mine=false};for(const e of['pointerdown','wheel','keydown'])addEventListener(e,stop,{once:true,capture:true});
 for(let i=0;i<18&&mine;i++){if(document.querySelector('.hc'))return;if(M.getZoom()!==18||!M.getBounds().pad(-.2).contains(ll))M.setView(ll,18,{animate:false});await new Promise(r=>setTimeout(r,900));if(mine&&window.mbHit)await mbHit({latlng:ll})}}
return{card,btn,init(m,go){M=m;GO=go;m.on('popupopen',e=>add(e.popup));open()},link}})();
