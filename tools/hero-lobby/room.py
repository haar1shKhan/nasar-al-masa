import faulthandler; faulthandler.dump_traceback_later(900,exit=False)
# Nasar Al Masa hero lobby. Axes: x right, y into the room (back wall at y=0, viewer at y<0), z up. Metres.
import bpy,bmesh,math,random,sys,time,json,os
from mathutils import Matrix,Vector,Euler
ARG=sys.argv[sys.argv.index('--')+1:]; S=ARG[0]; A=S+'/assets'
random.seed(11); pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; O=bpy.data.objects
W,HT,DEEP=5.0,4.75,-12.0
GROUPS={}          # bake group -> objects
cur=['wall']
def group(n): cur[0]=n
def reg(o,g=None): GROUPS.setdefault(g or cur[0],[]).append(o); return o
# ---------------------------------------------------------------- materials
def M(n):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'); return m,nt,b,nt.links
def crd(nt,s,rot=(0,0,0)):
    c=nt.nodes.new('ShaderNodeTexCoord'); p=nt.nodes.new('ShaderNodeMapping'); p.inputs['Scale'].default_value=s if isinstance(s,tuple) else (s,)*3; p.inputs['Rotation'].default_value=rot; nt.links.new(c.outputs['Object'],p.inputs[0]); return p.outputs[0]
def nz(nt,v,s=1,d=4,dist=0,r=.55,out=0):
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Distortion'].default_value=dist; n.inputs['Roughness'].default_value=r; nt.links.new(v,n.inputs['Vector']); return n.outputs[out]
def rg(nt,v,a,b,c,d):
    r=nt.nodes.new('ShaderNodeMapRange')
    for i,x in enumerate((a,b,c,d)): r.inputs[i+1].default_value=x
    nt.links.new(v,r.inputs[0]); return r.outputs[0]
def mx(nt,f,a,b,mode='MIX'):
    m=nt.nodes.new('ShaderNodeMix'); m.data_type='RGBA'; m.blend_type=mode
    for s,v in((m.inputs[0],f),(m.inputs[6],a),(m.inputs[7],b)):
        if hasattr(v,'node'): nt.links.new(v,s)
        else: s.default_value=v if isinstance(v,(int,float)) else (*v,1)
    return m.outputs[2]
def bp(nt,h,st,d,n=None):
    b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=st; b.inputs['Distance'].default_value=d; nt.links.new(h,b.inputs['Height']); n and nt.links.new(n,b.inputs['Normal']); return b.outputs[0]
def veins(nt,v,scale,width,warp=1.4,seed=0):
    wn=nz(nt,v,.8,6,out=1); a=nt.nodes.new('ShaderNodeVectorMath'); a.operation='MULTIPLY_ADD'; nt.links.new(wn,a.inputs[0]); a.inputs[1].default_value=(warp,)*3; nt.links.new(v,a.inputs[2])
    n=nz(nt,a.outputs[0],scale,7,.4,.6); s=nt.nodes.new('ShaderNodeMath'); s.operation='SUBTRACT'; nt.links.new(n,s.inputs[0]); s.inputs[1].default_value=.5; q=nt.nodes.new('ShaderNodeMath'); q.operation='ABSOLUTE'; nt.links.new(s.outputs[0],q.inputs[0]); return rg(nt,q.outputs[0],0,width,1,0),a.outputs[0]
def paint(n,c,r,bs=.03):
    m,nt,b,L=M(n); v=crd(nt,1); L.new(mx(nt,rg(nt,nz(nt,v,1.7,5),.3,.7,0,1),tuple(x*.93 for x in c),tuple(x*1.05 for x in c)),b.inputs['Base Color']); L.new(rg(nt,nz(nt,v,9,4),.3,.7,r-.05,r+.06),b.inputs['Roughness']); L.new(bp(nt,nz(nt,v,260,3),bs,.002),b.inputs['Normal']); return m
GREEN=paint('green',(.108,.124,.062),.34,.10); CREAM=paint('cream',(.80,.755,.675),.6); 
def simple(n,c,r,metal=0,coat=0,sub=0):
    m,nt,b,L=M(n); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Subsurface Weight'].default_value=sub; return m
BLACK=simple('frame',(.012,.012,.013),.35); JOINT=simple('joint',(.12,.09,.065),.8); SOIL=simple('soil',(.03,.02,.013),1)
def metal(n,c,r,age=.5):
    m,nt,b,L=M(n); v=crd(nt,1); k=rg(nt,nz(nt,v,14,6),.35,.7,0,age); L.new(mx(nt,k,c,tuple(x*.35 for x in c)),b.inputs['Base Color']); b.inputs['Metallic'].default_value=1; L.new(rg(nt,nz(nt,v,25,5),.3,.7,r-.06,r+.12),b.inputs['Roughness']); return m
BRASS=metal('brass',(.74,.54,.27),.20,.40); BRONZE=metal('bronze',(.27,.178,.095),.28,.60)
def steel(n,c,r,grain=1.0):
    """Hairline stainless: fine vertical grain that smears reflections up and down, so light reads as clean upright bands."""
    m,nt,b,L=M(n); g=nz(nt,crd(nt,(900,900,2.2)),1,3); g2=nz(nt,crd(nt,(210,210,.7)),1,2); big=nz(nt,crd(nt,1.1),1,2)
    c1=mx(nt,rg(nt,g,.25,.75,0,1),tuple(x*(1-.13*grain) for x in c),tuple(min(1,x*(1+.09*grain)) for x in c)); L.new(mx(nt,rg(nt,g2,.35,.65,0,.35*grain),c1,tuple(x*.86 for x in c)),b.inputs['Base Color']); b.inputs['Metallic'].default_value=float(os.environ.get('ME','.955'))
    a=nt.nodes.new('ShaderNodeMath'); a.operation='ADD'; L.new(rg(nt,g,.2,.8,r-.035*grain,r+.05*grain),a.inputs[0]); L.new(rg(nt,big,.3,.7,-.02,.03),a.inputs[1]); L.new(a.outputs[0],b.inputs['Roughness'])
    t=nt.nodes.new('ShaderNodeTangent'); t.direction_type='RADIAL'; t.axis='Z'; L.new(t.outputs[0],b.inputs['Tangent']); b.inputs['Anisotropic'].default_value=.45; b.inputs['Anisotropic Rotation'].default_value=.25
    L.new(bp(nt,big,.03,.010,bp(nt,g,.07*grain,.0005)),b.inputs['Normal']); return m
STEEL=steel('steel',(.40,.40,.395),.19,.8); DOOR=steel('door',(.41,.405,.395),.165,.8); SPLAY=steel('splay',(.31,.305,.295),.20,.7); POLISH=steel('polish',(.74,.73,.70),.07,.15)
def marble(n,base,vein,r,sc_=.6,s1=.55,s2=.3):
    wd=.30 if n=='nero' else 1
    m,nt,b,L=M(n); v=crd(nt,sc_); v1,w=veins(nt,v,.8,.016*wd); v2,_=veins(nt,v,2.4,.014*wd,.9); cl=nz(nt,w,1.3,9,.3); f=nz(nt,v,38,6,0,.7)
    c=mx(nt,rg(nt,cl,.3,.7,0,1),tuple(x*.68 for x in base),tuple(x*1.18 for x in base)); c=mx(nt,rg(nt,v1,0,1,0,s1),c,vein); c=mx(nt,rg(nt,v2,0,1,0,s2),c,vein); c=mx(nt,rg(nt,f,.35,.7,0,.22),c,tuple(x*.6 for x in base)); L.new(c,b.inputs['Base Color']); L.new(rg(nt,nz(nt,v,3,6),.3,.7,r*.7,r*1.5),b.inputs['Roughness']); return m
def slab(n,k,turn,loc):
    """Honed-and-polished beige marble: drifting clouds, long broken veins in one direction, fine cracks and a few brown ones."""
    m,nt,b,L=M(n); v=crd(nt,(.62,.30,.6),(0,0,turn)); next(q for q in nt.nodes if q.type=='MAPPING').inputs['Location'].default_value=loc
    cl=nz(nt,v,1.5,10,1.1,.62); mid=nz(nt,v,6.5,7,.6,.6); fine=nz(nt,v,70,5,0,.7); fade=nz(nt,v,2.1,3)
    c=mx(nt,rg(nt,cl,.32,.68,0,1),tuple(x*k for x in (.205,.168,.132)),tuple(x*k for x in (.430,.378,.312)))
    c=mx(nt,rg(nt,mid,.35,.72,0,.42),c,tuple(x*k for x in (.290,.238,.186)))
    v1,w=veins(nt,v,1.15,.011,1.3); v2,_=veins(nt,w,3.1,.010,.7); v3,_=veins(nt,w,1.9,.0065,1.0); v4,_=veins(nt,w,6.5,.012,.5)
    def broken(q,a,b_,amt):
        o=nt.nodes.new('ShaderNodeMath'); o.operation='MULTIPLY'; L.new(q,o.inputs[0]); L.new(rg(nt,fade,a,b_,0,amt),o.inputs[1]); return o.outputs[0]
    c=mx(nt,broken(v4,.40,.62,.30),c,(.60,.545,.47)); c=mx(nt,broken(v2,.38,.60,.55),c,(.68,.62,.54)); c=mx(nt,broken(v1,.30,.52,.85),c,(.78,.725,.64)); c=mx(nt,broken(v3,.60,.40,.70),c,(.150,.098,.060))
    c=mx(nt,rg(nt,fine,.35,.7,0,.14),c,tuple(x*k*.75 for x in (.40,.34,.28))); L.new(c,b.inputs['Base Color']); L.new(rg(nt,mid,.3,.7,.040,.085),b.inputs['Roughness']); b.inputs['IOR'].default_value=1.8; return m
FLOORS=[slab(f'floor{i}',k,t,(i*7.3,i*3.1,i*1.7)) for i,(k,t) in enumerate(((1,.55),(.93,.72),(1.06,.42),(.97,.95),(1.03,.62)))]
NERO=marble('nero',(.029,.029,.030),(.46,.42,.37),.09,1.5,.62,.42); STONE=marble('pot',(.34,.30,.25),(.16,.13,.1),.75,3.5,.5,.4)
def wood(n,tint,r,rot=(0,0,0),scale=.55,src='oak_veneer_01'):
    m,nt,b,L=M(n); v=crd(nt,scale,rot); 
    def im(k,cs): i=nt.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f'{A}/{src}/{k}.jpg',check_existing=True); i.image.colorspace_settings.name=cs; i.projection='BOX'; i.projection_blend=.05; L.new(v,i.inputs[0]); return i.outputs[0]
    d=im('Diffuse','sRGB'); L.new(mx(nt,1.0,d,tint,'MULTIPLY'),b.inputs['Base Color']); b.inputs['Roughness'].default_value=r; L.new(bp(nt,d,.16,.002),b.inputs['Normal']); b.inputs['Coat Weight'].default_value=.18; b.inputs['Coat Roughness'].default_value=.22; return m
WALNUT=wood('walnut',(.40,.305,.245),.36,src='natural_walnut_veneer'); WALNUTV=wood('walnutv',(.36,.27,.215),.38,rot=(pi/2,0,0),src='natural_walnut_veneer')
def emit(n,c,s):
    m,nt,b,L=M(n); b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=s; return m
WARM=(1,.70,.40); FLAME=emit('flame',(1,.62,.27),26); LED=emit('led',(1,.66,.34),9); COVE=emit('cove',(1,.74,.47),11); SPOTM=emit('spot',(1,.80,.58),14); RED=emit('red',(1,.05,.02),5); RING=emit('ring',(1,.86,.66),3)
def leafm(n,c1,c2):
    m,nt,b,L=M(n); g=nt.nodes.new('ShaderNodeNewGeometry'); L.new(mx(nt,g.outputs['Random Per Island'],c1,c2),b.inputs['Base Color']); b.inputs['Roughness'].default_value=.42; b.inputs['Transmission Weight'].default_value=0; b.inputs['Subsurface Weight'].default_value=.12; b.inputs['Subsurface Radius'].default_value=(.02,.03,.01); return m
PALM=leafm('palm',(.045,.13,.018),(.12,.24,.04)); STEMM=leafm('stem',(.10,.17,.035),(.20,.24,.07)); IVY=leafm('ivy',(.03,.10,.018),(.09,.19,.035)); PETAL=leafm('petal',(.82,.80,.70),(.70,.74,.56))
# ---------------------------------------------------------------- geometry helpers
def mk(n,v,f,m,smooth=False):
    d=bpy.data.meshes.new(n); d.from_pydata(v,[],f); d.update(); d.materials.append(m); o=O.new(n,d); sc.collection.objects.link(o)
    if smooth: d.shade_smooth()
    return reg(o)
def box(x0,x1,y0,y1,z0,z1,m,bev=0,seg=2):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(x1-x0,y1-y0,z1-z0),verts=bm.verts); bmesh.ops.translate(bm,vec=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),verts=bm.verts)
    if bev: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,affect='EDGES',profile=.5)
    d=bpy.data.meshes.new('box'); bm.to_mesh(d); bm.free(); d.materials.append(m); o=O.new('box',d); sc.collection.objects.link(o)
    return reg(o)
def lathe(prof,c,m,n=48,axis=None):
    v=[(c[0]+r*math.cos(2*pi*i/n),c[1]+r*math.sin(2*pi*i/n),c[2]+z) for r,z in prof for i in range(n)]
    return mk('lathe',v,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)],m,True)
def tube(pts,r,m,n=6,cyc=False):
    P=[Vector(p) for p in pts]; k=len(P); v=[]; up=None
    for i,p in enumerate(P):
        a=P[(i-1)%k] if cyc or i else p; b=P[(i+1)%k] if cyc or i<k-1 else p; t=(b-a).normalized()
        if up is None: up=t.orthogonal().normalized()
        up=(up-t*up.dot(t)).normalized(); s=t.cross(up); rr=r(i/(k-1)) if callable(r) else r
        v+=[tuple(p+(up*math.cos(2*pi*j/n)+s*math.sin(2*pi*j/n))*rr) for j in range(n)]
    f=[(i*n+j,i*n+(j+1)%n,((i+1)%k)*n+(j+1)%n,((i+1)%k)*n+j) for i in range(k if cyc else k-1) for j in range(n)]
    return mk('tube',v,f,m,True)
def ring(o,u,v,x0,x1,z0,z1,prof,m,ins=True):
    """Mitred moulding round a rectangle. o origin, u/v in-plane axes, prof=[(inset,height off plane)]"""
    n=u.cross(v)*(1 if ins else -1); vs=[]
    for a,h in prof:
        for x,z in((x0+a,z0+a),(x1-a,z0+a),(x1-a,z1-a),(x0+a,z1-a)): vs.append(tuple(o+u*x+v*z+n*h))
    k=len(prof)
    for j in range(4): # each side is its own strip, so the unwrap packs tightly
        jj=(j+1)%4; mk('mould',[vs[i*4+q] for i in range(k) for q in(j,jj)],[(i*2,i*2+1,i*2+3,i*2+2) for i in range(k-1)],m)
def run(prof,a,b,out,m,up=Vector((0,0,1)),mitre=0):
    """Straight moulding from a to b. prof=[(out,up)]"""
    a,b=Vector(a),Vector(b); w=(b-a).normalized()*mitre; vs=[tuple(p+out*q[0]+up*q[1]+w*q[0]*e) for p,e in((a,1),(b,-1)) for q in prof]; n=len(prof); return mk('run',vs,[(i,i+1,n+i+1,n+i) for i in range(n-1)],m)
X,Y,Z=Vector((1,0,0)),Vector((0,1,0)),Vector((0,0,1))
arc=lambda cx,cy,r,a0,a1,n:[(cx+r*math.cos(a0+(a1-a0)*i/n),cy+r*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
# ---------------------------------------------------------------- floor
group('floor'); T=1.25
fx_=sorted({-W,W,*[i*T for i in range(-3,4)]}); fy_=sorted({DEEP,0,*[j*T-.35 for j in range(-9,1)]}); J=.0013
fq=lambda x0,x1,y0,y1,m: mk('tile',[(x0,y0,0),(x1,y0,0),(x1,y1,0),(x0,y1,0)],[(0,1,2,3)],m)
for x0,x1 in zip(fx_,fx_[1:]):
    for y0,y1 in zip(fy_,fy_[1:]): fq(x0+J,x1-J,y0+J,y1-J,random.choice(FLOORS)); fq(x0-J,x0+J,y0,y1,JOINT); fq(x0+J,x1-J,y0-J,y0+J,JOINT)
box(-W-.1,W+.1,DEEP,.1,-.05,-.01,JOINT); GROUPS['back']=[GROUPS['floor'].pop()]
# ---------------------------------------------------------------- back wall
group('wall')
mk('wallplane',[(-W,0,0),(W,0,0),(W,0,HT),(-W,0,HT)],[(0,1,2,3)],GREEN)
PROF=[(0,0),(.004,.016),(.014,.026),(.028,.030),(.040,.024),(.046,.012),(.060,.010),(.070,.017),(.078,.017),(.086,.006),(.094,0)]
cols=[(-4.80,-4.12),(-3.98,-2.98),(-2.84,-1.78),(-1.60,1.78),(1.96,3.02),(3.16,4.16),(4.30,4.82)]
wo=Vector((0,0,0))
for a,b in cols:
    ring(wo,X,Z,a,b,1.26,4.18,PROF,GREEN); ring(wo,X,Z,a,b,.30,.98,PROF,GREEN)
run([(0,-.05),(.012,-.045),(.02,-.02),(.034,-.012),(.040,.004),(.034,.018),(.016,.026),(0,.03)],(-W,0,1.12),(W,0,1.12),-Y,GREEN)
run([(.022,0),(.022,.135),(.018,.15),(.010,.158),(.008,.17),(0,.176)],(-W,0,0),(W,0,0),-Y,GREEN)
CORN=[(0,-.30),(.018,-.295),(.022,-.25),(.030,-.245),(.034,-.235)]+[(.034+.09*(1-math.cos(t)),-.235+.11*math.sin(t)) for t in [pi/2*i/7 for i in range(1,8)]]+[(.135,-.118),(.14,-.10)]+[(.14+.06*math.sin(t),-.10+.06*(1-math.cos(t))) for t in[pi/2*i/5 for i in range(1,6)]]+[(.215,-.035),(.215,0)]
group('ceiling')
run(CORN,(-W,0,HT),(W,0,HT),-Y,CREAM,mitre=1); run(CORN,(W,0,HT),(W,DEEP,HT),-X,CREAM,mitre=1); run(CORN,(-W,DEEP,HT),(-W,0,HT),X,CREAM,mitre=1)
# ---------------------------------------------------------------- coffered ceiling with plaster ornament
cx=[(-4.45,-1.72),(-1.32,1.52),(1.92,4.55)]; cy=[(-3.55,-.55),(-7.3,-4.1),(-11.2,-7.9)]; RC=.30
xs=[-W]+[v for a in cx for v in a]+[W]; ys=[DEEP]+[v for a in reversed(cy) for v in a]+[0]
for i in range(0,len(xs)-1):
    for j in range(0,len(ys)-1):
        if i%2 and j%2: continue
        mk('ceil',[(xs[i],ys[j],HT),(xs[i+1],ys[j],HT),(xs[i+1],ys[j+1],HT),(xs[i],ys[j+1],HT)],[(3,2,1,0)],CREAM)
ORN=[]
def ornament(p,t,out,s=1):  # one egg with leaf, along the coffer frieze
    ORN.append((p,t,out,s))
FR=[(0,-.0),(-.05,0),(-.05,-.012),(-.036,-.028),(-.016,-.034),(.0,-.03),(.004,.0),(.004,.085),(.010,.092),(.022,.096)]+[(.022+.075*(1-math.cos(q)),.096+.08*math.sin(q)) for q in[pi/2*i/6 for i in range(1,7)]]+[(.11,.18),(.11,.20)]
for x0,x1 in cx:
    for y0,y1 in cy:
        # frieze profile: inset from the opening edge, height above the ceiling plane
        vs=[]; 
        for a,h in FR: vs+=[(x0+a,y0+a,HT+h),(x1-a,y0+a,HT+h),(x1-a,y1-a,HT+h),(x0+a,y1-a,HT+h)]
        [mk('coffer',[vs[i*4+q] for i in range(len(FR)) for q in(j,(j+1)%4)],[(i*2,i*2+2,i*2+3,i*2+1) for i in range(len(FR)-1)],CREAM) for j in range(4)]
        # cove behind the frieze, upper walls and lid
        for q0,q1 in(((x0-.02,y0-.02),(x1+.02,y0-.02)),((x1+.02,y0-.02),(x1+.02,y1+.02)),((x1+.02,y1+.02),(x0-.02,y1+.02)),((x0-.02,y1+.02),(x0-.02,y0-.02))): mk('cove',[(*q0,HT+.19),(*q1,HT+.19),(*q1,HT+RC+.1),(*q0,HT+RC+.1)],[(0,1,2,3)],CREAM)
        mk('lid',[(x0-.02,y0-.02,HT+RC+.1),(x1+.02,y0-.02,HT+RC+.1),(x1+.02,y1+.02,HT+RC+.1),(x0-.02,y1+.02,HT+RC+.1)],[(3,2,1,0)],CREAM)
        ring(Vector((0,0,HT+RC+.1)),X,Y,x0+.42,x1-.42,y0+.42,y1-.42,[(0,0),(.006,.018),(.03,.026),(.045,.012),(.06,.012),(.07,0)],CREAM,False)
        group('glow')
        for a in((x0+.0,x1-.0,y0+.0,y0+.03),(x0,x1,y1-.03,y1),(x0,x0+.03,y0,y1),(x1-.03,x1,y0,y1)): box(*a,HT+.205,HT+.215,COVE)
        group('ceiling')
        n=int((x1-x0)/.092)
        for i in range(n+1):
            x=x0+(i+.0)*(x1-x0)/n; ornament((x,y0+.006,HT+.042),X,Y); ornament((x,y1-.006,HT+.042),X,-Y)
        n=int((y1-y0)/.092)
        for i in range(n+1):
            y=y0+i*(y1-y0)/n
            if y>-9: ornament((x0+.006,y,HT+.042),Y,X); ornament((x1-.006,y,HT+.042),Y,-X)
def usph(nu,nv,m):
    v=[tuple(m@Vector((math.sin(pi*j/nv)*math.cos(2*pi*i/nu),math.sin(pi*j/nv)*math.sin(2*pi*i/nu),math.cos(pi*j/nv)))) for j in range(nv+1) for i in range(nu)]; return v,[(j*nu+i,(j+1)*nu+i,(j+1)*nu+(i+1)%nu,j*nu+(i+1)%nu) for j in range(nv) for i in range(nu)]
tv=[];tf=[]
for nu,nv,m in[(6,4,Matrix.Diagonal((.020,.036,.022,1)))]+[(5,3,Matrix.Translation((e*.036,.004,0))@Matrix.Rotation(-e*.45,4,'Z')@Matrix.Diagonal((.0085,.036,.017,1))) for e in(-1,1)]+[(5,3,Matrix.Translation((x,-.052,.002))@Matrix.Diagonal((.0095,.0095,.0095,1))) for x in(-.034,-.0115,.0115,.034)]:
    v,f=usph(nu,nv,m); b=len(tv); tv+=v; tf+=[tuple(i+b for i in q) for q in f]
ov=[];of=[]
for p,t,out,_ in ORN:
    b=len(ov); p=Vector(p); ov+=[tuple(p+t*x+Z*y+out*z) for x,y,z in tv]; of+=[tuple(i+b for i in q) for q in tf]
group('plaster'); orn=mk('orn',ov,of,CREAM,True); COLS=48; ROWS=math.ceil(len(ORN)/COLS); ul=orn.data.uv_layers.new(name='cells'); nt_=len(tv)
print('ORNAMENTS',len(ORN),ROWS)
for lp in orn.data.loops:
    k,q=divmod(lp.vertex_index,nt_); x,y,z=tv[q]; ul.data[lp.index].uv=((k%COLS+.5+x/.092*.94)/COLS,(k//COLS+.52+(y+z*.45)/.13)/ROWS)
group('ceiling')
def light(kind,loc,tgt,e,col=WARM,**k):
    d=bpy.data.lights.new('a',kind); d.energy=e; d.color=col
    for a,b in k.items(): setattr(d,a,b)
    o=O.new('a',d); sc.collection.objects.link(o); o.visible_camera=False; o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
for x,y in[(-1.52,-1.5),(1.72,-1.5),(-1.52,-4.6),(1.72,-4.6),(-3.0,-.3),(0,-.3),(3.2,-.3),(0,-3.83),(3.2,-3.83)]:
    group('ceiling'); lathe([(.062,-.001),(.066,-.006),(.050,-.007),(.045,.0)],(x,y,HT),CREAM,28); group('glow'); lathe([(0,-.002),(.045,-.002)],(x,y,HT),SPOTM,24); light('SPOT',(x,y,HT-.03),(x,y,0),30,(1,.82,.62),spot_size=1.5,spot_blend=.8,shadow_soft_size=.04)
# ---------------------------------------------------------------- left glazing
group('left'); XL=-W; WY0,WY1=-9.2,-.42
box(XL-.35,XL+.0,WY1,0,0,HT,CREAM,.004); box(XL-.35,XL,DEEP,WY0,0,HT,CREAM); box(XL-.35,XL,WY0,WY1,4.42,HT,CREAM)
box(XL-.16,XL+.02,WY0,WY1,0,.10,BLACK,.004); box(XL-.16,XL+.02,WY0,WY1,4.34,4.42,BLACK,.004); box(XL-.14,XL+.0,WY0,WY1,2.98,3.05,BLACK,.004)
mu=[WY1-.04-1.42*i for i in range(7)]
for y in mu: box(XL-.16,XL+.02,y-.04,y+.04,0,4.42,BLACK,.004)
for a,b in zip(mu[1:],mu[:-1]):   # slim inner sashes
    for z0,z1 in((.10,2.98),(3.05,4.34)): ring(Vector((XL-.05,0,0)),Y,Z,a+.04,b-.04,z0,z1,[(0,0),(0,.03),(.035,.03),(.035,0)],BLACK)
box(XL-4,XL-.35,DEEP,1.5,-.25,-.08,STONE)
group('glass'); 
for a,b in zip(mu[1:],mu[:-1]): mk('pane',[(XL-.06,a+.05,.12),(XL-.06,b-.05,.12),(XL-.06,b-.05,4.33),(XL-.06,a+.05,4.33)],[(0,1,2,3)],BLACK)
# ---------------------------------------------------------------- right wall: walnut library
group('right'); NY0,NY1,ND=-2.75,-.78,.42
def slat(y0,y1):
    y=y0
    while y<y1-.01: box(W-.05,W+.0,y,min(y+.046,y1),0,4.42,WALNUTV,.006,1); y+=.066
box(W,W+.05,-4.2,NY0,0,HT,WALNUT); SMOKE=simple('smoke',(.17,.162,.152),.5); box(W,W+.05,DEEP,-4.2,0,HT,SMOKE); [box(W-.12,W,y,y+.5,0,4.4,WALNUT,.01) for y in(-5.4,-7.15,-8.9,-10.6)]; box(W,W+.05,NY1,0,0,HT,WALNUT); box(W,W+.05,NY0,NY1,4.1,HT,WALNUT); box(W,W+.05,NY0,NY1,0,1.0,WALNUT); slat(-4.2,NY0-.05); slat(NY1+.05,0)
box(W-.06,W+.02,-4.2,0,4.42,4.50,CREAM,.004)
box(W+ND,W+ND+.03,NY0,NY1,1.0,4.1,WALNUT); box(W,W+ND,NY0-.03,NY0,1.0,4.1,WALNUT); box(W,W+ND,NY1,NY1+.03,1.0,4.1,WALNUT); box(W-.055,W+ND,NY0,NY1,4.07,4.12,WALNUT)
for y in(NY0-.045,NY1): box(W-.065,W+.02,y,y+.05,0,4.42,WALNUTV,.004)
SH=[1.02,1.62,2.22,2.82,3.42]
for z in SH:
    group('right'); box(W-.03,W+ND,NY0,NY1,z-.045,z,WALNUT,.004)
for z in SH[1:]+[4.07]:
    zz=z-.045 if z<4 else z
    group('glow'); box(W+.30,W+.315,NY0+.04,NY1-.04,zz-.012,zz-.002,LED)
    light('AREA',(W+.27,(NY0+NY1)/2,zz-.02),(W+.33,(NY0+NY1)/2,zz-1),7,(1,.74,.50),shape='RECTANGLE',size=NY1-NY0-.1,size_y=.03)
def load(a):
    old=set(O); bpy.ops.import_scene.gltf(filepath=f'{A}/{a}/m.gltf'); new=[o for o in O if o not in old and o.type=='MESH']
    for o in new: o.hide_render=True
    return new
def put(src,loc,s=1,rz=0,tint=None):
    o=O.new('prop',src.data.copy()); sc.collection.objects.link(o); mw=src.matrix_world.copy(); mw.translation=(0,0,0); lo=min((mw@v.co).z for v in src.data.vertices); o.data.transform(Matrix.Translation((*loc[:2],loc[2]))@Matrix.Rotation(rz,4,'Z')@Matrix.Scale(s,4)@Matrix.Translation((0,0,-lo))@mw)
    if len(o.data.polygons)>2600:
        md=o.modifiers.new('d','DECIMATE'); md.ratio=2600/len(o.data.polygons); dg=bpy.context.evaluated_depsgraph_get(); nm=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=nm
    if tint:
        m=src.data.materials[0].copy(); nt=m.node_tree; b=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'); l=b.inputs['Base Color'].links; 
        if l: nt.links.new(mx(nt,1.0,l[0].from_socket,tint,'MULTIPLY'),b.inputs['Base Color'])
        o.data.materials.clear(); o.data.materials.append(m)
    return reg(o)
def dims(s,h): return h/max(s.dimensions.z,.001)
group('decor'); v1,v2,v4=load('ceramic_vase_01')[0],load('ceramic_vase_02')[0],load('ceramic_vase_04')[0]; b3,b1=load('brass_vase_03')[0],load('brass_vase_01')[0]; bk=load('book_encyclopedia_set_01'); bpy.context.view_layer.update()
sx=W+.17; DK=(.075,.062,.052); BR=(.20,.12,.075)
for s,y,z,h,t in[(v2,-1.35,SH[1],.36,DK),(v1,-1.02,SH[1],.44,BR),(v4,-1.72,SH[1],.30,(.4,.33,.25)),(v4,-1.45,SH[2],.42,DK),(b3,-1.05,SH[2],.27,None),(v2,-1.95,SH[2],.26,BR),(v1,-2.35,SH[1],.36,DK),(b1,-1.12,SH[3],.36,None),(v2,-2.30,SH[3],.30,DK),(v4,-1.05,SH[4],.34,BR),(v2,-1.25,SH[0],.30,(.4,.33,.25))]: put(s,(sx,y,z),dims(s,h),random.random()*6,t)
def ivy(px,py,pz,strands,seed,fall=1.0,toward=-X):
    r=random.Random(seed); lv=[];lf=[]
    for i in range(strands):
        a=r.uniform(-1.4,1.4); d=(Matrix.Rotation(a,3,'Z')@toward); p=Vector((px,py,pz)); L=r.uniform(.35,1)*fall; pts=[]; n=int(L/.045)+4
        for k in range(n):
            q=k/n; pts.append(p.copy()); p+=d*(.045*max(.0,1-q*2.6))+Z*(.03*(1-q*5) if q<.2 else -.045)+Vector((r.uniform(-.007,.007),r.uniform(-.007,.007),0))
        tube(pts,.0022,STEMM,4)
        for q in pts[1:]:
            for _ in range(2):
                D=(Vector((r.uniform(-1,1),r.uniform(-1,1),r.uniform(-.5,.35)))+toward*.5).normalized(); s=r.uniform(.028,.052); u=D.cross(Z).normalized(); w=u.cross(D); b=len(lv)
                lv+=[tuple(q),tuple(q+D*s*.45+u*s*.42),tuple(q+D*s*1.15-w*s*.12),tuple(q+D*s*.45-u*s*.42),tuple(q+D*s*.5+w*s*.10)]; lf+=[(b,b+1,b+4),(b+1,b+2,b+4),(b+2,b+3,b+4),(b+3,b,b+4)]
    mk('ivy',lv,lf,IVY,True)
lathe([(0,0),(.075,0),(.095,.03),(.105,.13),(.10,.17),(.09,.17),(.085,.15),(0,.15)],(sx,-1.75,SH[4]),STONE,32); ivy(sx,-1.75,SH[4]+.18,26,3,.55)
lathe([(0,0),(.07,0),(.09,.03),(.10,.12),(.095,.15),(.085,.15),(0,.13)],(sx-.04,-2.28,SH[3]+.0),STONE,32) if 0 else None
lathe([(0,0),(.075,0),(.095,.03),(.10,.12),(.095,.15),(0,.13)],(W+.12,-2.42,SH[4]),BRONZE,32); ivy(W+.09,-2.42,SH[4]+.15,34,8,1.35)
put(v4,(sx,-2.15,SH[2]),dims(v4,.38),1,(.4,.33,.25)); put(b3,(sx,-1.65,SH[2]),dims(b3,.30),2)
# reception console
group('right')
DX0,DX1,DY0,DY1=3.55,W-.07,-2.32,-1.62
box(DX0+.05,DX1,DY0+.05,DY1-.02,.09,1.02,NERO,.004); box(DX0,DX1,DY0,DY1,1.02,1.075,NERO,.006); box(DX0+.10,DX1,DY0+.10,DY1-.05,0,.09,BLACK)
for x in(DX0+.05,): box(x-.012,x+.012,DY0+.038,DY0+.062,.09,1.02,BRASS,.003)
group('glow'); box(DX0+.07,DX1,DY0+.075,DY0+.085,.078,.088,LED); light('AREA',((DX0+DX1)/2,DY0+.06,.08),((DX0+DX1)/2,DY0-.1,0),4,(1,.66,.36),shape='RECTANGLE',size=DX1-DX0-.1,size_y=.02)
# hydrangeas
group('decor'); fx,fy,fz=4.28,-1.98,1.075
lathe([(0,0),(.055,0),(.062,.01),(.10,.09),(.105,.13),(.085,.19),(.062,.225),(.075,.25),(.070,.25),(.056,.225),(0,.21)],(fx,fy,fz),simple('vase',(.018,.028,.018),.08,0,1),40)
R=random.Random(5); pv=[];pf=[]
heads=[(0,0,.50,.13),(.17,-.02,.42,.115),(-.17,-.03,.43,.12),(.05,-.15,.40,.115),(-.07,.13,.44,.115),(.12,.13,.46,.105),(-.12,-.15,.35,.10),(.23,.08,.33,.095),(-.25,.06,.33,.095)]
for hx,hy,hz,hr in heads:
    c=Vector((fx+hx,fy+hy,fz+hz)); sv,sf=usph(16,10,Matrix.Translation(c)@Matrix.Diagonal((hr*.93,hr*.93,hr*.93,1))); mk('bloom',sv,sf,PETAL,True); tube([(fx,fy,fz+.2),(fx+hx*.4,fy+hy*.4,fz+.3),tuple(c)],.004,STEMM,5)
    for i in range(150):
        t=(i+.5)/150; ph=math.acos(1-1.75*t); th=i*2.39996; D=Vector((math.sin(ph)*math.cos(th),math.sin(ph)*math.sin(th),math.cos(ph))); q=c+D*hr*R.uniform(.92,1.05); u=D.orthogonal().normalized(); u=Matrix.Rotation(R.uniform(0,6),3,D)@u; w=D.cross(u); s=R.uniform(.017,.023)
        for k in range(4):
            a=k*pi/2; e=u*math.cos(a)+w*math.sin(a); g=D.cross(e); b=len(pv); pv+=[tuple(q),tuple(q+e*s*.6+g*s*.48+D*.003),tuple(q+e*s*1.15+D*.001),tuple(q+e*s*.6-g*s*.48+D*.003)]; pf.append((b,b+1,b+2,b+3))
mk('petals',pv,pf,PETAL)
lv=[];lf=[]
for i in range(16):
    a=i*2.4; D=Vector((math.cos(a),math.sin(a),R.uniform(-.25,.35))).normalized(); q=Vector((fx,fy,fz+.27))+D*.07; u=D.cross(Z).normalized(); s=R.uniform(.13,.19); 
    for k in range(4):
        t0,t1=k/4,(k+1)/4; wd=lambda t:s*.33*math.sin(pi*min(1,t*.9+.08)); P=lambda t:q+D*s*t-Z*s*.45*t*t; b=len(lv); lv+=[tuple(P(t0)+u*wd(t0)),tuple(P(t1)+u*wd(t1)),tuple(P(t1)-u*wd(t1)),tuple(P(t0)-u*wd(t0))]; lf.append((b,b+1,b+2,b+3))
mk('hleaf',lv,lf,IVY,True)
# ---------------------------------------------------------------- palm
group('palm'); px,py=-3.62,-1.35
lathe([(0,0),(.27,0),(.285,.012),(.335,.60),(.335,.625),(.325,.635),(.295,.635),(.29,.60)],(px,py,0),STONE,56); lathe([(0,.592),(.293,.592)],(px,py,0),SOIL,32)
R=random.Random(21); lv=[];lf=[]
for i in range(30):
    a=i*2.39996+R.uniform(-.2,.2); inner=(i%30)/30; lean=.10+.62*inner; Ls=R.uniform(1.95,2.55)*(1-.22*inner); d=Vector((math.cos(a),math.sin(a),0)); p=Vector((px,py,.58))+d*R.uniform(.03,.17); ang=pi/2-lean*.30; pts=[]; N=26
    for k in range(N+1):
        q=k/N; pts.append(p.copy()); ang-=(lean*2.35+.35)*q*q*.115+.004; p+=(d*math.cos(ang)+Z*math.sin(ang))*(Ls/N)
    tube(pts,lambda q:.0125*(1-q)**.8+.0022,STEMM,5)
    st=int(N*.36)
    for k in range(st*2,N*2):
        q=k/2; i0=min(int(q),N-1); f=q-i0; c=pts[i0].lerp(pts[i0+1],f); t=(pts[i0+1]-pts[i0]).normalized(); s=t.cross(Z); s=s.normalized() if s.length>.05 else Vector((-d.y,d.x,0)); nn=s.cross(t); u=(q-st)/(N-st); LL=(.20+.36*math.sin(pi*min(1,u*.85+.16)))*(1-.35*max(0,u-.6)/.4)*R.uniform(.88,1.1)
        for e in(-1,1):
            D=(s*e*math.cos(.62+u*.45)+t*math.sin(.62+u*.45)+nn*(.28+R.uniform(-.12,.12))).normalized(); wv=D.cross(nn).normalized(); wv=(Matrix.Rotation(R.uniform(-.5,.5),3,D)@wv); b=len(lv); hw=R.uniform(.012,.0165)
            for j,(tt,ww) in enumerate(((0,.35),(.28,1),(.62,.85),(1,.06))):
                pt=c+D*LL*tt-Z*LL*(.10+.42*u*.6+.25*lean)*tt*tt; lv+=[tuple(pt+wv*hw*ww),tuple(pt-wv*hw*ww)]
            lf+=[(b+2*j,b+2*j+1,b+2*j+3,b+2*j+2) for j in range(3)]
mk('fronds',lv,lf,PALM,True)
# ---------------------------------------------------------------- lift
group('lift'); LW,LD,LH=2.04,1.40,2.72
OW,OH=1.38,2.30; jl=.25; RX0=-LW/2+jl; RX1=RX0+OW; dy=-LD/2; DD=.36; SP=.13; FL=.17   # DD: how deep the doors sit, SP: width of the angled reveal, FL: where it ends
def solid(prof,axis,a,b,m,bev=.004):   # extrude a closed outline; axis 'z' = plan outline standing up, 'x' = section running across
    n=len(prof); pt=(lambda q,h:(q[0],q[1],h)) if axis=='z' else (lambda q,h:(h,q[0],q[1])); vs=[pt(q,h) for h in(a,b) for q in prof]
    bm=bmesh.new(); bv=[bm.verts.new(q) for q in vs]; bm.faces.new(bv[:n][::-1]); bm.faces.new(bv[n:]); [bm.faces.new((bv[i],bv[(i+1)%n],bv[n+(i+1)%n],bv[n+i])) for i in range(n)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
    bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_length()>.2],offset=bev,segments=3,affect='EDGES',profile=.5); d=bpy.data.meshes.new('solid'); bm.to_mesh(d); bm.free(); d.materials.append(m); o=O.new('solid',d); sc.collection.objects.link(o); return reg(o)
box(-LW/2+.010,RX0-SP,dy+.010,dy+.34,0,.016,BLACK); box(RX1+SP,LW/2-.010,dy+.010,dy+.34,0,.016,BLACK)   # shadow gap: the car stands on the marble
HF=OH+SP   # header face starts above the angled soffit
solid([(-LW/2,dy),(RX0-SP,dy),(RX0-SP,dy+.02),(-LW/2,dy+.02)],'z',.014,LH,STEEL,.005); solid([(RX1+SP,dy),(LW/2,dy),(LW/2,dy+.02),(RX1+SP,dy+.02)],'z',.014,LH,STEEL,.005)
box(-LW/2,-LW/2+.03,dy+.012,dy+.34,.014,LH,STEEL,.004,3); box(LW/2-.03,LW/2,dy+.012,dy+.34,.014,LH,STEEL,.004,3)
box(RX0-SP+.003,RX1+SP-.003,dy,dy+.03,HF,LH,STEEL,.005,3)
solid([(RX0-SP+.002,dy+.004),(RX0,dy+FL),(RX0-.03,dy+FL),(RX0-SP-.02,dy+.03)],'z',.014,HF,SPLAY,.003); solid([(RX1+SP-.002,dy+.004),(RX1+SP+.02,dy+.03),(RX1+.03,dy+FL),(RX1,dy+FL)],'z',.014,HF,SPLAY,.003)
mk('soffit',[(RX0-SP+.002,dy+.004,HF),(RX1+SP-.002,dy+.004,HF),(RX1,dy+FL,OH),(RX0,dy+FL,OH)],[(0,3,2,1)],SPLAY)
box(RX0-.02,RX0,dy+FL,dy+DD+.05,0,OH,DOOR,.002); box(RX1,RX1+.02,dy+FL,dy+DD+.05,0,OH,DOOR,.002); box(RX0,RX1,dy+FL,dy+DD+.05,OH,OH+.02,DOOR,.002)
box(-LW/2+.02,LW/2-.02,dy+.345,dy+.40,OH+.02,LH-.012,BLACK); box(-LW/2+.02,RX0-.022,dy+FL+.01,dy+.40,.0,LH-.012,BLACK); box(RX1+.022,LW/2-.02,dy+FL+.01,dy+.40,.0,LH-.012,BLACK)
for k in range(2):
    for sx_,e in((-LW/2+.004,1),(LW/2-.004,-1)): box(min(sx_,sx_+e*.046),max(sx_,sx_+e*.046),dy+.345+k*(LD-.345)/2+.004,dy+.345+(k+1)*(LD-.345)/2-.004,.014,LH-.004,STEEL,.006,3)
box(-LW/2+.012,LW/2-.012,dy+.415,LD/2-.004,.0,LH-.012,BLACK); box(-LW/2+.012,LW/2-.012,dy+.345,LD/2-.004,LH-.03,LH-.006,STEEL)
for a,b in((RX0,RX0+OW/2-.003),(RX0+OW/2+.003,RX1)): box(a,b,dy+DD,dy+DD+.04,.016,OH-.004,DOOR,.005,3)
box(RX0,RX1,dy+DD+.03,dy+DD+.045,.0,OH,simple('rubber',(.008,.008,.009),.7))
box(RX0-SP+.01,RX1+SP-.01,dy+.012,dy+DD+.03,0,.012,DOOR,.002)
for k in range(2): box(RX0+.02,RX1-.02,dy+DD-.075+k*.036,dy+DD-.066+k*.036,.0118,.0126,BLACK)
px0=(RX1+SP+LW/2)/2; box(px0-.054,px0+.054,dy-.006,dy+.01,1.34,1.66,BLACK,.003); box(px0-.060,px0+.060,dy-.004,dy+.01,1.334,1.666,POLISH,.003)
for z in(1.20,1.09): b=lathe([(.0,-.0),(.022,0),(.024,-.002),(.029,-.001),(.031,.003),(.031,.007)],(0,0,0),POLISH,32); b.data.transform(Matrix.Translation((px0,dy-.007,z))@Matrix.Rotation(-pi/2,4,'X'))
group('liftglow')
box(px0-.019,px0+.019,dy-.0085,dy-.006,1.50,1.507,RED); box(px0-.019,px0+.019,dy-.0085,dy-.006,1.43,1.437,RED); box(px0-.019,px0-.012,dy-.0085,dy-.006,1.43,1.507,RED); box(px0+.012,px0+.019,dy-.0085,dy-.006,1.43,1.507,RED)
mk('arrow',[(px0-.014,dy-.0085,1.555),(px0+.014,dy-.0085,1.555),(px0,dy-.0085,1.583)],[(0,1,2)],RED)
for z in(1.20,1.09): b=lathe([(.013,0),(.017,0)],(0,0,0),RING,28); b.data.transform(Matrix.Translation((px0,dy-.0088,z))@Matrix.Rotation(-pi/2,4,'X'))
sp=[]
for k in(-.40,.0,.40): b=lathe([(0,0),(.026,0)],((RX0+RX1)/2+k,dy+.265,OH-.0015),SPOTM,20); sp.append(((RX0+RX1)/2+k,dy+.265,OH-.012))
LM=Matrix.Translation((.12,-2.55,0))@Matrix.Rotation(math.radians(24),4,'Z')
for g in('lift','liftglow'):
    for o in GROUPS[g]: o.data.transform(LM)
for q in sp: a=LM@Vector(q); light('SPOT',a,LM@Vector((q[0],q[1]+.075,0)),float(os.environ.get('DL','130')),(1,.60,.26),spot_size=1.9,spot_blend=.9,shadow_soft_size=.022)
# ---------------------------------------------------------------- chandelier
group('brass'); CX,CY,CZ=-2.86,-2.45,3.68; CR,CH=.58,.40
for z,e in((0,-1),(CH,1)):   # moulded rims with a row of beads
    lathe([(CR-.010,z-.024),(CR+.006,z-.026),(CR+.015,z-.021),(CR+.017,z-.014),(CR+.009,z-.010),(CR+.009,z+.010),(CR+.017,z+.014),(CR+.015,z+.021),(CR+.006,z+.026),(CR-.010,z+.024),(CR-.010,z-.024)],(CX,CY,CZ),BRONZE,96)
    bv=[];bf=[]
    for i in range(110):
        a=2*pi*i/110; v,f=usph(5,3,Matrix.Translation((CX+(CR+.011)*math.cos(a),CY+(CR+.011)*math.sin(a),CZ+z))@Matrix.Diagonal((.0082,.0082,.0082,1))); b=len(bv); bv+=v; bf+=[tuple(i_+b for i_ in q) for q in f]
    mk('beads',bv,bf,BRASS,True)
NB=16; w=2*pi/NB; lv=[];lf=[]
onr=lambda a,z,dr=0:(CX+(CR+dr)*math.cos(a),CY+(CR+dr)*math.sin(a),CZ+z)
def leaf(a,z,ang,L=.030,W_=.0085):   # small cast leaf lying on the drum
    t=Vector((-math.sin(a),math.cos(a),0)); d=t*math.cos(ang)+Z*math.sin(ang); o=Vector((math.cos(a),math.sin(a),0)); sd=o.cross(d)
    M_=Matrix((d,sd,o)).transposed().to_4x4(); v,f=usph(6,4,Matrix.Translation(Vector(onr(a,z,.003))+d*L*.5)@M_@Matrix.Diagonal((L*.5,W_,.0045,1))@Matrix.Rotation(pi/2,4,'Y')); b=len(lv); lv.extend(v); lf.extend(tuple(i_+b for i_ in q) for q in f)
for i in range(NB):
    a0=w*i; ac=a0+w/2
    tube([onr(a0,.02+(CH-.04)*k/2) for k in range(3)],.0062,BRONZE,6); lathe([(0,-.013),(.011,-.006),(.012,0),(.011,.006),(0,.013)],onr(a0,CH/2),BRASS,10)
    tube([onr(ac+.010*math.sin(2*pi*k/14)/CR,.02+(CH-.04)*k/14) for k in range(15)],.0042,BRONZE,5)
    lathe([(0,-.020),(.013,-.007),(.016,0),(.013,.007),(0,.020)],onr(ac,CH/2),BRASS,10)
    for e in(-1,1):
        for zc,fl in((.112,1),(CH-.112,-1)):
            pts=[]   # large scroll, springing from the centre stem and curling inward
            for k in range(25):
                t=k/24; rr=.058*(1-t)**.72+.007; an=pi if e>0 else 0; an+=-e*fl*t*2*pi*1.55; pts.append(onr(ac+(e*.058+rr*math.cos(an))/CR,zc+rr*math.sin(an)*1.12))
            tube(pts,lambda q:.0062-.0022*q,BRONZE,5)
            for t,dl in((.10,.9),(.26,.8),(.42,.7)):
                k=int(t*24); p0,p1=Vector(pts[k]),Vector(pts[k+1]); aa=math.atan2(p0.y-CY,p0.x-CX); tg=Vector((-math.sin(aa),math.cos(aa),0)); g_=math.atan2((p1-p0).z,(p1-p0).dot(tg)); leaf(aa,p0.z-CZ,g_+e*fl*dl)
            pe=Vector(pts[-1]); lathe([(0,-.008),(.0075,0),(0,.008)],tuple(pe),BRASS,8)
        for z,an in((CH/2+.012,.75),(CH/2-.012,-.75),(.040,.5),(CH-.040,-.5)): leaf(ac,z,an if e>0 else pi-an,.034,.0095)
mk('leaves',lv,lf,BRASS,True)
lathe([(.0,-.21),(.018,-.20),(.022,-.17),(.012,-.155),(.05,-.12),(.105,-.07),(.12,-.03),(.10,.0),(.045,.03),(.028,.06),(.026,.16),(.045,.19),(.05,.22),(.022,.26),(.016,.40),(.03,.44),(.012,.47),(.010,.70)],(CX,CY,CZ+.06),BRONZE,36)
top=(CX,CY,HT-.02)
for i in range(4):
    a=i*pi/2+pi/4; tube([onr(a,CH),(CX+.30*math.cos(a),CY+.30*math.sin(a),CZ+CH+.10),(CX+.10*math.cos(a),CY+.10*math.sin(a),CZ+CH+.21),(CX+.02*math.cos(a),CY+.02*math.sin(a),CZ+CH+.30)],.0062,BRONZE,6)
N=9
for i in range(int((HT-CZ-CH-.30)/.042)+8):
    z=CZ+CH+.28+i*.042
    if z<HT+.38: tube([(CX+(.013*math.cos(t) if i%2 else 0),CY+(0 if i%2 else .013*math.cos(t)),z+.028*math.sin(t)) for t in[2*pi*k/10 for k in range(10)]],.0042,BRONZE,5,True)
lathe([(.0,-.10),(.02,-.10),(.03,-.06),(.075,-.03),(.085,0)],(CX,CY,HT+RC+.1),BRONZE,32)
flames=[]
for i in range(12):
    a=2*pi*i/12+.13; r2=.375 if i%2 else .25; P=lambda r,z:(CX+r*math.cos(a),CY+r*math.sin(a),CZ+z); group('brass')
    tube([P(.03+(r2-.03)*t,.04-.13*math.sin(pi*t*.95)*(1-t*.25)+.13*t*t) for t in[k/12 for k in range(13)]],.0085,BRONZE,7); c=P(r2,.145)
    lathe([(0,-.012),(.018,-.01),(.044,.004),(.046,.009),(.02,.010),(.0135,.014),(.0135,.02)],c,BRASS,20); lathe([(.0125,.015),(.0125,.115),(.006,.118)],c,CREAM,14)
    group('glow'); lathe([(.004,.118),(.012,.132),(.014,.148),(.009,.172),(.002,.195)],c,FLAME,12); light('POINT',(c[0],c[1],c[2]+.16),(0,0,0),3.0,(1,.66,.34),shadow_soft_size=.02)
# ---------------------------------------------------------------- sconces
n0={g:len(GROUPS[g]) for g in('brass','glow','glass')}
for x in(-3.48+.02,3.66):
    x={0:-2.31}.get(0) if x<0 else 2.49; z=2.42; yy=-.17
    group('brass'); b=lathe([(0,.03),(.03,.03),(.045,.02),(.062,.012),(.066,0)],(0,0,0),BRASS,32); b.data.transform(Matrix.Translation((x,0,z-.16))@Matrix.Scale(1.9,4,Z)@Matrix.Rotation(pi/2,4,'X'))
    tube([(x,-.02,z-.20),(x,-.07,z-.25),(x,-.13,z-.235),(x,yy,z-.19)],.010,BRASS,8)
    lathe([(0,-.52),(.006,-.51),(.012,-.47),(.007,-.45),(.015,-.41),(.024,-.33),(.018,-.27),(.012,-.25),(.026,-.22),(.03,-.19),(.022,-.165),(.045,-.145),(.066,-.13),(.070,-.115),(.066,-.10),(.0,-.098)],(x,yy,z),BRASS,32)
    for q in range(4): a=q*pi/2+pi/4; tube([(x+.061*math.cos(a),yy+.061*math.sin(a),z-.11),(x+.061*math.cos(a),yy+.061*math.sin(a),z+.23)],.0032,BRASS,6)
    lathe([(.066,.225),(.071,.235),(.066,.25),(.045,.265),(.03,.27),(.034,.262),(.055,.245),(.058,.225),(.066,.225)],(x,yy,z),BRASS,36); lathe([(.013,-.10),(.013,.0),(.005,.003)],(x,yy,z),CREAM,14)
    group('glow'); lathe([(.004,.003),(.013,.02),(.015,.04),(.009,.07),(.002,.095)],(x,yy,z),FLAME,14); light('POINT',(x,yy*1.38,z+.062),(0,0,0),15,(1,.66,.36),shadow_soft_size=.012)
    group('glass'); lathe([(.055,-.10),(.055,.22)],(x,yy,z),BLACK,48)
for g,n in n0.items():
    for o in GROUPS[g][n:]:
        cxx=-2.31 if sum(v.co.x for v in o.data.vertices)<0 else 2.49; o.data.transform(Matrix.Translation((cxx,0,2.42))@Matrix.Scale(1.38,4)@Matrix.Translation((-cxx,0,-2.42)))
# ---------------------------------------------------------------- behind the viewer (seen only in reflections)
group('back'); mk('b',[(-W,DEEP,0),(W,DEEP,0),(W,DEEP,HT),(-W,DEEP,HT)],[(3,2,1,0)],CREAM); [box(x-.35,x+.35,DEEP,DEEP+.08,0,4.2,WALNUT) for x in(-3.5,-1.2,1.2,3.5)]; 
# ---------------------------------------------------------------- daylight
for o in GROUPS['glow']:
    if o.data.materials[0]==FLAME: o.visible_shadow=False
gm=bpy.data.materials.new('glassy'); gm.use_nodes=True; gn=gm.node_tree; gn.nodes.clear(); go_=gn.nodes.new('ShaderNodeOutputMaterial'); gx=gn.nodes.new('ShaderNodeMixShader'); gl_=gn.nodes.new('ShaderNodeBsdfGlossy'); gl_.inputs['Roughness'].default_value=.03; lw=gn.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.16
gn.links.new(lw.outputs['Fresnel'],gx.inputs[0]); gn.links.new(gn.nodes.new('ShaderNodeBsdfTransparent').outputs[0],gx.inputs[1]); gn.links.new(gl_.outputs[0],gx.inputs[2]); gn.links.new(gx.outputs[0],go_.inputs[0])
for o in GROUPS['glass']:
    o.hide_render=ARG[1] not in('preview','phone'); o.visible_shadow=o.visible_diffuse=o.visible_glossy=False; o.data.materials.clear(); o.data.materials.append(gm)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=next(x for x in nt.nodes if x.type=='BACKGROUND'); en=nt.nodes.new('ShaderNodeTexEnvironment'); en.image=bpy.data.images.load(A+'/garden.hdr'); tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],en.inputs[0]); nt.links.new(en.outputs[0],bg.inputs[0]); lp=nt.nodes.new('ShaderNodeLightPath'); st=nt.nodes.new('ShaderNodeMapRange'); st.inputs[3].default_value=1.6; st.inputs[4].default_value=1.15; nt.links.new(lp.outputs['Is Camera Ray'],st.inputs[0]); nt.links.new(st.outputs[0],bg.inputs[1]); HDRI_ROT=math.radians(float(os.environ.get('HR','-20'))); mp.inputs['Rotation'].default_value=(0,0,HDRI_ROT)
light('SUN',(0,0,0),(1,.92,-.62),float(os.environ.get('SUN','11')),(1,.82,.60),angle=.034)
light('AREA',(XL-.5,-4.6,2.3),(0,-4.6,1.0),200,(1,.95,.88),shape='RECTANGLE',size=8,size_y=4)
for y,e in((-6.1,18),(-7.9,24),(-9.7,15)): light('AREA',(W-.05,y,1.75),(0,y+1.2,.8),e,(1,.84,.66),shape='RECTANGLE',size=.55,size_y=2.9).visible_glossy=False
light('AREA',(1.6,-6.8,3.4),(4.2,-1.9,.7),34,(1,.86,.70),shape='RECTANGLE',size=1.6,size_y=1.6).visible_glossy=False
# Studio strips that only the metalwork can see: this is what makes polished steel look like steel
met=bpy.data.collections.new('metalwork'); sc.collection.children.link(met)
for g in('lift','brass'):
    for o in GROUPS[g]: met.objects.link(o)
def strip(loc,tgt,w,h,rad,col):
    o=light('AREA',loc,tgt,rad*w*h*pi,col,shape='RECTANGLE',size=w,size_y=h); o.light_linking.receiver_collection=met; return o
strip((W-.08,-5.0,2.2),(0,-5.0,2.2),.30,3.4,float(os.environ.get('ST','1.0')),(1,.80,.55)); strip((W-.08,-7.9,2.3),(0,-7.9,2.3),.50,3.6,float(os.environ.get('ST','1.0')),(1,.82,.58))
strip((W-.09,-6.4,.36),(0,-6.4,.36),4.6,.60,2.9,(1,.64,.32))

light('AREA',(.5,-9.5,3.9),(.2,-2,1.2),88,(1,.87,.71),shape='RECTANGLE',size=5,size_y=1.6)
# ---------------------------------------------------------------- camera: eye level, verticals kept straight with lens shift
CAM=dict(pos=(-.35,-10.5,1.5),vfov=41.0,shift=.078)
def camera(rx=1920,ry=1080,dx=0,dz=0):
    c=bpy.data.cameras.new('c'); o=O.new('c',c); sc.collection.objects.link(o); sc.camera=o; p=Vector(CAM['pos'])+Vector((dx,0,dz)); o.location=p; yaw=math.atan2(-(.12-p.x),(-2.55-p.y)); o.rotation_euler=(pi/2,0,yaw*.55 if dx==0 else yaw*.55); c.clip_start=.05
    c.sensor_fit='VERTICAL'; c.lens=c.sensor_height/(2*math.tan(math.radians(CAM['vfov'])/2)); c.shift_y=CAM['shift']; sc.render.resolution_x=rx; sc.render.resolution_y=ry; return o
def cycles(samples):
    sc.render.engine='CYCLES'; p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
    for d in p.devices: d.use=d.type!='CPU'
    c=sc.cycles; c.device='GPU'; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_use_gpu=True; c.max_bounces=8; c.diffuse_bounces=5; c.sample_clamp_indirect=8; c.caustics_reflective=c.caustics_refractive=False
    sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=float(os.environ.get('EV','0.28'))
print('TRIS',{g:sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in v) for g,v in GROUPS.items()},flush=True)
if ARG[1]=='preview':
    camera(); cycles(int(ARG[3])); sc.render.resolution_percentage=int(ARG[4]); im=sc.render.image_settings; im.file_format='PNG'; sc.render.filepath=ARG[2]; t=time.time(); B_=os.environ.get('BORDER'); 
    if B_: sc.render.use_border=sc.render.use_crop_to_border=True; sc.render.border_min_x,sc.render.border_max_x,sc.render.border_min_y,sc.render.border_max_y=map(float,B_.split(','))
    bpy.ops.render.render(write_still=True); print('DONE',round(time.time()-t,1),flush=True)

# ======================================================================= bake and export
POS=[(dx,0,dz) for dx in(-.42,0,.42) for dz in(-.12,.12)]
GR=lambda a:[.04+.092*i for i in range(11)] if a>.3 else(.1,.3,.5,.7,.9)
def visible_faces():
    """Faces seen from the camera's range, directly or mirrored in the floor. Hidden ones get no texture space and are not
    exported. Surfaces modelled facing away are turned round, because baking lights the front side."""
    for o in GROUPS['glass']: o.hide_viewport=True
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); out={}
    cams=[Vector(CAM['pos'])+Vector(p) for p in POS]; mid=cams[2]
    clear=lambda a,b,gap: (lambda d: not sc.ray_cast(dg,a+d.normalized()*.004,d.normalized(),distance=d.length-gap)[0])(b-a) if (b-a).length>.02 else True
    rot=sc.camera.matrix_world.to_3x3().inverted(); tv_=math.tan(math.radians(CAM['vfov'])/2)
    def inside(q,h):  # in the picture (or its floor reflection), with a margin for the camera's movement
        d=rot@(Vector((q.x,q.y,q.z*h))-mid); return d.z<-.05 and abs(d.x/-d.z)<tv_*16/9*1.16 and abs(d.y/-d.z-2*tv_*CAM['shift'])<tv_*1.14
    for g in BAKE:
        o=JO[g]; me=o.data; keep=set(); par=list(range(len(me.vertices)))
        def root(a):
            while par[a]!=a: par[a]=par[par[a]]; a=par[a]
            return a
        for p in me.polygons:
            v=p.vertices; a=root(v[0])
            for b in v[1:]: par[root(b)]=a
        vote={}; everything=g in('palm','brass')
        for p in me.polygons:
            c=Vector(p.center); n=Vector(p.normal); vs=[me.vertices[i].co for i in p.vertices]; pts=[c]+[c.lerp(q,.8) for q in vs]
            if p.area>.012 and len(vs)==4: pts+=[vs[0].lerp(vs[1],u).lerp(vs[3].lerp(vs[2],u),w) for u in GR(p.area) for w in GR(p.area)]
            seen=None
            if g!='lift' and not any(inside(q,h) for q in pts+vs for h in(1,-1)): continue
            if True:
                for cam in cams:
                    if any(clear(q,cam,.01) for q in pts): seen=cam-c; break
                if seen is None and g!='floor':
                    for q in pts[:1] if p.area<.05 else pts:
                        m=Vector((mid.x,mid.y,-mid.z)); 
                        if q.z>.001 and clear(q,q+(m-q)*(q.z/(q.z-m.z)),.05): seen=m-c; break
            if seen is not None: k=root(p.vertices[0]); vote[k]=vote.get(k,0)+seen.normalized().dot(n)*p.area
            if seen is not None or everything: keep.add(p.index)
        if True:
            bm=bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); fl=[x for x in bm.faces if vote.get(root(x.verts[0].index),1)<0]; bmesh.ops.reverse_faces(bm,faces=fl); bm.to_mesh(me); bm.free(); me.update(); print('TURNED VIS',g,len(fl),flush=True)
        out[g]=keep
    for o in GROUPS['glass']: o.hide_viewport=False
    return out
RES=dict(plaster=2048,floor=4096,wall=3072,ceiling=3072,right=3072,decor=2048,palm=2048,brass=2048,left=1024,lift=3072); SPP=dict(plaster=160,floor=160,wall=160,ceiling=128)
BAKE=list(RES)
if ARG[1]=='bake':
    OUT=ARG[2]; k=float(ARG[3]); only=ARG[4].split(',') if len(ARG)>4 else BAKE+['liftM']; os.makedirs(OUT,exist_ok=True)
    cam=camera(); cycles(128); bpy.context.view_layer.update(); JO={}
    for g in BAKE:
        bpy.ops.object.select_all(action='DESELECT')
        for o in GROUPS[g]:
            o.select_set(True)
            if o.data.uv_layers.get('cells'): o.data.uv_layers.new(name='UVMap')
            elif not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
            else: o.data.uv_layers[0].name='UVMap'
        bpy.context.view_layer.objects.active=GROUPS[g][0]; bpy.ops.object.join(); o=bpy.context.object; o.name='g_'+g; JO[g]=o
    bpy.context.view_layer.update(); t=time.time(); vis=visible_faces(); print('VIS',{g:(len(v),len(JO[g].data.polygons)) for g,v in vis.items()},round(time.time()-t),flush=True)
    for g in BAKE:
        o=JO[g]; me=o.data; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; t=time.time()
        orig=me.uv_layers['UVMap']; bk=me.uv_layers.new(name='bake'); me.uv_layers.active=bk; orig.active_render=True
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
        me.polygons.foreach_set('select',[i in vis[g] for i in range(len(me.polygons))])
        cells=me.uv_layers.get('cells')
        if cells:
            for a,b in zip(bk.data if False else me.uv_layers['bake'].data,cells.data): a.uv=b.uv
        bpy.ops.object.mode_set(mode='EDIT'); (lambda **k:None)() if cells else bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0012 if g in('palm','decor','brass') else .002,area_weight=0,correct_aspect=True,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
        uv=me.uv_layers['bake'].data
        for p in me.polygons:
            if p.index not in vis[g]:
                for l in p.loop_indices: uv[l].uv=(-1,-1)
        print('UV',g,round(time.time()-t,1),flush=True)
    def bake(g,tag,cm):
        o=JO[g]; n=int(RES[g]*k); im=bpy.data.images.new(tag,n,n,alpha=False,float_buffer=True); im.colorspace_settings.name='Linear Rec.709'; added=[]
        for sl in o.material_slots:
            nt=sl.material.node_tree; nd=nt.nodes.new('ShaderNodeTexImage'); nd.image=im; nt.nodes.active=nd; added.append((nt,nd))
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; sc.camera=cm; sc.cycles.samples=SPP.get(g,224) if k>.6 else 48; b=sc.render.bake; b.margin=max(4,int(14*k)); b.view_from='ACTIVE_CAMERA'; t=time.time(); sc.cycles.use_adaptive_sampling=False
        if g=='floor': b.use_pass_direct=b.use_pass_indirect=b.use_pass_color=True; bpy.ops.object.bake(type='DIFFUSE')
        else: b.use_pass_direct=b.use_pass_indirect=b.use_pass_diffuse=b.use_pass_glossy=b.use_pass_transmission=b.use_pass_emit=True; bpy.ops.object.bake(type='COMBINED')
        for nt,nd in added: nt.nodes.remove(nd)
        im.filepath_raw=f'{OUT}/{tag}.exr'; im.file_format='OPEN_EXR'; im.save(); print('BAKED',tag,n,round(time.time()-t,1),flush=True); bpy.data.images.remove(im)
    if ARG[-1]!='noexport' :
        pass
    for g in only:
        if g=='lift':
            for tag,dx in(('liftL',-.42),('liftC',0),('liftR',.42)): bake(g,tag,camera(dx=dx))
        elif g=='brass':
            for tag,dx in(('brassL',-.42),('brassR',.42)): bake(g,tag,camera(dx=dx))
        elif g=='liftM': RES[g]=1536; JO[g]=JO['lift']; bake(g,g,camera(dz=-2*CAM['pos'][2])); del JO[g]  # as the floor sees it: from below
        else: bake(g,g,cam)
    # export: visible faces and bake UVs only
    for g in BAKE:
        o=JO[g]; bm=bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.index not in vis[g]],context='FACES'); bm.to_mesh(o.data); bm.free(); [o.data.uv_layers.remove(o.data.uv_layers[q]) for q in('UVMap','cells') if o.data.uv_layers.get(q)]; m=bpy.data.materials.new(g); o.data.materials.clear(); o.data.materials.append(m); o.name=g; o.data.polygons.foreach_set('material_index',[0]*len(o.data.polygons))
    for g in('glow','liftglow','glass'):
        for i,o in enumerate(GROUPS[g]): o.hide_render=False
    bpy.ops.object.select_all(action='DESELECT')
    for g in BAKE: JO[g].select_set(True)
    for g in('glow','liftglow','glass'):
        for o in GROUPS[g]:
            while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        by={}
        for o in GROUPS[g]: by.setdefault(o.data.materials[0].name,[]).append(o)
        for mn,obs in by.items():
            bpy.ops.object.select_all(action='DESELECT')
            for o in obs: o.select_set(True)
            bpy.context.view_layer.objects.active=obs[0]
            if len(obs)>1: bpy.ops.object.join()
            obs[0].name=('glass' if g=='glass' else ('lift-' if g=='liftglow' else 'glow-')+mn); GROUPS.setdefault('_x',[]).append(obs[0])
    bpy.ops.object.select_all(action='DESELECT')
    for o in GROUPS['_x']+list(JO.values()): o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=OUT+'/lobby-raw.glb',use_selection=True,export_format='GLB',export_normals=False,export_materials='PLACEHOLDER',export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_apply=False)
    hull=[tuple(LM@Vector((x,y,z))) for x in(-LW/2,LW/2) for y in(-LD/2,LD/2) for z in(0,LH)]
    c=cam; json.dump(dict(pos=list(CAM['pos']),yaw=c.rotation_euler.z,vfov=CAM['vfov'],shift=CAM['shift'],lift=[.12,-2.55],hull=hull),open(OUT+'/lobby.json','w')); print('EXPORTED',flush=True)
if ARG[1]=='garden':
    for o in O:
        if o.type in('MESH','LIGHT'): o.hide_render=True
    c=bpy.data.cameras.new('p'); c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; o=O.new('p',c); sc.collection.objects.link(o); o.rotation_euler=(pi/2,0,0); sc.camera=o; c.longitude_min,c.longitude_max,c.latitude_min,c.latitude_max=[math.radians(v) for v in(-52,-12,-18,30)]; cycles(32); sc.cycles.use_denoising=False; sc.render.resolution_x=1600; sc.render.resolution_y=1920; sc.render.image_settings.file_format='PNG'; sc.render.filepath=ARG[2]; bpy.ops.render.render(write_still=True); print('GARDEN')
if ARG[1]=='finish':  # denoise baked EXRs and apply the same view transform as the reference render
    IN,OUT=ARG[2],ARG[3]; cycles(1); tr=bpy.data.node_groups.new('fin','CompositorNodeTree'); sc.compositing_node_group=tr; tr.interface.new_socket('Image',in_out='OUTPUT',socket_type='NodeSocketColor'); ni=tr.nodes.new('CompositorNodeImage'); dn=tr.nodes.new('CompositorNodeDenoise'); go=tr.nodes.new('NodeGroupOutput'); tr.links.new(ni.outputs[0],dn.inputs[0]); tr.links.new(dn.outputs[0],go.inputs[0]); camera()
    for o in O:
        if o.type in('MESH','LIGHT'): o.hide_render=True
    for fn in sorted(os.listdir(IN)):
        if not fn.endswith('.exr') or (len(ARG)>4 and fn[:-4] not in ARG[4].split(',')): continue
        im=bpy.data.images.load(IN+'/'+fn); im.colorspace_settings.name='sRGB'; ni.image=im; sc.render.resolution_x,sc.render.resolution_y=im.size; sc.render.resolution_percentage=100; sc.render.use_compositing=True; sc.render.image_settings.file_format='PNG'; sc.render.filepath=f'{OUT}/{fn[:-4]}.png'; t=time.time(); bpy.ops.render.render(write_still=True); print('FIN',fn,round(time.time()-t,1),flush=True)

if ARG[1]=='phone':
    CAM.update(vfov=60.0,shift=.03); camera(1080,2160); cycles(int(ARG[3])); sc.render.resolution_percentage=int(ARG[4]); sc.render.image_settings.file_format='PNG'; sc.render.filepath=ARG[2]; bpy.ops.render.render(write_still=True); print('DONE phone',flush=True)
