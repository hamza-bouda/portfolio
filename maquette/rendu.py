import sys,time
from scene import *; from cam import *
night=bool(os.environ.get('NIGHT')); T='nuit' if night else 'jour'; OUT=D+'/rendus/'+T; os.makedirs(OUT,exist_ok=True)
engine(16); lights(night); STEPS=28
P=[station(i) for i in range(8)]; F=[ORI[i]+Vector((0,-1.2,.5)) for i in range(8)]
sm=lambda t:t*t*(3-2*t)
def go(name,pose,w,h,focus,blur,spp):
    f=f'{OUT}/{name}.png'
    if os.path.exists(f): return
    t=time.time(); sc.cycles.samples=spp; use(pose,w,h,focus,blur); shoot(OUT+'/_tmp.png'); os.rename(OUT+'/_tmp.png',f); print(T,name,round(time.time()-t,1),flush=True)
for what in sys.argv[1:]:
    if what=='hot':
        res={}
        for i,st in enumerate(ST):
            use(P[i],1000,1000,F[i],0); r={}
            for t,(e,w,u) in HOT[st['id']].items():
                r[t]=[[round(q.x*100,2),round(100-q.y*100,2)] for q in (world_to_camera_view(sc,cam,e.matrix_world@Vector((x*w/2,y*u/2,.15))) for x,y in ((-1,-1),(1,-1),(1,1),(-1,1)))]
            res[st['id']]=r
        json.dump(res,open(D+'/rendus/hot.json','w'))
        use(HERO,1600,1000,ORI[4],0); json.dump([[[round(q.x*100,2),round(100-q.y*100,2)] for q in (world_to_camera_view(sc,cam,Vector(c)) for c in corners(o,-4.8,4.8,-4.8,4.8,-1.2,3.4))] for o in ORI],open(D+'/rendus/hero.json','w'))
    elif what=='stills':
        for i in range(8): go(f's{i}',P[i],1440,1440,F[i],.5,28)
    elif what=='hero': go('hero',HERO,2400,1500,ORI[4]+Vector((0,-2,0)),0,32)
    elif what=='herom': go('herom',HEROM,1000,2000,ORI[4],0,28)
    elif what=='move':
        for i in range(7):
            for k in range(STEPS):
                t=sm(k/STEPS); a,b=P[i],P[i+1]; mix=lambda x,y:x+(y-x)*t
                go(f'm{i*STEPS+k:03d}',(mix(a[0],b[0]),mix(a[1],b[1])*(1+.1*math.sin(math.pi*t)),mix(a[2],b[2]),mix(a[3],b[3])),720,720,F[i].lerp(F[i+1],t),.5,10)
        go(f'm{7*STEPS:03d}',P[7],720,720,F[7],.5,10)
    elif what=='macro':
        # gros plans : expériences et contact
        M=dict(lisic=(3,(-4.3,5.0,1.2,4.2,.1,3.3),.3,.26,1.5,(0,1.9,1.6)),aiafs=(1,(-4.6,4.6,1.2,4.0,.1,4.0),.28,.3,1.5,(0,1.6,1.6)),equipement=(4,(-3.6,4.4,.9,4.3,.2,1.9),-.18,.42,1.5,(.4,1.6,.4)),interieur=(2,(-4.4,4.4,1.5,3.5,.1,3.1),-.3,.27,1.5,(0,1.8,1.6)),contact=(7,(-4.3,4.4,.8,3.6,-.2,4.0),-.3,.24,1.0,(0,2.6,1.8)))
        for n,(i,b,yaw,pit,asp,fo) in M.items():
            p=frame(corners(ORI[i],*b),(-.9,.9,.84,-.84),yaw,pit,asp); w=1320 if n!='contact' else 1600
            go(n,p,w,round(w/asp),ORI[i]+Vector(fo),.9,28)
