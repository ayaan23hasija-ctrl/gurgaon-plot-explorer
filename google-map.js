/* Google Maps as the background map.
   Put the Google Maps key between the quotes below. While it is empty, or if Google refuses it, the site keeps its usual map.
   The key is visible to visitors by design, so restrict it in Google Cloud to this website's address and to the Maps JavaScript API. */
window.GOOGLE_MAPS_KEY='';
(()=>{
const test=['localhost','127.0.0.1'].includes(location.hostname)&&/[?&]gtest/.test(location.search);
const key=window.GOOGLE_MAPS_KEY;if(!key&&!test)return;
const add=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
window.gm_authFailure=()=>{window.GON=0;if(window._gOff)window._gOff()};
const ready=new Promise(ok=>{window._gReady=ok});
Promise.all([add('https://maps.googleapis.com/maps/api/js?v=weekly&loading=async&callback=_gReady&region=IN&language=en'+(key?'&key='+encodeURIComponent(key):'')),add('https://unpkg.com/leaflet.gridlayer.googlemutant@0.15.0/dist/Leaflet.GoogleMutant.js'),ready])
.then(()=>new Promise(ok=>{const w=()=>window._gOn?ok():setTimeout(w,50);w()}))
.then(()=>{/* Google's photo sits 3 to 6 m off the one the plots were placed on. Measured 1 Jan 2027: [lat, lng, metres east, metres south].
   The Google layer is moved by this much so that plots sit on their houses. */
const OFF=[[28.473,77.0975,4.7,1.6],[28.4355,77.061,5.3,-2.6],[28.472,77.045,4.2,-1],[28.508,77.035,4.2,-1],[28.4235,77.078,5.3,-2.6],[28.493,77.098,2.6,0],[28.424,77.048,4.7,-2.1],[28.509,77.048,4.7,-1],[28.457,77.066,4.2,-1.1],[28.503,77.085,2.6,0],[28.36,76.935,4.7,1.1],[28.248,77.065,3.2,-2.6],[28.27,77.06,4.2,-1.6],[28.476,76.97,4.2,0],[28.513,77.008,4.2,-2.1],[28.395,77.02,3.2,-2.1],[28.4,77.065,3.2,-1.6],[28.445,77.005,4.7,-2.6],[28.206,76.797,1.1,-2.6]];
const nudge=l=>{const m=l._map,c=l._container;if(!m||!c)return;const p=m.getCenter(),z=m.getZoom(),mpp=156543.034*Math.cos(p.lat*Math.PI/180)/2**z;let w=0,x=0,y=0;for(const o of OFF){const k=1/(((p.lat-o[0])*111)**2+((p.lng-o[1])*98)**2+.05)**2;w+=k;x+=k*o[2];y+=k*o[3]}c.style.transform=z<15?'':`translate(${(-x/w/mpp).toFixed(1)}px,${(-y/w/mpp).toFixed(1)}px)`};
const mk=(type,styles)=>{const l=L.gridLayer.googleMutant({type,maxZoom:20,...(styles?{styles}:{})}),f=()=>nudge(l);l.on('add',()=>{f();l._map.on('zoomend moveend',f);l._nm=l._map}).on('remove',()=>l._nm&&l._nm.off('zoomend moveend',f));return l};
/* on satellite, shop pins are off so they don't cover the plots */
window.GON=1;window._gOn(mk('roadmap'),mk('hybrid',[{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',stylers:[{visibility:'off'}]}]),mk('satellite'))}).catch(()=>{});
})();
