/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy, Commitments & Audience Copy Single Source of Truth
 *
 * Consumer-first contemporary editorial voice:
 * warm, clear, accessible everyday Traditional Chinese paired with authentic metaphysical depth.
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
  tagline: "GENSHU｜看懂先天底色，校準當下步調，讓每個選擇更有底氣",
  shortSubtitle: "天文實算 × 十脈並觀 × 活盤自我覺察書房",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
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
      "每個人來到世界時，都帶著獨特的性格底色與能量節奏。當生活迎來轉職、感情、合夥或低潮的十字路口，我們真正需要的往往是一處能靜下心來、看清自己此刻站在哪裡的私人書房。",
      `過去查命盤總得在不同網站與難懂術語之間反覆切換，而直接問聊天機器人又容易排錯干支、前後矛盾。GENSHU（玄樞）堅持所有排盤 100% 由天文曆法與星曆公式直接實算，並將 ${KB_MANIFEST.dbFileCount} 座東西方經典轉譯為清爽白話；更首創結合 40 題情境心理測驗與每日 15 秒體感驗證的「活盤實驗室」，讓命盤從靜態參考進化為越用越貼近你的動態指南。`,
      "東方命理長於描繪外在氣候與時機順逆，西方占星與人類圖長於照見內心需求與能量狀態。我們深信「一命二運三風水，四積陰德五讀書，六名七相」——命盤替你看清起點與風向，而真正的選擇權始終握在你手裡。讀懂自己，從此多一分從容與餘裕。",
    ],
    closingMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  } as BrandStory,
  manifestoLead:
    "GENSHU 以精準天文曆法與東西方經典為基礎，為每個人整理出一本翻開就能看懂的「人類出廠使用說明書」。",
  manifestoBody:
    "當東方命理與西方占星在同一個畫面裡並排對照，它們的共通之處能幫你確認與生俱來的優勢；彼此的矛盾與差異，則誠實反映外在時機與內心步調的落差，讓每一次選擇都有憑有據。",
  coreMetaphor: {
    label: "為什麼稱為「個人使用說明書」",
    title: "循「一命二運三風水，四積陰德五讀書，六名七相」讀懂本命與自主",
    description:
      "每件精密器物都附帶說明書，告訴你最佳發揮狀態與過載警訊。GENSHU 先以八字、紫微與星盤幫你看清天賦底盤與時機起伏，再輔以空間風水與姓名參考，並提醒你真正的長期累積始終來自修心、學習與照顧好身心狀態。",
  },
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "先天底色",
      tier: "先天主軸",
      genshuMapping: "八字・西洋星盤・人類圖",
      meaning: "與生俱來的性格特質與天賦結構，幫你找到最容易發揮、最省力的方向。",
    },
    {
      order: "二",
      label: "二運",
      role: "時機起伏",
      tier: "先天主軸",
      genshuMapping: "紫微流年・45 年運勢線・行運",
      meaning: "不同年份與階段的順逆節奏，提醒你何時適合順勢衝刺、何時先穩紮穩打。",
    },
    {
      order: "三",
      label: "三風水",
      role: "生活空間",
      tier: "後天調適",
      genshuMapping: "居家方位・玄空風水・吉方建議",
      meaning: "調整居住與工作環境的動線與方位，減少日常干擾，讓思緒更專注清明。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "待人與信用",
      tier: "修身自主",
      genshuMapping: "雙人合盤・人際邊界・日常復盤",
      meaning: "在順境留有餘地、重諾守信並善待他人，長期累積下來的信任就是最好的貴人。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "持續成長",
      tier: "修身自主",
      genshuMapping: `${KB_MANIFEST.dbFileCount} 本白話百科・術語速查`,
      meaning: "透過持續學習與專業累積打開視野，把命盤提醒轉化成清醒獨立的判斷力。",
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
      meaning: "神態與氣色反映著內在作息與情緒安定，把睡眠、健康與心情顧好就是好相。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "想更了解自己的一般使用者",
      english: "For Everyday Explorers",
      promise:
        "不用懂任何命理名詞，一頁就能看懂性格優勢、未來 30 天生活節奏、感情相處盲點與今年該把握的關鍵窗口。",
      primaryModules: ["活盤實驗室", "個人總覽", "人生六大專題", "雙人合盤"],
    },
    {
      id: "learners",
      label: "對命理與占星有興趣的學習者",
      english: "For Curious Learners",
      promise:
        "每個專有名詞都附白話解釋與典籍出處，還能並排比較八字、紫微、星盤與人類圖的邏輯差異。",
      primaryModules: ["東西方十套系統", `${KB_MANIFEST.dbFileCount} 本白話百科`, "術語速查", "新手導覽"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "把繁複的太陽時間換算、排盤與跨派對照交給系統秒算，一鍵匯出精美命書，把時間留給深度對話。",
      primaryModules: ["專業核帳模式", "多組檔案管理", "命書匯出", "深度雙人合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "面臨重要選擇的十字路口",
      english: "At Key Turning Points",
      description:
        "正在猶豫轉職、談薪、創業或重大決定時，打開運勢節奏看清現在是順風期還是蓄力期。",
    },
    {
      id: "gathering",
      title: "想更懂身邊重要的人",
      english: "With Partners & Friends",
      description:
        "用雙人合盤對照伴侶、曖昧對象或合作夥伴的性格與互動模式，把摩擦變成相處默契。",
    },
    {
      id: "reflection",
      title: "深夜想安靜整理思緒",
      english: "In Quiet Night Reflection",
      description:
        "切換到沉靜的深夜墨硯模式，抽一張偉特塔羅、占一卦易經或翻開盧恩符文，釐清眼前的困惑。",
    },
    {
      id: "study",
      title: "有空想系統認識命理文化",
      english: "In Leisurely Study",
      description:
        `隨時翻閱 ${KB_MANIFEST.dbFileCount} 本白話典籍與 160 條術語解釋，輕鬆讀懂東方干支與西方星盤。`,
    },
    {
      id: "ritual",
      title: "挑選日常小物或重要日子",
      english: "For Daily Rituals",
      description:
        "依自己的五行偏好搭配水晶配色、參考命名韻律，或為簽約、搬家與旅行挑一個順心的好日子。",
    },
  ] as LifestyleMoment[],
  usageScenarios: [
    "面臨人生選擇時：對照年度順逆節奏與提醒，冷靜做出有把握的決定",
    "經營感情與合作時：透過雙人合盤看清彼此互補點與溝通邊界",
    "深夜整理思緒時：用塔羅、易經或盧恩快速釐清下一步方向",
    `想深入了解命理時：白話對照 ${KB_MANIFEST.dbFileCount} 本東西方經典，輕鬆讀懂各派邏輯`,
    "日常質感儀式：五行水晶配色、姓名解析、挑好日子與完整命書匯出",
  ],
  pillars: [
    {
      id: "science",
      code: "01 · 精準一致",
      title: "天文曆法直接運算，不靠 AI 猜測",
      english: "Accurate & Consistent",
      summary:
        "依出生地自動校準太陽時間與節氣，所有命盤都由天文公式精準算出。同樣的生日不管重算幾次，結果永遠 100% 一致，不會像聊天機器人一樣每次講法不同。",
      evidence: "100% 天文曆法實算・結果穩定不飄移",
    },
    {
      id: "classics",
      code: "02 · 白話好讀",
      title: `把 ${KB_MANIFEST.dbFileCount} 本經典翻成聽得懂的生活建議`,
      english: "Plain-Language Wisdom",
      summary: `整理 ${KB_MANIFEST.dbFileCount} 本東西方經典（涵蓋八字、紫微、易經、西洋占星與人類圖），把原本生硬的古文與術語，轉成翻開就能套用在工作與生活裡的白話指引。`,
      evidence: `內建 ${KB_MANIFEST.dbFileCount} 本典籍與 160 條白話術語速查`,
    },
    {
      id: "dialectics",
      code: "03 · 東西並看",
      title: "十套體系同畫面對照，看清全貌",
      english: "East Meets West",
      summary:
        "不必在八字跟星座之間二選一。我們把東方命理（看外在時機與環境）和西方系統（看內在性格與感受）放在一起對照，一致的地方放大優勢，不同的地方幫你解釋原因。",
      evidence: "東方五派 × 西方五派一次看懂",
    },
    {
      id: "manual",
      code: "04 · 安靜私密",
      title: "免註冊、零廣告，資料只留你裝置裡",
      english: "Private & Calm",
      summary:
        "以溫潤素宣與深夜墨硯打造沒有彈窗打擾的閱讀體驗。免註冊就能直接排盤，你的生日與親友檔案只存在自己的手機或電腦裡，絕不外流。",
      evidence: "零廣告追蹤・生辰資料完全不上傳",
    },
  ] as BrandPillar[],
  brandMoats: [
    {
      code: "01",
      title: "天文實算，每次都一樣準",
      en: "Consistent Precision",
      summary: "依出生地與歷史夏令時間自動換算太陽時間，所有排盤由曆法公式直接完成，絕不隨機亂猜。",
    },
    {
      code: "02",
      title: "會隨你一起進化的活盤實驗室",
      en: "Living Chart Over Time",
      summary: "透過 40 題情境心理測驗與每日 15 秒體感打卡動態校準模型，並在預測準度記分本裡親自驗證，越用越貼近你的真實生活。",
    },
    {
      code: "03",
      title: "有憑有據的透明解讀",
      en: "Transparent References",
      summary: "每段分析都標明來自哪個宮位、星象或典籍，想查出處隨時點開看，不講模糊玄虛的話。",
    },
    {
      code: "04",
      title: "跨文化的現代白話整理",
      en: "Modern Plain Language",
      summary: `把橫跨東西方的 ${KB_MANIFEST.dbFileCount} 本古籍與 160 條術語翻成清爽好讀的現代中文，新手也能輕鬆上手。`,
    },
    {
      code: "05",
      title: "從線上閱讀延伸到生活美感",
      en: "Everyday Aesthetics",
      summary: "結合五行水晶配色、姓名參考、開運桌布與精美命書匯出，讓自我覺察自然融入日常生活。",
    },
  ] as BrandMoatItem[],
  commercialStandards: [
    "隱私完全歸你：免註冊即可使用，生日與收藏檔案只保存在你的裝置，不上傳販售也不做廣告追蹤",
    "規則公開透明：標示節氣與太陽時間校準依據，不知道出生時辰也能自動調整並清楚告知準確度",
    "尊重自由意志：不恐嚇、不鐵口直斷，只提供清楚的機會分析與風險提醒，選擇權永遠屬於你",
  ],
  brandEtymology: {
    eyebrow: "關於 GENSHU · 玄樞",
    title: "為什麼取名為「玄樞」？",
    lead: "把古老的智慧凝練成現代人看得懂、用得上的生活參考，幫你在變動裡找到屬於自己的中心點。",
    items: [
      {
        glyph: "GENSHU",
        roman: "品牌字標",
        source: "簡潔清晰的當代識別",
        meaning: "代表這座隨身自我覺察書房——拿掉傳統命理網站的雜亂感，用安靜好讀的版面串起東西方十套系統。",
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
        source: "《說文解字》「樞，戶樞也」・北斗天樞",
        meaning: "象徵轉動門扉的軸心。無論外在環境與流年怎麼變化，看懂自己的結構與節奏，就能穩穩掌握方向。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "承諾 01",
      title: "每一句都有依據",
      en: "Grounded in Fact",
      promise: `所有解析都對應實際排盤與 ${KB_MANIFEST.dbFileCount} 本經典原義，不寫空泛的星座農場文，也不靠話術嚇唬人。`,
    },
    {
      code: "承諾 02",
      title: "看完真的用得上",
      en: "Made for Real Life",
      promise: "不只告訴你「你是什麼個性」，更給出具體的年度節奏、適合把握的機會與要避開的盲點。",
    },
    {
      code: "承諾 03",
      title: "排盤零誤差、不瞎猜",
      en: "Zero Guesswork",
      promise: "拒絕聊天機器人常見的算錯干支或前後矛盾，堅持底層全由天文曆法實算，怎麼重算都精準一致。",
    },
    {
      code: "承諾 04",
      title: "誠實呈現東西方差異",
      en: "Honest Perspectives",
      promise: "當東方與西方觀點一致時幫你放大信心；出現落差時也會誠實說明原因，幫你更立體地看懂自己。",
    },
    {
      code: "承諾 05",
      title: "把安靜與隱私還給你",
      en: "Private & Calm",
      promise: "免註冊就能開始體驗，沒有煩人的廣告彈窗，所有生日與命盤資料都安全留在你的個人裝置裡。",
    },
  ] as BrandVowItem[],
  aestheticCharter: {
    eyebrow: "閱讀體驗",
    title: "為什麼這裡的介面這麼安靜？",
    subtitle: "我們相信，真正能陪你冷靜思考的命理工具，應該像在安靜的書房裡翻開一本好書——清爽、柔和、沒有壓迫感。",
    principles: [
      {
        code: "01 · 留白",
        title: "清爽好讀，不製造焦慮",
        en: "Calm Layout",
        detail: "拿掉雜亂的廣告橫幅與倒數計時，用充足的留白與清楚的層級，讓你可以靜下心慢慢閱讀。",
      },
      {
        code: "02 · 晝夜",
        title: "白天素宣，夜晚墨硯",
        en: "Day & Night Comfort",
        detail: "白天是柔和不刺眼的宣紙米白，夜晚一鍵切換為沉靜護眼的松煙墨色，隨時打開都舒服。",
      },
      {
        code: "03 · 純粹",
        title: "專屬於你的安靜時刻",
        en: "Zero Distractions",
        detail: "沒有推播轟炸、沒有多餘社交干擾。打開 GENSHU，就是一段只屬於你與自己的獨處時間。",
      },
    ] as AestheticPrinciple[],
  },
} as const;
