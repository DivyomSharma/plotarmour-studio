import sys,os
from PIL import Image,ImageFilter
import numpy as np
import oidn
src,dst=sys.argv[1:3]
img=Image.open(src).convert('RGB')
rgb=np.ascontiguousarray(np.asarray(img,dtype=np.float32)/255)
# OIDN RT on linear display-referred values; return to sRGB after filtering.
linear=np.ascontiguousarray(np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4),dtype=np.float32)
out=np.zeros_like(linear)
h,w=linear.shape[:2]
d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,"RT")
oidn.SetSharedFilterImage(f,"color",linear,oidn.FORMAT_FLOAT3,w,h)
oidn.SetSharedFilterImage(f,"output",out,oidn.FORMAT_FLOAT3,w,h)
oidn.CommitFilter(f);oidn.ExecuteFilter(f)
err=oidn.GetDeviceError(d)
if err: raise RuntimeError(f'OIDN error {err}')
oidn.ReleaseFilter(f);oidn.ReleaseDevice(d)
out=np.clip(out,0,1)
rgb2=np.where(out<=.0031308,out*12.92,1.055*out**(1/2.4)-.055)
im=Image.fromarray(np.uint8(np.clip(rgb2*255,0,255)),'RGB').filter(ImageFilter.UnsharpMask(radius=1.0,percent=65,threshold=3))
if dst.endswith('.webp'):im.save(dst,quality=87,method=6)
else:im.save(dst)
