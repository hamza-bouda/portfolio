# convertit les rendus en WebP pour le site
import os,sys,glob
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); OUT=D+'/../public/maquette/'
def save(im,path,q): im.save(path,quality=q,method=6)
tot=0
for t in ('jour','nuit'):
    o=OUT+t+'/'; os.makedirs(o,exist_ok=True)
    for f in sorted(glob.glob(f'{D}/rendus/{t}/*.png')):
        n=os.path.basename(f)[:-4]
        if n[0]=='_': continue
        name={'hero':'accueil','herom':'accueil-m'}.get(n,n); p=o+name+'.webp'
        if os.path.exists(p) and os.path.getmtime(p)>os.path.getmtime(f): continue
        im=Image.open(f).convert('RGB')
        if n=='contact': im=im.crop((60,170,1490,1600))  # le bord du sol se voit en haut
        if n[0]=='m' and n[1:].isdigit(): save(im,p,58)
        else:
            save(im,p,88 if n[0]=='h' else 80)
            if n[0]=='s': save(im.resize((800,800),Image.LANCZOS),o+n+'-s.webp',78)
            if n=='hero': save(im.resize((1440,900),Image.LANCZOS),o+'accueil-s.webp',88)
    fs=glob.glob(o+'*.webp'); print(t,len(fs),round(sum(map(os.path.getsize,fs))/2**20,1),'Mo')
