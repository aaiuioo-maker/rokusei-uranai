// 六星占術のキャラクターの動き（1人2秒でひとまわり）
// もとの絵（img/six-*.png）を細かい網に分けて、腕・頭・髪・目・持ち物を別々に曲げる。絵そのものは変えない。
// 場所の数字は、絵を 幅500・高さ575 と見たときのもの。
(function () {
  'use strict';
  const LOOP = 2, IW = 500, IH = 575;
  const PAD = { l: 110, r: 110, t: 150, b: 30 };            // 絵のまわりの、飾りが出るための余白
  const SW = IW + PAD.l + PAD.r, SH = IH + PAD.t + PAD.b;
  const T = Math.PI * 2;

  // ---------- 小さな道具 ----------
  const cl = (x, a, b) => x < a ? a : x > b ? b : x;
  const part = (v, a, b) => cl((v - a) / (b - a), 0, 1);
  const eio = u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  const E = u => Math.sin(cl(u, 0, 1) * Math.PI);
  const hold = (v, a, b, c, d) => eio(part(v, a, b)) - eio(part(v, c, d));     // 上がって、待って、もどる
  const boing = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.pow(2, -9 * u) * Math.cos(u * 11);   // 行きすぎてもどる
  const ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  // ---------- 体の場所 ----------
  // h:頭の中心, r:頭の大きさ, n:首, e:目(左,右), a/b:左右の腕, c:持ち物や手, hair:ゆれる髪（それぞれ [まわりの形, 回す中心]）
  const R1 = {
    'saturn+m': { h: [300, 150], n: [270, 300], e: [[268, 182], [357, 190]], a: [[30, 15, 112, 15, 145, 140, 215, 265, 190, 335, 120, 312, 85, 200, 25, 170], [185, 305]], b: [[382, 340, 475, 340, 475, 470, 410, 505, 362, 440], [372, 470]] },
    'saturn+f': { all: 1, h: [250, 190], n: [250, 312], e: [[215, 217], [300, 217]], a: [[5, 205, 98, 205, 106, 234, 119, 242, 128, 250, 130, 272, 127, 300, 125, 330, 132, 440, 70, 480, 40, 350], [118, 440]], b: [[376, 262, 388, 257, 396, 245, 402, 205, 495, 205, 490, 330, 440, 480, 372, 450, 375, 330], [392, 445]] },
    'saturn-m': { whole: 1, mouth: [265, 260], h: [250, 130], n: [235, 285], e: [[225, 200], [305, 200]], a: [[175, 350, 230, 352, 280, 430, 272, 482, 215, 502, 188, 440], [228, 485]] },
    'saturn-f': { mouth: [266, 260], h: [245, 150], n: [255, 305], e: [[220, 200], [308, 200]], c: [[222, 368, 370, 372, 355, 572, 208, 572, 212, 470], [290, 560]] },
    'venus+m': { h: [285, 140], n: [280, 300], e: [[252, 192], [338, 200]], a: [[25, 185, 165, 185, 165, 300, 130, 370, 120, 460, 30, 500, 15, 420], [72, 450]] },
    'venus+f': { all: 1, h: [250, 170], n: [245, 330], e: [[207, 215], [294, 215]], a: [[5, 255, 112, 255, 122, 360, 142, 500, 100, 535, 55, 450], [130, 495]], hair: [[384, 235, 470, 300, 470, 485, 418, 485, 405, 400, 384, 330], [380, 235]] },
    'venus-m': { h: [245, 130], n: [235, 290], c: [[258, 465, 432, 448, 432, 580, 346, 580, 338, 552, 258, 545], [260, 560]] },
    'venus-f': { h: [250, 150], n: [245, 310], c: [[158, 340, 248, 340, 248, 470, 165, 475], [200, 470]] },
    'mars+m': { h: [240, 180], n: [250, 320], e: [[218, 230], [298, 228]], a: [[5, 235, 128, 235, 112, 390, 155, 440, 55, 515, -15, 490], [155, 405]], b: [[368, 235, 460, 235, 505, 490, 400, 508, 345, 430, 378, 385], [345, 405]] },
    'mars+f': { all: 1, h: [230, 180], n: [255, 312], e: [[183, 222], [272, 218]], a: [[25, 235, 118, 235, 108, 375, 165, 400, 80, 515, 5, 490], [160, 395]], b: [[372, 235, 455, 235, 488, 490, 395, 515, 335, 405, 395, 375], [335, 395]], hair: [[285, 5, 475, 5, 475, 225, 385, 232, 345, 100], [290, 85]] },
    'mars-m': { h: [260, 130], n: [265, 290], e: [[205, 195], [290, 193]], a: [[45, 308, 132, 308, 148, 420, 90, 445, 48, 380], [122, 435]], fire: [93, 306], cut: [50, 180, 85, 134] },
    'mars-f': { h: [210, 150], n: [220, 310], e: [[190, 205], [280, 208]], b: [[345, 333, 465, 336, 445, 432, 370, 445], [370, 440]], fire: [397, 340], cut: [353, 226, 85, 116] },
    'uranus+m': { h: [305, 180], n: [290, 320], e: [[265, 212], [350, 222]], a: [[10, 48, 130, 48, 138, 180, 200, 265, 190, 350, 130, 330, 78, 220, 10, 140], [190, 312]], b: [[365, 450, 495, 500, 495, 578, 420, 578], [368, 440]] },
    'uranus+f': { h: [230, 160], n: [235, 300], e: [[177, 185], [265, 182]], a: [[20, 235, 112, 240, 128, 330, 160, 390, 120, 455, 55, 425, 25, 320], [148, 392]], b: [[368, 220, 460, 220, 455, 330, 410, 455, 350, 425, 368, 340], [350, 392]], hair: [[332, 12, 475, 12, 475, 205, 390, 195, 352, 115], [335, 78]] },
    'uranus-m': { h: [275, 130], n: [275, 290], e: [[215, 185], [302, 182]], ey: 15, a: [[50, 215, 98, 218, 162, 330, 158, 380, 110, 412, 52, 365], [105, 410]] },
    'uranus-f': { whole: 1, h: [205, 140], n: [210, 295], e: [[183, 198], [272, 202]], ey: 15, a: [[212, 398, 285, 392, 290, 472, 240, 495], [232, 485]], tab: [350, 350] },
    'jupiter+m': { h: [270, 140], n: [260, 290], e: [[212, 188], [297, 180]] },
    'jupiter+f': { h: [220, 160], n: [225, 292], e: [[173, 187], [257, 187]], hair: [[295, 5, 440, 70, 440, 305, 330, 300, 322, 110], [292, 62]] },
    'jupiter-m': { h: [255, 130], n: [255, 285], e: [[213, 187], [302, 187]], ey: 15, a: [[68, 270, 152, 275, 208, 420, 202, 482, 145, 495, 118, 430], [172, 462]] },
    'jupiter-f': { h: [250, 150], n: [250, 300], e: [[200, 192], [287, 192]], ey: 17, c: [[168, 345, 345, 375, 335, 555, 202, 560, 178, 450], [260, 555]] },
    'mercury+m': { h: [300, 160], n: [290, 310], e: [[272, 187], [358, 192]], a: [[55, 205, 165, 207, 188, 250, 188, 305, 170, 390, 178, 450, 80, 505, 50, 420], [105, 452]] },
    'mercury+f': { all: 1, h: [195, 170], n: [205, 312], e: [[133, 183], null], b: [[328, 225, 339, 218, 356, 217, 364, 221, 368, 231, 374, 242, 381, 225, 388, 210, 397, 199, 410, 192, 465, 186, 460, 310, 402, 465, 330, 445, 344, 400, 344, 332, 337, 312, 333, 264], [368, 440]], hair: [[272, 5, 425, 50, 424, 192, 411, 197, 400, 204, 388, 214, 379, 229, 369, 236, 362, 224, 358, 215, 333, 206, 315, 192, 311, 168, 314, 112], [290, 72]] },
    'mercury-m': { h: [265, 130], n: [265, 290], e: [[243, 178], [327, 178]], c: [[188, 418, 270, 396, 364, 396, 364, 518, 270, 524, 188, 522], [192, 525]], mug: [311, 405] },
    'mercury-f': { h: [265, 150], n: [255, 302], e: [[207, 183], [295, 183]], c: [[70, 378, 315, 378, 325, 562, 80, 565], [200, 560]], rim: [195, 450] }
  };
  // 2人の絵。sp は2人を分ける線、er は消すごみ（右上に残っている点線）の下の高さ
  const S2 = .58;
  const R2 = {
    'saturn+': { er: 188, sp: [258, 0, 256, 360, 276, 385, 276, 440, 262, 468, 240, 484, 212, 485, 212, 575],
      m: { h: [168, 270], n: [165, 360], e: [[145, 280], [200, 290]], a: [[-5, 175, 62, 180, 82, 280, 112, 328, 88, 365, 42, 330, -5, 285], [98, 345]], b: [[224, 383, 276, 383, 275, 450, 225, 478], [220, 455]] },
      f: { h: [345, 290], n: [350, 390], e: [[305, 310], [355, 302]], a: [[218, 478, 300, 450, 302, 495, 225, 522], [302, 465]], b: [[434, 230, 505, 230, 505, 300, 442, 372, 405, 352], [410, 355]] } },
    'saturn-': { er: 140, sp: [240, 0, 240, 370, 259, 385, 259, 410, 247, 440, 247, 575],
      m: { whole: 1, mouth: [135, 310], h: [125, 240], n: [115, 320], e: [[110, 262], [165, 260]], a: [[72, 376, 106, 380, 146, 425, 142, 456, 105, 478, 88, 430], [110, 467]] },
      f: { mouth: [338, 333], h: [350, 265], n: [350, 360], e: [[307, 293], [360, 290]], c: [[284, 403, 387, 405, 387, 547, 284, 547], [335, 545]] } },
    'venus+': { er: 176, sp: [262, 0, 262, 380, 258, 575],
      m: { h: [170, 255], n: [175, 345], e: [[152, 278], [209, 280]], a: [[-5, 276, 88, 280, 80, 360, 70, 390, 82, 465, -5, 490], [38, 460]] },
      f: { h: [345, 280], n: [345, 375], e: [[316, 303], [372, 305]], b: [[434, 330, 505, 330, 482, 430, 455, 492, 430, 490], [437, 482]] } },
    'venus-': { er: 130, sp: [236, 0, 236, 420, 250, 450, 250, 575],
      m: { h: [125, 225], n: [125, 325], c: [[135, 468, 256, 450, 256, 548, 190, 540, 135, 530], [135, 530]] },
      f: { h: [345, 270], n: [340, 370], c: [[288, 402, 344, 402, 344, 490, 290, 492], [315, 490]] } },
    'mars+': { er: 188, sp: [258, 0, 258, 410, 288, 425, 288, 470, 270, 480, 262, 575],
      m: { h: [165, 270], n: [165, 365], e: [[155, 305], [208, 305]], a: [[-5, 292, 88, 292, 62, 390, 100, 420, 60, 458, -5, 450], [98, 402]], b: [[234, 422, 290, 422, 288, 490, 230, 532, 205, 490], [212, 470]] },
      f: { h: [345, 310], n: [355, 395], e: [[311, 340], [363, 335]], a: [[268, 472, 340, 488, 322, 532, 270, 528], [337, 507]], b: [[434, 332, 488, 332, 505, 450, 440, 472, 405, 432, 455, 408], [413, 420]], hair: [[345, 192, 482, 192, 482, 302, 400, 292], [370, 238]] } },
    'mars-': { er: 165, sp: [256, 0, 256, 360, 268, 390, 268, 575],
      m: { h: [140, 245], n: [145, 330], e: [[102, 280], [163, 277]], a: [[-5, 358, 52, 358, 52, 430, 20, 442, -5, 420], [42, 432]], fire: [27, 354], cut: [0, 245, 52, 110] },
      f: { h: [345, 295], n: [350, 385], e: [[342, 320], [396, 318]], b: [[438, 409, 505, 409, 492, 462, 445, 472], [445, 462]], fire: [469, 409], cut: [443, 320, 57, 89] } },
    'uranus+': { er: 188, sp: [261, 0, 261, 360, 240, 420, 240, 452, 276, 458, 280, 575],
      m: { h: [170, 260], n: [160, 345], e: [[150, 268], [205, 277]], a: [[-5, 170, 78, 170, 82, 250, 115, 308, 102, 372, 52, 300, -5, 235], [102, 338]] },
      f: { all: 1, h: [340, 270], n: [345, 355], e: [[306, 293], [355, 287]], a: [[238, 418, 310, 398, 312, 420, 248, 457], [312, 406]], b: [[420, 368, 505, 402, 505, 448, 420, 412], [412, 378]], hair: [[392, 192, 472, 192, 472, 298, 420, 288, 396, 242], [393, 226]] } },
    'uranus-': { er: 165, sp: [250, 0, 262, 575],
      m: { h: [155, 235], n: [150, 330], e: [[120, 275], [172, 275]], ey: 9, a: [[2, 296, 32, 300, 72, 380, 52, 422, 12, 418], [36, 418]] },
      f: { whole: 1, h: [355, 275], n: [355, 370], e: [[338, 312], [397, 316]], ey: 9, a: [[358, 448, 408, 443, 406, 492, 370, 507], [366, 492]], tab: [452, 415] } },
    'jupiter+': { er: 150, sp: [236, 0, 232, 330, 258, 365, 258, 430, 233, 450, 233, 480, 255, 575],
      m: { h: [150, 230], n: [145, 330], e: [[104, 250], [164, 248]] },
      f: { h: [355, 275], n: [365, 370], e: [[338, 293], [398, 295]], hair: [[228, 172, 318, 178, 300, 250, 288, 372, 228, 365], [320, 208]] } },
    'jupiter-': { er: 146, sp: [245, 0, 256, 575],
      m: { h: [135, 235], n: [135, 330], e: [[105, 266], [162, 266]], ey: 9, a: [[2, 330, 57, 332, 92, 430, 87, 466, 55, 482, 42, 430], [72, 462]] },
      f: { h: [355, 280], n: [350, 375], e: [[326, 302], [380, 302]], ey: 10, c: [[308, 412, 417, 428, 412, 547, 322, 547], [360, 545]] } },
    'mercury+': { er: 180, sp: [252, 0, 252, 575],
      m: { h: [165, 245], n: [160, 345], e: [[145, 283], [200, 285]], a: [[-5, 290, 88, 290, 62, 390, 62, 420, 72, 470, -5, 485], [35, 455]] },
      f: { h: [340, 300], n: [340, 390], e: [[297, 320], null], all: 1, b: [[422, 352, 430, 344, 440, 345, 447, 349, 453, 351, 457, 344, 463, 337, 468, 333, 485, 330, 508, 332, 505, 400, 462, 492, 415, 482, 427, 412, 426, 370], [437, 472]], hair: [[387, 206, 486, 212, 486, 330, 475, 339, 463, 342, 451, 350, 443, 350, 437, 347, 428, 346, 414, 338, 408, 321, 402, 262], [392, 246]] } },
    'mercury-': { er: 145, sp: [245, 0, 245, 430, 229, 435, 229, 575],
      m: { h: [140, 225], n: [140, 325], e: [[122, 250], [180, 250]], c: [[88, 423, 145, 411, 206, 408, 206, 492, 140, 497, 88, 492], [92, 500]], mug: [174, 418] },
      f: { h: [355, 285], n: [350, 375], e: [[315, 293], [370, 290]], c: [[227, 425, 386, 425, 392, 558, 232, 560], [305, 557]], rim: [308, 482] } }
  };

  // ---------- 飾りの絵 ----------
  function star(g, x, y, n, r, r2, col, rot) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot || 0); g.beginPath();
    for (let i = 0; i < n * 2; i++) { const q = i % 2 ? r2 : r, a = i / n * Math.PI - Math.PI / 2; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
    g.closePath(); g.fillStyle = col; g.fill(); g.restore();
  }
  const kira = (g, x, y, r, col, rot) => { star(g, x, y, 4, r * 1.3, r * .34, col, rot); star(g, x, y, 4, r * .8, r * .2, '#fff', rot); };
  function heart(g, x, y, r, col, rot) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(r, r); g.beginPath(); g.moveTo(0, .95);
    g.bezierCurveTo(-1.5, -.1, -.85, -1.15, 0, -.45); g.bezierCurveTo(.85, -1.15, 1.5, -.1, 0, .95); g.fillStyle = col; g.fill();
    g.beginPath(); g.ellipse(-.45, -.35, .2, .13, -.6, 0, T); g.fillStyle = '#ffffffaa'; g.fill(); g.restore();
  }
  function disc(g, x, y, r, col) { if (r <= 0) return; g.beginPath(); g.arc(x, y, r, 0, T); g.fillStyle = col; g.fill(); }
  function drop(g, x, y, r, col, rot) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot || 0); g.beginPath(); g.moveTo(0, -r * 1.5); g.bezierCurveTo(r * .4, -r * .6, r, -r * .1, r, r * .35); g.arc(0, r * .35, r, 0, Math.PI); g.bezierCurveTo(-r, -r * .1, -r * .4, -r * .6, 0, -r * 1.5);
    g.fillStyle = col; g.fill(); disc(g, -r * .35, r * .35, r * .22, '#ffffffcc'); g.restore();
  }
  function leaf(g, x, y, r, rot, col) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r * .9, r, 0); g.quadraticCurveTo(0, r * .9, -r, 0); g.fillStyle = col; g.fill();
    g.strokeStyle = '#ffffff99'; g.lineWidth = r * .1; g.beginPath(); g.moveTo(-r * .7, 0); g.lineTo(r * .7, 0); g.stroke(); g.restore();
  }
  function note(g, x, y, r, col, two) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.fillStyle = g.strokeStyle = col; g.lineWidth = r * .24; g.lineCap = 'round';
    const one = px => { g.beginPath(); g.ellipse(px, r * .7, r * .42, r * .32, -.35, 0, T); g.fill(); g.beginPath(); g.moveTo(px + r * .34, r * .6); g.lineTo(px + r * .34, -r * .8); g.stroke(); };
    if (two) { one(-r * .5); one(r * .55); g.lineWidth = r * .34; g.beginPath(); g.moveTo(-r * .16, -r * .8); g.lineTo(r * .89, -r * .8); g.stroke(); }
    else { one(0); g.beginPath(); g.moveTo(r * .34, -r * .8); g.quadraticCurveTo(r * 1.1, -r * .5, r * .85, r * .1); g.stroke(); }
    g.restore();
  }
  function flower(g, x, y, r, col, rot) {
    if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(rot || 0); g.fillStyle = col;
    for (let i = 0; i < 5; i++) { g.rotate(T / 5); g.beginPath(); g.ellipse(0, -r * .6, r * .36, r * .5, 0, 0, T); g.fill(); }
    disc(g, 0, 0, r * .32, '#ffd23f'); g.restore();
  }
  const FIRE = ['#f4511e', '#ff9f2e', '#fff0a0'], AOI = ['#3d5afe', '#39c0ff', '#eaffff'];
  function flame(g, x, y, w, h, t, cols, seed) {       // x,y は火の足もとの真ん中
    if (w <= 0 || h <= 0) return; seed = seed || 0;
    cols.forEach((c, i) => {
      const k = [1, .68, .36][i], W = w * k * .5, H = h * [1, .7, .42][i], sw = Math.sin(t * T * 3 + seed + i) * w * .13;
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - W * 1.35, y, x - W * 1.25, y - H * .45, x - W * .35 + sw * .4, y - H * .66);
      g.quadraticCurveTo(x - W * .05, y - H * .8, x + sw, y - H); g.bezierCurveTo(x + W * .3 + sw * .6, y - H * .72, x + W * 1.35, y - H * .5, x + W, y - H * .2); g.quadraticCurveTo(x + W * .75, y, x, y); g.fillStyle = c; g.fill();
    });
  }
  function glow(g, x, y, r, col, a) {
    if (r <= 0 || a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.slice(0, 7) + '00');
    g.save(); g.globalAlpha *= a; g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, T); g.fill(); g.restore();
  }
  function word(g, s, x, y, size, col, k, rot) {      // まんがの文字。k は大きさ（0〜1）
    if (k <= 0.01) return; g.save(); g.globalAlpha *= Math.min(1, k * 1.6); k = .55 + .45 * k; g.translate(x, y); g.rotate(rot || 0); g.scale(k, k); g.font = `900 ${size}px "M PLUS Rounded 1c","Hiragino Maru Gothic ProN","BIZ UDPGothic","Yu Gothic UI",sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .3; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.lineWidth = size * .06; g.strokeStyle = col; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
  }
  const pop = (v, a, d) => v < a || v > d ? 0 : boing(part(v, a, a + .14)) * (1 - eio(part(v, d - .08, d)));   // ぽんと出て、すっと消える
  const KAMI = ['#ff595e', '#ffca3a', '#8ac926', '#4d96ff', '#c77dff', '#ff8fc7'];
  function kami(g, x, y, r, i, u) { g.save(); g.translate(x, y); g.rotate(u * 9 + i); g.scale(1, Math.cos(u * 16 + i * 2)); g.fillStyle = KAMI[i % 6]; g.fillRect(-r, -r * .55, r * 2, r * 1.1); g.restore(); }
  const al = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  function hoppe(g, o, k) { if (k <= 0) return; o.eyes.forEach((e, i) => { const [x, y] = o.at(e[0] + (i ? -2 : -10) * o.s, e[1] + 42 * o.s); glow(g, x, y, 27 * o.s, '#ff7f8a', .62 * k); }); }   // ほっぺの赤み
  function kame(g, v) {        // 小さなカメ。(0,0) は足もと
    const wave = Math.sin(v * T * 5) * .35, nico = v > .62 && v < .86, line = '#4d7d3c'; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = line; g.lineWidth = 5;
    [[-44, -10], [44, -10]].forEach(([x, y]) => { g.fillStyle = '#a5d67f'; g.beginPath(); g.ellipse(x, y, 22, 14, 0, 0, T); g.fill(); g.stroke(); });
    g.save(); g.translate(56, -58); g.rotate(-.7 + wave); g.fillStyle = '#a5d67f'; g.beginPath(); g.ellipse(20, 0, 26, 13, 0, 0, T); g.fill(); g.stroke(); g.restore();
    g.save(); g.translate(-56, -52); g.rotate(.5); g.beginPath(); g.ellipse(-14, 0, 22, 12, 0, 0, T); g.fillStyle = '#a5d67f'; g.fill(); g.stroke(); g.restore();
    g.fillStyle = '#c98f4e'; g.strokeStyle = '#8a5a2b'; g.beginPath(); g.ellipse(0, -48, 62, 50, 0, 0, T); g.fill(); g.stroke(); g.fillStyle = '#f7e6b5'; g.beginPath(); g.ellipse(0, -42, 44, 38, 0, 0, T); g.fill(); g.strokeStyle = '#dcc288'; g.lineWidth = 4; [-54, -36, -20].forEach(y => { g.beginPath(); g.moveTo(-32, y); g.quadraticCurveTo(0, y + 7, 32, y); g.stroke(); });
    g.fillStyle = '#b4e08e'; g.strokeStyle = line; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -118, 48, 42, 0, 0, T); g.fill(); g.stroke();
    [-1, 1].forEach(d => { if (nico) { g.strokeStyle = '#3b2a1c'; g.lineWidth = 5; g.beginPath(); g.arc(d * 20, -117, 8, Math.PI, T); g.stroke(); } else { disc(g, d * 20, -121, 8, '#3b2a1c'); disc(g, d * 20 - 2.5, -124, 3, '#fff'); } disc(g, d * 32, -105, 8, '#ff9d9dbb'); });
    g.strokeStyle = '#3b2a1c'; g.lineWidth = 4; g.beginPath(); g.arc(0, -110, 9, .2, Math.PI - .2); g.stroke(); flower(g, 26, -156, 17, '#ff9ec7', v * 2);
  }
  const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };

  // ---------- 1人ずつの動き ----------
  // pose(v, o): 体の形。 back / front(g, v, o): うしろと手前の飾り。v は 0〜1（2秒）。o は体の場所。o.s は大きさ、o.at(x,y) は動いたあとの場所
  // a,b=腕の回し方 ax,ay,as=ずらす・大きさ  hr,hx,hy=頭  ha=髪  bl=まばたき blL,blR=片目  bend=しなり lift=のび上がり sq=つぶれ dy=しずむ dx=横 turn=横まわり
  const ACT = {
    'saturn+m': { name: '出発しんこう！', about: '腕をぐっと引いてから、行き先をビシッと指さす。まっ先に動く探検家',
      pose: v => { const w = hold(v, .03, .2, .25, .33), p = hold(v, .26, .35, .74, .94); return { a: -.42 * w + .1 * p + .03 * Math.sin(v * T * 8) * E(part(v, .34, .6)), as: 1 + .1 * p - .05 * w, b: -.35 * p + .3 * w, bend: .16 * w - .2 * p, lift: 26 * p, sq: -.07 * w, hr: .05 * w - .07 * p, bl: E(part(v, .1, .24)) }; },
      back(g, v, o) { const s = o.s; for (let i = 0; i < 8; i++) { const u = part(v, .28 + i % 3 * .05, .8), d = i % 2 ? 1 : -1; al(g, E(u) * .8, () => disc(g, o.cx + d * (90 + 130 * eio(u) + i * 8) * s, o.base - (12 + rnd(i) * 40 * u) * s, (14 + 22 * u) * s, i % 3 ? '#d9b98a' : '#e8d3ae')); } },
      front(g, v, o) { const s = o.s, u = part(v, .32, .62), [x, y] = o.tip;
        al(g, E(u), () => { for (let i = 0; i < 7; i++) { const an = -2.6 + i * .42, r1 = (28 + 40 * u) * s, r2 = r1 + 26 * s * (1 - u * .5); g.strokeStyle = '#ffb300'; g.lineWidth = 6 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); g.lineTo(x + Math.cos(an) * r2, y + Math.sin(an) * r2); g.stroke(); } });
        word(g, 'あっちだ！', o.cx + 95 * s, o.top - (o.two ? 95 : 42) * s, 48 * s, '#a4620c', pop(v, .34, .86), -.06); } },
    'saturn+f': { smile: 1, name: 'ヤッホー！', about: '両手をふって大きな声。元気な声にこたえて、足もとに小さな花がぽん、ぽん。うれしくてニコッと笑う',
      pose: v => { const k = hold(v, .02, .12, .82, .97), n = hold(v, .62, .7, .9, .98), w = Math.sin(v * T * 4) * (1 - .6 * n); return { a: .2 * w * k - .06 * k, b: -.2 * w * k + .06 * k, hr: .06 * Math.sin(v * T * 2) * k * (1 - n) + .09 * n, hx: 6 * n, lift: 20 * Math.abs(Math.sin(v * T * 2)) * k, sq: .02 * k, bl: n }; },
      front(g, v, o) { const s = o.s; hoppe(g, o, hold(v, .62, .7, .9, .98));
        [[-192, 46, 21, '#ff9ec7'], [178, 52, 23, '#ffb35c'], [-150, 28, 17, '#fff3c4'], [205, 26, 17, '#c8a2ff'], [-222, 24, 16, '#ffb35c'], [142, 24, 16, '#ff8a8a']].forEach(([x, h, r, c], i) => { const k = pop(v, .14 + i * .07, .97 - i * .008); if (k <= 0) return; const X = o.cx + x * s, sw = Math.sin(v * T * 2 + i) * 4 * s, Y = o.base - h * s * k;
          g.strokeStyle = '#5fae45'; g.lineWidth = 5 * s * Math.min(1, k); g.lineCap = 'round'; g.beginPath(); g.moveTo(X, o.base - 2 * s); g.quadraticCurveTo(X, o.base - h * .5 * s * k, X + sw, Y); g.stroke(); leaf(g, X + 9 * s * k, o.base - 9 * s * k, 10 * s * k, -.5, '#7cc85a'); disc(g, X + sw, Y, r * 1.12 * s * k, '#c9803a44'); flower(g, X + sw, Y, r * s * k, c, Math.sin(v * T + i) * .25); });
        for (let i = 0; i < 3; i++) { const u = part(v, .1 + i * .13, .55 + i * .13); al(g, E(u) * .8, () => { g.strokeStyle = '#e07b1f'; g.lineWidth = 7 * s; g.lineCap = 'round'; [0, Math.PI].forEach(a => { g.beginPath(); g.arc(o.hx, o.hy, (175 + 110 * u) * s, a - .28, a + .28); g.stroke(); }); }); }
        word(g, 'ヤッホー！', o.hx, o.top - 40 * s, 52 * s, '#c2610c', pop(v, .1, .62)); word(g, 'ヤッホー', o.hx + 150 * s, o.top - 84 * s, 26 * s, '#b99a6b', pop(v, .56, .92), .1); } },
    'saturn-m': { smile: 1, nico: 1, name: 'うとうと、はっ！', about: '書いているうちに、うとうと。こっくり、こっくりして、はっと起きて照れ笑い',
      pose: v => { const nod = q => q < .72 ? eio(q / .72) : 1 - eio((q - .72) / .28), k = hold(v, .01, .04, .1, .16), n = .8 * nod(part(v, .13, .34)) + 1.15 * nod(part(v, .34, .57)), z = hold(v, .12, .2, .5, .56), w = hold(v, .53, .57, .64, .71), g = hold(v, .67, .73, .92, .99), hop = E(part(v, .53, .65));
        return { sleep: v < .6 ? 1 : 0, ax: 9 * Math.sin(v * T * 9) * k, ay: 4 * Math.cos(v * T * 18) * k + 7 * n, hy: 9 * k + 5 * z + 13 * n - 12 * w + 5 * g, hr: .05 * z + .1 * n - .04 * w + (.1 + .04 * Math.sin(v * T * 5)) * g, hx: 5 * n + 6 * g, bend: .075 * n + .03 * z - .04 * w + .045 * Math.sin(part(v, .67, .96) * T * 2) * g, sq: -.03 * n + .06 * hop, lift: 34 * hop, bl: v < .6 ? (v > .15 && v < .535 ? 1 : .48 * hold(v, .06, .13, .53, .56)) : g }; },
      front(g, v, o) { const s = o.s, M = o.mouth, [x, y] = o.at(M[0] + 6 * s, M[1] - 27 * s), z = hold(v, .17, .24, .5, .54); hoppe(g, o, 1.25 * hold(v, .67, .74, .92, .99) + .35 * z);
        word(g, 'かきかき', o.cx - 150 * s, o.ny - 15 * s, 32 * s, '#a8743f', pop(v, .01, .15), -.12);
        const R = v < .53 ? 27 * s * eio(part(v, .19, .3)) * (.72 + .28 * Math.cos((v - .3) * T * 4.6)) : 0; if (R > 1) { const X = x + R * .75, Y = y + R * .55; disc(g, X, Y, R, '#bfe6ff99'); g.strokeStyle = '#7fc4ee'; g.lineWidth = 3 * s; g.beginPath(); g.arc(X, Y, R, 0, T); g.stroke(); disc(g, X - R * .35, Y - R * .38, R * .2, '#fff'); }      // 鼻ちょうちん
        const b = part(v, .53, .64); al(g, b > 0 && b < 1 ? 1 - b : 0, () => { for (let i = 0; i < 7; i++) { const a = i / 7 * T, D = (24 + 34 * b) * s; drop(g, x + 16 * s + Math.cos(a) * D, y + 12 * s + Math.sin(a) * D, 6 * s, '#8fd0f5', a + Math.PI * 1.5); } });
        [['z', .2, 26], ['z', .28, 34], ['Z', .36, 44]].forEach(([c, t, m], i) => { const u = part(v, t, t + .21); al(g, E(u) * 1.7, () => word(g, c, o.hx + (150 + i * 14 + 14 * Math.sin(u * 6)) * s, o.hy - (20 + i * 22 + 75 * u) * s, m * s, '#6f8fd0', 1, .15)); });
        word(g, 'はっ！', o.hx - 175 * s, o.hy - 85 * s, 50 * s, '#d9603a', pop(v, .53, .68), -.06); word(g, 'えへへ', o.hx + (o.two ? -20 : 20) * s, o.top - 34 * s, 44 * s, '#e0709a', pop(v, .69, .96), .05);
        const u = part(v, .7, .94); al(g, E(u) * 1.6, () => drop(g, o.hx - 128 * s, o.hy - (52 - 34 * u) * s, 13 * s, '#8fd0f5', .25)); } },
    'saturn-f': { smile: 1, nico: 1, name: 'カメさん、みーつけた', about: '書類をぎゅっと抱いてきょろきょろ。となりから小さなカメさんがひょっこり出てきて、うれしくてにっこり',
      pose: v => { const l = hold(v, .03, .09, .17, .24), r = hold(v, .2, .27, .5, .56), g = hold(v, .5, .57, .9, .98), hop = Math.abs(Math.sin(part(v, .52, .74) * T)); return { hx: -18 * l + 17 * r + 9 * g, hr: -.11 * l + .1 * r + .12 * g * Math.cos(part(v, .57, .92) * T), cy: -9 * Math.max(l, r) - 5 * g, sq: .04 * E(part(v, .36, .46)) + .03 * hop * g, lift: 14 * E(part(v, .36, .46)) + 24 * hop * g, bend: .07 * Math.sin(part(v, .52, .94) * T * 2) * g, bl: Math.max(.45 * E(part(v, .16, .24)), g) }; },
      front(g, v, o) { const s = o.s, k = boing(part(v, .28, .46)) * (1 - eio(part(v, .88, .98))), x = o.cx + (o.two ? 205 : 208) * s, z = s * (o.two ? 1.05 : 1); hoppe(g, o, hold(v, .5, .58, .9, .98));
        word(g, '？', o.hx - 180 * s, o.hy - 60 * s, 64 * s, '#a8743f', pop(v, .05, .24), -.2); word(g, 'あっ！', o.hx - 20 * s, o.top - 36 * s, 46 * s, '#d9603a', pop(v, .35, .52)); word(g, 'カメさん♪', o.hx - 20 * s, o.top - 36 * s, 42 * s, '#4c8f3a', pop(v, .54, .93), .03);
        if (k > 0) { g.save(); g.beginPath(); g.rect(-400, -400, 1500, o.base + 401); g.clip(); g.translate(x, o.base + 190 * z * (1 - k)); g.scale(z, z); g.rotate(.09 * Math.sin(v * T * 4) * part(v, .46, .55)); kame(g, v); g.restore(); }
        for (let i = 0; i < 5; i++) { const u = part(v, .56 + i * .05, .82 + i * .035); al(g, E(u) * 1.5, () => heart(g, x + (-45 + i * 22 + Math.sin(u * 6 + i) * 9) * s, o.base - (185 + 190 * u) * s, (12 + i % 3 * 5) * s, i % 2 ? '#ff9db5' : '#ff6f91', Math.sin(u * 6) * .25)); } } },
    'venus+m': { smile: 1, name: 'スターのウインク', about: '手をふりながらパチンとウインク。目から星が飛んで、紙ふぶきが舞う',
      pose: v => { const k = hold(v, .02, .12, .84, .98), w = hold(v, .38, .44, .62, .7); return { a: .22 * Math.sin(v * T * 3) * k, hr: .1 * w - .03 * Math.sin(v * T * 2) * k, hx: 6 * w, blR: w, bend: .06 * Math.sin(v * T) * k, lift: 12 * w }; },
      back(g, v, o) { const s = o.s; glow(g, o.cx, o.hy + 60 * s, 330 * s, '#ffe27a', .75 * hold(v, .3, .45, .7, .95)); },
      front(g, v, o) { const s = o.s; for (let i = 0; i < 16; i++) { const u = (v + rnd(i)) % 1, x = o.cx + (rnd(i + 40) - .5) * 560 * s + Math.sin(u * 7 + i) * 16 * s; al(g, E(u) * 1.6, () => kami(g, x, o.top - 90 * s + u * 560 * s, 9 * s, i, u)); }
        const [x, y] = o.at(...o.e[1]), u = part(v, .42, .78), e = 1 - (1 - u) * (1 - u); al(g, u > 0 && u < 1 ? Math.min(1, (1 - u) * 3) : 0, () => { for (let i = 3; i >= 0; i--) { const w = Math.max(0, e - i * .07); al(g, 1 - i * .24, () => star(g, x + 170 * w * s, y - (150 * w - 90 * w * w) * s, 5, (12 + 30 * w) * s * (1 - i * .16), (6 + 14 * w) * s * (1 - i * .16), i ? '#ffe89a' : '#ffbe0b', w * 5)); } }); word(g, 'パチン☆', o.cx + 165 * s, o.top - 30 * s, 38 * s, '#c98a00', pop(v, .44, .82), .1); } },
    'venus+f': { smile: 1, name: 'くるっとターン', about: 'ドレスでくるりと一回転。金の光の輪がきらめく、華やかな人気者',
      pose: (v, o) => { const u = part(v, .18, .62), sp = E(u), k = hold(v, .03, .12, .86, .98); return { turn: o.two ? 1 : Math.cos(eio(u) * T), lift: 16 * sp, a: .16 * Math.sin(v * T * 3) * k, b: -.16 * Math.sin(v * T * 3) * k, ha: .28 * Math.sin(part(v, .2, .95) * T * 1.5) * (1 - part(v, .4, .95)) + (o.two ? .1 * Math.sin(v * T * 2) * k : 0), hr: o.two ? .08 * Math.sin(v * T * 2) * k : .05 * E(part(v, .64, .9)), bend: o.two ? .12 * Math.sin(v * T) : 0, bl: E(part(v, .7, .82)) }; },
      ring(g, v, o, front) { const s = o.s, k = hold(v, .1, .25, .75, .95); if (!k) return; for (let i = 0; i < 22; i++) { const an = i / 22 * T + eio(part(v, .08, .95)) * T * 1.5, z = Math.sin(an); if ((z > 0) !== front) continue; al(g, k * (.6 + .4 * z), () => { const r = (i % 3 ? 9 : 18) * s * (1 + .3 * z); if (i % 3) disc(g, o.cx + Math.cos(an) * 235 * s, o.ny + 95 * s + z * 45 * s - i % 2 * 9 * s, r * .55, '#ffcf3f'); else kira(g, o.cx + Math.cos(an) * 235 * s, o.ny + 95 * s + z * 45 * s, r, '#ffbe0b', v * 6); }); } },
      back(g, v, o) { this.ring(g, v, o, false); },
      front(g, v, o) { this.ring(g, v, o, true); const s = o.s; word(g, 'キラッ', o.cx + 180 * s, o.top - 15 * s, 44 * s, '#c98a00', pop(v, .62, .94), .12); [[-150, -20], [165, 60], [-120, 190]].forEach(([x, y], i) => { const u = part(v, .6 + i * .06, .86 + i * .06); al(g, E(u), () => kira(g, o.cx + x * s, o.top + y * s, 32 * E(u) * s, '#ffb700', u)); }); } },
    'venus-m': { name: 'ハートをどうぞ', about: '手のひらから大きなハートがふくらんで、ふわりとあなたへ。優しい世話好き',
      pose: v => { const k = hold(v, .05, .2, .42, .56), g = hold(v, .46, .58, .8, .97); return { cy: 8 * k - 24 * g, hr: .05 * k - .08 * g, hy: 9 * k - 4 * g, bend: .05 * g, lift: 8 * g }; },
      front(g, v, o) { const s = o.s, c = o.c[0], x = o.two ? 205 : 340, y = o.two ? 465 : 455, u = part(v, .1, .46), f = part(v, .5, .95), beat = 1 + .1 * Math.sin(v * T * 5);
        if (v > .08 && v < .96) { const X = x + 34 * Math.sin(f * 5) * s * f, Y = y - 30 * s * u - 330 * f * f * s - 40 * f * s; glow(g, X, Y, 100 * s * u, '#ffb3c7', .8 * (1 - f)); al(g, 1 - part(f, .75, 1), () => heart(g, X, Y, 50 * s * boing(u) * beat * (1 + f * .35), '#ff5c8a', .15 * Math.sin(v * 14))); }
        for (let i = 0; i < 6; i++) { const q = part(v, .5 + i * .05, .8 + i * .035); al(g, E(q), () => heart(g, x + (rnd(i) - .5) * 250 * s, y - (30 + 230 * q) * s, (9 + 9 * rnd(i + 9)) * s, i % 2 ? '#ffa0bd' : '#ffc857', Math.sin(q * 6) * .3)); } word(g, 'どうぞ', o.cx - 165 * s, o.ny - 10 * s, 38 * s, '#d94874', pop(v, .52, .92), -.1); } },
    'venus-f': { name: 'お花がぽん、ぽん', about: '手を合わせてゆらゆら。やさしい気持ちが、まわりに花を咲かせる',
      pose: v => ({ bend: .13 * Math.sin(v * T), hr: .07 * Math.sin(v * T - .5), cs: 1 + .06 * Math.sin(v * T * 2), lift: 9 * (1 - Math.cos(v * T * 2)) / 2 }),
      flowers(g, v, o, sel) { const s = o.s, cols = ['#ff9ec7', '#fff', '#ffb35c', '#c8a2ff', '#ff8a8a']; for (let i = 0; i < 9; i++) { if (sel !== (i % 2)) continue; const an = Math.PI * (1.08 - i / 8 * 1.16), x = o.hx + Math.cos(an) * 212 * s, y = o.hy + 40 * s - Math.sin(an) * 205 * s, k = pop(v, .06 + i * .055, .97 - (8 - i) * .008); if (k) { al(g, .35, () => disc(g, x + 2 * s, y + 4 * s, 26 * s * k, '#d8a24a')); flower(g, x, y, (34 + i % 3 * 7) * s * k, cols[i % 5], v * 2 + i); } } },
      back(g, v, o) { glow(g, o.hx, o.hy + 60 * o.s, 300 * o.s, '#fff0b8', .5 + .4 * E(v)); this.flowers(g, v, o, 0); },
      front(g, v, o) { this.flowers(g, v, o, 1); const s = o.s; for (let i = 0; i < 6; i++) { const u = (v + i / 6) % 1; al(g, E(u), () => { g.save(); g.translate(o.hx + (rnd(i + 3) - .5) * 440 * s + Math.sin(u * 6 + i) * 20 * s, o.top + u * 470 * s); g.rotate(u * 6 + i); g.beginPath(); g.ellipse(0, 0, 11 * s, 6 * s, 0, 0, T); g.fillStyle = '#ffb3d1'; g.fill(); g.restore(); }); } } },
    'mars+m': { name: '炎のラッシュ', about: '左右のパンチを連打して、最後に「うおー！」とほえて炎がどかん。全力の人',
      pose: v => { const p = (a, b) => E(part(v, a, b)), l = p(.05, .15) + p(.25, .35), r = p(.15, .25) + p(.35, .45), h = hold(v, .5, .58, .8, .96); return { a: .3 * l + .12 * h, as: 1 + .26 * l + .05 * h, b: -.3 * r - .12 * h, bs: 1 + .26 * r + .05 * h, bend: .1 * (l - r), hr: .07 * (l - r) - .04 * h, sq: -.07 * hold(v, .45, .5, .52, .57) + .05 * h, lift: 14 * h, dx: 5 * Math.sin(v * T * 24) * h, hy: -4 * h }; },
      back(g, v, o) { const s = o.s, h = hold(v, .5, .6, .82, .98); if (!h) return; glow(g, o.cx, o.ny + 40 * s, 340 * s, '#ff9248', .8 * h); for (let i = 0; i < 11; i++) { const d = i - 5, H = (430 - Math.abs(d) * 34 + 45 * Math.sin(v * T * 6 + i * 2)) * s * h; flame(g, o.cx + d * 47 * s, o.base, 125 * s, H, v, FIRE, i * 1.7); } },
      front(g, v, o) { const s = o.s; [[.1, -1], [.2, 1], [.3, -1], [.4, 1]].forEach(([t, d], i) => { const u = part(v, t - .03, t + .08); al(g, E(u), () => { const x = o.cx + d * 150 * s, y = o.ny - 95 * s; star(g, x, y, 9, 62 * s * (.6 + u * .6), 34 * s * (.6 + u * .6), '#ffd23f', i); star(g, x, y, 9, 40 * s, 22 * s, '#fff', i); }); }); word(g, 'うおー！', o.cx, o.top - 40 * s, 60 * s, '#d62d1a', pop(v, .54, .92), -.05 + .02 * Math.sin(v * T * 20)); } },
    'mars+f': { smile: 1, name: 'よっしゃジャンプ', about: 'しゃがんで力をためて、足もとの火といっしょに大ジャンプ。うしろで花火',
      pose: v => { const c = hold(v, .04, .16, .2, .26), j = E(part(v, .22, .62)), l = E(part(v, .62, .78)); return { sq: -.13 * c + .08 * j - .08 * l, lift: 92 * j, a: -.3 * c + .3 * j, b: .3 * c - .3 * j, as: 1 + .1 * j, bs: 1 + .1 * j, ha: .3 * c - .5 * Math.sin(part(v, .24, .62) * T) + .25 * Math.sin(part(v, .62, .98) * T * 1.5) * (1 - part(v, .62, .98)), hr: -.05 * j, bl: Math.max(c, l) }; },
      back(g, v, o) { const s = o.s, h = hold(v, .2, .34, .7, .9);
        if (h) { glow(g, o.cx, o.base - 90 * s, 270 * s, '#ff9248', .7 * h); for (let i = 0; i < 7; i++) { const d = i - 3; flame(g, o.cx + d * 52 * s, o.base, 118 * s, (275 - Math.abs(d) * 38 + 36 * Math.sin(v * T * 6 + i * 2)) * s * h, v, FIRE, i * 1.7); } }      // 足もとの火（体のうしろ）
        [[-170, 20, .3, '#ff5a3c'], [175, -10, .38, '#ffb52e'], [0, -70, .46, '#ff7fb0']].forEach(([x, y, t, c], n) => { const u = part(v, t, t + .42), e = 1 - Math.pow(1 - u, 3); al(g, u > 0 && u < 1 ? (1 - u) * 1.6 : 0, () => { for (let i = 0; i < 14; i++) { const a = i / 14 * T, r = 125 * e * s; g.strokeStyle = i % 2 ? c : '#ffe27a'; g.lineWidth = 8 * s * (1 - u * .6); g.lineCap = 'round'; g.beginPath(); g.moveTo(o.cx + x * s + Math.cos(a) * r * .55, o.hy + y * s + Math.sin(a) * r * .55); g.lineTo(o.cx + x * s + Math.cos(a) * r, o.hy + y * s + Math.sin(a) * r + 24 * u * u * s); g.stroke(); } }); }); },
      front(g, v, o) { const s = o.s; for (let i = 0; i < 10; i++) { const u = part(v, .24 + i * .03, .6 + i * .03), d = i % 2 ? 1 : -1; al(g, E(u) * 1.3, () => disc(g, o.cx + d * (165 + 28 * Math.sin(u * 7 + i) + i * 3) * s, o.base - (40 + 400 * u) * s, (8 - 4 * u) * s, i % 3 ? '#ff9f2e' : '#ffd45e')); } word(g, 'よっしゃー！', o.cx, o.ny + 190 * s, 50 * s, '#e0341c', pop(v, .32, .86), -.07); } },
    'mars-m': { name: '青い火のひとまわり', about: '手の上の火が青く変わって、頭のまわりをすーっと一周。顔色は変えない',
      path(v, o) { const u = eio(part(v, .14, .82)), th = Math.PI + u * T, rx = Math.abs(o.hx - o.fire[0]), cy = o.hy + (o.fire[1] - o.hy) * .72; return { u, x: o.hx + Math.cos(th) * rx, y: cy + Math.sin(th) * 52 * o.s + (o.fire[1] - cy), z: Math.sin(th) }; },
      pose: v => { const u = eio(part(v, .14, .82)), k = hold(v, .1, .2, .76, .88); return { a: -.2 * E(part(v, .06, .2)) + .1 * E(part(v, .74, .9)), hx: 7 * Math.sin(u * T - Math.PI / 2 + Math.PI / 2) * k, hr: -.035 * Math.cos(u * T) * k, bl: .35 * k + .6 * E(part(v, .86, .97)) * (1 - k) }; },
      fire(g, v, o, front) { const s = o.s, k = hold(v, .1, .22, .74, .86); for (let i = 7; i >= 0; i--) { const q = this.path(Math.max(.0, v - i * .013), o); if ((q.z > -.02) !== front) continue; const big = (i ? .62 - i * .06 : 1) * (1 + .3 * k + .15 * q.z * k); if (i && k < .05) continue; al(g, i ? .45 * k : 1, () => { if (!i) glow(g, q.x, q.y - 50 * s, 120 * s, k > .5 ? '#7fb8ff' : '#ffc070', .7); al(g, k < 1 ? 1 : 0, () => flame(g, q.x, q.y, 68 * s * big, 118 * s * big, v, FIRE, 0)); al(g, k, () => flame(g, q.x, q.y, 68 * s * big, 118 * s * big, v, AOI, 0)); }); } },
      back(g, v, o) { this.fire(g, v, o, false); }, front(g, v, o) { this.fire(g, v, o, true); } },
    'mars-f': { name: '火がネコになった', about: '手の上の火が小さなネコになって、ぴょんとはねる。本人はちらっと見て、まばたき',
      pose: v => { const j = E(part(v, .34, .5)) + E(part(v, .52, .68)); return { b: .07 * E(part(v, .28, .36)) + .07 * E(part(v, .48, .54)) - .05 * j, hr: .08 * hold(v, .22, .34, .78, .94), hx: 6 * hold(v, .22, .34, .78, .94), bl: Math.max(E(part(v, .2, .3)), E(part(v, .7, .78)), E(part(v, .8, .88))) }; },
      front(g, v, o) { const s = o.s, k = hold(v, .14, .26, .8, .93), j = E(part(v, .34, .5)) + E(part(v, .52, .68)), [x, y] = [o.fire[0], o.fire[1] - 62 * j * s], sq = 1 + .12 * Math.sin(v * T * 6);
        glow(g, x, y - 45 * s, 115 * s, '#ffc070', .55 + .3 * k); al(g, 1 - k, () => flame(g, x, y, 64 * s, 108 * s, v, FIRE, 1));
        al(g, k, () => { const r = 42 * s * (.6 + .4 * k), cy = y - r * .95; flame(g, x + r * .95, y - r * .2, r * .7, r * 1.7, v, FIRE, 2);   // しっぽ
          g.fillStyle = '#f4511e'; [-1, 1].forEach(d => { g.beginPath(); g.moveTo(x + d * r * .95, cy - r * .2); g.lineTo(x + d * r * .78, cy - r * 1.5); g.lineTo(x + d * r * .1, cy - r * .8); g.fill(); }); g.beginPath(); g.ellipse(x, cy, r * 1.05, r * .95 / sq, 0, 0, T); g.fill(); g.fillStyle = '#ff9f2e'; g.beginPath(); g.ellipse(x, cy + r * .12, r * .8, r * .7 / sq, 0, 0, T); g.fill(); g.fillStyle = '#ffe9a0'; g.beginPath(); g.ellipse(x, cy + r * .4, r * .42, r * .3, 0, 0, T); g.fill();
          g.strokeStyle = g.fillStyle = '#5a1b0a'; g.lineWidth = r * .1; g.lineCap = 'round'; [-1, 1].forEach(d => { if (j > .2) { g.beginPath(); g.arc(x + d * r * .42, cy + r * .02, r * .17, Math.PI, T); g.stroke(); } else disc(g, x + d * r * .42, cy - r * .02, r * .13, '#5a1b0a'); g.beginPath(); g.arc(x + d * r * .12, cy + r * .3, r * .12, 0, Math.PI); g.stroke(); }); });
        word(g, 'にゃ', x + (o.two ? -20 : 10) * s, y - 165 * s, 40 * s, '#e0541c', pop(v, .36, .74), .12); } },
    'uranus+m': { name: 'ひょっこり登場', about: 'すっとかくれて「あれ？」と思ったら、紙ふぶきといっしょに飛び出して手をふる',
      pose: (v, o) => { const d = eio(part(v, .04, .17)) - boing(part(v, .33, .52)), k = hold(v, .42, .5, .86, .98); return { dy: 640 * Math.max(0, d), lift: 190 * Math.max(0, -d), sq: .07 * E(part(v, .33, .45)) - .05 * E(part(v, .46, .58)), a: .24 * Math.sin((v - .42) * T * 5) * k, b: -.15 * k, hr: .06 * Math.sin((v - .42) * T * 2.5) * k, bl: E(part(v, .02, .09)) }; },
      back(g, v, o) { const s = o.s, u = part(v, .35, .6); al(g, E(u) * .8, () => { for (let i = 0; i < 14; i++) { g.save(); g.translate(o.cx, o.ny); g.rotate(i / 14 * T); g.beginPath(); g.moveTo(0, 0); g.lineTo(-24 * s, -340 * s * u); g.lineTo(24 * s, -340 * s * u); g.fillStyle = i % 2 ? '#e8d4ff' : '#fff1a8'; g.fill(); g.restore(); } }); },
      front(g, v, o) { const s = o.s; word(g, '…？', o.cx, o.base - 130 * s, 52 * s, '#9a7cc9', pop(v, .15, .34)); const u = part(v, .36, .98); if (u > 0 && u < 1) for (let i = 0; i < 24; i++) { const a = -Math.PI * (.1 + .8 * rnd(i)), p = (260 + 220 * rnd(i + 50)) * s, x = o.cx + Math.cos(a) * p * u * 1.2, y = o.base - 60 * s + Math.sin(a) * p * 2.4 * u + 760 * s * u * u; al(g, (1 - u) * 3, () => kami(g, x, y, 10 * s, i, u)); } word(g, 'じゃーん！', o.cx + 20 * s, o.top - 42 * s, 54 * s, '#7c3aed', pop(v, .42, .88), .05); } },
    'uranus+f': { smile: 1, name: 'ノリノリステップ', about: '右、左とリズムに乗って、横の髪もぴょこぴょこ。いるだけで場が明るくなる',
      pose: v => { const w = Math.sin(v * T * 2), b = Math.abs(Math.sin(v * T * 2)); return { bend: .17 * w, dx: 9 * w, hr: -.11 * w, lift: 24 * b, sq: .055 * b, a: .24 * w, ay: -14 * Math.max(0, w), b: .24 * w, by: -14 * Math.max(0, -w), ha: -.32 * Math.sin(v * T * 2 - 1) - .27, bl: E(part(v, .44, .54)) }; },
      back(g, v, o) { const s = o.s; for (let i = 0; i < 4; i++) { const x = o.cx + (i - 1.5) * 140 * s, h = 1 - Math.abs(Math.sin(v * T * 2 + i)); al(g, .45, () => { g.fillStyle = ['#ffb3e0', '#cdb4ff', '#a7d8ff', '#ffe08a'][i]; g.beginPath(); g.moveTo(x, o.top - 110 * s); g.lineTo(x + (-70 + Math.sin(v * T + i) * 60) * s, o.base); g.lineTo(x + (70 + Math.sin(v * T + i) * 60) * s, o.base); g.fill(); }); } },
      front(g, v, o) { const s = o.s; for (let i = 0; i < 6; i++) { const u = (v * 1 + i / 6) % 1, d = i % 2 ? 1 : -1; al(g, E(u) * 1.4, () => note(g, o.cx + d * (185 + 30 * Math.sin(u * 7 + i)) * s, o.ny + 90 * s - 350 * u * s, (22 + i % 3 * 5) * s, ['#ff6fb5', '#8b5cf6', '#38b6ff'][i % 3], i % 3 === 1)); } } },
    'uranus-m': { name: 'メガネがキラーン', about: 'ペンをトントン、頭の中で計算。答えが出た瞬間、メガネが光って電球がつく',
      pose: v => { const k = hold(v, .04, .1, .42, .48), g = hold(v, .5, .56, .82, .96); return { a: .2 * Math.abs(Math.sin(v * T * 3.5)) * k - .12 * g, ay: -12 * g, hr: .04 * k - .05 * g, hy: 6 * k - 5 * g, lift: 14 * g, bl: .5 * k * (Math.sin(v * T * 3) > 0 ? 1 : .7) }; },
      back(g, v, o) { const s = o.s; ['7×8', '＋', '√2', '÷', '%', '3.14', '＝'].forEach((t, i) => { const u = part(v, .05 + i * .035, .36 + i * .03), an = Math.PI * (1.1 - i / 6 * 1.2); al(g, E(u), () => word(g, t, o.hx + Math.cos(an) * (180 + 30 * u) * s, o.hy + 10 * s - Math.sin(an) * (170 + 35 * u) * s, 32 * s, i % 2 ? '#a855f7' : '#7c3aed', 1, (i - 3) * .06)); }); },
      front(g, v, o) { const s = o.s, u = part(v, .5, .74); o.e.forEach((p, i) => { const [x, y] = o.at(...p); al(g, E(u) * .85, () => { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, 36 * s, 19 * s, 0, 0, T); g.save(); g.clip(); const c = x + (-60 + 120 * u) * s; g.beginPath(); g.moveTo(c - 26 * s, y + 26 * s); g.lineTo(c + 4 * s, y - 26 * s); g.lineTo(c + 40 * s, y - 26 * s); g.lineTo(c + 10 * s, y + 26 * s); g.fill(); g.restore(); }); if (i) al(g, E(u) * 1.3, () => kira(g, x + 32 * s, y - 16 * s, 46 * s * E(u), '#d9b3ff', u * 1.2)); });
        const b = pop(v, .58, .95), X = o.hx, Y = o.top - 62 * s; if (b) { glow(g, X, Y, 105 * s, '#ffe14d', .9 * b); disc(g, X, Y, 32 * s * b, '#ffd21f'); g.fillStyle = '#8a93a8'; g.fillRect(X - 14 * s * b, Y + 27 * s * b, 28 * s * b, 20 * s * b); disc(g, X - 11 * s * b, Y - 11 * s * b, 8 * s * b, '#fff'); for (let i = 0; i < 7; i++) { const a = Math.PI + i / 6 * Math.PI; g.strokeStyle = '#ffb300'; g.lineWidth = 6 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(X + Math.cos(a) * 46 * s * b, Y + Math.sin(a) * 46 * s * b); g.lineTo(X + Math.cos(a) * 62 * s * b, Y + Math.sin(a) * 62 * s * b); g.stroke(); } } word(g, 'キラーン', o.hx + 175 * s, o.hy - 70 * s, 36 * s, '#8b3fd8', pop(v, .54, .86), .1); } },
    'uranus-f': { name: 'データでお見通し', about: 'タブレットをすっとなでると、光るグラフが飛び出してぐんぐん上がる。計算どおり',
      pose: v => { const k = hold(v, .04, .1, .32, .4), n = E(part(v, .7, .84)); const m = (1 - Math.cos(v * T * 6)) / 2 * k; return { ax: 9 * m, ay: -5 * m, a: .05 * m, hr: .06 * hold(v, .3, .4, .84, .97), hx: 5 * hold(v, .3, .4, .84, .97), hy: 13 * n, bl: Math.max(E(part(v, .24, .34)), n > .3 ? Math.min(1, n * 1.3) : 0), lift: 6 * hold(v, .4, .5, .86, .97) }; },
      front(g, v, o) { const s = o.s, [tx, ty] = o.tab, k = hold(v, .26, .36, .86, .97); if (k) { const w = 210 * s, h = 190 * s, x = tx - w * (o.two ? .42 : .14), y = ty - 20 * s; al(g, k * .5, () => { const q = g.createLinearGradient(0, ty, 0, y - h); q.addColorStop(0, '#c58cff'); q.addColorStop(1, '#c58cff00'); g.fillStyle = q; g.beginPath(); g.moveTo(tx - 40 * s, ty + 25 * s); g.lineTo(x, y - h); g.lineTo(x + w, y - h); g.lineTo(tx + 60 * s, ty + 25 * s); g.fill(); });
          al(g, k, () => { g.fillStyle = '#f7efffdd'; g.strokeStyle = '#a56bff'; g.lineWidth = 4 * s; g.beginPath(); g.rect(x, y - h, w, h); g.fill(); g.stroke(); const hs = [.25, .42, .6, .86]; hs.forEach((q, i) => { const u = boing(part(v, .34 + i * .06, .56 + i * .06)); g.fillStyle = ['#d8b4fe', '#c084fc', '#a855f7', '#7e22ce'][i]; g.fillRect(x + (18 + i * 46) * s, y - 8 * s - h * .8 * q * u, 34 * s, h * .8 * q * u); });
            const L = part(v, .52, .72); g.strokeStyle = '#ff5c8a'; g.lineWidth = 7 * s; g.lineCap = g.lineJoin = 'round'; if (L > 0) { const X = q => x + (24 + 160 * q) * s, Y = q => y - h * (.32 + .56 * q * q); g.beginPath(); for (let q = 0; q <= L + .001; q += .05) g.lineTo(X(q), Y(q)); g.stroke(); star(g, X(L), Y(L), 3, 16 * s, 8 * s, '#ff5c8a', .6); } }); }
        o.e.forEach((p, i) => { if (i) return; const u = part(v, .76, .94), q = o.at(...p); al(g, E(u) * 1.3, () => kira(g, q[0] - 25 * s, q[1] - 16 * s, 38 * s * E(u), '#d9b3ff', u)); }); word(g, '計算どおり', o.hx - 40 * s, o.top - 36 * s, 40 * s, '#7a2fb8', pop(v, .66, .97)); } },
    'jupiter+m': { name: '大木どーん！', about: '腕を組んでどっしり。背中から大きな木がどーんと生えて、「うむ」とうなずく',
      pose: v => { const s = E(part(v, .04, .16)), l = E(part(v, .16, .32)), n = E(part(v, .5, .62)) + E(part(v, .64, .76)); return { lift: 34 * s, sq: .05 * s - .1 * l, dx: 6 * Math.sin(v * T * 24) * E(part(v, .17, .34)), hy: 13 * n, hr: .02 * n, bl: Math.min(1, n * 1.2), grow: .05 * hold(v, .26, .36, .84, .97) }; },
      back(g, v, o) { const s = o.s, k = boing(part(v, .17, .42)) * (1 - eio(part(v, .87, .99))); if (k <= 0) return; const y = o.base, H = 545 * s * k; g.fillStyle = '#8a5a33'; g.beginPath(); g.moveTo(o.cx - 95 * s, y); g.quadraticCurveTo(o.cx - 45 * s, y - H * .3, o.cx - 48 * s * k, y - H * .7); g.lineTo(o.cx + 48 * s * k, y - H * .7); g.quadraticCurveTo(o.cx + 45 * s, y - H * .3, o.cx + 95 * s, y); g.fill(); const sw = Math.sin(v * T * 2) * 8 * s;[[-175, .66, 95], [175, .68, 95], [-105, .86, 105], [110, .88, 105], [0, .74, 140], [0, 1, 100]].forEach(([x, h, r], i) => { disc(g, o.cx + x * s * k + sw, y - H * h, r * s * k, i % 2 ? '#4f9a3a' : '#5fae45'); }); [[-150, .74], [140, .8], [-60, .98], [70, 1.02], [-215, .62], [215, .64]].forEach(([x, h]) => disc(g, o.cx + x * s * k + sw, y - H * h, 13 * s * k, '#e8453c')); },
      front(g, v, o) { const s = o.s; for (let i = 0; i < 9; i++) { const u = part(v, .32 + i * .03, .72 + i * .03); al(g, E(u) * 1.4, () => leaf(g, o.cx + (rnd(i) - .5) * 520 * s + Math.sin(u * 8 + i) * 24 * s, o.top - 50 * s + 520 * u * s, 16 * s, u * 7 + i, i % 2 ? '#7cc85a' : '#3f8f2f')); } for (let i = 0; i < 8; i++) { const u = part(v, .17, .48), d = i % 2 ? 1 : -1; al(g, E(u) * .9, () => disc(g, o.cx + d * (100 + 160 * eio(u) - i * 9) * s, o.base - (10 + rnd(i) * 34) * s, (14 + 20 * u) * s, '#d8cdb4')); } word(g, 'どーん！', o.cx, o.top - 30 * s, 64 * s, '#2f7a22', pop(v, .2, .5), -.05); word(g, 'うむ', o.cx + 190 * s, o.hy + 60 * s, 46 * s, '#6b4320', pop(v, .52, .86), .08); } },
    'jupiter+f': { smile: 1, name: 'わっはっは！', about: '腕を組んで大笑い。肩とポニーテールがゆれて、木の葉がくるくる踊る',
      pose: v => { const k = hold(v, .04, .12, .74, .9), w = Math.sin(v * T * 6); return { lift: 13 * Math.abs(w) * k, sq: .025 * w * k, hr: -.1 * k + .02 * w * k, hy: -5 * k, ha: .2 * Math.sin(v * T * 6 - .9) * k, bl: .92 * hold(v, .1, .16, .72, .8), bend: -.05 * k }; },
      wind(g, v, o, front) { const s = o.s; for (let i = 0; i < 16; i++) { const an = i / 16 * T + v * T, z = Math.sin(an); if ((z > 0) !== front) continue; const lv = (i % 4 - 1.5) * 85 * s; leaf(g, o.cx + Math.cos(an) * (225 + i % 3 * 18) * s, o.ny - 10 * s + lv + z * 48 * s, (15 + 5 * z) * s, an * 2, ['#7cc85a', '#3f8f2f', '#a6d95b'][i % 3]); } },
      back(g, v, o) { this.wind(g, v, o, false); },
      front(g, v, o) { this.wind(g, v, o, true); const s = o.s; ['わっ', 'はっ', 'はっ'].forEach((t, i) => word(g, t, o.hx + (-125 + i * 125) * s, o.top - (28 + (i === 1 ? 24 : 0)) * s, 46 * s, '#2f7a22', pop(v, .12 + i * .13, .82), (i - 1) * .14)); } },
    'jupiter-m': { name: 'ネジをきゅっ', about: 'スパナをクイッ、クイッ。大きな歯車がカチッと回り出す。みんなを支える職人',
      pose: v => { const t = q => { const u = part(v, q, q + .2); return u < .55 ? eio(u / .55) : 1 - eio((u - .55) / .45); }, k = t(.06) + t(.27) + t(.48), n = E(part(v, .74, .88)); return { a: -.38 * k, hr: -.05 * k, bend: -.04 * k, hy: 12 * n, bl: Math.max(n, E(part(v, .02, .08))), lift: 10 * hold(v, .7, .76, .9, .98) }; },
      gear(g, x, y, r, n, rot, col) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; for (let i = 0; i < n; i++) { g.rotate(T / n); g.fillRect(-r * .17, -r * 1.2, r * .34, r * .5); } disc(g, 0, 0, r, col); disc(g, 0, 0, r * .62, '#ffffff55'); disc(g, 0, 0, r * .3, '#fff'); g.restore(); },
      back(g, v, o) { const s = o.s, st = q => eio(part(v, q, q + .11)), r = (st(.06) + st(.27) + st(.48)) * -.35 - eio(part(v, .68, .98)) * (T - 1.05); this.gear(g, o.cx - 175 * s, o.hy + 45 * s, 62 * s, 10, r, '#b7c0c9'); this.gear(g, o.cx - 105 * s, o.hy - 92 * s, 40 * s, 8, -r * 1.25 + .2, '#8fbf7a'); this.gear(g, o.cx + 165 * s, o.hy - 60 * s, 52 * s, 10, r, '#d9b46a'); },
      front(g, v, o) { const s = o.s; [.06, .27, .48].forEach((q, i) => word(g, 'きゅっ', o.cx - (190 - i * 18) * s, o.ny - (5 + i * 30) * s + 60 * s, 32 * s, '#4d7a3a', pop(v, q + .04, q + .22), -.15)); const u = part(v, .7, .95); al(g, E(u) * 1.4, () => { kira(g, o.cx - 175 * s, o.hy + 45 * s, 50 * s * E(u), '#ffd23f', u); kira(g, o.cx + 165 * s, o.hy - 60 * s, 40 * s * E(u), '#ffd23f', -u); }); word(g, 'カチッ', o.cx + 10 * s, o.top - 36 * s, 46 * s, '#3b6d11', pop(v, .7, .97)); } },
    'jupiter-f': { smile: 1, name: '芽がすくすく', about: 'となりの小さな芽を、にっこり見守る。芽はぐんぐんのびて、ぽんと花が咲く',
      pose: v => { const k = hold(v, .08, .22, .84, .97), n = E(part(v, .64, .78)); return { hr: .11 * k, hx: 12 * k, bend: .05 * k, hy: 8 * k - 9 * n, cy: -8 * n, lift: 12 * n, bl: Math.max(E(part(v, .3, .38)), hold(v, .62, .68, .82, .9)) }; },
      front(g, v, o) { const s = o.s, x = o.cx + (o.two ? 222 : 205) * s, y = o.base, k = eio(part(v, .08, .6)) * (1 - eio(part(v, .88, .99))), H = 250 * s * k; if (k <= 0) return; g.fillStyle = '#9a6b42'; g.beginPath(); g.ellipse(x, y - 4 * s, 48 * s * Math.min(1, k * 4), 16 * s * Math.min(1, k * 4), 0, Math.PI, T); g.fill(); const sw = Math.sin(v * T * 2) * 12 * s * k; g.strokeStyle = '#4f9a3a'; g.lineWidth = 11 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - 10 * s); g.quadraticCurveTo(x - 14 * s, y - H * .5, x + sw, y - H - 12 * s); g.stroke();
        [[.3, 1], [.52, -1], [.74, 1]].forEach(([h, d], i) => { const q = boing(part(k, h - .1, h + .25)); if (q > 0) leaf(g, x + d * 27 * s * q, y - H * h - 12 * s, 28 * s * q, d * -.45 + (d < 0 ? Math.PI : 0), i % 2 ? '#7cc85a' : '#5fae45'); }); const f = pop(v, .58, .95); if (f) flower(g, x + sw, y - H - 22 * s, 50 * s * f, '#ff8fb8', v * 1.5); else leaf(g, x + sw, y - H - 18 * s, 15 * s * Math.min(1, k * 3), -1.5, '#8fd06a');
        for (let i = 0; i < 6; i++) { const u = part(v, .62, .92), a = i / 6 * T; al(g, E(u), () => kira(g, x + sw + Math.cos(a) * 85 * u * s, y - H - 22 * s + Math.sin(a) * 85 * u * s, 14 * s, '#ffc93f', u)); } word(g, 'すくすく', o.hx - 30 * s, o.top - 34 * s, 40 * s, '#4a8a2f', pop(v, .22, .6), -.05); } },
    'mercury+m': { name: '波にぷかぷか', about: '寄せる波にぷかぷか乗りながら「やあ！」。魚もぴょんとはねる',
      pose: v => { const k = hold(v, .1, .2, .82, .96); return { bend: .11 * Math.sin(v * T), lift: 26 * (1 - Math.cos(v * T * 2)) / 2, dx: 10 * Math.sin(v * T), hr: .07 * Math.sin(v * T + .6) - .0395, a: .24 * Math.sin(v * T * 4) * k, bl: E(part(v, .72, .82)) }; },
      sea(g, v, o, h, amp, ph, col) { const s = o.s, L = o.cx - 235 * s, R = o.cx + 235 * s; g.fillStyle = col; g.beginPath(); g.moveTo(L, o.base); for (let i = 0; i <= 40; i++) { const u = i / 40, e = Math.sin(u * Math.PI); g.lineTo(L + (R - L) * u, o.base - (h * Math.pow(e, .5) + amp * Math.sin(u * 13 + v * T * ph) * e) * s); } g.lineTo(R, o.base); g.fill(); },
      back(g, v, o) { this.sea(g, v, o, 108, 15, -2, '#a8defa'); const u = part(v, .28, .74); if (u > 0 && u < 1) { const s = o.s, x = o.cx + (120 + 125 * u) * s, y = o.base - (70 + 780 * u * (1 - u)) * s, a = Math.atan2(-(1 - 2 * u) * 780, 125) * .75; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#ff8c42'; g.beginPath(); g.ellipse(0, 0, 36 * s, 19 * s, 0, 0, T); g.fill(); g.beginPath(); g.moveTo(-28 * s, 0); g.lineTo(-58 * s, -20 * s); g.lineTo(-58 * s, 20 * s); g.fill(); g.fillStyle = '#fff'; g.fillRect(-6 * s, -17 * s, 9 * s, 34 * s); disc(g, 20 * s, -5 * s, 5 * s, '#222'); g.restore(); } },
      front(g, v, o) { this.sea(g, v, o, 74, 16, 1, '#5dbcf0e0'); this.sea(g, v, o, 42, 12, -1, '#2f9be0e6'); const s = o.s; for (let i = 0; i < 8; i++) { const u = (v * 2 + i / 8) % 1, d = i % 2 ? 1 : -1; al(g, E(u), () => drop(g, o.cx + d * (150 + 55 * u + i * 4) * s, o.base - (60 + 430 * u * (1 - u)) * s, 10 * s, '#56b8f2', d * (u - .5) * 2)); } word(g, 'やあ！', o.cx - 160 * s, o.top - 5 * s, 48 * s, '#1f7fc4', pop(v, .14, .6), -.1); } },
    'mercury+f': { name: 'シャボン玉がパチン', about: '手をふると、シャボン玉がふわふわ。大きい1つがふくらんで、パチンとはじける',
      pose: v => { const k = hold(v, .02, .12, .84, .97), p = E(part(v, .66, .8)); return { b: .17 * Math.sin(v * T * 3) * k, hr: -.06 * Math.sin(v * T) * k + .05 * p, ha: .13 * Math.sin(v * T * 3 - .9) * k, bend: .06 * Math.sin(v * T), lift: 12 * Math.abs(Math.sin(v * T * 1.5)) * k + 14 * p, blL: p }; },
      bubble(g, x, y, r) { if (r <= 0) return; const q = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); q.addColorStop(0, '#ffffff33'); q.addColorStop(.7, '#a8e4ff44'); q.addColorStop(.9, '#e2b8ff88'); q.addColorStop(1, '#6cc8ffcc'); disc(g, x, y, r, q); g.strokeStyle = '#ffffffee'; g.lineWidth = r * .12; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r * .72, 3.5, 4.5); g.stroke(); disc(g, x + r * .4, y + r * .42, r * .09, '#fff'); },
      front(g, v, o) { const s = o.s; for (let i = 0; i < 9; i++) { const u = (v + i / 9) % 1; al(g, E(u) * 1.8, () => this.bubble(g, o.cx + (i % 2 ? 1 : -1) * (150 + 60 * rnd(i) + 18 * Math.sin(u * 7 + i)) * s, o.base - 40 * s - 580 * u * s, (12 + 17 * rnd(i + 7)) * s)); }
        const u = part(v, .14, .66), x = o.hx - 150 * s, y = o.hy + (90 - 150 * u) * s, r = 78 * s * eio(u) * (1 + .03 * Math.sin(v * 50)); if (v > .14 && v < .66) this.bubble(g, x, y, r); const q = part(v, .66, .84); al(g, q > 0 && q < 1 ? 1 - q : 0, () => { for (let i = 0; i < 10; i++) { const a = i / 10 * T; drop(g, x + Math.cos(a) * (70 + 60 * q) * s, y + Math.sin(a) * (70 + 60 * q) * s, 9 * s, '#6cc8ff', a + Math.PI / 2 + Math.PI); } }); word(g, 'パチン！', o.hx - 135 * s, o.top - 22 * s, 42 * s, '#1f8fc9', pop(v, .66, .93), -.1); } },
    'mercury-m': { smile: 1, name: 'ほっと一息', about: 'マグカップを持ち上げて、香りをすーっ。湯気がハートになって、心があたたまる',
      pose: v => { const k = hold(v, .06, .24, .6, .78); return { cy: -46 * k, hy: 15 * k, hr: .06 * k, hx: 5 * k, sq: .035 * E(part(v, .22, .5)) - .03 * E(part(v, .6, .86)), bl: hold(v, .2, .28, .72, .82) }; },
      front(g, v, o) { const s = o.s, [x, y] = o.at(...o.mug); for (let i = 0; i < 3; i++) { const X = x + (i - 1) * 24 * s; al(g, .8 * (1 - hold(v, .5, .62, .86, .97)) , () => { g.strokeStyle = '#c9d2dc'; g.lineWidth = 8 * s; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12; g.lineTo(X + Math.sin(u * 6 - v * T * 2 + i) * 8 * s * u, y - (14 + 82 * u) * s); } g.stroke(); }); }
        const u = part(v, .46, .95), X = o.hx + 165 * s; al(g, E(u) * 1.6, () => { const Y = o.ny + 40 * s - 230 * u * s, r = (24 + 28 * u) * s; heart(g, X + Math.sin(u * 6) * 14 * s, Y, r * 1.12, '#ffffff'); heart(g, X + Math.sin(u * 6) * 14 * s, Y, r, '#f7a8a8', Math.sin(u * 6) * .15); }); word(g, 'ほっ…', o.hx - 175 * s, o.hy - 25 * s, 46 * s, '#7a5230', pop(v, .6, .95), -.08); } },
    'mercury-f': { smile: 1, name: '野菜おてだま', about: 'かごを「ほいっ」とゆすると、パン・トマト・にんじんがぽぽん。全部きれいに受け止める',
      pose: v => { const c = hold(v, .04, .12, .14, .2), t = E(part(v, .16, .3)), g = E(part(v, .7, .78)) + E(part(v, .78, .86)) * .8 + E(part(v, .86, .95)) * .6; return { cy: 15 * c - 28 * t + 13 * g, hy: -9 * hold(v, .22, .34, .56, .72) + 6 * g, hr: -.05 * hold(v, .22, .34, .5, .7), sq: -.04 * c + .03 * t - .02 * g, bl: Math.max(c * .9, E(part(v, .9, .98))) }; },
      food: [(g, r) => { g.fillStyle = '#d99a4e'; g.beginPath(); g.ellipse(0, 0, r * 1.45, r * .75, 0, 0, T); g.fill(); g.strokeStyle = '#f6d9a2'; g.lineWidth = r * .18; g.lineCap = 'round'; [-.7, 0, .7].forEach(x => { g.beginPath(); g.moveTo(x * r - r * .15, r * .35); g.lineTo(x * r + r * .15, -r * .35); g.stroke(); }); },
        (g, r) => { disc(g, 0, 0, r, '#e8453c'); disc(g, -r * .35, -r * .35, r * .2, '#ffffff99'); star(g, 0, -r * .8, 5, r * .5, r * .2, '#4f9a3a'); },
        (g, r) => { g.fillStyle = '#4f9a3a'; [-.4, 0, .4].forEach(a => { g.save(); g.translate(0, -r * .9); g.rotate(a); g.beginPath(); g.ellipse(0, -r * .5, r * .18, r * .6, 0, 0, T); g.fill(); g.restore(); }); g.fillStyle = '#ff8c32'; g.beginPath(); g.moveTo(-r * .6, -r * .85); g.quadraticCurveTo(0, -r * 1.2, r * .6, -r * .85); g.quadraticCurveTo(r * .4, r * .6, 0, r * 1.5); g.quadraticCurveTo(-r * .4, r * .6, -r * .6, -r * .85); g.fill(); }],
      front(g, v, o) { const s = o.s, [x, y] = o.rim; g.save(); g.beginPath(); g.rect(x - 500, y - 1200, 1000, 1200 + 4 * s); g.clip(); (o.two ? [[-40, 250, 400], [10, 330, 500], [55, 270, 300]] : [[-70, -185, 390], [-15, -165, 540], [62, 235, 460]]).forEach(([x0, x1, h], i) => { const u = part(v, .18 + i * .03, .72 + i * .075); if (u <= 0 || u >= 1) return; const X = x + (x0 + (x1 - x0) * Math.sqrt(E(u))) * s, Y = y + 45 * s - 4 * h * u * (1 - u) * s; g.save(); g.translate(X, Y); g.rotate(u * T * (i === 1 ? -1 : 1)); this.food[i](g, [34, 34, 32][i] * s); g.restore(); }); g.restore(); word(g, 'ほいっ！', o.hx, o.top - 32 * s, 46 * s, '#c25b2a', pop(v, .18, .56), .1); } }
  };

  // ---------- 網をまげて描く（WebGL） ----------
  const GX = 100, GY = 115, NV = (GX + 1) * (GY + 1), K = 2;        // K：1マスを何倍の細かさで描くか
  let gl = null, glc = null, prog, posBuf, uvBuf, scaleLoc;
  function initGL() {
    if (glc && (!gl || !gl.isContextLost())) return !!gl; glc = document.createElement('canvas'); gl = glc.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true }); if (!gl) return false;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p,q;varying vec2 u;varying float y;uniform vec2 z;void main(){u=q;y=p.y;gl_Position=vec4(p.x*z.x-1.,1.-p.y*z.y,0.,1.);}'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;varying float y;uniform sampler2D t;uniform float b;void main(){if(y>b)discard;gl_FragColor=texture2D(t,u);}')); gl.linkProgram(prog); gl.useProgram(prog);
    posBuf = gl.createBuffer(); uvBuf = gl.createBuffer(); const uv = new Float32Array(NV * 2); for (let j = 0, i = 0; j <= GY; j++) for (let k = 0; k <= GX; k++) { uv[i++] = k / GX; uv[i++] = j / GY; }
    const p = gl.getAttribLocation(prog, 'p'), q = gl.getAttribLocation(prog, 'q'); gl.enableVertexAttribArray(p); gl.enableVertexAttribArray(q); gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); return true;
  }
  // 形の内がわなら＋、外がわなら－の、ふちまでの長さ
  function inside(P, x, y) {
    let d = 1e9, c = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) { const x1 = P[i], y1 = P[i + 1], x2 = P[j], y2 = P[j + 1]; if ((y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1) c = !c; const dx = x2 - x1, dy = y2 - y1, t = cl(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy), 0, 1), ex = x - x1 - t * dx, ey = y - y1 - t * dy; d = Math.min(d, ex * ex + ey * ey); }
    return (c ? 1 : -1) * Math.sqrt(d);
  }
  const SHUT = .5;      // まばたきがここをこえたら、目を閉じた絵にする
  const PARTS = ['a', 'b', 'c', 'hair'];
  class Person {
    constructor(rig, s, id, tex, two) {
      Object.assign(this, rig); this.s = s; this.id = id; this.two = two; this.R = 135 * s; this.hx = rig.h[0]; this.hy = rig.h[1]; this.cx = rig.n[0]; this.ny = rig.n[1]; this.top = this.hy - 130 * s; this.base = two ? 563 : 574; this.act = ACT[id]; this.e = rig.e ? rig.e.filter(Boolean) : []; this.eyes = rig.e || []; this.tex = tex; this.q = {};
      const n = 8, W = this.W = new Float32Array(NV * n), w = []; for (let j = 0, i = 0; j <= GY; j++) for (let k = 0; k <= GX; k++, i++) { this.weigh(k / GX * IW, j / GY * IH, w); for (let m = 0; m < n; m++) W[i * n + m] = w[m]; }
      const lo = [], hi = [], seam = [], px = tex.getContext('2d').getImageData(0, 0, tex.width, tex.height).data, open = (k, j) => { for (let y = -3; y <= 7; y += 2) for (let x = -3; x <= 7; x += 2) { const o = (cl(Math.round((j + y / 4) / GY * tex.height), 0, tex.height - 1) * tex.width + cl(Math.round((k + x / 4) / GX * tex.width), 0, tex.width - 1)) * 4; if (px[o + 3] < 90 || Math.min(px[o], px[o + 1], px[o + 2]) > 205) return true; } return false; };
      for (let j = 0; j < GY; j++) for (let k = 0; k < GX; k++) { const i = j * (GX + 1) + k, up = Math.max(W[i * n], W[i * n + 1], W[i * n + 2]) > .5; const cut = !rig.whole && (rig.all || open(k, j)) && [0, 1].some(m => { const P = this[PARTS[m]]; if (!P || Math.hypot(k / GX * IW - P[1][0], j / GY * IH - P[1][1]) < 60 * s) return false; const a = [W[i * n + m], W[i * n + n + m], W[(i + GX + 1) * n + m], W[(i + GX + 2) * n + m]]; return Math.max(...a) - Math.min(...a) > .08; });
        (cut ? seam : up ? hi : lo).push(i, i + 1, i + GX + 1, i + 1, i + GX + 2, i + GX + 1); }
      this.seam = seam; this.seamBuf = new Uint16Array(seam.length);      // 腕と体のすき間（すきとおった所や、白っぽい所）。のびすぎたら描かない（髪や指のはしが、線のようにのびて見えるため）
      this.idx = new Uint16Array(lo.concat(hi)); this.pos = new Float32Array(NV * 2);
    }
    weigh(x, y, w) {      // 0:a 1:b 2:c 3:hair 4:頭 5:左目 6:右目
      const s = this.s, f = 15 * s; PARTS.forEach((k, i) => { if (!this[k]) { w[i] = 0; return; } const p = this[k][1], n = i === 2 ? 1 : 1 - ss(45 * s, 125 * s, Math.hypot(x - p[0], y - p[1])), d = inside(this[k][0], x, y); w[i] = ss(-f * .7 * n, f * n + 5 * s * (1 - n), d); });   // 付け根はなめらかに、先のほうはくっきり分ける
      w[4] = ss(this.ny + 24 * s, this.ny - 32 * s, y) * (1 - ss(this.R * 1.9, this.R * 2.3, Math.abs(x - this.hx))) * (1 - Math.max(w[0], w[1])) * (1 - w[2]);
      [0, 1].forEach(i => { const e = this.eyes[i]; w[5 + i] = e ? 1 - ss(1, 1.55, Math.hypot((x - e[0]) / (30 * s), (y - e[1]) / ((this.ey ? this.ey * (s < 1 ? 1.7 : 1.35) : 31 * s)))) : 0; }); w[7] = 0; return w;
    }
    bendAt(x, y, W, i) {
      const q = this.q, s = this.s; let t;
      for (let e = 0; e < 2; e++) { const w = W[i + 5 + e]; if (w) { const k = Math.min(1, (q.bl || 0) + (e ? q.blR || 0 : q.blL || 0)); if (k && k <= SHUT) { const c = this.eyes[e][1] + 9 * s; y = c + (y - c) * (1 - k * .75 * w); } } }
      for (let m = 0; m < 4; m++) { const w = W[i + m], r = this._r[m]; if (w && r) { const p = r.p, dx = x - p[0], dy = y - p[1]; const nx = p[0] + (dx * r.c - dy * r.n) * r.z + r.x * s, ny = p[1] + (dx * r.n + dy * r.c) * r.z + r.y * s; x += (nx - x) * w; y += (ny - y) * w; } }
      t = W[i + 4]; if (t) { const r = this._h, dx = x - this.cx, dy = y - this.ny, nx = this.cx + dx * r.c - dy * r.n + (q.hx || 0) * s, ny = this.ny + dx * r.n + dy * r.c + (q.hy || 0) * s; x += (nx - x) * t; y += (ny - y) * t; }
      const h = Math.max(0, (this.base - y) / (440 * s)); if (q.bend) x += q.bend * 150 * s * Math.pow(h, 1.5); if (q.lift) y -= q.lift * s * ss(0, .32, h);
      const g = 1 + (q.grow || 0), k = (1 + (q.sq || 0)) * g; y = this.base - (this.base - y) * k; x = this.cx + (x - this.cx) * (1 - (q.sq || 0) * .55) * g * (q.turn === undefined ? 1 : Math.abs(q.turn) < .04 ? .04 : q.turn);
      this._x = x + (q.dx || 0) * s; this._y = y + (q.dy || 0) * s;
    }
    set(v) {
      const q = this.q = this.act.pose(v, this), mk = (m, r, x, y, z) => { const a = r || 0; return (a || x || y || (z && z !== 1)) && this[m] ? { p: this[m][1], c: Math.cos(a), n: Math.sin(a), x: x || 0, y: y || 0, z: z || 1 } : null; };
      this._r = [mk('a', q.a, q.ax, q.ay, q.as), mk('b', q.b, q.bx, q.by, q.bs), mk('c', q.c, q.cx, q.cy, q.cs), mk('hair', q.ha)]; this._h = { c: Math.cos(q.hr || 0), n: Math.sin(q.hr || 0) };
      if (this.id === 'saturn+m') this.tip = this.at(this.two ? 24 : 76, this.two ? 186 : 36);
    }
    at(x, y) { const w = this._w || (this._w = []); this.weigh(x, y, w); this.bendAt(x, y, w, 0); return [this._x, this._y]; }
    closed(st) {        // 目を閉じた絵（目のところを、ほおの色でうめて、まつげの線を引く）
      const shut = st & 3, sleep = st & 4; if (!shut) return this.tex; const c = document.createElement('canvas'), s = this.s; c.width = this.tex.width; c.height = this.tex.height; const g = c.getContext('2d'); g.drawImage(this.tex, 0, 0); g.scale(c.width / IW, c.height / IH);
      this.eyes.forEach((e, i) => {
        if (!e || !(shut & 1 << i)) return; const [x, y] = e, glass = !!this.ey, rx = (glass ? 29 : 29) * s, ry = (glass ? 19 : 32) * s, pick = (dx, dy) => { const d = this.tex.getContext('2d').getImageData(Math.round((x + dx * s) / IW * c.width) - 3, Math.round((y + dy * s) / IH * c.height) - 3, 7, 7).data, m = [0, 0, 0]; for (let k = 0; k < 196; k += 4) for (let n = 0; n < 3; n++) m[n] += d[k + n] / 49; return m.map(Math.round); };
        const [R, G, B] = (glass ? [[0, 40], [-12, 38], [12, 38], [0, 46]] : [[0, 42], [-14, 40], [14, 40], [0, 50], [-6, 46]]).map(q => pick(...q)).sort((a, b) => b[0] + b[1] + b[2] - a[0] - a[1] - a[2])[1];      // ほおの色（かげや線をさけて、明るいほうから2番目）
        g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgb(${R},${G},${B})`); q.addColorStop(.86, `rgb(${R},${G},${B})`); q.addColorStop(1, `rgba(${R},${G},${B},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, T); g.fill(); g.restore();
        g.strokeStyle = '#4a2c22'; g.lineWidth = 5.5 * s; g.lineCap = 'round'; g.beginPath(); const w = 22 * s, up = this.act.smile && !sleep ? -1 : 1, Y = y + (up > 0 ? 6 : 12) * s; g.moveTo(x - w, Y); g.quadraticCurveTo(x, Y + up * (up > 0 ? 15 : 24) * s, x + w, Y); g.stroke();
      });
      if (this.act.nico && !sleep && shut === 3 && this.mouth) {      // 口もにっこりに
        const [x, y] = this.mouth, d = this.tex.getContext('2d').getImageData(Math.round(x / IW * c.width) - 2, Math.round((y + 17 * s) / IH * c.height) - 2, 5, 5).data; let m = [0, 0, 0]; for (let k = 0; k < 100; k += 4) for (let n = 0; n < 3; n++) m[n] += d[k + n] / 25; m = m.map(Math.round).join();
        g.save(); g.translate(x, y); g.scale(26 * s, 13 * s); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgb(${m})`); q.addColorStop(.75, `rgb(${m})`); q.addColorStop(1, `rgba(${m},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, T); g.fill(); g.restore();
        g.save(); g.translate(x, y - 7 * s); const m2 = new Path2D(); m2.moveTo(-16 * s, 0); m2.quadraticCurveTo(0, 5 * s, 16 * s, 0); m2.quadraticCurveTo(14 * s, 19 * s, 0, 19 * s); m2.quadraticCurveTo(-14 * s, 19 * s, -16 * s, 0); m2.closePath(); g.fillStyle = '#b8443c'; g.fill(m2); g.save(); g.clip(m2); disc(g, 0, 21 * s, 11 * s, '#ff9c94'); g.restore(); g.strokeStyle = '#5a2f22'; g.lineWidth = 3.5 * s; g.lineJoin = 'round'; g.stroke(m2); g.restore();
      }
      return c;
    }
    drawBody(g) {
      const P = this.pos; for (let j = 0, i = 0; j <= GY; j++) for (let k = 0; k <= GX; k++, i++) { this.bendAt(k / GX * IW, j / GY * IH, this.W, i * 8); P[i * 2] = this._x + PAD.l; P[i * 2 + 1] = this._y + PAD.t; }
      const FW = SW * K, FH = SH * K; if (glc.width !== FW) { glc.width = FW; glc.height = FH; gl.enable(gl.SCISSOR_TEST); }
      const tf = g.getTransform(), z = cl(Math.hypot(tf.a, tf.b) * 1.25, .35, K), W = Math.round(SW * z), H = Math.round(SH * z);   // 小さく出すときは、小さく描いて軽くする
      gl.viewport(0, FH - H, W, H); gl.scissor(0, FH - H - 2, W + 2, H + 2); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(gl.getUniformLocation(prog, 'z'), 2 / SW, 2 / SH); gl.uniform1f(gl.getUniformLocation(prog, 'b'), PAD.t + this.base + 1.5);
      const q = this.q, shut = ((q.bl || 0) + (q.blL || 0) > SHUT ? 1 : 0) | ((q.bl || 0) + (q.blR || 0) > SHUT ? 2 : 0) | (q.sleep ? 4 : 0), tx = this.gts || (this.gts = []);
      if (!tx[shut]) { tx[shut] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx[shut]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.closed(shut)); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); }
      if (!this.ib) { this.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.idx, gl.STATIC_DRAW); }
      gl.bindTexture(gl.TEXTURE_2D, tx[shut]); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib); gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferData(gl.ARRAY_BUFFER, P, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, this.idx.length, gl.UNSIGNED_SHORT, 0);
      if (this.seam.length) {
        const S = this.seam, B = this.seamBuf, far = (a, b) => { const x = P[a * 2] - P[b * 2], y = P[a * 2 + 1] - P[b * 2 + 1]; return x * x + y * y > 130; }; let m = 0;
        for (let i = 0; i < S.length; i += 3) { const a = S[i], b = S[i + 1], c = S[i + 2]; if (far(a, b) || far(b, c) || far(a, c)) continue; B[m++] = a; B[m++] = b; B[m++] = c; }
        this.sb = this.sb || gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.sb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, B, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, m, gl.UNSIGNED_SHORT, 0);
      }
      g.drawImage(glc, 0, 0, W, H, -PAD.l, -PAD.t, SW, SH);
    }
  }
  function texture(im, cut, clip, er) {
    const c = document.createElement('canvas'); c.width = 720; c.height = 828; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.scale(720 / IW, 828 / IH);
    if (clip) { g.beginPath(); clip.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.clip(); } g.drawImage(im, 0, 0, IW, IH); if (cut) g.clearRect(...cut); if (er) g.clearRect(380, 0, 120, er); return c;
  }
  const cache = {};
  // key は 'saturn+:m' / 'saturn+:f' / 'saturn+'（2人の絵）
  function load(key, dir) {
    if (cache[key] && (!gl || !gl.isContextLost())) return cache[key]; if (gl && gl.isContextLost()) Object.keys(cache).forEach(c => delete cache[c]); const [k, sex] = key.split(':'), src = (dir || 'img/') + 'six-' + k.replace('+', 'p').replace('-', 'm') + (sex ? '-' + sex : '') + '.png';
    return cache[key] = new Promise((ok, ng) => { const im = new Image(); im.onerror = ng; im.onload = () => { if (!initGL()) return ng(new Error('WebGL')); let ps; if (sex) { const r = R1[k + sex]; ps = [new Person(r, 1, k + sex, texture(im, r.cut), false)]; } else { const d = R2[k], L = [], e = []; for (let i = 0; i < d.sp.length; i += 2) { L.push([d.sp[i] + .7, d.sp[i + 1]]); e.push([d.sp[i] - .7, d.sp[i + 1]]); } ps = [new Person(d.m, S2, k + 'm', texture(im, d.m.cut, [[0, 0], ...L, [0, IH]], d.er), true), new Person(d.f, S2, k + 'f', texture(im, d.f.cut, [[IW, 0], ...e, [IW, IH]], d.er), true)]; } ok({ key, people: ps, gl }); }; im.src = src; });
  }
  // g に描く。(x, y, w) は、もとの絵をおく左上と幅。sec は秒
  function draw(g, ch, sec, x, y, w) {
    const v = ((sec / LOOP) % 1 + 1) % 1; g.save(); g.translate(x, y); g.scale(w / IW, w / IW); ch.people.forEach(p => p.set(v));
    ch.people.forEach(p => { if (p.act.back) { g.save(); p.act.back(g, v, p); g.restore(); } }); ch.people.forEach(p => p.drawBody(g)); ch.people.forEach(p => { if (p.act.front) { g.save(); p.act.front(g, v, p); g.restore(); } }); g.restore();
  }
  const ready = ch => !!ch && ch.gl === gl && !gl.isContextLost();      // 描ける状態か（スマホで画面の部品が切れたときは false。もう一度 load する）
  window.SixUgoki = { ready, LOOP, IW, IH, PAD, SW, SH, ACT, load, draw };
})();
