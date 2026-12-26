"""Images de la maquette, sur fond transparent. PLAN=accueil, tel ou seul (voir LISEZMOI.md)."""
from scene import *; from cam import *
import time
OUT=D+'/rendus/'; os.makedirs(OUT,exist_ok=True)
engine(48); lights(False); sc.render.film_transparent=True; sc.cycles.film_transparent_glass=True; f.is_shadow_catcher=True
def go(name,pose,w,h):
    if os.path.exists(OUT+name+'.png'): return
    t=time.time(); use(pose,w,h,None,0); shoot(OUT+'_'+name+'.png'); os.rename(OUT+'_'+name+'.png',OUT+name+'.png'); print(name,round(time.time()-t,1),flush=True)
def points(pts): return [[round(q.x*100,2),round(100-q.y*100,2)] for q in (world_to_camera_view(sc,cam,Vector(p)) for p in pts)]
def save(name,data): json.dump(data,open(OUT+name+'.json','w'),separators=(',',':'))
def show(objects):
    shown={o.name for o in objects}
    for o in sum(SOCLE+OBJET,[])+FIL: o.hide_render=o.name not in shown
def bounds(objects):
    p=np.array([o.matrix_world@Vector(c) for o in objects if o.type in ('MESH','CURVE') for c in o.bound_box]); a,b=p.min(0),p.max(0)
    return [(x,y,z) for x in (a[0],b[0]) for y in (a[1],b[1]) for z in (a[2],b[2])]
if PLAN=='seul':
    hot={}
    for i,s in enumerate(ST):
        show(SOCLE[i]+OBJET[i]); pose=frame(corners(ORI[i],-4.8,4.8,-4.8,4.4,-1.2,3.4),(-.93,.84,.95,-.93),.34,.52,1.25); go(s['id'],pose,1200,960); use(pose,1200,960,None,0)
        hot[s['id']]={t:points(e.matrix_world@Vector((x*w/2,y*u/2,.15)) for x,y in ((-1,-1),(1,-1),(1,1),(-1,1))) for t,(e,w,u) in HOT[s['id']].items()}
    save('plaques',hot)
    # les objets des expériences, posés à même le sol
    f.location.z=1.2
    for name,i,yaw in (('lisic',3,.3),('aiafs',1,.3),('equipement',4,-.3),('interieur',2,-.3)):
        show(OBJET[i]); bpy.context.view_layer.update(); go(name,frame(bounds(OBJET[i]),(-.9,.8,.9,-.88),yaw,.42,1.5),960,640)
else:
    pose,w,h=(TEL,1080,1500) if PLAN=='tel' else (HERO,2400,1500)
    if PLAN=='tel':
        for o in FIL: o.hide_render=True
    go(PLAN,pose,w,h); use(pose,w,h,None,0); save(PLAN,[points(corners(o,-4.8,4.8,-4.8,4.8,-1.2,3.4)) for o in ORI])
