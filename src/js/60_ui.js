/* ===== DOM screens, modals, icons ===== */
const ICONS = {
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc93f" stroke="#c98a00" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="#e0a400" stroke-width="1.6"/><path d="M10 9h4l-1 6h-2z" fill="#c98a00"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#ffc93f" stroke="#d18a00" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm8.4 2.1l-2-.4a6.7 6.7 0 00-.7-1.7l1.1-1.7-1.6-1.6-1.7 1.1c-.5-.3-1.1-.6-1.7-.7l-.4-2h-2.3l-.4 2c-.6.2-1.2.4-1.7.7L7.3 5.2 5.7 6.8l1.1 1.7c-.3.5-.6 1.1-.7 1.7l-2 .4v2.3l2 .4c.2.6.4 1.2.7 1.7l-1.1 1.7 1.6 1.6 1.7-1.1c.5.3 1.1.6 1.7.7l.4 2h2.3l.4-2c.6-.2 1.2-.4 1.7-.7l1.7 1.1 1.6-1.6-1.1-1.7c.3-.5.6-1.1.7-1.7l2-.4z" fill="#3a4266"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#7cc95a" stroke="#2f5a2a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="#2f5a2a" stroke-width="1.4"/><circle cx="17.5" cy="9" r="1.8" fill="#ff4d5e"/></svg>',
  infinity: '<svg viewBox="0 0 24 24"><path d="M6.5 8.5c-2 0-3.5 1.6-3.5 3.5s1.5 3.5 3.5 3.5c3.5 0 7.5-7 11-7 2 0 3.5 1.6 3.5 3.5s-1.5 3.5-3.5 3.5c-3.5 0-7.5-7-11-7z" fill="none" stroke="#ff7a2f" stroke-width="2.6"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z" fill="#ff9a4a" stroke="#a8461a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 10V7a3 3 0 016 0v3" fill="none" stroke="#a8461a" stroke-width="1.8"/></svg>',
  gift: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="5" rx="1" fill="#ff5d73" stroke="#9c1f36" stroke-width="1.4"/><rect x="5" y="14" width="14" height="7" fill="#ff7a8c" stroke="#9c1f36" stroke-width="1.4"/><path d="M12 9v12" stroke="#ffd23f" stroke-width="2.6"/><path d="M12 9c-2-4-6-4-5-1 .5 1.5 3 1 5 1zm0 0c2-4 6-4 5-1-.5 1.5-3 1-5 1z" fill="#ffd23f" stroke="#b07a00" stroke-width="1.2"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#3a4266" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  skull: '<svg viewBox="0 0 24 24"><path d="M12 3c-4.4 0-8 3.2-8 7.3 0 2.4 1.2 4.5 3 5.8V19a1 1 0 001 1h8a1 1 0 001-1v-2.9c1.8-1.3 3-3.4 3-5.8C20 6.2 16.4 3 12 3z" fill="#5fd64a" stroke="#2c6b22" stroke-width="1.5"/><circle cx="9" cy="11" r="2" fill="#1d1d2b"/><circle cx="15" cy="11" r="2" fill="#1d1d2b"/><path d="M10 17v2M14 17v2" stroke="#2c6b22" stroke-width="1.4"/></svg>',
  cannon: '<svg viewBox="0 0 24 24"><path d="M4 15l11-8 3 4-11 7z" fill="#4a5568" stroke="#1d2333" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8" cy="18" r="3.4" fill="#a8682f" stroke="#5b3517" stroke-width="1.4"/><circle cx="19.5" cy="5" r="2.2" fill="#ffb547"/><path d="M17 3l1 2M21.5 7l-2-.5M21 3l-1.4 1.4" stroke="#ff6a2a" stroke-width="1.4" stroke-linecap="round"/></svg>',
  hammer: '<svg viewBox="0 0 24 24"><rect x="10.5" y="8" width="3" height="13" rx="1.2" fill="#c98a4b" stroke="#6e3f17" stroke-width="1.3" transform="rotate(35 12 14)"/><rect x="5" y="3" width="11" height="6" rx="1.5" fill="#8796ad" stroke="#2f3746" stroke-width="1.4" transform="rotate(35 10 6)"/></svg>',
  snow: '<svg viewBox="0 0 24 24"><g stroke="#2f9be0" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" fill="none"/></g><circle cx="12" cy="12" r="2.4" fill="#bfe7ff" stroke="#2f9be0" stroke-width="1.4"/></svg>',
  anvil: '<svg viewBox="0 0 24 24"><path d="M3 7h13c0 2 2 3 5 3-1 2-4 3-6 3l-1 3h2v3H8v-3h2l-1-3C6 13 4 11 3 7z" fill="#6f7d92" stroke="#2f3746" stroke-width="1.4" stroke-linejoin="round"/><path d="M15 3l1 2M18 4l-1 1.6M12 4l1.6 1.2" stroke="#ff8a3d" stroke-width="1.6" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21C5 15.5 2 12.5 2 8.5 2 5.5 4.3 3.5 7 3.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 2.7 0 5 2 5 5 0 4-3 7-10 12.5z" fill="#ff4d5e" stroke="#a3132a" stroke-width="1.4"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
};
function svgi(k) { return `<span class="svgi">${ICONS[k] || ''}</span>`; }
function fillIcons() { $$('.svgi[data-i]').forEach(el => el.innerHTML = ICONS[el.dataset.i] || ''); }

const DAILY = [{ coins: 50 }, { boost: 'cannon', k: 1, coins: 30 }, { coins: 80 }, { boost: 'repair', k: 1, coins: 40 }, { boost: 'freeze', k: 1, coins: 60 }, { coins: 150 }, { boost: 'cannon', k: 2, coins: 250 }];
const FORGE_COST = [300, 800, 1800];

const UI = {
  cur: 'menu', closable: true, onClose: null,
  show(id) {
    ['menu', 'levels', 'shop'].forEach(s => $('#' + s).classList.toggle('hidden', s !== id));
    const game = id === 'game';
    $('#hud').classList.toggle('hidden', !game); $('#boosters').classList.toggle('hidden', !game);
    this.cur = id;
    Ads.banner(game);
    this.coins();
  },
  coins() { $$('.coinv').forEach(e => e.textContent = fmt(save.coins)); },
  menu() {
    this.closeModal(true);
    G.state = 'menu'; G.drag = null;
    this.show('menu');
    const lv = Math.min(save.level, MAX_LEVEL);
    $('#playLvl').textContent = save.level > MAX_LEVEL ? T('endless') : T('level', lv);
    $('#bestLine').textContent = save.best ? T('best', fmt(save.best)) : '';
    $('#dailyDot').classList.toggle('hidden', save.daily === todayStr());
  },
  levels() {
    this.show('levels');
    const list = $('#levelList'); list.innerHTML = '';
    let total = 0; for (const k in save.stars) total += save.stars[k];
    $('#starTotal').textContent = total;
    WORLDS.forEach((w, wi) => {
      const sec = document.createElement('div'); sec.className = 'world';
      sec.style.background = `linear-gradient(160deg, ${w.sky[0]}, ${w.ground2})`;
      let ws = 0; for (let n = wi * 10 + 1; n <= wi * 10 + 10; n++) ws += save.stars[n] || 0;
      sec.innerHTML = `<h3><span>${wi + 1}. ${T('worlds')[wi]}</span><small>★ ${ws}/30</small></h3><div class="lvgrid"></div>`;
      const grid = sec.querySelector('.lvgrid');
      for (let n = wi * 10 + 1; n <= wi * 10 + 10; n++) {
        const b = document.createElement('button');
        const locked = n > save.level, st = save.stars[n] || 0;
        b.className = 'lv' + (locked ? ' lock' : '') + (n === save.level ? ' cur' : '') + (n % 10 === 0 ? ' boss' : '');
        b.innerHTML = locked ? `<span class="svgi" style="width:20px;height:20px">${ICONS.lock}</span>` : `${n}<span class="st">${'★'.repeat(st)}<i>${'★'.repeat(3 - st)}</i></span>`;
        b.onclick = () => { if (locked) { Snd.error(); toast(T('lockedLv', save.level)); return; } Snd.button(); startLevel(n); };
        grid.appendChild(b);
      }
      list.appendChild(sec);
    });
    const cur = list.querySelector('.cur'); if (cur) setTimeout(() => cur.scrollIntoView({ block: 'center' }), 30);
  },
  shop() {
    this.show('shop');
    const list = $('#shopList');
    const bi = { cannon: 'cannon', repair: 'hammer', freeze: 'snow' };
    let h = `<div class="sec">${T('shopCoins')}</div>
      <div class="sitem"><div class="ic">${svgi('coin')}</div><div class="tx"><b>${T('freeCoins')}</b><small>${T('freeCoinsD')}</small></div><button class="btn ad small" id="freeCoins">${T('watch')}</button></div>
      <div class="sec">${T('shopBoost')}</div>`;
    for (const k of ['cannon', 'repair', 'freeze'])
      h += `<div class="sitem"><div class="ic">${svgi(bi[k])}</div><div class="tx"><b>${T('b_' + k)} ×${save.boost[k]}</b><small>${T('b_' + k + 'D')}</small></div><button class="btn green small" data-buy="${k}">3 · ${svgi('coin')}${BOOST_PRICE[k]}</button></div>`;
    const f = save.forge;
    h += `<div class="sec">${T('shopUpg')}</div>
      <div class="sitem"><div class="ic">${svgi('anvil')}</div><div class="tx"><b>${T('forge')}</b><small>${T('forgeD')}</small><div class="lvdots">${[0, 1, 2].map(i => `<i class="${i < f ? 'on' : ''}"></i>`).join('')}</div></div>
      ${f >= 3 ? `<button class="btn gray small" disabled>${T('maxed')}</button>` : `<button class="btn green small" id="buyForge">${svgi('coin')}${FORGE_COST[f]}</button>`}</div>`;
    list.innerHTML = h;
    list.querySelector('#freeCoins').onclick = () => showRewardedAd('coins', ok => { if (ok) { save.coins += 60; persist(); Snd.coin(); toast('+60 ' + svgi('coin')); this.coins(); } });
    list.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const k = b.dataset.buy, p = BOOST_PRICE[k];
      if (save.coins < p) { Snd.error(); toast(T('noCoins')); return; }
      save.coins -= p; save.boost[k] += 3; persist(); Snd.coin(); this.shop();
    });
    const bf = list.querySelector('#buyForge');
    if (bf) bf.onclick = () => {
      const p = FORGE_COST[save.forge];
      if (save.coins < p) { Snd.error(); toast(T('noCoins')); return; }
      save.coins -= p; save.forge++; persist(); Snd.repair(); this.shop();
    };
  },
  daily() {
    const today = todayStr();
    const y = new Date(); y.setDate(y.getDate() - 1);
    const claimed = save.daily === today;
    let streak = save.dstreak || 0;
    if (!claimed && save.daily !== todayStr(y)) streak = 0;
    const idx = claimed ? (streak - 1) % 7 : streak % 7;
    let h = `<h2>${T('dailyT')}</h2><p>${T('dailyP')}</p><div class="daygrid">`;
    DAILY.forEach((d, i) => {
      const cls = i < idx || (claimed && i === idx) ? 'done' : (!claimed && i === idx ? 'today' : '');
      h += `<div class="day ${cls}">${T('dayN', i + 1)}<b>${d.coins}</b>${d.boost ? svgi(d.boost === 'repair' ? 'hammer' : d.boost === 'freeze' ? 'snow' : 'cannon') + '×' + d.k : ''}</div>`;
    });
    h += '</div>';
    const d = DAILY[idx];
    const give = mult => {
      save.coins += d.coins * mult; if (d.boost) save.boost[d.boost] += d.k * mult;
      save.daily = today; save.dstreak = streak + 1; persist(); Snd.coin(); this.menu();
      toast(`+${d.coins * mult} ${svgi('coin')}`);
    };
    this.modal(h, claimed ? [{ label: T('comeBack'), cls: 'gray', fn: () => { } }] : [
      { label: T('claimX2'), cls: 'ad', fn: () => showRewardedAd('daily', ok => give(ok ? 2 : 1)) },
      { label: T('claim'), cls: 'small', fn: () => give(1) }], { close: true });
  },
  toggles() {
    const tg = (k, label) => `<button class="tg ${save[k] ? 'on' : ''}" data-k="${k}">${label}<i></i></button>`;
    return `<div class="toggles">${tg('sound', T('sound'))}${tg('music', T('music'))}${tg('vibe', T('vibration'))}
      <button class="tg" id="langBtn">${T('language')}<em>${T('langName')}</em></button></div>`;
  },
  bindToggles(card, rerender) {
    card.querySelectorAll('.tg[data-k]').forEach(el => el.onclick = () => { const k = el.dataset.k; save[k] = !save[k]; el.classList.toggle('on', save[k]); persist(); Snd.click(); });
    const lb = card.querySelector('#langBtn');
    if (lb) lb.onclick = () => { Snd.click(); this.langPicker(rerender); };
  },
  langPicker(after) {
    const opt = (k, label, on) => `<button class="tg ${on ? 'on' : ''}" data-l="${k}">${label}</button>`;
    let h = `<h2>${T('language')}</h2><div class="toggles langs">` + opt('', AUTO_LANG[LANG] || AUTO_LANG.en, !save.lang);
    for (const k of LANGS) h += opt(k, STR[k].langName, save.lang === k);
    h += '</div>';
    const card = this.modal(h, [], { close: true, onClose: after });
    card.querySelectorAll('[data-l]').forEach(el => el.onclick = () => {
      save.lang = el.dataset.l; persist(); LANG = detectLang(); applyLang(); Snd.click();
      this.closeModal(true); after();
    });
  },
  settings() {
    const btns = [{ label: T('howto'), cls: 'small', keep: true, fn: () => this.howto(() => this.settings()) }];
    if (Ads.privacyRequired()) btns.push({ label: T('privacy'), cls: 'small gray', fn: () => Ads.showPrivacy() });
    const card = this.modal(`<h2>${T('settings')}</h2>${this.toggles()}`, btns, { close: true });
    this.bindToggles(card, () => { this.closeModal(true); this.settings(); if (this.cur === 'menu') this.menu(); });
  },
  howto(after) {
    this.modal(`<h2>${T('howto')}</h2><canvas class="intro" width="600" height="300" id="introCv"></canvas><p style="text-align:left">${T('howtoP')}</p>`,
      [{ label: T('ok'), cls: 'green', fn: () => { save.seen.howto = 1; persist(); if (after) after(); } }]);
    drawIntroArt($('#introCv'), 'howto');
  },
  pause() {
    if (G.state !== 'play') return;
    G.state = 'paused'; G.drag = null;
    const card = this.modal(`<h2>${T('paused')}</h2>${this.toggles()}`, [
      { label: T('resume'), cls: 'green', fn: () => { G.state = 'play'; } },
      { row: [{ label: T('restart'), cls: 'small', fn: () => { const n = G.n, m = G.mode; startLevel(n, m); } },
      { label: T('menu'), cls: 'small gray', fn: () => this.menu() }] }],
      { close: true, onClose: () => { if (G.state === 'paused') G.state = 'play'; } });
    this.bindToggles(card, () => { this.closeModal(true); G.state = 'play'; this.pause(); });
  },
  modal(html, buttons = [], opts = {}) {
    const m = $('#modal'), card = $('#modalCard');
    card.innerHTML = (opts.close ? '<button class="close">✕</button>' : '') + html + '<div class="btns"></div>';
    const wrap = card.querySelector('.btns');
    const mk = b => {
      const el = document.createElement('button');
      el.className = 'btn ' + (b.cls || ''); el.innerHTML = b.label;
      el.onclick = () => { Snd.button(); if (!b.keep) this.closeModal(true); if (b.fn) b.fn(el); };
      return el;
    };
    for (const b of buttons) {
      if (b.row) { const r = document.createElement('div'); r.className = 'row'; b.row.forEach(x => r.appendChild(mk(x))); wrap.appendChild(r); }
      else wrap.appendChild(mk(b));
    }
    this.closable = !!opts.close; this.onClose = opts.onClose || null;
    if (opts.close) card.querySelector('.close').onclick = () => { Snd.click(); this.closeModal(); };
    m.classList.remove('hidden');
    return card;
  },
  closeModal(silent) {
    const m = $('#modal'); if (m.classList.contains('hidden')) return;
    m.classList.add('hidden');
    const cb = this.onClose; this.onClose = null;
    if (!silent && cb) cb();
  },
  modalOpen() { return !$('#modal').classList.contains('hidden'); },
  game() { this.closeModal(true); this.show('game'); this.hud(); },
  hud() {
    const s = G.sim; if (!s) return;
    $('#lvlName').textContent = G.mode === 'endless' ? T('endless') + ' · ' + T('endlessScore', fmt(s.kills * 10 + s.turn * 2)) : T('level', G.n) + ' · ' + T('worlds')[G.def.world];
    const bar = $('#waveBar i'), txt = $('#waveTxt');
    if (G.mode === 'level') {
      const done = s.totalEnemies ? (s.spawned - s.enemies.length) / s.totalEnemies : 0;
      bar.style.width = Math.round(clamp(done, 0, 1) * 100) + '%';
      const bossAlive = s.enemies.some(e => ENEMIES[e.t].boss);
      txt.textContent = bossAlive ? T('bossWave') : T('wave', Math.max(1, s.wave + 1), G.def.waves);
    } else { bar.style.width = '100%'; txt.textContent = T('kills', s.kills); }
    $('#leftCnt').textContent = G.mode === 'level' ? s.remaining() : s.enemies.length;
    $$('.boost').forEach(b => {
      const k = b.dataset.b, n = save.boost[k], c = b.querySelector('.cnt');
      c.textContent = n > 0 ? n : 'AD'; c.classList.toggle('ad', n <= 0);
      b.classList.toggle('used', G.boostTurn === s.turn);
    });
    this.coins();
  },
  intros(list) {
    if (!list.length) return;
    const k = list.shift(), prev = G.state;
    G.state = 'paused';
    const next = () => { save.seen[k] = 1; persist(); G.state = prev === 'paused' ? 'play' : prev; if (list.length) setTimeout(() => this.intros(list), 120); };
    if (k === 'howto') { this.howto(next); return; }
    const [name, desc] = T('i_' + k);
    let stats = '';
    if (MATS[k]) stats = `<p><b>${T('hp')}: ${MATS[k].hp}</b> · <b>${T('dmg')}: ${MATS[k].dmg}</b></p>`;
    this.modal(`<h2>${name}</h2><canvas class="intro" width="600" height="260" id="introCv"></canvas><p>${desc}</p>${stats}`, [{ label: T('ok'), cls: 'green', fn: next }]);
    drawIntroArt($('#introCv'), k);
  },
  boostOffer(id) {
    const prev = G.state; G.state = 'paused';
    const ic = id === 'repair' ? 'hammer' : id === 'freeze' ? 'snow' : 'cannon';
    this.modal(`<div class="svgi" style="width:64px;height:64px">${ICONS[ic]}</div><h2>${T('b_' + id)}</h2><p>${T('b_' + id + 'D')}</p>`, [
      { label: T('watchFree'), cls: 'ad', fn: () => showRewardedAd(id, ok => { G.state = prev; if (ok) useBoost(id, true); }) },
      { label: T('buy3', BOOST_PRICE[id]) + ' ' + svgi('coin'), cls: 'small', fn: () => { G.state = prev; const p = BOOST_PRICE[id]; if (save.coins < p) { toast(T('noCoins')); Snd.error(); return; } save.coins -= p; save.boost[id] += 3; persist(); Snd.coin(); this.hud(); } }],
      { close: true, onClose: () => { G.state = prev; } });
  },
  win(r) {
    const title = pick(T('win'));
    const card = this.modal(`<h2 class="win">${title}</h2><p>${T('level', r.n)}</p>
      <div class="bigstars">${svgi('star')}${svgi('star')}${svgi('star')}</div>
      <div class="reward">${svgi('coin')}<span id="winCoins">+${r.coins}</span></div>`, [
      { label: T('doubleBtn'), cls: 'ad', keep: true, fn: el => showRewardedAd('double', ok => { if (ok) { save.coins += r.coins; persist(); Snd.coin(); this.coins(); $('#winCoins').textContent = '+' + r.coins * 2; el.disabled = true; el.innerHTML = T('claimed'); } }) },
      { row: [{ label: T('menu'), cls: 'small gray', fn: () => showInterstitialAd(r.n, () => this.menu()) },
      { label: T('next') + ' ▶', cls: 'green', fn: () => showInterstitialAd(r.n, () => { if (r.n >= MAX_LEVEL) this.levels(); else startLevel(r.n + 1); }) }] }]);
    card.querySelectorAll('.bigstars .svgi').forEach((s, i) => { if (i < r.stars) setTimeout(() => { s.classList.add('on'); Snd.star(i); vibe(20); }, 350 + i * 300); });
  },
  lose() {
    const btns = [];
    if (G.revives < 1) btns.push({ label: T('reviveBtn'), cls: 'ad', fn: () => showRewardedAd('revive', ok => { if (ok) doRevive(); else this.lose(); }) });
    if (G.mode === 'endless') btns.push({ label: T('giveUp'), cls: 'small gray', fn: () => endEndless() });
    else btns.push({ row: [{ label: T('menu'), cls: 'small gray', fn: () => showInterstitialAd(G.n, () => this.menu()) }, { label: T('retry'), cls: 'green', fn: () => showInterstitialAd(G.n, () => startLevel(G.n)) }] });
    if (G.revives >= 1 && G.mode === 'endless') { endEndless(); return; }
    this.modal(`<h2 class="lose">${T('lose')}</h2><div class="svgi" style="width:70px;height:70px;opacity:.5">${ICONS.heart}</div><p>${G.revives < 1 ? T('loseP') : ''}</p>`, btns);
  },
  endlessOver(r) {
    this.modal(`<h2 class="win">${r.best ? T('newBest') : T('winEndless')}</h2><p>${T('endlessScore', fmt(r.score))}<br>${T('kills', r.kills)} · ${T('turns', r.turns)}</p>
      <div class="reward">${svgi('coin')}<span id="winCoins">+${r.coins}</span></div>`, [
      { label: T('doubleBtn'), cls: 'ad', keep: true, fn: el => showRewardedAd('double', ok => { if (ok) { save.coins += r.coins; persist(); Snd.coin(); $('#winCoins').textContent = '+' + r.coins * 2; el.disabled = true; el.innerHTML = T('claimed'); } }) },
      { row: [{ label: T('menu'), cls: 'small gray', fn: () => showInterstitialAd(10, () => this.menu()) }, { label: T('retry'), cls: 'green', fn: () => showInterstitialAd(10, () => startLevel(0, 'endless')) }] }]);
  },
};

/* small illustrations for intro cards and the logo */
function withCtx(ctx, fn) { const old = g; g = ctx; try { fn(); } finally { g = old; } }
function drawIntroArt(canvas, k) {
  const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
  withCtx(ctx, () => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#9fdcff'); bg.addColorStop(0.6, '#7cc95a'); bg.addColorStop(0.6, '#5b3f2c'); bg.addColorStop(1, '#4a3222');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const s = 70;
    if (MATS[k]) {
      for (let i = 0; i < 6; i++) drawBlock(W / 2 - 3 * s + i * s, H * 0.6 + 6, s, k, 1, i);
      for (let i = 0; i < 6; i++) { g.fillStyle = rgba(MATS[k].beam, 0.55); g.fillRect(W / 2 - 3 * s + i * s + s * 0.3, 0, s * 0.4, H * 0.6 + 6); }
    } else if (ENEMIES[k]) {
      for (let i = 0; i < 4; i++) drawBlock(W / 2 - 2 * s + i * s, H * 0.6 + 6, s, 'wood', 1, i);
      drawEnemy(k, W / 2, H * 0.36, k === 'king' ? 150 : 130, 0.3);
    } else {
      for (let i = 0; i < 8; i++) drawBlock(20 + i * 70, H * 0.62, 66, i % 3 === 0 ? 'stone' : 'wood', 1, i);
      for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(255,181,71,.55)'; g.fillRect(20 + i * 70 + 22, 0, 22, H * 0.62); }
      ['slime', 'imp', 'golem'].forEach((t, i) => drawEnemy(t, 120 + i * 180, H * 0.3, 80, i));
    }
  });
}
let logoT = 0;
function drawLogo(dt) {
  const c = $('#logoCv'); if (!c) return;
  logoT += dt;
  const ctx = c.getContext('2d'), W = c.width, H = c.height, s = 34;
  withCtx(ctx, () => {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    const x0 = W / 2 - 4 * s, y0 = H - s - 4;
    const k = (logoT % 2.4) / 2.4;
    for (let i = 0; i < 8; i++) drawBlock(x0 + i * s, y0, s, i % 4 === 1 ? 'iron' : i % 2 ? 'stone' : 'wood', 1, i);
    if (k < 0.25) for (let i = 0; i < 8; i++) { const m = MATS[i % 4 === 1 ? 'iron' : i % 2 ? 'stone' : 'wood']; g.fillStyle = rgba(m.beam, 0.8 * (1 - k / 0.25)); g.fillRect(x0 + i * s + s * 0.25, 0, s * 0.5, y0); }
    const show = k > 0.3;
    if (show) ['slime', 'imp', 'bat', 'golem'].forEach((t, i) => drawEnemy(t, x0 + (1 + i * 2) * s, 30 + ((k - 0.3) / 0.7) * (y0 - 70) * 0.6 + (i % 2) * 14, s * 1.05, logoT + i, { scale: Math.min(1, (k - 0.3) * 8) }));
  });
}
