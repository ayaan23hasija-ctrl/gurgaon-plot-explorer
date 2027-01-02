/* Makes worth/map-logic.js and worth/places.json for worth.html ("What's my home worth?").
   The page must find the same house and use the same facts as the map, so the map's own functions are copied out of index.html word for word, never retyped.
   Run again when those functions or sector_projects.json change:  npm i acorn && node worth/build.js   (from the top folder) */
const fs=require('fs'),acorn=require('acorn');
const html=fs.readFileSync('index.html','utf8');
const src=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('function smartSearch'));
const ast=acorn.parse(src,{ecmaVersion:'latest',ranges:true}),body=ast.body.find(n=>n.type==='BlockStatement').body,cut=n=>src.slice(n.start,n.end);
const WANT=['esc','fmt','U','NAME','nice','LAB','BASE','ALI','AREAS','norm','SLUG','SKIP','CLEAN','types','layers','addFeat','siteCat','mrrGeom','rectInfo','anglePeaks','neatGeom','nearRoad','streetKey','facingOf','addrOf','popup','DIRS','ringOf','frontOf','layerFor','__HS','ensure','FIN','nrm','hullOf','inPoly','akey','ainit','areaKeys','projPlotSearch','smartSearch','plotPop'];
const got=new Set(),out=[];
for(const n of body){const names=n.type==='FunctionDeclaration'?[n.id.name]:n.type==='VariableDeclaration'?n.declarations.map(d=>d.id.name):[];const hit=names.filter(x=>WANT.includes(x));
 if(hit.length){hit.forEach(x=>got.add(x));out.push(cut(n))}else if(n.type==='ForOfStatement'&&/AREAS\[n\]=\{feats:\[\],file:'areas\//.test(cut(n))){got.add('#big');out.push(cut(n))}}
const miss=[...WANT,'#big'].filter(x=>!got.has(x));if(miss.length)throw Error('not found in index.html: '+miss);
/* the two steps that turn index.json into the list of areas */
let A=null,B=null;(function walk(n){if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(walk);if(n.type==='ArrowFunctionExpression'&&n.params[0]&&n.params[0].name==='ix')A=n.body;
 if(n.type==='CallExpression'&&n.callee.property&&n.callee.property.name==='finally'&&cut(n.arguments[0]).includes('const ol='))B=n.arguments[0].body;for(const k in n)if(k!=='range')walk(n[k])})(ast);
if(!A||!B)throw Error('area list steps not found');
const stop=B.body.find(n=>cut(n).startsWith('const ol=')),areas=cut(A).slice(1,-1)+'\n}catch(e){}\n'+src.slice(B.start+1,stop.start);
/* the choices on the map's own price box */
const hp=fs.readFileSync('house-price.js','utf8'),line=k=>{const m=hp.match(new RegExp('^const '+k+'=.*$','m'));if(!m)throw Error(k+' not found in house-price.js');return m[0]};
const shell=fs.readFileSync('worth/shell.js','utf8');
fs.writeFileSync('worth/map-logic.js','/* Made by worth/build.js from index.html, house-price.js and worth/shell.js. Do not edit by hand. */\n'+shell.replace('/*MAP*/',()=>out.join('\n')).replace('/*AREAS*/',()=>'try{'+areas).replace('/*CHOICES*/',()=>line('D8')+'\n'+line('FL')));
/* names of housing projects, so a society name can be answered. No prices are kept here */
const P=JSON.parse(fs.readFileSync('sector_projects.json','utf8')),X=JSON.parse(fs.readFileSync('extra_plots.json','utf8')),o=[];
for(const s in P)for(const p of P[s]){const t=String(((p.rows||[]).find(r=>r[0]==='Type')||[])[1]||''),f=p.plotf||X[s+'|'+p.id],i=!f&&p.plots&&p.plots.length?1:undefined;
 const flat=/apartment|flat|bhk|group housing|affordable|retirement|builder floor/i.test(t)&&!/^(residential |government )?plot|^township/i.test(t),home=flat||/plot|house|villa|floor/i.test(t)&&!/sco\b|shop-cum|shops? and|office|industr|warehouse|institution/i.test(t);
 if(!f&&!i&&(p.c==='com'||!home||/^plots with (village )?houses|^plots from a town/i.test(t)))continue;
 o.push({s,id:p.id,n:p.name,h:p.short&&p.short!==p.name?p.short:undefined,a:p.aka,k:flat?'f':'p',f:f||undefined,i,pc:f?p.pc:undefined})}
fs.writeFileSync('worth/places.json',JSON.stringify(o));
console.log(got.size,'pieces,',o.length,'projects,',o.filter(x=>x.k==='f').length,'of flats');
