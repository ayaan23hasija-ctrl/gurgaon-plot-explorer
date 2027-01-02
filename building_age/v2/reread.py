"""Read heights for every plot in the test areas, several ways, from the cached windows made by heights.py.
For each plot and year: share of the inset plot seen as built (score>=.5), and heights (median, 75th and 90th percentile) inside it.
inset 1 m = today's outline pulled in so that the neighbour does not leak in; inset 2 m, >=32 sqm and >=10 pixels is the old rule."""
import json,sys,os,numpy as np
from shapely.geometry import Polygon,mapping
from shapely.ops import transform
from pyproj import Transformer
from rasterio.features import geometry_mask
from rasterio.transform import from_origin
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
T=Transformer.from_crs(4326,32643,always_xy=True).transform
def plots(files):
    out=[]
    for f in files:
        j=json.load(open(os.path.join(R,f)))
        for x in j if isinstance(j,list) else j['features']:
            if isinstance(x,list):ring=[(c[1],c[0]) for c in x[4]];n=x[0];p={}
            else:
                p=x.get('properties') or {};g=x.get('geometry') or {}
                if str(p.get('layer') or 'plots').lower()!='plots' or g.get('type') not in('Polygon','MultiPolygon'):continue
                ring=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
                n=p.get('plot_number') or p.get('plot_no') or p.get('n') or ''
            if len(ring)<4:continue
            xs=[c[0] for c in ring];ys=[c[1] for c in ring]
            out.append(dict(n=str(n),pid=p.get('plot_id'),block=p.get('block') or p.get('b'),b14=p.get('b14'),b19=p.get('b19'),lat=round((min(ys)+max(ys))/2,6),lng=round((min(xs)+max(xs))/2,6),ring=[(c[0],c[1]) for c in ring]))
    return out
def read(area,rows,cache,insets=(1.,2.)):
    G=[]
    for r in rows:
        g=transform(T,Polygon(r['ring']));g=g if g.is_valid else g.buffer(0);r['area']=round(g.area,1);r['y']={};G.append(g)
        mr=g.minimum_rotated_rectangle;c=list(mr.exterior.coords) if mr.geom_type=='Polygon' else None
        r['width']=round(min(Polygon(c).exterior.length and ((c[0][0]-c[1][0])**2+(c[0][1]-c[1][1])**2)**.5,((c[1][0]-c[2][0])**2+(c[1][1]-c[2][1])**2)**.5),1) if c else 0
    for y in range(2016,2024):
        z=np.load(f'{cache}/{area}_{y}.npz');S=z['s'].astype('f4');K=z['h'].astype('f4');x0,y1,res=float(z['x0']),float(z['y1']),float(z['res'])
        for r,g in zip(rows,G):
            o={}
            for ins in insets:
                q=g.buffer(-ins)
                if q.is_empty:continue
                a,b,c,d=q.bounds;c0,c1=int((a-x0)/res),int((c-x0)/res)+1;r0,r1=int((y1-d)/res),int((y1-b)/res)+1
                if c0<0 or r0<0 or c1>=S.shape[1] or r1>=S.shape[0]:continue
                s=S[r0:r1,c0:c1];h=K[r0:r1,c0:c1]
                m=geometry_mask([mapping(q)],s.shape,from_origin(x0+c0*res,y1-r0*res,res,res),invert=True)&np.isfinite(s)
                if not m.any():continue
                hi=m&(s>=.5);v=h[hi] if hi.sum()>=4 else None;w=h[m]
                o[ins]=[int(m.sum()),round(float(hi.sum()/m.sum()),2),round(float(s[m].mean()),2)]+([round(float(t),1) for t in(np.median(v),np.percentile(v,75),np.percentile(v,90))] if v is not None else [None]*3)+[round(float(np.nanmean(w)),1),round(float(q.area),1)]
            r['y'][y]=o
    return rows
if __name__=='__main__':
    cache,out=sys.argv[1:3];A=json.load(open(os.path.join(H,'areas.json')));os.makedirs(out,exist_ok=True)
    for a in sys.argv[3:] or A:
        rows=read(a,plots(A[a]['files']),cache);json.dump(rows,open(f'{out}/{a}.json','w'));print(a,len(rows),flush=True)
