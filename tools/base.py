# CC0 MakeHuman base body ko game ke liye tayaar karta hai (body, joints, weights).
import numpy as np, json, functools
D='/home/claude/assets/mh/makehuman/data/'
@functools.lru_cache(None)
def obj():
    V=[];T=[];F=[];g='';
    for l in open(D+'3dobjs/base.obj'):
        a=l.split()
        if not a:continue
        if a[0]=='v':V.append([float(x) for x in a[1:4]])
        elif a[0]=='vt':T.append([float(x) for x in a[1:3]])
        elif a[0]=='g':g=a[1]
        elif a[0]=='f':
            q=[tuple(int(k)-1 for k in x.split('/')[:2]) for x in a[1:]];F.append((g,q))
    return np.array(V),np.array(T),F
@functools.lru_cache(None)
def tgt(n):
    I=[];X=[]
    for l in open(D+'targets/'+n+'.target'):
        a=l.split()
        if len(a)==4 and a[0][0]!='#':I.append(int(a[0]));X.append([float(x) for x in a[1:]])
    return np.array(I,int),np.array(X).reshape(-1,3)
def shape(mix):
    V=obj()[0].copy()
    for n,w in mix.items():
        i,x=tgt(n);np.add.at(V,i,x*w)
    return V
def sym(d):
    o={}
    for k,v in d.items():
        if k.startswith('eyes/l-') or k.startswith('cheek/l-') or k.startswith('ears/l-'):o[k]=v;o[k.replace('/l-','/r-')]=v
        else:o[k]=v
    return o
M='macrodetails/'
MALE=sym({M+'caucasian-male-young':.62,M+'asian-male-young':.16,M+'african-male-young':.22,M+'universal-male-young-averagemuscle-averageweight':.7,M+'universal-male-young-maxmuscle-averageweight':.3,'chin/chin-width-incr':.25,'chin/chin-prominent-incr':.25})
FEM=sym({M+'caucasian-female-young':.62,M+'asian-female-young':.26,M+'african-female-young':.12,M+'universal-female-young-averagemuscle-averageweight':1.,'mouth/mouth-lowerlip-volume-incr':.35,'mouth/mouth-upperlip-volume-incr':.35,'nose/nose-scale-horiz-decr':.35,'head/head-oval':.5,'chin/chin-width-decr':.3})
RIG=json.load(open(D+'rigs/default.mhskel'));WT=json.load(open(D+'rigs/default_weights.mhw'))['weights']
BONES=['pelvis','spine','chest','neck','head','clavL','clavR','uarmL','uarmR','farmL','farmR','handL','handR','thighL','thighR','shinL','shinR','footL','footR']
def grp(b):
    s=b[-1] if b[-2:] in('.L','.R') else ''
    n=b.split('.')[0]
    if n in('root','pelvis','special01'):return 'pelvis'
    if n in('spine05','spine04'):return 'spine'
    if n in('spine03','spine02','spine01','breast'):return 'chest'
    if n in('clavicle','shoulder01'):return 'clav'+s
    if n.startswith('upperarm'):return 'uarm'+s
    if n.startswith('lowerarm'):return 'farm'+s
    if n.startswith(('wrist','metacarpal','finger')):return 'hand'+s
    if n.startswith('upperleg'):return 'thigh'+s
    if n.startswith('lowerleg'):return 'shin'+s
    if n.startswith(('foot','toe')):return 'foot'+s
    if n.startswith('neck'):return 'neck'
    return 'head'
def joint(V,k):return V[RIG['joints'][k]].mean(0)
def weights(n):
    W=np.zeros((n,len(BONES)))
    for b,l in WT.items():
        k=BONES.index(grp(b))
        for i,w in l:W[i,k]+=w
    s=W.sum(1,keepdims=True);W/=np.where(s>0,s,1);return W
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def curl(V,ang=.8):
    # ungliyan halki mudi hui, gun pakadne ke liye
    V=V.copy();J={b:(joint(V,RIG['bones'][b]['head']),joint(V,RIG['bones'][b]['tail'])) for b in RIG['bones']}
    for s in 'LR':
        wr=J['wrist.'+s][0];mid=J['finger3-1.'+s][0];idx=J['finger2-1.'+s][0];pk=J['finger5-1.'+s][0]
        ax=pk-idx if s=='R' else pk-idx;ax=ax/np.linalg.norm(ax)
        for f in range(1,6):
            Rm=np.eye(3);t=np.zeros(3)
            for k in range(1,4):
                b=f'finger{f}-{k}.{s}'
                if b not in WT:continue
                a=ang*(.5 if f==1 else 1.0)*(1 if k>1 else .8)
                axis=ax if f>1 else np.cross(J[f'finger1-3.{s}'][1]-J[f'finger1-1.{s}'][0],mid-wr)
                sg=1
                R=rot(axis,sg*a*CURL[s]);h=Rm@J[b][0]+t;Rm2=R@Rm;t2=h-Rm2@J[b][0];Rm,t=Rm2,t2
                for i,w in WT[b]:
                    V[i]=V[i]+w*((Rm@BV[i]+t)-BV[i])
    return V
CURL={'L':1,'R':-1};BV=None
def body(mix):
    global BV
    V=shape(mix);BV=V.copy();V=curl(V);BV=None
    return V
def tris(groups):
    V,T,F=obj();o=[]
    for g,q in F:
        if g in groups or any(g.startswith(x[:-1]) for x in groups if x.endswith('*')):
            for i in range(1,len(q)-1):o.append((q[0],q[i],q[i+1]))
    return np.array(o) # n,3,2 (v,vt)
if __name__=='__main__':
    for n,m in(('m',MALE),('f',FEM)):
        V=body(m);b=V[np.unique(tris(['body'])[:,:,0])];print(n,b.min(0),b.max(0))
        for j in['upperarm01.L____head','lowerarm01.L____head','wrist.L____head','upperleg01.L____head','lowerleg01.L____head','foot.L____head','neck01____head','head____head','spine05____head','eye.L____head']:print(j,joint(V,j).round(2))
    T=tris(['body']);uv=obj()[1][T[:,:,1]];import cv2;im=np.full((900,900,3),255,np.uint8)
    for t in uv:cv2.polylines(im,[np.int32(np.c_[t[:,0]*900,(1-t[:,1])*900])],True,(90,60,20),1)
    cv2.imwrite('/tmp/uv.png',im)
