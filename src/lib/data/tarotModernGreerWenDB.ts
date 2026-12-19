/**
 * 當代分析式塔羅專庫：Mary K. Greer《Tarot for Your Self／21 Ways》× Benebell Wen《Holistic Tarot》
 * -----------------------------------------------------------------------------
 * 補足現代塔羅實戰的四大核心缺口：
 * 1) 逆位非宿命解讀視角（內化、延遲、過度、阻礙轉向）
 * 2) 16 張宮廷牌現代職場與團隊原型
 * 3) 元素尊貴度（Elemental Dignities）相鄰強化／削弱法則
 * 4) 靈魂牌與流年牌（Year Card）現代實踐
 */

export interface TarotModernPracticeCanon {
  id: string;
  sourceBook: "Mary K. Greer《為自己占卜塔羅》" | "Benebell Wen《全方位塔羅》";
  category: "逆位非宿命解讀" | "宮廷牌現代職場" | "元素尊貴診斷" | "流年與靈魂牌";
  title: string;
  matchTokens: string[];
  analyticFramework: string;
  modernDecisionCue: string;
  actionPrompt: string;
}

export const TAROT_MODERN_GREER_WEN_20_DB: TarotModernPracticeCanon[] = [
  {
    id: "tgw-01",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "逆位非宿命解讀",
    title: "逆位視角一・能量內化與私下發酵",
    matchTokens: ["逆位", "隱士", "女祭司", "聖杯", "內省"],
    analyticFramework: "Greer 提出逆位常代表該牌能量轉向內在運作，當事人正在心裡消化、醞釀，尚未準備好對外公開表態。",
    modernDecisionCue: "此刻先別急著對外宣布或催促對方給答案，靜待內部想法沉澱成熟，出手反而更有說服力。",
    actionPrompt: "給自己 48 小時安靜整理底稿，先把內在真正顧慮寫成條列清單。",
  },
  {
    id: "tgw-02",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "逆位非宿命解讀",
    title: "逆位視角二・節奏延遲與前置未備",
    matchTokens: ["逆位", "戰車", "權杖", "延遲", "騎士"],
    analyticFramework: "逆位常訊號為『方向對了、但條件或時機差臨門一腳』，提示先補齊前置作業再全速啟動。",
    modernDecisionCue: "卡關點多半落在資源排程、審批流程或關鍵資訊缺口，補齊後即可恢復正向推進。",
    actionPrompt: "列出阻礙上線的三個最小瓶頸，今天先解決最容易排雷的那一項。",
  },
  {
    id: "tgw-03",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "逆位非宿命解讀",
    title: "逆位視角三・過度用力與物極必反",
    matchTokens: ["逆位", "皇帝", "力量", "寶劍", "星幣"],
    analyticFramework: "當正位特質被過度放大（例如過於控制、過度迎合或過度工作），逆位會以疲憊或反作用力提醒收手校準。",
    modernDecisionCue: "把力道從 120% 調回 80%，保留彈性與緩衝，整體效率與關係品質反而明顯回升。",
    actionPrompt: "盤點本週最讓你緊繃的一件事，刻意刪掉其中兩項非必要的完美主義細節。",
  },
  {
    id: "tgw-04",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "逆位非宿命解讀",
    title: "逆位視角四・打破舊劇本與覺醒釋放",
    matchTokens: ["逆位", "高塔", "惡魔", "死神", "吊人"],
    analyticFramework: "出現在高壓或束縛牌（如惡魔、寶劍九、高塔）時，逆位往往意味著開始鬆綁、看穿迷思並重奪主導權。",
    modernDecisionCue: "這是脫離內耗循環與不健康承諾的轉折訊號，順勢切斷舊慣性就能迎來明顯輕鬆感。",
    actionPrompt: "寫下一項你決定不再勉強配合的舊規則，並在今天落實一次溫和而堅定的拒絕。",
  },
  {
    id: "tgw-05",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "宮廷牌現代職場",
    title: "權杖宮廷（侍者／騎士／皇后／國王）・創業推進與願景領袖",
    matchTokens: ["權杖侍者", "權杖騎士", "權杖皇后", "權杖國王", "權杖"],
    analyticFramework: "權杖宮廷代表市場開拓者與熱情驅動者：侍者探路試點、騎士快速攻城、皇后自帶舞台魅力、國王統籌戰略願景。",
    modernDecisionCue: "這局考驗的是提案魄力、品牌氣場與執行速度，切忌在反覆猶豫中錯失先發優勢。",
    actionPrompt: "直接推出最小可行版本（MVP）到市場測試回饋，用真實行動取代紙上推演。",
  },
  {
    id: "tgw-06",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "宮廷牌現代職場",
    title: "聖杯宮廷（侍者／騎士／皇后／國王）・共情設計與人際定錨",
    matchTokens: ["聖杯侍者", "聖杯騎士", "聖杯皇后", "聖杯國王", "聖杯"],
    analyticFramework: "聖杯宮廷對應品牌體驗、心理洞察與情緒穩定度：侍者敏銳感性、騎士浪漫提案、皇后深度共情、國王溫和掌局。",
    modernDecisionCue: "處理此議題須先顧及關係溫度與信任感，用真誠理解軟化立場，勝過強硬說理。",
    actionPrompt: "與關鍵夥伴對談前先確認對方最在乎的感受，先同理再談條件與數字。",
  },
  {
    id: "tgw-07",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "宮廷牌現代職場",
    title: "寶劍宮廷（侍者／騎士／皇后／國王）・策略分析與法務邊界",
    matchTokens: ["寶劍侍者", "寶劍騎士", "寶劍皇后", "寶劍國王", "寶劍"],
    analyticFramework: "寶劍宮廷擅長數據研判、銳利提問與客觀決策：侍者蒐集情報、騎士直切痛點、皇后界線分明、國王冷靜定規則。",
    modernDecisionCue: "現在最需要的是抽離情緒、用事實證據與清楚條款做判斷，避免因人情模糊標準。",
    actionPrompt: "把目前選項列出量化評分表與最壞情境，按邏輯數據拍板並以書面確認。",
  },
  {
    id: "tgw-08",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "宮廷牌現代職場",
    title: "星幣宮廷（侍者／騎士／皇后／國王）・營運落地與資產複利",
    matchTokens: ["星幣侍者", "星幣騎士", "星幣皇后", "星幣國王", "星幣", "錢幣"],
    analyticFramework: "星幣宮廷掌管工藝品質、預算控管與長期基業：侍者踏實學徒、騎士穩步交付、皇后豐盛持家、國王長線投資。",
    modernDecisionCue: "這件事需要的是耐心耕耘、成本精算與穩定交付，切忌被短線雜訊打亂節奏。",
    actionPrompt: "盤點現有預算、工時與現金回款節點，優先把能長期複利的流程標準化。",
  },
  {
    id: "tgw-09",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "火風相生（權杖 × 寶劍）・想法與行動高速共振",
    matchTokens: ["權杖", "寶劍", "火", "風"],
    analyticFramework: "Benebell Wen 沿用現代分析尊貴法則：火與風彼此助燃，代表策略清晰且執行力高漲，推進速度極快。",
    modernDecisionCue: "適合產品發表、公開演說、商業談判與快速突破僵局，同時留意團隊是否需要情感緩衝。",
    actionPrompt: "趁勢鎖定核心里程碑快速交付，結束後安排一次團隊回顧穩固默契。",
  },
  {
    id: "tgw-10",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "水土相生（聖杯 × 星幣）・口碑信任轉化為穩定收益",
    matchTokens: ["聖杯", "星幣", "水", "土"],
    analyticFramework: "水與土相互滋養，代表情感認同、品牌溫度與現實資源能順利結合，成果紮實且持久。",
    modernDecisionCue: "極利於長期合作、客戶留存、家庭財務規劃與實體作品深耕，穩中帶旺。",
    actionPrompt: "深化與核心老客戶或親密夥伴的長期協議，把好口碑沉澱成可持續資產。",
  },
  {
    id: "tgw-11",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "火水相激（權杖 × 聖杯）・衝勁與顧慮的內部拉扯",
    matchTokens: ["權杖", "聖杯", "火", "水"],
    analyticFramework: "火想往前衝、水想顧全感受；兩元素相鄰時能量容易互相抵銷，呈現『想做又怕傷感情』的蒸氣感。",
    modernDecisionCue: "先分開處理『目標進度』與『情緒溝通』，把兩件事拆成前後兩步，阻力便會大幅下降。",
    actionPrompt: "先花十分鐘坦誠安撫彼此感受，再共同確認接下來兩週的具體行動清單。",
  },
  {
    id: "tgw-12",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "風土相制（寶劍 × 星幣）・理想藍圖與現實預算的校準",
    matchTokens: ["寶劍", "星幣", "風", "土"],
    analyticFramework: "風追求變革效率、土講究安全與成本；相鄰時常出現『企劃很完美、落地成本過高』的摩擦。",
    modernDecisionCue: "把抽象策略翻譯成具體預算與工期表，用分階段驗收同時滿足創新與風控需求。",
    actionPrompt: "為你的提案補上一頁精簡成本與回本試算，讓保守派也能放心點頭。",
  },
  {
    id: "tgw-13",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "大阿爾克那高密度警訊・超越日常的關鍵轉折局",
    matchTokens: ["愚者", "魔術師", "命運之輪", "世界", "審判", "太陽", "星星"],
    analyticFramework: "當牌陣中超過半數為大阿爾克那，代表此事牽動深層價值觀與長期人生軌道，影響遠超單一事件表象。",
    modernDecisionCue: "切忌只看短期得失做草率決定，請拉高到三年以上的人生定位來評估這一步。",
    actionPrompt: "問自己：『三年後的我，會感謝現在做出哪一種選擇？』並據此設定底線。",
  },
  {
    id: "tgw-14",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "全小阿爾克那牌陣・主動權完全握在日常執行手裡",
    matchTokens: ["王牌", "二", "三", "四", "五", "六", "七", "八", "九", "十"],
    analyticFramework: "若整局皆為小阿爾克那，象徵局勢尚未定型，結果高度取決於當事人接下來幾週的具體選擇與執行紀律。",
    modernDecisionCue: "這是賦權訊號：調整溝通方式、排程或預算配置，就能直接改寫短期走勢。",
    actionPrompt: "挑出牌陣裡最關鍵的一個日常習慣，從明天開始連續執行七天觀察回饋。",
  },
  {
    id: "tgw-15",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "流年與靈魂牌",
    title: "個人流年牌（Year Card）・每年一次的主題校準",
    matchTokens: ["流年", "年度", "命運之輪", "太陽", "節制"],
    analyticFramework: "將出生月日與當年西元年相加化約為 1–22，對應的大阿爾克那揭示該年度的核心學習功課與幸運槓桿。",
    modernDecisionCue: "把年度目標對齊流年牌節奏：行動年主攻拓展、沉澱年主攻打底，順勢省力倍增。",
    actionPrompt: "以本年度核心主題詞當作季度復盤標題，檢查行事曆是否真的把時間花在刀口上。",
  },
  {
    id: "tgw-16",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "流年與靈魂牌",
    title: "一號到十號數字節奏・看懂事件走到生命週期哪一段",
    matchTokens: ["王牌", "五", "八", "十", "週期"],
    analyticFramework: "王牌起勢、二三協調擴展、四求穩、五遇考驗、六復衡、七校驗、八精進、九收成、十圓滿交棒。",
    modernDecisionCue: "看清自己處於哪個數字階段，能避免在『五號陣痛期』誤判失敗，或在『十號收尾期』過度戀棧。",
    actionPrompt: "標記目前專案落在 1–10 的哪一格，採取符合該階段的進退策略。",
  },
  {
    id: "tgw-17",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "流年與靈魂牌",
    title: "雙牌對話法・從兩張牌的視線與動作讀出互動真相",
    matchTokens: ["戀人", "正義", "教皇", "皇后", "皇帝"],
    analyticFramework: "觀察相鄰牌面人物朝向、手勢與眼神是否相望或背離，能立即讀出雙方是同頻協作或各自盤算。",
    modernDecisionCue: "若牌面人物背對背，優先確認雙方是否對目標定義存在認知落差，避免各忙各的。",
    actionPrompt: "與關鍵對象進行一次 15 分鐘對齊會議，把彼此心中的成功標準寫在同一頁。",
  },
  {
    id: "tgw-18",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "逆位非宿命解讀",
    title: "重覆數字共振（多張同號牌）・事件的核心結構訊號",
    matchTokens: ["二", "三", "四", "七", "八", "騎士"],
    analyticFramework: "牌陣同時出現多張同數字牌（如多張三號代表合作成長、多張四號代表穩固停滯、多張七號代表策略評估），即是整局總綱。",
    modernDecisionCue: "先抓出重複出現的數字或宮廷階級，便能一針見血看懂事情真正卡住或起飛的主軸。",
    actionPrompt: "針對這組重複訊號擬定一項核心策略，其餘枝節問題將隨之迎刃而解。",
  },
  {
    id: "tgw-19",
    sourceBook: "Mary K. Greer《為自己占卜塔羅》",
    category: "流年與靈魂牌",
    title: "陰影牌（牌疊底牌）・潛意識未說出口的真實動機",
    matchTokens: ["月亮", "女祭司", "節制", "星星", "潛意識"],
    analyticFramework: "在現代心理塔羅實務中，底牌揭示牌面之下真正驅動提問者的深層渴望或恐懼。",
    modernDecisionCue: "當理性分析與內心直覺打架時，承認底層真實需求往往能讓糾結瞬間落地。",
    actionPrompt: "問自己：『如果完全不必在意旁人眼光，我最想怎麼處理這件事？』",
  },
  {
    id: "tgw-20",
    sourceBook: "Benebell Wen《全方位塔羅》",
    category: "元素尊貴診斷",
    title: "分析式三步收束・現象診斷 → 風險預警 → 72 小時行動",
    matchTokens: ["塔羅", "解盤", "行動", "決策"],
    analyticFramework: "Benebell Wen 強調現代塔羅的核心價值在於賦能：將象徵轉譯為可驗證的現況判斷與具體下一步。",
    modernDecisionCue: "每一次抽牌結束後，只鎖定一到兩件能在 72 小時內完成的具體動作，最能看見真實改變。",
    actionPrompt: "立刻把本局最觸動你的一句提醒排進行事曆，三天後回頭記錄實際結果。",
  },
];

export function findTarotModernInsights(
  cardNames: string[] = [],
  hasReversed = false,
  limit = 3
): TarotModernPracticeCanon[] {
  const tokens = [...cardNames, ...(hasReversed ? ["逆位"] : [])].filter(Boolean);
  const scored = TAROT_MODERN_GREER_WEN_20_DB.map((item, idx) => {
    let score = 0;
    for (const tk of item.matchTokens) {
      if (tokens.some((c) => c.includes(tk) || tk.includes(c))) {
        score += 3;
      }
    }
    if (hasReversed && item.category === "逆位非宿命解讀") {
      score += 2;
    }
    const seed = tokens.join("").length + idx * 13;
    return { item, score: score + ((seed % 7) * 0.01) };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
