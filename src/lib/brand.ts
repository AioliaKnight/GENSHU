/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy, Commitments & Audience Copy Single Source of Truth
 *
 * Contemporary Taiwanese editorial voice:
 * poised, clear, unhurried Traditional Chinese with authentic East-West metaphysical depth.
 */

import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export interface BrandPillar {
  id: "science" | "classics" | "dialectics" | "manual";
  code: string;
  title: string;
  english: string;
  summary: string;
  evidence: string;
}

export interface AudienceStoryCard {
  id: "explorers" | "learners" | "practitioners";
  label: string;
  english: string;
  promise: string;
  primaryModules: string[];
}

export interface LifestyleMoment {
  id: string;
  title: string;
  english: string;
  description: string;
}

export interface BrandStory {
  eyebrow: string;
  headline: string;
  subheadline: string;
  paragraphs: string[];
  closingMotto: string;
}

export interface BrandEtymologyItem {
  glyph: string;
  roman: string;
  source: string;
  meaning: string;
}

export interface BrandVowItem {
  code: string;
  title: string;
  en: string;
  promise: string;
}

export interface BrandMoatItem {
  code: string;
  title: string;
  en: string;
  summary: string;
}

export interface AestheticPrinciple {
  code: string;
  title: string;
  en: string;
  detail: string;
}

export interface SevenDestinyStage {
  order: string;
  label: string;
  role: string;
  tier: "先天主軸" | "後天調適" | "修身自主";
  genshuMapping: string;
  meaning: string;
}

export const BRAND_IDENTITY = {
  zhName: "玄樞",
  legacyZhName: "天機玄樞",
  enName: "GENSHU",
  legacyEnName: "MingLi Studio",
  fullName: "GENSHU · 玄樞",
  tagline: "GENSHU｜準確的時間座標，決定你怎麼讀懂自己",
  shortSubtitle: "天文曆法實算 × 東西十脈並觀 × 自我覺察書房",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "關於 GENSHU · 玄樞",
    headline: "準確的時間座標，決定你怎麼讀懂自己。",
    subheadline:
      "GENSHU（玄樞）以真太陽時與東西方十套古典體系為底，把複雜命盤整理成一份克制、可查證的人生參照。",
    paragraphs: [
      "每個人出生時，都帶著各自的性格質地與步調。面臨轉職、關係、合作或低潮時，你真正需要的是一份冷靜、可查證的現況參照，而非武斷預言。",
      "玄樞從底層做起：以真太陽時與天文星曆公式直接排盤，確保相同生辰每次重算皆完全一致，並把東西方古典文獻轉寫成清晰白話，讓外在時機與內在心理在同一畫面交互驗證。",
      "透過活盤實驗室的日常回饋，命盤不再停留在出生那一天。我們期待以此串連命理新世代，逐步探索屬於 AI 世代的現代命理學——看清起點與風向，把選擇權留在你手裡。",
    ],
    closingMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "命理不該是含糊的預言，而是能反覆驗證的自我座標。",
  manifestoBody:
    "當東方命理與西方占星在同一畫面並排呈現，共通處能幫你確認與生俱來的優勢；彼此的差異，則如實映照外在時機與內心步調的落差，讓每一次決定都有所依據。",
  coreMetaphor: {
    label: "命理觀點",
    title: "命盤畫出地形圖，怎麼走始終由你決定",
    description:
      "古人說「一命二運三風水，四積陰德五讀書，六名七相」——先天底色與階段氣候決定眼前的路況，空間與名字提供細微調節；真正拉開人生差距的，始終是長期的待人、認知更新與對自己的照顧。",
  },
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "原廠結構",
      tier: "先天主軸",
      genshuMapping: "八字・西洋星盤・人類圖",
      meaning: "你處理壓力、累積成就與恢復電量的自然方式。辨認出來，就不用勉強套進別人的模板。",
    },
    {
      order: "二",
      label: "二運",
      role: "階段氣候",
      tier: "先天主軸",
      genshuMapping: "紫微流年・運勢曲線・行運",
      meaning: "每個階段有適合擴張的順風期，也有適合修整的蓄力期。看清氣候，少打無謂的逆風仗。",
    },
    {
      order: "三",
      label: "三風水",
      role: "環境秩序",
      tier: "後天調適",
      genshuMapping: "居家方位・玄空風水・吉方參考",
      meaning: "光線、動線與空間秩序會悄悄影響專注力與情緒底噪，整理好每天待最久的地方，思緒自然清朗。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "長期信用",
      tier: "修身自主",
      genshuMapping: "雙人合盤・人際邊界・日常復盤",
      meaning: "順境留餘地、關鍵時刻守承諾。你對待世界的方式會沉澱成口碑，成為最穩固的長期支持。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "認知更新",
      tier: "修身自主",
      genshuMapping: "白話典籍百科・術語速查",
      meaning: "持續閱讀與反思，把命盤提醒轉成獨立判斷力，不再輕易被焦慮或旁人的聲音牽著走。",
    },
    {
      order: "六",
      label: "六名",
      role: "對外識別",
      tier: "後天調適",
      genshuMapping: "康熙五格姓名解析",
      meaning: "名字是別人認識你的第一道聲音與印象，作為後天五行與氣場的溫和輔助，點到為止即可。",
    },
    {
      order: "七",
      label: "七相",
      role: "身心餘裕",
      tier: "修身自主",
      genshuMapping: "五行作息調養・生活狀態復盤",
      meaning: "神態與氣色藏不住你的作息與內在界線。睡夠、吃好、把心安頓穩，就是最實在的好氣色。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "想更認識自己的現代讀者",
      english: "For Everyday Explorers",
      promise:
        "不需要任何背景知識。打開就能看見自己的性格優勢、近期順逆節奏、關係步調差與具體行動提醒。",
      primaryModules: ["十脈總論", "活盤實驗室", "人生專論", "雙人合盤"],
    },
    {
      id: "learners",
      label: "喜歡交叉對照的命理學習者",
      english: "For Curious Learners",
      promise:
        "每個專有名詞都附有白話轉譯與原典出處，讓你在同一頁面並排比較八字、紫微、西洋星盤與人類圖。",
      primaryModules: ["東西方十套系統", "典籍百科", "術語速查", "白話導覽"],
    },
    {
      id: "practitioners",
      label: "命理顧問與生涯諮詢師",
      english: "For Practitioners & Advisors",
      promise:
        "把繁瑣的真太陽時換算、排盤核對與跨派整理交給系統即時完成，也能快速匯出命書，把時間留給對話。",
      primaryModules: ["顧問工作台", "親友檔案庫", "命書匯出", "深度合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "卡在轉職或合作的十字路口",
      english: "At Key Turning Points",
      description:
        "決定下一步之前，先對照流年節奏與活盤曲線，分清現在適合主動出擊，還是先守住籌碼。",
    },
    {
      id: "gathering",
      title: "想看懂伴侶或搭檔的步調差",
      english: "With Partners & Friends",
      description:
        "用雙人合盤攤開彼此的溝通習慣與盲點，把「為什麼你都不懂我」轉成具體的分工與理解。",
    },
    {
      id: "reflection",
      title: "深夜腦袋停不下來的十分鐘",
      english: "In Evening Reflection",
      description:
        "切到低眩光夜間墨硯模式，抽一張偉特塔羅或起一卦易經，替腦中打轉的念頭拉出一條清楚界線。",
    },
    {
      id: "study",
      title: "想把零散的命理知識系統讀懂",
      english: "In Leisurely Study",
      description:
        "隨時翻開東西方典籍百科與術語速查，不用在十個網站之間切換，就能比較各門派的底層邏輯。",
    },
    {
      id: "ritual",
      title: "替重要日子與日常挑個順心節奏",
      english: "For Daily Rituals",
      description:
        "依五行喜忌挑選天然水晶配色、參考康熙命名韻律，或為簽約、搬家與旅行挑個從容的好時機。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "面臨人生選擇時：對照年度順逆節奏，冷靜做出有把握的決定",
    "經營感情與合作時：透過雙人合盤看清彼此互補點與溝通邊界",
    "深夜整理思緒時：用塔羅、易經或盧恩快速釐清下一步方向",
    "想認識命理文化時：以現代白話對照東西方經典，讀懂各派邏輯",
    "日常質感儀式：五行水晶配色、姓名解析、挑好日子與完整命書匯出",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · 曆法實算",
      title: "天文公式直接運算，結果始終一致",
      english: "Astronomical Precision",
      summary:
        "依出生地自動校準真太陽時與節氣，所有命盤皆由曆法與星曆公式即時計算。同樣的生辰無論重算幾次，結果都完全一致。",
      evidence: "依出生地自動校準真太陽時與節氣",
    },
    {
      id: "classics",
      code: "02 · 白話原典",
      title: "把古典典籍轉寫成清晰生活語言",
      english: "Plain-Language Wisdom",
      summary: `彙整橫跨東西方的古典文獻與實務脈絡，將生硬難懂的古文與術語，轉化為翻開就能應用在工作與日常的白話建議。`,
      evidence: `整合 ${KB_MANIFEST.dbFileCount} 座東西方典籍脈絡`,
    },
    {
      id: "dialectics",
      code: "03 · 東西並觀",
      title: "十套體系同頁對照，立體看懂自己",
      english: "East Meets West",
      summary:
        "不必在八字與星座之間二選一。把東方命理的外在時機視角，與西方占星、人類圖的內在心理視角並排呈現，一次看清全貌。",
      evidence: "東方五派 × 西方五派交叉映照",
    },
    {
      id: "manual",
      code: "04 · 私密純粹",
      title: "免註冊即可體驗，資料留在自己裝置",
      english: "Private by Design",
      summary:
        "沒有強制登入與廣告追蹤。你的生辰與親友檔案預設只儲存在自己的手機或電腦裡，保有完整的掌控權。",
      evidence: "免註冊直接使用・資料不上傳外流",
    },
  ] as BrandPillar[],
  brandMoats: [
    {
      code: "01",
      title: "天文實算，每次都一樣準",
      en: "Consistent Precision",
      summary: "依出生地與歷史夏令時間自動換算真太陽時，所有排盤由曆法公式直接完成，絕不憑記憶猜測。",
    },
    {
      code: "02",
      title: "隨生活演化的活盤實驗室",
      en: "Living Chart",
      summary: "透過情境問答與日常回饋微調個人狀態，讓靜態命盤貼近真實的成長與變化。",
    },
    {
      code: "03",
      title: "有憑有據的透明解讀",
      en: "Transparent References",
      summary: "每段分析都標明對應的宮位、星象或典籍脈絡，想查出處隨時能點開對照。",
    },
    {
      code: "04",
      title: "跨文化的現代白話整理",
      en: "Modern Plain Language",
      summary: "把橫跨東西方的經典語彙轉成平實流暢的現代中文，沒有門檻也能輕鬆讀懂。",
    },
    {
      code: "05",
      title: "延伸到日常的生活美學",
      en: "Everyday Aesthetics",
      summary: "結合五行水晶配色、姓名參考、開運桌布與命書匯出，讓自我覺察自然融入生活。",
    },
  ] as BrandMoatItem[],
  commercialStandards: [
    "隱私歸你所有：免註冊就能開始排盤，生辰與收藏檔案預設只留在你的個人裝置，不販售也不做廣告追蹤。",
    "計算規則透明：清楚標示真太陽時與節氣依據；即使不確定出生時辰，也會自動調整分析重心並說明參考範圍。",
    "尊重自由意志：不靠恐嚇話術推銷，也不替你做決定；只提供清楚的節奏分析與風險提醒，選擇權永遠在你手上。",
  ],
  brandEtymology: {
    eyebrow: "命名與起源",
    title: "GENSHU · 玄樞的字義與願景",
    lead: "「一陽一陰謂之道，去繁存真謂之樞」——串連東西方交互驗證，開啟屬於 AI 世代的新命理學。",
    items: [
      {
        glyph: "GEN",
        roman: "出生原點・命理新世代",
        source: "詞根 gen-（產生、出生、種類）× Generation（世代）",
        meaning: "既指向每個人出生當下的時間座標，也代表串連命理新世代的起點——讓千年智慧走出陳舊框架，與當代生活和 AI 世代接軌。",
      },
      {
        glyph: "SHU",
        roman: "百科之書・統籌中樞",
        source: "音同「書」（百科）× 字落「樞」（中樞）",
        meaning: "音同「書」，匯聚東西方經典與現代白話百科；字落「樞」，是最關鍵的統籌與串聯中樞，讓原本各自為政的門派彼此對話、交互驗證。",
      },
      {
        glyph: "玄樞",
        roman: "去繁存真・演化未來",
        source: "「一陽一陰謂之道，去繁存真謂之樞」",
        meaning: "以「玄」向內看清表象之下的性格紋理，以「樞」穩住人生軸心；在東西交互驗證與長期真實回饋之上，持續研發屬於 AI 世代的新命理學。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "01",
      title: "不靠猜測，只用天文實算",
      en: "Astronomical Precision",
      promise: "干支、節氣、宮位與行星度數全由天文星曆直接運算，不交給語言模型憑印象拼湊，重算永遠一致。",
    },
    {
      code: "02",
      title: "每句話都找得到出處",
      en: "Traceable References",
      promise: "所有分析都對應實際盤面與東西方典籍脈絡，說得清楚、查得到根據，不寫模稜兩可的套話。",
    },
    {
      code: "03",
      title: "不迴避東西方觀點的分歧",
      en: "Cross-System Honesty",
      promise: "東方與西方重疊處確認你的主場優勢；出現分歧時直接拆解外境與內心的落差，讓你看得更立體。",
    },
    {
      code: "04",
      title: "把壓力說清楚，但不製造恐慌",
      en: "Grounded Clarity",
      promise: "遇到化忌、刑沖或低潮期，不靠宿命恐嚇吸睛，只提供清楚的風險邊界與具體的緩衝節奏。",
    },
    {
      code: "05",
      title: "你的檔案，永遠只屬於你",
      en: "Private by Default",
      promise: "免註冊即可排盤，零廣告追蹤，所有生辰與日誌預設只留存於你的個人裝置，隨時可帶走或清空。",
    },
  ] as BrandVowItem[],
  aestheticCharter: {
    eyebrow: "設計語言",
    title: "為長文閱讀而生的宋瓷介面",
    subtitle: "取法北宋汝窯天青釉色與紙本書籍的排版秩序，讓每一次檢視命盤都清晰、耐看、沒有視覺負擔。",
    principles: [
      {
        code: "01 · 秩序",
        title: "紙本般的留白與層級",
        en: "Editorial Clarity",
        detail: "以克制的線條、清晰的字級與適當留白取代堆砌感，即使閱讀長篇命盤解析也不容易疲勞。",
      },
      {
        code: "02 · 晝夜",
        title: "日間素宣，夜間墨硯",
        en: "Day & Night Modes",
        detail: "白天是溫潤柔和的宣紙米白，夜晚一鍵切換為低眩光的松煙墨色，在不同光線下都舒適好讀。",
      },
      {
        code: "03 · 純粹",
        title: "把畫面留給內容本身",
        en: "Zero Visual Clutter",
        detail: "不放浮誇特效、倒數計時或干擾式彈窗，讓你打開就能直接聚焦在自己的盤面與思考上。",
      },
    ] as AestheticPrinciple[],
  },
} as const;
