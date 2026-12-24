"""python pack.py <work> <public/hero/lobby> <bake folder>: baked PNGs to WebP, full and half size."""
import sys,os
import numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ProcessPoolExecutor
Image.MAX_IMAGE_PIXELS=None
S,O,B=sys.argv[1:4]; ONLY=sys.argv[4:]
def close(a,n=6):  # light never reached texels hidden behind other surfaces; carry the lit colour a few texels in, so no black line shows at the join
    a=a.astype('f4')
    for _ in range(n):
        dark=a.max(2)<16
        if not dark.any(): break
        s=np.zeros_like(a); w=np.zeros(a.shape[:2],'f4'); lit=(~dark).astype('f4')
        for ax in(0,1):
            for d in(1,-1): l=np.roll(lit,d,ax); s+=np.roll(a,d,ax)*l[...,None]; w+=l
        f=dark&(w>0); a[f]=s[f]/w[f][:,None]
    return a
def soften(a):  # tiny ornaments: pull toward their surroundings, as they look from the floor
    lit=a.max(2)>45; blur=lambda x:np.asarray(Image.fromarray(x.clip(0,255).astype('u1')).filter(ImageFilter.GaussianBlur(28))).astype('f4')
    w=blur(lit*255.)/255; mean=np.stack([blur(a[...,k]*lit)/np.maximum(w,.004) for k in range(3)],2); mean=np.where(w[...,None]>.05,mean,np.array((178,152,122),'f4'))
    return mean+(np.where(lit[...,None],a,mean)-mean)*.62
def one(n):
    a=np.asarray(Image.open(f'{S}/garden.png' if n=='garden' else f'{S}/{B}/{n}.png').convert('RGB'))
    if n in('floor','wall','ceiling','plaster'): a=close(a)  # not where real blacks belong
    if n=='plaster': a=soften(a)
    m=Image.fromarray(a.clip(0,255).astype('u1'))
    m.save(f'{O}/full/{n}.webp',quality=90,method=5); m.resize((m.width//2,m.height//2),Image.LANCZOS).save(f'{O}/half/{n}.webp',quality=86,method=5); return n
if __name__=='__main__':
    for d in('full','half'): os.makedirs(f'{O}/{d}',exist_ok=True)
    with ProcessPoolExecutor(3) as ex: print(*ex.map(one,ONLY or 'floor wall ceiling right liftL liftC liftR liftM plaster decor palm brassL brassR left garden'.split()))
