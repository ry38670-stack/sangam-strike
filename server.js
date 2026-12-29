// Sangam Strike server: files, login, saved data, rooms, multiplayer, voice signalling.
// Chalane ke liye: npm install && npm start  (Node 22.13 ya naya)
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib'), { WebSocketServer } = require('ws'), Google = require('./google.js'), Rank = require('./public/rank.js');
const GID = (/^\S+\.apps\.googleusercontent\.com$/.exec((process.env.GOOGLE_CLIENT_ID || '').trim()) || [''])[0], GRACE = +process.env.GRACE || 30000; let S;
const { Match, CFG } = require('./public/sim.js'), World = require('./public/world.js');
const PORT = +process.env.PORT || 3000, WAIT = +process.env.WAIT || 25, PUB = path.join(__dirname, 'public');
if (process.env.MAX_PLAYERS) CFG.MAX_PLAYERS = +process.env.MAX_PLAYERS; if (process.env.MAX_HUMANS) CFG.MAX_HUMANS = +process.env.MAX_HUMANS; CFG.MAX_HUMANS = Math.min(CFG.MAX_HUMANS, CFG.MAX_PLAYERS);
const sha = s => crypto.createHash('sha256').update(s).digest('hex'), hash = (p, s) => new Promise((r, j) => crypto.scrypt(p, s, 32, (e, k) => e ? j(e) : r(k)));
// daam human.js ke FITS/HEADS jaise hi hone chahiye
const PRICE = { o: [0, 0, 200, 300, 250, 500, 650, 900, 600, 350, 550, 150, 0, 400, 450, 0], h: [0, 0, 150, 100, 200, 150, 250, 300, 250], s: [0, 0, 0, 0], g: [0, 0] };
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json' };
const gzC = new Map(); function file(f, z, cb) { if (z && path.extname(f) === '.js' && gzC.has(f)) return cb(null, gzC.get(f), 1); fs.readFile(f, (e, d) => { if (e || !z || path.extname(f) !== '.js') return cb(e, d); zlib.gzip(d, (x, g) => { if (x) return cb(null, d); gzC.set(f, g); cb(null, g, 1); }); }); }
const server = http.createServer((q, s) => { let u; try { u = decodeURIComponent(q.url.split('?')[0]); } catch (e) { s.writeHead(400).end(); return; } if (u === '/health') return s.end('ok'); if (u === '/') u = '/index.html'; const f = path.normalize(path.join(PUB, u)); if (!f.startsWith(PUB + path.sep) || !TYPE[path.extname(f)]) { s.writeHead(404).end(); return; } file(f, /gzip/.test(q.headers['accept-encoding'] || ''), (e, d, gz) => { if (e) { s.writeHead(404).end('Nahi mila'); return; } if (gz) { s.setHeader('content-encoding', 'gzip'); s.setHeader('vary', 'accept-encoding'); } s.writeHead(200, { 'content-type': TYPE[path.extname(f)], 'cache-control': /^\/(lib|chars)\//.test(u) ? 'public,max-age=604800' : 'no-cache', 'x-content-type-options': 'nosniff' }); s.end(d); }); });
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 32768, perMessageDeflate: { threshold: 512 } });
const world = World.create(), rooms = new Set(), online = new Map(), fails = new Map();
const send = (c, o) => { if (c.readyState === 1 && c.bufferedAmount < 262144) c.send(JSON.stringify(o)); }, pub = u => ({ user: u.user, coins: u.coins, matches: u.matches, wins: u.wins, kills: u.kills, rp: u.rp, peak: u.peak, g: u.gsub ? 1 : 0, own: JSON.parse(u.own), fit: JSON.parse(u.fit) });
const pending = new Set(); // jo result abhi database me likhe ja rahe hain
async function save(uid, x, d) { for (let i = 0; ; i++) try { return await S.result(uid, x, d); } catch (e) { console.error('save fail', uid, e.message); if (i > 6) throw e; await new Promise(r => setTimeout(r, 500 * 2 ** i)); } }
function room(mode) {
  const r = { mode, cl: new Map(), m: null, last: Date.now(), wt: 0 };
  r.m = new Match({ mode, wait: WAIT, world, emit: (e, to) => { for (const [pid, c] of r.cl) { const p = r.m.get(pid); if (!to || to === p || (to.id == null && p && to.team === p.team)) send(c, { r: 'ev', ev: e }); } },
    onResult: (p, x) => { if (!p.uid) return; const d = Rank.delta(p.rp, x); x.rp = p.rp + d; x.rd = d; const job = save(p.uid, x, d).then(u => { const c = online.get(p.uid); if (c && u) send(c, { r: 'prof', p: pub(u) }); }, e => console.error('RESULT KHO GAYA', p.uid, x, e)).finally(() => pending.delete(job)); pending.add(job); } }); rooms.add(r); return r;
}
async function join(c, m) {
  leave(c); const u = await S.byId(c.uid); if (!u || c.readyState !== 1) return; const mode = m.mode === 'solo' || m.mode === 'duo' || m.mode === 'tdm' ? m.mode : 'squad', party = String(m.party || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10), all = [...rooms].filter(r => r.m.phase === 'wait' && r.cl.size < (r.m.td ? r.m.max : CFG.MAX_HUMANS)), free = all.filter(r => !r.priv), open = free.filter(r => r.mode === mode), prv = party && all.find(r => r.priv === party); if (m.priv && party.length < 4) return send(c, { r: 'err', x: 'Private room ka code kam se kam 4 akshar ka rakho.', home: 1 });
  const mk = () => { const r = room(mode); r.priv = party; r.m.priv = 1; r.m.hold = 1; return r; }, r = prv || (m.priv && mk()) || (party && mode !== 'solo' && free.find(r => r.m.players.some(p => p.party === party))) || open[0] || room(mode), p = r.m.add({ name: u.user, fit: JSON.parse(u.fit), party, uid: u.id }); p.rp = u.rp; c.room = r; c.pid = p.id; r.cl.set(p.id, c);
}
function leave(c) { const r = c.room; if (!r) return; c.room = null; drop(r, c.pid); }
function drop(r, pid) { r.cl.delete(pid); r.m.leave(pid); if (!r.cl.size && !(r.gone && r.gone.size)) rooms.delete(r); }
// network toote to khiladi 30 second tak match me rehta hai
function hold(c) { const r = c.room; if (!r) return; const p = r.m.get(c.pid); if (r.m.phase !== 'play' || !p || (p.ph === 'dead' && !r.m.td) || !rooms.has(r)) return leave(c); c.room = null; r.cl.delete(c.pid); r.gone = r.gone || new Map(); const pid = c.pid; r.gone.set(pid, { uid: c.uid, t: setTimeout(() => { r.gone.delete(pid); drop(r, pid); }, GRACE) }); }
function rejoin(c) { for (const r of rooms) if (r.gone) for (const [pid, g] of r.gone) if (g.uid === c.uid) { clearTimeout(g.t); r.gone.delete(pid); const p = r.m.get(pid); if (!p || (p.ph === 'dead' && !r.m.td) || r.m.phase !== 'play') { drop(r, pid); return false; } c.room = r; c.pid = pid; r.cl.set(pid, c); send(c, { r: 'ev', ev: Object.assign(r.m.initMsg(p), { re: 1 }) }); if (p.ph !== 'heli') r.m.tp(p, p.x, p.y, p.z); if (p.veh >= 0) { const v = r.m.veh[p.veh]; send(c, { r: 'ev', ev: { e: 'inveh', v: v.id, k: v.k, x: v.x, y: v.y, z: v.z, yaw: v.yaw } }); } return true; } return false; }
setInterval(() => { const now = Date.now(); for (const r of rooms) { let dt = (now - r.last) / 1000; r.last = now; try { dt = Math.min(dt, 0.5); while (dt > 0) { r.m.tick(Math.min(dt, 0.06)); dt -= 0.06; } if (r.m.phase === 'wait') { if (now - r.wt > 500) { r.wt = now; for (const c of r.cl.values()) send(c, { r: 'wait', t: r.m.wait, n: r.cl.size, max: r.m.max, who: r.m.players.map(p => p.name), priv: r.priv ? { code: r.priv, mode: r.mode, bots: r.m.nobots ? 0 : 1, host: r.m.players[0].id, me: c.pid, go: r.m.hold ? 0 : 1, list: r.m.players.map(p => [p.id, p.name, p.want || 0]) } : undefined, solo: !r.priv && r.m.players.every(p => p.party === r.m.players[0].party && (p.party || r.m.players.length === 1)) ? 1 : 0 }); } continue; } const s = JSON.stringify(r.m.snap()); for (const [pid, c] of r.cl) { const p = r.m.get(pid); if (p && c.readyState === 1 && c.bufferedAmount < 65536) c.send(`{"s":${s},"m":${JSON.stringify(r.m.me(p))}}`); } } catch (e) { console.error('room error', e); for (const c of r.cl.values()) { send(c, { r: 'err', x: 'Match me gadbad hui, dobara khelo.' }); c.room = null; } rooms.delete(r); } if (r.m.phase === 'end' && r.m.endT == null) rooms.delete(r); } }, 50);
// naam kisi bhi bhasha me, beech me space bhi chalega. HTML ke nishaan kabhi nahi.
const tidy = s => String(s == null ? '' : s).slice(0, 80).normalize('NFC').replace(/[\u200b-\u200f\u2060\ufeff]/g, '').replace(/\s+/g, ' ').trim(), NAME = { test: n => /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_ .\-]*$/u.test(n) && n.length >= 2 && n.length <= 16 }, NMSG = 'Naam 2 se 16 akshar ka likho. Sirf akshar, number, space ya _ chalega.';
const same = async (p, u) => { const h = await hash(p, u && u.salt || 'x'); return !!(u && u.hash && crypto.timingSafeEqual(h, Buffer.from(u.hash, 'hex'))); };
async function freeName(n) { const b = n.slice(0, 13).trim(); for (let i = 0; i < 6; i++) { const x = b + (10 + crypto.randomInt(i < 3 ? 89 : 989)); if (!await S.byName(x)) return x; } return ''; }
const hit = (k, max, add) => { const f = fails.get(k) || { n: 0, t: Date.now() }; if (Date.now() - f.t > 600000) { f.n = 0; f.t = Date.now(); } if (add) f.n++; fails.set(k, f); return f.n >= max; };
async function auth(c, m, ip) {
  const bad = (x, o) => send(c, Object.assign({ r: 'err', x }, o)); if (hit('ip' + ip, 80)) return bad('Bahut zyada koshish. 10 minute baad try karo.'); let u;
  if (m.a === 'token') { const t = typeof m.tok === 'string' && m.tok.length < 200 && sha(m.tok); u = t && await S.tok(t); if (!u) return bad('', { tok: 1 }); S.touch(t).catch(() => { }); return ok(c, u, m.tok); }
  if (m.a === 'google') {
    if (!GID) return bad('Is server par Google login set nahi hai.'); let g; try { g = await Google.verify(m.cred, GID, c.nonce, process.env.GOOGLE_CERTS_URL); } catch (e) { hit('ip' + ip, 80, 1); if (!e.bad) console.error('google', e.message); return bad(e.bad ? 'Google login nahi hua. Page dobara kholkar try karo.' : 'Google se jaanch nahi ho paayi. Thodi der me try karo.'); }
    let neu = 0; u = await S.byGoogle(g.sub); if (!u) { neu = 1; const b = (String(g.given_name || '').normalize('NFKD').replace(/[^A-Za-z0-9]/g, '') || 'Khiladi').slice(0, 11); for (let i = 0; !u && i < 12; i++) try { u = await S.add(i || b.length < 3 ? b + (1000 + crypto.randomInt(9000)) : b, null, null, g.sub); } catch (e) { u = await S.byGoogle(g.sub); if (!u && i === 11) throw e; } }
    return ok(c, u, await session(u), neu);
  }
  const n = tidy(m.u), p = String(m.p || ''); if (!NAME.test(n)) return bad(NMSG); if (p.length < 6 || p.length > 64) return bad('Password kam se kam 6 akshar ka rakho.'); const key = 'u' + ip + n.toLowerCase(); if (hit(key, 8) || hit('N' + n.toLowerCase(), 60)) return bad('Bahut zyada koshish. 10 minute baad try karo.');
  u = await S.byName(n); const wrong = () => { hit(key, 8, 1); hit('N' + n.toLowerCase(), 60, 1); hit('ip' + ip, 80, 1); };
  if (m.a === 'register') {
    hit('ip' + ip, 80, 1); if (!u) { const salt = crypto.randomBytes(16).toString('hex'), h = await hash(p, salt); try { return ok(c, u = await S.add(n, salt, h.toString('hex'), null), await session(u)); } catch (e) { u = await S.byName(n); if (!u) throw e; } }
    if (!await same(p, u)) { wrong(); return bad('Ye naam kisi ne le liya hai. Doosra naam likho.', { sug: await freeName(n) }); } // apna hi naam aur sahi password: seedha login
  } else if (!u) { hit('ip' + ip, 80, 1); return bad('Is naam se koi account nahi hai. Naya account dabao.', { neu: 1 }); }
  else if (!await same(p, u)) { wrong(); return bad(u.hash ? 'Password galat hai. Dobara likho.' : 'Naam ya password galat hai. Google se bana account ho to Google button dabao.'); }
  ok(c, u, await session(u));
}
async function session(u) { const t = crypto.randomBytes(32).toString('hex'); await S.addTok(sha(t), u.id); return t; }
function ok(c, u, tok, neu) { if (c.readyState !== 1) return; const o = online.get(u.id); if (o && o !== c) { send(o, { r: 'kick', x: 'Is account se doosri jagah login hua.' }); hold(o); online.delete(u.id); o.close(); } if (c.uid && c.uid !== u.id) { leave(c); online.delete(c.uid); } online.set(u.id, c); c.uid = u.id; c.tok = sha(tok); const g = [...rooms].some(r => r.gone && [...r.gone.values()].some(g => g.uid === u.id)); send(c, { r: 'auth', p: pub(u), tok, neu, re: g ? 1 : 0 }); if (g && !rejoin(c)) send(c, { r: 'home' }); }
async function slow(c, m, ip) { // database wale kaam, ek connection ke liye ek ek karke
  switch (m.t) {
    case 'auth': return auth(c, m, ip); case 'join': return c.uid && join(c, m);
    case 'lb': { if (!c.uid) return; const [t, u] = await Promise.all([S.top(), S.byId(c.uid)]); return send(c, { r: 'lb', rows: t.map(r => [r.user, r.rp, r.wins, r.kills, r.matches]), me: [await S.place(u), u.user, u.rp, u.wins, u.kills, u.matches] }); }
    case 'name': { if (!c.uid) return; const n = tidy(m.x); if (!NAME.test(n)) return send(c, { r: 'nameerr', x: NMSG }); if (hit('n' + c.uid, 10, 1)) return send(c, { r: 'nameerr', x: 'Naam baar baar badal rahe ho. Thodi der baad try karo.' }); const x = await S.byName(n); if (x && x.id !== c.uid) return send(c, { r: 'nameerr', x: 'Ye naam kisi ne le liya hai.' }); let u; try { u = await S.rename(c.uid, n); } catch (e) { if (await S.byName(n)) return send(c, { r: 'nameerr', x: 'Ye naam kisi ne le liya hai.' }); throw e; } return send(c, { r: 'prof', p: pub(u), named: 1 }); }
    case 'logout': { if (!c.uid) return; leave(c); await S.delTok(c.tok); if (online.get(c.uid) === c) online.delete(c.uid); c.uid = null; return; }
    case 'fit': { const l = c.uid && Object.hasOwn(PRICE, m.k) && PRICE[m.k]; if (!l || !Number.isInteger(m.i) || l[m.i] == null) return; const u = await S.byId(c.uid), own = JSON.parse(u.own), fit = JSON.parse(u.fit), buy = l[m.i] && !own.includes(m.k + m.i); if (buy) own.push(m.k + m.i); fit[m.k] = m.i; const v = await S.fit(u.id, buy ? l[m.i] : 0, JSON.stringify(own), JSON.stringify(fit)); return v ? send(c, { r: 'prof', p: pub(v) }) : send(c, { r: 'err', x: `${l[m.i]} sikke chahiye. Match khelkar kamao!` }); }
  }
}
const SLOW = new Set(['auth', 'join', 'lb', 'name', 'logout', 'fit']);
wss.on('connection', (c, q) => {
  const ip = (process.env.TRUST_PROXY && String(q.headers['x-forwarded-for'] || '').split(',')[0].trim()) || q.socket.remoteAddress; c.alive = true; c.bud = 120; c.bt = Date.now(); c.nonce = crypto.randomBytes(18).toString('base64url'); c.jobs = 0; c.chain = Promise.resolve(); send(c, { r: 'hello', gid: GID, nonce: c.nonce });
  c.on('pong', () => c.alive = true); c.on('error', () => { }); c.on('close', () => { hold(c); if (online.get(c.uid) === c) online.delete(c.uid); });
  c.on('message', d => { const now = Date.now(); c.bud = Math.min(160, c.bud + (now - c.bt) * 0.11); c.bt = now; if (--c.bud < 0) return; let m; try { m = JSON.parse(d); } catch (e) { return; } if (!m || typeof m !== 'object') return; try {
    if (m.t === 'ping') return send(c, { r: 'pong', t: m.at }); if (SLOW.has(m.t)) { if (c.jobs > 20) return; c.jobs++; c.chain = c.chain.then(() => slow(c, m, ip)).catch(e => { console.error(m.t, e); send(c, { r: 'err', x: 'Server me gadbad, dobara try karo.' }); }).finally(() => c.jobs--); return; } if (!c.uid) return;
    switch (m.t) {
      case 'leave': c.chain = c.chain.then(() => leave(c)); return;
      case 'side': { const r = c.room, p = r && r.priv && r.m.phase === 'wait' && r.m.get(c.pid); if (p) { const w = m.s === 1 || m.s === 2 ? m.s : 0; if (r.mode !== 'tdm' || !w || r.m.players.filter(q => q !== p && q.want === w).length < 4) p.want = w; r.wt = 0; } return; }
      case 'bots': { const r = c.room; if (r && r.priv && r.m.phase === 'wait' && r.m.players[0].id === c.pid) { r.m.nobots = m.v ? 0 : 1; r.wt = 0; } return; }
      case 'start': { const r = c.room, p = r && r.m.phase === 'wait' && r.m.get(c.pid); if (p && r.priv) { if (r.m.players[0] === p && r.m.hold) { r.m.hold = 0; r.m.wait = 3; r.wt = 0; } return; } if (p && r.m.players.every(q => q === p || (p.party && q.party === p.party))) r.m.wait = Math.min(r.m.wait, 1); return; }
      case 'rtc': { const r = c.room, a = r && r.m.get(c.pid), b = r && r.m.get(m.to), t = b && r.cl.get(b.id); if (a && t && a.team === b.team && r.m.phase !== 'wait') send(t, { r: 'rtc', from: a.id, d: m.d }); return; }
      default: if (c.room) c.room.m.input(c.pid, m); } } catch (e) { console.error('message error', e); } });
});
setInterval(() => { for (const c of wss.clients) { if (!c.alive) { c.terminate(); continue; } c.alive = false; c.ping(); } for (const [k, f] of fails) if (Date.now() - f.t > 600000) fails.delete(k); }, 20000);
async function stop() { console.log('Band ho raha hai, results save kar raha hoon...'); for (const r of [...rooms]) for (const p of r.m.players) if (p.uid && r.m.phase === 'play') r.m.leave(p.id); const t = setTimeout(() => process.exit(1), 20000); t.unref(); await Promise.allSettled([...pending]); await S.close().catch(() => { }); process.exit(0); }
process.on('SIGTERM', stop); process.on('SIGINT', stop);
require('./store.js').open().then(s => { S = s; server.listen(PORT, () => console.log(`Sangam Strike chal raha hai: http://localhost:${PORT}  (${CFG.MAX_PLAYERS} khiladi, ${CFG.MAX_HUMANS} asli tak, database ${S.kind}, Google login ${GID ? 'chalu' : 'band'})`)); }).catch(e => { console.error('Database nahi khula:', e.message); process.exit(1); });
