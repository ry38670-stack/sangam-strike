// Google ke ID token ki jaanch: signature, aud, iss, exp aur nonce.
'use strict';
const crypto = require('crypto'); let keys = {}, till = 0, last = 0;
async function getKey(kid, url) { if ((Date.now() > till || !keys[kid]) && Date.now() - last > (keys[kid] ? 0 : 3000)) { last = Date.now(); const r = await fetch(url, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('Google keys ' + r.status); const j = await r.json(), k = {}; for (const x of j.keys) if (x.kty === 'RSA') k[x.kid] = crypto.createPublicKey({ key: x, format: 'jwk' }); keys = k; till = Date.now() + 1000 * Math.max(300, +(/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [0, 3600])[1]); } return keys[kid]; }
async function verify(tok, aud, nonce, url = 'https://www.googleapis.com/oauth2/v3/certs') {
  const bad = x => { const e = new Error(x); e.bad = true; throw e; }; if (typeof tok !== 'string' || tok.length > 8192) bad('token'); const p = tok.split('.'); if (p.length !== 3) bad('token'); let h, b; try { h = JSON.parse(Buffer.from(p[0], 'base64url')); b = JSON.parse(Buffer.from(p[1], 'base64url')); } catch (e) { bad('token'); }
  if (h.alg !== 'RS256') bad('alg'); const k = await getKey(h.kid, url); if (!k || !crypto.verify('RSA-SHA256', Buffer.from(p[0] + '.' + p[1]), k, Buffer.from(p[2], 'base64url'))) bad('signature'); const now = Date.now() / 1000;
  if (b.aud !== aud) bad('aud'); if (b.iss !== 'accounts.google.com' && b.iss !== 'https://accounts.google.com') bad('iss'); if (!(b.exp > now - 30)) bad('exp'); if (b.nonce !== nonce) bad('nonce'); if (!b.sub) bad('sub'); return b;
}
module.exports = { verify };
