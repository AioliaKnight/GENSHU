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
      "每個人出生時，都帶著各自不同的性格質地與能量步調。當生活來到轉職、感情、合作或低潮的轉折點，我們真正想找的，往往不是一句武斷的預言，而是一份能幫自己看清現況與方向的參考。",
      "過去查命盤總得在多個網站與艱澀術語之間來回切換，直接詢問聊天機器人又常排錯干支、前後矛盾。玄樞從底層做起：所有排盤皆以天文曆法與星曆公式直接運算，並把橫跨東西方的古典典籍轉寫成清晰好讀的現代白話；同時透過「活盤實驗室」的日常回饋，讓盤面隨你的真實生活持續校準。",
      "東方命理長於描繪外在環境與時機順逆，西方占星與人類圖長於照見內在需求與心理節奏。讓兩大文明體系交互驗證，只是第一步；我們更期待在準確曆法與真實生活回饋的累積之上，串連起命理的新世代，逐步發展出屬於 AI 世代的現代命理學——幫你看清起點與風向，同時把選擇權永遠留在你手裡。",
    ],
    closingMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "命理不該是含糊的預言，而是能反覆驗證的自我座標。",
  manifestoBody:
    "當東方命理與西方占星在同一畫面並排呈現，共通處能幫你確認與生俱來的優勢；彼此的差異，則如實映照外在時機與內心步調的落差，讓每一次決定都有所依據。",
  coreMetaphor: {
    label: "命理觀點",
    title: "循「一命二運三風水，四積陰德五讀書，六名七相」看懂本命與自主",
    description:
      "先天命格與流年時運勾勒出起點和氣候，空間與名字是後天的細微調適；而真正決定人生厚度的，始終是長期的待人、學習與自我照顧。",
  },
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "先天底色",
      tier: "先天主軸",
      genshuMapping: "八字・西洋星盤・人類圖",
      meaning: "與生俱來的性格特質與天賦傾向，幫你找到最自然、最省力的發揮位置。",
    },
    {
      order: "二",
      label: "二運",
      role: "時機起伏",
      tier: "先天主軸",
      genshuMapping: "紫微流年・運勢曲線・行運",
      meaning: "不同年份與階段的順逆節奏，提醒你何時適合推進、何時適合沉澱蓄力。",
    },
    {
      order: "三",
      label: "三風水",
      role: "生活空間",
      tier: "後天調適",
      genshuMapping: "居家方位・玄空風水・吉方參考",
      meaning: "整理居住與工作環境的動線與方位，減少日常干擾，讓思緒更專注清明。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "待人與信用",
      tier: "修身自主",
      genshuMapping: "雙人合盤・人際邊界・日常復盤",
      meaning: "在順境留有餘地、重諾守信並善待他人，長期累積的信任就是最穩固的貴人。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "持續成長",
      tier: "修身自主",
      genshuMapping: "白話典籍百科・術語速查",
      meaning: "透過持續學習打開視野，把命盤上的提醒轉化為清醒獨立的判斷力。",
    },
    {
      order: "六",
      label: "六名",
      role: "名字輔助",
      tier: "後天調適",
      genshuMapping: "康熙五格姓名解析",
      meaning: "名字作為對外稱呼與五行輔助參考，配合個人格局微調，不喧賓奪主。",
    },
    {
      order: "七",
      label: "七相",
      role: "氣色與狀態",
      tier: "修身自主",
      genshuMapping: "五行作息調養・生活狀態復盤",
      meaning: "神態與氣色反映著日常作息與內在安定，把睡眠、健康與心情顧好就是好相。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "想更了解自己的日常讀者",
      english: "For Everyday Explorers",
      promise:
        "不需要任何命理背景，一頁就能看懂自己的性格優勢、近期生活節奏、感情互動方式與年度重點。",
      primaryModules: ["個人總覽", "活盤實驗室", "人生專論", "雙人合盤"],
    },
    {
      id: "learners",
      label: "對東西方命理有興趣的學習者",
      english: "For Curious Learners",
      promise:
        "每個專有名詞都附有白話解釋與典籍脈絡，能直接並排對照八字、紫微、西洋星盤與人類圖的觀點。",
      primaryModules: ["東西方十套系統", "典籍百科", "術語速查", "新手導覽"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "把繁複的真太陽時換算、排盤與跨派對照交給系統即時完成，也能快速匯出命書，把心力留給深度對話。",
      primaryModules: ["專業工作台", "多組檔案管理", "命書匯出", "深度雙人合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "面臨重要選擇的十字路口",
      english: "At Key Turning Points",
      description:
        "正在猶豫轉職、合作或人生下一步時，打開運勢節奏看清現在是順風期還是蓄力期。",
    },
    {
      id: "gathering",
      title: "想更懂身邊重要的人",
      english: "With Partners & Friends",
      description:
        "透過雙人合盤對照伴侶、朋友或工作夥伴的性格與溝通習慣，把摩擦轉成理解。",
    },
    {
      id: "reflection",
      title: "深夜想整理思緒的片刻",
      english: "In Evening Reflection",
      description:
        "切換到沉靜的夜間墨硯主題，抽一張偉特塔羅、占一卦易經或翻開盧恩符文，替眼前困惑理出頭緒。",
    },
    {
      id: "study",
      title: "有空想認識傳統命理文化",
      english: "In Leisurely Study",
      description:
        "隨時翻閱白話典籍與術語解說，輕鬆讀懂東方干支與西方星盤背後的邏輯。",
    },
    {
      id: "ritual",
      title: "挑選日常小物或重要日子",
      english: "For Daily Rituals",
      description:
        "依自己的五行喜忌挑選天然水晶配色、參考命名韻律，或為簽約、搬家與旅行挑個順心的好日子。",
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
      title: "曆法實算，拒絕臆測",
      en: "Zero Guesswork",
      promise: "干支、節氣、宮位與行星度數全由天文曆法公式直接計算，不靠語言模型憑印象猜測，重算永遠一致。",
    },
    {
      code: "02",
      title: "每段解讀都有依據",
      en: "Grounded in Classics",
      promise: "所有解析皆對應實際盤面與東西方經典脈絡，說得清楚、查得到出處，不寫空泛的套話。",
    },
    {
      code: "03",
      title: "誠實呈現東西方差異",
      en: "Honest Perspectives",
      promise: "東方與西方觀點一致時幫你確認優勢；出現不同切角時也如實說明原因，讓自我認識更立體。",
    },
    {
      code: "04",
      title: "看完真的用得上",
      en: "Made for Real Life",
      promise: "不只貼上性格標籤，更整理出具體的年度節奏、適合把握的時機與值得留意的提醒。",
    },
    {
      code: "05",
      title: "把隱私與主導權還給你",
      en: "Private & Autonomous",
      promise: "免註冊即可使用，無干擾彈窗，生辰檔案只保存在你的個人裝置裡，絕不外流。",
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
