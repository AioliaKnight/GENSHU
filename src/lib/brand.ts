/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy, Commitments & Audience Copy Single Source of Truth
 *
 * Contemporary Taiwanese editorial voice:
 * quiet, warm, unhurried Traditional Chinese ("安靜明鏡 × 溫潤清醒")
 * with authentic East-West metaphysical depth and AI-era forward vision.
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

export interface PhilosophyPerspective {
  code: string;
  title: string;
  en: string;
  body: string;
}

export const BRAND_IDENTITY = {
  zhName: "玄樞",
  legacyZhName: "天機玄樞",
  enName: "GENSHU",
  legacyEnName: "MingLi Studio",
  fullName: "GENSHU · 玄樞",
  tagline: "GENSHU｜在喧囂的日常裡，留一面真正懂你的安靜明鏡",
  shortSubtitle: "天文曆法實算 × 東西十脈並觀 × 自我覺察書房",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "關於 GENSHU · 玄樞",
    headline: "在喧囂的日常裡，留一面真正懂你的安靜明鏡。",
    subheadline:
      "從真太陽時十脈命盤到會隨你演化的「活盤實驗室」，GENSHU 把艱澀古籍翻成聽得懂的生活白話，陪你看清何時順勢衝刺、何時留白蓄力。",
    paragraphs: [
      "每個人來到這個世界的那一刻，都帶著自己獨有的性格質地、感受方式與時間步調。只是長大以後，我們太習慣照著別人的時區奔跑——直到站在轉職、感情、合作或低潮的路口，才發現心裡真正渴望的，從來不是一句非黑即白的武斷預言，而是一面不急不躁、能幫自己看清現況與方向的安靜明鏡。",
      "過去想要認識命理，總得在雜亂的排盤網頁與艱澀術語之間反覆摸索；直接詢問聊天機器人，又常遇上排錯干支、前後矛盾的困擾。玄樞選擇從最踏實的底層做起：所有排盤皆依出生地自動校準真太陽時，以天文曆法與星曆公式直接實算，確保同一個生辰無論隔了多久重算，結果都始終如一；並將橫跨東西方的古典文獻，細細轉寫成現代人一讀就懂的生活白話。",
      "東方五脈長於觀測外在環境的順逆與時間風向，西方五脈善於照見內在的心理需求與能量節奏。當十套體系第一次在同一個安靜的版面上並排對話、交互驗證——重疊之處，給你認出自身天賦的篤定；分歧之處，則如實映照出外在機會與內心步調之間的時間差。這正是「GENSHU」的初衷：以 GEN 指向生命原點與命理新世代的開端，以 SHU 匯聚東西方百科之「書」與統籌串聯之「樞」。",
      "古人的命理誕生於變動緩慢的時代，而我們所處的 AI 世代，工作形態、人際關係與自我認同都在快速重組。透過「活盤實驗室」的日常回饋，命盤不再只是一張定格在出生那天的紙，而是會隨你的成長、選擇與真實體感一起呼吸的動態參照。我們期待以玄樞為起點，在嚴守隱私與天文實算的基礎上，一步步探索並研發出屬於 AI 世代的現代命理學。",
    ],
    closingMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "命理不該是令人不安的預言，而是幫你讀懂自己的安靜明鏡。",
  manifestoBody:
    "命盤畫出的是你所處的地形與季節，而往哪裡走、跟誰並肩、什麼時候轉彎——選擇權，始終安穩地握在你自己手裡。",
  coreMetaphor: {
    label: "命理觀點",
    title: "命盤畫出人生地形與季節，怎麼走始終由你決定",
    description:
      "我們相信命理的價值，不在於替你寫好結局，而在於幫你聽懂時間的節奏、認出自己的質地。順風時知道怎麼張帆，逆風時懂得安心留白。",
  },
  philosophyPerspectives: [
    {
      code: "觀點 01",
      title: "命盤是氣候與地形，不是不可更改的劇本",
      en: "Map, Not a Verdict",
      body: "我們不把「身弱」「化忌」或「空宮」寫成宿命標籤。所謂順逆，本質上只是不同階段的氣候提醒：順風時適合把帆張開、順勢推進；逆風時適合修補船身、留白蓄力。看懂季節，是為了在對的時候做對的事，而不是向命運低頭。",
    },
    {
      code: "觀點 02",
      title: "單一門派各有視角，東西並觀才見立體",
      en: "Cross-Cultural Verification",
      body: "就像看一座山不能只站在同一個山腳。東方命理擅長描繪大環境的格局與流年轉折，西方星盤與人類圖擅長聽見你內心的渴望、焦慮與恢復能量的方式。讓兩邊在同一畫面交互驗證，既不會過度迷信外境，也不會忽略內在的真實感受。",
    },
    {
      code: "觀點 03",
      title: "命理應該隨人成長，走向 AI 世代的新實證",
      en: "Living Metaphysics",
      body: "出生時間給了你先天的起點，但後天的環境、閱讀、關係與每一次選擇，都在悄悄改寫你與命盤互動的方式。玄樞堅持底層天文零誤差實算，再結合活盤的日常回饋持續校準——讓千年智慧走出靜態斷言，成為陪你一起演化的當代自我覺察方法。",
    },
  ] as PhilosophyPerspective[],
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "先天底色",
      tier: "先天主軸",
      genshuMapping: "八字・西洋星盤・人類圖",
      meaning: "你與生俱來的性格質地、天賦傾向與恢復能量的方式。認出自己的模樣，就不用勉強活成別人的樣子。",
    },
    {
      order: "二",
      label: "二運",
      role: "階段氣候",
      tier: "先天主軸",
      genshuMapping: "紫微流年・運勢曲線・行運",
      meaning: "不同年份與階段各自有適合推進或沉澱的節奏。看清眼前的氣候，懂得順勢而為，也懂得安心留白。",
    },
    {
      order: "三",
      label: "三風水",
      role: "生活空間",
      tier: "後天調適",
      genshuMapping: "居家方位・玄空風水・吉方參考",
      meaning: "光線、動線與居住秩序會悄悄影響專注力與心境。把每天待最久的空間整理順手，思緒自然清朗。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "待人與信用",
      tier: "修身自主",
      genshuMapping: "雙人合盤・人際邊界・日常復盤",
      meaning: "在順境留有餘地、重諾守信並善待他人。長期累積下來的善意與口碑，往往在關鍵時刻成為最穩固的支持。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "持續成長",
      tier: "修身自主",
      genshuMapping: "白話典籍百科・術語速查",
      meaning: "透過閱讀與反思打開視野，把命盤上的提醒化作清醒獨立的判斷力，不再輕易被焦慮或旁人的聲音牽著走。",
    },
    {
      order: "六",
      label: "六名",
      role: "名字韻律",
      tier: "後天調適",
      genshuMapping: "康熙五格姓名解析",
      meaning: "名字是他人認識你的第一道聲音與印象，作為後天五行與格局的溫和輔助，點到為止、不喧賓奪主。",
    },
    {
      order: "七",
      label: "七相",
      role: "身心氣色",
      tier: "修身自主",
      genshuMapping: "五行作息調養・生活狀態復盤",
      meaning: "神態與氣色映照著日常作息與內在安定。把睡眠、飲食與心情安頓好，心定下來了，氣色自然溫潤明亮。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "想更了解自己的日常讀者",
      english: "For Everyday Explorers",
      promise:
        "不需要任何命理背景，一頁就能讀懂自己的性格優勢、近期生活節奏、感情互動步調與年度重心。",
      primaryModules: ["個人總覽", "活盤實驗室", "人生專論", "雙人合盤"],
    },
    {
      id: "learners",
      label: "喜歡交叉對照的命理學習者",
      english: "For Curious Learners",
      promise:
        "每個專有名詞都附有白話解釋與原典脈絡，能直接並排對照八字、紫微、西洋星盤與人類圖的觀點。",
      primaryModules: ["東西方十套系統", "典籍百科", "術語速查", "白話導覽"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "把繁複的真太陽時換算、排盤與跨派對照交給系統即時完成，也能快速匯出命書，把心力留給深度對話。",
      primaryModules: ["顧問工作台", "親友檔案庫", "命書匯出", "深度雙人合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "面臨重要選擇的十字路口",
      english: "At Key Turning Points",
      description:
        "正在猶豫轉職、合作或人生下一步時，打開流年節奏與活盤曲線，看清此刻適合順勢推進，還是先留白蓄力。",
    },
    {
      id: "gathering",
      title: "想更懂身邊重要的人",
      english: "With Partners & Friends",
      description:
        "透過雙人合盤對照伴侶、朋友或工作夥伴的性格與溝通步調，把日常摩擦轉成彼此體諒的理解。",
    },
    {
      id: "reflection",
      title: "深夜想安靜整理思緒的片刻",
      english: "In Evening Reflection",
      description:
        "切換到柔和的夜間墨硯主題，抽一張偉特塔羅、占一卦易經或翻開盧恩符文，替眼前打轉的困惑理出頭緒。",
    },
    {
      id: "study",
      title: "有空想認識東西方命理文化",
      english: "In Leisurely Study",
      description:
        "隨時翻閱白話典籍百科與術語解說，不用在多個網站間切換，就能輕鬆讀懂東西方各派背後的邏輯。",
    },
    {
      id: "ritual",
      title: "替重要日子與日常挑個順心節奏",
      english: "For Daily Rituals",
      description:
        "依自己的五行喜忌挑選天然水晶配色、參考康熙命名韻律，或為簽約、搬家與旅行挑個從容順心的好日子。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "面臨人生選擇時：對照年度順逆節奏，從容做出有把握的決定",
    "經營感情與合作時：透過雙人合盤看清彼此互補點與溝通邊界",
    "深夜整理思緒時：用塔羅、易經或盧恩安靜釐清下一步方向",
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
      evidence: "東方五派 × 西方五派交互驗證",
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
    eyebrow: "關於 GENSHU · 玄樞",
    title: "為什麼取名為「玄樞」？",
    lead: "把古老的智慧凝練成現代人看得懂、用得上的生活參考，幫你在變動裡找到屬於自己的中心點。",
    items: [
      {
        glyph: "GENSHU",
        roman: "品牌字標",
        source: "GEN（出生原點・新世代）× SHU（百科之書・統籌中樞）",
        meaning: "代表這座隨身自我覺察書房——拿掉傳統命理網站的雜亂感，用安靜好讀的版面串起東西方十套系統，連結命理新世代與 AI 時代的新可能。",
      },
      {
        glyph: "玄",
        roman: "向內看清自己",
        source: "《道德經》「玄之又玄，眾妙之門」",
        meaning: "象徵尚未被忙碌日常看見的深層特質與天賦，提醒我們在奔波之餘，偶爾停下來聽見自己內在的聲音。",
      },
      {
        glyph: "樞",
        roman: "穩住人生支點",
        source: "《說文解字》「樞，戶樞也」· 北斗天樞",
        meaning: "象徵轉動門扉的軸心。無論外在環境與流年怎麼變化，看懂自己的結構與節奏，就能穩穩掌握方向。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "01",
      title: "曆法實算，拒絕臆測",
      en: "Zero Guesswork",
      promise: "干支、節氣、宮位與行星度數全由天文星曆直接運算，不交給語言模型憑印象猜測，每次重算永遠一致。",
    },
    {
      code: "02",
      title: "每段解讀都有依據",
      en: "Grounded in Classics",
      promise: "所有解析皆對應實際盤面與東西方經典脈絡，說得清楚、查得到出處，不寫模稜兩可的套話。",
    },
    {
      code: "03",
      title: "誠實呈現東西方視角",
      en: "Honest Perspectives",
      promise: "東方與西方一致處幫你確認優勢；出現不同切角時也如實說明外境與內心的落差，讓你看得更立體。",
    },
    {
      code: "04",
      title: "說清節奏，不製造焦慮",
      en: "Grounded Clarity",
      promise: "面對化忌、刑沖或低潮期，不靠宿命恐嚇吸睛，而是溫和給出清楚的風險邊界與蓄力提醒。",
    },
    {
      code: "05",
      title: "把隱私與主導權還給你",
      en: "Private & Autonomous",
      promise: "免註冊即可體驗，無干擾彈窗，所有生辰與日誌預設只留存在你的個人裝置裡，隨時可帶走或清空。",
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
