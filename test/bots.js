const { Match, CFG } = require('../public/sim.js'); if (process.argv[3]) CFG.MAX_PLAYERS = +process.argv[3];
for (let s = 1; s <= (+process.argv[2] || 3); s++) {
  const feed = {}; let shots = 0, res; const m = new Match({ mode: ['solo', 'squad', 'duo'][s % 3], wait: 0, seed: s, keep: 1, emit: e => { if (e.e === 'feed' && !e.k) feed[e.w] = (feed[e.w] || 0) + 1; if (e.e === 'shot') shots++; } });
  m.add({ bot: 1, name: 'x' }); const t0 = Date.now(); let n = 0, worst = 0; const curve = []; while (m.phase !== 'end' && m.t < 900) { const a = performance.now(); m.tick(0.05); worst = Math.max(worst, performance.now() - a); if (n++ % 1200 === 0) curve.push(m.snap().al); for (const p of m.players) if (!isFinite(p.x + p.y + p.z)) throw 'NaN ' + p.name; }
  console.log(m.o.mode, 'end', m.phase, 't', m.t | 0, 'alive/min', curve.join(','), 'shots', shots, JSON.stringify(feed), 'ms/tick', ((Date.now() - t0) / n).toFixed(2), 'worst', worst.toFixed(1), 'snap', JSON.stringify(m.snap()).length, 'armed', m.players.filter(p => p.kills).length);
}
