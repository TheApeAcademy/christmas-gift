import numpy as np,sys
from PIL import Image
# paints the hearth fire: fire.py in.png out.png  baseX baseY topY (fractions, from the top)  seed
src,out,bx,by,ty,seed=sys.argv[1],sys.argv[2],*map(float,sys.argv[3:7])
im=Image.open(src).convert('RGB'); W,H=im.size; a=np.asarray(im).astype(np.float32)/255
rg=np.random.default_rng(int(seed)); G=rg.random((256,256)).astype(np.float32)
def vn(x,y):
    xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); u=x-xi; v=y-yi; u=u*u*(3-2*u); v=v*v*(3-2*v); g=lambda i,j:G[j%256,i%256]
    return (g(xi,yi)*(1-u)+g(xi+1,yi)*u)*(1-v)+(g(xi,yi+1)*(1-u)+g(xi+1,yi+1)*u)*v
def fbm(x,y,o=5): return sum(vn(x*2**k+k*17,y*2**k+k*31)*.5**k for k in range(o))/1.94
hh=(by-ty)*H; Y,X=np.mgrid[0:H,0:W].astype(np.float32); v=(by*H-Y)/hh; u=(X-bx*W)/hh
m=(v>-.1)&(v<1.35)&(abs(u)<.9); uu,vv=u[m],v[m]; heat=np.zeros_like(uu)
for cx,ht,w,s in((-.16,.72,.13,1),(.02,1.0,.17,2),(.19,.8,.13,3),(-.29,.42,.10,4),(.31,.45,.10,5),(.09,.6,.12,6)):
    q=np.clip(vv/ht,0,1.3); warp=(fbm(uu*4.5+s*9,vv*2.6-s*5)-.5)*(.10+.50*q)
    x=(uu-cx+warp)/(w*(1.05-q*.92+.05)*np.sqrt(np.clip(q*5+.35,0,1))+1e-4)
    f=np.exp(-x*x*1.3)*np.clip(1.08-q,0,1)**.62*np.clip(vv*9+.5,0,1); f*=.62+.62*fbm(uu*9+s*3,vv*4+s*7,4)
    heat=1-(1-heat)*(1-np.clip(f,0,1)*.92)
h=np.clip((heat-.10)/.86,0,1); ramp=np.stack([np.interp(h,[0,.2,.45,.75,1],c) for c in([0,.42,.95,1.0,1.0],[0,.06,.32,.66,.90],[0,.0,.02,.13,.52])],-1)
L=np.zeros_like(a); L[m]=ramp; cov=np.zeros((H,W,1),np.float32); cov[m]=(h**.7*.8)[:,None]
def blur(z,s):
    im=[Image.fromarray(z[...,k]).resize((max(1,int(W/s)),max(1,int(H/s))),Image.BILINEAR).resize((W,H),Image.BICUBIC) for k in range(3)]; return np.stack([np.asarray(i) for i in im],-1)
glow=blur(L,hh/14)*.20+blur(L,hh/3.5)*.30
r=a*(1-cov)+L; r=1-(1-np.clip(r,0,1))*(1-np.clip(glow*np.array([1,.55,.2]),0,1))
Image.fromarray((np.clip(r,0,1)*255).astype('uint8')).save(out)
