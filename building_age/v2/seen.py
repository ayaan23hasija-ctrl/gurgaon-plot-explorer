"""Is there a house on the plot in each dated photo? A small classifier taught by plots where the Google height data is clear-cut in the same year,
then used on every photo, including 2011, 2014 and 2025 where Google has nothing. Certificate houses are never used for teaching."""
import json,sys,os,numpy as np,cv2
from sklearn.ensemble import HistGradientBoostingClassifier as G
from sklearn.metrics import roc_auc_score,accuracy_score
H=os.path.dirname(os.path.abspath(__file__));AREAS=list(json.load(open(H+'/areas.json')))
def feat(C,mean,std):
    """C: plots x N x N x 3 (BGR) for one date"""
    X=(C.astype('f4')-mean)/std;n,N=len(C),C.shape[1];g=C.astype('f4')@np.array([.114,.587,.299],'f4');gs=(g-g.mean())/g.std()
    gx=np.diff(gs,axis=2)[:,:-1];gy=np.diff(gs,axis=1)[:,:,:-1];m=np.hypot(gx,gy);th=np.arctan2(np.abs(gy),np.abs(gx));o=[]
    veg=(2*X[...,1]-X[...,0]-X[...,2]);warm=X[...,2]-X[...,0]
    for A in(gs,veg,warm):
        o+=[A.reshape(n,-1).mean(1),A.reshape(n,-1).std(1)]+[np.percentile(A.reshape(n,-1),p,axis=1) for p in(5,25,75,95)]
        o+=list(A[:,:24].reshape(n,4,6,4,6).mean((2,4)).reshape(n,-1).T)
    o+=[m.reshape(n,-1).mean(1),np.percentile(m.reshape(n,-1),90,axis=1),np.percentile(m.reshape(n,-1),98,axis=1)]
    for k in range(4):o.append((m*((th>=k*np.pi/8)&(th<(k+1)*np.pi/8+1e-6))).reshape(n,-1).mean(1))
    o+=[(gs<-1).reshape(n,-1).mean(1),(gs>1.2).reshape(n,-1).mean(1)]
    return np.stack(o,1)
def load(read,ft):
    T={}
    truth={(t['area'],t['lat'],t['lng']) for t in json.load(open(H+'/truth.json'))}
    for a in AREAS:
        P=json.load(open(f'{read}/{a}.json'));z=np.load(f'{ft}/{a}.npz');D=[str(d) for d in z['dates']];c=np.array([[(p['y'][str(y)].get('1.0') or [0,np.nan,np.nan])[1:3] for y in range(2016,2024)] for p in P],float)
        X=np.stack([feat(z['c'][:,t],z['mean'][t],z['std'][t]) for t in range(len(D))],1);sz=np.array([[p['area'],p['width']] for p in P])
        L=np.full((len(P),len(D)),-1);tr=np.array([(a,p['lat'],p['lng']) in truth for p in P])
        for t,d in enumerate(D):
            y=int(d[:4]);i=y-2016
            if not 0<=i<8 :continue
            cov=c[...,0];lo=max(i-1,0);hi=min(i+1,7)
            L[(cov[:,lo]>=.45)&(cov[:,i]>=.45)&(cov[:,hi]>=.45),t]=1;L[(cov[:,lo]<=.02)&(cov[:,i]<=.02)&(cov[:,hi]<=.02)&(c[:,hi,1]<.1),t]=0
        L[tr]=-1;L[sz[:,0]<60]=-1;T[a]=dict(P=P,D=D,X=np.concatenate([X,np.repeat(sz[:,None],len(D),1)],2),L=L,c=c)
    return T
def stack(T,f):
    X=[];y=[]
    for a in T:
        for t,d in enumerate(T[a]['D']):
            k=T[a]['L'][:,t]>=0
            if f(a,d):X.append(T[a]['X'][k,t]);y.append(T[a]['L'][k,t])
    return np.concatenate(X),np.concatenate(y)
new=lambda:G(max_iter=250,learning_rate=.08,max_leaf_nodes=24,l2_regularization=1,class_weight='balanced',random_state=0)
if __name__=='__main__':
    read,ft,out=sys.argv[1:4];T=load(read,ft)
    for nm,f in [] if len(sys.argv)>4 else [('without '+a,(lambda a:(lambda b,d:b!=a))(a)) for a in AREAS]+[('without 2016-17 photos',lambda b,d:d>='2018'),('without 2023 photos',lambda b,d:d<'2023')]:
        X,y=stack(T,f);Q,q=stack(T,lambda b,d:not f(b,d))
        if len(set(q))<2:continue
        p=new().fit(X,y).predict_proba(Q)[:,1];print(nm,'taught on',len(y),'checked on',len(q),'| right',round(accuracy_score(q,p>.5),3),'| houses found',round((p[q==1]>.5).mean(),3),'| empties found',round((p[q==0]<=.5).mean(),3),flush=True)
    M=new().fit(*stack(T,lambda b,d:True))      # one model for all, certificate houses left out
    for a in AREAS:
        n,t,k=T[a]['X'].shape;p=M.predict_proba(T[a]['X'].reshape(-1,k))[:,1].reshape(n,t)
        json.dump(dict(dates=T[a]['D'],p=p.round(3).tolist()),open(f'{out}/{a}_seen.json','w'));print(a,'share with a house by date',dict(zip(T[a]['D'],(p>.5).mean(0).round(2).tolist())),flush=True)
