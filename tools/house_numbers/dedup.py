import sys,json,re,collections
sys.path.insert(0,'.')
from lib import *
ph=int(sys.argv[1]); gd=sys.argv[2]
J=json.load(open(f'{gd}/rows_out.json')); d=load(ph)
def norm(s): return re.sub(r'[^0-9A-Z]','',str(s or '').upper())
base={}
for f in d:
    m=mid(f['g'])
    if m is None: continue
    base[(f['p']['pid'],round(float(m[0]),7),round(float(m[1]),7))]=(f['p'].get('str') or '',str(f['p'].get('hn2') or f['p'].get('n') or ''))
rows=J['rows']; clash_log=[]
for it in range(6):
    final=dict(base)
    for o in rows:
        k=(o['pid'],o['lng'],o['lat']); s,n=final[k]; final[k]=(o['street'] or s, o['number'] or n)
    cnt=collections.defaultdict(list)
    for k,(s,n) in final.items():
        if s and n: cnt[(norm(s),norm(n))].append(k)
    tk={(o['pid'],o['lng'],o['lat']):o for o in rows}
    bad=[tk[x] for k,v in cnt.items() if len(v)>1 for x in v if x in tk]
    if not bad: break
    per=collections.Counter(o['row'] for o in bad)
    for o in bad: clash_log.append(dict(pid=o['pid'],row=o['row'],address=o['new']))
    badrows={r for r,c in per.items() if c>=2}; badp={id(o) for o in bad}
    nr=[]
    for o in rows:
        if o['row'] in badrows or id(o) in badp:
            es,en=base[(o['pid'],o['lng'],o['lat'])]
            if es or en: continue            # had something already: leave the plot exactly as it was
            if not o['number']: continue
            o=dict(o,street=None,new='/'+o['number'],kind=['number added'],note='street left blank: address would clash with another plot')
        nr.append(o)
    rows=nr
J['rows']=rows; J['clashes']=clash_log
json.dump(J,open(f'{gd}/rows_final.json','w'))
c=collections.Counter(); 
for o in rows:
    for k in o['kind']: c[k+(' ('+o['how']+')' if k=='number added' else '')]+=1
print(dict(c),'changes',len(rows),'clash plots',len({x['pid'] for x in clash_log}),'iterations',it)
final=dict(base)
for o in rows:
    k=(o['pid'],o['lng'],o['lat']); s,n=final[k]; final[k]=(o['street'] or s, o['number'] or n)
print('after: street',sum(1 for s,n in final.values() if s),'number',sum(1 for s,n in final.values() if n),'both',sum(1 for s,n in final.values() if s and n),'neither',sum(1 for s,n in final.values() if not s and not n),'of',len(final))
print('before: street',sum(1 for s,n in base.values() if s),'number',sum(1 for s,n in base.values() if n),'both',sum(1 for s,n in base.values() if s and n))
