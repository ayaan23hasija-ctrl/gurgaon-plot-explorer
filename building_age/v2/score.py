"""Before and after on the certificate houses. usage: score.py <est folder> tune|test
Old answer = house_est/ as published, looked up at the plot's place today, else where it stood before it was moved (same 5 m rule as the site)."""
import json,sys,math,collections,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..');E,which=sys.argv[1:3]
T=[t for t in json.load(open(H+'/truth.json')) if t['set']==which];C={}
def old(la,ln):
    b=None
    for i in {math.floor((la+d)/.02+1e-9) for d in(-5e-5,5e-5)}:
        for j in {math.floor((ln+d)/.02+1e-9) for d in(-5e-5,5e-5)}:
            f=f'{R}/house_est/{i}_{j}.json'
            if f not in C:C[f]=json.load(open(f)) if os.path.exists(f) else []
            for x in C[f]:
                d=math.hypot((x[0]/1e5-la)*110850,(x[1]/1e5-ln)*97799)
                if d<5 and (b is None or d<b[0]):b=(d,x)
    return b and b[1]
N={a:{(o['lat'],o['lng']):o for o in json.load(open(f'{E}/{a}.json'))} for a in {t['area'] for t in T}};rows=[]
for t in T:
    o=old(t['lat'],t['lng']) or old(t['olat'],t['olng']);n=N[t['area']][(t['lat'],t['lng'])];y=int(t['date'][:4])
    rows.append(dict(t,paper=y,old=[o[2],o[3],o[4]] if o else None,new=[n['floors'],n['year'],n['conf'],n['span'],n['why']]))
gr=collections.Counter(r['cert'] for r in rows)
def line(nm,rs,w):
    s=sum(w(r) for r in rs);o=[nm,len(rs)]
    for k in('old','new'):
        f=lambda g:round(100*sum(w(r) for r in rs if r[k] and g(r,r[k]))/s)
        o.append((k,'answers',f(lambda r,v:bool(v[0])),'exact',f(lambda r,v:v[0]==r['floors']),'within1',f(lambda r,v:bool(v[0]) and abs(v[0]-r['floors'])<=1),'y3',f(lambda r,v:bool(v[0] and v[1]) and abs(v[1]-r['paper'])<=3),'y5',f(lambda r,v:bool(v[0] and v[1]) and abs(v[1]-r['paper'])<=5)))
    print(*o,sep='\n   ')
one=lambda r:1
line('every house',rows,one);line('each paper once',rows,lambda r:1/gr[r['cert']]);line('only houses the old method answered',[r for r in rows if r['old'] and r['old'][0]],one)
for fl in(3,4):line(f'{fl}-floor houses',[r for r in rows if r['floors']==fl],one)
for a in sorted(N):line(a,[r for r in rows if r['area']==a],one)
json.dump(rows,open(f'{E}/rows_{which}.json','w'))
