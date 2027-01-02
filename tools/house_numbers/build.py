"""Phase tile builder: refine block positions on the plan, find rows, write tiles + rows.json
usage: build.py <phase> <plan.png> <sim.npy> <outdir>"""
import sys; sys.path.insert(0,'.')
from lib import *
import cv2, os, pickle
from shapely.geometry import Polygon
from shapely.strtree import STRtree
ph=int(sys.argv[1]); plan=sys.argv[2]; p=np.load(sys.argv[3]); out=sys.argv[4]; os.makedirs(out,exist_ok=True)
org=np.load(f'org{ph}.npy') if os.path.exists(f'org{ph}.npy') else np.load('org.npy'); k=1/math.cos(math.radians(28.47))
def tf(X):
    s,th,tx,ty=p[:4]; c,s_=math.cos(th),math.sin(th)
    return np.stack([s*(c*X[:,0]-s_*X[:,1])+tx, -s*(s_*X[:,0]+c*X[:,1])+ty],1)
d=load(ph)
im=cv2.imread(plan); g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
dt=np.minimum(cv2.distanceTransform((g>=140).astype(np.uint8),cv2.DIST_L2,3),20).astype(np.float32)
H,W=g.shape
polys=[];idx=[]
for i,f in enumerate(d):
    r=ring(f['g'])
    if r is None: continue
    q=tf(merc(r)/k-org); polys.append(q); idx.append(i)
sh=[Polygon(q).buffer(0) for q in polys]
tree=STRtree([s.buffer(1.8) for s in sh])
# adjacency
adj=collections.defaultdict(set)
for a,s in enumerate(sh):
    for b in tree.query(s.buffer(1.8)):
        if b!=a and s.buffer(1.8).intersects(sh[b].buffer(1.8)):
            inter=s.buffer(1.8).intersection(sh[b].buffer(1.8))
            if inter.area>60: adj[a].add(int(b))
# blocks = connected components
comp=[-1]*len(sh);nc=0
for a in range(len(sh)):
    if comp[a]>=0: continue
    st=[a];comp[a]=nc
    while st:
        u=st.pop()
        for v in adj[u]:
            if comp[v]<0: comp[v]=nc;st.append(v)
    nc+=1
# refine each block by translation
def edgepts(q):
    P=[]
    for a,b in zip(q[:-1],q[1:]):
        n=max(1,int(np.linalg.norm(b-a)/2))
        for t in np.linspace(0,1,n,endpoint=False): P.append(a+(b-a)*t)
    return np.array(P)
shift={}
for c in range(nc):
    mem=[a for a in range(len(sh)) if comp[a]==c]
    P=np.concatenate([edgepts(polys[a]) for a in mem])
    best=(1e9,0,0)
    R=22
    for dx in range(-R,R+1,2):
        for dy in range(-R,R+1,2):
            x=np.clip((P[:,0]+dx).round().astype(int),0,W-1); y=np.clip((P[:,1]+dy).round().astype(int),0,H-1)
            v=dt[y,x].mean()+0.0015*(dx*dx+dy*dy)
            if v<best[0]: best=(v,dx,dy)
    shift[c]=(best[1],best[2],best[0],len(mem))
    for a in mem: polys[a]=polys[a]+np.array([best[1],best[2]])
sh=[Polygon(q).buffer(0) for q in polys]
# rows: neighbours whose centroid offset is along the frontage (short) axis
def axes(q):
    (cx,cy),(w,h),ang=cv2.minAreaRect(q.astype(np.float32))
    a=math.radians(ang); u=np.array([math.cos(a),math.sin(a)]); v=np.array([-u[1],u[0]])
    return (u,v,w,h) if w<=h else (v,u,h,w)   # first = frontage dir (short side)
cen=[np.array(s.centroid.coords[0]) for s in sh]; ax=[axes(q) for q in polys]
radj=collections.defaultdict(set)
for a in range(len(sh)):
    fa,da,wa,ha=ax[a]
    for b in adj[a]:
        v=cen[b]-cen[a]; 
        al=abs(v@fa); ac=abs(v@da)
        if al>0.45*wa and ac<0.45*ha and al<2.2*max(wa,ax[b][2]): radj[a].add(b)
for a in list(radj):
    for b in list(radj[a]):
        if a not in radj[b]: radj[a].discard(b)
row=[-1]*len(sh); rows=[]
for a in range(len(sh)):
    if row[a]>=0: continue
    mem=[a];row[a]=len(rows);st=[a]
    while st:
        u=st.pop()
        for v in radj[u]:
            if row[v]<0: row[v]=len(rows);mem.append(v);st.append(v)
    # order along principal direction
    C=np.array([cen[m] for m in mem])
    if len(mem)>1:
        u_,s_,vt=np.linalg.svd(C-C.mean(0)); dirn=vt[0]
        if abs(dirn[0])>=abs(dirn[1]):
            if dirn[0]<0: dirn=-dirn
        elif dirn[1]<0: dirn=-dirn
        mem=[m for _,m in sorted(zip((C-C.mean(0))@dirn,mem))]
    rows.append(mem)
def need(a):
    pp=d[idx[a]]['p']; return not pp.get('str') or not (pp.get('hn2') or pp.get('n'))
pickle.dump(dict(polys=polys,idx=idx,comp=comp,rows=rows,shift=shift,cen=cen),open(f'{out}/geom.pkl','wb'))
print('plots',len(sh),'blocks',nc,'rows',len(rows),'rows needing work',sum(any(need(a) for a in r) for r in rows),'plots in them',sum(len(r) for r in rows if any(need(a) for a in r)))
print('row len hist',sorted(collections.Counter(len(r) for r in rows).items()))
big=[(c,v) for c,v in shift.items() if abs(v[0])+abs(v[1])>14]; print('big shifts',len(big),big[:20])
