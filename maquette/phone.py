from scene import *
from cam import *
engine(24); lights(); from PIL import Image, ImageDraw, ImageFont
o=ORI[4]; cam.location=o+Vector((-1.9,-2.9,3.6)); cam.rotation_euler=(Vector((o.x+.5,o.y+2.5,o.z+.4))-cam.location).to_track_quat('-Z','Y').to_euler(); cam_d.angle=math.radians(66); cam_d.dof.use_dof=False
for ob in list(col.objects):
    if any(m and m.name in ('red','img_tag-fissure','img_tag-nid-de-poule') for m in (ob.data.materials if ob.data and hasattr(ob.data,'materials') else [])) and (ob.matrix_world.translation-o).length<9: ob.hide_render=True
sc.render.resolution_x,sc.render.resolution_y=500,1080; sc.render.resolution_percentage=100; bpy.context.view_layer.update(); shoot(D+'/rendus/cam.png')
im=Image.open(D+'/rendus/cam.png').convert('RGB'); d=ImageDraw.Draw(im); f=ImageFont.load_default(30)
for x,y,s,n in ((-1.35,1.75,.72,'nid-de-poule'),(2.3,1.75,.58,'nid-de-poule'),(.62,3.92,1.2,'fissure')):
    p=[world_to_camera_view(sc,cam,o+Vector((x+a*s,y+b*s*(.7 if n[0]=='n' else .3),.42))) for a in (-1,1) for b in (-1,1)]; X=[q.x*500 for q in p]; Y=[(1-q.y)*1080 for q in p]; r=(min(X),min(Y),max(X),max(Y)); print(n,[round(v) for v in r])
    d.rectangle(r,outline='#ff3a20',width=6); w=d.textlength(n,f); x0=max(0,r[0]); d.rectangle((x0,r[1]-38,x0+w+18,r[1]),fill='#ff3a20'); d.text((x0+9,r[1]-36),n,'#fff',f)
im.save(TEX+'cam.png')
