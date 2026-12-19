/**
 * 《托特塔羅之書（The Book of Thoth · Aleister Crowley）》×
 * 《七十八度的智慧（78 Degrees of Wisdom · Rachel Pollack）》
 * 22 張大阿爾克那雙脈對照深度原典庫（0–21）
 *
 * 結合黃金黎明赫密斯占星對應與 Pollack 愚者之旅三層意識弧線：
 * - 第一弧（1–7）：外在世界與社會人格建構
 * - 第二弧（8–14）：內在探索與自我轉化
 * - 第三弧（15–21）：靈魂整合與超個人覺醒
 */

export interface ThothPollackMajorCanon {
  ruleId: string;
  majorIndex: number;
  waiteNameZh: string;
  thothTitle: string;
  hermeticAttribution: string;
  pollackArc: "起點・無限潛能" | "第一弧・外在世界" | "第二弧・內在探索" | "第三弧・靈魂整合";
  thothEssence: string;
  pollackWisdom: string;
  modernAction: string;
}

export const THOTH_POLLACK_22_MAJORS: readonly ThothPollackMajorCanon[] = [
  {
    ruleId: "TP-00",
    majorIndex: 0,
    waiteNameZh: "愚者",
    thothTitle: "The Fool（空無與原初氣息）",
    hermeticAttribution: "風元素 · 希伯來字母 Aleph",
    pollackArc: "起點・無限潛能",
    thothEssence: "超越既有框架的純粹創造衝動，代表一切尚未被經驗定型的活水與可能。",
    pollackWisdom: "愚者象徵在還沒拿齊全部保證前，依然保持敞開與好奇的純粹勇氣，與魯莽截然不同。",
    modernAction: "為當前議題騰出一段無預設立場的實驗空間，先邁出低成本的第一步。",
  },
  {
    ruleId: "TP-01",
    majorIndex: 1,
    waiteNameZh: "魔術師",
    thothTitle: "The Magus（赫密斯巧匠）",
    hermeticAttribution: "水星 · 希伯來字母 Beth",
    pollackArc: "第一弧・外在世界",
    thothEssence: "意志、語言與工具的高度合一，將抽象靈感精準落實為可運作的現實形式。",
    pollackWisdom: "你手上早已握齊火水風土四元素工具，此刻真正關鍵在於專注啟動，無須再等更多條件。",
    modernAction: "把模糊想法寫成具體步驟與時程，今天就把第一個原型交出來。",
  },
  {
    ruleId: "TP-02",
    majorIndex: 2,
    waiteNameZh: "女祭司",
    thothTitle: "The Priestess（月光織網者）",
    hermeticAttribution: "月亮 · 希伯來字母 Gimel",
    pollackArc: "第一弧・外在世界",
    thothEssence: "穿越理性表層的深層直覺與純淨覺察，在靜默中聽見真正的核心訊號。",
    pollackWisdom: "答案尚未完全浮出水面時，強行逼迫只會攪濁水底；靜觀其變就是最高智慧。",
    modernAction: "暫緩急躁表態，多觀察三天細節與內在感受，真相會自然顯形。",
  },
  {
    ruleId: "TP-03",
    majorIndex: 3,
    waiteNameZh: "皇后",
    thothTitle: "The Empress（金星豐饒之門）",
    hermeticAttribution: "金星 · 希伯來字母 Daleth",
    pollackArc: "第一弧・外在世界",
    thothEssence: "以愛、美感與滋養力孕育萬物，展現毫不費力的豐盛磁場與感官生命力。",
    pollackWisdom: "真正的成長始於把自己與環境照顧得豐沛舒適，遠勝過緊繃壓榨。",
    modernAction: "把重心放在品質感、美學體驗與長期培育，給好點子足夠的熟成時間。",
  },
  {
    ruleId: "TP-04",
    majorIndex: 4,
    waiteNameZh: "皇帝",
    thothTitle: "The Emperor（牡羊座秩序開創者）",
    hermeticAttribution: "牡羊座 · 希伯來字母 Tzaddi / Heh",
    pollackArc: "第一弧・外在世界",
    thothEssence: "以明確邊界、責任承擔與結構化治理，將混沌轉化為穩固可依靠的版圖。",
    pollackWisdom: "建立規則的初衷在於替重要目標撐起足夠的保護傘，讓藍圖得以穩妥實現。",
    modernAction: "訂下清楚的優先順序、預算上限與分工界線，用結構終結反覆內耗。",
  },
  {
    ruleId: "TP-05",
    majorIndex: 5,
    waiteNameZh: "教皇",
    thothTitle: "The Hierophant（金牛座傳承橋樑）",
    hermeticAttribution: "金牛座 · 希伯來字母 Vav",
    pollackArc: "第一弧・外在世界",
    thothEssence: "連結古老智慧與現代實踐的傳承樞紐，強調師承、制度與長期驗證的標準。",
    pollackWisdom: "在創新之前先吃透經典基本功，借重良師益友與成熟方法能省下大量冤枉路。",
    modernAction: "向領域內公認可靠的前輩或標準流程取經，把根基打穩再談變化。",
  },
  {
    ruleId: "TP-06",
    majorIndex: 6,
    waiteNameZh: "戀人",
    thothTitle: "The Lovers（雙子座鍊金結合）",
    hermeticAttribution: "雙子座 · 希伯來字母 Zain",
    pollackArc: "第一弧・外在世界",
    thothEssence: "對立雙方的深度整合與自由意志抉擇，唯有忠於核心價值才能成就真正結合。",
    pollackWisdom: "這張牌的核心不只是浪漫，更是你是否願意為真正認同的選擇承擔承諾。",
    modernAction: "釐清哪個選項最符合你的長期價值觀，果斷取捨而非兩頭猶豫。",
  },
  {
    ruleId: "TP-07",
    majorIndex: 7,
    waiteNameZh: "戰車",
    thothTitle: "The Chariot（巨蟹座聖杯護駕）",
    hermeticAttribution: "巨蟹座 · 希伯來字母 Cheth",
    pollackArc: "第一弧・外在世界",
    thothEssence: "以堅定意志駕馭相互拉扯的內在力量，在高速推進中依然護住核心初衷。",
    pollackWisdom: "勝利來自把矛盾情緒收束成同一方向，而非假裝自己沒有恐懼。",
    modernAction: "鎖定單一主目標全力衝刺兩週，暫時謝絕分散注意力的支線任務。",
  },
  {
    ruleId: "TP-08",
    majorIndex: 8,
    waiteNameZh: "力量",
    thothTitle: "Lust（獅子座神聖生命熱力）",
    hermeticAttribution: "獅子座 · 希伯來字母 Teth",
    pollackArc: "第二弧・內在探索",
    thothEssence: "托特名之為「熱望（Lust）」：不壓抑本能野性，而是以高度自信與熱情與之共舞。",
    pollackWisdom: "真正的強大是以溫柔接納馴服內在焦慮與衝動，讓本能變成創作燃料。",
    modernAction: "用穩定溫和的耐力面對棘手局面，以柔克剛比強硬對抗更有勝算。",
  },
  {
    ruleId: "TP-09",
    majorIndex: 9,
    waiteNameZh: "隱者",
    thothTitle: "The Hermit（處女座提燈獨行者）",
    hermeticAttribution: "處女座 · 希伯來字母 Yod",
    pollackArc: "第二弧・內在探索",
    thothEssence: "從外界喧囂退回內在燈火，透過深度獨處與精準思辨孕育下一階段的種子。",
    pollackWisdom: "暫時放慢腳步是為了聽清自己真正想走的路，遠離外界期待的雜訊，絕非自我孤立。",
    modernAction: "安排一段不被打擾的獨處覆盤時間，把雜訊關掉再做關鍵決定。",
  },
  {
    ruleId: "TP-10",
    majorIndex: 10,
    waiteNameZh: "命運之輪",
    thothTitle: "Fortune（木星命運轉輪）",
    hermeticAttribution: "木星 · 希伯來字母 Kaph",
    pollackArc: "第二弧・內在探索",
    thothEssence: "宇宙週期律動與機遇流轉，提醒人們在起伏邊緣守住輪軸中心之定力。",
    pollackWisdom: "外在環境正在換檔，順勢乘浪的人會收穫驚喜，死守舊慣性則會感到顛簸。",
    modernAction: "敏銳辨識眼前正在打開的新契機，保持彈性迅速微調策略。",
  },
  {
    ruleId: "TP-11",
    majorIndex: 11,
    waiteNameZh: "正義",
    thothTitle: "Adjustment（天秤座精微校準）",
    hermeticAttribution: "天秤座 · 希伯來字母 Lamed",
    pollackArc: "第二弧・內在探索",
    thothEssence: "托特名之為「校準（Adjustment）」：非僵化審判，而是每時每刻動態回歸精準平衡。",
    pollackWisdom: "誠實面對因果與事實，把情緒從決策天平上移開，答案便清澈無比。",
    modernAction: "核對合約、數據與責任比例，做出公平透明且經得起檢驗的處置。",
  },
  {
    ruleId: "TP-12",
    majorIndex: 12,
    waiteNameZh: "倒吊人",
    thothTitle: "The Hanged Man（水元素逆轉洞見）",
    hermeticAttribution: "水元素 · 希伯來字母 Mem",
    pollackArc: "第二弧・內在探索",
    thothEssence: "主動懸置慣性執著，透過徹底翻轉觀看角度來解開原本無解的死結。",
    pollackWisdom: "當用力推進無效時，刻意暫停並換位思考，往往能看見意想不到的捷徑。",
    modernAction: "暫停硬推 48 小時，試著從對方或三年後的視角重新審視這件事。",
  },
  {
    ruleId: "TP-13",
    majorIndex: 13,
    waiteNameZh: "死神",
    thothTitle: "Death（天蠍座蛻變更新）",
    hermeticAttribution: "天蠍座 · 希伯來字母 Nun",
    pollackArc: "第二弧・內在探索",
    thothEssence: "如水波蒸騰化羽的自然蛻變，徹底清理已失去生命力的舊形式以迎接新生。",
    pollackWisdom: "階段結束的真正意義在於騰出空間，讓更適合現階段的你得以自由生長。",
    modernAction: "果斷收尾一項長期消耗能量的舊習慣或無效合作，為新局清出跑道。",
  },
  {
    ruleId: "TP-14",
    majorIndex: 14,
    waiteNameZh: "節制",
    thothTitle: "Art（射手座鍊金融合之藝）",
    hermeticAttribution: "射手座 · 希伯來字母 Samekh",
    pollackArc: "第二弧・內在探索",
    thothEssence: "托特名之為「鍊金藝術（Art）」：將冰火對立元素反覆調和，提煉出高階新質。",
    pollackWisdom: "不必在兩個極端間二選一，真正的成熟是找到能讓雙方共存共榮的中道節奏。",
    modernAction: "採取循序漸進的混合方案，在衝刺與休養之間抓出可長期維持的黃金比例。",
  },
  {
    ruleId: "TP-15",
    majorIndex: 15,
    waiteNameZh: "惡魔",
    thothTitle: "The Devil（摩羯座原欲與執著覺察）",
    hermeticAttribution: "摩羯座 · 希伯來字母 Ayin",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "直視內心最赤裸的野心、恐懼與物質依戀，唯有看見鎖鏈是自己戴上的才能解開。",
    pollackWisdom: "承認自己的慾望與不安全感並不羞恥，覺察之後你便重新拿回主導權。",
    modernAction: "盤點此刻讓你感到受困的承諾或誘惑，劃清一條具體可執行的鬆綁界線。",
  },
  {
    ruleId: "TP-16",
    majorIndex: 16,
    waiteNameZh: "高塔",
    thothTitle: "The Tower（火星破執雷霆）",
    hermeticAttribution: "火星 · 希伯來字母 Peh",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "一道撕開虛假安全感的閃電，震碎早已過時卻捨不得拆掉的狹窄高牆。",
    pollackWisdom: "突發變動雖然震撼，卻往往把你從一個原本走不出去的死胡同直接解放出來。",
    modernAction: "別浪費力氣修補已過期的舊假設，快速止損並就地重建更穩固的新架構。",
  },
  {
    ruleId: "TP-17",
    majorIndex: 17,
    waiteNameZh: "星星",
    thothTitle: "The Star（水瓶座清澈願景之泉）",
    hermeticAttribution: "水瓶座 · 希伯來字母 Heh / Tzaddi",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "風暴過後的澄明療癒與高頻靈感，提醒你對長遠未來保持純淨信任。",
    pollackWisdom: "當你不再急著討好或焦慮，內在自然會流淌出既真實又能鼓舞他人的光芒。",
    modernAction: "安心投入你真心熱愛的長期願景，今天適合療癒節奏與創意發想。",
  },
  {
    ruleId: "TP-18",
    majorIndex: 18,
    waiteNameZh: "月亮",
    thothTitle: "The Moon（雙魚座潛意識幽徑）",
    hermeticAttribution: "雙魚座 · 希伯來字母 Qoph",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "穿越迷霧與幻象的深層考驗，必須分辨哪些是真實訊號、哪些是舊恐懼投射。",
    pollackWisdom: "看不清遠方時不必驚慌，只要看清腳下這一步並與真實事實核對就夠了。",
    modernAction: "暫緩根據猜測做重大決斷，多向當事人查證事實並留意夢境或直覺提示。",
  },
  {
    ruleId: "TP-19",
    majorIndex: 19,
    waiteNameZh: "太陽",
    thothTitle: "The Sun（太陽無礙喜悅與明晰）",
    hermeticAttribution: "太陽 · 希伯來字母 Resh",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "毫無保留的透明、活力與成熟赤子之心，陰影散盡而成果清晰可見。",
    pollackWisdom: "大方分享你的喜悅、專業與善意，正向能量的流動會為你吸引對等回報。",
    modernAction: "公開呈現成果、積極談判或展開合作，此刻你的明晰度就是最大勝算。",
  },
  {
    ruleId: "TP-20",
    majorIndex: 20,
    waiteNameZh: "審判",
    thothTitle: "The Aeon（新紀元召喚與覺醒）",
    hermeticAttribution: "火元素 · 希伯來字母 Shin",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "托特名之為「新紀元（The Aeon）」：呼應更宏大的生命召命，從過去經驗中蛻變出全新身份。",
    pollackWisdom: "原諒過去不夠成熟的自己，聽見內在更深一層的召喚並勇敢回應。",
    modernAction: "為這段長期歷程做一次完整復盤，正式啟動下一個更高維度的章節。",
  },
  {
    ruleId: "TP-21",
    majorIndex: 21,
    waiteNameZh: "世界",
    thothTitle: "The Universe（土星圓滿大成之環）",
    hermeticAttribution: "土星 · 希伯來字母 Tav",
    pollackArc: "第三弧・靈魂整合",
    thothEssence: "托特名之為「宇宙（The Universe）」：所有散落碎片拼合成完整圓環，象徵階段功德圓滿。",
    pollackWisdom: "盡情慶祝你一路走來的整合與完成，並帶著這份成熟從容迎接下一段旅程。",
    modernAction: "完成最後一哩收尾與交付，好好犒賞自己並為下個大週期定錨。",
  },
];

export function lookupThothPollackMajor(cardId: string | number): ThothPollackMajorCanon | null {
  if (typeof cardId === "number") {
    return THOTH_POLLACK_22_MAJORS.find((c) => c.majorIndex === cardId) ?? null;
  }
  const m = String(cardId).match(/major[-_]?(\d+)/i);
  if (m) {
    const idx = Number.parseInt(m[1], 10);
    return THOTH_POLLACK_22_MAJORS.find((c) => c.majorIndex === idx) ?? null;
  }
  return THOTH_POLLACK_22_MAJORS.find((c) => c.waiteNameZh === cardId) ?? null;
}
