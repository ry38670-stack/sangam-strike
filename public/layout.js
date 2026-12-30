// Control badlo: har button ko ungli se khincho, chhota-bada karo, halka karo. Isi phone me save hota hai.
(function () {
'use strict';
const $ = s => document.querySelector(s), get = () => { try { return JSON.parse(localStorage.getItem('lay')) || {}; } catch (e) { return {}; } };
const NAMES = { joy: 'Chalne ka gola', bF: 'Fire', bF2: 'Baayan fire', bA: 'Nishana', bJ: 'Koodo', bC: 'Jhuko', bP: 'Leto', bS: 'Slide', bR: 'Reload', bL: 'Peek baayein', bK: 'Peek daayein', bN: 'Bomb', guns: 'Bandook', meds: 'Dawai', dG: 'Gas', dB: 'Brake', dO: 'Utro', dS: 'Seat badlo' }, CAR = ['dG', 'dB', 'dO', 'dS'];
const key = () => innerWidth >= innerHeight ? 'l' : 'p', clamp = (x, a, b) => Math.min(b, Math.max(a, x)), body = id => id === 'joy' ? $('#jb') : document.getElementById(id);
let all = get(), cur = null, sel = null, car = false, back = '', drag = null;
// jagah screen ke hisse me save hoti hai, taaki doosre size ki screen par bhi sahi baithe
function apply() { const L = cur || all[key()] || {}; for (const id in NAMES) { const e = document.getElementById(id), v = L[id]; if (!e) continue; e.style.translate = v ? `${v.x * innerWidth}px ${v.y * innerHeight}px` : ''; body(id).style.scale = v && v.s !== 1 ? v.s : ''; e.style.opacity = v && v.o < 1 ? v.o : ''; } if (cur) mark(); }
const val = id => cur[id] = cur[id] || { x: 0, y: 0, s: 1, o: 1 }, rect = id => body(id).getBoundingClientRect(), shown = id => CAR.includes(id) === car;
function mark() { const m = $('#lm'); if (!sel) { m.style.display = 'none'; $('#ln').textContent = 'Kisi button ko chhuo aur khincho'; return; } const r = rect(sel); m.style.cssText = `display:block;left:${r.left - 5}px;top:${r.top - 5}px;width:${r.width + 10}px;height:${r.height + 10}px`; $('#ln').textContent = NAMES[sel]; const v = cur[sel] || { s: 1, o: 1 }; $('#lsz').value = v.s; $('#lop').value = v.o; $('#le').classList.toggle('pick', true); }
function keep(id) { const v = val(id), r = rect(id), m = 4; let dx = 0, dy = 0; if (r.left < m) dx = m - r.left; else if (r.right > innerWidth - m) dx = innerWidth - m - r.right; if (r.top < m) dy = m - r.top; else if (r.bottom > innerHeight - m) dy = innerHeight - m - r.bottom; if (dx || dy) { v.x += dx / innerWidth; v.y += dy / innerHeight; apply(); } }
function tab(v) { car = v; sel = null; $('#le').classList.remove('pick'); $('#hud').classList.toggle('car', car); $('#lt0').classList.toggle('on', !car); $('#lt1').classList.toggle('on', car); apply(); }
function open() { cur = JSON.parse(JSON.stringify(all[key()] || {})); back = window.SS.screen; if (back !== 'hud') { window.SS.show('none'); $('#hud').classList.remove('hide'); } $('#hud').classList.add('edit'); $('#le').classList.remove('hide'); tab(false); }
function close(save) { if (save) { all[key()] = cur; try { localStorage.setItem('lay', JSON.stringify(all)); } catch (e) { /* ok */ } } cur = null; sel = null; drag = null; $('#le').classList.add('hide'); $('#hud').classList.remove('edit', 'car'); if (back !== 'hud') window.SS.show(back); else if (window.SS.screen !== 'hud') $('#hud').classList.add('hide'); apply(); }
const L = $('#le');
L.addEventListener('pointerdown', e => { if (e.target.closest('#lb2')) return; e.preventDefault(); let b = null, bd = 1e9; for (const id in NAMES) { if (!shown(id)) continue; const r = rect(id); if (!r.width) continue; const p = 8; if (e.clientX < r.left - p || e.clientX > r.right + p || e.clientY < r.top - p || e.clientY > r.bottom + p) continue; const d = Math.hypot(e.clientX - (r.left + r.right) / 2, e.clientY - (r.top + r.bottom) / 2); if (d < bd) { bd = d; b = id; } } if (!b) return; sel = b; const v = val(b); drag = { p: e.pointerId, x: e.clientX, y: e.clientY, vx: v.x, vy: v.y }; try { L.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } mark(); });
L.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.p) return; const v = val(sel); v.x = drag.vx + (e.clientX - drag.x) / innerWidth; v.y = drag.vy + (e.clientY - drag.y) / innerHeight; apply(); keep(sel); });
const up = e => { if (drag && e.pointerId === drag.p) drag = null; }; L.addEventListener('pointerup', up); L.addEventListener('pointercancel', up);
$('#lsz').oninput = e => { if (sel) { val(sel).s = +e.target.value; apply(); keep(sel); } }; $('#lop').oninput = e => { if (sel) { val(sel).o = +e.target.value; apply(); } };
$('#lt0').onclick = () => tab(false); $('#lt1').onclick = () => tab(true); $('#lok').onclick = () => close(true); $('#lno').onclick = () => close(false); $('#lrs').onclick = () => { cur = {}; tab(car); };
addEventListener('resize', () => { if (cur) close(false); else apply(); });
window.Layout = { open, close, apply, get on() { return !!cur; } }; apply();
})();
