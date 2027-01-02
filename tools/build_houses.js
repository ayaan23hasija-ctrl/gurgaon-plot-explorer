/* Lists every house number the live page can show, by area and street/block, into houses.json. Also prints how many outlined houses have a number.
   Run from the repo folder: node tools/build_houses.js  (run again after plot numbers change) */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(b)})});
(async()=>{await new Promise(k=>srv.listen(0,k));const b=await chromium.launch(),p=await b.newPage();await p.route(/^https?:\/\/(?!localhost)/,r=>/unpkg/.test(r.request().url())?r.continue():r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/index.html');await p.waitForFunction(()=>window.HF&&HF.dump&&document.getElementById('area').options.length>50,null,{timeout:90000});
 const o=await p.evaluate(()=>HF.dump());fs.writeFileSync(path.join(root,'houses.json'),JSON.stringify(o.ix));fs.writeFileSync(process.argv[2]||'/tmp/houses_stats.json',JSON.stringify(o.st));
 let t=0,n=0;for(const a in o.st){t+=o.st[a][0];n+=o.st[a][1]}console.log('areas',Object.keys(o.st).length,'outlined',t,'numbered',n,'bytes',JSON.stringify(o.ix).length);await b.close();srv.close()})();
