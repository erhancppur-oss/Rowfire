/* ===== input, main loop, boot ===== */
function evPos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
let ptr = null;

function dragLift() { return Math.max(L.c * 1.6, 56); }
function snapFor(p, px, py) {
  const c0 = Math.round((px - p.s.wd * L.c / 2 - L.bx) / L.c);
  const r0 = Math.round((py - p.s.ht * L.c / 2 - L.by) / L.c);
  // try the nearest cell first, then small nudges so placing near the edges feels forgiving
  for (const [dr, dc] of [[0, 0], [0, -1], [0, 1], [1, 0], [-1, 0]]) if (G.sim.fits(p.s, r0 + dr, c0 + dc)) return { r: r0 + dr, c: c0 + dc };
  return null;
}
function startDrag(ti, x, y) {
  const p = G.sim.tray[ti];
  G.drag = { piece: p, ti, x, y, x0: x, y0: y, px: x, py: y, scale: 0.3, snap: null };
  Snd.pickup(); vibe(8);
  moveDrag(x, y);
}
function moveDrag(x, y) {
  const d = G.drag; d.x = x; d.y = y;
  d.px = x; d.py = y - dragLift();
  const prev = d.snap;
  d.snap = snapFor(d.piece, d.px, d.py);
  if (d.snap && (!prev || prev.r !== d.snap.r || prev.c !== d.snap.c)) Snd.tone(1200, 0.025, { type: 'triangle', vol: 0.04 });
}
function endDrag() {
  const d = G.drag; G.drag = null;
  if (!d) return;
  if (d.snap && !G.busy) { tryPlace(d.ti, d.snap.r, d.snap.c); return; }
  if (Math.hypot(d.x - d.x0, d.y - d.y0) > 30) Snd.error();
}

cv.addEventListener('pointerdown', e => {
  Snd.init();
  if (G.state !== 'play' || ptr || UI.cur !== 'game') return;
  const { x, y } = evPos(e);
  ptr = { id: e.pointerId };
  if (y >= L.trayY - 10 && !G.busy) {
    const ti = clamp(Math.floor(x / L.slotW), 0, 2);
    if (G.sim.tray[ti]) { ptr.kind = 'drag'; startDrag(ti, x, y); }
  }
  try { cv.setPointerCapture(e.pointerId); } catch (err) { }
});
cv.addEventListener('pointermove', e => {
  if (!ptr || e.pointerId !== ptr.id) return;
  const { x, y } = evPos(e);
  if (ptr.kind === 'drag' && G.drag) moveDrag(x, y);
});
function ptrUp(e, cancel) {
  if (!ptr || e.pointerId !== ptr.id) return;
  const k = ptr.kind; ptr = null;
  if (G.state !== 'play') { G.drag = null; return; }
  if (k === 'drag') { if (cancel) G.drag = null; else endDrag(); }
}
cv.addEventListener('pointerup', e => ptrUp(e, false));
cv.addEventListener('pointercancel', e => ptrUp(e, true));

/* buttons */
$('#btnPlay').onclick = () => { Snd.init(); Snd.button(); if (save.level > MAX_LEVEL) startLevel(0, 'endless'); else startLevel(save.level); };
$('#btnLevels').onclick = () => { Snd.init(); Snd.button(); UI.levels(); };
$('#btnEndless').onclick = () => { Snd.init(); Snd.button(); startLevel(0, 'endless'); };
$('#btnShop').onclick = () => { Snd.init(); Snd.button(); UI.shop(); };
$('#btnDaily').onclick = () => { Snd.init(); Snd.button(); UI.daily(); };
$('#btnSettings').onclick = () => { Snd.init(); Snd.button(); UI.settings(); };
$('#btnPause').onclick = () => { Snd.button(); UI.pause(); };
$$('.back').forEach(b => b.onclick = () => { Snd.button(); UI.menu(); });
$$('.boost').forEach(b => b.onclick = () => { Snd.init(); Snd.click(); useBoost(b.dataset.b); });
$('#modal').addEventListener('pointerdown', e => { if (e.target.id === 'modal' && UI.closable) UI.closeModal(); });

/* Android hooks */
window.__back = () => {
  if (!$('#adsim').classList.contains('hidden')) return true;
  if (UI.modalOpen()) { if (UI.closable) UI.closeModal(); return true; }
  if (UI.cur === 'game') { if (G.state === 'play') UI.pause(); return true; }
  if (UI.cur !== 'menu') { UI.menu(); return true; }
  return false;
};
window.__onPause = () => { if (UI.cur === 'game' && G.state === 'play' && !UI.modalOpen()) UI.pause(); G.drag = null; ptr = null; Snd.suspend(); };
window.__onResume = () => { Snd.resume(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) window.__onPause(); else window.__onResume(); });

/* loop */
let lastT = performance.now(), lastW = 0, lastH = 0;
function frame(now) {
  if (window.innerWidth !== lastW || window.innerHeight !== lastH) { lastW = window.innerWidth; lastH = window.innerHeight; layout(); }
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (UI.cur === 'game' && G.sim) {
    if (!G.hold) update(dt);
    if (G.drag && G.drag.scale < 1) G.drag.scale = Math.min(1, G.drag.scale + dt * 7);
    drawScene(dt);
  } else if (UI.cur === 'menu') drawLogo(dt);
  requestAnimationFrame(frame);
}

/* boot */
layout();
fillIcons();
applyLang();
UI.menu();
requestAnimationFrame(frame);
// debug / store-screenshot helper: #lvN opens level N directly
setTimeout(() => {
  let h = location.hash; if (!h) return;
  if (/\.tr$/.test(h)) { LANG = 'tr'; applyLang(); h = h.replace(/\.tr$/, ''); }
  const m = /^#lv(\d+)/.exec(h);
  if (m) { save.seen = Object.assign({}, save.seen, { howto: 1 }); for (const k in INTRO) save.seen[k] = 1; startLevel(clamp(+m[1], 1, MAX_LEVEL)); }
  else if (h === '#endless') startLevel(0, 'endless');
  else if (h === '#shop') UI.shop();
  else if (/^#demo/.test(h)) Demo.run(location.hash);
  else if (h === '#menu') UI.menu();
  else if (h === '#levels') { save.level = Math.max(save.level, 37); for (let i = 1; i < 37; i++) save.stars[i] = save.stars[i] || (i % 5 === 3 ? 2 : 3); UI.levels(); }
}, 400);
