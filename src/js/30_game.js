/* ===== game controller: turn flow, events -> effects, boosters, win/lose ===== */
const G = {
  state: 'menu', sim: null, def: null, mode: 'level', n: 1,
  drag: null, vis: {}, blockFx: {}, beams: [], parts: [], floats: [], rings: [], shake: 0, t: 0,
  timers: [], busy: false, tut: 0, revives: 0, boostTurn: -1, banner: null, trayPop: [0, 0, 0], baseFlash: 0, freezeFx: 0, repairFx: 0, cannonFx: 0, warnT: 0,
};
function later(ms, fn) { G.timers.push({ t: ms / 1000, fn }); }
function runTimers(dt) {
  if (!G.timers.length) return;
  for (const tm of G.timers.slice()) { tm.t -= dt; if (tm.t <= 0) { G.timers.splice(G.timers.indexOf(tm), 1); tm.fn(); } }
}

function endlessDef() { return { n: 0, world: Math.floor(Math.random() * WORLDS.length), mats: endlessMats(0), spawns: [], seed: Date.now() % 100000, easy: false }; }

function startLevel(n, mode = 'level') {
  G.mode = mode; G.n = n;
  G.def = mode === 'endless' ? endlessDef() : levelDef(n);
  G.sim = new Sim(G.def, { mode, forge: save.forge });
  G.vis = {}; G.blockFx = {}; G.beams = []; G.parts = []; G.floats = []; G.rings = []; G.timers = [];
  G.drag = null; G.busy = false; G.revives = 0; G.boostTurn = -1; G.banner = null; G.trayPop = [0, 0, 0];
  G.baseFlash = 0; G.freezeFx = 0; G.repairFx = 0; G.cannonFx = 0;
  G.tut = mode === 'level' && n === 1 ? 1 : 0;
  G.state = 'play';
  G.sim.ev = [];
  G.sim.spawnDue(); // turn-0 spawns (none in normal levels)
  handleEvents(G.sim.ev); G.sim.ev = [];
  save.played++; persist();
  UI.game();
  const intros = mode === 'level' ? Object.keys(INTRO).filter(k => INTRO[k] === n && !save.seen[k]) : [];
  if (mode === 'level' && n === 1 && !save.seen.howto) intros.unshift('howto');
  showBanner(mode === 'endless' ? T('endless') : T('level', n), WORLDS[G.def.world] ? T('worlds')[G.def.world] : '');
  if (intros.length) later(200, () => UI.intros(intros));
}

function showBanner(big, small, col) { G.banner = { big, small, t: 0, col: col || '#fff' }; }

/* ---- the player places a piece ---- */
function tryPlace(ti, r, c) {
  const s = G.sim;
  if (!s.place(ti, r, c)) return false;
  const fired = s.ev.some(e => e.k === 'fire');
  handleEvents(s.ev); s.ev = [];
  if (G.tut === 1) G.tut = 2;
  if (fired && G.tut === 2) { G.tut = 3; G.tutT = 0; }
  if (s.over) { afterTurn(); return true; }
  G.busy = true;
  later(fired ? 430 : 170, () => {
    s.enemyPhase();
    handleEvents(s.ev); s.ev = [];
    later(220, () => { G.busy = false; afterTurn(); });
  });
  return true;
}
function afterTurn() {
  const s = G.sim;
  UI.hud();
  if (s.over) return;
  if (G.tut === 3) { G.tutT = (G.tutT || 0) + 1; if (G.tutT > 3) G.tut = 4; }
  else if (G.tut === 4) { G.tutT++; if (G.tutT > 7) G.tut = 0; }
  if (!s.canMove()) {
    toast(T('stuck'), 1500); Snd.error(); G.busy = true;
    later(900, () => { s.pass(); handleEvents(s.ev); s.ev = []; later(250, () => { G.busy = false; afterTurn(); }); });
  }
  if (s.upcoming().length) Snd.warn();
}

/* ---- sim events -> animation, sound, particles ---- */
function cellCenter(r, c) { return { x: L.bx + (c + 0.5) * L.c, y: L.by + (r + 0.5) * L.c }; }
function handleEvents(list) {
  const s = G.sim;
  for (const e of list) {
    switch (e.k) {
      case 'place': {
        e.cells.forEach(([r, c], i) => { G.blockFx[r * COLS + c] = { pop: 0, d: i * 0.02 }; });
        Snd.place(e.m); vibe(10);
        break;
      }
      case 'fire': {
        G.beams.push({ row: e.row, mats: e.mats, t: 0 });
        G.shake = Math.max(G.shake, 10 + e.combo * 4);
        if (e.combo && list.find(x => x.k === 'fire') === e) {
          const n = e.combo;
          Snd.fire(n, 0); vibe(45 + n * 15);
          const p = cellCenter(e.row, 0);
          floatText(n >= 3 ? T('tri') : n === 2 ? T('dbl') : T('fire'), L.bx + L.bw / 2, p.y - L.c * 0.2, { size: n > 1 ? 40 : 34, col: '#ffd23f', pop: true, life: 1.1 });
        }
        for (let c = 0; c < COLS; c++) {
          const p = cellCenter(e.row, c), m = MATS[e.mats[c]];
          burst(p.x, p.y, m.beam, 6, 220); burst(p.x, p.y, m.col, 4, 160, 'chunk');
        }
        break;
      }
      case 'hit': {
        const v = G.vis[e.id]; if (v) { v.flash = 1; v.hp = Math.max(0, v.hp - e.d); }
        const p = cellCenter(e.r, e.c);
        floatText('-' + e.d, p.x + (Math.random() - 0.5) * 10, p.y - L.c * 0.3, { size: 20, col: '#fff', life: 0.7 });
        if (e.how === 'laser') Snd.hit();
        break;
      }
      case 'kill': {
        const v = G.vis[e.id]; if (v) v.dying = 0.001;
        const p = cellCenter(e.r, e.c);
        burst(p.x, p.y, ENEMIES[e.t].col, 14, 260); burst(p.x, p.y, '#fff', 6, 160, 'star');
        Snd.pop();
        break;
      }
      case 'spawn': {
        G.vis[e.id] = { id: e.id, t: e.t, x: e.c, y: e.split ? e.r : e.r - 1.2, hp: 0, max: 0, flash: 0, born: 0, lunge: 0, fly: !!ENEMIES[e.t].fly, ph: Math.random() * 6 };
        const se = s.enemies.find(x => x.id === e.id); if (se) { G.vis[e.id].hp = se.hp; G.vis[e.id].max = se.max; }
        if (!e.split) Snd.spawn();
        break;
      }
      case 'move': break;
      case 'attack': {
        const v = G.vis[e.id]; if (v) v.lunge = 1;
        const f = G.blockFx[e.r * COLS + e.c] || (G.blockFx[e.r * COLS + e.c] = { pop: 1, d: 0 }); f.hit = 1;
        const p = cellCenter(e.r, e.c); burst(p.x, p.y - L.c * 0.4, '#d7c2a0', 5, 120, 'chunk');
        Snd.thump(); vibe(12);
        break;
      }
      case 'crack': { const f = G.blockFx[e.r * COLS + e.c] || (G.blockFx[e.r * COLS + e.c] = { pop: 1, d: 0 }); f.hit = 1; break; }
      case 'crumble': {
        const p = cellCenter(e.r, e.c); burst(p.x, p.y, MATS[e.m].col, 12, 200, 'chunk');
        delete G.blockFx[e.r * COLS + e.c];
        Snd.crumble(); G.shake = Math.max(G.shake, 5);
        break;
      }
      case 'explode': {
        const v = G.vis[e.id]; if (v) v.dying = 0.001;
        const p = cellCenter(e.r - 0.5, e.c);
        burst(p.x, p.y, '#ffb547', 22, 320); burst(p.x, p.y, '#555', 12, 200, 'chunk');
        G.rings.push({ x: p.x, y: p.y, t: 0, col: '#ffb547', r: L.c * 2 });
        Snd.boom(); G.shake = 14; vibe(80);
        break;
      }
      case 'breach': {
        const v = G.vis[e.id]; if (v) { v.dying = 0.001; v.breach = 1; }
        G.baseFlash = 1; G.shake = 16; Snd.baseHit(); vibe(150);
        floatText('-' + '♥'.repeat(e.lost), L.bx + (e.c + 0.5) * L.c, L.baseY + L.baseH / 2, { size: 30, col: '#ff4d5e', pop: true, life: 1.2 });
        showBanner(T('breach'), '', '#ff6b6b');
        break;
      }
      case 'wave': {
        if (G.mode === 'level' && e.wave > 0) {
          const last = e.wave === G.def.waves - 1;
          showBanner(last ? T('lastWave') : T('waveIn', e.wave + 1), '', '#ffd23f'); Snd.wave();
        }
        break;
      }
      case 'boss': showBanner(T('bossIn'), '', '#ff7ad9'); Snd.boom(); G.shake = 12; vibe(100); break;
      case 'frozen': break;
      case 'cannon': G.cannonFx = 1; Snd.boom(); G.shake = 12; vibe(60); break;
      case 'repair': G.repairFx = 1; Snd.repair(); break;
      case 'freeze': G.freezeFx = 1; Snd.freeze(); break;
      case 'refill': G.trayPop = [0, 0, 0]; break;
      case 'pass': break;
      case 'revive': G.rings.push({ x: L.bx + L.bw / 2, y: L.baseY, t: 0, col: '#7dffb0', r: L.bw }); Snd.repair(); break;
      case 'win': G.state = 'over'; later(1000, onWin); break;
      case 'lose': G.state = 'over'; G.drag = null; later(900, onLose); break;
    }
  }
  if (UI.cur === 'game') UI.hud();
}

/* ---- particles & floating text ---- */
function burst(x, y, col, n, sp, kind = 'dot') {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = sp * (0.3 + Math.random() * 0.7);
    G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.3, life: 0.5 + Math.random() * 0.5, t: 0, col, kind, s: kind === 'chunk' ? 3 + Math.random() * 5 : 2 + Math.random() * 3, rot: Math.random() * 6 });
  }
  if (G.parts.length > 400) G.parts.splice(0, G.parts.length - 400);
}
function floatText(txt, x, y, o = {}) { G.floats.push(Object.assign({ txt, x, y, t: 0, life: 0.9, size: 22, col: '#fff' }, o)); }

/* ---- boosters ---- */
const BOOST_PRICE = { cannon: 120, repair: 90, freeze: 100 };
function useBoost(id, free) {
  const s = G.sim;
  if (G.state !== 'play' || G.busy || s.over) return;
  if (G.boostTurn === s.turn) { toast(T('boostUsed')); Snd.error(); return; }
  if (!free) { if (save.boost[id] <= 0) { UI.boostOffer(id); return; } save.boost[id]--; persist(); }
  G.boostTurn = s.turn;
  if (id === 'cannon') s.boostCannon();
  else if (id === 'repair') s.boostRepair();
  else s.boostFreeze();
  handleEvents(s.ev); s.ev = [];
  UI.hud();
}

/* ---- end of level ---- */
function onWin() {
  if (G.mode !== 'level') return;
  const n = G.n, stars = G.sim.hearts;
  const first = !save.stars[n];
  save.stars[n] = Math.max(save.stars[n] || 0, stars);
  if (save.level <= n) save.level = Math.min(MAX_LEVEL + 1, n + 1);
  const coins = 15 + stars * 5 + Math.floor(n / 4) + (G.def.boss ? 25 : 0) + (first ? 0 : -5);
  save.coins += coins; persist();
  Snd.win(); vibe(60);
  Ads.banner(false);
  UI.win({ n, stars, coins });
}
function onLose() {
  Snd.fail(); vibe(200);
  UI.lose();
}
function doRevive() {
  G.revives++;
  G.state = 'play';
  G.sim.revive();
  handleEvents(G.sim.ev); G.sim.ev = [];
  UI.hud();
}
function endEndless() {
  const s = G.sim, score = s.kills * 10 + s.turn * 2;
  const best = score > (save.best || 0);
  if (best) save.best = score;
  const coins = 10 + Math.floor(score / 40);
  save.coins += coins; persist();
  Ads.banner(false);
  UI.endlessOver({ score, best, coins, kills: s.kills, turns: s.turn });
}
