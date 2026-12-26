from base import *
from bpy_extras.object_utils import world_to_camera_view
FOV=math.radians(24)
def aim(cam,p):
    t,d,yaw,pit=p; t=Vector(t); pos=t+Vector((math.sin(yaw)*math.cos(pit),-math.cos(yaw)*math.cos(pit),math.sin(pit)))*d
    cam.location=pos; cam.rotation_euler=(t-pos).to_track_quat('-Z','Y').to_euler(); return pos
def frame(pts,rect,yaw,pit,aspect):
    pts=np.array(pts); t=pts.mean(0); d=60.; k=math.tan(FOV/2)
    f=-np.array([math.sin(yaw)*math.cos(pit),-math.cos(yaw)*math.cos(pit),math.sin(pit)]); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    for _ in range(16):
        v=pts-(t-f*d); z=v@f; x=v@r/(z*k*aspect); y=v@u/(z*k); l,R,tp,b=rect
        s=max((x.max()-x.min())/(R-l),(y.max()-y.min())/(tp-b))
        t=t+r*(((x.max()+x.min())/2-(l+R)/2*s)*k*d*aspect)+u*(((y.max()+y.min())/2-(tp+b)/2*s)*k*d); d*=s
    return (t,d,yaw,pit)
def corners(o,x0,x1,y0,y1,z0,z1): return [(o.x+x,o.y+y,o.z+z) for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)]
ALL=[c for o in ORI for c in corners(o,-4.8,4.8,-4.8,4.8,-o.z,3.9)]
def station(i,aspect=1.,yaw=.34,pit=.49): return frame(corners(ORI[i],-4.75,4.75,-4.75,4.3,-1.0,3.6),(-.85,.85,.86,-.9),yaw,pit,aspect)
HERO=frame(ALL,(-.42,.97,.86,-.93),.44,.5,1.6); HEROM=frame(ALL,(-.97,.97,.36,-.94),.3,.58,.5)
cam_d=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cam_d); col.objects.link(cam); sc.camera=cam
cam_d.sensor_fit='VERTICAL'; cam_d.angle=FOV; cam_d.clip_end=900
def use(p,w,h,focus=None,blur=1.):
    sc.render.resolution_x,sc.render.resolution_y,sc.render.resolution_percentage=w,h,100; pos=aim(cam,p); bpy.context.view_layer.update()
    cam_d.dof.use_dof=blur>0
    if focus is not None: fw=cam.matrix_world.to_quaternion()@Vector((0,0,-1)); cam_d.dof.focus_distance=(Vector(focus)-pos).dot(fw)
    if blur: cam_d.dof.aperture_fstop=cam_d.lens/1000/(blur)
def lights(night=False):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; t=w.node_tree; bg=t.nodes['Background']
    g=t.nodes.new('ShaderNodeTexGradient'); c=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,math.pi/2,0); rp=t.nodes.new('ShaderNodeValToRGB')
    t.links.new(c.outputs['Generated'],mp.inputs[0]); t.links.new(mp.outputs[0],g.inputs[0]); t.links.new(g.outputs[0],rp.inputs[0]); t.links.new(rp.outputs[0],bg.inputs[0])
    rp.color_ramp.elements[0].color=(.32,.33,.35,1); rp.color_ramp.elements[1].color=(1,1,1,1); bg.inputs[1].default_value=.55 if not night else .05
    s=bpy.data.lights.new('soleil','SUN'); s.energy=3.7 if not night else .0; s.angle=math.radians(2.4); s.color=(1,.96,.905); o=bpy.data.objects.new('soleil',s); o.rotation_euler=(-Vector((-34,-24,46))).to_track_quat('-Z','Y').to_euler(); col.objects.link(o)
    # grande fenêtre à gauche : reflets doux sur les carreaux et le métal
    a=bpy.data.lights.new('fenetre','AREA'); a.shape='RECTANGLE'; a.size,a.size_y=60,34; a.energy=21000 if not night else 0; a.color=(.93,.965,1); o=bpy.data.objects.new('fenetre',a); o.location=(-62,34,44); o.rotation_euler=(Vector((0,8,2))-o.location).to_track_quat('-Z','Y').to_euler(); col.objects.link(o)
    if night:
        a.energy=2600; a.color=(.62,.74,1)
        for i,q in enumerate(ORI):
            l=bpy.data.lights.new('lampe','SPOT'); l.energy=5200; l.color=(1,.83,.62); l.shadow_soft_size=.55; l.spot_size=math.radians(62); l.spot_blend=.75; o=bpy.data.objects.new('lampe',l)
            o.location=q+Vector((-3.6,-5.2,12.5)); o.rotation_euler=(q+Vector((.3,-.2,0))-o.location).to_track_quat('-Z','Y').to_euler(); col.objects.link(o)
def engine(spp=48):
    sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=8; c.diffuse_bounces=3; c.glossy_bounces=3; c.transmission_bounces=8; c.transparent_max_bounces=16; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=6
    sc.render.use_persistent_data=True; sc.view_settings.view_transform='Khronos PBR Neutral'; sc.view_settings.look='None'; sc.view_settings.exposure=-.1; sc.render.image_settings.file_format='PNG'
def shoot(path): sc.render.filepath=path; bpy.ops.render.render(write_still=True)
