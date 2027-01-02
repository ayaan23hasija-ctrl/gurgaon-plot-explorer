"""Crop the plan. usage: python3 -I crop.py <plan.png> x0 y0 x1 y1 out.jpg [scale]   (plan pixel coordinates; output is upscaled)"""
import sys,cv2
im=cv2.imread(sys.argv[1]); x0,y0,x1,y1=map(int,sys.argv[2:6]); sc=float(sys.argv[7]) if len(sys.argv)>7 else min(3.0,1900/max(x1-x0,y1-y0))
c=im[max(y0,0):y1,max(x0,0):x1]; cv2.imwrite(sys.argv[6],cv2.resize(c,None,fx=sc,fy=sc,interpolation=cv2.INTER_CUBIC if sc>1 else cv2.INTER_AREA)); print('scale',round(sc,2))
