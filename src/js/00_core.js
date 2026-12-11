'use strict';
/* ===== Rowfire – core helpers, save data, sound, haptics, ads ===== */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const rand = Math.random;
const rint = n => Math.floor(rand() * n);
const pick = a => a[rint(a.length)];
const IS_ANDROID = typeof window.Android !== 'undefined';
function todayStr(d = new Date()) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function fmt(n) { return Math.round(n).toLocaleString('en-US'); }

/* ---- colors ---- */
function hexRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function shade(h, amt) { const [r, g, b] = hexRgb(h); const f = v => Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt)); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function rgba(h, a) { const [r, g, b] = hexRgb(h); return `rgba(${r},${g},${b},${a})`; }

/* ---- save ---- */
const SAVE_KEY = 'rowfire_save_v1';
const DEFAULT_BOOST = { cannon: 2, repair: 2, freeze: 2 };
const DEFAULT_SAVE = { level: 1, stars: {}, coins: 100, boost: DEFAULT_BOOST, forge: 0, best: 0, sound: true, music: true, vibe: true, lang: '', daily: '', dstreak: 0, seen: {}, played: 0 };
let save;
try { save = Object.assign({}, DEFAULT_SAVE, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { save = Object.assign({}, DEFAULT_SAVE); }
save.boost = Object.assign({}, DEFAULT_BOOST, save.boost);
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { } }

function vibe(ms) {
  if (!save.vibe) return;
  try { if (IS_ANDROID) window.Android.vibrate(ms); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { }
}

/* ---- sound: everything is synthesized with Web Audio, no files ---- */
const Snd = (() => {
  let ctx = null, out, sfx, mus, noiseBuf, nextBeat = 0, step = 0, musicOn = true, tense = 0;
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ctx = new AC(); } catch (e) { return; }
    out = ctx.createGain(); out.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor(); out.connect(comp); comp.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.connect(out);
    mus = ctx.createGain(); mus.gain.value = 0; mus.connect(out);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setInterval(schedule, 60);
  }
  function tone(f, dur, o = {}) {
    if (!ctx) return; const dest = o.dest || sfx; if (dest === sfx && !save.sound) return;
    const t = ctx.currentTime + (o.when || 0), osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f * o.slide), t + dur);
    const v = o.vol || 0.2;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.attack || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(dest); osc.start(t); osc.stop(t + dur + 0.05);
  }
  function noise(dur, o = {}) {
    if (!ctx || !save.sound) return;
    const t = ctx.currentTime + (o.when || 0), s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.setValueAtTime(o.f || 1500, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(o.vol || 0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(sfx); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  // a light marching loop; gets a drum on top when enemies are close
  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    mus.gain.setTargetAtTime(save.music && musicOn ? 0.14 : 0, ctx.currentTime, 0.4);
    if (!save.music) { nextBeat = 0; return; }
    if (nextBeat < ctx.currentTime) nextBeat = ctx.currentTime + 0.05;
    const roots = [45, 41, 43, 40], minor = [0, 3, 7], mel = [0, 3, 5, 7, 10];
    while (nextBeat < ctx.currentTime + 0.25) {
      const bar = Math.floor(step / 8) % 4, s = step % 8, when = nextBeat - ctx.currentTime;
      if (s === 0 || s === 3 || s === 6) tone(N(roots[bar] - 12), 0.26, { type: 'triangle', vol: 0.24, when, dest: mus });
      if (s === 2 || s === 6) minor.forEach(c => tone(N(roots[bar] + 12 + c), 0.2, { type: 'sine', vol: 0.04, when, dest: mus }));
      if (Math.random() < 0.34) tone(N(69 + mel[rint(5)] + (rand() < 0.2 ? 12 : 0)), 0.24, { type: 'square', vol: 0.018, when, dest: mus });
      if (tense > 0.3 && (s === 0 || s === 4)) tone(70, 0.12, { type: 'sine', vol: 0.3 * tense, when, dest: mus, slide: 0.5 });
      nextBeat += 0.24; step++;
    }
  }
  return {
    init, tone, N,
    suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
    resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); },
    setMusic(on) { musicOn = on; },
    setTense(v) { tense = v; },
    click() { tone(900, 0.05, { type: 'triangle', vol: 0.12 }); },
    button() { tone(660, 0.07, { type: 'triangle', vol: 0.14 }); tone(990, 0.08, { type: 'triangle', vol: 0.1, when: 0.04 }); },
    pickup() { tone(480, 0.09, { vol: 0.12, slide: 1.6 }); },
    place(m) {
      if (m === 'iron') { tone(260, 0.12, { type: 'square', vol: 0.08, slide: 0.7 }); tone(1800, 0.12, { type: 'triangle', vol: 0.06, when: 0.01 }); }
      else if (m === 'stone') { tone(150, 0.12, { type: 'triangle', vol: 0.32, slide: 0.6 }); noise(0.08, { f: 1200, vol: 0.18 }); }
      else { tone(230, 0.09, { type: 'triangle', vol: 0.3, slide: 0.7 }); noise(0.05, { f: 2600, vol: 0.1 }); }
    },
    fire(n, combo) {
      tone(1400, 0.5, { type: 'sawtooth', vol: 0.08, slide: 0.15 });
      tone(90, 0.5, { type: 'sine', vol: 0.4, slide: 0.4 });
      noise(0.45, { f: 6000, f2: 400, vol: 0.25 });
      const base = [72, 76, 79, 84, 88, 91];
      for (let i = 0; i < Math.min(2 + n + combo, 6); i++) tone(N(base[i]), 0.2, { type: 'triangle', vol: 0.1, when: 0.05 + i * 0.05 });
    },
    hit() { tone(520, 0.08, { type: 'square', vol: 0.05, slide: 0.5 }); },
    pop() { tone(700, 0.12, { vol: 0.16, slide: 2 }); noise(0.08, { f: 3000, vol: 0.08 }); },
    thump() { tone(110, 0.12, { type: 'triangle', vol: 0.3, slide: 0.6 }); noise(0.06, { f: 900, vol: 0.12 }); },
    crumble() { noise(0.35, { f: 1800, f2: 200, vol: 0.32 }); tone(90, 0.25, { vol: 0.2, slide: 0.5 }); },
    boom() { tone(120, 0.5, { type: 'sawtooth', vol: 0.2, slide: 0.25 }); noise(0.6, { f: 1400, f2: 90, vol: 0.45 }); },
    baseHit() { tone(200, 0.35, { type: 'sawtooth', vol: 0.14, slide: 0.4 }); noise(0.3, { f: 800, vol: 0.3 }); },
    spawn() { tone(300, 0.12, { type: 'triangle', vol: 0.05, slide: 1.4 }); },
    warn() { tone(880, 0.08, { type: 'square', vol: 0.04 }); tone(880, 0.08, { type: 'square', vol: 0.04, when: 0.14 }); },
    freeze() { [96, 91, 88, 84].forEach((n, i) => tone(N(n), 0.3, { vol: 0.08, when: i * 0.05 })); noise(0.5, { f: 7000, ft: 'highpass', vol: 0.1 }); },
    repair() { [0, 0.1, 0.2].forEach(w => { tone(1300, 0.06, { type: 'square', vol: 0.05, when: w }); noise(0.04, { f: 5000, ft: 'highpass', vol: 0.08, when: w }); }); [72, 79, 84].forEach((n, i) => tone(N(n), 0.25, { type: 'triangle', vol: 0.1, when: 0.3 + i * 0.07 })); },
    coin() { tone(N(88), 0.08, { type: 'square', vol: 0.05 }); tone(N(95), 0.25, { type: 'square', vol: 0.05, when: 0.07 }); },
    win() { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone(N(n), 0.38, { type: 'triangle', vol: 0.15, when: i * 0.09 })); },
    star(i) { tone(N(76 + i * 4), 0.3, { type: 'triangle', vol: 0.15 }); tone(N(88 + i * 4), 0.3, { vol: 0.08, when: 0.05 }); },
    fail() { [67, 63, 60, 55].forEach((n, i) => tone(N(n), 0.42, { type: 'triangle', vol: 0.15, when: i * 0.16 })); },
    error() { tone(170, 0.14, { type: 'square', vol: 0.07 }); tone(140, 0.14, { type: 'square', vol: 0.07, when: 0.1 }); },
    wave() { [57, 60, 64].forEach((n, i) => tone(N(n), 0.3, { type: 'sawtooth', vol: 0.05, when: i * 0.12 })); },
  };
})();

/* ---- ads: real AdMob through the Android bridge, a 2 s simulation in a browser ---- */
const Ads = {
  rewardCb: null, endCb: null, simCount: 0,
  rewardedReady() {
    if (IS_ANDROID) { try { return !!window.Android.rewardedReady(); } catch (e) { return false; } }
    return true;
  },
  banner(on) { if (IS_ANDROID) try { window.Android.setBanner(!!on); } catch (e) { } },
  privacyRequired() { if (IS_ANDROID) try { return !!window.Android.privacyRequired(); } catch (e) { } return false; },
  showPrivacy() { if (IS_ANDROID) try { window.Android.showPrivacy(); } catch (e) { } },
};
/** Rewarded video. cb(true) when the reward was earned. */
function showRewardedAd(rewardType, cb) {
  if (IS_ANDROID) {
    if (!Ads.rewardedReady()) { toast(T('noVideo')); cb(false); return; }
    Ads.rewardCb = cb; Snd.suspend();
    try { window.Android.showRewarded(); } catch (e) { Ads.rewardCb = null; Snd.resume(); cb(false); }
  } else simAd('Rewarded video · ' + rewardType, () => cb(true));
}
/** Interstitial between levels (frequency capped natively: none before level 6, every 3 levels, 75 s gap). */
function showInterstitialAd(level, done) {
  if (IS_ANDROID) {
    Ads.endCb = done; Snd.suspend();
    try { window.Android.levelEnd(level); } catch (e) { Ads.endCb = null; Snd.resume(); done(); }
  } else {
    Ads.simCount++;
    if (level > 5 && Ads.simCount >= 3) { Ads.simCount = 0; simAd('Interstitial', done); } else done();
  }
}
window.__onReward = ok => { Snd.resume(); const cb = Ads.rewardCb; Ads.rewardCb = null; if (cb) setTimeout(() => cb(!!ok), 60); };
window.__onLevelEndDone = () => { Snd.resume(); const cb = Ads.endCb; Ads.endCb = null; if (cb) cb(); };
function simAd(kind, done) {
  const el = $('#adsim'); el.querySelector('.k').textContent = kind;
  el.classList.remove('hidden', 'run'); void el.offsetWidth; el.classList.add('run');
  setTimeout(() => { el.classList.add('hidden'); done(); }, 2000);
}

let toastT = 0;
function toast(html, ms = 1700) {
  const t = $('#toast'); t.innerHTML = html; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}
