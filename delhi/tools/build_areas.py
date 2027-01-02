#!/usr/bin/env python3
"""Builds delhi/data/{areas,districts,metro}.json from OpenStreetMap (Overpass) downloads.
Usage: build_areas.py <folder with ag*.json (boundary relations, 'out geom'), pl2.json (named residential landuse), pl3.json (place nodes), met.json>
Names and shapes are OSM's own. Nothing is invented: no name -> left out."""
import json,glob,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from osmgeom import geom
from shapely.geometry import Point,mapping
from shapely.strtree import STRtree
W=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','data')
KM=1.0837e4*100 # sq degrees -> hectares near 28.6 N
S={}
for f in glob.glob(W+'/ag*.json')+[W+'/pl2.json']+([W+'/pl2r.json'] if os.path.exists(W+'/pl2r.json') else []):
  for e in json.load(open(f))['elements']:
    k=e['type']+'/'+str(e['id'])
    if k not in S or 'members' in e or 'geometry' in e:S[k]=e
date=json.load(open(W+'/pl2.json'))['osm3s']['timestamp_osm_base'][:10]
def nm(t):return re.sub(r'\s+',' ',(t.get('name:en') or t.get('name') or '')).strip()
def rnd(g,tol=2e-5,nd=5):
  g=g.simplify(tol,preserve_topology=True);m=mapping(g)
  def r(c):return [round(c[0],nd),round(c[1],nd)] if isinstance(c[0],(int,float)) else [r(x) for x in c]
  return {'type':m['type'],'coordinates':r(m['coordinates'])}
def cen(g):
  from shapely.ops import polylabel
  b=max(g.geoms,key=lambda x:x.area) if g.geom_type=='MultiPolygon' else g
  p=polylabel(b,1e-4);return [round(p.x,5),round(p.y,5)]
# districts (13, in force since the December 2025 reorganisation) and the municipal body
MCD={21182284,21182285,21182286,21182287,21182288,21182289,21182290,21182291,21182292,21182293,21182294,21182295}
D=[];Zs=[];DL=None;CAN=NDM=DW=None
for k,e in S.items():
  t=e['tags']
  if e['type']!='relation':continue
  if t.get('admin_level')=='5':D.append((nm(t),geom(e),k))
  if e['id'] in MCD:Zs.append((nm(t),geom(e)))
  if t.get('admin_level')=='8':
    if nm(t)=='Delhi Cantonment':Zs.append(('Delhi Cantonment (not MCD)',geom(e)))
    if nm(t)=='New Delhi':Zs.append(('NDMC area (not MCD)',geom(e)))
  if t.get('admin_level')=='4':DL=geom(e)
assert len(D)==13
def inside(g,L):
  for n,h,*_ in L:
    if h.intersection(g).area>.5*g.area:return n
  return ''
SOC=re.compile(r'apartment|apptt|appart|\bapt|cghs|\bsociety|\bsoc\b|towers?\b|heights|residency|residences|hostel|quarters|\bflats?\b|awas|niketan chs|group housing|complex|campus|staff|housing soc|co-?op|kunj society|residential area|police line|transit|cottage|aangan|\bcasa|police colony|officers|jhuggi|\bjj\b.*camp|\bcamp\b.*jhugg|accom',re.I)
BLK=re.compile(r'^(block|pocket|pkt|phase|part|road|street|gali|type)\b|\b(block|pocket|pkt)\b\.?[\s-]*\w{0,3}$|^[A-Z]{1,2}[\s-]?\d{0,3}[A-Z]?(\s*(and|&|,).*)?$|^\d+[\s-]?[A-Z]?$|^[A-Z]-?\d+\b',re.I)
BAD=re.compile(r'jhuggi|slum|indust|\bindl\b|ridge|laborator|transport centre|\bfloor\b|\bhouse \d|gurugram|noida|site area|estate \d|^pusa$|[^\x00-\x7f]{3}|market|forest|park\s*$^|reserve|\bmall\b|commercial|district centre|cremation|school|hospital',re.I)
C=[]
for k,e in S.items():
  t=e['tags'];n=nm(t);l=t.get('admin_level')
  if not n or e['id'] in MCD or l in('2','4','5','8'):continue
  if t.get('landuse') not in(None,'residential') or t.get('leisure') or t.get('natural') or t.get('amenity') or BAD.search(n):continue
  if t.get('landuse')!='residential' and l is None:continue
  g=geom(e)
  if g is None or g.is_empty:continue
  if DL.intersection(g).area<.5*g.area:continue
  n=re.sub(r'\bPkt\b\.?','Pocket',n);n=re.sub(r'\bSec\b\.?[\s-]*','Sector ',n).strip()
  n=re.sub(r'\bExtn\b\.?','Extension',n)
  if n.isupper() and len(n)>5 or n.islower():n=n.title()
  if n=='Ramakrishna Puram':n='RK Puram';t={**t,'alt_name':'Ramakrishna Puram'}
  m=re.match(r'(?:DDA )?Sector ([A-G])[\s-]?(\d.*)$',n)
  if m and g.centroid.y>28.78:n='Sector '+m[1]+'-'+m[2]+', Narela'
  if n=='DIZ Area':n='DIZ Area (Gole Market)'
  ha=g.area*KM
  if ha>6000:continue # Najafgarh town-planning outline, not a colony
  kd='sector' if re.match(r'sector[\s-]*([A-G]-)?\d',n,re.I) else 'block' if BLK.search(n) else 'society' if SOC.search(n) else 'colony'
  C.append({'n':n,'g':g,'ha':ha,'k':kd,'l':int(l or 12),'o':k,'alt':'; '.join(filter(None,[t.get('alt_name'),t.get('old_name'),t.get('short_name')]))})
# same place twice in OSM -> keep the boundary relation
C.sort(key=lambda c:(c['l'],-c['ha']));keep=[]
tr=STRtree([c['g'] for c in C]);drop=set()
for i,c in enumerate(C):
  if i in drop:continue
  for j in tr.query(c['g']):
    if j>i and j not in drop:
      a=c['g'].intersection(C[j]['g']).area
      if a>.6*max(c['g'].area,C[j]['g'].area) or (c['n'].lower()==C[j]['n'].lower() and a>.6*min(c['g'].area,C[j]['g'].area)):drop.add(j)
C=[c for i,c in enumerate(C) if i not in drop]
# one colony mapped as several pieces (same name, within 1.5 km) -> one area; blocks and societies stay separate
mg={};K=[]
for c in C:
  h=mg.get(c['n'].lower()) if c['k']=='colony' or c['n'].endswith(', Narela') else None
  if h and h['g'].distance(c['g'])<.025:h['g']=h['g'].union(c['g']).buffer(0);h['ha']=h['g'].area*KM;continue
  if c['k']=='colony' or c['n'].endswith(', Narela'):mg[c['n'].lower()]=c
  K.append(c)
C=K
# parents: the smallest bigger area that holds this one gives "Sector 7, Rohini"
par=[c for c in C if c['k'] in('colony','sector')];tp=STRtree([c['g'] for c in par])
dw=next(geom(e) for e in S.values() if e['tags'].get('admin_level')=='8' and nm(e['tags'])=='Dwarka')
rk=[c for c in C if c['k']=='sector' and c['l']==11]
V=[(re.sub(r'\s+',' ',nm(e['tags'])).lower(),Point(e['lon'],e['lat'])) for e in json.load(open(W+'/pl3.json'))['elements'] if e['tags'].get('place')=='village']
def parent(c):
  b=None
  for j in tp.query(c['g']):
    p=par[j]
    if p is not c and p['ha']>1.15*c['ha'] and p['g'].intersection(c['g']).area>.8*c['g'].area and (b is None or p['ha']<b['ha']):b=p
  return b
for c in C:c['p']=parent(c)
def full(c,d=0):
  p=c['p'];n=c['n'].replace('Sector  ','Sector ')
  if c in rk:return n+', RK Puram'
  if c['k']=='sector' and n.endswith(', Narela'):return n
  if c['k']=='sector':
    if p and p['n']!=n and not(p['k']=='sector'):return n+', '+p['n']
    if dw.intersection(c['g']).area>.5*c['g'].area:return n+', Dwarka'
    return n
  if c['k']=='block' and p:return n+', '+full(p,d+1)
  return n
used={};F=[]
for c in C:
  if c['k']=='colony' and (re.search(r'\bvillage\b',c['n'],re.I) and 'Games' not in c['n'] or any(v==c['n'].lower() and c['g'].distance(p)<.006 for v,p in V)):c['k']='village'
  f=full(c)
  if c['k']=='block' and ',' not in f:continue # a bare "A Block" with no known colony helps nobody
  d=inside(c['g'],D);z=inside(c['g'],Zs)
  c['f']=f;c['d']=d;c['z']=z;used.setdefault(f.lower(),[]).append(c)
MET=[(nm(e['tags']),Point(e['lon'],e['lat'])) for e in json.load(open(W+'/met.json'))['elements'] if e['tags'].get('station')=='subway']
ids=set()
for l in used.values():
  for c in l:
    if len(l)>1 and c['d'] and len({x['d'] for x in l})>1:c['f']+=' ('+c['d']+')'
  by={}
  for c in l:by.setdefault(c['f'],[]).append(c)
  for f,m in by.items():
    if len(m)>1:
      for c in m:c['f']=f[:-1]+', near '+min(MET,key=lambda s:s[1].distance(c['g']))[0]+')' if f.endswith(')') else f+' (near '+min(MET,key=lambda s:s[1].distance(c['g']))[0]+')'
  for c in l:
    i=re.sub(r'[^a-z0-9]+','-',c['f'].lower()).strip('-') or c['o'].replace('/','-')
    if i in ids:i+='-'+c['o'].split('/')[1]
    ids.add(i);c['id']=i
for l in used.values():
  for c in l:
    q={'id':c['id'],'n':c['f'],'s':c['n'],'k':c['k'],'d':c['d'],'z':c['z'],'ha':round(c['ha'],2),'c':cen(c['g']),'o':c['o']}
    if c['p']:q['p']=c['p'].get('id','')
    if c['alt'] and c['alt']!='lt':q['alt']=c['alt']
    F.append({'type':'Feature','properties':q,'geometry':rnd(c['g'])})
F.sort(key=lambda f:-f['properties']['ha']) # big ones drawn first, small ones on top
def dump(n,o):
  p=os.path.join(OUT,n);json.dump(o,open(p,'w'),ensure_ascii=False,separators=(',',':'));print(n,os.path.getsize(p)//1024,'KB')
dump('areas.json',{'type':'FeatureCollection','source':'OpenStreetMap contributors, ODbL','date':date,'features':F})
dump('districts.json',{'type':'FeatureCollection','source':'OpenStreetMap contributors, ODbL','date':date,'features':[{'type':'Feature','properties':{'n':n,'c':cen(g),'o':k},'geometry':rnd(g,6e-5)} for n,g,k in sorted(D,key=lambda x:x[0])]})
M={}
for e in json.load(open(W+'/met.json'))['elements']:
  t=e['tags']
  if t.get('station')!='subway' or t.get('network')=='Rapid Metro Gurgaon':continue
  M.setdefault(nm(t),[]).append((e['lon'],e['lat']))
st=[]
for n,l in sorted(M.items()):
  g=[]
  for p in l: # one dot per interchange
    for q in g:
      if abs(q[0]-p[0])+abs(q[1]-p[1])<.008:break
    else:g.append(p)
  st+=[{'n':n,'x':round(p[0],5),'y':round(p[1],5)} for p in g]
dump('metro.json',{'source':'OpenStreetMap contributors, ODbL','date':date,'stations':st})
from collections import Counter
print(Counter(f['properties']['k'] for f in F),len(st),'stations; no district:',sum(not f['properties']['d'] for f in F))
