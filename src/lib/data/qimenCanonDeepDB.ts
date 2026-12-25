/**
 * 奇門遁甲深層原典庫（《奇門遁甲統宗 × 御定奇門寶鑑》八門・九星・八神・擊刑・門迫・入墓・九遁吉格）
 *
 * 確定性古典核帳規則：
 * - 六儀擊刑（戊震3、己坤2、庚艮8、辛離9、壬巽4、癸巽4）
 * - 八門門迫（門克宮：休離9、生死坎1、傷杜坤2艮8、景乾6兌7、驚開震3巽4）
 * - 十干入墓（丙戊乙乾6、庚丁己艮8、壬辛巽4、癸坤2）
 * - 九遁吉格（天遁・地遁・人遁・神遁・鬼遁・龍遁・虎遁・風遁・雲遁）
 *
 * Plan B 就地加深：《遁甲演義》核心格局與用神取象，以及該書所錄《煙波釣叟賦》（世稱煙波釣叟歌）佈局心法。
 * 原典底本：明・程道生《遁甲演義》四庫本。
 */

import type { ElementName } from "@/lib/types";

export interface QimenDoorCanon {
  name: string;
  element: ElementName;
  homePalace: number;
  tier: "大吉" | "中吉" | "平" | "凶";
  archetype: string;
  career: string;
  wealth: string;
  love: string;
  negotiation: string;
}

export interface QimenStarCanon {
  name: string;
  element: ElementName;
  homePalace: number;
  tier: "大吉" | "中吉" | "平" | "凶";
  trait: string;
}

export interface QimenDeityCanon {
  name: string;
  tier: "吉神" | "中性" | "凶神";
  trait: string;
}

export interface QimenPalaceConditionAudit {
  jiXing: string | null; // 六儀擊刑
  menPo: string | null; // 八門門迫
  ruMu: string | null; // 天盤入墓
  jiuDun: string[]; // 命中之九遁吉格
  scoreDelta: number;
  warnings: string[];
  bonuses: string[];
}

export const QIMEN_PALACE_ELEMENT: Record<number, ElementName> = {
  1: "水",
  2: "土",
  3: "木",
  4: "木",
  5: "土",
  6: "金",
  7: "金",
  8: "土",
  9: "火",
};

export const QIMEN_DOORS_CANON: Record<string, QimenDoorCanon> = {
  開門: {
    name: "開門",
    element: "金",
    homePalace: 6,
    tier: "大吉",
    archetype: "萬象開展・公開立業（三吉門之首）",
    career: "極利開業、求職面試、升遷答辯與新專案正式啟動。",
    wealth: "適合公開透明之正財事業、門市開業與正式合約簽署。",
    love: "態度坦蕩開朗，適合正式表白、公開關係或拜見雙方家長。",
    negotiation: "主導氣勢強，開門見山提出核心條件最易拍板。",
  },
  休門: {
    name: "休門",
    element: "水",
    homePalace: 1,
    tier: "大吉",
    archetype: "貴人人和・以柔克剛（三吉門）",
    career: "利於拜訪長官貴人、跨部門調和、休養生息與尋找伯樂。",
    wealth: "穩健長線收益與顧問服務財，忌急躁短線投機。",
    love: "柔情體貼、氣氛融洽，最適合約會和好與婚姻商議。",
    negotiation: "以合作共贏取代對抗，營造輕鬆氛圍更能拿下好條件。",
  },
  生門: {
    name: "生門",
    element: "土",
    homePalace: 8,
    tier: "大吉",
    archetype: "生機財源・置產增長（三吉門）",
    career: "業務擴張、業績衝刺、新市場開發與團隊招募首選。",
    wealth: "奇門第一財門！極利求財交易、不動產置業與商業報價。",
    love: "感情充滿活力與未來感，利於確認長期承諾與共同規劃。",
    negotiation: "聚焦「共同把餅做大與長期回報」，最容易促成簽單。",
  },
  景門: {
    name: "景門",
    element: "火",
    homePalace: 9,
    tier: "中吉",
    archetype: "文昌明麗・策劃曝光",
    career: "極利簡報提案、內容發表、品牌行銷、考試與媒體專訪。",
    wealth: "靠名聲、流量、智慧財產與視覺企劃變現，防虛浮花費。",
    love: "浪漫有儀式感、吸引目光，留意別只重外表而忽略磨合。",
    negotiation: "把簡報數據與視覺呈現做到極致，聲勢上即先贏一半。",
  },
  杜門: {
    name: "杜門",
    element: "木",
    homePalace: 4,
    tier: "平",
    archetype: "閉關研發・保密防禦",
    career: "適合技術攻關、秘密籌備、策略覆盤與避開辦公室雜音。",
    wealth: "宜守財儲蓄與防風險，不宜在此時大舉對外投資。",
    love: "內心有所保留或溝通較悶，適合給彼此獨處冷靜空間。",
    negotiation: "保守底牌、先聽對方出招，不適合過早攤牌讓步。",
  },
  傷門: {
    name: "傷門",
    element: "木",
    homePalace: 3,
    tier: "凶",
    archetype: "銳氣競逐・催收破局",
    career: "僅利競技比賽、業務搶單、催收欠款或強力改革整頓。",
    wealth: "易有競爭折損或意外開支，重大投資先按兵不動。",
    love: "言語容易帶刺或好勝心強，互動切忌翻舊帳傷感情。",
    negotiation: "氣場偏硬易擦槍走火，保持專業禮貌防口舌對立。",
  },
  驚門: {
    name: "驚門",
    element: "金",
    homePalace: 7,
    tier: "凶",
    archetype: "口舌辯論・突發警訊",
    career: "利於律師辯論、演說公關或危機預警，餘事多生虛驚。",
    wealth: "市場波動或帳務細節易生變數，逐條核驗條款防漏財。",
    love: "易因誤會猜疑而起爭執，務必直白查證勿聽信傳言。",
    negotiation: "防對方臨時變卦或條款暗藏陷阱，簽字前必做二審。",
  },
  死門: {
    name: "死門",
    element: "土",
    homePalace: 2,
    tier: "凶",
    archetype: "歸零收斂・止損斷捨離",
    career: "忌開新局或貿然轉職；最適合結束虧損專案、清倉止損。",
    wealth: "極利資產盤點、收回死帳與不動產過戶收尾，忌盲目擴張。",
    love: "互動停滯或執念難放，須先放下過去包袱才能重啟生機。",
    negotiation: "對方立場僵固難鬆動，宜先冷處理或改期再談。",
  },
  中宮: {
    name: "中宮",
    element: "土",
    homePalace: 5,
    tier: "平",
    archetype: "中五皇極・寄坤二宮",
    career: "全局氣脈樞紐，轉盤法寄於坤二宮與天芮同行。",
    wealth: "重基本盤穩固與核心資金安全。",
    love: "回歸自身內在定力與重心。",
    negotiation: "站穩自身核心底線即可。",
  },
};

export const QIMEN_STARS_CANON: Record<string, QimenStarCanon> = {
  天心: { name: "天心", element: "金", homePalace: 6, tier: "大吉", trait: "領袖謀略、醫藥療癒與高階組織策劃第一吉星。" },
  天任: { name: "天任", element: "土", homePalace: 8, tier: "大吉", trait: "厚德載物、穩健踏實、利置產與長期信任累積。" },
  天輔: { name: "天輔", element: "木", homePalace: 4, tier: "大吉", trait: "文昌教育、雅正輔助、最利學習考試與團隊協作。" },
  天沖: { name: "天沖", element: "木", homePalace: 3, tier: "中吉", trait: "雷厲風行、果敢破冰、適合搶佔先機與高速執行。" },
  天禽: { name: "天禽", element: "土", homePalace: 5, tier: "大吉", trait: "中宮端正大吉之星，轉盤常隨天芮寄宮，能化凶為平。" },
  天英: { name: "天英", element: "火", homePalace: 9, tier: "平", trait: "名聲禮樂、視覺魅力強，惟須防急躁虎頭蛇尾。" },
  天蓬: { name: "天蓬", element: "水", homePalace: 1, tier: "凶", trait: "膽大謀深、破格冒險，吉門配之成大智，凶門防投機失控。" },
  天芮: { name: "天芮", element: "土", homePalace: 2, tier: "凶", trait: "病符亦主師道交友！利拜師學藝結盟，須防健康細節與漏洞。" },
  天柱: { name: "天柱", element: "金", homePalace: 7, tier: "凶", trait: "剛直能言、能撐危局，利演說辯護，防口舌剛折。" },
};

export const QIMEN_DEITIES_CANON: Record<string, QimenDeityCanon> = {
  值符: { name: "值符", tier: "吉神", trait: "八神之首（百惡消散）：代表高層貴人、權威背書與最大護持。" },
  九天: { name: "九天", tier: "吉神", trait: "威揚高遠：利於公開亮相、主動出擊、遠行拓展與高調宣示。" },
  九地: { name: "九地", tier: "吉神", trait: "厚載潛藏：利於長期屯守、隱密佈局、房產穩健累積。" },
  太陰: { name: "太陰", tier: "吉神", trait: "細膩暗助：利於幕後策劃、私下貴人牽線與精密思考。" },
  六合: { name: "六合", tier: "吉神", trait: "和合媒合：極利合夥簽約、婚姻感情、公關仲介與談判成交。" },
  騰蛇: { name: "騰蛇", tier: "凶神", trait: "虛驚多變：思緒反覆、訊息真假難辨，宜反覆查證切忌焦慮。" },
  白虎: { name: "白虎", tier: "凶神", trait: "剛猛壓力：能量強硬果決但易起衝突血光，談判與出行宜穩。" },
  玄武: { name: "玄武", tier: "凶神", trait: "暗昧耗損：防小人暗算、資訊不對稱、遺失或帳務模糊。" },
  中樞: { name: "中樞", tier: "中性", trait: "中五宮中樞定點，隨坤二宮神將連動。" },
};

// 六儀擊刑精確落宮表（《奇門遁甲統宗》）
const JIXING_MAP: Record<string, { palace: number; note: string }> = {
  戊: { palace: 3, note: "甲子戊落震三宮（子卯無禮之刑）：資金或核心資源受損卡關" },
  己: { palace: 2, note: "甲戌己落坤二宮（戌未恃勢之刑）：私心糾葛或內部策劃受挫" },
  庚: { palace: 8, note: "甲申庚落艮八宮（申寅無恩之刑）：剛碰剛衝突、阻力劇增" },
  辛: { palace: 9, note: "甲午辛落離九宮（午午自刑）：容易因自己失誤或急躁惹是非" },
  壬: { palace: 4, note: "甲辰壬落巽四宮（辰辰自刑）：變動中自我糾結、行程易卡" },
  癸: { palace: 4, note: "甲寅癸落巽四宮（寅巳相刑）：隱憂外洩或細部疏漏" },
};

// 八門門迫精確落宮表（門五行克宮五行）
const MENPO_MAP: Record<string, number[]> = {
  休門: [9], // 水克火
  生門: [1], // 土克水
  死門: [1], // 土克水
  傷門: [2, 8], // 木克土
  杜門: [2, 8], // 木克土
  景門: [6, 7], // 火克金
  驚門: [3, 4], // 金克木
  開門: [3, 4], // 金克木
};

// 天盤奇儀入墓宮表（正宗奇門十干長生墓庫）
const RUMU_MAP: Record<string, { palace: number; label: string }> = {
  乙: { palace: 6, label: "乙入乾戌墓（才華受抑、暫難施展）" },
  丙: { palace: 6, label: "丙入乾戌墓（光芒暫斂、不宜硬衝）" },
  戊: { palace: 6, label: "戊入乾戌墓（資金凍結、周轉放慢）" },
  庚: { palace: 8, label: "庚入艮丑墓（阻礙入庫、硬碰反滯）" },
  丁: { palace: 8, label: "丁入艮丑墓（文書消息延遲、宜耐心等）" },
  己: { palace: 8, label: "己入艮丑墓（想法藏心、宜梳理再說）" },
  壬: { palace: 4, label: "壬入巽辰墓（流動放緩、先穩住陣腳）" },
  辛: { palace: 4, label: "辛入巽辰墓（舊錯難釋、宜複盤修正）" },
  癸: { palace: 2, label: "癸入坤未墓（資訊渾濁、防暗中阻隔）" },
};

export function auditQimenPalaceConditions(params: {
  palaceNum: number;
  heavenStem: string;
  earthStem: string;
  carriedStem?: string;
  door: string;
  deity: string;
}): QimenPalaceConditionAudit {
  const { palaceNum, heavenStem, earthStem, carriedStem, door, deity } = params;
  if (palaceNum === 5) {
    return { jiXing: null, menPo: null, ruMu: null, jiuDun: [], scoreDelta: 0, warnings: [], bonuses: [] };
  }

  const warnings: string[] = [];
  const bonuses: string[] = [];
  let scoreDelta = 0;

  // 1. 擊刑檢測（同時檢查天盤干與寄干）
  let jiXing: string | null = null;
  for (const st of [heavenStem, carriedStem].filter(Boolean) as string[]) {
    const jx = JIXING_MAP[st];
    if (jx && jx.palace === palaceNum) {
      jiXing = `${st}擊刑`;
      warnings.push(`擊刑（${jx.note}）`);
      scoreDelta -= 9;
      break;
    }
  }

  // 2. 門迫檢測
  let menPo: string | null = null;
  if (MENPO_MAP[door]?.includes(palaceNum)) {
    menPo = `${door}迫宮`;
    warnings.push(`門迫（${door}克本宮：吉門減力、凶門宜嚴守）`);
    scoreDelta -= 8;
  }

  // 3. 入墓檢測
  let ruMu: string | null = null;
  const rm = RUMU_MAP[heavenStem];
  if (rm && rm.palace === palaceNum) {
    ruMu = `${heavenStem}入墓`;
    warnings.push(`入墓（${rm.label}）`);
    scoreDelta -= 5;
  }

  // 4. 九遁吉格檢測（天・地・人・神・鬼・龍・虎・風・雲）
  const jiuDun: string[] = [];
  const isThreeLuckyDoor = door === "開門" || door === "休門" || door === "生門";
  if (heavenStem === "丙" && earthStem === "丁" && door === "生門") jiuDun.push("天遁");
  if (heavenStem === "乙" && earthStem === "己" && door === "開門") jiuDun.push("地遁");
  if (heavenStem === "丁" && deity === "太陰" && door === "休門") jiuDun.push("人遁");
  if (heavenStem === "丙" && deity === "九天" && door === "生門") jiuDun.push("神遁");
  if (heavenStem === "丁" && deity === "九地" && (door === "杜門" || isThreeLuckyDoor)) jiuDun.push("鬼遁");
  if (heavenStem === "乙" && isThreeLuckyDoor && (palaceNum === 1 || earthStem === "癸")) jiuDun.push("龍遁");
  if (
    (heavenStem === "乙" && isThreeLuckyDoor && palaceNum === 8) ||
    (heavenStem === "庚" && earthStem === "辛" && door === "開門")
  ) {
    jiuDun.push("虎遁");
  }
  if (heavenStem === "乙" && isThreeLuckyDoor && palaceNum === 4) jiuDun.push("風遁");
  if (heavenStem === "乙" && isThreeLuckyDoor && earthStem === "辛") jiuDun.push("雲遁");

  if (jiuDun.length > 0) {
    bonuses.push(`成【${jiuDun.join("・")}】上吉奇格`);
    scoreDelta += 10;
  }

  return { jiXing, menPo, ruMu, jiuDun, scoreDelta, warnings, bonuses };
}

/** 評估日干落宮（求測人／我方）與時干落宮（事體／對方）之五行生剋關係 */
export function evaluateQimenHostGuestRelation(
  dayPalaceNum: number,
  timePalaceNum: number
): { relationLabel: string; verdict: string; tone: "jade" | "gold" | "cinnabar" | "indigo" } {
  const dayEl = QIMEN_PALACE_ELEMENT[dayPalaceNum] || "土";
  const timeEl = QIMEN_PALACE_ELEMENT[timePalaceNum] || "土";

  if (dayPalaceNum === timePalaceNum) {
    return {
      relationLabel: "日時同宮（人與事合一）",
      verdict: "求測人與所問之事落於同宮，代表你已置身核心現場、掌握直接資訊，成敗取決於該宮門星吉凶。",
      tone: "gold",
    };
  }
  if (dayEl === timeEl) {
    return {
      relationLabel: `比和（我方${dayEl} ⇄ 事體${timeEl}）`,
      verdict: "人與事同氣比和、步調一致，合作推進順暢無阻，適合乘勢定案。",
      tone: "jade",
    };
  }
  const produces: Record<ElementName, ElementName> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  const controls: Record<ElementName, ElementName> = { 木: "土", 火: "金", 土: "水", 金: "木", 水: "火" };

  if (produces[timeEl] === dayEl) {
    return {
      relationLabel: `事生人（事體${timeEl} 生 我方${dayEl}）`,
      verdict: "上上主客關係！局勢與外部資源主動向你靠攏，事半功倍、最易收成。",
      tone: "jade",
    };
  }
  if (produces[dayEl] === timeEl) {
    return {
      relationLabel: `人生事（我方${dayEl} 生 事體${timeEl}）`,
      verdict: "你需要主動投入心力或資源去推動這件事；只要門吉有回報，主動出擊可成。",
      tone: "indigo",
    };
  }
  if (controls[dayEl] === timeEl) {
    return {
      relationLabel: `人克事（我方${dayEl} 克 事體${timeEl}）`,
      verdict: "掌控權在你手上，雖需花一番力氣協調推進，但耐心堅持終能拿下主導權。",
      tone: "gold",
    };
  }
  return {
    relationLabel: `事克人（事體${timeEl} 克 我方${dayEl}）`,
    verdict: "外部條件或對手壓力較大，忌強行硬衝；宜借吉門方位與貴人迂迴化解。",
    tone: "cinnabar",
  };
}

/** 《遁甲演義》《煙波釣叟賦》原典條目 */
export interface QimenClassicalPassage {
  ruleId: string;
  title: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
}

/** 《遁甲演義》源流、格局與三奇取象 */
export const QIMEN_YANYI_CORE_DB: readonly QimenClassicalPassage[] = [
  {
    ruleId: "QMDY-01",
    title: "遁甲源流與一千八十局",
    citation: "《遁甲演義・卷一・遁甲源流》",
    classicalQuote: "昔黃帝始創奇門四千三百二十局法，乃歲按八卦分八節，節有三氣，歲大率二十四氣也。……風后制奇門為一千八十局者，以冬至陽生起坎艮震巽四卦，統氣一十二候，計三十六分局，五百四十為陽遁；以夏至陰生起離坤兌乾四卦，統氣一十二候，計三十六分局，五百四十為陰遁。合陰陽二遁為一千八十定局也。",
    plainInterpretation: "奇門以節氣為骨架：一年二十四氣、陰陽二遁，收成一千八十定局。讀盤先確認此刻屬陽遁或陰遁、第幾局，後面的門星才有座標。",
  },
  {
    ruleId: "QMDY-02",
    title: "時家奇門直符直使",
    citation: "《遁甲演義・卷一・時家奇門》",
    classicalQuote: "假如陽遁一局，甲子在坎，天蓬為直符，休門為直使，管十時至癸酉止。甲戌在坤，天芮為直符，死門為直使，管十時至癸未止。",
    plainInterpretation: "時家奇門以旬首所在宮的星為直符、門為直使，一符使管十時。先找到當值的符與使，再看它們加到時干何宮。",
  },
  {
    ruleId: "QMDY-03",
    title: "天遁生門合丙丁",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：生門六丙合六丁，此為天遁自分明。經曰：上盤六丙，中盤生門，下盤六丁。",
    plainInterpretation: "天遁要生門、丙奇、丁奇三者同宮。古典把它看成公開推展、文書與行動較能互相照應的組合；仍須避開奇墓與門迫。",
  },
  {
    ruleId: "QMDY-04",
    title: "地遁開門合乙己",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：開門六乙合六己，地遁如斯而已矣。經曰：上盤六乙，中盤開門，下盤六己。",
    plainInterpretation: "地遁是開門、乙奇與己同宮。偏向安頓、建置、把事情落到地面；適合處理據點、倉儲、長期佈局，而非躁進。",
  },
  {
    ruleId: "QMDY-05",
    title: "人遁休門丁奇太陰",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：休門六丁共太陰，欲求人遁無過此。經曰：上盤六丁，中盤休門，下盤太陰。",
    plainInterpretation: "人遁取休門、丁奇與太陰同會。古典用於求人、訪賢、低調協調；重點在柔和推進，把關鍵對話放在較安靜的場合。",
  },
  {
    ruleId: "QMDY-06",
    title: "青龍回首",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：甲加丙兮龍回首。不問陰陽二遁，得此局更合奇門，上吉。雖無吉門，亦可用事。",
    plainInterpretation: "天盤甲加地盤丙，稱為青龍回首。即使門星普通，也常被看成有貴人回頭、事情可以重新啟動的訊號。",
  },
  {
    ruleId: "QMDY-07",
    title: "飛鳥跌穴",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：丙加甲兮鳥跌穴。所謂天盤丙奇加地盤本時甲旬頭也。",
    plainInterpretation: "天盤丙奇加到當旬甲所在的地盤，稱為飛鳥跌穴。像找到落腳處，適合把構想安放到具體位置上。",
  },
  {
    ruleId: "QMDY-08",
    title: "玉女守門",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：又有三奇遊六儀，號為玉女守門扉。若作陰私和合事，請君但向此中推。三奇遊六儀者，乃天上乙丙丁遊於甲子戊、甲戌己、甲申庚、甲午辛、甲辰壬、甲寅癸之六儀也。",
    plainInterpretation: "三奇遊行到六儀之上，稱為玉女守門。古典多用於和合、私下協商；公開場合仍要搭配門星，不宜只憑此格拍板。",
  },
  {
    ruleId: "QMDY-09",
    title: "三奇得使",
    citation: "《遁甲演義・卷二・奇門吉格》",
    classicalQuote: "歌曰：三奇得使誠堪使，六甲遇之非小補。乙馬逢犬丙鼠猴，六丁玉女騎龍虎。甲戌甲午乙為使，甲子甲申丙為使，甲辰甲寅丁為使。",
    plainInterpretation: "乙丙丁三奇各有對應的六甲旬使。奇與使得位時，計劃比較容易找到執行窗口；仍要合看門是否被迫、星是否入墓。",
  },
  {
    ruleId: "QMDY-10",
    title: "乙奇所到之宮",
    citation: "《遁甲演義・卷三・三奇喜怒》",
    classicalQuote: "乙奇者，日奇也。到震為白兔遊宮，造作謁見出行吉；到巽謂玉兔乘風；到離謂白兔當陽，宜作顯揚；到坤謂玉兔暗目，又名入墓。",
    plainInterpretation: "同一顆乙奇，落到不同宮位，可用的方式不同。震巽離較能展開，到坤則像入墓，才華暫時不易被看見，宜先調整位置再求表現。",
  },
];

/** 《遁甲演義・卷一》所錄《煙波釣叟賦》，世稱煙波釣叟歌 */
export const YANBO_DIAOSOU_CORE_DB: readonly QimenClassicalPassage[] = [
  {
    ruleId: "YBDS-01",
    title: "煙波源流與局數沿革",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "軒轅黃帝戰蚩尤，涿鹿經年苦未休。偶夢天神授符訣，登壇致祭謹虔修。神龍負圖出洛水，彩鳳銜書碧雲裡。因命風后演成文，遁甲奇門從此始。一千八十當時制，太公刪成七十二，逮於漢代張子房，一十八局為精藝。",
    plainInterpretation: "賦文把奇門源流收到風后演局、後來又由繁入簡。對現代讀者，重點是：局數可以精簡，節氣與陰陽遁的骨架不能丟。",
  },
  {
    ruleId: "YBDS-02",
    title: "先排九宮再論八節",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "先須掌上排九宮，縱橫十五在其中。次將八卦論八節，一氣統三為正宗。陰陽二遁分順逆，一氣三元人莫測。五日都來換一元，接氣超神為準的。",
    plainInterpretation: "佈局順序是先定九宮，再依節氣分陰陽遁與三元。五日一元、超神接氣，是為了讓節氣交接時局數不亂跳。",
  },
  {
    ruleId: "YBDS-03",
    title: "九星八門直符直使",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "認取九宮分九星，八門又逐九星行。九星逢甲為直符，八門直使自分明。符上之門為直使，十時一位堪憑據。直符常遣加時干，直使逆順遁宮去。",
    plainInterpretation: "九星與八門跟著九宮走。逢甲的星是直符，符上的門是直使。直符加到時干，直使再依陰陽遁順逆飛宮，這是活盤的轉動軸。",
  },
  {
    ruleId: "YBDS-04",
    title: "六儀三奇順逆布",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "六甲元號六儀名，三奇即是乙丙丁。陽遁順儀奇逆布，陰遁逆儀奇順行。吉門偶爾合三奇，值此須云百事宜。",
    plainInterpretation: "六甲藏在六儀裡，乙丙丁稱為三奇。陽遁時儀順奇逆，陰遁時儀逆奇順。吉門再遇上三奇，事情較容易找到可走的門。",
  },
  {
    ruleId: "YBDS-05",
    title: "三奇得使與玉女守門",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "三奇得使誠堪使，六甲遇之非小補。乙逢犬馬丙鼠猴，六丁玉女騎龍虎。又有三奇遊六儀，號為玉女守門扉。若作陰私和合事，請君但向此中推。",
    plainInterpretation: "賦文把三奇得使與玉女守門並列：前者看奇是否得到旬使承接，後者看三奇是否遊到六儀。和合、協商之事可優先參考，仍須合看門星。",
  },
  {
    ruleId: "YBDS-06",
    title: "伏吟返吟擊刑入墓",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "就中伏吟為最凶，天蓬加著地天蓬。天蓬若到天英上，須知即是反吟宮。八門反復皆如此。六儀擊刑何太凶，甲子直符愁向東。三奇入墓好思推。",
    plainInterpretation: "伏吟是星門回到本宮，事情容易原地打轉；返吟是對沖，容易反覆。六儀擊刑、三奇入墓則提醒力道受阻，宜先排除這些卡點再行動。",
  },
  {
    ruleId: "YBDS-07",
    title: "九天九地太陰六合",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "直符前三六合位，太陰之神在前二，後一宮中為九天，後二之神為九地。九天之上好揚兵，九地潛藏可立營。伏兵但向太陰位，若逢六合利逃刑。",
    plainInterpretation: "八神以直符為基準前後排布。九天利於公開推進，九地利於屯守，太陰利於低調準備，六合利於協調與轉圜。先問事情要揚還是要藏。",
  },
  {
    ruleId: "YBDS-08",
    title: "天地人三遁取用",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "天地人分三遁名，天遁日精華蓋臨，地遁月精紫雲詳，人遁當知是太陰。生門六丙合六丁，此為天遁自分明。開門六乙合六己，地遁如斯而已矣。休門六丁共太陰，欲求人遁無過此。",
    plainInterpretation: "三遁把生門、開門、休門分別配上丙丁、乙己、丁與太陰。天遁偏公開成事，地遁偏落地安頓，人遁偏求人協調。用神取象時，先問這件事要開、要安，還是要人。",
  },
];

/** 《遁甲演義》補充條目。既有 QMDY 十條與煙波八條長度不變。 */
export const QIMEN_YANYI_DEEP_DB: readonly QimenClassicalPassage[] = [
  {
    ruleId: "QMDD-01",
    title: "超神接氣為遁甲關鍵",
    citation: "《遁甲演義・卷一・超神接氣置閏訣》",
    classicalQuote: "接氣超神為準的。超者，超過也。神者，日辰也。接者，承接也。氣者，諸節也。節未至而日辰符頭先到，則以符頭為主，而超用未來節氣，此之謂超。",
    plainInterpretation: "節氣與符頭不一定同時到。符頭先到叫超神，節氣先到叫接氣。排局前先確認用的是哪一種交接。",
  },
  {
    ruleId: "QMDD-02",
    title: "置閏定在芒種大雪",
    citation: "《遁甲演義・卷一・超神接氣置閏訣》",
    classicalQuote: "要知置閏在何時？端在芒種與大雪。超神接氣若能明，便是天邊雲外客。",
    plainInterpretation: "超神累積過久就要置閏，傳統把關口放在芒種與大雪之後。這是為了讓局數重新對回節氣。",
  },
  {
    ruleId: "QMDD-03",
    title: "五不遇時",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "五不遇時龍不精，號為日月損光明。時干來克日干上，甲日須知時忌庚。",
    plainInterpretation: "時干克日干，稱為五不遇時。這一時辰的主導力下降，重大決策宜改時或降低預期。",
  },
  {
    ruleId: "QMDD-04",
    title: "三奇入墓",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "三奇入墓好細推。甲日那堪相見未，丙奇屬火火墓戌，此時諸事不宜為。更兼六乙來臨二，月奇臨六亦同論。",
    plainInterpretation: "乙丙丁落入墓庫之宮，才華與機會暫時不易展開。先換宮或等出墓，再推動公開事務。",
  },
  {
    ruleId: "QMDD-05",
    title: "庚丙相加為格勃",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "庚為太白，丙為熒惑。庚丙相加誰會得。六庚加丙白入熒，六丙加庚熒入白。",
    plainInterpretation: "庚與丙相遇，事情容易出現對峙或突然轉向。先分清是對方逼近，還是自己躁進。",
  },
  {
    ruleId: "QMDD-06",
    title: "龍逃走與虎猖狂",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "六乙加辛龍逃走，六辛加乙虎猖狂。請觀四者是凶神，百事逢之莫措手。",
    plainInterpretation: "乙辛交加時，合作與執行都容易脫節。此時宜停看人員與合約，避免同時推進多線。",
  },
  {
    ruleId: "QMDD-07",
    title: "急則從神緩從門",
    citation: "《遁甲演義・卷一・煙波釣叟賦》",
    classicalQuote: "急則從神緩從門，三五反復天道亨。",
    plainInterpretation: "事情急迫先看值符值使與八神所在；事情可緩，則優先選吉門方位。先問時間夠不夠。",
  },
  {
    ruleId: "QMDD-08",
    title: "年家奇門三元起例",
    citation: "《遁甲演義・卷一・年家奇門》",
    classicalQuote: "上元一宮起甲子，中元四宮起甲子，下元七宮起甲子。俱逆飛六儀，順布三奇。",
    plainInterpretation: "年家奇門先分上中下元，再定甲子所在宮。年盤用來觀察較長週期，仍要回到當下時盤核對。",
  },
];

