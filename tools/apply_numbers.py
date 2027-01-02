"""Writes street and house numbers read from a colony plan into the plot files.
   Usage: python3 tools/apply_numbers.py research/numbers/<file>.json
   File: {"area_file": "...", "source_file": "...", "rows": [[plot_id, lng, lat, street, number, how]]}  how: plan | sequence
   Every row names the plot id and its middle point, because some ids are used twice."""
import json,sys,os
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def mid(g):
    if not g or not g.get('coordinates') or not g['coordinates'][0]: return None
    r=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0]
    r=r[:-1];return sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r)
j=json.load(open(sys.argv[1]));ap=os.path.join(root,j['area_file']);d=json.load(open(ap));src=os.path.join(root,j['source_file']);G=json.load(open(src))
n=c=0
for pid,x,y,st,no,how in j['rows']:
    hit=[f for f in d if f['p'].get('pid')==pid and mid(f['g']) and abs(mid(f['g'])[0]-x)<2e-5 and abs(mid(f['g'])[1]-y)<2e-5]
    assert len(hit)==1,(pid,len(hit))
    p=hit[0]['p'];old=(p.get('str'),str(p.get('hn2') or p.get('n') or ''))
    p['str']=st;p['hn2']=no;p['n']=no
    if how=='sequence':p['ns']='sequence'
    else:p.pop('ns',None)
    n+=1;c+=old!=('','') and old!=(st,no)
    h2=[f for f in G['features'] if f['properties'].get('plot_id')==pid and mid(f['geometry']) and abs(mid(f['geometry'])[0]-x)<2e-5 and abs(mid(f['geometry'])[1]-y)<2e-5]
    for f in h2:f['properties'].update(street=st,house_no=no,plot_number=no,plot_number_source='approved layout plan' if how=='plan' else 'worked out from the sequence on the approved layout plan')
sep=(',',':')
json.dump(d,open(ap,'w'),ensure_ascii=False,separators=sep);json.dump(G,open(src,'w'),ensure_ascii=False,separators=sep)
print('numbered',n,'of which changed from something else',c)
