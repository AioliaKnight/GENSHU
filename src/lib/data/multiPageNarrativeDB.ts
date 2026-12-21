/**
 * Multi-Page Narrative Diversity Database (v12.56)
 *
 * Provides chart-fingerprinted FNV-1a multi-variant editorial prose and
 * punctuation hygiene across Western Astrology, Qimen Dunjia, Nameology,
 * and Cross-Verification engines so distinct charts/readings avoid static boilerplate.
 *
 * Strict Zero-Emoji & Zero-Double-Period ('。。') policy enforced.
 */

export function mpHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function pickMpVariant<T>(seed: string, pool: readonly T[]): T {
  return pool[mpHash(seed) % pool.length];
}

export function sanitizeMpZh(text: string): string {
  return text
    .replace(/。{2,}/g, "。")
    .replace(/，{2,}/g, "，")
    .replace(/；{2,}/g, "；")
    .replace(/([！？])。/g, "$1")
    .replace(/；。/g, "。")
    .replace(/，。/g, "。")
    .trim();
}

// ============================================================================
// 1. Western Astrology (西洋星盤) — Lunar Phase, Sect, Chart Ruler & Reception
// ============================================================================

const LUNAR_PHASE_VARIANTS: Record<string, readonly string[]> = {
  "新月相（New Moon）": [
    "日月同頻直覺敏銳，天生帶著拓荒者視角，擅長從零點燃新計畫，關鍵是把初始衝勁轉為可持續節奏。",
    "意識與潛意識高度重合，行動決斷俐落、不喜被舊例束縛；替每個開端設好里程碑，成果會放大許多。",
    "具備強烈的開創火種與原創品味，最適合啟動新專案或開闢無人區，只要補上收尾紀律便能走得極遠。",
  ],
  "眉月相（Crescent）": [
    "在舊框架與新願景間尋找突破口，面對早期阻力反而越挫越勇，適合持續迭代打磨代表作。",
    "天生帶有破土推進的韌性，越是起步艱難的賽道越能激發潛能；把精力聚焦單一主線，複利效應最明顯。",
    "擅長替新概念建立雛形與落地路徑，不畏前期磨合，透過一次次修正把草圖推向成熟。",
  ],
  "上弦月（First Quarter）": [
    "天生具備在壓力下果斷拍板的破局力，不懼衝突與轉折，越關鍵的節點越能展現領導膽識。",
    "行動導向鮮明、遇阻即尋解方，適合扛起開疆闢土與危機處理的重任，切記定期校準方向避免硬衝。",
    "面對分歧與時間壓力特別清醒，能迅速把混亂局勢收斂成具體行動方案，是天生的實戰推進者。",
  ],
  "盈凸月（Gibbous）": [
    "追求極致細節與意義感，擅長把半成品打磨至高水準，但要留意避免過度完美主義而延誤上線窗口。",
    "天生帶著精煉與優化的雷達，總能一眼抓出流程漏洞與品質落差；學會先交付 85 分版本再迭代，效率將倍增。",
    "重視方法論與深層脈絡，適合把專業作品推向精品化，適度放手非核心細節能讓你更有餘裕。",
  ],
  "滿月相（Full Moon）": [
    "日月對望帶來高度客觀視野與人際張力，能同時看見事情正反兩面，在合作談判與公眾表達上極具魅力。",
    "天生擅長在「自我立場」與「他人需求」之間尋找平衡，透過真實關係與舞台回饋能快速照見自身價值。",
    "情緒與覺察同步放大，適合站在對話、編輯整理或合作樞紐位置，只要守住內在界線便能把人氣轉化為實質影響力。",
  ],
  "虧凸月（Disseminating）": [
    "天生具備教學、分享與凝聚共識的天賦，擅長把複雜經驗轉譯為能啟發他人的洞見或內容品牌。",
    "走過實戰後特別擅長提煉方法論，透過寫作、演說或顧問角色輸出觀點，能自然吸引同頻夥伴與資源。",
    "能量重心在於「傳遞與擴散」，把個人專長整理成可複製的體系或課程，最容易累積長期聲望。",
  ],
  "下弦月（Last Quarter）": [
    "對過時規則極為敏銳，擅長拆解舊架構並提出反共識改革方案，是獨立思考者與策略重組高手。",
    "不隨波逐流、敢於質疑主流慣性，特別適合在產業轉型期重新定義標準，只要兼顧溝通溫度便能贏得支持。",
    "具備清醒的反思力與結構重塑能力，總能替卡關的組織或流程找出更精簡的解法。",
  ],
  "殘月相（Balsamic）": [
    "直覺與跨週期洞察力深厚，常比市場早一步嗅到趨勢轉折，適合策略幕僚、深層研究與前瞻佈局。",
    "對時代脈動與潛在伏筆特別敏感，適合在安靜沉澱中孕育高含金量作品，不需盲從短期喧囂。",
    "天生帶有「收束舊局、預告新章」的遠見，擅長整合龐雜線索並提前卡位下一階段的關鍵賽道。",
  ],
};

export function composeAstroLunarInsight(seed: string, phaseName: string): string {
  const pool = LUNAR_PHASE_VARIANTS[phaseName] || LUNAR_PHASE_VARIANTS["新月相（New Moon）"];
  return sanitizeMpZh(pickMpVariant(`${seed}|lunar|${phaseName}`, pool));
}

export function composeAstroSectSummary(params: {
  seed: string;
  isDiurnal: boolean;
  sunSign: string;
  sunHouse: number;
  moonSign: string;
}): string {
  const { seed, isDiurnal, sunSign, sunHouse, moonSign } = params;
  if (isDiurnal) {
    return sanitizeMpZh(
      pickMpVariant(`${seed}|sect-d`, [
        `太陽落於上半球第 ${sunHouse} 宮（${sunSign}），屬「日生盤」：命盤偏好理性展開、公開舞台與木星式的正向擴張；火星能量較顯性易過熱，遇事以紀律與冷靜降溫最能化險為夷。`,
        `此盤為「日生盤」（太陽居第 ${sunHouse} 宮・${sunSign}），外顯目標感清晰、善借木星貴人與制度槓桿放大成果；同時留意火星過急帶來的摩擦，關鍵決策先留一拍緩衝更穩。`,
        `太陽高懸地平線上方第 ${sunHouse} 宮，構成標準「日生盤」格局：越走透明化、專業化與結構化路線越得木星助力；面對火星急躁時，以既定章法節制衝動最見成效。`,
      ])
    );
  }
  return sanitizeMpZh(
    pickMpVariant(`${seed}|sect-n`, [
      `太陽落於下半球第 ${sunHouse} 宮，屬「夜生盤」：命盤以月亮${moonSign}直覺與金星人際審美為最強護城河；土星壓力考驗感較明顯，宜採分段達標、穩紮穩打化解焦慮。`,
      `此盤為「夜生盤」（太陽居第 ${sunHouse} 宮），核心優勢藏在月亮${moonSign}的敏銳感受力與金星的信任關係網；遇土星設限時切忌硬碰硬，拆成小里程碑推進最易突圍。`,
      `太陽位於地平線下方第 ${sunHouse} 宮，屬內斂深耕的「夜生盤」：金星與月亮${moonSign}是你最順手的助推器，私下累積口碑與信任資產比高調張揚更有勝算。`,
    ])
  );
}

export function composeAstroChartRulerSummary(params: {
  seed: string;
  ascendantSign: string;
  rulerZh: string;
  rulerSign: string;
  dignityTag: string;
  sectLabel: string;
  houseDesc: string;
}): string {
  const { seed, ascendantSign, rulerZh, rulerSign, dignityTag, sectLabel, houseDesc } = params;
  return sanitizeMpZh(
    pickMpVariant(`${seed}|ruler`, [
      `上升落在${ascendantSign}，整張星盤由${rulerZh}掌舵，目前落於${rulerSign}、狀態為「${dignityTag}」（${sectLabel}）。${houseDesc}`,
      `以${ascendantSign}上升起盤，命主星${rulerZh}坐鎮${rulerSign}並呈「${dignityTag}」（${sectLabel}），成為全盤資源調度的核心樞紐。${houseDesc}`,
      `${ascendantSign}上升把人生主軸交給${rulerZh}（落${rulerSign}・${dignityTag}・${sectLabel}），你的關鍵突破往往由此宮領域引爆。${houseDesc}`,
    ])
  );
}

export function composeMutualReceptionInsight(params: {
  seed: string;
  nameA: string;
  houseA: number;
  nameB: string;
  houseB: number;
}): string {
  const { seed, nameA, houseA, nameB, houseB } = params;
  return sanitizeMpZh(
    pickMpVariant(`${seed}|mr|${nameA}|${nameB}`, [
      `${nameA}（第${houseA}宮）與${nameB}（第${houseB}宮）彼此互容接應，即使原位承壓也能互相調度資源，卡關時常出現峰迴路轉的解套契機。`,
      `${nameA}（第${houseA}宮）與${nameB}（第${houseB}宮）形成古典「互容支援網」，兩宮議題會互相拉抬，把其中一方經營起來就能帶動另一方破局。`,
      `${nameA}（第${houseA}宮）與${nameB}（第${houseB}宮）互為東道主，具備天然的資源互換機制，關鍵時刻往往能以跨領域合作化阻力為助力。`,
    ])
  );
}

// ============================================================================
// 2. Qimen Dunjia (奇門遁甲) — Live & Custom Board Summary
// ============================================================================

export function composeQimenBoardSummary(params: {
  seed: string;
  jieQi: string;
  yuanName: string;
  dunType: string;
  juNumber: number;
  timeGZ: string;
  boardFormation: string;
  zhiFuStar: string;
  zhiShiDoor: string;
  zhiShiDir: string;
  relationLabel: string;
  bestDir: string;
  bestDoor: string;
  bestDeity: string;
}): string {
  const {
    seed,
    jieQi,
    yuanName,
    dunType,
    juNumber,
    timeGZ,
    boardFormation,
    zhiFuStar,
    zhiShiDoor,
    zhiShiDir,
    relationLabel,
    bestDir,
    bestDoor,
    bestDeity,
  } = params;
  const formTag = boardFormation !== "常規活局" ? `・${boardFormation}` : "";
  return sanitizeMpZh(
    pickMpVariant(`${seed}|qm`, [
      `【${jieQi}${yuanName}・${dunType}${juNumber}局・${timeGZ}時${formTag}】值符${zhiFuStar}、值使${zhiShiDoor}落${zhiShiDir}；主客呈「${relationLabel}」，最優方位為【${bestDir}・${bestDoor}＋${bestDeity}】。`,
      `【${jieQi}${yuanName}・${dunType}${juNumber}局${formTag}】${timeGZ}時起局，值符${zhiFuStar}領盤、值使${zhiShiDoor}坐鎮${zhiShiDir}，主客關係落「${relationLabel}」，宜優先借力【${bestDir}（${bestDoor}・${bestDeity}）】切入。`,
      `【${dunType}${juNumber}局・${jieQi}${yuanName}・${timeGZ}時${formTag}】當前值使${zhiShiDoor}位於${zhiShiDir}、值符${zhiFuStar}主導局勢，主客呈「${relationLabel}」，行動首選【${bestDir}・${bestDoor}配${bestDeity}】。`,
    ])
  );
}

// ============================================================================
// 3. Nameology (姓名學) — BaZi Harmony Summary & Naming Advice
// ============================================================================

export function composeNameologyBaziSummary(params: {
  seed: string;
  clean: string;
  isCompound: boolean;
  orderedHitsXiYong: string[];
  sourceDetailParts: string[];
  jiNote: string;
  sanCai: string;
  sanCaiLuck: string;
  xiYong: string[];
  totalScore: number;
  verifyNote: string;
}): string {
  const {
    seed,
    clean,
    isCompound,
    orderedHitsXiYong,
    sourceDetailParts,
    jiNote,
    sanCai,
    sanCaiLuck,
    xiYong,
    totalScore,
    verifyNote,
  } = params;
  const compTag = isCompound ? "（複姓結構）" : "";
  if (orderedHitsXiYong.length > 0) {
    return sanitizeMpZh(
      pickMpVariant(`${seed}|nm-hit`, [
        `姓名「${clean}」${compTag}透過${sourceDetailParts.join("與")}，補強八字核心喜用【${orderedHitsXiYong.join("、")}】${jiNote}，搭配三才【${sanCai}・${sanCaiLuck}】與 81 數理綜合評定 ${totalScore} 分。${verifyNote}`,
        `「${clean}」${compTag}在${sourceDetailParts.join("及")}精準呼應本命喜用【${orderedHitsXiYong.join("、")}】${jiNote}；合參三才【${sanCai}（${sanCaiLuck}）】與五格數理，整體契合度達 ${totalScore} 分。${verifyNote}`,
        `經康熙筆畫與五行拆解，「${clean}」${compTag}藉由${sourceDetailParts.join("與")}補益喜用【${orderedHitsXiYong.join("、")}】${jiNote}，三才呈【${sanCai}・${sanCaiLuck}】，綜合評分 ${totalScore} 分。${verifyNote}`,
      ])
    );
  }
  return sanitizeMpZh(
    pickMpVariant(`${seed}|nm-miss`, [
      `姓名「${clean}」${compTag}三才為【${sanCai}・${sanCaiLuck}】，單字字義與五格數理未直接命中核心喜用【${xiYong.join("、")}】${jiNote}，建議透過字號、筆名或英文名補齊喜用氣場。${verifyNote}`,
      `「${clean}」${compTag}三才結構屬【${sanCai}（${sanCaiLuck}）】，目前未直接對齊八字首選喜用【${xiYong.join("、")}】${jiNote}；實務上不一定要改身分證本名，在職場英文名或品牌暱稱補入喜用元素即可見效。${verifyNote}`,
      `從字義與五格來看，「${clean}」${compTag}（三才【${sanCai}・${sanCaiLuck}】）與核心喜用【${xiYong.join("、")}】連結偏弱${jiNote}，可藉由日常高頻使用的藝名、社群代號或簽名印章補強五行調候。${verifyNote}`,
    ])
  );
}

export function composeNameologyAdvice(params: {
  seed: string;
  xiYong: string[];
  formerNote: string;
}): string {
  const { seed, xiYong, formerNote } = params;
  const elCue =
    xiYong[0] === "木"
      ? "木、艹、竹字旁，色系偏松石翠綠"
      : xiYong[0] === "火"
      ? "日、火、光、明意象，色系偏暖紅琥珀"
      : xiYong[0] === "土"
      ? "土、山、玉、穩重意象，色系偏大地金黃"
      : xiYong[0] === "金"
      ? "金、釒、玉、果決意象，色系偏月白古金"
      : "水、氵、海、流動智慧意象，色系偏靛藍墨黑";

  return sanitizeMpZh(
    pickMpVariant(`${seed}|nm-adv`, [
      `若未來取英文名、品牌暱稱或自媒體帳號名，建議優先選帶【${xiYong.join("、")}】意象或部首（${elCue}），並避開與生肖相沖的字根。${formerNote}`,
      `延伸應用至英文名、工作室招牌或個人識別時，可多融入【${xiYong.join("、")}】氣場元素（${elCue}），同時避開生肖刑沖字根以維持名號清朗。${formerNote}`,
      `日常對外名片、社群代號或副業品牌建議鎖定【${xiYong.join("、")}】五行意象（${elCue}），搭配流暢平仄與生肖友善字根，長期累積辨識度更佳。${formerNote}`,
    ])
  );
}
