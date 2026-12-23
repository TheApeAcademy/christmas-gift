import bpy, bmesh, math, random, json, sys
from mathutils import Vector, Matrix, noise
a=sys.argv; MODE=a[1]; SC=float(a[2]); SPP=int(a[3]); OUT=a[4]; EXTRA=a[5:] 
R=random.Random(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=S.collection
S.render.engine='CYCLES'; cy=S.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'
cy.use_adaptive_sampling=True; cy.adaptive_threshold=0.03; cy.max_bounces=5; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transmission_bounces=2; cy.sample_clamp_indirect=4; cy.caustics_reflective=False; cy.caustics_refractive=False
S.render.film_transparent=True; S.render.use_persistent_data=True
S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_mode='RGBA'; S.render.image_settings.color_depth='16'

def mat(name,color=(1,1,1),rough=.5,metal=0,emit=None,es=0,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    for n,v in k.items(): b.inputs[n.replace('_',' ')].default_value=v
    return m
def obj(name,me,m=None,loc=(0,0,0),coll=None):
    o=bpy.data.objects.new(name,me); (coll or C).objects.link(o); o.location=loc
    if m: me.materials.append(m)
    return o
def mesh(name,v,f):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); return me
def prim(fn,name,m,loc=(0,0,0),smooth=True,**k):
    bm=bmesh.new(); fn(bm,**k); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth: me.shade_smooth()
    return obj(name,me,m,loc)

# ---------- materials
def snowy(name,base,lo,hi,fog=False):
    """needles that carry frost on whatever faces up"""
    m=mat(name,base,.6); nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    g=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'],s.inputs[0])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.6; L.new(g.outputs['Position'],n.inputs['Vector'])
    ad=N.new('ShaderNodeMath'); ad.operation='ADD'; L.new(s.outputs[2],ad.inputs[0]); L.new(n.outputs[0],ad.inputs[1])
    r=N.new('ShaderNodeMapRange'); r.inputs[1].default_value=lo; r.inputs[2].default_value=hi; L.new(ad.outputs[0],r.inputs[0])
    oi=N.new('ShaderNodeObjectInfo'); hs=N.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value=(*base,1)
    mr=N.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.45; mr.inputs[4].default_value=1.5; L.new(oi.outputs['Random'],mr.inputs[0]); L.new(mr.outputs[0],hs.inputs['Value'])
    mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(r.outputs[0],mx.inputs[0]); L.new(hs.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.78,.84,.95,1); L.new(mx.outputs[2],b.inputs['Base Color'])
    if fog:
        cd=N.new('ShaderNodeCameraData'); f=N.new('ShaderNodeMapRange'); f.inputs[1].default_value=18; f.inputs[2].default_value=95; f.inputs[4].default_value=.93; L.new(cd.outputs['View Distance'],f.inputs[0])
        e=N.new('ShaderNodeEmission'); e.inputs[0].default_value=(.045,.075,.16,1); ms=N.new('ShaderNodeMixShader'); L.new(f.outputs[0],ms.inputs[0]); L.new(b.outputs[0],ms.inputs[1]); L.new(e.outputs[0],ms.inputs[2]); L.new(ms.outputs[0],N['Material Output'].inputs[0])
    return m
needle=snowy('needle',(.014,.058,.03),1.02,1.42)
farneedle=snowy('far',(.012,.035,.03),1.0,1.35,fog=True)
bark=mat('bark',(.05,.03,.02),.95)

# ---------- fir built from an instanced twig
def twig(name,m,n=150,L=.42,seed=1):
    r=random.Random(seed); v=[];f=[]
    def spike(p,d,l,w):
        d=d.normalized(); q=d.to_track_quat('Z','Y'); i=len(v)
        for k in range(3):
            t=k*2.094; v.append(p+q@Vector((math.cos(t)*w,math.sin(t)*w,0)))
        v.append(p+d*l); f.extend([(i,i+1,i+3),(i+1,i+2,i+3),(i+2,i,i+3)])
    spike(Vector((0,0,0)),Vector((1,0,0)),L,.008)
    for i in range(n):
        u=(i+.5)/n; t=i*2.4+r.uniform(-.3,.3); up=math.sin(t); sd=math.cos(t)
        spike(Vector((u*L,0,0)),Vector((.75+u*.5,sd,up*.62+.12)),r.uniform(.07,.105)*(1.1-.45*u),.0052)
    me=mesh(name,v,f); me.materials.append(m); return me
def fir(name,H,Rb,m,layers,dens,z0,seed,tw,at=(0,0,0),coll=None,sc=1):
    r=random.Random(seed)
    rad=lambda h: Rb*(1-h)**.92+.05
    for li in range(layers):
        h=li/layers; z=z0+(H-z0)*h; Rh=rad(h); arms=max(5,int((6+Rh*6)*dens))
        for k in range(arms):
            ang=k/arms*math.tau+li*.77+r.uniform(-.22,.22); ln=Rh*r.uniform(.78,1.12)
            n=max(1,int(ln/.17/sc)); out=Vector((math.cos(ang),math.sin(ang),0)); tan=Vector((-out.y,out.x,0))
            for j in range(n):
                u=(j+.6)/n; rr=ln*u; dz=.22*u*(1-h)*Rb*.35-.55*u*u*ln*.42+h*.35*rr
                p=out*rr+Vector((0,0,z+dz))
                for sd in ((-1,1) if j<n-1 else (0,-1,1)):
                    d=(out*(.7+.4*u)+tan*sd*r.uniform(.5,.95)+Vector((0,0,r.uniform(-.28,.12)-.25*u+h*.55))).normalized()
                    o=bpy.data.objects.new(name,tw); (coll or C).objects.link(o)
                    s=sc*r.uniform(.8,1.2)*(.72+.35*(1-h)); o.matrix_world=Matrix.Translation(p+Vector(at))@d.to_track_quat('X','Z').to_matrix().to_4x4()@Matrix.Rotation(r.uniform(-.5,.5),4,'X')@Matrix.Scale(s,4)
    return rad

TH=5.3; GY=-3.7; CAMY=-11.; CZ=2.35
def gz(x,y): return .22*noise.noise(Vector((x*.42,y*.5,3)))+.035*noise.noise(Vector((x*1.3,y*1.3,9)))+.25*max(0,(abs(x)-3.5)/6)**1.4+max(0,y-2)*.03

def camera(w,h):
    # star at 27% from the top of the frame, front foot of the gift at 80%
    up=(TH+.25-CZ)/(-CAMY); dn=-CZ/((GY-.85)-CAMY); sp=(up-dn)/.53; T=up+.27*sp; B=T-sp
    c=bpy.data.cameras.new('c'); c.sensor_fit='VERTICAL'; c.sensor_height=24; c.lens=24/sp; c.shift_y=(T+B)/2/sp; c.clip_end=600
    o=obj('cam',c,loc=(0,CAMY,CZ)); o.rotation_euler=(math.pi/2,0,0); S.camera=o
    S.render.resolution_x=int(w*SC); S.render.resolution_y=int(h*SC); S.render.resolution_percentage=100
    return sp
def light(kind,loc,rot,e,col,size=1):
    l=bpy.data.lights.new('l',kind); l.energy=e; l.color=col
    if kind=='AREA': l.size=size
    if kind=='SUN': l.angle=.09
    o=obj('l',l,loc=loc); o.rotation_euler=Vector(rot).to_track_quat('-Z','Y').to_euler(); return o
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.09,.22,1); w.node_tree.nodes['Background'].inputs[1].default_value=.30

def snow_ground():
    m=mat('snow',(.80,.86,.95),.62); m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.12; m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value=(.10,.12,.16)
    nt=m.node_tree;N=nt.nodes;L=nt.links; n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=38; n.inputs['Detail'].default_value=6; g=N.new('ShaderNodeNewGeometry'); L.new(g.outputs['Position'],n.inputs['Vector'])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.03; L.new(n.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],N['Principled BSDF'].inputs['Normal'])
    v=[];f=[];nx=170;ny=110
    for j in range(ny):
        y=-10.6+j/(ny-1)*20.6
        for i in range(nx):
            x=(i/(nx-1)-.5)*30; z=gz(x,y)
            d=math.hypot(x,y-GY); z+=.10*math.exp(-((d-1.25)/.28)**2)-.05*math.exp(-(d/.9)**2)   # snow pushed up round the gift
            v.append((x,y,z))
    for j in range(ny-1):
        for i in range(nx-1): q=j*nx+i; f.append((q,q+1,q+nx+1,q+nx))
    me=mesh('g',v,f); me.shade_smooth(); return obj('ground',me,m)

def main_tree(la,lb):
    tw=twig('tw',needle); rad=fir('fir',TH,2.12,needle,36,1.1,.42,3,tw)
    prim(bmesh.ops.create_cone,'trunk',bark,(0,0,.6),segments=16,radius1=.17,radius2=.13,depth=1.4,cap_ends=True)
    prim(bmesh.ops.create_cone,'core',mat('core',(.004,.012,.007),1),(0,0,2.7),segments=24,radius1=1.35,radius2=.02,depth=4.4)
    r=random.Random(9); surf=lambda h,k:(rad(h)*k,.45+(TH-.45)*h)
    A=mat('la',(1,.7,.35),.4,emit=(1,.47,.13),es=la); B=mat('lb',(1,.8,.5),.4,emit=(1,.55,.2),es=lb)
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.026); ma=bpy.data.meshes.new('ba'); bm.to_mesh(ma); mb=ma.copy(); bm.free(); ma.materials.append(A); mb.materials.append(B)
    for i in range(300):
        h=(i/300)**1.25*.95; ang=i*.83*(1+.0)+r.uniform(-.15,.15); q,z=surf(h,r.uniform(.86,1.04))
        obj('b',ma if i%2 else mb,loc=(math.cos(ang)*q,math.sin(ang)*q,z-.06))
    gold=mat('gold',(.86,.55,.2),.13,1); red=mat('red',(.42,.012,.03),.12,.35,Coat_Weight=.6); sil=mat('sil',(.86,.88,.92),.08,1); glass=mat('gl',(.95,.75,.5),.02,.9)
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=1); base=bpy.data.meshes.new('o'); bm.to_mesh(base); bm.free(); base.shade_smooth()
    ms=[]
    for m in (gold,red,sil,glass): x=base.copy(); x.materials.append(m); ms.append(x)
    for i in range(86):
        h=.03+.86*((i+.5)/86)**1.2; ang=i*2.399+.4; q,z=surf(h,1.07); s=r.uniform(.085,.135)*(1.1-.4*h)
        o=obj('o',ms[(i*7)%4],loc=(math.cos(ang)*q,math.sin(ang)*q,z-.13-s)); o.scale=(s,s,s)
        c=prim(bmesh.ops.create_cone,'cap',gold,o.location+Vector((0,0,s*1.03)),segments=12,radius1=s*.2,radius2=s*.16,depth=s*.22,cap_ends=True)
    # star
    v=[];n=5
    for i in range(10):
        q=.36 if i%2==0 else .145; t=i/10*math.tau+math.pi/2; v.append((math.cos(t)*q,0,math.sin(t)*q))
    v+=[(0,-.09,0),(0,.09,0)]; f=[(i,(i+1)%10,10) for i in range(10)]+[((i+1)%10,i,11) for i in range(10)]
    obj('star',mesh('star',v,f),mat('star',(1,.75,.35),.2,.8,emit=(1,.66,.28),es=2.4),loc=(0,0,TH+.28))
    light('POINT',(0,-.35,TH+.3),(0,0,-1),22,(1,.72,.38))

def strip(name,pts,side,w,m,th=.010):
    v=[];f=[]
    for i,(p,s) in enumerate(zip(pts,side)): v+= [p-s*w/2,p-s*w/6,p+s*w/6,p+s*w/2]
    for i in range(len(pts)-1):
        for k in range(3): q=i*4+k; f.append((q,q+1,q+5,q+4))
    me=mesh(name,v,f); me.shade_smooth(); o=obj(name,me,m)
    so=o.modifiers.new('s','SOLIDIFY'); so.thickness=th; ss=o.modifiers.new('u','SUBSURF'); ss.levels=ss.render_levels=2; return o

W=1.62; HH=1.18
def gift(k,op):
    """k 0..1 ribbon pulled, op 0..1 lid lifted away"""
    G=bpy.data.objects.new('G',None); C.objects.link(G)
    paper=mat('paper',(.36,.006,.022),.36,0,Coat_Weight=.35,Coat_Roughness=.22)
    nt=paper.node_tree;N=nt.nodes;L=nt.links; tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(4.4,4.4,4.4); mp.inputs['Rotation'].default_value=(.7854,.7854,.6); L.new(tc.outputs['Object'],mp.inputs[0]); vo=N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=1.3; vo.inputs['Randomness'].default_value=.0; L.new(mp.outputs[0],vo.inputs['Vector'])
    satin=mat('satin',(.80,.47,.15),.30,.62,Sheen_Weight=.4,Coat_Weight=.2)
    kids=[]
    def box(name,sx,sy,sz,loc,m,bev=.03):
        o=prim(bmesh.ops.create_cube,name,m,loc,size=1); o.data.transform(Matrix.Diagonal((sx,sy,sz,1))); b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; kids.append(o); return o
    # open-top box
    t=.05
    for sx,sy,loc in ((W,t,(0,-W/2+t/2,HH/2)),(W,t,(0,W/2-t/2,HH/2)),(t,W-2*t,(-W/2+t/2,0,HH/2)),(t,W-2*t,(W/2-t/2,0,HH/2))): box('wall',sx,sy,HH,loc,paper,.012)
    box('floor',W-.02,W-.02,.06,(0,0,.03),paper,.002)
    if op>0:
        e=min(1,op*2.2); box('in',W-.10,W-.10,.02,(0,0,HH*.62),mat('in',(1,.8,.5),.5,emit=(1,.66,.30),es=16*e),.001)
        l=light('POINT',(0,0,HH+.35),(0,0,-1),520*e,(1,.72,.38)); l.data.shadow_soft_size=.35; l.parent=G
    rw=.25; fall=max(0,min(1,(op-.0)*2.6)); 
    for ax in range(4):
        h=HH*(1-fall)
        if h>.02:
            o=prim(bmesh.ops.create_cube,'rb',satin,size=1); o.data.transform(Matrix.Diagonal((rw,.014,h,1))); o.matrix_world=Matrix.Rotation(ax*math.pi/2,4,'Z')@Matrix.Translation((0,-W/2-.008,h/2)); kids.append(o)
    LD=bpy.data.objects.new('L',None); C.objects.link(LD); LD.parent=G
    LW=W+.10; LH=.30; lk=[]
    o=prim(bmesh.ops.create_cube,'lid',paper,(0,0,0),size=1); o.data.transform(Matrix.Diagonal((LW,LW,LH,1))); b=o.modifiers.new('b','BEVEL'); b.width=.028; b.segments=4; lk.append(o)
    for ax in range(4):
        o=prim(bmesh.ops.create_cube,'lr',satin,size=1); o.data.transform(Matrix.Diagonal((rw,.014,LH+.004,1))); o.matrix_world=Matrix.Rotation(ax*math.pi/2,4,'Z')@Matrix.Translation((0,-LW/2-.007,0)); lk.append(o)
    for ax in range(2):
        o=prim(bmesh.ops.create_cube,'lt',satin,size=1); o.data.transform(Matrix.Diagonal((LW+.02,rw,.016,1))); o.matrix_world=Matrix.Rotation(ax*math.pi/2,4,'Z')@Matrix.Translation((0,0,LH/2+.006)); lk.append(o)
    # bow: teardrop loops, tightened as the ribbon is pulled
    top=LH/2+.02; bw=1-.62*k; lift=.42*k*k
    for i in range(6):
        ang=i/6*math.tau+.32; d=Vector((math.cos(ang),math.sin(ang),0)); sd=Vector((-d.y,d.x,0)); lo=i%2; Ln=(.56 if lo==0 else .46)*bw; Ht=(.34 if lo==0 else .50)*bw
        pts=[];ss=[]
        for j in range(21):
            u=j/20; th=u*math.tau; x=(1-math.cos(th))/2*Ln; z=math.sin(th)*Ht*.42*(math.sin(u*math.pi)**.4)+(1-math.cos(th))/2*Ht*.62
            pts.append(d*x+Vector((0,0,top+.03+z+lift))); ss.append((sd+Vector((0,0,.12*math.sin(th)))).normalized())
        lk.append(strip('loop',pts,ss,rw*(1-.2*k),satin))
    kn=prim(bmesh.ops.create_uvsphere,'knot',satin,(0,0,top+.09+lift),u_segments=32,v_segments=16,radius=.115); kn.scale=(1.15,1.0,.8); lk.append(kn)
    for sx,ln in ((-1,1.0),(1,1.0)):
        pts=[];ss=[]
        pull=k if sx>0 else 0
        for j in range(16):
            u=j/15; y=-.05-u*(LW/2+.02) if u<.62 else -.05-.62*(LW/2+.02)-(u-.62)*(LW/2)*1.0
            over=max(0,-y-LW/2-.01); x=sx*(.10+u*.34+.05*math.sin(u*7)); z=top+.05+.05*math.sin(u*6.3)+lift*(1-u)
            if u>.86: z=top-(u-.86)*1.7
            pts.append(Vector((x,y*(1.02),z-pull*.12*u))); ss.append(Vector((1,.1*sx,0)).normalized())
        lk.append(strip('tail',pts,ss,rw*.8,satin))
    # tag on the front, hanging from the lid
    tg=mesh('tag',[(-.05,0,-.17),(.62,0,-.17),(.62,0,.17),(-.05,0,.17),(-.17,0,0)],[(0,1,2,3,4)]); to=obj('tag',tg,mat('tag',(.86,.80,.68),.8)); so=to.modifiers.new('s','SOLIDIFY'); so.thickness=.012
    to.matrix_world=Matrix.Translation((.16,-LW/2-.10,-.22))@Matrix.Rotation(-.16,4,'Y')@Matrix.Rotation(.12,4,'X'); lk.append(to)
    for o in lk: m=o.matrix_world.copy(); o.parent=LD; o.matrix_basis=m
    e=op*op*(3-2*op); LD.location=(.55*e,.75*e,HH+LH/2-.10+.02+ 1.25*e); LD.rotation_euler=(-.75*e,.42*e,.3*e)
    for o in kids: o.parent=G
    G.location=(0,GY,gz(0,GY)-.15); G.rotation_euler=(0,0,.42)
    bpy.context.view_layer.update()
    return G,to
def lights():
    light('SUN',(0,0,10),(-.62,-.8,-.55),1.15,(.60,.73,1))         # moon, behind right
    light('AREA',(-4.6,-9.2,4.6),(4.6,6.2,-3.6),95,(1,.66,.36),1.6) # lantern
    light('AREA',(5,-10,3.5),(-5,7,-2.5),34,(.45,.6,1),4)

def rend(name): S.render.filepath=f'{OUT}/{name}.exr'; bpy.ops.render.render(write_still=True); print('DONE',name,flush=True)
if MODE=='hero':
    W0,H0=int(EXTRA[0]),int(EXTRA[1]); camera(W0,H0); lights(); snow_ground(); main_tree(1,1)
    A=[m for m in bpy.data.materials if m.name in('la','lb')]
    def setl(x,y): bpy.data.materials['la'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=x; bpy.data.materials['lb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=y
    for nm,x,y in (('A',62,14),('B',14,62)):
        if nm in EXTRA[2]: setl(x,y); rend(EXTRA[3]+nm)
if MODE=='gift':
    camera(1080,2000); lights(); snow_ground(); main_tree(38,38)
    x0,x1,y0,y1=[float(q) for q in EXTRA[0].split(',')]
    S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x=x0; S.render.border_max_x=x1; S.render.border_min_y=y0; S.render.border_max_y=y1
    from bpy_extras.object_utils import world_to_camera_view as wc
    for fr in EXTRA[1].split(','):
        i=int(fr); k=min(1,i/9); op=max(0,(i-9)/18)
        before=set(bpy.data.objects); G,to=gift(k,op)
        if i==0:
            q=[wc(S,S.camera,to.matrix_world@Vector(p)) for p in ((-.05,0,.17),(.62,0,.17),(.62,0,-.17),(-.05,0,-.17))]
            json.dump([[p.x,1-p.y] for p in q],open(OUT+'/tag.json','w'))
        rend(f'g{i:02d}')
        for o in set(bpy.data.objects)-before: bpy.data.objects.remove(o)
if MODE=='forest':
    w0,h0=int(EXTRA[0]),int(EXTRA[1]); camera(w0,h0); lights(); tw=twig('ft',farneedle,46,.62,2)
    cs=[]
    for i in range(4):
        c=bpy.data.collections.new(f'f{i}'); fir('x',8.5+i,2.1+.25*i,farneedle,27,.55,.3,20+i,tw,coll=c,sc=1.75); cs.append(c)
    r=random.Random(EXTRA[2] if len(EXTRA)>2 else 5)
    for i in range(170):
        d=r.uniform(20,88); x=r.uniform(-1.05,1.05)*(d+11)*1.15; 
        if abs(x)<3.2+d*.02 and d<45: continue
        e=bpy.data.objects.new('i',None); C.objects.link(e); e.instance_type='COLLECTION'; e.instance_collection=cs[i%4]; s=r.uniform(.65,1.25); e.scale=(s,s,s*r.uniform(1,1.25)); e.location=(x,d,-.4+d*.045); e.rotation_euler=(0,0,r.uniform(0,6))
    gm=snowy('fg',(.6,.68,.8),-1,-.9,fog=True); v=[];f=[]
    for j in range(40):
        for i in range(60): x=(i/59-.5)*300; y=8+j*2.6; v.append((x,y,-.2+y*.045+1.2*noise.noise(Vector((x*.03,y*.04,1)))))
    for j in range(39):
        for i in range(59): q=j*60+i; f.append((q,q+1,q+61,q+60))
    me=mesh('fg',v,f); me.shade_smooth(); obj('fg',me,gm); rend('forest')
