"""Convertit rendus/*.png en WebP transparents pour le site, avec des ombres brunes plutôt que noires."""
import glob,os,shutil
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); OUT=D+'/../public/maquette/'; os.makedirs(OUT,exist_ok=True)
def load(path):
    a=np.array(Image.open(path).convert('RGBA')).astype(np.float32); rgb,alpha=a[...,:3],a[...,3:]
    shade=np.clip(1-rgb.max(-1,keepdims=True)/14,0,1)*(alpha<250); alpha=np.where(alpha<4,0,alpha)
    return Image.fromarray(np.concatenate([rgb*(1-shade)+np.array([26,17,9])*shade,alpha*(1-shade*.18)],-1).round().clip(0,255).astype('uint8'),'RGBA')
def save(im,name,width=None):
    if width: im=im.resize((width,round(im.height*width/im.width)),Image.LANCZOS)
    im.save(OUT+name+'.webp',quality=80,alpha_quality=85,method=6)
for path in sorted(glob.glob(D+'/rendus/[!_]*.png')):
    name=os.path.basename(path)[:-4]; im=load(path); save(im,name)
    save(im,name+'-s',{'accueil':1440,'tel':720}.get(name,640))
for name in ('accueil','tel','plaques'):
    if os.path.exists(D+f'/rendus/{name}.json'): shutil.copy(D+f'/rendus/{name}.json',D+f'/../src/app/maquette/{name}.json')
print(round(sum(os.path.getsize(p) for p in glob.glob(OUT+'*.webp'))/2**20,2),'Mo')
