/* ===== texts (English + Turkish) ===== */
const STR = {
  en: {
    tagline: 'Build the wall. Fill the row. FIRE!', play: 'PLAY', levels: 'Levels', endless: 'Endless', shop: 'Shop', daily: 'Daily Gift',
    level: 'Level {0}', wave: 'Wave {0}/{1}', bossWave: 'BOSS', best: 'Endless best: {0}', turnN: 'Turn {0}',
    settings: 'Settings', sound: 'Sound', music: 'Music', vibration: 'Vibration', language: 'Language', langName: 'English', privacy: 'Privacy options', howto: 'How to play',
    paused: 'Paused', resume: 'Resume', restart: 'Restart', menu: 'Menu', next: 'Next', retry: 'Try again', ok: 'Got it!', close: 'Close',
    win: ['Wall holds!', 'Victory!', 'Perfect defense!', 'Nobody gets through!'], winEndless: 'Run over', lose: 'The wall fell!',
    loseP: 'Enemies broke through. Watch a short video to get 2 hearts back and blast the closest enemies.',
    reviveBtn: 'Continue +2 ♥', giveUp: 'Give up', doubleBtn: 'Claim ×2', claimed: 'Claimed!',
    noVideo: 'No video available right now.<br>Please try again in a moment.', noCoins: 'Not enough coins',
    stuck: 'No room for any block!<br>A turn passes…', waveIn: 'WAVE {0}', bossIn: 'BOSS INCOMING!', lastWave: 'FINAL WAVE',
    fire: 'FIRE!', dbl: 'DOUBLE FIRE!', tri: 'TRIPLE FIRE!', breach: 'BREACH!',
    tut1: 'Drag a block into the wall zone', tut2: 'Fill a whole row: it FIRES up every column!', tut3: 'Every block you place = enemies take 1 step',
    tut4: 'Unfinished rows still work as a wall', tutRed: 'Red marks: enemies arrive there next turn',
    howtoP: '<b>1.</b> Drag blocks from the bottom into the wall zone.<br><b>2.</b> A full row FIRES a laser up every column and is used up.<br><b>3.</b> Unfinished rows block enemies and soak up hits.<br><b>4.</b> Every block you place, enemies take one step.<br><b>5.</b> Don\'t let them reach your castle!',
    lockedLv: 'Beat level {0} first!', stars: 'stars',
    b_cannon: 'Cannon', b_cannonD: 'Hits every enemy for 2 damage', b_repair: 'Repair', b_repairD: 'Repairs all blocks and turns wood into stone', b_freeze: 'Freeze', b_freezeD: 'Enemies freeze for 2 turns',
    boostGet: 'Out of {0}', watchFree: 'Free with video', buy3: 'Buy 3 · {0}', boostUsed: 'One booster per turn',
    shopBoost: 'Boosters', shopUpg: 'Upgrades', shopCoins: 'Coins', forge: 'Forge', forgeD: 'More stone & iron blocks', maxed: 'MAX', freeCoins: 'Free coins', freeCoinsD: 'Watch a video for +60 coins', watch: 'Watch',
    dailyT: 'Daily Gift', dailyP: 'Come back every day for bigger gifts!', claim: 'Claim', claimX2: 'Claim ×2', dayN: 'Day {0}', comeBack: 'Come back tomorrow!',
    endlessScore: 'Score: {0}', newBest: 'NEW BEST!', kills: 'Enemies: {0}', turns: 'Turns: {0}',
    worlds: ['Green Meadow', 'Autumn Woods', 'Sunny Dunes', 'Frost Peaks', 'Misty Swamp', 'Crystal Caves', 'Lava Fields', 'Haunted Moor', 'Sky Ruins', 'Shadow Keep'],
    i_slime: ['Slime', 'Slow and squishy. One step per turn.'], i_imp: ['Imp', 'Fast! Moves 2 cells every turn.'],
    i_golem: ['Rock Golem', 'Tough (4 HP) and hits hard, but only moves every other turn.'], i_bat: ['Bat', 'Flies OVER your wall! Only a fired row can stop it.'],
    i_bomb: ['Bomber', 'Explodes on contact and wrecks the blocks around it.'], i_knight: ['Knight', 'Armored: 3 HP. Use stone and iron rows!'],
    i_blob: ['Big Blob', 'Splits into two slimes when destroyed.'], i_king: ['Boss King', 'Huge HP. If he reaches your castle, it\'s over!'],
    i_stone: ['Stone blocks', 'Stronger walls (4 HP) and a stronger laser (2 damage).'], i_iron: ['Iron blocks', 'Toughest walls (7 HP) and the strongest laser (3 damage).'],
    hp: 'HP', dmg: 'Laser',
  },
  tr: {
    tagline: 'Duvarı ör. Satırı doldur. ATEŞ!', play: 'OYNA', levels: 'Bölümler', endless: 'Sonsuz', shop: 'Mağaza', daily: 'Günlük Hediye',
    level: 'Bölüm {0}', wave: 'Dalga {0}/{1}', bossWave: 'BOSS', best: 'Sonsuz rekor: {0}', turnN: 'Tur {0}',
    settings: 'Ayarlar', sound: 'Ses', music: 'Müzik', vibration: 'Titreşim', language: 'Dil', langName: 'Türkçe', privacy: 'Gizlilik seçenekleri', howto: 'Nasıl oynanır',
    paused: 'Duraklatıldı', resume: 'Devam', restart: 'Yeniden', menu: 'Menü', next: 'Sonraki', retry: 'Tekrar dene', ok: 'Anladım!', close: 'Kapat',
    win: ['Duvar sağlam!', 'Zafer!', 'Kusursuz savunma!', 'Kimse geçemez!'], winEndless: 'Oyun bitti', lose: 'Duvar yıkıldı!',
    loseP: 'Düşmanlar içeri girdi. Kısa bir video izle, 2 kalbini geri al ve en yakın düşmanları patlat.',
    reviveBtn: 'Devam +2 ♥', giveUp: 'Pes et', doubleBtn: '×2 Al', claimed: 'Alındı!',
    noVideo: 'Şu an video yok.<br>Birazdan tekrar dene.', noCoins: 'Yeterli altın yok',
    stuck: 'Hiçbir blok sığmıyor!<br>Bir tur geçiyor…', waveIn: 'DALGA {0}', bossIn: 'BOSS GELİYOR!', lastWave: 'SON DALGA',
    fire: 'ATEŞ!', dbl: 'ÇİFTE ATEŞ!', tri: 'ÜÇLÜ ATEŞ!', breach: 'GEDİK!',
    tut1: 'Bir bloğu sürükleyip duvar alanına bırak', tut2: 'Bir satırı tamamen doldur: her sütuna ATEŞ eder!', tut3: 'Her blok koyduğunda düşmanlar 1 adım ilerler',
    tut4: 'Bitmemiş satırlar da duvar olarak korur', tutRed: 'Kırmızı işaret: sonraki tur düşman oradan gelir',
    howtoP: '<b>1.</b> Alttaki blokları sürükleyip duvar alanına bırak.<br><b>2.</b> Dolu bir satır her sütuna lazer ATEŞLER ve harcanır.<br><b>3.</b> Bitmemiş satırlar düşmanı durdurur, darbeleri emer.<br><b>4.</b> Her blok koyduğunda düşmanlar bir adım ilerler.<br><b>5.</b> Kalene ulaşmalarına izin verme!',
    lockedLv: 'Önce {0}. bölümü geç!', stars: 'yıldız',
    b_cannon: 'Top', b_cannonD: 'Tüm düşmanlara 2 hasar', b_repair: 'Tamir', b_repairD: 'Tüm blokları onarır, tahtayı taşa çevirir', b_freeze: 'Dondur', b_freezeD: 'Düşmanlar 2 tur donar',
    boostGet: '{0} bitti', watchFree: 'Video ile bedava', buy3: '3 tane al · {0}', boostUsed: 'Her tur bir güçlendirici',
    shopBoost: 'Güçlendiriciler', shopUpg: 'Geliştirmeler', shopCoins: 'Altın', forge: 'Demirhane', forgeD: 'Daha çok taş ve demir blok', maxed: 'MAKS', freeCoins: 'Bedava altın', freeCoinsD: 'Video izle, +60 altın', watch: 'İzle',
    dailyT: 'Günlük Hediye', dailyP: 'Her gün gel, hediyeler büyüsün!', claim: 'Al', claimX2: '×2 Al', dayN: '{0}. Gün', comeBack: 'Yarın tekrar gel!',
    endlessScore: 'Skor: {0}', newBest: 'YENİ REKOR!', kills: 'Düşman: {0}', turns: 'Tur: {0}',
    worlds: ['Yeşil Çayır', 'Sonbahar Ormanı', 'Güneşli Kumullar', 'Buzlu Zirveler', 'Sisli Bataklık', 'Kristal Mağaralar', 'Lav Tarlaları', 'Lanetli Bozkır', 'Gök Harabeleri', 'Gölge Kalesi'],
    i_slime: ['Balçık', 'Yavaş ve yumuşak. Her tur bir adım.'], i_imp: ['İblis', 'Hızlı! Her tur 2 kare ilerler.'],
    i_golem: ['Taş Golem', 'Dayanıklı (4 can), sert vurur ama iki turda bir yürür.'], i_bat: ['Yarasa', 'Duvarın ÜSTÜNDEN uçar! Sadece ateşlenen satır durdurur.'],
    i_bomb: ['Bombacı', 'Çarpınca patlar, etraftaki blokları parçalar.'], i_knight: ['Şövalye', 'Zırhlı: 3 can. Taş ve demir satırları kullan!'],
    i_blob: ['Dev Balçık', 'Yok edilince iki balçığa bölünür.'], i_king: ['Kral Boss', 'Çok canı var. Kaleye ulaşırsa oyun biter!'],
    i_stone: ['Taş bloklar', 'Daha sağlam duvar (4 can) ve daha güçlü lazer (2 hasar).'], i_iron: ['Demir bloklar', 'En sağlam duvar (7 can) ve en güçlü lazer (3 hasar).'],
    hp: 'Can', dmg: 'Lazer',
  },
};
let LANG = save.lang || ((navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
function T(k, ...a) {
  let s = (STR[LANG] && STR[LANG][k] !== undefined) ? STR[LANG][k] : STR.en[k];
  if (s === undefined) return k;
  if (typeof s === 'string') a.forEach((v, i) => { s = s.replace('{' + i + '}', v); });
  return s;
}
function applyLang() {
  document.documentElement.lang = LANG;
  $$('[data-t]').forEach(el => { el.innerHTML = T(el.dataset.t); });
}
