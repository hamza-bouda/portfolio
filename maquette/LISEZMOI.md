# Maquette

La maquette des compétences est décrite en Python et calculée par Blender (Cycles).

    pip install bpy==5.3.1 pillow
    python rendu.py hot stills hero herom macro move         # jour
    NIGHT=1 python rendu.py stills hero herom macro move     # nuit
    python webp.py                                           # vers public/maquette

`hot` écrit la position des carreaux (`rendus/hot.json`, à copier dans `src/app/maquette/plaques.json`) et celle des terrasses
(`rendus/hero.json`, vers `src/app/maquette/accueil.json`). `phone.py` refait l'image affichée sur le téléphone de la terrasse Vision.
Une image déjà présente dans `rendus/` n'est pas recalculée : supprimez-la pour la refaire.
