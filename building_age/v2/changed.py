"""Rebuilds with no empty photo in between: does the plot look like one house before some date and a different house after it?
Similarity of every pair of dates (edges and light/dark pattern, allowing a small slide), then the best split into 'before' and 'after'."""
import numpy as np,cv2
def maps(C):
    g=C.astype('f4')@np.array([.114,.587,.299],'f4');o=[]
    for i in range(g.shape[0]):
        im=cv2.GaussianBlur(g[i],(0,0),.8);gx=cv2.Sobel(im,cv2.CV_32F,1,0);gy=cv2.Sobel(im,cv2.CV_32F,0,1);m=np.hypot(gx,gy)+1e-3;q=np.sqrt(m)
        o.append(np.stack([(im-im.mean())/(im.std()+1e-3),gx/m*q/q.mean(),gy/m*q/q.mean()]))
    return np.stack(o)
def sim(A,B,s=3):
    """best normalised match of the middle of A inside B over shifts up to s pixels"""
    best=-1;a=A[:,s:-s,s:-s];a=a-a.mean((1,2),keepdims=True);na=np.sqrt((a*a).sum());N=A.shape[1]
    for dy in range(-s,s+1):
        for dx in range(-s,s+1):
            b=B[:,s+dy:N-s+dy,s+dx:N-s+dx];b=b-b.mean((1,2),keepdims=True);v=float((a*b).sum()/(na*np.sqrt((b*b).sum())+1e-6))
            if v>best:best=v
    return best
def matrix(C):
    M=maps(C);n=len(M);S=np.eye(n)
    for i in range(n):
        for j in range(i+1,n):S[i,j]=S[j,i]=sim(M[i],M[j])
    return S
def split(S,base):
    """base = usual similarity of each pair of dates in this area. returns (score, index of first 'after' photo)"""
    Z=S-base;n=len(S);best=(-9,None)
    for k in range(2,n-1):
        w=[Z[i,j] for G in(range(k),range(k,n)) for i in G for j in G if i<j];c=[Z[i,j] for i in range(k) for j in range(k,n)]
        v=np.mean(w)-np.mean(c)
        if v>best[0]:best=(float(v),k)
    return best
