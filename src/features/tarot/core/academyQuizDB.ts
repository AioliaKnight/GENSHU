import { TAROT_78_DECK, type TarotCardDef } from "./index";

export type AcademyQuizMode = "visual" | "meaning" | "scenario" | "element";

export interface AcademyScenarioQuestion {
  id: string;
  scenario: string;
  cardId: string;
  reversed: boolean;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MINOR_NUMEROLOGY_GUIDE: Array<{
  num: string;
  title: string;
  essence: string;
}> = [
  { num: "Ace", title: "種子與起點", essence: "純粹元素能量初次湧現，象徵新契機與靈感火花。" },
  { num: "II", title: "平衡與抉擇", essence: "二元互動、對等連結，或站在十字路口的權衡。" },
  { num: "III", title: "擴展與初成", essence: "能量向外生長，合作成形、初見成果或情緒外溢。" },
  { num: "IV", title: "穩固與停駐", essence: "建立秩序與安全邊界，也可能陷入安逸或停滯。" },
  { num: "V", title: "張力與考驗", essence: "打破舒適圈的摩擦、失落或競爭，逼出真正成長。" },
  { num: "VI", title: "調和與流動", essence: "歷經考驗後的修復、互惠、回憶或階段性勝利。" },
  { num: "VII", title: "覺察與策略", essence: "向內檢視動機、測試界線，需要智慧而非蠻力。" },
  { num: "VIII", title: "專注與推進", essence: "力量集中、技藝精進、快速流動或看見自設枷鎖。" },
  { num: "IX", title: "成熟與獨處", essence: "接近圓滿前的最後沉澱，收穫個人豐盛或直面焦慮。" },
  { num: "X", title: "圓滿與轉化", essence: "週期抵達極致——可能是豐收圓滿，也可能是卸下重擔的終點。" },
];

export const COURT_ROLES_GUIDE: Array<{
  rank: string;
  role: string;
  energy: string;
}> = [
  { rank: "侍者 Page", role: "學習者與訊息", energy: "好奇心、新消息、剛起步的探索態度。" },
  { rank: "騎士 Knight", role: "行動者與推進", energy: "全速投入、追求目標、帶著鮮明個性的移動力。" },
  { rank: "皇后 Queen", role: "滋養者與內在掌握", energy: "成熟包容、直覺感知、由內而外自然散發的影響力。" },
  { rank: "國王 King", role: "掌舵者與現實架構", energy: "高度自律、決策承擔、將元素落實為穩定秩序的能力。" },
];

export const ELEMENT_SYNERGY_GUIDE: Array<{
  pair: string;
  dynamic: string;
  readingTip: string;
}> = [
  {
    pair: "火（權杖）× 風（寶劍）",
    dynamic: "相互助燃・加速推進",
    readingTip: "點子與行動力兼具，適合衝刺與決策，但要留意過快忽略細節。",
  },
  {
    pair: "水（聖杯）× 土（錢幣）",
    dynamic: "彼此滋養・穩健落地",
    readingTip: "情感與現實能相互支持，適合經營長期關係、財務與生活節奏。",
  },
  {
    pair: "火（權杖）× 水（聖杯）",
    dynamic: "冷熱拉扯・情緒蒸騰",
    readingTip: "想行動卻被感受牽絆，或過度熱情嚇到對方；先安撫情緒再推進。",
  },
  {
    pair: "風（寶劍）× 土（錢幣）",
    dynamic: "理想與現實的校準",
    readingTip: "想法很多但落地較慢，建議把抽象計畫拆成今天就能做的一小步。",
  },
];

export const ACADEMY_SCENARIO_BANK: AcademyScenarioQuestion[] = [
  {
    id: "sc-1",
    scenario: "一位使用者詢問「該不該離職創業」，在『當下狀態』抽到《愚者》逆位。",
    cardId: "major-0",
    reversed: true,
    question: "這張逆位《愚者》最貼切的解讀方向是？",
    options: [
      "代表絕對不能創業，否則一定失敗",
      "提醒在跨出大步前，先檢視資金與風險評估是否過於倉促，或覺察內心對未知的過度恐懼",
      "表示對方已經在暗中幫你安排好新工作",
      "代表這件事與你無關，不需要做任何決定",
    ],
    correctIndex: 1,
    explanation:
      "逆位並非絕對凶兆。《愚者》逆位常呈現兩個極端：過於衝動缺乏安全網，或因害怕跌倒而遲遲不敢出發，關鍵是補齊基本規劃後再行動。",
  },
  {
    id: "sc-2",
    scenario: "在關係牌陣的『相處盲點』位置，抽到《寶劍三》正位。",
    cardId: "swords-3",
    reversed: false,
    question: "解牌時應如何溫柔且準確地傳達這張牌的訊息？",
    options: [
      "指出彼此之間存在未說開的誤解或舊傷，坦誠面對刺痛點正是修復的開始",
      "直接斷言兩人一定會分手，建議立刻斷聯",
      "解釋為財運大好，近期會有意外之財",
      "忽略這張牌，只挑其他好牌來講",
    ],
    correctIndex: 0,
    explanation:
      "《寶劍三》對應風元素的清醒真相與心碎感。出現在盲點位時，重點在於指出逃避溝通反而讓誤會加深，誠實說出感受才能止痛。",
  },
  {
    id: "sc-3",
    scenario: "詢問專案推進卡關的原因，抽到《吊人》正位。",
    cardId: "major-12",
    reversed: false,
    question: "《吊人》在這裡給予的核心策略建議是？",
    options: [
      "加倍投入工時硬拚，用蠻力突破僵局",
      "暫停慣性衝刺，主動換一個完全相反的視角重新審視條件與優先序",
      "立刻放棄整個專案，轉去做完全無關的事",
      "等待別人幫你承擔所有責任",
    ],
    correctIndex: 1,
    explanation:
      "《吊人》頭頂的光環象徵「在暫停中獲得頓悟」。卡關時越硬推越消耗，刻意慢下來轉換觀點，往往就能看見原本被忽略的切入點。",
  },
  {
    id: "sc-4",
    scenario: "詢問下半年財務累積方向，抽到《錢幣八》正位。",
    cardId: "pentacles-8",
    reversed: false,
    question: "這張牌最強調的成功關鍵是什麼？",
    options: [
      "靠短期高風險投機一夜致富",
      "深耕一項核心專業技能，透過穩定重複打磨與作品品質累積長期回報",
      "把所有存款拿去旅行享樂",
      "頻繁更換跑道尋找輕鬆的工作",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣八》描繪專注雕刻星幣的工匠，代表「匠人精神」與複利累積。財務成長來自專業深耕與紮實交付，而非投機取巧。",
  },
  {
    id: "sc-5",
    scenario: "在二選一牌陣中，選項 A 出現《聖杯六》正位，選項 B 出現《權杖三》正位。",
    cardId: "wands-3",
    reversed: false,
    question: "比較這兩條路徑的能量差異，最精準的詮釋是？",
    options: [
      "選項 A 偏向熟悉安心、與過往經驗或舊識連結；選項 B 偏向跨出舒適圈、開拓更遠的新版圖",
      "選項 A 代表財務虧損，選項 B 代表情感破裂",
      "兩張牌意思完全相同，沒有差別",
      "選項 A 必須立刻搬家，選項 B 必須辭職",
    ],
    correctIndex: 0,
    explanation:
      "《聖杯六》帶有懷舊、熟悉與溫暖照顧的氣息；《權杖三》則是站在高處遠望商船啟航，象徵視野擴張與長遠布局。沒有絕對好壞，端看此刻想要安穩還是突破。",
  },
  {
    id: "sc-6",
    scenario: "抽到《高塔》正位時，許多初學者會感到緊張不安。",
    cardId: "major-16",
    reversed: false,
    question: "以現代覺察塔羅觀點，如何健康地理解《高塔》？",
    options: [
      "它只代表不可避免的厄運與災難",
      "它象徵早已搖搖欲墜的舊結構被真相擊碎，雖然突如其來，卻能清出空間重建真正穩固的根基",
      "代表這副牌洗得不夠乾淨，需要重抽",
      "只跟建築或買房有關，與內在成長無關",
    ],
    correctIndex: 1,
    explanation:
      "《高塔》摧毀的是建立在錯誤假設或壓抑之上的高牆。越早主動檢視並放下不再真實的執念，轉折帶來的衝擊就會轉化為解放與重生。",
  },
  {
    id: "sc-7",
    scenario: "使用者問「我該如何改善最近內耗焦慮的狀態」，抽到《寶劍九》逆位。",
    cardId: "swords-9",
    reversed: true,
    question: "逆位《寶劍九》在此呈現出什麼轉機？",
    options: [
      "最沉重的過度思慮正開始鬆動，適合把腦中擔憂寫下來或向信任的人傾訴，讓陰影見光",
      "焦慮將會永遠持續且無法改善",
      "代表應該熬夜想得更仔細才能解決問題",
      "表示完全沒有任何壓力，可以忽略情緒",
    ],
    correctIndex: 0,
    explanation:
      "《寶劍九》正位是深夜困在腦內風暴；逆位往往象徵「天快亮了」，只要願意把抽象恐懼具象化（寫下或說出），心智負擔就能明顯減輕。",
  },
  {
    id: "sc-8",
    scenario: "在自我成長提問中抽到《力量》正位。",
    cardId: "major-8",
    reversed: false,
    question: "牌面上女子輕撫獅子的畫面，象徵哪一種內在力量？",
    options: [
      "強硬壓制情緒，絕不表現出脆弱",
      "以溫柔、耐心與穩定同理去接納並引導內在的慾望、憤怒或衝動",
      "完全依賴外在權威替自己做主",
      "用激烈爭辯贏過所有人",
    ],
    correctIndex: 1,
    explanation:
      "《力量》頭頂的無限符號與溫柔合上獅口的手勢，代表真正的強大不是暴力壓抑，而是與內在本能和平共處的柔韌定力。",
  },
];

export function getAcademyMasteryTitle(correct: number): {
  title: string;
  nextGoal: number;
} {
  if (correct >= 40) return { title: "玄樞塔羅大師", nextGoal: 40 };
  if (correct >= 20) return { title: "偉特解讀師", nextGoal: 40 };
  if (correct >= 8) return { title: "牌面覺察師", nextGoal: 20 };
  return { title: "見習觀星者", nextGoal: 8 };
}

export function buildDynamicCardQuestion(
  mode: Exclude<AcademyQuizMode, "scenario">,
  poolCards: TarotCardDef[],
  seed: number
): {
  target: TarotCardDef;
  options: TarotCardDef[];
  prompt: string;
  hint: string;
} {
  const len = poolCards.length;
  const idx = (seed * 17 + 5) % len;
  const target = poolCards[idx];
  const used = new Set([target.id]);
  const distractors: TarotCardDef[] = [];

  for (const step of [7, 13, 19, 23, 31, 37]) {
    const candidate = poolCards[(idx + step) % len];
    if (!used.has(candidate.id)) {
      used.add(candidate.id);
      distractors.push(candidate);
    }
    if (distractors.length === 3) break;
  }

  const options = [target, ...distractors].sort((a, b) =>
    a.id.localeCompare(b.id)
  );

  if (mode === "meaning") {
    return {
      target,
      options,
      prompt: `哪一張塔羅牌的核心關鍵字是「${target.uprightKeywords.slice(0, 3).join("、")}」？`,
      hint: target.uprightMeaning,
    };
  }

  if (mode === "element") {
    return {
      target,
      options,
      prompt: `下列哪一張牌屬於「${target.element}元素」且對應星象「${target.astro}」？`,
      hint: `所屬牌組：${target.suitLabel}（${target.roman}）· ${target.uprightKeywords.slice(0, 2).join("、")}`,
    };
  }

  return {
    target,
    options,
    prompt: "請從 1909 偉特牌面圖像辨識對應的塔羅牌：",
    hint: target.uprightMeaning,
  };
}

export function getCardById(cardId: string): TarotCardDef {
  return TAROT_78_DECK.find((c) => c.id === cardId) || TAROT_78_DECK[0];
}
