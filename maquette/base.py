import bpy, bmesh, json, math, sys, os
import numpy as np
from mathutils import Vector, Matrix, Euler
D=os.path.dirname(os.path.abspath(__file__)); TEX=D+'/textures/'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
data=json.load(open(D+'/logos.json')); ST=data['stations']; MARKS=data['logos']
for k,p in np.load(D+'/logos.npz').items(): MARKS[k]['p']=p
PITCH,SIDE=11.8,9.6
PLOTS=[(-1,0,1.2),(0,0,1.8),(1,0,2.4),(1,-1,4.6),(0,-1,5.2),(-1,-1,5.8),(-.5,-2,8.4),(.5,-2,9)]
PLAN=os.environ.get('PLAN','accueil')  # accueil : les huit terrasses ; tel : deux par rangée ; seul : une à la fois
if PLAN=='tel': PLOTS=[(-.5,0,1.2),(.5,0,1.8),(.5,-1,4.4),(-.5,-1,3.8),(-.5,-2,6.6),(.5,-2,7.2),(.5,-3,10.),(-.5,-3,9.4)]
if PLAN=='seul': PLOTS=[(0,0,1.2)]*8
ORI=[Vector((x*PITCH,-z*PITCH,h)) for x,z,h in PLOTS]
O=Vector((0,0,0)); rng=np.random.default_rng(7)

def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
class N:
    """petit assistant pour écrire un graphe de matière"""
    def __init__(s,name):
        s.m=bpy.data.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.b=s.t.nodes['Principled BSDF']; s.out=s.t.nodes['Material Output']
    def n(s,kind,ins={},**kw):
        x=s.t.nodes.new('ShaderNode'+kind)
        for k,v in kw.items(): setattr(x,k,v)
        for k,v in ins.items(): s.put(x.inputs[k],v)
        return x
    def put(s,sock,v):
        if isinstance(v,bpy.types.NodeSocket): s.t.links.new(v,sock)
        elif isinstance(v,bpy.types.Node): s.t.links.new(v.outputs[0],sock)
        else: sock.default_value=v
    def set(s,**kw):
        names=dict(color='Base Color',rough='Roughness',metal='Metallic',coat='Coat Weight',coatr='Coat Roughness',trans='Transmission Weight',ior='IOR',normal='Normal',emit='Emission Color',es='Emission Strength',alpha='Alpha',sss='Subsurface Weight',spec='Specular IOR Level')
        for k,v in kw.items(): s.put(s.b.inputs[names[k]],v)
        return s
    def ramp(s,fac,stops,ip='LINEAR'):
        r=s.n('ValToRGB',{0:fac}); e=r.color_ramp.elements; r.color_ramp.interpolation=ip
        while len(e)<len(stops): e.new(.5)
        for el,(p,c) in zip(e,stops): el.position=p; el.color=lin(c) if isinstance(c,str) else (c,c,c,1)
        return r.outputs[0]
    def coord(s,kind='Object',scale=(1,1,1),rot=(0,0,0),loc=(0,0,0)):
        c=s.n('TexCoord').outputs[kind]
        return s.n('Mapping',{0:c,'Scale':scale,'Rotation':rot,'Location':loc}).outputs[0]
    def noise(s,vec,scale=5,detail=6,rough=.55,dist=0): return s.n('TexNoise',{'Vector':vec,'Scale':scale,'Detail':detail,'Roughness':rough,'Distortion':dist}).outputs[0]
    def bump(s,h,strength=.2,dist=.02,normal=None):
        i={'Height':h,'Strength':strength,'Distance':dist}
        if normal: i['Normal']=normal
        return s.n('Bump',i).outputs[0]
    def mix(s,f,a,b,mode='MIX'):
        x=s.n('Mix',data_type='RGBA',blend_type=mode); s.put(x.inputs[0],f)
        for i,v in ((6,a),(7,b)): s.put(x.inputs[i],lin(v) if isinstance(v,str) else v)
        return x.outputs[2]
    def math(s,op,a,b=0,c=0):
        x=s.n('Math',operation=op); s.put(x.inputs[0],a); s.put(x.inputs[1],b); s.put(x.inputs[2],c); return x.outputs[0]
    def shadowless(s,tint):
        """verre et eau : la lumière traverse sans calcul de caustique"""
        lp=s.n('LightPath'); t=s.n('BsdfTransparent',{0:lin(tint)}); mx=s.n('MixShader'); f=s.math('MAXIMUM',lp.outputs['Is Shadow Ray'],lp.outputs['Is Diffuse Ray'])
        s.put(mx.inputs[0],f); s.put(mx.inputs[1],s.b); s.put(mx.inputs[2],t); s.put(s.out.inputs[0],mx); return s

MAT={}
def plain(name,color,rough,**kw):
    x=N(name); grain=x.noise(x.coord(),kw.pop('gs',9),5); sm=kw.pop('smudge',.12)
    x.set(color=lin(color),rough=x.n('MapRange',{0:grain,1:.3,2:.7,3:max(.02,rough-sm),4:min(1,rough+sm)}).outputs[0],**kw)
    b=kw.get('b'); MAT[name]=x.m; return x
def materials():
    # contreplaqué de bouleau : fil du bois dessus, plis alternés sur la tranche
    x=N('ply'); g=x.n('NewGeometry'); rnd=x.n('ObjectInfo').outputs['Random']
    sh=x.n('CombineXYZ',{0:x.math('MULTIPLY',rnd,40),1:x.math('MULTIPLY',rnd,23)}).outputs[0]
    v=x.n('VectorMath',{0:x.coord(),1:sh},operation='ADD').outputs[0]
    st=x.n('Mapping',{0:v,'Scale':(.22,3.2,1)}).outputs[0]
    grain=x.noise(st,1.6,9,.62,1.1); fine=x.noise(x.n('Mapping',{0:v,'Scale':(1.2,38,1)}).outputs[0],1.4,4)
    top=x.mix(x.math('MULTIPLY',fine,.22),x.ramp(grain,[(.3,'#c79c66'),(.48,'#dcb886'),(.62,'#e6c79b'),(.8,'#d4ab76')]),'#a87a48')
    z=x.n('SeparateXYZ',{0:x.coord()}).outputs[2]; nz=x.n('SeparateXYZ',{0:g.outputs['Normal']}).outputs[2]
    wob=x.math('MULTIPLY',x.noise(x.coord(scale=(.8,.8,.1)),1.2,2),.02)
    ply=x.math('FRACT',x.math('MULTIPLY',x.math('ADD',z,wob),3.5/.27))
    streak=x.noise(x.coord(scale=(3,3,60)),2.5,4)
    edge=x.mix(x.ramp(ply,[(.0,0),(.06,1),(.46,1),(.52,0)]),x.mix(streak,'#6f4a29','#a4744a'),x.mix(streak,'#c49b69','#e2c092'))
    tone=x.n('HueSaturation',{'Color':x.mix(x.math('GREATER_THAN',x.math('ABSOLUTE',nz),.7),edge,top),'Hue':.507,'Value':x.n('MapRange',{0:rnd,3:1.16,4:1.34}).outputs[0],'Saturation':.6}).outputs[0]
    x.set(color=tone,rough=x.n('MapRange',{0:fine,3:.42,4:.68}).outputs[0],normal=x.bump(fine,.12,.01),coat=.06,coatr=.35); MAT['ply']=x.m
    # béton coulé
    x=N('concrete'); c=x.coord(); a=x.noise(c,.9,9,.62); b=x.noise(c,14,5); vo=x.n('TexVoronoi',{'Vector':c,'Scale':5.5}).outputs[0]
    pore=x.ramp(vo,[(.03,0),(.11,1)])
    x.set(color=x.mix(x.math('MULTIPLY',x.math('SUBTRACT',1,pore),.5),x.mix(b,x.ramp(a,[(.3,'#8f8d86'),(.5,'#a9a7a0'),(.7,'#bcbab3')]),'#9b9992'),'#5f5d58'),rough=.82,normal=x.bump(pore,.5,.03,x.bump(b,.25,.02))); MAT['concrete']=x.m
    # acier poudré noir, avec un grain d'orange
    for n,cl,r in (('black','#1d1e20',.5),('white','#e9e8e3',.42),('grey','#9da0a1',.45),('blue','#33506b',.45),('red','#c9210f',.36)):
        x=plain(n,cl,r,smudge=.08); x.set(normal=x.bump(x.noise(x.coord(),42,2),.05,.01),coat=.12,coatr=.3)
    # métaux
    for n,cl,r in (('steel','#b9bbbd',.3),('alu','#c9cbcd',.36),('dark','#4b4d50',.38)):
        x=plain(n,cl,r,metal=1,smudge=.03,gs=3); br=x.noise(x.coord(scale=(1,60,60)),3,3); x.set(normal=x.bump(br,.035,.005))
    plain('brass','#b08b4a',.32,metal=1)
    # carreaux émaillés
    x=plain('tile','#efeeea',.2,smudge=.06); x.set(coat=.5,coatr=.08,normal=x.bump(x.noise(x.coord(),1.3,2),.06,.02))
    x=plain('rubber','#161719',.72); x=plain('key','#232427',.55,smudge=.05); x=plain('bezel','#08090a',.12,smudge=.03,coat=1,coatr=.03)
    x=plain('cord','#c41f10',.85); w=x.n('TexWave',{'Vector':x.coord('Generated',(1,1,1)),'Scale':60}); x.set(normal=x.bump(w.outputs[0],.3,.01))
    x=N('paper'); r=x.n('ObjectInfo').outputs['Random']; x.set(color=x.ramp(r,[(0,'#efede6'),(.55,'#f4f2ec'),(.62,'#c59f6e'),(.78,'#cba877'),(.8,'#dfe3e4'),(1,'#f1efe8')],'CONSTANT'),rough=.8,normal=x.bump(x.noise(x.coord(),16,5),.08,.01)); MAT['paper']=x.m
    plain('sheet','#f3f2ed',.8)
    x=N('glass').set(color=lin('#f4fbf8'),rough=.015,trans=1.,ior=1.47).shadowless('#e6eeeb'); MAT['glass']=x.m
    x=N('acryl').set(color=lin('#fbfdfd'),rough=.01,trans=1.,ior=1.3).shadowless('#eef3f3'); MAT['acryl']=x.m
    x=N('water'); c=x.coord(); w=x.noise(c,1.7,4,.5,.6); x.set(color=lin('#b9c1bd'),rough=.02,trans=1.,ior=1.33,normal=x.bump(w,.35,.09)).shadowless('#b7bdb9'); MAT['water']=x.m
    x=N('led').set(color=lin('#0a2b14'),emit=lin('#4dff8a'),es=5.); MAT['led']=x.m
    x=N('ledr').set(color=lin('#2b0a0a'),emit=lin('#ff3a20'),es=6.); MAT['ledr']=x.m
    x=N('floor'); c=x.coord(); x.set(color=x.ramp(x.noise(c,.12,6,.6),[(.3,'#cbccc9'),(.7,'#d3d4d1')]),rough=.9,normal=x.bump(x.noise(c,6,5),.04,.02)); MAT['floor']=x.m

def image(name,rough=.8,emit=0,gloss=0,alpha=False):
    key='img_'+name
    if key in MAT: return MAT[key]
    x=N(key); t=x.n('TexImage',{0:x.n('TexCoord').outputs['UV']}); t.image=bpy.data.images.load(name if name.startswith('/') else TEX+name+'.png'); t.interpolation='Cubic'; t.extension='EXTEND'
    if emit: x.set(color=(.004,.004,.005,1),emit=t.outputs[0],es=emit,rough=.09,spec=.5)
    else: x.set(color=t.outputs[0],rough=rough,coat=gloss,coatr=.06)
    if alpha: x.set(alpha=t.outputs[1])
    MAT[key]=x.m; return x.m
def brand(c):
    c='#211e1b'  # une seule encre pour tous les logos
    k='brand'+c
    if k not in MAT:
        x=plain(k,c,.3,smudge=.05); x.set(coat=.35,coatr=.1)
    return MAT[k]

def link(ob,mat,loc=(0,0,0),rot=(0,0,0),parent=None):
    if mat: ob.data.materials.append(MAT[mat] if isinstance(mat,str) else mat)
    if parent is not None: ob.parent=parent; ob.location=loc
    else: ob.location=O+Vector(loc)
    ob.rotation_euler=rot; col.objects.link(ob); return ob
CACHE={}
def rounded(me,ob,b,seg=2):
    m=ob.modifiers.new('b','BEVEL'); m.width=b; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=.6; m.harden_normals=True
def smooth(me): me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
def box(w,d,h,loc,mat,b=.02,rot=(0,0,0),parent=None,seg=2):
    """w : x, d : profondeur, h : hauteur ; loc est le centre de la base"""
    key=(round(w,4),round(d,4),round(h,4),mat if isinstance(mat,str) else id(mat))
    me=CACHE.get(key); new=me is None
    if new:
        me=bpy.data.meshes.new('box'); X,Y=w/2,d/2
        me.from_pydata([(-X,-Y,0),(X,-Y,0),(X,Y,0),(-X,Y,0),(-X,-Y,h),(X,-Y,h),(X,Y,h),(-X,Y,h)],[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); smooth(me)
        me.materials.append(MAT[mat] if isinstance(mat,str) else mat); CACHE[key]=me
    ob=bpy.data.objects.new('box',me); rounded(me,ob,min(b,w/2.1,d/2.1,h/2.1),seg); return link(ob,None,loc,rot,parent)
def cyl(r,h,loc,mat,b=.015,rot=(0,0,0),parent=None,n=48,r2=None):
    me=bpy.data.meshes.new('cyl'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r,radius2=r if r2 is None else r2,depth=h); bmesh.ops.translate(bm,verts=bm.verts,vec=(0,0,h/2)); bm.to_mesh(me); bm.free(); smooth(me)
    ob=bpy.data.objects.new('cyl',me); rounded(me,ob,min(b,r/2.1,h/2.1)); return link(ob,mat,loc,rot,parent)
def tube(pts,r,mat,parent=None,bez=False,res=6):
    cu=bpy.data.curves.new('tube','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res; cu.use_fill_caps=True
    if bez:
        sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
        for bp,p in zip(sp.bezier_points,pts): bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
        cu.resolution_u=16
    else:
        sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
        for bp,p in zip(sp.points,pts): bp.co=(*p,1)
    return link(bpy.data.objects.new('tube',cu),mat,parent=parent)
def ring(R,r,loc,mat,rot=(0,0,0),parent=None):
    a=np.linspace(0,2*np.pi,49); cu=tube([(R*math.cos(t),R*math.sin(t),0) for t in a],r,mat,parent); cu.location=Vector(loc) if parent else O+Vector(loc); cu.rotation_euler=rot; return cu
def plane(w,h,loc,rot,mat,parent=None):
    me=bpy.data.meshes.new('plane'); me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
    for l,c in zip(uv.data,[(0,0),(1,0),(1,1),(0,1)]): l.uv=c
    return link(bpy.data.objects.new('plane',me),mat,loc,rot,parent)
def raw(verts,faces,mat,loc=(0,0,0),rot=(0,0,0),parent=None,flat=False):
    me=bpy.data.meshes.new('raw'); me.from_pydata(verts,[],faces); 
    if not flat: smooth(me)
    return link(bpy.data.objects.new('raw',me),mat,loc,rot,parent)
def relief(id,size,depth,loc,rot,mat,parent=None,b=.006):
    p=np.array(MARKS[id]['p'],dtype=np.float32).reshape(-1,3)*(size,size,depth/.1); me=bpy.data.meshes.new(id); n=len(p)//3
    me.from_pydata(p.tolist(),[],np.arange(n*3).reshape(-1,3).tolist()); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.dissolve_limit(bm,angle_limit=.02,verts=bm.verts,edges=bm.edges); bm.to_mesh(me); bm.free(); smooth(me)
    ob=bpy.data.objects.new(id,me); rounded(me,ob,b,1); return link(ob,mat,loc,rot,parent)
def empty(loc,rot=(0,0,0),parent=None):
    e=bpy.data.objects.new('e',None); e.rotation_euler=rot; e.location=Vector(loc) if parent else O+Vector(loc); e.parent=parent; col.objects.link(e); return e
UP=(math.pi/2,0,0)
