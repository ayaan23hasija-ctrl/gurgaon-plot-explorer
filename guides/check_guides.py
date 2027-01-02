"""Checks every built page: each project link opens a real card, and the price, status and name shown equal that card."""
import json,re,glob,html,os,urllib.parse as u
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P=json.load(open('sector_projects.json'));S=json.load(open('society_details.json'));bad=0;n=0
for f in sorted(glob.glob('guides/*.html')):
    t=open(f).read()
    if 'noindex' not in t or re.search('99acres|magicbricks|MagicBricks|>None|: None|\\{',t.split('</head>')[1]):print('TEXT',f,re.findall('.{40}(?:99acres|magicbricks|None|\\{).{20}',t,re.I)[:2]);bad+=1
    for h,body in re.findall(r'<a href="\.\./\?p=([^"]+)"[^>]*>(.*?)</a>',t):
        s,i=u.unquote(html.unescape(h)).split('|');p=next((p for p in P.get(s,[]) if p['id']==i),None);n+=1
        if not p:print('NO CARD',f,h);bad+=1;continue
        b=html.unescape(body)
        if p['name'] not in b and not (len(b)>3 and p['name'].startswith(b)):print('NAME',f,p['name'],b[:60]);bad+=1
        m=re.search('<strong>(.*?)</strong>',b)
        want=S.get(p['name'],{}).get('price') or dict(map(tuple,(r[:2] for r in p['rows']))).get('Asking price') or p.get('price')
        q=lambda x:re.sub('[–—]|to|₹| ','',x or '')
        if m and q(m.group(1))!=q(want):print('PRICE',f,p['name'],m.group(1));bad+=1
        m=re.search('<i[^>]*>(.*?)</i>',b)
        if m and m.group(1)!=p['st']:print('STATUS',f,p['name']);bad+=1
    for h in re.findall(r'href="([\w-]+\.html)"',t):
        if not os.path.exists('guides/'+h):print('LINK',f,h);bad+=1
print(n,'links checked,',bad,'problems')
