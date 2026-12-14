"""Batch building history for mapped plot polygons, not verified building ages."""
import argparse, json, csv, math
from pathlib import Path
from collections import Counter
import numpy as np
import rasterio
from rasterio.windows import Window, from_bounds
from pilot import get, shape, box, transform, Transformer, tiles, band_numbers, geometry_mask, mapping, classify, YEARS, LICENSE
SOURCES = {
 "DLF Phase 1":"polishedData","DLF Phase 2":"phase2Data","DLF Phase 3":"phase3Data",
 "DLF Phase 4":"phase4Data","DLF Phase 5":"phase5Data","Sushant Lok I":"sl1Data",
 "South City I":"sc1Data","Malibu Town":"mtData","Sector 57":"sector57Data",
 "Sector 17":"sector17Data","Sector 22":"sector22Data"
}
def load(area, file=None):
    if file:
        raw=Path(file).read_text()
    elif area in SOURCES:
        raw=get("https://gurgaon-plot-explorer.awakewood4096.chatgpt.site/data-"+SOURCES[area]+".js").text
    else:
        index=json.loads(Path("index.json").read_text())
        match=next((r for r in index if not r.get("extra") and r["name"].removesuffix(" Full")==area),None)
        if not match: raise ValueError("Area not found in index")
        raw=Path(match["slug"]+".json").read_text()
    data,_=json.JSONDecoder().raw_decode(raw[raw.index("{"):])
    if data.get("type")!="FeatureCollection": raise ValueError("Missing FeatureCollection")
    rows=[]; seen=set()
    for f in data["features"]:
        p=f.get("properties") or {}
        if str(p.get("layer","plots")).lower() not in ("plots","plot") or not f.get("geometry"): continue
        g=shape(f["geometry"])
        if g.geom_type not in ("Polygon","MultiPolygon") or g.is_empty: continue
        if not g.is_valid: g=g.buffer(0)
        if g.is_empty: continue
        if g.geom_type=="MultiPolygon": g=max(g.geoms,key=lambda q:len(q.exterior.coords))
        if g.geom_type!="Polygon": continue
        x0,y0,x1,y1=g.bounds
        lng,lat=(x0+x1)/2,(y0+y1)/2
        if not (76.5<lng<77.4 and 28.0<lat<28.8): continue
        pid=str(p.get("plot_id") or "")
        key=f"{area}|{pid}|{lat:.6f},{lng:.6f}"
        if key in seen: continue
        seen.add(key)
        plot=next((str(p[k]) for k in ("plot_number","plot_no","dlf_plot_no","n","house_no") if p.get(k) is not None and p[k]!=""),"")
        block=next((str(p[k]) for k in ("sl_block","pocket","block_name","sb","block","b") if p.get(k)),"")
        rows.append(dict(id=key,area=area,plot=plot,block=block,lat=lat,lng=lng,g=g,annual={}))
    if not rows: raise ValueError("No eligible mapped plot polygons")
    return rows

def scan(rows):
    bounds=(min(r["g"].bounds[0] for r in rows),min(r["g"].bounds[1] for r in rows),max(r["g"].bounds[2] for r in rows),max(r["g"].bounds[3] for r in rows))
    count=0
    projected={}
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR",CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif,.tiff",GDAL_HTTP_TIMEOUT="60",GDAL_HTTP_MAX_RETRY="2"):
        for year,uri,ts,m in tiles(bounds):
            with rasterio.open(uri) as ds:
                pi,hi=band_numbers(ds,ts,m)
                crs=str(ds.crs)
                if crs not in projected:
                    project=Transformer.from_crs("EPSG:4326",ds.crs,always_xy=True).transform
                    projected[crs]=[transform(project,r["g"]).buffer(-2) for r in rows]
                tile=box(*ds.bounds)
                buckets={}
                for r,g in zip(rows,projected[crs]):
                    if year in r["annual"] or g.is_empty or g.area<32 or not tile.covers(g): continue
                    w=from_bounds(*g.bounds,transform=ds.transform)
                    left,top=max(0,math.floor(w.col_off)),max(0,math.floor(w.row_off))
                    right,bottom=min(ds.width,math.ceil(w.col_off+w.width)),min(ds.height,math.ceil(w.row_off+w.height))
                    if right<=left or bottom<=top: continue
                    buckets.setdefault((left//512,top//512),[]).append((r,g,left,top,right,bottom))
                for items in buckets.values():
                    l=min(x[2] for x in items); t=min(x[3] for x in items)
                    rr=max(x[4] for x in items); bb=max(x[5] for x in items)
                    arr=ds.read([pi,hi],window=Window(l,t,rr-l,bb-t),masked=True)
                    for r,g,x,y,x2,y2 in items:
                        v,h=arr[:,y-t:y2-t,x-l:x2-l]
                        inside=geometry_mask([mapping(g)],out_shape=v.shape,transform=ds.window_transform(Window(x,y,x2-x,y2-y)),invert=True)
                        valid=inside & ~np.ma.getmaskarray(v) & np.isfinite(v.data) & (v.data>=0) & (v.data<=1)
                        if valid.sum()<10 or valid.sum()<inside.sum()*.8: continue
                        highs=valid & (v.data>=.5) & ~np.ma.getmaskarray(h) & np.isfinite(h.data) & (h.data>0) & (h.data<=100)
                        r["annual"][year]={"coverage":round(float(np.mean(v.data[valid]>=.5)),3),"height_m":round(float(np.median(h.data[highs])),1) if highs.sum()>=10 else None,"valid_fraction":round(float(valid.sum()/inside.sum()),3)}
                        count+=1
            print(f"Read {year} tile; cumulative observations {count}",flush=True)
    if not count: raise RuntimeError("No observations extracted")
    return count

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--area",required=True);p.add_argument("--plots");p.add_argument("--out",default="building_age/batch_output")
    a=p.parse_args();rows=load(a.area,a.plots)
    print(f"Loaded {len(rows)} polygons from {a.area}",flush=True)
    n=scan(rows); records=[]
    for r in rows:
        rec={k:v for k,v in r.items() if k not in ("g","annual")}
        rec.update(classify(r["annual"]));rec["annual"]=r["annual"];records.append(rec)
    out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
    name="".join(c.lower() if c.isalnum() else "_" for c in a.area)
    summary=dict(area=a.area,plot_count=len(rows),observations=n,source=LICENSE,years=YEARS,status_counts=dict(Counter(r["status"] for r in records)),possible_redevelopment_count=sum(r["possible_redevelopment"] for r in records),warning="Historical detection only; no post-2023 evidence; age of current building not verified.")
    (out/(name+".json")).write_text(json.dumps(dict(summary=summary,records=records),ensure_ascii=False))
    fields=["id","area","plot","block","lat","lng","status","first_detected","window_start","window_end","height_2023_m","confidence","possible_redevelopment"]+[f"coverage_{y}" for y in YEARS]
    with (out/(name+".csv")).open("w",newline="",encoding="utf8") as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
        for r in records:w.writerow({**{k:r.get(k) for k in fields if not k.startswith("coverage_")},**{f"coverage_{y}":r["annual"].get(y,{}).get("coverage") for y in YEARS}})
    print("BATCH_SUMMARY",json.dumps(summary),flush=True)
if __name__=="__main__":main()
