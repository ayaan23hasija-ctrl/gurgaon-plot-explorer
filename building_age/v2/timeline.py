"""One timeline per plot from two witnesses: the dated photos (seen.py) and the Google yearly series.
Most likely empty/house history (a simple two-state chain), then the last time the plot was seen empty and the first time the present house was seen."""
import json,math,datetime as dt
yr=lambda d:dt.date.fromisoformat(d).timetuple().tm_yday/365.25+int(d[:4])
def obs(p,dates,seen):
    o=[(yr(d),max(-2.5,min(2.5,math.log((s+.01)/(1.01-s))))) for d,s in zip(dates,seen)]
    for y in range(2016,2024):
        v=p['y'][str(y)].get('1.0')
        if v and v[0]>=40:o.append((y+.5,max(-2.2,min(2.2,(max(v[1],v[2] if v[2]<.2 else 0)-.2)*9))*(1 if p['width']>=7 else .6)))
    return sorted(o)
def decode(o,up=.06,down=.015):
    """returns runs [(state, first obs year, last obs year)]"""
    sc=[[-o[0][1]/2,o[0][1]/2]];bk=[]
    for (t0,_),(t1,l) in zip(o,o[1:]):
        g=max(t1-t0,.05);u=1-math.exp(-up*g);d=1-math.exp(-down*g);L=[[math.log(1-u),math.log(u)],[math.log(d),math.log(1-d)]];n=[];b=[]
        for s in(0,1):
            c=[sc[-1][q]+L[q][s] for q in(0,1)];q=int(c[1]>c[0]);n.append(c[q]+(l if s else -l)/2);b.append(q)
        sc.append(n);bk.append(b)
    s=int(sc[-1][1]>sc[-1][0]);m=abs(sc[-1][1]-sc[-1][0]);path=[s]
    for b in bk[::-1]:s=b[s];path.insert(0,s)
    R=[]
    for (t,_),s in zip(o,path):
        if R and R[-1][0]==s:R[-1][2]=t
        else:R.append([s,t,t])
    return R,m
def history(p,dates,seen):
    R,m=decode(obs(p,dates,seen));h=dict(sure=round(m,1),runs=[[s,round(a,1),round(b,1)] for s,a,b in R])
    if not R[-1][0]:h.update(now=0,pulled=len(R)>1)
    else:
        h.update(now=1,first=round(R[-1][1],1),empty=round(R[-2][2],1) if len(R)>1 else None,rebuilt=len(R)>2)
    return h
