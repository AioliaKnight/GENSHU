/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy & Audience Copy Single Source of Truth
 *
 * GENSHU-first contemporary art & lifestyle editorial voice: serene, tactile,
 * confident, and free of defensive or internal engineering jargon.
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
  tagline: "GENSHU｜在光影與星曆之間，讀懂你的天賦出廠手冊",
  shortSubtitle: "Architecture of Self · 東西十脈自我覺察展館",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "ABOUT GENSHU · 品牌策展序言",
    headline: "在光影與星曆之間，讀懂自己出廠時的模樣。",
    subheadline:
      "東方觀測外在風向，西方映照內在潮汐——GENSHU 為清醒生活者打造的隨身自我覺察展館。",
    paragraphs: [
      "每個人來到這個世界時，都帶著一組獨一無二的出廠參數——如同每件當代雕塑各有紋理，每座建築各有採光角度。在快速運轉的日常裡，真正稀缺的是一段能安靜下來、看清自己此刻位置的留白時間。",
      `AI 時代為古老的自我探索帶來了全新可能：過去需要多年師承才能翻越的古籍高牆，如今透過跨體系知識工程與語意轉譯，第一次能以溫潤流暢的日常語言走進生活。GENSHU（玄樞）站在這個交會點上，以秒級真太陽時與實算天文星曆為建築骨架，將 ${KB_MANIFEST.dbFileCount} 座橫跨東西方的經典原典結構化，首次讓東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（星盤、人類圖、塔羅、印度月宿、靈數盧恩）並肩站在同一道光束下。`,
      "東方替你描繪外在世界的季節更迭與風向，西方為你映照內心深處的能量潮汐與渴望。當兩面鏡子在 GENSHU 同時亮起，天賦所在之處會自然浮現，而外境與心境的時間差也變得一目了然。讀懂自己，就像翻開一本只為你印製的生活散文集——安靜、精準，且充滿向前的餘裕。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "GENSHU 以天文曆法實算與東西方古典智慧為底盤，為每一位現代生活者編纂專屬的「人類出廠使用說明書」。",
  manifestoBody:
    "當東方五脈與西方五脈在 GENSHU 的同一座標上展開對話，它們的共通之處幫你錨定與生俱來的天賦底牌；它們的矛盾與張力則誠實映照外境時勢與內在步調的時間差，讓每一次人生選擇都有據可依。",
  coreMetaphor: {
    label: "ORIGIN · 為什麼稱為「天賦出廠手冊」",
    title: "理解自己的出廠構造，把力氣留在真正順流的賽道",
    description:
      "每件精密器物都附帶說明書，記錄最佳操作區間與過載警訊。GENSHU 幫你讀懂天賦結構、外在風向與能量回血節律，在順風期果斷放大成果，在節奏轉換時從容留白。",
  },
  targetAudiences: [
    {
      id: "explorers",
      label: "追求清醒自覺的現代生活者",
      english: "For Modern Self-Navigators",
      promise:
        "一頁讀懂自己的性格底色、職涯談薪節奏、感情互動邊界與年度攻守時間窗，把自我覺察化為日常決策的羅盤。",
      primaryModules: ["原廠總論", "人生六大專論", "東西十脈辯證", "雙人三脈合盤"],
    },
    {
      id: "learners",
      label: "深度研讀東西方典籍的探索者",
      english: "For Comparative Thinkers",
      promise:
        "每個名詞皆附古典原義與生活白話轉譯，並能並排比較東西方十大體系的座標邏輯、一致度與實算依據。",
      primaryModules: ["東西十脈專館", `${KB_MANIFEST.dbFileCount} 座原典百科`, "東西觀點白話對照", "白話導覽卡"],
    },
    {
      id: "practitioners",
      label: "專業諮詢師與風格策展顧問",
      english: "For Practitioners & Advisors",
      promise:
        "將繁複的真太陽時校正、四化飛星、星曆行運與跨派比對交由確定性引擎即時完成，一鍵匯出質感命書，專注在深度陪伴與策略建議。",
      primaryModules: ["顧問工作台", "多命造檔案庫", "命書匯出", "三脈深度合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "站在轉折的十字路口時",
      english: "At Key Inflection Points",
      description:
        "面對轉職、談薪、創業或重大承諾，打開 GENSHU 十脈對照，看清此刻是順風起跑還是適合先蓄力。",
    },
    {
      id: "gathering",
      title: "與重要的人並肩同行時",
      english: "With Partners & Collaborators",
      description:
        "開啟雙人三脈合盤，從八字五行、紫微互飛與星盤相位拆解彼此的互補槓桿，把性格稜角讀成相處的默契指南。",
    },
    {
      id: "reflection",
      title: "深夜需要安靜整理思緒時",
      english: "In Quiet Night Reflection",
      description:
        "點開松煙墨硯夜色模式，抽一張偉特塔羅、起一卦周易或翻開盧恩符文，為心裡的疑問留一面清澈的鏡子。",
    },
    {
      id: "study",
      title: "收藏一段系統化的自我閱讀時",
      english: "In Comparative Study",
      description:
        `隨時翻閱 ${KB_MANIFEST.dbFileCount} 座古今典籍與 160 條生活白話對照，把東方節氣與西方黃道哲學收進日常節奏。`,
    },
    {
      id: "ritual",
      title: "為生活挑選專屬物件與吉日時",
      english: "For Daily Curation",
      description:
        "依循個人五行氣場搭配水晶配珠、斟酌名字韻律，或為簽約與遠行挑一個順心的好日子。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "站在十字路口時：以東西雙鏡對照淨收益與煞車線，在清醒中掌握選擇權",
    "關係與合作時：透過雙人三脈合盤看清互補優勢與溝通邊界",
    "深夜整理思緒時：以塔羅、易經梅花或盧恩即時釐清下一步方向",
    `系統閱讀時：白話對照 ${KB_MANIFEST.dbFileCount} 座東西方經典，一次讀懂十脈底層邏輯`,
    "日常策展時：五行水晶工坊、命名斟酌、專屬擇吉與顧問命書匯出",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · PRECISION × AI-ERA SYNTHESIS",
      title: "零 AI 幻覺的天文實算 × AI 時代知識工程｜精密而溫暖的新命理學",
      english: "Zero AI Hallucination × AI-Ready",
      summary:
        "AI 時代打破了古籍閱讀高牆，而 GENSHU 更進一步守住「零 AI 幻覺」的確定性底線——秒級真太陽時與實算星曆 100% 由純演算法即時推演，相同生辰絕不隨機飄移，同時結合 AI 時代的跨典籍結構化轉譯與 AI 就緒脈絡輸出，讓精密科技與千年智慧彼此成就。",
      evidence: "零 AI 幻覺確定性實算・相同生辰 100% 一致",
    },
    {
      id: "classics",
      code: "02 · LIVING CANONS",
      title: `咖啡桌旁的古籍｜把 ${KB_MANIFEST.dbFileCount} 座典籍譯成日常備忘`,
      english: "Structured Lineage",
      summary: `完整結構化 ${KB_MANIFEST.dbFileCount} 座東西方經典（《窮通寶鑑》《滴天髓》《紫微全書》《周易》與西方星盤、人類圖、塔羅原典），轉譯為現代人在職涯、理財與作息上翻開就能用的生活建議。`,
      evidence: `收錄 ${KB_MANIFEST.dbFileCount} 座典籍模組與 160 條白話對照`,
    },
    {
      id: "dialectics",
      code: "03 · DUAL-MIRROR SYNTHESIS",
      title: "雙鏡並置｜當外在季節遇見內在潮汐",
      english: "Resonance & Divergence",
      summary:
        "獨家將東方五脈（觀測外在時勢與機會窗口）與西方五脈（映照內心節奏與能量電量）放進同一座展廳交叉印證，讓天賦主場與內外時間差一目了然。",
      evidence: "東西十脈六維交叉印證 × 生活化進退節奏",
    },
    {
      id: "manual",
      code: "04 · PRIVATE LIGHT GALLERY",
      title: "一人專屬展廳｜晝夜光影美學與絕對私密",
      english: "Calm & Sovereign Privacy",
      summary:
        "以瑞士建築細線與大尺度留白砌出陽（汝窯素宣）與陰（松煙墨硯）雙境空間；免註冊即可走進 GENSHU，生辰與私密筆記完全留存在個人裝置本機。",
      evidence: "零廣告干擾・生辰資料僅存本機不外流",
    },
  ] as BrandPillar[],
  commercialStandards: [
    "資料主權完全歸你：免註冊即用，生辰與收藏檔案僅存於個人裝置，絕不上傳販售或用於廣告追蹤",
    "演算法透明可回溯：公開節氣交節、真太陽時基準與東西一致度，出生時辰待定時自動啟動 82% 自適應權重校準",
    "清醒溫潤的生活參照：所有解讀皆採淨收益與煞車線框架，永遠尊重使用者的獨立判斷與自由意志",
  ],
  brandEtymology: {
    eyebrow: "WHY GENSHU · 品牌名與詞源",
    title: "以國際字標承載東方定軸",
    lead: "GENSHU 將華夏古籍裡的哲思，凝練為一個跨越語系的當代設計字標，讓古老座標在現代生活裡重新發聲。",
    items: [
      {
        glyph: "GENSHU",
        roman: "PRIMARY WORDMARK",
        source: "Architecture of Self, Illuminated",
        meaning: "代表這座隨身光影美術館的國際品牌識別——以克制清晰的碑銘字體，連結東西方十套自我覺察傳統。",
      },
      {
        glyph: "玄",
        roman: "GEN · DEPTH & ORIGIN",
        source: "《道德經》「玄之又玄，眾妙之門」",
        meaning: "象徵幽微深遠的底層規律與尚未被喧囂看見的潛在質地，提醒我們在日常奔走之外保留向內凝視的深度。",
      },
      {
        glyph: "樞",
        roman: "SHU · AXIS & PIVOT",
        source: "《說文解字》「樞，戶樞也」・北斗天樞",
        meaning: "象徵轉動門戶的軸心與北辰定點。外在環境再怎麼流動，在 GENSHU 讀懂自己的構造，就能穩住專屬的支點。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "CHARTER 01",
      title: "有所本的真實",
      en: "Grounded in Fact",
      promise: "每段解讀皆可回溯至實算星曆、四柱格局、紫微宮位或 59 座經典原典，不說空泛的漂亮話。",
    },
    {
      code: "CHARTER 02",
      title: "落進日常的解法",
      en: "Made for Living",
      promise: "每次閱讀都帶走具體可執行的生活步調與風險煞車線，讓洞察真正派上用場。",
    },
    {
      code: "CHARTER 03",
      title: "零 AI 幻覺的精密刻度",
      en: "Zero AI Hallucination",
      promise: "擁抱 AI 時代的跨體系知識整理能力，同時堅持底層排盤「零 AI 幻覺」——100% 由確定性天文曆法驅動，相同生辰無論何時重算都精準一致。",
    },
    {
      code: "CHARTER 04",
      title: "誠實對照的雙鏡",
      en: "Honest Reflections",
      promise: "共振之處陪你放大光芒，落差之處坦誠點出外境與心境的時間差，幫你從容拿捏進退。",
    },
    {
      code: "CHARTER 05",
      title: "只屬於你的留白",
      en: "Sovereign Space",
      promise: "免註冊即可體驗核心功能，零廣告干擾，所有生辰與檔案完全留在你的個人裝置裡。",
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
        detail: "拿掉繁雜的彈窗與閃爍按鈕，以瑞士策展細線與大尺度留白，讓每一行洞察都有被細讀的空間。",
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
        detail: "零廣告插頁、零社群焦慮推播、零多餘社交按鈕。打開 GENSHU，就是一段完全屬於你與自己的安靜時間。",
      },
    ] as AestheticPrinciple[],
  },
} as const;
