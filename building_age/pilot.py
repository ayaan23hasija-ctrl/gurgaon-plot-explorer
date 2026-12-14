"""DLF Phase 1 pilot: Google Open Buildings Temporal, 2016–2023.
Run with Python 3.11: pip install numpy rasterio shapely pyproj requests s2sphere
Then python building_age/pilot.py --plots path/to/plots.geojson (optional).
No Earth Engine credentials required. No automatic publication to the live site.
"""
import argparse
import csv
import json
import math
from pathlib import Path
from urllib.parse import quote
import numpy as np
import requests
import rasterio
from rasterio.features import geometry_mask
from rasterio.windows import from_bounds
from shapely.geometry import shape, mapping, box
from shapely.ops import transform
from pyproj import Transformer
from s2sphere import LatLng, LatLngRect, RegionCoverer

YEARS = list(range(2016, 2024))
BUCKET = "open-buildings-temporal-data"
SOURCE = "https://gurgaon-plot-explorer.awakewood4096.chatgpt.site/data-polishedData.js"
LICENSE = "Google Research Open Buildings 2.5D Temporal v1, CC BY 4.0; Copernicus Sentinel-2 data. Derived estimates."
SESSION = requests.Session()
SESSION.headers["User-Agent"] = "GurgaonPlotExplorer-building-age-pilot/1.0"

def get(url, **kw):
    r = SESSION.get(url, timeout=60, **kw)
    r.raise_for_status()
    return r

def load_plots(path, limit):
    raw = Path(path).read_text() if path else get(SOURCE).text
    # Read a GeoJSON or a JS variable containing the actual FeatureCollection.
    start = raw.find("{")
    if start < 0:
        raise ValueError("No plot FeatureCollection found")
    data, _ = json.JSONDecoder().raw_decode(raw[start:])
    if data.get("type") != "FeatureCollection":
        raise ValueError("Input must contain a GeoJSON FeatureCollection")
    rows = []
    seen = set()
    for f in data["features"]:
        p = f.get("properties") or {}
        if str(p.get("layer", "plots")).lower() not in ("plots", "plot"):
            continue
        if not f.get("geometry"):
            continue
        g = shape(f["geometry"])
        if g.is_empty or g.geom_type not in ("Polygon", "MultiPolygon"):
            continue
        if not g.is_valid:
            g = g.buffer(0)
        if g.is_empty or g.geom_type not in ("Polygon", "MultiPolygon"):
            continue
        # Bound centre is consistent with the site's plot profile ID.
        x0,y0,x1,y1 = g.bounds
        lng,lat = (x0+x1)/2,(y0+y1)/2
        if not (77.08 < lng < 77.12 and 28.45 < lat < 28.49):
            continue
        pid = str(p.get("plot_id") or "")
        key = f"DLF Phase 1|{pid}|{lat:.6f},{lng:.6f}"
        if key in seen:
            continue
        seen.add(key)
        rows.append(dict(id=key, plot=str(p.get("plot_number") or p.get("plot_no") or p.get("dlf_plot_no") or p.get("n") or ""), block=str(p.get("block") or p.get("b") or ""), lat=lat,lng=lng,g=g,annual={}))
    rows.sort(key=lambda r:(r["lat"],r["lng"]))
    if len(rows) < limit:
        raise ValueError(f"Only {len(rows)} valid plots found; expected at least {limit}")
    return [rows[i] for i in np.linspace(0,len(rows)-1,limit,dtype=int)]

def manifests(bounds):
    a,b,c,d = bounds
    cover = RegionCoverer()
    cover.min_level = cover.max_level = 2
    cover.max_cells = 100
    rect = LatLngRect.from_point_pair(LatLng.from_degrees(b,a),LatLng.from_degrees(d,c))
    for cell in cover.get_covering(rect):
        params = {"prefix":f"v1/manifests/{cell.to_token()}_"}
        while True:
            listing = get(f"https://storage.googleapis.com/storage/v1/b/{BUCKET}/o",params=params).json()
            for item in listing.get("items",[]):
                name = item["name"]
                year = next((y for y in YEARS if f"_{y}_" in name),None)
                if year:
                    yield year,get(f"https://storage.googleapis.com/{BUCKET}/{quote(name,safe='/')}").json()
            if not listing.get("nextPageToken"):
                break
            params["pageToken"] = listing["nextPageToken"]

def tiles(bounds):
    aoi = box(*bounds)
    found = set()
    for year,m in manifests(bounds):
        for ts in m["tilesets"]:
            crs = ts["crs"]
            projected = transform(Transformer.from_crs("EPSG:4326",crs,always_xy=True).transform,aoi)
            for src in ts["sources"]:
                tr,dim = src["affineTransform"],src["dimensions"]
                x,y = tr["translateX"],tr["translateY"]
                x2,y2 = x+tr["scaleX"]*dim["width"],y+tr["scaleY"]*dim["height"]
                extent = box(min(x,x2),min(y,y2),max(x,x2),max(y,y2))
                if not extent.intersects(projected):
                    continue
                uri = (m.get("uriPrefix","")+src["uris"][0]).replace("gs://","https://storage.googleapis.com/",1)
                if (year,uri) in found:
                    continue
                found.add((year,uri))
                yield year,uri,ts,m

def band_numbers(ds, ts, manifest):
    result = {str(n).lower():i+1 for i,n in enumerate(ds.descriptions) if n}
    # Earth Engine import manifest identifies the index for each named band.
    for b in ts.get("bands",[])+manifest.get("bands",[]):
        if "id" in b and "tilesetBandIndex" in b:
            result.setdefault(b["id"].lower(),int(b["tilesetBandIndex"])+1)
    # Never guess band order. Require named metadata.
    if not all(k in result for k in ("building_presence","building_height")):
        raise ValueError(f"Cannot verify raster band order: {ds.descriptions}; {result}")
    return result["building_presence"],result["building_height"]

def extract(rows):
    bounds = (min(r["g"].bounds[0] for r in rows),min(r["g"].bounds[1] for r in rows),max(r["g"].bounds[2] for r in rows),max(r["g"].bounds[3] for r in rows))
    matched = 0
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif,.tiff", GDAL_HTTP_TIMEOUT="60", GDAL_HTTP_MAX_RETRY="2"):
        for year,uri,ts,m in tiles(bounds):
            print("Reading",year,uri,flush=True)
            with rasterio.open(uri) as ds:
                pi,hi = band_numbers(ds,ts,m)
                project = Transformer.from_crs("EPSG:4326",ds.crs,always_xy=True).transform
                for r in rows:
                    if year in r["annual"]:
                        continue
                    full = transform(project,r["g"])
                    # Inset reduces contamination from adjoining houses; tiny plots are flagged.
                    g = full.buffer(-2)
                    if g.is_empty or g.area < 32:
                        continue
                    # Don't use partial plot observations at tile edges.
                    if not box(*ds.bounds).covers(g):
                        continue
                    w = from_bounds(*g.bounds,transform=ds.transform).round_offsets().round_lengths()
                    # pad rounded window so mask is never clipped
                    w = rasterio.windows.Window(w.col_off,w.row_off,w.width+2,w.height+2).intersection(rasterio.windows.Window(0,0,ds.width,ds.height))
                    v,h = ds.read([pi,hi],window=w,masked=True)
                    inside = geometry_mask([mapping(g)],out_shape=v.shape,transform=ds.window_transform(w),invert=True)
                    valid = inside & ~np.ma.getmaskarray(v) & np.isfinite(v.data) & (v.data>=0) & (v.data<=1)
                    if valid.sum() < 10 or valid.sum() < inside.sum()*.8:
                        continue
                    vals = v.data[valid]
                    frac = float(np.mean(vals >= .5))
                    highs = valid & (v.data >= .5) & ~np.ma.getmaskarray(h) & np.isfinite(h.data) & (h.data>0) & (h.data<=100)
                    height = float(np.median(h.data[highs])) if highs.sum() >= 10 else None
                    r["annual"][year] = {"coverage":round(frac,3),"height_m":round(height,1) if height is not None else None,"valid_fraction":round(float(valid.sum()/inside.sum()),3)}
                    matched += 1
    if not matched:
        raise RuntimeError("No raster observations extracted; no estimates published")
    return matched

def classify(annual):
    # Conservative pilot thresholds, to be calibrated on visual QA.
    state = {}
    for y in YEARS:
        v = annual.get(y)
        state[y] = "unknown" if v is None else "built" if v["coverage"] >= .30 else "low_detection" if v["coverage"] <= .08 else "uncertain"
    out = {"status":"Insufficient evidence","first_detected":None,"window_start":None,"window_end":None,"height_2023_m":None,"confidence":"Needs visual QA","possible_redevelopment":False}
    if state[2023] == "built":
        out["height_2023_m"] = annual[2023]["height_m"]
    built = [y for y in YEARS if state[y]=="built"]
    if built:
        out["first_detected"] = built[0]
    if state[2022]==state[2023]=="low_detection":
        out["status"] = "Low building detection in 2022–2023; potentially vacant, verify"
    elif state[2022]==state[2023]=="built":
        first=2023
        while first-1 in state and state[first-1]=="built":
            first-=1
        earlier=[y for y in YEARS if y<first and state[y]=="built"]
        out["possible_redevelopment"]=bool(earlier)
        if earlier:
            out["status"]="Earlier building signal and later change; redevelopment possible"
        elif first==2016:
            out["status"]="Building detected from 2016 through 2023; current building age unknown"
        else:
            low=[y for y in YEARS if y<first and state[y]=="low_detection"]
            if low:
                out.update(status="Possible new building detection",window_start=max(low),window_end=first)
            else:
                out["status"]="Building detected; construction period unresolved"
    # Persistent changes in estimated height are only a review flag, not proof.
    for y in YEARS[1:-1]:
        prev,now,nxt=(annual.get(z,{}).get("height_m") for z in (y-1,y,y+1))
        if all(v is not None for v in (prev,now,nxt)) and abs(now-prev)>=4 and abs(nxt-prev)>=4 and (now-prev)*(nxt-prev)>0:
            out["possible_redevelopment"]=True
    out["annual_states"]=state
    return out

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--plots",help="Original DLF Phase 1 GeoJSON, if site data is unavailable")
    ap.add_argument("--limit",type=int,default=100)
    ap.add_argument("--out",default="building_age/output")
    args=ap.parse_args()
    rows=load_plots(args.plots,args.limit)
    count=extract(rows)
    out=Path(args.out)
    out.mkdir(parents=True,exist_ok=True)
    records=[]
    for r in rows:
        rec={k:v for k,v in r.items() if k not in ("g","annual")}
        rec.update(classify(r["annual"]))
        rec["annual"]=r["annual"]
        records.append(rec)
    report={"source":LICENSE,"source_url":"https://sites.research.google/gr/open-buildings/temporal/","years":YEARS,"sample_count":len(records),"observations":count,"method":"2m inset; 0.5 presence threshold; 30% built / 8% low detection; preliminary, not calibrated; 4m effective resolution; no evidence after 2023; visual QA required","records":records}
    (out/"dlf_phase1_pilot.json").write_text(json.dumps(report,indent=2,ensure_ascii=False))
    fields=["id","plot","block","lat","lng","status","first_detected","window_start","window_end","height_2023_m","confidence","possible_redevelopment"]+[f"coverage_{y}" for y in YEARS]
    with (out/"dlf_phase1_pilot.csv").open("w",newline="",encoding="utf-8") as f:
        writer=csv.DictWriter(f,fieldnames=fields)
        writer.writeheader()
        for r in records:
            writer.writerow({**{k:r.get(k) for k in fields if not k.startswith("coverage_")},**{f"coverage_{y}":r["annual"].get(y,{}).get("coverage") for y in YEARS}})
    print(f"Extracted {count} plot-year observations across {len(records)} plots. Outputs require visual QA.")

if __name__=="__main__":
    main()
