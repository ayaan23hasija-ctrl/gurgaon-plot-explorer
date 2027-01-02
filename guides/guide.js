(()=>{const q=document.getElementById('q');if(!q)return;const f=()=>{const w=q.value.toLowerCase().trim();let n=0;document.querySelectorAll('section').forEach(s=>{let k=0;s.querySelectorAll('a[data-f]').forEach(a=>{const h=/^\d+[a-z]?$/.test(w)?new RegExp('sector m?'+w+'(?![0-9])').test(a.dataset.f.split(',')[0]):a.dataset.f.includes(w);a.hidden=!h;k+=h});s.hidden=!k;n+=k});document.getElementById('no').hidden=!!n};q.oninput=f;f()})();
/* the map card's headline follows this week's ads, so show the same figure here: same file, same 7-day rule as the map */
(async()=>{const A=[...document.querySelectorAll('a[data-k]')];if(!A.length)return;let H;try{const r=await fetch('../home_ads.json?d='+new Date().toISOString().slice(0,10));if(!r.ok)return;H=await r.json()}catch(e){return}
const age=d=>Math.floor((Date.now()-Date.parse(d+'T00:00:00+05:30'))/864e5);
for(const a of A){const L=(H[a.dataset.k]||[]).filter(x=>age(x[5])>=0&&age(x[5])<7&&/^https:/.test(x[3]));if(!L.length||!L.every(x=>/Cr$/.test(x[2])))continue;
const v=L.map(x=>parseFloat(x[2].replace(/[^\d.]/g,''))).filter(x=>x>0);if(!v.length)continue;const lo=Math.min(...v),hi=Math.max(...v),s=document.createElement('small');s.className='now';
s.textContent='Listed now: ₹'+lo.toFixed(2)+(hi>lo?' to '+hi.toFixed(2):'')+' Cr ('+L.length+(L.length===1?' home)':' homes)');a.appendChild(s)}})();
