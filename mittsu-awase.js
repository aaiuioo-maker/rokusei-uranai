// =============================================================
// 3つ合わせる：六星占術・五星三心占い・カバラ数秘術を合わせた、新しいキャラクターとまとめの文
//   「この人を画像で表示」とは別の画面・別の画像（あちらの画像と GIF には何もしない）
//   キャラクターは絵のファイルを使わず、ここで描く。部品の組み合わせで 12タイプ × 12の数 ＝ 144パターン：
//     ・六星占術 → 髪の色と頭の飾り   ・五星三心 → 相棒や羽と、金・銀のふち   ・カバラ → 鍵の数＝服の色・持ち物・うしろの紋章・胸の宝石、魂の数＝耳かざり、使命数＝腕輪
//     ・男女 → 髪型   ・＋－ → 表情   ・霊合星人 → 右半分の髪・右目・頭の右の飾りが、裏の星。画像では「裏の顔」も丸の中に出す
//   直したら index.html の mittsu-awase.js?v= を1つ上げる
// =============================================================
(function mittsuAwase() {
  const $ = id => document.getElementById(id), T = Math.PI * 2, INK = '#4b3a3f';

  // ---- 6つの力（0〜3）：行動力・思いやり・明るさ・誠実さ・思慮深さ・自由さ ----
  //   思いやりは、やさしさだけでなく、気配り・共感・面倒見・人に合わせる力も入れて点を付ける
  const POW = ['行動力', '思いやり', '明るさ', '誠実さ', '思慮深さ', '自由さ'];
  const P_SIX = { saturn: [1,1,0,3,2,1], venus: [3,1,3,0,2,3], mars: [1,0,0,1,2,3], uranus: [1,3,3,0,1,1], jupiter: [1,2,0,3,1,0], mercury: [2,1,0,2,3,2] };
  const P_FIVE = {
    gold_compass: [1,2,0,3,2,0], silver_compass: [0,2,0,3,1,0], gold_indian: [2,1,3,0,1,2], silver_indian: [1,1,2,0,1,3],
    gold_phoenix: [3,0,0,3,1,1], silver_phoenix: [2,0,0,3,1,2], gold_clock: [1,3,2,1,1,0], silver_clock: [0,3,2,1,0,0],
    gold_chameleon: [1,1,1,2,3,0], silver_chameleon: [1,2,1,1,3,0], gold_dolphin: [3,0,2,2,0,1], silver_dolphin: [1,2,3,0,0,3] };
  const P_KAB = { 1: [3,0,1,1,1,2], 2: [0,3,1,1,1,0], 3: [1,1,3,0,2,2], 4: [0,1,0,3,1,0], 5: [2,1,2,0,1,3], 6: [0,3,1,2,0,0], 7: [0,0,0,2,3,1], 8: [3,1,1,2,1,0], 9: [0,3,1,0,3,1], 11: [0,3,1,0,3,1], 22: [3,1,1,2,2,0], 33: [0,3,2,1,0,1] };
  const TOP = ['自分から道を切りひらく人', '人をそっと支える人', 'まわりを元気にする人', '最後までやりぬく人', '深く考えて答えを見つける人', '自分らしく生きる人'];
  const SUB = ['行動が早くて、', '思いやりがあって、', '明るくて、', '誠実で、', '思慮深くて、', '自由な心で、'];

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
    1: ['リーダー', '#e0483e', '太陽の旗'], 2: ['サポーター', '#f08fb0', '月の手鏡'], 3: ['ムードメーカー', '#ff9d2e', '虹のたて琴'], 4: ['堅実家', '#4f7f5c', '歯車の金づち'],
    5: ['自由人', '#25a5a0', '旅の地球儀'], 6: ['愛の人', '#ee6f8e', 'バラの花束'], 7: ['探求者', '#3f5fa8', '星の水晶玉'], 8: ['パワーの人', '#b8862b', '宝石の王しゃく'],
    9: ['賢者', '#6a55a8', '知恵のランタン'], 11: ['直感のメッセンジャー', '#5bb4e6', '流れ星のつえ'], 22: ['カリスマ実現者', '#c4622d', '金のお城'], 33: ['無限の愛', '#e9a6d8', '光の聖杯'] };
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
    return { item, s, sub: SIX[sub] ? sub : '', gg, key, soul, mis, plus, pow, rank, six, five, kab, g: itemGender(item), name: (SIX[sub] ? SIX[s].pre.slice(0, -1) + 'と' + SIX[sub].pre : SIX[s].pre) + FIVE[gg.base] + 'の' + KAB_C[key][0] };
  }

  const starName = t => (t || '').replace(/[(（].*/, '');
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
    const bm = r.sub && STAR_MEN[r.sub];
    return { head: [SUB[r.rank[1]], TOP[r.rank[0]]], text: out.join(''),
      rows: [...(bm ? [['裏の顔', '#8a4fc0', [starName(r.item.subStar) + '：' + bm[0][1], one(bm[1][1]), one(bm[1][3])]]] : []), ['よいところ', '#1f8a4c', [one(sm[1][1]), flat(gm[0]), one(km[0])]], ['気をつける', '#c0562b', [one(sm[1][3]), flat(gm[2]), one(km[1])]],
        ['向いている', '#2b6cb8', [km[2]]], ['恋愛・お金', '#d6336c', [sm[2][1], sm[2][3]]]] };
  }

  // ---- それぞれのくわしい説明（画像の下のほうに、占いごと・部品ごとに1枚ずつ） ----
  const DECO_WHY = { saturn: '輪は、自分のきまりを大切に守るしるし', venus: '星は、ぱっと明るく目を引くしるし', mars: '炎は、心の中で燃える個性のしるし', uranus: '月は、人をやさしく照らすしるし', jupiter: '葉っぱは、ゆっくり大きく育つしるし', mercury: 'しずくは、すずしい頭と流れる力のしるし' };
  const MATE_WHY = { compass: '正しい方向をきちんと守るしるし', indian: '風のように、どこへでも行けるしるし', phoenix: '決めたことを燃やしつづけるしるし', clock: '人と同じ時間を大切にするしるし', chameleon: 'まわりを見て、色を合わせられるしるし', dolphin: '目標へ元気に泳いでいくしるし' };
  const ITEM_WHY = { 1: '先頭に立って、みんなを引っぱるしるし', 2: '相手の心をやさしく映すしるし', 3: 'まわりを楽しくする音のしるし', 4: 'こつこつ、しっかり作り上げるしるし', 5: '広い世界へ出ていくしるし', 6: '愛情を人にわたすしるし', 7: '奥にある答えをさがすしるし', 8: '力を持って、大きくまとめるしるし', 9: '知恵の明かりで人を照らすしるし', 11: 'ひらめきを受けとって、伝えるしるし', 22: '大きな夢を形にするしるし', 33: '愛をたっぷり注ぐしるし' };
  function parts(r) {
    const flat = t => t.replace(/、／|／/g, m => m === '／' ? '' : '、'), P = '#7b2fbf', G = '#1f8a4c', O = '#c0562b', B = '#2b6cb8', D = '#8a6d3b', gm = GOGYO_MEN[r.gg.id], km = KAB_MEN[r.key];
    const star = s => { const m = STAR_MEN[s]; return [['性格', P, m[0][1] + '、' + m[0][3]], ['よいところ', G, m[1][1]], ['気をつける', O, m[1][3]], ['恋愛', '#d6336c', m[2][1]], ['お金', '#a87400', m[2][3]]]; };
    const pm = r.plus ? '（＋）' : '（－）', out = [];
    const num = n => n + '（' + kabInfo(n).name + '）';   // 呼び名は、アプリにもとからあるもの
    // [見出し, 名前, 色, 絵の見どころ（x, y, 大きさ）, 行]
    out.push([r.sub ? '六星占術：表の星' : '六星占術', starName(r.item.star) + pm, '#8b6f47', [0, -462, .68], [['絵の部品', D, DECO[r.s] + (r.sub ? '・左の髪・左の目' : '・髪と目の色') + '。' + DECO_WHY[r.s]], ...star(r.s)]]);
    if (r.sub) out.push(['六星占術：裏の星', starName(r.item.subStar), '#8a4fc0', [100, -396, .9], [['絵の部品', D, '頭の右の飾り・右の髪・右の目。' + DECO_WHY[r.sub]], ['裏の星とは', B, '霊合星人だけが持つ、もうひとつの顔。ふだんは見えにくい面です'], ...star(r.sub)]]);
    out.push(['五星三心占い', r.gg.name, '#a07d10', [-124, -186, .82], [['絵の部品', D, MATE[r.gg.base] + '。' + MATE_WHY[r.gg.base]], ['金と銀', '#8d7a2a', r.plus ? '服のふちと首かざりが金色。「金」のタイプのしるし' : '服のふちと首かざりが銀色。「銀」のタイプのしるし'], ['特徴', P, flat(gm[0]) + '。' + flat(gm[1])], ['気をつける', O, flat(gm[2])]]]);
    out.push(['カバラ：鍵の数', num(r.key), KAB_C[r.key][1], [134, -226, .7], [['絵の部品', D, KAB_C[r.key][2] + '・服の色・うしろの紋章・胸の宝石。' + ITEM_WHY[r.key]], ['どんな数？', B, '生年月日から出す、いちばん中心の数'], ['よいところ', G, km[0]], ['気をつける', O, km[1]], ['向いている', '#2b6cb8', km[2]]]]);
    out.push(['カバラ：魂の数', num(r.soul), (KAB_C[r.soul] || KAB_C[r.key])[1], [-124, -258, 1.15], [['絵の部品', D, '耳かざりの色'], ['どんな数？', B, '生まれた日から出す、素の自分。子どものころに強く出ます'], ['意味', P, SOUL[r.soul] || '']]]);
    out.push(['カバラ：使命数', num(r.mis), (KAB_C[r.mis] || KAB_C[r.key])[1], [-90, -160, 1.15], [['絵の部品', D, '腕輪の色'], ['どんな数？', B, '生まれた月と日から出す、人生の宿題'], ['意味', P, MISSION[r.mis] || '']]]);
    return out;
  }
  window.mittsuParts = parts;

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

  // 頭の右につける、裏の星の小さな飾り（霊合星人だけ）
  function backDeco(p, g, s, wv) {
    if (s === 'saturn') { p.oval(0, -18, 23, 23, '#d99a55'); p.oval(0, -18, 40, 10, null, 11, INK, -.3); p.oval(0, -18, 40, 10, null, 5, '#ffe0a0', -.3); p.shape(() => g.arc(0, -19, 20, Math.PI * 1.02, Math.PI * 1.9), '#d99a55', 0); }
    else if (s === 'venus') { p.star(0, -18, 32, '#ffe45c'); p.star(30, 10, 13, '#fff6c0', 3); }
    else if (s === 'mars') { const h = 66 * (1 + wv(.9, .07)); p.flame(0, 8, 26, h, '#ff6a2b'); p.flame(0, 5, 14, h * .55, '#ffd84a', 0); }
    else if (s === 'uranus') { p.shape(() => { g.arc(0, -18, 30, .28 * Math.PI, 1.5 * Math.PI); g.quadraticCurveTo(-22, -16, 17, 6); }, '#ffe98a', 4); p.star(18, -26, 11, '#fff', 3, 4, .4); }
    else if (s === 'jupiter') { p.leaf(0, 6, 34, -.6 + wv(2.5, .09), '#a5dc6a'); p.leaf(0, 6, 34, .6 + wv(2.5, .09), '#7cc653'); p.oval(0, 6, 9, 9, '#ff7a6b', 3); }
    else { p.drop(0, -12, 21, '#9ad8ff'); p.oval(-7, -8, 4, 7, '#fff', 0); p.drop(28, 6, 10, '#c9ecff', 3); }
  }

  // うしろの紋章（カバラ）：鍵の数だけ角のある星の形。t で、ゆっくり回る
  function emblem(p, g, k, rim, rimL, col, t) {
    const n = k, step = { 5: 2, 6: 2, 7: 3, 8: 3, 9: 4, 11: 4, 22: 9 }[k] || 1, R = 184, at = (i, q) => [Math.cos(-Math.PI / 2 + i * T / n) * q, Math.sin(-Math.PI / 2 + i * T / n) * q];
    p.at(0, -330, t ? t * T / 60 : 0, () => {
      p.oval(0, 0, 204, 204, 'rgba(255,255,255,.5)', 7, rim); p.oval(0, 0, R, R, null, 3, rim);
      if (k === 1 || k === 33) for (let i = 0, m = k === 1 ? 12 : 33; i < m; i++) { const a = i * T / m, c = Math.cos(a), d = Math.sin(a); p.line([[c * 130, d * 130], [c * (i % 2 ? 166 : 182), d * (i % 2 ? 166 : 182)]], col, k === 1 ? 9 : 4); }
      if (k === 2) [-1, 1].forEach(v => p.oval(v * 46, 0, 136, 136, null, 6, col));
      if (k > 2 && k < 33) for (let i = 0; i < n; i++) p.line([at(i, R), at(i + step, R)], col, k === 22 ? 2.5 : 6);
      for (let i = 0; i < n; i++) { const [x, y] = at(i, 194), q = k > 11 ? 8 : k > 7 ? 13 : 16; p.oval(x, y, q, q, i % 2 ? rimL : col, 4); if (q > 9) p.oval(x - q * .3, y - q * .35, q * .28, q * .28, '#fff', 0); }
    });
  }

  // ---- 新しいキャラクター。(0,0) が足もとの真ん中、高さはおよそ 560。t＝秒（0 のときは保存用の止まった絵） ----
  function chara(g, r, t) {
    const p = pen(g), C = SIX[r.s], col = KAB_C[r.key][1], dark = shade(col, -.25), lite = shade(col, .45), B = SIX[r.sub], soulC = (KAB_C[r.soul] || KAB_C[r.key])[1], misC = (KAB_C[r.mis] || KAB_C[r.key])[1], rim = r.plus ? '#e8b93a' : '#b9c4d6', rimL = r.plus ? '#ffe9a0' : '#eef2f8', skin = '#ffe3cf';
    const L = r.loop, wv = (s, a, o = 0) => Math.sin((t / (L ? L / Math.round(L / s) : s)) * T + o) * a,   // loop：GIF のとき。その秒数でぴったりひとまわりして、つなぎ目が出ない
       bob = t ? wv(2, 5) : 0, base = r.gg.base, k = r.key, fem = r.g === 'f', boy = r.g === 'm';
    g.save(); g.lineJoin = g.lineCap = 'round';
    p.oval(0, 4, 135 - bob, 17, 'rgba(70,50,60,.16)', 0);

    // 半分ずつぬる：左は表の星、右は裏の星（霊合星人だけ）
    const half = f => { f(C); if (B) { g.save(); g.beginPath(); g.rect(6, -700, 400, 700); g.clip(); f(B); g.restore(); } };
    if (!r.bust) emblem(p, g, k, rim, rimL, col, L ? 60 * wv(L, .3) / T : t);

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
    half(C => { if (fem) p.shape(() => { g.moveTo(-122, -350); g.bezierCurveTo(-162, -240, -140 + wv(3, 5), -178, -112 + wv(3, 6), -146); g.quadraticCurveTo(-60, -176, 0, -176); g.quadraticCurveTo(60, -176, 112 + wv(3, 6), -146); g.bezierCurveTo(140 + wv(3, 5), -178, 162, -240, 122, -350); }, shade(C.hair, -.14));
    else if (!boy) p.oval(0, -320, 134, 122, shade(C.hair, -.14)); });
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
    else p.oval(0, -102, 7, 7, rimL, 3);
    // えり
    if (k === 3) { p.shape(() => { g.moveTo(0, -196); g.lineTo(-36, -214); g.lineTo(-36, -176); g.closePath(); g.moveTo(0, -196); g.lineTo(36, -214); g.lineTo(36, -176); g.closePath(); }, '#ffdf57', 4); }
    else if (k === 5 || k === 2) { p.box(-54, -222, 108, 30, 14, lite, 4); p.at(-34, -200, .12 + wv(1.8, .08), () => p.box(-13, 0, 26, 62, 9, lite, 4)); }
    else p.shape(() => { g.moveTo(-44, -216); g.quadraticCurveTo(0, -170, 44, -216); g.quadraticCurveTo(0, -196, -44, -216); }, rimL, 4);

    // 首かざり：鍵の数の入った宝石
    p.line([[-36, -204], [-22, -180], [0, -168], [22, -180], [36, -204]], INK, 8); p.line([[-36, -204], [-22, -180], [0, -168], [22, -180], [36, -204]], rim, 4);
    p.at(0, -152, 0, () => { p.star(0, 0, 30, rim, 4, 8, .8); p.oval(0, 0, 19, 19, dark, 3); g.font = 'bold ' + (k > 9 ? 22 : 27) + 'px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(k, 0, k > 9 ? 8 : 10); });

    // 頭
    const tilt = wv(4, .025);
    g.save(); g.translate(0, -215); g.rotate(tilt); g.translate(0, 215);
    if (r.s === 'saturn') g.save(), p.at(0, -404, -.14, () => p.shape(() => g.ellipse(0, 0, 164, 36, 0, Math.PI, T), null, 24)), p.at(0, -404, -.14, () => p.shape(() => g.ellipse(0, 0, 164, 36, 0, Math.PI, T), null, 14, '#f3c46a')), g.restore();
    [-1, 1].forEach(s => p.oval(s * 116, -312, 20, 24, skin));
    // 耳かざり：魂の数の色
    [-1, 1].forEach(s => p.at(s * 124, -290, wv(1.8, .12), () => { p.oval(0, 4, 6, 6, rim, 3); p.line([[0, 10], [0, 18]], INK, 4); p.shape(() => { g.moveTo(0, 16); g.lineTo(13, 34); g.lineTo(0, 58); g.lineTo(-13, 34); g.closePath(); }, soulC, 4); p.line([[-4, 33], [0, 26]], '#fff', 4); }));
    p.shape(() => { g.moveTo(-118, -332); g.bezierCurveTo(-122, -236, -62, -208, 0, -208); g.bezierCurveTo(62, -208, 122, -236, 118, -332); g.bezierCurveTo(116, -430, -116, -430, -118, -332); }, skin);
    // 顔
    const bl = L ? L / 2 : 3.4, blink = t && (t % bl) > bl - .16, FC = C;
    [-1, 1].forEach(s => { const C = s > 0 && B || FC, eye = shade(C.hair, -.45);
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
    half(C => {
    p.shape(() => {
      g.moveTo(-126, boy ? -322 : -296); g.bezierCurveTo(-150, -470, -70, -488, 0, -488); g.bezierCurveTo(70, -488, 150, -470, 126, boy ? -322 : -296);
      if (boy) { g.lineTo(106, -356); g.lineTo(82, -388); g.lineTo(58, -350); g.lineTo(22, -396); g.lineTo(-10, -350); g.lineTo(-46, -396); g.lineTo(-74, -350); g.lineTo(-104, -376); }
      else { g.quadraticCurveTo(108, -332, 98, -378); g.quadraticCurveTo(50, -352, 20, -396); g.quadraticCurveTo(-26, -346, -96, -366); g.quadraticCurveTo(-108, -332, -126, -296); }
      g.closePath();
    }, C.hair);
    if (boy) [[-58, -474, -.5], [0, -486, 0], [58, -474, .5]].forEach(([x, y, a]) => p.at(x, y, a, () => { p.shape(() => { g.moveTo(-24, 8); g.lineTo(5, -30); g.lineTo(26, 8); }, C.hair); p.oval(0, 16, 30, 11, C.hair, 0); }));
    p.shape(() => g.arc(0, -372, 92, 1.18 * Math.PI, 1.48 * Math.PI), null, 11, C.lite);
    if (C === B) p.shape(() => g.arc(0, -372, 92, 1.52 * Math.PI, 1.82 * Math.PI), null, 11, C.lite);
    });
    if (B) p.at(112, -396, .55 + wv(3, .05), () => backDeco(p, g, r.sub, wv), 1.15, 1.15);   // 霊合：裏の星の飾り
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
    const la = [-112, -148], ra = [124, -146], sleeve = (s, [x, y]) => { p.shape(() => { g.moveTo(s * 48, -206); g.quadraticCurveTo(s * 92, -196, x + s * 8, y - 12); g.lineTo(x - s * 14, y + 12); g.quadraticCurveTo(s * 70, -142, s * 58, -150); g.closePath(); }, k === 7 ? '#ffffff' : col); };
    sleeve(-1, la); sleeve(1, ra);
    [[-1, la], [1, ra]].forEach(([s, [x, y]]) => { p.oval(x - s * 27, y - 13, 12, 25, rim, 4, INK, s * .46); p.oval(x - s * 27, y - 13, 9, 12, misC, 3, INK, s * .46); });   // 腕輪：使命数の色
    const sw = wv(2, .07), glow = (x, y, q, c, a = .4) => { g.save(); g.globalAlpha *= a + wv(1.6, .1); const d = g.createRadialGradient(x, y, 4, x, y, q); d.addColorStop(0, c); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(x - q, y - q, q * 2, q * 2); g.restore(); };
    const twk = (x, y, q, o = 0) => p.star(x, y, q * (1 + wv(1.5, .25, o)), '#fff', 3, 4, .35), gem = (x, y, q, c) => { p.shape(() => { g.moveTo(x - q, y - q * .3); g.lineTo(x - q * .5, y - q); g.lineTo(x + q * .5, y - q); g.lineTo(x + q, y - q * .3); g.lineTo(x, y + q); g.closePath(); }, c, 4); p.line([[x - q * .45, y - q * .45], [x, y - q * .6]], '#fff', 4); };
    p.at(...la, -sw, () => {
      if (base === 'compass') { p.oval(-14, -42, 42, 42, rim); p.oval(-14, -42, 31, 31, '#fffdf2', 3); p.at(-14, -42, .6 + wv(3, .35), () => { p.shape(() => { g.moveTo(0, -26); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); }, '#e2453d', 2); p.shape(() => { g.moveTo(0, 26); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); }, '#5b7bb5', 2); }); }
      else if (base === 'indian') p.at(-4, 6, -.35, () => { p.shape(() => { g.moveTo(0, 0); g.bezierCurveTo(-42, -50, -34, -112, 4, -142); g.bezierCurveTo(38, -104, 36, -48, 0, 0); }, '#fff6df'); p.shape(() => { g.moveTo(-26, -92); g.quadraticCurveTo(-14, -128, 4, -142); g.quadraticCurveTo(24, -122, 29, -92); g.quadraticCurveTo(0, -78, -26, -92); }, r.plus ? '#ff9a3c' : '#63b7c9', 4); p.line([[0, 14], [2, -124]], INK, 4); });
      else if (base === 'phoenix') p.at(-20, -36, 0, () => { p.oval(0, 0, 32, 30, r.plus ? '#ff8b3d' : '#b4c6f0'); p.flame(0, -24, 13, 30, r.plus ? '#ffd24a' : '#e6eeff', 3); p.oval(-11, -5, 4.5, 6, INK, 0); p.oval(7, -5, 4.5, 6, INK, 0); p.shape(() => { g.moveTo(-8, 4); g.lineTo(4, 4); g.lineTo(-2, 14); g.closePath(); }, '#ffcf3f', 3); });
      else if (base === 'clock') { p.oval(-14, -42, 42, 42, rim); p.oval(-14, -42, 32, 32, '#fff', 3); p.line([[-14, -42], [-14, -64]], INK, 5); const a = t ? t * T / (L || 6) : .7; p.line([[-14, -42], [-14 + Math.cos(a) * 19, -42 + Math.sin(a) * 19]], '#d8505c', 4); p.box(-22, -96, 16, 13, 4, rim, 4); }
      else if (base === 'chameleon') p.at(-20, -28, 0, () => { p.shape(() => { g.moveTo(-46, 6); g.quadraticCurveTo(-44, -30, -8, -32); g.quadraticCurveTo(12, -58, 24, -24); g.quadraticCurveTo(40, 4, 26, 18); g.quadraticCurveTo(-20, 26, -46, 6); }, r.plus ? '#8fd06a' : '#7cc7b4'); p.oval(-14, -12, 15, 15, '#fffbe6', 4); p.oval(-17 + wv(3, 4), -12, 6, 6, INK, 0); p.line([[-42, 7], [-26, 10]], INK, 4); });
      else p.at(-22, -32, -.25 + wv(1.6, .1), () => { p.shape(() => { g.moveTo(-60, 2); g.quadraticCurveTo(-46, -12, -34, -18); g.quadraticCurveTo(-12, -40, 20, -24); g.quadraticCurveTo(38, -14, 46, 14); g.quadraticCurveTo(62, 12, 66, 28); g.quadraticCurveTo(46, 30, 36, 36); g.quadraticCurveTo(30, 20, 20, 16); g.quadraticCurveTo(-20, 24, -60, 2); }, r.plus ? '#5ab2ea' : '#9fb9dc'); p.shape(() => { g.moveTo(-2, -31); g.lineTo(18, -52); g.lineTo(20, -24); }, r.plus ? '#5ab2ea' : '#9fb9dc', 4); p.oval(-29, -7, 4.5, 5, INK, 0); });
      p.oval(0, 0, 21, 20, skin);
    });
    p.at(...ra, sw + .1, () => {
      if (k === 1) { p.line([[0, 40], [0, -160]], INK, 15); p.line([[0, 38], [0, -158]], '#e8b93a', 7); p.shape(() => { g.moveTo(5, -152); g.quadraticCurveTo(44, -172 + wv(1.3, 7), 94, -148); g.lineTo(78, -116); g.lineTo(94, -84); g.quadraticCurveTo(44, -108 + wv(1.3, 7), 5, -88); g.closePath(); }, '#ff5a4d'); p.star(42, -124, 25, '#ffb52e', 3, 12, .68); p.oval(42, -124, 12, 12, '#ffe45c', 3); p.oval(0, -168, 12, 12, '#ffe45c'); }
      else if (k === 2) p.at(4, 0, .14, () => { p.box(-8, -36, 16, 72, 7, rim); p.oval(0, -78, 46, 48, rim); p.oval(0, -78, 34, 36, '#cfe6ff', 4); p.shape(() => { g.arc(-2, -78, 21, .28 * Math.PI, 1.5 * Math.PI); g.quadraticCurveTo(-18, -76, 10, -62); }, '#fff3a8', 3); [-1, 1].forEach(s => p.heart(s * 42, -44, 10, '#ff7ba3', 3)); p.heart(0, -132, 15, '#ff7ba3', 4); twk(18, -94, 9); });
      else if (k === 3) { p.at(8, -4, .12, () => { const U = [[-12, -2], [-34, -34], [-32, -72], [-44, -108]], V = U.map(([x, y]) => [-x, y]); [U, V].forEach(a => { p.line(a, INK, 19); p.line(a, '#ffc53d', 11); }); p.line([[-36, -94], [36, -94]], INK, 15); p.line([[-36, -94], [36, -94]], '#ffe08a', 7); ['#ff5a5a', '#ffae3b', '#4fc06a', '#4aa3ee', '#a06be0'].forEach((c, i) => p.line([[-20 + i * 10, -88], [-12 + i * 6, -12 + wv(.5, 1, i)]], c, 4)); p.box(-20, -14, 40, 18, 8, '#ffc53d'); }); g.font = 'bold 40px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#e0558a'; g.fillText('♪', 58, -96 + wv(1.4, 7)); g.fillStyle = '#4a8fd8'; g.fillText('♫', 50, -142 - wv(1.4, 5)); }
      else if (k === 4) p.at(0, 0, .2, () => { p.box(-8, -92, 16, 128, 7, '#a86f3c'); p.line([[-4, 8], [4, 2], [-4, -6], [4, -12]], '#ffe0a0', 4); p.box(-52, -128, 104, 46, 10, '#9aa7b8'); [-44, 32].forEach(x => p.box(x, -132, 12, 54, 4, '#e8b93a', 4)); p.at(0, -105, t ? t * (L ? 7 * T / 9 / L : .8) : 0, () => { p.star(0, 0, 36, '#ffcf52', 4, 9, .76); p.oval(0, 0, 13, 13, '#4f7f5c', 4); }); });
      else if (k === 5) p.at(10, -6, .1, () => { p.box(-26, -16, 52, 16, 7, '#9c6a3c'); p.line([[0, -18], [0, -30]], INK, 13); g.save(); p.oval(0, -74, 39, 39, '#4fb4ea'); g.beginPath(); g.arc(0, -74, 37, 0, T); g.clip(); const d = t ? (t * (L ? 104 / L : 14)) % 104 : 0; [d - 104, d].forEach(q => { p.oval(q - 14, -88, 20, 13, '#6cc46a', 0, INK, .4); p.oval(q + 10, -56, 14, 17, '#6cc46a', 0); p.oval(q + 42, -82, 10, 8, '#6cc46a', 0); }); g.restore(); p.oval(0, -74, 39, 39, null, 5); p.at(0, -74, .4, () => { p.shape(() => g.arc(0, 0, 50, -.5 * Math.PI, .5 * Math.PI), null, 12); p.shape(() => g.arc(0, 0, 50, -.5 * Math.PI, .5 * Math.PI), null, 6, '#ffcf52'); [-50, 50].forEach(y => p.oval(0, y, 7, 7, '#ffcf52', 3)); }); p.at(44, -140 + wv(1.5, 5), -.2, () => p.shape(() => { g.moveTo(-26, 4); g.lineTo(28, -14); g.lineTo(6, 20); g.lineTo(0, 6); g.closePath(); }, '#fff', 4)); });
      else if (k === 6) { [[-44, -50, -.9], [52, -52, .9], [4, -96, 0]].forEach(([x, y, a]) => p.leaf(x * .6, y * .7, 34, a, '#6dbb62')); p.shape(() => { g.moveTo(2, 40); g.lineTo(-38, -38); g.quadraticCurveTo(4, -18, 46, -38); g.closePath(); }, '#fff0f4'); [[-26, -56, '#ff6f91'], [34, -58, '#ff9d5c'], [4, -94, '#ffd0dc'], [4, -48, '#e8415f']].forEach(([x, y, c]) => { p.oval(x, y, 23, 22, c); p.shape(() => { g.arc(x, y, 13, .2, 4.2); }, null, 4, shade(c, -.3)); p.shape(() => { g.arc(x + 1, y, 6, 2.6, 7); }, null, 4, shade(c, -.3)); }); [-1, 1].forEach(s => p.shape(() => { g.moveTo(4, 4); g.quadraticCurveTo(4 + s * 30, -18, 4 + s * 32, 6); g.quadraticCurveTo(4 + s * 28, 24, 4, 4); }, '#ffd34d', 4)); }
      else if (k === 7) { glow(8, -72, 74, '#8fd0ff', .6); p.shape(() => { g.moveTo(-22, 2); g.lineTo(-32, -34); g.lineTo(48, -34); g.lineTo(38, 2); g.closePath(); }, '#e8b93a'); p.oval(8, -74, 45, 45, '#a9dcff'); p.oval(8, -58, 34, 26, 'rgba(110,120,230,.45)', 0); p.star(8, -72, 22, '#fff3a8', 3, 5, .5, t ? t * (L ? 2 * T / 5 / L : .5) : 0); p.line([[-20, -90], [-8, -104]], '#fff', 8); gem(8, -17, 11, '#3f5fa8'); twk(58, -116, 13); twk(-38, -122, 9, 2); }
      else if (k === 8) { p.line([[0, 44], [0, -84]], INK, 17); p.line([[0, 42], [0, -84]], '#ffd34d', 9); p.oval(0, 46, 10, 10, '#d8404e', 4); p.shape(() => { g.moveTo(-34, -84); g.lineTo(-44, -128); g.lineTo(-20, -108); g.lineTo(0, -142); g.lineTo(20, -108); g.lineTo(44, -128); g.lineTo(34, -84); g.closePath(); }, '#ffd34d'); [[-44, -130], [0, -146], [44, -130]].forEach(([x, y]) => p.oval(x, y, 8, 8, '#6fc3f2', 4)); gem(0, -99, 17, '#e0344c'); twk(40, -158, 12); }
      else if (k === 9) { glow(6, -50, 84, '#ffdf6b', .75); p.at(6, 8, wv(2.2, .06), () => { p.shape(() => g.arc(0, -108, 18, Math.PI, 0), null, 7); p.shape(() => { g.moveTo(-36, -92); g.lineTo(0, -124); g.lineTo(36, -92); g.closePath(); }, '#8a5fb8'); p.box(-29, -92, 58, 68, 6, '#fff6c9'); p.flame(0, -34, 16, 44 * (1 + wv(.8, .08)), '#ff9a2e', 3); p.flame(0, -36, 8, 22, '#fff3a0', 0); [-29, 29].forEach(x => p.line([[x, -90], [x, -26]], INK, 8)); p.box(-38, -28, 76, 17, 6, '#8a5fb8'); p.star(0, -102, 9, '#ffe45c', 2); }); }
      else if (k === 11) { p.line([[0, 42], [0, -92]], INK, 14); p.line([[0, 40], [0, -90]], '#e8f4ff', 7); ['#ff8fb0', '#ffd65c', '#7fd0ff'].forEach((c, i) => p.line([[14 + i * 9, -98 + i * 11], [48 + i * 7, -74 + i * 14 + wv(1.3, 4, i)], [72 + i * 2, -34 + i * 14 + wv(1.3, 6, i)]], c, 9)); [-1, 1].forEach(s => p.at(0, -76, wv(1.1, .1) * s, () => p.shape(() => { g.moveTo(0, 0); g.quadraticCurveTo(s * 20, -26, s * 40, -18); g.quadraticCurveTo(s * 34, 6, 0, 12); }, '#fff', 4))); p.star(0, -116, 38, '#ffe45c', 5, 5, .5, wv(3, .2)); p.oval(0, -114, 9, 9, '#5bb4e6', 3); twk(46, -140, 10); }
      else if (k === 22) p.at(16, -14, 0, () => { p.oval(0, 8, 58, 15, '#8fce7a'); p.box(-36, -52, 72, 58, 4, '#ffe9a8'); [-38, 38].forEach(x => { p.box(x - 13, -72, 26, 78, 3, '#ffd766'); p.shape(() => { g.moveTo(x - 19, -72); g.lineTo(x, -106); g.lineTo(x + 19, -72); g.closePath(); }, '#d85b45'); p.box(x - 4, -56, 8, 16, 4, '#5b7bb5', 3); }); p.box(-15, -96, 30, 46, 3, '#ffd766'); p.shape(() => { g.moveTo(-23, -94); g.lineTo(0, -134); g.lineTo(23, -94); g.closePath(); }, '#4f8fd0'); p.line([[0, -134], [0, -160]], INK, 5); p.shape(() => { g.moveTo(2, -160); g.lineTo(28, -152 + wv(1.2, 3)); g.lineTo(2, -142); g.closePath(); }, '#ff5a4d', 4); p.oval(0, -76, 7, 7, '#5b7bb5', 3); p.shape(() => { g.moveTo(-11, 6); g.lineTo(-11, -18); g.arc(0, -18, 11, Math.PI, 0); g.lineTo(11, 6); }, '#8a5a34', 3); });
      else { glow(6, -92, 74, '#ffd6f0', .8); p.box(-22, 12, 56, 13, 6, '#ffd34d'); p.line([[6, 14], [6, -34]], INK, 19); p.line([[6, 14], [6, -34]], '#ffd34d', 11); p.shape(() => { g.moveTo(-34, -84); g.quadraticCurveTo(-32, -28, 6, -26); g.quadraticCurveTo(44, -28, 46, -84); g.closePath(); }, '#ffd34d'); p.oval(6, -84, 40, 10, '#fff6d6', 4); gem(6, -54, 13, '#e9a6d8'); p.heart(6, -122 + wv(2, 5), 23, '#ff9fd0'); p.oval(-3, -132 + wv(2, 5), 5, 6, '#fff', 0); twk(54, -130, 11); twk(-42, -118, 9, 2); }
      p.oval(0, 0, 21, 20, skin);
    });
    g.restore();
  }
  window.mittsuChara = chara;   // 絵の見本を並べて確かめるとき用
  window.mittsuRead = read;

  // ---- 1枚の画像 ----
  const W = 1080, CARD = { x: 50, y: 470, w: 980, h: 800 }, FOOT = '※六星占術・五星三心占い・カバラ数秘術の特徴を、このアプリで合わせてまとめたものです。楽しみながら参考にしてください。';
  const WIDE_W = 2410;   // 横並び：左がいつもの画像、右が「それぞれのくわしい説明」。r.wide が true のとき
  const FONT = '"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif', NG = '、。・）」ーゃゅょっ';
  function picture(r) {
    const w = words(r), cv = document.createElement('canvas'), g = cv.getContext('2d'), p = pen(g), C = SIX[r.s], item = r.item, wide = !!r.wide;
    const font = (s, b = true) => { g.font = (b ? 'bold ' : '') + s + 'px ' + FONT; };
    const wrap = (t, mw) => { const out = []; let l = ''; for (const c of t) { if (l && g.measureText(l + c).width > mw && !NG.includes(c)) { out.push(l); l = c; } else l += c; } if (l) out.push(l); return out; };
    const fit = (t, x, y, s, mw, c) => { do font(s); while (g.measureText(t).width > mw && --s > 16); g.fillStyle = c; g.fillText(t, x, y); };
    const RAD = { x: 292, y: CARD.y + CARD.h + 394, R: 145 };
    font(31, false); const txt = wrap(w.text, 450);
    const midH = Math.max(430, txt.length * 46 + 70), rowsY = CARD.y + CARD.h + 190 + midH;
    font(31, false); const rows = w.rows.map(([h, c, a]) => [h, c, wrap(a.join("・"), 725)]), rowH = a => a[2].length * 44 + 32;
    font(21, false); const foot = wrap(FOOT, W - 130), partY = rowsY + rows.reduce((t, a) => t + rowH(a) + 12, 0) + 100;
    font(30, false); const ps = parts(r).map(([a, b, c0, z, ls]) => { const c = shade(c0, -.22), q = ls.map(([h, k, t]) => [h, k, wrap(t, wide ? 900 : 575)]); return { a, b, c, z, q, h: 100 + q.reduce((t, l) => t + l[2].length * 42 + 16, 0) }; });
    const sum = () => ps.reduce((t, a) => t + a.h + 20, 0), TOP_R = 130, leftEnd = partY - 92 + foot.length * 30; let pad = 16;
    if (wide) { const add = Math.max(0, Math.min(30, Math.floor((leftEnd - TOP_R - sum()) / ps.reduce((t, a) => t + a.q.length, 0)))); pad += add; ps.forEach(a => { a.h += add * a.q.length; }); }   // 左の高さに合わせて、行の間を広げる
    const H = wide ? Math.max(leftEnd, TOP_R + sum() - 20) + 66 : partY + sum() + foot.length * 30 + 66, CW = wide ? WIDE_W : W, X = wide ? 1010 : 0, RE = wide ? 2360 : 1030;
    cv.width = CW; cv.height = H;
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f6f1ff'); bg.addColorStop(1, '#eaf3ff'); g.fillStyle = bg; g.fillRect(0, 0, CW, H);
    p.box(20, 20, CW - 40, H - 40, 36, '#fff', 0);
    g.textAlign = 'center';
    fit('🧩 3つ合わせたキャラクター', W / 2, 92, 42, 900, '#7b2fbf');
    fit(item.name || '占い', W / 2, 156, 48, 900, '#111');
    fit(`${item.date}${item.zodiac ? ' (' + item.zodiac + ')' : ''}${item.bloodType ? ' ・ ' + item.bloodType : ''}`, W / 2, 202, 29, 900, '#555');
    // もとの3つ
    [[210, starName(item.star) + (r.sub ? '／' + starName(item.subStar) : '') + (r.plus ? '（＋）' : '（－）'), '#8b6f47'], [540, r.gg.name, '#a07d10'], [870, '鍵の数 ' + r.key, '#7b2fbf']].forEach(([x, t, c], i) => {
      if (i === 0) {
        const ims = _chibiKeys(item).map(q => _chibiCache[q]), two = r.sub && ims[1];
        if (!two) { if (ims[0]) g.drawImage(ims[0], x - 78, 222, 156, 156 * 138 / 120); }
        else [['表', -66, C.hair], ['裏', 66, SIX[r.sub].hair]].forEach(([h, d, c2], j) => { if (ims[j]) g.drawImage(ims[j], x + d - 62, 252, 124, 124 * 138 / 120); g.textAlign = 'center'; p.box(x + d - 24, 220, 48, 32, 12, c2, 0); fit(h, x + d, 245, 23, 44, '#fff'); });
      }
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
    [[CARD.x + 24, CARD.y + 36, 'left', '六星占術', DECO[r.s] + 'と' + (r.sub ? '左の髪' : '髪の色'), '#8b6f47'], [CARD.x + 24, CARD.y + 560, 'left', '五星三心', MATE[r.gg.base], '#a07d10'], [CARD.x + CARD.w - 24, CARD.y + 560, 'right', 'カバラ', KAB_C[r.key][2] + 'と服の色', '#7b2fbf']].forEach(([x, y, al, a, b, c]) => {
      g.textAlign = al; fit(a, x, y + 20, 23, 250, c); fit(b, x, y + 52, 26, 225, '#4b3a3f');
    });
    g.textAlign = 'right'; fit('胸の宝石＝鍵の数 ' + r.key, CARD.x + CARD.w - 24, CARD.y + 644, 22, 250, '#6b5a70'); fit('耳かざり＝魂の数 ' + r.soul, CARD.x + CARD.w - 24, CARD.y + 674, 22, 250, '#6b5a70'); fit('腕輪＝使命数 ' + r.mis, CARD.x + CARD.w - 24, CARD.y + 704, 22, 250, '#6b5a70');
    if (r.sub) { g.textAlign = 'right'; fit('霊合星人', CARD.x + CARD.w - 24, CARD.y + 56, 23, 250, '#af52de'); fit('右がわが裏の星', CARD.x + CARD.w - 24, CARD.y + 88, 26, 250, '#4b3a3f');
      // 裏の顔：裏の星だけになった姿を、丸の中に
      const S = SIX[r.sub], ux = CARD.x + CARD.w - 112, uy = CARD.y + 196; g.save(); g.beginPath(); g.arc(ux, uy, 84, 0, T); g.clip(); g.fillStyle = S.bg[1]; g.fillRect(ux - 90, uy - 90, 180, 180); g.translate(ux, uy + 168); g.scale(.46, .46); chara(g, { ...r, s: r.sub, sub: '', bust: true }, 0); g.restore();
      p.oval(ux, uy, 84, 84, null, 7, S.hair); p.box(ux - 62, uy + 66, 124, 38, 18, S.hair, 0); g.textAlign = 'center'; fit('裏の顔', ux, uy + 94, 26, 110, '#fff'); }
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
    // それぞれのくわしい説明
    const footY = y; g.textAlign = 'center'; fit('🔎 それぞれのくわしい説明', (X + 50 + RE) / 2, wide ? 92 : y + 62, 42, 900, '#7b2fbf'); y = wide ? TOP_R : partY;
    ps.forEach(a => {
      p.box(X + 50, y, RE - X - 50, a.h, 24, '#fffdf9', 5, a.c); p.shape(() => { g.moveTo(X + 74, y); g.arcTo(RE, y, RE, y + 80, 24); g.lineTo(RE, y + 72); g.lineTo(X + 50, y + 72); g.arcTo(X + 50, y, X + 90, y, 24); g.closePath(); }, a.c, 0);
      g.textAlign = 'left'; fit(a.a, X + 78, y + 49, 32, 380, '#fff'); g.textAlign = 'right'; fit(a.b, RE - 28, y + 50, 36, 500, '#fff');
      const cx = X + 146, cy = y + 72 + Math.min(118, (a.h - 72) / 2); g.save(); g.beginPath(); g.arc(cx, cy, 76, 0, T); g.clip(); g.fillStyle = C.bg[1]; g.fillRect(cx - 80, cy - 80, 160, 160); g.translate(cx, cy); g.scale(a.z[2], a.z[2]); g.translate(-a.z[0], -a.z[1]); chara(g, r, 0); g.restore(); p.oval(cx, cy, 76, 76, null, 5, a.c);
      let yy = y + 90; a.q.forEach(([h, k, t]) => { const hh = t.length * 42; p.box(X + 244, yy + 3, 160, 38, 12, k, 0); g.textAlign = 'center'; fit(h, X + 324, yy + 31, 25, 148, '#fff'); g.textAlign = 'left'; font(30, false); g.fillStyle = '#2d2a26'; t.forEach((l, i) => g.fillText(l, X + 422, yy + 33 + i * 42)); yy += hh + pad; });
      y += a.h + 20;
    });
    font(21, false); g.fillStyle = '#777'; g.textAlign = 'left'; foot.forEach((t, i) => g.fillText(t, 60, (wide ? footY : y) + 28 + i * 30));
    return cv;
  }
  const put = (g, r, t) => { g.save(); g.translate(W / 2, CARD.y + 690); g.scale(1.14, 1.14); chara(g, r, t); g.restore(); };
  window.mittsuPicture = r => { const cv = picture(r); put(cv.getContext('2d'), r, 0); return cv; };

  // ---- 動く絵（GIF） ----
  //   色えらびと、1コマを作る部品は、index.html の gifPalette・gifWorker を使う（あちらの GIF は変えない）
  //   1コマ目だけ全体を書き、2コマ目からはキャラクターの場所だけを書く（長い画像でも早くて軽い）
  const GIF_SEC = 6, GIF_STEP = 5, GIF_N = GIF_SEC * 100 / GIF_STEP;   // 0.05秒ごと × 120コマ ＝ 6秒
  async function gif(r, stop, prog) {
    const base = picture(r), GIF_W = r.wide ? 1440 : 720, k = GIF_W / base.width, H = Math.round(base.height * k), q = { ...r, loop: GIF_SEC }, mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; return [c, g]; };
    const B = { x: Math.floor(CARD.x * k), y: Math.floor(CARD.y * k) }; B.w = Math.ceil((CARD.x + CARD.w) * k) - B.x; B.h = Math.ceil((CARD.y + CARD.h) * k) - B.y;
    const [all, ag] = mk(GIF_W, H), [, g] = mk(B.w, B.h), rest = () => new Promise(ok => setTimeout(ok, 0)); ag.drawImage(base, 0, 0, GIF_W, H);
    const shot = f => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(all, -B.x, -B.y); g.save(); g.setTransform(k, 0, 0, k, -B.x, -B.y);
      g.beginPath(); g.rect(CARD.x + 8, CARD.y + 8, CARD.w - 16, CARD.h - 16); g.clip(); put(g, q, f * GIF_STEP / 100 + .0001); g.restore(); return g.getImageData(0, 0, B.w, B.h);
    };
    const count = new Float64Array(32768), sum = new Float64Array(32768 * 3);
    const see = d => { for (let i = 0; i < d.length; i += 4) { const c = d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3; count[c]++; sum[c * 3] += d[i]; sum[c * 3 + 1] += d[i + 1]; sum[c * 3 + 2] += d[i + 2]; } };
    see(ag.getImageData(0, 0, GIF_W, H).data);
    for (let f = 0; f < GIF_N; f += 15) { see(shot(f).data); await rest(); if (stop()) return null; }
    const { pal, n } = gifPalette(count, sum), word = v => [v & 255, v >> 8], out = new Array(GIF_N); let done = 0, bad = null;
    const first = mk(GIF_W, H)[1]; first.drawImage(all, 0, 0); first.putImageData(shot(0), B.x, B.y);
    const head = gifWorker([GIF_W, H, pal, n, GIF_STEP]); try { out[0] = new Blob([await head.code(first.getImageData(0, 0, GIF_W, H).data.buffer)]); } finally { head.stop(); }
    const crew = Math.max(1, Math.min(matchMedia('(pointer: coarse)').matches ? 2 : 4, (navigator.hardwareConcurrency || 2) - 1)), M = GIF_N - 1;
    await Promise.all(Array.from({ length: crew }, async (_, j) => {
      const hand = gifWorker([B.w, B.h, pal, n, GIF_STEP]);
      try {
        for (let f = 1 + Math.round(M * j / crew), to = 1 + Math.round(M * (j + 1) / crew); f < to && !bad && !stop(); f++) {
          await rest(); const o = await hand.code(shot(f).data.buffer), x = (o[9] | o[10] << 8) + B.x, y = (o[11] | o[12] << 8) + B.y;
          o.set([...word(x), ...word(y)], 9); out[f] = new Blob([o]); prog(++done / M);   // 場所だけの絵なので、全体の中の位置に直す
        }
      } catch (e) { bad = e; } finally { hand.stop(); }
    }));
    if (stop()) return null; if (bad) throw bad;
    const txt = t => [...t].map(c => c.charCodeAt(0));
    return new Blob([new Uint8Array([...txt('GIF89a'), ...word(GIF_W), ...word(H), 0xF7, 0, 0]), pal, new Uint8Array([0x21, 0xFF, 11, ...txt('NETSCAPE2.0'), 3, 1, 0, 0, 0]), ...out, new Uint8Array([0x3B])], { type: 'image/gif' });
  }
  window.mittsuGif = gif;

  // ---- 画面 ----
  const hist = () => { try { return JSON.parse(localStorage.getItem('rokuseiHistory') || '[]'); } catch (e) { return []; } };
  const snd = k => { if (typeof playSound === 'function') { try { playSound(k); } catch (e) {} } };
  const view = $('m3_view'), box = $('m3Modal').querySelector('.modal-content');
  let now = null, idx = -1, list = [], raf = 0, ticket = 0, busy = false, made = null;
  const gb = $('m3_gif'), GIF_TXT = () => '🎞️ 動く絵をGIFで保存' + tail(), gifReset = () => { busy = false; made = null; gb.textContent = GIF_TXT(); };
  // 形：縦長 / 横並び（えらんだ形を覚えておく）
  let wide = localStorage.getItem('mittsuWide') === '1';
  const PNG_TXT = '📥 この画像を保存', tail = () => wide ? '（横並び）' : '（縦長）', shape = () => { $('m3_save').textContent = PNG_TXT + tail(); [['m3_tall', !wide], ['m3_wide', wide]].forEach(([id, on]) => { const b = $(id); b.setAttribute('aria-pressed', on); b.style.background = on ? '#7b2fbf' : '#f1e6fb'; b.style.color = on ? '#fff' : '#7b2fbf'; }); };
  [['m3_tall', false], ['m3_wide', true]].forEach(([id, w]) => $(id).addEventListener('click', () => { if (w === wide) return; wide = w; localStorage.setItem('mittsuWide', w ? '1' : '0'); snd('click'); show(idx); }));
  const near = s => { const j = list.indexOf(idx) + s; return list.includes(idx) && j >= 0 && j < list.length ? list[j] : null; };
  function show(i) {
    const item = hist()[i], my = ++ticket; if (!item) return;
    idx = i; now = null; cancelAnimationFrame(raf); gifReset(); shape(); $('m3_save').disabled = gb.disabled = true;
    const k = list.indexOf(i); $('m3_pos').textContent = k >= 0 ? (k + 1) + ' / ' + list.length + '人' : '';
    $('m3_prev').disabled = near(-1) === null; $('m3_next').disabled = near(1) === null;
    preloadChibis(_chibiKeys(item), () => {
      if (my !== ticket) return;
      const r = read(item); if (r) r.wide = wide; view.style.display = r ? 'block' : 'none'; $('m3_none').style.display = r ? 'none' : 'block'; if (!r) return;
      const base = picture(r), g = view.getContext('2d'), t0 = performance.now(), c = CARD; view.width = base.width; view.height = base.height; g.drawImage(base, 0, 0);
      view.setAttribute('aria-label', r.name + '。' + words(r).head.join('') + '。' + words(r).text);
      now = r; $('m3_save').disabled = gb.disabled = false;
      (function tick() {
        if (my !== ticket) return; raf = requestAnimationFrame(tick); if (busy) return;   // GIF を作っている間は、画面の動きを休む
        g.save(); g.beginPath(); g.rect(c.x + 8, c.y + 8, c.w - 16, c.h - 16); g.clip(); g.drawImage(base, c.x, c.y, c.w, c.h, c.x, c.y, c.w, c.h); put(g, r, (performance.now() - t0) / 1000 + .001); g.restore();
      })();
    });
  }
  window.openMittsu = i => { if (!hist()[i]) return; snd('success'); list = typeof window.detailOrder === 'function' ? window.detailOrder() : [i]; $('detailModal').style.display = 'none'; $('m3Modal').style.display = 'flex'; box.scrollTop = 0; show(i); };
  window.closeMittsu = () => { ticket++; cancelAnimationFrame(raf); gifReset(); now = null; $('m3Modal').style.display = 'none'; if (idx >= 0 && hist()[idx]) showDetail(idx), $('detailModal').style.display = 'flex'; idx = -1; };
  const go = s => { const to = near(s); if (to !== null) { snd('click'); show(to); } };
  $('m3_prev').addEventListener('click', () => go(-1)); $('m3_next').addEventListener('click', () => go(1));
  addEventListener('keydown', e => { if ($('m3Modal').style.display !== 'flex') return; if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'Escape') window.closeMittsu(); });
  let x0 = null, y0 = 0;
  box.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); });
  $('m3_save').addEventListener('click', async () => {
    if (!now) return; const r = now, name = ((r.item.name || '占い') + '_3つ合わせ' + (r.wide ? '_横並び' : '')).replace(/[\/:*?"<>|\s]/g, '') + '.png';
    const blob = await new Promise(ok => window.mittsuPicture(r).toBlob(ok, 'image/png'));
    if (!blob) { alert('画像を作れませんでした。もう一度ためしてください。'); return; }
    await give(new File([blob], name, { type: 'image/png' }));
  });
  // スマホは共有の画面（「画像を保存」）、パソコンはダウンロード。false＝もう一度押してもらう
  async function give(file) {
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); showSaved(); return true; } catch (e) { if (e && e.name === 'AbortError') return true; if (e && e.name === 'NotAllowedError' && file.type === 'image/gif') return false; }
    }
    const a = document.createElement('a'), url = URL.createObjectURL(file); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); showSaved(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
  }
  gb.addEventListener('click', async () => {
    if (!now || busy) return; const r = now, my = ticket, name = ((r.item.name || '占い') + '_3つ合わせ_動く' + (r.wide ? '_横並び' : '')).replace(/[\/:*?"<>|\s]/g, '') + '.gif';
    if (!made) {
      busy = true; gb.disabled = true; gb.textContent = '🎞️ GIFを作っています… 0%'; let blob = null;
      try { blob = await gif(r, () => my !== ticket, v => { if (my === ticket) gb.textContent = '🎞️ GIFを作っています… ' + Math.floor(v * 100) + '%'; }); } catch (e) { console.error(e); }
      if (my !== ticket) return; busy = false; gb.disabled = false; gb.textContent = GIF_TXT();
      if (!blob) { alert('GIFを作れませんでした。もう一度ためしてください。'); return; }
      made = new File([blob], name, { type: 'image/gif' });
    }
    const ok = await give(made); if (my === ticket) gb.textContent = ok ? GIF_TXT() : '✅ GIFができました。ここを押して保存';
  });
})();
