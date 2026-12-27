export interface TarotEsotericMeta {
  kabbalahOrDecan: string;     // e.g. "希伯來字母 א Aleph · 王冠(Kether)→智慧(Chokmah)" or "火星落牡羊初旬（3/21–3/30）"
  goldenDawnTitle: string;     // e.g. "愚者・原初之靈" or "統治之主（Lord of Dominion）"
  reversalLens: "解脫翻轉" | "能量內化" | "時機延遲" | "過載失衡";
  reversalDecode: string;      // Specific psychological/hermetic reversal decoding (anti-fatalistic)
  remediationKey: string;      // Concrete way to integrate or turn the card upright
}

/**
 * 黃金黎明 22 大阿爾克那「卡巴拉生命之樹路徑」＋ 希伯來字母 ＋ 心理逆位四維解碼
 */
export const MAJOR_KABBALAH_DB: Record<number, TarotEsotericMeta> = {
  0: {
    kabbalahOrDecan: "希伯來字母 א (Aleph) · 路徑 11：王冠(Kether) → 智慧(Chokmah)",
    goldenDawnTitle: "以太原初之靈（Spirit of Æther）",
    reversalLens: "過載失衡",
    reversalDecode: "啟動契機仍在，當下只需補齊最基本的安全護欄、卸下過度猶豫即可穩步邁出第一步。",
    remediationKey: "設定可承受的最小試錯預算，先小步實測再全面投入。",
  },
  1: {
    kabbalahOrDecan: "希伯來字母 ב (Beth) · 路徑 12：王冠(Kether) → 理解(Binah)",
    goldenDawnTitle: "力量之魔術師（Magus of Power）",
    reversalLens: "能量內化",
    reversalDecode: "工具與天賦其實都在你手上，只是信心分散或尚未聚焦到單一目標。",
    remediationKey: "砍掉次要念頭，選出本週唯一優先專案並交付第一個原型。",
  },
  2: {
    kabbalahOrDecan: "希伯來字母 ג (Gimel) · 路徑 13：王冠(Kether) → 美(Tiphareth)",
    goldenDawnTitle: "銀星女祭司（Priestess of the Silver Star）",
    reversalLens: "能量內化",
    reversalDecode: "外在雜訊太吵讓你忽略了早已浮現的直覺訊號，或過度壓抑真實感受。",
    remediationKey: "遠離社群與他人意見 24 小時，把第一直覺的疑慮白紙黑字寫下來。",
  },
  3: {
    kabbalahOrDecan: "希伯來字母 ד (Daleth) · 路徑 14：智慧(Chokmah) → 理解(Binah)",
    goldenDawnTitle: "偉大者之女（Daughter of the Mighty Ones）",
    reversalLens: "能量內化",
    reversalDecode: "過度向外討愛或過度照顧他人，反而掏空了自身原創力與豐盛感。",
    remediationKey: "先把自己照顧好、補回睡眠與創作空間，豐盛磁場自然回流。",
  },
  4: {
    kabbalahOrDecan: "希伯來字母 ה (Heh) · 路徑 15：智慧(Chokmah) → 美(Tiphareth)",
    goldenDawnTitle: "晨曦之子（Son of the Morning）",
    reversalLens: "過載失衡",
    reversalDecode: "控制欲過強導致僵化，或反之主權界線模糊、過度迎合他人期待。",
    remediationKey: "用清晰規則取代情緒控管，明確說出你的底線與不可妥協條件。",
  },
  5: {
    kabbalahOrDecan: "希伯來字母 ו (Vav) · 路徑 16：智慧(Chokmah) → 慈悲(Chesed)",
    goldenDawnTitle: "永恆之術士（Magus of the Eternal）",
    reversalLens: "解脫翻轉",
    reversalDecode: "逆位常是覺醒解脫訊號！代表你不再盲從僵化體制或長輩劇本，開始走出獨立道路。",
    remediationKey: "保留真正有效的核心原則，勇敢汰換不合時宜的舊標準。",
  },
  6: {
    kabbalahOrDecan: "希伯來字母 ז (Zayin) · 路徑 17：理解(Binah) → 美(Tiphareth)",
    goldenDawnTitle: "神諭之子（Children of the Voice）",
    reversalLens: "時機延遲",
    reversalDecode: "關係或選項尚未達成價值觀對等，內心仍在兩邊拉扯尚未真正承諾。",
    remediationKey: "列出你最在乎的三條核心價值，只選能與之對齊的人或方案。",
  },
  7: {
    kabbalahOrDecan: "希伯來字母 ח (Cheth) · 路徑 18：理解(Binah) → 嚴厲(Geburah)",
    goldenDawnTitle: "水域力量之子（Child of the Powers of the Waters）",
    reversalLens: "過載失衡",
    reversalDecode: "衝得太快導致方向失準，或忘記當初踏上戰車真正想守護的初心。",
    remediationKey: "暫踩煞車重新校準北極星，把分散的馬力拉回同一條軌道。",
  },
  8: {
    kabbalahOrDecan: "希伯來字母 ט (Teth) · 路徑 19：慈悲(Chesed) → 嚴厲(Geburah)",
    goldenDawnTitle: "烈焰之劍之女（Daughter of the Flaming Sword）",
    reversalLens: "能量內化",
    reversalDecode: "短期疲憊引發自我懷疑，忘了自己其實擁有以柔克剛的強大定力。",
    remediationKey: "別用硬碰硬消耗自己，先恢復體力再以溫和堅定拿回主導權。",
  },
  9: {
    kabbalahOrDecan: "希伯來字母 י (Yod) · 路徑 20：慈悲(Chesed) → 美(Tiphareth)",
    goldenDawnTitle: "永恆先知（Prophet of the Eternal）",
    reversalLens: "解脫翻轉",
    reversalDecode: "閉關沉澱期即將結束，準備重返人群分享智慧；亦防過度孤立拒絕援助。",
    remediationKey: "主動與 1 位值得信賴的同行者交流，把獨處洞察轉化為行動。",
  },
  10: {
    kabbalahOrDecan: "希伯來字母 כ (Kaph) · 路徑 21：慈悲(Chesed) → 勝利(Netzach)",
    goldenDawnTitle: "生命之輪主宰（Lord of the Forces of Life）",
    reversalLens: "時機延遲",
    reversalDecode: "週期轉換遇到慣性阻力，或某個舊課題尚未收尾導致相似情境重演。",
    remediationKey: "找出反覆出現的舊習慣並改變其中一個反應動作，輪盤隨即重啟。",
  },
  11: {
    kabbalahOrDecan: "希伯來字母 ל (Lamed) · 路徑 22：嚴厲(Geburah) → 美(Tiphareth)",
    goldenDawnTitle: "真理之王之女（Daughter of the Lords of Truth）",
    reversalLens: "過載失衡",
    reversalDecode: "資訊不對稱或情緒偏頗影響了客觀判斷，合約與權責條款須重審。",
    remediationKey: "回到事實與白紙黑字數據，聽取反方視角後再拍板。",
  },
  12: {
    kabbalahOrDecan: "希伯來字母 מ (Mem) · 路徑 23：嚴厲(Geburah) → 榮耀(Hod)",
    goldenDawnTitle: "深水之靈（Spirit of the Mighty Waters）",
    reversalLens: "解脫翻轉",
    reversalDecode: "停滯觀望期結束！不再無謂自我犧牲或拖延，準備落地行動打破僵局。",
    remediationKey: "停止無止境觀望，為這件事訂出明確截止日與行動決斷。",
  },
  13: {
    kabbalahOrDecan: "希伯來字母 נ (Nun) · 路徑 24：美(Tiphareth) → 勝利(Netzach)",
    goldenDawnTitle: "偉大轉化之子（Child of the Great Transformers）",
    reversalLens: "時機延遲",
    reversalDecode: "明知該結束的舊階段卻因恐懼或沉沒成本緊抓不放，延緩了新生到來。",
    remediationKey: "主動斷捨離一項已耗盡價值的舊任務，為新局騰出空間。",
  },
  14: {
    kabbalahOrDecan: "希伯來字母 ס (Samekh) · 路徑 25：美(Tiphareth) → 基礎(Yesod)",
    goldenDawnTitle: "調和者之女（Daughter of the Reconcilers）",
    reversalLens: "過載失衡",
    reversalDecode: "急於求成或冷熱極端，破壞了原本最有利的長期複利節奏。",
    remediationKey: "放慢 20% 步調，重新調整作息、資金或團隊分工比例。",
  },
  15: {
    kabbalahOrDecan: "希伯來字母 ע (Ayin) · 路徑 26：美(Tiphareth) → 榮耀(Hod)",
    goldenDawnTitle: "物質之門主宰（Lord of the Gates of Matter）",
    reversalLens: "解脫翻轉",
    reversalDecode: "極佳的解脫吉訊！你正看清原本困住自己的執念、誘惑或不對等枷鎖並開始掙脫。",
    remediationKey: "趁清醒時刻立刻切斷不健康的消耗源或立下清晰紀律。",
  },
  16: {
    kabbalahOrDecan: "希伯來字母 פ (Peh) · 路徑 27：勝利(Netzach) → 榮耀(Hod)",
    goldenDawnTitle: "天軍之主（Lord of the Hosts of the Mighty）",
    reversalLens: "解脫翻轉",
    reversalDecode: "衝擊波最劇烈的階段已經熬過，或你正透過主動拆舊避開了被動崩塌。",
    remediationKey: "接受舊殼退場，立刻用更紮實的底層結構重建核心根基。",
  },
  17: {
    kabbalahOrDecan: "希伯來字母 צ (Tzaddi) · 路徑 28：勝利(Netzach) → 基礎(Yesod)",
    goldenDawnTitle: "蒼穹之女（Daughter of the Firmament）",
    reversalLens: "能量內化",
    reversalDecode: "短暫挫敗讓你看不見星光，但希望並未消失，只是需要重新拾起自我信任。",
    remediationKey: "回顧過去三次成功渡過低谷的經驗，重新鎖定一個長遠願景。",
  },
  18: {
    kabbalahOrDecan: "希伯來字母 ק (Qoph) · 路徑 29：勝利(Netzach) → 王國(Malkuth)",
    goldenDawnTitle: "潮汐統治者（Ruler of Flux and Reflux）",
    reversalLens: "解脫翻轉",
    reversalDecode: "正向轉折訊號！迷霧散去、焦慮降溫，隱藏的盲點與真相正逐漸變得清晰可控。",
    remediationKey: "把原本害怕的假設逐一查證，你會發現現實遠比想像更容易處理。",
  },
  19: {
    kabbalahOrDecan: "希伯來字母 ר (Resh) · 路徑 30：榮耀(Hod) → 基礎(Yesod)",
    goldenDawnTitle: "世界之火主宰（Lord of the Fire of the World）",
    reversalLens: "時機延遲",
    reversalDecode: "成果仍在路上但暫時被雲遮蔽，或過度追求完美掌聲而忘了享受過程。",
    remediationKey: "降低外界眼光干擾，專注把眼前關鍵交付做到位，陽光自然再現。",
  },
  20: {
    kabbalahOrDecan: "希伯來字母 ש (Shin) · 路徑 31：榮耀(Hod) → 王國(Malkuth)",
    goldenDawnTitle: "原初之火靈（Spirit of the Primal Fire）",
    reversalLens: "能量內化",
    reversalDecode: "內在召喚已經響起，但自我批判或逃避決定讓你停在十字路口前。",
    remediationKey: "停止反覆懊悔過去，寫下「我現在正式選擇的新方向」並開始執行。",
  },
  21: {
    kabbalahOrDecan: "希伯來字母 ת (Tav) · 路徑 32：基礎(Yesod) → 王國(Malkuth)",
    goldenDawnTitle: "時間之夜的偉大者（Great One of the Night of Time）",
    reversalLens: "時機延遲",
    reversalDecode: "距離圓滿只差最後一哩路或一塊關鍵拼圖，切忌在 90% 處提早放棄。",
    remediationKey: "盤點尚未收尾的最後細節，完整結案後再開啟下一段旅程。",
  },
};

/**
 * 黃金黎明 36 占星旬星（Decans，每組小牌 2–10 對應精準 10° 黃道區間與行星主宰）
 */
const DECAN_LOOKUP: Record<string, { decan: string; title: string }> = {
  // Wands (Fire: Aries / Leo / Sagittarius)
  "wands-2": { decan: "火星落牡羊初旬 (0°–10°)", title: "統治之主（Dominion）" },
  "wands-3": { decan: "太陽落牡羊中旬 (10°–20°)", title: "美德確立之主（Virtue）" },
  "wands-4": { decan: "金星落牡羊末旬 (20°–30°)", title: "圓滿完成之主（Completion）" },
  "wands-5": { decan: "土星落獅子初旬 (0°–10°)", title: "競爭搏鬥之主（Strife）" },
  "wands-6": { decan: "木星落獅子中旬 (10°–20°)", title: "凱旋勝利之主（Victory）" },
  "wands-7": { decan: "火星落獅子末旬 (20°–30°)", title: "勇氣堅守之主（Valour）" },
  "wands-8": { decan: "水星落射手初旬 (0°–10°)", title: "神速推進之主（Swiftness）" },
  "wands-9": { decan: "月亮落射手中旬 (10°–20°)", title: "堅韌力量之主（Great Strength）" },
  "wands-10": { decan: "土星落射手末旬 (20°–30°)", title: "重擔壓迫之主（Oppression）" },
  // Cups (Water: Cancer / Scorpio / Pisces)
  "cups-2": { decan: "金星落巨蟹初旬 (0°–10°)", title: "摯愛共鳴之主（Love）" },
  "cups-3": { decan: "水星落巨蟹中旬 (10°–20°)", title: "豐盛歡慶之主（Abundance）" },
  "cups-4": { decan: "月亮落巨蟹末旬 (20°–30°)", title: "奢逸倦怠之主（Blended Pleasure）" },
  "cups-5": { decan: "火星落天蠍初旬 (0°–10°)", title: "失落沉澱之主（Loss in Pleasure）" },
  "cups-6": { decan: "太陽落天蠍中旬 (10°–20°)", title: "純真喜悅之主（Pleasure）" },
  "cups-7": { decan: "金星落天蠍末旬 (20°–30°)", title: "幻象迷醉之主（Illusionary Success）" },
  "cups-8": { decan: "土星落雙魚初旬 (0°–10°)", title: "離棄追尋之主（Abandoned Success）" },
  "cups-9": { decan: "木星落雙魚中旬 (10°–20°)", title: "物質滿足之主（Material Happiness）" },
  "cups-10": { decan: "火星落雙魚末旬 (20°–30°)", title: "圓滿恆久之主（Perfected Success）" },
  // Swords (Air: Libra / Aquarius / Gemini)
  "swords-2": { decan: "月亮落天秤初旬 (0°–10°)", title: "休戰平靜之主（Peace Restored）" },
  "swords-3": { decan: "土星落天秤中旬 (10°–20°)", title: "清醒痛悟之主（Sorrow）" },
  "swords-4": { decan: "木星落天秤末旬 (20°–30°)", title: "戰後休養之主（Rest from Strife）" },
  "swords-5": { decan: "金星落水瓶初旬 (0°–10°)", title: "虛勝挫敗之主（Defeat）" },
  "swords-6": { decan: "水星落水瓶中旬 (10°–20°)", title: "理性渡越之主（Earned Success）" },
  "swords-7": { decan: "月亮落水瓶末旬 (20°–30°)", title: "奇謀策略之主（Unstable Effort）" },
  "swords-8": { decan: "木星落雙子初旬 (0°–10°)", title: "自我設限之主（Shortened Force）" },
  "swords-9": { decan: "火星落雙子中旬 (10°–20°)", title: "焦慮驚醒之主（Despair & Cruelty）" },
  "swords-10": { decan: "太陽落雙子末旬 (20°–30°)", title: "舊局終結之主（Ruin）" },
  // Pentacles (Earth: Capricorn / Taurus / Virgo)
  "pentacles-2": { decan: "木星落摩羯初旬 (0°–10°)", title: "動態平衡之主（Harmonious Change）" },
  "pentacles-3": { decan: "火星落摩羯中旬 (10°–20°)", title: "匠藝協作之主（Material Works）" },
  "pentacles-4": { decan: "太陽落摩羯末旬 (20°–30°)", title: "守成聚力之主（Earthly Power）" },
  "pentacles-5": { decan: "水星落金牛初旬 (0°–10°)", title: "匱乏考驗之主（Material Trouble）" },
  "pentacles-6": { decan: "月亮落金牛中旬 (10°–20°)", title: "資源互惠之主（Material Success）" },
  "pentacles-7": { decan: "土星落金牛末旬 (20°–30°)", title: "耐心評估之主（Success Unfulfilled）" },
  "pentacles-8": { decan: "太陽落處女初旬 (0°–10°)", title: "精益打磨之主（Prudence）" },
  "pentacles-9": { decan: "金星落處女中旬 (10°–20°)", title: "獨立豐收之主（Material Gain）" },
  "pentacles-10": { decan: "水星落處女末旬 (20°–30°)", title: "基業長青之主（Wealth）" },
};

const COURT_SUB_ELEMENT: Record<number, { sub: string; archetype: string }> = {
  11: { sub: "土象副能量（萌芽學徒）", archetype: "新鮮訊號、學習啟動與初探未知的好奇心（性別無關）" },
  12: { sub: "火象副能量（行動騎士）", archetype: "高速推進、任務衝刺與突破慣性的行動能量（性別無關）" },
  13: { sub: "水象副能量（內在掌控）", archetype: "成熟同理、由內而外的穩定滋養與品味魅力（性別無關）" },
  14: { sub: "風／火象副能量（外在統御）", archetype: "專業權威、全局決策與結構化落地的領導力（性別無關）" },
};

const POSITIVE_REVERSAL_MINOR_IDS = new Set([
  "swords-3",
  "swords-8",
  "swords-9",
  "swords-10",
  "wands-10",
  "pentacles-5",
  "cups-5",
]);

export function getTarotEsotericMeta(
  cardId: string,
  suit: "major" | "wands" | "cups" | "swords" | "pentacles",
  number: number,
  element: "火" | "水" | "風" | "土"
): TarotEsotericMeta {
  if (suit === "major" && MAJOR_KABBALAH_DB[number]) {
    return MAJOR_KABBALAH_DB[number];
  }

  if (number === 1) {
    return {
      kabbalahOrDecan: `生命之樹王冠(Kether) · 純粹${element}象原點`,
      goldenDawnTitle: `${element}元素根源（Root of the Powers）`,
      reversalLens: "時機延遲",
      reversalDecode: `這股純粹的${element}象新機遇已在蘊釀，只是臨門一腳條件尚未齊備或內在還在猶豫。`,
      remediationKey: "先清除眼前阻礙並做好準備，時機成熟立即搶佔先機。",
    };
  }

  if (number >= 11 && COURT_SUB_ELEMENT[number]) {
    const court = COURT_SUB_ELEMENT[number];
    return {
      kabbalahOrDecan: `${element}中之${court.sub}`,
      goldenDawnTitle: court.archetype,
      reversalLens: "能量內化",
      reversalDecode: "代表此角色特質目前過度內收或走向極端（可能指向你自己，也可能反映身邊關鍵人物）。",
      remediationKey: "刻意練習以成熟中庸的姿態與對方對話，不卑不亢即可破冰。",
    };
  }

  const dec = DECAN_LOOKUP[cardId];
  const isLiberation = POSITIVE_REVERSAL_MINOR_IDS.has(cardId);
  return {
    kabbalahOrDecan: dec ? `黃金黎明旬星：${dec.decan}` : `小阿爾克那 · ${element}元素第 ${number} 階`,
    goldenDawnTitle: dec ? dec.title : `${element}元素第 ${number} 階段能量`,
    reversalLens: isLiberation ? "解脫翻轉" : number % 2 === 0 ? "過載失衡" : "能量內化",
    reversalDecode: isLiberation
      ? "逆位反而是走出低谷與止痛解脫的正面訊號！壓力峰值已過，正逐步拿回清醒主導權。"
      : "代表此牌原本的日常能量出現延遲、內耗或過猶不及，提醒調整節奏即可回歸順流。",
    remediationKey: isLiberation
      ? "放下過去消耗，把注意力全面轉回眼前可掌控的新步驟。"
      : `針對【${element}象】面向做減法校正，拆成一個今日就能落實的小動作。`,
  };
}

/**
 * 馬賽派塔羅（Tarot de Marseille，1760 Nicolas Conver 體系）22 大牌並列視角庫
 * 與 1909 偉特派（RWS）明確標註來源與編號差異（正義 VIII / 力量 XI、愚者無編號），並列對照、絕不混讀。
 */
export interface MarseilleMajorPerspective {
  id: string;
  marseilleRoman: string;
  rwsNumber: number;
  frenchTitle: string;
  zhTitle: string;
  school: "馬賽派（Tarot de Marseille）";
  gazeAndGeometry: string;
  coreReading: string;
  rwsContrastNote: string;
  practicalCue: string;
}

export const MARSEILLE_TAROT_22_MAJOR_DB: MarseilleMajorPerspective[] = [
  {
    id: "tdm-00",
    marseilleRoman: "無編號",
    rwsNumber: 0,
    frenchTitle: "Le Mat",
    zhTitle: "愚者（旅人）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "旅人向右邁步、視線前望，身後小獸推動小腿前行，象徵未受編號框架拘束的自由動能。",
    coreReading: "代表純粹的能量流動、跨出既有軌道與無預設的探索，重點在「動起來」本身。",
    rwsContrastNote: "馬賽版無編號，可自由置於牌序開端或終點；偉特版標為 0 號並加入懸崖與白玫瑰象徵。",
    practicalCue: "別等待萬無一失的劇本，先帶上隨身工具踏出第一個小實驗。",
  },
  {
    id: "tdm-01",
    marseilleRoman: "I",
    rwsNumber: 1,
    frenchTitle: "Le Bateleur",
    zhTitle: "魔術師（江湖技師）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "立於三腳工作桌前，頭戴寬邊無限帽，左手持杖、右手拈幣，視線朝左回望起點。",
    coreReading: "強調初學者以手邊現有素材即興創作的匠人精神，重實作與動手能力。",
    rwsContrastNote: "馬賽版為市集技師與三腳桌，帶有手作試錯味；偉特版轉為祭壇儀式性的法師姿態。",
    practicalCue: "盤點桌面上現有的資源與人脈，今天先做出第一版可用雛形。",
  },
  {
    id: "tdm-02",
    marseilleRoman: "II",
    rwsNumber: 2,
    frenchTitle: "La Papesse",
    zhTitle: "女教皇",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "端坐帷幕前，膝上攤開典籍，頭戴三重冠，視線朝左凝視內在記憶與既有文獻。",
    coreReading: "象徵深度研讀、靜默醞釀與守密蓄勢，適合先累積知識與觀察再開口表態。",
    rwsContrastNote: "馬賽版無黑白雙柱與石榴簾，焦點完全落在經卷、三重冠與沉穩靜坐姿態。",
    practicalCue: "把直覺感受寫成筆記，補查一手資料後再做正式決定。",
  },
  {
    id: "tdm-03",
    marseilleRoman: "III",
    rwsNumber: 3,
    frenchTitle: "L'Impératrice",
    zhTitle: "皇后",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "右手護盾刻飛鷹、左手執權杖，面向右側望向未來，代表創造力的外放與擴張。",
    coreReading: "象徵點子萌芽、表達豐沛與美學創造，提醒讓新想法順利落地成長。",
    rwsContrastNote: "馬賽版持鷹盾顯現權威創造力；偉特版改以麥田、溪流與金星盾突顯自然豐饒。",
    practicalCue: "為正在醞釀的創意留出固定產出時段，別在草稿階段過度自我審查。",
  },
  {
    id: "tdm-04",
    marseilleRoman: "IV",
    rwsNumber: 4,
    frenchTitle: "L'Empereur",
    zhTitle: "皇帝",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "雙腿交叉呈數字 4 幾何形，側面朝左而坐，手持權杖與金球，穩固支撐物質秩序。",
    coreReading: "強調結構落實、界線明確與可執行的制度化管理，將創意轉為穩定資產。",
    rwsContrastNote: "馬賽版採側面坐姿與四字交腿幾何；偉特版改為正面石座與牡羊頭雕飾。",
    practicalCue: "把口頭共識轉成時程表、預算表與明確權責分工。",
  },
  {
    id: "tdm-05",
    marseilleRoman: "V",
    rwsNumber: 5,
    frenchTitle: "Le Pape",
    zhTitle: "教皇",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "右手祝福手勢、左手持三重十字杖，面前兩位門徒仰望，形成縱向傳承橋樑。",
    coreReading: "代表師承對話、倫理框架與跨世代知識傳遞，提醒善用可靠前輩與制度背書。",
    rwsContrastNote: "馬賽版兩門徒比例更貼近對話互動；偉特版強化教廷鑰匙與典禮威儀。",
    practicalCue: "向該領域有實戰口碑的前輩請益，減少自行摸索的試錯成本。",
  },
  {
    id: "tdm-06",
    marseilleRoman: "VI",
    rwsNumber: 6,
    frenchTitle: "L'Amoureux",
    zhTitle: "戀人（抉擇者）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "中央青年立於兩位女性之間，上方小愛神拉弓瞄準，呈現清晰的三方張力與意志選擇。",
    coreReading: "核心命題為「忠於心意的主動抉擇」，涵蓋情感投入、事業路線與價值取捨。",
    rwsContrastNote: "馬賽版直指人生分岔口的取捨；偉特版改繪伊甸園男女與拉斐爾天使，側重伴侶結合。",
    practicalCue: "寫下選項背後真正吸引你的動機，做出選擇後就專心投入。",
  },
  {
    id: "tdm-07",
    marseilleRoman: "VII",
    rwsNumber: 7,
    frenchTitle: "Le Chariot",
    zhTitle: "戰車",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "駕馭者戴冠持杖，前方紅藍雙馬朝相反方向拉扯，考驗方向盤上的高度整合力。",
    coreReading: "象徵目標明確後的果斷推進，需同時駕馭理性紀律與熱情衝勁兩股相反力量。",
    rwsContrastNote: "馬賽版雙馬方向對立、輪軸直觀；偉特版改以黑白斯芬克斯與星幕華蓋呈現。",
    practicalCue: "選定本階段唯一主戰場，同步對齊速度與煞車機制。",
  },
  {
    id: "tdm-08",
    marseilleRoman: "VIII",
    rwsNumber: 11,
    frenchTitle: "La Justice",
    zhTitle: "正義（馬賽第 VIII 號）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "正視觀者，右手持直劍、左手舉天平，構圖嚴格對稱，象徵無私客觀的衡平法則。",
    coreReading: "代表因果對應、條款清點與如實衡量，提醒以公開透明的準則處理利害分配。",
    rwsContrastNote: "傳統馬賽排第 VIII 號，與數字 8 的穩定結構對應；偉特版為配合占星將正義移至 XI 號。",
    practicalCue: "把爭議攤開在數據與條文上核對，雙方各得其所最能長久。",
  },
  {
    id: "tdm-09",
    marseilleRoman: "IX",
    rwsNumber: 9,
    frenchTitle: "L'Hermite",
    zhTitle: "隱者",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "披斗篷執杖，向左舉燈回照過往足跡，步伐緩慢卻篤定，象徵經驗沉澱後的自省。",
    coreReading: "代表抽離喧囂、獨立核實與內在智慧累積，適合深度復盤與長線規劃。",
    rwsContrastNote: "馬賽版提燈照亮回看經驗的視線；偉特版在燈內加入六芒星並置於雪峰之巔。",
    practicalCue: "安排一段不受打擾的獨處復盤，整理過去三個月真正有效的做法。",
  },
  {
    id: "tdm-10",
    marseilleRoman: "X",
    rwsNumber: 10,
    frenchTitle: "La Roue de Fortune",
    zhTitle: "命運之輪",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "六輻轉輪承載攀升、居頂與下降三獸，輪軸固定於底座，提醒萬事皆有起落週期。",
    coreReading: "象徵外在時運切換與階段循環，順境不自滿、低谷不慌亂，抓住節拍即可轉局。",
    rwsContrastNote: "馬賽版無四角四活物與希伯來字母，純粹呈現週期輪轉與中軸穩定。",
    practicalCue: "順應當下節氣與市場週期調整步調，把心力放在可控的輪軸中心。",
  },
  {
    id: "tdm-11",
    marseilleRoman: "XI",
    rwsNumber: 8,
    frenchTitle: "La Force",
    zhTitle: "力量（馬賽第 XI 號）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "戴無限帽的女子以溫和雙手掰開獅口，象徵進入第二個十進位周期的本能馴化與從容主導。",
    coreReading: "代表以柔克剛、接納衝動與轉化原始野性為創造力，重在自我掌握與心理韌性。",
    rwsContrastNote: "馬賽版排第 XI 號作為開創新十進位的純粹動能；偉特版調至 VIII 號對齊獅子座。",
    practicalCue: "情緒升溫時先緩三秒呼吸，用溫和堅定的口吻把原則說清楚。",
  },
  {
    id: "tdm-12",
    marseilleRoman: "XII",
    rwsNumber: 12,
    frenchTitle: "Le Pendu",
    zhTitle: "吊人",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "雙手背於身後、單足懸於木架、雙腿呈倒 4 字形，面色平靜，倒轉觀看世界的慣性視角。",
    coreReading: "象徵刻意按下暫停鍵、跳脫既有框架並從相反立場重新理解問題。",
    rwsContrastNote: "馬賽版頭部無光環、木架修剪留有嫩枝芽點；偉特版加入明顯頭頂金光環。",
    practicalCue: "遇到膠著議題時暫停硬推，試著從合作方或客戶角度重看整個方案。",
  },
  {
    id: "tdm-13",
    marseilleRoman: "XIII",
    rwsNumber: 13,
    frenchTitle: "L'Arcane sans Nom",
    zhTitle: "無名大牌（蛻變）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "牌底故意留白不印牌名，骸骨揮鐮清理地面舊枝，象徵為新芽清出潔淨土壤。",
    coreReading: "代表階段性的徹底整理、結束無效慣性與汰舊換新，讓生命空間重新流動。",
    rwsContrastNote: "馬賽版刻意留白稱「無名牌」以淡化恐懼、直指本質轉化；偉特版改為白馬騎士與日出雙塔。",
    practicalCue: "主動收掉一項長期消耗卻無產出的舊計畫，釋放時間與專注力。",
  },
  {
    id: "tdm-14",
    marseilleRoman: "XIV",
    rwsNumber: 14,
    frenchTitle: "Tempérance",
    zhTitle: "節制",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "天使將流動之水在紅藍雙壺間斜向傾注，體現冷靜與熱情、進攻與休息的動態調和。",
    coreReading: "象徵循序漸進的磨合、跨界整合與自我療癒，最適合長期複利型合作。",
    rwsContrastNote: "馬賽版聚焦雙壺流體與平穩手勢；偉特版加入水岸單足、鳶尾花與遠方太陽路徑。",
    practicalCue: "調整工作與休息比例，讓雙方意見在實測中慢慢找到黃金平衡點。",
  },
  {
    id: "tdm-15",
    marseilleRoman: "XV",
    rwsNumber: 15,
    frenchTitle: "Le Diable",
    zhTitle: "惡魔（慾望鏡像）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "持火炬立於高台，台下兩名小像頸繫鬆繩，點出執著、物質誘惑與潛在生命力同源。",
    coreReading: "提醒直面自身對金錢、控制或認可的真實渴望，看見繩結其實可以由自己鬆開。",
    rwsContrastNote: "馬賽版角色帶有戲劇滑稽感，鼓勵幽默覺察陰影；偉特版改繪反五芒星與肅穆暗黑基調。",
    practicalCue: "檢視目前最放不下的執念，為自己設定清楚的財務與時間止損線。",
  },
  {
    id: "tdm-16",
    marseilleRoman: "XVI",
    rwsNumber: 16,
    frenchTitle: "La Maison Dieu",
    zhTitle: "神之屋（高塔）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "天際彩光揭開塔頂王冠，兩人物躍出封閉石牆、空中飄落彩珠，打破過於狹窄的舒適殼。",
    coreReading: "象徵突如其來的清醒頓悟或結構鬆動，解除自我設限後反而迎來更開闊的真實舞台。",
    rwsContrastNote: "馬賽版稱「神之屋」並帶有釋放與歡慶彩珠意象；偉特版強調雷擊火光與劇烈崩解。",
    practicalCue: "別緊抓已經過時的舊假設，把突發變化當作升級架構的催化劑。",
  },
  {
    id: "tdm-17",
    marseilleRoman: "XVII",
    rwsNumber: 17,
    frenchTitle: "L'Étoile",
    zhTitle: "星星",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "女子單膝跪於河畔，雙壺分注水流與大地，頭頂一大七小星辰輝映，象徵毫無保留的給予與希望。",
    coreReading: "代表找到真正屬於自己的位置、誠懇分享天賦並重拾對未來的清澈信任。",
    rwsContrastNote: "兩派構圖最為接近，馬賽版更強調星辰幾何排列與灌木黑鳥的自然生機。",
    practicalCue: "大方分享你的作品與觀點，真誠透明的輸出會吸引最對頻的同行者。",
  },
  {
    id: "tdm-18",
    marseilleRoman: "XVIII",
    rwsNumber: 18,
    frenchTitle: "La Lune",
    zhTitle: "月亮",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "水池浮現深藍甲殼蟲，岸邊雙犬仰望滿月滴落光珠，映照潛意識深海與想像力湧動。",
    coreReading: "象徵直覺夢境、深層情緒與尚未明朗的資訊，提醒在迷霧中保持好奇與耐心求證。",
    rwsContrastNote: "馬賽版水面映出細密光點與雙犬張力；偉特版區分狼與家犬並畫出蜿蜒山徑。",
    practicalCue: "資訊未齊全前先緩一緩，把腦中的擔憂拆成「已證實事實」與「主觀推想」。",
  },
  {
    id: "tdm-19",
    marseilleRoman: "XIX",
    rwsNumber: 19,
    frenchTitle: "Le Soleil",
    zhTitle: "太陽",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "雙子在低矮石牆前並肩相扶，頭頂十六道直曲交錯日光普照，展現坦誠合作與溫暖共贏。",
    coreReading: "象徵真相大白、夥伴互助與成果被公開看見，適合團隊協作與品牌發表。",
    rwsContrastNote: "馬賽版為兩名孩童互相扶持，重在關係共榮；偉特版改為白馬上單一孩童與向日葵。",
    practicalCue: "把核心成果公開展示並感謝團隊貢獻，陽光透明能放大信任複利。",
  },
  {
    id: "tdm-20",
    marseilleRoman: "XX",
    rwsNumber: 20,
    frenchTitle: "Le Jugement",
    zhTitle: "審判（覺醒召命）",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "雲端天使吹響號角，下方三人合十仰望重生，象徵回應內在召喚、完成長期累積的階段躍遷。",
    coreReading: "代表舊耕耘迎來回響、意識升級與找到更具意義的新使命。",
    rwsContrastNote: "馬賽版三人呈家庭協作覺醒姿態；偉特版擴展為群眾自水棺起身回應號角。",
    practicalCue: "回顧過去幾年的累積，勇敢承接那個讓你心跳加速的進階舞台。",
  },
  {
    id: "tdm-21",
    marseilleRoman: "XXI",
    rwsNumber: 21,
    frenchTitle: "Le Monde",
    zhTitle: "世界",
    school: "馬賽派（Tarot de Marseille）",
    gazeAndGeometry: "舞者居於桂冠曼陀羅中央，四角四象（人、鷹、獅、牛）環護平衡，代表四元素整合圓滿。",
    coreReading: "象徵完整周期的成熟收官、跨界整合到位與邁向更寬廣舞台的準備完成。",
    rwsContrastNote: "兩派結構高度承繼，馬賽版中央人物雙手持物各異、強調動靜合拍的圓融完成。",
    practicalCue: "正式慶祝本階段里程碑並寫下標準化經驗，帶著這份底氣開啟下一輪循環。",
  },
];

export function getMarseilleMajorByRwsNumber(rwsNumber: number): MarseilleMajorPerspective | null {
  return MARSEILLE_TAROT_22_MAJOR_DB.find((item) => item.rwsNumber === rwsNumber) ?? null;
}
