// =============================================================
// 2027年の運勢：六星占術・五星三心占い・カバラ数秘術（個人年数）を1つの表で出す
//   「この人を画像で保存」とは別の項目で、この表だけの画像も保存できる（GIF はなし）。出る所は3つ：
//     ・「占う」の結果の下  ・保存した人の「詳細」のボタン  ・「2027年の運勢」のボタン（横にスライドで次の人）
//   文は、占いサイトの内容を短く言いかえたもの（本の文章はのせない）
//   直したら index.html の unsei-2027.js?v= を1つ上げる
// =============================================================
(function unsei2027() {
  const YEAR = 2027;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const click = () => { if (typeof playSound === 'function') { try { playSound('click'); } catch (e) {} } };

  // ---- 六星占術：運気の順番（12年・12か月で1周）----
  const CYCLE = ['種子', '緑生', '立花', '健弱', '達成', '乱気', '再会', '財成', '安定', '陰影', '停止', '減退'];
  const SATSU = { 健弱: '小殺界', 乱気: '中殺界', 陰影: '大殺界', 停止: '大殺界', 減退: '大殺界' };
  const M_GOOD = ['立花', '達成', '財成', '安定'];
  const STARS = ['土星人', '金星人', '火星人', '天王星人', '木星人', '水星人'];
  // 並び：[2027年の運気, 全体, 仕事, お金, 恋愛・縁, 健康]
  const SIX = {
    '土星人+': ['財成', '実りが手元に残りやすい年。入った分をどう残すかが大切', '成果が待遇に出やすい。実績は数字で伝える', '収入がふえやすいが出費もふえる。先に残す額を決める', '落ち着いた関係が育つ。結婚の話を進めるのにも向く', '睡眠と食事を見直す。気になる不調は早めにみてもらう'],
    '土星人-': ['再会', '昔の縁が戻りやすい年。止まっていた計画を見直す', '前の仲間や取引先から声がかかりやすい。条件はよく確かめる', '乱れた家計を立て直す。住まいの費用も見直す', '久しぶりの縁が深まりやすい。止まっていた話も動きやすい', '疲れが後から出やすい。予定は少しずつふやす'],
    '金星人+': ['陰影', '大殺界の入口。新しく始めるより、今あるものを整える年', '今の場所で信頼を積む。転職は急がない', '毎月の出費を見直す。大きな買い物やもうけ話は急がない', '小さなすれちがいがふえやすい。入籍や式は急がず準備を', 'わけのない疲れが出やすい。休む日を先に作る'],
    '金星人-': ['安定', '去年の実りを整えて守る年。大きな決めごとは今年のうちに', '任された仕事をていねいに。転職は今年のうちに方向を決める', '貯金を厚くする年。大きな買い物は予算の中で早めに決める', '関係はおだやか。結婚の話は今年のうちに進めるとよい', '心も体も落ち着く。後回しの健康診断を済ませる'],
    '火星人+': ['減退', '大殺界の最後の年。疲れやすいが、次の計画をねる時期', '仕事の量をへらし、順番を決める。新しい役目は来年に', '出費は引きしめる。大きな買い物は下調べだけにする', '気持ちが先に出やすい。大事な決めごとは来年からに', '寝る時間と食事の時間をそろえ、予定のない日を作る'],
    '火星人-': ['停止', '大殺界の真ん中。今あるものを手入れして、力をたくわえる年', '結果が出にくい分、こつこつ続けて学びに時間を回す', '借金や保証人は慎重に。大きな買い物は後回しに', '急に変えず信頼を育てる。結婚の日取りは大殺界の後に', '気持ちが張りつめやすい。休みと気分転換を大切に'],
    '天王星人+': ['緑生', '元気が戻る上り調子の年。去年始めたことを続けて基礎を固める', '手を広げすぎず、一つのことを育てる', '大きくはふえないが安定。積み立てを少しふやすとよい', '知り合って間もない人とは、会う回数を重ねると育つ', '動きすぎに注意。睡眠と食事を先に確保する'],
    '天王星人-': ['種子', '新しい12年の始まり。始めたいことを一つにしぼって小さく試す', '新しい担当や小さな企画に手をあげて、試しながら覚える', '学びや道具に使うのは先への準備。先に貯める仕組みも作る', '新しい出会いの縁がある。話していて楽な人を大切に', '大殺界の疲れが残ることも。休む日を先に決める'],
    '木星人+': ['健弱', '体や気力が落ちやすい小殺界。ペースを落として整える年', '一つずつ仕上げる。新しい役目は慎重に引き受ける', '体を休めるお金はおしまない。気晴らしの買い物は数日待つ', '無理に会わず、短い連絡で気持ちを伝える', '寝る時間と休む日を先に予定に入れる'],
    '木星人-': ['立花', '努力が花開き、評価されやすい年。引き受けすぎに注意', '実力が認められやすい。新しい役目は前向きに考える', '収入はのびやすいが交際費もふえる。ふえた分は先に貯金', '好意を向けられやすい。会う相手は自分で選ぶ', '楽しい予定で疲れがたまりやすい。予定のない日を作る'],
    '水星人+': ['乱気', '気持ちがゆれやすい中殺界。大きく動かず、今の仕事と縁を守る', '確かめ忘れや伝えちがいに注意。約束は文字に残す', '気分で買いやすい。ほしい物は数日おいて決める', '言葉のすれちがいがふえやすい。大事な話は落ち着いて', '考えこみやすい。頭を休める時間を作る'],
    '水星人-': ['達成', '温めた計画に区切りがつきやすい、とてもよい年。準備はしっかり', '積み上げた成果が認められる。準備があれば昇進や独立も追い風', '働きが収入に出やすい。思いがけない収入は一部を残す', '関係に区切りがつきやすい。結婚の日取りを決めるのに向く', '気力が戻る。予定をつめすぎず、休む日も決める']
  };
  // 公式サイトの2027年の順位（24の星の中）。R は霊合星人
  const RANK = {
    '水星人-': 1, '金星人-': 2, '土星人-': 3, '金星人-R': 4, '土星人-R': 5, '木星人-R': 6, '天王星人-R': 7, '水星人-R': 8,
    '木星人-': 9, '土星人+': 10, '天王星人-': 11, '土星人+R': 12, '天王星人+R': 13, '天王星人+': 14, '木星人+': 15, '火星人-R': 16,
    '木星人+R': 17, '水星人+': 18, '水星人+R': 19, '金星人+R': 20, '火星人+R': 21, '火星人+': 22, '金星人+': 23, '火星人-': 24
  };
  const PAIR = { 土星人: '天王星人', 天王星人: '土星人', 金星人: '木星人', 木星人: '金星人', 火星人: '水星人', 水星人: '火星人' };
  // 霊合星人になる生まれ年（子＝0）。＋の年。－はその次
  const REIGOU = { 土星人: 10, 金星人: 8, 火星人: 6, 天王星人: 4, 木星人: 2, 水星人: 0 };

  // ---- 五星三心占い ---- 並び：[2027年, 全体, 仕事, お金, 恋愛・縁, 健康, よいと書かれた月, 注意と書かれた月]
  const ZA = ['羅針盤座', 'インディアン座', '鳳凰座', '時計座', 'カメレオン座', 'イルカ座'];
  const FIVE = {
    金の羅針盤座: ['開運の年', '努力が実を結び、仕事や出会いで運が味方する年', '成果が出やすく、昇進や新しい仕事も期待できる', '収入アップに期待。見栄の出費には注意', '縁が広がり、交際や結婚へ進みやすい', '運動や美容を始めるのに向く。3月の不調に注意', [1,2,4,5,6,7,8,12], [3,5,9,10]],
    銀の羅針盤座: ['幸運の年', '長年の努力が報われ、評価や注目が集まりやすい年', '実力が認められる。好きなことが仕事につながることも', '上半期は貯める時期。7月と8月は思いがけない収入も', '身近な人との縁が進みやすい', '元気に過ごせる。4月と10〜11月は体調に注意', [1,2,3,5,6,7,8,9], [1,4,6,9,10,11,12]],
    金のインディアン座: ['乱気の年', '攻めるより守る年。今のままを大切にする', '思うように進みにくいが、苦労が成長につながる', 'ふやすより守る。急な出費にそなえて節約', '勢いで始めず、慎重に考える', '体調が変わりやすい。1月と7〜8月は検査と休みを', [2,4,5,10,11], [1,2,3,4,7,8,9,12]],
    銀のインディアン座: ['ブレーキの年', '上半期は攻めて、下半期は守りに切りかえる年', '上半期にのびやすい。4月はミスに注意', '上半期は収入がのびやすい。4月と8〜9月は出費に注意', '上半期は、気持ちに素直に動くと進みやすい', '上半期は元気。下半期は疲れや不調に注意', [1,3,5,6,7,12], [4,8,9,10]],
    金の鳳凰座: ['整理の年', 'いらない物や縁を手放し、必要なものを見きわめる年', '今の働き方に区切りがつき、転職を考えやすい', '毎月の出費を見直すよい時期。高い買い物は慎重に', '人間関係の整理が進み、次の出会いへ向かう', '夜ふかしをひかえ、早めに検査を', [3,7,8,9,10,12], [1,2,4,5,6,7,11]],
    銀の鳳凰座: ['裏運気の年', '試練と学びの多い年。弱点を見直して成長にそなえる', '結果が出にくく、環境の変化にとまどいやすい', '大きな買い物やローンはさけ、貯めておく', '勢いで進めず、慎重に見きわめる', '疲れが一気に出やすい。少しの変化でも早めに病院へ', [1,3,4,5,8,9,10,12], [1,2,6,7,8,12]],
    金の時計座: ['チャレンジの年', '思い切って動くほど流れに乗れる年', 'いそがしいが、新しい挑戦が成長になる。転職にもよい', '体験や学びに使うとよい。交際費といらない契約に注意', '出会いが多い。いそがしさで機会をのがさないように', '体力づくりによい。3〜4月は気分の落ちこみに注意', [1,2,6,7,8,10,12], [1,3,4,5,9,11]],
    銀の時計座: ['チャレンジの年', '新しい環境にふみ出すほど、人脈と視野が広がる年', '新しい仕事や部署で、やりがいを感じやすい', '使い方を見直すと運が上がる。毎月の出費をへらす', '出会いが多い。4〜6月は縁が切れやすいので注意', '体験を重ねられる年。寝不足と食事の乱れに注意', [1,2,7,8,9,11,12], [4,5,6,10]],
    金のカメレオン座: ['リフレッシュの年', 'しっかり働き、しっかり休む年。無理を重ねない', 'やることがふえる。帰る時間を決めて休みを取る', '体験に使うのはよい。大きな買い物は2028年まで待つ', '新しい出会いより、今ある縁を見直す', '体調をくずしやすい。変だと思ったら早めに治す', [2,3,4,6,8,10,11,12], [1,2,4,5,6,7,8,9,12]],
    銀のカメレオン座: ['健康管理の年', '迷いに区切りをつけ、覚悟を決めて動くと変わる年', '好きな仕事をきわめる努力を始めるのによい', '必要な買いかえや引っ越しに向く。むだづかいに注意', '結婚へ進みやすい縁がある。年上の人との出会いを大切に', '生活を見直し、運動や健康診断を始める', [1,2,3,4,6,7,9,10,11,12], [2,3,4,8,10]],
    金のイルカ座: ['準備の年', '仕事より楽しみを大事にすると、人脈と経験が広がる年', '力をぬいて、めりはりをつける。確かめ忘れに注意', '経験に使うとよい。ローンやお金の貸し借りはさける', '出会いがふえやすい。うわきには注意', '元気に過ごせる。うっかりのけがと飲みすぎに注意', [2,3,6,7,8,9,10], [1,4,5,7,11,12]],
    銀のイルカ座: ['解放の年', '注目を集める主役の年。楽しい流れに入る', '楽しく取り組めて、実力以上の結果が出やすい', 'イメージチェンジや買いかえによい。長い契約やローンはさける', 'とてもモテる時期の始まり。素直に楽しむ', 'とても元気。遊び疲れと夏かぜに注意', [1,2,3,4,5,7,8,9,10,11,12], [1,2,6,8,12]]
  };

  // ---- カバラ数秘術：個人年数（生まれ月＋生まれ日＋2027 を一桁に）----
  const KABY = {
    1: ['始まりの年', '新しい9年の始まり。やりたいことを形にする', '自分から新しい方向を決める。仲間と始めるとうまくいく', '始めたいことに使うお金を、先に分けておく', '自分から声をかける', '新しい習慣を始めるのによい'],
    2: ['協力と調和の年', '人との縁を育てる年。相手のペースを大切に', '一人で進めず、協力して進める', '大きなお金のことは、一人で決めず相談する', '急がず、相手に合わせてゆっくり深める', '気をつかいすぎて疲れないように'],
    3: ['表現と交流の年', '表現と楽しさが広がる年。人と会い、気持ちを外に出す', '話す・書く・作るなど、表に出す仕事がのびやすい', '楽しみに使いすぎないよう、記録をつける', '楽しい会話から縁が広がる', '楽しい予定をつめこみすぎない'],
    4: ['土台づくりの年', '仕事・お金・住まいの土台を固める年', '計画を立てて、こつこつ続ける', '家計を整え、長く続く貯め方を作る', '日ごろの約束を守り、信頼を積む', '生活のリズムを整える'],
    5: ['変化の年', '転機や新しい環境が来やすい年。勢いだけで決めない', '新しい経験に挑戦する。決める前によく調べる', '急な出費にそなえておく', '新しい場所で出会いがある', '変化で疲れやすい。休みも予定に入れる'],
    6: ['愛と家庭の年', '家族や身近な人との関係が深まる年', '人の世話や支える役目がふえる。引き受けすぎない', '家族や住まいに使うお金がふえやすい', '結婚や同居など、節目になりやすい', '自分のことを後回しにしない'],
    7: ['内面を深める年', '一人の時間や学びに向く年。後の飛躍にそなえる', '調べる、学ぶ、専門を深める', '学びに使うとよい。大きなお金はよく調べてから', '一人の時間も大切に、静かに向き合う', '心を休める静かな時間を作る'],
    8: ['実りの年', '努力が形になりやすい年。責任もふえる', '仕事が大きく動きやすい。信頼を大事に', 'お金の動きが大きくなりやすい。出入りをよく見る', 'いそがしくても、相手との時間を作る', '働きすぎに注意'],
    9: ['しめくくりの年', '9年のしめくくり。人間関係や習慣を整理し、感謝で終える', '今の仕事をまとめ、次の人に引きつぐ', 'いらない契約や物を手放す', '終わる縁もある。今ある縁に感謝を伝える', '合わない習慣をやめる']
  };

  // 生年月日 → 3つの占いの星・タイプ・数（「占う」と同じ計算）
  function calc(y, m, d) {
    const diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2000, 0, 1)) / 86400000);
    const sn = ((54 + diff) % 60 + 60) % 60 + 1;
    const g = Math.floor((sn - 1) / 10), plus = y % 2 === 0, star = STARS[g], key = star + (plus ? '+' : '-');
    const eto = (y - 4 + 1200) % 12;
    const reigou = eto === REIGOU[star] + (plus ? 0 : 1);
    let n = String(m) + String(d) + String(YEAR);
    while (n.length > 1) n = String([...n].reduce((a, c) => a + Number(c), 0));   // 個人年数は 1〜9
    return { star, key, plus, reigou, sub: PAIR[star] + (plus ? '+' : '-'), five: (plus ? '金の' : '銀の') + ZA[g], py: Number(n), kab: typeof kabCalc === 'function' ? kabCalc(y, m, d) : null, g };
  }
  // その星の、2027年1〜12月の運気（1月は、年の運気の6つ前から始まる）
  const months = key => { const s = CYCLE.indexOf(SIX[key][0]) + 6; return CYCLE.map((_, i) => CYCLE[(s + i) % 12]); };

  const COLOR = ['color-saturn', 'color-venus', 'color-mars', 'color-uranus', 'color-jupiter', 'color-mercury'];
  const pm = k => k.replace('+', '(＋)').replace('-', '(－)');
  const yearName = n => n + (SATSU[n] ? '<small>（' + SATSU[n] + '）</small>' : '');

  // 表と画像の両方で使う中身
  function info(y, m, d) {
    const r = calc(y, m, d), s = SIX[r.key], f = FIVE[r.five], k = KABY[r.py];
    const ki = r.kab && typeof kabInfo === 'function' ? kabInfo(r.kab) : { name: '' };
    const rank = RANK[r.key + (r.reigou ? 'R' : '')];
    const mo = months(r.key), num = [1,2,3,4,5,6,7,8,9,10,11,12];
    const sixG = num.filter(i => M_GOOD.includes(mo[i - 1])), sixB = num.filter(i => SATSU[mo[i - 1]]);
    // よい・注意の両方が書かれた月は、どちらにも入れない
    const fiveG = f[6].filter(i => !f[7].includes(i)), fiveB = f[7].filter(i => !f[6].includes(i));
    return { r, s, f, k, ki, rank, mo, good: monthList(sixG.filter(i => fiveG.includes(i))), bad: monthList(sixB.filter(i => fiveB.includes(i))) };
  }
  const monthList = a => a.length ? a.map(i => i + '月').join('・') : 'なし';
  const FOOT = '※占いサイト（六星占術の公式ランキング・ウラシル・ゲッターズ飯田の占い・数秘術の解説）の内容をもとに、短くまとめたものです。楽しみながら参考にしてください。';

  // 表（HTML）
  function table(y, m, d, name) {
    const { r, s, f, k, ki, rank, mo, good, bad } = info(y, m, d);
    const row = (t, i) => '<tr><th>' + t + '</th><td>' + s[i] + '</td><td>' + f[i] + '</td><td>' + k[i] + '</td></tr>';
    return '<div class="u27">' +
      '<div class="u27-t">🌅 ' + YEAR + '年の運勢</div>' +
      (name ? '<div class="u27-n">' + esc(name) + '</div>' : '') +
      '<table><thead><tr><th></th><th class="a">六星占術</th><th class="b">五星三心</th><th class="c">カバラ</th></tr></thead><tbody>' +
      '<tr class="u27-s"><th>星・数</th><td><b class="' + COLOR[r.g] + '">' + pm(r.key) + '</b>' + (r.reigou ? '<br><small>霊合星人（裏 ' + pm(r.sub) + '）</small>' : '') + '</td>' +
        '<td><b class="' + (r.plus ? 'u27-gold' : 'u27-silver') + '">' + r.five + '</b></td>' +
        '<td><b class="u27-kab">鍵の数 ' + r.kab + '</b><br><small>' + ki.name + '</small></td></tr>' +
      '<tr class="u27-y"><th>' + YEAR + '年</th><td><b>' + yearName(s[0]) + '</b>' + (r.reigou ? '<br><small>裏は ' + yearName(SIX[r.sub][0]) + '</small>' : '') + '<br><small>公式 24の星の中の' + rank + '位</small></td>' +
        '<td><b>' + f[0] + '</b></td><td><b>' + k[0] + '</b><br><small>個人年数 ' + r.py + '</small></td></tr>' +
      row('全体', 1) + row('仕事', 2) + row('お金', 3) + row('恋愛<br>・縁', 4) + row('健康', 5) +
      '</tbody></table>' +
      '<div class="u27-m"><div class="u27-mt">📅 月の見方（六星と五星三心が重なる月）</div>' +
        '<div><span class="g">よい月</span>' + good + '</div>' +
        '<div><span class="w">注意の月</span>' + bad + '</div>' +
        '<details><summary>六星占術の1〜12月の運気</summary><div class="u27-ms">' +
          mo.map((n, i) => '<span class="' + (SATSU[n] ? 'w' : M_GOOD.includes(n) ? 'g' : '') + '">' + (i + 1) + '月 ' + n + '</span>').join('') + '</div></details></div>' +
      '<div class="u27-f">' + FOOT + '</div></div>';
  }

  // 'YYYY/M/D' から表を作る
  window.unsei27Html = (date, name) => { const [y, m, d] = String(date).split('/').map(Number); return y && m && d ? table(y, m, d, name) : ''; };

  // ---- 画像で保存（動かない画像だけ。GIF はなし） ----
  const COL = ['#8e6e46', '#a07d10', '#e63946', '#7c3aed', '#2ca02c', '#005bb5'];
  function picture(date, name) {
    const [y, m, d] = date.split('/').map(Number), { r, s, f, k, ki, rank, mo, good, bad } = info(y, m, d);
    const W = 1080, P = 40, HW = 110, CW = (W - P * 2 - HW) / 3, cv = document.createElement('canvas'), g = cv.getContext('2d');
    const font = (size, bold) => { g.font = (bold ? 'bold ' : '') + size + 'px "Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif'; };
    // 文を幅に合わせて折る（、。・）などを行の頭に置かない）
    const wrap = (t, w) => {
      const out = []; let l = '';
      for (const ch of t) { if (l && g.measureText(l + ch).width > w && !'、。・）」ーゃゅょっ'.includes(ch)) { out.push(l); l = ch; } else l += ch; }
      if (l) out.push(l); return out;
    };
    // セル＝行の並び。行は [文, 大きさ, 太字, 色]
    const lines = (parts, w) => parts.flatMap(([t, size, bold, color]) => { font(size, bold); return wrap(t, w - 28).map(x => [x, size, bold, color]); });
    const height = ls => ls.reduce((a, l) => a + l[1] * 1.5, 0);
    const yn = n => n + (SATSU[n] ? '（' + SATSU[n] + '）' : '');
    const T = '#2d2a26', S = '#666666';
    const rows = [
      { h: ['星・数'], mid: true, c: [
        [[pm(r.key), 32, true, COL[r.g]]].concat(r.reigou ? [['霊合星人', 23, true, '#8b3fc0'], ['裏 ' + pm(r.sub), 22, false, S]] : []),
        [[r.five, 28, true, r.plus ? '#946800' : '#5b6786']],
        [['鍵の数 ' + r.kab, 32, true, '#7b2fbf'], [ki.name, 22, false, S]]] },
      { h: [String(YEAR), '年'], mid: true, bg: '#fff8ec', c: [
        [[yn(s[0]), 34, true, T]].concat(r.reigou ? [['裏は ' + yn(SIX[r.sub][0]), 22, false, S]] : [], [['公式 24の星の中の' + rank + '位', 22, false, S]]),
        [[f[0], 34, true, T]], [[k[0], 32, true, T], ['個人年数 ' + r.py, 22, false, S]]] }
    ].concat([['全体'], ['仕事'], ['お金'], ['恋愛', '・縁'], ['健康']].map((h, i) => ({ h, c: [s, f, k].map(a => [[a[i + 1], 27, false, T]]) })));
    rows.forEach(o => { o.ls = o.c.map(p => lines(p, CW)); o.H = Math.max(...o.ls.map(height), o.h.length * 40) + 34; });
    font(20); const foot = wrap(FOOT, W - P * 2);
    const top = name ? 176 : 126, tableH = 62 + rows.reduce((a, o) => a + o.H, 0), monthY = top + tableH + 28, monthH = 420, H = monthY + monthH + 24 + foot.length * 30 + 40;
    cv.width = W; cv.height = H;
    g.fillStyle = '#fffdf8'; g.fillRect(0, 0, W, H); g.fillStyle = '#b4531a'; g.fillRect(0, 0, W, 14);
    g.textBaseline = 'middle'; g.textAlign = 'center';
    const text = (t, x, yy, size, bold, color) => { font(size, bold); g.fillStyle = color; g.fillText(t, x, yy); };
    text('🌅 ' + YEAR + '年の運勢', W / 2, 74, 50, true, '#b4531a');
    if (name) { font(38, true); let t = name; while (g.measureText(t).width > W - P * 2 && t.length > 1) t = t.slice(0, -1); text(t === name ? t : t.slice(0, -1) + '…', W / 2, 138, 38, true, T); }
    // 表
    let yy = top; const X = i => P + HW + CW * i;
    const cell = (x, y0, w, h, bg) => { g.fillStyle = bg; g.fillRect(x, y0, w, h); g.strokeStyle = '#e3d6c2'; g.lineWidth = 2; g.strokeRect(x, y0, w, h); };
    cell(P, yy, HW, 62, '#fbf4e8');
    [['六星占術', '#7a5f3d'], ['五星三心占い', '#4a2d7a'], ['カバラ数秘術', '#7b2fbf']].forEach(([t, c], i) => { cell(X(i), yy, CW, 62, c); text(t, X(i) + CW / 2, yy + 32, 29, true, '#ffffff'); });
    yy += 62;
    rows.forEach(o => {
      cell(P, yy, HW, o.H, '#fbf4e8');
      o.h.forEach((t, i) => text(t, P + HW / 2, yy + o.H / 2 + (i - (o.h.length - 1) / 2) * 38, 28, true, '#7a5a33'));
      o.ls.forEach((ls, i) => {
        cell(X(i), yy, CW, o.H, o.bg || '#ffffff'); g.textAlign = o.mid ? 'center' : 'left';
        let ty = yy + (o.mid ? (o.H - height(ls)) / 2 : 17);
        ls.forEach(([t, size, bold, color]) => { text(t, o.mid ? X(i) + CW / 2 : X(i) + 14, ty + size * .75, size, bold, color); ty += size * 1.5; });
        g.textAlign = 'center';
      });
      yy += o.H;
    });
    // 月の見方
    const chip = (x, y0, w, h, bg) => { g.fillStyle = bg; g.beginPath(); if (g.roundRect) g.roundRect(x, y0, w, h, 12); else g.rect(x, y0, w, h); g.fill(); };
    chip(P, monthY, W - P * 2, monthH, '#f6f0e4'); g.textAlign = 'left';
    text('📅 月の見方（六星と五星三心が重なる月）', P + 24, monthY + 40, 30, true, '#5b4a33');
    [['よい月', good, '#dff0e7', '#1f6b4a'], ['注意の月', bad, '#fbdfdd', '#a83232']].forEach(([t, v, bg, c], i) => {
      const y0 = monthY + 74 + i * 58; chip(P + 24, y0, 150, 46, bg); g.textAlign = 'center'; text(t, P + 99, y0 + 24, 27, true, c); g.textAlign = 'left'; text(v, P + 194, y0 + 24, 29, false, T);
    });
    text('六星占術の1〜12月の運気', P + 24, monthY + 218, 25, true, '#6b645c');
    mo.forEach((n, i) => {
      const w = (W - P * 2 - 48 - 30) / 4, x = P + 24 + (i % 4) * (w + 10), y0 = monthY + 244 + Math.floor(i / 4) * 54, b = SATSU[n], q = M_GOOD.includes(n);
      chip(x, y0, w, 46, b ? '#fbdfdd' : q ? '#dff0e7' : '#ffffff'); g.textAlign = 'center'; text((i + 1) + '月 ' + n, x + w / 2, y0 + 24, 26, !!(b || q), b ? '#a83232' : q ? '#1f6b4a' : T);
    });
    g.textAlign = 'left'; foot.forEach((t, i) => text(t, P, monthY + monthH + 38 + i * 30, 20, false, '#777777'));
    return cv;
  }
  window.unsei27Picture = picture;
  let shown = null;   // 今出ている人 { date, name }
  async function savePicture() {
    if (!shown) return;
    const name = ((shown.name || '占い') + '_' + YEAR + '年の運勢').replace(/[\/:*?"<>|\s]/g, '') + '.png';
    try { await document.fonts.ready; } catch (e) {}
    const blob = await new Promise(ok => picture(shown.date, shown.name).toBlob(ok, 'image/png'));
    if (!blob) { alert('画像を作れませんでした。もう一度ためしてください。'); return; }
    const file = new File([blob], name, { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {   // スマホ：共有の画面から「画像を保存」
      try { await navigator.share({ files: [file] }); showSaved(); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); showSaved();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  $('u27_save').addEventListener('click', async () => { const b = $('u27_save'); if (b.disabled) return; b.disabled = true; try { await savePicture(); } finally { b.disabled = false; } });

  // ---- 「2027年の運勢」の画面 ----
  //   左にスライド → 次の人、右にスライド → 前の人（‹ › のボタンと、キーボードの ← → でも同じ）
  //   順番は、保存した履歴の一覧で今見えている順。チェックした人から開いたら、チェックした人だけで動く
  const hist = () => { try { return JSON.parse(localStorage.getItem('rokuseiHistory') || '[]'); } catch (e) { return []; } };
  const box = $('u27Modal').querySelector('.modal-content'), out = $('u27_out');
  let idx = -1;      // 今見ている人（保存した履歴の番号）。-1 は、まだ保存していない人
  let list = [];     // スライドで動く順番
  let busy = false;
  const key = p => p.name + '|' + p.date;
  function order(at) {
    const raw = hist(), all = getSortedHistory(raw).filter(p => p.date);
    if (at >= 0 && raw[at] && imgSelect.has(key(raw[at]))) return all.filter(p => imgSelect.has(key(p))).map(p => p._origIdx);
    const seen = all.filter(isVisibleInFilter).map(p => p._origIdx);
    return at < 0 || seen.includes(at) ? seen : all.map(p => p._origIdx);
  }
  const near = step => { const j = list.indexOf(idx) + step; return j >= 0 && j < list.length ? list[j] : null; };   // 保存していない人の次は、いちばん上の人
  function bar() {
    const i = list.indexOf(idx);
    $('u27_pos').textContent = i >= 0 ? (i + 1) + ' / ' + list.length + '人' : '';
    $('u27_prev').disabled = near(-1) === null; $('u27_next').disabled = near(1) === null;
    $('u27_tip').textContent = list.length > (i >= 0 ? 1 : 0) ? '横にスライドすると、' + (i >= 0 && imgSelect.has(key(hist()[idx])) ? 'チェックした人の中で、' : '') + '次の人の運勢が見られます' : '';
  }
  function put(date, name) { shown = date ? { date, name } : null; if (date) out.innerHTML = window.unsei27Html(date, name); $('u27_save').style.display = date ? '' : 'none'; }
  function showAt(i) { const p = hist()[i]; if (!p) return; idx = i; put(p.date, p.name); bar(); }
  function open() {
    busy = false; out.style.transition = 'none'; out.style.transform = ''; out.style.opacity = '';
    $('u27Modal').style.display = 'flex'; box.scrollTop = 0;
  }
  window.openUnsei27At = i => { if (!hist()[i]) return; click(); list = order(i); showAt(i); open(); };
  // ボタンから開く：今占っている人がいればその人、いなければ一覧のいちばん上の人から
  window.openUnsei27 = function () {
    const cur = currentResultData && $('result').style.display === 'block' ? currentResultData : null;
    if (cur) {
      const at = cur.name ? hist().findIndex(p => key(p) === key(cur)) : -1;
      if (at >= 0) { window.openUnsei27At(at); return; }
      click(); idx = -1; list = order(-1);
      put(cur.date, $('personName').value.trim()); bar(); open(); return;
    }
    const o = order(-1);
    if (o.length) {   // チェックした人がいれば、その中のいちばん上から
      const h = hist(), first = o.find(i => imgSelect.has(key(h[i])));
      window.openUnsei27At(first === undefined ? o[0] : first); return;
    }
    click(); idx = -1; list = []; put(null);
    out.innerHTML = '<div class="u27-none">' + (hist().length ? '今の条件に合う人がいません。<br>一覧のしぼりこみをもどしてください。' : 'まだ保存した人がいません。<br>生年月日を入れて「占う」を押すと、2027年の運勢が出ます。') + '</div>';
    bar(); open();
  };
  window.closeUnsei27 = () => { $('u27Modal').style.display = 'none'; };

  // となりの人へ。今の表が横へ出て、次の表が反対から入る
  const back = () => { out.style.transition = 'transform .18s ease, opacity .18s ease'; out.style.transform = ''; out.style.opacity = ''; };
  function go(step) {
    if (busy) return;
    const to = near(step); if (to === null) { back(); return; }
    busy = true; click();
    out.style.transition = 'transform .13s ease-in, opacity .13s ease-in';
    out.style.transform = 'translateX(' + (-step * 60) + '%)'; out.style.opacity = '0';
    setTimeout(() => {
      showAt(to); box.scrollTop = 0;
      out.style.transition = 'none'; out.style.transform = 'translateX(' + step * 40 + '%)'; void out.offsetWidth;
      back(); busy = false;
    }, 135);
  }
  $('u27_prev').addEventListener('click', () => go(-1));
  $('u27_next').addEventListener('click', () => go(1));
  addEventListener('keydown', e => {
    if ($('u27Modal').style.display !== 'flex') return;
    if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'Escape') window.closeUnsei27();
  });
  let x0 = null, y0 = 0, t0 = 0, dir = '';
  box.addEventListener('touchstart', e => {
    if (busy || e.touches.length !== 1) { if (x0 !== null) back(); x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); dir = '';
  }, { passive: true });
  box.addEventListener('touchmove', e => {
    if (x0 === null) return;
    const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (!dir) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; dir = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y'; }   // 最初に動いた向きで決める
    if (dir !== 'x') return;
    if (e.cancelable) e.preventDefault();
    out.style.transition = 'none';
    out.style.transform = 'translateX(' + (near(dx < 0 ? 1 : -1) === null ? dx * .2 : dx) + 'px)';   // 端の人は、少しだけ動く
  }, { passive: false });
  const end = e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (dir !== 'x') return;
    if (e.type === 'touchend' && (Math.abs(dx) > 50 || (Math.abs(dx) > 20 && Date.now() - t0 < 300))) go(dx < 0 ? 1 : -1); else back();
  };
  box.addEventListener('touchend', end); box.addEventListener('touchcancel', end);
})();
