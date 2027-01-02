"""plan_apply.py <phase> <geomdir> <slug> <source text> -> writes <geomdir>/rows_out.json (apply file) and report"""
import sys,pickle,json,re,collections
sys.path.insert(0,'.')
from lib import *
ph=int(sys.argv[1]); gd=sys.argv[2]; slug=sys.argv[3]; src=sys.argv[4]
G=pickle.load(open(f'{gd}/geom.pkl','rb')); d=load(ph); rows=G['rows']; idx=G['idx']
dec=json.load(open(f'{gd}/decisions.json'))
def norm(s): return re.sub(r'[^0-9A-Z]','',str(s or '').upper())
out=[]; would=[]; st=collections.Counter()
for r,v in dec.items():
    ri=int(r); mem=rows[ri]; P=[d[idx[a]]['p'] for a in mem]
    ex=[(p.get('str') or '', str(p.get('hn2') or p.get('n') or '')) for p in P]
    conf=[j for j,(p,(n,h)) in enumerate(zip(P,v['nums'])) if n and ex[j][1] and norm(ex[j][1])!=norm(n)]
    strong=v['basis']=='A and B agree'
    if conf and not strong:
        st['rows left alone: single reading disagrees with existing numbers']+=1; st['plots in those rows']+=len(mem)
        would.append(dict(row=ri,basis=v['basis'],plots=[dict(pid=p['pid'],existing=f"{e[0]}/{e[1]}",plan=f"{s or ''}/{n or ''}") for p,e,(n,h),s in zip(P,ex,v['nums'],v['streets'])])); continue
    for j,a in enumerate(mem):
        p=P[j]; n,h=v['nums'][j]; s=v['streets'][j]; es,en=ex[j]
        if not n: st['plots left blank: number not readable or readings differ']+=1; continue
        m=mid(d[idx[a]]['g'])
        newn = n if (not en or norm(en)!=norm(n)) else None
        news = s if (s and not es) else None
        if es and s and norm(es)!=norm(s):
            if strong and newn and en:   # the whole address was off: take the plan street too
                news=s; st['existing street replaced along with number']+=1
            else:
                st['existing street kept though plan differs']+=1; would.append(dict(row=ri,basis=v['basis'],street_only=True,plots=[dict(pid=p['pid'],existing=f"{es}/{en}",plan=f"{s}/{n}")]))
        if not newn and not news: st['already right']+=1; continue
        kind=[]
        if newn and not en: kind.append('number added'); st['numbers added ('+h+')']+=1
        if newn and en: kind.append('number changed'); st['existing numbers changed (two readings agree)']+=1
        if news and not es: kind.append('street added'); st['streets added']+=1
        out.append(dict(pid=p['pid'],lng=round(float(m[0]),7),lat=round(float(m[1]),7),street=news,number=newn,how=h,basis=v['basis'],row=ri,old=f"{es}/{en}",new=f"{news or es}/{newn or en}",kind=kind))
# duplicates after applying
final={}
for f in d:
    p=f['p']; m=mid(f['g']); 
    if m is None: continue
    final[(p['pid'],round(float(m[0]),7),round(float(m[1]),7))]=[p.get('str') or '',str(p.get('hn2') or p.get('n') or '')]
for o in out:
    k=(o['pid'],o['lng'],o['lat']); assert k in final,k
    if o['street']: final[k][0]=o['street']
    if o['number']: final[k][1]=o['number']
cnt=collections.defaultdict(list)
for k,(s,n) in final.items():
    if s and n: cnt[(norm(s),norm(n))].append(k)
dups={k:v for k,v in cnt.items() if len(v)>1}
touched={(o['pid'],o['lng'],o['lat']) for o in out}
dnew={k:v for k,v in dups.items() if any(x in touched for x in v)}
print(json.dumps(dict(st),indent=1)); print('changes',len(out),'duplicate addresses overall',len(dups),'involving new work',len(dnew))
for k,v in list(dnew.items())[:60]: print(' dup',k,[ (x[0], x in touched) for x in v])
json.dump(dict(area_file=f'areas/{slug}.json',source_file=f'{slug}.json',source=src,rows=out,would_change=would,dups=[[k[0],k[1],[x[0] for x in v]] for k,v in dnew.items()]),open(f'{gd}/rows_out.json','w'))
tot=len(final); print('after: street',sum(1 for s,n in final.values() if s),'number',sum(1 for s,n in final.values() if n),'both',sum(1 for s,n in final.values() if s and n),'of',tot)
