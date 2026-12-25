/* PAR321（舊約概論版）：「本課經文」下面附上另一種譯本的同一節（29 種語言，資料讀同網域互動聖經 /bible/bible.<語言>.<分卷>.json）。
   設定存 localStorage par321（與其他 321 App 共用）。並讀文字放在 .par-tx，不是 .sent，朗讀、畫線、小智都不會碰到。 */
(function () {
  if (window.PAR321) return;
  var BK = { '創': ['Genesis', 'law'], '出': ['Exodus', 'law'], '利': ['Leviticus', 'law'], '民': ['Numbers', 'law'], '申': ['Deuteronomy', 'law'], '書': ['Joshua', 'hist'], '士': ['Judges', 'hist'], '得': ['Ruth', 'hist'], '撒上': ['1Samuel', 'hist'], '撒下': ['2Samuel', 'hist'], '王上': ['1Kings', 'hist'], '王下': ['2Kings', 'hist'], '代上': ['1Chronicles', 'hist'], '代下': ['2Chronicles', 'hist'], '拉': ['Ezra', 'hist'], '尼': ['Nehemiah', 'hist'], '斯': ['Esther', 'hist'], '伯': ['Job', 'poet'], '詩': ['Psalms', 'poet'], '箴': ['Proverbs', 'poet'], '傳': ['Ecclesiastes', 'poet'], '歌': ['SongofSolomon', 'poet'], '賽': ['Isaiah', 'proph'], '耶': ['Jeremiah', 'proph'], '哀': ['Lamentations', 'proph'], '結': ['Ezekiel', 'proph'], '但': ['Daniel', 'proph'], '何': ['Hosea', 'proph'], '珥': ['Joel', 'proph'], '摩': ['Amos', 'proph'], '俄': ['Obadiah', 'proph'], '拿': ['Jonah', 'proph'], '彌': ['Micah', 'proph'], '鴻': ['Nahum', 'proph'], '哈': ['Habakkuk', 'proph'], '番': ['Zephaniah', 'proph'], '該': ['Haggai', 'proph'], '亞': ['Zechariah', 'proph'], '瑪': ['Malachi', 'proph'],
    '太': ['Matthew', 'nt'], '可': ['Mark', 'nt'], '路': ['Luke', 'nt'], '約': ['John', 'nt'], '徒': ['Acts', 'nt'], '羅': ['Romans', 'nt'], '林前': ['1Corinthians', 'nt'], '林後': ['2Corinthians', 'nt'], '加': ['Galatians', 'nt'], '弗': ['Ephesians', 'nt'], '腓': ['Philippians', 'nt'], '西': ['Colossians', 'nt'], '帖前': ['1Thessalonians', 'nt'], '帖後': ['2Thessalonians', 'nt'], '提前': ['1Timothy', 'nt'], '提後': ['2Timothy', 'nt'], '多': ['Titus', 'nt'], '門': ['Philemon', 'nt'], '來': ['Hebrews', 'nt'], '雅': ['James', 'nt'], '彼前': ['1Peter', 'nt'], '彼後': ['2Peter', 'nt'], '約一': ['1John', 'nt'], '啟': ['Revelation', 'nt'] };
  var SC = '创出利民申书士得撒上撒下王上王下代上代下拉尼斯伯诗箴传歌赛耶哀结但何珥摩俄拿弥鸿哈番该亚玛太可路约徒罗林前林后加弗腓西帖前帖后提前提后多门来雅彼前彼后启';
  var LANGS = [['zh', '繁體中文 和合本'], ['zs', '简体中文 和合本'], ['en', 'English (WEB)'], ['ko', '한국어'], ['ja', '日本語'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Malaysia'], ['tl', 'Filipino'], ['ceb', 'Cebuano'], ['my', 'မြန်မာ'], ['vi', 'Tiếng Việt'], ['th', 'ภาษาไทย'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['ru', 'Русский'], ['uk', 'Українська'], ['el', 'Ελληνικά'], ['he', 'עברית'], ['ar', 'العربية'], ['fa', 'فارسی'], ['hi', 'हिन्दी'], ['bn', 'বাংলা'], ['ne', 'नेपाली'], ['ta', 'தமிழ்'], ['sw', 'Kiswahili'], ['am', 'አማርኛ']];
  var FILE = { ms: 'id' }, RTL = { ar: 1, he: 1, fa: 1 }, CJK = { zh: 1, zs: 1, ja: 1 };
  var ZS = (document.documentElement.getAttribute('lang') || '').toLowerCase() === 'zh-hans';
  var HL = (document.documentElement.getAttribute('lang') || '').toLowerCase().slice(0, 2), JK = HL === 'ja' || HL === 'ko';
  var LT = (document.documentElement.getAttribute('lang') || '').toLowerCase().slice(0, 3) === 'ceb' ? 'ceb' : (HL === 'id' ? 'id' : ''); /* id / ceb：拉丁文字，書名走 BREF.NAME */
  if (LT) { HL = LT; JK = true; }
  var MAIN = ZS ? 'zs' : (JK ? HL : 'zh');
  var SHARD = { Genesis: 'law', Exodus: 'law', Leviticus: 'law', Numbers: 'law', Deuteronomy: 'law', Joshua: 'hist', Judges: 'hist', Ruth: 'hist', '1Samuel': 'hist', '2Samuel': 'hist', '1Kings': 'hist', '2Kings': 'hist', '1Chronicles': 'hist', '2Chronicles': 'hist', Ezra: 'hist', Nehemiah: 'hist', Esther: 'hist', Job: 'poet', Psalms: 'poet', Proverbs: 'poet', Ecclesiastes: 'poet', SongofSolomon: 'poet', Isaiah: 'proph', Jeremiah: 'proph', Lamentations: 'proph', Ezekiel: 'proph', Daniel: 'proph', Hosea: 'proph', Joel: 'proph', Amos: 'proph', Obadiah: 'proph', Jonah: 'proph', Micah: 'proph', Nahum: 'proph', Habakkuk: 'proph', Zephaniah: 'proph', Haggai: 'proph', Zechariah: 'proph', Malachi: 'proph' };
  var JKSTR = {
    ja: { btn: '並行読み', off: 'オフ', pick: '並行読みの訳を選ぶ', none: '並行読みなし', hint: 'この課の聖句の下に、別の訳の同じ節を表示します。読み比べにお使いください。', loading: '並行読みの訳を読み込み中…', fail: '並行読みの訳を読み込めませんでした。ネットワークをご確認ください', miss: '（この訳にはこの節がありません）', sep: '：' },
    ko: { btn: '병행 읽기', off: '끄기', pick: '병행 읽기 번역 선택', none: '병행 읽기 안 함', hint: '이 과의 본문 아래에 다른 번역본의 같은 구절을 보여 줍니다. 비교하며 읽을 때 사용하세요.', loading: '병행 읽기 번역을 불러오는 중…', fail: '병행 읽기 번역을 불러오지 못했습니다. 네트워크를 확인해 주세요', miss: '(이 번역에는 이 구절이 없습니다)', sep: ': ' }
  };
  JKSTR.id = { btn: 'Baca paralel', off: 'Mati', pick: 'Pilih versi untuk bacaan paralel', none: 'Tanpa bacaan paralel', hint: 'Di bawah ayat kunci pelajaran ini ditampilkan ayat yang sama dari versi lain, untuk dibaca berdampingan.', loading: 'Memuat versi paralel…', fail: 'Gagal memuat versi paralel. Periksa jaringan Anda', miss: '(Versi ini tidak memuat ayat ini)', sep: ': ' };
  JKSTR.ceb = { btn: 'Paralelong pagbasa', off: 'Naka-off', pick: 'Pilia ang bersyon alang sa paralelong pagbasa', none: 'Walay paralelong pagbasa', hint: 'Sa ubos sa yawing bersikulo niini nga leksyon, ipakita ang samang bersikulo gikan sa lain nga bersyon aron makatandi.', loading: 'Gikarga ang paralelong bersyon…', fail: 'Wala ma-load ang paralelong bersyon. Susiha ang imong network', miss: '(Wala kini nga bersikulo niini nga bersyon)', sep: ': ' };
  var JKLAB = {
    ja: { zh: '中国語（繁体字）和合訳', zs: '中国語（簡体字）和合訳' },
    ko: { zh: '중국어(번체) 화합역', zs: '중국어(간체) 화합역', ja: '일본어' },
    id: { zh: 'Mandarin (tradisional) Chinese Union Version', zs: 'Mandarin (sederhana) Chinese Union Version', ja: 'Jepang' },
    ceb: { zh: 'Mandarin (tradisyonal) Chinese Union Version', zs: 'Mandarin (gisimple) Chinese Union Version', ja: 'Hapon' }
  };
  var STR = JK ? JKSTR[HL] : ZS ? { btn: '并读', off: '关', pick: '选择并读译本', none: '不并读', hint: '本课经文下面会附上另一种译本，方便对照阅读。', loading: '并读译本载入中…', fail: '并读译本载入失败，请检查网络', miss: '（此译本没有这一节）' }
    : { btn: '並讀', off: '關', pick: '選擇並讀譯本', none: '不並讀', hint: '本課經文下面會附上另一種譯本，方便對照閱讀。', loading: '並讀譯本載入中…', fail: '並讀譯本載入失敗，請檢查網路', miss: '（此譯本沒有這一節）' };
  var CACHE = {}, WAIT = {};
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function getPar() { var p = ''; try { p = localStorage.getItem('par321') || ''; } catch (e) { } return (p === MAIN || (LT && (FILE[p] || p) === MAIN)) ? '' : p; }
  function setPar(p) { try { localStorage.setItem('par321', p); } catch (e) { } }
  function name(p) { if (JK && JKLAB[HL][p]) return JKLAB[HL][p]; for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === p) return LANGS[i][1]; return p; }
  function toTrad(a) { if (!ZS) return a; var out = ''; for (var i = 0; i < a.length; i++) { var k = SC.indexOf(a.charAt(i)); out += a.charAt(i); } return a; }
  function parse(verse) {
    var m = String(verse).match(/^(.+?)(\d+):(\d+)(?:[-–](\d+))?$/); if (!m) return null;
    var ab = m[1].replace(/\s/g, ''), b = BK[ab];
    if (JK) { var nm = window.BREF && window.BREF.NAME, nb = nm && (LT ? (nm[m[1].replace(/^\s+|[\s.]+$/g, '')] || nm[ab] || nm[ab.replace(/\.$/, '')]) : nm[ab]); b = nb ? [nb[0], SHARD[nb[0]] || 'nt'] : null; }
    if (!b && ZS) { var tr = { '书': '書', '诗': '詩', '约': '約', '结': '結', '弥': '彌', '鸿': '鴻', '该': '該', '亚': '亞', '玛': '瑪', '传': '傳', '赛': '賽', '耶': '耶', '哀': '哀', '申': '申', '创': '創', '撒': '撒', '代': '代', '来': '來', '启': '啟', '提后': '提後', '林后': '林後', '帖后': '帖後', '彼后': '彼後', '罗': '羅', '腓': '腓', '门': '門', '伯': '伯' }, t = ''; for (var i = 0; i < ab.length; i++) t += tr[ab.charAt(i)] || tr[ab.slice(i, i + 2)] || ab.charAt(i); b = BK[t]; }
    if (!b) return null; var c = +m[2], v1 = +m[3], v2 = m[4] ? +m[4] : v1; return { book: b[0], shard: b[1], ch: c, v1: v1, v2: v2 };
  }
  function load(p, shard, cb) {
    var f = FILE[p] || p, key = f + '|' + shard; if (CACHE[key]) return cb(CACHE[key]);
    if (WAIT[key]) { WAIT[key].push(cb); return; } WAIT[key] = [cb];
    fetch((window.PAR321_BASE || '/bible/') + 'bible.' + f + '.' + shard + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { CACHE[key] = j; var l = WAIT[key]; delete WAIT[key]; l.forEach(function (fn) { fn(j); }); })
      .catch(function () { var l = WAIT[key]; delete WAIT[key]; l.forEach(function (fn) { fn(null); }); });
  }
  function verses(data, ref, p) {
    var b = data && data[ref.book]; if (!b) return null; var chap = Array.isArray(b) ? b[ref.ch - 1] : b[ref.ch]; if (!chap) return null;
    var out = {}, cur = 0, j = CJK[p] ? '' : ' ';
    chap.forEach(function (par) { if (!Array.isArray(par)) return; for (var i = 1; i < par.length; i += 2) { var n = par[i], t = par[i + 1]; if (typeof n === 'number' && n > 0) cur = n; if (!cur || typeof t !== 'string') continue; t = t.replace(/\s*\[[^\]]{24,}\]/g, ''); out[cur] = out[cur] ? out[cur] + j + t : t; } });
    return out;
  }
  function verseCard() { var hs = document.querySelectorAll('#lesson .card.sec .sh'); for (var i = 0; i < hs.length; i++) if (/本課經文|本课经文|この課の聖句|핵심 본문|Ayat kunci|Yawing bersikulo/.test(hs[i].textContent)) return hs[i].parentNode; return null; }
  var CUR = null;
  function paint() {
    var card = verseCard(), l = CUR; if (!card || !l) return;
    var old = card.querySelectorAll('.par-bar,.par-tx,.par-st'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var ref = parse(l.verse); if (!ref) return; var p = getPar();
    var bar = document.createElement('div'); bar.className = 'par-bar';
    bar.innerHTML = '<button class="btn sm' + (p ? ' on' : '') + '" onclick="PAR321.open()">🌐 ' + STR.btn + (STR.sep || '：') + esc(p ? name(p) : STR.off) + ' ▾</button>';
    card.appendChild(bar); if (!p) return;
    var st = document.createElement('div'); st.className = 'par-st'; st.textContent = STR.loading; card.appendChild(st);
    load(p, ref.shard, function (data) {
      if (CUR !== l || getPar() !== p) return; var vv = verses(data, ref, p);
      if (!vv) { st.textContent = STR.fail; return; } if (st.parentNode) st.parentNode.removeChild(st);
      for (var v = ref.v1; v <= ref.v2; v++) {
        var t = vv[v], d = document.createElement('div'); d.className = 'par-tx' + (t ? '' : ' miss'); d.setAttribute('lang', FILE[p] || p); if (RTL[p]) d.setAttribute('dir', 'rtl');
        d.textContent = (ref.v2 > ref.v1 ? v + ' ' : '') + (t || STR.miss); card.appendChild(d);
      }
    });
  }
  function open() {
    var p = getPar(), h = '<div class="sheet-title">' + STR.pick + '</div><div class="hl-tip">' + STR.hint + '</div><div class="audgrid">';
    h += '<button class="chip' + (!p ? ' on' : '') + '" data-par="">' + STR.none + '</button>';
    LANGS.forEach(function (x) { if (x[0] === MAIN || (LT && (FILE[x[0]] || x[0]) === MAIN)) return; h += '<button class="chip' + (p === x[0] ? ' on' : '') + '" data-par="' + x[0] + '">' + esc(name(x[0])) + '</button>'; });
    h += '</div>'; var m = window.openHSheet(h);
    m.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-par]'); if (b) { setPar(b.getAttribute('data-par') || MAIN); window.closeHSheet(); paint(); } else if (e.target === m) window.closeHSheet(); };
  }
  window.PAR321 = { open: open, after: function (l) { CUR = l; paint(); }, parse: parse, getPar: getPar };
})();
