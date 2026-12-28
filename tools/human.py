# Khiladi banane ki pipeline: skin, chehra, baal, kapde (sab yahin code se), output public/chars/
import numpy as np, cv2, json, base64, os, sys
import base as Bz
from base import *
from scipy.spatial import cKDTree
S=1024;OUT='/home/claude/game/public/chars/';os.makedirs(OUT,exist_ok=True);rng=np.random.default_rng(7)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
lat=rng.random((64,64,64)).astype(np.float32)
def noise(p):
    i=np.floor(p).astype(int);f=p-i;f=f*f*(3-2*f);i&=63;j=(i+1)&63;o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):o=o+lat[(j if a else i)[...,0],(j if b else i)[...,1],(j if c else i)[...,2]]*(f[...,0] if a else 1-f[...,0])*(f[...,1] if b else 1-f[...,1])*(f[...,2] if c else 1-f[...,2])
    return o
def fbm(p,n=4):
    o=0;a=.5
    for k in range(n):o=o+a*noise(p*2.03**k+k*7.1);a*=.5
    return o/(1-.5**n)
TR=tris(['body']);UVT=obj()[1];W0=weights(len(obj()[0]))
pairs,inv=np.unique(TR.reshape(-1,2),axis=0,return_inverse=True);PT=inv.reshape(-1,3);PV=pairs[:,0];PUV=UVT[pairs[:,1]]
E=np.unique(np.sort(np.vstack([TR[:,[0,1],0],TR[:,[1,2],0],TR[:,[2,0],0]]),1),axis=0)
def normals(P,T):
    n=np.zeros_like(P);f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for k in range(3):np.add.at(n,T[:,k],f)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def lap(P,it,mask=None,k=.6):
    P=P.copy();c=np.bincount(E.ravel(),minlength=len(P)).astype(float)
    for _ in range(it):
        s=np.zeros_like(P);np.add.at(s,E[:,0],P[E[:,1]]);np.add.at(s,E[:,1],P[E[:,0]]);q=s/np.maximum(c,1)[:,None];d=(q-P)*k
        if mask is not None:d*=mask[:,None]
        P+=d
    return P
class Body:
    def __init__(b,mix,g):
        b.g=g;b.V=body(mix);b.N=normals(b.V,TR[:,:,0]);J=lambda k:joint(b.V,k);b.J={'pelvis':J('spine05____head')*[1,1,1]-[0,.6,0],'spine':J('spine05____head'),'chest':J('spine03____head'),'neck':J('neck01____head'),'head':J('head____head')}
        for s in 'LR':b.J.update({'clav'+s:J('clavicle.%s____head'%s),'uarm'+s:J('upperarm01.%s____head'%s),'farm'+s:J('lowerarm01.%s____head'%s),'hand'+s:J('wrist.%s____head'%s),'thigh'+s:J('upperleg01.%s____head'%s),'shin'+s:J('lowerleg01.%s____head'%s),'foot'+s:J('foot.%s____head'%s)})
        b.eye=J('eye.L____head');W=W0;ix=lambda *n:W[:,[BONES.index(k) for k in n]].sum(1);b.arm=ix('uarmL','uarmR','farmL','farmR','handL','handR');b.leg=ix('thighL','thighR','shinL','shinR','footL','footR');b.hd=ix('head');b.nk=ix('neck')
        V=b.V;sd=np.where(V[:,0]>0,0,1);t=np.full(len(V),-9.)
        for i,s in enumerate('LR'):
            A,B_,C=b.J['uarm'+s],b.J['farm'+s],b.J['hand'+s];l=np.linalg.norm(B_-A);u=(B_-A)/l;w=(C-B_)/np.linalg.norm(C-B_);t1=(V-A)@u;t2=l+(V-B_)@w;q=np.where(t1<l-.0,t1,np.maximum(t2,l*0+t1*0+l-.0));q=np.where((t1>l-.6)&(t1<l+.6),(t1*.5+t2*.5),q);m=sd==i;t[m]=q[m]
        b.la=l;b.lw=l+np.linalg.norm(C-B_);b.s=np.where(b.arm>.35,t,np.minimum(t,-.2))
        b.yn=b.J['neck'][1];b.yw=b.J['spine'][1];b.yk=b.J['shinL'][1];b.ya=b.J['footL'][1];b.yc=b.J['thighL'][1]-.75;b.ymin=V[PV][:,1].min()
        tp=b.V[(b.arm<.2)&(b.V[:,1]<b.yn-1.2)&(b.V[:,1]>b.yw+.8)&(b.V[:,0]>.3)];b.tip=tp[tp[:,2].argmax()];b.neckf=b.yn-V[:,1]-.32*(V[:,2]-.1)  # >0 = gardan ke neeche
def rim_loops(T,f_new):pass
class Mesh:
    def __init__(m):m.p=[];m.n=[];m.uv=[];m.w=[];m.t=[];m.c=[];m.k=0
    def add(m,p,n,uv,w,t,c=None):
        m.p.append(np.asarray(p,float));m.n.append(np.asarray(n,float));m.uv.append(np.asarray(uv,float));m.w.append(np.asarray(w,float));m.c.append(np.ones(len(p)) if c is None else np.asarray(c,float));m.t.append(np.asarray(t,int).reshape(-1,3)+m.k);m.k+=len(p)
    def done(m):return [np.concatenate(x) for x in(m.p,m.n,m.uv,m.w,m.t,m.c)]
def clip(P,N,f,T=None):
    # f per vertex (v). f>=0 hissa rakho, kinare bilkul saaf kaato
    T=PT if T is None else T;fv=f[PV];k=(fv[T]>=0).sum(1);keep=list(map(tuple,T[k==3]));new={};pp=[];cut=[]
    def mid(a,b):
        key=(min(a,b),max(a,b))
        if key not in new:new[key]=len(PV)+len(pp);t=fv[a]/(fv[a]-fv[b]);pp.append((a,b,t))
        return new[key]
    for t in T[(k==1)|(k==2)]:
        ins=[fv[i]>=0 for i in t]
        if sum(ins)==1:
            i=ins.index(True);a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];x,y=mid(a,b),mid(a,c);keep.append((a,x,y));cut.append((x,y))
        else:
            i=ins.index(False);a,b,c=t[i],t[(i+1)%3],t[(i+2)%3];x,y=mid(a,b),mid(a,c);keep+=[(x,b,c),(x,c,y)];cut.append((y,x))
    A=np.array([[a,b] for a,b,_ in pp]).reshape(-1,2).astype(int);tt=np.array([t for *_,t in pp]).reshape(-1,1);L=lambda X:np.vstack([X,X[A[:,0]]*(1-tt)+X[A[:,1]]*tt]) if len(A) else X
    p,n,uv,w=L(P[PV]),L(N[PV]),L(PUV),L(W0[PV]);T2=np.array(keep);u,iv=np.unique(T2,return_inverse=True);mp=np.full(len(p),-1);mp[u]=np.arange(len(u));return p[u],n[u],uv[u],w[u],iv.reshape(-1,3),np.array([[mp[a],mp[b]] for a,b in cut]).reshape(-1,2)
def hem(M,g,th=.05,prof=None,dark=.55,ctr=None):
    p,n,uv,w,T,cut=g;M.add(p,n,uv,w,T)
    if not len(cut):return
    # mota kinara: andar ki taraf patti
    a,b=cut[:,0],cut[:,1];q=[p[a],p[b],p[b]-n[b]*th,p[a]-n[a]*th];m=len(a);i=np.arange(m);e=p[b]-p[a];c=n[a]
    fn=np.cross(e,c);fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-9)
    M.add(np.vstack(q),np.vstack([fn]*4),np.vstack([uv[a],uv[b],uv[b],uv[a]]),np.vstack([w[a],w[b],w[b],w[a]]),np.vstack([np.c_[i,i+m,i+2*m],np.c_[i,i+2*m,i+3*m],np.c_[i,i+2*m,i+m],np.c_[i,i+3*m,i+2*m]]),np.r_[np.ones(2*m)*.9,np.ones(2*m)*dark])
def shell(b,off,it,minoff=.03,loose=None):
    o=off if np.ndim(off) else np.full(len(b.V),float(off));P=lap(lap(b.V,30,np.exp(-((np.abs(b.V[:,0])-b.tip[0])**2+(b.V[:,1]-b.tip[1])**2)/.5)*(b.V[:,2]>.4)) if it>3 else b.V,it);N=normals(P,TR[:,:,0]);P=P+N*o[:,None];d=((P-b.V)*b.N).sum(1);P+=b.N*np.maximum(0,np.minimum(o,minoff+o*.5)-d)[:,None];P=lap(P,1,k=.4);return P,normals(P,TR[:,:,0])
def folds(P,b):
    # kapde ki silwatein, 3D jagah ke hisaab se
    q=P.copy();y=P[...,1];x=np.abs(P[...,0]);a=fbm(np.stack([q[...,0]*.7+3,q[...,1]*1.7,q[...,2]*.7],-1)+fbm(q*.6)[...,None]*2.2,3);h=1-np.abs(a*2-1)*2.4;knee=np.exp(-((y-b.yk)/1.0)**2)+.9*np.exp(-((y-b.ya-.55)/.6)**2)+.8*np.exp(-((y-b.yc-.2)/.7)**2);waist=.5*np.exp(-((y-b.yw)/.9)**2);return np.clip(h,0,1),knee+waist
def torsoF(b,y0):return np.where(b.arm>.5,9,b.V[:,1]-y0)
CELL=lambda i:np.array([.80+.05*(i%4)+.025,1-(.02+.035*(i//4)+.017)])  # palette ke khaane
def pal(n,i):return np.tile(CELL(i),(n,1))
def loft(rings,uvc,wt,closed=True,caps=(1,1),shade=None):
    # rings: [m,k,3]
    R=np.asarray(rings,float);m,k,_=R.shape;P=R.reshape(-1,3);T=[]
    for i in range(m-1):
        for j in range(k if closed else k-1):
            a=i*k+j;c=i*k+(j+1)%k;T+=[(a,c,a+k),(c,c+k,a+k)]
    n=len(P);ex=[]
    if caps[0]:ex.append(R[0].mean(0));T+=[(n,(j+1)%k,j) for j in range(k)]
    if caps[1]:z=n+len(ex);ex.append(R[-1].mean(0));T+=[(z,(m-1)*k+j,(m-1)*k+(j+1)%k) for j in range(k)]
    if ex:P=np.vstack([P,ex])
    T=np.array(T)
    if closed:
        q=P-P.mean(0)
        if (q[T[:,0]]*np.cross(q[T[:,1]],q[T[:,2]])).sum()<0:T=T[:,::-1]
    N=normals(P,T);return P,N,pal(len(P),uvc) if np.ndim(uvc)==0 else uvc,np.tile(wt,(len(P),1)),T
def one(b):w=np.zeros(len(BONES));w[BONES.index(b)]=1;return w
def ell(cx,cy,cz,rx,rz,k=24,ph=0,sq=2.0):
    a=np.linspace(0,2*np.pi,k,endpoint=False)+ph;c,s=np.cos(a),np.sin(a);f=(np.abs(c)**sq+np.abs(s)**sq)**(-1/sq);return np.c_[cx+rx*c*f,np.full(k,cy),cz+rz*s*f]
def shoe(b,kind,M):
    for s in 'LR':
        A=b.J['foot'+s];y0=b.ymin-.02;sg=1 if s=='L' else -1;idx=W0[:,BONES.index('foot'+s)]>.6;f=b.V[idx];z0,z1=f[:,2].min()-.1,f[:,2].max()+.2;yaw=.10*sg;bw=one('foot'+s);sw=one('shin'+s)
        L=z1-z0;ts=np.array([0,.03,.1,.2,.33,.47,.6,.72,.83,.92,.975,1]);wd=np.array([.18,.30,.37,.38,.36,.38,.45,.49,.47,.38,.24,.10])*(1 if b.g==0 else .9);top=np.array([.55,.95,1.15,1.2,1.12,.95,.78,.64,.55,.48,.38,.26]);cx=A[0]-.02*sg
        if kind!='sneaker':top=top*1.05
        def ring(t,w,y1,y00,k=18):
            z=z0+L*t;o=[]
            for a in np.linspace(0,2*np.pi,k,endpoint=False):
                c,q=np.cos(a),np.sin(a);X=np.sign(c)*abs(c)**.75*w;Y=(y00+y1)/2+np.sign(q)*abs(q)**.7*(y1-y00)/2;X*=1-.22*max(0,(Y-y00)/(y1-y00+1e-6)-.35);o.append([cx+X+(z-A[2])*np.tan(yaw)+.06*sg*np.sin(np.pi*t),y0+Y,z])
            return o
        up=[ring(t,w,h,.12) for t,w,h in zip(ts,wd,top)];P,N,U,Wt,T=loft(up,0,bw);M.add(P,N,U,Wt,T,np.clip(.7+(P[:,1]-y0)*.35,.7,1))
        heel=.18 if kind=='boot' else 0;so=[ring(t,w+.03,.17 if kind!='sneaker' else .27,-.0) for t,w in zip(ts,wd)]
        P,N,U,Wt,T=loft(so,1,bw);P[:,1]-=heel*0;M.add(P,N,U,Wt,T,.85+0*P[:,0])
        # talwa ke upar: gale ka hissa
        h={'boot':.7,'west':2.0,'sneaker':.25}[kind];yb=y0+.8;rr=[]
        for q in np.linspace(0,1,6):
            y=yb+(h)*q;c=A+(b.J['shin'+s]-A)*max(0,(y-A[1]))/(b.J['shin'+s][1]-A[1]);r=(.44 if kind!='west' else .52)+(.20*q if kind=='west' else .02);rr.append(ell(c[0],y,c[2]+.02+.10*(1-q)*(1-q)-(.10*q if kind=='west' else 0),r*.86,r*(1.02+.12*(1-q))))
        rr.append(ell(c[0],y-.06,c[2]-(.10 if kind=='west' else 0),.36,.4))
        P,N,U,Wt,T=loft(rr,0,bw,caps=(0,0));q=ss(A[1]+.2,A[1]+1.1,P[:,1])[:,None];M.add(P,N,U,bw*(1-q)+sw*q,T,.8+.2*ss(yb,yb+.8,P[:,1]))
        for i in range(5 if kind!='west' else 0): # feete
            t=.40+i*.065;z=z0+L*t;hh=np.interp(t,ts,top);X=.2-.012*i;x0=cx+(z-A[2])*np.tan(yaw)+.06*sg*np.sin(np.pi*t);r=[[ [x0+u*X,y0+hh+.02-.10*abs(u)**2+dy,z+dz] for dy,dz in((.02,-.025),(.045,0),(.02,.03),(-.03,0))] for u in np.linspace(-1,1,7)];M.add(*loft(r,2,bw))
def tube(pts,r,u,w,k=6):
    pts=np.asarray(pts,float);o=[];m=len(pts)
    for i in range(m):
        d=pts[min(i+1,m-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d)+1e-9;a=np.cross(d,[0,1,.01]);a/=np.linalg.norm(a)+1e-9;c=np.cross(a,d);rr=r if np.ndim(r)==0 else r[i];o.append([pts[i]+rr*(np.cos(t)*a+np.sin(t)*c) for t in np.linspace(0,6.283,k,endpoint=False)])
    return loft(o,u,w)
def scalp(b,V):
    # baalon ki seema (>0 = baal wali jagah)
    e=b.eye;y=V[...,1]-e[1];z=V[...,2]-e[2];x=np.abs(V[...,0]);hair=np.where(z>-.55,y-(.66-.16*np.clip(x/.55,0,1)**2*(1 if b.g==0 else .4))-.02*np.sin(x*30),9);side=np.where(z<=-.55,y-np.interp(z,[-2.4,-1.75,-1.35,-1.0,-.55],[-.95,-.85,-.05,-.12,.30]),9);return np.minimum(hair,side)
def cards(b,style,M):
    V=b.V;hd=(b.hd>.5)&(V[:,1]>b.J['head'][1]-.4);ear=(np.abs(V[:,0])>.76)&(V[:,1]<b.eye[1]+.35);idx=np.where(hd)[0];idx=np.intersect1d(idx,np.unique(PV));tree=cKDTree(V[idx]);N=b.N[idx];P=V[idx];f=scalp(b,P);ok=np.where((f>0)&~ear[idx])[0];top=V[idx,1].max();e=b.eye;hw=one('head')
    nC={'short':520,'quiff':560,'long':620,'pony':420,'under':240}[style];
    # barabar bikhre bindu
    A=np.isin(TR[:,:,0],idx[ok]).all(1);tt=TR[A][:,:,0];ar=np.linalg.norm(np.cross(V[tt[:,1]]-V[tt[:,0]],V[tt[:,2]]-V[tt[:,0]]),axis=1);pk=rng.choice(len(tt),nC,p=ar/ar.sum());bc=rng.dirichlet([1,1,1],nC);R=(V[tt[pk]]*bc[:,:,None]).sum(1);Rn=(b.N[tt[pk]]*bc[:,:,None]).sum(1);cen=np.array([0,e[1]+.25,e[2]-.95])
    pr,nr,ur,wr,tr=[],[],[],[],[];sg=10 if style=='long' else 7 if style=='pony' else 5
    for r,n in zip(R,Rn):
        h=(r[1]-e[1])/(top-e[1]);back=r[2]<e[2]-1.1;part=.28
        if style=='short':d=np.array([.25*np.sign(r[0]+.01)*(1-h)+.25,.1,.9 if h>.55 else -.1])-np.array([0,.9*(1-h),0]);ln=.26+.42*max(0,h-.45);lift=.10;grav=.10
        elif style=='quiff':d=np.array([.35 if h>.6 else 0,.75*h-.8*(1-h),-.95 if h>.5 else -.25]);ln=.22+1.0*max(0,h-.5)*(1 if r[2]>cen[2]-.6 else .7);lift=.38;grav=.12
        elif style=='under':d=np.array([0,-1,-.3]);ln=.35;lift=.12;grav=.3
        elif style=='long':sd=np.sign(r[0]-part*.4) or 1;d=np.array([sd*.8,-.1,-.55 if r[2]<e[2]-.5 else -.25]);ln=2.7+rng.random()*.6+h*.9;lift=.05;grav=.5
        else:d=np.array([-r[0]*.8,.15+.2*h,-1.0]);ln=1.0+h*.8;lift=.12;grav=.0
        d=d+rng.normal(0,.13 if style!='long' else .06,3);d=d-n*(d@n)*.9;d/=np.linalg.norm(d)+1e-6;p=r+n*(.03+.05*rng.random());st=ln/sg;wd=(.16 if style in('long','pony') else .13)*(.7+rng.random()*.6);pts=[p-n*.02];lay=.03+(.15 if style!='short' else .10)*rng.random() if style!='under' else .04;dd=d+n*lift;dd/=np.linalg.norm(dd);nn=[n]
        for k in range(sg):
            p=p+dd*st;j=tree.query(p)[1];q=(p-P[j])@N[j];m=lay+(.10*k/sg if style in('long',) else .02)
            if q<m:p=p+N[j]*(m-q)
            if style=='long' and p[1]<b.yn+.6:
                s_=np.array([0,0,0.]);rad=np.array([p[0]/.78,0,(p[2]-(-.05))/.70]);l=np.linalg.norm(rad);need=1.0-.1*rng.random()
                if l<need*.9:p=p+np.array([p[0],0,p[2]+.05])/max(np.hypot(p[0],p[2]+.05),.1)*.08
            if style=='pony':t=np.array([0,e[1]+.35,e[2]-1.95]);dd=(t-p);dl=np.linalg.norm(dd);dd/=dl+1e-6;st=min(st,dl*.6)
            else:dd=dd*(1-grav)+np.array([0,-1,0])*grav;dd/=np.linalg.norm(dd)
            pts.append(p.copy());nn.append(N[j] if q<.5 else nn[-1])
        pts=np.array(pts);nn=np.array(nn);v0=len(pr);u0=rng.integers(0,4)/4
        for k in range(len(pts)):
            t=pts[min(k+1,len(pts)-1)]-pts[max(k-1,0)];a=np.cross(t,nn[k]);a/=np.linalg.norm(a)+1e-6;w=wd*(1-.45*(k/sg)**2);vv=k/sg
            rn=pts[k]-cen;rn/=np.linalg.norm(rn);m=nn[k]*.35+rn*.65;m/=np.linalg.norm(m)
            wt=hw.copy()
            if style=='long':q=ss(b.yn+.5,b.yn-1.2,pts[k][1]) if False else float(np.clip((b.yn+.4-pts[k][1])/2.2,0,.75));wt=hw*(1-q)+one('chest')*q
            for s_,u in((-1,0),(1,1)):pr.append(pts[k]+a*w*.5*s_+nn[k]*(-.012*abs(s_)));nr.append(m+a*s_*.35);ur.append([u0+u*.25,1-vv]);wr.append(wt)
            if k:c=v0+k*2;tr+=[(c-2,c-1,c),(c-1,c+1,c)]
    if style=='pony':
        t=np.array([0,e[1]+.35,e[2]-1.92])
        for i in range(70):
            a=rng.random()*6.28;r=rng.random()**.5*.2;pts=[t+[np.cos(a)*r*.4,np.sin(a)*r*.4,0]];l=2.6+rng.random()*.5;v0=len(pr);u0=rng.integers(0,4)/4
            for k in range(1,7):q=k/6;pts.append(t+np.array([np.cos(a)*r*(1+1.2*np.sin(q*3)),-.15+-l*q**1.25+np.sin(a)*r*.5+.2*np.sin(q*2.2),-.30*np.sin(min(1,q*1.9)*1.57)-.12*np.sin(a)*r]))
            for k,p in enumerate(pts):
                n=np.array([np.cos(a),.1,np.sin(a)-.6]);n/=np.linalg.norm(n);a2=np.cross([0,-1,0],n);a2/=np.linalg.norm(a2)
                q=float(np.clip(k/6*.7-.1,0,.6));wt=hw*(1-q)+one('chest')*q
                for s_,u in((-1,0),(1,1)):pr.append(p+a2*.11*s_*(1-.5*(k/6)**2));nr.append(n);ur.append([u0+u*.25,1-k/6]);wr.append(wt)
                if k:c=v0+k*2;tr+=[(c-2,c-1,c),(c-1,c+1,c)]
    nr=np.array(nr);nr/=np.linalg.norm(nr,axis=1,keepdims=True);M.add(pr,nr,ur,wr,tr,.62+.38*np.array(ur)[:,1]*0+.0+.38*(1-np.array(ur)[:,1]))
def eyes(b,M):
    # aankhein: atlas me (0.79..0.94) x upar se (0.02+..) wale khaane me iris
    P=[];U=[];
    for l in open(D+'eyes/low-poly/low-poly.obj'):pass
    for s in 'LR':
        c=joint(b.V,'eye.%s____head'%s);h=b.V[np.unique([v for g,q in obj()[2] if g==('helper-l-eye' if s=='L' else 'helper-r-eye') for v,_ in q])];c=h.mean(0);r=np.abs(h[:,1]-c[1]).max();R=[];k=20;uv=[]
        for i,a in enumerate(np.linspace(0,1.9,12)):
            for j in range(k):
                t=j/k*6.2832;R.append(c+r*np.array([np.sin(a)*np.cos(t),np.sin(a)*np.sin(t),np.cos(a)*(1+.045*np.exp(-(a/.38)**4))]));q=min(a/1.9,1)*.048;uv.append([.055+q*np.cos(t),1-(.63-q*np.sin(t))])
        T=[(i*k+j,(i+1)*k+j,i*k+(j+1)%k) for i in range(11) for j in range(k)]+[(i*k+(j+1)%k,(i+1)*k+j,(i+1)*k+(j+1)%k) for i in range(11) for j in range(k)];R=np.array(R);n=(R-c)/r;M.add(R,n,uv,np.tile(one('head'),(len(R),1)),np.array(T),np.clip(1.02-.55*ss(.35,1.0,(R[:,1]-c[1])/r),.5,1))
def lashes(b,M):
    for g,q in obj()[2]:pass
    T=[];
    for g,q in obj()[2]:
        if 'eyelashes' in g:
            for i in range(1,len(q)-1):T.append((q[0][0],q[i][0],q[i+1][0]))
    T=np.array(T);T=T[b.V[T].mean(1)[:,1]>b.eye[1]-.02];u,iv=np.unique(T,return_inverse=True);P=b.V[u];M.add(P,np.tile([0,.3,1.],(len(P),1)),pal(len(P),7),np.tile(one('head'),(len(P),1)),iv.reshape(-1,3),np.full(len(P),.25))
def hat(b,i,M):
    e=b.eye;c=np.array([0,e[1]+.62,e[2]-.95]);w=one('head');hd=b.V[(b.hd>.6)&(b.V[:,1]>e[1]+.35)];rx=np.abs(hd[:,0]).max()+.10;rz=(hd[:,2].max()-hd[:,2].min())/2+.12;top=hd[:,1].max()+.1;cz=(hd[:,2].max()+hd[:,2].min())/2;A=lambda *a,**k:M.add(*loft(*a,**k));H=top-c[1]
    dome=lambda s,y0,n=9,p=.36:[ell(0,y0+(top+s-y0)*np.sin(t),cz,(rx+s)*max(np.cos(t),.02)**p,(rz+s)*max(np.cos(t),.02)**p,28) for t in np.linspace(0,1.55,n)]
    def brim(w0,w1,y,up,cw=(1,1),front=False,u=3):
        o=[];k=40
        for r_,dy in((0,0),(.25,0),(.5,0),(.75,0),(1,0),(1,-.05),(.6,-.06),(0,-.06)):
            a=np.linspace(0,6.2832,k,endpoint=False);W=w1*r_*(np.clip(np.sin(a),0,1)**.6 if front else 1);X=(rx+w0)*np.cos(a)+W*np.cos(a)*cw[0];Z=cz+(rz+w0)*np.sin(a)+W*np.sin(a)*cw[1];Y=y+dy+up(a,r_);o.append(np.c_[X,Y,Z])
        M.add(*loft(o,u,w,caps=(0,0)))
    if i==1:A(dome(.10,c[1]-.12),3,w,caps=(0,1));brim(.0,.95,c[1]-.08,lambda a,r:-.10*r*r-.28*(np.abs(np.cos(a))**2)*r,front=True);A([ell(0,top+.07,cz,.07,.07,8),ell(0,top+.12,cz,.05,.05,8)],3,w)
    if i in(2,):
        for k in range(7):
            t=k/6;pts=[[ (rx+.12-.55*t*t)*np.cos(a),c[1]-.02+t*.95+.16*np.sin(a*1+(.9 if k%2 else -.9)+0)*(1-t*.4),cz+(rz+.12-.55*t*t)*np.sin(a)] for a in np.linspace(0,6.2832,33)];M.add(*tube(pts,.21-.03*t,3 if k%2 else 5,w,8))
        A(dome(.02,c[1]+.3),3,w,caps=(0,1))
    if i==3:
        A(dome(.09,c[1]-.1),3,w,caps=(0,1));M.add(*tube([[ (rx+.09)*np.cos(a),c[1]+.02+.05*np.sin(a*3),cz+(rz+.09)*np.sin(a)] for a in np.linspace(0,6.2832,33)],.13,5,w,8));M.add(*tube([[.25,c[1]-.05,cz-rz-.1],[.35,c[1]-.5,cz-rz-.22],[.3,c[1]-1.2,cz-rz-.12]],[.09,.17,.1],5,w,8))
    if i==5:A(dome(.15,c[1]-.22),3,w,caps=(0,1));A([ell(0,c[1]-.24,cz,rx+.10,rz+.10,28),ell(0,c[1]-.2,cz,rx+.21,rz+.21,28),ell(0,c[1]+.1,cz,rx+.21,rz+.21,28),ell(0,c[1]+.14,cz,rx+.09,rz+.09,28)],5,w,caps=(0,0))
    if i in(6,7,8):
        f={6:(.55,1.1),7:(1.05,1.15),8:(.62,.62)}[i];T_=top+(.34 if i==7 else .3 if i==8 else .15);y0=c[1]+.02;o=[]
        for q in(0,.25,.5,.75,.9,.97,1.0):
            r=(1-.16*q-.10*(q>.92)-.22*(q>=1));a=np.linspace(0,6.2832,28,endpoint=False);X=(rx+.07)*r*np.cos(a);Z=(rz+.07)*r*np.sin(a);Y=y0+(T_-y0)*q+0*a
            if i in(7,8) and q>.3:X*=1-.30*q*np.clip(np.sin(a),0,1)**2;Y=Y-.10*q*np.clip(np.sin(a),0,1)
            o.append(np.c_[X,Y,cz+Z])
        P,N,U,Wt,T=loft(o,3,w,caps=(0,1))
        if i in(7,8):P[-1,1]-=.32;N=normals(P,T)
        M.add(P,N,U,Wt,T);brim(.05,f[1],y0,(lambda a,r:.62*r**2*np.abs(np.cos(a))**3-.10*r*np.abs(np.sin(a))) if i==7 else (lambda a,r:.02*np.sin(a*3)*r) if i==6 else (lambda a,r:-.12*r*np.sin(a)+.1*r*np.abs(np.cos(a))));A([ell(0,y0+q,cz,rx+.095-.05*q,rz+.095-.05*q,28) for q in(.0,.03,.2,.23)],5,w,caps=(0,0))
    if i==4:
        z=b.V[(np.abs(b.V[:,0])<.1)&(b.hd>.5)&(np.abs(b.V[:,1]-e[1])<.2)][:,2].max()+.02;y=e[1]+.03
        for s in(-1,1):A([[ [s*.31+r*.27*np.cos(a)*(1+.1*s*0),y+r*(.215*np.sin(a)-.03*np.cos(a)*s*-1),z-.02+d-.22*(abs(s*.31+r*.27*np.cos(a)))**1.6] for a in np.linspace(0,6.2832,20,endpoint=False)] for r,d in((.98,-.02),(1,0),(.5,.03),(.05,.035))],7,w,caps=(0,1));M.add(*tube([[s*.57,y+.07,z-.12],[s*.80,y+.07,z-.55],[s*.83,y+.02,z-1.25]],.018,5,w,5))
        M.add(*tube([[-.10,y+.08,z],[0,y+.11,z+.03],[.10,y+.08,z]],.02,5,w,5))
def simplify(P,T,n):
    import fast_simplification as fs
    if len(T)<=n:return None
    q,t=fs.simplify(P.astype(np.float32),T.astype(np.int32),target_count=n);return q,t
def pack(M,b,lod):
    p,n,uv,w,T,c=M.done()
    if lod:
        P=np.round(p,4);u,iv=np.unique(P,axis=0,return_inverse=True);t2=iv.ravel()[T];t2=t2[(t2[:,0]!=t2[:,1])&(t2[:,1]!=t2[:,2])&(t2[:,0]!=t2[:,2])];r=simplify(u,t2,lod)
        q,t=r if r else (u,t2)
        if len(q)>65535:raise 1
        d=cKDTree(p).query(q)[1];p,uv,w,c=q,uv[d],w[d],c[d];n0=n[d];T=t;n=normals(p,T);n=np.where((n*n0).sum(1,keepdims=True)<0,-n,n)
    o=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,o,1);ww/=ww.sum(1,keepdims=True);y0=b.ymin-.02;q=p.copy();q[:,1]-=y0;Q=np.round(q*1000).clip(-32767,32767).astype('<i2');B=lambda a:base64.b64encode(a.tobytes()).decode()
    return {'p':B(Q),'n':B(np.round(n*127).clip(-127,127).astype('i1')),'u':B(np.round(np.clip(uv,0,1)*65535).astype('<u2')),'b':B(o.astype('u1')),'w':B(np.round(ww*255).astype('u1')),'c':B(np.round(np.clip(c,0,1)*255).astype('u1')),'i':B(T.astype('<u2' if len(p)<65536 else '<u4'))},len(T),(p,n,uv,c,T)
