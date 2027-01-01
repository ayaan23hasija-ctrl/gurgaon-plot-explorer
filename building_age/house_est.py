"""2 Jan 2027: floors and build year for every plot, for the estimated price on the house card.
Reads building_age (Google Open Buildings 2.5D 2016-2023 heights, DLR settlement years) and the Dec 2011 / Sep 2017 photo checks stored on the plots.
Writes house_est/<i>_<j>.json (0.02 degree squares): [lat5, lng5, floors, year, kind, road width in front m (0 = not known), direction the plot faces in degrees (0 = not known, 360 = north)]
kind: 1 measured here, 2 taken from neighbouring houses, 3 no house seen in 2023, 4 no house in the Sep 2017 photo and nothing newer to go by, 5 tall house that replaced or joined an older one"""
import json,glob,os,math,collections,shutil
import numpy as np
from scipy.spatial import cKDTree
S=np.array([110850,97799]);R=[]
for f in ['building_age/public/history.json']+sorted(glob.glob('building_age/city/group-*.json')):
    for r in json.load(open(f))['records']:
        try:la,ln=map(float,r['id'].rsplit('|',1)[1].split(','));R.append((la,ln,r))
        except ValueError:pass
T=cKDTree(np.array([(r[0],r[1]) for r in R])*S)
m=json.load(open('building_age/public/wsf_ggn.json'));W=open('building_age/public/wsf_ggn.bin','rb').read()
def wsf(la,ln):
    c=int((ln-m['x0'])/m['cs']);r=m['h']-1-int((la-m['y0'])/m['cs'])
    if 0<=c<m['w'] and 0<=r<m['h']:
        v=W[r*m['w']+c];return m['base']+v if v else None
P={}
def add(ring,b14=None,b19=None):
    xs=[c[0] for c in ring];ys=[c[1] for c in ring];la=(min(ys)+max(ys))/2;ln=(min(xs)+max(xs))/2
    k=(round(la,5),round(ln,5));o=P.get(k);P[k]=(b14 if b14 is not None else o and o[0],b19 if b19 is not None else o and o[1])
def feats(f):
    try:j=json.load(open(f))
    except Exception:return
    for q in (j if isinstance(j,list) else j.get('features',[])):
        g=q.get('g') or q.get('geometry');p=q.get('p') or q.get('properties') or {}
        if str(p.get('L') or p.get('layer') or 'plots').lower()!='plots' or not g:continue
        try:ring=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
        except Exception:continue
        if len(ring)>3:add(ring,p.get('b14'),p.get('b19'))
done=set()
for a in json.load(open('index.json')):
    if 'auto houses' in a['name'] or a.get('hidden') and not a['slug'].startswith(('sector_','hsvp')):continue
    for f in(a['slug']+'.json','areas/'+a['slug']+'.json'):
        if os.path.exists(f) and f not in done:done.add(f);feats(f);break
for f in sorted(glob.glob('gpt_*.json'))+sorted(glob.glob('areas/gpt_*.json')):
    if 'manifest' not in f:feats(f)
for f in glob.glob('plots_*.json'):
    for r in json.load(open(f)):
        try:add([(c[1],c[0]) for c in r[4]])
        except Exception:pass
K=list(P);XY=np.array(K)*S;D,I=T.query(XY)
cov=lambda r:r['annual'][7]
out=[None]*len(K);meas=[]
fl=lambda h:1 if h<4.6 else 2 if h<8 else 3 if h<12 else 4
for n,k in enumerate(K):
    b14,b19=P[k];r=R[I[n]][2] if D[n]<4 else None;h=r and r['height'];st=r and r['status']
    early=b14 is not None and b14>=.85;late=b19 is not None and b19>=.85;no14=b14 is not None and b14<=.15;no19=b19 is not None and b19<=.15
    c=cov(r) if r else None
    house=st in('old','new') or early or late or (c is not None and c>=.5)
    if st=='vacant' and not early and not late:out[n]=(0,0,3);continue
    if st=='vacant':house=True;h=None
    if not house:
        out[n]=(0,0,4) if no14 and no19 or c is not None and c<.25 else None;continue
    w=wsf(*k);y=None
    if st=='new' and r['end']:y=round((r['start']+r['end'])/2)
    elif late and no14 or st=='old' and no14:y=2014
    elif w:y=max(1985,w)
    elif st=='old':y=2010
    kind=1
    if h and h>=12 and st!='new':
        # four-storey houses are recent: the 1980s/90s date is that of the first house on the spot
        y=max(y or 0,2018 if r['change'] else 2012);kind=5
    if h and y:out[n]=(fl(h),y,kind);meas.append(n)
    else:out[n]=('?',y,2)
MT=cKDTree(XY[meas]);na=0
for n in range(len(K)):
    o=out[n]
    if o and o[0]!='?':continue
    near=[meas[j] for j in MT.query_ball_point(XY[n],90)]
    if len(near)<4:
        d,j=MT.query(XY[n],k=8);near=[meas[q] for q,dd in zip(j,d) if dd<250]
    if len(near)<3:out[n]=None;na+=1;continue
    f=int(np.median([out[q][0] for q in near]));y=o[1] if o and o[1] else int(np.median([out[q][1] for q in near]))
    out[n]=(f,y,2)
import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import plot_position
POS,REF=plot_position.table();print('usual road width by area',REF)
shutil.rmtree('house_est',ignore_errors=True);os.makedirs('house_est');B=collections.defaultdict(list)
for k,o in zip(K,out):
    if o:B[(math.floor(k[0]/.02+1e-9),math.floor(k[1]/.02+1e-9))].append([round(k[0]*1e5),round(k[1]*1e5),*o,*POS.get(k,(0,0))])
for (i,j),v in B.items():json.dump(sorted(v),open(f'house_est/{i}_{j}.json','w'),separators=(',',':'))
print(len(K),'plots; not known',na,collections.Counter(o[2] if o else None for o in out),collections.Counter(o[0] for o in out if o and o[2]!=3));print(len(B),'files',sum(os.path.getsize(f) for f in glob.glob('house_est/*'))//1024,'KB, largest',max(os.path.getsize(f) for f in glob.glob('house_est/*'))//1024)
