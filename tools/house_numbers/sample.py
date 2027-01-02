"""sample.py <phase> <geomdir> <plan> <n>"""
import sys,json,pickle,random,os,cv2
sys.path.insert(0,'.')
from lib import *
ph=int(sys.argv[1]); gd=sys.argv[2]; plan=sys.argv[3]; N=int(sys.argv[4])
J=json.load(open(f'{gd}/rows_final.json')); G=pickle.load(open(f'{gd}/geom.pkl','rb')); d=load(ph)
key={}
for a,i in enumerate(G['idx']):
    m=mid(d[i]['g']); key[(d[i]['p']['pid'],round(float(m[0]),7),round(float(m[1]),7))]=a
random.seed(20270102+ph); S_=random.sample(J['rows'],N)
im=cv2.imread(plan); os.makedirs(f'{gd}/check',exist_ok=True); ans=[]
for n,o in enumerate(S_):
    a=key[(o['pid'],o['lng'],o['lat'])]; row=G['rows'][o['row']]
    pts=np.concatenate([G['polys'][x] for x in row]); x0,y0=np.maximum(pts.min(0)-130,0).astype(int); x1,y1=(pts.max(0)+130).astype(int)
    sc=min(3.0,1900/max(x1-x0,y1-y0)); big=cv2.resize(im[y0:y1,x0:x1],None,fx=sc,fy=sc,interpolation=cv2.INTER_CUBIC); lay=big.copy()
    for x in row: cv2.polylines(lay,[((G['polys'][x]-[x0,y0])*sc).round().astype(np.int32)],True,(230,120,0),2)
    cv2.polylines(lay,[((G['polys'][a]-[x0,y0])*sc).round().astype(np.int32)],True,(0,0,255),4)
    big=cv2.addWeighted(lay,0.6,big,0.4,0)
    cv2.imwrite(f'{gd}/check/c{n:02d}.jpg',big,[cv2.IMWRITE_JPEG_QUALITY,88])
    ans.append(dict(n=n,pid=o['pid'],row=o['row'],rowlen=len(row),pos=row.index(a)+1,new=o['new'],kind=o['kind'],how=o['how'],box=[int(x0),int(y0),int(x1),int(y1)]))
json.dump(ans,open(f'{gd}/check_answers.json','w'))
json.dump([dict(n=x['n'],image=f"c{x['n']:02d}.jpg",row_plots=x['rowlen'],box=x['box']) for x in ans],open(f'{gd}/check/items.json','w'),indent=0)
print(len(ans))
