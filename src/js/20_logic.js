/* ===== turn-based rules (pure: no DOM, also used by tools/sim.js for balancing) =====
   One turn = the player places one piece. Full wall rows fire a laser up every column, then
   the enemies take one step (or hit the block in front of them), then new enemies arrive. */
class Sim {
  constructor(def, opts = {}) {
    this.def = def;
    this.mode = opts.mode || 'level';
    this.forge = opts.forge || 0;
    this.rng = opts.rng || Math.random;
    this.spawnRng = mulberry32((def.seed || 1) + 99);
    this.blocks = new Array(ROWS * COLS).fill(null);
    this.enemies = [];
    this.nextId = 1;
    this.turn = 0;
    this.hearts = 3;
    this.kills = 0;
    this.fires = 0;
    this.frozen = 0;
    this.queue = this.mode === 'endless' ? [] : def.spawns.map(s => Object.assign({}, s));
    this.totalEnemies = this.queue.length;
    this.spawned = 0;
    this.wave = -1;
    this.ev = [];
    this.over = null;
    this.tray = [null, null, null];
    this.placed = 0;
    if (this.mode === 'endless') this.genEndless();
    if (def.n === 1 && this.mode === 'level') this.tray = [this.mk('4h', 'wood'), this.mk('3h', 'wood'), this.mk('1', 'wood')];
    else this.refill();
  }

  /* ---- board helpers ---- */
  blk(r, c) { return r >= 0 && r < ROWS && c >= 0 && c < COLS ? this.blocks[r * COLS + c] : null; }
  setBlk(r, c, b) { this.blocks[r * COLS + c] = b; }
  enemyAt(r, c, air) { return this.enemies.find(e => e.r === r && e.c === c && (air === undefined || !!e.fly === air)); }
  anyEnemyAt(r, c) { return this.enemies.some(e => e.r === r && e.c === c); }

  /* ---- pieces ---- */
  mk(shapeId, m) { return { s: SHAPE_BY_ID[shapeId], m }; }
  matWeights() {
    const w = Object.assign({}, this.mode === 'endless' ? endlessMats(this.turn) : this.def.mats);
    if (w.stone) w.stone *= 1 + this.forge * 0.18;
    if (w.iron) w.iron *= 1 + this.forge * 0.25;
    return w;
  }
  genPiece() {
    const w = {};
    const n = this.def.n || 30;
    for (const s of SHAPES) {
      let x = s.w;
      if (this.def.easy) { if (/h$/.test(s.id)) x *= 2.2; if (s.n >= 4 && !/h$/.test(s.id)) x *= 0.4; }
      if (s.id === 'r23' && n < 8) x = 0;
      if (s.id === '5h' && n < 3) x = 0;
      w[s.id] = x;
    }
    return this.mk(wpick(w, this.rng), wpick(this.matWeights(), this.rng));
  }
  fits(s, r, c) {
    for (const [dr, dc] of s.cells) {
      const rr = r + dr, cc = c + dc;
      if (rr < FIELD || rr >= ROWS || cc < 0 || cc >= COLS) return false;
      if (this.blk(rr, cc) || this.anyEnemyAt(rr, cc)) return false;
    }
    return true;
  }
  anyFit(s) {
    for (let r = FIELD; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (this.fits(s, r, c)) return true;
    return false;
  }
  canMove() { return this.tray.some(p => p && this.anyFit(p.s)); }
  refill() {
    for (let i = 0; i < 3; i++) this.tray[i] = this.genPiece();
    for (let k = 0; k < 30 && !this.canMove(); k++) this.tray[k % 3] = this.genPiece();
    if (!this.canMove()) this.tray[0] = this.mk('1', this.tray[0].m);
    this.ev.push({ k: 'refill' });
  }

  /* ---- player move ---- */
  place(ti, r, c) {
    const p = this.tray[ti];
    if (!p || this.over || !this.fits(p.s, r, c)) return false;
    const cells = [];
    for (const [dr, dc] of p.s.cells) {
      const hp = MATS[p.m].hp;
      this.setBlk(r + dr, c + dc, { m: p.m, hp, max: hp, t: this.turn });
      cells.push([r + dr, c + dc]);
    }
    this.tray[ti] = null;
    this.placed++;
    this.ev.push({ k: 'place', cells, m: p.m });
    this.fire();
    if (this.tray.every(x => !x)) this.refill();
    return true;
  }
  fullRows() {
    const rows = [];
    for (let r = FIELD; r < ROWS; r++) { let ok = true; for (let c = 0; c < COLS; c++) if (!this.blk(r, c)) { ok = false; break; } if (ok) rows.push(r); }
    return rows;
  }
  fire() {
    const rows = this.fullRows();
    if (!rows.length) return 0;
    const bonus = rows.length > 1 ? 1 : 0;
    this.fires += rows.length;
    for (const row of rows) {
      const mats = [];
      for (let c = 0; c < COLS; c++) {
        const m = this.blk(row, c).m; mats.push(m);
        const dmg = MATS[m].dmg + bonus;
        for (const e of this.enemies.filter(e => e.c === c && e.r < row)) this.damage(e, dmg, 'laser');
      }
      this.ev.push({ k: 'fire', row, mats, combo: rows.length });
      for (let c = 0; c < COLS; c++) this.setBlk(row, c, null);
    }
    this.cleanup();
    this.checkEnd();
    return rows.length;
  }
  damage(e, d, how) {
    if (e.hp <= 0) return;
    e.hp -= d;
    this.ev.push({ k: 'hit', id: e.id, r: e.r, c: e.c, d, how });
  }
  cleanup() {
    const dead = this.enemies.filter(e => e.hp <= 0);
    if (!dead.length) return;
    this.enemies = this.enemies.filter(e => e.hp > 0);
    for (const e of dead) {
      this.kills++;
      this.ev.push({ k: 'kill', id: e.id, r: e.r, c: e.c, t: e.t });
      if (ENEMIES[e.t].split) {
        for (const dc of [-1, 1]) {
          const c = e.c + dc;
          if (c >= 0 && c < COLS && !this.enemyAt(e.r, c, false) && !this.blk(e.r, c)) this.addEnemy('slime', e.r, c, null, true);
        }
      }
    }
  }
  addEnemy(t, r, c, hp, fromSplit) {
    const T = ENEMIES[t];
    const e = { id: this.nextId++, t, r, c, hp: hp || T.hp, max: hp || T.hp, cd: 0, fly: !!T.fly };
    this.enemies.push(e);
    this.ev.push({ k: 'spawn', id: e.id, t, r, c, split: !!fromSplit });
    return e;
  }

  /* ---- enemy phase (runs after every placement) ---- */
  enemyPhase() {
    if (this.over) return;
    if (this.frozen > 0) { this.frozen--; this.ev.push({ k: 'frozen', left: this.frozen }); }
    else {
      const list = this.enemies.slice().sort((a, b) => b.r - a.r);
      for (const e of list) {
        if (e.hp <= 0 || !this.enemies.includes(e)) continue;
        const T = ENEMIES[e.t];
        if (T.slow) { e.cd ^= 1; if (!e.cd) continue; }
        for (let s = 0; s < T.spd; s++) {
          const nr = e.r + 1;
          if (nr >= ROWS) { this.breach(e); break; }
          const b = !e.fly && this.blk(nr, e.c);
          if (b) { this.attack(e, nr, e.c, b); break; }
          if (this.enemyAt(nr, e.c, e.fly)) break;
          e.r = nr;
          this.ev.push({ k: 'move', id: e.id, r: e.r, c: e.c });
        }
        if (this.hearts <= 0) break;
      }
      this.cleanup();
    }
    this.turn++;
    this.spawnDue();
    this.checkEnd();
  }
  breach(e) {
    const T = ENEMIES[e.t];
    this.hearts = Math.max(0, this.hearts - T.base);
    this.enemies = this.enemies.filter(x => x !== e);
    this.ev.push({ k: 'breach', id: e.id, c: e.c, lost: T.base });
  }
  attack(e, r, c, b) {
    const T = ENEMIES[e.t];
    if (T.bomb) {
      this.enemies = this.enemies.filter(x => x !== e);
      this.ev.push({ k: 'explode', id: e.id, r, c });
      this.hurtBlock(r, c, 99);
      for (const [dr, dc] of [[0, -1], [0, 1], [1, 0]]) this.hurtBlock(r + dr, c + dc, 2);
      for (const x of this.enemies.filter(x => Math.abs(x.r - r) <= 1 && Math.abs(x.c - c) <= 1)) this.damage(x, 2, 'bomb');
      return;
    }
    this.ev.push({ k: 'attack', id: e.id, r, c, d: T.dmg });
    this.hurtBlock(r, c, T.dmg);
  }
  hurtBlock(r, c, d) {
    const b = this.blk(r, c); if (!b) return;
    b.hp -= d;
    if (b.hp <= 0) { this.setBlk(r, c, null); this.ev.push({ k: 'crumble', r, c, m: b.m }); }
    else this.ev.push({ k: 'crack', r, c });
  }
  genEndless() {
    const want = this.turn + 2;
    while ((this.genTo || 0) < want) {
      this.genTo = (this.genTo || 0) + 1;
      for (const s of endlessSpawns(this.genTo, this.spawnRng)) this.queue.push(s);
    }
  }
  spawnDue() {
    if (this.mode === 'endless') this.genEndless();
    const due = this.queue.filter(s => s.turn <= this.turn);
    for (const s of due) {
      const air = !!ENEMIES[s.t].fly;
      let col = -1;
      for (let d = 0; d < COLS && col < 0; d++) for (const c of [s.c - d, s.c + d]) if (c >= 0 && c < COLS && !this.enemyAt(0, c, air)) { col = c; break; }
      if (col < 0) { s.turn = this.turn + 1; continue; }
      this.queue.splice(this.queue.indexOf(s), 1);
      if (s.wave !== undefined && s.wave > this.wave) { this.wave = s.wave; this.ev.push({ k: 'wave', wave: s.wave }); }
      this.spawned++;
      const e = this.addEnemy(s.t, 0, col, s.hp);
      if (ENEMIES[s.t].boss) this.ev.push({ k: 'boss', id: e.id });
    }
  }
  /** Columns where enemies will appear next turn (drawn as warnings). */
  upcoming() { return this.queue.filter(s => s.turn === this.turn + 1).map(s => ({ c: s.c, t: s.t })); }
  remaining() { return this.queue.length + this.enemies.length; }
  checkEnd() {
    if (this.over) return;
    if (this.hearts <= 0) { this.over = 'lose'; this.ev.push({ k: 'lose' }); return; }
    if (this.mode === 'level' && !this.queue.length && !this.enemies.length) { this.over = 'win'; this.ev.push({ k: 'win' }); }
  }
  /** No piece fits: a turn passes and the tray is replaced with pieces that fit. */
  pass() {
    this.ev.push({ k: 'pass' });
    this.enemyPhase();
    if (this.over) return;
    const small = ['1', '2h', '2v', '3h', 'c1', 'o'];
    for (let i = 0; i < 3; i++) {
      const fit = small.filter(id => this.anyFit(SHAPE_BY_ID[id]));
      this.tray[i] = fit.length ? this.mk(fit[Math.floor(this.rng() * fit.length)], wpick(this.matWeights(), this.rng)) : this.genPiece();
    }
    this.ev.push({ k: 'refill' });
  }
  danger() { let m = 0; for (const e of this.enemies) if (!e.fly || true) m = Math.max(m, e.r / (ROWS - 1)); return m; }

  /* ---- boosters / continue ---- */
  boostCannon() { for (const e of this.enemies.slice()) this.damage(e, 2, 'cannon'); this.ev.push({ k: 'cannon' }); this.cleanup(); this.checkEnd(); }
  boostRepair() {
    let n = 0;
    for (let i = 0; i < this.blocks.length; i++) { const b = this.blocks[i]; if (b && b.hp < b.max) { b.hp = b.max; n++; } }
    // and fortify: wood becomes stone
    for (let i = 0; i < this.blocks.length; i++) { const b = this.blocks[i]; if (b && b.m === 'wood') { b.m = 'stone'; b.hp = b.max = MATS.stone.hp; n++; } }
    this.ev.push({ k: 'repair', n });
    return n;
  }
  boostFreeze() { this.frozen += 2; this.ev.push({ k: 'freeze' }); }
  revive() {
    this.hearts = 2;
    this.over = null;
    for (const e of this.enemies.filter(e => e.r >= FIELD - 3)) { e.hp = 0; }
    this.ev.push({ k: 'revive' });
    this.cleanup();
    this.checkEnd();
  }
}
