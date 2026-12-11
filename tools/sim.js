// Balancing harness: plays every level with a greedy 1-ply bot.
//   node tools/sim.js [from] [to] [reps]
// Browser: dist/sim.html (built by tools/build.py) runs SIM.range(a, b, reps) in the page.

function clone(s) {
  const c = Object.create(Object.getPrototypeOf(s));
  Object.assign(c, s);
  c.blocks = s.blocks.map(b => b && Object.assign({}, b));
  c.enemies = s.enemies.map(e => Object.assign({}, e));
  c.queue = s.queue.map(q => Object.assign({}, q));
  c.tray = s.tray.slice();
  c.ev = [];
  c.rng = () => 0.5;
  return c;
}
function evalState(s) {
  if (s.over === 'lose') return -1e7;
  if (s.over === 'win') return 1e7;
  let v = s.hearts * 3000 + s.kills * 60;
  for (const e of s.enemies) v -= Math.pow(e.r + 1, 1.6) * (e.hp + 1) * 2;
  for (let r = FIELD; r < ROWS; r++) { let f = 0; for (let c = 0; c < COLS; c++) if (s.blk(r, c)) f++; v += f * f * 0.9; }
  for (let c = 0; c < COLS; c++) {
    let has = false; for (let r = FIELD; r < ROWS; r++) if (s.blk(r, c)) has = true;
    if (!has && s.enemies.some(e => e.c === c && !e.fly)) v -= 40;
  }
  for (const b of s.blocks) if (b) v += b.hp;
  return v;
}
function botMove(s, skill) {
  let best = null, bv = -Infinity;
  for (let i = 0; i < 3; i++) {
    const p = s.tray[i]; if (!p) continue;
    for (let r = FIELD; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (!s.fits(p.s, r, c)) continue;
      const t = clone(s); t.place(i, r, c); t.enemyPhase();
      const v = evalState(t) + Math.random() * skill;
      if (v > bv) { bv = v; best = [i, r, c]; }
    }
  }
  return best;
}
function play(n, skill, seed) {
  const s = new Sim(levelDef(n), { rng: mulberry32(seed) });
  let guard = 0;
  while (!s.over && guard++ < 400) {
    const m = botMove(s, skill);
    if (!m) { s.pass(); continue; }
    s.place(...m);
    s.enemyPhase();
  }
  return { win: s.over === 'win', hearts: s.hearts, turns: s.turn };
}
const SIM = {
  play,
  range(a, b, reps = 6, skill = 0) {
    const out = [];
    for (let n = a; n <= b; n++) {
      let w = 0, h = 0, t = 0;
      for (let k = 0; k < reps; k++) { const r = play(n, skill, n * 1000 + k); if (r.win) { w++; h += r.hearts; } t += r.turns; }
      out.push(`${n}:${Math.round(100 * w / reps)}%/${w ? (h / w).toFixed(1) : '-'}h/${Math.round(t / reps)}t`);
    }
    return out.join('  ');
  },
};
