"""Dated Esri Wayback photos of the test areas, saved as one picture per real photo date (zoom 18, about 0.5 m).
Only the small test areas are fetched. dates.json: area -> photo date -> [[release date, release id, resolution], ...]"""
import sys,json,os,concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import wayback as w
from rebuild_box import BOX
# dates that belong to the zoom 17 layer although a different, undated zoom 18 picture also exists (checked 2 Jan 2027)
Z17={('anantraj','2014-08-25'),('anantraj','2017-09-28'),('anantraj','2018-06-03')}
def main(dates,out):
    D=json.load(open(dates));os.makedirs(out,exist_ok=True)
    for a,b in BOX.items():
        for d,v in sorted(D[a].items()):
            f=f'{out}/{a}_{d}.jpg'
            if os.path.exists(f):continue
            im=w.mosaic(v[-1][1],b,18)
            if (a,d) in Z17 or sum(im.resize((8,8)).convert('L').getdata())<64*6:im=w.mosaic(v[-1][1],b,17).resize(im.size)      # old photos exist only at zoom 17 (about 1 m)
            im.save(f,quality=92);print(a,d,im.size,flush=True)
    print('ALL')
if __name__=='__main__':main(*sys.argv[1:3])
