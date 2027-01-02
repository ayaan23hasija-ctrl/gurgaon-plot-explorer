"""Plot by plot numbers from the dated photos: how each plot looks at each date (for 'is there a house') and how much it changed between dates.
Photos are first slid onto the newest one in blocks, because they are up to a few metres apart."""
import sys,os,json,glob,re,math,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from rebuild_box import BOX
from wayback import tile
Z=18;N=24
def grad(g):
    g=cv2.GaussianBlur(g.astype('f4'),(0,0),1);return cv2.magnitude(cv2.Sobel(g,cv2.CV_32F,1,0),cv2.Sobel(g,cv2.CV_32F,0,1))
def register(ref,g,bs=384,step=192,mx=16):
    A,B=grad(ref),grad(g);H,W=ref.shape;ny=max(1,(H-bs)//step+1);nx=max(1,(W-bs)//step+1);D=np.zeros((ny,nx,2),'f4');Q=np.zeros((ny,nx),'f4');win=cv2.createHanningWindow((bs,bs),cv2.CV_32F)
    for i in range(ny):
        for j in range(nx):
            a=A[i*step:i*step+bs,j*step:j*step+bs];b=B[i*step:i*step+bs,j*step:j*step+bs]
            (dx,dy),q=cv2.phaseCorrelate(a-a.mean(),b-b.mean(),win);D[i,j]=(dx,dy) if abs(dx)<mx and abs(dy)<mx else (np.nan,np.nan);Q[i,j]=q
    m=np.nanmedian(D.reshape(-1,2),0) if np.isfinite(D).any() else np.zeros(2,'f4');bad=~np.isfinite(D[...,0])|(np.abs(D-m).max(-1)>7)|(Q<.04);D[bad]=m
    D=np.dstack([cv2.medianBlur(np.ascontiguousarray(D[...,k]),3) if min(ny,nx)>=3 else D[...,k] for k in(0,1)])
    gy=(np.arange(H)-bs/2)/step;gx=(np.arange(W)-bs/2)/step;X,Y=np.meshgrid(np.clip(gx,0,nx-1),np.clip(gy,0,ny-1))
    F=[cv2.remap(D[...,k],X.astype('f4'),Y.astype('f4'),cv2.INTER_LINEAR) for k in(0,1)]
    return F,m,float(bad.mean())
def main(ph,read,out,areas):
    os.makedirs(out,exist_ok=True)
    for a in areas or BOX:
        fs=sorted(glob.glob(f'{ph}/{a}_*.jpg'));dates=[re.search(r'(\d{4}-\d\d-\d\d)',f).group(1) for f in fs];I=[cv2.imread(f) for f in fs]
        ref=cv2.cvtColor(I[-1],cv2.COLOR_BGR2GRAY);H,W=ref.shape;XX,YY=np.meshgrid(np.arange(W,dtype='f4'),np.arange(H,dtype='f4'));R=[]
        R=[I[-1]];prev=ref
        for d,im in list(zip(dates,I))[-2::-1]:       # newest to oldest, each slid onto the next newer one
            F,m,bad=register(prev,cv2.cvtColor(im,cv2.COLOR_BGR2GRAY));print(a,d,'slid px',m.round(1),'weak blocks',round(bad,2),flush=True)
            R.insert(0,cv2.remap(im,XX+F[0],YY+F[1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE));prev=cv2.cvtColor(R[0],cv2.COLOR_BGR2GRAY)
        b=BOX[a];x0,y0=tile(b[3],b[0],Z);P=json.load(open(f'{read}/{a}.json'));C=np.zeros((len(P),len(R),N,N,3),'u1')
        for n,p in enumerate(P):
            r=np.array([tile(la,ln,Z) for ln,la in p['ring']])*256-np.array([x0*256,y0*256]);q=cv2.boxPoints(cv2.minAreaRect(r.astype('f4')))
            c=q.mean(0);e0=np.linalg.norm(q[1]-q[0]);e1=np.linalg.norm(q[2]-q[1])
            if e0>e1:q=np.roll(q,-1,0)          # short side first
            k=1-2/.53/max(4,min(e0,e1))*.5*1.0;q=c+(q-c)*max(.55,k)
            M=cv2.getPerspectiveTransform(q.astype('f4'),np.array([[0,0],[N-1,0],[N-1,N-1],[0,N-1]],'f4'))
            for t,im in enumerate(R):C[n,t]=cv2.warpPerspective(im,M,(N,N),flags=cv2.INTER_AREA)
        st=[(im.reshape(-1,3).mean(0),im.reshape(-1,3).std(0)) for im in R]
        np.savez_compressed(f'{out}/{a}.npz',c=C,dates=dates,mean=[s[0] for s in st],std=[s[1] for s in st])
        for d,im in zip(dates,R):cv2.imwrite(f'{out}/{a}_{d}.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,90])
        print(a,C.shape,flush=True)
if __name__=='__main__':main(*sys.argv[1:4],sys.argv[4:])
