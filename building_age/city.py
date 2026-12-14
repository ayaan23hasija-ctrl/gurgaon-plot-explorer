"""Citywide extension. Scan every eligible mapped plot source in geographic batches.
No current vacancy or legal construction-date claims. Missing/ambiguous pixels remain unknown.
"""
import argparse,json,re,math,tempfile
from pathlib import Path
from collections import Counter,defaultdict
from batch import load,scan,SOURCES
from pilot import get,classify,YEARS,LICENSE
BASE="https://gurgaon-plot-explorer.awakewood4096.chatgpt.site/data-"
SKIP={"sector_4_checked","sector_9a_checked","sector_17_checked","sector_22_checked","sector_27_28_checked","sector_45_checked"}
EXISTING={"DLF Phase "+str(i) for i in range(1,6)}|{"Sushant Lok I"}
NAMES={"4":"DLF Phase 4","sc1":"South City I","mt":"Malibu Town","sector23":"Sector 23","sector45":"Sector 45","sector46":"Sector 46","sector27":"Sector 27","sector28":"Sector 28","sector4":"Sector 4","sector9a":"Sector 9A","sector57":"Sector 57","sector17":"Sector 17","sector22":"Sector 22"}
def nice(n):
    return NAMES.get(n,re.sub(r"\b\w",lambda m:m.group(0).upper(),re.sub(r"^sector\s*","Sector ",n,flags=re.I)))
def plan():
    ix=json.loads(Path("index.json").read_text())
    candidates={}
    for c in ix:
        area=c["name"].removesuffix(" Full")
        if c.get("extra") or c["slug"] in SKIP or not c.get("plots") or area in SOURCES or area in NAMES.values():continue
        candidates.setdefault(area,c)
    bins=defaultdict(list)
    for area,c in candidates.items():
        b=c["bbox"];x=(b[0]+b[2])/2;y=(b[1]+b[3])/2
        key=(math.floor(x/.035),math.floor(y/.035))
        bins[key].append(dict(area=area,file=c["slug"]+".json",n=c["plots"]))
    groups=[]
    for key,items in sorted(bins.items()):
        group=[];n=0
        for item in sorted(items,key=lambda t:-t["n"]):
            if group and n+item["n"]>8000:groups.append(group);group=[];n=0
            group.append(item);n+=item["n"]
        if group:groups.append(group)
    groups.append([dict(area=a,source=True) for a in SOURCES if a not in EXISTING])
    groups.append([dict(jatin=True)])
    jobs=[dict(id=f"group-{i:03d}",items=g) for i,g in enumerate(groups)]
    Path("city-plan.json").write_text(json.dumps(jobs))
    print("CITY_PLAN",len(jobs),"groups",len(candidates),"indexed areas",sum(c["plots"] for c in candidates.values()),"indexed plot records",flush=True)
    import os
    if os.getenv("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"],"a") as f:f.write("matrix="+json.dumps({"include":[{"id":j["id"],"items":json.dumps(j["items"],separators=(",",":"))} for j in jobs]},separators=(",",":"))+"\n")
def compact(r):
    q=classify(r["annual"]);status=q["status"]
    cat="vacant" if status.startswith("Low building") else "old" if q["first_detected"]==2016 else "new" if q["window_start"] is not None and q["window_end"] is not None else "unknown"
    return dict(id=r["id"],status=cat,first=q["first_detected"],start=q["window_start"],end=q["window_end"],height=q["height_2023_m"],change=q["possible_redevelopment"],annual=[r["annual"].get(y,{}).get("coverage") for y in YEARS])
def jatin():
    raw=get(BASE+"jatinData.js").text
    d,_=json.JSONDecoder().raw_decode(raw[raw.index("{"):])
    by=defaultdict(list)
    for f in d["features"]:
        p=f.get("properties") or {};area=nice(str(p.get("area_name") or p.get("phase") or "Other"))
        if str(p.get("layer","plots")).lower()=="plots":by[area].append(f)
    rows=[]
    with tempfile.TemporaryDirectory() as tmp:
        path=Path(tmp)/"plots.json"
        for area,features in by.items():
            path.write_text(json.dumps(dict(type="FeatureCollection",features=features)))
            try:rows.extend(load(area,str(path)))
            except ValueError as e:print("JATIN_SKIPPED",area,str(e),flush=True)
    return rows
def run_group(id,items):
    rows=[];errors=[];loaded=[]
    for item in items:
        try:
            new=jatin() if item.get("jatin") else load(item["area"],item.get("file"))
            rows.extend(new);loaded.append(dict(source=item,records=len(new)))
        except Exception as e:
            errors.append(dict(source=item,error=str(e)));print("SOURCE_ERROR",item,str(e),flush=True)
    unique={r["id"]:r for r in rows};rows=list(unique.values())
    n=0
    if rows:
        try:n=scan(rows)
        except Exception as e:errors.append(dict(stage="scan",error=str(e)));print("SCAN_ERROR",str(e),flush=True)
    records=[compact(r) for r in rows]
    out=Path("city-output");out.mkdir(exist_ok=True)
    (out/(id+".json")).write_text(json.dumps(dict(records=records,summary=dict(observations=n,sources=loaded,errors=errors)),separators=(",",":")))
    print("CITY_GROUP",id,len(records),n,dict(Counter(r["status"] for r in records)),errors,flush=True)
def publish():
    import shutil
    files=sorted(Path("city-downloaded").rglob("group-*.json"))
    if not files:raise RuntimeError("No completed groups")
    out=Path("building_age/city");out.mkdir(parents=True,exist_ok=True)
    areas=defaultdict(list);counts=Counter();seen=set();observations=0;errors=[];shards=[]
    existing=json.loads(Path("building_age/public/history.json").read_text())["records"]
    for r in existing:seen.add(r["id"]);counts[r["status"]]+=1
    for f in files:
        d=json.loads(f.read_text());records=[];group_areas=set()
        for r in d["records"]:
            if r["id"] in seen:continue
            seen.add(r["id"]);counts[r["status"]]+=1;records.append(r);group_areas.add(r["id"].split("|")[0])
        if records:
            (out/f.name).write_text(json.dumps(dict(records=records),separators=(",",":")));shards.append(f.name)
            for area in group_areas:areas[area].append(f.name)
        observations+=d["summary"]["observations"];errors.extend(d["summary"]["errors"])
    manifest=dict(areas=dict(areas),shards=shards,plot_count=len(seen),additional_observations=observations,category_counts=dict(counts),groups_completed=len(files),errors=errors,source=LICENSE,years=YEARS,warning="Historical only. Duplicate spatial plots may exist across source areas. Potential vacancy in 2023, not confirmed today.")
    (out/"manifest.json").write_text(json.dumps(manifest,separators=(",",":")))
    print("CITY_PUBLISH",json.dumps({k:v for k,v in manifest.items() if k not in ("areas","shards")}),flush=True)
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("mode",choices=["plan","run","publish"]);p.add_argument("--id");p.add_argument("--items")
    a=p.parse_args()
    if a.mode=="plan":plan()
    elif a.mode=="run":run_group(a.id,json.loads(a.items))
    else:publish()
