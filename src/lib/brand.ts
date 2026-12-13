/**
 * GENSHU · 天機玄樞 — Brand Identity, Philosophy, Target Audiences & Commercial Ecosystem Single Source of Truth (CIS v4.0)
 *
 * Core Philosophy:
 * Metaphysics is grounded in astronomical science and classical textual dialectics.
 * By comparing where Eastern and Western systems converge (resonances) and diverge (productive tensions),
 * this platform serves as a "Human Factory Manual & Operating Guide" — decoding your innate factory
 * settings so you can cultivate deeper self-awareness and elevate your spiritual clarity.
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

export interface TargetAudienceProfile {
  id: "explorers" | "learners" | "practitioners";
  label: string;
  english: string;
  promise: string;
  primaryModules: string[];
}

export interface CommercialStream {
  id: "subscription" | "mentor_marketplace" | "craft_commerce" | "ip_cobranding";
  title: string;
  english: string;
  summary: string;
}

export interface BrandStory {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  closingMotto: string;
}

export const BRAND_IDENTITY = {
  cisVersion: "v4.0",
  zhName: "天機玄樞",
  enName: "GENSHU",
  legacyEnName: "MingLi Studio",
  fullName: "GENSHU · 天機玄樞",
  tagline: "人類原廠使用說明書｜東西十脈科學與古典交叉論證平台",
  shortSubtitle: "人類原廠使用說明書 · 東西十脈論證",
  englishTagline: "GENSHU — The Human Operating Manual · East-West Scientific & Classical Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "BRAND STORY · 品牌起源與故事",
    headline: "每個人來到世界時，都帶著一套精密的原廠設定。",
    paragraphs: [
      "我們活在一個資訊過載、卻最缺乏「自我使用說明」的時代。市面上的命理工具往往走向兩個極端：一邊是晦澀難懂、動輒以宿命恐嚇的傳統口訣；另一邊則是流於娛樂、缺乏脈絡的碎片化測驗。",
      `GENSHU · 天機玄樞由此誕生。我們將東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（占星、人類圖、塔羅、吠陀月宿、靈數盧恩）置於同一套天文曆法座標與 ${KB_MANIFEST.dbFileCount} 座歷代原典資料庫中，以純確定性演算法交叉比對。`,
      "我們不只找出十脈共振的「原廠天賦底牌」，更刻意呈現東西方體系之間的「張力與分歧」——因為唯有看清外在結構與內在心理的拉扯，人才能從被慣性推著走，進階到以自由意志清醒掌舵。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "命理不是宿命論的劇本，而是一本結合天文曆法科學與千年古典實證的「人類出廠使用說明書」。",
  manifestoBody:
    "天機玄樞將東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（西洋星盤、人類圖、塔羅、吠陀月宿、靈數盧恩）置於同一套確定性運算座標中。我們不只呈現「共通之處」以確認你的原廠天賦底牌，更刻意保留並剖析各派之間的「矛盾與張力」——因為真正能提升心靈層次與自由意志的，往往正是系統分歧處的自我覺察。",
  coreMetaphor: {
    label: "核心產品隱喻",
    title: "你的出生時刻，就是一份「原廠設定規格書」",
    description:
      "就像精密儀器附帶原廠手冊：了解自己的硬體特性（天賦強項）、最佳運行環境（喜用與節奏）、過熱警訊（壓力盲點）與升級路徑（心靈修煉），你才能用最省力、最清醒的方式駕馭人生。",
  },
  targetAudiences: [
    {
      id: "explorers",
      label: "大眾自我探索者",
      english: "Everyday Explorers",
      promise: "透過總論一頁讀懂原廠設定，輕鬆成為朋友聚會與 Threads 社群交流的深度談資。",
      primaryModules: ["全盤總覽", "雙人合盤", "社群金句卡", "開運小工具"],
    },
    {
      id: "learners",
      label: "命理愛好者與自學者",
      english: "Enthusiasts & Learners",
      promise: "作為互動式東西命理百科全書，以白話對照古籍原義，建立理性且具教育意義的命理素養。",
      primaryModules: ["東西十脈專館", "47 座原典百科", "白話導覽卡", "十脈交叉驗證"],
    },
    {
      id: "practitioners",
      label: "專業命理師與諮詢顧問",
      english: "Practitioners & Mentors",
      promise: "以確定性天文排盤、原典證據鏈與署名命書匯出放大專業價值，並銜接認證導師媒合生態。",
      primaryModules: ["專業工作台", "客戶命造金庫", "顧問報告匯出", "認證導師專區"],
    },
  ] as TargetAudienceProfile[],
  usageScenarios: [
    "朋友聚會交流：即時互查八字、紫微、星盤與人類圖異同，自然開啟高品質對話",
    "Threads／IG 社群話題：一鍵匯出宋版命格金句卡與開運鎖屏，切入命理流行討論串",
    "古典自學百科：白話轉譯搭配 47 座古籍原典，系統化理解東西方命理邏輯",
    "高流量命理小工具：水晶手串配珠、符印鎖屏與微刺青、新生兒命名與專屬擇吉",
    "命理師實務工具：高效率排盤、三脈合盤與專業顧問報告交付",
  ],
  voiceGuidelines: {
    persona: "當代策展人 × 溫潤學者 × 專業顧問",
    principles: [
      "白話精準：每個專業術語皆附現代生活轉譯",
      "客觀理性：使用傾向、節奏、張力與建議配置，絕不使用宿命恐嚇語彙",
      "證據透明：所有論斷可追溯至星曆度數、五行四參合或古籍出處",
    ],
  },
  commercialEcosystem: [
    {
      id: "subscription",
      title: "分級內容訂閱制",
      english: "Freemium × Subscription",
      summary: "總論、基礎排盤與趣味小工具免費引流；深層原典解讀、流年 K 線與專業工作台採 Pro／Master 訂閱制解鎖（純確定性引擎，無隨機話術）。",
    },
    {
      id: "mentor_marketplace",
      title: "認證命理導師媒合網",
      english: "Verified Mentor Marketplace",
      summary: "類似家教網的分門別類專家媒合模式，將有深度決策需求的使用者精準導流至各流派付費認證導師。",
    },
    {
      id: "craft_commerce",
      title: "造物小工具 × 實體電商",
      english: "Tool-to-Commerce",
      summary: "由水晶手串、符印鎖屏與康熙命名工坊自然延伸至天然礦石客製手串、開運印章與精裝實體命書販售。",
    },
    {
      id: "ip_cobranding",
      title: "IP 名人聯名與原生策展廣告",
      english: "Native IP Co-Branding",
      summary: "遵循 CIS v4.0 畫廊書腰規範，於章節分隔與小工具結果頁置入聯名橫幅與限定主題企劃，維持高質感品牌調性。",
    },
  ] as CommercialStream[],
  pillars: [
    {
      id: "science",
      code: "01 · SCIENTIFIC BASIS",
      title: "天文曆法與確定性演算法",
      english: "Astronomical Precision",
      summary:
        "以秒級天文真太陽時（均時差 EoT）、歷史夏令時校準、NASA VSOP87 星曆與牛頓迭代 88° 太陽弧為底層，拒絕隨機亂數與恐嚇話術。",
      evidence: "確定性推演・相同生辰 100% 重現一致盤面",
    },
    {
      id: "classics",
      code: "02 · CLASSICAL CANON",
      title: "歷代典籍原義交叉考證",
      english: "Classical Dialectics",
      summary: `完整結構化收錄 ${KB_MANIFEST.dbFileCount} 座東西方經典資料庫（《窮通寶鑑》《滴天髓》《三命通會》《紫微全書》《周易》《Liber 777》等），每一句白話斷語皆可溯源典籍原義。`,
      evidence: `${KB_MANIFEST.dbFileCount} 座結構化原典庫・可追溯盤面證據鏈`,
    },
    {
      id: "dialectics",
      code: "03 · CONVERGENCE & TENSION",
      title: "東西方共通與矛盾雙軌論證",
      english: "East-West Comparison",
      summary:
        "不神化單一門派。東西十脈在六大人生維度同台投票：高共識處確認你的核心優勢，分歧矛盾處則標示出內在拉扯與自由意志可介入的成長空間。",
      evidence: "6 大維度 × 10 大體系同頻率與離散度實算",
    },
    {
      id: "manual",
      code: "04 · HUMAN OPERATING MANUAL",
      title: "以自我覺察與心靈成長為歸宿",
      english: "Self-Mastery & Clarity",
      summary:
        "將晦澀命理術語轉譯為現代人看得懂的「原廠規格、排錯指南與行動協議」，協助你理解天性、接納限制，進而提升內在覺察與心靈層次。",
      evidence: "去宿命論原則・零恐嚇語彙自動化稽核",
    },
  ] as BrandPillar[],
  commercialStandards: [
    "隱私優先：生辰與客戶檔案 100% 採本機 IndexedDB 雙軌加密留存，免註冊不外流",
    "三層受眾：同步服務大眾自我探索、命理百科自學者與專業命理顧問工作台",
    "透明合規：明確標示天文演算法邊界、未知時辰降權機制與理性決策免責聲明",
  ],
} as const;
