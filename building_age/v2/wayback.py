"""Esri World Imagery Wayback: which releases really changed at a spot, the true date of each photo, and a georeferenced mosaic for a small box."""
import requests,math,io,json,os,re,concurrent.futures as cf
import numpy as np
from PIL import Image
CFG='https://s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com/waybackconfig.json'
TM='https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tilemap/{r}/{z}/{y}/{x}/1/1'
S=requests.Session();S.mount('https://',requests.adapters.HTTPAdapter(pool_maxsize=16,max_retries=3))
_c=None
def cfg():
    global _c
    if _c is None:_c=S.get(CFG,timeout=60).json()
    return _c
def tile(lat,lng,z):
    n=2**z;x=(lng+180)/360*n;y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n;return x,y
def releases(lat,lng,z=18):
    """releases (newest first) whose tile here is a real change"""
    x,y=map(int,tile(lat,lng,z));c=cfg();rel=sorted(((re.search(r'(\d{4}-\d\d-\d\d)',v['itemTitle']).group(1),k) for k,v in c.items()),reverse=True);ids=[k for _,k in rel];D=dict((k,d) for d,k in rel)
    out=[];i=0
    while i<len(ids):
        j=S.get(TM.format(r=ids[i],z=z,y=y,x=x),timeout=60).json()
        if not j.get('data') or not j['data'][0]:break
        r=str((j.get('select') or [ids[i]])[0]);out.append((D[r],r));i=ids.index(r)+1
    return out
def photo_date(r,lat,lng,z=18):
    u=cfg()[r]['metadataLayerUrl']
    for lay in (23-z,23-z-1,23-z+1):
        try:
            j=S.get(f'{u}/{lay}/query',params=dict(f='json',where='1=1',outFields='SRC_DATE2,NICE_DESC,SRC_RES',geometry=json.dumps(dict(spatialReference=dict(wkid=4326),x=lng,y=lat)),returnGeometry='false',geometryType='esriGeometryPoint',spatialRel='esriSpatialRelIntersects'),timeout=60).json()
            a=j['features'][0]['attributes'];import datetime as dt
            return dt.datetime.fromtimestamp(a['SRC_DATE2']/1000,dt.UTC).strftime('%Y-%m-%d'),a.get('NICE_DESC'),a.get('SRC_RES')
        except Exception:continue
    return None
def mosaic(r,b,z=19):
    """b = (lng0,lat0,lng1,lat1). returns PIL image cropped to b"""
    x0,y0=tile(b[3],b[0],z);x1,y1=tile(b[1],b[2],z);X=range(int(x0),int(x1)+1);Y=range(int(y0),int(y1)+1)
    im=Image.new('RGB',(256*len(X),256*len(Y)));t=cfg()[r]['itemURL']
    def g(q):
        try:
            k=S.get(t.format(level=z,row=q[1],col=q[0]),timeout=60);return q,Image.open(io.BytesIO(k.content)).convert('RGB') if k.ok else None
        except Exception:return q,None
    with cf.ThreadPoolExecutor(16) as e:
        for (x,y),i in e.map(g,[(x,y) for x in X for y in Y]):
            if i:im.paste(i,((x-X[0])*256,(y-Y[0])*256))
    return im.crop(tuple(round(v*256) for v in(x0-X[0],y0-Y[0],x1-X[0],y1-Y[0])))
