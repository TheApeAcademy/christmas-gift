import bpy,sys,math,random,time
from mathutils import Vector,Matrix
import os
V=os.environ.get('NOEL','')
A,OUT,MODE,SC,SPP=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4]),int(sys.argv[5])
bpy.context.preferences.filepaths.use_scripts_auto_execute=False
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene; C=s.collection; R=random.Random(7)
def mat(n,col=(1,1,1),rough=.5,metal=0,emit=None,es=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    return m
def pbr(n,scale,tint=None,rot=0,bump=1,val=1):
    m=mat(n); t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']
    g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,)*3; mp.inputs['Rotation'].default_value=rot if isinstance(rot,tuple) else (0,0,rot)
    L.new(g.outputs['Position'],mp.inputs[0])
    def im(k,nc):
        i=N.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f'{A}/{n}_{k}.jpg'); L.new(mp.outputs[0],i.inputs[0])
        if nc: i.image.colorspace_settings.name='Non-Color'
        return i.outputs[0]
    c=im('Diffuse',0); h=N.new('ShaderNodeHueSaturation'); h.inputs['Value'].default_value=val; L.new(c,h.inputs['Color']); c=h.outputs[0]
    if tint:
        x=N.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; L.new(c,x.inputs[6]); x.inputs[7].default_value=(*tint,1); c=x.outputs[2]
    L.new(c,b.inputs['Base Color']); rr=N.new('ShaderNodeMapRange'); rr.inputs[3].default_value=.22; rr.inputs[4].default_value=.85; L.new(im('Rough',1),rr.inputs[0]); L.new(rr.outputs[0],b.inputs['Roughness'])
    nm=N.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=bump; L.new(im('nor_gl',1),nm.inputs[1])
    if n!='painted_plaster_wall': L.new(nm.outputs[0],b.inputs['Normal'])
    return m
def box(n,lo,hi,m,bev=0):
    v=[(x,y,z) for x in(lo[0],hi[0]) for y in(lo[1],hi[1]) for z in(lo[2],hi[2])]
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(m); o=bpy.data.objects.new(n,me); C.objects.link(o)
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=3
    return o
def load(n,loc,scale=1,rz=0,skip=()):
    with bpy.data.libraries.load(f'{A}/{n}.blend') as (f,t): t.objects=list(f.objects)
    root=bpy.data.objects.new('R_'+n,None); C.objects.link(root); obs=[o for o in t.objects if o]
    for o in obs:
        if any(k in o.name for k in skip): o.hide_render=True
        C.objects.link(o)
        if o.parent is None: o.parent=root
    root.location=loc; root.scale=(scale if isinstance(scale,tuple) else (scale,)*3); root.rotation_euler=(0,0,rz); return obs
def light(k,loc,e,col,size=.2,to=None,**kw):
    l=bpy.data.lights.new('l',k); l.energy=e; l.color=col
    if k=='AREA': l.size=size
    else: l.shadow_soft_size=size
    o=bpy.data.objects.new('l',l); C.objects.link(o); o.location=loc
    if to: o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    o.visible_camera=False; o.visible_glossy=False; o.visible_transmission=False; return o
# room
floor=pbr('herringbone_parquet',.55,(.62,.5,.42),0,1,.8)
wall=mat('wall',(.085,.15,.125),.55); trim=mat('trim',(.10,.17,.142),.35)
WX,WZ=-2.02,.42; W,H=2.24,2.08; X0,X1=WX,WX+W
box('floor',(-6,-8,-.1),(6,.0,0),floor)
box('wl',(-6,0,0),(X0,.36,3.9),wall); box('wr',(X1,0,0),(1.06,.36,3.9),wall); box('wr2',(2.66,0,0),(6,.36,3.9),wall); box('wr3',(1.06,0,1.33),(2.66,.36,3.9),wall); box('wb',(X0,0,0),(X1,.36,WZ),wall); box('wt',(X0,0,WZ+H),(X1,.36,3.9),wall)
box('sideL',(-5.7,-8,0),(-5.6,0,3.9),wall); box('sideR',(4.4,-8,0),(4.5,0,3.9),wall); box('ceil',(-6,-8,3.6),(6,.4,3.7),mat('ceil',(.5,.47,.42),.9))
[box('skirt',(a,-.022,0),(b,0,.16),trim,.006) for a,b in((-6,.95),(2.78,6))]
# panel mouldings
def frame(x0,x1,z0,z1,w=.028):
    for a,b in(((x0,-.016,z0),(x1,0,z0+w)),((x0,-.016,z1-w),(x1,0,z1)),((x0,-.016,z0),(x0+w,0,z1)),((x1-w,-.016,z0),(x1,0,z1))): box('m',a,b,trim,.006)
frame(-5.05,-2.62,.32,3.2); frame(3.05,4.2,.32,3.2); frame(1.12,2.60,2.05,3.2)
FX=1.86; F0,F1,FH=FX-.80,FX+.80,1.33
load('window',(X0,.0,WZ))
load('curtain',(X0-.06,-.13,.17),(.24,.55,1.0)); load('curtain',(X1+.06,-.13,.17),(.24,.55,1.0))
load('fireset',(FX,-.02,.0),.92)
TX,TY=-.12,-1.0
tr=load('tree',(TX,TY,.30),1.0,.6)
def warm(obs):
    pal=[(.42,.012,.018),(.75,.42,.12),(.30,.008,.014),(.82,.55,.22),(.5,.02,.02),(.7,.66,.6)]
    for o in obs:
        for i,sl in enumerate(o.material_slots):
            m=sl.material
            if not m: continue
            if m.name.startswith('Light_1A'): sl.material=LED
            elif m.name.startswith('LightStripe'): sl.material=WIRE
            elif m.name.startswith('Christmas_B'): sl.material=BALL[(i+len(o.name))%len(BALL)]
            elif m.name.startswith('Star'): sl.material=STAR
BALL=[mat('ball%d'%i,c,ro,me) for i,(c,ro,me) in enumerate([((.45,.008,.014),.12,.55),((.80,.47,.16),.16,1),((.28,.006,.012),.38,.2),((.85,.6,.3),.32,1),((.62,.02,.02),.1,.4),((.8,.74,.66),.2,.3)])]
LED=mat('led',(1,.8,.5),.3,0,(1,.47,.13),9); WIRE=mat('wire',(.01,.03,.015),.5); STAR=mat('star',(.9,.55,.2),.25,1,(1,.55,.16),.5)
warm(tr)
for z,rad in((.75,.42),(1.25,.32),(1.8,.18)):
    for k in range(3): q=k*2.09+z; light('POINT',(TX+math.cos(q)*rad,TY+math.sin(q)*rad,z+.2),3.4,(1,.62,.28),.12)
# tree basket and skirt
def lathe(n,prof,m,loc,seg=64):
    v=[(r*math.cos(2*math.pi*k/seg),r*math.sin(2*math.pi*k/seg),z) for r,z in prof for k in range(seg)]
    f=[(i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+(k+1)%seg,(i+1)*seg+k) for i in range(len(prof)-1) for k in range(seg)]
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.materials.append(m); me.shade_smooth(); o=bpy.data.objects.new(n,me); C.objects.link(o); o.location=loc; return o
wick=mat('wicker',(.22,.115,.05),.75); nt=wick.node_tree; wv=nt.nodes.new('ShaderNodeTexWave'); wv.bands_direction='Z'; wv.inputs['Scale'].default_value=16; wv.inputs['Distortion'].default_value=2.5; wv.inputs['Detail Scale'].default_value=6; tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],wv.inputs[0]); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=.02; nt.links.new(wv.outputs[1],bp.inputs['Height']); nt.links.new(bp.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal'])
lathe('basket',[(.0,.0),(.23,.0),(.30,.36),(.315,.375),(.29,.38),(.27,.30),(0,.30)],wick,(TX,TY,0)); lathe('trunk',[(.035,.2),(.03,.6)],mat('tk',(.05,.03,.02),.9),(TX,TY,0))
# presents
def paper(n,c,ro=.38):
    m=mat(n,c,ro); nt=m.node_tree; x=nt.nodes.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=9; x.inputs['Detail'].default_value=7; g=nt.nodes.new('ShaderNodeNewGeometry'); nt.links.new(g.outputs['Position'],x.inputs['Vector']); b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.35; b.inputs['Distance'].default_value=.02; nt.links.new(x.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal']); nt.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.25; return m
def re(obs,mp):
    for o in obs:
        for sl in o.material_slots:
            for k,m in mp.items():
                if sl.material and sl.material.name.startswith(k): sl.material=m
        for md in o.modifiers:
            if md.type=='NODES' and md.node_group:
                for nd in md.node_group.nodes:
                    for i in nd.inputs:
                        if i.type=='MATERIAL' and i.default_value:
                            for k,m in mp.items():
                                if i.default_value.name.startswith(k): i.default_value=m
satin=mat('satin',(.80,.60,.32),.28,.35); red=paper('red',(.34,.010,.016)); cream=paper('cream',(.62,.52,.38),.6); redsatin=mat('rs',(.36,.01,.014),.3,.1)
re(load('gifts',(.42,-2.2,.012),.86,-.38),{'Paper':red,'Ribbon':satin})
re(load('ribbongift',(-.86,-1.72,0),.80,.5),{'Box':cream,'Ribbon':redsatin,'Bauble':BALL[1]}); load('giftbox',(1.12,-1.62,0),1.35,.35)
re(load('ribbongift',(-.16,-1.72,0),.52,-.2),{'Box':paper('pine',(.02,.065,.045)),'Ribbon':satin,'Bauble':BALL[0]})
# fire
fm=bpy.data.materials.new('flame'); fm.use_nodes=True; nt=fm.node_tree; nt.nodes.clear(); N=nt.nodes.new; Lk=nt.links.new
def mth(op,a,b=0,c=None):
    n=N('ShaderNodeMath'); n.operation=op
    for i,v in enumerate((a,b,c)):
        if v is None: continue
        if isinstance(v,(int,float)): n.inputs[i].default_value=v
        else: Lk(v,n.inputs[i])
    return n.outputs[0]
tc=N('ShaderNodeTexCoord'); sp=N('ShaderNodeSeparateXYZ'); Lk(tc.outputs['UV'],sp.inputs[0]); oi=N('ShaderNodeObjectInfo')
nz=N('ShaderNodeTexNoise'); nz.noise_dimensions='4D'; mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(2.6,1.3,1); Lk(tc.outputs['UV'],mp.inputs[0]); Lk(mp.outputs[0],nz.inputs['Vector']); Lk(mth('MULTIPLY',oi.outputs['Random'],40),nz.inputs['W']); nz.inputs['Scale'].default_value=2.0; nz.inputs['Detail'].default_value=3
u=mth('ADD',mth('SUBTRACT',sp.outputs[0],.5),mth('MULTIPLY',mth('SUBTRACT',nz.outputs[0],.5),mth('MULTIPLY',sp.outputs[1],1.5)))
wd=mth('MULTIPLY',mth('POWER',mth('SUBTRACT',1.0,sp.outputs[1]),.75),mth('ADD',.22,mth('MULTIPLY',sp.outputs[1],.25)))
sh=mth('SUBTRACT',1.0,mth('DIVIDE',mth('ABSOLUTE',u),mth('MAXIMUM',wd,.001))); al=N('ShaderNodeMapRange'); al.interpolation_type='SMOOTHSTEP'; Lk(sh,al.inputs[0]); al.inputs[1].default_value=0; al.inputs[2].default_value=1.0
ft=mth('MULTIPLY',mth('MULTIPLY',al.outputs[0],mth('SUBTRACT',1.0,mth('MULTIPLY',sp.outputs[1],.55))),mth('MINIMUM',1,mth('MULTIPLY',sp.outputs[1],7)))
cr=N('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(.55,.022,.0,1); cr.color_ramp.elements[1].color=(3.2,1.25,.22,1); cr.color_ramp.elements[1].position=.95; e3=cr.color_ramp.elements.new(.45); e3.color=(1.25,.17,.008,1); Lk(al.outputs[0],cr.inputs[0])
em=N('ShaderNodeEmission'); Lk(cr.outputs[0],em.inputs[0]); em.inputs[1].default_value=1.9; tn=N('ShaderNodeBsdfTransparent'); ms=N('ShaderNodeMixShader'); Lk(ft,ms.inputs[0]); Lk(tn.outputs[0],ms.inputs[1]); Lk(em.outputs[0],ms.inputs[2]); ot=N('ShaderNodeOutputMaterial'); Lk(ms.outputs[0],ot.inputs[0])
for i in range(9):
    h=R.uniform(.30,.66); wdt=h*R.uniform(.5,.7); me=bpy.data.meshes.new('fl'); me.from_pydata([(-wdt/2,0,0),(wdt/2,0,0),(wdt/2,0,h),(-wdt/2,0,h)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
    for k,c in enumerate([(0,0),(1,0),(1,1),(0,1)]): uv.data[k].uv=c
    me.materials.append(fm); o=bpy.data.objects.new('flame%d'%i,me); C.objects.link(o); d=R.uniform(-1,1); o.location=(FX+.01+d*.21,.32+R.uniform(-.16,.13),.10+.06*(1-abs(d))); o.scale.z=1.15-abs(d)*.5; o.rotation_euler=(0,0,-.35+R.uniform(-.3,.3)); o.visible_shadow=False
for p,e in(((FX-.1,.18,.34),6),((FX+.14,.28,.42),6)): light('POINT',p,e,(1,.36,.09),.12)
light('AREA',(FX,-.28,.5),40,(1,.42,.14),.7,(.5,-2.6,.2))
# mantel garland of the same spruce, with lights
for sg in(-1,1):
    g=load('tree',(FX,-.13,1.56),1); warm(g); rt=bpy.data.objects[[o.name for o in bpy.data.objects if o.name.startswith('R_tree')][-1]]
    rt.scale=(.30,.24,.42); rt.rotation_euler=(0,sg*math.radians(92),0)
    for o in g:
        for sl in o.material_slots:
            if sl.material==STAR: sl.material=WIRE
wax=mat('wax',(.82,.74,.60),.45); wax.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.5
cf=mat('cf',(1,.7,.3),.5,0,(1,.55,.17),14); brass=mat('brass',(.75,.5,.2),.25,1)
for x,h in((-.80,.22),(-.66,.30),(.70,.27),(.84,.18)):
    p=(FX+x,-.10,1.50); lathe('cn',[(0,0),(.036,0),(.036,h),(.031,h+.004),(.012,h-.006),(0,h-.006)],wax,p,40); lathe('ds',[(0,0),(.055,0),(.06,.012),(.05,.012)],brass,p,40)
    lathe('cf',[(0,h+.004),(.006,h+.012),(.0075,h+.02),(.004,h+.036),(0,h+.05)],cf,p,20); light('POINT',(p[0],p[1]-.0,1.5+h+.07),1.1,(1,.6,.25),.015)
# outside
sn=pbr('snow_02',.5,(.8,.88,1),0,1); box('snow',(-14,.5,-.8),(14,26,-.3),sn)
fl=mat('flake',(1,1,1),.9,0,(.75,.85,1),.35)
import bmesh
bm=bmesh.new()
for i in range(900):
    p=Vector((R.uniform(-3.5,3),R.uniform(.55,5),R.uniform(0,3.6))); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.004,.011),matrix=Matrix.Translation(p))
me=bpy.data.meshes.new('fl'); bm.to_mesh(me); me.materials.append(fl); C.objects.link(bpy.data.objects.new('fl',me))
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree; e=n.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(f'{A}/horn-koppe_snow.hdr')
mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[7].default_value=(.16,.30,.72,1); n.links.new(e.outputs[0],mx.inputs[6]); n.links.new(mx.outputs[2],n.nodes['Background'].inputs[0]); n.nodes['Background'].inputs[1].default_value=.8
sl=light('SUN',(0,6,6),3.2,(.42,.60,1),.03); sl.data.angle=.04; sl.rotation_euler=Vector((.42,-1,-.62)).to_track_quat('-Z','Y').to_euler()
# room fill: a lamp behind the viewer
light('AREA',(-2.7,-4.6,2.3),34,(1,.72,.46),1.0,(.1,-1.6,.7))
light('AREA',(1.6,-5.4,2.4),15,(1,.80,.6),1.6,(0,-1.2,1.0))
# camera
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); C.objects.link(cam); s.camera=cam
if MODE=='p': loc,to,lens,rx,ry=(.62,-5.6,1.25),(.60,-1.2,1.30),35,1080,1920; cd.sensor_fit='VERTICAL'; cd.sensor_height=36
else: loc,to,lens,rx,ry=(-.95,-5.9,1.25),(-.95,-1.2,1.22),26.2,1920,1080
cd.lens=lens; cam.location=loc; cam.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cd.dof.use_dof=True; cd.dof.focus_distance=4.0; cd.dof.aperture_fstop=3.2
r=s.render; r.engine='CYCLES'; c=s.cycles; c.samples=SPP; c.use_adaptive_sampling=True; c.adaptive_threshold=.02; c.use_denoising=True; c.max_bounces=7; c.diffuse_bounces=4; c.transparent_max_bounces=24; c.sample_clamp_indirect=6; c.caustics_reflective=c.caustics_refractive=False
r.resolution_x=int(rx*SC); r.resolution_y=int(ry*SC); r.filepath=OUT; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35
r.threads_mode='FIXED'; r.threads=int(sys.argv[6]) if len(sys.argv)>6 else 4

if MODE in 'gof':
    rx,ry=1080,1920; r.resolution_x=int(rx*SC); r.resolution_y=int(ry*SC); cd.sensor_fit='VERTICAL'; cd.sensor_height=36
    for o in bpy.data.objects:
        if o.name.startswith(('R_gifts','R_ribbongift','R_giftbox')):
            for k in o.children_recursive: k.hide_render=True
    def aim(loc,to,lens,f,fs): cam.location=loc; cam.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cd.lens=lens; cd.dof.focus_distance=f; cd.dof.aperture_fstop=fs
if MODE in 'go':
    light('AREA',(-.9,-4.2,1.3),11,(1,.72,.45),.5,(.42,-2.2,.2))
    hx,hy=.42,-2.2; h=load('giftbox',(hx,hy,0),2.3,.5); re(h,{'Christmas RED':satin,'Christmas Wrapping':red})
    P={o.name.split('.')[0]:o for o in h}
    lim=box('tag',(-.075,-.0012,-.045),(.075,.0012,.045),mat('card',(.80,.74,.62),.75),.001)
    if MODE=='g':
        lim.location=(hx-.035,hy-.372,.235); lim.rotation_euler=(-.10,.16,-.07); lim.scale=(1.5,1,1.5)
        aim((.18,-4.35,.80),(.40,-2.1,.48),44,2.02,1.6)
    else:
        lim.hide_render=True
        for k in ('gift tape','bow'): P[k].hide_render=True
        l=P['box lid']; l.location=(.165,-.045,-.055); l.rotation_euler=(0,1.02,0)
        glow=mat('glow',(1,.7,.4),.5,0,(1,.50,.15),14)
        gl=box('glow',(-.205,-.205,.33),(.205,.205,.345),glow); gl.location=(hx,hy,0); gl.rotation_euler=(0,0,.5); P['box'].hide_render=True
        rm=red
        for a,b in(((-.23,-.23,0),(.23,-.222,.37)),((-.23,.222,0),(.23,.23,.37)),((-.23,-.23,0),(-.222,.23,.37)),((.222,-.23,0),(.23,.23,.37)),((-.04,-.234,0),(.04,-.23,.372)),((-.234,-.04,0),(-.23,.04,.372))):
            w0=box('side',a,b,satin if (b[0]-a[0]<.09 and b[1]-a[1]<.09 and (abs(a[0])<.05 or abs(a[1])<.05)) else rm,.002); w0.location=(hx,hy,0); w0.rotation_euler=(0,0,.5)
        gl.location.z=-.10
        lin=mat('liner',(.85,.62,.30),.6)
        for a,b in(((-.221,-.2215,.01),(.221,-.219,.366)),((-.221,.219,.01),(.221,.2215,.366)),((-.2215,-.221,.01),(-.219,.221,.366)),((.219,-.221,.01),(.2215,.221,.366))):
            w1=box('lin',a,b,lin); w1.location=(hx,hy,0); w1.rotation_euler=(0,0,.5)
        tis=mat('tissue',(.93,.80,.58),.7); tis.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=.0
        for q in range(26):
            an=q*2.4; ra=.13+.06*R.random(); vv=[]; ff=[]; n=9; hh=R.uniform(.10,.19); ph=R.uniform(0,6)
            for i in range(n):
                for j in range(n):
                    u=i/(n-1)-.5; w9=j/(n-1); vv.append((u*.20*(1-.55*w9)+.012*math.sin(9*w9+ph),.035*math.sin(u*14+ph)*(1-.4*w9)+.05*w9*w9,w9*hh+.012*math.sin(u*11+ph*2)))
            ff=[(i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1) for i in range(n-1) for j in range(n-1)]
            me=bpy.data.meshes.new('ts'); me.from_pydata(vv,[],ff); me.materials.append(tis); me.shade_smooth(); o=bpy.data.objects.new('ts',me); C.objects.link(o)
            rr=min(ra,.15); o.location=(hx+math.cos(an)*rr,hy+math.sin(an)*rr,.265); o.rotation_euler=(0,0,an-math.pi/2)
        light('POINT',(hx,hy,.42),9,(1,.55,.2),.12); light('POINT',(hx,hy,.85),5,(1,.6,.28),.2)
        re(load('ribbongift',(1.25,-1.55,0),.8,.3),{'Box':cream,'Ribbon':redsatin})
        P['box lid'].hide_render=True
        aim((.18,-4.35,.80),(.40,-2.1,.48),44,2.02,1.6)
if MODE=='f':
    light('AREA',(2.6,-3.4,1.3),30,(1,.52,.22),.8,(.2,-3.2,0)); light('AREA',(-1.4,-4.6,1.8),16,(.6,.72,1),1.0,(.2,-3.2,0))
    aim((.2,-3.35,2.5),(.2,-3.30,0),36,2.5,5)
    for x,y,a,q in((-.72,-2.05,2.3,.5),(1.1,-4.55,-.8,.46),(1.13,-2.0,.9,.36)):
        g=load('tree',(x,y,.07),1); warm(g); rt=bpy.data.objects[[o.name for o in bpy.data.objects if o.name.startswith('R_tree')][-1]]; rt.scale=(.30*q*2,.12,.42*q*2); rt.rotation_euler=(0,math.radians(90),a)
if len(sys.argv)>7:
    r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=map(float,sys.argv[7].split(','))
for o in bpy.data.objects:
    if o.name.startswith('flame'): o.hide_render=True
from bpy_extras.object_utils import world_to_camera_view as wv
bpy.context.view_layer.update()
print('FIRE',MODE,[round(v,4) for v in wv(s,cam,Vector((FX+.01,.32,.10)))],[round(v,4) for v in wv(s,cam,Vector((FX+.01,.32,.80)))])
if V:
    s.render.film_transparent=True; s.render.image_settings.color_mode='RGBA'
    bpy.context.view_layer.update(); LB=min((P['box lid'].matrix_world@Vector(c)).z for c in P['box lid'].bound_box); print('LIDZ',LB,[(k,[m.name for m in o.data.materials]) for k,o in P.items() if o.type=='MESH'])
    if V=='lid':
        keep={P['box lid'],P['gift tape'],P['bow']}; lim.hide_render=True
        hb=box('hb',(-.34,-.34,0),(.34,.34,LB-.002),red); hb.location=(hx,hy,0); hb.rotation_euler=(0,0,.5); hb.is_holdout=True; hb.visible_shadow=False; hb.visible_diffuse=False; hb.visible_glossy=False; keep.add(hb)
    else:
        keep=set()
        for o in bpy.data.objects:
            if o.type!='MESH' or o.hide_render: continue
            isred=any(m and m.name==red.name for m in o.data.materials)
            near=(o.matrix_world.translation-Vector((hx,hy,.2))).length<.5
            if near and (isred or o in set(P.values()) or o.name.startswith(('side','tag','ts','glow','lin'))):
                keep.add(o)
                if not isred: o.is_holdout=True
        print('KEEP',[(o.name,o.is_holdout) for o in keep][:14])
    for o in bpy.data.objects:
        if o.type=='MESH' and o not in keep: o.visible_camera=False
t=time.time(); bpy.ops.render.render(write_still=True); print('SECS',round(time.time()-t))
