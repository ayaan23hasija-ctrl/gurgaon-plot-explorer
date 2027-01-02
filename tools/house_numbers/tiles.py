"""usage: tiles.py <phase> <plan.png> <outdir> [cell] [scale]"""
import sys; sys.path.insert(0,'.')
from lib import *
import cv2, os, pickle, json
ph=int(sys.argv[1]); plan=sys.argv[2]; out=sys.argv[3]; CELL=int(sys.argv[4]) if len(sys.argv)>4 else 620; SC=float(sys.argv[5]) if len(sys.argv)>5 else 2.5
G=pickle.load(open(f'{out}/geom.pkl','rb')); polys,idx,rows,cen=G['polys'],G['idx'],G['rows'],G['cen']
d=load(ph); im=cv2.imread(plan)
def need(a):
    pp=d[idx[a]]['p']; return not pp.get('str') or not (pp.get('hn2') or pp.get('n'))
work=[ri for ri,r in enumerate(rows) if any(need(a) for a in r)]
if os.path.exists(f'{out}/rows.json'): work=json.load(open(f'{out}/rows.json'))
groups=collections.defaultdict(list)
for ri in work:
    c=np.mean([cen[a] for a in rows[ri]],0); groups[(int(c[0]//CELL),int(c[1]//CELL))].append(ri)
SC0=SC; MAXN=1950/1.95
def ext(rl):
    pts=np.concatenate([polys[a] for ri in rl for a in rows[ri]]); return pts.max(0)-pts.min(0)+190
def split(rl):
    e=ext(rl)
    if len(rl)==1 or (e[0]<=MAXN and e[1]<=MAXN): return [rl]
    ax=0 if e[0]>e[1] else 1
    rl=sorted(rl,key=lambda ri:np.mean([cen[a][ax] for a in rows[ri]])); h=len(rl)//2
    return split(rl[:h])+split(rl[h:])
tl=[]
for key,rl in sorted(groups.items()): tl+=split(rl)
tiles={i:rl for i,rl in enumerate(tl)}
COL=[(0,0,230),(0,150,0),(230,0,0),(0,140,230),(200,0,200),(150,120,0)]
meta={}
for ti,(key,rl) in enumerate(sorted(tiles.items())):
    pts=np.concatenate([polys[a] for ri in rl for a in rows[ri]])
    x0,y0=np.maximum(pts.min(0)-95,0).astype(int); x1,y1=(pts.max(0)+95).astype(int)
    SC=min(SC0,1950/max(x1-x0,y1-y0)); crop=im[y0:y1,x0:x1]; big=cv2.resize(crop,None,fx=SC,fy=SC,interpolation=cv2.INTER_CUBIC)
    raw=big.copy()
    lay=big.copy()
    for j,ri in enumerate(rl):
        col=COL[j%len(COL)]
        for a in rows[ri]:
            q=((polys[a]-[x0,y0])*SC).round().astype(np.int32)
            cv2.polylines(lay,[q],True,col,2)
    big=cv2.addWeighted(lay,0.55,big,0.45,0)
    for j,ri in enumerate(rl):
        col=COL[j%len(COL)]
        a=rows[ri][0]; c=((cen[a]-[x0,y0])*SC).astype(int)
        # label at the start plot, nudged off-centre toward outside of row
        if len(rows[ri])>1:
            v=cen[rows[ri][0]]-cen[rows[ri][1]]; v=v/ (np.linalg.norm(v)+1e-9)
        else: v=np.array([0,0])
        cv2.circle(big,tuple(c),7,col,-1)
        t=f'R{ri}:{len(rows[ri])}'; (tw,th),_=cv2.getTextSize(t,cv2.FONT_HERSHEY_SIMPLEX,0.6,2)
        o=(int(c[0]+v[0]*30-tw/2),int(c[1]+v[1]*30+th/2+16))
        cv2.rectangle(big,(o[0]-2,o[1]-th-3),(o[0]+tw+2,o[1]+4),(255,255,255),-1)
        cv2.putText(big,t,o,cv2.FONT_HERSHEY_SIMPLEX,0.6,col,2,cv2.LINE_AA)
        e=rows[ri][-1]; c2=((cen[e]-[x0,y0])*SC).astype(int)
        if len(rows[ri])>1: cv2.drawMarker(big,tuple(c2),col,cv2.MARKER_TILTED_CROSS,12,2)
    cv2.imwrite(f'{out}/t{ti:02d}.jpg',big,[cv2.IMWRITE_JPEG_QUALITY,88]); cv2.imwrite(f'{out}/t{ti:02d}_raw.jpg',raw,[cv2.IMWRITE_JPEG_QUALITY,88])
    meta[f't{ti:02d}']=dict(rows={f'R{ri}':len(rows[ri]) for ri in rl},size=big.shape[:2],sc=round(SC,2),box=[int(x0),int(y0),int(x1),int(y1)])
json.dump(meta,open(f'{out}/tiles.json','w'),indent=0)
print(len(meta),'tiles');print([(k,len(v['rows']),sum(v['rows'].values()),v['size']) for k,v in meta.items()])
