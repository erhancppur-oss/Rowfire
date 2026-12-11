/* ===== layout + canvas drawing ===== */
const cv = $('#cv'), g0 = cv.getContext('2d');
let g = g0;
const L = {};
let DPR = 1;

function layout() {
  const H = window.innerHeight, W = Math.min(window.innerWidth, Math.round(H * 0.64));
  $('#app').style.width = W + 'px';
  DPR = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  L.W = W; L.H = H;
  L.hud = 56; L.bannerH = 58; L.baseH = 50;
  const avail = H - L.hud - L.bannerH - L.baseH - 6;
  L.c = Math.floor(Math.min((W - 10) / COLS, avail / (ROWS + 2.7)));
  L.bw = L.c * COLS; L.bh = L.c * ROWS;
  L.bx = Math.round((W - L.bw) / 2);
  const trayH0 = L.c * 2.7;
  const extra = Math.max(0, avail - L.c * ROWS - trayH0);
  L.by = L.hud + Math.round(extra * 0.35);
  L.wallY = L.by + FIELD * L.c;
  L.baseY = L.by + L.bh;
  L.trayY = L.baseY + L.baseH + 2;
  L.trayH = H - L.bannerH - L.trayY;
  L.slotW = W / 3;
  const b = $('#boosters');
  b.style.left = '0px'; b.style.right = (W - L.bx - L.bw + 4) + 'px';
  b.style.top = (L.baseY + 5) + 'px'; b.style.height = (L.baseH - 8) + 'px';
  spriteCache = {};
}

/* ---- block sprites (cached per material and size) ---- */
let spriteCache = {};
function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function rrOn(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function blockSprite(m, s) {
  const key = m + s;
  if (spriteCache[key]) return spriteCache[key];
  const S = Math.round(s * DPR), c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'); x.scale(DPR, DPR);
  const p = 1, w = s - 2, r = s * 0.14;
  if (m === 'wood') {
    const gr = x.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, '#e2a865'); gr.addColorStop(1, '#a8682f');
    rrOn(x, p, p, w, w, r); x.fillStyle = gr; x.fill();
    x.save(); rrOn(x, p, p, w, w, r); x.clip();
    x.strokeStyle = 'rgba(90,45,10,.55)'; x.lineWidth = Math.max(1, s * 0.035);
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo(0, s * i / 3); x.lineTo(s, s * i / 3); x.stroke(); }
    x.strokeStyle = 'rgba(120,60,20,.28)'; x.lineWidth = 1;
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(s * 0.1, s * (i / 3 + 0.15)); x.bezierCurveTo(s * 0.4, s * (i / 3 + 0.1), s * 0.6, s * (i / 3 + 0.22), s * 0.92, s * (i / 3 + 0.16)); x.stroke(); }
    x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(0, 0, s, s * 0.08);
    x.restore();
    x.fillStyle = '#5b3517';
    for (const [a, b2] of [[0.18, 0.17], [0.82, 0.17], [0.18, 0.83], [0.82, 0.83]]) { x.beginPath(); x.arc(s * a, s * b2, s * 0.045, 0, 7); x.fill(); }
    rrOn(x, p, p, w, w, r); x.strokeStyle = '#6e3f17'; x.lineWidth = Math.max(1.5, s * 0.05); x.stroke();
  } else if (m === 'stone') {
    const gr = x.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, '#c4cdd8'); gr.addColorStop(1, '#7d8898');
    rrOn(x, p, p, w, w, r); x.fillStyle = gr; x.fill();
    x.save(); rrOn(x, p, p, w, w, r); x.clip();
    x.strokeStyle = 'rgba(60,66,80,.55)'; x.lineWidth = Math.max(1, s * 0.04);
    x.beginPath(); x.moveTo(0, s / 2); x.lineTo(s, s / 2); x.moveTo(s * 0.55, 0); x.lineTo(s * 0.55, s / 2); x.moveTo(s * 0.25, s / 2); x.lineTo(s * 0.25, s); x.moveTo(s * 0.8, s / 2); x.lineTo(s * 0.8, s); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(s * 0.06, s * 0.06, s * 0.4, s * 0.06); x.fillRect(s * 0.62, s * 0.06, s * 0.3, s * 0.06); x.fillRect(s * 0.32, s * 0.56, s * 0.4, s * 0.05);
    x.fillStyle = 'rgba(40,50,60,.18)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(s * (0.15 + (i * 0.37) % 0.8), s * (0.2 + (i * 0.53) % 0.7), s * 0.025, 0, 7); x.fill(); }
    x.restore();
    rrOn(x, p, p, w, w, r); x.strokeStyle = '#4f5868'; x.lineWidth = Math.max(1.5, s * 0.05); x.stroke();
  } else {
    const gr = x.createLinearGradient(0, 0, s, s); gr.addColorStop(0, '#b9c6d8'); gr.addColorStop(0.45, '#6f7d92'); gr.addColorStop(0.55, '#8796ad'); gr.addColorStop(1, '#4a5568');
    rrOn(x, p, p, w, w, r); x.fillStyle = gr; x.fill();
    x.strokeStyle = 'rgba(30,36,48,.5)'; x.lineWidth = Math.max(1, s * 0.035);
    rrOn(x, s * 0.14, s * 0.14, s * 0.72, s * 0.72, s * 0.08); x.stroke();
    for (const [a, b2] of [[0.22, 0.22], [0.78, 0.22], [0.22, 0.78], [0.78, 0.78]]) {
      x.fillStyle = '#d8e0ec'; x.beginPath(); x.arc(s * a, s * b2, s * 0.06, 0, 7); x.fill();
      x.fillStyle = '#3d4658'; x.beginPath(); x.arc(s * a + s * 0.015, s * b2 + s * 0.015, s * 0.035, 0, 7); x.fill();
    }
    x.save(); rrOn(x, p, p, w, w, r); x.clip();
    x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.moveTo(s * 0.1, s); x.lineTo(s * 0.45, 0); x.lineTo(s * 0.6, 0); x.lineTo(s * 0.25, s); x.fill();
    x.restore();
    rrOn(x, p, p, w, w, r); x.strokeStyle = '#2f3746'; x.lineWidth = Math.max(1.5, s * 0.055); x.stroke();
  }
  spriteCache[key] = c;
  return c;
}
function drawBlock(x, y, s, m, frac, seed, alpha) {
  if (alpha !== undefined) g.globalAlpha = alpha;
  g.drawImage(blockSprite(m, Math.round(s)), x, y, s, s);
  if (frac < 0.99) {
    // cracks: more lines as hp drops
    const n = frac < 0.34 ? 3 : frac < 0.67 ? 2 : 1;
    g.strokeStyle = 'rgba(30,20,15,.75)'; g.lineWidth = Math.max(1.2, s * 0.045); g.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const a = ((seed * 9301 + i * 4973) % 1000) / 1000;
      let px = x + s * (0.2 + a * 0.6), py = y + s * 0.05;
      g.beginPath(); g.moveTo(px, py);
      for (let k = 1; k <= 4; k++) { px += s * (((seed + k * 7 + i * 3) % 5) - 2) * 0.07; py += s * 0.2; g.lineTo(px, py); }
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

/* ---- enemies ---- */
function eyes(x, y, s, look, angry, col) {
  const ex = s * 0.17, er = s * 0.11;
  for (const d of [-1, 1]) {
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + d * ex, y, er, er * 1.15, 0, 0, 7); g.fill();
    g.fillStyle = col || '#1d1d2b'; g.beginPath(); g.arc(x + d * ex + look * er * 0.2, y + er * 0.35, er * 0.55, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + d * ex + look * er * 0.2 - er * 0.2, y + er * 0.15, er * 0.18, 0, 7); g.fill();
    if (angry) { g.strokeStyle = '#1d1d2b'; g.lineWidth = s * 0.05; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + d * ex - d * er * 1.1, y - er * 1.4); g.lineTo(x + d * ex + d * er * 0.6, y - er * 0.9); g.stroke(); }
  }
}
function drawEnemy(t, x, y, s, time, o = {}) {
  const T = ENEMIES[t];
  const bob = Math.sin(time * 5 + (o.ph || 0));
  g.save(); g.translate(x, y);
  if (o.scale) g.scale(o.scale, o.scale);
  // shadow
  if (!T.fly) { g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(0, s * 0.36, s * 0.36, s * 0.1, 0, 0, 7); g.fill(); }
  const col = T.col;
  if (t === 'slime' || t === 'blob') {
    const k = t === 'blob' ? 1.12 : 0.9, sq = 1 + bob * 0.06;
    g.fillStyle = shade(col, -0.25); g.beginPath(); g.ellipse(0, s * 0.12, s * 0.42 * k * sq, s * 0.3 * k / sq, 0, 0, 7); g.fill();
    g.fillStyle = col; g.beginPath(); g.moveTo(-s * 0.4 * k * sq, s * 0.3); g.quadraticCurveTo(-s * 0.42 * k, -s * 0.38 * k / sq, 0, -s * 0.38 * k / sq); g.quadraticCurveTo(s * 0.42 * k, -s * 0.38 * k / sq, s * 0.4 * k * sq, s * 0.3); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-s * 0.15, -s * 0.2 * k, s * 0.08, s * 0.05, -0.6, 0, 7); g.fill();
    if (t === 'blob') { g.fillStyle = shade(col, 0.35); g.beginPath(); g.arc(s * 0.2, s * 0.12, s * 0.09, 0, 7); g.arc(-s * 0.24, s * 0.16, s * 0.06, 0, 7); g.fill(); }
    eyes(0, -s * 0.03, s, 0, false);
    g.strokeStyle = '#1d1d2b'; g.lineWidth = s * 0.035; g.beginPath(); g.arc(0, s * 0.1, s * 0.07, 0.2, Math.PI - 0.2); g.stroke();
  } else if (t === 'imp') {
    const run = Math.sin(time * 14 + (o.ph || 0));
    g.fillStyle = shade(col, -0.35);
    g.fillRect(-s * 0.16, s * 0.18 + run * s * 0.04, s * 0.1, s * 0.16); g.fillRect(s * 0.06, s * 0.18 - run * s * 0.04, s * 0.1, s * 0.16);
    g.strokeStyle = shade(col, -0.2); g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(s * 0.2, s * 0.1); g.quadraticCurveTo(s * 0.45, s * 0.1 + run * s * 0.1, s * 0.38, -s * 0.12); g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(0, 0, s * 0.27, 0, 7); g.fill();
    g.fillStyle = '#ffe0a0'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * s * 0.13, -s * 0.2); g.lineTo(d * s * 0.26, -s * 0.42); g.lineTo(d * s * 0.22, -s * 0.15); g.fill(); }
    eyes(0, -s * 0.04, s * 0.85, 0, true, '#c40000');
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-s * 0.08, s * 0.1); g.lineTo(s * 0.08, s * 0.1); g.lineTo(0, s * 0.16); g.fill();
  } else if (t === 'golem') {
    g.fillStyle = shade(col, -0.3); g.beginPath(); g.arc(-s * 0.36, s * 0.05, s * 0.13, 0, 7); g.arc(s * 0.36, s * 0.05, s * 0.13, 0, 7); g.fill();
    g.fillStyle = col; rr(-s * 0.34, -s * 0.36, s * 0.68, s * 0.68, s * 0.2); g.fill();
    g.fillStyle = shade(col, -0.18); g.beginPath(); g.arc(-s * 0.12, s * 0.15, s * 0.06, 0, 7); g.arc(s * 0.18, -s * 0.22, s * 0.05, 0, 7); g.fill();
    g.fillStyle = '#6fc25a'; g.beginPath(); g.ellipse(-s * 0.1, -s * 0.35, s * 0.2, s * 0.07, 0, 0, 7); g.fill();
    g.fillStyle = '#ffd23f'; g.shadowColor = '#ffd23f'; g.shadowBlur = 6;
    g.fillRect(-s * 0.2, -s * 0.1, s * 0.12, s * 0.07); g.fillRect(s * 0.08, -s * 0.1, s * 0.12, s * 0.07); g.shadowBlur = 0;
    g.fillStyle = '#4a4f57'; g.fillRect(-s * 0.14, s * 0.08, s * 0.28, s * 0.05);
  } else if (t === 'bat') {
    const f = Math.sin(time * 16 + (o.ph || 0));
    g.translate(0, -s * 0.12 + bob * s * 0.05);
    g.fillStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.ellipse(0, s * 0.5, s * 0.25, s * 0.07, 0, 0, 7); g.fill();
    g.fillStyle = shade(col, -0.3);
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * s * 0.15, -s * 0.05); g.lineTo(d * s * 0.5, -s * 0.2 - f * s * 0.15); g.lineTo(d * s * 0.42, s * 0.05); g.lineTo(d * s * 0.3, -s * 0.02); g.lineTo(d * s * 0.22, s * 0.1); g.closePath(); g.fill(); }
    g.fillStyle = col; g.beginPath(); g.arc(0, 0, s * 0.22, 0, 7); g.fill();
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * s * 0.08, -s * 0.18); g.lineTo(d * s * 0.16, -s * 0.33); g.lineTo(d * s * 0.2, -s * 0.12); g.fill(); }
    eyes(0, -s * 0.02, s * 0.75, 0, true, '#d0006f');
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-s * 0.06, s * 0.08); g.lineTo(-s * 0.03, s * 0.14); g.lineTo(0, s * 0.08); g.moveTo(s * 0.06, s * 0.08); g.lineTo(s * 0.03, s * 0.14); g.lineTo(0, s * 0.08); g.fill();
  } else if (t === 'bomb') {
    g.fillStyle = '#222'; g.fillRect(-s * 0.16, s * 0.2, s * 0.1, s * 0.12); g.fillRect(s * 0.06, s * 0.2, s * 0.1, s * 0.12);
    const gr = g.createRadialGradient(-s * 0.1, -s * 0.1, s * 0.02, 0, 0, s * 0.32); gr.addColorStop(0, '#6b7385'); gr.addColorStop(1, col);
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, s * 0.3, 0, 7); g.fill();
    g.fillStyle = '#888'; g.fillRect(-s * 0.06, -s * 0.38, s * 0.12, s * 0.1);
    g.strokeStyle = '#c9a26b'; g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(0, -s * 0.38); g.quadraticCurveTo(s * 0.1, -s * 0.5, s * 0.18, -s * 0.46); g.stroke();
    const sp = 0.6 + Math.random() * 0.6;
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(s * 0.19, -s * 0.47, s * 0.06 * sp, 0, 7); g.fill(); g.fillStyle = '#ff6a2a'; g.beginPath(); g.arc(s * 0.19, -s * 0.47, s * 0.03 * sp, 0, 7); g.fill();
    eyes(0, -s * 0.02, s * 0.85, 0, true);
  } else if (t === 'knight') {
    g.fillStyle = shade(col, -0.35); g.fillRect(-s * 0.17, s * 0.18, s * 0.12, s * 0.15); g.fillRect(s * 0.05, s * 0.18, s * 0.12, s * 0.15);
    g.fillStyle = col; rr(-s * 0.28, -s * 0.12, s * 0.56, s * 0.38, s * 0.12); g.fill();
    // helmet
    const hg = g.createLinearGradient(0, -s * 0.42, 0, s * 0.05); hg.addColorStop(0, '#eef2f8'); hg.addColorStop(1, '#8a97ab');
    g.fillStyle = hg; g.beginPath(); g.arc(0, -s * 0.12, s * 0.25, Math.PI, 0); g.lineTo(s * 0.25, s * 0.02); g.lineTo(-s * 0.25, s * 0.02); g.closePath(); g.fill();
    g.fillStyle = '#1d2333'; g.fillRect(-s * 0.18, -s * 0.13, s * 0.36, s * 0.07);
    g.fillStyle = '#ff4d5e'; g.beginPath(); g.ellipse(0, -s * 0.42, s * 0.06, s * 0.13, 0.3, 0, 7); g.fill();
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(-s * 0.08, -s * 0.095, s * 0.025, 0, 7); g.arc(s * 0.08, -s * 0.095, s * 0.025, 0, 7); g.fill();
    // shield
    g.fillStyle = '#d6dde8'; g.beginPath(); g.moveTo(s * 0.16, -s * 0.02); g.lineTo(s * 0.4, -s * 0.02); g.lineTo(s * 0.38, s * 0.2); g.lineTo(s * 0.28, s * 0.3); g.lineTo(s * 0.18, s * 0.2); g.closePath(); g.fill();
    g.fillStyle = col; g.fillRect(s * 0.26, s * 0.0, s * 0.04, s * 0.22);
  } else if (t === 'king') {
    const k = 1.25;
    g.fillStyle = '#c23b55'; g.beginPath(); g.moveTo(-s * 0.4 * k, s * 0.3); g.lineTo(-s * 0.3 * k, -s * 0.15); g.lineTo(s * 0.3 * k, -s * 0.15); g.lineTo(s * 0.4 * k, s * 0.3); g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(0, 0, s * 0.3 * k, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(-s * 0.15, -s * 0.18, s * 0.1, s * 0.06, -0.6, 0, 7); g.fill();
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(-s * 0.24, -s * 0.3); g.lineTo(-s * 0.24, -s * 0.56); g.lineTo(-s * 0.12, -s * 0.42); g.lineTo(0, -s * 0.6); g.lineTo(s * 0.12, -s * 0.42); g.lineTo(s * 0.24, -s * 0.56); g.lineTo(s * 0.24, -s * 0.3); g.closePath(); g.fill();
    g.fillStyle = '#ff4d5e'; g.beginPath(); g.arc(0, -s * 0.38, s * 0.04, 0, 7); g.fill();
    eyes(0, -s * 0.05, s * 1.1, 0, true, '#a0005a');
    g.fillStyle = '#f5f0e6'; g.beginPath(); g.moveTo(-s * 0.18, s * 0.12); g.quadraticCurveTo(0, s * 0.42, s * 0.18, s * 0.12); g.quadraticCurveTo(0, s * 0.2, -s * 0.18, s * 0.12); g.fill();
  }
  if (o.flash > 0) { g.fillStyle = `rgba(255,255,255,${o.flash * 0.7})`; g.beginPath(); g.arc(0, 0, s * (t === 'king' ? 0.42 : 0.33), 0, 7); g.fill(); }
  if (o.frozen) { g.fillStyle = 'rgba(160,225,255,.45)'; rr(-s * 0.42, -s * 0.44, s * 0.84, s * 0.84, s * 0.12); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.stroke(); }
  g.restore();
}
function hpBar(x, y, s, hp, max) {
  const w = s * 0.7, h = Math.max(4, s * 0.1);
  g.fillStyle = 'rgba(0,0,0,.55)'; rr(x - w / 2 - 1, y - 1, w + 2, h + 2, h / 2 + 1); g.fill();
  g.fillStyle = hp / max > 0.5 ? '#5ee36a' : hp / max > 0.25 ? '#ffc93f' : '#ff4d4d';
  rr(x - w / 2, y, w * Math.max(0, hp / max), h, h / 2); g.fill();
  if (max <= 8) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let i = 1; i < max; i++) { g.beginPath(); g.moveTo(x - w / 2 + w * i / max, y); g.lineTo(x - w / 2 + w * i / max, y + h); g.stroke(); } }
}

/* ---- scene ---- */
function drawScene(dt) {
  const s = G.sim, def = G.def, W = WORLDS[def.world] || WORLDS[0], c = L.c, t = G.t;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  // sky / backdrop
  const sky = g.createLinearGradient(0, 0, 0, L.H); sky.addColorStop(0, W.sky[0]); sky.addColorStop(0.5, W.sky[1]); sky.addColorStop(1, W.wall);
  g.fillStyle = sky; g.fillRect(0, 0, L.W, L.H);
  let sx = 0, sy = 0;
  if (G.shake > 0.2) { sx = (Math.random() - 0.5) * G.shake; sy = (Math.random() - 0.5) * G.shake; }
  g.save(); g.translate(sx, sy);
  // field ground
  const fx = L.bx, fy = L.by, fw = L.bw, fh = FIELD * c;
  g.fillStyle = W.ground; g.fillRect(0, fy - c * 0.3, L.W, fh + c * 0.3);
  for (let r = 0; r < FIELD; r++) for (let col = 0; col < COLS; col++) if ((r + col) % 2) { g.fillStyle = W.ground2; g.globalAlpha = 0.35; g.fillRect(fx + col * c, fy + r * c, c, c); g.globalAlpha = 1; }
  // decorations on the side margins + scattered
  drawDeco(W, fx, fy, fw, fh, c);
  // spawn gate strip at top
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, fy - c * 0.3, L.W, c * 0.3);
  // wall zone
  const wy = L.wallY, wh = WALL * c;
  g.fillStyle = W.wall; g.fillRect(0, wy, L.W, wh);
  g.fillStyle = 'rgba(255,255,255,.05)';
  for (let r = 0; r < WALL; r++) for (let col = 0; col < COLS; col++) { rr(fx + col * c + 2, wy + r * c + 2, c - 4, c - 4, c * 0.14); g.fill(); }
  // build line
  g.strokeStyle = 'rgba(255,220,150,.75)'; g.lineWidth = 2; g.setLineDash([8, 6]); g.lineDashOffset = -t * 20;
  g.beginPath(); g.moveTo(fx, wy); g.lineTo(fx + fw, wy); g.stroke(); g.setLineDash([]);
  // warnings for next turn spawns
  const up = s.upcoming();
  if (up.length && G.state === 'play') {
    const pulse = 0.55 + 0.45 * Math.sin(t * 8);
    for (const u of up) {
      const x = fx + (u.c + 0.5) * c, y = fy + c * 0.5;
      g.fillStyle = `rgba(255,60,60,${0.18 + 0.18 * pulse})`; g.fillRect(fx + u.c * c + 2, fy + 2, c - 4, c - 4);
      g.fillStyle = `rgba(255,70,70,${0.6 + 0.4 * pulse})`;
      g.beginPath(); g.moveTo(x - c * 0.2, y - c * 0.1); g.lineTo(x + c * 0.2, y - c * 0.1); g.lineTo(x, y + c * 0.18); g.closePath(); g.fill();
      g.globalAlpha = 0.5; drawEnemy(u.t, x, fy - c * 0.05, c * 0.42, t); g.globalAlpha = 1;
    }
  }
  // blocks
  const ghost = G.drag && G.drag.snap ? G.drag.snap : null;
  for (let r = FIELD; r < ROWS; r++) for (let col = 0; col < COLS; col++) {
    const b = s.blk(r, col); if (!b) continue;
    const f = G.blockFx[r * COLS + col];
    let sc = 1, ox = 0;
    if (f) {
      if (f.pop < 1) sc = easeBack(clamp(f.pop, 0, 1)) * 0.95 + 0.05;
      if (f.hit > 0) ox = Math.sin(f.hit * 40) * f.hit * c * 0.06;
    }
    const x = fx + col * c, y = fy + r * c;
    if (sc !== 1) { g.save(); g.translate(x + c / 2, y + c / 2); g.scale(sc, sc); drawBlock(-c / 2, -c / 2, c, b.m, b.hp / b.max, r * 13 + col); g.restore(); }
    else drawBlock(x + ox, y, c, b.m, b.hp / b.max, r * 13 + col);
  }
  if (G.repairFx > 0) { g.fillStyle = `rgba(140,255,170,${G.repairFx * 0.35})`; g.fillRect(fx, wy, fw, wh); }
  // ghost + fire preview
  if (ghost) {
    const p = G.drag.piece;
    const cells = p.s.cells.map(([dr, dc]) => [ghost.r + dr, ghost.c + dc]);
    const rows = previewRows(cells);
    for (const row of rows) {
      const a = 0.5 + 0.4 * Math.sin(t * 12);
      g.fillStyle = `rgba(255,210,63,${0.25 * a})`; g.fillRect(fx, fy, fw, row * c);
      g.strokeStyle = `rgba(255,230,120,${a})`; g.lineWidth = 3; g.strokeRect(fx + 1, fy + row * c + 1, fw - 2, c - 2);
    }
    for (const [r, col] of cells) drawBlock(fx + col * c, fy + r * c, c, p.m, 1, 0, 0.55);
  }
  // enemies (ground first, flyers on top)
  const live = {};
  for (const e of s.enemies) live[e.id] = e;
  const vs = Object.values(G.vis).sort((a, b) => (a.fly - b.fly) || (a.y - b.y));
  for (const v of vs) {
    const e = live[v.id];
    if (e) { v.hp = e.hp; v.max = e.max; }
    const x = fx + (v.x + 0.5) * c, y = fy + (v.y + 0.5) * c + (v.lunge > 0 ? Math.sin(v.lunge * Math.PI) * c * 0.25 : 0);
    if (y < fy - c * 0.6) continue;
    let sc = 1, a = 1;
    if (v.dying) { sc = 1 + v.dying * 0.6; a = 1 - v.dying; if (a <= 0) continue; }
    if (v.born < 1) sc *= easeBack(Math.min(1, v.born));
    g.globalAlpha = Math.max(0, a);
    const big = ENEMIES[v.t].boss ? 1.25 : 1;
    drawEnemy(v.t, x, y, c * 0.96 * big, t, { flash: v.flash, scale: sc, ph: v.ph, frozen: s.frozen > 0 && !v.dying });
    g.globalAlpha = 1;
    if (!v.dying && v.max > 1) hpBar(x, y - c * 0.52 * big, c, v.hp, v.max);
  }
  // beams
  for (const bm of G.beams) {
    const k = bm.t / 0.5, wdt = c * 0.62 * (1 - k * 0.8), y0 = fy + bm.row * c;
    for (let col = 0; col < COLS; col++) {
      const m = MATS[bm.mats[col]], x = fx + (col + 0.5) * c;
      const gr = g.createLinearGradient(0, y0, 0, fy - c);
      gr.addColorStop(0, rgba(m.beam, 0.95 * (1 - k))); gr.addColorStop(1, rgba(m.beam, 0.2 * (1 - k)));
      g.fillStyle = gr; g.fillRect(x - wdt / 2, fy - c, wdt, y0 - fy + c);
      g.fillStyle = `rgba(255,255,255,${0.9 * (1 - k)})`; g.fillRect(x - wdt * 0.18, fy - c, wdt * 0.36, y0 - fy + c);
    }
    g.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; g.fillRect(fx, y0, fw, c);
  }
  // particles
  for (const p of G.parts) {
    const a = 1 - p.t / p.life; g.globalAlpha = Math.max(0, a); g.fillStyle = p.col;
    if (p.kind === 'chunk') { g.save(); g.translate(p.x, p.y); g.rotate(p.rot + p.t * 6); g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); g.restore(); }
    else if (p.kind === 'star') { star(p.x, p.y, p.s * 1.6); }
    else { g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.fill(); }
  }
  g.globalAlpha = 1;
  for (const rg of G.rings) { const k = rg.t / 0.5; g.strokeStyle = rgba(rg.col, 1 - k); g.lineWidth = 6 * (1 - k) + 1; g.beginPath(); g.arc(rg.x, rg.y, rg.r * easeOut(k), 0, 7); g.stroke(); }
  // base (castle wall)
  drawBase(W);
  g.restore();
  // floating text
  for (const f of G.floats) {
    const k = f.t / f.life, sc = f.pop ? (k < 0.2 ? easeBack(k / 0.2) : 1) : 1;
    g.save(); g.translate(f.x, f.y - k * 40); g.scale(sc, sc);
    g.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1;
    g.font = `900 ${f.size}px "Trebuchet MS",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = f.size * 0.18; g.strokeStyle = 'rgba(30,20,40,.85)'; g.lineJoin = 'round'; g.strokeText(f.txt, 0, 0);
    g.fillStyle = f.col; g.fillText(f.txt, 0, 0); g.restore();
  }
  g.globalAlpha = 1;
  // overlays
  if (s.frozen > 0 || G.freezeFx > 0) { g.fillStyle = `rgba(150,215,255,${0.12 + G.freezeFx * 0.3})`; g.fillRect(fx, fy, fw, FIELD * c); }
  if (G.cannonFx > 0) { g.fillStyle = `rgba(255,240,200,${G.cannonFx * 0.6})`; g.fillRect(0, 0, L.W, L.H); }
  if (G.baseFlash > 0) { g.fillStyle = `rgba(255,40,60,${G.baseFlash * 0.35})`; g.fillRect(0, 0, L.W, L.H); }
  drawTray();
  drawTutorial();
  drawBanner();
}
function previewRows(cells) {
  const s = G.sim, rows = [];
  for (let r = FIELD; r < ROWS; r++) {
    let ok = true;
    for (let col = 0; col < COLS; col++) if (!s.blk(r, col) && !cells.some(q => q[0] === r && q[1] === col)) { ok = false; break; }
    if (ok) rows.push(r);
  }
  return rows;
}
function star(x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); }
function heart(x, y, s, col) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s * 0.35);
  g.bezierCurveTo(x - s * 0.6, y - s * 0.05, x - s * 0.3, y - s * 0.5, x, y - s * 0.18);
  g.bezierCurveTo(x + s * 0.3, y - s * 0.5, x + s * 0.6, y - s * 0.05, x, y + s * 0.35); g.fill();
}
function drawBase(W) {
  const y = L.baseY, h = L.baseH;
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#8b93a8'); gr.addColorStop(1, '#5b6378');
  g.fillStyle = gr; g.fillRect(0, y + 6, L.W, h - 6);
  // crenellations
  g.fillStyle = '#a3abc0';
  const n = Math.ceil(L.W / 22);
  for (let i = 0; i < n; i++) if (i % 2 === 0) g.fillRect(i * 22, y, 22, 8);
  g.strokeStyle = 'rgba(40,45,60,.35)'; g.lineWidth = 1;
  for (let r = 0; r < 3; r++) for (let i = -1; i < L.W / 26 + 1; i++) { g.strokeRect(i * 26 + (r % 2) * 13, y + 8 + r * ((h - 8) / 3), 26, (h - 8) / 3); }
  // hearts
  const hs = 26, hx = L.bx + 20;
  for (let i = 0; i < 3; i++) {
    const on = i < G.sim.hearts;
    heart(hx + i * (hs + 6), y + h / 2 + 2, hs, 'rgba(0,0,0,.35)');
    heart(hx + i * (hs + 6), y + h / 2, hs, on ? '#ff4d5e' : '#4b5266');
    if (on) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(hx + i * (hs + 6) - hs * 0.18, y + h / 2 - hs * 0.12, hs * 0.08, 0, 7); g.fill(); }
  }
  if (G.mode === 'endless') {
    g.font = '900 15px "Trebuchet MS",sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    g.fillText(T('turnN', G.sim.turn), hx + 3 * (hs + 6), y + h / 2 + 2);
  }
}
function drawDeco(W, fx, fy, fw, fh, c) {
  const r = mulberry32(G.def.world * 17 + 3);
  for (let i = 0; i < 14; i++) {
    const x = fx + r() * fw, y = fy + r() * fh, s = c * (0.12 + r() * 0.12);
    g.globalAlpha = 0.55;
    switch (W.deco) {
      case 'flower': g.fillStyle = ['#fff', '#ffe36b', '#ff9fd0'][i % 3]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.26) * s * 0.5, y + Math.sin(k * 1.26) * s * 0.5, s * 0.4, 0, 7); g.fill(); } g.fillStyle = '#ffb547'; g.beginPath(); g.arc(x, y, s * 0.35, 0, 7); g.fill(); break;
      case 'leaf': g.fillStyle = ['#e8742c', '#c9452a', '#f0b040'][i % 3]; g.beginPath(); g.ellipse(x, y, s, s * 0.5, r() * 3, 0, 7); g.fill(); break;
      case 'cactus': g.fillStyle = '#5f9e4a'; rr(x - s * 0.3, y - s, s * 0.6, s * 1.6, s * 0.3); g.fill(); break;
      case 'snow': g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, s * 0.6, 0, 7); g.fill(); break;
      case 'reed': g.strokeStyle = '#2f5a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - s * 0.3, y - s * 1.5); g.moveTo(x, y); g.lineTo(x + s * 0.4, y - s * 1.3); g.stroke(); break;
      case 'crystal': g.fillStyle = ['#7ef0ff', '#d89bff'][i % 2]; g.beginPath(); g.moveTo(x, y - s * 1.2); g.lineTo(x + s * 0.5, y); g.lineTo(x, y + s * 0.4); g.lineTo(x - s * 0.5, y); g.fill(); break;
      case 'ember': g.fillStyle = '#ff7b2a'; g.beginPath(); g.arc(x, y + Math.sin(G.t * 2 + i) * 3, s * 0.4, 0, 7); g.fill(); break;
      case 'grave': g.fillStyle = '#8a9199'; rr(x - s * 0.5, y - s, s, s * 1.3, s * 0.5); g.fill(); break;
      case 'cloud': g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, s * 0.7, 0, 7); g.arc(x + s * 0.7, y + s * 0.1, s * 0.5, 0, 7); g.arc(x - s * 0.7, y + s * 0.1, s * 0.5, 0, 7); g.fill(); break;
      case 'torch': g.fillStyle = '#ffb547'; g.beginPath(); g.arc(x, y, s * 0.35 * (0.8 + 0.2 * Math.sin(G.t * 9 + i)), 0, 7); g.fill(); break;
    }
    g.globalAlpha = 1;
  }
}

/* ---- tray ---- */
function slotRect(i) { return { x: i * L.slotW, y: L.trayY, w: L.slotW, h: L.trayH }; }
function trayCell(p) { return Math.min(L.c * 0.62, (L.slotW - 14) / (p.s.wd + 0.2), (L.trayH - 14) / (p.s.ht + 0.2)); }
function drawPiece(p, cx, cy, cs, alpha) {
  const x0 = cx - p.s.wd * cs / 2, y0 = cy - p.s.ht * cs / 2;
  for (const [dr, dc] of p.s.cells) drawBlock(x0 + dc * cs, y0 + dr * cs, cs, p.m, 1, 0, alpha);
}
function drawTray() {
  const s = G.sim;
  g.fillStyle = 'rgba(10,14,30,.35)'; g.fillRect(0, L.trayY - 2, L.W, L.trayH + 2);
  for (let i = 0; i < 3; i++) {
    const p = s.tray[i]; if (!p) continue;
    if (G.drag && G.drag.ti === i) continue;
    const r = slotRect(i), cs = trayCell(p);
    const pop = G.trayPop[i] < 1 ? easeBack(Math.min(1, G.trayPop[i])) : 1;
    const can = s.anyFit(p.s);
    g.save(); g.translate(r.x + r.w / 2, r.y + r.h / 2); g.scale(pop, pop);
    drawPiece(p, 0, 0, cs, can && !G.busy ? 1 : 0.4);
    g.restore();
  }
  if (G.drag) {
    const d = G.drag, cs = lerp(trayCell(d.piece), L.c, d.scale);
    drawPiece(d.piece, d.px, d.py, cs, 1);
  }
}

/* ---- tutorial & banners ---- */
function hint(txt, y) {
  g.font = '900 15px "Trebuchet MS",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.min(L.W - 20, g.measureText(txt).width + 28);
  g.fillStyle = 'rgba(20,24,44,.88)'; rr(L.W / 2 - w / 2, y - 17, w, 34, 17); g.fill();
  g.strokeStyle = '#ffd23f'; g.lineWidth = 2; g.stroke();
  g.fillStyle = '#fff'; g.fillText(txt, L.W / 2, y + 1, L.W - 30);
}
function drawTutorial() {
  if (G.state !== 'play' || UI.modalOpen()) return;
  const y = L.wallY - 22;
  if (G.tut === 1) {
    hint(T('tut1'), y);
    if (!G.drag) {
      const k = (G.t % 1.8) / 1.4, a = slotRect(0);
      const p0 = { x: a.x + a.w / 2, y: a.y + a.h / 2 }, p1 = { x: L.bx + L.c * 2, y: L.by + (ROWS - 0.5) * L.c };
      const e = easeOut(clamp(k, 0, 1)), hx = lerp(p0.x, p1.x, e), hy = lerp(p0.y, p1.y, e);
      g.globalAlpha = k > 1 ? 0 : 1; drawHand(hx, hy); g.globalAlpha = 1;
    }
  } else if (G.tut === 2) hint(T('tut2'), y);
  else if (G.tut === 3) hint(T('tut3'), y);
  else if (G.tut === 4) hint(T('tut4'), y);
  else if (G.mode === 'level' && G.n === 2 && G.sim.turn < 4 && G.sim.upcoming().length) hint(T('tutRed'), L.by + L.c * 1.6);
}
function drawHand(x, y) {
  g.save(); g.translate(x, y); g.rotate(-0.35);
  g.fillStyle = '#fff'; g.strokeStyle = '#2b2f45'; g.lineWidth = 2.5;
  rr(-9, -4, 20, 26, 8); g.fill(); g.stroke();
  rr(-6, -26, 9, 28, 4.5); g.fill(); g.stroke();
  g.restore();
}
function drawBanner() {
  const b = G.banner; if (!b) return;
  const k = b.t / 1.8; if (k >= 1) { G.banner = null; return; }
  const x = k < 0.15 ? lerp(-L.W / 2, L.W / 2, easeOut(k / 0.15)) : k > 0.85 ? lerp(L.W / 2, L.W * 1.5, (k - 0.85) / 0.15) : L.W / 2;
  const y = L.by + FIELD * L.c * 0.45;
  g.fillStyle = 'rgba(15,18,36,.75)'; g.fillRect(0, y - 34, L.W, b.small ? 78 : 64);
  g.font = '900 36px "Trebuchet MS",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 7; g.strokeStyle = '#1b2238'; g.lineJoin = 'round'; g.strokeText(b.big, x, y - 2); g.fillStyle = b.col; g.fillText(b.big, x, y - 2);
  if (b.small) { g.font = '800 16px "Trebuchet MS",sans-serif'; g.fillStyle = '#ffe2b8'; g.fillText(b.small, x, y + 28); }
}

/* ---- per-frame animation state ---- */
function update(dt) {
  G.t += dt;
  if (G.state === 'play' || G.state === 'over') runTimers(dt);
  G.shake *= Math.pow(0.002, dt);
  G.baseFlash = Math.max(0, G.baseFlash - dt * 1.5);
  G.freezeFx = Math.max(0, G.freezeFx - dt * 1.2);
  G.repairFx = Math.max(0, G.repairFx - dt * 1.2);
  G.cannonFx = Math.max(0, G.cannonFx - dt * 2.5);
  for (let i = 0; i < 3; i++) G.trayPop[i] = Math.min(1, G.trayPop[i] + dt * (3.2 - i * 0.4));
  for (const k in G.blockFx) { const f = G.blockFx[k]; if (f.d > 0) f.d -= dt; else f.pop = Math.min(1, f.pop + dt * 6); if (f.hit) f.hit = Math.max(0, f.hit - dt * 3); }
  for (const b of G.beams) b.t += dt;
  G.beams = G.beams.filter(b => b.t < 0.5);
  for (const r of G.rings) r.t += dt;
  G.rings = G.rings.filter(r => r.t < 0.5);
  for (const p of G.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.vx *= 0.98; }
  G.parts = G.parts.filter(p => p.t < p.life);
  for (const f of G.floats) f.t += dt;
  G.floats = G.floats.filter(f => f.t < f.life);
  if (G.banner) G.banner.t += dt;
  if (G.sim) {
    const live = {};
    for (const e of G.sim.enemies) live[e.id] = e;
    for (const id in G.vis) {
      const v = G.vis[id], e = live[id];
      v.born = Math.min(1, v.born + dt * 4);
      v.flash = Math.max(0, v.flash - dt * 4);
      v.lunge = Math.max(0, v.lunge - dt * 4);
      if (e) { v.x += (e.c - v.x) * Math.min(1, dt * 12); v.y += (e.r - v.y) * Math.min(1, dt * 10); }
      else if (v.breach) { v.y += dt * 8; }
      if (v.dying) { v.dying += dt * 3.5; if (v.dying >= 1) delete G.vis[id]; }
      else if (!e) v.dying = 0.001;
    }
    Snd.setTense(G.state === 'play' ? clamp((G.sim.danger() - 0.45) * 2, 0, 1) : 0);
  }
}
