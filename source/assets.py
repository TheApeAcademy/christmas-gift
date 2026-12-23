import cv2,numpy as np,sys,os,json
from post import load
O='/home/claude/noel/img'; os.makedirs(O,exist_ok=True)
Q=lambda q:[cv2.IMWRITE_WEBP_QUALITY,q]
def sky():
    W,H=1800,1500; y=np.linspace(0,1,H)[:,None]; x=np.linspace(0,1,W)[None,:]; rng=np.random.default_rng(3)
    top=np.array([26,12,6.]);mid=np.array([62,30,15.]);hor=np.array([122,74,44.])
    t=np.clip(y/.62,0,1)**1.3; u=np.clip((y-.45)/.55,0,1)
    im=(top*(1-t[...,None])+mid*t[...,None]); im=im*(1-u[...,None]**1.5)+hor*(u[...,None]**1.5); im=np.repeat(im,W,1).astype(np.float32)
    def fbm(sx,sy,o=5):
        a=np.zeros((H,W),np.float32); am=1;tot=0
        for i in range(o): g=rng.random((int(sy*2**i)+2,int(sx*2**i)+2)).astype(np.float32); a+=am*cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC); tot+=am; am*=.5
        return a/tot
    mx,my,R=int(W*.615),int(H*.33),int(H*.103)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); d=np.hypot(xx-mx,yy-my)
    cl=np.clip((fbm(3,7)-.47)*4,0,1)*np.clip(1-np.abs(y-.5)*1.7,0,1)
    im+=(cl*(6+70*np.exp(-d/(R*3.2))))[...,None]*np.array([1.0,.86,.72])
    im+=(np.exp(-np.maximum(0,d-R)/(R*1.0))*84+np.exp(-np.maximum(0,d-R)/(R*3.4))*42)[...,None]*np.array([.92,.92,.88])
    st=np.zeros((H,W),np.float32)
    for i in range(1100):
        px,py=rng.integers(4,W-4),int(rng.random()**1.25*H*.86); b=rng.random()**5
        cv2.circle(st,(int(px)*16,py*16),int((.45+1.15*b)*16),float(60+195*b),-1,cv2.LINE_AA,4)
    st=st+cv2.GaussianBlur(st,(0,0),2.2)*.9; im+=(st*np.clip((d-R*1.25)/(R*1.6),0,1)*(1-cl*.8))[...,None]*np.array([1,.97,.92])
    # moon
    nz=np.sqrt(np.clip(1-(d/R)**2,0,1)); m=fbm(16,13,5); mar=np.clip((cv2.GaussianBlur(fbm(9,7.5,3),(0,0),3)-.47)*7,0,1)
    al=242-50*mar+(m-.5)*70
    for i in range(70):
        a,rr=rng.random()*6.28,np.sqrt(rng.random())*R*.93; cx,cy=mx+np.cos(a)*rr,my+np.sin(a)*rr; cr=R*(.012+.06*rng.random()**3); q=np.hypot(xx-cx,yy-cy)/cr
        al+=np.where(q<1,-15*(1-q),0)+13*np.exp(-((q-1.05)/.16)**2)+ (9*np.exp(-q/2.4) if cr>R*.035 else 0)
    al=al*(.60+.40*nz**.5); disc=np.clip(R-d+.5,0,1)[...,None]
    im=im*(1-disc)+np.clip(al,0,255)[...,None]*np.array([.90,.97,1.0])*disc
    im+=rng.normal(0,1.3,(H,W,1)); cv2.imwrite(O+'/sky.webp',np.clip(im,0,255).astype(np.uint8),Q(84)); print('moon',mx/W,my/H,R/H)
def layers():
    f,_=load('f/forest.exr'); f=f[180:700]; a=f[...,3].astype(np.float32); a[-70:]*=np.linspace(1,0,70)[:,None]; f[...,3]=a; cv2.imwrite(O+'/forest.webp',f,Q(80))
    for n in 'AB': r,_=load(f'f/h{n}.exr'); cv2.imwrite(O+f'/tree{n}.webp',r[380:],Q(82))
    r,_=load('f/wA.exr'); cv2.imwrite(O+'/wide.webp',r[190:],Q(80))
def gift(names):
    for i,p in names:
        r,_=load(p,bloom=.085); ra=r[...,3].astype(np.float32)/255; r=r[...,:3]; h,w=r.shape[:2]
        fx=np.clip(np.minimum(np.arange(w),w-1-np.arange(w))/(w*.09),0,1); fy=np.clip(np.minimum(np.arange(h),h-1-np.arange(h))/(h*.09),0,1); s=lambda v:v*v*(3-2*v)
        a=(s(fx)[None,:]*s(fy)[:,None]*ra*255).astype(np.uint8); im=np.dstack([r,a])
        if i!='G': im=cv2.resize(im,(560,int(560*h/w)),interpolation=cv2.INTER_AREA)
        cv2.imwrite(O+f'/{"gift" if i=="G" else "g"+i}.webp',im,Q(84 if i=='G' else 74))
def sleigh(d):
    fr=[load(f'{d}/s{i:02d}.exr')[0] for i in range(16)]; h,w=fr[0].shape[:2]; W=720; H=int(h*W/w); S=np.zeros((H*4,W*4,4),np.uint8)
    for i,x in enumerate(fr): S[i//4*H:(i//4+1)*H,i%4*W:(i%4+1)*W]=cv2.resize(x,(W,H),interpolation=cv2.INTER_AREA)
    cv2.imwrite(O+'/sleigh.webp',S,Q(82)); print('sleigh',W,H)
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='sky': sky()
        if a=='layers': layers()
        if a=='gift': gift([('G','f/G00.exr')]+[(f'{i:02d}',f'f/g{i:02d}.exr') for i in range(28) if os.path.exists(f'f/g{i:02d}.exr')])
        if a.startswith('sleigh'): sleigh(a.split(':')[1])
