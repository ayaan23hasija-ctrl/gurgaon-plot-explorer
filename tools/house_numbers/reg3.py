"""reg3.py <phase> <plan.png> <sim.npy> <outdir>: affine refit by chamfer, then cluster shifts (±45), smooth, save pre.pkl"""
import sys; sys.path.insert(0,'.')
from lib import *
import cv2, os, pickle
from scipy.optimize import minimize
from scipy.cluster.vq import kmeans2
from scipy.interpolate import RBFInterpolator
ph=int(sys.argv[1]); plan=sys.argv[2]; p=np.load(sys.argv[3]); out=sys.argv[4]
org=np.load(f'org{ph}.npy') if os.path.exists(f'org{ph}.npy') else np.load('org.npy'); k=1/math.cos(math.radians(28.47))
def tf(X):
    s,th,tx,ty=p[:4]; c,s_=math.cos(th),math.sin(th)
    return np.stack([s*(c*X[:,0]-s_*X[:,1])+tx, -s*(s_*X[:,0]+c*X[:,1])+ty],1)
d=load(ph); g=cv2.imread(plan,0); H,W=g.shape
free=(g>=140).astype(np.uint8)
dtL=np.minimum(cv2.distanceTransform(free,cv2.DIST_L2,3),40).astype(np.float32)
dt=np.minimum(dtL,12)
polys=[];idx=[]
for i,f in enumerate(d):
    r=ring(f['g'])
    if r is None: continue
    polys.append(tf(merc(r)/k-org)); idx.append(i)
def edgepts(q):
    P=[]
    for a,b in zip(q[:-1],q[1:]):
        n=max(1,int(np.linalg.norm(b-a)/2))
        for t in np.linspace(0,1,n,endpoint=False): P.append(a+(b-a)*t)
    return np.array(P)
E_=[edgepts(q) for q in polys]; P=np.concatenate(E_); c0=P.mean(0)
def samp(D,X):
    x=np.clip(X[:,0].round().astype(int),0,W-1); y=np.clip(X[:,1].round().astype(int),0,H-1); return D[y,x].mean()
def aff(a,X): 
    M=np.array([[1+a[0],a[1]],[a[2],1+a[3]]]); return (X-c0)@M.T+c0+a[4:6]
a=np.zeros(6); a[1]=-0.0213  # from cluster trend: dx = -0.0213*y
Ps=P[::5]
for D in (dtL,dt):
    r=minimize(lambda a:samp(D,aff(a,Ps)),a,method='Powell',options=dict(xtol=1e-5,ftol=1e-6)); a=r.x; print(a.round(4),r.fun)
polys=[aff(a,q) for q in polys]; E_=[aff(a,e) for e in E_]
cen=np.array([q[:-1].mean(0) for q in polys])
K=max(8,len(polys)//120); cc,lab=kmeans2(cen,K,minit='++',seed=1)
sh=np.zeros((K,2))
for c in range(K):
    mem=np.where(lab==c)[0]; Pc=np.concatenate([E_[m] for m in mem]); R=45
    res=sorted((samp(dt,Pc[::2]+[dx,dy])+0.0004*(dx*dx+dy*dy),dx,dy) for dx in range(-R,R+1,3) for dy in range(-R,R+1,3)); b=res[0]
    best=min((samp(dt,Pc+[b[1]+ex,b[2]+ey]),b[1]+ex,b[2]+ey) for ex in range(-3,4) for ey in range(-3,4))
    ru=next(r for r in res if abs(r[1]-b[1])+abs(r[2]-b[2])>12)
    sh[c]=best[1:]; print(c,len(mem),'best %.2f at (%d,%d)'%best,'runner-up %.2f'%ru[0],ru[1:],'zero %.2f'%samp(dt,Pc))
cm=np.array([cen[lab==c].mean(0) for c in range(K)])
S=RBFInterpolator(cm,sh,kernel='linear')(cen)
pre=[q+S[i] for i,q in enumerate(polys)]
pickle.dump(dict(pre=pre,idx=idx,lab=lab,sh=sh,aff=a),open(f'{out}/pre.pkl','wb'))
