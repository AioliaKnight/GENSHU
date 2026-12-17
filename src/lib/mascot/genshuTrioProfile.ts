/**
 * GENSHU · 玄樞 — Official Mascot Trio Character Bible & 38 Animated Scene Registry
 *
 * Canonical 3-Mascot Cast (玄樞書房三靈獸):
 * 1. 玄小狐 (Xuan-Hu)  — 宋窯青瓷單尾靈狐 · 推演、占卦、星軌與洞察
 * 2. 樞小鶴 (Shu-He)   — 丹頂銜卷小仙鶴   · 晨間黃曆、節氣、開卷與導覽
 * 3. 窯小猊 (Yao-Ni)   — 宋窯雲紋小瑞獸   · 定心落印、情緒安撫與合盤守護
 *
 * All sprite assets in `public/mascot/*.png` are edge-to-edge zero-white-rim
 * transparent PNGs (256×256) engineered for both Yang (light) & Yin (dark) themes.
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
  | "lantern-sway";

export type MascotAccent = "celadon" | "gold" | "cinnabar";

export interface MascotCharacterSpec {
  id: MascotId;
  nameZh: string;
  nameEn: string;
  epithet: string;
  domain: string;
  avatarSrc: string;
  traits: readonly string[];
  personality: string;
}

export const GENSHU_MASCOT_TRIO: Record<MascotId, MascotCharacterSpec> = {
  xuanhu: {
    id: "xuanhu",
    nameZh: "玄小狐",
    nameEn: "Xuan-Hu",
    epithet: "宋窯青瓷・單尾伴讀靈狐",
    domain: "推演、六爻占卦、塔羅問事與星軌洞察",
    avatarSrc: "/mascot/xuanhu-front.png",
    traits: [
      "嚴格單尾設計：僅一條蓬鬆大尾，尾尖淡硃砂（#DC6046）",
      "雙耳內側施汝窯青瓷釉色（#3A6D66），頸繫青瓷緞帶領結",
      "額心淡硃砂印、頭頂懸浮古茶金細星環（#82602d）",
    ],
    personality:
      "機敏好奇、愛護自己蓬鬆大尾巴的書房參謀，講求理性印證、絕不宿命恐嚇，偶爾會用輕鬆冷幽默化解焦慮。",
  },
  shuhe: {
    id: "shuhe",
    nameZh: "樞小鶴",
    nameEn: "Shu-He",
    epithet: "丹頂銜卷・天時報訊幼鶴",
    domain: "開卷儀式、晨間黃曆、節氣星訊與知識導覽",
    avatarSrc: "/mascot/shuhe-front.png",
    traits: [
      "圓潤蓬鬆幼鶴體態，頭頂天然淡硃砂丹頂紅冠",
      "雙翼與尾羽末梢暈染汝窯青瓷，輕拍翅膀時靈動俏皮",
      "頸間懸掛古茶金袖珍星盤羅盤，常銜古卷報訊",
    ],
    personality:
      "準時熱忱、有點小碎念又超講義氣的報時小管家，擅長把複雜星象講成白話小抄，陪新手輕鬆開卷。",
  },
  yaoni: {
    id: "yaoni",
    nameZh: "窯小猊",
    nameEn: "Yao-Ni",
    epithet: "宋窯雲紋・護案定心小瑞獸",
    domain: "每日定心落印、低潮安撫、合盤守護與靜心留白",
    avatarSrc: "/mascot/yaoni-front.png",
    traits: [
      "融合幼犬親和與宋代青瓷香爐瑞獸（狻猊），青瓷捲雲紋圍領與垂耳尖",
      "單一捲雲小尾、額心淡硃砂印與頭頂懸浮古茶金小環",
      "情緒飽滿，會舉爪、翻肚打滾、捂嘴打哈欠並忠誠守護硃砂印",
    ],
    personality:
      "忠誠療癒又帶反差萌的案頭守護者，順風時陪你歡呼，累的時候直接翻肚討拍，幫你把煩惱擋在門外。",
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
    "頭頂這個茶金星環不是裝飾品喔，偶爾也會幫我接收好運訊號。",
    "別盯著煩惱看啦，偶爾也要盯著可愛的靈狐補一下心情電量。",
    "書房六十五部古籍我都翻過了，裡面沒寫任何一條規定你不能偷閒。",
    "嚶嗚～再戳一下本狐就要把你今天的煩惱通通叼去後院埋起來囉！",
    "嗷嗚！耳朵動了一下不是風吹的，是感應到你今天其實很需要一句誇獎。",
    "咻咻～大尾巴幫你掃一掃桌上的壞運氣，順便掃出一點好心情！",
    "呼嚕嚕……其實本狐平常很正經的，只有遇到你才會一直想賣萌。",
    "嚶嗚！別再懷疑自己啦，連一萬三千字的康熙字典都找不出比你更努力的字！",
    "嗷嗚～如果你現在覺得有點無聊，我可以表演「原地盯著星環發呆三秒鐘」。",
    "咻咻！本狐剛偷瞄了一下明天，看起來比今天還要溫柔一點點喔。",
    "嚶嗚～偷偷塞一顆隱形小糖果給你，吃完記得把嘴角往上提兩公分！",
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
    "嘎咕！誰說仙鶴一定要高冷？當你的專屬搞笑報時員才是最快樂的工作！",
    "啾啾～今天就算只完成了一件小事也很棒，本鶴直接幫你蓋上滿分章！",
    "噗嚕噗嚕！剛才和玄小狐猜拳贏了，所以今天由我負責逗你開心！嘎咕！",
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
  | "zen-rest";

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
    imageSrc: "/mascot/shuhe-morning-bell.png",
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
    imageSrc: "/mascot/xuanhu-star-gaze.png",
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
    imageSrc: "/mascot/xuanhu-zen-tea.png",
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
    imageSrc: "/mascot/xuanhu-sleep-curl.png",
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
    imageSrc: "/mascot/shuhe-scroll-carry.png",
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
    imageSrc: "/mascot/yaoni-big-yawn.png",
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
    imageSrc: "/mascot/yaoni-beaming-smile.png",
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
    imageSrc: "/mascot/yaoni-zen-meditate.png",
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
    imageSrc: "/mascot/yaoni-belly-roll.png",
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
    imageSrc: "/mascot/yaoni-seal-charge.png",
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
    imageSrc: "/mascot/yaoni-seal-celebrate.png",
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
    imageSrc: "/mascot/yaoni-seal-guard.png",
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
    imageSrc: "/mascot/shuhe-scroll-peek.png",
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
    imageSrc: "/mascot/shuhe-wing-flap.png",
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
    imageSrc: "/mascot/shuhe-front.png",
    title: "立名定儀",
    category: "開卷儀式",
    motion: "float-breathe",
    accent: "celadon",
    whispers: [
      "先告訴我怎麼稱呼你吧！寫本名、暱稱，甚至江湖名號都可以喔。",
      "想保持神祕留白也沒問題，我會恭恭敬敬叫你一聲「緣主」。",
      "這個名字會印在你的專屬典藏字卡上，寫一個看了會開心稱呼吧！",
      "紙筆都鋪平了，只等你落下第一筆名號就正式開卷囉。",
      "放心，你的資料都安安靜靜待在你的裝置裡，我嘴巴很緊的。",
    ],
  },
  "onboarding-step2": {
    id: "onboarding-step2",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-head-tilt.png",
    title: "生辰推演",
    category: "開卷儀式",
    motion: "compass-tilt",
    accent: "gold",
    whispers: [
      "國曆農曆我都會自動換算，不用自己翻萬年曆翻到眼花喔。",
      "出生那天的星光排列，藏著你與生俱來的天賦小外掛。",
      "歪頭思考中……只要填好年月日，十套東西方系統就會同時動起來！",
      "放心填，我絕對不會把你的年齡拿去到處廣播的，這點狐格我還有。",
      "每一組生日都是獨一無二的密碼，來看看你的先天底色長怎樣吧。",
    ],
  },
  "onboarding-step3": {
    id: "onboarding-step3",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-tea-pour.png",
    title: "時辰校時",
    category: "開卷儀式",
    motion: "peek-sway",
    accent: "gold",
    whispers: [
      "忘記幾點出生也沒關係！開啟「未知時辰模式」一樣算得超精準。",
      "先喝口茶慢慢想，晝夜天光弧會即時幫你對照古典十二時辰喔。",
      "如果只記得「大概吃飯時間」或「半夜」，也能先選個接近的區間。",
      "時辰決定了你與世界互動的微調濾鏡，就算不知道也不會被扣分啦。",
      "我邊倒茶邊等你，完全不用趕，選到最安心的選項再往下一步就好。",
    ],
  },
  "onboarding-step4": {
    id: "onboarding-step4",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-floor-peek.png",
    title: "經緯定盤",
    category: "開卷儀式",
    motion: "peek-sway",
    accent: "celadon",
    whispers: [
      "偷偷探頭看！選好出生城市，真太陽時跟星盤宮位就全部對齊囉。",
      "最後一步啦！選完地點馬上就能揭開你的專屬天賦字卡，超期待！",
      "不同經緯度的太陽角度都不一樣，我們連這點小細節都幫你算進去了。",
      "找不到小鎮的話，選最近的大城市就完全夠準囉！",
      "我已經把硃砂印準備好了，就等這一步按下去幫你蓋章開盤！",
    ],
  },
  "onboarding-calibrating": {
    id: "onboarding-calibrating",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-star-scroll.png",
    title: "十脈校準",
    category: "開卷儀式",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: [
      "東西方十套系統同步開機中！我爪子敲算盤的速度已經冒煙了。",
      "真太陽時校準、NASA 星曆比對、六十五部典籍檢索……馬上好！",
      "這些全都是嚴謹的確定性天文與古典演算法，絕不是隨便亂抽籤喔。",
      "眨個眼的工夫，你的專屬人生原廠手冊就要熱騰騰出爐囉。",
      "星軌對齊中，請稍候三秒，好戲立刻登場！",
    ],
  },
  "onboarding-reveal": {
    id: "onboarding-reveal",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-orb-hug.png",
    title: "揭盤賀喜",
    category: "開卷儀式",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: [
      "登登登登！專屬典藏字卡鐫刻完成，快存起來炫耀一下吧！",
      "恭喜正式成為玄樞書房的貴賓，三隻靈獸以後就跟你混啦。",
      "這張字卡超級適合截圖收藏，點下方按鈕就能看完整十脈總論喔。",
      "開盤大吉！原來你的天賦組合這麼有意思，我都忍不住多看兩眼。",
      "第一頁翻開囉，接下來就讓我們陪你把人生劇本讀得更輕鬆吧！",
    ],
  },

  // === 4. 六爻與塔羅占卜儀式 (6) ===
  "iching-ready": {
    id: "iching-ready",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-bronze-coin.png",
    title: "候卦捧銅錢",
    category: "占卜儀式",
    motion: "coin-shake",
    accent: "gold",
    whispers: [
      "開元通寶我已經擦得亮晶晶了，心裡想好一個清楚的問題再搖喔！",
      "記得「一事一占」原則，不要問完不滿意又偷搖第二次啦，我會抓包喔。",
      "六爻最厲害的不是猜對錯，而是幫你看清真正的阻力卡在哪裡。",
      "深呼吸把腦中的問題說清楚，越具體，卦象回你的話越直球！",
      "銅錢準備就緒，隨時聽你口令開搖！",
    ],
  },
  "iching-casting": {
    id: "iching-casting",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-hug-tail.png",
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
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-happy-laugh.png",
    title: "六爻成卦",
    category: "占卜儀式",
    motion: "joy-bounce",
    accent: "gold",
    whispers: [
      "六爻成卦啦！世應關係跟三十日應期小抄我都幫你畫好重點了。",
      "有動爻的地方就是破局關鍵，快去看看爻辭給了什麼神助攻！",
      "卦象展開囉，不管吉凶，看懂下一步怎麼出牌才是最賺的。",
      "辛苦搖了六次，手痠了嗎？答案已經乖乖排隊等你翻閱啦！",
      "這卦很有意思呢，記得順便對照一下變卦的後續走向喔。",
    ],
  },
  "tarot-question": {
    id: "tarot-question",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-tarot-peek.png",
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
    imageSrc: "/mascot/xuanhu-side.png",
    title: "洗牌定念",
    category: "占卜儀式",
    motion: "float-breathe",
    accent: "gold",
    whispers: [
      "刷刷刷……深呼吸三次，等一下第一眼看順眼的那張牌就是它！",
      "洗牌時放輕鬆，不要太用力盯著牌背，直覺喜歡輕鬆的氣氛。",
      "七十八張牌正在重新排隊，屬於此刻的鏡像馬上就會浮出來。",
      "心靜下來，雜念交給我用尾巴掃到旁邊去。",
      "好了好了，牌組充滿能量了，準備交給你的手指做決定！",
    ],
  },
  "tarot-drawn": {
    id: "tarot-drawn",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-paws-up.png",
    title: "牌陣揭曉",
    category: "占卜儀式",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: [
      "雙爪舉高高！牌陣揭曉囉，元素尊貴跟心理洞察都熱騰騰端上來了！",
      "抽到逆位先別嚇到喔，逆位通常只是能量還在內心慢慢發酵啦。",
      "哇，這組牌面的互動好有故事感，快點開牌義慢慢品嚐！",
      "每張牌都是一面溫柔的小鏡子，照見你現在最需要聽見的話。",
      "選得超有靈感！看完解讀後，選一個最小也最容易做的行動試試吧。",
    ],
  },

  // === 5. 東西十脈與專題工坊 (12) ===
  "bazi-chart": {
    id: "bazi-chart",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-front.png",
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
    imageSrc: "/mascot/xuanhu-back.png",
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
    imageSrc: "/mascot/shuhe-cloud-glide.png",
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
    imageSrc: "/mascot/shuhe-side.png",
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
    imageSrc: "/mascot/shuhe-back.png",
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
    imageSrc: "/mascot/yaoni-zen-meditate.png",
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
    imageSrc: "/mascot/yaoni-beaming-smile.png",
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
    imageSrc: "/mascot/yaoni-three-quarter.png",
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
    imageSrc: "/mascot/yaoni-front.png",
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
    imageSrc: "/mascot/yaoni-side.png",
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
    imageSrc: "/mascot/yaoni-back.png",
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
    imageSrc: "/mascot/shuhe-sleep-puff.png",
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
};

export const MASCOT_SCENE_LIST: readonly MascotSceneSpec[] = Object.values(MASCOT_SCENES);
