# Skin, chehre aur kapdon ke texture 3D jagah ke hisaab se paint karta hai.
from human import *
def raster(b,P=None):
    pos=np.zeros((S,S,3),np.float32);att=np.zeros((S,S,8),np.float32);m=np.zeros((S,S),bool);V=b.V if P is None else P;A=np.c_[b.s,b.arm,b.leg,b.hd,b.neckf,W0[:,BONES.index('handL')]+W0[:,BONES.index('handR')],scalp(b,V),np.zeros(len(V))]
    lip=np.zeros(len(V));
    for t in('mouth/mouth-upperlip-volume-incr','mouth/mouth-lowerlip-volume-incr'):i,x=tgt(t);d=np.linalg.norm(x,axis=1);lip[i]=np.maximum(lip[i],d/d.max())
    A[:,7]=lip;b.lip=lip
    for T in TR:
        uv=UVT[T[:,1]];p=np.c_[uv[:,0]*S-.5,(1-uv[:,1])*S-.5];x0,y0=np.floor(p.min(0)-1).astype(int).clip(0,S-1);x1,y1=np.ceil(p.max(0)+1).astype(int).clip(0,S-1);X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));a,b_,c=p;d=(b_[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b_[1]-a[1])
        if abs(d)<1e-9:continue
        u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;v=((b_[0]-a[0])*(Y-a[1])-(X-a[0])*(b_[1]-a[1]))/d;k=(u>-.03)&(v>-.03)&(u+v<1.03)
        if not k.any():continue
        w=np.stack([1-u-v,u,v],-1)[k];yy,xx=Y[k],X[k];pos[yy,xx]=w@V[T[:,0]];att[yy,xx]=w@A[T[:,0]];m[yy,xx]=True
    return pos,att,m
def dil(im,m,n=14):
    im=np.repeat(im,3,2) if im.shape[2]==1 else im.copy();m=m.copy().astype(np.uint8);k=np.ones((3,3),np.uint8)
    for _ in range(n):
        s=cv2.blur((im*(m[...,None]>0)).astype(np.float32),(3,3));c=cv2.blur((m>0).astype(np.float32),(3,3));nm=cv2.dilate(m,k);r=(nm>0)&(m==0);im[r]=(s[r]/np.maximum(c[r],1e-6)[:,None]);m=nm
    return im
G=lambda d,s:np.exp(-(d/s)**2)
def smo(a,m,q):
    w=m.astype(np.float32);return np.where(m,cv2.GaussianBlur(a*w,(0,0),q)/np.maximum(cv2.GaussianBlur(w,(0,0),q),1e-3),a)
def skin(b,pos,att,m):
    p=pos;e=b.eye;f=b.g;C=np.full((S,S,3),[214,163,128],np.float32) if f==0 else np.full((S,S,3),[224,176,143],np.float32)
    mix=lambda C,c,a:C+(np.array(c,np.float32)-C)*np.clip(a,0,1)[...,None]
    n1=fbm(p*1.6,4);n2=fbm(p*9,3);C=mix(C,[190,128,94],(n1-.45)*1.5);C=mix(C,[232,184,150],(.5-n1)*.9);C*=(1+(n2-.5)*.10)[...,None]
    x,y,z=np.abs(p[...,0]),p[...,1]-e[1],p[...,2]-e[2];H=(att[...,3]>.35)
    nose=b.V[(b.hd>.5)&(np.abs(b.V[:,0])<.05)&(np.abs(b.V[:,1]-e[1]+.45)<.3)];nt=nose[nose[:,2].argmax()]-e;lv=b.V[b.lip>.5].mean(0)-e;h=H*1.
    C=mix(C,[205,112,92],h*(G(np.hypot(x-.42,y+.48),.30)*.34+G(np.hypot(np.hypot(x,y-nt[1]),z-nt[2]),.2)*.32+G(np.hypot(x-.82,y+.15),.3)*.3));C=mix(C,[130,82,66],h*G(np.hypot((x-e[0]+.03)/1.25,y+.11),.135)*(.30 if f==0 else .20));C=mix(C,[120,72,58],h*G(np.hypot((x-e[0])/1.2,y-.11),.09)*(.26 if f==0 else .30))
    C=mix(C,[96,52,42],h*(G(np.hypot(x-.13,y-nt[1]+.07),.045)*(z<nt[2]-.05))*.75)
    L=att[...,7]*h;C=mix(C,[158,82,74] if f==0 else [176,88,84],ss(.12,.6,L)*(.72 if f==0 else .7));C=mix(C,[84,36,34],h*G(y-lv[1]-.0,.012)*(x<.25)*(z>lv[2]-.25)*.7)
    C=mix(C,[170,104,78],h*G(np.abs(x-.30-.10*(-(y+.45))/.3),.03)*(y<-.38)*(y>-.72)*(z>0-.5)*.28)
    if f==0: # daadhi (stubble)
        be=ss(-.52,-.72,y-.42*np.clip(x-.35,0,1))*ss(-1.25,-.75,z)*ss(-.65,-.95,att[...,4])*h;be=np.maximum(be,h*ss(-.72+.18,-.60,y)*0+h*1.5*G(y-lv[1]-.17-.0*x,.05)*ss(.36,.24,x)*(z>nt[2]-.45)*ss(.02,.06,x+.03));be=be*(1-ss(.15,.5,L));fine=noise(p*150)*.6+noise(p*90)*.4;C=mix(C,[104,80,70],be*.26);C=mix(C,[70,52,46],be*ss(.52,.66,fine)*.42)
    sc=scalp(b,pos)*h-(1-h);fz=(noise(p*[95,16,95])-.5)*.10;C=mix(C,[34,25,20],ss(.03,.21,sc+fz)*.92)
    po=noise(p*120);C*=(1+(po-.5)*.075*h)[...,None];mo=fbm(p*5.5,3);C=mix(C,[204,120,98],h*np.clip(mo-.52,0,1)*.9);C=mix(C,[150,104,78],h*ss(.70,.76,noise(p*21+7))*ss(.55,.7,noise(p*60))*.22)
    hand=att[...,5];C=mix(C,[196,120,92],hand*(n1>.4)*.25)
    # rongte jaise bhaun ke baal
    BM=np.zeros((S,S),np.float32)
    idx=np.argwhere(H&m);tr=cKDTree(p[H&m]);C=np.ascontiguousarray(C)
    for s in(-1,1):
        for i in range(430 if f==0 else 260):
            t=rng.random()**.85;bx=.15+.44*t;by=.225+.085*np.sin(t*2.6)-.055*t+(rng.random()-.5)*(.046 if f==0 else .028)*(1-.65*t);bz=0.02
            def px(X,Y):
                q=np.array([s*X,e[1]+Y,0]);c=b.V[(b.hd>.5)];d=np.hypot(c[:,0]-q[0],c[:,1]-q[1])-c[:,2]*.0;k=np.argsort(np.where(c[:,2]>e[2]-.5,d,9))[:4];q[2]=c[k][:,2].mean();dd,ii=tr.query(q);return idx[ii][::-1]
            a=px(bx,by);l=.05+.03*rng.random();c=px(bx+l*np.cos(1.15-1.25*t),by+l*np.sin(1.15-1.25*t))
            if np.hypot(*(a-c))<14:
                q0=np.zeros((S,S),np.uint8);cv2.line(q0,tuple(int(v*8) for v in a),tuple(int(v*8) for v in c),255,1,cv2.LINE_AA,3);BM+=q0*(.0011+.0007*rng.random())*(1-.45*t)
    BM=cv2.GaussianBlur(np.clip(BM,0,1),(0,0),.7);C=mix(C,[44,32,26],np.clip(BM*.95,0,1)*(.68 if f==0 else .60));return np.clip(C,0,255)
def skinbump(b,pos,att):
    p=pos;h=.5+(noise(p*34)-.5)*.10+(fbm(p*15,2)-.5)*.08+(noise(p*95)-.5)*.16;x,y=np.abs(p[...,0]),p[...,1]-b.eye[1];h-=.10*att[...,7]*G((noise(p*[40,3,3])-.5),.12);return h
def putpal(C,cols):
    for i,c in enumerate(cols):
        u=.80+.05*(i%4);v=.02+.035*(i//4);C[int(v*S):int((v+.035)*S),int(u*S):int((u+.05)*S)]=c
    return C
def eye(C,iris=(74,44,22)):
    cx,cy,R=.055*S,.63*S,.048*S;Y,X=np.mgrid[0:S,0:S];r=np.hypot(X-cx,Y-cy)/R;a=np.arctan2(Y-cy,X-cx);k=r<1.08;A=np.full((S,S,3),[226,216,206],np.float32);vein=fbm(np.stack([a*2.2,r*3,r*0],-1),3);A-=((vein>.6)*ss(.4,1,r)*18)[...,None]*[.1,1,1];A*=(1-.16*ss(.45,1,r))[...,None]
    ri=.27;q=r/ri;fib=.75+.55*noise(np.stack([np.cos(a)*9,np.sin(a)*9,q*1.2],-1));I=np.array(iris,np.float32)*fib[...,None]*(1.0+.75*G(q-.62,.22))[...,None];I*=(1-.75*ss(.78,1.0,q))[...,None];I=np.where((q<.40)[...,None],[7,5,5],I);t=ss(1.06,.94,q)[...,None];A=A*(1-t)+I*t;hl=G(np.hypot(X-cx+.10*R,Y-cy+.11*R)/R,.045)[...,None];A=A*(1-hl)+255*hl;C[k]=A[k];return C
# ---------- kapde ----------
def hexc(h):return np.array([(h>>16)&255,(h>>8)&255,h&255],np.float32)
def cloth(kind,col,p,b,col2=None):
    x,y,z=p[...,0],p[...,1],p[...,2];C=np.zeros(p.shape,np.float32)+hexc(col);n=fbm(p*5,3);w=noise(p*[60,60,60]);bump=w*.12
    if kind=='denim':
        tw=np.sin((x+y*1.0+z)*95);C*=(1+.10*tw+.22*(w-.5))[...,None];ft=G(np.hypot((np.abs(x)-1.35)/.9,(y-(b.yc-1.0))/2.0),1)*(z>.2);kn=G(np.hypot((np.abs(x)-1.55)/.7,(y-b.yk)/.8),1)*(z>.1);C+=(hexc(0xc2d0dc)-C)*np.clip(ft*.42+kn*.38+(n-.5)*.5,0,.7)[...,None];bump=bump+.05*tw
    elif kind=='plaid':
        # check: kamar ke gird kon aur baanh ke saath
        r=np.where(np.abs(p[...,0])>b.J['uarmL'][0]+.1,1,0);u=np.where(r==1,y*.8+x*np.sign(x)*-.0+z*.9,x);v=np.where(r==1,b_s,y);q=1.15;f=lambda t,a,c:((t/q%1)>a)&((t/q%1)<c);h1=f(v,.0,.36);h2=f(u,.0,.36);l1=f(v,.60,.66)|f(v,.72,.76);l2=f(u,.60,.66)|f(u,.72,.76);tw=np.sin((x+y+z)*70)*.5+.5;C2=hexc(col2);k=h1*.5+h2*.5;C=C+(C2-C)*k[...,None]*.92;C=np.where(((l1|l2)&(tw>.3))[...,None],C*.55+hexc(0xf0e2c4)*.45,C);C*=(.93+.12*w)[...,None]
    elif kind=='leather':cr=fbm(p*3.2,4);g=1-np.abs(fbm(p*7,3)*2-1);C*=(.82+.5*(cr-.3))[...,None];C+=(hexc(col)*1.5-C)*np.clip((g-.86)*4,0,.35)[...,None];bump=.5*noise(p*24)*.4+.3*(g>.93)
    elif kind=='knit':k=np.sin(x*52+z*52)*.5+.5;C*=(.92+.10*k+.12*(w-.5))[...,None];bump=.10*k+bump
    else:C*=(1+.12*(w-.5)+.14*(n-.5))[...,None]
    return C,bump
def line(C,B,d,w,c,a=1,bump=0):
    k=np.exp(-(d/w)**4)*a;C+=(np.array(c,np.float32)-C)*k[...,None];B+=bump*k
def outfit(b,pos,att,m,o):
    global b_s
    p=pos;s=b_s=att[...,0];x,y,z=np.abs(p[...,0]),p[...,1],p[...,2];X=p[...,0];arm=att[...,1]>.5;W=b.yw+.12;hip=max(b.yw-.75 if b.g==0 else b.yw-.55,b.yc+.62);A=np.zeros((S,S),np.float32);H,amt=folds(p,b);hl=lambda h:tuple(hexc(h))
    # upar ka kapda
    ut=o['top'];under=o.get('under',ut);T_,Bt=cloth(*ut[:2],p,b,*(ut[2:3]));B=Bt+.55*(H-.4)*np.clip(.35+amt*.5+arm*G(s-b.la,.9)*.9+G(np.hypot(x-b.J['uarmL'][0]+.3,y-b.J['uarmL'][1]+.8),.8)*.7,0,1.3);typ=o['type'];neck=att[...,4]
    front=(z>.1)&~arm
    if typ in('jacket','blazer','vestO'):
        w={'jacket':np.interp(y,[hip-.3,b.yw+1.2,b.yn-1.2,b.yn-.1],[.34,.22,.30,.48]),'vestO':np.interp(y,[hip-.3,b.yw+1.2,b.yn-1.2,b.yn-.1],[.42,.30,.38,.56]),'blazer':np.interp(y,[hip-.6,hip+.4,b.yw+.7,b.yn-.3],[.45,.10,.02,.62])}[typ];U,Bu=cloth(*under[:2],p,b,*(under[2:3]));qx,qy=np.abs(QP[typ][...,0]),QP[typ][...,1];w={'jacket':np.interp(qy,[hip-.3,b.yw+1.2,b.yn-1.2,b.yn-.1],[.34,.22,.30,.48]),'vestO':np.interp(qy,[hip-.3,b.yw+1.2,b.yn-1.2,b.yn-.1],[.42,.30,.38,.56]),'blazer':np.interp(qy,[hip-.6,hip+.4,b.yw+.7,b.yn-.3],[.45,.10,.02,.62])}[typ]-qx+x;ins=(front&(x<w-.02))
        if typ=='vestO':ins=ins|(((x-b.J['uarmL'][0])*.95+(y-b.J['uarmL'][1])*.30)>-.02)|(y<b.yw-.05)
        dd=np.abs(x-w)*front+9*(~front);sh=ss(.28,.0,(w-x))*front*ins;U*=(1-.45*sh)[...,None]
        if typ!='jacket' or o.get('placket'):line(U,Bu,np.where(front,x-.10,9),.012,hl(under[1])*np.array(1) if 0 else tuple(hexc(under[1])*.6),.6);[line(U,Bu,np.where(front,np.hypot(X,y-yb),9),.045,(238,232,220),1,.4) for yb in np.arange(b.yn-.35,W,-.62)]
        T_=np.where(ins[...,None],U,T_);B=np.where(ins,Bu,B)
        if typ=='jacket':
            line(T_,B,np.where(front,x-w-.05,9),.028,(188,184,172) if o.get('zip',1) else tuple(hexc(ut[1])*1.5),.9,.4);st=tuple(np.clip(hexc(ut[1])*o.get('st',.45),0,255));line(T_,B,np.where(~arm,y-(b.yn-1.35),9),.016,st,.85,-.4);line(T_,B,np.where(arm,s-.02,9),.02,st,.8,-.4);line(T_,B,np.where(arm,s-(b.lw-.42),9),.02,st,.85,-.4);line(T_,B,np.where(~arm,y-hip-.42,9),.02,st,.85,-.4)
            if o.get('pock',1):
                for yy in(b.yn-1.45,):k=np.maximum(np.abs(x-1.0)-.36,np.abs(y-yy+.42)-.40);line(T_,B,np.where(front,k,9),.02,st,.9,-.4);line(T_,B,np.where(front&(np.abs(x-1.0)<.36),y-yy+.18,9),.02,st,.9,-.4);line(T_,B,np.where(front,np.hypot(x-1.0,y-yy+.13),9),.05,(190,170,120),1,.5)
        if typ=='blazer':
            lp=front&(y>b.yw+.7)&(x<w+.42*np.clip((y-b.yw-.7)/1.6,0,1)*(1-.0*x));T_=np.where((lp&~ins)[...,None],T_*1.16,T_);line(T_,B,np.where(front&(y>b.yw+.7),x-w-.42*np.clip((y-b.yw-.7)/1.6,0,1),9),.018,tuple(hexc(ut[1])*.45),.9,-.5);line(T_,B,np.where(front&(np.abs(x-1.05)<.42),y-b.yw+.25,9),.03,tuple(hexc(ut[1])*.5),.9,-.4);line(T_,B,np.where(front&(X>.7)&(X<1.35),y-b.yn+1.6,9),.05,(236,232,226),.9,.2);line(T_,B,np.where(front,np.hypot(X-.12,y-b.yw-.45),9),.05,(20,18,16),1,.5)
        if typ=='vestO':line(T_,B,np.where(front,x-w-.06,9),.014,tuple(hexc(ut[1])*1.7),.8,-.3);line(T_,B,np.where(front&(np.abs(x-1.05)<.34),y-b.yw-.75,9),.025,tuple(hexc(ut[1])*.4),.9,-.4)
    elif typ in('shirt','kurta'):
        st=tuple(hexc(ut[1])*.62)
        yend=W-1.2 if typ=='shirt' else b.yn-2.2;line(T_,B,np.where(front&(y>yend),x-.14,9),.013,st,.75,-.35)
        for yb in np.arange(b.yn-.30,yend,-.60):line(T_,B,np.where(front,np.hypot(X,y-yb),9),.045,o.get('btn',(236,230,216)),1,.6)
        line(T_,B,np.where(arm,s-(b.lw-.62),9),.015,st,.8,-.35);line(T_,B,np.where(arm,s-.0,9),.016,st,.6,-.3)
        if typ=='shirt':
            for sd in((1,-1) if o.get('two',1) else(1,)):k=np.maximum(np.abs(X-sd*.95)-.36,np.abs(y-b.yn+1.95)-.42);line(T_,B,np.where(front,k,9),.016,st,.8,-.35);line(T_,B,np.where(front&(np.abs(X-sd*.95)<.36),y-b.yn+1.76,9),.016,st,.8,-.35)
        elif o.get('zari'):
            g=hl(0xe9bd4e);line(T_,B,np.where(front&(y>b.yn-4.4),x-.30,9),.05,g,.9,.4);line(T_,B,np.where(arm,s-(b.lw-.36),9),.14,g,.85,.3);k=(np.sin(X*9)*np.sin(y*9)>.86)&~arm;T_=np.where(k[...,None],T_*.35+hexc(0xe9bd4e)*.65,T_)
    elif typ=='tee':
        line(T_,B,neck-.10,.10,tuple(hexc(ut[1])*.86),.8,.2);line(T_,B,np.where(arm,s-(b.la*.52-.13),9),.013,tuple(hexc(ut[1])*.7),.8,-.3);line(T_,B,np.where(~arm,y-hip-.13,9),.013,tuple(hexc(ut[1])*.7),.8,-.3)
        if o.get('print'):
            cy=b.yn-2.3;r=np.hypot(X,y-cy);c=hl(o['print']);sun=(r<.62)&(y>cy-.15);bar=(np.abs(X)<.75-.12*np.abs(np.round((y-cy+.2)/.16)))&(y<cy-.2)&(y>cy-.75)&(np.sin((y-cy)*40)>-.1);k=front&(sun|bar);T_=np.where(k[...,None],T_*.25+np.array(c)*.75*(.9+.2*noise(p*30))[...,None],T_)
    elif typ=='hoodie':
        st=tuple(hexc(ut[1])*.6);k=np.maximum(x-(.95+.35*np.clip((b.yw+.5-y)/1.0,0,1)),np.abs(y-b.yw-.02)-.55);line(T_,B,np.where(front,k,9),.02,st,.9,-.5)
        for yy,q in((hip+.28,~arm),):rb=(y<yy)&~arm;T_=np.where(rb[...,None],T_*(.82+.18*np.sin(X*46+z*46))[...,None],T_)
        T_=np.where((arm&(s>b.lw-.45))[...,None],T_*(.82+.18*np.sin(z*46+y*30))[...,None],T_)
    elif typ=='hiviz':
        ar=((x-b.J['uarmL'][0])*.95+(y-b.J['uarmL'][1])*.30)>-.02;U,Bu=cloth(*under[:2],p,b);T_=np.where(ar[...,None],U,T_);B=np.where(ar,Bu,B)
        for d in(y-b.yw-.55,):line(T_,B,np.where(~ar,d,9),.16,(232,236,214),.95,.1)
        line(T_,B,np.where(~ar&(y>b.yw+.5),x-.95,9),.14,(232,236,214),.95,.1);line(T_,B,np.where(front,x,9),.02,(60,60,60),.9,.3)
    # neeche ka kapda
    k0,c0=o['bot'][:2];P_,Bp=cloth(k0,c0,p,b);Bp=Bp+.6*(H-.4)*np.clip(.25+amt*.75,0,1.4);sd=np.where(z>.0,1,1);leg=(y<W);ax=np.where(y>b.yk,b.J['thighL'][0]+(b.J['shinL'][0]-b.J['thighL'][0])*(b.J['thighL'][1]-y)/(b.J['thighL'][1]-b.yk),b.J['shinL'][0]+(b.J['footL'][0]-b.J['shinL'][0])*(b.yk-y)/(b.yk-b.ya));az=np.interp(y,[b.ya,b.yk,b.J['thighL'][1]],[b.J['footL'][2],b.J['shinL'][2],b.J['thighL'][2]])
    dk=tuple(hexc(c0)*.5);ss_=hl(0xc98a42) if k0=='denim' else dk;outer=np.where(x>ax,z-az,9);line(P_,Bp,outer,.02,dk,.75,-.4);line(P_,Bp,outer-.06,.010,ss_,.7);inner=np.where((x<ax)&(y<b.yc),z-az,9);line(P_,Bp,inner,.018,dk,.6,-.3)
    line(P_,Bp,np.where(front&(y<W-.3),np.hypot((x-1.35)/.75,(y-W+.32)/.62)-1,9),.028,ss_,.85,-.4);line(P_,Bp,np.where(z>0,y-W+.36,9),.012,ss_,.7);line(P_,Bp,np.where((z>.2)&(y>b.yc+.15)&(y<W-.35),np.abs(X+.0)-.0,9),.018,dk,.8,-.4)
    k=np.maximum(np.abs(x-.78)-.38,np.abs(y-W+1.0)-.42);line(P_,Bp,np.where(z<-.2,k,9),.018,ss_,.85,-.35);line(P_,Bp,y-b.ya-.17,.012,ss_,.6)
    if o.get('cargo'):
        cy=b.J['thighL'][1]*.42+b.yk*.58;k=np.maximum(np.abs(z-az)-.48,np.abs(y-cy)-.62);q=x>ax;line(P_,Bp,np.where(q,k,9),.03,dk,.95,-.7);line(P_,Bp,np.where(q&(np.abs(z-az)<.48),y-cy-.34,9),.025,dk,.95,-.7);T2=(k<0)&q;P_=np.where(T2[...,None],P_*1.07,P_);Bp=Bp+.25*T2
        if o.get('camo'):n=fbm(p*1.5+3,3);n2=fbm(p*1.9+30,3);P_=np.where((n>.56)[...,None],P_*.62,P_);P_=np.where((n2>.60)[...,None],P_*.4+hexc(0x9a8a5c)*.6*.9,P_)
    split=np.where(typ in('vestO','blazer') and 1 or 0,W-.10,W-.10) if o.get('tuck') else hip-.10
    if typ in('jacket','hiviz'):split=hip-.03
    if typ=='blazer':split=hip-.6
    if typ=='kurta':split=b.yw-.42
    low=(y<split)&~arm
    if o.get('tuck') and typ=='blazer':
        op=front&(x<np.interp(y,[hip-.6,hip+.4,b.yw+.7],[.45,.10,.02])-.02)&(y<W-.1);low=low|op
    C=np.where(low[...,None],P_,T_);B=np.where(low,Bp,B);shade=1-.30*np.clip((.55-H)*1.6,0,1)*np.clip(.3+np.where(low,amt,arm*G(s-b.la,.8)*1.2+.25),0,1);C*=shade[...,None];C*=(1-.25*G(np.where(~arm,y-split+.12,9),.12)*low)[...,None]
    cl=(~(att[...,3]>.45))&m&np.where(typ=='tee',~arm|(s<b.la*.52+.05),s<b.lw-.05)&(att[...,5]<.55)&(neck>{'tee':-.12,'shirt':-.42,'jacket':-.20,'hoodie':-.45,'kurta':-.22,'blazer':-.42,'vestO':-.42,'hiviz':-.42}[typ])
    if typ in('jacket','hoodie'):cl&=~(front&(neck<.0))|(typ=='jacket')
    return np.clip(C,0,255),np.clip(.5+B*.42,0,1),cl.astype(np.float32)
OUTFITS=[
 dict(n='Ghat Ranger',type='shirt',top=('twill',0x6b7350),bot=('twill',0x9a865e),cargo=1,shoe=(0x4a3222,0x1c1712,0x2a211a),parts='head hands shirt cargo boot'),
 dict(n='Kurta Commando',type='kurta',top=('twill',0xeee6d6),bot=('denim',0x35506f),shoe=(0x7a4c2c,0x2c1d12,0x3a281a),parts='head hands kurta pyjama boot',btn=(170,130,70)),
 dict(n='Chowk Racer',type='jacket',top=('leather',0x9c2420),under=('knit',0xeceae4),bot=('denim',0x22252b),pock=0,shoe=(0xe9e7e2,0xf4f4f2,0xffffff),parts='head hands tee jacket jeans sneaker'),
 dict(n='Civil Lines Babu',type='blazer',top=('twill',0x3c4552),under=('twill',0xe9edf2),bot=('twill',0x343c48),tuck=1,shoe=(0x1d1612,0x0e0c0a,0x120e0c),parts='head hands shirtIn blazer jeans belt boot'),
 dict(n='Naini Mistri',type='hiviz',top=('twill',0xf07a1c),under=('twill',0x2d4668),bot=('denim',0x2d4668),shoe=(0x6b4a28,0x1c1712,0x2a211a),parts='head hands shirt hiviz jeans boot'),
 dict(n='Filmy Hero',type='jacket',top=('leather',0x4b2160),under=('knit',0x18181a),bot=('twill',0xe6e2d8),shoe=(0x1a1716,0x0e0c0a,0x222222),parts='head hands tee jacket jeans boot'),
 dict(n='Raat Ka Raahi',type='hoodie',top=('knit',0x1c3237),bot=('twill',0x1b2022),cargo=1,shoe=(0x17191b,0x2a2d30,0x3fd0b8),parts='head hands hoodie cargo sneaker'),
 dict(n='Shaahi Sherwani',type='kurta',top=('twill',0x74182a),bot=('twill',0xe8dab4),zari=1,shoe=(0xa87a2c,0x4a3414,0x6a4c1c),parts='head hands kurta pyjama boot',btn=(233,189,78)),
 dict(n='Wild West Cowboy',type='vestO',top=('leather',0x6b4122),under=('plaid',0x9a2f26,0x2a2020),bot=('denim',0x43648c),tuck=1,shoe=(0x6d3f1f,0x2a190d,0x4a2a14),parts='head hands shirtIn vestO jeans belt west'),
 dict(n='Denim Rocker',type='jacket',top=('denim',0x54779c),under=('knit',0x1b1b1d),bot=('denim',0x1f2329),zip=0,st=1.55,shoe=(0x202022,0xe8e6e0,0xf4f4f2),parts='head hands tee jacket jeans sneaker'),
 dict(n='Leather Biker',type='jacket',top=('leather',0x1d1b1b),under=('knit',0x8c8f94),bot=('denim',0x2a2d33),pock=0,st=1.9,shoe=(0x17130f,0x0c0a08,0x222222),parts='head hands tee jacket jeans belt boot'),
 dict(n='Street Hoodie',type='hoodie',top=('knit',0x85888d),bot=('denim',0x4a6888),shoe=(0xb8332a,0xf2f2ee,0xffffff),parts='head hands hoodie jeans sneaker'),
 dict(n='Texas Check',type='shirt',top=('plaid',0xb23a2c,0x231c1c),bot=('denim',0x3b5878),shoe=(0x8a5c32,0x2c1d12,0xc9b48a),parts='head hands shirt jeans boot'),
 dict(n='Bomber Pilot',type='jacket',top=('twill',0x4c5236),under=('knit',0x202020),bot=('twill',0x8a7a56),cargo=1,pock=0,shoe=(0x5a3d24,0x1c1712,0x2a211a),parts='head hands tee jacket cargo boot'),
 dict(n='New York Blazer',type='blazer',top=('twill',0x1f2f52),under=('twill',0xf0eee8),bot=('denim',0x5c7fa6),tuck=1,shoe=(0x7a4b28,0x2c1d12,0x3a281a),parts='head hands shirtIn blazer jeans belt boot'),
 dict(n='California Tee',type='tee',top=('knit',0xe9e6de),bot=('denim',0x55779e),**{'print':0xd9662e},shoe=(0xe9e7e2,0xf6f6f4,0x3a6ea5),parts='head arms tee jeans sneaker')]
def palette(o):
    c=lambda h:hexc(h);t=hexc((o.get('under') if o['type'] in('vestO','blazer','hiviz') else o['top'])[1]);h=o['shoe'];belt=0x3a2414 if o['shoe'][0]!=0x17130f else 0x161311
    if o['type']=='vestO':t=hexc(0x7e2a22)
    if o['type']=='jacket' and o['top'][0]=='leather':t=t*.9
    top=t if o['type']!='kurta' else t;h5=c(belt) if 'belt' in o['parts'] else t*.8
    return [c(h[0]),c(h[1]),c(h[2]),None,top,h5,c(0xc4a052),c(0x14100e),c(0x222222),None,None,c(0x5c4d34),c(0x4a3e2a),c(0x8b3a2b),None,c(0x1c1b18)]
def main():
    m=Body(MALE,0);f=Body(FEM,1);pre={}
    for b in(m,f):
        pos,att,ms=raster(b);att[...,4]=smo(att[...,4],ms,5);C=dil(skin(b,pos,att,ms),ms);C=eye(C,(78,46,22) if b.g==0 else (92,58,26));cv2.imwrite(OUT+'skin%d.jpg'%b.g,C[...,::-1].clip(0,255).astype(np.uint8),[1,90]);sb=skinbump(b,pos,att);pre[b.g]=(pos,att,ms,sb)
    import build;build.pack=None;L=build.parts(m);global QP;QP={k:raster(m,m.QS[k])[0] for k in('jacket','vestO','blazer')};pos,att,ms,sb=pre[0];only=[int(a) for a in sys.argv[1:]] or range(len(OUTFITS))
    for i in only:
        o=OUTFITS[i];C,B,a=outfit(m,pos,att,ms,o);C=dil(C,a>0,6);am=cv2.dilate(a,np.ones((5,5)));am=np.clip((cv2.GaussianBlur(am,(0,0),2.2)-.5)*2.4+.5,0,1);C=dil(C,a>0,14)
        for j,c in enumerate(palette(o)):
            if c is None:continue
            u=.80+.05*(j%4);v=.02+.035*(j//4);sl=np.s_[int(v*S):int((v+.035)*S),int(u*S):int((u+.05)*S)];C[sl]=c;am[sl]=1
        cv2.imwrite(OUT+'fit%d.webp'%i,np.dstack([C[...,::-1],am*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,82]);bu=np.where(am>0,B,sb).astype(np.float32);bu=dil(bu[...,None].astype(np.float32),ms,8)[...,0] if bu.ndim==2 else bu;bu=cv2.resize(bu.astype(np.float32),(512,512),interpolation=cv2.INTER_AREA);cv2.imwrite(OUT+'bump%d.jpg'%i,np.clip(bu*255,0,255).astype(np.uint8),[1,80])
    os.system('ls -la '+OUT+'| head -60')

QP={}
if __name__=='__main__':main()
