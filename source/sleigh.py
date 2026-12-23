import bpy,math,sys
from mathutils import Vector,Matrix
import runpy
OUT,SPP,FR=sys.argv[1],int(sys.argv[2]),sys.argv[3]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=S.collection
S.render.engine='CYCLES'; c=S.cycles; c.samples=SPP; c.use_denoising=True; c.max_bounces=3; S.render.film_transparent=True
S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_mode='RGBA'
def mat(n,col,ro,me=0,e=None,es=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=ro; b.inputs['Metallic'].default_value=me
    if e: b.inputs['Emission Color'].default_value=(*e,1); b.inputs['Emission Strength'].default_value=es
    return m
fur=mat('fur',(.10,.055,.03),.8); red=mat('red',(.30,.012,.02),.35); gold=mat('gold',(.8,.5,.18),.25,1); white=mat('wh',(.75,.75,.78),.9); dark=mat('dk',(.03,.02,.02),.6); sack=mat('sack',(.16,.08,.035),.9); lamp=mat('lamp',(1,.7,.3),.5,0,(1,.55,.18),40)
def blob(name,parts,m,vox=.022,sm=6):
    """parts: capsules (p0,r0,p1,r1) fused into one skin"""
    v=[];f=[]
    for p0,r0,p1,r1 in parts:
        p0,p1=Vector(p0),Vector(p1); n=max(2,int((p1-p0).length/.03)+1)
        for i in range(n):
            t=i/(n-1); c0=p0.lerp(p1,t); r=r0+(r1-r0)*t; b=len(v); U,V=12,7
            for a in range(V):
                ph=math.pi*a/(V-1)
                for k in range(U): th=math.tau*k/U; v.append(c0+Vector((math.sin(ph)*math.cos(th),math.sin(ph)*math.sin(th),math.cos(ph)))*r)
            for a in range(V-1):
                for k in range(U): q=b+a*U; f.append((q+k,q+U+k,q+U+(k+1)%U,q+(k+1)%U))
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); o=bpy.data.objects.new(name,me); C.objects.link(o); me.materials.append(m)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; r.use_smooth_shade=True; s=o.modifiers.new('s','SMOOTH'); s.iterations=sm; s.factor=.5; return o
def tube(pts,rad,m,cyc=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; sp=cu.splines.new('NURBS'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    sp.use_endpoint_u=True; sp.order_u=3; cu.bevel_depth=rad; cu.bevel_resolution=3; o=bpy.data.objects.new('t',cu); C.objects.link(o); cu.materials.append(m); return o
def deer(x,y,z,ph):
    """x forward. Gallop: fore and hind pairs swing against each other."""
    g=math.sin(ph); pit=.09*math.sin(ph+.6); objs=[]
    def P(a,b): # body space, pitched
        return Vector((a*math.cos(pit)-b*math.sin(pit),0,a*math.sin(pit)+b*math.cos(pit)))
    parts=[(P(-.50,.02),.205,P(-.05,-.03),.20),(P(-.05,-.03),.20,P(.42,.03),.235),(P(.46,.10),.17,P(.80,.52),.105),(P(.80,.52),.115,P(.90,.60),.10),(P(.90,.60),.095,P(1.17,.50),.052),(P(-.68,.10),.05,P(-.76,.15),.03)]
    parts+=[(P(.79,.66)+Vector((0,s*.08,0)),.035,P(.70,.72)+Vector((0,s*.20,0)),.018) for s in(-1,1)]
    def leg(hx,hz,s,a,front):
        h=P(hx,hz)+Vector((0,s*.10,0))
        if front: a1=.75*math.sin(a)+.25; a2=a1-.55-.75*max(0,math.cos(a)); L=(.36,.36)
        else: a1=.75*math.sin(a)-.35; a2=a1-.10-.85*max(0,-math.cos(a)); L=(.38,.42)
        k=h+Vector((math.sin(a1),0,-math.cos(a1)))*L[0]; e=k+Vector((math.sin(a2),0,-math.cos(a2)))*L[1]; f=e+Vector((.05,0,-.05))
        return [(h,.125 if not front else .10,k,.05),(k,.048,e,.030),(e,.034,f,.040)]
    for s,o in((-1,0),(1,.5)): parts+=leg(.40,-.04,s,ph+o,True)+leg(-.48,-.02,s,ph+math.pi*.85+o,False)
    objs.append(blob('deer',parts,fur))
    for s in(-1,1):
        b=P(.80,.70)+Vector((0,s*.05,0)); 
        main=[b,b+Vector((-.13,s*.10,.17)),b+Vector((-.17,s*.24,.40)),b+Vector((.02,s*.30,.62))]
        objs.append(tube(main,.017,dark)); objs+= [tube([b+Vector((-.05,s*.05,.09)),b+Vector((.10,s*.06,.17)),b+Vector((.16,s*.06,.26))],.012,dark),tube([b+Vector((-.15,s*.16,.27)),b+Vector((-.02,s*.18,.36)),b+Vector((.02,s*.18,.47))],.011,dark),tube([b+Vector((-.14,s*.25,.44)),b+Vector((-.24,s*.27,.52)),b+Vector((-.24,s*.27,.62))],.010,dark)]
    # harness + bells
    ring=[P(.30,0)+Vector((0,math.cos(t)*.235,math.sin(t)*.245)) for t in [i/12*math.tau for i in range(13)]]; objs.append(tube(ring,.018,red))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.04,location=P(.34,-.27)); bpy.context.object.data.materials.append(gold); objs.append(bpy.context.object)
    for o in objs: o.location+=Vector((x,y,z))
def sleigh():
    prof=[(-1.05,.10),(-1.22,.55),(-1.30,1.05),(-1.12,1.28),(-.92,1.10),(-.78,.72),(-.30,.55),(.25,.55),(.62,.68),(.86,1.0),(1.10,1.16),(1.20,1.02),(1.10,.62),(.78,.24),(.30,.08)]
    n=len(prof); v=[(x,s*.42,z) for s in(-1,1) for x,z in prof]; f=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    me=bpy.data.meshes.new('sl'); me.from_pydata(v,[],f); o=bpy.data.objects.new('sl',me); C.objects.link(o); me.materials.append(red); b=o.modifiers.new('b','BEVEL'); b.width=.05; b.segments=3
    for s in(-1,1):
        tube([(x,s*.45,z) for x,z in prof[2:12]],.026,gold); y=s*.36
        tube([(-1.45,y,-.18),(-.9,y,-.24),(.4,y,-.24),(1.1,y,-.2),(1.55,y,.06),(1.62,y,.42),(1.42,y,.56),(1.30,y,.42)],.034,gold)
        for x in(-.8,-.1,.6): tube([(x,y,-.23),(x+.03,y,-.05),(x,y,.16)],.022,gold)
    blob('sack',[((-.86,0,.98),.36,(-.70,0,1.02),.38),((-.80,0,1.22),.34,(-.86,0,1.34),.22),((-.86,0,1.42),.10,(-.92,.02,1.52),.075),((-.92,.02,1.54),.07,(-1.05,.04,1.66),.12)],sack,.03,3)
    blob('santa',[((-.02,0,.80),.34,(.02,0,1.18),.29),((.05,-.24,1.24),.12,(.42,-.26,1.06),.085),((.05,.24,1.24),.12,(.42,.26,1.06),.085),((.0,-.15,.72),.16,(.44,-.16,.74),.12),((.0,.15,.72),.16,(.44,.16,.74),.12)],red)
    blob('face',[((.08,0,1.50),.15,(.11,0,1.52),.14)],mat('skin',(.45,.25,.18),.6)); blob('beard',[((.17,0,1.42),.13,(.20,0,1.22),.10),((.05,0,1.61),.155,(.05,0,1.62),.155)],white)
    blob('hat',[((.03,0,1.66),.15,(-.12,0,1.84),.10),((-.12,0,1.84),.09,(-.36,0,1.80),.035)],red); blob('pom',[((-.42,0,1.77),.065,(-.43,0,1.77),.065)],white)
    blob('mit',[((.47,-.26,1.05),.075,(.48,-.26,1.05),.07),((.47,.26,1.05),.075,(.48,.26,1.05),.07)],dark)
    tube([(1.12,-.1,1.15),(1.34,-.1,1.42),(1.5,-.1,1.32)],.018,gold); bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,location=(1.5,-.1,1.22)); bpy.context.object.data.materials.append(lamp)
    l=bpy.data.lights.new('p','POINT'); l.energy=85; l.color=(1,.6,.25); q=bpy.data.objects.new('p',l); q.location=(1.45,-.6,1.3); C.objects.link(q)
W,H=1500,470
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.08,.2,1); w.node_tree.nodes['Background'].inputs[1].default_value=.35
for i in [int(q) for q in FR.split(',')]:
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.ortho_scale=11.4; cam=bpy.data.objects.new('c',cd); C.objects.link(cam); cam.location=(3.95,-20,.62); cam.rotation_euler=(math.pi/2-.05,0,0); cam.location.z=.72+20*math.sin(.05); S.camera=cam
    S.render.resolution_x=W; S.render.resolution_y=H
    s=bpy.data.lights.new('s','SUN'); s.energy=7; s.color=(.75,.85,1); so=bpy.data.objects.new('s',s); C.objects.link(so); so.rotation_euler=Vector((-.35,-1,-.75)).to_track_quat('-Z','Y').to_euler()
    ph=i/16*math.tau; sleigh(); xs=[]
    for k in range(4):
        z=.62+.12*k+.07*math.sin(ph+k*1.1+1); x=2.75+k*1.62
        deer(x,-.28,z,ph+k*1.1); deer(x+.18,.34,z+.05,ph+k*1.1+.9); xs.append((x,z))
    for y in(-.3,.3): tube([(.5,y*.8,1.06)]+[(x+.1,y,z+.18) for x,z in xs]+[(xs[-1][0]+.8,y,xs[-1][1]+.5)],.014,dark)
    S.render.filepath=f'{OUT}/s{i:02d}.exr'; bpy.ops.render.render(write_still=True); print('DONE',i,flush=True)
