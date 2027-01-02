/* node tools/test_search.js [base url] [count] [webkit|chromium] : types random real houses in many styles, on iPhone and desktop size, and checks the right house opens */
const http=require('http'),fs=require('fs'),path=require('path'),pw=require('playwright');
const root=path.resolve(__dirname,'..'),N=+process.argv[3]||50,eng=process.argv[4]||'webkit';
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.stat(f,(e,s)=>{if(e||!s.isFile()){r.writeHead(404);return r.end()}const g=/bytes=(\d+)-(\d+)/.exec(q.headers.range||'');const h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes'};if(g){const a=+g[1],b=Math.min(+g[2],s.size-1);r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${s.size}`});fs.createReadStream(f,{start:a,end:b}).pipe(r)}else{r.writeHead(200,h);fs.createReadStream(f).pipe(r)}})});
const sq=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
(async()=>{await new Promise(k=>srv.listen(0,k));const base=process.argv[2]&&process.argv[2]!=='local'?process.argv[2]:'http://localhost:'+srv.address().port+'/index.html';
 const H=JSON.parse(fs.readFileSync(path.join(root,'houses.json'))),areas=Object.keys(H);let bad=0,ok=0,multi=0;
 const b=await pw[eng].launch();
 for(const [nm,opt] of [['iPhone',pw.devices['iPhone 14']],['desktop',{viewport:{width:1366,height:800}}]]){const {defaultBrowserType,...o}=opt;const c=await b.newContext({...o,ignoreHTTPSErrors:true}),p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
  if(!process.argv[2]||process.argv[2]==='local')await p.route(/^https?:\/\/(?!localhost)/,r=>/unpkg/.test(r.request().url())?r.continue():r.abort());
  await p.goto(base);await p.waitForFunction(()=>window.HF&&document.getElementById('area').options.length>50,null,{timeout:90000});const lab=await p.evaluate(()=>Object.fromEntries([...document.getElementById('area').options].map(o=>[o.value,o.textContent.trim()])));
  for(let i=0;i<N;i++){const a=i%3?areas[Math.random()*areas.length|0]:'DLF Phase '+[1,1,2,3,4,5][Math.random()*6|0],S=Object.keys(H[a]),s=S[Math.random()*S.length|0],L=H[a][s].split(' '),n=L[Math.random()*L.length|0],A=lab[a]||a;let v;
   const dl=/^DLF Phase (\d)/.exec(A),AA=dl?[A,'dlf '+dl[1],'DLF ph-'+dl[1],'dlf phase '+['i','ii','iii','iv','v'][dl[1]-1]][Math.random()*4|0]:A,s2=s.replace('-','');
   if(s&&/\d/.test(s))v=[`${s2}/${n} ${AA}`,`${s}/${n}, ${AA}`,`${s.replace('-',' ')}/${n} ${AA}`,`${s2.toLowerCase()} ${n} ${AA}`,`${AA} ${s2.toLowerCase()}/${n}`,`house ${n} ${s2} ${AA}`,`${s} house no ${n} ${AA.toUpperCase()}`][Math.random()*7|0];
   else if(s)v=[`${s}-${n} ${AA}`,`${s} ${n}, ${AA}`,`${AA} ${s}${n}`,`house no ${s}-${n} ${AA}`][Math.random()*4|0];else v=[`${n} ${AA}`,`${AA} ${n}`,`house ${n}, ${AA}`,`plot no. ${n} ${AA}, Gurgaon`][Math.random()*4|0];
   await p.evaluate(()=>{const m=window.map;m.closePopup();document.getElementById('hfm')&&(document.getElementById('hfm').hidden=true)});
   if(nm==='iPhone')await p.evaluate(()=>{const x=document.getElementById('panel');if(x.classList.contains('min'))document.getElementById('min').click()});
   await p.waitForTimeout(150);await p.evaluate(()=>{const x=document.getElementById('panel');if(x.classList.contains('min'))document.getElementById('min').click()});await p.fill('#q','',{timeout:5000}).catch(async()=>{await p.screenshot({path:'/tmp/stuck.png'});throw Error('box hidden: '+await p.evaluate(()=>document.getElementById('panel').className+getComputedStyle(document.getElementById('panel')).display))});await p.type('#q',v,{delay:3});await p.press('#q','Enter');let r;
   try{r=await(await p.waitForFunction(()=>{const m=document.getElementById('hfm'),q=document.querySelector('.leaflet-popup-content');return q&&q.textContent.length>10?'P:'+q.textContent:m&&!m.hidden?'M:'+m.textContent:0},null,{timeout:15000})).jsonValue()}catch(e){r='NOTHING '+await p.evaluate(()=>document.getElementById('load').textContent+' '+document.getElementById('area').value)}
   const good=r[0]==='P'?(sq(r).includes(sq(s+n))||sq(r.slice(0,25)).includes(sq(n))&&(!s||r.includes('Block '+s))):/are numbered|Which one/.test(r);if(good){ok++;if(r[0]==='M')multi++}else{bad++;console.log(nm,'BAD',JSON.stringify(v),a,s,n,'=>',r.slice(0,200))}}
  console.log(nm,'page errors:',er.length,[...new Set(er)].slice(0,5));await c.close()}
 console.log('ok',ok,'(several with that number:',multi+') bad',bad);await b.close();srv.close()})();
