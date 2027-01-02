"""build2.py <phase> <plan.png> <dir_with_pre.pkl+geom.pkl> <newdir>: take pre-registered polygons, refine each block ±14px, keep the same rows"""
import sys; sys.path.insert(0,'.')
from lib import *
import cv2, os, pickle
ph=int(sys.argv[1]); plan=sys.argv[2]; src=sys.argv[3]; out=sys.argv[4]; os.makedirs(out,exist_ok=True)
G=pickle.load(open(f'{src}/geom.pkl','rb')); P=pickle.load(open(f'{src}/pre.pkl','rb'))
assert P['idx']==G['idx']
g=cv2.imread(plan,0); H,W=g.shape
dt=np.minimum(cv2.distanceTransform((g>=140).astype(np.uint8),cv2.DIST_L2,3),12).astype(np.float32)
polys=[q.copy() for q in P['pre']]; comp=G['comp']
def edgepts(q):
    Q=[]
    for a,b in zip(q[:-1],q[1:]):
        n=max(1,int(np.linalg.norm(b-a)/2))
        for t in np.linspace(0,1,n,endpoint=False): Q.append(a+(b-a)*t)
    return np.array(Q)
big=0
for c in set(comp):
    mem=[a for a in range(len(polys)) if comp[a]==c]
    Q=np.concatenate([edgepts(polys[a]) for a in mem]); best=(1e9,0,0); R=14
    for dx in range(-R,R+1,2):
        for dy in range(-R,R+1,2):
            x=np.clip((Q[:,0]+dx).round().astype(int),0,W-1); y=np.clip((Q[:,1]+dy).round().astype(int),0,H-1)
            v=dt[y,x].mean()+0.003*(dx*dx+dy*dy)
            if v<best[0]: best=(v,dx,dy)
    if abs(best[1])+abs(best[2])>=12: big+=1
    for a in mem: polys[a]=polys[a]+np.array([best[1],best[2]])
G['polys']=polys; G['cen']=[q[:-1].mean(0) for q in polys]
pickle.dump(G,open(f'{out}/geom.pkl','wb')); print('blocks',len(set(comp)),'with shift>=12px',big)
