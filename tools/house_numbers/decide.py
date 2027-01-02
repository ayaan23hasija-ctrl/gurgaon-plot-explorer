"""decide.py <phase> <geomdir> <readA merged> <readB merged or -> -> decisions.json"""
import sys,pickle,json,re,collections
sys.path.insert(0,'.')
from lib import *
ph=int(sys.argv[1]); gd=sys.argv[2]
RA,_=pickle.load(open(sys.argv[3],'rb')); RB=pickle.load(open(sys.argv[4],'rb'))[0] if sys.argv[4]!='-' else {}
G=pickle.load(open(f'{gd}/geom.pkl','rb')); d=load(ph); rows=G['rows']; idx=G['idx']
def norm(s): return re.sub(r'[^0-9A-Z]','',str(s or '').upper())
def fixst(s):
    if not s: return None
    s=s.strip()
    if re.match(r'(?i)ashoka cre',s): return 'Ashoka Crescent Marg'
    return s
def parse(o,L):
    ns=[]; 
    for n in o['nums']:
        if n is None: ns.append((None,None)); continue
        n=str(n).strip(); c=n.endswith('c'); ns.append((n[:-1].upper() if c else n.upper(),'counted' if c else 'printed'))
    ss=[fixst(x) for x in (o.get('streets') or [o.get('street')]*L)]
    return ns,ss
def shifted(o): 
    t=str(o.get('note','')); return bool(re.search(r'(?i)shift|displac|offset',t))
dec={}; st=collections.Counter(); review=[]
for ri,a in RA.items():
    L=len(rows[ri]); b=RB.get(ri)
    if ri not in RB:
        if 'skip' in a: st['blank: skipped']+=1; continue
        ns,ss=parse(a,L); basis='A aligned'
    else:
        if 'skip' in b: st['blank: B skipped']+=1; continue
        nb,sb=parse(b,L)
        if 'skip' not in a:
            na,sa=parse(a,L)
            ns=[x if (x[0] is not None and y[0] is not None and x[0]==y[0]) else (None,None) for x,y in zip(nb,na)]
            ns=[(x[0],'counted' if 'counted' in (x[1],y[1]) else x[1]) if x[0] else x for x,y in zip(ns,na)]
            ss=[x if (x and y and norm(x)==norm(y)) else None for x,y in zip(sb,sa)]
            dis=sum(1 for x,y in zip(nb,na) if x[0]!=y[0])
            if dis: st['rows where A and B differ']+=1; st['plots A!=B (left blank)']+=dis; review.append((ri,'A!=B',dis))
            basis='A and B agree'
        else:
            ns,ss=nb,sb; basis='B '+str(b.get('match'))
            if b.get('match')!='aligned': review.append((ri,'B wholerow, A skipped',L))
    dec[ri]=dict(nums=ns,streets=ss,basis=basis)
    st['rows decided: '+basis]+=1
json.dump({str(k):v for k,v in dec.items()},open(f'{gd}/decisions.json','w'))
print(dict(st)); print('review',review)
