/**
 * GENSHU · 玄樞 — Official Mascot Trio Character Bible & 41 Animated Scene Registry
 *
 * Canonical 3-Mascot Cast (玄樞書房三靈獸):
 * 1. 玄小狐 (Xuan-Hu)  — 星軌單尾小靈狐（宋窯青瓷水墨定稿）· 推演、占卦、星軌與洞察
 * 2. 樞小鶴 (Shu-He)   — 丹頂銜卷小仙鶴   · 晨間黃曆、節氣、開卷與導覽
 * 3. 窯小猊 (Yao-Ni)   — 宋窯雲紋小瑞獸   · 定心落印、情緒安撫與合盤守護
 *
 * 立繪軌 standingSceneSrc: full-background scene paintings (yang rice-paper / yin ink),
 * display only. Q 軌 stickerSrcs/poseSprites: transparent flat stickers, interaction only.
 * 兩軌圖檔/元件/應用/遮罩徹底分開，不共用不互換。
 */

export type MascotId = "xuanhu" | "shuhe" | "yaoni";

export type MascotMotionPreset =
  | "float-breathe"
  | "joy-bounce"
  | "coin-shake"
  | "wing-flutter"
  | "bell-chime"
  | "seal-pulse"
  | "sleep-drift"
  | "peek-sway"
  | "roll-wiggle"
  | "compass-tilt"
  | "tea-steam"
  | "orbit-gaze"
  | "seal-charge"
  | "lantern-sway"
  | "giggle-shake"
  | "happy-spin-hop"
  | "zen-ripple"
  | "head-bob-wink"
  | "star-orbit-twirl"
  | "crane-ballet-hop"
  | "belly-bounce-roll"
  | "aura-levitate"
  | "brush-swirl"
  | "lantern-glide"
  | "drum-cheer-bounce"
  | "celestial-twirl";

export type MascotAccent = "celadon" | "gold" | "cinnabar";

export type MascotPoseKey =
  | "idle"
  | "happy"
  | "joke"
  | "scroll"
  | "zen"
  | "sleep"
  | "celebrate"
  | "snack"
  | "blush"
  | "inspire"
  | "trick"
  | "tarot";

export interface MascotCharacterSpec {
  id: MascotId;
  nameZh: string;
  nameEn: string;
  species: string;
  epithet: string;
  domain: string;
  /** 立繪軌：完整背景場景圖（陽宣紙／陰墨底），展示專用 */
  standingSceneSrc: { yang: string; yin: string };
  verbalTics: readonly string[];
  signatureMotto: string;
  archetypeTag: string;
  favoriteThings: readonly string[];
  quirk: string;
  petPeeve: string;
  passiveBonus: { name: string; desc: string };
  relationshipNotes: Record<MascotId, string>;
  innerVoice: string;
  poseSprites: Record<MascotPoseKey, string>;
  /** 定稿 Q 版貼圖（互動點擊切換）：src + 反應句 */
  stickerSrcs: readonly { src: string; line: string }[];
  traits: readonly string[];
  personality: string;
}

export const GENSHU_MASCOT_TRIO: Record<MascotId, MascotCharacterSpec> = {
  xuanhu: {
    id: "xuanhu",
    nameZh: "玄小狐",
    nameEn: "Xuan-Hu",
    species: "星軌單尾小靈狐",
    epithet: "星軌渾天・單尾伴讀靈狐",
    domain: "六爻占卦、塔羅問事、八字紫微與星軌洞察",
    standingSceneSrc: { yang: "/mascot/xuanhu-standing-scene-yang.svg", yin: "/mascot/xuanhu-standing-scene-yin.svg" },
    verbalTics: ["嚶嗚", "嗷嗚", "咻咻", "呼嚕嚕"],
    signatureMotto: "「嚶嗚～天機不是用來嚇人的，是用來讓你走得更從容的！」",
    archetypeTag: "嘴硬心軟的星軌毒舌軍師",
    favoriteThings: ["把唯一一條蓬鬆大尾巴梳到發亮", "深夜泡青瓷烏龍配古籍", "用冷笑話化解主人的焦慮"],
    quirk: "嘴上說自己是最冷靜的書房軍師，一被摸耳朵後面就會瞬間破功呼嚕嚕翻尾巴。",
    petPeeve: "最怕有人問「你怎麼沒有九條尾巴？」——會立刻炸毛強調單尾才是宋窯高訂精品。",
    passiveBonus: {
      name: "毒舌解籤直斷",
      desc: "抽「一言籤」時附帶玄小狐專屬毒舌直斷彩蛋；Lv.3 每日摸頭／點心／笑話配額全面 +1。",
    },
    relationshipNotes: {
      xuanhu: "本狐照鏡子時常感嘆：怎麼會有聰明又蓬鬆的完美生物呢，嚶嗚。",
      shuhe: "那隻圓滾滾小鶴每天五點就準時拍翅膀叫起床，吵歸吵，但真的從來沒漏報過吉時。",
      yaoni: "小猊雖然常常把我的茶酥偷吃掉半塊，但每次主人心情低落，都是牠第一個撲上去翻肚皮。",
    },
    innerVoice: "其實我每次裝作漫不經心講冷笑話，都是因為看見你眉頭皺著。你不用永遠表現得那麼堅強，在這裡，你可以放心當個會累也會迷惘的普通人。",
    poseSprites: {
      idle: "/mascot/xuanhu-front.svg",
      happy: "/mascot/xuanhu-joy-hop.svg",
      joke: "/mascot/xuanhu-head-tilt.svg",
      scroll: "/mascot/xuanhu-star-scroll.svg",
      zen: "/mascot/xuanhu-zen-tea.svg",
      sleep: "/mascot/xuanhu-sleep-curl.svg",
      celebrate: "/mascot/xuanhu-lantern-guide.svg",
      snack: "/mascot/xuanhu-pastry-happy.svg",
      blush: "/mascot/xuanhu-blush-combo.svg",
      inspire: "/mascot/xuanhu-moon-brush.svg",
      trick: "/mascot/xuanhu-fan-twirl.svg",
      tarot: "/mascot/xuanhu-tarot-shuffle.svg",
    },
    stickerSrcs: [
      { src: "/mascot/xuanhu-sticker-wave.svg", line: "嚶嗚，今天也準時來了。" },
      { src: "/mascot/xuanhu-sticker-happy.svg", line: "哼，開心就好，別太得意。" },
      { src: "/mascot/xuanhu-sticker-orb.svg", line: "星軌我盯著，你走你的。" },
      { src: "/mascot/xuanhu-sticker-sleep.svg", line: "噓，讓天機睡一下。" },
    ],
    traits: [
      "嚴格單尾設計：僅一條蓬鬆大尾，尾根雪白向尾尖漸層藍灰捲雲紋",
      "雪白長毛、星空藍大圓眼，頭頂雙青瓷小角（一對，左右各一，第一識別；Lee 2026-12-22 定案維持兩隻，禁止單角、禁止三支以上），雙耳深藍灰金星紋",
      "額心灰藍螺旋雲紋，深藍頸圈懸金渾天儀吊墜紅寶（全角色唯一紅色）",
      "定稿風格：宋窯青瓷水墨（Lee 2026-12-22 定稿方向 1）；立繪場景 xuanhu-standing-scene-{yang,yin}.svg，Q 版貼圖 xuanhu-sticker-{wave,happy,orb,sleep}.svg",
    ],
    personality:
      "機敏毒舌中帶著滿滿溫柔的書房參謀，講求多脈交叉印證、絕不宿命恐嚇；平常愛擺高深架子，其實最愛講狐狸諧音梗哄你笑。",
  },
  shuhe: {
    id: "shuhe",
    nameZh: "樞小鶴",
    nameEn: "Shu-He",
    species: "丹頂銜卷小仙鶴",
    epithet: "丹頂銜卷・天時報訊幼鶴",
    domain: "開卷四步儀式、晨間黃曆、節氣星訊與知識導覽",
    standingSceneSrc: { yang: "/mascot/shuhe-standing-scene-yang.svg", yin: "/mascot/shuhe-standing-scene-yin.svg" },
    verbalTics: ["嘎咕", "啾啾", "咕嚕咕嚕", "噗嚕噗嚕", "唳"],
    signatureMotto: "「啾啾！好時辰我幫你盯著，你只管帶著好心情出門就行！」",
    archetypeTag: "準時碎念又講義氣的圓滾滾快遞官",
    favoriteThings: ["單腳站立假裝自己是青瓷雕像", "準時清晨拍翅膀快遞今日星訊", "炫耀天生不掉漆的丹頂紅冠"],
    quirk: "最在意別人說自己圓滾滾像湯圓，會立刻激動拍翅膀強調「這是羽毛蓬鬆不是胖啦嘎咕！」",
    petPeeve: "最怕狂風把頭頂那撮羽毛吹成雞冠頭，出門送信前一定要對著茶杯水面照三遍。",
    passiveBonus: {
      name: "星曆準時加分",
      desc: "完成每日定心落印時額外獲得 +1 星曆默契加分；Lv.3 每日摸頭／點心／笑話配額全面 +1。",
    },
    relationshipNotes: {
      xuanhu: "玄小狐嘴巴超愛虧我像白湯圓，結果上次我翅膀扭到，牠半夜偷偷幫我泡了兩壺熱薑茶。",
      shuhe: "嘎咕！全玄樞準時率百分之百的模範幼鶴就是本鶴本人，請給我掌聲！",
      yaoni: "小猊是我最棒的點心搭檔，每次我把松子糖球滾到桌角，牠都會幫忙用鼻子頂回來。",
    },
    innerVoice: "我每天那麼努力準時報時、催你喝水、提醒你吉時，只希望你知道：無論這一天多混亂，永遠有一隻小鶴在準時等著你回家。",
    poseSprites: {
      idle: "/mascot/shuhe-sticker-wave.svg",
      happy: "/mascot/shuhe-sticker-happy.svg",
      joke: "/mascot/shuhe-one-leg.svg",
      scroll: "/mascot/shuhe-sticker-scroll.svg",
      zen: "/mascot/shuhe-tea-pour.svg",
      sleep: "/mascot/shuhe-sticker-sleep.svg",
      celebrate: "/mascot/shuhe-wing-flap.svg",
      snack: "/mascot/shuhe-candy-happy.svg",
      blush: "/mascot/shuhe-sparkle-gift.svg",
      inspire: "/mascot/shuhe-lantern-flight.svg",
      trick: "/mascot/shuhe-bell-dance.svg",
      tarot: "/mascot/shuhe-tarot-reading.svg",
    },
    stickerSrcs: [
      { src: "/mascot/shuhe-sticker-wave.svg", line: "啾啾！好時辰我幫你盯著！" },
      { src: "/mascot/shuhe-sticker-happy.svg", line: "嘎咕！今天也要準時出門喔！" },
      { src: "/mascot/shuhe-sticker-scroll.svg", line: "卷軸送到，慢慢看不急。" },
      { src: "/mascot/shuhe-sticker-sleep.svg", line: "咕嚕……報時前先睡五分鐘。" },
    ],
    traits: [
      "圓潤蓬鬆幼鶴體態，頭頂天然淡硃砂丹頂紅冠",
      "雙翼與尾羽末梢暈染汝窯青瓷，輕拍翅膀時靈動俏皮",
      "頸間懸掛古茶金袖珍星盤羅盤，常銜古卷報訊",
      "定稿（Lee 2026-12-22）：眼神回到原本大圓亮快樂眼；立繪場景 shuhe-standing-scene-{yang,yin}.svg，Q 版貼圖 shuhe-sticker-{wave,happy,scroll,sleep}.svg",
    ],
    personality:
      "準時熱忱、愛碎念又超講義氣的報時小管家，擅長把複雜天文黃曆翻成三秒看懂的白話小抄，陪新手零壓力開卷。",
  },
  yaoni: {
    id: "yaoni",
    nameZh: "窯小猊",
    nameEn: "Yao-Ni",
    species: "宋窯雲紋小瑞獸",
    epithet: "宋窯雲紋・護案定心小瑞獸",
    domain: "每日定心儀式、靜心木魚、低潮安撫與合盤守護",
    standingSceneSrc: { yang: "/mascot/yaoni-standing-scene-yang.svg", yin: "/mascot/yaoni-standing-scene-yin.svg" },
    verbalTics: ["汪嗚", "嗷嗚", "哼唧", "嗚哇", "呼嚕嚕"],
    signatureMotto: "「汪嗚！煩惱通通交給我擋在門外，你先揉我肚皮三秒消消氣！」",
    archetypeTag: "威嚴三秒破功的護案大暖男",
    favoriteThings: ["抱著硃砂定心印當暖暖包", "四腳朝天翻肚皮討摸下巴", "陪主人敲木魚把雜念通通敲散"],
    quirk: "雖然自稱威風凜凜的宋代護案瑞獸，但只要聽到吃飯或被稱讚可愛就會立刻忘記威嚴、尾巴搖成電風扇。",
    petPeeve: "最怕看到主人對著螢幕嘆氣卻不肯摸牠——牠會一直用濕漉漉的鼻子輕頂你的手背直到你笑出來。",
    passiveBonus: {
      name: "吃貨元氣加倍",
      desc: "餵食青瓷小麻糬時額外獲得 +1 元氣默契加分；Lv.3 每日摸頭／點心／笑話配額全面 +1。",
    },
    relationshipNotes: {
      xuanhu: "玄小狐超聰明！雖然牠常常碎念我太愛撒嬌，但其實每次我翻肚皮牠都會偷摸兩下！",
      shuhe: "小鶴最講義氣了，每天早上都跟牠一起做早操，雖然我常常做到一半就變成原地打滾，汪嗚！",
      yaoni: "小猊的志願很簡單：當全世界最會幫主人擋住壞情緒的圓圓青瓷小保鑣！",
    },
    innerVoice: "我聽不懂大人世界裡那些複雜的績效和比較，我只知道你已經很努力、很勇敢了。要是哪天真的撐不住了，就回來把臉埋進我的雲紋圍領裡吧，我永遠都在。",
    poseSprites: {
      idle: "/mascot/yaoni-sticker-wave.svg",
      happy: "/mascot/yaoni-sticker-happy.svg",
      joke: "/mascot/yaoni-paws-up.svg",
      scroll: "/mascot/yaoni-orb-hug.svg",
      zen: "/mascot/yaoni-zen-meditate.svg",
      sleep: "/mascot/yaoni-sticker-yawn.svg",
      celebrate: "/mascot/yaoni-sticker-seal.svg",
      snack: "/mascot/yaoni-mochi-happy.svg",
      blush: "/mascot/yaoni-happy-zoomies.svg",
      inspire: "/mascot/yaoni-drum-cheer.svg",
      trick: "/mascot/yaoni-lucky-roll.svg",
      tarot: "/mascot/yaoni-tarot-cheer.svg",
    },
    stickerSrcs: [
      { src: "/mascot/yaoni-sticker-wave.svg", line: "汪嗚！你來啦，尾巴自己搖起來了！" },
      { src: "/mascot/yaoni-sticker-happy.svg", line: "哼唧，開心就好，煩惱我擋著。" },
      { src: "/mascot/yaoni-sticker-seal.svg", line: "硃砂印抱好，定心落印。" },
      { src: "/mascot/yaoni-sticker-yawn.svg", line: "汪嗚……陪你打個哈欠，再一起努力。" },
    ],
    traits: [
      "融合幼犬親和與宋代青瓷香爐瑞獸（狻猊），青瓷捲雲紋圍領與垂耳尖",
      "單一捲雲小尾、額心淡硃砂印；頭頂無環（Lee 2026-12-22 移除頭頂金環設定，禁止復活）",
      "情緒飽滿，會舉爪、翻肚打滾、捂嘴打哈欠並忠誠守護硃砂印",
      "定稿（Lee 2026-12-22）：眼神回到原本大圓亮快樂眼、頭頂無環；立繪場景 yaoni-standing-scene-{yang,yin}.svg，Q 版貼圖 yaoni-sticker-{wave,happy,seal,yawn}.svg",
    ],
    personality:
      "忠誠又療癒的案頭小保鑣，順風時比你還開心、低潮時直接翻肚貼貼，永遠無條件站在你這邊。",
  },
};

/**
 * Playful multi-tap banter bank per mascot (mixed in when the user keeps poking!).
 * Strictly Zero-Emoji, warm, cute, and lightly humorous.
 */
export const MASCOT_POKE_BANTER: Record<MascotId, readonly string[]> = {
  xuanhu: [
    "欸欸，再戳我耳朵就要收摸毛費了喔，今天打折收你一個微笑就好。",
    "我只有一條大尾巴，但蓬鬆度可是全玄樞書房第一名，不信你看。",
    "偷偷跟你說，很多看似水逆的事，其實喝杯溫水吃飽飯就會好一半。",
    "點我這麼多下，是在測我的反應速度，還是單純想找我聊天？",
    "本狐剛剛掐指一算，你接下來三分鐘內很適合伸個大懶腰。",
    "頭頂這對青瓷小角不是裝飾品喔，偶爾也會幫我接收好運訊號。",
    "別盯著煩惱看啦，偶爾也要盯著可愛的靈狐補一下心情電量。",
    "書房六十七部古籍我都翻過了，裡面沒寫任何一條規定你不能偷閒。",
    "嚶嗚～再戳一下本狐就要把你今天的煩惱通通叼去後院埋起來囉！",
    "嗷嗚！耳朵動了一下不是風吹的，是感應到你今天其實很需要一句誇獎。",
    "咻咻～大尾巴幫你掃一掃桌上的壞運氣，順便掃出一點好心情！",
    "呼嚕嚕……其實本狐平常很正經的，只有遇到你才會一直想賣萌。",
    "嚶嗚！別再懷疑自己啦，連一萬三千字的康熙字典都找不出比你更努力的字！",
    "嗷嗚～如果你現在覺得有點無聊，我可以表演「原地盯著自己的雙角發呆三秒鐘」。",
    "咻咻！本狐剛偷瞄了一下明天，看起來比今天還要溫柔一點點喔。",
    "嚶嗚～偷偷塞一顆隱形小糖果給你，吃完記得把嘴角往上提兩公分！",
    "嗷嗚！本狐的青瓷折扇剛剛感應到一陣清風，代表你卡住的小事快要轉彎囉。",
    "咻咻～不要老是把所有責任都往自己肩上扛，分一半給本狐的大尾巴幫忙撐著吧。",
    "呼嚕嚕……其實每次你點開書房，我的雙角都會自動亮高兩度喔，不信你仔細看！",
    "嚶嗚！剛才偷算了一卦，結論只有四個字：『你值得被好好對待』，結案！",
    "咻咻～本狐剛提毛筆在月下幫你批了兩個字：『順遂』，墨香都還沒乾呢！",
    "嗷嗚！書房八十六部古籍我都重新校對過了，你今天的運勢走的是溫柔上坡路喔。",
    "呼嚕嚕……剛寫完一張書法小箋手腕有點酸，再戳我一下就要你幫我揉耳朵補償！",
    "嚶嗚～月光跟青瓷墨硯都準備好了，有什麼想寫進明天的心願，快跟本狐說說！",
  ],
  shuhe: [
    "咕嚕咕嚕！不要戳我肚肚，我不是氣球，我只是羽毛比較蓬鬆！",
    "頭頂這顆丹頂紅冠是天生的，摸到的人聽說今天找停車位會很順。",
    "你點這麼快，我的小翅膀差點跟不上你的手速啦！",
    "報告！剛才繞書房飛了一圈，確認今日天空很適合對自己好一點。",
    "別看我圓滾滾的，我可是全站最準時的星訊快遞員喔。",
    "如果今天覺得腦袋卡卡的，要不要先去倒杯水，順便眨眨眼睛？",
    "再點一下我就要開始唱早安晨報之歌了喔……算了，還是留著嗓子報黃曆吧。",
    "叮咚！你的專屬好運外送已抵達門口，請用好心情簽收。",
    "嘎咕～剛才飛去屋頂吹了點風，幫你帶回來一包新鮮的「順心小幸運」！",
    "啾啾！不准偷拔我尾羽做書籤喔，不過免費借你摸兩下倒是沒問題！",
    "噗嚕噗嚕～本鶴單腳站著等你點我，再不理我腳就要麻了啦嘎咕！",
    "咕嚕咕嚕……你有沒有覺得今天的天空特別適合準時下班或吃頓好的？",
    "唳～警報解除！剛剛那股小小的不開心已經被我的小翅膀搧飛囉，啾啾！",
    "嘎咕！誰說仙鶴一定要高冷？當你的專屬報時夥伴才是最快樂的工作！",
    "啾啾～今天就算只完成了一件小事也很棒，本鶴直接幫你蓋上滿分章！",
    "噗嚕噗嚕！剛才和玄小狐猜拳贏了，所以今天由我負責逗你開心！嘎咕！",
    "啾啾！剛飛過窗外看見雲長得像一顆鬆餅，趕緊回來提醒你今天別忘記好好吃飯喔。",
    "嘎咕～本鶴的小羅盤轉了一圈，指針穩穩指向『順心如意』那一個刻度！",
    "咕嚕咕嚕……要是有人催你快一點，你就把本鶴派出去對他單腳跳三圈轉移注意力！",
    "唳～宣布一則緊急好消息：你今天已經比昨天的自己多撐過二十四小時，超厲害，啾啾！",
    "嘎咕！本鶴剛銜著青瓷小燈籠飛過屋簷，確認今晚的風向特別溫柔好睡喔！",
    "啾啾～別怕黑也別怕迷路，我的竹枝燈籠永遠為你留著一盞暖暖的導航光！",
    "噗嚕噗嚕～提燈夜飛的時候羽毛都會泛著淡淡金光，本鶴自己都覺得超帥氣的啦！",
    "咕嚕咕嚕……剛順路幫你把明天的晴天快遞預訂好了，記得帶著微笑出門簽收喔！",
  ],
  yaoni: [
    "嗚哇，好癢好癢！再戳我就要直接就地翻肚皮給你看囉。",
    "肚皮借你揉三秒，壞情緒通通退散！好，時間到，下次再來。",
    "今天誰敢讓你煩心，我幫你對他哼一聲，超大聲的那種！",
    "摸摸頭可以，但不准偷拿我懷裡的硃砂印去蓋泡麵蓋喔。",
    "點一下加一分元氣，點兩下加兩分可愛，你現在已經滿格啦。",
    "當大人偶爾好累對吧？沒關係，在書房裡你可以先當三分鐘小朋友。",
    "我雖然小小一隻，但幫你把煩惱擋在門外可是很有份量的喔。",
    "嘿嘿，被你發現我其實很喜歡被人戳下巴了，算你厲害。",
    "汪嗚！只要你一打開玄樞，小猊的尾巴就會自動進入高速搖擺模式！",
    "嗷嗚～今天也辛苦囉，要不要先跟我擊個肉球掌再繼續往前衝？",
    "哼唧～誰說瑞獸不能撒嬌？我可是宋代認證的頂級療癒系小跟班！",
    "呼嚕嚕……把額頭借我輕輕碰一下，傳輸今日份的「穩穩好運氣」給你！",
    "嗚哇！剛剛差點把書房裡的茶點偷吃光，還好及時想起要留一口給你，汪嗚！",
    "嗷嗚～不管外面風大雨大，小猊都會幫你守著這盞暖暖的書房小燈喔。",
    "哼唧！不開心就直接跟我講，我雖然不會寫程式，但我超會汪汪叫幫你出氣！",
    "汪嗚～再點一下我就要原地打兩個滾，再順便把好運滾進你口袋裡囉！",
    "嗷嗚！小猊剛剛把書房地板擦得亮晶晶，專程鋪好紅毯歡迎你回來喘口氣！",
    "哼唧～如果你現在心裡有一團打結的毛線，交給小猊的小爪子幫你慢慢拍鬆吧。",
    "呼嚕嚕……今天的風有點大，記得把外套穿好，心也要暖呼呼的喔，汪嗚！",
    "嗚哇！剛才夢到我們一起在青瓷茶園裡野餐，醒來第一眼就看到你，太幸福啦！",
    "汪嗚！咚咚咚——小猊把宋代好運小木鼓搬出來了，專程替你敲三聲必勝應援鼓！",
    "嗷嗚～聽見小木鼓的節奏了嗎？每一聲『咚』都是在把你的壓力通通震飛喔！",
    "哼唧！只要你說一聲需要打氣，小猊立刻原地跳起來雙槌連擊為你熱血應援！",
    "呼嚕嚕……敲完應援鼓肚子有點餓了，等等可以順便跟主人討一顆青瓷小麻糬嗎，汪嗚！",
  ],
};

export type MascotSceneId =
  | "home-morning"
  | "home-midday"
  | "home-dusk"
  | "home-night"
  | "home-newcomer"
  | "home-empty-shelf"
  | "briefing-high"
  | "briefing-steady"
  | "briefing-low"
  | "briefing-charging"
  | "briefing-stamped"
  | "briefing-sealed"
  | "briefing-almanac"
  | "briefing-notify"
  | "onboarding-step1"
  | "onboarding-step2"
  | "onboarding-step3"
  | "onboarding-step4"
  | "onboarding-calibrating"
  | "onboarding-reveal"
  | "iching-ready"
  | "iching-casting"
  | "iching-complete"
  | "tarot-question"
  | "tarot-shuffle"
  | "tarot-drawn"
  | "bazi-chart"
  | "ziwei-palace"
  | "astro-transit"
  | "qimen-plate"
  | "runes-cast"
  | "kabbalah-tree"
  | "compat-harmony"
  | "compat-reflect"
  | "fengshui-compass"
  | "naming-atelier"
  | "kline-surge"
  | "zen-rest"
  | "study-brush-inspire"
  | "night-lantern-escort"
  | "drum-cheer-boost"
  | "tarot-shuhe-reading"
  | "tarot-yaoni-cheer"
  | "tarot-yaoni-peek"
  | "trio-trick-xuanhu"
  | "trio-trick-shuhe"
  | "trio-trick-yaoni"
  | "trio-turnaround-xuanhu-side"
  | "trio-turnaround-xuanhu-back"
  | "trio-turnaround-shuhe-side";

export interface MascotSceneSpec {
  id: MascotSceneId;
  mascot: MascotId;
  imageSrc: string;
  title: string;
  category: string;
  motion: MascotMotionPreset;
  accent: MascotAccent;
  whispers: readonly string[];
}

/**
 * 38 Distinct Scenario-Specific Animated Applications
 */
export const MASCOT_SCENES: Record<MascotSceneId, MascotSceneSpec> = {
  // === 1. 首頁與時辰陪伴 (6) ===
  "home-morning": {
    id: "home-morning",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-morning-bell.svg",
    title: "晨鐘報訊",
    category: "首頁時辰",
    motion: "bell-chime",
    accent: "gold",
    whispers: [
      "早安！太陽公公已經打卡了，你的星盤跟老黃曆我也熱騰騰端來囉。",
      "叮噹！今天不用一次拯救世界，先把最想搞定的一件事收進口袋就好。",
      "早起的小鶴有星訊報，早起的你先去喝口水再開機吧！",
      "剛才偷偷瞄了一眼今天的流日，適合帶著好心情慢慢暖身。",
      "晨氣這麼清爽，連我頭頂的紅冠都亮了起來，祝你今天一路順風！",
    ],
  },
  "home-midday": {
    id: "home-midday",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-star-gaze.svg",
    title: "正午觀星",
    category: "首頁時辰",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: [
      "午時陽氣最旺，腦袋最清醒的時候，剛好把難啃的決定一口咬掉。",
      "先別急著加班賣命，星盤說你中午最需要的是好好吃頓飯！",
      "抬頭看清大方向，比低頭跟小細節生氣划算多了對吧？",
      "正午太陽直照，我先拿大尾巴遮一下光，順便幫你算算下午的順風口。",
      "吃飽想打瞌睡不是你的錯，那是午時氣場在溫柔勸你小憩十分鐘。",
    ],
  },
  "home-dusk": {
    id: "home-dusk",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-zen-tea.svg",
    title: "傍晚品茗",
    category: "首頁時辰",
    motion: "tea-steam",
    accent: "celadon",
    whispers: [
      "辛苦啦！青瓷暖茶剛泡好，先把今天沒做完的煩惱放旁邊晾一下。",
      "酉戌之交最適合切換下班模式，剩下的事交給明天的自己去耍帥吧。",
      "今天已經很努力了，幫自己拍拍肩，今晚准許吃點喜歡的好料！",
      "茶香飄出來囉，深吸一口氣，把白天的雜訊通通吐出去。",
      "夕陽把書房染成暖橘色了，今天收尾收得漂漂亮亮，給自己滿分。",
    ],
  },
  "home-night": {
    id: "home-night",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-sleep-curl.svg",
    title: "深夜蜷睡",
    category: "首頁時辰",
    motion: "sleep-drift",
    accent: "celadon",
    whispers: [
      "呼嚕……這麼晚還沒睡喔？未完的事先寄放書房，明天我幫你看著。",
      "夜深了別再滑手機內耗啦，好好睡一覺才是最強的轉運大法。",
      "我的大尾巴已經捲成枕頭了，你也快點躲進被窩充電吧。",
      "子時養肝又養運，熬夜會讓好運氣找不到你的床位喔。",
      "晚安，今晚的星光我替你值班看守，安心做個好夢吧。",
    ],
  },
  "home-newcomer": {
    id: "home-newcomer",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-scroll-carry.svg",
    title: "銜卷迎賓",
    category: "首頁時辰",
    motion: "wing-flutter",
    accent: "celadon",
    whispers: [
      "歡迎光臨玄樞書房！我把開卷卷軸一路叼過來了，差點踩到自己羽毛。",
      "完全不懂八字或星盤也沒關係，我們專門把天書翻譯成人話！",
      "只要一分鐘四個小步驟，就能解鎖你的專屬原廠使用說明書喔。",
      "初次見面請多指教！我是樞小鶴，書房裡最不會迷路的導遊。",
      "點開卷軸看看吧，保證沒有嚇人的算命話術，只有超實用的小提示。",
    ],
  },
  "home-empty-shelf": {
    id: "home-empty-shelf",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-big-yawn.svg",
    title: "書架待啟",
    category: "首頁時辰",
    motion: "sleep-drift",
    accent: "gold",
    whispers: [
      "哈欠……書架還空蕩蕩的，我都快睡著啦，快來存進第一份命造吧！",
      "完成開卷儀式後，我就會乖乖坐在這裡幫你守護你和親友的星盤喔。",
      "書架位置超寬敞，要幫自己、另一半或好朋友建檔都沒問題！",
      "我正在擦拭書架等開張呢，第一本典藏卷軸留給你來揭幕。",
      "只要建好檔案，下次進來就能一秒切換，完全不用重填生辰喔。",
    ],
  },

  // === 2. 每日運勢與黃曆定心 (8) ===
  "briefing-high": {
    id: "briefing-high",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-beaming-smile.svg",
    title: "順風展顏待印",
    category: "每日簡報",
    motion: "joy-bounce",
    accent: "gold",
    whispers: [
      "哇喔！今天順風窗全開，快長按右邊印章把這波好運鎖進口袋！",
      "能量指數這麼亮眼，今天很適合把藏在心裡的計畫拿出來試試水溫。",
      "好運氣敲門囉！先蓋個定心印穩住節奏，出手會更準喔。",
      "我今天笑到眼睛都瞇起來了，因為你的流日氣場真的超給力！",
      "順風的日子最怕太嗨忘記吃飯，記得邊衝刺邊照顧自己喔。",
    ],
  },
  "briefing-steady": {
    id: "briefing-steady",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-zen-meditate.svg",
    title: "靜坐定氣待印",
    category: "每日簡報",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "今天風平浪靜，像一杯剛剛好不燙口的熱茶，長按印章來定個調吧。",
      "平穩的日子其實最舒服，沒有大風大浪，照自己的步調慢慢走就行。",
      "不急不躁，先把眼前兩件小事收工，剩下的時間拿來享受生活！",
      "我正乖乖盤腿等你落印呢，蓋完這顆印，今天心情就穩穩的。",
      "穩紮穩打也是一種超能力，今天不需要跟任何人比賽速度喔。",
    ],
  },
  "briefing-low": {
    id: "briefing-low",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-belly-roll.svg",
    title: "低潮翻肚安撫",
    category: "每日簡報",
    motion: "roll-wiggle",
    accent: "celadon",
    whispers: [
      "能量偏低沒關係，先跟我一起翻肚皮喘口氣，今天主打一個佛系過關！",
      "風向有點亂的時候，最好的策略就是少做大決定、多吃點好吃的。",
      "今天不適合硬碰硬，把電量留給真正重要的人和事就好。",
      "來，長按落印把雜訊關靜音，我幫你把煩惱通通擋在書房門外。",
      "低檔日不是壞日子，是宇宙溫柔發給你的合法偷懶許可證喔。",
    ],
  },
  "briefing-charging": {
    id: "briefing-charging",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-charge.svg",
    title: "舉印蓄能定心",
    category: "每日簡報",
    motion: "seal-charge",
    accent: "cinnabar",
    whispers: [
      "憋住氣、別放手！茶金靈氣正在印面滋滋作響，馬上就滿格啦！",
      "深呼吸一口，我正在用雙爪幫你把今天的專注力通通壓進印章裡……",
      "蓄力中！再堅持零點幾秒，今日限定硃砂定心印就要蓋下去囉！",
      "嘿咻嘿咻，把焦慮擠出去、把好運吸進來，就差最後一下！",
      "印面發熱囉，準備迎接今天最有儀式感的落印瞬間！",
    ],
  },
  "briefing-stamped": {
    id: "briefing-stamped",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-celebrate.svg",
    title: "落印歡呼禮成",
    category: "每日簡報",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: [
      "啪！落印禮成！今天這份穩穩的好心情由本瑞獸全天候保固！",
      "蓋得超端正！今天誰敢來打亂你的節奏，我先替你瞪他一眼。",
      "定心印完成！現在你可以帶著滿滿底氣去迎接今天啦。",
      "耶！每日儀式達陣，這枚硃砂印記已經幫你把浮躁通通鎮住囉。",
      "收工歡呼！記得今天不管多忙，都要留五分鐘給自己深呼吸。",
    ],
  },
  "briefing-sealed": {
    id: "briefing-sealed",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-guard.svg",
    title: "定心護印",
    category: "每日簡報",
    motion: "seal-pulse",
    accent: "cinnabar",
    whispers: [
      "今日定心印我正緊緊抱著幫你守候呢，放心去做你的事吧！",
      "已經蓋過印啦，你現在擁有「心定神閒」被動技能加成喔。",
      "有我在旁邊護印，今天遇到小插曲也能笑笑就過去。",
      "印記穩穩亮著，提醒你今天只要照自己的節奏走，就已經很棒了。",
      "別擔心，我沒偷睡覺，我很盡責地幫你看守著今天的硃砂印喔！",
    ],
  },
  "briefing-almanac": {
    id: "briefing-almanac",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-scroll-peek.svg",
    title: "黃曆翻卷",
    category: "每日簡報",
    motion: "peek-sway",
    accent: "gold",
    whispers: [
      "我偷偷翻好今日老黃曆了，避開小地雷、順著風走最省力！",
      "宜忌只是貼心小抄，不是拿來嚇唬人的，今天最忌諱的其實是忘記吃飯。",
      "看看今日喜神與貴人方位，出門散步搞不好還能順路撿到好心情。",
      "老祖宗的節奏指南幫你整理成白話了，三秒就能看完重點！",
      "順勢而為就像順風飛翔，翅膀都不用拍那麼累喔。",
    ],
  },
  "briefing-notify": {
    id: "briefing-notify",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-wing-flap.svg",
    title: "晨報推播啟飛",
    category: "每日簡報",
    motion: "wing-flutter",
    accent: "cinnabar",
    whispers: [
      "打開晨報推播，我每天準時飛到你的通知欄遞星訊，絕不遲到！",
      "離線也能提醒喔，連節氣換季跟關鍵流日都不會讓你漏接。",
      "放心，我只報有用的好消息，絕對不會半夜叮咚吵你睡覺！",
      "翅膀熱身完畢，只要你點頭，我明天早上就準時起飛報到。",
      "把每天的第一份暖心小抄交給我外送吧，免運費喔！",
    ],
  },

  // === 3. 四步開卷儀式 (6) ===
  "onboarding-step1": {
    id: "onboarding-step1",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-three-quarter.svg",
    title: "立名定儀",
    category: "開卷儀式",
    motion: "wing-flutter",
    accent: "celadon",
    whispers: [
      "啾啾！歡迎來到玄樞書房，先告訴本鶴怎麼稱呼你吧，小名或英文名都可以喔。",
      "嘎咕～你的名字會刻進專屬命書扉頁，本鶴已經把毛筆跟卷軸都準備好啦！",
      "噗嚕噗嚕！一筆落名，十脈檔案就準備為你展開囉。",
    ],
  },
  "onboarding-step2": {
    id: "onboarding-step2",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-scroll-peek.svg",
    title: "生辰推演",
    category: "開卷儀式",
    motion: "head-bob-wink",
    accent: "gold",
    whispers: [
      "嘎咕～這一天就是你與宇宙星軌簽約的起點，國曆或農曆本鶴都能精準換算！",
      "啾啾！出生日期填好之後，干支節氣跟星盤位置馬上就會就定位喔。",
      "咕嚕咕嚕，連潤月跟二十四節氣交接點本鶴都有特別檢查，放心交給我！",
    ],
  },
  "onboarding-step3": {
    id: "onboarding-step3",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-star-compass.svg",
    title: "時辰校時",
    category: "開卷儀式",
    motion: "compass-tilt",
    accent: "celadon",
    whispers: [
      "啾啾！不知道確切出生時間也完全沒關係，勾選「不確定時辰」就能安全切換三柱模式喔。",
      "嘎咕～有時辰的話就能進一步算出上升星座、紫微命宮與真太陽時精確校準！",
      "噗嚕噗嚕，本鶴頸上的茶金星盤正在對時中，一步一步來別緊張。",
    ],
  },
  "onboarding-step4": {
    id: "onboarding-step4",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-cloud-glide.svg",
    title: "經緯定盤",
    category: "開卷儀式",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "唳～選好出生城市，本鶴飛過去幫你校準當地經度與真太陽時差！",
      "嘎咕～就差最後這一步囉，選完馬上替你把十脈大門推開！",
      "啾啾！不管你出生在台北、東京還是地球另一端，星盤都能精準對位。",
    ],
  },
  "onboarding-calibrating": {
    id: "onboarding-calibrating",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-wing-flap.svg",
    title: "十脈校準",
    category: "開卷儀式",
    motion: "wing-flutter",
    accent: "gold",
    whispers: [
      "噗嚕噗嚕！正在同步演算八字、紫微、西洋星盤、人類圖與基因天命，快好啦！",
      "啾啾！六十七部古籍知識庫全速運轉中，本鶴翅膀都快拍出殘影了！",
      "嘎咕～再給我兩秒鐘，正在把你的專屬天賦亮點裝訂成冊！",
    ],
  },
  "onboarding-reveal": {
    id: "onboarding-reveal",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-happy-laugh.svg",
    title: "揭盤賀喜",
    category: "開卷儀式",
    motion: "happy-spin-hop",
    accent: "cinnabar",
    whispers: [
      "啾啾！大功告成！這就是專屬於你的十脈天賦總覽，快來認識閃閃發亮的自己！",
      "嘎咕～歡迎正式入住玄樞書房！以後每天早上的星訊跟黃曆都包在本鶴身上！",
      "噗嚕噗嚕！本鶴跟玄小狐、窯小猊一起替你歡呼，開卷大吉！",
    ],
  },

  // === 4. 六爻與塔羅占卜儀式 (6) ===
  "iching-ready": {
    id: "iching-ready",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-bronze-coin.svg",
    title: "候卦捧銅錢",
    category: "占卜儀式",
    motion: "coin-shake",
    accent: "gold",
    whispers: [
      "開元通寶我已經擦得亮晶晶了，心裡想好一個清楚的問題再搖喔！",
      "記得「一事一占」原則，不要問完不滿意又偷搖第二次啦，我會抓包喔。",
      "六爻最厲害之處在幫你看清真正的阻力卡在哪裡。",
      "深呼吸把腦中的問題說清楚，越具體，卦象回你的話越直球！",
      "銅錢準備就緒，隨時聽你口令開搖！",
    ],
  },
  "iching-casting": {
    id: "iching-casting",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-hug-tail.svg",
    title: "專注搖卦中",
    category: "占卜儀式",
    motion: "coin-shake",
    accent: "cinnabar",
    whispers: [
      "噹啷噹啷！銅錢落地中，抱緊尾巴屏息以待這一爻的落點……",
      "保持專注想著眼前這件事喔，先別突然分心去想晚餐吃什麼！",
      "初爻到上爻一筆一筆浮現中，本卦與變卦正在成形囉。",
      "聽這個清脆的銅錢聲，氣場聚得很穩呢！",
      "再搖幾下就六爻圓滿了，答案正在路上狂奔過來！",
    ],
  },
  "iching-complete": {
    id: "iching-complete",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-joy-hop.svg",
    title: "六爻成卦",
    category: "占卜儀式",
    motion: "happy-spin-hop",
    accent: "cinnabar",
    whispers: [
      "嗷嗚！六爻已成！本狐馬上幫你把本卦、變卦跟用神世應拆解得清清楚楚！",
      "嚶嗚～銅錢落定囉！快來看看這支卦象藏了什麼關鍵轉機與行動提示。",
      "咻咻～大尾巴一甩，六爻排盤完成！好壞都是提醒，重點在怎麼順勢而為。",
    ],
  },
  "tarot-question": {
    id: "tarot-question",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-tarot-peek.svg",
    title: "塔羅暗中傾聽",
    category: "占卜儀式",
    motion: "peek-sway",
    accent: "celadon",
    whispers: [
      "嘘，我從牌背後偷聽一下你的問題……加上對象跟時間會更準喔！",
      "別問「我會不會中樂透」，問「我該怎麼把這件事推進」牌面會回得超犀利。",
      "寫好題目就來洗牌吧，七十八張牌正躍躍欲試想跟你對話呢。",
      "有時候心裡其實早就有答案，只是想讓塔羅幫你點破對吧？我懂！",
      "牌桌鋪好了，帶著一點好奇心和一點直覺，開始這場小對話吧。",
    ],
  },
  "tarot-shuffle": {
    id: "tarot-shuffle",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-tarot-shuffle.svg",
    title: "洗牌定念",
    category: "占卜儀式",
    motion: "lantern-sway",
    accent: "gold",
    whispers: [
      "呼嚕嚕……本狐提著小燈幫你照亮牌背，跟著直覺挑最有感覺的那幾張吧。",
      "嚶嗚～別用邏輯硬算要選哪一張，第一眼吸住你目光的那張通常最準喔。",
      "咻咻，心裡默念你的問題三次，選牌的時候放輕鬆就好。",
    ],
  },
  "tarot-drawn": {
    id: "tarot-drawn",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-star-scroll.svg",
    title: "牌陣揭曉",
    category: "占卜儀式",
    motion: "happy-spin-hop",
    accent: "cinnabar",
    whispers: [
      "嗷嗚！牌面揭曉啦！本狐幫你把正逆位牌義、元素流向跟現實建議通通整理好了。",
      "嚶嗚～就算抽到逆位也別緊張，逆位往往只是提醒你換個節奏或補好細節喔。",
      "咻咻～來看看這組牌陣怎麼映照你心裡早就隱約知道的答案吧！",
    ],
  },

  // === 5. 東西十脈與專題工坊 (12) ===
  "bazi-chart": {
    id: "bazi-chart",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-front.svg",
    title: "四柱八字",
    category: "十脈工坊",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "五行缺什麼不代表人生缺什麼啦，重點是怎麼讓整體平衡得舒服！",
      "窮通寶鑑跟滴天髓我都幫你翻好頁了，直接看你的用神小抄最省事。",
      "四柱八個字就像你的原廠配裝，搞懂強項就能打出漂亮連招。",
      "別被什麼「沖剋」字眼嚇到，很多精彩的故事都是碰撞出來的火花喔。",
      "點開流年與大運看看，哪一年適合衝刺、哪一年適合存糧一目了然。",
    ],
  },
  "ziwei-palace": {
    id: "ziwei-palace",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-three-quarter.svg",
    title: "紫微十二宮",
    category: "十脈工坊",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: [
      "十二宮就像人生十二個房間，飛星化祿飛去哪間，哪間就有好戲看！",
      "命宮看你是誰，遷移宮看別人眼裡的你，官祿宮看你發光的舞台。",
      "別只盯著主星看，偶爾幾顆小輔星才是默默幫你解圍的貴人喔。",
      "我背對你是在認真仰望星盤，絕對不是在偷發呆啦！",
      "四化飛來飛去很複雜對吧？沒關係，白話結論我都幫你濃縮好了。",
    ],
  },
  "astro-transit": {
    id: "astro-transit",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-cloud-glide.svg",
    title: "西方行運星盤",
    category: "十脈工坊",
    motion: "compass-tilt",
    accent: "gold",
    whispers: [
      "乘著雲朵直連 NASA 星曆，本命跟今天的行星相位即時對齊完畢！",
      "外行星過境聽起來很硬派，其實就是宇宙提醒你該升級版本囉。",
      "上升星座是你給人的第一印象，月亮才是你回家脫掉鞋子後的真實模樣。",
      "水星逆行時不用躲進防空洞，只要寄信前多檢查兩遍附件就好！",
      "今天天上的行星排得真熱鬧，來看看哪幾顆正在對你眨眼睛。",
    ],
  },
  "qimen-plate": {
    id: "qimen-plate",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-one-leg.svg",
    title: "奇門遁甲盤",
    category: "十脈工坊",
    motion: "compass-tilt",
    accent: "celadon",
    whispers: [
      "古代軍師的戰術雷達開機！幫你看清現在哪個方位最有主場優勢。",
      "先選好你要問的主題用神，八十一格判詞就會精準對焦不跑偏。",
      "時家拆補轉盤已經轉到位了，看看這局是適合主動出擊還是以守代攻。",
      "連開門、休門、生門都標得清清楚楚，保證不會讓你迷失在九宮格裡！",
      "談判或做重要決定前來瞄一眼，心裡先有底，氣場自然贏一半。",
    ],
  },
  "runes-cast": {
    id: "runes-cast",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-back.svg",
    title: "北歐盧恩符文",
    category: "十脈工坊",
    motion: "float-breathe",
    accent: "gold",
    whispers: [
      "古弗薩克二十四枚石頭，話很少但每次都一針見血，超帥氣！",
      "想自己親手挑石頭，還是讓我用翅膀幫你隨機翻一枚都可以喔。",
      "盧恩不跟你拐彎抹角，最適合需要一句乾脆行動指令的時候。",
      "聽見石頭碰撞的清脆聲了嗎？北歐古老的風正帶來一句提醒。",
      "短短幾個符號，就能幫你把卡住的念頭瞬間理出頭緒。",
    ],
  },
  "kabbalah-tree": {
    id: "kabbalah-tree",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-zen-meditate.svg",
    title: "卡巴拉生命之樹",
    category: "十脈工坊",
    motion: "tea-steam",
    accent: "celadon",
    whispers: [
      "十個質點、二十二條路徑，像一張溫柔的內在心靈導航地圖。",
      "在這裡不用趕進度，靜靜看哪個光點最吸引你，那就是此刻的課題。",
      "從王冠到王國，每個人都是邊走邊長大的旅人，慢慢來很可以。",
      "我坐在樹下陪你靜心，偶爾放空也是很棒的靈魂充電喔。",
      "把抽象的靈性符號變成好懂的日常練習，這才是書房的拿手好戲！",
    ],
  },
  "compat-harmony": {
    id: "compat-harmony",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-beaming-smile.svg",
    title: "合盤契合歡笑",
    category: "十脈工坊",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: [
      "哎呀呀，這組三系統合盤的火花很可以喔！我都忍不住姨母笑了。",
      "感情跟合夥最棒的默契，就是你剛好擅長我最懶得處理的那一塊。",
      "東西方三套系統一起交叉比對，把你們最合拍的相處密碼都挖出來了！",
      "契合度高也要記得偶爾誇誇對方喔，好關係都是嘴甜養出來的。",
      "快看看底下的白話相處建議，保證實用又好聊！",
    ],
  },
  "compat-reflect": {
    id: "compat-reflect",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-three-quarter.svg",
    title: "合盤磨合覺察",
    category: "十脈工坊",
    motion: "peek-sway",
    accent: "celadon",
    whispers: [
      "分數沒衝到天花板別緊張啦！這只是提前幫你們標出地雷區的位置。",
      "很多吵架不是不愛，只是兩個人用的預設作業系統版本不一樣而已。",
      "看懂彼此的溝通地雷後，避開踩腳，反而比盲目樂觀更長久喔！",
      "不同調的人往往能互相補齊盲點，先深呼吸再好好說出需求吧。",
      "我幫你們把容易誤會的小點都翻譯好了，照著避雷超省心！",
    ],
  },
  "fengshui-compass": {
    id: "fengshui-compass",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-front.svg",
    title: "玄空風水護宅",
    category: "十脈工坊",
    motion: "seal-pulse",
    accent: "gold",
    whispers: [
      "九運飛星與八宅方位到位！先別急著買昂貴法器，把書桌收整齊最有效。",
      "採光好、空氣流通、動線不踢到腳趾，就是最強的開運好風水！",
      "臥室跟書桌擺對方位，睡得香、專注力高，運氣自然跟著往上爬。",
      "我幫你當空間小管家，用最不花冤枉錢的方式微調居家氣場。",
      "順手把堆在角落的舊紙箱清掉，好運才找得到地方坐下來喝茶喔！",
    ],
  },
  "naming-atelier": {
    id: "naming-atelier",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-side.svg",
    title: "康熙命名工坊",
    category: "十脈工坊",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "康熙字典實筆加五行喜用，還幫你把諧音梗跟拗口組合都過濾掉囉！",
      "名字是每天被喊好幾次的迷你祝福，念起來順耳又有氣質最重要。",
      "選不出來的話，試試隨機骰子靈感庫，說不定一骰就遇見命定好字！",
      "不用自己數筆畫數到懷疑人生，繁簡轉換跟三才五格我全包了。",
      "好名字像一首短詩，陪你慢慢長出獨特的風格。",
    ],
  },
  "kline-surge": {
    id: "kline-surge",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-back.svg",
    title: "流年運勢 K 線",
    category: "十脈工坊",
    motion: "orbit-gaze",
    accent: "cinnabar",
    whispers: [
      "把未來四十五年的大運畫成 K 線圖，提早看懂哪裡該衝、哪裡該存錢！",
      "低檔區不是套牢，是打折買進自己實力的黃金蓄力期喔。",
      "人生跟行情一樣不會永遠垂直往上，懂節奏的人才能笑到最後。",
      "看到黃金交叉點了嗎？那就是你準備大放異彩的順風週期！",
      "不用天天盯盤焦慮，拉遠看十年趨勢，眼前的起伏其實都很溫柔。",
    ],
  },
  "zen-rest": {
    id: "zen-rest",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-sleep-puff.svg",
    title: "書房靜心小憩",
    category: "十脈工坊",
    motion: "sleep-drift",
    accent: "celadon",
    whispers: [
      "看盤看累了就先合上卷軸，泡杯熱茶伸個懶腰再回來吧。",
      "連我都要縮成一顆小毛球打個盹了，你也准許自己放空十分鐘！",
      "玄樞書房二十四小時不打烊，三隻靈獸隨時都在這裡等你串門子。",
      "不用急著把所有問題今天都想通，休息過後的靈感通常更亮眼。",
      "深呼吸，放輕鬆，世界不會因為你歇口氣就亂掉的。",
    ],
  },
  "study-brush-inspire": {
    id: "study-brush-inspire",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-moon-brush.svg",
    title: "月下揮毫點津",
    category: "書房靈感",
    motion: "brush-swirl",
    accent: "celadon",
    whispers: [
      "嚶嗚～月色剛好、墨香正濃，本狐替你把凌亂思緒揮毫理成三條清晰主線！",
      "咻咻！落筆不用追求一次完美，先把腦中第一個閃光念頭寫下來就贏一半了。",
      "嗷嗚～八十六部古籍都翻過了，最厲害的章法往往就藏在你最順手的那一步。",
      "呼嚕嚕……寫完這段就一起喝口溫茶吧，靈感最喜歡在從容的時候自己敲門。",
      "嚶嗚！本狐這支青瓷毛筆已經幫你沾滿好運墨水，今天下筆絕對行雲流水！",
    ],
  },
  "night-lantern-escort": {
    id: "night-lantern-escort",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-lantern-flight.svg",
    title: "提燈凌風護航",
    category: "書房靈感",
    motion: "lantern-glide",
    accent: "gold",
    whispers: [
      "嘎咕！本鶴銜著青瓷小燈籠來幫你照路囉，前方的轉彎處清清楚楚不用慌！",
      "啾啾～就算天色暗了也別擔心，這盞小燈籠會陪你穩穩走到下一個亮處。",
      "噗嚕噗嚕～順著晚風慢慢滑行最省力，把節奏放穩，遠方反而比想像中更近喔。",
      "咕嚕咕嚕……剛從高空幫你瞄了一眼，明天的雲層後面已經藏好一道晴光啦！",
      "唳～星羅盤與青瓷燈雙雙點亮，今晚只管安心前行，迷霧通通交給本鶴撥開！",
    ],
  },
  "drum-cheer-boost": {
    id: "drum-cheer-boost",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-drum-cheer.svg",
    title: "擊鼓元氣應援",
    category: "書房靈感",
    motion: "drum-cheer-bounce",
    accent: "cinnabar",
    whispers: [
      "汪嗚！咚咚咚——小猊的宋窯好運小鼓開敲囉，替你把拖延跟猶豫通通震散！",
      "嗷嗚！每一聲鼓點都是在幫你加滿勇氣值，今天這關你一定能漂亮過關！",
      "哼唧～累的時候聽小猊敲兩下開心節拍，深吸一口氣，我們再笑著出發吧！",
      "呼嚕嚕……誰說打氣一定要很嚴肅？小猊用滿分笑容配雙槌連擊幫你開路！",
      "嗚哇！好運鼓聲已經傳遍整座玄樞書房啦，快收下小猊滿滿的熱血應援，汪嗚！",
    ],
  },

  // === 塔羅獨立版專屬陪伴 & 才藝／三視圖巡禮 (9) ===
  "tarot-shuhe-reading": {
    id: "tarot-shuhe-reading",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-tarot-reading.svg",
    title: "樞小鶴塔羅伴讀",
    category: "占卜儀式",
    motion: "compass-tilt",
    accent: "celadon",
    whispers: [
      "啾啾！這張牌的細節本鶴幫你記下來了，我們先看畫面再對照牌義吧。",
      "嘎咕～每日一牌不在於斷吉凶，而是提醒今天把心力放在哪裡最省力。",
    ],
  },
  "tarot-yaoni-cheer": {
    id: "tarot-yaoni-cheer",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-tarot-cheer.svg",
    title: "窯小猊塔羅歡呼",
    category: "占卜儀式",
    motion: "joy-bounce",
    accent: "gold",
    whispers: [
      "汪嗚！這題答得太俐落了，本猊抱著星辰牌給你拍拍爪！",
      "嗷嗚～不管抽到哪一張，小猊都在旁邊陪你一起把方向看清楚！",
    ],
  },
  "tarot-yaoni-peek": {
    id: "tarot-yaoni-peek",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-floor-peek.svg",
    title: "窯小猊案頭偷瞄",
    category: "書房陪伴",
    motion: "peek-sway",
    accent: "celadon",
    whispers: [
      "哼唧……本猊只露兩隻耳朵偷看一眼，今天想問什麼小煩惱呀？",
      "汪嗚～牌桌暖好了，先深呼吸一下再抽今天的第一張牌吧！",
    ],
  },
  "trio-trick-xuanhu": {
    id: "trio-trick-xuanhu",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-fan-twirl.svg",
    title: "玄小狐轉扇獻藝",
    category: "靈獸才藝",
    motion: "celestial-twirl",
    accent: "gold",
    whispers: [
      "咻咻～看本狐一轉青瓷摺扇，把雜念跟烏雲通通搧去九霄雲外！",
      "嚶嗚！答對連擊這麼漂亮，值得本狐賞你一段專屬轉扇舞！",
    ],
  },
  "trio-trick-shuhe": {
    id: "trio-trick-shuhe",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-bell-dance.svg",
    title: "樞小鶴搖鈴報喜",
    category: "靈獸才藝",
    motion: "bell-chime",
    accent: "cinnabar",
    whispers: [
      "啾啾～銅鈴一響，今日好消息跟清晰靈感都準時報到囉！",
      "嘎咕！恭喜解鎖新進度，本鶴替你敲響書房報喜鈴！",
    ],
  },
  "trio-trick-yaoni": {
    id: "trio-trick-yaoni",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-lucky-roll.svg",
    title: "窯小猊招財打滾",
    category: "靈獸才藝",
    motion: "belly-bounce-roll",
    accent: "gold",
    whispers: [
      "嗷嗚！看本猊現場表演一個宋窯圓滾滾招財翻身，把好運滾到你桌前！",
      "汪嗚～壓力太大就看小猊打滾三圈，煩惱馬上少一半！",
    ],
  },
  "trio-turnaround-xuanhu-side": {
    id: "trio-turnaround-xuanhu-side",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-side.svg",
    title: "玄小狐側影巡案",
    category: "靈獸三視圖",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "嚶嗚，偶爾換個側面角度看局勢，原本卡住的結就鬆開了。",
    ],
  },
  "trio-turnaround-xuanhu-back": {
    id: "trio-turnaround-xuanhu-back",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-back.svg",
    title: "玄小狐蓬尾背影",
    category: "靈獸三視圖",
    motion: "peek-sway",
    accent: "cinnabar",
    whispers: [
      "呼嚕嚕……再強調一次，本狐是宋窯高訂嚴格單尾，這條尾巴可是精心梳過的！",
    ],
  },
  "trio-turnaround-shuhe-side": {
    id: "trio-turnaround-shuhe-side",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-side.svg",
    title: "樞小鶴側身理羽",
    category: "靈獸三視圖",
    motion: "wing-flutter",
    accent: "celadon",
    whispers: [
      "噗嚕噗嚕～整理好青瓷羽翼，隨時準備陪你翻開下一章牌典！",
    ],
  },
};

export const MASCOT_SCENE_LIST: readonly MascotSceneSpec[] = Object.values(MASCOT_SCENES);
