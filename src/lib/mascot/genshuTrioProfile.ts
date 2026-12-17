/**
 * GENSHU · 玄樞 — Official Mascot Trio Character Bible & 36 Animated Scene Registry
 *
 * Canonical 3-Mascot Cast (玄樞書房三靈獸):
 * 1. 玄小狐 (Xuan-Hu)  — 宋窯青瓷單尾靈狐 · 推演、占卦、星軌與洞察
 * 2. 樞小鶴 (Shu-He)   — 丹頂銜卷小仙鶴   · 晨間黃曆、節氣、開卷與導覽
 * 3. 窯小猊 (Yao-Ni)   — 宋窯雲紋小瑞獸   · 定心落印、情緒安撫與合盤守護
 *
 * All 36 sprite assets in `public/mascot/*.png` are edge-to-edge zero-white-rim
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
      "機敏好奇、熟讀東西六十五部典籍的書房參謀，講求理性印證、絕不宿命恐嚇。",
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
      "準時熱忱、條理分明的報時使者，擅長把繁複星象化繁為簡，陪新手輕鬆開卷。",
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
      "忠誠療癒又帶反差萌的案頭守護者，順風時陪你歡笑，能量低時陪你安心喘口氣。",
  },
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
 * 36 Distinct Scenario-Specific Animated Applications (12 per mascot, 1-to-1 with 36 PNGs)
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
    whispers: ["早安，今日星軌與老黃曆已替你備妥。", "趁晨氣清朗，先定下今天最想推進的一件事。"],
  },
  "home-midday": {
    id: "home-midday",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-star-gaze.png",
    title: "正午觀星",
    category: "首頁時辰",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: ["午時陽氣正盛，適合果斷處理核心決策。", "抬頭看清大局，比急著補細節更有力。"],
  },
  "home-dusk": {
    id: "home-dusk",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-zen-tea.png",
    title: "傍晚品茗",
    category: "首頁時辰",
    motion: "tea-steam",
    accent: "celadon",
    whispers: ["辛苦了，喝口青瓷暖茶，替今天收個漂亮尾。", "酉戌之交宜收斂節奏，留點空白給自己。"],
  },
  "home-night": {
    id: "home-night",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-sleep-curl.png",
    title: "深夜蜷睡",
    category: "首頁時辰",
    motion: "sleep-drift",
    accent: "celadon",
    whispers: ["夜深宜養神，未完的事先寄放在玄樞書房吧。", "好好睡一覺，本身就是最好的節奏校準。"],
  },
  "home-newcomer": {
    id: "home-newcomer",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-scroll-carry.png",
    title: "銜卷迎賓",
    category: "首頁時辰",
    motion: "wing-flutter",
    accent: "celadon",
    whispers: ["初次見面，我幫你把四步開卷儀式的卷軸銜來了。", "不用懂任何術語，一步步翻開你的原廠手冊。"],
  },
  "home-empty-shelf": {
    id: "home-empty-shelf",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-big-yawn.png",
    title: "書架待啟",
    category: "首頁時辰",
    motion: "sleep-drift",
    accent: "gold",
    whispers: ["書架還空著呢，完成開卷儀式後我來幫你看管命造。", "隨時都能收錄自己與親友的星盤檔案。"],
  },

  // === 2. 每日運勢與黃曆定心 (6) ===
  "briefing-high": {
    id: "briefing-high",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-beaming-smile.png",
    title: "順風展顏待印",
    category: "每日簡報",
    motion: "joy-bounce",
    accent: "gold",
    whispers: ["今日順風窗全開，長按落印把這份好節奏定下來。", "好運氣難得，先定心再出手更能穩拿成果。"],
  },
  "briefing-steady": {
    id: "briefing-steady",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-zen-meditate.png",
    title: "靜坐定氣待印",
    category: "每日簡報",
    motion: "float-breathe",
    accent: "celadon",
    whispers: ["節奏平穩有序，長按右側印章陪你為今天定調。", "守住既有步調，不急不躁最省心。"],
  },
  "briefing-low": {
    id: "briefing-low",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-belly-roll.png",
    title: "低潮翻肚安撫",
    category: "每日簡報",
    motion: "roll-wiggle",
    accent: "celadon",
    whispers: ["能量偏低的日子，先翻個肚喘口氣，落印守心就行。", "風向雜亂時，少做重大決定就是好決定。"],
  },
  "briefing-charging": {
    id: "briefing-charging",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-charge.png",
    title: "舉印蓄能定心",
    category: "每日簡報",
    motion: "seal-charge",
    accent: "cinnabar",
    whispers: ["深呼吸，茶金靈氣正在印面凝聚…", "穩住心神，馬上為今日落下硃砂定心印。"],
  },
  "briefing-stamped": {
    id: "briefing-stamped",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-celebrate.png",
    title: "落印歡呼禮成",
    category: "每日簡報",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: ["落印禮成！今天這份專注由我替你鎮守。", "硃砂印記已定，安心照自己的步調前行吧。"],
  },
  "briefing-sealed": {
    id: "briefing-sealed",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-seal-guard.png",
    title: "定心護印",
    category: "每日簡報",
    motion: "seal-pulse",
    accent: "cinnabar",
    whispers: ["今日定心硃砂印已落成，我替你守住這份專注。", "心定則事明，今天照自己的節奏走就好。"],
  },
  "briefing-almanac": {
    id: "briefing-almanac",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-scroll-peek.png",
    title: "黃曆翻卷",
    category: "每日簡報",
    motion: "peek-sway",
    accent: "gold",
    whispers: ["翻開今日老黃曆，避開沖煞、順勢行事更從容。", "宜忌是節奏提醒，不是束縛你的框框。"],
  },
  "briefing-notify": {
    id: "briefing-notify",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-wing-flap.png",
    title: "晨報推播啟飛",
    category: "每日簡報",
    motion: "wing-flutter",
    accent: "cinnabar",
    whispers: ["開啟每日晨報提醒，我每天準時飛來遞星訊。", "離線也能推播，不怕錯過節氣與關鍵流日。"],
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
    whispers: ["先寫下你想鐫刻在典藏字卡上的名號吧。", "留白也可以，我會用「緣主」恭敬落款。"],
  },
  "onboarding-step2": {
    id: "onboarding-step2",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-head-tilt.png",
    title: "生辰推演",
    category: "開卷儀式",
    motion: "compass-tilt",
    accent: "gold",
    whispers: ["國曆或農曆都能自動換算，放心填寫即可。", "出生年月日藏著你的先天底色與流年節奏。"],
  },
  "onboarding-step3": {
    id: "onboarding-step3",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-tea-pour.png",
    title: "時辰校時",
    category: "開卷儀式",
    motion: "peek-sway",
    accent: "gold",
    whispers: ["不確定精確時辰也沒關係，可開啟未知時辰模式。", "晝夜天光弧會即時幫你對照古典十二時辰。"],
  },
  "onboarding-step4": {
    id: "onboarding-step4",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-floor-peek.png",
    title: "經緯定盤",
    category: "開卷儀式",
    motion: "peek-sway",
    accent: "celadon",
    whispers: ["選好出生城市，真太陽時與星盤宮位就全就位了。", "最後一步，馬上就能揭開專屬天賦字卡。"],
  },
  "onboarding-calibrating": {
    id: "onboarding-calibrating",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-star-scroll.png",
    title: "十脈校準",
    category: "開卷儀式",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: ["東西十脈正在同步校對，稍候片刻即將成卷。", "所有計算皆為確定性天文與古典演算法。"],
  },
  "onboarding-reveal": {
    id: "onboarding-reveal",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-orb-hug.png",
    title: "揭盤賀喜",
    category: "開卷儀式",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: ["專屬典藏字卡鐫刻完成，快收藏起來吧。", "點選下方按鈕即可進入完整十脈總論。"],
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
    whispers: ["一事一占，心中默念清楚問題再搖開元通寶。", "六次成卦後，看清阻力比猜成敗更關鍵。"],
  },
  "iching-casting": {
    id: "iching-casting",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-hug-tail.png",
    title: "專注搖卦中",
    category: "占卜儀式",
    motion: "coin-shake",
    accent: "cinnabar",
    whispers: ["銅錢落地成爻中，保持專注想著眼前這件事。", "初爻至上爻正逐筆繪製本卦與變卦。"],
  },
  "iching-complete": {
    id: "iching-complete",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-happy-laugh.png",
    title: "六爻成卦",
    category: "占卜儀式",
    motion: "joy-bounce",
    accent: "gold",
    whispers: ["六爻已成，來看世應關係與三十日應期線索。", "動爻是破局關鍵，記得細讀爻辭指引。"],
  },
  "tarot-question": {
    id: "tarot-question",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-tarot-peek.png",
    title: "塔羅暗中傾聽",
    category: "占卜儀式",
    motion: "peek-sway",
    accent: "celadon",
    whispers: ["問題越具體（含對象與時間），牌面回應越銳利。", "寫好題目後，靜心洗牌抽出屬於此刻的鏡像。"],
  },
  "tarot-shuffle": {
    id: "tarot-shuffle",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-side.png",
    title: "洗牌定念",
    category: "占卜儀式",
    motion: "float-breathe",
    accent: "gold",
    whispers: ["深呼吸三次，讓直覺挑出最有感應的那幾張牌。", "牌面映照的是你內在尚未說破的答案。"],
  },
  "tarot-drawn": {
    id: "tarot-drawn",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-paws-up.png",
    title: "牌陣揭曉",
    category: "占卜儀式",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: ["牌陣已展開，四層元素尊貴與心理洞察都備齊了。", "逆位不是壞事，往往代表能量正在內在醞釀。"],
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
    whispers: ["五行生剋看的是能量平衡，沒有絕對好壞。", "搭配窮通寶鑑與滴天髓，看清自己的用神節奏。"],
  },
  "ziwei-palace": {
    id: "ziwei-palace",
    mascot: "xuanhu",
    imageSrc: "/mascot/xuanhu-back.png",
    title: "紫微十二宮",
    category: "十脈工坊",
    motion: "orbit-gaze",
    accent: "gold",
    whispers: ["飛星四化串起宮位互動，哪裡化祿哪裡就有機會。", "命宮看本質，遷移與官祿看你在世界的舞台。"],
  },
  "astro-transit": {
    id: "astro-transit",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-cloud-glide.png",
    title: "西方行運星盤",
    category: "十脈工坊",
    motion: "compass-tilt",
    accent: "gold",
    whispers: ["NASA 星曆即時比對本命與流日行運相位。", "外行星過境是長期蛻變的訊號，不必畏懼。"],
  },
  "qimen-plate": {
    id: "qimen-plate",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-side.png",
    title: "奇門遁甲盤",
    category: "十脈工坊",
    motion: "compass-tilt",
    accent: "celadon",
    whispers: ["時家拆補轉盤幫你看清當下方位與主動優勢。", "先選好問事用神，八十一格判詞會更聚焦。"],
  },
  "runes-cast": {
    id: "runes-cast",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-back.png",
    title: "北歐盧恩符文",
    category: "十脈工坊",
    motion: "float-breathe",
    accent: "gold",
    whispers: ["古弗薩克二十四枚符文，簡短卻直指行動核心。", "可手動翻石或交由系統隨機抽石。"],
  },
  "kabbalah-tree": {
    id: "kabbalah-tree",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-zen-meditate.png",
    title: "卡巴拉生命之樹",
    category: "十脈工坊",
    motion: "tea-steam",
    accent: "celadon",
    whispers: ["十個質點與二十二條路徑，映照內在意識成長。", "靜下心來感受每顆行星對應的生命課題。"],
  },
  "compat-harmony": {
    id: "compat-harmony",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-beaming-smile.png",
    title: "合盤契合歡笑",
    category: "十脈工坊",
    motion: "joy-bounce",
    accent: "cinnabar",
    whispers: ["三系統交叉比對，看懂彼此最順暢的相處模式。", "感情與合夥的互補點，都整理成白話建議了。"],
  },
  "compat-reflect": {
    id: "compat-reflect",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-three-quarter.png",
    title: "合盤磨合覺察",
    category: "十脈工坊",
    motion: "peek-sway",
    accent: "celadon",
    whispers: ["分數低不代表不合，而是提醒溝通界線在哪裡。", "先理解彼此的預設語言，很多誤會就會消散。"],
  },
  "fengshui-compass": {
    id: "fengshui-compass",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-front.png",
    title: "玄空風水護宅",
    category: "十脈工坊",
    motion: "seal-pulse",
    accent: "gold",
    whispers: ["九運飛星與八宅方位，優先調整書桌與臥室動線。", "整潔明亮與氣流順暢，永遠是空間布局第一原則。"],
  },
  "naming-atelier": {
    id: "naming-atelier",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-side.png",
    title: "康熙命名工坊",
    category: "十脈工坊",
    motion: "float-breathe",
    accent: "celadon",
    whispers: ["依康熙字典實筆與五行喜用，篩出聲韻溫潤的好名。", "名字是每天被呼喚的祝福，念起來順口最重要。"],
  },
  "kline-surge": {
    id: "kline-surge",
    mascot: "yaoni",
    imageSrc: "/mascot/yaoni-back.png",
    title: "流年運勢 K 線",
    category: "十脈工坊",
    motion: "orbit-gaze",
    accent: "cinnabar",
    whispers: ["把十年大運與流年起伏畫成曲線，提早看懂攻守週期。", "低檔蓄力、高檔收割，人生與行情一樣講節奏。"],
  },
  "zen-rest": {
    id: "zen-rest",
    mascot: "shuhe",
    imageSrc: "/mascot/shuhe-sleep-puff.png",
    title: "書房靜心小憩",
    category: "十脈工坊",
    motion: "sleep-drift",
    accent: "celadon",
    whispers: ["看累了就合上卷軸，泡杯茶歇一會兒再回來。", "玄樞三靈獸隨時在書房等你。"],
  },
};

export const MASCOT_SCENE_LIST: readonly MascotSceneSpec[] = Object.values(MASCOT_SCENES);
