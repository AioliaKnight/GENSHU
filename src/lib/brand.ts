/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy & Audience Copy Single Source of Truth
 *
 * Written strictly in consumer-facing editorial voice: clear, contemporary, serene,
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

export interface AestheticPrinciple {
  code: string;
  title: string;
  en: string;
  detail: string;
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
    eyebrow: "BRAND PHILOSOPHY · 關於 GENSHU 玄樞",
    headline: "把千年天文曆法與古典智慧，轉譯為當代清醒者的自我參照系統。",
    subheadline:
      "去魅而存敬，以雙鏡映照自己。讓東方五脈的外境時勢與西方五脈的內在動能同台辯證，看見天賦底牌、淨收益與邊界。",
    paragraphs: [
      "資訊過載的時代，我們能查到全世界的答案，卻往往看不清自己此刻的節奏。談到命理，市面常見兩種極端：一邊是晦澀難解、用恐嚇製造焦慮的傳統話術；另一邊則是迎合演算法、看過即忘的快餐心理測驗。",
      `GENSHU · 玄樞選擇開闢第三條路——以秒級真太陽時與天文星曆為尺，結構化整理 ${KB_MANIFEST.dbFileCount} 座東西方經典原典，將東方五脈（八字、紫微、姓名、奇門、風水）與西方及跨文化五脈（西洋星盤、人類圖、塔羅、印度月宿、靈數盧恩）置於同一套確定性座標系中交叉對照。`,
      "東方擅長描繪外在舞台、結構承載與流年順逆；西方擅長拆解心理原型、能量續航與內在決策權威。我們同時揭露十脈高度共振的天賦優勢，與東西方觀點之間的張力溫差——因為看清「外境與心境的時間差」，並用淨收益思維衡量代價與煞車線，才是真正成熟的自我覺察。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "以天文曆法科學與千年古典實證為底盤，為每一位清醒思考者編纂專屬的「人類出廠使用說明書」。",
  manifestoBody:
    "當東方五脈與西方五脈在同一座標上展開對話，它們的共通之處幫你錨定與生俱來的天賦底牌；它們的矛盾與張力則誠實映照外境時勢與內在步調的時間差，讓每一次人生選擇都有據可依。",
  coreMetaphor: {
    label: "ORIGIN · 為什麼稱為「天賦出廠手冊」",
    title: "理解自己的出廠構造，把力氣留在真正順流的賽道",
    description:
      "每一件精密器物都附帶說明書，記錄最佳操作區間與過載警訊。讀懂你的天賦結構、外在時勢窗口與能量回血節律，能幫你避開無謂內耗，在順風期果斷放大成果，在逆風期從容築底。",
  },
  targetAudiences: [
    {
      id: "explorers",
      label: "追求清醒自覺的現代人",
      english: "For Modern Self-Navigators",
      promise:
        "跳脫艱澀術語與宿命焦慮，一頁掌握性格底色、職涯談薪節奏、感情互動邊界與年度攻守時間窗，讓自我探索成為日常決策工具。",
      primaryModules: ["原廠總論", "人生六大專論", "東西十脈辯證", "雙人三脈合盤"],
    },
    {
      id: "learners",
      label: "深度研讀東西方典籍的探索者",
      english: "For Comparative Thinkers",
      promise:
        "告別碎片化口訣。每個名詞皆附古典原義與現代白話轉譯，並能並排比較東西方十大體系的座標邏輯、陣營一致度與論證依據。",
      primaryModules: ["東西十脈專館", `${KB_MANIFEST.dbFileCount} 座原典百科`, "東西論點詳解", "白話導覽卡"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "將繁複的真太陽時校正、四化飛星、星曆行運與跨派反證交由確定性引擎即時完成，一鍵匯出結構化命書，把時間專注在深度陪伴與策略建議。",
      primaryModules: ["顧問工作台", "多命造檔案庫", "命書匯出", "三脈深度合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "站在職涯與人生轉折點時",
      english: "At Key Inflection Points",
      description:
        "面對轉職、談薪、創業或重大承諾，透過東西十脈淨收益與煞車線對照，看清當下外在窗口與內在能量的真實落差，做出冷靜判斷。",
    },
    {
      id: "gathering",
      title: "深化伴侶與重要夥伴關係時",
      english: "With Partners & Collaborators",
      description:
        "開啟雙人三脈合盤，從八字五行、紫微互飛與星盤相位拆解彼此的互補槓桿與摩擦盲點，把誤解轉化為清楚的合作分工。",
    },
    {
      id: "reflection",
      title: "需要安靜校準內在節奏時",
      english: "In Quiet Calibration",
      description:
        "透過 78 張偉特塔羅、周易六十四卦與古弗薩克盧恩展開結構化自省，為當下卡關的念頭提供一面清澈客觀的鏡子。",
    },
    {
      id: "study",
      title: "系統化對照東西方智慧時",
      english: "In Comparative Study",
      description:
        `隨時檢索 ${KB_MANIFEST.dbFileCount} 座古今典籍與 160 條核心術語，直觀理解東方節氣干支與西方黃道原型如何從不同切角描繪同一個人。`,
    },
    {
      id: "ritual",
      title: "為重要里程碑與日常佈局時",
      english: "For Meaningful Milestones",
      description:
        "結合個人喜用五行挑選專屬水晶配珠、以康熙五格與詩經語料斟酌命名，或參照專屬黃曆擇定簽約與出發吉日。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "重大轉折時：以東西雙鏡對照淨收益與煞車線，在清醒中掌握選擇權",
    "關係與合作時：透過雙人三脈合盤看清互補優勢與溝通邊界",
    "當下困惑時：以塔羅、易經梅花或盧恩即時抽絲剝繭，釐清下一步行動",
    `系統自學時：白話對照 ${KB_MANIFEST.dbFileCount} 座東西方經典，一次讀懂十脈底層邏輯`,
    "日常策展時：五行水晶工坊、命名斟酌、專屬擇吉與顧問命書匯出",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · DETERMINISTIC CORE",
      title: "天文級確定性運算，零幻覺可複驗",
      english: "Zero-Hallucination Precision",
      summary:
        "以秒級真太陽時、歷史夏令時與天文星曆為計算底盤，拒絕隨機套話與 AI 漂移幻覺；相同生辰每次排盤皆 100% 一致重現。",
      evidence: "純演算法毫秒級實算・每次推演完全一致",
    },
    {
      id: "classics",
      code: "02 · CLASSICAL CANON",
      title: `${KB_MANIFEST.dbFileCount} 座原典脈絡，句句有據可查`,
      english: "Structured Lineage",
      summary: `完整結構化 ${KB_MANIFEST.dbFileCount} 座東西方經典與實戰語境（《窮通寶鑑》《滴天髓》《紫微全書》《周易》《Liber 777》等），把艱澀古文轉譯為現代人即看即懂的決策語言。`,
      evidence: `收錄 ${KB_MANIFEST.dbFileCount} 座典籍模組與 160 條白話術語`,
    },
    {
      id: "dialectics",
      code: "03 · DUAL-MIRROR DIALECTICS",
      title: "東西雙鏡辯證，共振與分歧全公開",
      english: "Resonance & Divergence",
      summary:
        "跳脫單一門派盲點，同步揭露東方外境時勢與西方心智動能的陣營一致度；高度共振處放大布局，出現溫差處標明淨收益與風險煞車線。",
      evidence: "十脈六維加權對照 × 陣營內聚度實算",
    },
    {
      id: "manual",
      code: "04 · SOVEREIGN CLARITY",
      title: "去魅而存敬，決定權永遠屬於你",
      english: "Clarity Over Fatalism",
      summary:
        "徹底告別宿命恐嚇與神秘包裝。我們把千年符號還原為清晰的自我覺察工具，陪你看清天性與時勢，從容走出自己的路。",
      evidence: "零宿命恐嚇・生辰資料僅存本機不外流",
    },
  ] as BrandPillar[],
  commercialStandards: [
    "資料主權完全歸你：免註冊即用，生辰與收藏檔案僅存於個人裝置，絕不上傳販售或用於廣告追蹤",
    "演算法透明可回溯：公開節氣交節、真太陽時基準與陣營一致度，出生時辰待定時自動啟動 82% 自適應權重校準",
    "清醒理性、絕不恐嚇：所有解讀皆採淨收益與邊界提醒框架，永遠尊重使用者的獨立判斷與自由意志",
  ],
  brandEtymology: {
    eyebrow: "ETYMOLOGY · 名號溯源",
    title: "一字為深微，一字為定軸",
    lead: "玄樞二字取自華夏經典對宇宙秩序與心智定力的凝練，再以國際碑銘體 GENSHU 承載，讓古老座標在當代世界重新發聲。",
    items: [
      {
        glyph: "玄",
        roman: "GEN · PROFOUND",
        source: "《道德經》「玄之又玄，眾妙之門」",
        meaning: "代表幽微深遠的底層規律與尚未顯露的潛能，提醒我們在喧囂表象之外，保留向內凝視的深度。",
      },
      {
        glyph: "樞",
        roman: "SHU · THE PIVOT",
        source: "《說文解字》「樞，戶樞也」・北斗天樞",
        meaning: "代表門戶轉動的軸心與北辰定點。當流年與外境不斷變化，讀懂自己的天賦構造，就能穩住不動的支點。",
      },
      {
        glyph: "GENSHU",
        roman: "CONTEMPORARY WORDMARK",
        source: "東方哲思 × 現代國際語彙",
        meaning: "以克制清晰的拉丁字標與宋版明朝體並排，跨越語系邊界，連結東方干支氣數與西方星曆原型。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "VOW 01",
      title: "絕不恐嚇焦慮",
      en: "Zero Fear-Mongering",
      promise: "永遠不販賣厄運或製造改運恐慌。每一項警示訊號都會轉譯為具體可執行的風險煞車線與應對清單。",
    },
    {
      code: "VOW 02",
      title: "絕不說模糊套話",
      en: "Zero Barnum Fluff",
      promise: "拒絕放諸四海皆準的空泛安慰。每一段論斷皆可追溯至實算星曆、四柱格局、紫微宮位或原典條目。",
    },
    {
      code: "VOW 03",
      title: "絕不隨機飄移",
      en: "Zero AI Hallucination",
      promise: "核心演算 100% 由確定性天文曆法與結構化知識庫驅動；相同生辰無論何時重算，結果始終精準一致。",
    },
    {
      code: "VOW 04",
      title: "絕不掩蓋分歧",
      en: "Honest Dialectics",
      promise: "當東方五脈與西方五脈出現不同步，我們主動揭露陣營內聚度與溫差成因，陪你看懂外境與心境的時間差。",
    },
    {
      code: "VOW 05",
      title: "絕不窺探隱私",
      en: "Sovereign Privacy",
      promise: "免註冊即可完整體驗核心功能，生辰與收藏檔案僅保存於你的個人裝置本機，絕不上傳販售或廣告追蹤。",
    },
  ] as BrandVowItem[],
  aestheticCharter: {
    eyebrow: "AESTHETIC CHARTER · 策展美學主張",
    title: "把自我探索，放進一座安靜的光影美術館",
    subtitle: "我們相信，真正能幫助人冷靜思考的介面，應當像走進一座建築光影展廳——克制、清透、毫無壓迫感。",
    principles: [
      {
        code: "A · SPACE",
        title: "留白即呼吸",
        en: "Architectural Breathing Room",
        detail: "拿掉傳統命理網站密密麻麻的紅黃彈窗與閃爍按鈕，以瑞士策展細線與大尺度留白，讓每一行洞察都有被細讀的空間。",
      },
      {
        code: "B · DUALITY",
        title: "晝夜陰陽雙境",
        en: "Yang & Yin Atmosphere",
        detail: "白日呈現如美術館晨光般的清朗素面，夜間切換為深邃沉靜的松煙夜墨，陪你度過每一個深夜復盤與清晨起心動念。",
      },
      {
        code: "C · SERENITY",
        title: "零干擾的專注感",
        en: "Calm, Distraction-Free Craft",
        detail: "零廣告插頁、零社群焦慮推播、零多餘社交按鈕。打開玄樞，就是一段完全屬於你與自己的安靜時間。",
      },
    ] as AestheticPrinciple[],
  },
} as const;
