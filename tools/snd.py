# asli recordings (sab CC0) se chhota sound pack banata hai: public/snd.js. Srot: SOUNDS.md
import subprocess,numpy as np,base64,json,sys
SR=44100;D='/tmp/snd/'
def rd(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',D+f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).astype(np.float64)
def band(x,lo,hi=20000):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);g=1/np.sqrt(1+(lo/np.maximum(f,1))**6)/np.sqrt(1+(f/hi)**6);return np.fft.irfft(X*g,len(x))
def fade(x,a=.001,b=.05):
    n=int(a*SR);m=int(b*SR);x=x.copy()
    if n:x[:n]*=np.linspace(0,1,n)
    x[-m:]*=np.linspace(1,0,m)**2;return x
def cut(x,t,d,pre=.002):
    i=max(0,int((t-pre)*SR));y=x[i:i+int(d*SR)];return np.pad(y,(0,int(d*SR)-len(y)))
def onset(x,th=.35): return np.argmax(np.abs(x)>np.abs(x).max()*th)/SR
def norm(x,p=.95): return x/np.abs(x).max()*p
OUT={};KB={}
def put(k,x,br=72,sr=32000):
    raw=x.astype(np.float32).tobytes();m=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar',str(sr),'-c:a','libmp3lame','-b:a',f'{br}k','-f','mp3','-'],input=raw,capture_output=True).stdout
    OUT[k]=base64.b64encode(m).decode();KB[k]=len(m)//1024
def shot(k,near,mid,d,tail=.8,low=30):
    a=rd(near);b=rd(mid);a=band(norm(a,1),low);b=band(norm(b,1),40);x=cut(a,onset(a),d)+tail*cut(b,onset(b)+.004,d)*np.linspace(.35,1,int(d*SR)).clip(0,1)
    x=np.tanh(norm(x,1)*2.6)/np.tanh(2.6);t=np.arange(len(x))/SR;x*=np.exp(-np.maximum(0,t-.12)*1.6/d);put(k,norm(fade(x,.0005,d*.35)))
G='gun/%sP.wav'
for k,n,m,d in [('ar','D_32','D_24',1.35),('ak','C_28','C_31',1.45),('smg','G_31','G_20',1.0),('smg2','P_30','X_31',1.0),('pis','A_42','A_34',1.1),('rev','V_27','V_22',1.35),('blk','T_27','T_17',1.2),('dmr','U_14','U_19',1.6),('sr','W_29','W_24',2.1),('sr2','M_21','M_26',2.0),('lev','I_22','I_17',1.7),('sg','K_22','K_17',1.7),('sg2','O_21','O_17',1.6),('db','H_21','H_16',1.8)]: shot(k,G%n,G%m,d)
x=rd('ex/T_15.wav');put('sup',norm(fade(cut(band(x,60),onset(x),.45),.0005,.2)),64)
for k,f in [('far1','ex/C_17.wav'),('far2','ex/D_25.wav'),('far3','ex/B_21.wav')]:
    x=band(rd(f),40);y=np.tanh(norm(cut(x,onset(x),2.0),1)*5);put(k,norm(fade(y,.001,1.0)),48,24000)
# reload
def seq(parts,d):
    o=np.zeros(int(d*SR))
    for x,t,g in parts:
        i=int(t*SR);n=min(len(x),len(o)-i);o[i:i+n]+=norm(x[:n],g)
    return norm(np.tanh(o*1.3),.9)
def seg(f,d,th=.25,skip=0):
    x=band(rd('ex/'+f),120);x=x[int(skip*SR):];return fade(cut(x,onset(x,th),d,.02),.004,.08)
put('rl',seq([(seg('D_5.wav',.6),.05,.8),(seg('D_4.wav',.5),1.0,.9),(seg('D_14.wav',.5),1.7,.95)],2.25),64)
put('rlp',seq([(seg('A_5.wav',.45),.05,.7),(seg('A_4.wav',.3),.75,.9),(seg('A_26.wav',.4),1.15,.95)],1.6),64)
put('rls',seq([(seg('K_3.wav',.4),.05,.8),(seg('K_3.wav',.4,.25,2.2),.6,.8),(seg('K_3.wav',.4,.25,4.5),1.15,.8),(seg('O_6.wav',.6),1.7,1)],2.35),64)
put('bolt',seq([(seg('B_10.wav',1.0,.2),0,.9)],1.0),64);put('pump',seq([(seg('O_6.wav',.6),0,.9)],.6),64);put('lever',seq([(seg('L_11.wav',.75),0,.9)],.75),64)
put('dry',norm(seg('B_9.wav',.12)),64)
# kadam: asli chaal me se saaf-saaf alag kadam
def steps(f,n,d,lo,hi=16000,gap=.36):
    x=band(rd(f),lo,hi);w=int(.02*SR);e=np.convolve(np.abs(x),np.ones(w)/w,'same');r=[]
    while len(r)<n and e.max()>0:
        i=int(e.argmax());a=max(0,i-int(.035*SR));y=x[a:a+int(d*SR)]
        e[max(0,i-int(gap*SR)):i+int(gap*SR)]=0
        if len(y)==int(d*SR): r.append(fade(y,.006,d*.5))
    return r
def lay(k,L):
    for i,x in enumerate(L): put(k+str(i),norm(np.tanh(norm(x,1)*1.5),.9),56)
kn=lambda s,i,d:np.pad(rd(f'kn/{s}{i}.ogg'),(0,SR))[:int(d*SR)]
g=steps('esc/4-218304-A-25.wav',3,.34,140)+steps('esc/4-218304-B-25.wav',3,.34,140);lay('g',[norm(x,1)+.55*norm(fade(kn('grass',i%5,.34),.001,.1),1) for i,x in enumerate(g)])
h=steps('esc/5-244310-A-25.wav',3,.26,110)+steps('esc/3-94343-A-25.wav',3,.26,130);lay('h',[norm(x,1)+.7*norm(fade(kn('concrete',i%5,.26),.001,.1),1) for i,x in enumerate(h)])
s=steps('esc/3-94344-A-25.wav',4,.34,120);lay('s',[.6*norm(x,1)+norm(fade(kn('snow',i,.34),.001,.1),1) for i,x in enumerate(s)])
w=steps('esc/3-94342-A-25.wav',2,.4,150);lay('w',[.5*norm(fade(x),1)+norm(cut(rd(f'kn/splash0{i+1}.ogg'),0,.4),1) for i,x in enumerate(w)])
for i in (1,2): put('sp%d'%i,norm(fade(rd(f'kn/splash0{i}.ogg'),.001,.1)),56)
# lagataar: 4 second ka bina jod ka chakkar (peeche-aage dono taraf thoda dohraya, taaki mp3 ka khaali hissa na sunayi de)
def loop(k,f,lo,L=3.8,t0=0.0,hi=9000,drive=1.4,br=64):
    x=band(norm(rd(f),1),lo,hi);x=x[int(t0*SR):];n=int(L*SR);c=min(int(.9*SR),len(x)-n);y=x[:n].copy();r=np.linspace(0,1,c);y[:c]=x[:c]*np.sqrt(r)+x[n:n+c]*np.sqrt(1-r)
    e=np.sqrt(np.convolve(np.r_[y,y,y]**2,np.ones(SR//2)/(SR//2),'same')[n:2*n]);y=y/np.maximum(e,e.max()*.2);y=np.tanh(y/np.abs(y).max()*drive*1.6);m=int(.4*SR);put(k,norm(np.r_[y[-m:],y,y[:m]],.9),br)
loop('plane','esc/3-193767-A-47.wav',38,3.8,0,7000,1.5,80);loop('car','esc/4-186940-A-44.wav',35);loop('bike','esc/3-119455-A-44.wav',45);loop('diesel','esc/5-243773-A-44.wav',40);loop('wind','esc/5-117773-A-16.wav',70,3.8,0,5000);loop('water','kn/water.ogg',80,2.4)
x=band(rd('esc/5-238492-A-23.wav'),180);put('breath',norm(fade(cut(x,.12,2.3),.1,.4)),48,24000)
x=rd('esc/2-144031-A-34.wav');y=rd('esc/4-204202-A-29.wav');z=rd('esc/3-133977-A-29.wav');put('can',norm(fade(cut(x,.25,1.0),.002,.3)),64);put('sip',norm(np.r_[norm(fade(cut(band(y,120),.43,.9,.05),.01,.2),1),.9*norm(fade(cut(band(z,90),.03,.3),.005,.1),1)]),56)
open('/home/claude/game/public/snd.js','w').write('window.SS_SND='+json.dumps(OUT,separators=(',',':'))+';\n');print(KB,sum(KB.values()),'KB')
