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
  shortSubtitle: "命理、心理、AI、生活——看懂自己的命盤",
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
      "玄樞談四件事：命理、心理、AI、生活。十套系統同頁並列，不同流派標明依據；AI 輔助整理不假裝大師；看完命盤，關掉頁面，好好生活。排盤免費，依真太陽時實算。",
    paragraphs: [
      "農曆年前媽媽問要不要安太歲，中秋烤肉親戚問什麼時候結婚，冬至一家人圍著湯圓聊明年運勢——命理就坐在華人的餐桌旁邊。但多數人上網查命理，經驗都不太好：頁面塞滿廣告，紅字警告你今年犯太歲，換一個網站，結論又完全相反。玄樞的起點是一個簡單的問題：如果命盤被好好整理、好好解說，人們會不會願意靜下來，認真看自己一次？我們把答案做成一個安靜好看的網站——二十個功能，東方有八字、紫微、易經、奇門、六壬，西方有星盤、人類圖、卡巴拉、塔羅、盧恩；版面取法宋瓷與宣紙，留白多於裝飾。",
      "命理從來不是只有一種聲音。八字有格局、調候、盲派之分，紫微有三合、飛星、四化之別，東方看外在時機，西方看內在節奏。許多產品把分歧藏起來，只給一個斬釘截鐵的答案；我們把不同流派的看法並排呈現，標明各自的依據與出處。十套系統交互驗證：一致的地方幫你確認特質，分歧的地方如實呈現張力，並說明為什麼不同。編輯者的工作是整理與解說，判斷的權利留給讀盤的你。",
      "恐嚇是命理產業最便宜的生意：先讓你害怕，再賣你解方。我們不用這一套。命盤呈現的是地形與季節，順風時知道如何張帆，逆風時懂得修補船身、留白蓄力。化忌、刑沖、逆行，在這裡都是氣候提醒，附上具體的緩衝做法，不寫成宿命標籤。直言，但留餘地；指出課題，同時給出路。",
      "有些產品希望你每天回來，提醒一條接一條，讓人越算越不安。我們想走另一條路：命盤是地圖，不是住處。看清自己站在哪裡、眼前是什麼季節、手邊有什麼可以做的事，就把地圖收起來，回到日子裡去。每日一句有結尾，報告有行動建議也有收束，提醒只在流月與節氣的節點輕輕敲門。看完命盤，關掉頁面，好好生活——安定地離開，是我們最想給你的結果。",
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
      "命理不替你寫結局，只幫你看清節奏與自己的質地。",
  },
  philosophyPerspectives: [
    {
      code: "觀點 01",
      title: "命盤是氣候與地形，不是不可更改的劇本",
      en: "Map, Not a Verdict",
      body: "「身弱」「化忌」「空宮」不是宿命標籤，只是階段提醒：順風推進，逆風留白。看懂季節，在對的時候做對的事。",
    },
    {
      code: "觀點 02",
      title: "單一門派各有視角，東西並觀才見立體",
      en: "Cross-Cultural Verification",
      body: "東方看大環境與流年轉折，西方看內心渴望與恢復能量的方式。兩邊並排，既不迷信外境，也不忽略感受。",
    },
    {
      code: "觀點 03",
      title: "命理應該隨人成長",
      en: "Living Metaphysics",
      body: "出生只是起點。環境、閱讀、關係與選擇，都會改變你與命盤的關係。記錄日常狀態，讓解讀隨你一起變。",
    },
  ] as PhilosophyPerspective[],
  sevenPillarsOfDestiny: [
    {
      order: "一",
      label: "一命",
      role: "先天底色",
      tier: "先天主軸",
      genshuMapping: "八字・西洋星盤・人類圖",
      meaning: "與生俱來的性格、天賦與恢復能量的方式。",
    },
    {
      order: "二",
      label: "二運",
      role: "階段氣候",
      tier: "先天主軸",
      genshuMapping: "紫微流年・運勢曲線・行運",
      meaning: "每個階段適合推進或沉澱的節奏。",
    },
    {
      order: "三",
      label: "三風水",
      role: "生活空間",
      tier: "後天調適",
      genshuMapping: "居家方位・玄空風水・吉方參考",
      meaning: "光線、動線與秩序，影響專注與心境。",
    },
    {
      order: "四",
      label: "四積陰德",
      role: "待人與信用",
      tier: "修身自主",
      genshuMapping: "雙人合盤・人際邊界・日常復盤",
      meaning: "重諾、善待他人，累積信用與口碑。",
    },
    {
      order: "五",
      label: "五讀書",
      role: "持續成長",
      tier: "修身自主",
      genshuMapping: "白話典籍百科・術語速查",
      meaning: "閱讀與反思，把提醒變成自己的判斷。",
    },
    {
      order: "六",
      label: "六名",
      role: "名字韻律",
      tier: "後天調適",
      genshuMapping: "康熙五格姓名解析",
      meaning: "名字是第一印象，只是溫和輔助。",
    },
    {
      order: "七",
      label: "七相",
      role: "身心氣色",
      tier: "修身自主",
      genshuMapping: "五行作息調養・生活狀態復盤",
      meaning: "作息與心情安頓好，氣色自然好。",
    },
  ] as SevenDestinyStage[],
  targetAudiences: [
    {
      id: "explorers",
      label: "想更了解自己的日常讀者",
      english: "For Everyday Explorers",
      promise:
        "不用命理背景，一頁看懂性格、近期節奏與年度重心。",
      primaryModules: ["個人總覽", "活盤實驗室", "人生專論", "雙人合盤"],
    },
    {
      id: "learners",
      label: "喜歡交叉對照的命理學習者",
      english: "For Curious Learners",
      promise:
        "術語附白話與出處，八字、紫微、星盤、人類圖並排對照。",
      primaryModules: ["東西方十套系統", "典籍百科", "術語速查", "白話導覽"],
    },
    {
      id: "practitioners",
      label: "專業命理師與生涯諮詢顧問",
      english: "For Practitioners & Advisors",
      promise:
        "換算、排盤、對照交給玄樞，你把心力留給對話。",
      primaryModules: ["顧問工作台", "親友檔案庫", "命書匯出", "深度雙人合盤"],
    },
  ] as AudienceStoryCard[],
  lifestyleMoments: [
    {
      id: "crossroads",
      title: "面臨重要選擇的十字路口",
      english: "At Key Turning Points",
      description:
        "猶豫轉職或合作時，看此刻適合推進，還是留白。",
    },
    {
      id: "gathering",
      title: "想更懂身邊重要的人",
      english: "With Partners & Friends",
      description:
        "用合盤看兩人的性格與溝通步調，少一點摩擦。",
    },
    {
      id: "reflection",
      title: "深夜想安靜整理思緒的片刻",
      english: "In Evening Reflection",
      description:
        "抽塔羅、占一卦，或翻盧恩，理出頭緒。",
    },
    {
      id: "study",
      title: "有空想認識東西方命理文化",
      english: "In Leisurely Study",
      description:
        "白話百科與術語解說，一處看懂各派邏輯。",
    },
    {
      id: "ritual",
      title: "替重要日子與日常挑個順心節奏",
      english: "For Daily Rituals",
      description:
        "挑水晶配色、看名字，或為重要日子挑好日子。",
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
      title: "看完命盤，關掉頁面，好好生活",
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
      summary: "依出生地換算真太陽時，不憑記憶猜測。",
    },
    {
      code: "02",
      title: "隨生活演化的活盤實驗室",
      en: "Living Chart",
      summary: "記錄日常狀態，讓命盤貼近真實的你。",
    },
    {
      code: "03",
      title: "有憑有據的透明解讀",
      en: "Transparent References",
      summary: "每段分析標明依據，想查出處隨時點開。",
    },
    {
      code: "04",
      title: "跨文化的現代白話整理",
      en: "Modern Plain Language",
      summary: "經典翻成現代中文，沒門檻也讀得懂。",
    },
    {
      code: "05",
      title: "延伸到日常的生活美學",
      en: "Everyday Aesthetics",
      summary: "水晶配色、姓名、桌布、命書匯出，融入日常。",
    },
  ] as BrandMoatItem[],
  commercialStandards: [
    "隱私歸你：免註冊排盤，資料預設只留本機，不販售、不追蹤。",
    "依據透明：標示真太陽時與節氣；不知道時辰也會說明參考範圍。",
    "不替你決定：不恐嚇推銷，只給節奏與風險提醒。",
  ],
  brandEtymology: {
    eyebrow: "關於 GENSHU · 玄樞",
    title: "為什麼取名為「玄樞」？",
    lead: "把古老智慧變成看得懂、用得上的生活參考。",
    items: [
      {
        glyph: "GENSHU",
        roman: "品牌字標",
        source: "GEN 出生原點 × SHU 百科之書",
        meaning: "安靜好讀的版面，串起東西方十套系統。",
      },
      {
        glyph: "玄",
        roman: "向內看清自己",
        source: "《道德經》「玄之又玄，眾妙之門」",
        meaning: "忙碌日常裡，還沒被看見的特質與天賦。",
      },
      {
        glyph: "樞",
        roman: "穩住人生支點",
        source: "《說文解字》「樞，戶樞也」· 北斗天樞",
        meaning: "門的軸心。看懂自己的節奏，就能穩住方向。",
      },
    ] as BrandEtymologyItem[],
  },
  brandVows: [
    {
      code: "01",
      title: "曆法實算，拒絕臆測",
      en: "Zero Guesswork",
      promise: "干支、節氣、宮位、行星度數都實算，不憑印象猜，每次一致。",
    },
    {
      code: "02",
      title: "每段解讀都有依據",
      en: "Grounded in Classics",
      promise: "解析對應盤面與經典，查得到出處，不寫套話。",
    },
    {
      code: "03",
      title: "誠實呈現東西方視角",
      en: "Honest Perspectives",
      promise: "一致處確認優勢，分歧處說明落差。",
    },
    {
      code: "04",
      title: "說清節奏，不製造焦慮",
      en: "Grounded Clarity",
      promise: "低潮期不恐嚇，只給風險邊界與蓄力提醒。",
    },
    {
      code: "05",
      title: "把隱私與主導權還給你",
      en: "Private & Autonomous",
      promise: "免註冊、無彈窗，資料預設只留本機，可帶走或清空。",
    },
  ] as BrandVowItem[],
  taFaqGroups: [
    {
      id: "career",
      roman: "I",
      label: "轉職・決策・自我覺察者",
      shortLabel: "轉職與人生決策",
      en: "Career & Life Crossroads",
      painPoint: "換跑道、創業或低潮時，只想知道此刻適合衝刺還是留白。",
      howGenshuHelps: "先看總覽與天賦，再對照 45 年曲線與 30 天節奏。",
      recommendedPath: [
        { label: "個人總覽", href: "/overview" },
        { label: "45 年運勢 K 線", href: "/kline" },
        { label: "活盤實驗室", href: "/living-chart" },
      ],
      faqs: [
        {
          intentTag: "零基礎入門",
          q: "完全不懂八字、紫微或星盤，第一次打開玄樞該從哪裡看起？",
          a: "輸入出生日期與地點，先看「個人總覽」。術語已翻成白話，第一頁就看懂性格、近期節奏與行動建議。",
        },
        {
          intentTag: "轉職與時機",
          q: "正在猶豫該換工作、創業還是先留原職，玄樞怎麼幫我判斷時機？",
          a: "先看「45 年運勢 K 線」判斷順風或打底，再用「活盤實驗室」比較突破、累積、觀察三種路線。",
        },
        {
          intentTag: "不確定時辰",
          q: "不確定出生時辰，還能參考嗎？",
          a: "可以。勾選「不確定時辰」，改看不受時辰影響的項目，並標示差異範圍。",
        },
        {
          intentTag: "面對低潮與化忌",
          q: "看到流年低點、化忌或行星逆行時容易緊張，玄樞如何解讀逆風期？",
          a: "起伏只是階段提醒。逆風期適合修底盤、調邊界、保護精力，每個提醒都附緩衝做法。",
        },
      ],
    },
    {
      id: "relationship",
      roman: "II",
      label: "感情・合盤・關係經營者",
      shortLabel: "感情與雙人合盤",
      en: "Love & Relationship Clarity",
      painPoint: "想知道兩人合不合，為什麼總在同一個溝通點卡關。",
      howGenshuHelps: "八字、紫微、星盤三個視角並排，把摩擦翻成彼此聽得懂的話。",
      recommendedPath: [
        { label: "三脈雙人合盤", href: "/compat" },
        { label: "GENSHU | TAROT", href: "/tarot-app" },
        { label: "專屬擇吉", href: "/timing" },
      ],
      faqs: [
        {
          intentTag: "三脈雙人合盤",
          q: "玄樞的雙人合盤只看星座或生肖嗎？怎麼判斷兩個人真正合不合？",
          a: "同時看八字五行、紫微四化互飛與星盤相位，對照價值觀、溝通、安全感與長期磨合，比只看星座生肖更貼近真實相處。",
        },
        {
          intentTag: "關係磨合指南",
          q: "如果合盤分數不算高，代表兩個人不適合在一起嗎？",
          a: "分數看的是相處阻力，不是能不能在一起。中低分代表需要更清楚的溝通與邊界，我們會標出容易踩雷的習慣與化解方式。",
        },
        {
          intentTag: "感情與簽約擇吉",
          q: "想替求婚、登記結婚、搬家或合作簽約挑個順心的好日子，該怎麼用？",
          a: "用「專屬擇吉」依你的命盤挑未來 7 到 30 天的好日子，不只看泛用農民曆。",
        },
        {
          intentTag: "深夜靜心抽牌",
          q: "深夜心情混亂、只想安靜釐清一段關係當下的訊號，適合用哪個功能？",
          a: "到 GENSHU | TAROT 抽關係牌陣或單牌，在安靜裡聽見自己的需求。",
        },
      ],
    },
    {
      id: "learner",
      roman: "III",
      label: "命理自學者・塔羅修習者",
      shortLabel: "典籍與塔羅自學",
      en: "Metaphysics & Tarot Learners",
      painPoint: "想系統學命理，但教學零散、古籍難啃，AI 又常算錯干支。",
      howGenshuHelps: "排盤實算、附出處；塔羅館有 132 題題庫，邊查邊練。",
      recommendedPath: [
        { label: "十脈交叉驗證", href: "/cross" },
        { label: "塔羅學院", href: "/tarot-app?tab=academy" },
        { label: "公開知識圖譜", href: "/wiki" },
      ],
      faqs: [
        {
          intentTag: "與一般 AI 差異",
          q: "玄樞的排盤和直接問一般 AI 聊天機器人有什麼不同？",
          a: "AI 容易算錯干支、節氣與行星度數。玄樞實算，同一組生辰每次同盤，也能匯出命盤帶去和 AI 深聊。",
        },
        {
          intentTag: "東西交叉驗證",
          q: "東方與西方結論不同，怎麼辦？",
          a: "東方看外在環境與流年，西方看內在需求。一致處確認特質；分歧處常是機會與內心步調的時間差。",
        },
        {
          intentTag: "塔羅系統學習",
          q: "想從零學好 78 張偉特塔羅與逆位解讀，GENSHU | TAROT 提供哪些練習？",
          a: "塔羅館收錄 78 張牌、逆位九式、36 旬度與 132 題題庫，離線也能自學。",
        },
        {
          intentTag: "原典出處查詢",
          q: "書上常看到的窮通寶鑑、滴天髓、周易十翼或紫微古賦，玄樞查得到依據嗎？",
          a: `內建 ${KB_MANIFEST.dbFileCount} 部東西方典籍，含窮通寶鑑、三命通會、紫微飛星與周易爻辭，解析標明出處與白話。`,
        },
      ],
    },
    {
      id: "practitioner",
      roman: "IV",
      label: "命理顧問・命名・隱私重視者",
      shortLabel: "顧問工作台與隱私",
      en: "Advisors, Naming & Privacy",
      painPoint: "諮詢需要精確排盤、多組檔案與命書匯出，也要顧隱私。",
      howGenshuHelps: "免註冊建本機檔案，可選雲端同步，附命名工坊與命書匯出。",
      recommendedPath: [
        { label: "APP 書房工作台", href: "/home" },
        { label: "康熙五格命名", href: "/naming" },
        { label: "典籍與匯出工具", href: "/tools" },
      ],
      faqs: [
        {
          intentTag: "顧問與命書匯出",
          q: "專業命理師或生涯諮詢師如何用玄樞管理多位客戶命盤並匯出命書？",
          a: "多組檔案一鍵切換、附備註，可匯出 Markdown／JSON 命書。換算交給玄樞，時間留給對話。",
        },
        {
          intentTag: "新生兒與公司命名",
          q: "想替新生兒取名或為新創公司命名，玄樞的姓名學計算基準是什麼？",
          a: "依康熙筆畫與聲調，分開看字義五行與五格數理，支援個人與公司命名。",
        },
        {
          intentTag: "隱私與資料主權",
          q: "我的生日、伴侶與客戶資料會被上傳、販售或拿去訓練 AI 嗎？",
          a: "不會。免註冊可用，資料預設只留你的裝置；啟用雲端同步也只有你的帳號能存取，可隨時匯出或永久刪除。",
        },
        {
          intentTag: "宋瓷美學與離線體驗",
          q: "為什麼介面這麼安靜，還能離線用？",
          a: "長文閱讀需要平靜。我們去掉彈窗與刺眼裝飾，支援離線，飛航模式也能看。",
        },
      ],
    },
  ] as readonly BrandTaFaqGroup[],
  founderLetter: {
    eyebrow: "創辦人序言 · FOUNDER'S NOTE",
    title: "這裡沒有大師",
    paragraphs: [
      "先問你一句：就算知道明年運勢不錯，然後呢？工作該不該換、那個人該不該等、錢該不該動——運勢沒回答的，才是日子真正要回答的。玄樞想陪你看的，是後面這一段。",
      "我是李品憲。這個網站是我一個人做的，排盤、典籍、介面，一樣一樣來。做得不快，但每一處我都自己看過；哪裡不好用，你罵的也是我。",
      "你可能想：免費的，會不會隨便算算？先把規矩說清楚：我不嚇你，也不哄你。不同流派說法不一樣，我就並排放在你面前，依據寫明白，你自己判斷。免費排盤會一直免費，這句話我說了算。",
      "命盤看的是季節，日子要自己過。看完就關掉吧——它再準，也代替不了你今天要過的日子。",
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
        "第一次接觸命理，常是廣告、凶煞紅字與看不懂的術語。我們留住典籍裡撫慰人心的部分，拿掉焦慮與喧囂。",
      milestone: "素宣／墨硯雙色與白話原則",
    },
    {
      numeral: "貳",
      phase: "底層築基 · 並觀",
      title: "實算為骨，東西同席",
      en: "Act II · Astronomical Backbone",
      narrative:
        "不把命運交給隨機生成。從真太陽時、節氣與星曆做起，十套系統在同一處彼此校準、互相印證。",
      milestone: `累積 ${KB_MANIFEST.dbFileCount} 部東西方典籍`,
    },
    {
      numeral: "參",
      phase: "當代演化 · 活盤",
      title: "讓命盤隨日常呼吸",
      en: "Act III · Living Metaphysics",
      narrative:
        "人生不停在出生那一刻。記錄日常狀態，讓命盤與你的成長持續對話；塔羅館陪你在日常定心。",
      milestone: "二十個功能 × 獨立塔羅館",
    },
  ] as BrandChronicleAct[],
  kilnColorSpecimens: [
    {
      nameZh: "汝窯天青",
      nameEn: "Ru Celadon",
      hex: "#3C6E67",
      kilnOrigin: "雨過天青雲破處",
      usage: "品牌主色與主要按鈕",
      isDarkSwatch: true,
    },
    {
      nameZh: "古宣素紙",
      nameEn: "Xuan Paper",
      hex: "#F7F2E8",
      kilnOrigin: "陽境 · 日間閱讀底宣",
      usage: "溫潤米白，久讀不累",
      isDarkSwatch: false,
    },
    {
      nameZh: "松煙墨硯",
      nameEn: "Pine Soot Ink",
      hex: "#11100E",
      kilnOrigin: "陰境 · 深夜靜思底墨",
      usage: "深褐墨色，夜讀不刺眼",
      isDarkSwatch: true,
    },
    {
      nameZh: "古茶鎏金",
      nameEn: "Aged Tea Gold",
      hex: "#82602D",
      kilnOrigin: "金繕與渾天儀刻線",
      usage: "編號與細線，克制點綴",
      isDarkSwatch: true,
    },
    {
      nameZh: "硃砂印泥",
      nameEn: "Cinnabar Seal",
      hex: "#B04038",
      kilnOrigin: "藏書落款與樞眼點睛",
      usage: "印記與重點提示，點到為止",
      isDarkSwatch: true,
    },
    {
      nameZh: "官窯花青",
      nameEn: "Guan Indigo",
      hex: "#284664",
      kilnOrigin: "星夜深靛 · 塔羅子館",
      usage: "塔羅館主色",
      isDarkSwatch: true,
    },
  ] as KilnColorSpecimen[],
  brandSanctuaries: [
    {
      id: "flagship",
      badge: "主要入口",
      name: "GENSHU · 玄樞",
      href: "/home",
      tagline: "東西對照 × 45 年曲線 × 活盤",
      description:
        "八字、紫微、易經、奇門、六壬、星盤、人類圖、卡巴拉、盧恩都在這裡。",
    },
    {
      id: "tarot",
      badge: "獨立塔羅館",
      name: "GENSHU | TAROT",
      href: "/tarot-app",
      tagline: "78 張牌 × 每日抽牌 × 132 題練習",
      description:
        "離線抽牌、聲景、36 旬度與個人日誌，專心學塔羅。",
    },
  ] as BrandSanctuaryItem[],
  aestheticCharter: {
    eyebrow: "設計語言",
    title: "為長文閱讀而生的介面",
    subtitle: "取法汝窯天青與紙本排版，清晰耐看。",
    principles: [
      {
        code: "01 · 秩序",
        title: "紙本般的留白與層級",
        en: "Editorial Clarity",
        detail: "克制的線條與留白，長文也不疲勞。",
      },
      {
        code: "02 · 晝夜",
        title: "日間素宣，夜間墨硯",
        en: "Day & Night Modes",
        detail: "白天宣紙米白，夜晚松煙墨色。",
      },
      {
        code: "03 · 純粹",
        title: "把畫面留給內容本身",
        en: "Zero Visual Clutter",
        detail: "沒有特效、倒數與彈窗，打開就看盤。",
      },
    ] as AestheticPrinciple[],
  },
} as const;
