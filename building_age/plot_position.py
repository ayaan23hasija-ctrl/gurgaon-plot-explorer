"""2 Jan 2027: road width in front and facing of every plot, for the estimated price on the house card.
Recorded values win. Otherwise the gap to the plot, park or site across the road is measured, and kept only if the neighbours in the same row agree.
A recorded width that differs from the measured one by more than 4 m is left out. Used by house_est.py."""
import json,os,glob,math,collections,sys
import numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
os.chdir('/home/claude/gurgaon-plot-explorer')
KX,KY=97799,110850;X0,Y0=76.6,28.1
P=[];PARK=[];OBS=[];seen=set()
def ringof(g):
    return g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
def xy(r):return [((c[0]-X0)*KX,(c[1]-Y0)*KY) for c in r]
def g1(d,*k):
    for x in k:
        if d.get(x) not in(None,''):return d[x]
def feats(f,name):
    try:j=json.load(open(f))
    except Exception:return
    for q in (j if isinstance(j,list) else j.get('features',[])):
        g=q.get('g') or q.get('geometry');p=q.get('p') or q.get('properties') or {}
        if not g or g['type'] not in('Polygon','MultiPolygon'):continue
        L=str(p.get('L') or p.get('layer') or 'plots').lower()
        try:r=ringof(g);po=Polygon(xy(r));po=po if po.is_valid else po.buffer(0)
        except Exception:continue
        if po.is_empty or po.geom_type!='Polygon':continue
        if L=='sites':
            c=str(g1(p,'category','site_type','kind','cat') or '').lower()+' '+str(g1(p,'name','label','nm') or '').lower()
            if any(k in c for k in('park','green','open space','play')) and 'car park' not in c and 'parking' not in c:PARK.append(po)
            else:OBS.append(po)
        elif L=='plots':
            ys=[c[1] for c in r];xs=[c[0] for c in r];la=(min(ys)+max(ys))/2;ln=(min(xs)+max(xs))/2;k=(round(la,5),round(ln,5))
            T=str(g1(p,'plot_type','standard_type','t') or '').lower()
            if any(z in T for z in('park','green belt','open space','playground')):PARK.append(po);continue
            if k in seen or not 15<po.area<4000:continue
            seen.add(k);P.append(dict(k=k,g=po,a=name,w=g1(p,'front_road_width_m','w'),f=g1(p,'facing','f'),c=p.get('corner_plot') in(True,'yes') or p.get('c') in(1,True),pk=p.get('park_facing') in(True,'yes') or p.get('pk') in(1,True),red=p.get('r')==1))
X=json.load(open('index.json'));done=set()
for a in X:
    if 'auto houses' in a['name'] or a.get('hidden') and not a.get('extra'):continue
    for f in('areas/'+a['slug']+'.json',a['slug']+'.json'):
        if os.path.exists(f) and f not in done:done.add(f);feats(f,a['name']);break
for f in sorted(glob.glob('areas/gpt_*.json')):
    if f not in done:feats(f,f[10:-5])
S=json.load(open('sector_projects.json'))
for s,L in S.items():
    for p in L:
        t=(p['name']+' '+' '.join(str(r[1]) for r in p['rows'][:4])+' '+str(p.get('c'))).lower()
        if any(k in t for k in('park ','green belt','public park','garden')) and any(k in (p.get('st','')+' '+' '.join(r[1] for r in p['rows'] if r[0]=='Type')).lower() for k in('park','green','garden')) and not any(k in t for k in('apartment','bhk','floor','plot','villa','shop','office')):
            for q in p.get('shape')or[]:
                try:
                    po=Polygon(xy([(c[1],c[0]) for c in q[0]])).buffer(0)
                    if po.geom_type=='Polygon' and not po.is_empty:PARK.append(po)
                except Exception:pass
print(len(P),'plots',len(PARK),'parks',len(OBS),'other sites',file=sys.stderr)
G=[p['g'] for p in P];T=STRtree(G);TP=STRtree(PARK);TO=STRtree(OBS)
def ray(x,y,nx,ny,tree,geo,skip,mx=70):
    l=LineString([(x,y),(x+nx*mx,y+ny*mx)]);best=None;bi=None
    for i in tree.query(l):
        if i==skip:continue
        q=l.intersection(geo[i])
        if q.is_empty:continue
        d=Point(x,y).distance(q)
        if best is None or d<best:best=d;bi=i
    return best,bi
def one(n):
    g=G[n].minimum_rotated_rectangle
    if g.geom_type!='Polygon' or G[n].area/g.area<.8:return None
    c=list(g.exterior.coords)[:4];cx,cy=g.centroid.x,g.centroid.y;E=[]
    for i in range(4):
        a,b=c[i],c[(i+1)%4];L=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=(b[1]-a[1])/L,-(b[0]-a[0])/L;mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2
        if nx*(mx-cx)+ny*(my-cy)<0:nx,ny=-nx,-ny
        ds=[];ps=[]
        for t in(.25,.5,.75):
            x=a[0]+(b[0]-a[0])*t-nx*.6;y=a[1]+(b[1]-a[1])*t-ny*.6
            d,_=ray(x,y,nx,ny,T,G,n);o,_=ray(x,y,nx,ny,TO,OBS,-1);k,ki=ray(x,y,nx,ny,TP,PARK,-1)
            dd=min([z for z in(d,o,k) if z is not None],default=None);ds.append(None if dd is None else dd-.6);ps.append(ki if k is not None and (d is None or k<d) and (o is None or k<o) and k<40 else None)
        v=[z for z in ds if z is not None];md=sorted(v)[len(v)//2] if len(v)>=2 else None
        op=all(z is None or z>4.5 for z in ds)
        pk=[z for z in ps if z is not None];E.append(dict(L=L,open=op,w=md,b=(math.degrees(math.atan2(nx,ny))+360)%360,park=max(pk,key=pk.count) if len(pk)>=2 else None))
    O=[e for e in E if e['open']]
    if not O:return None
    fr=min(O,key=lambda e:e['L']);i=E.index(fr)
    adj=[E[(i+1)%4],E[(i+3)%4]];cor=any(e['open'] for e in adj)
    return dict(w=fr['w'],b=fr['b'],corner=cor,park=fr['park'],nopen=len(O))
R=[one(n) for n in range(len(P))]
D8=['N','NE','E','SE','S','SW','W','NW'];NM={'north':0,'northeast':1,'east':2,'southeast':3,'south':4,'southwest':5,'west':6,'northwest':7}|{d.lower():i for i,d in enumerate(D8)}

def table():
    from scipy.spatial import cKDTree
    XY=np.array([(p['k'][0]*KY,p['k'][1]*KX) for p in P]);nb=cKDTree(XY).query_ball_point(XY,45);out={};ref=collections.defaultdict(list)
    ok=[bool(r and r['w'] and 4.5<=r['w']<=32 and r['nopen']<=2) for r in R]
    for i,(p,r) in enumerate(zip(P,R)):
        w=b=None
        if r:
            v=np.array([math.cos(math.radians(r['b'])),math.sin(math.radians(r['b']))]);df=lambda j:abs((R[j]['b']-r['b']+540)%360-180)
            s=[j for j in nb[i] if j!=i and R[j] and df(j)<12];o=[j for j in nb[i] if j!=i and R[j] and df(j)>=12 and abs((XY[j]-XY[i])@v)<12]
            if len(s)>=3 and len(o)<=1:b=round(r['b'])%360
            if ok[i]:
                a=[j for j in s if ok[j] and abs(R[j]['w']-r['w'])<=1.6]
                if len(a)>=3 and len(a)>=.6*sum(1 for j in s if R[j]['w']):w=float(np.median([R[j]['w'] for j in a]+[r['w']]))
        try:rec=float(p['w']) if p['w'] else None
        except ValueError:rec=None
        u=rec if rec and (w is None or abs(rec-w)<=4) else w if not rec else None
        if u:ref[p['a']].append(u)
        out[p['k']]=(round(u) if u else 0,0 if b is None else b or 360)
    return out,{a:round(float(np.median(v))) for a,v in ref.items() if len(v)>=40}
