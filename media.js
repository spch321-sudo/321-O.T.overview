/* 321舊約導讀 · 美圖影音（小智寫祝福、配樂、錄音／卡片影片／自拍影片、我的作品）
   進入美圖工作室才載入，不佔主程式體積。移植自《321互動聖經》。 */
(function () {
'use strict';
const MI = {"zh":{"emptyReply":"回覆是空的","verseL":"經文：","bless":"請小智寫祝福","blessing":"小智寫作中…","blessDone":"小智寫好了","blessHint":"可以自己寫，也可以請小智照這節經文寫一段關懷祝福；改完卡片會立刻跟著變。","useMine":"用我的領受","clearText":"不要內文","noMine":"這段經文還沒有你的領受，可以自己寫一段","chatErr":"小智連不上，請稍後再試。","blessSys":"你是「小智」，國度321空中團契的屬靈同伴。請照使用者給的這節經文，寫一段溫暖的關懷祝福，送給教會裡的弟兄姊妹。要求：先用一兩句點出這節經文裡神的心意，再寫一句貼近教會生活與日常的祝福，最後用一句祝福收尾。總共三到四句、120 字以內，口語、溫暖、不說教，不要標題、不要條列、不要引號、不要再抄一次經文。結尾只用「阿們」收束，不要寫「奉主耶穌的名禱告」「奉耶穌的名求」這類句子。","twSys":"你是「小智」，國度321空中團契的屬靈同伴。請照使用者的要求，修改他給你的這段祝福。只回傳改好的內文本身——不要解釋、不要標題、不要條列、不要引號、不要再抄一次經文。保持溫暖、口語、不說教。結尾只用「阿們」收束，不要寫「奉主耶穌的名禱告」「奉耶穌的名求」這類句子。","twCur":"\n\n目前的內文：\n","twHow":"\n\n要怎麼改：","twBtn":"✨ 改一改","twTitle":"要怎麼改？","twPh":"或者自己說，例如：加一句為他的服事禱告","twGo":"改好給我","twBusy":"小智修改中…","twDone":"改好了","twNeed":"卡片內文還是空的——先自己寫一段，或請小智寫一段再來改。","twPicks":"短一點|長一點|更溫暖|口語一點|更有力|換個說法","close":"關閉","loading":"載入中…","all":"全部","hyBtn":"🎵 從詩歌庫選","hyTitle":"詩歌庫","hyPh":"找歌名…","hyNone":"找不到這首，換個字試試","hyPicked":"已選好這首詩歌","hyGetting":"載入詩歌中…","hyNoList":"還沒有建立詩歌庫。把 mp3 放進網站的 music/ 資料夾，並在 music.json 加上清單，這裡就會出現。","hyBad":"這首載入失敗，換一首試試","hyCredit":"詩歌：","hy404a":"找不到 ","hy404b":"（根目錄也找過了）　這個音檔還沒上傳到網站上","hyNet":"連不到音檔（網路或離線）：","hyEmpty":"　這個檔是空的，請重新上傳","hyHtml":"　抓回來的不是音檔，是網頁（多半是 404 頁面）","hyAgain":"找到音檔了，請再按一次 ▶","hyHint":"詩歌放在自己的網站上，錄影片時混得進去。下載與使用請遵守各詩歌的授權規定。","bgm":"背景音樂（選用）","bgmPick":"從檔案選音樂","bgmSwap":"換一首","bgmDel":"移除音樂","bgmVol":"音樂音量","bgmNote":"錄製時會自動循環；按「停止並完成」後音樂淡出五秒才結束。","bgmHint":"選一首詩歌或輕音樂；若一時找不到，按選擇視窗左下角「瀏覽」，再到 iCloud 雲碟或「我的 iPhone」裡找。","bgmBad":"這不是音樂檔，請選 mp3、m4a、wav 等音檔","bgmBig":"音檔太大（超過 25MB），請選短一點的","bgmAdded":"已加入背景音樂","bgmNeed":"請先選一首背景音樂","volLo":"小聲","volMid":"適中","volHi":"明顯","len15":"15 秒","len30":"30 秒","len60":"1 分鐘","lenAll":"整首","recSec":"錄成影片","recVoice":"🎙 只有聲音","recCard":"🖼 卡片畫面","recSelfie":"📷 自拍畫面","recVoiceD":"只錄你的聲音，存成語音檔","recCardD":"卡片＋你的聲音，合成一支影片","recSelfieD":"卡片＋你的臉＋聲音，合成一支影片","recIntro":"按下開始，對著手機把這段經文與領受讀出來。可以只錄聲音，也可以把卡片、自拍合成一支影片直接傳出去。","recIntroA":"這台裝置不支援合成影片，會先錄成語音；播放時可用手機「螢幕錄影」錄成影片。","recReady":"按下開始，把想說的話錄進去","recStartV":"開始錄影片","recStartS":"開始自拍錄影","recStartA":"開始錄音","recStop":"停止並完成","recing":"錄影中…","recingA":"錄音中…","recBusy":"錄製中不能換，先按「停止並完成」","recTip":"建議 30～60 秒：先讀經文，再說這段話對你的意思。","recDoneV":"影片做好了！可以分享出去","recDoneA":"錄好了！可以播放或分享","rvTitleV":"錄好了，先看一下","rvTitleA":"錄好了，先聽一下","rvHint":"滿意就存起來；不滿意可以重錄一次，或直接刪掉不留。","rvSave":"儲存到我的作品","rvShare":"分享出去","rvAgain":"重錄一次","rvDrop":"刪掉不留","rvDropAsk":"這一段就不留了？","rvDropped":"已刪掉，沒有存下來","rvSaving":"存檔中…","rvLeaveAsk":"還沒存起來，關掉就不見了，確定嗎？","saveErr":"存檔失敗：","recNo":"這台裝置不支援錄音","vidNo":"這台裝置不支援自動合成影片","micDeny":"無法使用麥克風，請允許權限","camDeny":"無法使用相機，請允許權限","selfieHint":"你的臉會以圓形貼在卡片右下角，錄影時同步合成。","mcLen":"音樂卡片長度","mcStart":"不錄音，只配音樂","mcing":"音樂卡片製作中…","mcHint":"卡片配上背景音樂做成影片，不必開口，結尾音樂淡出五秒。選 15 或 30 秒很快就好，選「整首」要等音樂播完。","works":"我的作品","noWorks":"還沒有作品。錄一段話或配一首音樂，就會出現在這裡。","delAsk":"刪除這個作品？","deleted":"已刪除","saveIOSv":"請在選單裡選「儲存影片」，就會存進相簿","fadingOut":"音樂淡出中…（再按一次立即停止）"},"en":{"emptyReply":"empty reply","verseL":"Verse: ","bless":"Ask Xiaozhi to write","blessing":"Xiaozhi is writing…","blessDone":"Xiaozhi has written it","blessHint":"Write it yourself, or let Xiaozhi write a short blessing from this verse. The card updates right away.","useMine":"Use my reflection","clearText":"No body text","noMine":"There is no reflection on this verse yet — write one yourself","chatErr":"Xiaozhi is unreachable. Please try again shortly.","blessSys":"You are Xiaozhi, a spiritual companion from Kingdom 321 Fellowship. From the verse the user gives you, write a short, warm word of encouragement for a brother or sister in the church. First name in one or two sentences what this verse shows of God's heart, then one sentence that touches church and everyday life, then close with a blessing. Three to four sentences, under 60 words. Warm and spoken, never preachy. No headings, no bullet points, no quotation marks, and do not quote the verse again. End simply with \"Amen.\" Do not write \"in the name of the Lord Jesus we pray\" or similar.","twSys":"You are Xiaozhi from Kingdom 321 Fellowship. Rewrite the short blessing the user gives you, following their instruction. Return ONLY the rewritten text — no explanation, no heading, no bullet points, no quotation marks, and do not quote the verse again. Keep it warm and spoken, never preachy. End simply with \"Amen.\" Do not write \"in the name of the Lord Jesus we pray\" or similar.","twCur":"\n\nCurrent text:\n","twHow":"\n\nHow to change it: ","twBtn":"✨ Revise","twTitle":"How should it change?","twPh":"Or say it yourself, e.g. add a line praying for their ministry","twGo":"Rewrite it","twBusy":"Xiaozhi is rewriting…","twDone":"Rewritten","twNeed":"The card text is still empty — write something first, or ask Xiaozhi to write it.","twPicks":"Shorter|Longer|Warmer|More everyday|Stronger|Say it another way","close":"Close","loading":"Loading…","all":"All","hyBtn":"🎵 Pick a hymn","hyTitle":"Hymn library","hyPh":"Find a hymn…","hyNone":"Not found — try another word","hyPicked":"Hymn selected","hyGetting":"Loading the hymn…","hyNoList":"No hymn library yet. Put mp3 files in the site’s music/ folder and list them in music.json.","hyBad":"That hymn could not be loaded — try another","hyCredit":"Hymn: ","hy404a":"Not found: ","hy404b":" (the site root was checked too) — this file has not been uploaded yet","hyNet":"Cannot reach the audio file (offline?): ","hyEmpty":" — the file is empty, please re-upload","hyHtml":" — what came back is a web page, not audio (usually a 404 page)","hyAgain":"Found it — tap ▶ once more","hyHint":"Hymns are hosted on this site, so they mix into recordings properly. Please respect each hymn’s licence.","bgm":"Background music (optional)","bgmPick":"Choose music","bgmSwap":"Change music","bgmDel":"Remove music","bgmVol":"Music volume","bgmNote":"It loops quietly under your voice; when you stop, the music fades out over five seconds.","bgmHint":"Pick a hymn or something gentle. If you cannot find it, tap Browse at the bottom left and look in iCloud Drive or On My iPhone.","bgmBad":"That is not an audio file — choose an mp3, m4a or wav","bgmBig":"That file is too large (over 25MB) — choose a shorter one","bgmAdded":"Music added","bgmNeed":"Choose some background music first","volLo":"Soft","volMid":"Medium","volHi":"Clear","len15":"15 sec","len30":"30 sec","len60":"1 min","lenAll":"Whole track","recSec":"Record a video","recVoice":"🎙 Voice only","recCard":"🖼 Card video","recSelfie":"📷 With selfie","recVoiceD":"Your voice alone, saved as an audio file","recCardD":"The card plus your voice, made into a video","recSelfieD":"The card, your face and your voice, made into a video","recIntro":"Tap start and read the verse aloud. Record your voice alone, or add the card and your face, and it becomes a video you can send straight to anyone.","recIntroA":"This device cannot build a video, so it will record audio only. You can use Screen Recording while it plays.","recReady":"Tap start and say what is on your heart","recStartV":"Start recording","recStartS":"Start selfie recording","recStartA":"Start recording","recStop":"Stop and finish","recing":"Recording…","recingA":"Recording…","recBusy":"Stop the recording first","recTip":"30–60 seconds works well: read the verse, then say what it means to you.","recDoneV":"Your video is ready to share","recDoneA":"Recorded — you can play it or share it","rvTitleV":"Here it is — take a look","rvTitleA":"Here it is — have a listen","rvHint":"Keep it if you are happy with it, record it again, or delete it without saving.","rvSave":"Save to my recordings","rvShare":"Share","rvAgain":"Record again","rvDrop":"Delete","rvDropAsk":"Delete this without saving?","rvDropped":"Deleted — nothing was saved","rvSaving":"Saving…","rvLeaveAsk":"This has not been saved yet — close anyway?","saveErr":"Could not save: ","recNo":"This device cannot record audio","vidNo":"This device cannot build a video","micDeny":"Microphone not available — please allow access","camDeny":"Camera not available — please allow access","selfieHint":"Your face appears in a circle at the bottom right, composed in as you record.","mcLen":"Music card length","mcStart":"No talking — just music","mcing":"Building your music card…","mcHint":"The card set to music, no need to speak; the music fades out over the last five seconds. 15 or 30 seconds is quick; “Whole track” waits for the music to finish.","works":"My recordings","noWorks":"Nothing yet. Record a few words, or set the card to music.","delAsk":"Delete this recording?","deleted":"Deleted","saveIOSv":"Choose “Save Video” in the menu and it goes to your photos","fadingOut":"Music fading out… (tap again to stop now)"},"zs":{"emptyReply":"回覆是空的","verseL":"经文：","bless":"请小智写祝福","blessing":"小智写作中…","blessDone":"小智写好了","blessHint":"可以自己写，也可以请小智照这节经文写一段关怀祝福；改完卡片会立刻跟着变。","useMine":"用我的领受","clearText":"不要内文","noMine":"这段经文还没有你的领受，可以自己写一段","chatErr":"小智连不上，请稍后再试。","blessSys":"你是「小智」，国度321空中团契的属灵同伴。请照使用者给的这节经文，写一段温暖的关怀祝福，送给教会里的弟兄姐妹。要求：先用一两句点出这节经文里神的心意，再写一句贴近教会生活与日常的祝福，最后用一句祝福收尾。总共三到四句、120 字以内，口语、温暖、不说教，不要标题、不要条列、不要引号、不要再抄一次经文。结尾只用「阿们」收束，不要写「奉主耶稣的名祷告」「奉耶稣的名求」这类句子。","twSys":"你是「小智」，国度321空中团契的属灵同伴。请照使用者的要求，修改他给你的这段祝福。只回传改好的内文本身——不要解释、不要标题、不要条列、不要引号、不要再抄一次经文。保持温暖、口语、不说教。结尾只用「阿们」收束，不要写「奉主耶稣的名祷告」「奉耶稣的名求」这类句子。","twCur":"\n\n目前的内文：\n","twHow":"\n\n要怎么改：","twBtn":"✨ 改一改","twTitle":"要怎么改？","twPh":"或者自己说，例如：加一句为他的服事祷告","twGo":"改好给我","twBusy":"小智修改中…","twDone":"改好了","twNeed":"卡片内文还是空的——先自己写一段，或请小智写一段再来改。","twPicks":"短一点|长一点|更温暖|口语一点|更有力|换个说法","close":"关闭","loading":"载入中…","all":"全部","hyBtn":"🎵 从诗歌库选","hyTitle":"诗歌库","hyPh":"找歌名…","hyNone":"找不到这首，换个字试试","hyPicked":"已选好这首诗歌","hyGetting":"载入诗歌中…","hyNoList":"还没有建立诗歌库。把 mp3 放进网站的 music/ 资料夹，并在 music.json 加上清单，这里就会出现。","hyBad":"这首载入失败，换一首试试","hyCredit":"诗歌：","hy404a":"找不到 ","hy404b":"（根目录也找过了）　这个音档还没上传到网站上","hyNet":"连不到音档（网路或离线）：","hyEmpty":"　这个档是空的，请重新上传","hyHtml":"　抓回来的不是音档，是网页（多半是 404 页面）","hyAgain":"找到音档了，请再按一次 ▶","hyHint":"诗歌放在自己的网站上，录影片时混得进去。下载与使用请遵守各诗歌的授权规定。","bgm":"背景音乐（选用）","bgmPick":"从档案选音乐","bgmSwap":"换一首","bgmDel":"移除音乐","bgmVol":"音乐音量","bgmNote":"录制时会自动循环；按「停止并完成」后音乐淡出五秒才结束。","bgmHint":"选一首诗歌或轻音乐；若一时找不到，按选择视窗左下角「浏览」，再到 iCloud 云碟或「我的 iPhone」里找。","bgmBad":"这不是音乐档，请选 mp3、m4a、wav 等音档","bgmBig":"音档太大（超过 25MB），请选短一点的","bgmAdded":"已加入背景音乐","bgmNeed":"请先选一首背景音乐","volLo":"小声","volMid":"适中","volHi":"明显","len15":"15 秒","len30":"30 秒","len60":"1 分钟","lenAll":"整首","recSec":"录成影片","recVoice":"🎙 只有声音","recCard":"🖼 卡片画面","recSelfie":"📷 自拍画面","recVoiceD":"只录你的声音，存成语音档","recCardD":"卡片＋你的声音，合成一支影片","recSelfieD":"卡片＋你的脸＋声音，合成一支影片","recIntro":"按下开始，对着手机把这段经文与领受读出来。可以只录声音，也可以把卡片、自拍合成一支影片直接传出去。","recIntroA":"这台装置不支援合成影片，会先录成语音；播放时可用手机「荧幕录影」录成影片。","recReady":"按下开始，把想说的话录进去","recStartV":"开始录影片","recStartS":"开始自拍录影","recStartA":"开始录音","recStop":"停止并完成","recing":"录影中…","recingA":"录音中…","recBusy":"录制中不能换，先按「停止并完成」","recTip":"建议 30～60 秒：先读经文，再说这段话对你的意思。","recDoneV":"影片做好了！可以分享出去","recDoneA":"录好了！可以播放或分享","rvTitleV":"录好了，先看一下","rvTitleA":"录好了，先听一下","rvHint":"满意就存起来；不满意可以重录一次，或直接删掉不留。","rvSave":"储存到我的作品","rvShare":"分享出去","rvAgain":"重录一次","rvDrop":"删掉不留","rvDropAsk":"这一段就不留了？","rvDropped":"已删掉，没有存下来","rvSaving":"存档中…","rvLeaveAsk":"还没存起来，关掉就不见了，确定吗？","saveErr":"存档失败：","recNo":"这台装置不支援录音","vidNo":"这台装置不支援自动合成影片","micDeny":"无法使用麦克风，请允许权限","camDeny":"无法使用相机，请允许权限","selfieHint":"你的脸会以圆形贴在卡片右下角，录影时同步合成。","mcLen":"音乐卡片长度","mcStart":"不录音，只配音乐","mcing":"音乐卡片制作中…","mcHint":"卡片配上背景音乐做成影片，不必开口，结尾音乐淡出五秒。选 15 或 30 秒很快就好，选「整首」要等音乐播完。","works":"我的作品","noWorks":"还没有作品。录一段话或配一首音乐，就会出现在这里。","delAsk":"删除这个作品？","deleted":"已删除","saveIOSv":"请在选单里选「储存影片」，就会存进相簿","fadingOut":"音乐淡出中…（再按一次立即停止）"},"ja":{"emptyReply":"返信が空です","verseL":"聖句：","bless":"シャオジーに書いてもらう","blessing":"シャオジーが書いています…","blessDone":"シャオジーが書き上げました","blessHint":"ご自身で書くこともできますし、この聖句から短い祝福の言葉をシャオジーに書いてもらうこともできます。カードはすぐに更新されます。","useMine":"自分の黙想を使う","clearText":"本文なし","noMine":"この聖句にはまだ黙想がありません。ご自身で書いてみましょう","chatErr":"シャオジーにつながりません。しばらくしてからもう一度お試しください。","blessSys":"あなたは「国度321空中フェローシップ」の霊的な伴走者、シャオジーです。ユーザーが示した聖句から、教会の兄弟姉妹へ贈る短く温かい励ましの言葉を日本語で書いてください。まず一、二文でこの聖句に表れた神のみこころを述べ、次に教会生活と日々の暮らしに寄り添う一文を書き、最後に祝福の言葉で結びます。全部で三、四文、100字以内。話しかけるような温かい口調で、説教くさくならないように。見出し、箇条書き、引用符は使わず、聖句をもう一度引用しないでください。結びは「アーメン」だけにし、「主イエスの御名によって祈ります」などの言葉は書かないでください。","twSys":"あなたは「国度321空中フェローシップ」のシャオジーです。ユーザーが渡した短い祝福の言葉を、その指示に従って日本語で書き直してください。書き直した本文だけを返し、説明、見出し、箇条書き、引用符は付けず、聖句をもう一度引用しないでください。温かく話しかけるような口調で、説教くさくならないように。結びは「アーメン」だけにし、「主イエスの御名によって祈ります」などの言葉は書かないでください。","twCur":"\n\n現在の文章：\n","twHow":"\n\n変更の指示：","twBtn":"✨ 書き直す","twTitle":"どのように変えますか？","twPh":"または自由に指示してください（例：その方の働きのための祈りを一文加える）","twGo":"書き直す","twBusy":"シャオジーが書き直しています…","twDone":"書き直しました","twNeed":"カードの文章がまだ空です。先にご自身で書くか、シャオジーに書いてもらってください。","twPicks":"もっと短く|もっと長く|もっと温かく|もっと日常的に|もっと力強く|別の言い方で","close":"閉じる","loading":"読み込み中…","all":"すべて","hyBtn":"🎵 賛美歌を選ぶ","hyTitle":"賛美歌ライブラリ","hyPh":"賛美歌を探す…","hyNone":"見つかりません。別の言葉でお試しください","hyPicked":"賛美歌を選びました","hyGetting":"賛美歌を読み込み中…","hyNoList":"賛美歌ライブラリはまだありません。サイトの music/ フォルダに mp3 ファイルを置き、music.json に登録してください。","hyBad":"その賛美歌を読み込めませんでした。別の曲をお試しください","hyCredit":"賛美歌：","hy404a":"見つかりません：","hy404b":"（サイトのルートも確認しました）— このファイルはまだアップロードされていません","hyNet":"音声ファイルに接続できません（オフラインですか？）：","hyEmpty":" — ファイルが空です。もう一度アップロードしてください","hyHtml":" — 返ってきたのは音声ではなくウェブページです（多くは 404 ページです）","hyAgain":"見つかりました。もう一度 ▶ を押してください","hyHint":"賛美歌はこのサイトに置かれているので、録画にきちんとミックスできます。各賛美歌のライセンスをお守りください。","bgm":"バックグラウンドミュージック（任意）","bgmPick":"音楽を選ぶ","bgmSwap":"音楽を変更","bgmDel":"音楽を削除","bgmVol":"音楽の音量","bgmNote":"あなたの声の後ろで静かにくり返し流れ、録音を止めると五秒かけてフェードアウトします。","bgmHint":"賛美歌や穏やかな曲を選んでください。見つからないときは、左下の「ブラウズ」を押して、iCloud Drive や「このiPhone内」を探してください。","bgmBad":"音声ファイルではありません。mp3、m4a、wav を選んでください","bgmBig":"ファイルが大きすぎます（25MB 超）。もっと短いものを選んでください","bgmAdded":"音楽を追加しました","bgmNeed":"先にバックグラウンドミュージックを選んでください","volLo":"やわらかく","volMid":"ふつう","volHi":"はっきり","len15":"15秒","len30":"30秒","len60":"1分","lenAll":"曲の全体","recSec":"動画を録る","recVoice":"🎙 声だけ","recCard":"🖼 カード動画","recSelfie":"📷 自撮り付き","recVoiceD":"あなたの声だけを、音声ファイルとして保存します","recCardD":"カードとあなたの声を、動画にします","recSelfieD":"カード、あなたの顔、あなたの声を、動画にします","recIntro":"開始を押して、聖句を声に出して読みましょう。声だけを録ることも、カードと自分の顔を加えて、そのまま誰にでも送れる動画にすることもできます。","recIntroA":"この端末では動画を作れないため、音声のみ録音します。再生中は画面収録をお使いいただけます。","recReady":"開始を押して、心にあることを話してください","recStartV":"録画を開始","recStartS":"自撮り録画を開始","recStartA":"録音を開始","recStop":"停止して完了","recing":"録画中…","recingA":"録音中…","recBusy":"先に録画を止めてください","recTip":"30〜60秒がちょうどよい長さです。聖句を読み、それがあなたにとって何を意味するかを話しましょう。","recDoneV":"動画ができました。分かち合えます","recDoneA":"録音しました。再生したり分かち合ったりできます","rvTitleV":"できました。ご覧ください","rvTitleA":"できました。お聴きください","rvHint":"よければ保存し、もう一度録り直すか、保存せずに削除することもできます。","rvSave":"マイ録音に保存","rvShare":"シェア","rvAgain":"録り直す","rvDrop":"削除","rvDropAsk":"保存せずに削除しますか？","rvDropped":"削除しました。何も保存されていません","rvSaving":"保存中…","rvLeaveAsk":"まだ保存されていません。このまま閉じますか？","saveErr":"保存できませんでした：","recNo":"この端末では録音できません","vidNo":"この端末では動画を作れません","micDeny":"マイクを使えません。アクセスを許可してください","camDeny":"カメラを使えません。アクセスを許可してください","selfieHint":"あなたの顔は右下に丸く表示され、録画しながらカードに合成されます。","mcLen":"ミュージックカードの長さ","mcStart":"話さずに音楽だけ","mcing":"ミュージックカードを作成中…","mcHint":"カードに音楽を合わせた動画です。話す必要はなく、最後の五秒で音楽がフェードアウトします。15秒か30秒ならすぐにでき、「曲の全体」は音楽が終わるまで待ちます。","works":"マイ録音","noWorks":"まだありません。ひとこと録音するか、カードに音楽を合わせてみましょう。","delAsk":"この録音を削除しますか？","deleted":"削除しました","saveIOSv":"メニューの「ビデオを保存」を選ぶと、写真に保存されます","fadingOut":"音楽をフェードアウト中…（もう一度押すとすぐに止まります）"},"ko":{"emptyReply":"응답이 비어 있습니다","verseL":"성경 구절: ","bless":"샤오즈에게 부탁하기","blessing":"샤오즈가 쓰는 중…","blessDone":"샤오즈가 다 썼습니다","blessHint":"직접 쓰셔도 되고, 이 말씀으로 샤오즈에게 짧은 축복의 글을 부탁하셔도 됩니다. 카드는 바로 바뀝니다.","useMine":"내 묵상 사용하기","clearText":"본문 없음","noMine":"이 말씀에는 아직 묵상이 없습니다. 직접 써 보세요","chatErr":"샤오즈에게 연결되지 않습니다. 잠시 후 다시 시도해 주세요.","blessSys":"당신은 '킹덤321 공중 펠로우십'의 영적 동반자 샤오즈입니다. 사용자가 준 성경 구절로, 교회의 형제자매에게 전할 짧고 따뜻한 격려의 글을 한국어로 쓰세요. 먼저 한두 문장으로 이 말씀에 나타난 하나님의 마음을 말하고, 이어서 교회 생활과 일상에 와닿는 한 문장을 쓴 뒤, 축복의 말로 마무리하세요. 모두 세 문장에서 네 문장, 180자 이내로, 말하듯 따뜻하게 쓰고 설교조로 흐르지 않게 하세요. 제목, 목록, 따옴표는 쓰지 말고 성경 구절을 다시 인용하지 마세요. 끝은 '아멘'으로만 맺고, '예수님의 이름으로 기도합니다' 같은 문장은 쓰지 마세요.","twSys":"당신은 '킹덤321 공중 펠로우십'의 샤오즈입니다. 사용자가 준 짧은 축복의 글을 사용자의 요청에 따라 한국어로 고쳐 쓰세요. 고쳐 쓴 본문만 돌려주고, 설명, 제목, 목록, 따옴표는 쓰지 말며 성경 구절을 다시 인용하지 마세요. 말하듯 따뜻하게 쓰고 설교조로 흐르지 않게 하세요. 끝은 '아멘'으로만 맺고, '예수님의 이름으로 기도합니다' 같은 문장은 쓰지 마세요.","twCur":"\n\n현재 글:\n","twHow":"\n\n바꾸는 방법: ","twBtn":"✨ 고쳐 쓰기","twTitle":"어떻게 바꿀까요?","twPh":"또는 직접 말씀해 주세요. 예: 그분의 사역을 위한 기도 한 줄 더하기","twGo":"고쳐 쓰기","twBusy":"샤오즈가 고쳐 쓰는 중…","twDone":"고쳐 썼습니다","twNeed":"카드 글이 아직 비어 있습니다. 먼저 직접 쓰거나 샤오즈에게 부탁해 보세요.","twPicks":"더 짧게|더 길게|더 따뜻하게|더 일상적으로|더 힘 있게|다르게 표현하기","close":"닫기","loading":"불러오는 중…","all":"전체","hyBtn":"🎵 찬송 고르기","hyTitle":"찬송 라이브러리","hyPh":"찬송 찾기…","hyNone":"찾을 수 없습니다. 다른 단어로 찾아보세요","hyPicked":"찬송을 골랐습니다","hyGetting":"찬송을 불러오는 중…","hyNoList":"아직 찬송 라이브러리가 없습니다. 사이트의 music/ 폴더에 mp3 파일을 넣고 music.json에 등록하세요.","hyBad":"그 찬송을 불러올 수 없습니다. 다른 곡을 골라 보세요","hyCredit":"찬송: ","hy404a":"찾을 수 없음: ","hy404b":" (사이트 루트도 확인했습니다) — 이 파일은 아직 업로드되지 않았습니다","hyNet":"오디오 파일에 연결할 수 없습니다(오프라인인가요?): ","hyEmpty":" — 파일이 비어 있습니다. 다시 업로드해 주세요","hyHtml":" — 오디오가 아니라 웹 페이지가 돌아왔습니다(대개 404 페이지입니다)","hyAgain":"찾았습니다. ▶를 한 번 더 눌러 주세요","hyHint":"찬송은 이 사이트에 올려 두었으므로 녹화에 제대로 섞여 들어갑니다. 각 찬송의 저작권 규정을 지켜 주세요.","bgm":"배경 음악(선택)","bgmPick":"음악 고르기","bgmSwap":"음악 바꾸기","bgmDel":"음악 삭제","bgmVol":"음악 음량","bgmNote":"목소리 뒤에서 조용히 반복해서 흐르고, 녹음을 멈추면 5초 동안 서서히 작아집니다.","bgmHint":"찬송이나 잔잔한 곡을 고르세요. 찾을 수 없으면 왼쪽 아래의 ‘둘러보기’를 눌러 iCloud Drive나 ‘나의 iPhone’에서 찾아보세요.","bgmBad":"오디오 파일이 아닙니다. mp3, m4a, wav 중에서 고르세요","bgmBig":"파일이 너무 큽니다(25MB 초과). 더 짧은 것을 고르세요","bgmAdded":"음악을 추가했습니다","bgmNeed":"먼저 배경 음악을 고르세요","volLo":"부드럽게","volMid":"보통","volHi":"또렷하게","len15":"15초","len30":"30초","len60":"1분","lenAll":"곡 전체","recSec":"영상 녹화","recVoice":"🎙 음성만","recCard":"🖼 카드 영상","recSelfie":"📷 셀카 포함","recVoiceD":"목소리만 오디오 파일로 저장합니다","recCardD":"카드와 목소리를 영상으로 만듭니다","recSelfieD":"카드, 얼굴, 목소리를 영상으로 만듭니다","recIntro":"시작을 누르고 말씀을 소리 내어 읽어 보세요. 목소리만 녹음하거나, 카드와 얼굴을 더해 누구에게나 바로 보낼 수 있는 영상으로 만들 수 있습니다.","recIntroA":"이 기기에서는 영상을 만들 수 없어 음성만 녹음합니다. 재생하는 동안 화면 녹화를 사용하셔도 됩니다.","recReady":"시작을 누르고 마음에 있는 말을 해 보세요","recStartV":"녹화 시작","recStartS":"셀카 녹화 시작","recStartA":"녹음 시작","recStop":"멈추고 완료","recing":"녹화 중…","recingA":"녹음 중…","recBusy":"먼저 녹화를 멈추세요","recTip":"30~60초가 좋습니다. 말씀을 읽고, 그 말씀이 나에게 어떤 뜻인지 말해 보세요.","recDoneV":"영상이 완성되었습니다. 나눌 수 있습니다","recDoneA":"녹음했습니다. 재생하거나 나눌 수 있습니다","rvTitleV":"완성되었습니다. 확인해 보세요","rvTitleA":"완성되었습니다. 들어 보세요","rvHint":"마음에 들면 저장하고, 다시 녹화하거나 저장하지 않고 삭제할 수도 있습니다.","rvSave":"내 녹음에 저장","rvShare":"공유","rvAgain":"다시 녹화","rvDrop":"삭제","rvDropAsk":"저장하지 않고 삭제할까요?","rvDropped":"삭제했습니다. 저장된 것이 없습니다","rvSaving":"저장 중…","rvLeaveAsk":"아직 저장하지 않았습니다. 그래도 닫을까요?","saveErr":"저장하지 못했습니다: ","recNo":"이 기기에서는 녹음할 수 없습니다","vidNo":"이 기기에서는 영상을 만들 수 없습니다","micDeny":"마이크를 사용할 수 없습니다. 접근을 허용해 주세요","camDeny":"카메라를 사용할 수 없습니다. 접근을 허용해 주세요","selfieHint":"얼굴이 오른쪽 아래에 동그랗게 나타나며, 녹화하는 동안 카드에 합쳐집니다.","mcLen":"음악 카드 길이","mcStart":"말하지 않고 음악만","mcing":"음악 카드를 만드는 중…","mcHint":"카드에 음악을 입힌 영상입니다. 말할 필요가 없고, 마지막 5초 동안 음악이 서서히 작아집니다. 15초나 30초는 금방 되고, ‘곡 전체’는 음악이 끝날 때까지 기다립니다.","works":"내 녹음","noWorks":"아직 없습니다. 몇 마디 녹음하거나 카드에 음악을 입혀 보세요.","delAsk":"이 녹음을 삭제할까요?","deleted":"삭제했습니다","saveIOSv":"메뉴에서 ‘비디오 저장’을 고르면 사진에 저장됩니다","fadingOut":"음악이 서서히 작아지는 중… (다시 누르면 바로 멈춥니다)"},"id":{"emptyReply":"balasan kosong","verseL":"Ayat: ","bless":"Minta Xiaozhi menulis","blessing":"Xiaozhi sedang menulis…","blessDone":"Xiaozhi sudah menulisnya","blessHint":"Tulislah sendiri, atau minta Xiaozhi menulis berkat singkat dari ayat ini. Kartu langsung ikut berubah.","useMine":"Pakai renungan saya","clearText":"Tanpa teks","noMine":"Belum ada renungan untuk ayat ini — tulislah sendiri","chatErr":"Xiaozhi tidak dapat dihubungi. Silakan coba lagi sebentar lagi.","blessSys":"Anda adalah Xiaozhi, pendamping rohani dari Persekutuan Udara Kerajaan 321. Dari ayat yang diberikan pengguna, tulislah kata penguatan yang singkat dan hangat untuk seorang saudara seiman di gereja. Pertama, sebutkan dalam satu atau dua kalimat isi hati Allah yang tampak dalam ayat ini; lalu satu kalimat yang menyentuh kehidupan bergereja dan keseharian; lalu tutup dengan berkat. Tiga sampai empat kalimat, kurang dari 60 kata. Hangat dan seperti bercakap-cakap, tidak menggurui. Tanpa judul, tanpa poin-poin, tanpa tanda kutip, dan jangan mengutip ayatnya lagi. Tulislah dalam bahasa Indonesia. Akhiri dengan sederhana: \"Amin.\" Jangan menulis \"dalam nama Tuhan Yesus kami berdoa\" atau yang serupa.","twSys":"Anda adalah Xiaozhi dari Persekutuan Udara Kerajaan 321. Tulis ulang berkat singkat yang diberikan pengguna, sesuai petunjuk mereka, dalam bahasa Indonesia. Kembalikan HANYA teks yang sudah ditulis ulang — tanpa penjelasan, tanpa judul, tanpa poin-poin, tanpa tanda kutip, dan jangan mengutip ayatnya lagi. Tetap hangat dan seperti bercakap-cakap, tidak menggurui. Akhiri dengan sederhana: \"Amin.\" Jangan menulis \"dalam nama Tuhan Yesus kami berdoa\" atau yang serupa.","twCur":"\n\nTeks saat ini:\n","twHow":"\n\nCara mengubahnya: ","twBtn":"✨ Ubah","twTitle":"Bagaimana mengubahnya?","twPh":"Atau tulis sendiri, mis. tambahkan satu kalimat doa untuk pelayanannya","twGo":"Tulis ulang","twBusy":"Xiaozhi sedang menulis ulang…","twDone":"Sudah ditulis ulang","twNeed":"Teks kartu masih kosong — tulislah sesuatu dulu, atau minta Xiaozhi menulisnya.","twPicks":"Lebih singkat|Lebih panjang|Lebih hangat|Lebih sehari-hari|Lebih tegas|Ungkapkan dengan cara lain","close":"Tutup","loading":"Memuat…","all":"Semua","hyBtn":"🎵 Pilih pujian","hyTitle":"Pustaka pujian","hyPh":"Cari pujian…","hyNone":"Tidak ditemukan — coba kata lain","hyPicked":"Pujian dipilih","hyGetting":"Memuat pujian…","hyNoList":"Belum ada pustaka pujian. Taruh file mp3 di folder music/ situs ini dan daftarkan di music.json.","hyBad":"Pujian itu tidak dapat dimuat — coba yang lain","hyCredit":"Pujian: ","hy404a":"Tidak ditemukan: ","hy404b":" (root situs juga sudah diperiksa) — file ini belum diunggah","hyNet":"Tidak dapat menjangkau file audio (offline?): ","hyEmpty":" — file kosong, silakan unggah ulang","hyHtml":" — yang kembali adalah halaman web, bukan audio (biasanya halaman 404)","hyAgain":"Ketemu — ketuk ▶ sekali lagi","hyHint":"Pujian disimpan di situs ini sehingga dapat dicampur dengan benar ke dalam rekaman. Mohon hormati lisensi masing-masing pujian.","bgm":"Musik latar (opsional)","bgmPick":"Pilih musik","bgmSwap":"Ganti musik","bgmDel":"Hapus musik","bgmVol":"Volume musik","bgmNote":"Musik berulang pelan di bawah suara Anda; saat Anda berhenti, musik memudar selama lima detik.","bgmHint":"Pilih sebuah pujian atau musik yang lembut. Jika tidak ketemu, ketuk Jelajahi di kiri bawah lalu cari di iCloud Drive atau Di iPhone Saya.","bgmBad":"Itu bukan file audio — pilih mp3, m4a, atau wav","bgmBig":"File terlalu besar (lebih dari 25MB) — pilih yang lebih pendek","bgmAdded":"Musik ditambahkan","bgmNeed":"Pilih musik latar dulu","volLo":"Pelan","volMid":"Sedang","volHi":"Jelas","len15":"15 detik","len30":"30 detik","len60":"1 menit","lenAll":"Seluruh lagu","recSec":"Rekam video","recVoice":"🎙 Suara saja","recCard":"🖼 Video kartu","recSelfie":"📷 Dengan selfie","recVoiceD":"Hanya suara Anda, disimpan sebagai file audio","recCardD":"Kartu ditambah suara Anda, dijadikan video","recSelfieD":"Kartu, wajah, dan suara Anda, dijadikan video","recIntro":"Ketuk mulai lalu bacakan ayatnya dengan suara keras. Rekam suara saja, atau tambahkan kartu dan wajah Anda, dan jadilah video yang bisa langsung dikirim kepada siapa pun.","recIntroA":"Perangkat ini tidak dapat membuat video, jadi hanya merekam audio. Anda dapat memakai Rekam Layar saat diputar.","recReady":"Ketuk mulai dan ucapkan isi hati Anda","recStartV":"Mulai merekam","recStartS":"Mulai rekam selfie","recStartA":"Mulai merekam","recStop":"Berhenti dan selesai","recing":"Merekam…","recingA":"Merekam…","recBusy":"Hentikan rekaman dulu","recTip":"30–60 detik sudah pas: bacakan ayatnya, lalu katakan apa artinya bagi Anda.","recDoneV":"Video Anda siap dibagikan","recDoneA":"Sudah terekam — Anda dapat memutar atau membagikannya","rvTitleV":"Ini hasilnya — silakan lihat","rvTitleA":"Ini hasilnya — silakan dengarkan","rvHint":"Simpan jika Anda puas, rekam ulang, atau hapus tanpa menyimpan.","rvSave":"Simpan ke rekaman saya","rvShare":"Bagikan","rvAgain":"Rekam ulang","rvDrop":"Hapus","rvDropAsk":"Hapus tanpa menyimpan?","rvDropped":"Dihapus — tidak ada yang disimpan","rvSaving":"Menyimpan…","rvLeaveAsk":"Ini belum disimpan — tetap ditutup?","saveErr":"Tidak dapat menyimpan: ","recNo":"Perangkat ini tidak dapat merekam audio","vidNo":"Perangkat ini tidak dapat membuat video","micDeny":"Mikrofon tidak tersedia — mohon izinkan aksesnya","camDeny":"Kamera tidak tersedia — mohon izinkan aksesnya","selfieHint":"Wajah Anda muncul dalam lingkaran di kanan bawah, digabung saat Anda merekam.","mcLen":"Panjang kartu musik","mcStart":"Tanpa bicara — musik saja","mcing":"Membuat kartu musik Anda…","mcHint":"Kartu yang diiringi musik, tidak perlu berbicara; musik memudar selama lima detik terakhir. 15 atau 30 detik cepat selesai; “Seluruh lagu” menunggu musik selesai.","works":"Rekaman saya","noWorks":"Belum ada. Rekamlah beberapa kata, atau iringi kartu dengan musik.","delAsk":"Hapus rekaman ini?","deleted":"Dihapus","saveIOSv":"Pilih “Simpan Video” di menu dan video masuk ke foto Anda","fadingOut":"Musik memudar… (ketuk lagi untuk berhenti sekarang)"},"ceb":{"emptyReply":"walay sulod ang tubag","verseL":"Bersikulo: ","bless":"Pasulata si Xiaozhi","blessing":"Nagsulat si Xiaozhi…","blessDone":"Nahuman na ni Xiaozhi ang pagsulat","blessHint":"Sulati kini sa imong kaugalingon, o pasulata si Xiaozhi og mubo nga panalangin gikan niini nga bersikulo. Mausab dayon ang kard.","useMine":"Gamita ang akong pamalandong","clearText":"Walay teksto","noMine":"Wala pay pamalandong alang niini nga bersikulo — sulati sa imong kaugalingon","chatErr":"Dili maabot si Xiaozhi. Palihog sulayi pag-usab unya.","blessSys":"Ikaw si Xiaozhi, usa ka espirituhanong kauban gikan sa Kingdom 321 Air Fellowship. Gikan sa bersikulo nga gihatag sa tiggamit, pagsulat og mubo ug mainiton nga pulong sa pagdasig alang sa usa ka igsoon sa simbahan. Una, isulti sa usa o duha ka tudling kung unsay kasingkasing sa Dios nga makita niini nga bersikulo; dayon usa ka tudling nga mohikap sa kinabuhi sa simbahan ug adlaw-adlaw; dayon tapuson sa usa ka panalangin. Tulo hangtod upat ka tudling, ubos sa 60 ka pulong. Mainiton ug natural nga pagsulti, dili nagsermon. Walay titulo, walay lista, walay kinutlo nga marka, ug ayaw na usab kutloa ang bersikulo. Isulat sa Cebuano (Binisaya). Tapuson sa yano: \"Amen.\" Ayaw isulat ang \"sa ngalan ni Ginoong Jesus kami nag-ampo\" o susama niini.","twSys":"Ikaw si Xiaozhi gikan sa Kingdom 321 Air Fellowship. Isulat pag-usab sa Cebuano (Binisaya) ang mubo nga panalangin nga gihatag sa tiggamit, subay sa iyang panudlo. Ibalik LANG ang gisulat pag-usab nga teksto — walay pagpatin-aw, walay titulo, walay lista, walay kinutlo nga marka, ug ayaw na usab kutloa ang bersikulo. Himoa nga mainiton ug natural pagsulti, dili nagsermon. Tapuson sa yano: \"Amen.\" Ayaw isulat ang \"sa ngalan ni Ginoong Jesus kami nag-ampo\" o susama niini.","twCur":"\n\nKasamtangang teksto:\n","twHow":"\n\nUnsaon pagbag-o: ","twBtn":"✨ Usba","twTitle":"Unsaon pagbag-o?","twPh":"O isulti sa imong kaugalingon, pananglitan: dugangi og usa ka linya nga pag-ampo alang sa iyang ministeryo","twGo":"Isulat pag-usab","twBusy":"Nagsulat pag-usab si Xiaozhi…","twDone":"Nasulat na pag-usab","twNeed":"Walay sulod pa ang teksto sa kard — sulat una og usa, o pasulata si Xiaozhi.","twPicks":"Mas mubo|Mas taas|Mas mainiton|Mas adlaw-adlaw|Mas kusganon|Ingna sa laing paagi","close":"Sira","loading":"Nagkarga…","all":"Tanan","hyBtn":"🎵 Pagpili og himno","hyTitle":"Librarya sa himno","hyPh":"Pangita og himno…","hyNone":"Wala makit-i — sulayi ang laing pulong","hyPicked":"Napili ang himno","hyGetting":"Gikarga ang himno…","hyNoList":"Wala pay librarya sa himno. Ibutang ang mga mp3 sa music/ nga folder niini nga site ug ilista sa music.json.","hyBad":"Wala makarga ang maong himno — sulayi ang lain","hyCredit":"Himno: ","hy404a":"Wala makit-i: ","hy404b":" (gisusi usab ang root sa site) — kini nga file wala pa ma-upload","hyNet":"Dili maabot ang audio file (offline?): ","hyEmpty":" — walay sulod ang file, palihog i-upload pag-usab","hyHtml":" — web page ang gibalik, dili audio (kasagaran 404 nga panid)","hyAgain":"Nakit-an na — tapuka ang ▶ sa makausa pa","hyHint":"Ang mga himno gibutang niini nga site aron maayo kining maisagol sa mga pagrekord. Palihog respetoha ang lisensya sa matag himno.","bgm":"Musika sa likod (kapilian)","bgmPick":"Pagpili og musika","bgmSwap":"Ilisi ang musika","bgmDel":"Tangtanga ang musika","bgmVol":"Gahum sa musika","bgmNote":"Hinay kining mag-balik-balik sa ilalom sa imong tingog; kung mohunong ka, hinayhinay kining mawala sulod sa lima ka segundo.","bgmHint":"Pagpili og himno o malumo nga musika. Kung dili nimo makita, tapuka ang Browse sa ubos nga wala ug pangitaa sa iCloud Drive o On My iPhone.","bgmBad":"Dili kini audio file — pagpili og mp3, m4a o wav","bgmBig":"Dako ra kaayo kining file (sobra sa 25MB) — pagpili og mas mubo","bgmAdded":"Naidugang ang musika","bgmNeed":"Pagpili una og musika sa likod","volLo":"Hinay","volMid":"Tunga-tunga","volHi":"Tin-aw","len15":"15 segundo","len30":"30 segundo","len60":"1 minuto","lenAll":"Tibuok kanta","recSec":"Pagrekord og video","recVoice":"🎙 Tingog lang","recCard":"🖼 Video sa kard","recSelfie":"📷 Uban ang selfie","recVoiceD":"Imong tingog lang, gitipigan isip audio file","recCardD":"Ang kard ug imong tingog, himoon nga video","recSelfieD":"Ang kard, imong nawong ug imong tingog, himoon nga video","recIntro":"Tapuka ang sugod ug basaha og kusog ang bersikulo. Irekord ang imong tingog lang, o dugangi og kard ug imong nawong, ug mahimo kining video nga mahimo nimong ipadala dayon bisan kang kinsa.","recIntroA":"Dili makahimo og video kini nga aparato, mao nga audio lang ang marekord. Mahimo nimong gamiton ang Screen Recording samtang gipatukar.","recReady":"Tapuka ang sugod ug isulti ang anaa sa imong kasingkasing","recStartV":"Sugdi ang pagrekord","recStartS":"Sugdi ang pagrekord og selfie","recStartA":"Sugdi ang pagrekord","recStop":"Undang ug tapuson","recing":"Nagarekord…","recingA":"Nagarekord…","recBusy":"Undanga una ang pagrekord","recTip":"Maayo na ang 30–60 ka segundo: basaha ang bersikulo, dayon isulti kung unsay kahulogan niini kanimo.","recDoneV":"Andam na ang imong video aron ipaambit","recDoneA":"Narekord na — mahimo nimo kining patukaron o ipaambit","rvTitleV":"Ania na — tan-awa","rvTitleA":"Ania na — paminawa","rvHint":"Tipigi kung kontento ka, irekord pag-usab, o papasa nga dili tipigan.","rvSave":"Tipigi sa akong mga rekording","rvShare":"Ipaambit","rvAgain":"Irekord pag-usab","rvDrop":"Papasa","rvDropAsk":"Papason nga dili tipigan?","rvDropped":"Napapas — wala'y natipigan","rvSaving":"Gitipigan…","rvLeaveAsk":"Wala pa kini matipigi — sirad-an gihapon?","saveErr":"Wala matipigi: ","recNo":"Dili makarekord og audio kini nga aparato","vidNo":"Dili makahimo og video kini nga aparato","micDeny":"Dili magamit ang mikropono — palihog tugoti ang access","camDeny":"Dili magamit ang kamera — palihog tugoti ang access","selfieHint":"Ang imong nawong makita sa lingin sa ubos nga tuo, ug maisagol samtang nagarekord ka.","mcLen":"Gitas-on sa kard sa musika","mcStart":"Walay sulti — musika lang","mcing":"Gihimo ang imong kard sa musika…","mcHint":"Ang kard nga adunay musika, dili na kinahanglan magsulti; hinayhinay nga mawala ang musika sa katapusang lima ka segundo. Dali ra ang 15 o 30 segundo; ang “Tibuok kanta” maghulat hangtod mahuman ang musika.","works":"Akong mga rekording","noWorks":"Wala pa. Pagrekord og pipila ka pulong, o butangi og musika ang kard.","delAsk":"Papason kini nga rekording?","deleted":"Napapas","saveIOSv":"Pilia ang “Save Video” sa menu ug moadto kini sa imong mga litrato","fadingOut":"Hinayhinay nga nawala ang musika… (tapuka pag-usab aron mohunong dayon)"}};
const JK = () => { const l = (document.documentElement.getAttribute('lang') || '').toLowerCase(); return l.indexOf('ja') === 0 ? 'ja' : (l.indexOf('ko') === 0 ? 'ko' : (l.indexOf('ceb') === 0 ? 'ceb' : (l.indexOf('id') === 0 ? 'id' : ''))); };
const LATX = () => JK() === 'id' || JK() === 'ceb';
const PAR = x => LATX() ? ' (' + x + ')' : '（' + x + '）';
const M = k => { const d = MI[JK() || L()] || MI.zh; return d[k] != null ? d[k] : (MI.zh[k] != null ? MI.zh[k] : k); };
const MUSIC_JSON = '../bible/music.json', MUSIC_DIR = '../bible/';
const CHAT_RETRY = [900, 1800];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const toast2 = (m, ms) => { toast(m); if (ms) { clearTimeout(toast.h); toast.h = setTimeout(() => { const t = $('#toast'); if (t) t.className = 'toast'; }, ms); } };

(function css() {
  if ($('#mxcss')) return;
  const s = document.createElement('style'); s.id = 'mxcss';
  s.textContent = '.recdot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#D23B3B;margin-right:6px;vertical-align:middle;animation:mxblink 1s infinite}@keyframes mxblink{50%{opacity:.25}}' +
    '.mxtm{font-family:var(--serif);font-size:30px;margin:6px 0;text-align:center}' +
    '.mxst{text-align:center;font-size:.9em;color:var(--mute)}' +
    '.btn.danger{background:#C0392B;border-color:#C0392B;color:#fff}.btn.block{display:flex;width:100%;margin-top:8px}' +
    '.hymnrow{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid var(--line);cursor:pointer}.hymnrow:last-child{border-bottom:0}' +
    '.hymnplay{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--soft);flex:none;cursor:pointer;font-size:14px}' +
    '.hymnrow .meta{flex:1;min-width:0}.hymnrow .t{font-weight:600}.hymnrow .s{font-size:.8em;color:var(--mute)}.hymnrow .chev{color:var(--mute)}' +
    '.mxwork{padding:10px 0;border-bottom:1px solid var(--line)}.mxwork:last-child{border-bottom:0}.mxwork .q{font-family:var(--serif);line-height:1.6}' +
    '.mxwork .m{display:flex;justify-content:space-between;align-items:center;font-size:.82em;color:var(--mute);margin-top:4px}' +
    '.mxwork .m button{border:1px solid var(--line);background:var(--card);border-radius:10px;min-width:38px;height:32px;margin-left:6px;cursor:pointer}' +
    '.mxself{width:150px;height:150px;border-radius:50%;object-fit:cover;transform:scaleX(-1);border:3px solid var(--gold);background:#000}' +
    '.mxnote-acts{display:flex;flex-wrap:wrap;gap:8px;margin:-4px 0 6px}';
  document.head.appendChild(s);
})();

function mx_u32(b,p){return b[p]*16777216+b[p+1]*65536+b[p+2]*256+b[p+3];}
function mx_i32(b,p){const v=mx_u32(b,p);return v>=2147483648?v-4294967296:v;}
function mx_u64(b,p){return mx_u32(b,p)*4294967296+mx_u32(b,p+4);}
function mx_typ(b,p){return String.fromCharCode(b[p],b[p+1],b[p+2],b[p+3]);}

function mx_boxes(b,start,end){
  const out=[];let p=start;
  while(p+8<=end){
    let size=mx_u32(b,p),hs=8;
    if(size===1){size=mx_u64(b,p+8);hs=16;}
    else if(size===0)size=end-p;
    if(size<8||p+size>end)break;
    out.push({type:mx_typ(b,p+4),start:p,size:size,hs:hs,body:p+hs,end:p+size});
    p+=size;
  }
  return out;
}
function mx_find(list,t){return list.filter(x=>x.type===t);}
function mx_one(list,t){const r=mx_find(list,t);return r.length?r[0]:null;}
function mx_children(b,mx_box){return mx_boxes(b,mx_box.body,mx_box.end);}

function mx_parseTrun(b,tr,tfhd,baseOffset){
  const flags=mx_u32(b,tr.body)&0xffffff;
  const cnt=mx_u32(b,tr.body+4);
  let p=tr.body+8;
  let dataOff=0;
  if(flags&0x1){dataOff=mx_i32(b,p);p+=4;}
  let firstFlags=null;
  if(flags&0x4){firstFlags=mx_u32(b,p);p+=4;}
  const samples=[];
  let off=baseOffset+dataOff;
  for(let i=0;i<cnt;i++){
    let dur=tfhd.defDur, size=tfhd.defSize, fl=tfhd.defFlags, cto=0;
    if(flags&0x100){dur=mx_u32(b,p);p+=4;}
    if(flags&0x200){size=mx_u32(b,p);p+=4;}
    if(flags&0x400){fl=mx_u32(b,p);p+=4;}
    if(flags&0x800){cto=mx_i32(b,p);p+=4;}
    if(i===0&&firstFlags!==null)fl=firstFlags;
    samples.push({off:off,size:size,dur:dur,cto:cto,sync:!(fl&0x10000)});
    off+=size;
  }
  return {samples:samples,dataOff:dataOff};
}

function mx_parseTfhd(b,mx_box){
  const flags=mx_u32(b,mx_box.body)&0xffffff;
  const trackId=mx_u32(b,mx_box.body+4);
  let p=mx_box.body+8;
  let base=null;
  if(flags&0x1){base=mx_u64(b,p);p+=8;}
  if(flags&0x2){p+=4;}
  let defDur=0,defSize=0,defFlags=0;
  if(flags&0x8){defDur=mx_u32(b,p);p+=4;}
  if(flags&0x10){defSize=mx_u32(b,p);p+=4;}
  if(flags&0x20){defFlags=mx_u32(b,p);p+=4;}
  return {trackId:trackId,base:base,defDur:defDur,defSize:defSize,defFlags:defFlags,
          defaultBaseIsMoof:!!(flags&0x020000),hasBase:!!(flags&0x1)};
}

/* ---- 產生 mx_box ---- */
function mx_box(type,...parts){
  let len=8;parts.forEach(p=>len+=p.length);
  const head=new Uint8Array(8);
  head[0]=(len>>>24)&255;head[1]=(len>>>16)&255;head[2]=(len>>>8)&255;head[3]=len&255;
  for(let i=0;i<4;i++)head[4+i]=type.charCodeAt(i);
  const out=new Uint8Array(len);out.set(head,0);
  let p=8;parts.forEach(x=>{out.set(x,p);p+=x.length;});
  return out;
}
function mx_b32(v){return new Uint8Array([(v>>>24)&255,(v>>>16)&255,(v>>>8)&255,v&255]);}
function mx_b64(v){const hi=Math.floor(v/4294967296),lo=v>>>0;
  return new Uint8Array([(hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,
                         (lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255]);}
function mx_cat(arr){let n=0;arr.forEach(a=>n+=a.length);const o=new Uint8Array(n);let p=0;
  arr.forEach(a=>{o.set(a,p);p+=a.length;});return o;}

function mx_remux(bytes){
  const b=bytes;
  const top=mx_boxes(b,0,b.length);
  const ftyp=mx_one(top,"ftyp");
  const moov=mx_one(top,"moov");
  if(!moov)throw new Error("no moov");
  const moofs=mx_find(top,"moof");
  if(!moofs.length)return null;              /* 不是分段 MP4，不用處理 */

  const mvBoxes=mx_children(b,moov);
  const mvhd=mx_one(mvBoxes,"mvhd");
  const mvTimescale=mx_u32(b,mvhd.body+(b[mvhd.body]===1?20:12));
  const traks=mx_find(mvBoxes,"trak");

  /* 收集每個 track 的所有 sample */
  const tracks={};
  traks.forEach(tk=>{
    const tkhd=mx_one(mx_children(b,tk),"tkhd");
    const v=b[tkhd.body];
    const id=mx_u32(b,tkhd.body+(v===1?20:12));
    tracks[id]={trak:tk,samples:[]};
  });

  moofs.forEach(mf=>{
    const trafs=mx_find(mx_children(b,mf),"traf");
    trafs.forEach(tf=>{
      const tfc=mx_children(b,tf);
      const tfhdBox=mx_one(tfc,"tfhd");
      if(!tfhdBox)return;
      const tfhd=mx_parseTfhd(b,tfhdBox);
      const t=tracks[tfhd.trackId];
      if(!t)return;
      /* 基準位移：預設是 moof 起點（default-base-is-moof） */
      const base=tfhd.hasBase?tfhd.base:mf.start;
      let running=null;
      mx_find(tfc,"trun").forEach(tr=>{
        const flags=mx_u32(b,tr.body)&0xffffff;
        const hasOff=!!(flags&0x1);
        const r=mx_parseTrun(b,tr,tfhd,hasOff?base:(running===null?base:running));
        r.samples.forEach(s=>t.samples.push(s));
        if(r.samples.length){
          const last=r.samples[r.samples.length-1];
          running=last.off+last.size;
        }
      });
    });
  });

  /* 依序把 sample 資料集中成一個 mdat */
  const order=[];
  Object.keys(tracks).forEach(id=>{
    tracks[id].samples.forEach((s,i)=>order.push({id:+id,i:i,off:s.off,size:s.size}));
  });
  order.sort((a,b2)=>a.off-b2.off);
  let mdatSize=0;order.forEach(o=>mdatSize+=o.size);

  const newOff={};
  let cur=0;
  order.forEach(o=>{
    if(!newOff[o.id])newOff[o.id]=[];
    newOff[o.id][o.i]=cur;cur+=o.size;
  });

  /* ---- 為每個 track 重建 stbl ---- */
  function buildStbl(id,stblOld,mediaTimescale){
    const ss=tracks[id].samples;
    const offs=newOff[id]||[];
    const old=mx_children(b,stblOld);
    const keep=[];
    ["stsd"].forEach(t=>{const x=mx_one(old,t);if(x)keep.push(b.slice(x.start,x.end));});

    /* stts */
    const stts=[];
    let runDur=-1,runCnt=0;
    ss.forEach(s=>{
      if(s.dur===runDur){runCnt++;}
      else{if(runCnt)stts.push([runCnt,runDur]);runDur=s.dur;runCnt=1;}
    });
    if(runCnt)stts.push([runCnt,runDur]);
    const sttsBody=[mx_b32(0),mx_b32(stts.length)];
    stts.forEach(e=>{sttsBody.push(mx_b32(e[0]));sttsBody.push(mx_b32(e[1]));});
    keep.push(mx_box("stts",mx_cat(sttsBody)));

    /* ctts（若有 composition offset） */
    if(ss.some(s=>s.cto!==0)){
      const ctts=[];let rv=null,rc=0;
      ss.forEach(s=>{if(s.cto===rv){rc++;}else{if(rc)ctts.push([rc,rv]);rv=s.cto;rc=1;}});
      if(rc)ctts.push([rc,rv]);
      const body=[new Uint8Array([1,0,0,0]),mx_b32(ctts.length)];
      ctts.forEach(e=>{body.push(mx_b32(e[0]));body.push(mx_b32(e[1]>>>0));});
      keep.push(mx_box("ctts",mx_cat(body)));
    }

    /* stss（關鍵影格）*/
    const syncs=[];
    ss.forEach((s,i)=>{if(s.sync)syncs.push(i+1);});
    if(syncs.length&&syncs.length!==ss.length){
      const body=[mx_b32(0),mx_b32(syncs.length)];
      syncs.forEach(v=>body.push(mx_b32(v)));
      keep.push(mx_box("stss",mx_cat(body)));
    }

    /* stsc：每個 sample 自成一個 chunk，最單純也最不會出錯 */
    keep.push(mx_box("stsc",mx_cat([mx_b32(0),mx_b32(1),mx_b32(1),mx_b32(1),mx_b32(1)])));

    /* stsz */
    const szBody=[mx_b32(0),mx_b32(0),mx_b32(ss.length)];
    ss.forEach(s=>szBody.push(mx_b32(s.size)));
    keep.push(mx_box("stsz",mx_cat(szBody)));

    /* co64：用 64 位元，長度固定，才好兩段式計算位移 */
    const coBody=[mx_b32(0),mx_b32(ss.length)];
    ss.forEach((s,i)=>coBody.push(mx_b64(offs[i]||0)));
    keep.push({__co:true,data:mx_cat(coBody),count:ss.length});

    return keep;
  }

  /* 兩段式：先算出 moov 長度，再填入真正的 chunk 位移 */
  function assemble(mdatStart){
    const newTraks=[];
    traks.forEach(tk=>{
      const tkc=mx_children(b,tk);
      const tkhd=mx_one(tkc,"tkhd");
      const v=b[tkhd.body];
      const id=mx_u32(b,tkhd.body+(v===1?20:12));
      const mdia=mx_one(tkc,"mdia");
      const mdc=mx_children(b,mdia);
      const mdhd=mx_one(mdc,"mdhd");
      const mv=b[mdhd.body];
      const mts=mx_u32(b,mdhd.body+(mv===1?20:12));
      const ss=tracks[id].samples;
      let dur=0;ss.forEach(s=>dur+=s.dur);

      /* tkhd：填入 movie timescale 的時長 */
      const tkhdBuf=b.slice(tkhd.start,tkhd.end);
      const mvDur=Math.round(dur/mts*mvTimescale);
      if(v===1)writeU64(tkhdBuf,tkhd.body-tkhd.start+28,mvDur);
      else writeU32(tkhdBuf,tkhd.body-tkhd.start+20,mvDur);

      /* mdhd：填入 media timescale 的時長 */
      const mdhdBuf=b.slice(mdhd.start,mdhd.end);
      if(mv===1)writeU64(mdhdBuf,mdhd.body-mdhd.start+24,dur);
      else writeU32(mdhdBuf,mdhd.body-mdhd.start+16,dur);

      const minf=mx_one(mdc,"minf");
      const mic=mx_children(b,minf);
      const stbl=mx_one(mic,"stbl");
      const parts=buildStbl(id,stbl,mts);
      const stblParts=parts.map(x=>x.__co?mx_box("co64",x.data):x);
      const newStbl=mx_box("stbl",...stblParts);
      const minfParts=mic.map(x=>x.type==="stbl"?newStbl:b.slice(x.start,x.end));
      const newMinf=mx_box("minf",...minfParts);
      const mdiaParts=mdc.map(x=>x.type==="minf"?newMinf:(x.type==="mdhd"?mdhdBuf:b.slice(x.start,x.end)));
      const newMdia=mx_box("mdia",...mdiaParts);
      const trakParts=tkc.filter(x=>x.type!=="edts").map(x=>
        x.type==="mdia"?newMdia:(x.type==="tkhd"?tkhdBuf:b.slice(x.start,x.end)));
      newTraks.push(mx_box("trak",...trakParts));
    });

    /* mvhd：填入整體時長 */
    let maxDur=0;
    Object.keys(tracks).forEach(id=>{
      const tk=tracks[id];const trak=tk.trak;
      const mdhd=mx_one(mx_children(b,mx_one(mx_children(b,trak),"mdia")),"mdhd");
      const mv=b[mdhd.body];
      const mts=mx_u32(b,mdhd.body+(mv===1?20:12));
      let d=0;tk.samples.forEach(s=>d+=s.dur);
      maxDur=Math.max(maxDur,Math.round(d/mts*mvTimescale));
    });
    const mvhdBuf=b.slice(mvhd.start,mvhd.end);
    if(b[mvhd.body]===1)writeU64(mvhdBuf,mvhd.body-mvhd.start+24,maxDur);
    else writeU32(mvhdBuf,mvhd.body-mvhd.start+16,maxDur);

    return mx_box("moov",mvhdBuf,...newTraks);
  }

  function writeU32(buf,p,v){buf[p]=(v>>>24)&255;buf[p+1]=(v>>>16)&255;buf[p+2]=(v>>>8)&255;buf[p+3]=v&255;}
  function writeU64(buf,p,v){const hi=Math.floor(v/4294967296),lo=v>>>0;
    writeU32(buf,p,hi);writeU32(buf,p+4,lo);}

  const ftypBuf=ftyp?b.slice(ftyp.start,ftyp.end)
                    :mx_box("ftyp",mx_strBytes("isom"),mx_b32(512),mx_strBytes("isomiso2avc1mp41"));
  const pass1=assemble(0);
  const mdatStart=ftypBuf.length+pass1.length+16;   /* 16 = mdat 的 64 位元表頭 */
  Object.keys(newOff).forEach(id=>{
    newOff[id]=newOff[id].map(v=>v+mdatStart);
  });
  const moovNew=assemble(mdatStart);

  /* 組出 mdat（64 位元長度） */
  const mdatHead=new Uint8Array(16);
  mdatHead[3]=1;
  "mdat".split("").forEach((c,i)=>mdatHead[4+i]=c.charCodeAt(0));
  const total=mdatSize+16;
  const hi=Math.floor(total/4294967296),lo=total>>>0;
  writeU32(mdatHead,8,hi);writeU32(mdatHead,12,lo);

  const out=new Uint8Array(ftypBuf.length+moovNew.length+16+mdatSize);
  let p=0;
  out.set(ftypBuf,p);p+=ftypBuf.length;
  out.set(moovNew,p);p+=moovNew.length;
  out.set(mdatHead,p);p+=16;
  order.forEach(o=>{out.set(b.subarray(o.off,o.off+o.size),p);p+=o.size;});
  return out;
}
function mx_strBytes(s){const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}

/* 只處理分段 MP4；其他格式或失敗時原封不動回傳，不影響既有流程 */
async function fixVideoBlob(blob, mime){
  try{
    if (!blob || !/mp4/i.test(mime || blob.type || '')) return blob;
    const buf = new Uint8Array(await blob.arrayBuffer());
    const out = mx_remux(buf);
    if (!out || !out.length) return blob;
    return new Blob([out], { type:'video/mp4' });
  }catch(e){ return blob; }
}


/* ================= 小智寫祝福／改一改 ================= */
let blessBusy = false;
function cardRef() { return (studio && studio.ref) || ''; }
function whoLine() {
  const who = trim(S.card && S.card.to);
  if (!who) return '';
  return JK() === 'ja' ? '\nこの言葉は「' + who + '」さんへのものです。その方に直接語りかけるように書き、呼びかけの言葉はもう一度書かないでください。'
       : JK() === 'ko' ? '\n이 글은 "' + who + '"님께 드리는 것입니다. 그분께 직접 말하듯 쓰되, 호칭은 다시 쓰지 마세요.'
       : JK() === 'id' ? '\nTulisan ini ditujukan kepada "' + who + '" — berbicaralah langsung kepadanya, tetapi jangan menulis ulang salamnya.'
       : JK() === 'ceb' ? '\nGisulat kini alang kang "' + who + '" — sultihi siya direkta, apan ayaw na usab isulat ang pagbati.'
       : isEN() ? '\nThis is written for "' + who + '" — speak directly to them, but do not repeat the greeting.'
       : isZS() ? '\n这段话是写给“' + who + '”的，请直接对他说话，但不要再写一次称呼。'
       : '\n這段話是寫給「' + who + '」的，請直接對他說話，但不要再寫一次稱呼。';
}
// 祝福結尾只留「阿們」：拿掉「奉主耶穌（基督）的名禱告／祈求／求」等字句（繁簡英）
function amenOnly(t) {
  return t.replace(/[，,。\s]*(?:我們|我们)?(?:奉|靠著|靠着)(?:主)?耶(?:穌|稣)(?:基督)?(?:的)?(?:聖名|圣名|名)(?:禱告|祷告|祈求|求|祝福)?(?:[，,。、！!\s]*)(?=(?:阿們|阿们)|$)/g, '。')
    .replace(/[,.\s]*(?:we pray )?in (?:(?:the )?(?:holy )?name of (?:the Lord )?Jesus(?: Christ)?|Jesus['’]?s? name)(?:,? we pray)?[,.\s]*(?=Amen|$)/gi, '. ')
    .replace(/[、,，。\s]*(?:主)?イエス(?:・キリスト)?の(?:御名|名)(?:によって|により|で)(?:お?祈り(?:いたします|します)|お?願い(?:いたします|します)|祈ります)?[、。\s]*(?=アーメン|$)/g, '。')
    .replace(/[,，.\s]*(?:주)?\s*예수(?:님|\s*그리스도)?(?:의)?\s*(?:이름|이름으로|이름을\s*의지하여)(?:으로|으로\s*기도합니다|으로\s*간구합니다)?(?:\s*기도(?:합니다|드립니다)|\s*간구합니다)?[,.\s]*(?=아멘|$)/g, '. ')
    .replace(/[,.\s]*(?:kami berdoa )?(?:di )?dalam nama (?:Tuhan )?Yesus(?: Kristus)?(?:,? kami berdoa)?[,.\s]*(?=Amin|$)/gi, '. ')
    .replace(/[,.\s]*(?:sa|ug) ngalan ni (?:Ginoong |Ginoo )?Jesus(?: Kristo)?(?:,? (?:kami|kita) (?:nag-ampo|nag-ampo kami|nag-ampo kita|mag-ampo))?[,.\s]*(?=Amen|$)/gi, '. ')
    .replace(/。+\s*(阿們|阿们)/g, '。$1').replace(/^。/, '').replace(/\.\s+Amen/g, '. Amen').replace(/\.\s+Amin/g, '. Amin').trim();
}
async function aiOnce(sys, ask) {
  let out = '', why = '';
  for (let a = 0; a <= CHAT_RETRY.length; a++) {
    try {
      const r = await fetch(SVC.xz, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: SVC.model, max_tokens: 600, system: sys, messages: [{ role: 'user', content: ask }] }) });
      if (!r.ok) throw new Error('http ' + r.status);
      out = extractReply(await r.json().catch(() => null));
      if (!out) why = M('emptyReply');
      break;
    } catch (e) {
      why = (e && e.message) ? String(e.message) : 'network';
      if (a === CHAT_RETRY.length) break;
      await sleep(CHAT_RETRY[a]);
    }
  }
  return { out: out ? amenOnly(out.replace(/[*#>`]/g, '').replace(/^「|」$/g, '').trim()) : '', why };
}
function setNote(txt) {
  studio.n = txt;
  const ta = $('#app [data-c="n"]'); if (ta) ta.value = txt;
  renderCard();
}
function verseAsk() { return M('verseL') + studio.t + (JK() === 'ko' || JK() === 'id' || JK() === 'ceb' ? ' (' + cardRef() + ')' : '（' + cardRef() + '）') + whoLine(); }
async function blessWrite() {
  if (blessBusy || !studio) return;
  blessBusy = true;
  const btn = $('#mxBless'); if (btn) { btn.disabled = true; btn.textContent = M('blessing'); }
  const r = await aiOnce(M('blessSys'), verseAsk());
  blessBusy = false;
  if (btn) { btn.disabled = false; btn.textContent = '✍️ ' + M('bless'); }
  if (r.out) { setNote(r.out); toast(M('blessDone')); }
  else toast2(M('chatErr') + (r.why ? PAR(r.why) : ''), 4000);
}
async function noteRewrite(instr) {
  if (blessBusy || !studio) return;
  const cur = trim(studio.n);
  if (!cur) { toast2(M('twNeed'), 4200); return; }
  blessBusy = true;
  const go = $('#twGo'); if (go) { go.disabled = true; go.textContent = M('twBusy'); }
  const ask = verseAsk() + M('twCur') + cur + M('twHow') + instr;
  const r = await aiOnce(M('twSys'), ask);
  blessBusy = false;
  if (r.out) { closeHSheet(); setNote(r.out); toast(M('twDone')); }
  else { if (go) { go.disabled = false; go.textContent = M('twGo'); } toast2(M('chatErr') + (r.why ? PAR(r.why) : ''), 4000); }
}
function openTweak() {
  if (!studio) return;
  if (!trim(studio.n)) { toast2(M('twNeed'), 4200); return; }
  const picks = M('twPicks').split('|');
  const m = openHSheet('<div class="sheet-title">' + esc(M('twTitle')) + '</div>' +
    '<div class="chips" style="flex-wrap:wrap" id="twPick">' + picks.map(p => '<button class="chip" data-q="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>' +
    '<input type="text" id="twOwn" placeholder="' + esc(M('twPh')) + '" style="margin-top:10px">' +
    '<div class="sheet-acts" style="margin-top:12px"><button class="btn pri" id="twGo">' + esc(M('twGo')) + '</button><button class="btn" id="twClose">' + esc(M('close')) + '</button></div>');
  m.onclick = e => { if (e.target === m && !blessBusy) closeHSheet(); };
  $('#twClose').onclick = () => { if (!blessBusy) closeHSheet(); };
  const own = $('#twOwn');
  $$('#twPick button').forEach(b => b.onclick = () => { $$('#twPick button').forEach(x => x.classList.toggle('on', x === b)); own.value = ''; });
  $('#twGo').onclick = () => { const p = $('#twPick button.on'); noteRewrite(trim(own.value) || (p ? p.getAttribute('data-q') : picks[0])); };
}

/* ================= 背景音樂與詩歌庫 ================= */
let bgmBlob = null, bgmName = '', bgmCredit = '', bgmVol = 0.22, mcLen = 30;
const BGM_VOLS = [[0.12, 'volLo'], [0.22, 'volMid'], [0.38, 'volHi']];
const MC_LENS = [[15, 'len15'], [30, 'len30'], [60, 'len60'], [0, 'lenAll']];
const AUD_EXT = /\.(mp3|m4a|aac|wav|aif|aiff|caf|flac|ogg|opus|mp4|mov|webm|wma)$/i;
const songName = s => (JK() ? (s.ne || s.n) : isEN() ? (s.ne || s.n) : (isZS() ? (s.ns || s.n) : s.n)) || s.f || '';
let hymnList = null, hymnPrev = null, hymnEl = null, musicBase = null;
function hymnAudio() {
  if (hymnEl) return hymnEl;
  hymnEl = document.createElement('audio'); hymnEl.preload = 'auto'; hymnEl.playsInline = true;
  ['playsinline', 'webkit-playsinline'].forEach(a => hymnEl.setAttribute(a, ''));
  hymnEl.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
  document.body.appendChild(hymnEl); return hymnEl;
}
async function musicProbe(list) {
  if (musicBase !== null || !list || !list.length) return;
  const max = Math.min(list.length, 12);
  for (let i = 0; i < max; i++) {
    const name = encodeURIComponent(list[i].f);
    for (const b of [MUSIC_DIR, '']) {
      try { const r = await fetch(b + name + '?v=' + APPVER, { method: 'HEAD' }); if (r.ok) { musicBase = b; return; } } catch (e) { }
    }
  }
}
async function hymnLoadList() {
  if (hymnList) return hymnList;
  const r = await fetch(MUSIC_JSON + '?v=' + APPVER);
  if (!r.ok) throw new Error('http ' + r.status);
  const d = await r.json();
  hymnList = Array.isArray(d) ? d : ((d && d.songs) || []);
  return hymnList;
}
function hymnStopPrev() { if (hymnEl) { try { hymnEl.pause(); } catch (e) { } } hymnPrev = null; $$('.hymnplay').forEach(b => b.textContent = '▶'); }
async function hymnFetch(s) {
  const name = encodeURIComponent(s.f), tries = musicBase !== null ? [musicBase] : [MUSIC_DIR, ''];
  let why = '';
  for (const b of tries) {
    const path = b + name; let r;
    try { r = await fetch(path + '?v=' + APPVER); } catch (e) { why = M('hyNet') + path; continue; }
    if (r.status === 404) { why = why || (M('hy404a') + MUSIC_DIR + s.f + M('hy404b')); continue; }
    if (!r.ok) { why = path + (LATX() ? ': HTTP ' : '：HTTP ') + r.status; continue; }
    const blob = await r.blob();
    if (!blob.size) { why = path + M('hyEmpty'); continue; }
    if (/(^|,)text\/html/.test(blob.type || '')) { why = path + M('hyHtml'); continue; }
    musicBase = b; return blob;
  }
  throw new Error(why || M('hyBad'));
}
function openHymns() {
  const m = openHSheet('<div class="sheet-title">' + esc(M('hyTitle')) + '</div>' +
    '<input type="text" id="hyQ" placeholder="' + esc(M('hyPh')) + '" style="margin-bottom:8px"><div class="chips" style="flex-wrap:wrap" id="hyTags"></div><div id="hyList"></div>' +
    '<div class="sheet-acts" style="margin-top:12px"><button class="btn" id="hyClose">' + esc(M('close')) + '</button></div><div class="xs muted">' + esc(M('hyHint')) + '</div>');
  const shut = () => { hymnStopPrev(); closeHSheet(); };
  m.onclick = e => { if (e.target === m) shut(); };
  $('#hyClose').onclick = shut;
  const box = $('#hyList'), tagBox = $('#hyTags'), inp = $('#hyQ');
  let tag = '';
  box.innerHTML = '<div class="empty">' + esc(M('loading')) + '</div>';
  const paint = () => {
    const q = trim(inp.value).toLowerCase();
    const list = (hymnList || []).filter(s => {
      if (tag && (s.tag || '') !== tag) return false;
      return !q || (songName(s) + ' ' + (s.n || '') + ' ' + (s.ne || '') + ' ' + (s.by || '')).toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) { box.innerHTML = '<div class="empty">' + esc(M('hyNone')) + '</div>'; return; }
    box.innerHTML = list.map(s => { const i = hymnList.indexOf(s);
      return '<div class="hymnrow" data-i="' + i + '"><button class="hymnplay" data-p="' + i + '">▶</button><div class="meta"><div class="t">' + esc(songName(s)) + '</div><div class="s">' + esc([s.by, s.tag].filter(Boolean).join('　·　')) + '</div></div><div class="chev">›</div></div>'; }).join('');
    $$('.hymnrow', box).forEach(row => {
      row.onclick = async e => {
        if (e.target.closest('.hymnplay')) return;
        const s = hymnList[+row.getAttribute('data-i')]; if (!s) return;
        hymnStopPrev(); toast2(M('hyGetting'), 8000);
        try { bgmBlob = await hymnFetch(s); bgmName = songName(s); bgmCredit = M('hyCredit') + songName(s) + (s.by ? (LATX() ? ' / ' : '／') + s.by : ''); shut(); toast(M('hyPicked')); paintBox(); }
        catch (err) { toast2((err && err.message) || M('hyBad'), 7000); }
      };
    });
    $$('.hymnplay', box).forEach(b => {
      b.onclick = () => {
        const s = hymnList[+b.getAttribute('data-p')]; if (!s) return;
        const playing = hymnPrev === b; hymnStopPrev(); if (playing) return;
        const a = hymnAudio();
        a.onended = hymnStopPrev; a.src = (musicBase !== null ? musicBase : MUSIC_DIR) + encodeURIComponent(s.f);
        hymnPrev = b; b.textContent = '⏸';
        const q = a.play(); /* 必須在點擊當下同步呼叫，iPhone 才放得出聲音 */
        if (q && q.catch) q.catch(() => { hymnStopPrev(); hymnFetch(s).then(() => toast2(M('hyAgain'), 5000)).catch(err => toast2((err && err.message) || M('hyBad'), 7000)); });
      };
    });
  };
  inp.oninput = paint;
  hymnLoadList().then(async list => {
    if (!list.length) { box.innerHTML = '<div class="empty">' + esc(M('hyNoList')) + '</div>'; return; }
    await musicProbe(list);
    const tags = []; list.forEach(s => { if (s.tag && tags.indexOf(s.tag) < 0) tags.push(s.tag); });
    if (tags.length > 1) {
      tagBox.innerHTML = '<button class="chip on" data-t="">' + esc(M('all')) + '</button>' + tags.map(x => '<button class="chip" data-t="' + esc(x) + '">' + esc(x) + '</button>').join('');
      $$('button', tagBox).forEach(b => b.onclick = () => { tag = b.getAttribute('data-t'); $$('button', tagBox).forEach(x => x.classList.toggle('on', x === b)); paint(); });
    }
    paint();
  }).catch(() => { box.innerHTML = '<div class="empty">' + esc(M('hyNoList')) + '</div>'; });
}
function pickBgm(inp) {
  const f = inp && inp.files && inp.files[0]; if (!f) return;
  const ok = (f.type && (f.type.indexOf('audio') === 0 || f.type.indexOf('video') === 0)) || AUD_EXT.test(f.name || '');
  if (!ok) { toast(M('bgmBad')); return; }
  if (f.size > 25 * 1024 * 1024) { toast(M('bgmBig')); return; }
  bgmBlob = f; bgmName = f.name || M('bgm'); bgmCredit = ''; paintBox(); toast(M('bgmAdded'));
}

/* ================= 作品庫（IndexedDB） ================= */
let wdb = null;
function openWDB() {
  return new Promise(r => {
    try {
      const q = indexedDB.open('cl_works', 1);
      q.onupgradeneeded = e => { e.target.result.createObjectStore('rec', { keyPath: 'id' }); };
      q.onsuccess = e => { wdb = e.target.result; r(wdb); };
      q.onerror = () => r(null);
    } catch (e) { r(null); }
  });
}
const wtx = mode => wdb.transaction('rec', mode).objectStore('rec');
const putRec = o => new Promise(r => { const q = wtx('readwrite').put(o); q.onsuccess = () => r(1); q.onerror = () => r(0); });
const allRec = () => new Promise(r => { if (!wdb) return r([]); const q = wtx('readonly').getAll(); q.onsuccess = () => r(q.result || []); q.onerror = () => r([]); });
const delRec = id => new Promise(r => { const q = wtx('readwrite').delete(id); q.onsuccess = () => r(1); q.onerror = () => r(0); });

/* ================= 錄製 ================= */
let selfEl = null, mr = null, chunks = [], recTimer = null, recSec = 0, recAnim = 0, recMode = 'c', selfieStream = null, liveEl = null, recBtnId = '';
const isSelfie = () => recMode === 's';
const recording = () => !!(mr && mr.state === 'recording');
const sup = m => { try { return window.MediaRecorder && MediaRecorder.isTypeSupported(m); } catch (e) { return false; } };
const vidMime = () => ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(sup) || '';
const audMime = () => ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(sup) || '';
const canVideo = () => !!(vidMime() && HTMLCanvasElement.prototype.captureStream);
const extOf = m => (m || '').indexOf('mp4') >= 0 ? (m.indexOf('video') === 0 ? '.mp4' : '.m4a') : '.webm';
const fmtT = s => pad(Math.floor(s / 60)) + ':' + pad(s % 60);

function attachSelfie() {
  const el = $('#selfiePrev'); if (!el || !selfieStream) return;
  el.muted = true; el.defaultMuted = true; el.playsInline = true;
  ['playsinline', 'webkit-playsinline', 'muted', 'autoplay'].forEach(a => el.setAttribute(a, ''));
  if (el.srcObject !== selfieStream) el.srcObject = selfieStream;
  const go2 = () => { const q = el.play(); if (q && q.catch) q.catch(() => { }); };
  el.onloadedmetadata = go2; go2();
  [80, 300, 800, 1600].forEach(ms => setTimeout(go2, ms));
}
function stopSelfie() {
  try { if (selfieStream) selfieStream.getTracks().forEach(t => t.stop()); } catch (e) { }
  const el = $('#selfiePrev'); if (el) { try { el.pause(); } catch (e) { } el.srcObject = null; }
  selfieStream = null;
}
async function setRecMode(m) {
  if (recording()) { toast2(M('recBusy'), 2400); return; }
  recMode = m;
  if (m !== 's') { stopSelfie(); paintBox(); toast(M(m === 'a' ? 'recVoiceD' : 'recCardD')); return; }
  try { selfieStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }); }
  catch (e) { recMode = 'c'; toast(M('camDeny')); }
  paintBox();
  if (recMode === 's') { setTimeout(attachSelfie, 60); toast(M('recSelfieD')); }
}
function drawSelfieCircle(cx, vid, W, H, F) {
  if (!vid || !vid.videoWidth) return;
  const pd = Math.round(W * .085), R = Math.round(Math.min(W, H) * 0.115);
  const cxx = W - pd - R + 4 * F, cyy = H - pd - R - Math.round(60 * F);
  cx.save(); cx.shadowColor = 'rgba(0,0,0,.28)'; cx.shadowBlur = Math.round(22 * F); cx.shadowOffsetY = Math.round(8 * F);
  cx.beginPath(); cx.arc(cxx, cyy, R, 0, 7); cx.fillStyle = '#000'; cx.fill(); cx.restore();
  cx.save(); cx.beginPath(); cx.arc(cxx, cyy, R, 0, 7); cx.clip();
  const vw = vid.videoWidth, vh = vid.videoHeight, side = Math.min(vw, vh);
  cx.translate(cxx, cyy); cx.scale(-1, 1);
  cx.drawImage(vid, (vw - side) / 2, (vh - side) / 2, side, side, -R, -R, R * 2, R * 2);
  cx.restore();
  cx.beginPath(); cx.arc(cxx, cyy, R, 0, 7); cx.lineWidth = Math.max(3, W * .006); cx.strokeStyle = '#F4EFE3'; cx.stroke();
  cx.beginPath(); cx.arc(cxx, cyy, R + 4 * F, 0, 7); cx.lineWidth = Math.max(2, W * .003); cx.strokeStyle = 'rgba(212,166,91,.85)'; cx.stroke();
}
/* 卡片＋緩慢掃過的光暈；錄影就是把這張動態畫面錄下來 */
function liveCanvas(W, H, withSelfie) {
  const base = document.createElement('canvas'); drawCard(base, studio, W, H);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const cx = cv.getContext('2d'), t0 = performance.now(), F = W / 1080;
  const loop = () => {
    const el = (performance.now() - t0) / 1000, ph = (el / 16) % 2;
    cx.drawImage(base, 0, 0);
    const gx = W * (0.12 + 0.76 * (ph > 1 ? 2 - ph : ph));
    const rg = cx.createRadialGradient(gx, H * .12, 10, gx, H * .12, W * .55);
    rg.addColorStop(0, 'rgba(255,255,255,.10)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = rg; cx.fillRect(0, 0, W, H);
    if (withSelfie) drawSelfieCircle(cx, selfEl, W, H, F);
    if (bgmCredit) {
      cx.textAlign = 'center'; cx.font = Math.round(19 * F) + 'px ' + cardSans();
      cx.fillStyle = 'rgba(255,255,255,.62)'; cx.shadowColor = 'rgba(0,0,0,.55)'; cx.shadowBlur = Math.round(6 * F);
      cx.fillText(bgmCredit, W / 2, H - Math.round(22 * F)); cx.shadowColor = 'transparent';
    }
    recAnim = requestAnimationFrame(loop);
  };
  loop();
  cv.style.cssText = 'width:100%;max-width:300px;border-radius:14px;display:block;margin:0 auto;box-shadow:0 6px 20px rgba(0,0,0,.14)';
  liveEl = cv; placeLive();
  return cv;
}
/* 自拍時 <video> 不能 display:none —— iPhone 一藏起來就停止送畫面，臉會凍住 */
function placeLive() {
  const lb = $('#liveBox'); if (lb && liveEl) { lb.innerHTML = ''; lb.appendChild(liveEl); lb.hidden = false; }
  const sw = $('#selfieWrap');
  if (sw) { if (isSelfie()) sw.style.cssText = 'position:absolute;width:2px;height:2px;opacity:.01;overflow:hidden;pointer-events:none;z-index:-1'; else sw.style.display = 'none'; }
}
function recTick(label) {
  const st = $('#recSt'); if (st) st.innerHTML = '<span class="recdot"></span>' + esc(label);
  recTick.label = label;
  recTimer = setInterval(() => { recSec++; const e = $('#recTm'); if (e) e.textContent = fmtT(recSec); }, 1000);
}
function recEnd() { clearInterval(recTimer); cancelAnimationFrame(recAnim); liveEl = null; recBtnId = ''; BUSY = false; setTimeout(function () { if (window.updIdle && !recording()) updIdle(); }, 60000); }
async function finishRec(blob, type, kind) {
  mr = null; const dur = recSec;
  try { if (kind === 'video') blob = await fixVideoBlob(blob, type); } catch (e) { }
  paintBox();
  openReview(blob, blob.type || type, kind, dur);
}
async function saveWork(blob, type, kind, dur) {
  try {
    if (!wdb) await openWDB();
    if (!wdb) throw new Error('IndexedDB');
    await putRec({ id: uid(), ts: now(), blob, mime: blob.type || type, kind, dur: dur || 0, v: studio.t, r: cardRef(), n: studio.n || '' });
    paintBox(); toast2(kind === 'video' ? M('recDoneV') : M('recDoneA'), 3600); return true;
  } catch (e) { toast2(M('saveErr') + (e && e.message || e), 4000); return false; }
}
function fileName(kind, mime) { return '321church-' + (kind === 'video' ? 'video' : 'voice') + '-' + now() + extOf(mime); }
async function shareBlob(blob, mime, kind, dlOnly) {
  const name = fileName(kind, mime);
  let f = null; try { f = new File([blob], name, { type: mime }); } catch (e) { }
  if (f && navigator.canShare && navigator.canShare({ files: [f] }) && (!dlOnly || isIOS())) {
    if (isIOS()) toast2(M('saveIOSv'), 5000);
    try { await navigator.share({ files: [f], title: T('appName') }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(u), 6000); toast2(T('savedFile'), 3200);
}
let rvURL = null;
function openReview(blob, mime, kind, dur) {
  if (rvURL) { try { URL.revokeObjectURL(rvURL); } catch (e) { } }
  rvURL = URL.createObjectURL(blob);
  let kept = false;
  const m = openHSheet('<div class="sheet-title">' + esc(kind === 'video' ? M('rvTitleV') : M('rvTitleA')) + '</div><div>' +
    (kind === 'video' ? '<video id="rvMedia" src="' + rvURL + '" controls playsinline webkit-playsinline autoplay style="width:100%;max-height:52vh;border-radius:14px;display:block;background:#000"></video>'
      : '<audio id="rvMedia" src="' + rvURL + '" controls autoplay style="width:100%"></audio>') +
    '</div><div class="xs muted" style="margin:10px 0 4px">' + esc(M('rvHint')) + '</div>' +
    '<button class="btn pri block" id="rvSave">' + esc(M('rvSave')) + '</button><button class="btn gold block" id="rvShare">↗ ' + esc(M('rvShare')) + '</button>' +
    '<button class="btn block" id="rvAgain">' + esc(M('rvAgain')) + '</button><button class="btn danger block" id="rvDrop">' + esc(M('rvDrop')) + '</button>');
  const shut = () => { const v = $('#rvMedia'); try { if (v) { v.pause(); v.removeAttribute('src'); } } catch (e) { } closeHSheet(); if (rvURL) { try { URL.revokeObjectURL(rvURL); } catch (e) { } rvURL = null; } };
  m.onclick = e => { if (e.target === m && (kept || confirm(M('rvLeaveAsk')))) shut(); };
  $('#rvSave').onclick = async () => { const b = $('#rvSave'); b.disabled = true; b.textContent = M('rvSaving'); const ok = await saveWork(blob, mime, kind, dur); if (ok) { kept = true; shut(); } else { b.disabled = false; b.textContent = M('rvSave'); } };
  $('#rvShare').onclick = () => shareBlob(blob, mime, kind);
  $('#rvAgain').onclick = async () => { shut(); if (recMode === 's') { await setRecMode('s'); await sleep(450); } toggleRec(); };
  $('#rvDrop').onclick = () => { if (!confirm(M('rvDropAsk'))) return; shut(); toast(M('rvDropped')); };
}
const REC_WARMUP = 380, REC_FADEIN = 0.28, BGM_FADEIN = 0.9;
const BGM_FADEOUT = 5;  /* 音樂結束時淡出五秒 */
let fading = false;
/* 音樂在 sec 秒內淡出，淡完才停錄；淡出中再按一次「停止」就立即停 */
function fadeOutStop(g, ac, sec) {
  if (!recording()) return;
  if (fading || !g || !ac) { mr.stop(); return; }
  fading = true;
  try { const t0 = ac.currentTime, v = Math.max(0.0001, g.gain.value); g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(v, t0); g.gain.linearRampToValueAtTime(0.0001, t0 + sec); } catch (e) { }
  const st = $('#recSt'); if (st) st.innerHTML = '<span class="recdot"></span>' + esc(M('fadingOut'));
  recTick.label = M('fadingOut');
  const me = mr; setTimeout(() => { if (mr === me && recording()) mr.stop(); }, sec * 1000 + 150);
}
function fadeIn(g, ac, to, sec) {
  if (!g || !ac) return;
  try { const t0 = ac.currentTime; g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(to, t0 + sec); }
  catch (e) { try { g.gain.value = to; } catch (_) { } }
}
let curFade = null;
async function toggleRec() {
  if (recording()) { if (curFade) curFade(); else mr.stop(); return; }
  if (!studio) return;
  stopAll();
  if (recMode === 's' && (!selfieStream || !selfieStream.active)) {
    try { selfieStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }); }
    catch (e) { recMode = 'c'; toast(M('camDeny')); paintBox(); }
    if (recMode === 's') { await paintBox(); attachSelfie(); await sleep(500); }
  }
  let mic;
  try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e2) { toast(M('micDeny')); return; } }
  const svid = $('#selfiePrev'), useSelfie = isSelfie() && svid && svid.videoWidth;
  let ac = null, bgmEl = null, bgmURL = null, audioStream = mic, micGain = null, bgmGain = null;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    try { await ac.resume(); } catch (_) { }
    const dst = ac.createMediaStreamDestination();
    micGain = ac.createGain(); micGain.gain.value = 0.0001;
    ac.createMediaStreamSource(mic).connect(micGain).connect(dst);
    if (bgmBlob) {
      bgmURL = URL.createObjectURL(bgmBlob);
      bgmEl = new Audio(); bgmEl.src = bgmURL; bgmEl.loop = true;
      bgmGain = ac.createGain(); bgmGain.gain.value = 0.0001;
      ac.createMediaElementSource(bgmEl).connect(bgmGain).connect(dst);
    }
    audioStream = dst.stream;
  } catch (e) { try { if (ac) ac.close(); } catch (_) { } ac = null; bgmEl = null; bgmGain = null; micGain = null; audioStream = mic; }
  let stream = audioStream, kind = 'audio', mime = audMime();
  if (recMode !== 'a' && canVideo()) {
    try {
      const sz = CARD_SIZES[S.card.size] || CARD_SIZES.t, cv = liveCanvas(sz[0], sz[1], useSelfie);
      stream = new MediaStream([...cv.captureStream(24).getVideoTracks(), ...audioStream.getAudioTracks()]);
      kind = 'video'; mime = vidMime();
    } catch (e) { cancelAnimationFrame(recAnim); liveEl = null; stream = audioStream; kind = 'audio'; mime = audMime(); }
  }
  try { mr = new MediaRecorder(stream, Object.assign(mime ? { mimeType: mime } : {}, kind === 'video' ? { videoBitsPerSecond: 2200000 } : {})); }
  catch (e) { cancelAnimationFrame(recAnim); liveEl = null; try { mr = new MediaRecorder(mic); kind = 'audio'; mime = ''; } catch (e2) { toast(M('recNo')); return; } }
  chunks = []; recSec = 0; BUSY = true; fading = false;
  curFade = bgmEl && bgmGain ? () => fadeOutStop(bgmGain, ac, BGM_FADEOUT) : null;
  mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  mr.onstop = async () => {
    recEnd(); curFade = null; fading = false; mic.getTracks().forEach(t => t.stop()); stopSelfie();
    try { if (bgmEl) { bgmEl.pause(); bgmEl.removeAttribute('src'); } } catch (_) { }
    try { if (bgmURL) URL.revokeObjectURL(bgmURL); } catch (_) { }
    try { if (ac) ac.close(); } catch (_) { }
    const type = mr.mimeType || mime || (kind === 'video' ? 'video/webm' : 'audio/webm');
    await finishRec(new Blob(chunks, { type }), type, kind);
  };
  await sleep(REC_WARMUP);
  if (!mr) return;
  mr.start(1000);
  fadeIn(micGain, ac, 1, REC_FADEIN);
  if (bgmEl) { try { await bgmEl.play(); } catch (_) { } fadeIn(bgmGain, ac, bgmVol, BGM_FADEIN); }
  recBtnId = 'recBtn'; markBtn();
  recTick((kind === 'video' ? M('recing') : M('recingA')) + (bgmBlob ? (LATX() ? ' ♪' : '　♪') : ''));
}
async function musicRec() {
  if (recording()) { if (curFade) curFade(); else mr.stop(); return; }
  if (!studio || !bgmBlob) { toast(M('bgmNeed')); return; }
  if (!canVideo()) { toast(M('vidNo')); return; }
  stopAll();
  let ac, bgmEl, bgmURL, audioStream, gain;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    try { await ac.resume(); } catch (_) { }
    bgmURL = URL.createObjectURL(bgmBlob);
    bgmEl = new Audio(); bgmEl.src = bgmURL; bgmEl.loop = false;
    gain = ac.createGain(); gain.gain.value = 0.0001;
    const dst = ac.createMediaStreamDestination();
    ac.createMediaElementSource(bgmEl).connect(gain).connect(dst);
    audioStream = dst.stream;
  } catch (e) { toast(M('bgmBad')); return; }
  const sz = CARD_SIZES[S.card.size] || CARD_SIZES.t, cv = liveCanvas(sz[0], sz[1], false), mime = vidMime();
  const stream = new MediaStream([...cv.captureStream(24).getVideoTracks(), ...audioStream.getAudioTracks()]);
  try { mr = new MediaRecorder(stream, Object.assign(mime ? { mimeType: mime } : {}, { videoBitsPerSecond: 2200000 })); }
  catch (e) { cancelAnimationFrame(recAnim); liveEl = null; toast(M('vidNo')); return; }
  chunks = []; recSec = 0; BUSY = true; fading = false;
  curFade = () => fadeOutStop(gain, ac, BGM_FADEOUT);
  mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  mr.onstop = async () => {
    recEnd(); curFade = null; fading = false;
    try { bgmEl.pause(); bgmEl.removeAttribute('src'); } catch (_) { }
    try { URL.revokeObjectURL(bgmURL); } catch (_) { }
    try { ac.close(); } catch (_) { }
    const type = mr.mimeType || mime || 'video/webm';
    await finishRec(new Blob(chunks, { type }), type, 'video');
  };
  mr.start(1000);
  try { await bgmEl.play(); } catch (e) { }
  fadeIn(gain, ac, 1, 0.6);
  bgmEl.onended = () => { if (recording()) mr.stop(); };
  const me = mr;
  if (mcLen > 0) {
    /* 指定長度：最後五秒淡出，淡完剛好結束 */
    setTimeout(() => { if (mr === me && recording() && !fading) fadeOutStop(gain, ac, Math.min(BGM_FADEOUT, mcLen)); }, Math.max(0, mcLen - BGM_FADEOUT) * 1000);
  } else {
    /* 整首：播到最後五秒開始淡出；上限 8 分鐘 */
    bgmEl.ontimeupdate = () => {
      const d = bgmEl.duration;
      if (mr === me && recording() && !fading && d && isFinite(d) && d - bgmEl.currentTime <= BGM_FADEOUT) fadeOutStop(gain, ac, Math.max(0.5, d - bgmEl.currentTime));
    };
    setTimeout(() => { if (mr === me && recording() && !fading) fadeOutStop(gain, ac, BGM_FADEOUT); }, (8 * 60 - BGM_FADEOUT) * 1000);
  }
  recBtnId = 'mcBtn'; markBtn();
  recTick(M('mcing') + (LATX() ? ' ♪' : '　♪'));
}
function markBtn() { const bt = recBtnId && $('#' + recBtnId); if (bt) { bt.textContent = M('recStop'); bt.className = 'btn danger block'; } }

/* ---- 作品：播放／分享／下載／刪除 ---- */
async function getRec(id) { if (!wdb) await openWDB(); const a = await allRec(); return a.find(x => x.id === id); }
async function readyBlob(r) {
  if (r.kind !== 'video') return r.blob;
  const fixed = await fixVideoBlob(r.blob, r.mime);
  if (fixed !== r.blob) { try { await putRec(Object.assign({}, r, { blob: fixed, mime: 'video/mp4' })); } catch (e) { } }
  return fixed;
}
async function outRec(id, dlOnly) {
  const r = await getRec(id); if (!r) return;
  const blob = await readyBlob(r), mime = (r.kind === 'video' && blob !== r.blob) ? 'video/mp4' : r.mime;
  shareBlob(blob, mime, r.kind, dlOnly);
}
async function rmRec(id) { if (!confirm(M('delAsk'))) return; await delRec(id); paintBox(); toast(M('deleted')); }
let playURL = null;
async function playRec(id) {
  const r = await getRec(id); if (!r) return;
  if (playURL) URL.revokeObjectURL(playURL);
  playURL = URL.createObjectURL(r.blob);
  const box = $('#play_' + id); if (!box) return;
  box.innerHTML = r.kind === 'video' ? '<video src="' + playURL + '" controls playsinline autoplay style="width:100%;border-radius:12px;display:block;margin-top:8px"></video>'
    : '<audio src="' + playURL + '" controls autoplay style="width:100%;margin-top:8px"></audio>';
}

/* ================= 畫面 ================= */
function chipsX(list, cur, attr) { return '<div class="chips" style="flex-wrap:wrap;justify-content:center">' + list.map(x => '<button class="chip' + (String(cur) === String(x[0]) ? ' on' : '') + '" data-' + attr + '="' + x[0] + '">' + esc(M(x[1])) + '</button>').join('') + '</div>'; }
function paintNote() {
  const box = $('#mxNote'); if (!box) return;
  box.innerHTML = '<div class="mxnote-acts"><button class="btn sm gold" id="mxBless">✍️ ' + esc(M('bless')) + '</button><button class="btn sm gold" id="mxTweak">' + esc(M('twBtn')) + '</button>' +
    '<button class="btn sm" id="mxMine">' + esc(M('useMine')) + '</button><button class="btn sm" id="mxClear">' + esc(M('clearText')) + '</button></div><div class="xs muted">' + esc(M('blessHint')) + '</div>';
  $('#mxBless').onclick = blessWrite; $('#mxTweak').onclick = openTweak;
  $('#mxMine').onclick = () => { setNote(studio.n0 || ''); if (!studio.n0) toast(M('noMine')); };
  $('#mxClear').onclick = () => setNote('');
}
async function paintBox() {
  const box = $('#mxBox'); if (!box || !studio) return;
  if (!wdb) await openWDB();
  const works = (await allRec()).sort((a, b) => b.ts - a.ts), vOK = canVideo(), rec = recording();
  let h = '<div class="card"><p class="eyebrow">' + esc(M('bgm')) + '</p>';
  if (bgmBlob) {
    h += '<div style="font-weight:700">♪ ' + esc(bgmName) + '</div>' + (bgmCredit ? '<div class="xs muted">' + esc(bgmCredit) + '</div>' : '') +
      '<div class="xs muted" style="margin:4px 0 10px">' + esc(M('bgmNote')) + '</div><div class="xs muted" style="margin-bottom:6px">' + esc(M('bgmVol')) + '</div>' + chipsX(BGM_VOLS, bgmVol, 'vol') +
      '<div class="sheet-acts2" style="margin-top:10px"><button class="btn sm gold" id="bLib">' + esc(M('hyBtn')) + '</button><label class="btn sm" style="cursor:pointer">' + esc(M('bgmSwap')) + '<input type="file" hidden id="bFile"></label><button class="btn sm" style="color:var(--bad)" id="bDel">' + esc(M('bgmDel')) + '</button></div>';
  } else {
    h += '<button class="btn gold block" id="bLib">' + esc(M('hyBtn')) + '</button><label class="btn block" style="cursor:pointer">' + esc(M('bgmPick')) + '<input type="file" hidden id="bFile"></label><div class="xs muted" style="margin-top:8px">' + esc(M('bgmHint')) + '</div>';
  }
  h += '</div><div class="card"><p class="eyebrow">' + esc(M('recSec')) + '</p><div class="xs muted" style="margin-bottom:10px">' + esc(vOK ? M('recIntro') : M('recIntroA')) + '</div>';
  if (vOK) h += chipsX([['a', 'recVoice'], ['c', 'recCard'], ['s', 'recSelfie']], recMode, 'md') + '<div class="xs muted" style="text-align:center;margin:4px 0 10px">' + esc(M(recMode === 'a' ? 'recVoiceD' : recMode === 's' ? 'recSelfieD' : 'recCardD')) + '</div>';
  h += '<div id="recSt" class="mxst">' + (rec ? '<span class="recdot"></span>' + esc(recTick.label || '') : esc(M('recReady'))) + '</div><div id="recTm" class="mxtm">' + fmtT(rec ? recSec : 0) + '</div>' +
    '<button class="btn pri block" id="recBtn">' + esc(!vOK || recMode === 'a' ? M('recStartA') : recMode === 's' ? '📷 ' + M('recStartS') : M('recStartV')) + '</button><div class="xs muted" style="margin-top:8px">' + esc(M('recTip')) + '</div>';
  if (vOK && bgmBlob) h += '<div class="xs muted" style="margin:14px 0 6px;text-align:center">' + esc(M('mcLen')) + '</div>' + chipsX(MC_LENS, mcLen, 'len') + '<button class="btn gold block" id="mcBtn">🎵 ' + esc(M('mcStart')) + '</button><div class="xs muted" style="margin-top:8px">' + esc(M('mcHint')) + '</div>';
  h += '<div id="selfieWrap" style="' + (isSelfie() ? '' : 'display:none;') + 'margin-top:14px;text-align:center"><video id="selfiePrev" class="mxself" playsinline webkit-playsinline muted autoplay></video><div class="xs muted" style="margin-top:6px">' + esc(M('selfieHint')) + '</div></div>' +
    '<div id="liveBox" hidden style="margin-top:14px"></div></div>';
  h += '<div class="card"><p class="eyebrow">' + esc(M('works')) + PAR(works.length) + '</p>' + (works.length ? works.map(w => '<div class="mxwork"><div class="q">' + esc(String(w.v || '').slice(0, 80)) + '</div><div class="m"><span>' + esc(w.r || '') + '　' + (w.kind === 'video' ? '🎬' : '🎙') + ' ' + (w.dur || 0) + 's　' + fmtDate(w.ts) + '</span><span style="white-space:nowrap"><button data-play="' + w.id + '" aria-label="play">▶</button><button data-sh="' + w.id + '" aria-label="share">↗</button><button data-dl="' + w.id + '" aria-label="save">⬇</button><button data-del="' + w.id + '" aria-label="delete">✕</button></span></div><div id="play_' + w.id + '"></div></div>').join('') : '<div class="empty">' + esc(M('noWorks')) + '</div>') + '</div>';
  /* 錄影中重畫時，把同一支自拍 <video> 搬回來，畫面才不會凍住 */
  const oldSelf = rec ? selfEl : null;
  box.innerHTML = h;
  if (oldSelf) { const nv = $('#selfiePrev'); nv.parentNode.replaceChild(oldSelf, nv); }
  selfEl = $('#selfiePrev');
  if (rec) { placeLive(); markBtn(); }
  else if (isSelfie()) setTimeout(attachSelfie, 60);
  $$('[data-vol]', box).forEach(b => b.onclick = () => { bgmVol = +b.getAttribute('data-vol'); paintBox(); });
  $$('[data-len]', box).forEach(b => b.onclick = () => { if (recording()) return; mcLen = +b.getAttribute('data-len'); paintBox(); });
  $$('[data-md]', box).forEach(b => b.onclick = () => setRecMode(b.getAttribute('data-md')));
  $$('[data-play]', box).forEach(b => b.onclick = () => playRec(b.getAttribute('data-play')));
  $$('[data-sh]', box).forEach(b => b.onclick = () => outRec(b.getAttribute('data-sh')));
  $$('[data-dl]', box).forEach(b => b.onclick = () => outRec(b.getAttribute('data-dl'), true));
  $$('[data-del]', box).forEach(b => b.onclick = () => rmRec(b.getAttribute('data-del')));
  $('#bLib').onclick = openHymns;
  $('#bFile').onchange = function () { pickBgm(this); };
  const bd = $('#bDel'); if (bd) bd.onclick = () => { if (recording()) return; bgmBlob = null; bgmName = ''; bgmCredit = ''; paintBox(); };
  $('#recBtn').onclick = () => { if (recording() && recBtnId !== 'recBtn') return; toggleRec(); };
  const mb = $('#mcBtn'); if (mb) mb.onclick = () => { if (recording() && recBtnId !== 'mcBtn') return; musicRec(); };
}
/* 離開工作室就收掉相機 */
window.addEventListener('hashchange', () => { if (!recording() && !$('#mxBox')) stopSelfie(); });
window.MX = {
  paint() { paintNote(); paintBox(); },
  leave() { if (!recording()) stopSelfie(); hymnStopPrev(); },
  busy: recording
};
})();
