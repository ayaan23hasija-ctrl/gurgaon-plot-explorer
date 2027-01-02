#!/usr/bin/env python3
"""Builds guides/*.html from the site's own data. Run from the repo root: python3 guides/make_guides.py
Facts come from sector_projects.json, sector_cards.json and society_details.json, so prices always equal the cards.
guides/notes.json holds the hand-written lines for each sector; a sector with no notes gets no page."""
import json,re,math,html,os,datetime
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));G=os.path.join(R,'guides')
J=lambda f:json.load(open(os.path.join(R,f),encoding='utf-8'))
P=J('sector_projects.json');C=J('sector_cards.json');S=J('society_details.json');N=J('guides/notes.json');M=J('guides/metro.json')
TODAY=datetime.date(2027,1,2);DAY='2 Jan 2027'
e=lambda s:html.escape(str(s),quote=True)
slug=lambda s:re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
enc=lambda s:s.replace(' ','%20').replace('&','%26')
link=lambda s,p:'../?p='+enc(s)+'%7C'+p['id']
row=lambda p,k:dict((r[0],r[1]) for r in p['rows']).get(k) or ''
MON={m:i+1 for i,m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split())}
def dates(t):
    return [datetime.date(int(y),MON[m],int(d)) for d,m,y in re.findall(r'(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{4})',t)]
ONLY99=lambda p:bool(re.match(r'Sizes and prices from 99acres',S.get(p['name'],{}).get('source','')))
def price(p):
    """the same guide price the map card opens with: society_details.json first, then the project's own row"""
    if ONLY99(p):return ''
    d=S.get(p['name'],{}).get('price','')
    if '₹' in d:return re.sub(r'\s*[–—]\s*₹?',' to ',d)
    return row(p,'Asking price') or p.get('price') or ''

# ---------- kind of home ----------
KINDS=[('flat','Flats'),('aff','Affordable housing flats'),('floor','Builder floors'),('villa','Villas and houses'),('plot','Plots'),('mix','Plots and floors together'),('old','Village and colony homes with no housing licence found')]
def kind(s,p):
    o=N.get(s,{}).get('kind',{}).get(p['id'])
    if o:return o
    t=row(p,'Type').lower();pr=price(p).lower();rt=row(p,'Rate').lower()
    if p.get('c')=='res' and re.search(r'plots with|rental buildings',t) and not re.search(r'not found|village area',row(p,'Licence'),re.I) and 'many owners' not in row(p,'Developer').lower():return 'plot'
    if p.get('c')not in('res',None) and not re.search(r'apartment|bhk|residential|builder floor|houses|villa',t):return 'com'
    if re.search(r'shop|office|sco\b|industrial|warehouse|factor|commercial|hotel|studio|serviced|mall|farm|school|hospital|land$|depot|temple|park$',t) and not re.search(r'bhk|houses|residential plot|builder floor',t):return 'com'
    if 'many owners' in row(p,'Developer').lower() or re.search(r'rental|plots with (village )?houses',t):return 'vill'
    if re.search(r'licence\b',t) and p.get('c')=='res' and not re.search(r'new launch|under construction|ready|under development|lived in|built',p['st'],re.I):return 'land'
    if 'affordable' in t and 'plot' not in t:return 'aff'
    if 'floor' in t and 'plot' not in t and not re.search(r'apartment|flat',t):return 'floor'
    if 'plot' in t:
        if 'floor' in pr or ('floor' in rt and 'plot' not in pr):return 'floor'
        if 'floor' in t or 'villa' in t or 'house' in t:
            if re.search(r'sq yd|plot',pr+' '+rt):return 'plot'
            return 'mix'
        return 'plot'
    if re.search(r'villa',t) and not re.search(r'apartment|flat',t):return 'villa'
    if re.search(r'apartment|flat|bhk',t):return 'flat'
    if re.search(r'villa|house',t):return 'villa'
    return 'flat' if p.get('c')=='res' else 'com'
def rng(t):
    """lowest and highest figure in lakh; None when it is a rate, a rent or not a price"""
    if not t or re.search(r'month|per sq|request|not publ',t,re.I):return None
    t=t.replace('–','to').replace(',','')
    v=[]
    for a,ua,b,ub in re.findall(r'₹\s*([\d.]+)\s*(lakh|cr)?(?:\s*to\s*₹?\s*([\d.]+)\s*(lakh|cr))?',t,re.I):
        ua=ua or ub
        if not ua:return None
        v.append(float(a)*(100 if ua.lower()=='cr' else 1))
        if b:v.append(float(b)*(100 if ub.lower()=='cr' else 1))
    return (min(v),max(v),bool(re.search(r'onwards|from',t,re.I))) if v else None
def cr(x):
    if x<100:return '₹'+('%.1f'%x).rstrip('0').rstrip('.')+' lakh'
    return '₹%.2f Cr'%(x/100)
def when(p):
    """site and year behind the card's price, in short"""
    t=S.get(p['name'],{}).get('source','')
    if not t or '₹' not in price(p):return ''
    sites=[x for x in ['Square Yards','Housing.com','Houssed','NoBroker','RealEstateIndia','RealtyHunting','Dwello','JLL Homes','PropJunction','AddressOfChoice','BigEstate','HomeBazaar','Broker Saathi','360 Realtors','100acress'] if x in t]
    if not sites and re.search(r'from Housing\b',t):sites=['Housing.com']
    d=re.search(r'(?:\d{1,2} )?(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* 20\d\d|late 2026',t)
    ys=sorted(set(re.findall(r'\b20(?:2[4-7])\b',t)))
    w=d.group(0) if d and len(ys)<2 else (ys[0] if len(ys)==1 else (ys[0]+' to '+ys[-1] if ys else ''))
    return ', '.join([' and '.join(sites[:2]) if sites else ('Broker sites' if 'broker' in t.lower() else 'Price seen'),w or 'date not given'])
def acres(p):
    m=re.search(r'([\d.,]+) acre',row(p,'Land'));return float(m.group(1).replace(',','').rstrip('.')) if m else 0
NOSALE=re.compile(r'licensed land|licence ended|licence refused|licensed, not|not launched|new licence|no launch|^vacant|^empty plot|^mostly empty$|future phase|licensed, no|building plan approved|^planned|empty land',re.I)
STOP=re.compile(r'^not complete|^stopped|^blocked|^replaced|^not built, hrera|^unfinished|^abandoned|^not built, land|^in insolvency|project in insolvency|^(?!part).*stalled(?! builder)|cancel|demolish|unsafe|suspended|do not sell|^on hold',re.I)
NOREG=re.compile(r'^not confirmed|^coming soon|not registered|^announced|not on hrera$',re.I)
def parts(k,p):
    """one card can price plots, floors and villas apart: split them so each goes to its own row"""
    o=[]
    for q in re.split(r', (?=[A-Za-z]*\s*(?:from )?(?:about )?₹)',price(p),flags=re.I):
        r=rng(q);l=q.lower()
        if r:o.append(('floor' if 'floor' in l else 'villa' if re.search('villa|house',l) else 'plot' if 'plot' in l else 'flat' if 'flat' in l and k!='aff' else k,r))
    return o
def homes(s):
    o=[]
    for p in P[s]:
        k=kind(s,p)
        if re.match('staff housing|in use',p['st'],re.I) or not row(p,'Type') or re.search(r'not confirmed|college|sports courts|^building',row(p,'Type'),re.I):continue
        if k in('com','vill') or p['id'] in N.get(s,{}).get('skip',[]):continue
        if p.get('c')!='res' and not S.get(p['name']) and not price(p):continue
        o.append((k,p))
    return o
def flagged(p):
    t=row(p,'HRERA valid till');st=p['st'];x=st+' '+t+' '+row(p,'HRERA no.')
    if re.search(r'lapsed|suspend|revok|passed',x,re.I):return True
    d=dates(t);g=re.sub(r'no (occupation|completion) certificate','',row(p,'Progress'),flags=re.I)
    return bool(d and max(d)<TODAY and 'complete' not in t.lower() and not re.search(r'(occupation|completion) certificate',g,re.I))
def note(p):
    q=[x for x in re.split(r'(?<=[.!])\s+(?=[A-Z])',p['note']) if x and 'this month' not in x and not x.startswith('Resale before possession') and not re.search(r'99acres',x)]
    return ' '.join(q[:3])
def names(s,l,n=6):
    short=lambda x:re.sub(r',? \(?'+re.escape(s)+r'( side| part)?\)?$','',x) or x
    a=['<a href="'+link(s,p)+'">'+e(short(p['name']))+'</a>' for p in l[:n]]
    r=len(l)-len(a);t=('; ' if any(',' in p['name'] for p in [dict(name=short(p['name'])) for p in l[:n]]) else ', ').join(a)
    return t+(' and '+str(r)+' more' if r>0 else '')

# ---------- where ----------
DD={}
for f in J('ddp_sectors.json')['features']:DD.setdefault(str(f['properties']['s']).upper(),[]).append(f['geometry'])
def rings0(s):
    g=DD.get(s.replace('Sector ','').upper()) if s.startswith('Sector ') else None
    if not g:return []
    o=[]
    for x in g:
        o+=[x['coordinates'][0]] if x['type']=='Polygon' else [q[0] for q in x['coordinates']]
    return o
def inside(q,r):
    k=False
    for (x0,y0),(x1,y1) in zip([z[:2] for z in r],[z[:2] for z in r[1:]+r[:1]]):
        if (y0>q[0])!=(y1>q[0]) and q[1]<(x1-x0)*(q[0]-y0)/(y1-y0)+x0:k=not k
    return k
def rings(s,m={}):
    """the planned outline, only when it really holds this sector's own projects (some numbers share one outline in the file)"""
    if s not in m:
        r=rings0(s);q=[mid(p) for p in P[s] if p['shape']]
        m[s]=r if r and q and sum(any(inside(x,a) for a in r) for x in q)>=.75*len(q) else []
    return m[s]
def centre(s):
    r=rings(s)
    if r:
        r=max(r,key=len);A=cx=cy=0
        for (x0,y0),(x1,y1) in zip([q[:2] for q in r],[q[:2] for q in r[1:]+r[:1]]):
            x0-=77;x1-=77;y0-=28.4;y1-=28.4
            k=x0*y1-x1*y0;A+=k;cx+=(x0+x1)*k;cy+=(y0+y1)*k
        return cy/(3*A)+28.4,cx/(3*A)+77
    q=[mid(p) for p in P[s] if p['shape']]
    a=sorted(x[0] for x in q);b=sorted(x[1] for x in q);k=len(q)//10
    return (a[k]+a[-1-k])/2,(b[k]+b[-1-k])/2
def mid(p):
    r=p['shape'][0][0];return sum(q[0] for q in r)/len(r),sum(q[1] for q in r)/len(r)
dist=lambda a,b:math.hypot((a[0]-b[0])*110850,(a[1]-b[1])*97799)
far=lambda m:('%d m'%(round(m/50)*50 or 50)) if m<950 else '%.1f km'%(m/1000)
NOT=re.compile(r'^(front land|ground|trees|houses|sheds|small|old|open|land|planned|large|fields?|green|farm|scrub|empty|shops|building|worker|car park|yards|primary school site|nursery school|site|school|unfinished|group|wazirabad|hospital site|college site|esic hospital site)\b|cyber|corporate|business|industrial|tech|it park|\b(beside|behind|near|opposite|south of|north of|site|side)\b',re.I)
PL=[]
for s in P:
    for p in P[s]:
        nm=re.sub(r', (Sohna |Pataudi )?Sector [\w-]+.*$|, Palam Vihar.*$','',p['name'])
        nm=re.sub(r'(\bSchool), .*$',r'\1',nm)
        if not p['shape'] or NOT.search(nm) or re.search(r'under|plan|being|land|lapsed|auction|empty',p['st'],re.I):continue
        if re.search(r'\b(school|vidyalaya)$',nm,re.I):PL.append(('School',nm,mid(p),s))
        elif re.search(r'\bhospital$|^Medanta|^Civil Hospital|Healthcare hospital$|^Shalby',nm,re.I):PL.append(('Hospital',nm,mid(p),s))
def near(s):
    c=centre(s);o=[]
    for k,n,lim in(('School',2,4000),('Hospital',1,8000)):
        l=sorted([(dist(c,x[2]),x) for x in PL if x[0]==k],key=lambda x:x[0]);seen=set()
        for d,x in l:
            if d<lim and x[1] not in seen and len(seen)<n:seen.add(x[1]);o.append((k,x[1]+('' if x[3]==s else ', '+x[3]),far(d)))
    d,m=min((dist(c,(x[2],x[3])),x) for x in M['stations']);o.append((m[1]+' station',m[0],far(d)))
    return o
def sat(s):
    r=rings(s);X=lambda q:q[1]*111319.49079;Y=lambda q:math.log(math.tan(math.pi/4+math.radians(q[0])/2))*6378137
    O=[[(q[1],q[0]) for q in a] for a in r];B=[a[0] for k,p in homes(s) if not p.get('within') and not NOSALE.search(p['st']) for a in p['shape']]
    z=O or B or [a[0] for p in P[s] for a in p['shape']]
    xs=[X(q) for a in z for q in a];ys=[Y(q) for a in z for q in a]
    w,h=max(xs)-min(xs),max(ys)-min(ys);w=max(w,h*2,700)*1.12;h=w/2;cx,cy=(max(xs)+min(xs))/2,(max(ys)+min(ys))/2
    u='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=%d,%d,%d,%d&bboxSR=3857&imageSR=3857&size=1040,520&format=jpg&f=image'%(cx-w/2,cy-h/2,cx+w/2,cy+h/2)
    d=lambda L:''.join('M'+'L'.join('%.0f %.0f'%((X(q)-cx+w/2)/w*1040,(cy+h/2-Y(q))/h*520) for q in a)+'Z' for a in L)
    return '<figure class="sat"><img src="'+e(u)+'" width="1040" height="520" alt="Satellite photo of '+e(s)+' with its housing projects outlined"><svg viewBox="0 0 1040 520" aria-hidden="true">'+('<path class="o" d="'+d(O)+'"/>' if O else '')+'<path d="'+d(B)+'"/></svg><figcaption>Blue: housing projects'+('. White: planned sector line' if O else '')+'. Photo &copy; Esri and imagery providers</figcaption></figure>'

CSS='''*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff;color:#18283b;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}a{color:#235ed8}a:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #9dbcff;outline-offset:2px}
.top{position:sticky;top:0;z-index:5;display:flex;gap:10px;justify-content:space-between;align-items:center;padding:10px max(16px,calc(50vw - 560px));background:#fff;border-bottom:1px solid #e1e8f1}.top a{display:grid;place-items:center;min-height:42px;padding:0 15px;border:1px solid #c6d3ea;border-radius:10px;color:#18283b;font-weight:650;font-size:14px;text-decoration:none}
main{max-width:1152px;margin:0 auto;padding:22px 16px 56px}h1{margin:0;font-size:30px;line-height:1.15;letter-spacing:-.5px}h2{margin:30px 0 8px;font-size:19px;letter-spacing:-.2px}p{margin:8px 0}.sub{color:#5b6b86;margin:3px 0 0}.draft{display:inline-block;margin:0 0 10px;padding:3px 10px;border-radius:8px;background:#fff3d1;color:#7a5200;font-size:12.5px;font-weight:650}
.two{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:0 32px}.two>*{min-width:0}.sat{position:relative;margin:18px 0 0;border-radius:14px;overflow:hidden;background:#dfe6dc}.sat img,.sat svg{display:block;width:100%;height:auto;aspect-ratio:2}.sat svg{position:absolute;inset:0}.sat path{fill:rgba(35,94,216,.3);stroke:#9dbcff;stroke-width:2.5;stroke-linejoin:round}.sat .o{fill:none;stroke:#fff;stroke-width:4}.sat figcaption{position:absolute;right:8px;bottom:8px;padding:2px 8px;border-radius:7px;background:rgba(9,18,32,.72);color:#fff;font-size:11.5px}
.r{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid #e8edf4}.r>*{min-width:0}.r>span:first-child{color:#5b6b86}.r>span:last-child{text-align:right;font-weight:600}.pt .r>span:last-child{flex:none}.r small,.n{color:#5b6b86;font-size:13.5px;font-weight:400}.n{margin:8px 0 0}
.pt .r>span:first-child{color:#18283b;font-weight:650}.pt .r small{display:block}.pl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.pl a{display:flex;flex-direction:column;height:100%;padding:12px 14px;border:1px solid #d9e0ea;border-radius:12px;color:inherit;text-decoration:none}.pl a:hover{background:#f5f7fb;border-color:#9db7ea}.pl b{font-size:16px;line-height:1.3}.pl .d{color:#5b6b86;font-size:13.5px}.pl .m{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:space-between;align-items:baseline;margin-top:auto;padding-top:7px}.pl .m strong{font-size:16px;letter-spacing:-.2px}.pl .m .np{font-size:13.5px;color:#5b6b86;font-weight:600;letter-spacing:0}.pl i{font-style:normal;font-size:12px;font-weight:650;padding:2px 9px;border-radius:8px;background:#eaf1ff;color:#1c4bb0}.pl i.w{background:#fff3d1;color:#7a5200}.pl small{color:#5b6b86;font-size:12.5px}.pl .now{color:#1c4bb0;font-weight:650}
ul.g{margin:0;padding:0;list-style:none}ul.g li{padding:9px 0 9px 24px;border-bottom:1px solid #e8edf4;position:relative}ul.g li:before{content:"";position:absolute;left:3px;top:16px;width:9px;height:9px;border-radius:50%;background:#2f8f5b}ul.g.c li:before{background:#d99a1c}
.ch{display:flex;flex-wrap:wrap;gap:8px;margin:0}.ch a{display:grid;place-items:center;min-height:44px;padding:0 14px;border:1px solid #d9e0ea;border-radius:10px;color:#18283b;font-weight:650;font-size:14.5px;text-decoration:none}.ch a:hover{background:#f5f7fb;border-color:#9db7ea}[hidden]{display:none!important}.fi{display:block;margin:16px 0 0;color:#5b6b86;font-size:13.5px}.fi input{display:block;width:100%;max-width:420px;height:46px;margin-top:4px;padding:0 14px;border:1px solid #c6d3ea;border-radius:10px;font:16px system-ui,-apple-system,sans-serif;color:#18283b}
details{margin-top:10px}summary{cursor:pointer;color:#235ed8;font-weight:650;min-height:40px;display:flex;align-items:center}summary::before{content:"+";width:20px}details[open]>summary::before{content:"\\2212"}
.src{margin-top:34px;padding:14px 16px;border-radius:12px;background:#f2f6fe;color:#40516a;font-size:13.5px}.src p{margin:0 0 6px}.src p:last-child{margin:0}.nx{display:flex;justify-content:space-between;gap:12px;margin-top:22px;font-weight:650}
@media(max-width:800px){.two{display:block}h1{font-size:25px}main{padding-top:18px}.pl{grid-template-columns:minmax(0,1fr)}}'''
JS='''(()=>{const q=document.getElementById('q');if(!q)return;const f=()=>{const w=q.value.toLowerCase().trim();let n=0;document.querySelectorAll('section').forEach(s=>{let k=0;s.querySelectorAll('a[data-f]').forEach(a=>{const h=/^\\d+[a-z]?$/.test(w)?new RegExp('sector m?'+w+'(?![0-9])').test(a.dataset.f.split(',')[0]):a.dataset.f.includes(w);a.hidden=!h;k+=h});s.hidden=!k;n+=k});document.getElementById('no').hidden=!!n};q.oninput=f;f()})();
/* the map card's headline follows this week's ads, so show the same figure here: same file, same 7-day rule as the map */
(async()=>{const A=[...document.querySelectorAll('a[data-k]')];if(!A.length)return;let H;try{const r=await fetch('../home_ads.json?d='+new Date().toISOString().slice(0,10));if(!r.ok)return;H=await r.json()}catch(e){return}
const age=d=>Math.floor((Date.now()-Date.parse(d+'T00:00:00+05:30'))/864e5);
for(const a of A){const L=(H[a.dataset.k]||[]).filter(x=>age(x[5])>=0&&age(x[5])<7&&/^https:/.test(x[3]));if(!L.length||!L.every(x=>/Cr$/.test(x[2])))continue;
const v=L.map(x=>parseFloat(x[2].replace(/[^\\d.]/g,''))).filter(x=>x>0);if(!v.length)continue;const lo=Math.min(...v),hi=Math.max(...v),s=document.createElement('small');s.className='now';
s.textContent='Listed now: ₹'+lo.toFixed(2)+(hi>lo?' to '+hi.toFixed(2):'')+' Cr ('+L.length+(L.length===1?' home)':' homes)');a.appendChild(s)}})();
'''
def disp(s):return s+', Manesar' if re.match(r'Sector M\d',s) else s
def page(t,desc,body,top):
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+e(t)+'</title><meta name="description" content="'+e(desc)+'"><link rel="stylesheet" href="guide.css"></head><body><nav class="top" aria-label="Pages">'+top+'</nav><main>'+body+'</main><script src="guide.js" defer></script></body></html>\n'
def card(s,k,p):
    pr=price(p) if '₹' in price(p) else '';w=re.search(r'lapsed|suspend|cancel|passed|ended',p['st'],re.I) or NOSALE.search(p['st']) or re.search(r'stalled|unfinished|not confirmed',p['st'],re.I)
    ty=row(p,'Type')
    return '<li><a href="'+link(s,p)+'" data-k="'+e(p['name']+'|'+s)+'"><b>'+e(p['name'])+'</b><span class="d">'+e(row(p,'Developer'))+'. '+e(ty)+'</span><span class="m">'+('<strong>'+e(pr)+'</strong>' if pr else '<span class="np">No clear price</span>')+'<i'+(' class="w"' if w else '')+'>'+e(p['st'])+'</i></span>'+('<small>'+e(when(p))+'</small>' if when(p) else '')+'</a></li>'
def build(s,prev,nxt):
    c=C[s];n=N[s];H=homes(s);dead=lambda k,p:k=='land' or NOSALE.search(p['st']);isstop=lambda p:bool(STOP.search(p['st'])) or p['id'] in n.get('stop',[]);ok=lambda p:not isstop(p) and not NOREG.search(p['st']);sell=[(k,p) for k,p in H if not dead(k,p) and ok(p)];land=[p for k,p in H if dead(k,p) and not isstop(p)];stop=[p for k,p in H if isstop(p)];noreg=[p for k,p in H if NOREG.search(p['st']) and p not in stop and not dead(k,p)]
    top=sorted([x for x in sell if not x[1].get('within') or price(x[1])],key=lambda x:((n.get('first',[])+[x[1]['id']]).index(x[1]['id']) if x[1]['id'] in n.get('first',[]) else 99,not price(x[1]),bool(x[1].get('within')),-acres(x[1])))
    main,more=top[:6],top[6:]
    # price table
    T='';log=[]
    for key,lab in KINDS:
        l=[]
        for k,p in sell:
            if p['id'] in n.get('nop',[]):continue
            z=parts(k,p);l+=[(p,r) for a,r in z if a==key] or ([(p,None)] if k==key and not z else [])
        if key=='old':l=[(p,rng(price(p))) for p in P[s] if kind(s,p)=='vill' and rng(price(p))]
        q=[(p,r) for p,r in l if r]
        if not l:continue
        if q:
            lo=min(r[0] for p,r in q);hi=max(r[1] for p,r in q);op=all(r[2] and r[0]==r[1] for p,r in q)
            txt=('From ' if op else '')+(cr(lo) if lo==hi else cr(lo)+' to '+cr(hi))
            sub=(str(len(q))+' of '+str(len(l))+' projects with a price') if len(q)<len(l) else str(len(l))+(' project' if len(l)==1 else ' projects')
        else:txt='No clear price';sub=str(len(l))+(' project' if len(l)==1 else ' projects')
        if key=='old':sub=names(s,[p for p,r in l],3)+'. Check the title first'
        if q and not op and any(r[2] for p,r in q):sub+='. Some give only a starting price'
        T+='<div class="r"><span>'+lab+'<small>'+sub+'</small></span><span>'+txt+'</span></div>';log.append((lab,sub,txt))
    com=[p for p in P[s] if kind(s,p)=='com' and price(p)]
    # checks
    ck=[]
    fl=[p for k,p in sell if flagged(p)]
    fx=''.join('<li><a href="'+link(s,p)+'">'+e(p['name'])+'</a>: '+e(p['st'])+(', HRERA date '+e(row(p,'HRERA valid till')) if row(p,'HRERA valid till') else '')+(', HRERA no. '+e(row(p,'HRERA no.')) if re.search('lapsed|passed|suspend',row(p,'HRERA no.'),re.I) else '')+'. '+e(note(p))+'</li>' for p in fl)
    lic=[p for k,p in sell if p not in fl and (re.search(r'\bended\b',row(p,'Licence')) or (dates(row(p,'Licence')) and max(dates(row(p,'Licence')))<TODAY)) and not re.search(r'completion certificate',re.sub(r'part completion','',row(p,'Progress'),flags=re.I),re.I)]
    if lic:ck.append('Licence dates on the card have passed, fully or in part, for '+names(s,lic)+'. Ask for the renewal or the completion certificate.')
    if land:ck.append('Land with no live sale (open, licensed or with an expired licence): '+names(s,land)+'. Do not pay a booking amount until an HRERA number is shown.')
    if any(k=='aff' for k,p in sell):ck.append('Affordable housing flats have resale rules. Check them before any deal.')
    vill=[p for p in P[s] if kind(s,p)=='vill' and re.search('not found',row(p,'Licence'),re.I) and acres(p)>=3 and re.search(r'\b(village|vihar|kunj|nagar|dhani|colony|enclave|houses|basti|abadi)\b',p['name'],re.I) and not re.search(r'warehouse|workshop|yard|worker|shed',p['name'],re.I)]
    if vill:ck.append('No housing licence was found for '+names(s,vill,4)+'. Check the title and registry papers carefully.')
    rd=[r for r in c['roads'] if 'green belt' not in r[1] and 'planned width' not in r[1] and re.search('planned|part|not built|single',r[1],re.I)]
    if rd:ck.append('Roads not fully built yet: '+', '.join(e(r[0][0].lower()+r[0][1:] if re.match(r'(Inside|North|South|East|West|Railway|Old|Main|Two|Road|One|The)\b',r[0]) else r[0])+' '+e(r[1]) for r in rd)+'.')
    uc=[p for k,p in sell if re.search(r'under construction|new launch',p['st'],re.I) and 'transfer permission' in p['note']]
    if uc:ck.append('Resale before possession needs the developer’s transfer permission: '+names(s,uc)+'.')
    nr=near(s);ac=c['acres']
    srcs=sorted(set(x for k,p in sell for x in re.split(' and ',when(p).split(',')[0]) if when(p) and 'not given' not in x and not re.match(r'20|Price seen|\d|(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|late|Broker)',x)))
    W={}
    for a,w,*_ in [x for x in c['roads'] if 'green belt' not in x[1]]:W.setdefault(w,[]).append(a)
    roads=''.join('<div class="r"><span>'+e(w)+'</span><span>'+e(', '.join(re.sub(' side$','',x) if i<len(l)-1 and l[-1].endswith(' side') else x for i,x in enumerate(l)))+'</span></div>' for w,l in sorted(W.items(),key=lambda z:-float((re.findall(r'\d+',z[0])or[0])[0]))[:5])
    b='<span class="draft">Draft for review</span><h1>'+e(disp(s))+('' if re.match('Sohna|Pataudi|Sector M',s) else ', Gurgaon')+'</h1><p class="sub">'+e(c['place'])+'. About '+format(round(ac),',')+' acres, planned as '+e({'Mixed':'mixed use','Homes':'residential'}.get(c['tag'],c['tag'][0].lower()+c['tag'][1:]))+'.</p><div class="two"><div>'+sat(s)+'<p>'+n['intro']+'</p></div><div class="pt"><h2>Homes and asking prices</h2>'+T+'<p class="n">Guide asking prices on our project cards, read '+DAY+'. Not sale prices, and extra charges are not included. “Listed now” on a project is the range of this week’s ads, which can be higher or lower.</p></div></div>'
    b+='<h2>Main projects</h2><ul class="pl">'+''.join(card(s,k,p) for k,p in main)+'</ul>'+('<details><summary>'+str(len(more))+' more</summary><ul class="pl">'+''.join(card(s,k,p) for k,p in more)+'</ul></details>' if more else '')+('<p class="n">Shops and offices: '+names(s,sorted(com,key=lambda p:-acres(p)),3)+'.</p>' if com else '')
    b+='<div class="two"><div><h2>Check before buying</h2><ul class="g c">'+('<li><b>Do not book:</b> '+', '.join(names(s,[p])+' ('+e(p['st'][0].lower()+p['st'][1:] if not re.match('HRERA|NB',p['st']) else p['st'])+')' for p in stop)+'.</li>' if stop else '')+('<li><b>Advertised, but no HRERA number found:</b> '+names(s,noreg)+'. Take no booking money.</li>' if noreg else '')+''.join('<li>'+x+'</li>' for x in n['check'])+'</ul>'+('<details><summary>HRERA date lapsed or passed: '+str(len(fl))+'</summary><ul class="g c">'+fx+'</ul></details>' if fl else '')+('<details><summary>More checks: licences, land and roads</summary><ul class="g c">'+''.join('<li>'+x+'</li>' for x in ck)+'</ul></details>' if ck else '')+'</div><div><h2>What is good</h2><ul class="g">'+''.join('<li>'+x+'</li>' for x in n['good'])+'</ul></div></div>'
    b+='<div class="two"><div><h2>Nearby</h2>'+''.join('<div class="r"><span>'+k+'</span><span>'+e(a)+' <small>'+d+'</small></span></div>' for k,a,d in nr)+'<p class="n">Straight line from the middle of the sector. There may be closer places that are not on our map.</p></div><div><h2>Roads and widths</h2>'+roads+'</div></div>'
    b+='<div class="src"><p><b>Sources.</b> '+e(re.sub(r'\s*Blocks without a project:.*','',c['src']))+' Prices: '+(e(', '.join(srcs)) if srcs else 'our project cards')+', as noted on each project. Metro: OpenStreetMap, 27 Dec 2026.'+(' '+n['src'] if n.get('src') else '')+'</p><p>Ask for the current licence, HRERA page and occupation certificate before you pay.</p></div>'
    b+='<div class="nx"><span>'+('<a href="'+slug(prev)+'.html">&larr; '+e(prev)+'</a>' if prev else '')+'</span><span>'+('<a href="'+slug(nxt)+'.html">'+e(nxt)+' &rarr;</a>' if nxt else '')+'</span></div>'
    open(os.path.join(G,slug(s)+'.html'),'w',encoding='utf-8').write(page(disp(s)+(' Gurgaon' if s.startswith('Sector') and not re.match('Sector M',s) else '')+' guide',c['place'],b,'<a href="./">&larr; All guides</a><a href="../">Open the map</a>'))
    return log,nr,len(top),len(fl)
def rep(n,s):
    """{id} in a note becomes a link to that card, {id:price} its price"""
    by={p['id']:p for p in P[s]}
    def f(m):
        p=by[m.group(1)]
        return e(price(p)) if m.group(2) else names(s,[p])
    g=lambda t:re.sub(r'\{([\w-]+)(:price)?\}',f,t)
    n['intro']=g(n['intro']);n['good']=[g(x) for x in n['good']];n['check']=[g(x) for x in n['check']]
dead0=lambda p:bool(NOSALE.search(p['st']))
BELTS=N.pop('_belts')
def main():
    open(os.path.join(G,'guide.css'),'w').write(CSS)
    open(os.path.join(G,'guide.js'),'w').write(JS)
    order=[s for b in BELTS for s in b[1] if s in N];L='';
    for s in order:rep(N[s],s)
    for i,s in enumerate(order):
        r=build(s,order[i-1] if i else None,order[i+1] if i+1<len(order) else None);print(s,r)
    for name,l in BELTS:
        l=[s for s in l if s in N]
        if l:L+='<section><h2>'+e(name)+'</h2><p class="ch">'+''.join('<a href="'+slug(s)+'.html" data-f="'+e((s+' '+' '.join(p['name'] for k,p in homes(s) if not dead0(p))).lower())+'">'+e(s.replace('Sector ','',1) if s.startswith('Sector M') else s)+'</a>' for s in l)+'</p></section>'
    b='<span class="draft">Draft for review</span><h1>Gurgaon sector guides</h1><p class="sub">'+str(len(order))+' sectors so far. Homes, asking prices, projects and what to check, one page each.</p><label class="fi">Find a sector or project<input id="q" type="search" placeholder="65, Sohna or Trump Towers" autocomplete="off"></label><p class="n" id="no" role="status" hidden>No guide matches. Try a shorter word.</p>'+L+'<div class="src"><p>Built from the project cards on the map, read '+DAY+'. Prices are asking prices.</p></div>'
    open(os.path.join(G,'index.html'),'w',encoding='utf-8').write(page('Gurgaon sector guides','Short guides to Gurgaon sectors',b,'<span><b>Sector guides</b></span><a href="../">Open the map</a>'))
if __name__=='__main__':main()
