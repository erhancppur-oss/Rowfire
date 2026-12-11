/* ===== debug-only store-screenshot scenes: #demoLEVEL.STEPS[.fire][.tr] (debug builds pass it with --es hash) ===== */
const Demo = {
  step(allowFire) {
    const s = G.sim;
    const danger = s.enemies.some(e => e.r >= FIELD - 1 && !e.fly); let best = null, bv = -1e9;
    for (let i = 0; i < 3; i++) {
      const p = s.tray[i]; if (!p) continue;
      for (let r = FIELD; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (!s.fits(p.s, r, c)) continue;
        const cells = p.s.cells.map(([a, b]) => [r + a, c + b]);
        const rows = previewRows(cells).length;
        let v = rows * (allowFire || danger ? 100 : -300) + r * 3 + Math.random() * 4;
        for (const [rr2] of cells) { let f = 0; for (let cc = 0; cc < COLS; cc++) if (s.blk(rr2, cc)) f++; v += f * f; }
        if (v > bv) { bv = v; best = [i, r, c]; }
      }
    }
    if (best) tryPlace(...best);
    return best;
  },
  pump(n) { for (let i = 0; i < n; i++) update(0.05); },
  run(h) {
    const parts = h.replace('#demo', '').split('.');
    const n = +parts[0], steps = +parts[1] || 0, fire = parts.includes('fire');
    if (parts.includes('tr')) { LANG = 'tr'; applyLang(); }
    save.seen = { howto: 1 }; for (const k in INTRO) save.seen[k] = 1;
    startLevel(n || 1, n ? 'level' : 'endless');
    G.banner = null; G.tut = 0;
    for (let k = 0; k < steps && !G.sim.over; k++) { Demo.step(false); Demo.pump(14); }
    if (fire) for (let k = 0; k < 30 && !G.sim.over; k++) { const f = G.sim.fires; Demo.step(true); if (G.sim.fires > f) { Demo.pump(3); break; } Demo.pump(14); }
    G.banner = null; G.busy = false; G.hold = true;
  },
};
