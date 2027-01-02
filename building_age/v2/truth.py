"""Builds truth.json: houses with an occupation certificate on haryanarera.gov.in, matched to a plot on our map by printed plot number and checked by plot area.
Only plot, floors, date and link are kept. Dates are handwritten on most papers and were read by eye on 2 Jan 2027.
floors = living floors (the open parking level, 'stilt', is not counted; stilt noted separately).
usage: truth.py <folder with reread output> <parsed certificate list>"""
import json,re,sys,base64,collections,hashlib,os
H=os.path.dirname(os.path.abspath(__file__));READ,PARSED=sys.argv[1:3]
link=lambda oc:'https://haryanarera.gov.in/assistancecontrol/view_corrigendum/'+base64.b64encode(oc.encode()).decode()
T=[]
def add(area,names,fl,stilt,date,oc,page,sqm=None):
    for n in names:T.append(dict(area=area,plot=n,floors=fl,stilt=stilt,date=date,link=link(oc),page=page,cert_sqm=sqm,cert=f'{oc}/{page}'))
def rng(p,s):return [f'{p}-{x}' for x in s.replace(' ','').split(',')]
# Westerlies, Sector 108 (ground + 2)
for n,d,pg,a in(('D1-22','2022-10-07',1,210),('D4-32','2022-11-03',3,180),('D1-25','2019-10-19',4,None),('C3-12','2019-10-19',6,None),('C3-14','2019-10-19',9,None),('D1-21','2019-10-19',11,None),('D1-19','2019-10-19',13,None),('D1-20','2019-10-19',16,None),('C2-11','2019-11-01',18,None),('C2-14','2019-11-01',20,None)):add('westerlies',[n],3,0,d,'588',pg,a)
# Emerald Hills, Sector 62/65 (ground + 2). 'Topaz' 2016 papers are left out: their numbers repeat by type. J-57, 59, 61, 63, 67 are left out: two papers with different dates.
E=lambda oc,pg,d,p,s:add('emerald',rng(p,s),3,0,d,oc,pg)
E('626',1,'2016-11-16','J','1,2,3,4,5,6,7,8,9,10,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,58,60,62,64,65,66');E('626',3,'2016-11-16','J','37')
E('626',5,'2019-05-09','A','64');E('626',7,'2019-05-09','A','65,67,69');E('626',9,'2019-05-09','A','66,68,70')
for pg,n in((11,71),(13,72),(15,73),(17,74),(19,75),(21,76)):E('626',pg,'2019-05-09','A',str(n))
for pg,p,s in((2,'A','93'),(4,'A','94'),(6,'A','95'),(8,'A','97'),(10,'C','1,37'),(12,'C','2,4,38,40,42,47'),(14,'C','3,5,39,41,43,46,48'),(16,'C','6'),(18,'C','49'),(20,'T','86'),(22,'T','95'),(24,'T','103,105,107,109'),(26,'T','104,106,108')):E('627',pg,'2018-05-30',p,s)
E('627',30,'2016-06-09','I','1,6');E('627',34,'2016-06-09','I','33');E('627',38,'2016-06-09','I','3,19,24,34,37,38,56,57,75,76,86')
E('627',36,'2016-06-09','J','12,13,14,15,16,17,18,21,22,23,24,25,26,27,80,81,84,85,86,87');E('627',40,'2016-06-09','J','11,19,20,82,83,88')
E('627',42,'2019-01-17','T','91');E('627',44,'2019-01-17','T','93')
E('628',11,'2019-09-18','T','126');E('628',12,'2019-09-18','T','112,114,116,118,120,122,124');E('628',13,'2019-09-18','T','113,115,117,119,121,123,125')
for pg,p,s in((14,'A','9,11,15,17,24,26,28,30,32,101'),(14,'C','8,10'),(16,'A','8,10,12,14,16,18,23,25,27,29,31,102'),(16,'C','9'),(18,'A','7,22,100'),(20,'C','11'),(22,'A','103,105,107'),(24,'A','104,106'),(26,'A','80,82'),(26,'C','24,26,22,20,18'),(28,'A','79,81'),(28,'C','17,19,21,23,25'),(30,'A','78'),(30,'C','16'),(32,'A','83'),(32,'C','27,44')):E('628',pg,'2018-12-03',p,s)
# Anant Raj Estate block E, Sector 63A (stilt + 3)
R=lambda pg,d,s:add('anantraj',['E-%02d'%int(x) for x in s.split(',')],3,1,d,'1552',pg)
for a in((1,'2021-10-27','1'),(4,'2019-03-27','5'),(6,'2022-04-25','7'),(7,'2022-04-25','8'),(8,'2019-07-08','9'),(10,'2019-07-08','10'),(12,'2018-11-28','11'),(14,'2017-12-29','12'),(16,'2017-12-29','14'),(18,'2018-11-28','15'),(20,'2019-01-11','16'),(23,'2019-01-11','18,20,24,26'),(25,'2018-11-28','19,23,25'),(27,'2019-01-11','21'),(29,'2019-01-11','22'),(31,'2021-12-29','28,30,32,34,36'),(34,'2020-05-29','41'),(37,'2020-05-29','43'),(43,'2022-11-04','27,29,31,33,35')):R(*a)
add('anantraj',['E-44'],4,1,'2025-05-19','1552',39,338.184)
# DLF: one house per paper, stilt + 4
D={}
D.update({('1141',p):'2024-06-07' for p in(1,3,5,7)});D.update({('1141',p):'2024-03-18' for p in(9,11,13,15,17)});D.update({('1141',p):'2023-12-06' for p in range(19,48,2)});D.update({('1141',p):'2024-06-21' for p in(49,51,53,55)})
D[('1402',1)]='2023-12-01';D.update({('1402',p):'2023-12-04' for p in range(5,30,2)})
D.update({('1403',p):d for p,d in((1,'2023-12-01'),(3,'2023-07-04'),(5,'2023-07-04'),(7,'2023-08-23'),(9,'2023-08-23'),(11,'2023-08-23'),(13,'2023-08-23'),(15,'2024-10-07'),(17,'2023-06-01'),(19,'2024-10-07'),(21,'2024-06-24'))})
D.update({('1413',p):'2024-06-14' for p in(1,3)});D.update({('1413',p):'2024-06-21' for p in range(5,28,2)})
D.update({('1773',p):'2023-05-25' for p in range(1,7)});D.update({('1773',p):'2023-07-26' for p in range(7,12)})
D.update({('994',p):d for p,d in((1,'2024-03-04'),(2,'2023-12-13'),(3,'2023-12-13'),(4,'2023-12-18'),(5,'2023-12-13'),(6,'2023-12-18'),(7,'2023-12-18'),(8,'2024-03-04'),(9,'2024-06-21'),(10,'2024-06-21'),(11,'2023-12-13'),(12,'2023-12-13'),(13,'2023-12-18'))})
D.update({('998',p):'2023-07-26' if p in(7,8,9,12) else '2023-09-11' if p==18 else '2023-05-25' for p in range(1,19)})
D.update({('999',p):'2023-05-25' if p in(1,2,3,4,5,6,7,11,12,13) else '2023-09-11' if p==18 else '2023-07-26' for p in range(1,19)})
FIX={('1402',29):'5041',('1141',35):'D7/3',('999',8):'E16/11',('999',14):'E16/18',('999',16):'E17/12',('999',18):'E17/21'}
AV={'WA':'West Avenue ','NA':'North Avenue ','SA':'South Avenue ','EA':'East Avenue ','NCA':'North Central Avenue '}
for o in json.load(open(PARSED)):
    k=(o['oc'],o['page'])
    if k not in D:continue
    m=re.search(r'[Pp]lot\s*N?o?s?\.?\W*([A-Z0-9][A-Z0-9/\-]*)',o['subj']);n=FIX.get(k) or m.group(1);ar=re.search(r'Area\W*([\d.]+)',o['subj']);ar=float(ar.group(1)) if ar else None
    area={'1141':'alameda','1402':'dlf4','1403':'dlf4'}.get(k[0],'gardencity')
    if area!='dlf4':
        n=re.sub(r'^([A-Z])-(\d)',r'\1\2',n);a,b=n.split('/');n=AV[a]+b if a in AV else n
    add(area,[n],4,1,D[k],k[0],k[1],ar)
# match to the map
out=[];bad=[]
M={}
for a in {t['area'] for t in T}:
    M[a]=collections.defaultdict(list)
    for r in json.load(open(f'{READ}/{a}.json')):M[a][re.sub(r'(?<=-)0+(?=\d)','',r['n']).upper()].append(r)
for t in T:
    c=M[t['area']].get(re.sub(r'(?<=-)0+(?=\d)','',t['plot']).upper(),[])
    if len(c)!=1:bad.append((t['area'],t['plot'],'not on map' if not c else f'{len(c)} plots with this number'));continue
    r=c[0];t.update(lat=r['lat'],lng=r['lng'],map_sqm=r['area'])
    if t['cert_sqm'] and abs(t['cert_sqm']/r['area']-1)>.1:bad.append((t['area'],t['plot'],f"area differs: paper {t['cert_sqm']} map {r['area']}"));continue
    out.append(t)
# split by certificate date batch within colony, so that houses built and certified together never sit on both sides
G=collections.defaultdict(list)
for t in out:G[(t['area'],t['cert'] if t['area'] in('emerald','anantraj','westerlies') else t['plot'].split('/')[0] if '/' in t['plot'] else t['plot'][:2] if t['area']=='dlf4' else t['plot'].rsplit(' ',1)[0])].append(t)
side=collections.Counter()
for k in sorted(G,key=lambda k:(-len(G[k]),hashlib.md5(str(k).encode()).hexdigest())):
    a=k[0];s='tune' if side[a,'tune']<=side[a,'test'] else 'test'
    if len(G[k])>=10 and side[a,'tune']==0==side[a,'test']:s='tune'
    for t in G[k]:t['set']=s;t['group']='|'.join(k)
    side[a,s]+=len(G[k])
json.dump(out,open(f'{H}/truth.json','w'),indent=0);print(len(T),'papers x plots;',len(out),'matched;',side);print('left out',len(bad),bad)
