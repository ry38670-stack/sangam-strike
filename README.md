# Sangam Strike

Prayagraj se prerit map par original 3D battle royale. Browser me chalta hai: Android, iPhone aur computer.

## Mode
- **Squad / Duo / Solo:** plane se utro, loot karo, aakhri tak bacho (25 khiladi).
- **TDM 4v4:** Naini Malgodam maidan, apni 2 gun aur scope chuno, marne par 4 second me wapas, pehle 40 kills wali team jeeti. TDM se rank nahi badalti.

## Apne computer par chalana
1. Node.js 22.13 ya naya install karo (nodejs.org).
2. Is folder me terminal kholo: `npm install`, phir `npm start`
3. Browser me `http://localhost:3000` kholo.
4. Same Wi-Fi wale phone par `http://<computer ka IP>:3000` kholo. Is tarah mic nahi chalega, kyunki browser mic sirf HTTPS par deta hai.

## Internet par dosto ke saath, Google login aur rank
Poore steps **HOSTING.md** me hain. Bina Google ID ke bhi game chalta hai, tab login naam aur password se hota hai.

## Settings (environment variables)
| Naam | Default | Matlab |
|---|---|---|
| MAX_PLAYERS | 25 | Ek match me kul khiladi (50 karne ke liye 50) |
| MAX_HUMANS | 15 | Unme se kitne asli ho sakte hain, baaki bots |
| WAIT | 25 | Match shuru hone se pehle kitne second ruke |
| PORT | 3000 | Port |
| GOOGLE_CLIENT_ID | khaali | Google login ke liye Client ID |
| DATABASE_URL | khaali | Postgres link. Ye ho to accounts aur rank isi me save hote hain |
| DB_PATH | data/game.db | DATABASE_URL na ho to is file me save |
| GRACE | 30000 | Network tootne par itne millisecond tak khiladi match me rukta hai |
| TRUST_PROXY | khaali | Reverse proxy ke peeche ho to 1 |

## Voice chat
Team ke beech seedha WebRTC se jaati hai. Kuch mobile networks par iske liye TURN server chahiye. Uski details `public/config.js` me daalo:
`window.SS_CONFIG={online:true,ice:[{urls:'turn:...',username:'...',credential:'...'}]};`

## Files
- `public/world.js` map, `public/sim.js` match ke niyam, guns, bots, zone
- `public/human.js` aur `public/chars/` realistic khiladi, kapde, baal, skin
- `public/models.js` guns, gaadiyan, loot, `public/scene.js` graphics
- `public/audio.js` awaaz aur music, `public/main.js` controls, HUD, network
- `public/rank.js` rank ke naam aur RP ke niyam
- `store.js` database, `google.js` Google token ki jaanch
- `server.js` login, rooms. Outfit ka daam badlo to `human.js` aur `server.js` dono me badlo.
- `npm test` bots ke match aur 16 connection wala server test chalata hai.

## Khiladi kaise bane
Shareer, aankhein aur skeleton MakeHuman project ke CC0 (public domain) base mesh se hain: https://github.com/makehumancommunity/makehuman
Skin, chehre ke rang, baal, topiyan aur saare kapde `tools/` ki Python scripts se bante hain (`build.py`, phir `paint.py`). Game chalane ke liye inki zaroorat nahi.

## Bhasha aur ilaake

- Bhasha: `public/i18n.js`. Har line me Hinglish text aur uske 4 anuvaad (hi, en, bn, mr) hain, `|` se alag. Khiladi pehli baar khelte waqt bhasha chunta hai; Settings me badal sakta hai.
- Har ilaake ki mashhoor imaarat aur uski jaankari: `public/world.js` me `FAMOUS`. Mandir, girja aur maqbare band hain aur unme loot nahi hai.
