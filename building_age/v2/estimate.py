"""Version 2 answer for every plot of the test areas. Writes out/<area>.json, never house_est/.
usage: estimate.py <read folder> <ft folder> <out folder>
Each row: lat, lng, plot, floors, year, year range, confidence, why, rebuilt, range (how much to add to the price spread, as a share)
Confidence: records (occupation certificate), measured, copied (from similar houses nearby), not known. Empty plots are 'measured' with 0 floors."""
import json,sys,os,math,collections,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);import timeline as tl,changed as ch
R=os.path.join(H,'..','..');CUT=(4.6,8,14);SPLIT=.25
W=json.load(open(R+'/building_age/public/wsf_ggn.json'));WB=open(R+'/building_age/public/wsf_ggn.bin','rb').read()
def wsf(la,ln):
    c=int((ln-W['x0'])/W['cs']);r=W['h']-1-int((la-W['y0'])/W['cs'])
    v=WB[r*W['w']+c] if 0<=c<W['w'] and 0<=r<W['h'] else 0;return W['base']+v if v else None
fl=lambda h:1+sum(h>=c for c in CUT)
SPREAD=dict(records=0,measured=.05,weak=.1,copied=.15,unknown=.2)
def area(a,read,ft,records=()):
    P=json.load(open(f'{read}/{a}.json'));s=json.load(open(f'{ft}/{a}_seen.json'));z=np.load(f'{ft}/{a}.npz')['c'];D=[tl.yr(d) for d in s['dates']];out=[]
    Hs=[tl.history(p,s['dates'],s['p'][i]) for i,p in enumerate(P)]
    st=[i for i,h in enumerate(Hs) if h['now'] and h['empty'] is None and P[i]['area']>=100];split={}
    if len(st)>=40:
        M=np.stack([ch.matrix(z[i]) for i in st]);b=np.median(M,0);split={i:ch.split(m,b) for i,m in zip(st,M)}
    # the look changing is not enough by itself (only about half of those were real when checked by eye): the height must go up by 3 m or more too
    hh=np.array([[(p['y'][str(y)].get('1.0') or [0]*5)[4] or np.nan for y in range(2016,2024)] for p in P],float)
    off=np.nanmedian(hh[st],0) if st else np.zeros(8);hh=hh-off+np.nanmean(off) if st else hh;Y=np.arange(2016,2024)+.5
    def rose(i,k):
        b,a=hh[i][Y<D[k-1]+.3],hh[i][Y>D[k]-.3];b,a=b[np.isfinite(b)],a[np.isfinite(a)]
        return len(b)>=1 and len(a)>=1 and np.median(a)-np.median(b)>=3
    for i,p in enumerate(P):
        h=Hs[i];o=dict(lat=p['lat'],lng=p['lng'],plot=p['n'],sqm=p['area'],rebuilt=False,why='');out.append(o);small=p['width']<7 or p['area']<100
        if not h['now']:
            o.update(floors=0,year=None,span=None,conf='measured' if h['sure']>=1.5 else 'not known',why='pulled down' if h['pulled'] else 'no house in the newest photos');continue
        if h['empty'] is not None:
            o.update(year=min(2026,round(h['first']+1-.5)),span=[int(h['empty']),min(2026,math.ceil(h['first']+1))],rebuilt=h['rebuilt'],why='rebuilt after an empty spell' if h['rebuilt'] else 'first seen in photos or height data')
        else:
            sc,k=split.get(i,(0,None));o['look']=sc>=SPLIT;w=wsf(p['lat'],p['lng'])
            if sc>=SPLIT and rose(i,k):o.update(year=min(2026,round((D[k-1]+D[k])/2+1-.5)),span=[int(D[k-1]),min(2026,math.ceil(D[k]+1))],rebuilt=True,why='taller, different house since about then')
            else:o.update(year=max(1985,min(2012,(w or 2005)+1)) if w else 2005,span=[1985 if not w else max(1985,w-3) if w>1985 else 1970,2012],why='already there in the first photo; year from the settlement record')
        built=o['span'][0] if h['empty'] is not None or o['rebuilt'] else 0;v=p['y']['2023'].get('1.0');q=v and v[4] and v[1]>=.12
        o['first']=h['first'];o['ht']=v[4] if q else None
        late=(h['empty'] is not None and h['first']>=2022.4) or (o['rebuilt'] and h['empty'] is None and D[split[i][1]]>2023.3)
        o['late']=late;o['floors']=fl(v[4]) if q else None
        o['conf']='measured' if q and not late else 'copied';o['weak']=bool(small or (q and v[1]<.3) or h['sure']<1 or (o.get('look') and not o['rebuilt']))
    G=[o for o in out if o.get('floors') and o['conf']=='measured' and not o['weak']]
    xy=lambda o:np.array([o['lat']*110850,o['lng']*97799])
    X=np.array([xy(o) for o in G]) if G else np.zeros((0,2));new=np.array([o['year']>=2019 for o in G],bool);F=np.array([o['floors'] for o in G]);A=np.array([o['sqm'] for o in G])
    for o in out:
        if o['conf']!='copied':continue
        k=np.hypot(*(X-xy(o)).T) if len(X) else np.array([]);sim=(A/o['sqm']<1.6)&(A/o['sqm']>.6) if len(X) else k
        pick=None
        for m in ((new&sim&(k<400),new&(k<800),new) if o['late'] else (sim&(k<120),k<250)):
            if len(X) and m.sum()>=3:pick=m;break
        est=int(np.median(F[pick])) if pick is not None else None
        if o['late']:
            # the height data may show walls half way up: never go below what was measured
            o['floors']=max(est or 0,o['floors'] or 0) or None;o['why']+='; newer than the height data, floors from recent houses nearby'
        else:o['floors']=est;o['why']+='; height not readable, floors from houses nearby'
        if not o['floors']:o['conf']='not known'
    for o in out:
        r=records.get((a,o['lat'],o['lng'])) if records else None
        if r:o.update(floors=r['floors'],conf='records',paper_year=int(r['date'][:4]),why='occupation certificate')
        c=o['conf'];o['spread']=SPREAD['records' if c=='records' else 'copied' if c=='copied' else 'unknown' if c=='not known' else 'weak' if o.get('weak') else 'measured']
    return out
if __name__=='__main__':
    read,ft,outd=sys.argv[1:4];os.makedirs(outd,exist_ok=True)
    for a in json.load(open(H+'/areas.json')):
        o=area(a,read,ft);json.dump(o,open(f'{outd}/{a}.json','w'));print(a,len(o),collections.Counter((x['conf'],x.get('floors')) for x in o).most_common(12),'rebuilt',sum(x['rebuilt'] for x in o),flush=True)
