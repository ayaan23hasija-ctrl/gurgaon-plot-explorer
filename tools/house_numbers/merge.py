"""merge.py <phase> <dir> <readdir>  -> compares readings with what the data already has"""
import os
import sys; sys.path.insert(0,'.')
from lib import *
import pickle,json,glob,re
ph=int(sys.argv[1]); out=sys.argv[2]; rd=sys.argv[3]
G=pickle.load(open(f'{out}/geom.pkl','rb')); d=load(ph); rows=G['rows']; idx=G['idx']
T=json.load(open(f'{out}/tiles.json'))
R={};bad=[]
for fn in sorted(glob.glob(f'{rd}/t*.jsonl')):
    t=os.path.basename(fn)[:-6] if False else fn.split('/')[-1][:-6]
    for ln in open(fn):
        ln=ln.strip()
        if not ln: continue
        try: o=json.loads(ln)
        except Exception as e: bad.append((t,ln[:60]));continue
        o['tile']=t; ri=int(o['row'].lstrip('R'))
        if 'skip' not in o:
            if len(o.get('nums',[]))!=len(rows[ri]): bad.append((t,o['row'],'len'));continue
            if 'streets' in o and len(o['streets'])!=len(rows[ri]): bad.append((t,o['row'],'slen'));continue
        R[ri]=o
want={int(r[1:]) for v in T.values() for r in v['rows']}
print('rows wanted',len(want),'read',len(R),'missing',sorted(want-set(R))[:20],'bad',bad)
def norm(s): return re.sub(r'[^0-9A-Z]','',str(s or '').upper())
st=collections.Counter(); rowstat={}
for ri,o in R.items():
    if 'skip' in o: st['skiprows']+=1; st['skipplots']+=len(rows[ri]); continue
    m=mm=0;smm=0;sm=0
    for j,a in enumerate(rows[ri]):
        p=d[idx[a]]['p']; n=o['nums'][j]; s=(o.get('streets') or [o.get('street')]*len(rows[ri]))[j]
        ex=norm(p.get('hn2') or p.get('n'))
        if n is None: st['null']+=1; continue
        c=n.endswith('c'); nn=norm(n[:-1] if c else n)
        st['given']+=1
        if ex:
            if ex==nn: m+=1
            else: mm+=1
        if p.get('str') and s:
            if norm(p['str'])==norm(s): sm+=1
            else: smm+=1
    rowstat[ri]=(m,mm,sm,smm,len(rows[ri]),'SHIFT' in str(o.get('note','')).upper() or 'displac' in str(o.get('note','')).lower() or 'offset' in str(o.get('note','')).lower())
    st['n_match']+=m; st['n_mismatch']+=mm; st['s_match']+=sm; st['s_mismatch']+=smm
print(dict(st))
print('rows with number mismatches:')
for ri,(m,mm,sm,smm,L,sh) in sorted(rowstat.items()):
    if mm or smm: print(f' R{ri} {R[ri]["tile"]} len{L} n_ok{m} n_bad{mm} s_ok{sm} s_bad{smm} shifted={sh}')
pickle.dump((R,rowstat),open(f'{rd}/merged.pkl','wb'))
