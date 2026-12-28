// Rank ke niyam. Server aur browser dono yehi file use karte hain.
(function (G) {
'use strict';
const TIERS = [['Kaansa', 0, '#c98a5a'], ['Chandi', 300, '#cdd6da'], ['Sona', 700, '#ffc23d'], ['Platinum', 1200, '#6fd6cf'], ['Heera', 1800, '#7fb4ff'], ['Maharathi', 2500, '#d08bff'], ['Sangam Samrat', 3400, '#ff6b4a']], COST = [0, 8, 14, 20, 26, 32, 38];
const tier = rp => { let i = 0; while (i < TIERS.length - 1 && rp >= TIERS[i + 1][1]) i++; return i; };
function info(rp) { rp = Math.max(0, rp | 0); const i = tier(rp), a = TIERS[i][1], n = TIERS[i + 1]; if (!n) return { name: TIERS[i][0], color: TIERS[i][2], tier: i, pct: 100, left: 0, next: '' }; const s = (n[1] - a) / 3, d = Math.min(2, Math.floor((rp - a) / s)), top = Math.ceil(a + s * (d + 1)); return { name: TIERS[i][0] + ' ' + ['III', 'II', 'I'][d], color: TIERS[i][2], tier: i, pct: Math.round((rp - a - s * d) / s * 100), left: Math.max(1, top - rp), next: d < 2 ? TIERS[i][0] + ' ' + ['II', 'I'][d] : n[0] + (n === TIERS[6] ? '' : ' III') }; }
// jitna upar finish aur jitne kills, utna RP. Upar ke tier me haarne par RP katta hai.
function delta(rp, r) { if (r.tdm || r.priv) return 0; /* TDM abhyaas hai, rank par asar nahi */ const p = r.teams > 1 ? (r.teams - r.rank) / (r.teams - 1) : 1, d = Math.round(p * 45 + (r.rank === 1 ? 25 : 0) + Math.min(12, r.kills) * 5 + 4 - COST[tier(rp)]); return Math.max(-rp, d); }
G.Rank = { TIERS, info, delta }; if (typeof module !== 'undefined') module.exports = G.Rank;
})(typeof globalThis !== 'undefined' ? globalThis : this);
