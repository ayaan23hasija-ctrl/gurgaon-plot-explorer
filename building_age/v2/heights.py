"""Re-read Google Open Buildings 2.5D Temporal (2016-2023) for plots in chosen test areas, with today's plot outlines.
Saves the raster windows to a cache folder so that several ways of reading can be compared without downloading again.
Nothing here touches house_est/. Google data is used for heights only, never for outlines."""
import sys,os,math,json
import numpy as np, rasterio
from rasterio.windows import from_bounds,Window
from pyproj import Transformer
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from pilot import tiles,band_numbers
def fetch(name,bounds,cache):
    """bounds lon/lat. Mosaic at native pixel; writes cache/name_year.npz with score(0-1), height m, transform"""
    os.makedirs(cache,exist_ok=True);got={}
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif,.tiff',GDAL_HTTP_TIMEOUT='60',GDAL_HTTP_MAX_RETRY='3'):
        for year,uri,ts,m in tiles(bounds):
            with rasterio.open(uri) as ds:
                pi,hi=band_numbers(ds,ts,m);T=Transformer.from_crs(4326,ds.crs,always_xy=True)
                xs,ys=T.transform([bounds[0],bounds[2],bounds[0],bounds[2]],[bounds[1],bounds[1],bounds[3],bounds[3]])
                res=ds.res[0];x0=math.floor(min(xs));y1=math.ceil(max(ys));W=int((max(xs)-x0)/res)+1;H=int((y1-min(ys))/res)+1
                key=(year,str(ds.crs))
                if key not in got:got[key]=[np.full((H,W),np.nan,'f4'),np.full((H,W),np.nan,'f4'),x0,y1,res]
                S,G,_,_,_=got[key]
                w=from_bounds(x0,y1-H*res,x0+W*res,y1,ds.transform);c0=round(w.col_off);r0=round(w.row_off)
                a,b=max(0,c0),max(0,r0);c,d=min(ds.width,c0+W),min(ds.height,r0+H)
                if c<=a or d<=b:continue
                arr=ds.read([pi,hi],window=Window(a,b,c-a,d-b),masked=True).astype('f4').filled(np.nan)
                sl=(slice(b-r0,d-r0),slice(a-c0,c-c0))
                for D,A in((S,arr[0]),(G,arr[1])):
                    t=D[sl];D[sl]=np.where(np.isnan(t),A,t)
    for (y,crs),(S,G,x0,y1,res) in got.items():
        np.savez_compressed(f'{cache}/{name}_{y}.npz',s=S.astype('f2'),h=G.astype('f2'),x0=x0,y1=y1,res=res,crs=crs)
        print(name,y,crs,S.shape,res,'missing',round(float(np.isnan(S).mean()),3),flush=True)
if __name__=='__main__':
    n,*b=sys.argv[1:6];fetch(n,[float(x) for x in b],sys.argv[6])
