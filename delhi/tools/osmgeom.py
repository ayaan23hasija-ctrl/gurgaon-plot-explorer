import json,re
from shapely.geometry import LineString,Polygon,MultiPolygon
from shapely.ops import polygonize,unary_union,linemerge
def geom(e):
  if e['type']=='relation' and 'members' not in e:return None
  if e['type']=='way':
    c=[(p['lon'],p['lat']) for p in e['geometry']]
    return Polygon(c).buffer(0) if len(c)>3 and c[0]==c[-1] else None
  def rings(role):
    ls=[LineString([(p['lon'],p['lat']) for p in m['geometry']]) for m in e['members'] if m['type']=='way' and m.get('geometry') and (m['role']==role or (role=='outer' and m['role']==''))and len(m['geometry'])>1]
    return list(polygonize(unary_union(ls))) if ls else []
  o=rings('outer'); 
  if not o:return None
  g=unary_union(o);i=rings('inner')
  return g.difference(unary_union(i)).buffer(0) if i else g
