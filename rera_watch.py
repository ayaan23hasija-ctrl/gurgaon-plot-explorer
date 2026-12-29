#!/usr/bin/env python3
"""Daily HRERA Gurugram watch. Usage: rera_watch.py STATE.json SECTOR_PROJECTS.json REPORT.md
Reads the register and, for every project on the website, its documents, orders and certificates.
Prints changes since STATE.json. Writes STATE.json only if the register was read properly."""
import sys,re,json,html,base64,subprocess,time,datetime
from concurrent.futures import ThreadPoolExecutor
B='https://haryanarera.gov.in/'
def get(u,data=None,n=3):
    for k in range(n):
        a=['curl','-sS','--compressed','-m','90','-w','\n%{http_code}',u]
        if data:a+=['--data',data]
        r=subprocess.run(a,capture_output=True);t=r.stdout.decode('utf8','ignore');b,_,c=t.rpartition('\n')
        if r.returncode==0 and c=='200' and b.strip():return b
        time.sleep(3*(k+1))
    return None
tx=lambda k:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',re.sub('<!--.*?-->','',k,flags=re.S)))).strip()
def register():
    t=get(B+'admincontrol/registered_projects/2')
    if not t:return None
    o={}
    for r in re.findall(r'<tr.*?</tr>',t,re.S):
        c=re.findall(r'<td.*?</td>',r,re.S)
        if len(c)<13:continue
        x=[tx(k) for k in c];i=re.search(r'project_preview_open/(\d+)',r);m=re.search(r"view_corrigendums\((\d+),",r);mc=re.search(r'view_monitoring_cases/([\w=+/%-]+)',r)
        o[x[2] or x[1]]=dict(id=i and i[1],pop=m and m[1],mon=mc and mc[1],reg=re.sub(r'\s*(Lapsed|images/).*','',x[1]).strip(),flag=(re.search(r'Lapsed[\w ]*|[Rr]evoked[\w ]*|[Cc]ancel\w*|[Ss]uspend\w*',x[1]) or [''])[0].strip(),name=x[3],by=x[4],place=x[5],till=x[9],qpr=x[11],corr='Corrigendum' in x[10],oc=bool(x[13]) if len(x)>13 else False)
    return o
def popup(pid,t):
    r=get(B+'assistancecontrol/view_corrigendums_popup','project_id=%s&document_type=%s'%(base64.b64encode(str(pid).encode()).decode().replace('=','%3D'),t))
    try:return [json.loads(json.dumps(v)) for v in json.loads(r)['corrigendum_list']]
    except Exception:return None
KIND={'C':'Corrigendum/Addendum','EXT':'Extension','OC':'Occupation Certificate','PCC':'Part Completion Certificate','CC':'Completion Certificate','cancel_order':'Cancel Order','sale_ban':'Sale Ban'}
def order(e):
    x=[KIND.get(e.get('document_for'),str(e.get('document_for')))]
    if e.get('dispatch_date'):x.append('dated '+e['dispatch_date'][:10])
    if e.get('entry_date'):x.append('uploaded '+e['entry_date'][:10])
    if e.get('remarks'):x.append(re.sub(r'\s+',' ',re.sub(r'\S+@\S+','',e['remarks']))[:200])
    return ' | '.join(x)+' | '+B+'assistancecontrol/view_corrigendum/'+base64.b64encode(str(e['id']).encode()).decode()
def detail(row):
    d={}
    if row['id']:
        t=get(B+'view_project/project_preview_open/'+row['id'])
        if t and 'Document' in t:
            z={}
            for r in re.findall(r'<tr.*?</tr>',t,re.S):
                c=re.findall(r'Document_open/.{10}([\w=]+)',r)
                if c:z[c[0]]=re.sub(r'^\d+ | View Document.*','',tx(r))[:110]
            d['docs']=z
    if row['pop']:
        L=[]
        for t,on in(('C',row['corr']),('OC',row['oc'])):
            if on:
                p=popup(row['pop'],t)
                if p is None:L=None;break
                L+=[order(e) for e in p]
        if L is not None:d['orders']=sorted(set(L))
    if row['mon']:
        t=get(B+'assistancecontrol/view_monitoring_cases/'+row['mon'])
        if t:d['cases']=sorted({' | '.join(x for x in(tx(c) for c in re.findall(r'<td.*?</td>',r,re.S)[1:]) if x)[:220] for r in re.findall(r'<tr.*?</tr>',t,re.S) if '<td' in r}-{''})
    return d
def main(sf,pf,rf):
    try:st=json.load(open(sf))
    except FileNotFoundError:st=None
    R=register();now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5.5))).strftime('%d %b %Y %H:%M IST')
    if not R or len(R)<1000 or(st and len(R)<.97*len(st['reg'])):print('FAILED: register not read properly, rows =',R and len(R));open(rf,'w').write('FAILED: HRERA register not read. State not changed.');return 2
    S=json.load(open(pf));site={}
    for s in S:
        for p in S[s]:
            for l in p.get('links',[]):
                m=re.search(r'preview_open/(\d+)',l[1])
                if m:site.setdefault(m[1],[]).append(s+': '+p['name'])
    K=[k for k,v in R.items() if v['id'] in site]
    with ThreadPoolExecutor(6) as ex:D=dict(zip(K,ex.map(lambda k:detail(R[k]),K)))
    ch={'A':[],'B':[],'C':[]};old=(st or {}).get('det',{});bad=0
    if st:
        for k,v in R.items():
            w=site.get(v['id']);o=st['reg'].get(k);lab=(' + '.join(w[:2]) if w else v['name']+' ('+v['by']+', '+v['place']+')')+' ['+v['reg']+']';url=B+'view_project/project_preview_open/'+str(v['id'])
            if not o:ch['B'].append('NEW REGISTRATION '+lab+', valid to '+v['till']+' '+url);continue
            for f,n in(('flag','status mark'),('till','valid-till date'),('reg','registration number'),('corr','corrigendum/order link'),('oc','OC/CC link'),('name','name'),('by','promoter')):
                if o[f]!=v[f]:ch['A' if w else 'B'].append('%s: %s changed from "%s" to "%s" %s'%(lab,n,o[f],v[f],url))
            if o['qpr']!=v['qpr']:ch['C'].append('%s: quarterly report now "%s"'%(lab,v['qpr']))
        for k in st['reg']:
            if k not in R:ch['A'].append('REMOVED FROM REGISTER '+st['reg'][k]['name']+' ['+st['reg'][k]['reg']+']')
        for k in K:
            w=' + '.join(site[R[k]['id']][:2])
            for f in('orders','cases','docs'):
                a,b=old.get(k,{}).get(f),D[k].get(f)
                if a is None or b is None:continue
                for x in b:
                    if x not in a:ch['A' if f!='docs' else 'C'].append('%s: new %s: %s'%(w,{'orders':'order or certificate','cases':'monitoring case entry','docs':'document'}[f],b[x] if f=='docs' else x))
    for k in K:
        z={**old.get(k,{}),**D[k]};bad+= not D[k].get('docs');D[k]=z
    det={**old,**D}
    json.dump({'when':now,'reg':R,'det':det},open(sf,'w'),ensure_ascii=False,indent=0,sort_keys=True)
    T='# HRERA watch '+now+'\n\nRegister rows: %d. Website projects checked: %d. Project pages not read: %d.\n'%(len(R),len(K),bad)
    if not st:T+='\nFirst run: starting copy saved, nothing to compare.\n'
    for c,n in(('A','Projects on the website: status, orders, certificates'),('B','Rest of Gurugram: new registrations and status'),('C','New documents and quarterly reports')):
        T+='\n## %s (%d)\n'%(n,len(ch[c]))+''.join('- '+x+'\n' for x in ch[c])
    open(rf,'w').write(T);print(T[:12000]);return 0
if __name__=='__main__':sys.exit(main(*sys.argv[1:4]))
