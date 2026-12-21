/**
 * GENSHU · 玄樞 — Brand Storytelling, Philosophy, Commitments & Audience Copy Single Source of Truth
 *
 * Contemporary Taiwanese editorial voice:
 * quiet, warm, unhurried Traditional Chinese ("安靜明鏡 × 溫潤清醒")
 * with authentic East-West metaphysical depth and AI-era forward vision.
 */

import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export interface BrandPillar {
  id: "metaphysics" | "psychology" | "ai" | "life";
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

export interface BrandFounderLetter {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  signature: string;
  sealChar: string;
}

export interface BrandChronicleAct {
  numeral: string;
  phase: string;
  title: string;
  en: string;
  narrative: string;
  milestone: string;
}

export interface KilnColorSpecimen {
  nameZh: string;
  nameEn: string;
  hex: string;
  kilnOrigin: string;
  usage: string;
  isDarkSwatch?: boolean;
}

export interface BrandTaFaqItem {
  q: string;
  a: string;
  intentTag: string;
}

export interface BrandTaJourneyStep {
  label: string;
  href: string;
}

export interface BrandTaFaqGroup {
  id: "career" | "relationship" | "learner" | "practitioner";
  roman: string;
  label: string;
  shortLabel: string;
  en: string;
  painPoint: string;
  howGenshuHelps: string;
  recommendedPath: readonly BrandTaJourneyStep[];
  faqs: readonly BrandTaFaqItem[];
}

export interface BrandSanctuaryItem {
  id: string;
  badge: string;
  name: string;
  href: string;
  tagline: string;
  description: string;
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
  shortSubtitle: "談命理、心理、AI、生活——不同流派並列，看懂自己的命盤",
  englishTagline: "GENSHU — Architecture of Self, Illuminated · East-West Dual-Mirror Synthesis",
  cisMotto: "一陽一陰謂之道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 汝窯素宣",
    yin: "陰 · 松煙墨硯",
  },
  brandStory: {
    eyebrow: "關於 GENSHU · 玄樞",
    headline: "不同流派並列，看懂自己的命盤。",
    subheadline:
      "玄樞談四件事：命理、心理、AI、生活。十套系統同頁並列，不同流派標明依據；AI 輔助整理不假裝大師；看完關掉頁面，好好生活。排盤免費，依真太陽時實算。",
    paragraphs: [
      "農曆年前媽媽問要不要安太歲，中秋烤肉親戚問什麼時候結婚，冬至一家人圍著湯圓聊明年運勢——命理就坐在華人的餐桌旁邊。但多數人上網查命理，經驗都不太好：頁面塞滿廣告，紅字警告你今年犯太歲，換一個網站，結論又完全相反。玄樞的起點是一個簡單的問題：如果命盤被好好整理、好好解說，人們會不會願意靜下來，認真看自己一次？我們把答案做成一個安靜好看的網站——二十間專館，東方有八字、紫微、易經、奇門、六壬，西方有星盤、人類圖、卡巴拉、塔羅、盧恩；版面取法宋瓷與宣紙，留白多於裝飾。",
      "命理從來不是只有一種聲音。八字有格局、調候、盲派之分，紫微有三合、飛星、四化之別，東方看外在時機，西方看內在節奏。許多產品把分歧藏起來，只給一個斬釘截鐵的答案；我們把不同流派的看法並排陳列，標明各自的依據與出處。十套系統交互驗證：一致的地方幫你確認特質，分歧的地方如實呈現張力，並說明為什麼不同。編輯者的工作是整理與解說，判斷的權利留給讀盤的你。",
      "恐嚇是命理產業最便宜的生意：先讓你害怕，再賣你解方。我們不用這一套。命盤呈現的是地形與季節，順風時知道如何張帆，逆風時懂得修補船身、留白蓄力。化忌、刑沖、逆行，在這裡都是氣候提醒，附上具體的緩衝做法，不寫成宿命標籤。直言，但留餘地；指出課題，同時給出路。",
      "有些產品希望你每天回來，提醒一條接一條，讓人越算越不安。我們想走另一條路：命盤是地圖，不是住處。看清自己站在哪裡、眼前是什麼季節、手邊有什麼可以做的事，就把地圖收起來，回到日子裡去。每日一句有結尾，報告有行動建議也有收束，提醒只在流月與節氣的節點輕輕敲門。看完，關掉頁面，好好生活——安定地離開，是我們最想給你的結果。",
      "認識自己，不該先付門票。玄樞的排盤永久免費，免註冊即可使用：依出生地校準真太陽時，以天文曆法與星曆公式實算，同一組生辰每次重算，結果始終一致；原典轉寫為現代白話，每段解讀都查得到出處。付費的，是更深的整理、解說與陪伴。免費給的是完整的盤，付費給的是讀懂它的時間與功夫。",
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
      body: "出生時間給了你先天的起點，但後天的環境、閱讀、關係與每一次選擇，都在悄悄改寫你與命盤互動的方式。玄樞堅持底層以天文曆法精確實算，再結合活盤的日常回饋持續校準——讓千年智慧走出靜態斷言，成為陪你一起演化的當代自我覺察方法。",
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
      id: "metaphysics",
      code: "01 · 命理",
      title: "不同流派並列，標明依據",
      english: "Metaphysics",
      summary:
        "東西方十套系統同頁並列，八字分格局、調候、盲派，紫微分三合、飛星、四化，各派看法標明依據與出處，分歧如實保留。排盤免費，依真太陽時與天文曆法實算，原典轉寫為現代白話。",
      evidence: "十套系統並列・免費排盤實算",
    },
    {
      id: "psychology",
      code: "02 · 心理",
      title: "看懂自己的節奏，不被標籤綁住",
      english: "Psychology",
      summary:
        "命盤也照見情緒節奏、關係模式與恢復能量的方式。我們不恐嚇、不販售宿命，指出課題同時給出路。玄樞是自我認識的工具，不宣稱心理治療，不取代專業諮商與醫療。",
      evidence: "自我認識・不恐嚇不宿命",
    },
    {
      id: "ai",
      code: "03 · AI",
      title: "AI 做功夫，不做神諭",
      english: "AI with Grounding",
      summary:
        "底層是確定性引擎與原典資料庫，干支、宮位、行星度數全部實算。AI 只輔助整理與解說，生成內容會標示，不假裝大師、不編造干支、不憑印象排盤。",
      evidence: `引擎實算・${KB_MANIFEST.dbFileCount} 座原典庫打底`,
    },
    {
      id: "life",
      code: "04 · 生活",
      title: "看完，關掉頁面，好好生活",
      english: "Back to Life",
      summary:
        "命盤是地圖，不是住處。提醒只在流月與節氣的節點出現，行動建議落回日常。我們不追求停留時長，在意你離開時是否更安定。",
      evidence: "節氣流月節奏・安定離開",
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
  taFaqGroups: [
    {
      id: "career",
      roman: "I",
      label: "轉職・決策・自我覺察者",
      shortLabel: "轉職與人生決策",
      en: "Career & Life Crossroads",
      painPoint: "站在換跑道、創業或低潮的十字路口，不想被宿命標籤嚇到，只想知道此刻適合主動衝刺，還是留白蓄力。",
      howGenshuHelps: "以真太陽時十脈總覽先看清天賦底牌，再對照 45 年運勢曲線與活盤實驗室的 30 天節奏，把決定權穩穩留在自己手裡。",
      recommendedPath: [
        { label: "個人總覽", href: "/overview" },
        { label: "45 年運勢 K 線", href: "/kline" },
        { label: "活盤實驗室", href: "/living-chart" },
      ],
      faqs: [
        {
          intentTag: "零基礎入門",
          q: "完全不懂八字、紫微或星盤，第一次打開玄樞該從哪裡看起？",
          a: "直接輸入出生日期與出生地後，先從「個人總覽」與白話導讀開始即可。玄樞已把艱澀古文與星象術語轉譯成現代生活語言，第一頁就能看懂你的性格優勢、近期順逆節奏與三個具體的行動建議，不需要任何命理基礎。",
        },
        {
          intentTag: "轉職與時機",
          q: "正在猶豫該換工作、創業還是先留原職，玄樞怎麼幫我判斷時機？",
          a: "建議先看「45 年運勢 K 線」掌握所處大運與流年屬於順風推進或低檔打底，再打開「活盤實驗室」比較主動突破、穩健累積與保守觀察三種路線的張力變化，協助你在對的季節做對的佈局。",
        },
        {
          intentTag: "不確定時辰",
          q: "如果我不確定確切出生時間（時辰），排盤結果還能參考嗎？",
          a: "可以。排盤表單支援勾選「不確定時辰」，系統會自動把分析重心移往不受時辰影響的年柱、月柱、日柱與行星落座，並清楚標示跨時辰的差異範圍，不必為了猜測時辰而焦慮。",
        },
        {
          intentTag: "面對低潮與化忌",
          q: "看到流年低點、化忌或行星逆行時容易緊張，玄樞如何解讀逆風期？",
          a: "玄樞將所有起伏視為階段氣候提醒。逆風期代表適合修補底盤、調整合作邊界與保護精力，每個風險提醒都會搭配可執行的日常緩衝做法，幫助你安心度過整理期。",
        },
      ],
    },
    {
      id: "relationship",
      roman: "II",
      label: "感情・合盤・關係經營者",
      shortLabel: "感情與雙人合盤",
      en: "Love & Relationship Clarity",
      painPoint: "想知道和伴侶、曖昧對象或事業夥伴真正合不合，為什麼兩人明明在意彼此，卻總在同一個溝通點反覆卡關。",
      howGenshuHelps: "透過八字五行互補、紫微四化互飛與西洋比較盤三脈同頁合參，加上每日塔羅覺察與個人化擇吉，把摩擦翻譯成彼此理解的語言。",
      recommendedPath: [
        { label: "三脈雙人合盤", href: "/compat" },
        { label: "GENSHU | TAROT", href: "/tarot-app" },
        { label: "專屬擇吉", href: "/timing" },
      ],
      faqs: [
        {
          intentTag: "三脈雙人合盤",
          q: "玄樞的雙人合盤只看星座或生肖嗎？怎麼判斷兩個人真正合不合？",
          a: "玄樞同時整合東方八字五行互補、紫微斗數四化互飛（誰容易牽動誰的情緒與資源）與西洋占星比較盤相位，從價值觀、溝通步調、情感安全感與長期磨合四個維度立體對照，遠比單看星座或生肖更貼近真實相處。",
        },
        {
          intentTag: "關係磨合指南",
          q: "如果合盤分數不算高，代表兩個人不適合在一起嗎？",
          a: "合盤分數高低呈現的是相處阻力的大小，高分代表天然順手，中低分則提醒兩人需要更明確的溝通協議與相處邊界。玄樞會直接標出彼此最容易踩雷的互動習慣與化解建議，讓關係有跡可循。",
        },
        {
          intentTag: "感情與簽約擇吉",
          q: "想替求婚、登記結婚、搬家或合作簽約挑個順心的好日子，該怎麼用？",
          a: "打開「專屬擇吉」輸入你的生辰，系統會結合傳統黃曆建除十二神、個人八字喜忌與星象節奏，篩選出未來 7 到 30 天內真正契合你個人命盤的良辰吉日，避開泛用農民曆與個人相沖的盲區。",
        },
        {
          intentTag: "深夜靜心抽牌",
          q: "深夜心情混亂、只想安靜釐清一段關係當下的訊號，適合用哪個功能？",
          a: "可切換至柔和的「陰・松煙墨硯」主題並進入 GENSHU | TAROT（/tarot-app），搭配療癒聲景進行人際關係牌陣或單牌是非直覺占卜，協助你在安靜無干擾的空間裡聽見內心真正的需求。",
        },
      ],
    },
    {
      id: "learner",
      roman: "III",
      label: "命理自學者・塔羅修習者",
      shortLabel: "典籍與塔羅自學",
      en: "Metaphysics & Tarot Learners",
      painPoint: "想系統化讀懂八字、紫微、易經或偉特塔羅，但網路教學零散矛盾、古籍生硬難啃，AI 聊天又常把干支與牌義張冠李戴。",
      howGenshuHelps: "所有排盤採離線天文公式實算並附上原典出處；獨立塔羅子館內建 132 題分級題庫、逆位九式與 36 旬度輪盤，邊查邊練自然內化。",
      recommendedPath: [
        { label: "十脈交叉驗證", href: "/cross" },
        { label: "塔羅學院", href: "/tarot-app?tab=academy" },
        { label: "公開知識圖譜", href: "/wiki" },
      ],
      faqs: [
        {
          intentTag: "與一般 AI 差異",
          q: "玄樞的排盤和直接問一般 AI 聊天機器人有什麼不同？",
          a: "一般語言模型容易算錯干支、節氣交節與行星度數；玄樞底層由天文星曆與曆法公式即時實算，同一組生辰每次都得到相同的盤面，並支援一鍵匯出結構化命盤，讓你帶著精準座標與任何 AI 深度對話。",
        },
        {
          intentTag: "東西交叉驗證",
          q: "為什麼要同時學東方（八字／紫微）與西方（星盤／人類圖）？兩邊結論不同怎麼辦？",
          a: "東方系統長於觀察外在環境與流年風向，西方系統善於描繪內在需求與心理步調。當十脈交叉驗證出現一致處，能幫你篤定核心特質；出現分歧時，往往正好揭示外在機會與內心步調的時間差。",
        },
        {
          intentTag: "塔羅系統學習",
          q: "想從零學好 78 張偉特塔羅與逆位解讀，GENSHU | TAROT 提供哪些練習？",
          a: "獨立塔羅子館（/tarot-app）完整收錄 78 張無框重繪牌典、圖像化「逆位解讀九式」、黃金黎明 36 旬度輪盤、5 箱間隔記憶翻卡與 132 題 11 模式認證題庫，免聯網即可隨時自學複習。",
        },
        {
          intentTag: "原典出處查詢",
          q: "書上常看到的窮通寶鑑、滴天髓、周易十翼或紫微古賦，玄樞查得到依據嗎？",
          a: `玄樞內建 ${KB_MANIFEST.dbFileCount} 座經過稽核的東西方離線典籍與敘事資料庫，涵蓋窮通寶鑑 120 調候、三命通會 120 日時、紫微 48 飛星四化與周易 64 卦 384 爻辭，每段關鍵解析皆標明出處與白話對照。`,
        },
      ],
    },
    {
      id: "practitioner",
      roman: "IV",
      label: "命理顧問・命名・隱私重視者",
      shortLabel: "顧問工作台與隱私",
      en: "Advisors, Naming & Privacy",
      painPoint: "專業諮詢需要跨系統精確排盤、多組客戶檔案整理與結構化命書匯出，同時對個人與客戶生辰隱私有最高標準要求。",
      howGenshuHelps: "免註冊即可離線建立本機命造金庫，選用加密雲端同步與衝突自動合併，並提供 13,073 康熙正字命名工坊與可攜式結構化命書匯出。",
      recommendedPath: [
        { label: "APP 書房工作台", href: "/home" },
        { label: "康熙五格命名", href: "/naming" },
        { label: "典籍與匯出工具", href: "/tools" },
      ],
      faqs: [
        {
          intentTag: "顧問與命書匯出",
          q: "專業命理師或生涯諮詢師如何用玄樞管理多位客戶命盤並匯出命書？",
          a: "書房內建本機多組命造金庫與客戶備註功能，可一鍵切換不同命造並保留排盤快取；同時提供結構化 Markdown／JSON 命書匯出與列印友善版面，把繁瑣換算交給系統，把時間留給現場深度對話。",
        },
        {
          intentTag: "新生兒與公司命名",
          q: "想替新生兒取名或為新創公司命名，玄樞的姓名學計算基準是什麼？",
          a: "命名工坊內建 13,073 字康熙正字筆畫與 13,040 字聲調韻律庫，嚴格區分「字義五行」與「五格數理五行」雙軸，並針對字數與高分膨脹進行校準，同步支援個人命名與企業品牌命名評估。",
        },
        {
          intentTag: "隱私與資料主權",
          q: "我的生日、伴侶與客戶資料會被上傳、販售或拿去訓練 AI 嗎？",
          a: "完全不會。玄樞採本機優先架構，免註冊即可使用，所有命造與占卜日誌預設只留存在你自己的裝置；若啟用選用雲端同步，資料受帳號專屬列級安全（RLS）隔離保護，隨時可完整匯出或一鍵永久刪除。",
        },
        {
          intentTag: "宋瓷美學與離線體驗",
          q: "為什麼玄樞堅持宋瓷素宣與松煙墨硯純平面介面，且支援離線 PWA 使用？",
          a: "長篇命書與自我覺察需要平靜的視覺環境。玄樞取法北宋汝窯天青與紙本書籍秩序，去除干擾式彈窗與刺眼陰影，並完整支援 PWA 離線快取，讓你在飛航模式或深夜片刻都能零延遲靜心開卷。",
        },
      ],
    },
  ] as readonly BrandTaFaqGroup[],
  founderLetter: {
    eyebrow: "創辦人序言 · FOUNDER'S NOTE",
    title: "為什麼把命盤做得安靜好看？",
    paragraphs: [
      "我是李品憲，行銷、AI 應用與商業模式顧問。玄樞由我一人長期投入建成，從排盤引擎、原典資料庫到介面設計，一磚一瓦慢慢累積。做它的原因很簡單：我相信命理是認識自己的工具，值得被好好整理、好好解說，安靜好看、像讀一本好書。",
      "我把力氣花在看不見的底層：校準真太陽時、整理上百座東西方典籍、讓不同流派的看法並列且標明依據。免費排盤會一直免費，不恐嚇、不販售宿命。願你進來之後，看懂自己的地形與季節，然後關掉頁面，好好生活。",
    ],
    signature: "李品憲 · GENSHU 玄樞創辦人",
    sealChar: "序",
  } as BrandFounderLetter,
  brandChronicle: [
    {
      numeral: "壹",
      phase: "起心動念 · 破霧",
      title: "從混亂的命理網頁裡，騰出一張安靜的書桌",
      en: "Act I · Clearing the Fog",
      narrative:
        "多數人第一次接觸命理，往往伴隨著高飽和度的廣告、令人心慌的凶煞紅字，以及互不相通的門派術語。我們想留住千年典籍裡真正撫慰人心的洞察，同時徹底拿掉焦慮與喧囂，讓讀盤回到像翻開一本宋版好書般的寧靜。",
      milestone: "確立 CIS 零陰影素宣／墨硯雙境與白話轉譯原則",
    },
    {
      numeral: "貳",
      phase: "底層築基 · 並觀",
      title: "以天文星曆實算為骨，讓東西十脈同席對談",
      en: "Act II · Astronomical Backbone",
      narrative:
        "拒絕把命運交給容易產生幻覺的隨機生成。我們從真太陽時、節氣交節與行星星曆做起，將八字、紫微、易經、奇門、六壬與西洋星盤、人類圖、基因天命、卡巴拉、塔羅盧恩收束在同一套離線實算引擎裡，彼此校準、互相印證。",
      milestone: `累積 ${KB_MANIFEST.dbFileCount} 座離線原典與實戰敘事資料庫`,
    },
    {
      numeral: "參",
      phase: "當代演化 · 活盤",
      title: "讓靜態本命隨日常呼吸，走向 AI 世代的新命理學",
      en: "Act III · Living Metaphysics",
      narrative:
        "人生從來不會停在出生那一刻。透過「活盤實驗室」的日常體感紀錄與微校準，先天命盤得以與你的後天成長、選擇與環境節奏持續對話；並進一步延伸出純淨專注的獨立塔羅子館，陪你在日常片刻隨時定心。",
      milestone: "旗艦 20 卷書房 × 獨立子館 GENSHU | TAROT 雙軌共行",
    },
  ] as BrandChronicleAct[],
  kilnColorSpecimens: [
    {
      nameZh: "汝窯天青",
      nameEn: "Ru Celadon",
      hex: "#3C6E67",
      kilnOrigin: "雨過天青雲破處",
      usage: "品牌主印、核心行動鍵與書房精神底韻",
      isDarkSwatch: true,
    },
    {
      nameZh: "古宣素紙",
      nameEn: "Xuan Paper",
      hex: "#F7F2E8",
      kilnOrigin: "陽境 · 日間閱讀底宣",
      usage: "低藍光溫潤米白，長時間讀盤雙眼仍感舒展",
      isDarkSwatch: false,
    },
    {
      nameZh: "松煙墨硯",
      nameEn: "Pine Soot Ink",
      hex: "#11100E",
      kilnOrigin: "陰境 · 深夜靜思底墨",
      usage: "微暖深褐墨色，避開生硬純黑，夜讀柔和不刺眼",
      isDarkSwatch: true,
    },
    {
      nameZh: "古茶鎏金",
      nameEn: "Aged Tea Gold",
      hex: "#82602D",
      kilnOrigin: "金繕與渾天儀刻線",
      usage: "章節編號、經緯細線與典藏標記，克制而有份量",
      isDarkSwatch: true,
    },
    {
      nameZh: "硃砂印泥",
      nameEn: "Cinnabar Seal",
      hex: "#B04038",
      kilnOrigin: "藏書落款與樞眼點睛",
      usage: "僅用於印記、關鍵轉折提示與重點落款，點到為止",
      isDarkSwatch: true,
    },
    {
      nameZh: "官窯花青",
      nameEn: "Guan Indigo",
      hex: "#284664",
      kilnOrigin: "星夜深靛 · 塔羅子館",
      usage: "GENSHU | TAROT 獨立子館主色，沉靜如子夜星穹",
      isDarkSwatch: true,
    },
  ] as KilnColorSpecimen[],
  brandSanctuaries: [
    {
      id: "flagship",
      badge: "FLAGSHIP · 20 卷旗艦書房",
      name: "GENSHU · 玄樞",
      href: "/home",
      tagline: "東西十脈交叉驗證 × 45 年運勢曲線 × 活盤實驗室",
      description:
        "完整收錄八字、紫微、易經、奇門、六壬、星盤、人類圖、卡巴拉、盧恩與造物工坊，適合深度認識自己與規劃長線節奏。",
    },
    {
      id: "tarot",
      badge: "STANDALONE · 獨立塔羅聖殿",
      name: "GENSHU | TAROT",
      href: "/tarot-app",
      tagline: "78 張無框典藏偉特牌 × 每日靜心抽牌 × 132 題塔羅學院",
      description:
        "專為直覺占卜與系統化學習打造的純淨獨立子館，支援 100% 離線抽牌、療癒聲景、黃金黎明 36 旬度與個人塔羅日誌。",
    },
  ] as BrandSanctuaryItem[],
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
