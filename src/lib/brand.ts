/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy, Moats & Audience Copy Single Source of Truth
 *
 * GENSHU-first contemporary art & lifestyle editorial voice:
 * blends modern metaphysical craft vocabulary (本命盤、流年節律、四柱八字、紫微飛星、
 * 星盤行運、五行氣場、喜用神、內在權威、活盤覺察) with serene gallery aesthetics.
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
  tagline: "GENSHU｜在光影與星曆之間，讀懂你的本命盤與流年節律",
  shortSubtitle: "Architecture of Self · 東西十脈自我覺察平台",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "ABOUT GENSHU · 品牌序言",
    headline: "在光影與星曆之間，讀懂你的本命盤與流年節律。",
    subheadline:
      "以四柱八字與紫微飛星觀測外在時勢，以西洋星盤與人類圖內在權威映照心境潮汐——GENSHU 為現代生活者打造的隨身星曆書房。",
    paragraphs: [
      "每個人來到這個世界時，都帶著一張獨一無二的本命盤——如同每枚印章各有刻紋，每座建築各有採光角度。在快速運轉的日常裡，真正稀缺的是一段能安靜下來、看清自己此刻流年位置與五行氣場的留白時間。",
      `AI 時代為當代命理學帶來了跨體系整理與白話轉譯的新契機，而 GENSHU（玄樞）更進一步守住「零 AI 幻覺」的精密底線：以秒級真太陽時與實算天文星曆為建築骨架，將 ${KB_MANIFEST.dbFileCount} 座橫跨東西方的經典原典結構化，首次讓東方五脈（四柱八字、紫微斗數、姓名五格、奇門遁甲、玄空風水）與西方五脈（西洋星盤行運、人類圖、偉特塔羅、印度月宿、靈數盧恩）並肩站在同一道光束下十脈合參。`,
      "東方擅長描繪外在世界的季節更迭、喜用神旺衰與大運流年風向；西方擅長映照內心深處的心理原型、內在權威與能量潮汐。我們更恪守古訓「一命二運三風水，四積陰德五讀書，六名七相」的清醒位階：以八字定命、紫微論運搭配星曆為主軸，以風水與姓名為後天輔助，並將最終的主導權交還給你的積德修心、終身學習與身心調養。讀懂本命盤，就像翻開一本只為你印製的生活散文集——安靜、精準，且充滿向前的餘裕。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "GENSHU 以零 AI 幻覺的天文曆法實算與東西方古典原典為底盤，為每一位現代生活者編纂專屬的「人類出廠使用說明書」。",
  manifestoBody:
    "當東方五脈與西方五脈在 GENSHU 的同一座標上展開十脈合參，它們的共通之處幫你錨定與生俱來的天賦底牌；它們的矛盾與張力則誠實映照外境流年與內在步調的時間差，讓每一次人生選擇都有據可依。",
  coreMetaphor: {
    label: "ORIGIN · 為什麼稱為「天賦出廠手冊」",
    title: "循「一命二運三風水，四積陰德五讀書，六名七相」讀懂本命與自主",
    description:
      "每件精密器物都附帶說明書，記錄最佳操作區間與過載警訊。GENSHU 依循傳統五術主輔位階，先以八字（命）與紫微、星曆（運）看清底盤與時勢，再輔以風水空間與姓名微調，並提醒你真正的長期複利始終來自積德立信、讀書升級與身心狀態管理。",
  },
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "先天底盤・體",
      tier: "先天主軸",
      genshuMapping: "八字四柱（25%）・西洋星盤（16%）・人類圖",
      meaning: "與生俱來的五行氣候、性格底色與天賦結構，決定你最省力的核心賽道。",
    },
    {
      order: "二",
      label: "二運",
      role: "時間節律・用",
      tier: "先天主軸",
      genshuMapping: "紫微飛星（22%）・運勢 K 線・吠陀與希臘歲運",
      meaning: "十年大運與流年流月的順逆起伏，提醒你何時乘勢擴張、何時築底蓄力。",
    },
    {
      order: "三",
      label: "三風水",
      role: "空間磁場",
      tier: "後天調適",
      genshuMapping: "玄空九宮飛星・八宅方位・奇門吉方",
      meaning: "調整居所與工作環境的空間氣場，降低外在摩擦，放大專注與判斷清明度。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "修心立信",
      tier: "修身自主",
      genshuMapping: "雙人三脈合盤・人際邊界・日常覺察筆記",
      meaning: "在順境留有餘地、重諾守信並廣結善緣，將看不見的信任累積為長遠貴人複利。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "認知升級",
      tier: "修身自主",
      genshuMapping: `${KB_MANIFEST.dbFileCount} 座原典百科・白話術語對照・雙視角深讀`,
      meaning: "透過終身學習與專業深耕拓寬認知上限，讓命理洞察轉化為清醒獨立的決策力。",
    },
    {
      order: "六",
      label: "六名",
      role: "後天微調",
      tier: "後天調適",
      genshuMapping: "康熙五格姓名工坊（交叉驗證 2% 輔參）",
      meaning: "姓名須服從八字喜用方向作為對外識別與韻律補強，屬後天微調而不反客為主。",
    },
    {
      order: "七",
      label: "七相",
      role: "神態氣色",
      tier: "修身自主",
      genshuMapping: "AI 面相觀氣（478 點 3D 網格＋CIELAB 氣色）・五行養生・作息調候",
      meaning: "外在儀表與精神面貌源自內在作息與情緒安定，把睡眠與身心餘裕養穩即是好相。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "追求清醒自覺的現代生活者",
      english: "For Modern Self-Navigators",
      promise:
        "一頁讀懂本命底色、職涯談薪節奏、伴侶互動邊界與流年攻守時間窗，把東西十脈化為日常決策的羅盤。",
      primaryModules: ["原廠總論", "人生六大專論", "東西十脈論證", "雙人三脈合盤"],
    },
    {
      id: "learners",
      label: "深度研讀東西方典籍的探索者",
      english: "For Comparative Thinkers",
      promise:
        "每個命理名詞皆附古籍原義與生活白話轉譯，並能並排比較八字、紫微、星盤與人類圖的座標邏輯與實算依據。",
      primaryModules: ["東西十脈專館", `${KB_MANIFEST.dbFileCount} 座原典百科`, "東西觀點白話對照", "白話導覽卡"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "將繁複的真太陽時校正、紫微飛星四化、星盤行運與跨派合參交由確定性引擎即時完成，一鍵匯出質感命書，專注在深度陪伴。",
      primaryModules: ["顧問工作台", "多命造檔案庫", "命書匯出", "三脈深度合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "站在轉折的十字路口時",
      english: "At Key Inflection Points",
      description:
        "面對轉職、談薪、創業或重大承諾，打開 GENSHU 十脈合參與流年節律，看清此刻是順風起跑還是適合先蓄力。",
    },
    {
      id: "gathering",
      title: "與重要的人並肩同行時",
      english: "With Partners & Collaborators",
      description:
        "開啟雙人三脈合盤，從八字五行、紫微互飛與星盤比較盤拆解彼此的互補槓桿，把性格稜角讀成相處的默契指南。",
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
        `隨時翻閱 ${KB_MANIFEST.dbFileCount} 座古今典籍與 160 條生活白話對照，把東方節氣干支與西方黃道原型收進日常節奏。`,
    },
    {
      id: "ritual",
      title: "為生活挑選專屬物件與吉日時",
      english: "For Daily Curation",
      description:
        "依循個人喜用神與五行氣場搭配水晶配珠、斟酌康熙五格命名韻律，或為簽約與遠行挑一個順心的吉日。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "站在十字路口時：以十脈合參對照流年風向與煞車線，在清醒中掌握選擇權",
    "關係與合作時：透過雙人三脈合盤看清五行互補與溝通邊界",
    "深夜整理思緒時：以塔羅、易經梅花或盧恩即時釐清下一步方向",
    `系統閱讀時：白話對照 ${KB_MANIFEST.dbFileCount} 座東西方經典，一次讀懂十脈底層邏輯`,
    "日常策展時：五行水晶工坊、康熙命名斟酌、專屬擇吉與顧問命書匯出",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · ZERO AI HALLUCINATION",
      title: "零 AI 幻覺的天文實算 × AI 時代知識工程",
      english: "Deterministic Core × AI-Ready",
      summary:
        "AI 時代打破了古籍閱讀高牆，而 GENSHU 更守住「零 AI 幻覺」底線——秒級真太陽時、四柱節氣與行星曆 100% 由確定性演算法推演，相同生辰絕不隨機飄移，並支援匯出結構化 AI 就緒命盤脈絡。",
      evidence: "零 AI 幻覺確定性實算・相同生辰 100% 一致",
    },
    {
      id: "classics",
      code: "02 · LIVING CANONS",
      title: `咖啡桌旁的古籍｜把 ${KB_MANIFEST.dbFileCount} 座典籍譯成生活語彙`,
      english: "Structured Lineage",
      summary: `完整結構化 ${KB_MANIFEST.dbFileCount} 座東西方經典（《窮通寶鑑》《滴天髓》《紫微全書》《周易》與西方星盤、人類圖原典），把喜用神、飛星四化與星盤相位轉譯為翻開就能用的生活建議。`,
      evidence: `收錄 ${KB_MANIFEST.dbFileCount} 座典籍模組與 160 條白話對照`,
    },
    {
      id: "dialectics",
      code: "03 · DUAL-MIRROR SYNTHESIS",
      title: "十脈雙鏡合參｜當外在流年遇見內在潮汐",
      english: "Resonance & Divergence",
      summary:
        "獨家將東方五脈（觀測外在流年時勢與格局承載）與西方五脈（映照心理原型、內在權威與能量電量）並置於同一星曆座標交叉印證，讓天賦主場與內外時間差一目了然。",
      evidence: "東西十脈六維合參 × 生活化進退節奏",
    },
    {
      id: "manual",
      code: "04 · SOVEREIGN STUDY",
      title: "一人專屬書房｜汝窯素宣、松煙墨硯與絕對私密",
      english: "Calm & Sovereign Privacy",
      summary:
        "以宋代汝窯素宣與深夜松煙墨硯砌出晝夜雙境閱讀空間；免註冊即可走進 GENSHU，本命檔案與覺察筆記完全留存在個人裝置本機。",
      evidence: "零廣告干擾・生辰資料僅存本機不外流",
    },
  ] as BrandPillar[],
  brandMoats: [
    {
      code: "MOAT 01",
      title: "零 AI 幻覺確定性底座",
      en: "Zero-Hallucination Astronomical Core",
      summary: "秒級真太陽時、歷史夏令時與實算星曆全離線毫秒推演，零 Token 邊際成本且相同生辰 100% 精準重現。",
    },
    {
      code: "MOAT 02",
      title: "活盤時間校準飛輪",
      en: "Longitudinal Living-Chart Calibration",
      summary: "從一次性排盤進化為活盤覺察（Living-Chart），結合流年行運與日常回饋紀錄，讓十脈參照越用越貼合你的真實節奏。",
    },
    {
      code: "MOAT 03",
      title: "AI 時代的命理事實層",
      en: "AI-Ready Fact Layer & MCP",
      summary: "透過結構化命盤脈絡輸出與標準化介面，讓現代 AI 工具與工作流站在零誤差的天文與原典座標上延伸深度對話。",
    },
    {
      code: "MOAT 04",
      title: "跨文化典籍語意標準",
      en: "Cross-Cultural Canon Ontology",
      summary: `橫跨華夏四柱紫微、西洋星盤、人類圖與北歐盧恩，將 ${KB_MANIFEST.dbFileCount} 座原典與 160 條術語轉譯為可跨語系擴張的現代白話標準。`,
    },
    {
      code: "MOAT 05",
      title: "數位覺察 × 實體造物美學",
      en: "Craft-to-Commerce & Living Rituals",
      summary: "將精算出的喜用五行、合璧符印與康熙五格延伸至水晶配珠、棉紙精裝命書與顧問生態，把審美帶進真實生活。",
    },
  ] as BrandMoatItem[],
  commercialStandards: [
    "資料主權完全歸你：免註冊即用，生辰與收藏檔案僅存於個人裝置，絕不上傳販售或用於廣告追蹤",
    "演算法透明可回溯：公開節氣交節、真太陽時基準與東西一致度，出生時辰待定時自動啟動 82% 自適應權重校準",
    "清醒溫潤的生活參照：所有解讀皆採淨收益與煞車線框架，永遠尊重使用者的獨立判斷與自由意志",
  ],
  brandEtymology: {
    eyebrow: "WHY GENSHU · 品牌名與詞源",
    title: "以國際字標承載東方定軸",
    lead: "GENSHU 將華夏古籍裡的哲思，凝練為一個跨越語系的當代設計字標，讓古老天文座標在現代生活裡重新發聲。",
    items: [
      {
        glyph: "GENSHU",
        roman: "PRIMARY WORDMARK",
        source: "Architecture of Self, Illuminated",
        meaning: "代表這座隨身星曆書房的國際品牌識別——以克制清晰的碑銘字體，連結東西方十套本命與流年覺察傳統。",
      },
      {
        glyph: "玄",
        roman: "GEN · DEPTH & ORIGIN",
        source: "《道德經》「玄之又玄，眾妙之門」",
        meaning: "象徵幽微深遠的底層規律與尚未被喧囂看見的本命質地，提醒我們在日常奔走之外保留向內凝視的深度。",
      },
      {
        glyph: "樞",
        roman: "SHU · AXIS & PIVOT",
        source: "《說文解字》「樞，戶樞也」・北斗天樞",
        meaning: "象徵轉動門戶的軸心與北辰定點。外在流年再怎麼流動，在 GENSHU 讀懂自己的構造，就能穩住專屬的支點。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "CHARTER 01",
      title: "有所本的真實",
      en: "Grounded in Fact",
      promise: `每段解讀皆可回溯至實算星曆、四柱格局、紫微宮位或 ${KB_MANIFEST.dbFileCount} 座經典原典，不說空泛的漂亮話。`,
    },
    {
      code: "CHARTER 02",
      title: "落進日常的解法",
      en: "Made for Living",
      promise: "每次閱讀都帶走具體可執行的流年步調與風險煞車線，讓本命洞察真正派上用場。",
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
      promise: "十脈共振之處陪你放大光芒，落差之處坦誠點出外境流年與內在節奏的時間差，幫你從容拿捏進退。",
    },
    {
      code: "CHARTER 05",
      title: "只屬於你的留白",
      en: "Sovereign Space",
      promise: "免註冊即可體驗核心功能，零廣告干擾，所有生辰與本命檔案完全留在你的個人裝置裡。",
    },
  ] as BrandVowItem[],
  aestheticCharter: {
    eyebrow: "AESTHETIC CHARTER · 紙墨美學主張",
    title: "把自我探索，放進一座安靜的星曆書房",
    subtitle: "我們相信，真正能幫助人冷靜思考的命理介面，應當像攤開一卷宣紙古籍與精密渾天儀——克制、清透、毫無壓迫感。",
    principles: [
      {
        code: "A · SPACE",
        title: "留白即呼吸",
        en: "Architectural Breathing Room",
        detail: "拿掉繁雜的彈窗與閃爍按鈕，以克制細線與大尺度留白，讓每一行本命與流年洞察都有被細讀的空間。",
      },
      {
        code: "B · DUALITY",
        title: "晝夜陰陽雙境",
        en: "Yang & Yin Atmosphere",
        detail: "白日呈現溫潤清透的汝窯素宣，夜間切換為深邃沉靜的松煙墨硯，陪你度過每一個深夜復盤與清晨起心動念。",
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
