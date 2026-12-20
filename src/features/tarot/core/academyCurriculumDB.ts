/**
 * GENSHU | TAROT — Pure Client-Side Academy Curriculum, Visual Reversed Methods
 * & Interactive Esoteric Calculators (Zero DOM / Zero Server / Zero API Dependency)
 *
 * Synthesizes classical Rider-Waite-Smith pedagogy (A.E. Waite 1910, Rachel Pollack,
 * Mary K. Greer, Gail Fairfield, Benebell Wen, Golden Dawn Book T) and open-source
 * Tarot reference patterns (Tarotoo dataset, mdnm/kaabalah, Toth-Tarot-Handbook,
 * awesome-tarot-resources, wanderwildwood/tarot, Tarot-LP-BC-Calculator).
 */

export type ReversedMethodCategory = "inner" | "intensity" | "visual";

export type ReversedDiagramKind =
  | "repress"
  | "latent"
  | "scale"
  | "balance"
  | "timing"
  | "misuse"
  | "mirror"
  | "invert"
  | "preceding";

export interface ReversedShowcaseCard {
  cardId: string;
  label: string;
  uprightCue: string;
  reversedVisualCue: string;
}

export interface ReversedNineMethodItem {
  num: string;
  title: string;
  enTitle: string;
  tag: string;
  category: ReversedMethodCategory;
  diagram: ReversedDiagramKind;
  desc: string;
  uprightBaseline: string;
  reversedShift: string;
  visualCue: string;
  diagnosticQuestion: string;
  pitfall: string;
  example: string;
  primaryCardId: string;
  primaryCardLabel: string;
  /** Optional preceding card for Method 09 (前位法) */
  precedingCardId?: string;
  precedingCardLabel?: string;
  /** Optional interactive visual gallery for Method 08 (牌面演繹) */
  showcaseCards?: ReversedShowcaseCard[];
}

export const REVERSED_NINE_VISUAL_GUIDE: ReversedNineMethodItem[] = [
  {
    num: "01",
    title: "被壓抑或否認的情緒",
    enTitle: "Repressed or Denied Emotion",
    tag: "心理覺察",
    category: "inner",
    diagram: "repress",
    desc: "當事人心底其實已經感受到牌面訊號，卻因害怕痛楚、面子或失控而極力否認、壓入意識底層。",
    uprightBaseline: "願意正面迎向轉折、哀悼或內在召喚",
    reversedShift: "轉為內縮抗拒、假裝沒事或延後面對",
    visualCue:
      "《死神》正位白馬向前跨越倒下的舊秩序、遠方雙塔升起曙光；倒轉時曙光沉到底端、人影彷彿停滯在抗拒告別的瞬間。",
    diagnosticQuestion: "「在這件事裡，有沒有哪個已成事實的結束或感受，是我一直不想承認的？」",
    pitfall: "別直接解成「不會結束」；多半是結束已經發生，只是內心還沒鬆手。",
    example: "死神逆位：不願接受痛苦的結束；審判逆位：拒絕聽見內在的覺醒召喚。",
    primaryCardId: "major-13",
    primaryCardLabel: "XIII 死神",
  },
  {
    num: "02",
    title: "內在或隱性的潛能",
    enTitle: "Latent Inner Potential",
    tag: "轉正顯化",
    category: "inner",
    diagram: "latent",
    desc: "取自 Gail Fairfield《Choice-Centered Tarot》：能量並未消失，而是藏在內心深處尚未外顯，可透過有意識練習「轉正」顯化。",
    uprightBaseline: "外顯可見的浪漫、熱情與主動表達",
    reversedShift: "深藏心底、害羞保留，連本人也未必察覺的潛在特質",
    visualCue:
      "《聖杯騎士》正位手捧聖杯緩步向前獻意；逆位時聖杯與視線轉向內收，代表溫柔理想仍在心湖裡醞釀，只待安全時機展現。",
    diagnosticQuestion: "「這份特質是不是其實我擁有，只是還沒找到安全的方式表達出來？」",
    pitfall: "不要把隱性潛能誤判成「完全缺乏」或「虛情假意」，先確認提問者是否本性內斂。",
    example: "聖杯騎士逆位：外表理性克制，內心其實藏著極深的浪漫與理想主義。",
    primaryCardId: "cups-12",
    primaryCardLabel: "聖杯騎士",
  },
  {
    num: "03",
    title: "減弱或增強",
    enTitle: "Attenuated or Amplified",
    tag: "程度微調",
    category: "intensity",
    diagram: "scale",
    desc: "核心牌義與正位一致，但能量強度出現溫和的「打折減弱」或「聚焦增強」，通常尚未構成嚴重失衡。",
    uprightBaseline: "坦蕩明亮的全面喜悅、成功或強烈衝擊",
    reversedShift: "好牌依然向好但光芒略被薄雲遮蔽；挑戰牌則痛感或衝擊減輕",
    visualCue:
      "《太陽》正位炙陽高懸上方照亮孩童；逆位時太陽移至下方，光與暖意仍在，但需要撥開表層顧慮才能全然享受。",
    diagnosticQuestion: "「這份好運或壓力，目前是比想像中溫和，還是被某些小顧慮打了折扣？」",
    pitfall: "《太陽》《高塔》《寶劍三》逆位常屬能量強度微調，切忌把太陽逆位一口咬定為負面能量。",
    example: "太陽逆位：仍順利但喜悅感略打折；高塔逆位：驟變的破壞力與痛感減輕；寶劍三逆位：心痛逐漸緩和。",
    primaryCardId: "major-19",
    primaryCardLabel: "XIX 太陽",
  },
  {
    num: "04",
    title: "過度或不足",
    enTitle: "Excess or Deficiency",
    tag: "失衡警訊",
    category: "intensity",
    diagram: "balance",
    desc: "比「減弱或增強」更進一步——能量往「太多（溢滿失控）」或「太少（匱乏冷清）」兩端擺盪，已造成明顯困擾。",
    uprightBaseline: "剛剛好、彼此滋養的歡聚與分享節奏",
    reversedShift: "過度縱情消耗（樂極生悲），或社交疏離、難以融入群體",
    visualCue:
      "《聖杯三》正位三人舉杯同慶、腳下瓜果豐收；倒轉後三個舉起的聖杯朝下傾瀉，直觀提醒歡聚若失度會耗散心力，或熱鬧中反而感到孤單。",
    diagnosticQuestion: "「在這件事上，我是用力過猛、給得太多，還是退縮保留、投入太少？」",
    pitfall: "須搭配周圍牌判斷是偏向「過度」還是「不足」，不可只背單邊解釋。",
    example: "聖杯三逆位：過度應酬樂極生悲或團體排擠；皇帝逆位：過度控制專斷或缺乏擔當。",
    primaryCardId: "cups-3",
    primaryCardLabel: "聖杯三",
  },
  {
    num: "05",
    title: "時間點的差異",
    enTitle: "Shift in Timing & Phase",
    tag: "節奏演進",
    category: "intensity",
    diagram: "timing",
    desc: "正位多指事件正在發生且顯而易見；逆位則常提示「才剛萌芽」「即將收尾」或「進度延遲」，靜態小牌逆位更常意味著準備破局行動。",
    uprightBaseline: "處於受困停滯、觀望等待或獨自承壓的進行式",
    reversedShift: "束縛即將鬆動、開始走出等待，或成果稍晚到位",
    visualCue:
      "《寶劍八》正位蒙眼縛身困於八劍陣中；逆位時圍繞的長劍重心反轉，象徵不再被恐懼定住，正準備解開眼罩跨出第一步。",
    diagnosticQuestion: "「這段狀態是剛開始進入，還是已經走到尾聲、準備轉場了？」",
    pitfall: "遇到靜態等待牌（聖杯四、寶劍四、錢幣七、寶劍八）逆位時，往往是「解凍行動」的好消息而非更糟。",
    example: "聖杯九逆位：願望仍會實現但時間稍晚；權杖十逆位：即將卸下過重負擔；寶劍八逆位：即將掙脫自我設限。",
    primaryCardId: "swords-8",
    primaryCardLabel: "寶劍八",
  },
  {
    num: "06",
    title: "濫用或誤用",
    enTitle: "Misuse or Misdirection",
    tag: "特定牌卡",
    category: "inner",
    diagram: "misuse",
    desc: "擁有資源、天賦或職權，卻用錯方向、流於操弄或錯置對象；通常特別適用於具主動支配力的特定牌卡。",
    uprightBaseline: "專注整合四元素工具，將創意誠實化為現實",
    reversedShift: "聰明才智用錯地方、誇大話術或分散精力在錯誤目標",
    visualCue:
      "《魔術師》正位右手高舉權杖引天力、左手指向大地落實；逆位時引導方向顛倒，原本匯聚的才華轉為操弄、投機或光說不練。",
    diagnosticQuestion: "「我手上的能力、資源或影響力，此刻是不是用在了不恰當的位置？」",
    pitfall: "此法僅針對特定能量牌（魔術師、皇帝、力量、錢幣六），不必硬套在所有小牌上。",
    example: "魔術師逆位：才智誤用或畫大餅；皇帝／力量逆位：濫用職權；錢幣六逆位：盲目揮霍或帶著控制欲的施捨。",
    primaryCardId: "major-1",
    primaryCardLabel: "I 魔術師",
  },
  {
    num: "07",
    title: "相反義",
    enTitle: "Literal Opposite",
    tag: "謹慎少用",
    category: "visual",
    diagram: "mirror",
    desc: "直接在正位關鍵字前加上「不」字（例如勇敢變不勇敢、成功變不成功）；實務上屬於最簡化、也應最謹慎少用的手法。",
    uprightBaseline: "以柔克剛的沉穩自信與內在勇氣",
    reversedShift: "直接呈現相反面：自我懷疑、膽怯退縮或信心動搖",
    visualCue:
      "《力量》正位以雙手溫柔馴服雄獅、頭頂浮現無限符號；若僅取相反義，即呈現被內在焦慮反客為主、暫時失去篤定。",
    diagnosticQuestion: "「排除心理壓抑與時間延遲後，這張牌是否單純指出『當下缺乏此特質』？」",
    pitfall: "初學者最容易把所有逆位都當成相反義，導致解牌非黑即白、失去層次與建設性。",
    example: "力量逆位：缺乏自信、害怕衝突；權杖六逆位：暫時未獲掌聲或進展不如預期。",
    primaryCardId: "major-8",
    primaryCardLabel: "VIII 力量",
  },
  {
    num: "08",
    title: "牌面演繹",
    enTitle: "Pictorial Inversion Reading",
    tag: "圖像直覺",
    category: "visual",
    diagram: "invert",
    desc: "把 1909 偉特牌面當成一幅真實畫作，直接觀察畫面 180° 倒轉後，人物姿態、水流、雷電或物件重力發生了什麼物理變化。",
    uprightBaseline: "依據原始構圖的空間秩序與重力方向判讀",
    reversedShift: "倒轉後人物翻正、杯水傾瀉、錢幣滑落或雷電自底向上劈開",
    visualCue:
      "切換下方三張經典案例，親眼觀察 180° 旋轉後畫面說出的新故事——這是最能培養直覺解牌力的進階心法。",
    diagnosticQuestion: "「把這張牌真的倒過來看時，我的眼睛第一個被哪個顛倒的物件吸引？」",
    pitfall: "圖像直覺仍須回到問卜主題收束，避免天馬行空偏離問題脈絡。",
    example: "吊人逆位：反倒雙腳站正失去換位視角；高塔逆位：雷由下往上象徵內心震盪；錢幣四逆位：緊抓的錢幣終於鬆手滑落。",
    primaryCardId: "major-12",
    primaryCardLabel: "XII 吊人",
    showcaseCards: [
      {
        cardId: "major-12",
        label: "XII 吊人",
        uprightCue: "正位倒懸於樹枝上，主動暫停換角度看世界，頭頂發光。",
        reversedVisualCue:
          "180° 倒轉後人物竟變成「雙腳站正」，原本倒懸沉澱的換位智慧消失，變成白白拖延或急於掙脫。",
      },
      {
        cardId: "major-16",
        label: "XVI 高塔",
        uprightCue: "正位閃電由高空劈落皇冠，代表外在突如其來的劇烈衝擊。",
        reversedVisualCue:
          "180° 倒轉後閃電改從底部向上衝擊，皇冠朝下墜落——象徵變動其實源自內心壓抑已久的覺醒與重組。",
      },
      {
        cardId: "pentacles-4",
        label: "錢幣四",
        uprightCue: "正位雙手緊抱胸前錢幣、頭頂與腳下各壓一枚，守財不放。",
        reversedVisualCue:
          "180° 倒轉後頭頂與懷中的錢幣順著重力往下滑落，直觀呈現鬆開執念、破財外流或終於願意分享資源。",
      },
    ],
  },
  {
    num: "09",
    title: "前位法",
    enTitle: "Preceding Card Lesson",
    tag: "大牌脈絡",
    category: "visual",
    diagram: "preceding",
    desc: "大阿爾克那（0–XXI）具有嚴密的靈魂成長序列；當某張大牌呈現逆位，往往代表前一張牌的功課尚未修完，因此暫時卡關。",
    uprightBaseline: "順利承接上一階段歷練，邁入當下牌面的成熟展現",
    reversedShift: "能量回溯至前一張牌的未竟課題，先補完前置功課就能自然轉正",
    visualCue:
      "《太陽 XIX》逆位時，回看前一張《月亮 XVIII》：唯有先走出月亮裡的迷霧、恐懼與腦補幻象，太陽的明朗成功才會真正綻放。",
    diagnosticQuestion: "「在抵達這張牌的理想狀態前，我是不是跳過了上一張牌必經的修煉？」",
    pitfall: "前位法最適合大阿爾克那 22 張序列與小牌 Ace–10 進程，抽到宮廷牌時較不適用。",
    example: "太陽逆位 → 回修《月亮》放下恐懼；戰車逆位 → 回修《戀人》先釐清內在價值抉擇；世界逆位 → 回修《審判》完成自我和解。",
    primaryCardId: "major-19",
    primaryCardLabel: "XIX 太陽（逆位）",
    precedingCardId: "major-18",
    precedingCardLabel: "XVIII 月亮（前位課題）",
  },
];

/* =========================================================================
   Golden Dawn Elemental Dignity Triplet Calculator (Inspired by mdnm/kaabalah)
   ========================================================================= */

export type DignityElement = "火" | "水" | "風" | "土";

export interface DignityElementMeta {
  id: DignityElement;
  en: string;
  suitLabel: string;
  sampleCardId: string;
  sampleCardName: string;
  traits: string;
}

export const DIGNITY_ELEMENTS: DignityElementMeta[] = [
  {
    id: "火",
    en: "Fire",
    suitLabel: "權杖牌組",
    sampleCardId: "wands-1",
    sampleCardName: "權杖王牌",
    traits: "熱情、意志、行動企圖",
  },
  {
    id: "水",
    en: "Water",
    suitLabel: "聖杯牌組",
    sampleCardId: "cups-1",
    sampleCardName: "聖杯王牌",
    traits: "情感、直覺、連結滋養",
  },
  {
    id: "風",
    en: "Air",
    suitLabel: "寶劍牌組",
    sampleCardId: "swords-1",
    sampleCardName: "寶劍王牌",
    traits: "思辨、語言、邏輯界線",
  },
  {
    id: "土",
    en: "Earth",
    suitLabel: "錢幣牌組",
    sampleCardId: "pentacles-1",
    sampleCardName: "錢幣王牌",
    traits: "務實、資源、長期落地",
  },
];

type PairRelation = "same" | "friendly" | "neutral" | "hostile";

function getElementPairRelation(a: DignityElement, b: DignityElement): PairRelation {
  if (a === b) return "same";
  if (
    (a === "火" && b === "風") ||
    (a === "風" && b === "火") ||
    (a === "水" && b === "土") ||
    (a === "土" && b === "水")
  ) {
    return "friendly";
  }
  if (
    (a === "火" && b === "水") ||
    (a === "水" && b === "火") ||
    (a === "風" && b === "土") ||
    (a === "土" && b === "風")
  ) {
    return "hostile";
  }
  return "neutral";
}

function relationLabel(rel: PairRelation): string {
  switch (rel) {
    case "same":
      return "同源強化";
    case "friendly":
      return "友善相助";
    case "hostile":
      return "對立削弱";
    default:
      return "中性並存";
  }
}

export interface ElementalDignityReport {
  verdict: string;
  tier: "well-dignified" | "balanced" | "ill-dignified";
  leftRelation: string;
  rightRelation: string;
  summary: string;
  readingAdvice: string;
  sampleTripletIds: [string, string, string];
}

const ELEMENT_SAMPLE_CARDS: Record<DignityElement, [string, string, string]> = {
  火: ["wands-3", "wands-6", "wands-9"],
  水: ["cups-2", "cups-6", "cups-9"],
  風: ["swords-2", "swords-6", "swords-1"],
  土: ["pentacles-3", "pentacles-8", "pentacles-9"],
};

export interface ReadingPriorityTier {
  rank: string;
  weightLabel: string;
  title: string;
  desc: string;
  isCurrentFocus?: boolean;
}

/** 4-Tier Tarot Reading Priority Hierarchy (Prevents Over-Reliance on Elemental Dignity) */
export const READING_PRIORITY_HIERARCHY: ReadingPriorityTier[] = [
  {
    rank: "01",
    weightLabel: "首要核心",
    title: "提問語境 × 牌陣位置角色",
    desc: "永遠先對齊「當事人問的是什麼、時間範圍與這張牌落在哪個位置」（例如建議位、阻礙位、現況位）。",
  },
  {
    rank: "02",
    weightLabel: "主要判定",
    title: "1909 牌面圖像 × 原典牌義 × 人物視線",
    desc: "每張牌本身的象徵故事、人物面向與相鄰牌的互動，才是決定解讀方向的主角。",
  },
  {
    rank: "03",
    weightLabel: "進階層次",
    title: "大牌佔比 × 數字進程 × 逆位九式",
    desc: "用來判讀事件權重、目前走到哪個階段，以及逆位屬於內化、延遲還是前位課題。",
  },
  {
    rank: "04",
    weightLabel: "輔助校準（本區練習焦點）",
    title: "元素尊貴（左右鄰牌元素強弱）",
    desc: "僅用來微調「能量推進的順暢度、阻力感與節奏快慢」——絕不單憑元素相剋就推翻原牌義或直接下結論。",
    isCurrentFocus: true,
  },
];

export interface QuestionReframeExample {
  id: string;
  topic: string;
  beforeQuestion: string;
  whyWeak: string;
  afterQuestion: string;
  whyBetter: string;
  spreadId: "single" | "three_time" | "choice_two" | "love_bond";
  spreadLabel: string;
}

/** Question Reframing Coach (Inspired by Mary K. Greer & julianduque/tarot-arcana) */
export const QUESTION_REFRAME_EXAMPLES: QuestionReframeExample[] = [
  {
    id: "qr-love",
    topic: "感情互動",
    beforeQuestion: "他心裡到底愛不愛我？我們會不會在一起？",
    whyWeak: "把主導權交給對方與是非猜測，抽完容易焦慮卻不知道自己能做什麼。",
    afterQuestion: "未來三個月內，這段關係目前的核心狀態是什麼？我如何調整互動能讓彼此更真誠靠近？",
    whyBetter: "回到「我」為主詞、加入時間範圍，能同時看清關係現況與可執行的相處策略。",
    spreadId: "love_bond",
    spreadLabel: "關係十字陣",
  },
  {
    id: "qr-career",
    topic: "職涯轉折",
    beforeQuestion: "我今年會不會升官發財？",
    whyWeak: "屬於被動等結果的封閉提問，無法指出實際卡點與需要補強的能力。",
    afterQuestion: "接下來三個月，我在目前職涯推進的最大優勢與盲點各是什麼？該優先聚焦哪個行動？",
    whyBetter: "把焦點放在優勢、盲點與行動排序，讓牌面轉化為具體可執行的工作計畫。",
    spreadId: "three_time",
    spreadLabel: "三牌時間流",
  },
  {
    id: "qr-choice",
    topic: "二選一抉擇",
    beforeQuestion: "我該離職還是留下來？幫我選一個！",
    whyWeak: "把人生決定交給牌卡代勞，容易忽略每條路各自要承擔的代價與收穫。",
    afterQuestion: "若我選擇「留任深耕」與「主動轉職」，未來三到六個月各自會帶來什麼能量狀態與成長課題？",
    whyBetter: "並排比較兩條路徑的過程與收穫，把選擇權清楚交回自己手上。",
    spreadId: "choice_two",
    spreadLabel: "抉擇二選一",
  },
  {
    id: "qr-boundary",
    topic: "人際界線",
    beforeQuestion: "那個同事是不是在背後針對我？",
    whyWeak: "落入猜疑與窺探他人隱私，牌面易放大投射而無助於改善處境。",
    afterQuestion: "面對目前的職場互動張力，我該採取什麼樣的溝通態度與界線，最能保護自己並穩健推進工作？",
    whyBetter: "聚焦在自己能掌控的態度與界線策略，減少內耗並恢復專業主導感。",
    spreadId: "single",
    spreadLabel: "單牌定心占",
  },
  {
    id: "qr-clarity",
    topic: "自我覺察",
    beforeQuestion: "為什麼我最近諸事不順？",
    whyWeak: "帶著挫敗預設的情緒發問，容易只看到負面細節而漏看轉化契機。",
    afterQuestion: "這段低潮期正在提醒我放下什麼舊模式？此刻最能幫我重新找回節奏的關鍵態度是什麼？",
    whyBetter: "把無力感轉化為覺察與重整契機，最能發揮塔羅作為「安靜明鏡」的價值。",
    spreadId: "three_time",
    spreadLabel: "三牌時間流",
  },
];

export function evaluateElementalDignity(
  left: DignityElement,
  center: DignityElement,
  right: DignityElement
): ElementalDignityReport {
  const leftRel = getElementPairRelation(left, center);
  const rightRel = getElementPairRelation(right, center);

  const scoreOf = (r: PairRelation) =>
    r === "same" ? 2 : r === "friendly" ? 1 : r === "hostile" ? -2 : 0;
  const total = scoreOf(leftRel) + scoreOf(rightRel);

  const sampleTripletIds: [string, string, string] = [
    ELEMENT_SAMPLE_CARDS[left][0],
    ELEMENT_SAMPLE_CARDS[center][1],
    ELEMENT_SAMPLE_CARDS[right][2],
  ];

  if (leftRel === "hostile" && rightRel === "hostile") {
    return {
      verdict: "輔助觀察：左右雙側牽制・推進阻力偏高（Ill-Dignified）",
      tier: "ill-dignified",
      leftRelation: relationLabel(leftRel),
      rightRelation: relationLabel(rightRel),
      summary: `僅就元素交互來看，主牌「${center}」左右皆遇相剋元素（${left}／${right}），代表主牌能量在落地或表達時阻力較明顯，需要更多緩衝。`,
      readingAdvice: "這不代表原牌義失效或事情無解，而是輔助提醒你：先對齊提問與牌位主軸，再留意如何疏通兩側牌點出的現實或情緒摩擦。",
      sampleTripletIds,
    };
  }

  if (total >= 3) {
    return {
      verdict: "輔助觀察：左右雙重助燃・能量流暢度高（Well-Dignified）",
      tier: "well-dignified",
      leftRelation: relationLabel(leftRel),
      rightRelation: relationLabel(rightRel),
      summary: `僅就元素交互來看，主牌「${center}」同時獲得左側「${left}」與右側「${right}」的同源或相生支持，能量釋放順暢且節奏較快。`,
      readingAdvice: "回到主牌本身的牌義與牌位來看——若主牌是建設性課題，代表順水推舟；若主牌本身偏向張力或焦慮，元素過旺反而提醒須適度降溫。",
      sampleTripletIds,
    };
  }

  if (
    (leftRel === "hostile" && (rightRel === "same" || rightRel === "friendly")) ||
    (rightRel === "hostile" && (leftRel === "same" || leftRel === "friendly"))
  ) {
    const supporter = leftRel === "hostile" ? `右側「${right}」` : `左側「${left}」`;
    const challenger = leftRel === "hostile" ? `左側「${left}」` : `右側「${right}」`;
    return {
      verdict: "輔助觀察：一助一牽制・動態轉化中（Mixed Tension）",
      tier: "balanced",
      leftRelation: relationLabel(leftRel),
      rightRelation: relationLabel(rightRel),
      summary: `僅就元素交互來看，主牌「${center}」一面受${challenger}牽制、一面獲${supporter}支持，呈現「有考驗也有資源可借力」的平衡動態。`,
      readingAdvice: `仍須以三張牌各自的位置角色與畫面互動為主軸，順勢觀察如何善用${supporter}對應的牌面資源來調和阻力。`,
      sampleTripletIds,
    };
  }

  if (total < 0) {
    return {
      verdict: "輔助觀察：單側牽制・節奏宜放緩（Weakened）",
      tier: "ill-dignified",
      leftRelation: relationLabel(leftRel),
      rightRelation: relationLabel(rightRel),
      summary: `僅就元素交互來看，主牌「${center}」有一側遇相剋元素牽制、另一側中性並存，顯示能量推進會遇到局部摩擦而速度放慢。`,
      readingAdvice: "解牌主體依然看主牌原義與提問語境；元素層面只是補充提醒「放慢半拍、補足相剋側欠缺的緩衝條件」。",
      sampleTripletIds,
    };
  }

  if (total > 0) {
    return {
      verdict: "輔助觀察：順勢支持・節奏平穩展開（Supported）",
      tier: "well-dignified",
      leftRelation: relationLabel(leftRel),
      rightRelation: relationLabel(rightRel),
      summary: `僅就元素交互來看，主牌「${center}」獲得友善元素配合且無明顯對立，能量流動平順、較少外在干擾。`,
      readingAdvice: "元素環境相對友善，因此可安心把 80% 以上的解讀心力放在牌面圖像、牌位脈絡與實際行動建議上。",
      sampleTripletIds,
    };
  }

  return {
    verdict: "輔助觀察：中性並存・各自獨立運作（Neutral）",
    tier: "balanced",
    leftRelation: relationLabel(leftRel),
    rightRelation: relationLabel(rightRel),
    summary: `僅就元素交互來看，主牌「${center}」與左右元素（${left}／${right}）彼此既不刻意放大也不互相抵銷，屬於中性底色。`,
    readingAdvice: "此時完全不必硬湊元素規則，直接專注於牌陣位置、人物視線方向與三張牌串起的故事脈絡即可。",
    sampleTripletIds,
  };
}

/* =========================================================================
   1909 Rider-Waite-Smith Recurring Visual Symbol Motifs
   ========================================================================= */

export interface RwsSymbolMotif {
  id: string;
  title: string;
  enTitle: string;
  meaning: string;
  readingTip: string;
  cardIds: [string, string, string];
}

export const RWS_SYMBOL_MOTIFS: RwsSymbolMotif[] = [
  {
    id: "roses",
    title: "白玫瑰與紅玫瑰",
    enTitle: "White & Red Roses",
    meaning: "白玫瑰象徵純淨無執與靈性清明；紅玫瑰代表熱情、慾望與生命創造力。",
    readingTip: "牌面同時出現紅白花朵（如魔術師），代表意志與純心合一；單見白花（死神旗幟、愚者）則強調放下執念後的重生。",
    cardIds: ["major-0", "major-1", "major-13"],
  },
  {
    id: "pillars",
    title: "黑白雙柱與帷幔",
    enTitle: "Twin Pillars & Veil",
    meaning: "源自所羅門聖殿的 Boaz（陰）與 Jachin（陽）雙柱，象徵二元對立與跨越門檻的考驗。",
    readingTip: "女祭司與正義坐在雙柱之間，提醒答案不在極端，而在保持中道與洞察帷幔背後的真相。",
    cardIds: ["major-2", "major-5", "major-11"],
  },
  {
    id: "infinity",
    title: "無限符號（Lemniscate ∞）",
    enTitle: "Lemniscate Infinity",
    meaning: "橫置的 8 字象徵靈性與物質之間源源不絕的循環流動與內在平衡。",
    readingTip: "出現在魔術師、力量、世界與錢幣二上——提示只要節奏對了，能量就能生生不息而不必硬撐。",
    cardIds: ["major-1", "major-8", "pentacles-2"],
  },
  {
    id: "yellow-sky",
    title: "明黃天空與晨曦",
    enTitle: "Golden-Yellow Sky",
    meaning: "Pamela Colman Smith 用大面積明黃背景標記清明意識、樂觀動能與心智聚焦。",
    readingTip: "對比烏雲密布的寶劍牌，只要看到澄黃天色（愚者、魔術師、太陽、錢幣九），多半蘊含強大的正向支撐。",
    cardIds: ["major-0", "major-19", "pentacles-9"],
  },
  {
    id: "water-mountains",
    title: "流動水域與遠方群山",
    enTitle: "Water & Distant Peaks",
    meaning: "水域對應潛意識、情緒流動與直覺；遠山象徵目標、挑戰與靈魂登高。",
    readingTip: "留意水是平靜湖泊還是洶湧波濤（聖杯六、星星、寶劍六），往往直接透露當事人此刻的情緒底色。",
    cardIds: ["major-17", "major-14", "swords-6"],
  },
  {
    id: "animals",
    title: "白犬、雄獅與雙犬",
    enTitle: "Dog, Lion & Wolf",
    meaning: "動物常代表本能衝動、忠誠直覺或未被馴化的內在野性。",
    readingTip: "愚者腳邊的白犬是良善直覺的提醒；月亮中的狗與狼代表理性馴化與原始恐懼的拉鋸。",
    cardIds: ["major-0", "major-8", "major-18"],
  },
  {
    id: "blindfold",
    title: "蒙眼布與星月夜色",
    enTitle: "Blindfold & Night Sky",
    meaning: "遮住雙眼代表拒絕看清事實、陷入二元僵局，或必須暫時放下表象憑內心感受。",
    readingTip: "寶劍二與寶劍八的蒙眼都源於「自己不願看」，往往只要誠實面對一個關鍵事實，困局就能鬆開。",
    cardIds: ["swords-2", "swords-8", "major-18"],
  },
  {
    id: "wreath",
    title: "月桂花環與星冠",
    enTitle: "Laurel Wreath & Crown",
    meaning: "代表階段圓滿、榮耀肯定、靈魂整合與守護界線。",
    readingTip: "權杖六的桂冠是外在肯定，世界的花環則是內外圓滿的里程碑；兩者都在提醒慶祝已走過的路。",
    cardIds: ["wands-6", "major-21", "wands-1"],
  },
];

/* =========================================================================
   Tarot Birth Card & Personal Year Card Calculator
   (Mary K. Greer method & slaing77/Tarot-LP-BC-Calculator convention)
   ========================================================================= */

export interface TarotBirthProfile {
  birthDate: string;
  personalityNumber: number;
  personalityCardId: string;
  soulNumber: number;
  soulCardId: string;
  /** Third teacher card for special triad 19 -> 10 -> 1 */
  hiddenCardId?: string;
  yearTarget: number;
  yearNumber: number;
  yearCardId: string;
  formulaNote: string;
}

function sumDigits(n: number): number {
  return String(Math.abs(n))
    .split("")
    .reduce((acc, ch) => acc + (Number(ch) || 0), 0);
}

function reduceToMajor(n: number): number {
  let cur = n;
  while (cur > 22) {
    cur = sumDigits(cur);
  }
  return cur === 22 ? 0 : cur;
}

function reduceToSingleDigit(n: number): number {
  let cur = n;
  while (cur > 9) {
    cur = sumDigits(cur);
  }
  return cur;
}

export function calculateTarotBirthProfile(
  isoDate: string,
  targetYear: number
): TarotBirthProfile | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;

  // Mary K. Greer method: sum all digits of YYYY + MM + DD (or YYYY + MM + DD -> sum)
  const rawSum = year + month + day;
  const firstReduced = sumDigits(rawSum);
  const personalityNum = reduceToMajor(firstReduced);
  const soulNum =
    personalityNum === 0
      ? 4 // 22 -> 2+2 = 4 (Emperor) paired with Fool (0/22)
      : reduceToSingleDigit(personalityNum);

  const hiddenCardId =
    firstReduced === 19 || personalityNum === 19 ? "major-10" : undefined;

  // Personal Year Card: month + day + currentYear
  const yearRaw = targetYear + month + day;
  const yearNum = reduceToMajor(sumDigits(yearRaw));

  return {
    birthDate: isoDate,
    personalityNumber: personalityNum,
    personalityCardId: `major-${personalityNum}`,
    soulNumber: soulNum,
    soulCardId: `major-${soulNum}`,
    hiddenCardId,
    yearTarget: targetYear,
    yearNumber: yearNum,
    yearCardId: `major-${yearNum}`,
    formulaNote: `${year} + ${month} + ${day} = ${rawSum} → 數字總和 ${firstReduced}`,
  };
}

/* =========================================================================
   5-Step Reading Protocol, 4-Stage Learning Roadmap & Curated Resources
   ========================================================================= */

export interface ReadingProtocolStep {
  step: string;
  title: string;
  focus: string;
  tip: string;
}

export const FIVE_STEP_READING_PROTOCOL: ReadingProtocolStep[] = [
  {
    step: "01",
    title: "定錨提問與時間範圍",
    focus: "以「我」為主詞、明確 1–6 個月範圍",
    tip: "開牌前先靜心三個呼吸，確認每張牌位代表的具體角色，避免開牌後臨場改問。",
  },
  {
    step: "02",
    title: "全景掃描大牌與四元素比例",
    focus: "先看森林，再看樹木",
    tip: "大阿爾克那過半代表靈魂級轉折；缺水或缺土等元素空缺，往往就是當下最該補足的盲點。",
  },
  {
    step: "03",
    title: "觀察人物視線與圖像互動",
    focus: "1909 偉特構圖的真實對話",
    tip: "留意相鄰兩張牌的人物面向彼此還是背對、手中物品遞向何處，故事脈絡會自然浮現。",
  },
  {
    step: "04",
    title: "運用逆位九式與元素尊貴校準",
    focus: "不把逆位一概當壞牌",
    tip: "先判讀左右元素是相助還是削弱，再從逆位九式挑選最貼合語境的切入點（壓抑／延遲／演繹／前位）。",
  },
  {
    step: "05",
    title: "收斂為 1–2 項可執行行動並留下記錄",
    focus: "把啟發帶回真實生活",
    tip: "占卜的價值在於清明選擇而非宿命預言；存進塔羅日誌並在兩週後回頭驗證，進步最快。",
  },
];

export interface AcademyRoadmapStage {
  stage: string;
  duration: string;
  title: string;
  goal: string;
  tasks: string[];
  targetSection: "structure" | "spreads" | "practice" | "flashcards" | "quiz" | "achievements";
  actionLabel: string;
}

export const ACADEMY_LEARNING_ROADMAP: AcademyRoadmapStage[] = [
  {
    stage: "STAGE 01",
    duration: "第 1–7 天",
    title: "建立 78 張牌骨幹與視覺印象",
    goal: "先不用死背牌義，透過愚人之旅、四元素與圖像符號建立立體記憶。",
    tasks: [
      "瀏覽五大牌組與愚人之旅三階段",
      "每天抽「每日一牌」寫下一句當日觀察",
      "用記憶翻卡完成 22 張大阿爾克那第一輪",
    ],
    targetSection: "structure",
    actionLabel: "前往牌組結構",
  },
  {
    stage: "STAGE 02",
    duration: "第 8–21 天",
    title: "掌握逆位九式與三牌串連",
    goal: "擺脫「逆位＝不好」的刻板印象，能流暢讀出過去／現況／未來故事線。",
    tasks: [
      "逐一翻轉練習「逆位解讀九式」9 張實圖",
      "用黃金黎明元素尊貴試算器理解三牌強弱",
      "完成 10 題「三牌敘事」與「雙牌組合」測驗",
    ],
    targetSection: "practice",
    actionLabel: "演練逆位九式",
  },
  {
    stage: "STAGE 03",
    duration: "第 22–45 天",
    title: "間隔記憶固化與實戰復盤",
    goal: "把錯題自動回流至 Leitner 5 箱記憶法，建立自己的解牌直覺庫。",
    tasks: [
      "每日清零記憶翻卡到期牌組，將核心牌推上 Box 3+",
      "針對個案實戰、宮廷原型與象徵星象進階刷題",
      "在「日誌」持續標記應驗狀態與反思筆記",
    ],
    targetSection: "flashcards",
    actionLabel: "啟動記憶翻卡",
  },
  {
    stage: "STAGE 04",
    duration: "進階認證",
    title: "十脈融合與 7 維度段位檢定",
    goal: "串通卡巴拉生命之樹、黃道旬度與高難度倫理案例，達成大師精通指數。",
    tasks: [
      "挑戰 60 秒閃電快考與 10 題 7 維度段位模擬考",
      "追求「十全大圓滿」與 78 張全圖熟練熱度圖",
      "結合本命性格牌與星盤共振進行深度自我探索",
    ],
    targetSection: "quiz",
    actionLabel: "挑戰段位模擬考",
  },
];

export interface CuratedLearningResource {
  id: string;
  kind: "classic-book" | "open-source";
  title: string;
  authorOrRepo: string;
  tier: string;
  summary: string;
  takeaway: string;
  url?: string;
}

export const ACADEMY_CURATED_RESOURCES: CuratedLearningResource[] = [
  {
    id: "waite-1910",
    kind: "classic-book",
    title: "《塔羅圖像之鑰》The Pictorial Key to the Tarot (1910)",
    authorOrRepo: "Arthur Edward Waite",
    tier: "原典基石",
    summary: "偉特塔羅創始人親筆著作，完整定義 1909 Pamela Colman Smith 繪製的 78 張牌面原始象徵與正逆義。",
    takeaway: "本 APP 牌典與測驗庫的最高權威基準，回歸純粹偉特圖像與精神內涵。",
  },
  {
    id: "pollack-78",
    kind: "classic-book",
    title: "《塔羅七十八度的智慧》Seventy-Eight Degrees of Wisdom",
    authorOrRepo: "Rachel Pollack",
    tier: "心理必讀",
    summary: "現代心理塔羅聖經，深入剖析愚人之旅三階段、陰影原型與每張小牌背後的內在成長轉化。",
    takeaway: "適合從「算結果」昇華到「看見自我模式」的必讀橋樑書。",
  },
  {
    id: "greer-reversals",
    kind: "classic-book",
    title: "《塔羅逆位全書》The Complete Book of Tarot Reversals",
    authorOrRepo: "Mary K. Greer",
    tier: "逆位專著",
    summary: "系統歸納逆位的多維判讀法、性格牌／靈魂牌計算與 21 種圖像解牌練習，打破逆位恐懼。",
    takeaway: "與本學院「逆位九式」及本命性格牌試算器高度互補。",
  },
  {
    id: "fairfield-choice",
    kind: "classic-book",
    title: "《選擇為本的塔羅》Choice-Centered Tarot",
    authorOrRepo: "Gail Fairfield",
    tier: "賦權視角",
    summary: "提出「逆位即內在隱性潛能」的轉正思維，強調每一張牌都在幫助當事人拿回人生主導權。",
    takeaway: "學院逆位九式第 02 式「內在或隱性潛能」的核心思想來源。",
  },
  {
    id: "wen-holistic",
    kind: "classic-book",
    title: "《全方位塔羅》Holistic Tarot",
    authorOrRepo: "Benebell Wen",
    tier: "大師百科",
    summary: "現代最嚴謹的系統工具書，涵蓋黃金黎明元素尊貴、牌陣結構設計、諮詢倫理與復盤筆記法。",
    takeaway: "建立專業結構化讀牌與倫理界線的最佳進階參考。",
  },
  {
    id: "gh-tarotoo",
    kind: "open-source",
    title: "Tarotoo Rider-Waite-Smith 78-Card Dataset",
    authorOrRepo: "github.com/Tarotoo-com/tarotoo-tarot-dataset",
    tier: "開源資料集",
    summary: "結構化 78 張偉特塔羅 JSON/CSV 開放資料集，涵蓋正逆位屬性、四元素、行星與星座對應。",
    takeaway: "啟發學院盲牌、逆位辨析與跨牌對應的標準化結構設計。",
    url: "https://github.com/Tarotoo-com/tarotoo-tarot-dataset",
  },
  {
    id: "gh-kaabalah",
    kind: "open-source",
    title: "Kaabalah — Esoteric & Elemental Dignity Toolkit",
    authorOrRepo: "github.com/mdnm/kaabalah",
    tier: "卡巴拉引擎",
    summary: "TypeScript 神秘學計算引擎，完整實作黃金黎明元素尊貴、黃道旬度（Decans）、生命之樹與希伯來數理。",
    takeaway: "啟發本學院「黃金黎明三牌元素尊貴試算器」與卡巴拉路徑檢定題型。",
    url: "https://github.com/mdnm/kaabalah",
  },
  {
    id: "gh-toth-handbook",
    kind: "open-source",
    title: "Interactive Tarot & Tree of Life Handbook",
    authorOrRepo: "github.com/ctrlaltjakub/Toth-Tarot-Handbook",
    tier: "互動圖鑑",
    summary: "現代 React/TS 互動塔羅百科範例，示範如何將牌面圖像、占星旬度與生命之樹做跨牌雙向跳轉。",
    takeaway: "啟發本學院「偉特圖像符號跨牌對照庫」一鍵直達牌典的學習動線。",
    url: "https://github.com/ctrlaltjakub/Toth-Tarot-Handbook",
  },
  {
    id: "gh-awesome-tarot",
    kind: "open-source",
    title: "Awesome Tarot Resources",
    authorOrRepo: "github.com/secondwindlimited/awesome-tarot-resources",
    tier: "開源索引",
    summary: "社群策展的塔羅開放資源總表，彙整公開牌庫、讀牌教學架構與開發者工具。",
    takeaway: "協助進階學習者探索更多跨系統開源塔羅文獻與資料標準。",
    url: "https://github.com/secondwindlimited/awesome-tarot-resources",
  },
  {
    id: "gh-wanderwildwood",
    kind: "open-source",
    title: "Wanderwildwood Open-Source RWS Tarot App",
    authorOrRepo: "github.com/wanderwildwood/tarot",
    tier: "離線實踐",
    summary: "GPL-3.0 開源 1909 偉特塔羅應用，實作離線每日一牌、正逆位配置與 JSON 占卜日誌匯出。",
    takeaway: "驗證 100% 本地優先隱私與純離線學習體驗的最佳實務。",
    url: "https://github.com/wanderwildwood/tarot",
  },
  {
    id: "gh-tarot-arcana",
    kind: "open-source",
    title: "Tarot Arcana — Context-Guarded RWS Reading App",
    authorOrRepo: "github.com/julianduque/tarot-arcana",
    tier: "語境守護",
    summary: "現代 Next.js 開源偉特塔羅應用，結合 1910 A.E. Waite 公版原典、牌陣脈絡與解讀邊界守護機制。",
    takeaway: "啟發學院「提問改寫教練」與「找碴避坑」測驗的語境優先與防過度斷言設計。",
    url: "https://github.com/julianduque/tarot-arcana",
  },
  {
    id: "gh-ootk-thoth",
    kind: "open-source",
    title: "Opening of the Key — Golden Dawn Dignity Engine",
    authorOrRepo: "github.com/hampshirecottage-ai/ootk-thoth-engine",
    tier: "尊貴演算法",
    summary: "專注黃金黎明體系元素尊貴、黃道旬度與 Liber 777 對應之開源計算引擎，完整拆解多牌交互權重。",
    takeaway: "協助釐清「元素尊貴屬輔助權重層、須置於牌位與牌面原義之後」的教學分層。",
    url: "https://github.com/hampshirecottage-ai/ootk-thoth-engine",
  },
  {
    id: "gh-king7d-tarot",
    kind: "open-source",
    title: "King7D Multi-Spread & Elemental Balance Engine",
    authorOrRepo: "github.com/King7D/Tarot",
    tier: "多維解盤",
    summary: "開源多牌陣解讀引擎，將單牌牌義、正逆方向、元素分布與數字進程分層拆解呈現。",
    takeaway: "啟發學院「四元素過旺 vs 缺失全景診斷表」與分層解牌檢核架構。",
    url: "https://github.com/King7D/Tarot",
  },
];


/* =========================================================================
   Extended Elemental Interaction Curriculum
   - 6 Golden Dawn Triplet Presets
   - Complete 10-Pair Dual-Element Matrix (4 Same + 2 Friendly + 2 Hostile + 2 Neutral)
   - Spread Elemental Excess vs. Deficit Diagnostic
   - 16 Court Cards Dual-Element Fusion Matrix (Rank Sub-Element x Suit Element)
   ========================================================================= */

export interface DignityPresetScenario {
  id: string;
  label: string;
  elements: [DignityElement, DignityElement, DignityElement];
  tagline: string;
}

export const DIGNITY_PRESET_SCENARIOS: DignityPresetScenario[] = [
  {
    id: "fire-water-fire",
    label: "雙火蒸乾水",
    elements: ["火", "水", "火"],
    tagline: "主牌情感被兩側急切行動力雙面夾擊",
  },
  {
    id: "water-earth-water",
    label: "水潤豐饒局",
    elements: ["水", "土", "水"],
    tagline: "真誠情感雙側滋養務實基礎，收成最穩",
  },
  {
    id: "air-earth-air",
    label: "思慮阻落地",
    elements: ["風", "土", "風"],
    tagline: "過度分析與擔憂反讓務實執行原地打轉",
  },
  {
    id: "fire-air-fire",
    label: "風火衝刺局",
    elements: ["火", "風", "火"],
    tagline: "靈感決策獲雙火助燃，推進極快須防過熱",
  },
  {
    id: "fire-water-earth",
    label: "情緒轉落地",
    elements: ["火", "水", "土"],
    tagline: "左側火水拉扯，借右側土元素漸歸踏實",
  },
  {
    id: "air-water-fire",
    label: "理智疏衝突",
    elements: ["風", "水", "火"],
    tagline: "右側水火衝撞，透過左側客觀溝通化解",
  },
];

export type ElementPairCategory = "same" | "friendly" | "hostile" | "neutral";

export interface ElementPairInteraction {
  id: string;
  pair: string;
  elements: [DignityElement, DignityElement];
  category: ElementPairCategory;
  categoryLabel: string;
  dynamic: string;
  lifeExpression: string;
  readingTip: string;
  sampleCards: [string, string];
}

export const ELEMENT_TEN_PAIRS_MATRIX: ElementPairInteraction[] = [
  {
    id: "fire-air",
    pair: "火（權杖）× 風（寶劍）",
    elements: ["火", "風"],
    category: "friendly",
    categoryLabel: "友善相助",
    dynamic: "風助火勢・點子立刻變行動",
    lifeExpression: "創意企劃遇上俐落決策，溝通說服力與執行速度同步倍增，最適合談判、提案與啟動新計畫。",
    readingTip: "趨勢明快且積極，但須提醒當事人保留檢核點，避免衝太快而忽略情感感受或現實預算。",
    sampleCards: ["wands-3", "swords-1"],
  },
  {
    id: "water-earth",
    pair: "水（聖杯）× 土（錢幣）",
    elements: ["水", "土"],
    category: "friendly",
    categoryLabel: "友善相助",
    dynamic: "水潤沃土・情感化為長久承諾",
    lifeExpression: "感情不再只停留在浪漫想像，而是落實成陪伴、共同生活與長期財務規劃；工作則因熱愛而深耕。",
    readingTip: "極佳的穩定成長組合，節奏偏慢卻最經得起時間考驗，鼓勵耐心澆灌而非急求速效。",
    sampleCards: ["cups-2", "pentacles-10"],
  },
  {
    id: "fire-water",
    pair: "火（權杖）× 水（聖杯）",
    elements: ["火", "水"],
    category: "hostile",
    categoryLabel: "對立張力",
    dynamic: "冷熱蒸騰・熱情與感受拉扯",
    lifeExpression: "一邊渴望立刻行動突破，一邊又放不下情緒顧慮或關係牽絆，容易忽冷忽熱或陷入內心焦灼。",
    readingTip: "先看哪個元素牌數多或位居主導；提醒當事人先安頓情緒再啟動行動，水火調和便能化為創造蒸汽。",
    sampleCards: ["wands-8", "cups-4"],
  },
  {
    id: "air-earth",
    pair: "風（寶劍）× 土（錢幣）",
    elements: ["風", "土"],
    category: "hostile",
    categoryLabel: "對立張力",
    dynamic: "理想現實・藍圖與進度摩擦",
    lifeExpression: "腦中方案反覆推演卻遲遲無法落地，或現實條件限制了自由想法，造成「想太多、動太慢」的卡頓。",
    readingTip: "把宏大策略拆成今天就能執行的最小步驟，以小步實測驗證想法，就能化解風土對立。",
    sampleCards: ["swords-2", "pentacles-7"],
  },
  {
    id: "fire-earth",
    pair: "火（權杖）× 土（錢幣）",
    elements: ["火", "土"],
    category: "neutral",
    categoryLabel: "中性轉化",
    dynamic: "烈火鍛土・熱情落地耐力考驗",
    lifeExpression: "開局充滿幹勁，但很快進入需要反覆打磨與長期耕耘的階段；火給方向、土給成果，兩者節奏不同。",
    readingTip: "鼓勵把一開始的三分鐘熱度轉為固定節律，既不因慢而放棄，也不因急而破壞既有根基。",
    sampleCards: ["wands-1", "pentacles-8"],
  },
  {
    id: "water-air",
    pair: "水（聖杯）× 風（寶劍）",
    elements: ["水", "風"],
    category: "neutral",
    categoryLabel: "中性轉化",
    dynamic: "水氣成雲・直覺與理智並行",
    lifeExpression: "同時具備細膩共情力與清晰表達力，但也容易在「心裡捨不得」與「理智早知道」之間反覆權衡。",
    readingTip: "最適合心理諮商、創作寫作與真誠對話；把內在感受轉成溫和清晰的語言說出來，就能打通局勢。",
    sampleCards: ["cups-6", "swords-6"],
  },
  {
    id: "fire-fire",
    pair: "火（權杖）× 火（權杖）",
    elements: ["火", "火"],
    category: "same",
    categoryLabel: "同源強化",
    dynamic: "全速燃燒・高昂企圖與過熱警訊",
    lifeExpression: "意志高度集中、行動力爆發，極具開創與競爭優勢；若過度堆疊則易焦躁冒進、精力透支或引發爭執。",
    readingTip: "善用這股推力攻克關鍵里程碑，同時主動安排降溫休息，別把所有燃料在第一週燒完。",
    sampleCards: ["wands-6", "wands-9"],
  },
  {
    id: "water-water",
    pair: "水（聖杯）× 水（聖杯）",
    elements: ["水", "水"],
    category: "same",
    categoryLabel: "同源強化",
    dynamic: "深水共鳴・濃厚情感與情緒溢流",
    lifeExpression: "感受力、同理心與直覺異常敏銳，關係互動充滿溫度；但過度放大時容易多愁善感、界線模糊或陷入幻想。",
    readingTip: "肯定這份真摯連結，同時補上一點「土」的現實界線或「風」的客觀事實，避免被情緒浪潮淹沒。",
    sampleCards: ["cups-3", "cups-9"],
  },
  {
    id: "air-air",
    pair: "風（寶劍）× 風（寶劍）",
    elements: ["風", "風"],
    category: "same",
    categoryLabel: "同源強化",
    dynamic: "思辨銳利・精準洞察與過度內耗",
    lifeExpression: "邏輯清晰、分析透徹、溝通直接，能快速看穿問題盲點；過旺時則易陷入焦慮失眠、過度批判或疏離冷漠。",
    readingTip: "把停在腦中的念頭寫成清單並選定唯一優先項，避免在十個假設裡反覆空轉。",
    sampleCards: ["swords-3", "swords-9"],
  },
  {
    id: "earth-earth",
    pair: "土（錢幣）× 土（錢幣）",
    elements: ["土", "土"],
    category: "same",
    categoryLabel: "同源強化",
    dynamic: "穩如磐石・扎實積累與慣性僵固",
    lifeExpression: "重視安全感、財務穩健與長期成果，一步一腳印最能累積實質財富；過旺時則可能墨守成規、過度保守抗拒改變。",
    readingTip: "肯定目前已建立的可靠基礎，適時引入一點「火」的新嘗試，讓穩健不至於演變成停滯。",
    sampleCards: ["pentacles-3", "pentacles-9"],
  },
];

export interface ElementalBalanceEntry {
  element: DignityElement;
  suitLabel: string;
  excessSign: string;
  deficitSign: string;
  rebalanceAction: string;
  anchorCardId: string;
}

export const ELEMENTAL_BALANCE_GUIDE: ElementalBalanceEntry[] = [
  {
    element: "火",
    suitLabel: "權杖（熱情行動）",
    excessSign: "急躁搶快、過度承諾、容易與人正面衝突或燃燒殆盡。",
    deficitSign: "缺乏動力、提不起勁、光想不動或把主導權拱手讓人。",
    rebalanceAction: "過旺時練習「延遲 24 小時再回覆」；缺失時為今天定一件 15 分鐘內可完成的小行動點火。",
    anchorCardId: "wands-1",
  },
  {
    element: "水",
    suitLabel: "聖杯（情感直覺）",
    excessSign: "過度敏感、情緒起伏大、逃避現實界線或過度迎合他人。",
    deficitSign: "過度理性抽離、忽略內心真正感受、關係顯得冷淡疏離。",
    rebalanceAction: "過旺時把感受轉寫成具體事實清單；缺失時暫停效率指標，誠實問自己「這件事讓我開心嗎」。",
    anchorCardId: "cups-1",
  },
  {
    element: "風",
    suitLabel: "寶劍（思辨溝通）",
    excessSign: "過度分析、焦慮失眠、言語犀利傷人或陷入紙上談兵。",
    deficitSign: "逃避關鍵對話、界線不清、不願面對明顯事實或缺乏規劃。",
    rebalanceAction: "過旺時透過散步或手作回到身體感知；缺失時把現況優缺點寫在一張紙上，主動開口說清楚。",
    anchorCardId: "swords-1",
  },
  {
    element: "土",
    suitLabel: "錢幣（務實資源）",
    excessSign: "過度執著安全感、物質焦慮、死守舊習慣而不願冒必要風險。",
    deficitSign: "計畫漂浮不落地、忽略預算與體力負荷、缺乏收尾耐性。",
    rebalanceAction: "過旺時刻意嘗試一件跳脫慣例的小體驗；缺失時先盤點時間、金錢與睡眠三個基本盤。",
    anchorCardId: "pentacles-1",
  },
];

export interface CourtElementCell {
  cardId: string;
  name: string;
  suitElement: DignityElement;
  rankElement: DignityElement;
  rankLabel: "侍者" | "騎士" | "皇后" | "國王";
  fusionLabel: string;
  trait: string;
}

/** Golden Dawn 16 Court Cards Dual-Element Fusion (Rank Sub-Element of Suit Element) */
export const COURT_ELEMENT_MATRIX: CourtElementCell[] = [
  // Wands (火)
  { cardId: "wands-11", name: "權杖侍者", suitElement: "火", rankElement: "土", rankLabel: "侍者", fusionLabel: "火中之土", trait: "好奇探索新點子，充滿熱忱的啟程學徒" },
  { cardId: "wands-12", name: "權杖騎士", suitElement: "火", rankElement: "火", rankLabel: "騎士", fusionLabel: "火中之火", trait: "說走就走的行動派，敢衝敢闖但須防急躁" },
  { cardId: "wands-13", name: "權杖皇后", suitElement: "火", rankElement: "水", rankLabel: "皇后", fusionLabel: "火中之水", trait: "自信溫暖具感染力，以真誠魅力凝聚人心" },
  { cardId: "wands-14", name: "權杖國王", suitElement: "火", rankElement: "風", rankLabel: "國王", fusionLabel: "火中之風", trait: "遠見卓識的開創領袖，兼具戰略與號召力" },
  // Cups (水)
  { cardId: "cups-11", name: "聖杯侍者", suitElement: "水", rankElement: "土", rankLabel: "侍者", fusionLabel: "水中之土", trait: "細膩敏感的傾聽者，帶來溫柔靈感與善意訊號" },
  { cardId: "cups-12", name: "聖杯騎士", suitElement: "水", rankElement: "火", rankLabel: "騎士", fusionLabel: "水中之火", trait: "懷抱理想的浪漫追夢者，以心意打動世界" },
  { cardId: "cups-13", name: "聖杯皇后", suitElement: "水", rankElement: "水", rankLabel: "皇后", fusionLabel: "水中之水", trait: "深邃共情與高敏直覺，溫柔包容的療癒核心" },
  { cardId: "cups-14", name: "聖杯國王", suitElement: "水", rankElement: "風", rankLabel: "國王", fusionLabel: "水中之風", trait: "情緒穩定且富同理心，在風浪中從容掌舵" },
  // Swords (風)
  { cardId: "swords-11", name: "寶劍侍者", suitElement: "風", rankElement: "土", rankLabel: "侍者", fusionLabel: "風中之土", trait: "機警求真的觀察者，擅長蒐集資訊與提問" },
  { cardId: "swords-12", name: "寶劍騎士", suitElement: "風", rankElement: "火", rankLabel: "騎士", fusionLabel: "風中之火", trait: "思維迅捷直言快語，快速切入核心但易衝撞" },
  { cardId: "swords-13", name: "寶劍皇后", suitElement: "風", rankElement: "水", rankLabel: "皇后", fusionLabel: "風中之水", trait: "歷經淬鍊的清明洞察，溫和而堅守清晰界線" },
  { cardId: "swords-14", name: "寶劍國王", suitElement: "風", rankElement: "風", rankLabel: "國王", fusionLabel: "風中之風", trait: "客觀公正的策略家，以純粹理性與原則定奪" },
  // Pentacles (土)
  { cardId: "pentacles-11", name: "錢幣侍者", suitElement: "土", rankElement: "土", rankLabel: "侍者", fusionLabel: "土中之土", trait: "專注踏實的研習者，一步步打磨專業基本功" },
  { cardId: "pentacles-12", name: "錢幣騎士", suitElement: "土", rankElement: "火", rankLabel: "騎士", fusionLabel: "土中之火", trait: "極具耐力的長期執行者，雖慢卻絕不半途而廢" },
  { cardId: "pentacles-13", name: "錢幣皇后", suitElement: "土", rankElement: "水", rankLabel: "皇后", fusionLabel: "土中之水", trait: "富足溫暖的照顧者，把生活與資源經營得井井有條" },
  { cardId: "pentacles-14", name: "錢幣國王", suitElement: "土", rankElement: "風", rankLabel: "國王", fusionLabel: "土中之風", trait: "穩健長遠的資產建築師，兼顧格局與務實回報" },
];
