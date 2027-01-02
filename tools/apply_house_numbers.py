"""Writes street names and house numbers read from an approved layout plan into the plot files (house numbers chat).
   Usage: python3 tools/apply_house_numbers.py research/numbers/<file>.json
   File: {"area_file","source_file","source","rows":[{pid,lng,lat,street,number,how,old,new,kind,basis}], ...}
     street or number may be null = leave that part as it is.  how: printed | counted
   Each row names the plot id and its middle point, because some ids are used twice. Nothing is moved, added or removed."""
import json,sys,os
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def mid(g):
    if not g or not g.get('coordinates') or not g['coordinates'][0]: return None
    r=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
    r=r[:-1];return sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r)
def near(g,x,y):
    m=mid(g);return m and abs(m[0]-x)<2e-6 and abs(m[1]-y)<2e-6
j=json.load(open(sys.argv[1]));ap=os.path.join(root,j['area_file']);d=json.load(open(ap));sp=os.path.join(root,j['source_file']);G=json.load(open(sp))
n=0
for o in j['rows']:
    hit=[f for f in d if f['p'].get('pid')==o['pid'] and near(f['g'],o['lng'],o['lat'])]
    assert len(hit)==1,(o['pid'],len(hit))
    p=hit[0]['p']
    if o.get('street'):p['str']=o['street']
    if o.get('number'):
        p['hn2']=o['number'];p['n']=o['number']
        if o['how']=='counted':p['ns']='sequence'
        else:p.pop('ns',None)
    n+=1
    for f in G['features']:
        if f['properties'].get('plot_id')==o['pid'] and near(f['geometry'],o['lng'],o['lat']):
            q=f['properties']
            if o.get('street'):q['street']=o['street']
            if o.get('number'):q.update(house_no=o['number'],plot_number=o['number'],plot_number_source='approved layout plan' if o['how']=='printed' else 'worked out from the sequence on the approved layout plan')
sep=(',',':')
json.dump(d,open(ap,'w'),ensure_ascii=False,separators=sep);json.dump(G,open(sp,'w'),ensure_ascii=False,separators=sep)
print('plots written',n)
