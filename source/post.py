import os; os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,sys,OpenEXR
def rd(p):
    ch=OpenEXR.File(p).parts[0].channels; k=[c for c in ch if ch[c].pixels.ndim==3]
    return ch[k[0]].pixels[...,[2,1,0,3]] if k else np.dstack([ch[c].pixels for c in 'BGRA'])
def aces(x): return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)
def load(p,exp=1.0,bloom=.085):
    im=rd(p).astype(np.float32); c=im[...,:3]*exp; a=np.clip(im[...,3:4],0,1)
    h,w=c.shape[:2]; s=max(1,w//400); sm=cv2.resize(np.maximum(0,np.minimum(c,12)-1.0),(w//s,h//s),interpolation=cv2.INTER_AREA)
    u=w/s/400; g=sum(k*cv2.GaussianBlur(sm,(0,0),r*u) for k,r in ((.5,2),(.35,6),(.25,18)))
    g=cv2.resize(g,(w,h),interpolation=cv2.INTER_LINEAR)*bloom*4
    c=c+g; a=np.clip(np.maximum(a,g.max(2,keepdims=True)*1.3),0,1)
    t=aces(c*.8)**(1/2.2)
    un=np.where(a>1e-3,np.clip(aces(c/np.maximum(a,1e-3)*.8),0,1)**(1/2.2),0)
    return (np.dstack([un,a])*255+.5).astype(np.uint8),(t*255+.5).astype(np.uint8)
if __name__=='__main__':
    r,_=load(sys.argv[1]); bg=np.zeros_like(r[...,:3]); bg[:]=(46,24,12); a=r[...,3:]/255.; cv2.imwrite(sys.argv[2],(r[...,:3]*a+bg*(1-a)).astype(np.uint8))
