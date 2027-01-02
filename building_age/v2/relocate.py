"""Plots get moved on the map. This puts the truth houses on today's outlines by plot number. The tune/test split never changes.
olat/olng = position when house_est/ was made, used only to look up the old answer."""
import json,sys,os,re,math
H=os.path.dirname(os.path.abspath(__file__));READ=sys.argv[1];T=json.load(open(H+'/truth.json'));k=lambda n:re.sub(r'(?<=-)0+(?=\d)','',n).upper();mv=[];out=[]
M={}
for a in {t['area'] for t in T}:
    M[a]={}
    for r in json.load(open(f'{READ}/{a}.json')):M[a].setdefault(k(r['n']),[]).append(r)
for t in T:
    t.setdefault('olat',t['lat']);t.setdefault('olng',t['lng']);c=M[t['area']].get(k(t['plot']),[])
    if len(c)!=1:print('dropped',t['area'],t['plot'],t['set'],len(c));continue
    r=c[0];mv.append(math.hypot((r['lat']-t['lat'])*110850,(r['lng']-t['lng'])*97799));t.update(lat=r['lat'],lng=r['lng'],map_sqm=r['area']);out.append(t)
json.dump(out,open(H+'/truth.json','w'),indent=0);print(len(out),'kept; moved >1 m:',sum(x>1 for x in mv),'max',round(max(mv),1))
