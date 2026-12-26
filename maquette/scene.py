from base import *
import base
materials()
def at(v): base.O=v

HOT={}
def terrace(i,st):
    o=ORI[i]; at(o); n=round(o.z/.3)
    for k in range(n):
        s=0 if k==0 else (((k*37+i*11)%7)-3)*.008
        box(SIDE,SIDE,.292,(s,s*.7,-.3*(k+1)+.004),'ply',.018)
    m=MARKS['_'+st['name']]; size=.6
    relief('_'+st['name'],size,.07,(-SIDE/2+.45+m['w']*size/2,-SIDE/2-.002,-.82),UP,'letters')
    # pupitre et carreaux émaillés
    desk=empty((0,-2.72,.62),(.36,0,0)); box(8.8,3.36,.1,(0,0,-.05),'black',.03,parent=desk)
    for x in (-3.9,3.9):
        box(.12,.12,1.16,(x,-1.3,0),'black'); box(.12,.12,.12,(x,-4.15,0),'black')
        for y in (-1.5,1.5): cyl(.07,.03,(x*1.09,y,.05),'steel',.01,parent=desk,n=24)
    unit,gap=1.46,.12
    W=lambda t:max(unit,MARKS[t]['w']*.5+.55) if MARKS[t]['t'] else unit
    tot=sum(W(t)+gap for t in st['tech']); rows=[[],[]]; run=0
    for t in st['tech']: rows[0 if run<tot/2-.4 else 1].append(t); run+=W(t)+gap
    hot={}
    for r,row in enumerate(rows):
        span=sum(W(t)+gap for t in row)-gap; fit=min(1,8.3/span); x=-span*fit/2
        for t in row:
            w=W(t)*fit; m=MARKS[t]; y=.8-r*1.6; tl=(rng.random(2)-.5)*.012
            e=empty((x+w/2,y,.05),(tl[0],tl[1],(rng.random()-.5)*.016),desk)
            box(w,unit,.15,(0,0,0),'tile',.045,parent=e,seg=3)
            s=min(.42,(w-.34)/m['w']) if m['t'] else min(.94,.94/max(m['w'],m['h']*1.02))
            relief(t,s,.028,(0,-s/2 if m['t'] else 0,.149),(0,0,0),brand(m['c']),e)
            hot[t]=(e,w,unit); x+=w+gap*fit
    HOT[st['id']]=hot

def keyboard(e,cols,rows,u,mat='key',h=.05,space=True):
    for r in range(rows):
        if space and r==0:
            for x,w in ((-cols*.36,1.5),(0,5.6),(cols*.36,1.5)): box(u*w-.03,u-.03,h,(x*u,(r-(rows-1)/2)*u,0),mat,.018,parent=e)
            for x in (-.47,-.265,.265,.47): box(u*.94,u-.03,h,(x*cols*u,(r-(rows-1)/2)*u,0),mat,.018,parent=e)
            continue
        off=(r%3)*.12
        for c in range(cols): box(u-.03,u-.03,h,((c-(cols-1)/2)*u,(r-(rows-1)/2)*u,0),mat,.018,parent=e)

def languages():
    # ordinateur portable ouvert sur le code du stage
    e=empty((-1.15,2.15,0),(0,0,.12)); W,Dp=4.9,3.3
    box(W,Dp,.15,(0,0,.03),'alu',.06,parent=e,seg=4)
    for x in (-2.1,2.1):
        for y in (-1.4,1.4): cyl(.09,.03,(x,y,0),'rubber',.005,parent=e,n=20)
    box(4.3,1.62,.012,(0,.55,.172),'rubber',.004,parent=e); k=empty((0,.55,.17),parent=e); keyboard(k,14,5,.3)
    box(1.7,1.0,.006,(0,-.95,.178),'dark',.003,parent=e)
    lid=empty((0,Dp/2-.04,.17),(-.24,0,0),e)
    box(W,.09,3.2,(0,.02,.05),'alu',.04,parent=lid,seg=4); box(W-.06,.012,3.12,(0,-.03,.09),'bezel',.004,parent=lid)
    plane(4.62,2.8875,(0,-.0375,1.68),UP,image('code',emit=1.15),lid); cyl(.09,4.2,(-2.1,.02,.03),'dark',.01,(0,math.pi/2,0),lid,24)
    # la requête imprimée, un crayon
    for a,z,dx in ((.2,0,.1),(-.05,.012,0),(-.13,.024,-.05)): 
        p=empty((3.0+dx,2.45,z),(0,0,a)); box(2.1,2.97,.01,(0,0,0),'sheet',.002,parent=p)
    plane(2.1,2.97,(0,0,.0112),(0,0,0),image('listing',.75),p)
    pen=empty((3.55,1.35,.1),(0,0,.5)); cyl(.062,1.7,(-.85,0,0),'red',.004,(0,math.pi/2,0),pen,6); cyl(.062,.24,(-.85,0,0),'ply',.001,(0,-math.pi/2,0),pen,24,.006); cyl(.064,.14,(.85,0,0),'steel',.01,(0,math.pi/2,0),pen,24); cyl(.06,.13,(.99,0,0),'rubber',.02,(0,math.pi/2,0),pen,24)

def engineering():
    # canal d'essai : fond en béton, parois en verre, vanne de régulation
    cx,cy,L,Wd,H=-1.25,2.55,6.5,2.7,2.0
    box(L+.3,Wd+.3,.3,(cx,cy,0),'concrete',.03); box(L+.3,.22,H,(cx,cy+Wd/2+.02,.3),'concrete',.03); box(.2,Wd,H,(cx-L/2-.05,cy,.3),'concrete',.03)
    box(.2,Wd,.55,(cx+L/2+.05,cy,.3),'concrete',.03)
    box(L,.06,H-.1,(cx,cy-Wd/2-.05,.32),'glass',.01)
    for x in np.linspace(-L/2,L/2,4): box(.1,.14,H+.05,(cx+x,cy-Wd/2-.05,.27),'dark',.012)
    box(L+.2,.18,.1,(cx,cy-Wd/2-.05,H+.3),'dark',.015)
    g=cx+.15
    for x0,x1,h in ((cx-L/2+.05,g-.03,1.42),(g+.07,cx+L/2-.05,.62)): box(x1-x0,Wd-.06,h,((x0+x1)/2,cy,.302),'water',.004)
    for y in (cy-Wd/2+.12,cy+Wd/2-.12): box(.22,.2,3.45,(g,y,.3),'dark',.02)
    box(.34,Wd+.1,.26,(g,cy,3.7),'dark',.03); box(.09,Wd-.35,1.75,(g,cy,.62),'red',.015)
    for z in (1.0,1.55,2.1): box(.17,Wd-.4,.08,(g,cy,z),'red',.015)
    cyl(.055,2.5,(g,cy,2.2),'steel',.005,n=24); ring(.42,.045,(g,cy,4.45),'red'); cyl(.1,.2,(g,cy,4.35),'dark')
    for a in (0,math.pi/2): cyl(.026,.8,(g-.4*math.cos(a),cy-.4*math.sin(a),4.45),'red',.002,(math.pi/2,0,a+math.pi/2),n=12)
    for x in (-3.9,1.45): box(.3,.02,1.96,(x,cy+Wd/2-.1,.32),'white',.004); plane(.28,1.92,(x,cy+Wd/2-.112,1.3),UP,image('gauge',.5))
    # capteur de niveau et baie de serveurs
    box(.1,.8,.08,(1.1,cy+1.05,H+.3),'dark'); box(.3,.3,.34,(1.1,cy+.6,H+.02),'white',.03); cyl(.09,.16,(1.1,cy+.6,H-.14),'dark',.01)
    r=empty((3.5,2.75,0),(0,0,-.06)); w,d,h=2.0,2.4,3.7
    box(w,d,.12,(0,0,.06),'black',.02,parent=r); box(w,d,.1,(0,0,h),'black',.02,parent=r)
    for x in (-w/2+.06,w/2-.06):
        for y in (-d/2+.06,d/2-.06): box(.11,.11,h,(x,y,.08),'black',.012,parent=r)
        box(.03,d-.2,h-.1,(x,0,.12),'black',.004,parent=r)
    box(w-.1,.03,h-.1,(0,d/2-.04,.12),'black',.004,parent=r)
    for k in range(8):
        z=.24+k*.42; u=empty((0,-d/2+.1,z),parent=r); box(w-.24,d-.4,.37,(0,d/2-.2,0),'grey' if k%3 else 'dark',.012,parent=u)
        if k in (3,7):
            for q in range(26): box(.03,.012,.26,((q-12.5)*.062,-.008,.055),'rubber',.003,parent=u)
        else:
            for q in range(6): 
                x=(q-2.5)*.272; box(.25,.03,.31,(x,-.012,.03),'black',.01,parent=u); box(.17,.02,.05,(x,-.036,.06),'steel',.006,parent=u); box(.022,.012,.022,(x+.09,-.03,.27),'led',.002,parent=u)
    tube([Vector(p) for p in ((1.1,cy+1.0,2.42),(1.25,cy+1.2,2.75),(2.0,3.95,2.2),(2.45,3.9,.5),(2.7,3.8,.35))],.035,'rubber',bez=True)

def analysis():
    counts=[14,22,17,30,25,37,19]; envs=[image('env',.75),image('env2',.75)]
    box(8.9,2.0,.12,(0,2.5,0),'ply',.02); box(8.9,.1,1.5,(0,3.52,0),'ply',.02)
    for i in range(8): box(.09,2.0,1.15,(-4.4+i*1.257,2.5,.12),'ply',.015)
    for i,c in enumerate(counts):
        x=-3.77+i*1.257
        for n in range(c):
            t=.062+.03*rng.random(); 
            if n==0: z=.13
            a=(rng.random()-.5)*.09; px,py=x+(rng.random()-.5)*.07,2.42+(rng.random()-.5)*.14
            box(.98,1.4,round(t,2),(px,py,z),'paper',.018,(0,0,a)); z+=round(t,2)+.004
        plane(.95,1.36,(px,py,z-.003),(0,0,a),envs[i%3==1])
        if i==5:
            box(1.0,.1,.012,(px,py+.05,z-.002),'red',.004,(0,0,a)); 
            for s in (-1,1): box(.012,.1,z-1.27,(px+s*.5,py+.05,1.27),'red',.004,(0,0,a))
        box(.7,.03,.2,(x,1.485,.2),'white',.006)

def learning():
    # cube de données : une plaque de verre acrylique par bande de Sentinel-2
    box(3.4,2.7,.16,(-2.7,2.75,0),'black',.02)
    for i,n in enumerate(['ir','b8','b4','b3','b2']):
        y=1.7+i*.5; box(2.75,.06,2.85,(-2.7,y,.14),'acryl',.008); plane(2.55,2.55,(-2.7,y-.0305,1.62),UP,image(n,.35,gloss=.6))
        if i: plane(2.55,2.55,(-2.7,y+.032,1.62),(math.pi/2,0,math.pi),'sheet')
    for z in (1.42,1.72): box(.52,.1,.1,(-.62,1.9,z),'black',.01)
    box(5.1,1.7,.16,(2.05,2.45,0),'black',.02)
    c=Vector((1.95,2.3,1.75)); box(1.5,1.5,1.5,c-Vector((0,0,.75)),'glass',.02); cyl(.05,.86,(c.x,c.y,.14),'steel')
    for i in range(6):
        for j in range(6):
            for k in range(6):
                if rng.random()<.62/(1+i+(5-j)+k): box(.185,.185,.185,(c.x-.55+i*.22,c.y-.55+k*.22,c.z-.64+j*.22),'red',.012,rot=(0,0,0))
    def matrix(rows,cols,loc,rot):
        e=empty(loc,rot); box(cols*.22+.1,.08,rows*.22+.1,(0,.05,-(rows*.22+.1)/2),'ply',.012,parent=e)
        for r in range(rows):
            for q in range(cols):
                v=abs(math.sin(r*(q+1)*.42+q)); box(.196,.06+round(v*5)/5*.16,.196,((q-(cols-1)/2)*.22,-(.03+round(v*5)/5*.08),(r-(rows-1)/2)*.22-.098),'black' if v>.8 else 'grey' if v>.52 else 'white',.012,parent=e)
    matrix(11,6,(.36,2.3,1.75),(0,0,.1)); matrix(6,11,(3.72,2.4,1.75),(0,0,-.1)); matrix(6,6,(1.95,2.75,3.5),(-.3,0,0))
    for x,z in ((.36,.5),(3.72,1.1)): cyl(.045,z,(x,2.42,.12),'steel')
    cyl(.045,2.9,(1.95,3.2,.12),'steel')

def fbm(shape,base_,oct=5,seed=0):
    r=np.random.default_rng(seed); out=np.zeros(shape); amp=1
    for o in range(oct):
        n=(max(2,int(shape[0]/base_*2**o)+2),max(2,int(shape[1]/base_*2**o)+2)); g=r.random(n)
        y=np.linspace(0,n[0]-1.001,shape[0]); x=np.linspace(0,n[1]-1.001,shape[1]); iy,ix=y.astype(int),x.astype(int); fy,fx=(y-iy)[:,None],(x-ix)[None]; fy,fx=fy*fy*(3-2*fy),fx*fx*(3-2*fx)
        out+=amp*((g[iy][:,ix]*(1-fx)+g[iy][:,ix+1]*fx)*(1-fy)+(g[iy+1][:,ix]*(1-fx)+g[iy+1][:,ix+1]*fx)*fy); amp*=.5
    return out/(2-2**(1-oct))
def vision():
    X0,X1,Y0,Y1,Z=-3.0,4.5,.85,4.45,.42; nx,ny=1000,480; xs=np.linspace(X0,X1,nx); ys=np.linspace(Y0,Y1,ny); gx,gy=np.meshgrid(xs,ys)
    f1=fbm((ny,nx),130,5,1); f2=fbm((ny,nx),26,4,2); f3=fbm((ny,nx),7,3,3); h=Z+(f1-.5)*.05+(f3-.5)*.018
    dirt=np.zeros_like(h); hole=np.zeros_like(h)
    for x,y,s in ((-1.35,1.75,.62),(2.3,1.75,.5),(3.1,3.75,.33)):
        d=np.hypot((gx-x)/s,(gy-y)/(s*.68))+(f1-.5)*.9+(f2-.5)*.5; m=np.clip((1-d)/.16,0,1); hole=np.maximum(hole,m); h-=m*(.17+.09*(f2-.5)); h+=m*(f3-.5)*.1; dirt=np.maximum(dirt,np.clip((1.75-d)/.8,0,1))
    crack=np.zeros_like(h); r=np.random.default_rng(5)
    def carve(x,y,a,n,w):
        for i in range(n):
            a+=(r.random()-.5)*1.2; x2,y2=x+math.cos(a)*.2,y+math.sin(a)*.17; dx,dy=x2-x,y2-y; t=np.clip(((gx-x)*dx+(gy-y)*dy)/(dx*dx+dy*dy),0,1); d=np.hypot(gx-x-t*dx,gy-y-t*dy)+(f3-.5)*.03; crack[:]=np.maximum(crack,np.clip((w-d)/(w*.5),0,1))
            if w>.012 and r.random()<.35: carve(x2,y2,a+(1.2 if r.random()<.5 else -1.2),4,w*.6)
            x,y=x2,y2
    carve(-.7,3.95,.05,13,.024); carve(3.9,1.3,1.7,9,.018); carve(-2.7,2.9,.4,6,.014)
    h-=crack*.09
    paint=np.zeros_like(h)
    for i in range(4): x=-2.6+i*2.05; paint=np.maximum(paint,((gx>x)&(gx<x+1.15)&(abs(gy-2.72)<.085)).astype(float))
    paint*=np.clip((f2*.6+f3*.55-.42)*7,0,1)*(1-hole)*(1-crack); h+=paint*.006
    v=np.stack([gx,gy,h],-1).reshape(-1,3); idx=np.arange(nx*ny).reshape(ny,nx); q=np.stack([idx[:-1,:-1],idx[:-1,1:],idx[1:,1:],idx[1:,:-1]],-1).reshape(-1,4)
    me=bpy.data.meshes.new('route'); me.vertices.add(len(v)); me.vertices.foreach_set('co',v.ravel()); me.loops.add(q.size); me.loops.foreach_set('vertex_index',q.ravel()); me.polygons.add(len(q)); me.polygons.foreach_set('loop_start',np.arange(0,q.size,4)); me.update(calc_edges=True); smooth(me)
    ca=me.color_attributes.new('masque','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.stack([np.maximum(hole,crack),dirt,paint,np.ones_like(h)],-1).ravel())
    x=N('asphalt'); c=x.coord(); vo=x.n('TexVoronoi',{'Vector':c,'Scale':17}); vo2=x.n('TexVoronoi',{'Vector':c,'Scale':41}); s=x.n('SeparateColor',{0:x.n('VertexColor',layer_name='masque').outputs[0]})
    st=x.ramp(vo.outputs[1],[(0,'#3b3c3d'),(.35,'#55565650'[:7]),(.6,'#6c6b68'),(.8,'#474849'),(1,'#8a8780')]); tar=x.math('SMOOTH_MAX',x.ramp(vo.outputs[0],[(.25,0),(.5,1)]),0)
    a=x.mix(tar,st,'#2f3031'); a=x.mix(x.math('MULTIPLY',x.noise(c,.8,5),.55),a,'#5e5d5a'); a=x.mix(x.math('MULTIPLY',s.outputs[1],.35),a,'#8a7a63'); a=x.mix(x.math('MULTIPLY',s.outputs[0],.75),a,x.mix(x.noise(c,9,5),'#2b2520','#5c4e3f')); a=x.mix(s.outputs[2],a,'#e3e1d8')
    x.set(color=a,rough=.86,normal=x.bump(vo.outputs[0],.55,-.03,x.bump(vo2.outputs[0],.4,-.015))); MAT['asphalt']=x.m; link(bpy.data.objects.new('route',me),'asphalt')
    # tranche de la chaussée : gravillons liés
    for w,d,l in ((X1-X0,.04,((X0+X1)/2,Y0+.02,0)),(X1-X0,.04,((X0+X1)/2,Y1-.02,0)),(.04,Y1-Y0,(X0+.02,(Y0+Y1)/2,0)),(.04,Y1-Y0,(X1-.02,(Y0+Y1)/2,0))): box(w,d,Z-.02,l,'asphalt',.004)
    rk=[]
    for k in range(6):
        me=bpy.data.meshes.new('caillou'); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1); 
        for vv in bm.verts: vv.co*=1+.35*(r.random()-.5); vv.co.z*=.7
        bm.to_mesh(me); bm.free(); me.materials.append(MAT['gravel']); rk.append(me)
    for x,y,s,n in ((-1.35,1.75,.62,120),(2.3,1.75,.5,90),(3.1,3.75,.33,45)):
        for k in range(n):
            a=r.random()*6.28; q=abs(r.normal())*.75; px,py=x+math.cos(a)*s*q*1.15,y+math.sin(a)*s*q*.85; 
            if not(X0+.1<px<X1-.1 and Y0+.1<py<Y1-.1): continue
            z=h[int((py-Y0)/(Y1-Y0)*(ny-1)),int((px-X0)/(X1-X0)*(nx-1))]; ob=bpy.data.objects.new('c',rk[k%6]); s_=.018+.04*r.random()**2; ob.scale=(s_,)*3; link(ob,None,(px,py,z+s_*.4),tuple(r.random(3)*6))
    # cadres du détecteur
    for x,y,w,d,n in ((-1.35,1.75,1.75,1.3,'nid-de-poule'),(2.3,1.75,1.45,1.1,'nid-de-poule'),(.62,3.92,2.75,.72,'fissure')):
        z=.62; p=[(x-w/2,y-d/2,z),(x+w/2,y-d/2,z),(x+w/2,y+d/2,z),(x-w/2,y+d/2,z)]
        for i in range(4): a,b=p[i],p[(i+1)%4]; box(abs(a[0]-b[0])+.045,abs(a[1]-b[1])+.045,.045,((a[0]+b[0])/2,(a[1]+b[1])/2,z),'red',.008); cyl(.014,z-.38,(a[0],a[1],.38),'steel',.002,n=12)
        t=empty((x-w/2+.62,y+d/2,z+.045),(-.25,0,0)); box(1.24,.03,.3,(0,.02,0),'red',.006,parent=t); plane(1.2,.29,(0,.0035,.15),UP,image('tag-'+n,.4),t)
    # téléphone sur trépied, tourné vers la chaussée
    ph=empty((-3.85,1.35,2.55),(-.42,0,-.32)); box(1.08,.12,2.24,(0,0,-1.12),'bezel',.055,parent=ph,seg=5); box(1.12,.1,2.28,(0,.01,-1.14),'dark',.05,parent=ph,seg=5)
    if os.path.exists(TEX+'cam.png'): plane(1.0,2.16,(0,-.0615,0),UP,image('cam',emit=1.1),ph)
    box(1.24,.2,.16,(0,.05,-.5),'rubber',.03,parent=ph)
    hub=Vector((-3.86,1.6,1.72)); cyl(.1,.32,hub,'rubber',.02)
    for a in (-2.2,-.3,1.7): tube([hub+Vector((0,0,.1)),Vector((hub.x+math.cos(a)*.62,hub.y+math.sin(a)*.62,.03))],.042,'rubber')

def generative():
    # la requête passe cinq barrières avant la base
    box(8.9,1.7,.14,(0,1.95,0),'concrete',.02)
    for y in (1.72,2.18): box(8.9,.05,.07,(0,y,.14),'steel',.008)
    for i in range(5):
        x=-3.2+i*1.6; done=i<3
        box(.24,.26,1.12,(x,1.38,.14),'white',.03); cyl(.055,.03,(x,1.25,1.0),'led' if done else 'ledr',.008,UP,n=24)
        a=empty((x,1.42,1.05),(math.radians(74 if done else 0),0,0)); box(.09,1.42,.11,(0,.72,-.05),'white',.012,parent=a)
        for k in range(3): box(.094,.2,.114,(0,.32+k*.42,-.052),'red',.012,parent=a)
        box(.2,.2,.62,(x,2.62,.14),'white',.03)
        t=empty((x+.02,1.03,.14),(-.5,0,0)); box(1.42,.04,.46,(0,0,0),'steel',.01,parent=t); plane(1.36,.43,(0,-.0215,.23),UP,image(f'gate{i}',.45),t)
    q=empty((1.05,1.95,.2),(0,0,.03)); box(.86,.72,.62,(0,0,.03),'red',.04,parent=q,seg=3); s=.21; relief('sql',s,.02,(0,-.36,.34-s/2+.02),UP,'white',q)
    for x in (-.28,.28):
        for y in (-.23,.23): cyl(.08,.05,(x,y+.025,.02),'rubber',.01,UP,q,20)
    # le schéma de la base, en fiches ; les deux tables utiles sont sorties
    box(8.9,1.7,.5,(0,3.85,0),'ply',.02)
    for i in range(12):
        up=i<2; k=(2,8)[i] if up else [0,1,3,4,5,6,7,9,10,11][i-2]
        x=-3.7+(k%6)*1.48; y=3.4+(k//6)*.82; z=.95 if up else .28
        e=empty((x,y,z),(-.1,0,(rng.random()-.5)*.04)); box(1.24,.03,1.2,(0,0,0),'sheet',.004,parent=e); plane(1.24,1.195,(0,-.0162,.6),UP,image(f'card{i}',.75),e)

def corrugated(w,h,mat,loc,rot=(0,0,0),parent=None):
    n=int(w/.2); xs=[];p=w/n
    for i in range(n): xs+=[(i*p,0),(i*p+p*.36,0),(i*p+p*.5,.055),(i*p+p*.86,.055)]
    xs.append((w,0)); v=[];f=[]
    for x,y in xs: v+=[(x-w/2,y,0),(x-w/2,y,h)]
    for i in range(len(xs)-1): f.append((2*i,2*i+2,2*i+3,2*i+1))
    return raw(v,f,mat,loc,rot,parent,True)
def container(name,loc,turn,color,img=None):
    W,Dp,H=4.1,1.62,1.7; e=empty(loc,(0,0,turn)); key='cont_'+color+(name or '')
    x=N(key); c=x.coord(); ns=x.noise(c,1.4,7,.65); edge=x.noise(c,11,6,.7); base_c=x.mix(x.math('MULTIPLY',ns,.35),color,x.mix(.45,color,'#4a4238'))
    if img:
        m=x.n('Mapping',{0:x.coord(),'Location':(.5+.0,.0,.5)}); sp=x.n('SeparateXYZ',{0:x.coord()}); uv=x.n('CombineXYZ',{0:x.math('ADD',x.math('DIVIDE',sp.outputs[0],2.9),.62),1:x.math('ADD',x.math('DIVIDE',sp.outputs[2],.7733),-.64)}); t=x.n('TexImage',{0:uv}); t.image=bpy.data.images.load(TEX+img+'.png'); t.extension='CLIP'
        base_c=x.mix(x.math('MULTIPLY',t.outputs[1],x.ramp(edge,[(.24,.7),(.34,1)])),base_c,t.outputs[0])
    x.set(color=x.mix(x.ramp(edge,[(.68,0),(.74,1)]),base_c,'#6b3a22'),rough=.5,normal=x.bump(edge,.08,.02),coat=.05); MAT[key]=x.m
    wall=key
    if img: key='cadre_'+name; y=N(key); ed=y.noise(y.coord(),11,6,.7); y.set(color=y.mix(y.ramp(ed,[(.68,0),(.74,1)]),y.mix(y.math('MULTIPLY',y.noise(y.coord(),1.4,7,.65),.35),color,y.mix(.45,color,'#4a4238')),'#6b3a22'),rough=.5,normal=y.bump(ed,.08,.02),coat=.05); MAT[key]=y.m
    corrugated(W-.2,H-.2,wall,(0,-Dp/2+.03,.1),parent=e); corrugated(W-.2,H-.2,key,(0,Dp/2-.03,.1),(0,0,math.pi),e); box(W-.12,Dp-.12,.05,(0,0,H-.08),key,.01,parent=e); box(W-.14,Dp-.2,H-.2,(0,0,.08),key,.005,parent=e) if 0 else None
    box(W-.1,Dp-.1,.06,(0,0,.04),'dark',.005,parent=e); corrugated(Dp-.2,H-.2,key,(-W/2+.03,0,.1),(0,0,-math.pi/2),e)
    # portes
    for s in (-1,1):
        box(.05,Dp/2-.12,H-.24,(W/2-.04,s*(Dp/4-.03),.12),key,.012,parent=e)
        for q in (.18,.42): cyl(.024,H-.2,(W/2+.02,s*q,.1),'steel',.003,parent=e,n=16); box(.05,.05,.12,(W/2+.03,s*q,.62),'steel',.01,parent=e)
    for a in (-1,1):
        for b in (-1,1):
            box(.13,.13,H-.1,(a*(W/2-.05),b*(Dp/2-.05),.05),key,.012,parent=e)
            for z in (0,H-.17): box(.2,.18,.17,(a*(W/2-.08),b*(Dp/2-.07),z),key,.02,parent=e)
        for z in (.02,H-.13): box(W-.2,.11,.12,(0,a*(Dp/2-.04),z),key,.012,parent=e)
        for z in (.02,H-.13): box(.11,Dp-.2,.12,(a*(W/2-.04),0,z),key,.012,parent=e)
def cloud():
    box(9.0,3.9,.12,(0,2.55,0),'concrete',.02)
    container('PostgreSQL',(-2.25,1.75,.12),0,'#34322f','boxPostgreSQL'); container('FastAPI',(2.2,1.8,.12),-.02,'#dedcd4','boxFastAPI')
    container('React',(-1.2,1.85,1.83),.045,'#b8200f','boxReact'); container('a',(-2.2,3.6,.12),.01,'#c8c5bb'); container('b',(2.25,3.62,.12),0,'#b9b2a6'); container('c',(2.5,3.6,1.83),-.03,'#34322f')

def software():
    e=empty((-1.15,3.35,0),(0,0,.04)); W,H=5.9,3.42
    box(2.0,1.35,.07,(0,.1,0),'alu',.03,parent=e,seg=4); box(.62,.12,1.9,(0,.42,.05),'alu',.03,(.0,0,0),e); box(W,.2,H,(0,.18,1.05),'dark',.05,parent=e,seg=4); box(W-.02,.03,H-.02,(0,.075,1.06),'bezel',.012,parent=e)
    plane(5.76,3.24,(0,.0585,1.06+H/2),UP,image('monitor',emit=1.0),e)
    k=empty((-1.2,1.5,0),(.05,0,.05)); box(4.0,1.42,.13,(0,0,0),'alu',.05,parent=k,seg=4); kk=empty((0,0,.11),parent=k); keyboard(kk,14,5,.268,'tilew',.075)
    m=empty((1.62,1.45,0),(0,0,.1)); b=cyl(.42,.24,(0,0,0),'tilew',.11,parent=m); b.scale=(.72,1.12,1); b.modifiers[0].segments=6
    p=empty((3.35,2.15,.42),(-.2,0,-.12)); box(1.62,.16,3.36,(0,0,0),'dark',.075,parent=p,seg=5); box(1.58,.02,3.32,(0,-.075,.02),'bezel',.008,parent=p); plane(1.5,3.246,(0,-.0865,1.68),UP,image('phone',emit=1.0),p)
    box(1.1,1.0,.1,(3.38,2.3,0),'alu',.03); box(.5,.07,1.9,(3.4,2.55,.08),'alu',.02,(-.2,0,0)); box(1.0,.34,.08,(3.35,2.08,.36),'alu',.02,(-.2,0,-.12))

x=plain('letters','#1d1e20',.5) if not os.environ.get('NIGHT') else plain('letters','#f3ead9',.5)
if os.environ.get('NIGHT'): x.set(emit=lin('#ffe2b8'),es=.55)
plain('gravel','#77726a',.9); x=plain('tilew','#e9e8e4',.45); x.set(coat=.1)
BUILD=dict(languages=languages,engineering=engineering,analysis=analysis,learning=learning,vision=vision,generative=generative,cloud=cloud,software=software)
ONLY=os.environ.get('ONLY'); O_=None
SOCLE,OBJET=[],[]  # objets de chaque terrasse, pour les montrer séparément
def fresh(seen): return [o for o in col.objects if o.name not in seen]
for i,st in enumerate(ST):
    a={o.name for o in col.objects}; terrace(i,st); SOCLE.append(fresh(a)); at(ORI[i]); O_=ORI[i]; a={o.name for o in col.objects}
    if not ONLY or st['id'] in ONLY.split(','): BUILD[st['id']]()
    OBJET.append(fresh(a))
# le fil rouge
seen={o.name for o in col.objects}
at(Vector((0,0,0))); stops=[]
for i,(px,pz,h) in enumerate(PLOTS):
    way=-1 if pz==-1 else 1
    for s in (-way,way):
        q=ORI[i]+Vector((s*4.55,-.62,0)); cyl(.045,1.05,q,'steel',.01,n=20); cyl(.075,.06,q+Vector((0,0,1.02)),'steel',.02,n=20); stops.append(q+Vector((0,0,1.0)))
for a,b in zip(stops,stops[1:]):
    L=(b-a).length; tube([a.lerp(b,t)-Vector((0,0,4*t*(1-t)*L*.022)) for t in np.linspace(0,1,17)],.026,'cord',res=3)
FIL=fresh(seen)
# sol et lumières
at(Vector((0,0,0))); f=plane(700,700,(0,0,0),(0,0,0),'floor')
