from human import *
def parts(b):
    V=b.V;L={};m=b.g==0;hip=max(b.yw-.75 if m else b.yw-.55,b.yc+.62);W=b.yw+.12;cuff=b.lw-.12
    b.QS={}
    def P(name,fn):M=Mesh();fn(M);L[name]=M;b.QS[name]=getattr(b,'Q',V)
    neck=b.neckf
    mn=lambda *a:np.minimum.reduce(a)
    head=np.maximum(-neck+.75,-9);armS=np.where(b.arm>.5,b.s,-9)
    skinP=V;N=b.N
    notin=np.where(b.leg>.5,-9,9)
    P('head',lambda M:M.add(*clip(V,N,np.where(b.arm>.5,-9.,-neck+.15))[:5]))
    P('hands',lambda M:M.add(*clip(V,N,np.where(b.arm>.5,b.s-(cuff-.35),-9.))[:5]))
    P('arms',lambda M:M.add(*clip(V,N,np.where(b.arm>.5,b.s-.95,-9.))[:5]))
    P('eyes',lambda M:(eyes(b,M),lashes(b,M)))
    fold=lambda P,k:(lambda h:(h[0]-.4)*h[1]*k)(folds(P,b))
    def garment(off,it,f,th=.06,fk=.0):
        P_,N_=shell(b,off,it);P_=P_+N_*(fold(P_,fk))[:,None];N_=normals(P_,TR[:,:,0]);b.Q=P_;return clip(P_,N_,f() if callable(f) else f)
    def collar(M,off,it,neckv,h=.34,sp=.26,op=.30):
        # collar: gale ke chaaron taraf mudi hui patti
        c=np.array([0,0,b.J['neck'][2]+.05]);k=48;base=[];a=np.linspace(-np.pi*.5+op,np.pi*1.5-op,k) # samne khula
        P_,N_=shell(b,off,it);sel=(b.arm<.4)&(np.abs(neckv)<.3)&(b.hd<.25);tr=cKDTree(np.c_[np.arctan2(P_[sel][:,2]-c[2],P_[sel][:,0])[:,None]*1.0]);ang=np.arctan2(P_[sel][:,2]-c[2],P_[sel][:,0]);Q=P_[sel];nv=neckv[sel]
        ring=[]
        for t in a:
            t2=-t ;t2=np.arctan2(np.sin(t2),np.cos(t2));d=np.abs(np.angle(np.exp(1j*(ang-t2))));w=np.exp(-(d/.13)**2-(nv/.12)**2)+1e-9;ring.append((Q*w[:,None]).sum(0)/w.sum())
        ring=np.array(ring);rd=ring-c;rd[:,1]=0;rl=np.linalg.norm(rd,axis=1);tr_=np.minimum(rl,.70 if m else .60);ring=c*[1,0,1]+rd*(tr_/rl)[:,None]+np.c_[0*rl,ring[:,1]+(rl-tr_)*.55,0*rl];ring[1:-1]=(ring[:-2]+ring[1:-1]*2+ring[2:])/4;out=ring-c;out[:,1]=0;out/=np.linalg.norm(out,axis=1,keepdims=True);up=np.array([0,1,0.]);fr=np.clip(out[:,2],0,1)[:,None]
        R=[ring-out*.02-up*.05,ring+up*h*.55-out*.0,ring+up*h*(1-.25*fr)-out*.03,ring+up*h*(1.03-.25*fr)+out*.03,ring+up*h*.72+out*(.10+sp*.3),ring+up*(h*.12-.10*fr)+out*(.12+sp*.62*(.55+.6*fr)),ring+up*(h*.10-.12*fr)+out*(.09+sp*.55*(.55+.6*fr))]
        P2,N2,_,Wt,T=loft(R,4,one('neck')*.45+one('chest')*.55,closed=False,caps=(0,0));M.add(P2,N2,pal(len(P2),4),Wt,T);M.add(P2,-N2,pal(len(P2),4),Wt,T[:,::-1],np.full(len(P2),.6))
    slee=lambda e:np.where(b.arm>.5,e-b.s,9);nl=lambda y:b.yn-b.Q[:,1]-.32*(b.Q[:,2]-.1)-y
    ot=lambda o:o+(.19-o)*ss(b.yw+.5,b.yw-.35,V[:,1])*(b.arm<.5)
    body=lambda y0,e,ny:mn(np.where(b.arm>.5,9,b.Q[:,1]-y0),slee(e),nl(ny))
    P('tee',lambda M:hem(M,garment(ot(.08),6,lambda:body(hip,b.la*.52,.02),.05,.05)))
    P('shirt',lambda M:(hem(M,garment(ot(.095),7,lambda:body(hip-.05,cuff,-.30),.05,.06)),collar(M,.10,7,neck+.10)))
    P('shirtIn',lambda M:(hem(M,garment(.07,7,lambda:body(W-.15,cuff,-.30),.05,.05)),collar(M,.08,7,neck+.10)))
    hole=lambda e:e-((np.abs(b.Q[:,0])-b.J['uarmL'][0])*.95+(b.Q[:,1]-b.J['uarmL'][1])*.30)
    fr=lambda w0,w1:np.where((b.Q[:,2]>.1)&(b.arm<.4),np.abs(b.Q[:,0])-np.interp(b.Q[:,1],[hip-.3,b.yw+1.2,b.yn-1.2,b.yn-.1],[w1,w0+.02,w0+.1,w0+.28]),9)
    P('jacket',lambda M:(hem(M,garment(ot(.18),9,lambda:mn(body(hip+.05,cuff+.05,-.06),fr(.20,.34)),.08,.02),.09),collar(M,.18,9,neck-.0,.36,.30,.95)))
    P('blazer',lambda M:hem(M,garment(ot(.19),9,lambda:mn(body(hip-.55,cuff-.02,.10),np.where((b.Q[:,2]>.1)&(b.arm<.4),np.abs(b.Q[:,0])-np.interp(b.Q[:,1],[hip-.6,hip+.4,b.yw+.7,b.yn-.3],[.45,.10,.02,.62]),9)),.07,.05),.08))
    P('vestO',lambda M:hem(M,garment(.16,8,lambda:mn(body(b.yw-.05,9,.0),hole(-.02),fr(.28,.42)),.07,.03),.07))
    P('hiviz',lambda M:hem(M,garment(ot(.17),8,lambda:mn(body(hip+.1,9,.05),hole(-.02)),.05,.03),.05))
    def hoodie(M):
        hem(M,garment(ot(.21),10,lambda:body(hip+.02,cuff+.05,.0),.09,.10),.08);c=np.array([0,b.yn-.05,b.J['neck'][2]]);o=[]
        for q in np.linspace(0,6.283,13):
            o.append([[ (.86+.20*np.cos(q)+.12*max(0,-np.sin(a)))*np.cos(a)*(1.0),c[1]+.28+.30*np.sin(q)+.10*-np.sin(a)-.30*max(0,np.sin(a)),c[2]+(.66+.20*np.cos(q)+.62*max(0,-np.sin(a)))*np.sin(a)] for a in np.linspace(0,6.283,36,endpoint=False)])
        P2,N2,U,Wt,T=loft(o,4,one('chest')*.8+one('neck')*.2,caps=(0,0));M.add(P2,N2,U,Wt,T,np.clip(.55+.45*((N2*np.array([0,.6,0])).sum(1)+.5),.5,1))
        for s in(-1,1):M.add(*tube([[s*.22,c[1]+.02,c[2]+.95],[s*.24,c[1]-.5,c[2]+1.18],[s*.25,c[1]-1.0,c[2]+1.30]],.025,5,one('chest'),6))
    P('hoodie',hoodie)
    def kurta(M):
        yb=b.yw-.35;g=garment(ot(.12),8,lambda:body(yb,cuff,-.12),.05,.05);p,n,uv,w,T,cut=g;lo=p[cut[:,0],1]<yb+.1;hem(M,(p,n,uv,w,T,cut[~lo]));k=64;c=p[np.unique(cut[lo])];z0=c[:,2].mean();ang=np.arctan2(c[:,2]-z0,c[:,0]);o=[];rows=16
        for r in range(rows+1):
            q=r/rows;y=yb+.03-q*(yb-b.yk+.35)
            R=[]
            for j in range(k):
                a=j/k*6.2832;d=np.abs(np.angle(np.exp(1j*(ang-a))));ww=np.exp(-(d/.1)**2)+1e-9;bp=(c*ww[:,None]).sum(0)/ww.sum();rad=np.array([bp[0],0,bp[2]-z0]);l=np.linalg.norm(rad);rad/=l;rr=l+.004+.21*q**.7+.24*q+.07*np.sin(a*9+1.3*np.sin(a*2))*q;R.append([rad[0]*rr,y,z0+rad[2]*rr])
            o.append(R)
        P2,N2,_,_,T2=loft(o,5,one('pelvis'),caps=(0,0));wt=np.zeros((len(P2),len(BONES)));q=np.clip((yb-P2[:,1])/2.6,0,1);l=ss(-.7,.7,P2[:,0]);wt[:,BONES.index('pelvis')]=1-.88*q;wt[:,BONES.index('thighL')]=.88*q*l;wt[:,BONES.index('thighR')]=.88*q*(1-l);cw=w[np.unique(cut[lo])][cKDTree(c).query(P2)[1]];kk=np.clip(1-(yb-P2[:,1])/1.1,0,1)[:,None];wt=wt*(1-kk)+cw*kk;A=np.arctan2(P2[:,2]-z0,P2[:,0])
        M.add(P2,N2,pal(len(P2),4),wt,T2,.94+.06*np.sin(A*9+1.3*np.sin(A*2)+.5));M.add(P2,-N2,pal(len(P2),4),wt,T2[:,::-1],np.full(len(P2),.5))
        c=np.array([0,0,b.J['neck'][2]+.05]);collar(M,.12,8,neck+.12,.28,-.25,.22)
        P3=np.array(o[-1]);tp=list(tube(np.vstack([P3,P3[:1]]),.045,5,one('pelvis'),6));tp[3]=wt[cKDTree(P2).query(tp[0])[1]];M.add(*tp)
    P('kurta',kurta)
    ank=b.ya+.05;tro=lambda y1,e:np.where((b.arm>.3),-9,mn(y1-V[:,1],V[:,1]-e))
    lg=lambda a,c:np.interp(V[:,1],[b.ya,b.yk-1.2,b.yk,b.yc,b.yw],[c,c*.7,a*.9,a,a*.7])
    def belt(M,col=5):
        P_,N_=shell(b,.13,7);f=mn(np.where(b.arm>.3,-9,9),V[:,1]-(W-.36),W-.02-V[:,1]);p,n,uv,w,T,cut=clip(P_,N_,f);M.add(p,n,pal(len(p),5),w,T);z=p[np.abs(p[:,0])<.2][:,2].max();y=W-.19;M.add(*loft([[[s*.30*np.sign(np.cos(a))*abs(np.cos(a))**.5,y+.19*np.sign(np.sin(a))*abs(np.sin(a))**.5,z+d] for a in np.linspace(0,6.283,16,endpoint=False)] for s,d in((1,-.05),(1,.05),(.85,.07),(.2,.08))],6,one('pelvis')*.6+one('spine')*.4,caps=(0,1)))
    P('jeans',lambda M:(hem(M,garment(lg(.08,.17),4,tro(W,ank),.05,.10))))
    P('pyjama',lambda M:hem(M,garment(lg(.07,.10),5,np.minimum(tro(W,ank),b.yk+.45-V[:,1]),.05,.10)))
    P('belt',belt)
    def cargo(M):
        hem(M,garment(lg(.13,.22),6,tro(W,ank+.1),.05,.16));return
        for s in 'LR':
            sg=1 if s=='L' else -1;A,K=b.J['thigh'+s],b.J['shin'+s];c=A+(K-A)*.62;P_=shell(b,lg(.15,.26),7)[0];q=P_[(np.abs(P_[:,1]-c[1])<.25)&(P_[:,0]*sg>.2)&(b.leg>.5)];xm=np.abs(q[:,0]).max();o=[]
            for d,sc in((-.10,1),(.09,1),(.12,.93),(.12,.1)):o.append([[sg*(xm+d-.12*abs(np.sin(a))**3*0-.16*(np.abs(np.cos(a)))**4),c[1]+.62*sc*np.sign(np.sin(a))*abs(np.sin(a))**.35,c[2]+.03+.44*sc*np.sign(np.cos(a))*abs(np.cos(a))**.35] for a in np.linspace(0,6.283,24,endpoint=False)])
            P2,N2,U,Wt,T=loft(o,2,one('thigh'+s),caps=(0,1));N2=np.where((N2*[sg,0,0]).sum(1,keepdims=True)<-.2,-N2,N2);M.add(P2,N2,pal(len(P2),7+1),Wt,T);M.add(P2,N2,pal(len(P2),8),Wt,T[:,::-1])
    P('cargo',cargo)
    P('boot',lambda M:shoe(b,'boot',M));P('sneaker',lambda M:shoe(b,'sneaker',M));P('west',lambda M:shoe(b,'west',M))
    def carrier(M):
        P_,N_=shell(b,.30,12);b.Q=P_;f=mn(np.where(b.arm>.8,-9,9),hole(-.30),b.yn-.75-P_[:,1],P_[:,1]-(b.yw+.55));hem(M,(lambda g:(g[0],g[1],pal(len(g[0]),9),g[3],g[4],g[5]))(clip(P_,N_,f)),.12)
        z=P_[(np.abs(P_[:,0])<.8)&(np.abs(P_[:,1]-b.yw-1.3)<.5)&(b.arm<.3)][:,2].max()
        rb=lambda cx,cy,cz,hx,hy,hz,u,w:M.add(*loft([[[cx+sx*hx*np.sign(np.cos(a))*abs(np.cos(a))**.4,cy+sx*hy*np.sign(np.sin(a))*abs(np.sin(a))**.4,cz+d*hz] for a in np.linspace(0,6.283,16,endpoint=False)] for sx,d in((.9,-1),(1,-.8),(1,.75),(.9,1))],u,w))
        for i in(-1,0,1):rb(i*.52,b.yw+1.15,z+.12,.23,.42,.14,10,one('chest')*.6+one('spine')*.4)
        rb(.0,b.yn-1.75,z+.02,.62,.42,.07,10,one('chest'))
        for s in(-1,1):M.add(*tube([[s*.72,b.yn-1.1,z-.25],[s*.80,b.yn-.42,.75],[s*.82,b.yn-.12,.05],[s*.80,b.yn-.55,-.75],[s*.72,b.yn-1.2,-.95]],.15,9,one('chest'),8))
    P('carrier',carrier)
    def bag(M):
        c=one('chest');zb=shell(b,.25,8)[0];zb=zb[(np.abs(zb[:,0])<.5)&(b.arm<.3)&(np.abs(zb[:,1]-(b.yn-2))<1)][:,2].min();y=b.yn-1.9
        rb=lambda cx,cy,cz,hx,hy,hz,u:M.add(*loft([[[cx+s*hx*np.sign(np.cos(a))*abs(np.cos(a))**.5,cy+s*hy*np.sign(np.sin(a))*abs(np.sin(a))**.5,cz-d*hz] for a in np.linspace(6.283,0,24,endpoint=False)] for s,d in((.92,-1),(1,-.7),(1,.4),(.9,.85),(.5,1.02))],u,c))
        rb(0,y,zb-.55,1.15,1.6,.62,11);rb(0,y-.55,zb-1.2,.82,.75,.28,12)
        for s in(-1,1):rb(s*1.2,y-.6,zb-.5,.22,.65,.36,12);M.add(*tube([[s*.75,y+1.4,zb-.1],[s*.78,b.yn+.02,-.1],[s*.80,b.yn-.6,.95],[s*.95,b.yn-1.8,1.15],[s*1.25,b.yn-2.8,.3],[s*.95,b.yn-3.1,zb]],.10,12,c,6))
        M.add(*tube([[-1.0,y+1.75,zb-.55],[1.0,y+1.75,zb-.55]],.30,13,c,12))
    P('bag',bag)
    def helmet(M):
        e=b.eye;hd=V[(b.hd>.6)&(V[:,1]>e[1]+.2)];rx=np.abs(hd[:,0]).max()+.18;rz=(hd[:,2].max()-hd[:,2].min())/2+.20;cz=(hd[:,2].max()+hd[:,2].min())/2-.05;top=hd[:,1].max()+.22;w=one('head');o=[];k=36;y0=e[1]+.42
        for t in np.linspace(-.42,1.55,12):
            a=np.linspace(0,6.283,k,endpoint=False);r=np.cos(max(t,0))**.62 if t<1.54 else .03;Y=y0+(top-y0)*np.sin(max(t,0)) if t>0 else y0+t*(1.55*np.clip(-np.sin(a)*1.1+.55,0,1));o.append(np.c_[rx*r*np.cos(a),Y+0*a,cz+rz*r*np.sin(a)])
        P2,N2,U,Wt,T=loft(o,14,w,caps=(0,1));M.add(P2,N2,U,Wt,T);M.add(P2-N2*.08,-N2,U,Wt,T[:,::-1],np.full(len(P2),.3))
        for s in(-1,1):M.add(*loft([ell(0,0,0,.22,.13,12)[:,[1,0,2]]*[1,1,1]+[s*(rx+d),y0+.12,cz-.05] for d in((-.03),(.05))],15,w));M.add(*tube([[s*(rx-.05),y0-.4,cz+.2],[s*.72,e[1]-.75,cz+.75],[s*.25,b.J['head'][1]-.28+.0,e[2]-.05],[0,b.J['head'][1]-.32,e[2]+.0]],.035,15,w,6))
        M.add(*loft([[[x*.18,y0+.35+y*.14,cz+rz*.985+d-.03] for x,y in((-1,-1),(1,-1),(1,1),(-1,1))] for d in(0,.12)],15,w))
    P('helmet',helmet)
    for st in(('short','quiff') if m else('long','pony')):P('h_'+st,lambda M,st=st:cards(b,st,M))
    P('h_under',lambda M:cards(b,'under',M))
    for i in(1,2,3,4,5,6,7,8):P('hat%d'%i,lambda M,i=i:hat(b,i,M))
    return L
LOD={'head':700,'hands':220,'arms':300,'eyes':60,'carrier':260,'bag':200,'helmet':160,'boot':240,'sneaker':240,'west':240,'jeans':520,'pyjama':260,'cargo':600,'kurta':620}
def handf(b,s):
    w=b.J['hand'+s];J=lambda k:joint(b.V,k);d=J('finger3-1.%s____head'%s)-w;d/=np.linalg.norm(d);a=J('finger2-1.%s____head'%s)-J('finger5-1.%s____head'%s);n=np.cross(d,a);n/=np.linalg.norm(n);t=J('finger3-3.%s____tail'%s)-J('finger3-1.%s____head'%s);n=n*np.sign(n@(t-d*(t@d)));return d,n
if __name__=='__main__':
    J={};pv={}
    for g,m in((0,MALE),(1,FEM)):
        b=Body(m,g);L=parts(b);o={}
        for k,M in L.items():
            a,n0,raw=pack(M,b,0);l=LOD.get(k,220 if k.startswith('h') else 560);c=None if k.startswith('h_') else pack(M,b,l)[0];o[k]=[a,c];pv[(g,k)]=raw;print(g,k,n0)
        y0=b.ymin-.02;J=dict(bones=BONES,joints={k:[round(float(x)*.1,4) for x in(v-[0,y0,0])] for k,v in b.J.items()},hand={s:[[round(float(x),4) for x in q] for q in handf(b,s)] for s in 'LR'},eye=[round(float(x)*.1,4) for x in(b.eye-[0,y0,0])],parts=o)
        open(OUT+'body%d.js'%g,'w').write('(window.SS_BODY=window.SS_BODY||{})[%d]=%s;'%(g,json.dumps(J,separators=(',',':'))));print(os.path.getsize(OUT+'body%d.js'%g)//1024,'KB')
    import pickle;pickle.dump(pv,open('/tmp/pv.pkl','wb'))
