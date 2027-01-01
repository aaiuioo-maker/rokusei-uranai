// =============================================================
// 3つ合わせる：六星占術・五星三心占い・カバラ数秘術を合わせた、新しいキャラクターとまとめの文
//   「この人を画像で表示」とは別の画面・別の画像（あちらの画像と GIF には何もしない）
//   キャラクターは絵のファイルを使わず、ここで描く。部品の組み合わせで 12タイプ × 12の数 ＝ 144パターン：
//     ・六星占術 → 髪の色と頭の飾り   ・五星三心 → 相棒や羽と、金・銀のふち   ・カバラ（鍵の数）→ 服の色と持ち物
//     ・男女 → 髪型   ・＋－ → 表情   ・霊合星人 → 前髪のひとふさが、裏の星の色
//   直したら index.html の mittsu-awase.js?v= を1つ上げる
// =============================================================
(function mittsuAwase() {
  const $ = id => document.getElementById(id), T = Math.PI * 2, INK = '#4b3a3f';

  // ---- 6つの力（0〜3）：行動力・やさしさ・明るさ・まじめさ・考える力・自由さ ----
  const POW = ['行動力', 'やさしさ', '明るさ', 'まじめさ', '考える力', '自由さ'];
  const P_SIX = { saturn: [1,0,0,3,2,1], venus: [3,0,3,0,2,3], mars: [1,0,0,1,2,3], uranus: [1,3,3,0,1,1], jupiter: [1,1,0,3,1,0], mercury: [2,0,0,2,3,2] };
  const P_FIVE = {
    gold_compass: [1,1,0,3,2,0], silver_compass: [0,2,0,3,1,0], gold_indian: [2,1,3,0,1,2], silver_indian: [1,1,2,0,1,3],
    gold_phoenix: [3,0,0,3,1,1], silver_phoenix: [2,0,0,3,1,2], gold_clock: [1,3,2,1,1,0], silver_clock: [0,3,2,1,0,0],
    gold_chameleon: [1,0,1,2,3,0], silver_chameleon: [1,1,1,1,3,0], gold_dolphin: [3,0,2,2,0,1], silver_dolphin: [1,1,3,0,0,3] };
  const P_KAB = { 1: [3,0,1,1,1,2], 2: [0,3,1,1,1,0], 3: [1,1,3,0,2,2], 4: [0,1,0,3,1,0], 5: [2,0,2,0,1,3], 6: [0,3,1,2,0,0], 7: [0,0,0,2,3,1], 8: [3,0,1,2,1,0], 9: [0,3,1,0,3,1], 11: [0,2,1,0,3,1], 22: [3,1,1,2,2,0], 33: [0,3,2,1,0,1] };
  const TOP = ['自分から道を切りひらく人', '人をそっと支える人', 'まわりを元気にする人', '最後までやりぬく人', '深く考えて答えを見つける人', '自分らしく生きる人'];
  const SUB = ['行動が早くて、', '思いやりがあって、', '明るくて、', 'まじめで、', '頭の回転が速くて、', '自由な心で、'];

  // ---- キャラクターの名前と色 ----
  const SIX = {
    saturn:  { pre: '大地の',   hair: '#a9713f', lite: '#cf9a63', bg: ['#fff3df', '#f2d7ae'] },
    venus:   { pre: 'きらめきの', hair: '#f0c23c', lite: '#ffe48c', bg: ['#fffbe0', '#ffe8a3'] },
    mars:    { pre: 'ほのおの', hair: '#e2503f', lite: '#ff8d6b', bg: ['#fff0ea', '#ffcdbb'] },
    uranus:  { pre: '月あかりの', hair: '#8a63d2', lite: '#b797f0', bg: ['#f6f0ff', '#d9c8fa'] },
    jupiter: { pre: '若葉の',   hair: '#4f9d55', lite: '#86cb83', bg: ['#f1fbea', '#c9ebbf'] },
    mercury: { pre: 'しずくの', hair: '#3f83cf', lite: '#7fb7f0', bg: ['#edf7ff', '#bfdff9'] } };
  const FIVE = { compass: '羅針盤', indian: '風の羽', phoenix: '鳳凰', clock: '時計', chameleon: 'カメレオン', dolphin: 'イルカ' };
  const KAB_C = {
    1: ['リーダー', '#e0483e', '旗'], 2: ['サポーター', '#f08fb0', 'ハート'], 3: ['ムードメーカー', '#ff9d2e', 'マイク'], 4: ['職人', '#4f7f5c', '金づち'],
    5: ['冒険家', '#25a5a0', '望遠鏡'], 6: ['守り手', '#ee6f8e', '花束'], 7: ['博士', '#3f5fa8', '虫めがね'], 8: ['チャンピオン', '#b8862b', '優勝カップ'],
    9: ['賢者', '#6a55a8', '本'], 11: ['メッセンジャー', '#5bb4e6', '星のつえ'], 22: ['夢の建築家', '#c4622d', 'お城'], 33: ['天使', '#e9a6d8', '光るハート'] };
  const DECO = { saturn: '土星の輪', venus: '星のかんむり', mars: '炎', uranus: '月の飾り', jupiter: '葉っぱ', mercury: 'しずく' };
  const MATE = { compass: '羅針盤', indian: '大きな羽根', phoenix: '鳳凰の翼', clock: '時計', chameleon: 'カメレオンの相棒', dolphin: 'イルカの相棒' };

  function read(item) {
    const s = (item.starClass || '').replace('color-', ''), gg = gogyoTypeOf(item), key = itemKabNum(item), soul = itemSoul(item), mis = itemMission(item);
    if (!SIX[s] || !gg || !P_KAB[key]) return null;
    const plus = gg.isGold, sub = item.isReigou ? (starClassFromName(item.subStar) || '').replace('color-', '') : '';
    const mix = (...a) => POW.map((_, i) => a.reduce((t, [v, w]) => t + v[i] * w, 0));
    const pm = plus ? [.6, 0, .5, 0, 0, 0] : [0, .5, 0, .5, .3, 0];
    const six = mix([P_SIX[s], P_SIX[sub] ? .6 : 1], [P_SIX[sub] || P_SIX[s], P_SIX[sub] ? .4 : 0], [pm, 1]).map(v => Math.min(3, v));
    const five = P_FIVE[gg.id], kab = mix([P_KAB[key], .5], [P_KAB[soul] || P_KAB[key], .25], [P_KAB[mis] || P_KAB[key], .25]);
    const pow = POW.map((_, i) => (six[i] + five[i] + kab[i]) / 3), rank = [0,1,2,3,4,5].sort((a, b) => pow[b] - pow[a] || a - b);
    return { item, s, sub: SIX[sub] ? sub : '', gg, key, soul, mis, plus, pow, rank, six, five, kab, g: itemGender(item), name: SIX[s].pre + FIVE[gg.base] + 'の' + KAB_C[key][0] };
  }

  // ---- まとめの文 ----
  function words(r) {
    const src = [r.six, r.five, r.kab], n = i => src.filter(a => a[i] >= 1.5).length, out = [];
    const all = r.rank.filter(i => n(i) === 3), two = r.rank.filter(i => n(i) === 2), q = a => a.slice(0, 2).map(i => '「' + POW[i] + '」').join('と');
    if (all.length) out.push('3つの占いの全部に' + q(all) + 'が出ています。ここが、いちばんの持ち味です。');
    else if (two.length) out.push('3つの占いのうち2つで、' + q(two) + 'が重なっています。');
    else out.push('3つの占いが、それぞれちがう面を見せる、いろいろな顔を持つ人です。');
    const gap = POW.map((_, i) => r.kab[i] - (r.six[i] + r.five[i]) / 2), gi = [0,1,2,3,4,5].sort((a, b) => Math.abs(gap[b]) - Math.abs(gap[a]))[0];
    if (Math.abs(gap[gi]) >= 1.2) out.push(gap[gi] > 0 ? '星では' + POW[gi] + 'はひかえめですが、数では強く出ています。ここぞという時に出てくる力です。' : '星では' + POW[gi] + 'が強いのに、数ではひかえめです。場面によって、ちがう顔を見せます。');
    out.push(POW[r.rank[5]] + 'は少なめなので、そこが得意な人と組むと、もっと力が出ます。');
    const sm = STAR_MEN[r.s], gm = GOGYO_MEN[r.gg.id], km = KAB_MEN[r.key], one = t => t.split('、')[0], flat = t => t.replace(/、／|／/g, m => m === '／' ? '' : '、');
    return { head: [SUB[r.rank[1]], TOP[r.rank[0]]], text: out.join(''),
      rows: [['よいところ', '#1f8a4c', [one(sm[1][1]), flat(gm[0]), one(km[0])]], ['気をつける', '#c0562b', [one(sm[1][3]), flat(gm[2]), one(km[1])]],
        ['向いている', '#2b6cb8', [km[2]]], ['恋愛・お金', '#d6336c', [sm[2][1], sm[2][3]]]] };
  }

  // ---- 絵の部品 ----
  function pen(g, k = 1) {
    const o = {
      shape(f, fill, lw = 5, ink = INK) { g.beginPath(); f(g); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.lineJoin = g.lineCap = 'round'; g.stroke(); } },
      oval(x, y, a, b, fill, lw, ink, rot = 0) { o.shape(() => g.ellipse(x, y, a, b, rot, 0, T), fill, lw, ink); },
      line(pts, col, lw) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.stroke(); },
      box(x, y, w, h, r, fill, lw, ink) { o.shape(() => { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }, fill, lw, ink); },
      star(x, y, r, fill, lw = 4, n = 5, inn = .5, rot = 0) { o.shape(() => { for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + i * Math.PI / n, R = i % 2 ? r * inn : r; g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.closePath(); }, fill, lw); },
      heart(x, y, r, fill, lw = 4) { o.shape(() => { g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.9, y - r * .3, x - r * .9, y - r * 1.4, x, y - r * .45); g.bezierCurveTo(x + r * .9, y - r * 1.4, x + r * 1.9, y - r * .3, x, y + r); }, fill, lw); },
      drop(x, y, r, fill, lw = 4) { o.shape(() => { g.moveTo(x, y - r * 1.5); g.bezierCurveTo(x + r * .5, y - r * .7, x + r, y - r * .2, x + r, y + r * .25); g.arc(x, y + r * .25, r, 0, Math.PI); g.bezierCurveTo(x - r, y - r * .2, x - r * .5, y - r * .7, x, y - r * 1.5); }, fill, lw); },
      leaf(x, y, r, rot, fill, lw = 4) { o.at(x, y, rot, () => { o.shape(() => { g.moveTo(0, 0); g.quadraticCurveTo(-r * .62, -r * .7, 0, -r * 1.5); g.quadraticCurveTo(r * .62, -r * .7, 0, 0); }, fill, lw); o.line([[0, -4], [0, -r]], INK, lw * .6); }); },
      flame(x, y, w, h, fill, lw = 4) { o.shape(() => { g.moveTo(x, y); g.bezierCurveTo(x - w, y, x - w * .8, y - h * .5, x - w * .25, y - h * .62); g.quadraticCurveTo(x - w * .1, y - h * .8, x + w * .05, y - h); g.bezierCurveTo(x + w * .35, y - h * .7, x + w * .95, y - h * .45, x + w * .7, y - h * .18); g.quadraticCurveTo(x + w * .5, y, x, y); }, fill, lw); },
      at(x, y, rot, f, sx = 1, sy = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); f(); g.restore(); }
    };
    return o;
  }
  const shade = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.substr(i, 2), 16); return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');

  // ---- 新しいキャラクター。(0,0) が足もとの真ん中、高さはおよそ 560。t＝秒（0 のときは保存用の止まった絵） ----
  function chara(g, r, t) {
    const p = pen(g), C = SIX[r.s], col = KAB_C[r.key][1], dark = shade(col, -.25), lite = shade(col, .45), rim = r.plus ? '#e8b93a' : '#b9c4d6', rimL = r.plus ? '#ffe9a0' : '#eef2f8', skin = '#ffe3cf';
    const wv = (s, a, o = 0) => Math.sin((t / s) * T + o) * a, bob = t ? wv(2, 5) : 0, base = r.gg.base, k = r.key, fem = r.g === 'f', boy = r.g === 'm';
    g.save(); g.lineJoin = g.lineCap = 'round';
    p.oval(0, 4, 135 - bob, 17, 'rgba(70,50,60,.16)', 0);

    // うしろ：羽・マント・しっぽ
    if (base === 'phoenix') [-1, 1].forEach(s => p.at(s * 48, -190 + bob, s * (wv(2, .09) - .04), () => {
      [[168, -128, '#ff7a3c'], [186, -62, '#ffa63d'], [166, 2, '#ffd35a']].forEach(([x, y, c], i) => p.shape(() => { g.moveTo(0, -18 + i * 16); g.quadraticCurveTo(x * .45, y - 66, x, y); g.quadraticCurveTo(x * .68, y + 26, 0, 32 + i * 12); }, r.plus ? c : ['#9fb6e8', '#bccdf2', '#dfe8fb'][i]));
    }, s, 1));
    if (k === 33) [-1, 1].forEach(s => p.at(s * 42, -178 + bob, s * wv(2, .1), () => { for (let i = 0; i < 3; i++) p.oval(62 - i * 9, -38 + i * 30, 58 - i * 11, 20, '#ffffff', 4, '#9a83b0', -.55 + i * .4); }, s * (base === 'phoenix' ? .7 : 1), base === 'phoenix' ? .7 : 1));
    if (k === 1 || k === 8 || k === 9) p.shape(() => { g.moveTo(-50, -212 + bob); g.quadraticCurveTo(-122 + wv(3, 8), -100, -106 + wv(3, 12), -26); g.quadraticCurveTo(0, -4, 106 + wv(3, 12), -26); g.quadraticCurveTo(122 + wv(3, 8), -100, 50, -212 + bob); }, k === 1 ? '#b62f35' : k === 8 ? '#2f3550' : '#463a80');
    if (base === 'dolphin') p.at(62, -62, wv(1.6, .12), () => p.shape(() => { g.moveTo(-20, 0); g.quadraticCurveTo(40, 10, 74, -22); g.quadraticCurveTo(66, -52, 84, -72); g.quadraticCurveTo(100, -44, 92, -30); g.quadraticCurveTo(118, -30, 134, -8); g.quadraticCurveTo(102, 0, 84, -6); g.quadraticCurveTo(44, 38, -14, 28); }, '#58aee6'));
    if (base === 'chameleon') p.at(64, -66, wv(2.5, .08), () => { const S = []; for (let a = 0; a < 15; a += .25) { const R = 48 * Math.pow(1 - a / 17, 1.1); S.push([68 + Math.cos(a * .72 + 2.6) * R, -22 + Math.sin(a * .72 + 2.6) * R]); } S.unshift([-24, 12]); p.line(S, INK, 24); p.line(S, '#7cc46a', 15); });

    g.translate(0, bob);
    // うしろの髪
    if (fem) p.shape(() => { g.moveTo(-122, -350); g.bezierCurveTo(-162, -240, -140 + wv(3, 5), -178, -112 + wv(3, 6), -146); g.quadraticCurveTo(-60, -176, 0, -176); g.quadraticCurveTo(60, -176, 112 + wv(3, 6), -146); g.bezierCurveTo(140 + wv(3, 5), -178, 162, -240, 122, -350); }, shade(C.hair, -.14));
    else if (!boy) p.oval(0, -320, 134, 122, shade(C.hair, -.14));
    g.translate(0, -bob);

    // 足
    [-1, 1].forEach(s => { p.box(s * 34 - 19, -84, 38, 64, 12, shade(dark, -.3)); p.box(s * 37 - 28, -30, 56, 31, 15, rim); });
    g.translate(0, bob);
    // 体（服は鍵の数の色、ふちは金・銀）
    p.shape(() => { g.moveTo(-46, -220); g.quadraticCurveTo(-72, -150, -84, -74); g.quadraticCurveTo(0, -50, 84, -74); g.quadraticCurveTo(72, -150, 46, -220); g.closePath(); }, col);
    p.line([[-78, -84], [-40, -74], [0, -71], [40, -74], [78, -84]], rim, 9);
    if (k === 4 || k === 6) p.shape(() => { g.moveTo(-34, -186); g.lineTo(34, -186); g.quadraticCurveTo(50, -130, 46, -82); g.quadraticCurveTo(0, -72, -46, -82); g.quadraticCurveTo(-50, -130, -34, -186); }, '#fffaf0', 4);
    else if (k === 7) p.shape(() => { g.moveTo(-46, -216); g.lineTo(-12, -72); g.quadraticCurveTo(-50, -70, -84, -76); g.quadraticCurveTo(-72, -150, -46, -216); g.moveTo(46, -216); g.lineTo(12, -72); g.quadraticCurveTo(50, -70, 84, -76); g.quadraticCurveTo(72, -150, 46, -216); }, '#ffffff', 4);
    else if (k === 8 || k === 22) p.box(-72, -128, 144, 20, 8, k === 8 ? '#f2cf57' : '#6b4630', 4);
    else if (k === 9 || k === 33) p.shape(() => { g.moveTo(-20, -212); g.lineTo(-25, -68); g.lineTo(25, -68); g.lineTo(20, -212); }, lite, 4);
    else if (k === 5) p.line([[-52, -198], [56, -92]], '#8a5a34', 12);
    else for (let i = 0; i < 3; i++) p.oval(0, -168 + i * 32, 6, 6, rimL, 3);
    // えり
    if (k === 3) { p.shape(() => { g.moveTo(0, -196); g.lineTo(-36, -214); g.lineTo(-36, -176); g.closePath(); g.moveTo(0, -196); g.lineTo(36, -214); g.lineTo(36, -176); g.closePath(); }, '#ffdf57', 4); }
    else if (k === 5 || k === 2) { p.box(-54, -222, 108, 30, 14, lite, 4); p.at(-34, -200, .12 + wv(1.8, .08), () => p.box(-13, 0, 26, 62, 9, lite, 4)); }
    else p.shape(() => { g.moveTo(-44, -216); g.quadraticCurveTo(0, -170, 44, -216); g.quadraticCurveTo(0, -196, -44, -216); }, rimL, 4);

    // 頭
    const tilt = wv(4, .025);
    g.save(); g.translate(0, -215); g.rotate(tilt); g.translate(0, 215);
    if (r.s === 'saturn') g.save(), p.at(0, -404, -.14, () => p.shape(() => g.ellipse(0, 0, 164, 36, 0, Math.PI, T), null, 24)), p.at(0, -404, -.14, () => p.shape(() => g.ellipse(0, 0, 164, 36, 0, Math.PI, T), null, 14, '#f3c46a')), g.restore();
    [-1, 1].forEach(s => p.oval(s * 116, -312, 20, 24, skin));
    p.shape(() => { g.moveTo(-118, -332); g.bezierCurveTo(-122, -236, -62, -208, 0, -208); g.bezierCurveTo(62, -208, 122, -236, 118, -332); g.bezierCurveTo(116, -430, -116, -430, -118, -332); }, skin);
    // 顔
    const blink = t && (t % 3.4) > 3.24, eye = shade(C.hair, -.45);
    [-1, 1].forEach(s => {
      p.oval(s * 78, -268, 20, 12, 'rgba(255,120,130,.38)', 0);
      if (blink) { p.shape(() => g.arc(s * 48, -304, 15, .15 * Math.PI, .85 * Math.PI), null, 6); return; }
      p.oval(s * 48, -300, 17, 23, eye, 4); p.oval(s * 48, -291, 11, 12, shade(C.hair, .15), 0); p.oval(s * 48 - 5, -309, 7, 8, '#fff', 0); p.oval(s * 48 + 6, -291, 3.5, 3.5, '#fff', 0);
      if (fem) p.line([[s * 62, -317], [s * 73, -323]], INK, 5);
      const by = -342, a = r.plus ? 2 : -1;   // ＋はきりっと、－はやさしい まゆ
      p.line([[s * 34, by + a], [s * 62, by - a]], shade(C.hair, -.35), 6);
    });
    if (r.plus) p.shape(() => { g.moveTo(-21, -262); g.quadraticCurveTo(0, -268, 21, -262); g.quadraticCurveTo(18, -234, 0, -234); g.quadraticCurveTo(-18, -234, -21, -262); }, '#d8505c', 4);
    else p.shape(() => g.arc(0, -266, 15, .12 * Math.PI, .88 * Math.PI), null, 5);
    if (k === 7 || k === 9) { [-1, 1].forEach(s => p.oval(s * 48, -299, 31, 30, 'rgba(255,255,255,.22)', 5, rim === '#b9c4d6' ? '#76839b' : '#a87812')); p.line([[-17, -302], [17, -302]], INK, 5); }
    // 前髪
    p.shape(() => {
      g.moveTo(-126, boy ? -322 : -296); g.bezierCurveTo(-150, -470, -70, -488, 0, -488); g.bezierCurveTo(70, -488, 150, -470, 126, boy ? -322 : -296);
      if (boy) { g.lineTo(106, -356); g.lineTo(82, -388); g.lineTo(58, -350); g.lineTo(22, -396); g.lineTo(-10, -350); g.lineTo(-46, -396); g.lineTo(-74, -350); g.lineTo(-104, -376); }
      else { g.quadraticCurveTo(108, -332, 98, -378); g.quadraticCurveTo(50, -352, 20, -396); g.quadraticCurveTo(-26, -346, -96, -366); g.quadraticCurveTo(-108, -332, -126, -296); }
      g.closePath();
    }, C.hair);
    if (boy) [[-58, -474, -.5], [0, -486, 0], [58, -474, .5]].forEach(([x, y, a]) => p.at(x, y, a, () => { p.shape(() => { g.moveTo(-24, 8); g.lineTo(5, -30); g.lineTo(26, 8); }, C.hair); p.oval(0, 16, 30, 11, C.hair, 0); }));
    p.shape(() => g.arc(0, -372, 92, 1.18 * Math.PI, 1.48 * Math.PI), null, 11, C.lite);
    if (r.sub) p.shape(() => { g.moveTo(28, -484); g.quadraticCurveTo(92, -440, 82, boy ? -388 : -370); g.quadraticCurveTo(60, -362, 52, boy ? -360 : -376); g.quadraticCurveTo(58, -440, 28, -484); }, SIX[r.sub].hair, 4);   // 霊合：裏の星の色のひとふさ
    // 頭の飾り（六星）
    if (r.s === 'saturn') { p.at(0, -404, -.14, () => { p.shape(() => g.ellipse(0, 0, 164, 36, 0, 0, Math.PI), null, 24); p.shape(() => g.ellipse(0, 0, 164, 36, 0, 0, Math.PI), null, 14, '#f3c46a'); }); }
    else if (r.s === 'venus') [[-64, -478, 21, -.3], [0, -500, 33, 0], [64, -478, 21, .3]].forEach(([x, y, R, a]) => p.star(x, y, R, '#fff08a', 4, 5, .5, a + wv(3, .08)));
    else if (r.s === 'mars') [[-50, -466, 24, 62], [50, -466, 24, 62], [0, -470, 36, 102]].forEach(([x, y, w, h], i) => { const H = h * (1 + wv(.9, .07, i * 2)); p.flame(x, y, w, H, '#ff6a2b'); p.flame(x, y - 3, w * .55, H * .56, '#ffd84a', 0); });
    else if (r.s === 'uranus') { p.at(60, -474, .3 + wv(4, .07), () => p.shape(() => { g.arc(0, 0, 38, .28 * Math.PI, 1.5 * Math.PI); g.quadraticCurveTo(-30, 2, 22, 30); }, '#ffe98a', 4)); p.star(-58, -478, 16, '#fff', 4, 4, .4); }
    else if (r.s === 'jupiter') { p.line([[0, -484], [0, -508]], INK, 8); p.leaf(0, -500, 42, -.85 + wv(2.5, .09), '#a5dc6a'); p.leaf(0, -500, 42, .85 + wv(2.5, .09), '#7cc653'); }
    else if (r.s === 'mercury') { p.drop(0, -500 + wv(2, 4), 26, '#9ad8ff'); p.oval(-9, -496 + wv(2, 4), 5, 8, '#fff', 0); p.drop(-58, -476, 14, '#c9ecff'); p.drop(58, -476, 14, '#c9ecff'); }
    if (k === 11) [-1, 1].forEach(s => { p.line([[s * 92, -444], [s * 126, -500 + wv(1.2, 4)]], INK, 6); p.star(s * 128, -508 + wv(1.2, 4), 17, '#ffe45c'); });
    if (k === 33) p.at(0, -562 + wv(2.4, 4), 0, () => { p.oval(0, 0, 62, 15, null, 15, '#c79a2a'); p.oval(0, 0, 62, 15, null, 8, '#ffe888'); });
    g.restore();

    // 左の手：五星三心の相棒。右の手：カバラの持ち物
    const la = [-112, -148], ra = [112, -148], sleeve = (s, [x, y]) => { p.shape(() => { g.moveTo(s * 48, -206); g.quadraticCurveTo(s * 92, -196, x + s * 8, y - 12); g.lineTo(x - s * 14, y + 12); g.quadraticCurveTo(s * 70, -142, s * 58, -150); g.closePath(); }, k === 7 ? '#ffffff' : col); };
    sleeve(-1, la); sleeve(1, ra);
    const sw = wv(2, .07);
    p.at(...la, -sw, () => {
      if (base === 'compass') { p.oval(-14, -42, 42, 42, rim); p.oval(-14, -42, 31, 31, '#fffdf2', 3); p.at(-14, -42, .6 + wv(3, .35), () => { p.shape(() => { g.moveTo(0, -26); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); }, '#e2453d', 2); p.shape(() => { g.moveTo(0, 26); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); }, '#5b7bb5', 2); }); }
      else if (base === 'indian') p.at(-4, 6, -.35, () => { p.shape(() => { g.moveTo(0, 0); g.bezierCurveTo(-42, -50, -34, -112, 4, -142); g.bezierCurveTo(38, -104, 36, -48, 0, 0); }, '#fff6df'); p.shape(() => { g.moveTo(-26, -92); g.quadraticCurveTo(-14, -128, 4, -142); g.quadraticCurveTo(24, -122, 29, -92); g.quadraticCurveTo(0, -78, -26, -92); }, r.plus ? '#ff9a3c' : '#63b7c9', 4); p.line([[0, 14], [2, -124]], INK, 4); });
      else if (base === 'phoenix') p.at(-20, -36, 0, () => { p.oval(0, 0, 32, 30, r.plus ? '#ff8b3d' : '#b4c6f0'); p.flame(0, -24, 13, 30, r.plus ? '#ffd24a' : '#e6eeff', 3); p.oval(-11, -5, 4.5, 6, INK, 0); p.oval(7, -5, 4.5, 6, INK, 0); p.shape(() => { g.moveTo(-8, 4); g.lineTo(4, 4); g.lineTo(-2, 14); g.closePath(); }, '#ffcf3f', 3); });
      else if (base === 'clock') { p.oval(-14, -42, 42, 42, rim); p.oval(-14, -42, 32, 32, '#fff', 3); p.line([[-14, -42], [-14, -64]], INK, 5); const a = t ? t * T / 6 : .7; p.line([[-14, -42], [-14 + Math.cos(a) * 19, -42 + Math.sin(a) * 19]], '#d8505c', 4); p.box(-22, -96, 16, 13, 4, rim, 4); }
      else if (base === 'chameleon') p.at(-20, -28, 0, () => { p.shape(() => { g.moveTo(-46, 6); g.quadraticCurveTo(-44, -30, -8, -32); g.quadraticCurveTo(12, -58, 24, -24); g.quadraticCurveTo(40, 4, 26, 18); g.quadraticCurveTo(-20, 26, -46, 6); }, r.plus ? '#8fd06a' : '#7cc7b4'); p.oval(-14, -12, 15, 15, '#fffbe6', 4); p.oval(-17 + wv(3, 4), -12, 6, 6, INK, 0); p.line([[-42, 7], [-26, 10]], INK, 4); });
      else p.at(-22, -32, -.25 + wv(1.6, .1), () => { p.shape(() => { g.moveTo(-60, 2); g.quadraticCurveTo(-46, -12, -34, -18); g.quadraticCurveTo(-12, -40, 20, -24); g.quadraticCurveTo(38, -14, 46, 14); g.quadraticCurveTo(62, 12, 66, 28); g.quadraticCurveTo(46, 30, 36, 36); g.quadraticCurveTo(30, 20, 20, 16); g.quadraticCurveTo(-20, 24, -60, 2); }, r.plus ? '#5ab2ea' : '#9fb9dc'); p.shape(() => { g.moveTo(-2, -31); g.lineTo(18, -52); g.lineTo(20, -24); }, r.plus ? '#5ab2ea' : '#9fb9dc', 4); p.oval(-29, -7, 4.5, 5, INK, 0); });
      p.oval(0, 0, 21, 20, skin);
    });
    p.at(...ra, sw, () => {
      if (k === 1) { p.line([[0, 34], [0, -150]], INK, 13); p.line([[0, 32], [0, -148]], '#c98f4a', 6); p.shape(() => { g.moveTo(4, -146); g.quadraticCurveTo(40, -164 + wv(1.3, 7), 82, -140); g.lineTo(82, -88); g.quadraticCurveTo(40, -110 + wv(1.3, 7), 4, -92); g.closePath(); }, '#ff5a4d'); p.star(43, -122, 17, '#ffe45c', 3); }
      else if (k === 2) p.heart(12, -48, 34, '#ff7ba3');
      else if (k === 3) { p.at(0, 0, .25, () => { p.box(-9, -44, 18, 58, 7, '#4a4f66'); p.oval(0, -62, 25, 27, '#d5dae6'); p.line([[-20, -58], [20, -58]], INK, 3); }); g.font = 'bold 38px sans-serif'; g.fillStyle = '#e0558a'; g.fillText('♪', 52, -86 + wv(1.4, 7)); }
      else if (k === 4) p.at(0, 0, .25, () => { p.box(-7, -84, 14, 112, 6, '#c98f4a'); p.box(-36, -112, 72, 36, 9, '#8d98a8'); });
      else if (k === 5) p.at(8, -18, -.55, () => { p.box(-26, -17, 48, 34, 7, '#9c6a3c'); p.box(20, -22, 46, 44, 7, '#c48a4e'); p.box(62, -25, 13, 50, 5, rim); });
      else if (k === 6) { p.shape(() => { g.moveTo(0, 30); g.lineTo(-30, -40); g.lineTo(38, -40); g.closePath(); }, '#fff4d8'); [[-22, -54, '#ff8fae'], [26, -56, '#ffc44d'], [3, -78, '#fff']].forEach(([x, y, c]) => { for (let i = 0; i < 5; i++) p.oval(x + Math.cos(i * T / 5) * 13, y + Math.sin(i * T / 5) * 13, 10, 10, c, 3); p.oval(x, y, 7, 7, '#f5a623', 2); }); }
      else if (k === 7) p.at(0, 0, .35, () => { p.box(-7, -36, 14, 66, 6, '#8a5a34'); p.oval(0, -68, 35, 35, 'rgba(190,230,255,.75)', 11, INK); p.oval(0, -68, 35, 35, null, 5, rim); p.line([[-15, -78], [-5, -87]], '#fff', 6); });
      else if (k === 8) { p.shape(() => g.arc(12, -72, 42, -.1, Math.PI + .1), null, 13); p.shape(() => { g.moveTo(-20, -102); g.lineTo(44, -102); g.quadraticCurveTo(44, -44, 12, -42); g.quadraticCurveTo(-20, -44, -20, -102); }, '#ffd34d'); p.box(4, -42, 16, 20, 3, '#ffd34d'); p.box(-12, -24, 48, 16, 5, '#7a4b2a'); p.star(12, -78, 14, '#fff6c8', 3); }
      else if (k === 9) p.at(8, -30, .12, () => { p.box(-34, -42, 70, 78, 7, '#7a3f5c'); p.box(-26, -42, 62, 70, 5, '#fff8e6', 3); p.box(-34, -46, 66, 74, 7, '#a8577f'); p.star(0, -10, 19, '#ffe08a', 3); });
      else if (k === 11) { p.line([[0, 36], [0, -88]], INK, 13); p.line([[0, 34], [0, -86]], '#fff', 6); p.star(0, -108, 34, '#ffe45c', 5, 5, .5, wv(3, .2)); }
      else if (k === 22) p.at(14, -16, 0, () => { p.box(-34, -50, 68, 54, 4, '#f4e3c8'); [-34, 34].forEach(x => { p.box(x - 12, -66, 24, 70, 3, '#fff3dc'); p.shape(() => { g.moveTo(x - 17, -66); g.lineTo(x, -96); g.lineTo(x + 17, -66); g.closePath(); }, '#d85b45'); }); p.shape(() => { g.moveTo(-20, -50); g.lineTo(0, -88); g.lineTo(20, -50); g.closePath(); }, '#4f8fd0'); p.shape(() => { g.moveTo(-10, 4); g.lineTo(-10, -16); g.arc(0, -16, 10, Math.PI, 0); g.lineTo(10, 4); }, '#8a5a34', 3); });
      else { const a = .35 + wv(1.6, .12); g.save(); g.globalAlpha *= a; p.oval(12, -56, 62, 62, '#fff3a0', 0); g.restore(); p.heart(12, -54, 32, '#ffb3dc'); p.oval(0, -68, 6, 8, '#fff', 0); }
      p.oval(0, 0, 21, 20, skin);
    });
    g.restore();
  }
  window.mittsuChara = chara;   // 絵の見本を並べて確かめるとき用
  window.mittsuRead = read;

  // ---- 1枚の画像 ----
  const W = 1080, CARD = { x: 50, y: 470, w: 980, h: 800 }, FOOT = '※六星占術・五星三心占い・カバラ数秘術の特徴を、このアプリで合わせてまとめたものです。楽しみながら参考にしてください。';
  const FONT = '"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif', NG = '、。・）」ーゃゅょっ';
  function picture(r) {
    const w = words(r), cv = document.createElement('canvas'), g = cv.getContext('2d'), p = pen(g), C = SIX[r.s], item = r.item;
    const font = (s, b = true) => { g.font = (b ? 'bold ' : '') + s + 'px ' + FONT; };
    const wrap = (t, mw) => { const out = []; let l = ''; for (const c of t) { if (l && g.measureText(l + c).width > mw && !NG.includes(c)) { out.push(l); l = c; } else l += c; } if (l) out.push(l); return out; };
    const fit = (t, x, y, s, mw, c) => { do font(s); while (g.measureText(t).width > mw && --s > 16); g.fillStyle = c; g.fillText(t, x, y); };
    const RAD = { x: 292, y: CARD.y + CARD.h + 394, R: 145 };
    font(31, false); const txt = wrap(w.text, 450);
    const midH = Math.max(430, txt.length * 46 + 70), rowsY = CARD.y + CARD.h + 190 + midH;
    font(31, false); const rows = w.rows.map(([h, c, a]) => [h, c, wrap(a.join("・"), 725)]), rowH = a => a[2].length * 44 + 32;
    font(21, false); const foot = wrap(FOOT, W - 130), H = rowsY + rows.reduce((t, a) => t + rowH(a) + 12, 0) + foot.length * 30 + 66;
    cv.width = W; cv.height = H;
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f6f1ff'); bg.addColorStop(1, '#eaf3ff'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    p.box(20, 20, W - 40, H - 40, 36, '#fff', 0);
    g.textAlign = 'center';
    fit('🧩 3つ合わせたキャラクター', W / 2, 92, 42, 900, '#7b2fbf');
    fit(item.name || '占い', W / 2, 156, 48, 900, '#111');
    fit(`${item.date}${item.zodiac ? ' (' + item.zodiac + ')' : ''}${item.bloodType ? ' ・ ' + item.bloodType : ''}`, W / 2, 202, 29, 900, '#555');
    // もとの3つ
    [[210, item.star.replace(/[(（].*/, '') + (r.plus ? '（＋）' : '（－）'), '#8b6f47'], [540, r.gg.name, '#a07d10'], [870, '鍵の数 ' + r.key, '#7b2fbf']].forEach(([x, t, c], i) => {
      if (i === 0) { const im = _chibiCache[_chibiKeys(item)[0]]; if (im) g.drawImage(im, x - 78, 222, 156, 156 * 138 / 120); }
      else if (i === 1) { if (!drawGogyoArt(g, r.gg.id, x, 314, 80)) { p.oval(x, 314, 80, 80, '#2a1845', 0); drawGogyoEmblem(g, r.gg.base, x, 314, 52, r.plus ? '#f5d76e' : '#d7deeb'); } p.oval(x, 314, 80, 80, null, 5, r.plus ? '#d4af37' : '#aab4c8'); }
      else { g.save(); drawMascot(g, x, 320, 66, r.key, KAB_C[r.key][1]); g.restore(); }
      g.textAlign = 'center'; fit(t, x, 438, 31, 300, c);
    });
    g.textAlign = 'center'; [375, 705].forEach(x => fit('＋', x, 332, 54, 80, '#b9a6d8'));
    // 新しいキャラクターの場所（キャラクターは、あとから重ねる）
    const cb = g.createLinearGradient(0, CARD.y, 0, CARD.y + CARD.h); cb.addColorStop(0, C.bg[0]); cb.addColorStop(1, C.bg[1]);
    p.box(CARD.x, CARD.y, CARD.w, CARD.h, 40, cb, 8, r.plus ? '#e0b43c' : '#b3bfd2');
    g.save(); g.globalAlpha = .55; for (let i = 0; i < 16; i++) { const x = CARD.x + 60 + (i * 367) % (CARD.w - 120), y = CARD.y + 60 + (i * 211) % 560; if (Math.abs(x - W / 2) > 270) p.star(x, y, 9 + i % 4 * 5, '#fff', 0, 4, .35); } g.restore();
    p.oval(W / 2, CARD.y + 690, 300, 42, 'rgba(255,255,255,.55)', 0);
    g.textAlign = 'center'; fit(r.name, W / 2, CARD.y + CARD.h - 28, 50, 900, '#3a2b45');
    // どの部品が、どの占いから来たか
    [[CARD.x + 24, CARD.y + 36, 'left', '六星占術', DECO[r.s] + 'と髪の色', '#8b6f47'], [CARD.x + 24, CARD.y + 560, 'left', '五星三心', MATE[r.gg.base], '#a07d10'], [CARD.x + CARD.w - 24, CARD.y + 560, 'right', 'カバラ', KAB_C[r.key][2] + 'と服の色', '#7b2fbf']].forEach(([x, y, al, a, b, c]) => {
      g.textAlign = al; fit(a, x, y + 20, 23, 250, c); fit(b, x, y + 52, 26, 250, '#4b3a3f');
    });
    if (r.sub) { g.textAlign = 'right'; fit('霊合星人', CARD.x + CARD.w - 24, CARD.y + 56, 23, 250, '#af52de'); fit('前髪に裏の星の色', CARD.x + CARD.w - 24, CARD.y + 88, 26, 260, '#4b3a3f'); }
    // ひとこと
    const hy = CARD.y + CARD.h + 78; g.textAlign = 'center'; fit(w.head[0], W / 2, hy, 38, 940, '#7b2fbf'); fit(w.head[1], W / 2, hy + 62, 54, 940, '#222');
    // 6つの力のグラフ
    const ang = i => -Math.PI / 2 + i * T / 6, at = (i, k) => [RAD.x + Math.cos(ang(i)) * RAD.R * k, RAD.y + Math.sin(ang(i)) * RAD.R * k], hex = f => p.shape.bind(p, () => { for (let i = 0; i < 6; i++) g.lineTo(...at(i, f(i))); g.closePath(); });
    [1, .75, .5, .25].forEach(k => hex(() => k)(k === 1 ? '#faf7ff' : null, 2, '#d9cfee'));
    for (let i = 0; i < 6; i++) p.line([[RAD.x, RAD.y], at(i, 1)], '#d9cfee', 2);
    const val = i => .18 + .82 * Math.min(1, r.pow[i] / 2.7); hex(val)('rgba(168,85,247,.32)', 6, '#8b3fe0');
    for (let i = 0; i < 6; i++) { p.oval(...at(i, val(i)), 7, 7, '#8b3fe0', 0); const [x, y] = at(i, 1.17); g.textAlign = i === 0 || i === 3 ? 'center' : i < 3 ? 'left' : 'right'; const top = r.rank.indexOf(i) < 2; fit(POW[i], x - (i === 0 || i === 3 ? 0 : i < 3 ? 8 : -8), y + (i === 0 ? 2 : i === 3 ? 20 : 10), 27, 125, top ? '#7b2fbf' : '#666'); }
    g.textAlign = 'left'; font(31, false); g.fillStyle = '#333'; const ty = RAD.y - txt.length * 23 + 34; txt.forEach((t, i) => g.fillText(t, 572, ty + i * 46));
    // まとめの表
    let y = rowsY; rows.forEach(a => { const h = rowH(a); p.box(50, y, 980, h, 18, '#faf7f2', 0); p.box(50, y, 210, h, 18, a[1], 0); g.textAlign = 'center'; fit(a[0], 155, y + h / 2 + 11, 31, 190, '#fff'); g.textAlign = 'left'; font(31, false); g.fillStyle = '#2d2a26'; a[2].forEach((t, i) => g.fillText(t, 286, y + 49 + i * 44)); y += h + 12; });
    font(21, false); g.fillStyle = '#777'; foot.forEach((t, i) => g.fillText(t, 60, y + 28 + i * 30));
    return cv;
  }
  const put = (g, r, t) => { g.save(); g.translate(W / 2, CARD.y + 690); g.scale(1.14, 1.14); chara(g, r, t); g.restore(); };
  window.mittsuPicture = r => { const cv = picture(r); put(cv.getContext('2d'), r, 0); return cv; };

  // ---- 画面 ----
  const hist = () => { try { return JSON.parse(localStorage.getItem('rokuseiHistory') || '[]'); } catch (e) { return []; } };
  const snd = k => { if (typeof playSound === 'function') { try { playSound(k); } catch (e) {} } };
  const view = $('m3_view'), box = $('m3Modal').querySelector('.modal-content');
  let now = null, idx = -1, list = [], raf = 0, ticket = 0;
  const near = s => { const j = list.indexOf(idx) + s; return list.includes(idx) && j >= 0 && j < list.length ? list[j] : null; };
  function show(i) {
    const item = hist()[i], my = ++ticket; if (!item) return;
    idx = i; now = null; cancelAnimationFrame(raf); $('m3_save').disabled = true;
    const k = list.indexOf(i); $('m3_pos').textContent = k >= 0 ? (k + 1) + ' / ' + list.length + '人' : '';
    $('m3_prev').disabled = near(-1) === null; $('m3_next').disabled = near(1) === null;
    preloadChibis(_chibiKeys(item), () => {
      if (my !== ticket) return;
      const r = read(item); view.style.display = r ? 'block' : 'none'; $('m3_none').style.display = r ? 'none' : 'block'; if (!r) return;
      const base = picture(r), g = view.getContext('2d'), t0 = performance.now(), c = CARD; view.width = base.width; view.height = base.height; g.drawImage(base, 0, 0);
      view.setAttribute('aria-label', r.name + '。' + words(r).head.join('') + '。' + words(r).text);
      now = r; $('m3_save').disabled = false;
      (function tick() {
        if (my !== ticket) return; raf = requestAnimationFrame(tick);
        g.save(); g.beginPath(); g.rect(c.x + 8, c.y + 8, c.w - 16, c.h - 16); g.clip(); g.drawImage(base, c.x, c.y, c.w, c.h, c.x, c.y, c.w, c.h); put(g, r, (performance.now() - t0) / 1000 + .001); g.restore();
      })();
    });
  }
  window.openMittsu = i => { if (!hist()[i]) return; snd('success'); list = typeof window.detailOrder === 'function' ? window.detailOrder() : [i]; $('detailModal').style.display = 'none'; $('m3Modal').style.display = 'flex'; box.scrollTop = 0; show(i); };
  window.closeMittsu = () => { ticket++; cancelAnimationFrame(raf); now = null; $('m3Modal').style.display = 'none'; if (idx >= 0 && hist()[idx]) showDetail(idx), $('detailModal').style.display = 'flex'; idx = -1; };
  const go = s => { const to = near(s); if (to !== null) { snd('click'); show(to); } };
  $('m3_prev').addEventListener('click', () => go(-1)); $('m3_next').addEventListener('click', () => go(1));
  addEventListener('keydown', e => { if ($('m3Modal').style.display !== 'flex') return; if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'Escape') window.closeMittsu(); });
  let x0 = null, y0 = 0;
  box.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); });
  $('m3_save').addEventListener('click', async () => {
    if (!now) return; const r = now, name = ((r.item.name || '占い') + '_3つ合わせ').replace(/[\/:*?"<>|\s]/g, '') + '.png';
    const blob = await new Promise(ok => window.mittsuPicture(r).toBlob(ok, 'image/png'));
    if (!blob) { alert('画像を作れませんでした。もう一度ためしてください。'); return; }
    const file = new File([blob], name, { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); showSaved(); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); showSaved(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  });
})();
