/* ===== static data: board, materials, enemies, worlds, level generator (no DOM here: also runs in node) ===== */
const COLS = 8, FIELD = 7, WALL = 6, ROWS = FIELD + WALL;
const MAX_LEVEL = 100;

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function wpick(w, r) { let s = 0; for (const k in w) s += w[k]; let x = r() * s; for (const k in w) { x -= w[k]; if (x <= 0) return k; } return Object.keys(w)[0]; }

/* block materials: hp = hits it can take, dmg = laser damage it deals when its row fires */
const MATS = {
  wood: { hp: 2, dmg: 1, col: '#c98a4b', beam: '#ffb547', unlock: 1 },
  stone: { hp: 4, dmg: 2, col: '#9aa6b5', beam: '#5fe3ff', unlock: 6 },
  iron: { hp: 7, dmg: 3, col: '#6f7d92', beam: '#ff5ce1', unlock: 12 },
};

/* enemies. spd = cells per turn, slow = only acts every 2nd turn, base = hearts lost if it gets through */
const ENEMIES = {
  slime: { hp: 1, dmg: 1, spd: 1, base: 1, col: '#5fd64a', unlock: 1, w: 10 },
  imp: { hp: 1, dmg: 1, spd: 2, base: 1, col: '#ff5a4f', unlock: 4, w: 4 },
  golem: { hp: 4, dmg: 2, spd: 1, slow: 1, base: 2, col: '#9aa3ad', unlock: 8, w: 3 },
  bat: { hp: 1, dmg: 0, spd: 1, fly: 1, base: 1, col: '#a46cf0', unlock: 14, w: 3 },
  bomb: { hp: 1, dmg: 3, spd: 1, bomb: 1, base: 2, col: '#3d4250', unlock: 18, w: 2 },
  knight: { hp: 3, dmg: 1, spd: 1, base: 1, col: '#4f8ef7', unlock: 24, w: 3 },
  blob: { hp: 2, dmg: 1, spd: 1, split: 1, base: 1, col: '#ff7ac8', unlock: 32, w: 2 },
  king: { hp: 10, dmg: 3, spd: 1, slow: 1, base: 3, col: '#8f4ad8', boss: 1, unlock: 10, w: 0 },
};
const INTRO = { imp: 4, stone: 6, golem: 8, king: 10, iron: 12, bat: 14, bomb: 18, knight: 24, blob: 32 };

/* pieces: pre-rotated (no rotation during play) */
const SHAPES = (() => {
  const S = [];
  const add = (id, cells, w) => S.push({ id, cells, w, n: cells.length, wd: Math.max(...cells.map(c => c[1])) + 1, ht: Math.max(...cells.map(c => c[0])) + 1 });
  add('1', [[0, 0]], 3);
  add('2h', [[0, 0], [0, 1]], 5); add('2v', [[0, 0], [1, 0]], 3);
  add('3h', [[0, 0], [0, 1], [0, 2]], 6); add('3v', [[0, 0], [1, 0], [2, 0]], 2.5);
  add('4h', [[0, 0], [0, 1], [0, 2], [0, 3]], 5); add('4v', [[0, 0], [1, 0], [2, 0], [3, 0]], 1.2);
  add('5h', [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], 2.4);
  add('o', [[0, 0], [0, 1], [1, 0], [1, 1]], 4);
  add('c1', [[0, 0], [0, 1], [1, 0]], 2); add('c2', [[0, 0], [0, 1], [1, 1]], 2); add('c3', [[0, 0], [1, 0], [1, 1]], 2); add('c4', [[0, 1], [1, 0], [1, 1]], 2);
  add('l1', [[0, 0], [1, 0], [1, 1], [1, 2]], 1.4); add('l2', [[0, 2], [1, 0], [1, 1], [1, 2]], 1.4); add('l3', [[0, 0], [0, 1], [0, 2], [1, 0]], 1.4); add('l4', [[0, 0], [0, 1], [0, 2], [1, 2]], 1.4);
  add('t1', [[0, 0], [0, 1], [0, 2], [1, 1]], 1.5); add('t2', [[0, 1], [1, 0], [1, 1], [1, 2]], 1.5);
  add('s1', [[0, 1], [0, 2], [1, 0], [1, 1]], 1.1); add('s2', [[0, 0], [0, 1], [1, 1], [1, 2]], 1.1);
  add('r23', [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], 1.6);
  return S;
})();
const SHAPE_BY_ID = {}; SHAPES.forEach(s => SHAPE_BY_ID[s.id] = s);

const WORLDS = [
  { name: 'meadow', sky: ['#8fd8ff', '#c9f1ff'], ground: '#7cc95a', ground2: '#5fae43', path: '#d9c38a', wall: '#5b3f2c', deco: 'flower' },
  { name: 'autumn', sky: ['#ffc48a', '#ffe7c2'], ground: '#d39445', ground2: '#b5762f', path: '#e3cf9a', wall: '#523425', deco: 'leaf' },
  { name: 'dunes', sky: ['#ffd56b', '#fff0b8'], ground: '#ecc36a', ground2: '#d6a74c', path: '#f5dc9c', wall: '#6b4a2a', deco: 'cactus' },
  { name: 'frost', sky: ['#a7c8ff', '#e6f1ff'], ground: '#e9f4ff', ground2: '#c4dcf4', path: '#ffffff', wall: '#3f5373', deco: 'snow' },
  { name: 'swamp', sky: ['#7fae8c', '#c6e2c4'], ground: '#5f8f55', ground2: '#4a7343', path: '#8a9b62', wall: '#3a3a2a', deco: 'reed' },
  { name: 'caves', sky: ['#4b3f8f', '#8172c9'], ground: '#5d5488', ground2: '#4a4170', path: '#7f77ad', wall: '#2c2648', deco: 'crystal' },
  { name: 'lava', sky: ['#ff7b4a', '#ffc27a'], ground: '#5b3a35', ground2: '#46292a', path: '#7c5245', wall: '#2c1a1a', deco: 'ember' },
  { name: 'moor', sky: ['#55607d', '#9aa4c0'], ground: '#4c5a4a', ground2: '#3b4739', path: '#6d7563', wall: '#25291f', deco: 'grave' },
  { name: 'sky', sky: ['#7fa8ff', '#ffd6f0'], ground: '#b9e6ff', ground2: '#93cff2', path: '#f4fbff', wall: '#46557a', deco: 'cloud' },
  { name: 'keep', sky: ['#2b1d4a', '#6a3f8a'], ground: '#3d3354', ground2: '#2d2640', path: '#584d74', wall: '#1a1426', deco: 'torch' },
];

/** Builds level n (1..MAX_LEVEL). n = 0 is Endless (spawns are generated on the fly). */
function levelDef(n) {
  const r = mulberry32(n * 7919 + 13);
  const world = Math.min(WORLDS.length - 1, Math.floor((n - 1) / 10));
  const boss = n % 10 === 0;
  // material mix
  const mats = { wood: 1 };
  if (n >= MATS.stone.unlock) { mats.wood = 6; mats.stone = 3 + n * 0.02; }
  if (n >= MATS.iron.unlock) { mats.wood = Math.max(3, 6 - n * 0.03); mats.iron = 0.9 + n * 0.012; }
  if (n === MATS.stone.unlock) mats.stone = 6;
  if (n === MATS.iron.unlock) mats.iron = 4;
  // enemy pool
  const pool = {};
  for (const k in ENEMIES) { const e = ENEMIES[k]; if (!e.boss && n >= e.unlock) pool[k] = e.w; }
  for (const k in INTRO) if (INTRO[k] === n && pool[k]) pool[k] = 14; // show the newcomer a lot
  if (n > 40) pool.slime = 6;
  // pacing (tuned with tools/sim.js)
  let count, waves, gap, rest;
  if (n === 1) { count = 4; waves = 2; gap = 3; rest = 5; }
  else if (n === 2) { count = 6; waves = 2; gap = 2.6; rest = 5; }
  else if (n === 3) { count = 8; waves = 3; gap = 2.4; rest = 5; }
  else {
    count = Math.round(6 + n * 0.5 + Math.max(0, n - 40) * 0.08);
    waves = n < 15 ? 3 : n < 45 ? 4 : 5;
    gap = Math.max(0.62, 2.0 - n * 0.017);
    rest = Math.max(3, 6 - Math.floor(n / 25));
  }
  const hpAll = Math.max(0, Math.floor((n - 10) / 35)), hpBonus = n >= 55 ? 1 : 0;
  const spawns = [];
  let turn = 1, lastC = -1;
  const per = Math.ceil(count / waves);
  let made = 0;
  for (let w = 0; w < waves; w++) {
    const k = Math.min(per + (w === waves - 1 ? 1 : 0), count - made);
    let t = turn;
    for (let i = 0; i < k; i++) {
      let c; do c = Math.floor(r() * COLS); while (c === lastC && r() < 0.8);
      lastC = c;
      const type = wpick(pool, r);
      const s = { turn: Math.round(t), c, t: type, wave: w };
      const extra = (type === 'bat' || type === 'bomb' ? Math.min(1, hpAll) : hpAll) + (type === 'golem' || type === 'knight' ? hpBonus : 0);
      if (extra) s.hp = ENEMIES[type].hp + extra;
      spawns.push(s);
      t += gap * (0.7 + r() * 0.6);
      made++;
    }
    turn = Math.round(t) + rest;
  }
  if (boss) spawns.push({ turn: turn - rest + 2, c: 3 + Math.floor(r() * 2), t: 'king', hp: Math.round(6 + n * 0.08), wave: waves - 1 });
  spawns.sort((a, b) => a.turn - b.turn);
  return { n, world, mats, pool, spawns, waves, boss, seed: n * 31 + 7, easy: n <= 3 };
}

/* Endless: an ever faster stream drawn from everything */
function endlessSpawns(turn, r) {
  const out = [];
  const lvl = Math.min(100, 6 + turn * 0.6);
  const pool = {};
  for (const k in ENEMIES) { const e = ENEMIES[k]; if (!e.boss && lvl >= e.unlock) pool[k] = e.w; }
  const rate = Math.min(1.6, 0.4 + turn * 0.008);
  let k = Math.floor(rate) + (r() < rate % 1 ? 1 : 0);
  if (turn % 6 === 5) k = 0; // breathing room
  for (let i = 0; i < k; i++) out.push({ turn, c: Math.floor(r() * COLS), t: wpick(pool, r) });
  if (turn > 0 && turn % 40 === 0) out.push({ turn, c: 3, t: 'king', hp: 8 + turn / 6 });
  return out;
}
function endlessMats(turn) { return { wood: 5, stone: 3 + turn * 0.01, iron: 1 + turn * 0.01 }; }
