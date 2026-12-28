# Game ko online karna (Google login aur permanent rank ke saath)

Chaar free account chahiye: GitHub, Neon, Render aur Google Cloud. Ye kaam computer se karo, phone se folder upload karna mushkil hai. Websites ke button ke naam thode alag ho sakte hain.

## 1. Code GitHub par daalo
1. github.com par naya **private** repository banao, naam `sangam-strike`.
2. "uploading an existing file" dabao. Zip kholo aur `sangam-strike` folder ke **andar ki** saari files aur folders kheenchkar daalo.
3. "Commit changes" dabao. `server.js` repository me sabse upar dikhna chahiye.

## 2. Database banao (isi me rank save hogi)
1. neon.com par login karke naya project banao. Region Singapore ya Mumbai chuno.
2. "Connect" dabakar connection string copy karo. Wo `postgresql://` se shuru hoti hai.
3. Ise password ki tarah sambhalo. Kisi ko mat bhejo, chat me bhi nahi.

## 3. Server chalao
1. render.com par GitHub se login karo, phir New > Blueprint, aur apni repository chuno.
2. `DATABASE_URL` me Neon wali string daalo. `GOOGLE_CLIENT_ID` me abhi `baad-me` likh do.
3. Deploy hone par link milega, jaise `https://sangam-strike.onrender.com`.

## 4. Google login chalu karo
1. console.cloud.google.com par naya project banao.
2. "Google Auth Platform" (OAuth consent screen) me app ka naam aur apna email bharo. Audience "External" rakho.
3. Clients > Create client > **Web application**.
4. "Authorized JavaScript origins" me Render wala link daalo, aakhir me `/` ke bina. Computer par test ke liye `http://localhost` aur `http://localhost:3000` bhi jodo.
5. Client ID copy karo (`...apps.googleusercontent.com`). Client **secret** ki zaroorat nahi hai.
6. Render > Environment me `GOOGLE_CLIENT_ID` me ye daalo aur save karo.
7. Google Auth Platform > Audience me app ko "Publish" karo, taaki sabhi log login kar sakein.

## 5. Check karo
Link phone ke Chrome me kholo, Google se login karo, ek match khelo, phir doosre phone par usi Gmail se login karo. Wahi rank dikhni chahiye.

## 6. Dosto ke saath khelna
1. Lobby me Squad (4 log) ya Duo (2 log) ya TDM 4v4 (dost ek hi team me) chuno.
2. "Dosto ko bulao" dabao aur link bhejo. Link me code aur mode dono hote hain.
3. Sab login karke lagbhag ek saath "Khelo" dabao. Match 40 second ruk kar shuru hota hai.
4. Duo me teesra dost usi match me aayega, par doosri team me.

## Dhyan rakhne wali baatein
- Render ka free server 15 minute khaali rehne par so jaata hai. Pehle khiladi ko lagbhag 1 minute rukna padta hai. Accounts aur rank Neon me rehte hain, wo nahi mitte.
- Render ke free Postgres ko mat use karo, wo 30 din me khatam ho jaata hai.
- Free server chhota hota hai. Zyada log aane lagein ya game atke to paid plan lo.
- Google login WhatsApp ya Instagram ke andar wale browser me ruk sakta hai. Link Chrome ya Safari me kholo.
- Alag mobile networks par voice na jude to TURN server lagta hai (README dekho).
