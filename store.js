// Accounts ka database. DATABASE_URL ho to Postgres (online hosting), warna computer par SQLite file.
'use strict';
const fs = require('fs'), path = require('path');
const FIT = '{"o":0,"h":0,"s":1,"g":0}';
async function open() {
  let q, close; const url = process.env.DATABASE_URL;
  if (url) { const { Pool } = require('pg'), pool = new Pool({ connectionString: url, max: 5, idleTimeoutMillis: 20000, connectionTimeoutMillis: 15000 }); pool.on('error', e => console.error('db', e.message)); const net = e => /^(08|57P|ECONN|ETIMEDOUT|EPIPE|ENOTFOUND|EAI_AGAIN)/.test(e.code || '') || /terminated|timeout|ended|closed/i.test(e.message || '');
    // free database so jaata hai aur purane connection toot jaate hain: padhne aur jodne wale kaam khud dobara try hon
    q = async (s, a = []) => { let i = 0; const t = s.replace(/\?/g, () => '$' + ++i); for (let k = 0; ; k++) try { return (await pool.query(t, a)).rows; } catch (e) { if (k > 2 || !net(e) || !/^(SELECT|INSERT|CREATE|DELETE)/.test(s)) throw e; await new Promise(r => setTimeout(r, 300 * (k + 1))); } }; close = () => pool.end();
    await q(`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY, "user" TEXT NOT NULL, salt TEXT, hash TEXT, coins INT NOT NULL DEFAULT 100, matches INT NOT NULL DEFAULT 0, wins INT NOT NULL DEFAULT 0, kills INT NOT NULL DEFAULT 0, own TEXT NOT NULL DEFAULT '[]', fit TEXT NOT NULL DEFAULT '${FIT}', gsub TEXT, rp INT NOT NULL DEFAULT 0, peak INT NOT NULL DEFAULT 0)`); await q('CREATE TABLE IF NOT EXISTS tokens(tok TEXT PRIMARY KEY, uid INT NOT NULL, at BIGINT NOT NULL)'); }
  else { const { DatabaseSync } = require('node:sqlite'), f = process.env.DB_PATH || path.join(__dirname, 'data', 'game.db'); fs.mkdirSync(path.dirname(f), { recursive: true }); const db = new DatabaseSync(f); db.exec('PRAGMA journal_mode=WAL'); q = async (s, a = []) => db.prepare(s).all(...a); close = async () => db.close();
    db.exec(`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, "user" TEXT, salt TEXT, hash TEXT, coins INT DEFAULT 100, matches INT DEFAULT 0, wins INT DEFAULT 0, kills INT DEFAULT 0, own TEXT DEFAULT '[]', fit TEXT DEFAULT '${FIT}'); CREATE TABLE IF NOT EXISTS tokens(tok TEXT PRIMARY KEY, uid INT, at INT)`); const have = db.prepare('PRAGMA table_info(users)').all().map(c => c.name); for (const [c, t] of [['gsub', 'TEXT'], ['rp', 'INT NOT NULL DEFAULT 0'], ['peak', 'INT NOT NULL DEFAULT 0']]) if (!have.includes(c)) db.exec(`ALTER TABLE users ADD COLUMN ${c} ${t}`); }
  await q('CREATE UNIQUE INDEX IF NOT EXISTS u_name ON users(lower("user"))'); await q('CREATE UNIQUE INDEX IF NOT EXISTS u_gsub ON users(gsub)'); await q('CREATE INDEX IF NOT EXISTS u_rp ON users(rp)');
  const one = async (s, a) => (await q(s, a))[0];
  return { kind: url ? 'Postgres' : 'SQLite', close,
    byId: id => one('SELECT * FROM users WHERE id=?', [id]), byName: n => one('SELECT * FROM users WHERE lower("user")=lower(?)', [n]), byGoogle: s => one('SELECT * FROM users WHERE gsub=?', [s]),
    add: (n, salt, hash, gsub) => one('INSERT INTO users("user",salt,hash,gsub) VALUES(?,?,?,?) RETURNING *', [n, salt, hash, gsub]), rename: (id, n) => one('UPDATE users SET "user"=? WHERE id=? RETURNING *', [n, id]),
    addTok: (t, uid) => q('INSERT INTO tokens(tok,uid,at) VALUES(?,?,?)', [t, uid, Date.now()]), tok: t => one('SELECT u.* FROM tokens t JOIN users u ON u.id=t.uid WHERE t.tok=? AND t.at>?', [t, Date.now() - 60 * 864e5]), touch: t => q('UPDATE tokens SET at=? WHERE tok=?', [Date.now(), t]), delTok: t => q('DELETE FROM tokens WHERE tok=?', [t]),
    // sikke tabhi katenge jab kaafi hon (ek hi query me)
    fit: (id, cost, own, fit) => one('UPDATE users SET coins=coins-?,own=?,fit=? WHERE id=? AND coins>=? RETURNING *', [cost, own, fit, id, cost]),
    result: (id, r, d) => one('UPDATE users SET coins=coins+?,matches=matches+1,wins=wins+?,kills=kills+?,peak=CASE WHEN rp+?>peak THEN rp+? ELSE peak END,rp=CASE WHEN rp+?<0 THEN 0 ELSE rp+? END WHERE id=? RETURNING *', [r.coins, r.win, r.kills, d, d, d, d, id]),
    top: () => q('SELECT "user",rp,wins,kills,matches FROM users WHERE matches>0 ORDER BY rp DESC,wins DESC,id LIMIT 50'), place: async u => u.matches ? Number((await one('SELECT count(*) AS n FROM users WHERE matches>0 AND (rp>? OR (rp=? AND (wins>? OR (wins=? AND id<?))))', [u.rp, u.rp, u.wins, u.wins, u.id])).n) + 1 : 0 };
}
module.exports = { open };
