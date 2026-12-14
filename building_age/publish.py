"""Publish compact historic detection records from successful batch artifacts."""
import json
from pathlib import Path
from collections import Counter
files=list(Path("building_age/downloaded").rglob("*.json"))
if len(files)!=6:
    raise RuntimeError(f"Expected six batch JSON files, got {len(files)}")
records=[];areas=set();seen=set()
for f in files:
    d=json.loads(f.read_text());area=d["summary"]["area"]
    if area in areas:raise RuntimeError("Duplicate area")
    areas.add(area)
    for r in d["records"]:
        if r["id"] in seen:raise RuntimeError("Duplicate property key")
        seen.add(r["id"])
        status=r["status"]
        cat="vacant" if status.startswith("Low building") else "old" if r["first_detected"]==2016 else "new" if r["window_start"] is not None and r["window_end"] is not None else "unknown"
        records.append(dict(id=r["id"],status=cat,first=r["first_detected"],start=r["window_start"],end=r["window_end"],height=r["height_2023_m"],change=r["possible_redevelopment"],annual=[r["annual"].get(str(y),{}).get("coverage") for y in range(2016,2024)]))
if len(records)!=19858:raise RuntimeError(f"Unexpected count {len(records)}")
out=Path("building_age/public");out.mkdir(parents=True,exist_ok=True)
(out/"history.json").write_text(json.dumps(dict(source="Google Research Open Buildings 2.5D Temporal v1 (CC BY 4.0); Copernicus Sentinel-2",years=list(range(2016,2024)),warning="Historical detection only, current construction year and current vacancy unverified.",records=records),separators=(",",":")))
print("PUBLISHED_RECORDS",len(records),dict(Counter(r["status"] for r in records)),flush=True)
