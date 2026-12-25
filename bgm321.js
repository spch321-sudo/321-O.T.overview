/* 晨讀321 · 朗讀背景音樂（bgm321.js）
   朗讀課文時自動同時播放「朗讀背景音樂系列」：朗讀暫停／停止，音樂跟著暫停／停止；
   再開始時從上次停止的曲子與位置接著播。預設：開啟、順序播放、音量 26%。
   iPhone 的網頁不能調 <audio>.volume，所以 iPhone 改走 Web Audio 增益節點（在按下朗讀的那一下建立，與讀經音樂 App 相同）。 */
(function(){
"use strict";
var SC=false,EN=false,JA=false,KO=false,ID=false,CEB=false;
var EMAP={"單曲循環":"Repeat one","朗讀背景音樂":"Reading Background Music","朗讀課文時自動同時播放；暫停或停止朗讀，音樂也跟著停，再開始時接著上次的地方播放。":"Plays while the text is read aloud. Pause or stop reading and the music stops too; it resumes where it left off.","順序播放":"In order","🎵 朗讀時播放":"🎵 Play while reading","🔇 不播放":"🔇 Off"};
function lg(){ var l=(document.documentElement.lang||"").toLowerCase(); SC=(l==="zh-hans"||l==="zh-cn"||l==="zh-sg"); EN=/^en/.test(l); JA=/^ja/.test(l); KO=/^ko/.test(l); ID=/^id/.test(l); CEB=/^ceb/.test(l); try{ if(typeof S!=="undefined"&&S&&S.set&&S.set.sc) SC=true; }catch(e){} try{ if(typeof S!=="undefined"&&S&&S.set&&S.set.lang==="en") EN=true; }catch(e){} if(JA||KO||ID||CEB){SC=false;EN=false;} return /^zh/.test(l)||EN||JA||KO||ID||CEB||!l; }
lg();
var JKMAP={"朗讀背景音樂":["朗読バックグラウンドミュージック","낭독 배경 음악"],"朗讀課文時自動同時播放；暫停或停止朗讀，音樂也跟著停，再開始時接著上次的地方播放。":["本文の朗読中に自動で流れます。朗読を一時停止または停止すると音楽も止まり、再開すると前回の続きから流れます。","본문을 낭독하는 동안 자동으로 함께 재생됩니다. 낭독을 일시정지하거나 멈추면 음악도 멈추고, 다시 시작하면 이어서 재생됩니다."],"🎵 朗讀時播放":["🎵 朗読中に流す","🎵 낭독할 때 재생"],"🔇 不播放":["🔇 流さない","🔇 재생 안 함"],"順序播放":["順番に再生","순서대로 재생"],"單曲循環":["1曲をくり返す","한 곡 반복"]};
var IDMAP={"朗讀背景音樂":"Musik Latar Pembacaan","朗讀課文時自動同時播放；暫停或停止朗讀，音樂也跟著停，再開始時接著上次的地方播放。":"Diputar otomatis selama teks dibacakan. Jika pembacaan dijeda atau dihentikan, musik ikut berhenti; saat dimulai lagi, musik dilanjutkan dari tempat terakhir.","🎵 朗讀時播放":"🎵 Putar saat dibacakan","🔇 不播放":"🔇 Mati","順序播放":"Berurutan","單曲循環":"Ulangi satu lagu"};
var CEBMAP={"朗讀背景音樂":"Musika sa Likod sa Pagbasa","朗讀課文時自動同時播放；暫停或停止朗讀，音樂也跟著停，再開始時接著上次的地方播放。":"Awtomatikong motukar samtang gibasa ang teksto. Kung ihunong o i-pause ang pagbasa, mohunong sab ang musika; kung magsugod pag-usab, magpadayon kini gikan sa katapusan nga dapit.","🎵 朗讀時播放":"🎵 Patukara samtang nagabasa","🔇 不播放":"🔇 Dili patukara","順序播放":"Sunod-sunod","單曲循環":"Balika ang usa ka kanta"};
var TNAME={"m39.mp3":["Pada Mulanya","Sa Sinugdan"],"m40.mp3":["Busur di Awan","Ang Balangaw sa Panganod"],"m41.mp3":["Ke Negeri yang Akan Kutunjukkan kepadamu","Ngadto sa Yuta nga Itudlo Ko Kanimo"],"m42.mp3":["Allah Mengubahnya Menjadi Kebaikan","Gituyo sa Dios Kini Alang sa Maayo"],"m43.mp3":["Aku Telah Mendengar Seruan Mereka","Nadungog Ko ang Ilang Pagtu-aw"],"m44.mp3":["Diamlah Saja","Hilom Lang"],"m45.mp3":["Di Atas Sayap Rajawali","Sa Ibabaw sa mga Pako sa Agila"],"m46.mp3":["Supaya Aku Diam di Tengah-tengah Mereka","Aron Magpuyo Ako Taliwala Nila"],"m47.mp3":["Bau yang Menyenangkan","Humot nga Paghalad"],"m48.mp3":["Mendekat","Pagduol"],"m49.mp3":["Kuduslah Kamu","Mangahalaran Kamo"],"m50.mp3":["Sangkakala Tahun Yobel","Ang Budyong sa Tuig sa Jubileo"],"m51.mp3":["TUHAN Memberkati Engkau","Ang Ginoo Mopanalangin Kanimo"],"m52.mp3":["Jika TUHAN Berkenan kepada Kita","Kon Malipay ang Ginoo Kanato"],"m53.mp3":["Pandanglah dan Hiduplah","Tan-awa ug Mabuhi"],"m54.mp3":["Di Tepi Sungai Yordan","Daplin sa Jordan"],"m55.mp3":["Seperti Seorang Bapa Menggendong Anaknya","Ingon sa Amahan nga Nagakugos sa Iyang Anak"],"m56.mp3":["Dengarlah, Hai Israel","Pamatii, Oh Israel"],"m57.mp3":["Bersukacitalah di Hadapan TUHAN","Pagmaya Atubangan sa Ginoo"],"m58.mp3":["Lengan yang Kekal","Ang Walay Katapusan nga mga Bukton"],"m59.mp3":["Kuatkan dan Teguhkanlah Hatimu","Magmakusganon ug Pagmaisugon"],"m60.mp3":["Hari yang Ketujuh","Ang Ikapito nga Adlaw"],"m61.mp3":["Tidak Ada Satu Pun yang Gagal","Walay Usa ka Pulong nga Napakyas"],"m62.mp3":["Tetapi Aku dan Seisi Rumahku","Apan Alang Kanako ug sa Akong Panimalay"],"m63.mp3":["Ia Membangkitkan Para Penyelamat","Nagpatindog Siya og mga Manluluwas"],"m64.mp3":["Pahlawan yang Gagah Perkasa","Gamhanang Bantugan"],"m65.mp3":["Ingatlah Aku","Hinumdomi Ako"],"m66.mp3":["Pada Zaman Itu Tidak Ada Raja","Walay Hari sa Israel Niadtong Panahona"],"m67.mp3":["Allahmu adalah Allahku","Ang Imong Dios mao ang Akong Dios"],"m68.mp3":["Di Bawah Sayap-Nya","Ilalom sa Iyang mga Pako"],"m69.mp3":["Janganlah Takut","Ayaw Kahadlok"],"m70.mp3":["Ia Tidak Meninggalkanmu","Wala Ka Niya Biyai"],"m71.mp3":["Berbicaralah, Hamba-Mu Mendengar","Pagsulti, Nagapamati ang Imong Ulipon"],"m72.mp3":["TUHAN Melihat Hati","Ang Ginoo Nagatan-aw sa Kasingkasing"],"m73.mp3":["Dalam Nama TUHAN","Sa Ngalan sa Ginoo"],"m74.mp3":["Menguatkan Diri dalam TUHAN","Gipalig-on diha sa Ginoo"],"m75.mp3":["Di Hadapan TUHAN","Atubangan sa Ginoo"],"m76.mp3":["Takhta-Mu untuk Selama-lamanya","Ang Imong Trono Hangtod sa Kahangtoran"],"m77.mp3":["Aku Telah Berdosa","Nakasala Ako"],"m78.mp3":["Gunung Batuku","Akong Bato"],"m79.mp3":["Hati yang Berhikmat","Usa ka Masinabtanon nga Kasingkasing"],"m80.mp3":["Dengarlah dari Surga","Pamatii Gikan sa Langit"],"m81.mp3":["Hal Ini Berasal dari-Ku","Kini Gikan Kanako"],"m82.mp3":["Suara yang Lembut dan Tenang","Usa ka Hinay ug Malumo nga Tingog"],"m83.mp3":["Dua Bagian","Duha ka Bahin"],"m84.mp3":["Bukalah Matanya","Ablihi ang Iyang mga Mata"],"m85.mp3":["Namun Ia Berbelas Kasihan","Apan Siya Maluluy-on Gihapon"],"m86.mp3":["Menghamparkannya di Hadapan TUHAN","Gibukhad Kini Atubangan sa Ginoo"],"m87.mp3":["Sekiranya Engkau Memberkati Aku","Unta Panalanginan Mo Ako"],"m88.mp3":["Kasih-Nya Kekal Selama-lamanya","Ang Iyang Gugma Molungtad Hangtod sa Kahangtoran"],"m89.mp3":["Siapakah Aku","Kinsa Ako"],"m90.mp3":["Segala Sesuatu Adalah Milik-Mu","Imo ang Tanan"],"m91.mp3":["Kemuliaan Memenuhi Rumah Itu","Napuno sa Himaya ang Balay"],"m92.mp3":["Mata-Nya Menjelajah ke Sana Kemari","Ang Iyang mga Mata Magalakaw Dinhi ug Didto"],"m93.mp3":["Mata Kami Tertuju kepada-Mu","Kanimo Nagatan-aw ang Among mga Mata"],"m94.mp3":["Biarlah Ia Berangkat","Papaulia Siya"],"m95.mp3":["Yang Roh-Nya Digerakkan Allah","Kansang Espiritu Gihaylo sa Dios"],"m96.mp3":["Sebab Ia Baik","Kay Siya Maayo"],"m97.mp3":["Mengarahkan Hatinya untuk Mempelajari","Gitugyan ang Iyang Kasingkasing sa Pagtuon"],"m98.mp3":["Terlalu Malu untuk Mengangkat Wajahku","Naulaw Kaayo sa Pag-angat sa Akong Nawong"],"m99.mp3":["Biarlah Telinga-Mu Memperhatikan","Himoa nga Magpatalinghug ang Imong Dalunggan"],"m100.mp3":["Kuatkanlah Tanganku","Palig-ona ang Akong mga Kamot"],"m101.mp3":["Sukacita TUHAN","Ang Kalipay sa Ginoo"],"m102.mp3":["Sukacita yang Terdengar Jauh","Kalipay nga Nadungog sa Halayo"],"m103.mp3":["Di Benteng Susan","Sa Kuta sa Susan"],"m104.mp3":["Untuk Saat Seperti Ini","Alang sa Maong Panahon"],"m105.mp3":["Pada Malam Itu Raja Tidak Dapat Tidur","Niadtong Gabii Dili Makatulog ang Hari"],"m106.mp3":["Dukacita Berubah Menjadi Sukacita","Ang Kasubo Nahimong Kalipay"]};
var SNAME={ja:["朗読バックグラウンドミュージック（一）","朗読バックグラウンドミュージック（二）","朗読バックグラウンドミュージック（三）","朗読バックグラウンドミュージック（四）"],ko:["낭독 배경 음악 (1)","낭독 배경 음악 (2)","낭독 배경 음악 (3)","낭독 배경 음악 (4)"],id:["Musik Latar Pembacaan (I)", "Musik Latar Pembacaan (II)", "Musik Latar Pembacaan (III)", "Musik Latar Pembacaan (IV)"],ceb:["Musika sa Likod sa Pagbasa (I)", "Musika sa Likod sa Pagbasa (II)", "Musika sa Likod sa Pagbasa (III)", "Musika sa Likod sa Pagbasa (IV)"]};
function T(a,b){lg();if(ID||CEB){var m=ID?IDMAP:CEBMAP;return m[a]||EMAP[a]||a;}if(JA||KO){var j=JKMAP[a];return j?j[JA?0:1]:(EMAP[a]||a);}return EN?(EMAP[a]||a):(SC?b:a);}
var BASE="https://spch321-sudo.github.io/bible/";
var DATA=[[["m39.mp3", "起初", "起初", "In the Beginning"], ["m40.mp3", "虹在雲彩中", "虹在云彩中", "The Bow in the Cloud"], ["m41.mp3", "往我指示你的地去", "往我指示你的地去", "To the Land I Will Show You"], ["m42.mp3", "神的意思原是好的", "神的意思原是好的", "God Meant It for Good"], ["m43.mp3", "我也聽見了", "我也听见了", "I Have Heard Their Cry"], ["m44.mp3", "只管靜默", "只管静默", "Only Be Still"], ["m45.mp3", "如鷹背在翅膀上", "如鹰背在翅膀上", "On Eagles' Wings"], ["m46.mp3", "住在他們中間", "住在他们中间", "That I May Dwell Among Them"], ["m47.mp3", "馨香的祭", "馨香的祭", "A Pleasing Aroma"], ["m48.mp3", "親近", "亲近", "Drawing Near"], ["m49.mp3", "你們要聖潔", "你们要圣洁", "Be Holy"], ["m50.mp3", "禧年的角聲", "禧年的角声", "The Jubilee Trumpet"], ["m51.mp3", "願耶和華賜福給你", "愿耶和华赐福给你", "The Lord Bless You"], ["m52.mp3", "耶和華若喜悅我們", "耶和华若喜悦我们", "If the Lord Delights in Us"], ["m53.mp3", "一望就活", "一望就活", "Look and Live"], ["m54.mp3", "約旦河邊", "约旦河边", "By the Jordan"], ["m55.mp3", "如同人撫養兒子", "如同人抚养儿子", "As a Father Carries His Son"], ["m56.mp3", "以色列啊你要聽", "以色列啊你要听", "Hear, O Israel"], ["m57.mp3", "在神面前歡樂", "在神面前欢乐", "Rejoice Before the Lord"], ["m58.mp3", "永久的膀臂", "永久的膀臂", "The Everlasting Arms"]], [["m59.mp3", "剛強壯膽", "刚强壮胆", "Be Strong and Courageous"], ["m60.mp3", "第七日", "第七日", "The Seventh Day"], ["m61.mp3", "一句也沒有落空", "一句也没有落空", "Not One Word Failed"], ["m62.mp3", "至於我和我家", "至于我和我家", "As for Me and My House"], ["m63.mp3", "興起拯救的人", "兴起拯救的人", "He Raised Up Deliverers"], ["m64.mp3", "大能的勇士", "大能的勇士", "Mighty Man of Valor"], ["m65.mp3", "求你眷念我", "求你眷念我", "Remember Me"], ["m66.mp3", "那時沒有王", "那时没有王", "No King in Israel"], ["m67.mp3", "你的神就是我的神", "你的神就是我的神", "Your God, My God"], ["m68.mp3", "翅膀下", "翅膀下", "Under His Wings"], ["m69.mp3", "不要懼怕", "不要惧怕", "Do Not Fear"], ["m70.mp3", "沒有撇下你", "没有撇下你", "He Has Not Left You"], ["m71.mp3", "請說，僕人敬聽", "请说，仆人敬听", "Speak, Your Servant Hears"], ["m72.mp3", "耶和華是看內心", "耶和华是看内心", "The Lord Looks at the Heart"], ["m73.mp3", "靠著耶和華的名", "靠著耶和华的名", "In the Name of the Lord"], ["m74.mp3", "心裡堅固", "心里坚固", "Strengthened in the Lord"], ["m75.mp3", "在耶和華面前", "在耶和华面前", "Before the Lord"], ["m76.mp3", "你的國必永遠堅立", "你的国必永远坚立", "Your Throne Forever"], ["m77.mp3", "我得罪耶和華了", "我得罪耶和华了", "I Have Sinned"], ["m78.mp3", "我的巖石", "我的岩石", "My Rock"]], [["m79.mp3", "智慧的心", "智慧的心", "A Discerning Heart"], ["m80.mp3", "求你垂聽", "求你垂听", "Hear from Heaven"], ["m81.mp3", "這事出於我", "这事出于我", "This Thing Is from Me"], ["m82.mp3", "微小的聲音", "微小的声音", "A Still Small Voice"], ["m83.mp3", "加倍的靈", "加倍的灵", "A Double Portion"], ["m84.mp3", "開他的眼目", "开他的眼目", "Open His Eyes"], ["m85.mp3", "仍施恩", "仍施恩", "Yet He Was Gracious"], ["m86.mp3", "在耶和華面前展開", "在耶和华面前展开", "Spread It Before the Lord"], ["m87.mp3", "甚願你賜福與我", "甚愿你赐福与我", "Oh That You Would Bless Me"], ["m88.mp3", "他的慈愛永遠長存", "他的慈爱永远长存", "His Love Endures Forever"], ["m89.mp3", "我是誰", "我是谁", "Who Am I"], ["m90.mp3", "都是你的", "都是你的", "All Is Yours"], ["m91.mp3", "榮光充滿了殿", "荣光充满了殿", "Glory Filled the House"], ["m92.mp3", "他的眼目遍察全地", "他的眼目遍察全地", "His Eyes Run To and Fro"], ["m93.mp3", "單仰望你", "单仰望你", "Our Eyes Are on You"], ["m94.mp3", "可以上去", "可以上去", "Let Him Go Up"], ["m95.mp3", "被神激動的心", "被神激动的心", "Whose Spirit God Stirred"], ["m96.mp3", "他本為善", "他本为善", "For He Is Good"], ["m97.mp3", "定志考究遵行", "定志考究遵行", "Set His Heart to Study"], ["m98.mp3", "不敢仰面", "不敢仰面", "Too Ashamed to Lift My Face"]], [["m99.mp3", "求你側耳聽", "求你侧耳听", "Let Your Ear Be Attentive"], ["m100.mp3", "堅固我的手", "坚固我的手", "Strengthen My Hands"], ["m101.mp3", "靠耶和華而得的喜樂", "靠耶和华而得的喜乐", "The Joy of the Lord"], ["m102.mp3", "歡聲聽到遠處", "欢声听到远处", "Joy Heard Far Away"], ["m103.mp3", "書珊城", "书珊城", "In Susa the Citadel"], ["m104.mp3", "為現今的機會", "为现今的机会", "For Such a Time as This"], ["m105.mp3", "那夜王睡不著覺", "那夜王睡不著觉", "That Night the King Could Not Sleep"], ["m106.mp3", "轉憂為喜", "转忧为喜", "Sorrow Turned to Joy"]]];
var SERIES=[
 {n:"朗讀背景音樂系列(一)",ns:"朗读背景音乐系列(一)",ne:"Reading Background Music, Series I",tr:DATA[0]},
 {n:"朗讀背景音樂系列(二)",ns:"朗读背景音乐系列(二)",ne:"Reading Background Music, Series II",tr:DATA[1]},
 {n:"朗讀背景音樂系列(三)",ns:"朗读背景音乐系列(三)",ne:"Reading Background Music, Series III",tr:DATA[2]},
 {n:"朗讀背景音樂系列(四)",ns:"朗读背景音乐系列(四)",ne:"Reading Background Music, Series IV",tr:DATA[3]}
];
var KEY="cd_bgm1";
var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var cfg={on:true,vol:0.26,mode:"seq",s:0,i:0,t:0};
try{var sv=JSON.parse(localStorage.getItem(KEY)||"null"); if(sv){ for(var k in cfg){ if(sv[k]!==undefined) cfg[k]=sv[k]; } }}catch(e){}
if(!(cfg.vol>=0&&cfg.vol<=1)) cfg.vol=0.26;
if(!SERIES[cfg.s]||!SERIES[cfg.s].tr[cfg.i]){cfg.s=0;cfg.i=0;cfg.t=0;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}}
var au=null,ctx=null,gain=null,noCors=false,loadedKey="",previewing=false,lastSave=0,panel=null;
function curTrack(){return SERIES[cfg.s].tr[cfg.i];}
function trackUrl(){return BASE+curTrack()[0];}
function trackKey(){return cfg.s+":"+cfg.i;}
function mk(){
  if(au) return au;
  au=new Audio(); au.preload="auto";
  if(!noCors){try{au.crossOrigin="anonymous";}catch(e){}}
  try{au.playsInline=true;au.setAttribute("playsinline","");}catch(e){}
  au.addEventListener("ended",onEnded);
  /* xg1221：切到別的 App 時被系統中斷（非我們自己暫停）就自動接回 */
  au.addEventListener("pause",function(){ if(!document.hidden||au.ended) return; var t0=au.src; setTimeout(function(){ try{ if(au&&au.src===t0&&au.paused&&!au.ended&&((cfg.on&&reading())||previewing)){ if(ctx&&ctx.state!=="running") ctx.resume(); var p=au.play(); if(p&&p.catch) p.catch(function(){}); } }catch(e){} },400); });
  au.addEventListener("timeupdate",function(){ if(Date.now()-lastSave>4000){ lastSave=Date.now(); cfg.t=au.currentTime||0; save(); } });
  au.addEventListener("error",function(){
    /* 跨網域載入失敗：改用一般方式播（此時 iPhone 沒有音量控制） */
    if(!noCors&&!ctx){ noCors=true; var t=cfg.t; au=null; loadedKey=""; try{ ensureLoaded(); if(au){ au.currentTime=t; au.play().catch(function(){}); } }catch(e){} }
  });
  return au;
}
function ensureGraph(inGesture){
  if(!IOS||gain||!au||noCors) return;
  if(!inGesture) return;
  try{
    var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
    ctx=new AC(); var src=ctx.createMediaElementSource(au);
    gain=ctx.createGain(); gain.gain.value=cfg.vol; src.connect(gain); gain.connect(ctx.destination);
    try{ctx.resume();}catch(e){}
    try{ ctx.onstatechange=function(){ if(ctx&&ctx.state!=="running"&&au&&!au.paused){ try{ctx.resume();}catch(e){} } }; }catch(e){}
    document.addEventListener("visibilitychange",function(){ try{ if(ctx&&ctx.state!=="running"&&!au.paused) ctx.resume(); }catch(e){} });
  }catch(e){ ctx=null; gain=null; }
}
function applyVol(){
  if(gain){ try{gain.gain.value=cfg.vol;}catch(e){} }
  else if(au&&!IOS){ try{au.volume=cfg.vol;}catch(e){} }
}
function ensureLoaded(){
  mk();
  var k=trackKey();
  if(loadedKey!==k){
    loadedKey=k; au.src=trackUrl();
    var t=cfg.t||0;
    if(t>1){ var once=function(){ au.removeEventListener("loadedmetadata",once); try{au.currentTime=Math.max(0,t-1);}catch(e){} }; au.addEventListener("loadedmetadata",once); }
  }
  applyVol();
}
function play(inGesture){
  ensureLoaded();
  if(IOS&&!gain&&!noCors){ if(!inGesture) return; ensureGraph(true); }
  ensureGraph(inGesture);
  try{ if(ctx&&ctx.state!=="running") ctx.resume(); }catch(e){}
  applyVol();
  var p; try{ p=au.play(); }catch(e){}
  if(p&&p.catch) p.catch(function(){});
  refresh();
}
function pause(){
  if(au&&!au.paused){ try{au.pause();}catch(e){} cfg.t=au.currentTime||0; save(); refresh(); }
}
function next(step){
  var S=SERIES[cfg.s],n=cfg.i+step;
  if(n>=S.tr.length){ cfg.s=(cfg.s+1)%SERIES.length; n=0; }
  else if(n<0){ cfg.s=(cfg.s+SERIES.length-1)%SERIES.length; n=SERIES[cfg.s].tr.length-1; }
  cfg.i=n; cfg.t=0; save();
}
function onEnded(){
  if(cfg.mode!=="one") next(1); else { cfg.t=0; save(); }
  loadedKey=""; ensureLoaded(); try{ var p=au.play(); if(p&&p.catch) p.catch(function(){}); }catch(e){}
  refresh();
}
function reading(){
  try{
    if(!lg()) return false;
    if(typeof TTS321!=="undefined"&&TTS321&&TTS321.isOn) return !!(TTS321.isOn()&&!TTS321.isPaused());   /* 聖經講義型 */
    if(typeof SPK!=="undefined"&&SPK&&typeof SPK.on==="boolean"&&("pause" in SPK)&&!(typeof spk!=="undefined"&&spk&&spk.items)) return !!(SPK.on&&!SPK.pause);   /* 講義舊引擎 */
    var sp=(typeof spk!=="undefined")?spk:window.spk; if(!sp) return false;
    if(sp.active!==undefined) return !!(sp.active&&!sp.paused&&/^(lesson|book)/.test(String(sp.curId||"")));   /* 晨讀321 型 */
    return !!(sp.on&&!sp.paused&&!sp.abort&&sp.started!==false);   /* xg1221c：真理點心等第一段朗讀開始出聲後才放音樂，免得兩邊搶頻寬、朗讀逾時 */                                                                 /* 互動聖經／講義型 */
  }catch(e){ return false; }
}
/* 沒有自己的設定入口的 App：朗讀中浮出一顆 🎵 小按鈕 */
var fab=null;
function fabSync(){
  var show=cfg.on&&reading()&&!panel&&!document.getElementById("spk-stopbar");
  if(show&&!fab){
    fab=document.createElement("button"); fab.id="bgm-fab"; fab.textContent="🎵";
    fab.setAttribute("aria-label",T("朗讀背景音樂","朗读背景音乐"));
    fab.style.cssText="position:fixed;right:12px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:99998;width:46px;height:46px;border-radius:50%;border:0;background:#8a5a2bdd;color:#fff;font-size:22px;box-shadow:0 2px 10px rgba(0,0,0,.3)";
    fab.onclick=function(e){ e.stopPropagation(); open(); };
    document.body.appendChild(fab);
  } else if(!show&&fab){ fab.remove(); fab=null; }
}
function tick(inGesture){
  var want=(cfg.on&&reading())||previewing;
  if(want){ if(!au||au.paused) play(!!inGesture); else applyVol(); }
  else { try{ if(au&&!au.paused) pause(); }catch(e){} }
}
setInterval(function(){tick(false);fabSync();},500);
document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="visible"){ try{ if(ctx&&ctx.state!=="running"&&au&&!au.paused) ctx.resume(); }catch(e){} tick(false); } });
document.addEventListener("click",function(){ tick(true); },false);
document.addEventListener("touchend",function(){ tick(true); },false);
/* ───── 設定面板 ───── */
var CSS="#bgm-ov{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}"+
"#bgm-card{background:#fffaf0;width:100%;max-width:560px;max-height:86vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));font-size:17px;color:#3a2a1a;box-shadow:0 -4px 24px rgba(0,0,0,.25)}"+
"#bgm-card h3{margin:0 0 4px;font-size:20px;display:flex;justify-content:space-between;align-items:center}"+
"#bgm-card .x{border:0;background:#efe3cc;border-radius:50%;width:34px;height:34px;font-size:16px}"+
"#bgm-card .sub{font-size:14px;opacity:.75;margin:2px 0 12px;line-height:1.5}"+
"#bgm-card .row{display:flex;gap:8px;align-items:center;margin:10px 0;flex-wrap:wrap}"+
"#bgm-card .pill{flex:1 1 40%;border:1.5px solid #cdb68a;background:#fff;border-radius:22px;padding:10px 8px;font-size:16px;color:#3a2a1a}"+
"#bgm-card .pill.on{background:#8a5a2b;color:#fff;border-color:#8a5a2b}"+
"#bgm-card input[type=range]{flex:1;min-width:120px}"+
"#bgm-card .tk{display:flex;width:100%;text-align:left;border:0;border-bottom:1px solid #eadfc8;background:transparent;padding:12px 4px;font-size:17px;color:#3a2a1a;gap:10px;align-items:center}"+
"#bgm-card .tk .no{opacity:.5;width:28px;flex:none}"+
"#bgm-card .tk.on{color:#8a5a2b;font-weight:700}";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function render(){
  if(!panel) return;
  var S=SERIES[cfg.s];
  var h='<h3>🎵 '+T("朗讀背景音樂","朗读背景音乐")+'<button class="x" onclick="BGM321.close()">✕</button></h3>'+
   '<div class="sub">'+T("朗讀課文時自動同時播放；暫停或停止朗讀，音樂也跟著停，再開始時接著上次的地方播放。","朗读课文时自动同时播放；暂停或停止朗读，音乐也跟着停，再开始时接着上次的地方播放。")+'</div>'+
   '<div class="row"><button class="pill '+(cfg.on?'on':'')+'" onclick="BGM321.set(\'on\',true)">'+T("🎵 朗讀時播放","🎵 朗读时播放")+'</button><button class="pill '+(!cfg.on?'on':'')+'" onclick="BGM321.set(\'on\',false)">'+T("🔇 不播放","🔇 不播放")+'</button></div>'+
   '<div class="row"><span>🔈</span><input type="range" min="0" max="100" value="'+Math.round(cfg.vol*100)+'" oninput="BGM321.vol(this.value)"><span id="bgm-vl" style="width:44px;text-align:right">'+Math.round(cfg.vol*100)+'%</span></div>'+
   '<div class="row"><button class="pill '+(cfg.mode!=="one"?'on':'')+'" onclick="BGM321.set(\'mode\',\'seq\')">'+T("順序播放","顺序播放")+'</button><button class="pill '+(cfg.mode==="one"?'on':'')+'" onclick="BGM321.set(\'mode\',\'one\')">'+T("單曲循環","单曲循环")+'</button></div>'+
   '<div class="row">';
  SERIES.forEach(function(x,i){ h+='<button class="pill '+(i===cfg.s?'on':'')+'" onclick="BGM321.series('+i+')">'+esc((JA||KO||ID||CEB)?SNAME[JA?"ja":KO?"ko":ID?"id":"ceb"][i]:(EN?x.ne:(SC?x.ns:x.n)))+'</button>'; });
  h+='</div><div>';
  S.tr.forEach(function(t,i){ var on=(i===cfg.i); h+='<button class="tk '+(on?'on':'')+'" onclick="BGM321.pick('+i+')"><span class="no">'+(i<9?'0':'')+(i+1)+'</span><span style="flex:1">'+esc((ID||CEB)?((TNAME[t[0]]||[])[ID?0:1]||t[3]):((JA||KO||EN)?t[3]:(SC?t[2]:t[1])))+'</span><span>'+(on&&au&&!au.paused?'🔊':'▶')+'</span></button>'; });
  h+='</div>';
  panel.firstChild.innerHTML=h;
}
function refresh(){ if(panel) render(); }
function open(){
  if(panel) return;
  var st=document.createElement("style"); st.id="bgm-css"; st.textContent=CSS; if(!document.getElementById("bgm-css")) document.head.appendChild(st);
  panel=document.createElement("div"); panel.id="bgm-ov"; panel.innerHTML='<div id="bgm-card"></div>';
  panel.addEventListener("click",function(e){ if(e.target===panel) close(); });
  document.body.appendChild(panel); render();
}
function close(){ if(panel){ panel.remove(); panel=null; } previewing=false; tick(true); }
window.BGM321={
  open:open, close:close,
  set:function(k,v){ cfg[k]=v; save(); render(); tick(true); },
  vol:function(v){ cfg.vol=Math.max(0,Math.min(1,(+v)/100)); save(); var l=document.getElementById("bgm-vl"); if(l) l.textContent=Math.round(cfg.vol*100)+"%"; if(!gain&&IOS&&au){ ensureGraph(true); } applyVol(); },
  series:function(i){ if(i===cfg.s) return; cfg.s=i; cfg.i=0; cfg.t=0; save(); render(); },
  pick:function(i){ cfg.i=i; cfg.t=0; save(); loadedKey=""; previewing=true; if(au) { try{au.pause();}catch(e){} } play(true); render(); }
};
})();
