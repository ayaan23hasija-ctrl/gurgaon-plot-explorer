import json,math,collections,numpy as np
ROOT='/home/claude/gurgaon-plot-explorer'
def load(ph): return json.load(open(f'{ROOT}/areas/gpt_dlf_phase_{ph}.json'))
def ring(g):
    if not g or not g.get('coordinates') or not g['coordinates'][0]: return None
    r=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
    return np.array(r,float)
def merc(ll):
    ll=np.asarray(ll,float); x=ll[...,0]*20037508.342789244/180
    y=np.log(np.tan((90+ll[...,1])*math.pi/360))/(math.pi/180)*20037508.342789244/180
    return np.stack([x,y],-1)
def mid(g):
    r=ring(g)
    if r is None: return None
    r=r[:-1]; return r.mean(0)
