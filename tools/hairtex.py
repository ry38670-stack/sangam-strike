import numpy as np,cv2
r=np.random.default_rng(3);W,H=512,256;im=np.zeros((H*2,W*2,4),np.float32);im[...,:3]=150
for c in range(4):
    for i in range(150):
        x0=c*256+18+r.random()*220;d=(r.random()-.5)*46;e=.45+.55*r.random()**.6;v=95+r.random()*150;w=1+int(r.random()*3);pts=[]
        for t in np.linspace(0,1,14):q=t*e;m=c*256+128;pts.append([x0+(m-x0)*(.45*q*q)+d*q*q*.6,q*(H*2-2)])
        cv2.polylines(im,[np.int32(np.array(pts)*8)],False,(v,v,v,255),w,cv2.LINE_AA,3)
im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA);cv2.imwrite('/home/claude/game/public/chars/hair.png',im.clip(0,255).astype(np.uint8))
