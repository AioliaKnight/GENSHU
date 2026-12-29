import type {
  BaziResult,
  NatalChartResult,
  ZiWeiResult,
} from "@/lib/types";

/**
 * 《夜間營業》判語與六章報告組裝。
 * 盤面一律來自既有真引擎（calculateBazi / calculateZiWei / calculateNatalChart），
 * 本檔只把真盤面欄位與使用者今晚的選擇織成敘事，不排盤、不改演算法、不給分數。
 * 三扇門各自標明流派來源；今晚只走一扇門，不做跨系統重複計票。
 */

export type NightWorry = "love" | "work" | "money" | "body";
export type NightDoor = "canteen" | "train" | "greenhouse";

export interface NightChoice {
  worry: NightWorry;
  door: NightDoor;
  /** 五幕對話的選擇（選項原文），判語逐幕回扣 */
  answers: string[];
}

export interface NightChapter {
  no: string;
  title: string;
  teaser: string;
  body: string[];
}

export interface NightReading {
  doorName: string;
  hostName: string;
  /** 流派來源標示 */
  sourceLabel: string;
  /** 免費判語（完整） */
  verdictTitle: string;
  verdict: string[];
  /** 真盤面證據列（可核對） */
  evidence: { label: string; value: string }[];
  chapters: NightChapter[];
  receiptLines: { label: string; value: string }[];
}

export const NIGHT_WORRIES: {
  id: NightWorry;
  label: string;
  line: string;
  image: string;
}[] = [
  { id: "love", label: "感情", line: "他還沒回，我先睡不著。", image: "/night/city.svg" },
  { id: "work", label: "工作", line: "明天要面對的，今晚先在腦子裡演完。", image: "/night/city.svg" },
  { id: "money", label: "金錢", line: "帳還沒算完，心先慌了。", image: "/night/city.svg" },
  { id: "body", label: "身心", line: "身體累了，腦子還不肯關燈。", image: "/night/cover.svg" },
];

export const NIGHT_DOORS: {
  id: NightDoor;
  name: string;
  host: string;
  system: string;
  line: string;
  image: string;
  sound: string;
}[] = [
  {
    id: "canteen",
    name: "深夜食堂",
    host: "阿靜",
    system: "八字四柱",
    line: "先坐下，吃點熱的。你的日子怎麼排，阿靜看干支說話。",
    image: "/night/love.svg",
    sound: "湯勺碰著碗沿，雨聲被門關在外面。",
  },
  {
    id: "train",
    name: "夜行列車",
    host: "阿嵐",
    system: "紫微斗數",
    line: "車還沒到站，座位先給你。十二宮各就各位，阿嵐逐站報給你聽。",
    image: "/night/work.svg",
    sound: "遠處傳來列車進站的聲音，車窗上全是雨。",
  },
  {
    id: "greenhouse",
    name: "屋頂溫室",
    host: "阿星",
    system: "西洋占星",
    line: "上來透透氣，星星還亮著。阿星看行星落在哪一格，慢慢澆水。",
    image: "/night/money.svg",
    sound: "樓梯上方有水滴落在葉子上的聲音。",
  },
];

/** 五幕對話：第一幕依煩惱分岔，其餘四幕共用但選項回扣判語。 */
export const NIGHT_ACTS: {
  question: string;
  byWorry?: Record<NightWorry, string[]>;
  options?: string[];
}[] = [
  {
    question: "今晚最卡的，是哪一刻？",
    byWorry: {
      love: ["訊息停在已讀，我盯著螢幕", "他說沒事，我知道不是沒事", "想開口，又怕一開口就散了"],
      work: ["明天的會議，今晚先在腦子裡開完", "做不完的清單，越看越清醒", "想走，又怕走了更糟"],
      money: ["帳單一張一張，數字不肯睡", "想多賺一點，又怕賠掉現在的", "別人都在前進，我停在原地"],
      body: ["躺下了，腦子還在開會", "累到不行，卻一點都不睏", "哪裡都不對勁，又說不上來"],
    },
  },
  {
    question: "如果今晚只能聽到一句話，你想聽哪一句？",
    options: ["你沒有做錯什麼", "再等一下，時機會到", "先放下，明天再說"],
  },
  {
    question: "這件事，你已經試過什麼了？",
    options: ["試過了，沒什麼用", "想過很多次，還沒真的動", "一直忍著，裝作沒事"],
  },
  {
    question: "天亮前如果只能做一件小事，你選哪一件？",
    options: ["把想說的話寫下來，不寄出", "洗個熱水澡，手機放遠一點", "把明天第一步寫在紙上"],
  },
  {
    question: "最後一問：你希望今晚的判語怎麼跟你說話？",
    options: ["說真話，不要哄我", "給我一個方向就好", "陪我撐過今晚就好"],
  },
];

/** 主人依門與幕的開場白（對話感，不宣讀）。 */
export const NIGHT_HOST_LINES: Record<NightDoor, string[]> = {
  canteen: [
    "坐。湯還熱著，先說今晚卡在哪。",
    "嗯。這句話你等很久了，對吧。",
    "試過了還睡不著，代表問題不在力氣。",
    "好，小事就好。日子是一口一口吃的。",
    "知道了。阿靜不哄人，干支怎麼寫，我怎麼念。",
  ],
  train: [
    "票先收好，坐穩。今晚卡在哪一站？",
    "這句話，像下一站的廣播，你一直在等。",
    "走過的路我都看得到，別急著下車。",
    "好，天亮前先到下一站就夠了。",
    "明白。阿嵐報站不報喜，宮位怎麼排，我怎麼說。",
  ],
  greenhouse: [
    "上來吧，風很涼。今晚哪一片葉子最蔫？",
    "這句話像水，你等它很久了。",
    "澆過水還蔫，可能是根的問題，慢慢看。",
    "好，先照顧一小盆就好。",
    "知道了。阿星不催花開，星星在哪，我說在哪。",
  ],
};

const WORRY_LABEL: Record<NightWorry, string> = {
  love: "感情",
  work: "工作",
  money: "金錢",
  body: "身心",
};

function toneClosing(answers: string[]): string {
  const tone = answers[4] ?? "";
  if (tone.includes("真話")) return "你要真話，那我就直說：盤面給的是節奏，不是判決。今晚先睡，明天的你再決定。";
  if (tone.includes("方向")) return "你要方向，我給你一個：先做天亮前那件小事，方向會在動起來之後自己變清楚。";
  return "今晚不用想通。判語放在這裡，你先睡，天亮它還在。";
}

function echoLines(choice: NightChoice): string[] {
  const [stuck, wish, tried] = choice.answers;
  const lines: string[] = [];
  if (stuck) lines.push(`你說今晚卡在「${stuck}」——這不是你想太多，是這件事真的還沒落地。`);
  if (wish) lines.push(`你想聽的那句「${wish}」，先放在這裡。下面的盤面，會陪你核對它站不站得住。`);
  if (tried) lines.push(`你已經「${tried}」，所以今晚不談更用力，談換一個節奏。`);
  return lines;
}

function chaptersFrom(
  choice: NightChoice,
  parts: {
    base: string[];
    shape: string[];
    timing: string[];
    relation: string[];
    action: string[];
  }
): NightChapter[] {
  const worry = WORRY_LABEL[choice.worry];
  const otherDoors = NIGHT_DOORS.filter((d) => d.id !== choice.door)
    .map((d) => d.name)
    .join("與");
  return [
    { no: "壹", title: "掌櫃親筆判語", teaser: "先把今晚這一句，寫給你。", body: parts.base },
    { no: "貳", title: "命盤留下的線索", teaser: `這件${worry}煩惱，在盤面上留下的痕跡。`, body: parts.shape },
    { no: "參", title: "你今晚選的路", teaser: "你的選擇，和盤面怎麼互相照亮。", body: parts.timing },
    { no: "肆", title: "接下來一年的天氣", teaser: "四季怎麼走，什麼時候守、什麼時候動。", body: parts.relation },
    { no: "伍", title: "七日小事", teaser: "不用想通，先做這一件，再慢慢來。", body: parts.action },
    {
      no: "陸",
      title: "封緘・留給下一個雨夜",
      teaser: `今晚只走一扇門。${otherDoors}還亮著，下一個雨夜再來。`,
      body: [
        `今晚你選了${NIGHT_DOORS.find((d) => d.id === choice.door)?.name}，只用一套系統看這件事，不混著算。`,
        `${otherDoors}是另外兩種看法，留給下一個雨夜——同一件事，換一扇門，答案的形狀會不一樣。`,
      ],
    },
  ];
}

function actionBody(choice: NightChoice, hint: string): string[] {
  const small = choice.answers[3];
  return [
    small ? `你選的天亮前小事：「${small}」。就做這一件，做完就停。` : "天亮前先做一件小事，做完就停。",
    hint,
    toneClosing(choice.answers),
  ];
}

export function buildBaziReading(choice: NightChoice, bazi: BaziResult): NightReading {
  const door = NIGHT_DOORS[0];
  const dm = bazi.dayMaster;
  const pillars = bazi.pillars.map((p) => p.ganZhi).join("・");
  const elementEntries = (Object.entries(bazi.elements) as [string, { pct: number }][])
    .sort((a, b) => b[1].pct - a[1].pct);
  const strongest = elementEntries[0];
  const weakest = elementEntries[elementEntries.length - 1];
  const nowYear = new Date().getFullYear();
  const currentDaYun = bazi.daYun.find((d) => nowYear >= d.startYear && nowYear <= d.endYear);
  const annual = bazi.annualTransit;
  const citation = bazi.citations[0];

  const worryShape: Record<NightWorry, string[]> = {
    love: bazi.spousePalaceInsight
      ? [`夫妻宮看日支${bazi.spousePalaceInsight.branch}，原型「${bazi.spousePalaceInsight.archetype}」：${bazi.spousePalaceInsight.harmonyKey}`]
      : ["感情在八字裡看日支夫妻宮與財官星，今晚先看你怎麼安放自己，再談他。"],
    work: [`格局「${dm.patternName}」，工作節奏跟著格局走：順著用神${dm.xiYong.join("、")}的方向使力，比較不耗。`],
    money: bazi.wealthMonetization
      ? [`財星以${bazi.wealthMonetization.primaryTenGod}為主，「${bazi.wealthMonetization.modeTitle}」：${bazi.wealthMonetization.coreLeverage}。要避開的是${bazi.wealthMonetization.pitfall}。`]
      : ["金錢在八字裡看財星與食傷，今晚先守住現金流，再談放大。"],
    body: [`五行最旺${strongest[0]}、最弱${weakest[0]}，身心先補弱的那一邊：作息與飲食比意志力重要。`],
  };

  return {
    doorName: door.name,
    hostName: door.host,
    sourceLabel: "八字四柱・子平法（真太陽時校正）",
    verdictTitle: `${dm.gan}${dm.element}日主，今晚先守後攻。`,
    verdict: [
      ...echoLines(choice),
      `你的日主是${dm.gan}${dm.element}，${dm.strengthLabel}，格局「${dm.patternName}」。五行裡${strongest[0]}最旺、${weakest[0]}最弱——今晚睡不著，多半是旺的那邊還在燒，弱的那邊沒被照顧到。`,
      `喜用${dm.xiYong.join("、")}，忌${dm.jiShen.join("、")}。${annual ? `今年${annual.ganZhi}年，${annual.summary}` : "流年節奏以大運為主軸慢慢看。"}`,
      toneClosing(choice.answers),
    ],
    evidence: [
      { label: "四柱", value: pillars },
      { label: "日主", value: `${dm.gan}${dm.element}・${dm.strengthLabel}・${dm.patternName}` },
      { label: "五行", value: elementEntries.map(([k, v]) => `${k}${Math.round(v.pct)}%`).join(" ") },
      { label: "喜用／忌神", value: `${dm.xiYong.join("、")}／${dm.jiShen.join("、")}` },
      ...(currentDaYun
        ? [{ label: "目前大運", value: `${currentDaYun.ganZhi}（${currentDaYun.startYear}–${currentDaYun.endYear}）` }]
        : []),
      ...(citation ? [{ label: "典籍出處", value: `《${citation.book}》${citation.topic}` }] : []),
    ],
    chapters: chaptersFrom(choice, {
      base: [
        `四柱${pillars}，日主${dm.gan}${dm.element}${dm.strengthLabel}。`,
        `五行${elementEntries.map(([k, v]) => `${k}${Math.round(v.pct)}%`).join("、")}，${strongest[0]}旺${weakest[0]}弱，是你今晚的底色。`,
      ],
      shape: worryShape[choice.worry],
      timing: [
        currentDaYun
          ? `目前走${currentDaYun.ganZhi}大運（${currentDaYun.startYear}–${currentDaYun.endYear}），${currentDaYun.summary}`
          : "大運交接期，節奏先求穩。",
        annual ? `今年${annual.ganZhi}：${annual.opportunities}` : "流年細節在完整報告裡逐月展開。",
      ],
      relation: [
        `喜用${dm.xiYong.join("、")}的人事物靠近一點，忌${dm.jiShen.join("、")}的場合今晚先避開。`,
        "他怎麼想，盤面不替他說話；盤面只說你站在什麼位置看他。",
      ],
      action: actionBody(choice, `補${weakest[0]}的小事最有效：${weakest[0] === "水" ? "喝水、洗澡、早點關燈" : weakest[0] === "木" ? "走動、伸展、看看綠色" : weakest[0] === "火" ? "曬曬光、吃點熱的" : weakest[0] === "土" ? "吃一頓正餐、把桌面整理好" : "把清單寫下來、一件一件劃掉"}。`),
    }),
    receiptLines: [
      { label: "今晚煩惱", value: WORRY_LABEL[choice.worry] },
      { label: "走的門", value: `${door.name}（${door.system}）` },
      { label: "日主", value: `${dm.gan}${dm.element}・${dm.patternName}` },
      { label: "免費判語", value: "已交付" },
    ],
  };
}

export function buildZiweiReading(choice: NightChoice, ziwei: ZiWeiResult): NightReading {
  const door = NIGHT_DOORS[1];
  const ming = ziwei.palaces.find((p) => p.name.includes("命宮")) ?? ziwei.palaces[0];
  const mingStars = ming.majorStars.map((s) => s.name).join("、") || "無主星，借對宮";
  const worryPalaceName: Record<NightWorry, string> = {
    love: "夫妻",
    work: "官祿",
    money: "財帛",
    body: "疾厄",
  };
  const worryPalace = ziwei.palaces.find((p) => p.name.includes(worryPalaceName[choice.worry]));
  const worryStars = worryPalace?.majorStars.map((s) => s.name).join("、") || "無主星，借對宮看";
  const huaJi = ziwei.siHuaSummary.find((s) => s.mutagen === "忌");
  const huaLu = ziwei.siHuaSummary.find((s) => s.mutagen === "祿");
  const citation = ziwei.doushuGujiCitations?.[0];

  return {
    doorName: door.name,
    hostName: door.host,
    sourceLabel: "紫微斗數・中州派四化（生年四化）",
    verdictTitle: `命宮${mingStars}，今晚先到下一站。`,
    verdict: [
      ...echoLines(choice),
      `你的命宮在${ming.earthlyBranch}，主星${mingStars}，${ziwei.fiveElementsClass}，命主${ziwei.soulMaster}、身主${ziwei.bodyMaster}。`,
      `${worryPalaceName[choice.worry]}宮主星${worryStars}——今晚這件${WORRY_LABEL[choice.worry]}煩惱，形狀就長這樣。${huaJi ? `生年化忌在${huaJi.palace}的${huaJi.star}，那是容易鑽牛角尖的地方，今晚先繞開。` : ""}`,
      toneClosing(choice.answers),
    ],
    evidence: [
      { label: "命宮", value: `${ming.earthlyBranch}・${mingStars}` },
      { label: "五行局", value: ziwei.fiveElementsClass },
      { label: "命主／身主", value: `${ziwei.soulMaster}／${ziwei.bodyMaster}` },
      { label: `${worryPalaceName[choice.worry]}宮`, value: worryStars },
      ...(huaLu ? [{ label: "生年化祿", value: `${huaLu.star}入${huaLu.palace}` }] : []),
      ...(huaJi ? [{ label: "生年化忌", value: `${huaJi.star}入${huaJi.palace}` }] : []),
      { label: "今年流年宮", value: `${ziwei.targetYearInfo.year}・${ziwei.targetYearInfo.yearlyPalace}` },
      ...(citation ? [{ label: "典籍出處", value: `《${citation.sourceBook}》${citation.title}` }] : []),
    ],
    chapters: chaptersFrom(choice, {
      base: [
        `命宮${ming.earthlyBranch}，主星${mingStars}，${ziwei.fiveElementsClass}。`,
        `身宮在${ziwei.shenPalaceName}，後半段的人生重心慢慢往那裡移。`,
      ],
      shape: [
        `${worryPalaceName[choice.worry]}宮主星${worryStars}${worryPalace?.isEmptyPalace ? "（空宮借對宮）" : ""}。`,
        huaJi ? `化忌${huaJi.star}入${huaJi.palace}，這件事容易在那裡打結。` : "四化分布在完整報告裡逐宮展開。",
      ],
      timing: [
        `今年流年走${ziwei.targetYearInfo.yearlyPalace}，大限在${ziwei.targetYearInfo.decadalPalace}。`,
        "時機先看流年宮位，再看四化飛到哪裡，完整報告逐年對照。",
      ],
      relation: [
        huaLu ? `化祿${huaLu.star}入${huaLu.palace}，那裡是你的資源與貴人位，靠近一點。` : "貴人位看化祿落宮，完整報告標給你。",
        "他怎麼想，盤面不替他說話；盤面只說你在這段關係裡站在哪一宮。",
      ],
      action: actionBody(choice, "把今晚的煩惱寫成一站的站名，寫完就下車休息，明天再上車。"),
    }),
    receiptLines: [
      { label: "今晚煩惱", value: WORRY_LABEL[choice.worry] },
      { label: "走的門", value: `${door.name}（${door.system}）` },
      { label: "命宮主星", value: mingStars },
      { label: "免費判語", value: "已交付" },
    ],
  };
}

export function buildNatalReading(choice: NightChoice, natal: NatalChartResult): NightReading {
  const door = NIGHT_DOORS[2];
  const worryPlanet: Record<NightWorry, string[]> = {
    love: ["金星", "月亮"],
    work: ["火星", "土星"],
    money: ["木星", "金星"],
    body: ["月亮", "太陽"],
  };
  const planets = worryPlanet[choice.worry]
    .map((name) => natal.planets.find((p) => p.name === name))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const tightest = [...natal.aspects].sort((a, b) => a.orb - b.orb)[0];

  return {
    doorName: door.name,
    hostName: door.host,
    sourceLabel: "西洋占星・本命盤（天文實算星曆）",
    verdictTitle: `太陽${natal.sunSign}、月亮${natal.moonSign}，今晚先澆水。`,
    verdict: [
      ...echoLines(choice),
      `你的太陽在${natal.sunSign}、月亮在${natal.moonSign}、上升${natal.ascendantSign}。${natal.bigThreeSummary}`,
      planets.length
        ? `看${WORRY_LABEL[choice.worry]}，先看${planets.map((p) => `${p.name}在${p.sign}第${p.house}宮`).join("、")}——今晚的卡點，多半在那裡。`
        : "",
      toneClosing(choice.answers),
    ].filter(Boolean),
    evidence: [
      { label: "太陽／月亮／上升", value: `${natal.sunSign}／${natal.moonSign}／${natal.ascendantSign}` },
      { label: "天頂", value: natal.midheavenSign },
      ...planets.map((p) => ({ label: p.name, value: `${p.sign}・第${p.house}宮` })),
      ...(tightest
        ? [{ label: "最緊密相位", value: `${tightest.planetA}${tightest.type}${tightest.planetB}` }]
        : []),
    ],
    chapters: chaptersFrom(choice, {
      base: [natal.bigThreeSummary, natal.dominantElementNote],
      shape: planets.map((p) => `${p.name}在${p.sign}第${p.house}宮：${p.plainMeaning}`),
      timing: [
        "本命盤看的是底色與節奏，行運時機在完整報告裡逐月對照。",
        tightest ? `最緊密的相位是${tightest.planetA}${tightest.type}${tightest.planetB}，這股張力今晚先承認它在。` : "",
      ].filter(Boolean),
      relation: [
        "他怎麼想，星盤不替他說話；星盤只說你在關係裡的需要長什麼樣子。",
        planets[0] ? `${planets[0].name}在${planets[0].sign}，你需要的是被這樣對待，先說給自己聽。` : "",
      ].filter(Boolean),
      action: actionBody(choice, "上屋頂或陽台站三分鐘，看一眼天。星星不催你，你也先不催自己。"),
    }),
    receiptLines: [
      { label: "今晚煩惱", value: WORRY_LABEL[choice.worry] },
      { label: "走的門", value: `${door.name}（${door.system}）` },
      { label: "太陽／月亮", value: `${natal.sunSign}／${natal.moonSign}` },
      { label: "免費判語", value: "已交付" },
    ],
  };
}
