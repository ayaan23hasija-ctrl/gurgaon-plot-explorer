"""Targeted plot lookup using the existing temporal analysis pipeline."""
import json
import re
from pilot import get, shape, extract, classify, YEARS

SOURCE = "https://gurgaon-plot-explorer.awakewood4096.chatgpt.site/data-sl1Data.js"
raw = get(SOURCE).text
data, _ = json.JSONDecoder().raw_decode(raw[raw.find("{"):])
assert data["type"] == "FeatureCollection"
rows = []
seen = set()
for f in data["features"]:
    p = f.get("properties") or {}
    if str(p.get("layer","plots")).lower() not in ("plot","plots"):
        continue
    names = [str(p.get(k) or "") for k in ("plot_number","plot_no","dlf_plot_no","n","house_no")]
    if not any(re.fullmatch(r"(?:[A-Za-z]{1,3}[-/ ]*)?1082", n.strip()) for n in names):
        continue
    g = shape(f["geometry"])
    if g.geom_type not in ("Polygon","MultiPolygon") or g.is_empty:
        continue
    if not g.is_valid:
        g = g.buffer(0)
    if g.is_empty:
        continue
    b = g.bounds
    lng,lat = (b[0]+b[2])/2,(b[1]+b[3])/2
    key = (round(lat,6),round(lng,6))
    if key in seen:
        continue
    seen.add(key)
    row = dict(id=str(p.get("plot_id") or ""),plot=next(n for n in names if re.fullmatch(r"(?:[A-Za-z]{1,3}[-/ ]*)?1082",n.strip())),block=str(p.get("sl_block") or p.get("pocket") or p.get("block_name") or p.get("sb") or p.get("block") or p.get("b") or ""),lat=lat,lng=lng,g=g,annual={})
    rows.append(row)
    print("MATCH",json.dumps({k:v for k,v in row.items() if k not in ("g","annual")}),flush=True)
if not rows:
    raise RuntimeError("No plot number 1082 found in Sushant Lok I")
extract(rows)
for r in rows:
    rec={k:v for k,v in r.items() if k not in ("g","annual")}
    rec.update(classify(r["annual"]))
    rec["annual"]=r["annual"]
    print("PLOT_RESULT",json.dumps(rec,ensure_ascii=False),flush=True)
