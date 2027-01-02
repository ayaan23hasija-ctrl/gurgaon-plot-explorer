import sys; sys.path.insert(0,'.')
from lib import *
import cv2, numpy as np
from scipy.optimize import minimize
d=load(1)
im=cv2.imread('../plans/p1off_rot.png',0)
dark=(im<140).astype(np.uint8)
dt=cv2.distanceTransform(1-dark,cv2.DIST_L2,3)
dt=np.minimum(dt,25).astype(np.float32)
# sample points along plot edges (mercator, local metres)
lat0=28.47; k=1/math.cos(math.radians(lat0))
P=[]
for f in d:
    rr=ring(f["g"])
    if rr is None: continue
    r=merc(rr)/k
    for a,b in zip(r[:-1],r[1:]):
        n=max(1,int(np.linalg.norm(b-a)/3))
        for t in np.linspace(0,1,n,endpoint=False): P.append(a+(b-a)*t)
P=np.array(P); org=merc(np.array([77.0940414,28.4661104]))/k
P=P-org; print(len(P))
H,W=dt.shape
def tf(p,X):
    s,th,tx,ty=p[:4]; c,s_=math.cos(th),math.sin(th)
    x=s*(c*X[:,0]-s_*X[:,1])+tx; y=-s*(s_*X[:,0]+c*X[:,1])+ty
    return x,y
def cost(p,X=P):
    x,y=tf(p,X); xi=np.clip(x.round().astype(int),0,W-1); yi=np.clip(y.round().astype(int),0,H-1)
    return float(dt[yi,xi].mean())
best=None
sub=P[::7]
for th in np.radians(np.arange(3,12,0.5)):
  for s in np.arange(2.6,3.0,0.04):
    # translation search
    for tx in range(3723-60,3723+61,15):
      for ty in range(4573-60,4573+61,15):
        c=cost((s,th,tx,ty),sub)
        if best is None or c<best[0]: best=(c,(s,th,tx,ty))
print(best)
r=minimize(cost,best[1],method='Nelder-Mead',options=dict(xatol=1e-4,fatol=1e-4,maxiter=4000)); print(r.x,r.fun)
np.save('sim1.npy',r.x); np.save('org.npy',org)
