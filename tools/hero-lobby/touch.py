"""python touch.py <work> <bake folder>: small repairs to the baked PNGs before pack.py.
 - floor: the marble under the front edge of the lift baked dark; carry the lit marble in under the sill
 - lift: the two door tracks are finer than a pixel; bring them closer to the sill so they do not sparkle"""
import sys,json,struct,os,shutil
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
S,B=sys.argv[1:3]; D=f'{S}/{B}'
b=open(D+'/lobby-raw.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); o=28+n
def acc(i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    return np.frombuffer(b,t,a['count']*k,o+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,k)
F=np.array((-.527,-3.604)); U=np.array((1.864,.829))/2.04; V=np.array((-U[1],U[0]))  # front left corner of the lift, along its front, into it
def mesh(name):
    x=next(x for x in j['nodes'] if x.get('name')==name); p=j['meshes'][x['mesh']]['primitives'][0]; assert not {'translation','rotation','scale','matrix'}&set(x)
    P=acc(p['attributes']['POSITION']); w=np.stack([P[:,0],-P[:,2]],1)-F
    return np.stack([w@U-1.02,w@V-.7,P[:,1]],1),acc(p['attributes']['TEXCOORD_0']),acc(p['indices']).reshape(-1,3)
def texels(uv,R,pad=0):  # texel centres in a triangle, with barycentric weights
    q=uv*R-.5; x0,y0=np.floor(q.min(0)).astype(int)-pad; x1,y1=np.ceil(q.max(0)).astype(int)+pad
    X,Y=np.meshgrid(np.arange(max(x0,0),min(x1,R-1)+1),np.arange(max(y0,0),min(y1,R-1)+1)); d=(q[1,0]-q[0,0])*(q[2,1]-q[0,1])-(q[2,0]-q[0,0])*(q[1,1]-q[0,1])
    if abs(d)<1e-9 or not X.size: return None
    w1=((X-q[0,0])*(q[2,1]-q[0,1])-(q[2,0]-q[0,0])*(Y-q[0,1]))/d; w2=((q[1,0]-q[0,0])*(Y-q[0,1])-(X-q[0,0])*(q[1,1]-q[0,1]))/d; w=np.stack([1-w1-w2,w1,w2],-1); e=pad/max(abs(d)**.5,1)
    k=(w>-.02-e).all(-1); return X[k],Y[k],w[k]
def keep(n):  # always start from the untouched bake
    if not os.path.exists(f'{D}/{n}.orig.png'): shutil.copy(f'{D}/{n}.png',f'{D}/{n}.orig.png')
    return np.asarray(Image.open(f'{D}/{n}.orig.png').convert('RGB')).copy()
X0,X1=-1.02+.25-.13,-1.02+.25+1.38+.13; dy=-.7
# floor
L,uv,ix=mesh('floor'); a=keep('floor').astype('f4'); R=a.shape[0]; bad=np.zeros(a.shape[:2],bool); use=np.zeros_like(bad)
for t in ix:
    l=L[t]
    if l[:,0].max()<X0 or l[:,0].min()>X1 or l[:,1].max()<dy-.1 or l[:,1].min()>dy+.12: continue
    r=texels(uv[t],R)
    if r is None: continue
    x,y,w=r; p=w@l; i=(p[:,0]>X0-.004)&(p[:,0]<X1+.004); bad[y[i&(p[:,1]>dy+.001)&(p[:,1]<dy+.12)],x[i&(p[:,1]>dy+.001)&(p[:,1]<dy+.12)]]=1; k=i&(p[:,1]<=dy+.001)&(p[:,1]>dy-.1); use[y[k],x[k]]=1
print('floor texels to repair',bad.sum(),'mean before',a[bad].mean(0).round() if bad.any() else '')
todo=bad&~use; done=use.copy()
for _ in range(60):
    if not todo.any(): break
    s=np.zeros_like(a); c=np.zeros(a.shape[:2],'f4')
    for ax in(0,1):
        for d in(1,-1): m=np.roll(done,d,ax); s+=np.roll(a,d,ax)*m[...,None]; c+=m
    f=todo&(c>0); a[f]=s[f]/c[f][:,None]; done|=f; todo&=~f
    if not f.any(): break
print('left',todo.sum(),'mean after',a[bad].mean(0).round()); Image.fromarray(a.clip(0,255).astype('u1')).save(f'{D}/floor.png')
# lift tracks
L,uv,ix=mesh('lift'); cand=[t for t in ix if L[t][:,2].min()>.0115 and L[t][:,2].max()<.0128 and L[t][:,1].min()>dy+.28 and L[t][:,1].max()<dy+.335 and np.ptp(L[t][:,1])<.012 and abs(L[t][:,0]).max()<.76]
print('track triangles',len(cand),[tuple(L[t].mean(0).round(4)) for t in cand][:8])
for n in('liftL','liftC','liftR','liftM'):
    a=keep(n).astype('f4'); R=a.shape[0]; m=np.zeros(a.shape[:2],bool)
    for t in cand:
        r=texels(uv[t],R,2)
        if r: m[r[1],r[0]]=1
    if m.any(): a[m]=a[m]*.45+np.array((92,70,50),'f4')*.55
    Image.fromarray(a.clip(0,255).astype('u1')).save(f'{D}/{n}.png'); print(n,m.sum())
