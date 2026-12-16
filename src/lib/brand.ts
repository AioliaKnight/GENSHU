/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy & Audience Copy Single Source of Truth
 *
 * Written strictly in consumer-facing editorial voice: warm, serene, authoritative,
 * and free of internal engineering, CIS, or business-strategy jargon.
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

export const BRAND_IDENTITY = {
  zhName: "玄樞",
  legacyZhName: "天機玄樞",
  enName: "GENSHU",
  legacyEnName: "MingLi Studio",
  fullName: "GENSHU · 玄樞",
  tagline: "你的天賦出廠手冊｜天文實算 × 東西十脈自我覺察平台",
  shortSubtitle: "你的天賦出廠手冊 · 東西十脈映照",
  englishTagline: "GENSHU — The Human Operating Manual · East-West Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "OUR STORY · 關於 GENSHU 玄樞",
    headline: "每個人來到世界時，都帶著一份原廠設定。我們幫你讀懂它。",
    subheadline:
      "不談宿命，不造焦慮。讓八字、紫微、占星與人類圖同台對話——看見你的天賦底牌，也讀懂內在的拉扯與選擇。",
    paragraphs: [
      "我們活在一個什麼都能查到、卻最難看懂自己的時代。想了解命理時，眼前往往只有兩種聲音：一邊是晦澀難懂、動輒用恐嚇製造不安的傳統口訣；另一邊則是流於消遣、看過就忘的碎片化測驗。",
      `GENSHU · 玄樞想為你留住第三種可能。我們以天文曆法為尺，梳理 ${KB_MANIFEST.dbFileCount} 部東西方經典，將東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（占星、人類圖、塔羅、吠陀月宿、靈數盧恩）放進同一面鏡子裡相互印證。`,
      "我們不只找出十脈共振的天賦強項，更刻意保留東西方觀點之間的張力與分歧——因為唯有看清外在角色與內在渴望的拉扯，你才能從被慣性推著走，走向真正清醒的人生選擇。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "命理不該是寫死的劇本，而是一本結合天文曆法與千年經典的「人類出廠使用說明書」。",
  manifestoBody:
    "當東方五脈與西方五脈在同一座標上對話，它們的共通之處，會幫你確認與生俱來的天賦底牌；而它們的矛盾與張力，則會誠實映照出你內在最值得覺察的成長課題。",
  coreMetaphor: {
    label: "ORIGIN · 為什麼叫「人類原廠說明書」",
    title: "你的出生時刻，藏著你最順手的使用方式",
    description:
      "就像一件精密器物總附有一冊手冊：讀懂自己的天賦構造、最適合發揮的環境與節奏，也提前認出壓力過載時的盲點警訊，你就能少走一點內耗的彎路，用最自在的方式走自己的路。",
  },
  targetAudiences: [
    {
      id: "explorers",
      label: "想更懂自己的人",
      english: "For Self-Discovery",
      promise:
        "一頁讀懂你的天賦底牌、順流節奏與感情相處模式；和朋友聚會聊八字、對星座、看人類圖，總能聊進彼此心裡。",
      primaryModules: ["全盤總覽", "雙人合盤", "宋版金句卡", "開運小工具"],
    },
    {
      id: "learners",
      label: "熱愛探索命理的人",
      english: "For Curious Minds",
      promise:
        "不必在晦澀古文裡迷路。每個術語都附帶典籍原義與現代白話，讓你真正看懂東西方十大體系背後的脈絡與邏輯。",
      primaryModules: ["東西十脈專館", `${KB_MANIFEST.dbFileCount} 部原典百科`, "白話導覽卡", "十脈交叉對照"],
    },
    {
      id: "practitioners",
      label: "專業諮詢師與研究者",
      english: "For Practitioners",
      promise:
        "把繁瑣的真太陽時校正、飛星排盤與跨派比對交給系統，一鍵匯出精美署名命書，把寶貴時間留給人與人的深度對話。",
      primaryModules: ["專業工作台", "客戶檔案庫", "署名命書匯出", "三脈合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "深夜迷惘、站在轉折點時",
      english: "At a Crossroads",
      description:
        "面對職涯轉換、關係拉扯或重要抉擇，不聽恐嚇式的宿命論，而是看清自己此刻的運勢節奏、盲點邊界與選擇權。",
    },
    {
      id: "gathering",
      title: "與好友、伴侶促膝長談時",
      english: "With Friends & Loved Ones",
      description:
        "打開雙人合盤或十脈總覽，對照彼此的八字、星盤與人類圖，輕鬆開啟一場有溫度、有深度的靈魂對話。",
    },
    {
      id: "sharing",
      title: "想在社群留下獨特印記時",
      english: "Sharing Your Signature",
      description:
        "一鍵生成宋版美學命格金句卡與專屬開運符印鎖屏，把你的性格底色化成最具質感的個人名片。",
    },
    {
      id: "study",
      title: "靜心研讀東西方智慧時",
      english: "In Quiet Study",
      description:
        `隨手點開任何專有名詞，就能對照 ${KB_MANIFEST.dbFileCount} 部古今經典與現代白話，把千年智慧變成日常可用的思維工具。`,
    },
    {
      id: "ritual",
      title: "為重要日子與日常開運準備時",
      english: "For Meaningful Days",
      description:
        "無論是依本命五行搭配專屬水晶手串、為新生兒斟酌好名，或替重要決定擇定吉日，都能找到安心的依據。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "深夜迷惘時：看清此刻的節奏與盲點邊界，在清醒中找回選擇權",
    "好友相聚時：即時對照彼此的八字、紫微、星盤與人類圖，聊進彼此心裡",
    "社群分享時：一鍵生成宋版命格金句卡與專屬符印鎖屏，展現個人美學",
    `靜心自學時：白話對照 ${KB_MANIFEST.dbFileCount} 部東西方經典，系統化理解命理背後的邏輯`,
    "日常儀式時：五行水晶配珠、新生兒命名斟酌、專屬擇吉與顧問命書交付",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · PRECISION",
      title: "天文級精準，不靠運氣與套話",
      english: "Astronomical Precision",
      summary:
        "以秒級真太陽時、歷史夏令時校準與天文星曆為底層，拒絕隨機亂數與模稜兩可的心理話術，每一次排盤都經得起反覆檢驗。",
      evidence: "相同生辰每次推演皆一致重現",
    },
    {
      id: "classics",
      code: "02 · CLASSICAL CANON",
      title: `${KB_MANIFEST.dbFileCount} 部經典，句句有據可查`,
      english: "Classical Lineage",
      summary: `完整梳理 ${KB_MANIFEST.dbFileCount} 部東西方經典脈絡（《窮通寶鑑》《滴天髓》《紫微全書》《周易》《Liber 777》等），將艱澀古文轉譯為現代人讀得懂的生活洞察。`,
      evidence: `收錄 ${KB_MANIFEST.dbFileCount} 部東西方經典原義對照`,
    },
    {
      id: "dialectics",
      code: "03 · EAST MEETS WEST",
      title: "不只看共通，更看見你的張力",
      english: "Resonance & Tension",
      summary:
        "不迷信單一門派。讓東方五脈與西方五脈同台對話：高度一致處，是你可以放心發揮的天賦；彼此分歧處，正是突破慣性、看見內在拉扯的起點。",
      evidence: "東西十脈跨六大人生維度交叉印證",
    },
    {
      id: "manual",
      code: "04 · SELF-MASTERY",
      title: "命盤不是劇本，而是你的手冊",
      english: "Clarity Over Fate",
      summary:
        "我們反對任何形式的宿命恐嚇。把古老符號轉化為清晰的自我覺察與行動指南，陪你理解天性、接納限制，活出更從容的自己。",
      evidence: "堅持理性客觀・絕無宿命恐嚇語彙",
    },
  ] as BrandPillar[],
  commercialStandards: [
    "隱私完全屬於你：無須註冊即可使用，生辰與收藏檔案僅保存在你的個人裝置，絕不外流或用於廣告追蹤",
    "透明且可回溯：每一份排盤皆公開曆法與節氣基準，不確定出生時辰時亦會自動標示精準度",
    "理性與尊重並重：我們提供自我探索的鏡子，永遠把人生的決定權留給清醒的你",
  ],
} as const;
