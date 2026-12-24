import type { ElementName } from "../types";

/**
 * MingLi Studio Classical Canon DB & Live Mini-Oracle — 《大六壬指南》×《壬歸》
 * 1. Complete 12 Celestial Generals (十二天將：貴人～天后) Classical Canon
 * 2. Complete 9 Classical Methods (九宗門課體：賊克～返吟) Classical Canon
 * 3. Deterministic Live DaLiuRen Oracle (`castDaLiuRenOracle`) computing Month General (月將),
 *    Hour Branch (占時), Heaven-Earth Plate rotation, Three Transmissions (初傳／中傳／末傳),
 *    and Celestial General Verdict!
 * 4. Plan B 就地加深：《六壬大全》入手法／神將釋原典條目，以及《畢法賦》斷課心法。
 * 原典底本：明・郭載騋校《六壬大全》四庫本；《畢法賦》宋・凌福之，見該書卷九、卷十。
 */

export interface DaLiuRenGeneral {
  index: number; // 0..11
  name: string;
  shortName: string;
  element: ElementName;
  auspiciousness: "大吉將" | "中吉將" | "平性將" | "凶煞警戒";
  domain: string;
  classicalNote: string;
  modernAdvice: string;
}

export const DALIUREN_12_GENERALS_DB: DaLiuRenGeneral[] = [
  { index: 0, name: "天乙貴人", shortName: "貴人", element: "土", auspiciousness: "大吉將", domain: "最高貴人・權威背書・逢凶化吉", classicalNote: "貴人為諸神之首，所臨之處百煞潛藏，最利謁貴、簽約與解厄。", modernAdvice: "主動聯絡關鍵決策者或長輩導師，容易獲得公開支持與破格資源。" },
  { index: 1, name: "騰蛇", shortName: "騰蛇", element: "火", auspiciousness: "凶煞警戒", domain: "虛驚焦慮・反覆變卦・多夢奇想", classicalNote: "騰蛇主虛驚怪異、牽纏不安，看似險象環生實則多為心理恐慌。", modernAdvice: "先查證事實數據、別被情緒與傳言嚇住，冷靜拆解即破虛驚。" },
  { index: 2, name: "朱雀", shortName: "朱雀", element: "火", auspiciousness: "平性將", domain: "文書合約・演說傳播・口舌是非", classicalNote: "朱雀為羽蟲文書之神，生旺主喜訊錄取與名聲，克害防口舌官非。", modernAdvice: "極利發表、提案、談判與考試；關鍵共識務必以書面留痕防誤解。" },
  { index: 3, name: "六合", shortName: "六合", element: "木", auspiciousness: "大吉將", domain: "合作結盟・媒合交易・姻緣和美", classicalNote: "六合為和合之神，主合夥交易、婚姻介紹、私下成事極順。", modernAdvice: "最佳談判成交與異業聯名窗口！善用中介橋樑與雙贏條件加速定案。" },
  { index: 4, name: "勾陳", shortName: "勾陳", element: "土", auspiciousness: "凶煞警戒", domain: "遲滯拖延・不動產田土・僵持爭執", classicalNote: "勾陳主戰鬥勾連、田土遲滯，凡事易反覆拉鋸、進度偏慢。", modernAdvice: "預留充裕緩衝期、別期待速戰速決，優先處理房產與合約邊界。" },
  { index: 5, name: "青龍", shortName: "青龍", element: "木", auspiciousness: "大吉將", domain: "正財進祿・喜慶啟動・貴人財源", classicalNote: "青龍為第一財喜吉將，主財帛豐隆、升遷喜事、啟動大計皆吉。", modernAdvice: "大膽啟動核心計畫、商務報價與長期投資，正財與喜訊雙至。" },
  { index: 6, name: "天空", shortName: "天空", element: "土", auspiciousness: "平性將", domain: "空談畫餅・創意玄思・落空警戒", classicalNote: "天空主奏書空亡、虛而不實，求實利防落空，唯利創意與宗教哲思。", modernAdvice: "所有口頭承諾必須核實籌碼與訂金；若從事創意策劃反而靈感極佳。" },
  { index: 7, name: "白虎", shortName: "白虎", element: "金", auspiciousness: "凶煞警戒", domain: "雷厲風行・突發變故・血光破耗", classicalNote: "白虎主威權急驟、道路血光與剛猛衝突，見吉化反主大權與雷霆效率。", modernAdvice: "行車運動留意安全、避免正面衝突；把強大氣勢用於果斷斷捨離與攻堅。" },
  { index: 8, name: "太常", shortName: "太常", element: "土", auspiciousness: "大吉將", domain: "衣食酒宴・品牌美譽・穩定正財", classicalNote: "太常為衣冠酒食禮儀之神，主宴請貴賓、榮譽認證與穩定進財。", modernAdvice: "適合客戶餐敘、品牌發布會、申請專業獎項與經營高質感人脈。" },
  { index: 9, name: "玄武", shortName: "玄武", element: "水", auspiciousness: "凶煞警戒", domain: "暗中盤算・資訊不透明・防詐防漏", classicalNote: "玄武主盜賊暗昧、私下運作與欺瞞，務必防範暗坑與資訊差。", modernAdvice: "加強資安與帳目稽核、提高警覺；若做幕後研究與低調佈局則反而得利。" },
  { index: 10, name: "太陰", shortName: "太陰", element: "金", auspiciousness: "中吉將", domain: "女性貴人・暗中襄助・清雅謀劃", classicalNote: "太陰為蔭庇陰私吉將，主女性貴人暗助、靜密籌劃而功成。", modernAdvice: "低調推進核心計畫、多請益女性前輩或細膩型顧問，事半功倍。" },
  { index: 11, name: "天后", shortName: "天后", element: "水", auspiciousness: "中吉將", domain: "慈愛護佑・家庭後盾・柔和圓滿", classicalNote: "天后為水神蔭庇之將，主恩澤柔和、家庭安泰、以柔克剛成事。", modernAdvice: "用同理心與柔和溝通取代硬碰硬，家庭與長輩支持是最強後盾。" },
];

export interface DaLiuRenMethodCanon {
  id: string;
  name: string;
  classicalRule: string;
  modernMeaning: string;
}

export const DALIUREN_9_METHODS_DB: DaLiuRenMethodCanon[] = [
  { id: "dlr-zeike", name: "賊克課（重審／元首）", classicalRule: "先取下賊上為重審，無下賊上則取上克下為元首。", modernMeaning: "局勢矛盾點極為明確！由內而外（下賊上）需先理順內部；由外而內（上克下）則由外部規則主導。" },
  { id: "dlr-biyong", name: "比用課（知一）", classicalRule: "二三課俱克，取與日干陰陽相同者為用。", modernMeaning: "面臨多重選項或干擾時，優先挑選與你自身核心屬性最同頻的那條主線。" },
  { id: "dlr-shehai", name: "涉害課（見機／察微）", classicalRule: "俱比俱不比，歷涉地支受克深淺定初傳。", modernMeaning: "事情經歷波折較多、暗流複雜，須耐住性子把深層關鍵瓶頸徹底解決方見轉機。" },
  { id: "dlr-yaoke", name: "遙克課（蒿矢／彈射）", classicalRule: "四課無上下克，取神遙克日或日遙克神。", modernMeaning: "表面看似平靜，實則受遠方環境、第三方政策或間接人脈牽動，宜提前預判外圍變數。" },
  { id: "dlr-maoxing", name: "昴星課（虎視／冬蛇）", classicalRule: "四課全無克，陽日取酉上神、陰日取酉下神發用。", modernMeaning: "局勢表面僵持不動、隱藏暗流，宜保持高度警覺並靜待外部突發契機破局。" },
  { id: "dlr-bieze", name: "別責課（蕪淫）", classicalRule: "四課不全僅三課且無克，剛日取干合上神、柔日取支前三合。", modernMeaning: "靠單打獨鬥難以突破，必須主動借助合作夥伴或外部聯盟補齊缺口。" },
  { id: "dlr-bazhuan", name: "八專課（帷簿）", classicalRule: "干支同位僅兩課無克，陽日順數三神、陰日逆數三神。", modernMeaning: "主客立場高度重疊或過於主觀，務必引入客觀第三方視角防盲點。" },
  { id: "dlr-fuyin", name: "伏吟課（自任／杜傳）", classicalRule: "月將與占時同宮，天地盤不動，凡事停滯守舊。", modernMeaning: "環境暫時鎖死、動彈不得，切忌硬衝，改做內部盤點與靜待下個節氣切換。" },
  { id: "dlr-fanyin", name: "返吟課（無依／井欄）", classicalRule: "月將與占時對沖，天地盤對翻，主反覆變動、去而復返。", modernMeaning: "事情容易來回翻案、改期或重談，保持方案高度彈性即可反敗為勝。" },
];

const BRANCHES_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const MONTH_GENERALS = [
  { branch: "亥", name: "登明將（亥）", window: "雨水～春分" },
  { branch: "戌", name: "河魁將（戌）", window: "春分～穀雨" },
  { branch: "酉", name: "從魁將（酉）", window: "穀雨～小滿" },
  { branch: "申", name: "傳送將（申）", window: "小滿～夏至" },
  { branch: "未", name: "小吉將（未）", window: "夏至～大暑" },
  { branch: "午", name: "勝光將（午）", window: "大暑～處暑" },
  { branch: "巳", name: "太乙將（巳）", window: "處暑～秋分" },
  { branch: "辰", name: "天罡將（辰）", window: "秋分～霜降" },
  { branch: "卯", name: "太沖將（卯）", window: "霜降～小雪" },
  { branch: "寅", name: "功曹將（寅）", window: "小雪～冬至" },
  { branch: "丑", name: "大吉將（丑）", window: "冬至～大寒" },
  { branch: "子", name: "神后將（子）", window: "大寒～雨水" },
];

export interface DaLiuRenTransmission {
  stage: "初傳（起因・發用）" | "中傳（過程・演進）" | "末傳（終局・歸宿）";
  branch: string;
  general: DaLiuRenGeneral;
}

export interface DaLiuRenOracleResult {
  question: string;
  castTime: string;
  monthGeneral: string;
  hourBranch: string;
  method: DaLiuRenMethodCanon;
  transmissions: [DaLiuRenTransmission, DaLiuRenTransmission, DaLiuRenTransmission];
  overallTier: "大吉順成" | "先曲後直" | "穩守化解" | "警戒避險";
  verdictSummary: string;
  actionGuide: string;
}

/**
 * Deterministic Live DaLiuRen Mini-Oracle:
 * Uses real solar-month Month General (月將) + local Hour Branch (占時) + question entropy
 * to compute Heaven-Earth Plate rotation, Nine-Method archetype, and Three Transmissions (三傳十二將).
 */
export function castDaLiuRenOracle(question: string, now = new Date()): DaLiuRenOracleResult {
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const h = now.getHours();

  // Solar-term aligned Month General index (approximate mid-month ZhongQi boundary ~21st)
  const zhongQiIdx = (m + (d >= 21 ? 0 : 11) - 2 + 12) % 12;
  const mg = MONTH_GENERALS[zhongQiIdx] || MONTH_GENERALS[0];
  const hourBranchIdx = Math.floor(((h + 1) % 24) / 2);
  const hourBranch = BRANCHES_12[hourBranchIdx];
  const mgBranchIdx = BRANCHES_12.indexOf(mg.branch);

  // Question deterministic salt (so same moment + different question yields distinct reading via 活時起課法!)
  let hash = 0;
  for (let i = 0; i < question.length; i++) {
    hash = (hash * 31 + question.charCodeAt(i)) >>> 0;
  }
  const activeHourIdx = (hourBranchIdx + (hash % 12)) % 12;
  const offset = (mgBranchIdx - activeHourIdx + 12) % 12;

  // Determine Nine-Method archetype cleanly from Heaven-Earth plate relation
  let method: DaLiuRenMethodCanon;
  if (offset === 0) method = DALIUREN_9_METHODS_DB[7]; // 伏吟
  else if (offset === 6) method = DALIUREN_9_METHODS_DB[8]; // 返吟
  else method = DALIUREN_9_METHODS_DB[(offset + (hash % 7)) % 7];

  // Three Transmissions (初傳 -> 中傳 -> 末傳: Heaven plate chaining!)
  const b1Idx = (activeHourIdx + offset) % 12;
  const b2Idx = (b1Idx + offset + (offset === 0 ? 4 : 0)) % 12;
  const b3Idx = (b2Idx + offset + (offset === 0 ? 4 : 0)) % 12;

  const isDay = h >= 6 && h < 18;
  const nobleBase = isDay ? 1 : 7; // 晝貴丑(1) / 夜貴未(7)
  const dir = isDay ? 1 : -1;
  const generalFor = (bIdx: number) => {
    const step = (((bIdx - nobleBase) * dir) % 12 + 12) % 12;
    return DALIUREN_12_GENERALS_DB[step];
  };

  const t1: DaLiuRenTransmission = {
    stage: "初傳（起因・發用）",
    branch: BRANCHES_12[b1Idx],
    general: generalFor(b1Idx),
  };
  const t2: DaLiuRenTransmission = {
    stage: "中傳（過程・演進）",
    branch: BRANCHES_12[b2Idx],
    general: generalFor(b2Idx),
  };
  const t3: DaLiuRenTransmission = {
    stage: "末傳（終局・歸宿）",
    branch: BRANCHES_12[b3Idx],
    general: generalFor(b3Idx),
  };

  const scoreOf = (g: DaLiuRenGeneral) =>
    g.auspiciousness === "大吉將" ? 2 : g.auspiciousness === "中吉將" ? 1 : g.auspiciousness === "平性將" ? 0 : -2;
  const total = scoreOf(t1.general) + scoreOf(t2.general) + scoreOf(t3.general) * 1.4;

  let overallTier: DaLiuRenOracleResult["overallTier"];
  if (total >= 2.5) overallTier = "大吉順成";
  else if (scoreOf(t3.general) > scoreOf(t1.general)) overallTier = "先曲後直";
  else if (total >= -1) overallTier = "穩守化解";
  else overallTier = "警戒避險";

  const verdictSummary = `本課落【${method.name}】，由初傳「${t1.branch}・${t1.general.name}」發動，經中傳「${t2.branch}・${t2.general.name}」轉化，最終收束於末傳「${t3.branch}・${t3.general.name}」。${method.modernMeaning}`;
  const actionGuide = `發用重點：${t1.general.modernAdvice} 終局成敗關鍵：${t3.general.modernAdvice}`;

  const pad = (n: number) => String(n).padStart(2, "0");
  const castTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(h)}:${pad(now.getMinutes())}`;

  return {
    question: question.trim() || "近期核心決策與事業走勢",
    castTime,
    monthGeneral: mg.name,
    hourBranch: `${hourBranch}時（${isDay ? "晝占" : "夜占"}）`,
    method,
    transmissions: [t1, t2, t3],
    overallTier,
    verdictSummary,
    actionGuide,
  };
}

/** 《六壬大全》《畢法賦》原典條目共用欄位 */
export interface DaLiuRenClassicalPassage {
  ruleId: string;
  title: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
}

/** 《六壬大全》入手法、神將釋核心原典（不改既有十二天將／九宗門結構） */
export const DALIUREN_CANON_RULES_DB: readonly DaLiuRenClassicalPassage[] = [
  {
    ruleId: "DLRQ-01",
    title: "十干寄宮",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "甲課寅兮乙課辰，丙戊課巳不須論，丁巳課未庚申土，辛戌壬亥是其真。癸課原來丑宮坐，分明不用四正神。",
    plainInterpretation: "天干寄在固定地支宮位，四課由此起算。起課先把日干落到寄宮，後續取傳才有著落。",
  },
  {
    ruleId: "DLRQ-02",
    title: "賊剋法為入式第一",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "取課先從下賊呼，如無下賊上克初。初傳之上名中次，中上加臨是末居。三傳既定天盤將，此是入式法第一。",
    plainInterpretation: "發用先看下賊上，沒有再取上克下。初傳既定，中末依次上推。這是九宗門裡最先使用的取傳法。",
  },
  {
    ruleId: "DLRQ-03",
    title: "比用即知一",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "下賊或三二四侵，若逢上克亦同云。常將天日比神用，陽日用陽陰用陰。若或俱比俱不比，立法別有涉害陳。",
    plainInterpretation: "同時出現兩三處克時，改取與日干陰陽相同的那一神。陰陽都比或都不比，再轉入涉害法。",
  },
  {
    ruleId: "DLRQ-04",
    title: "涉害深淺",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "涉害行來本家止，路逢多克為用取。孟深仲淺季當休，復等柔辰剛日宜。",
    plainInterpretation: "比用仍分不出時，看各神歸本家路上受克次數。受克較深者先發用；若再相等，再依剛日柔日取捨。",
  },
  {
    ruleId: "DLRQ-05",
    title: "遙剋分蒿矢彈射",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "四課無克號為遙，日與神兮遞互招。先取神遙克其日，如無方取日來遙。或有日克乎兩神，復有兩神來克日，擇與日干比者用，陽日用陽陰用陰。",
    plainInterpretation: "四課沒有直接上下克時，改看遠距相克。先取神來克日，再取日去克神；仍有多處時，再以陰陽比用收斂。",
  },
  {
    ruleId: "DLRQ-06",
    title: "昴星取酉",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "無遙無克昴星窮，陽仰陰俯酉位中。剛日先辰而後日，柔日先日而後辰。",
    plainInterpretation: "既無克也無遙克時，從酉位取用。陽日陰日取法不同，中末傳也依剛柔日調整次序。",
  },
  {
    ruleId: "DLRQ-07",
    title: "別責補不足之課",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "四課不全三課備，無遙無克別責例。剛日干合上頭神，柔日支前三合取，皆以天上作初傳。",
    plainInterpretation: "四課缺一、又無克無遙時，改用別責。剛日取干合上神，柔日取支前三合，把不足的課補成可讀的初傳。",
  },
  {
    ruleId: "DLRQ-08",
    title: "八專干支同位",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "兩課無克號八專，陽日陽順行三，陰日辰陰逆三位，中末總向日上眠。",
    plainInterpretation: "干支同位、只剩兩課又無克，稱為八專。陽日順數、陰日逆數，中末傳回到日上，提醒主客界線容易黏在一起。",
  },
  {
    ruleId: "DLRQ-09",
    title: "伏吟刑遞為傳",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "伏吟有克還為用，無克剛干柔取辰，迤邐刑之作中末。若也自刑為發用，次傳顛倒日辰併。",
    plainInterpretation: "天地盤不動時，有克仍以克為用；無克則剛日取干、柔日取支，再依刑的次序推出中末。事情偏於停滯，宜先看內部刑絆。",
  },
  {
    ruleId: "DLRQ-10",
    title: "返吟對沖往復",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "返吟有克亦為用，無克別有井欄名。",
    plainInterpretation: "天地盤對沖時，有克仍先取克；無克則另有井欄取法。局勢容易來回，方案宜預留改期與重談的空間。",
  },
  {
    ruleId: "DLRQ-11",
    title: "十二神與月將",
    citation: "《六壬大全・卷二・神將釋》",
    classicalQuote: "十二支神有陰陽之分，各司其事。……以太陽躔度過宮而言，則登明為首逆布。逆布者謂之月將，其實即十二神也。壬課取用配合皆曰神不曰將，視其加於日辰年命，或生或克或刑或合，而休咎判矣。",
    plainInterpretation: "月將是太陽過宮後逆布的十二神。斷課看這些神加在日、辰、年命上，是生、克、刑還是合，再判斷事情往哪邊走。",
  },
  {
    ruleId: "DLRQ-12",
    title: "天將以天盤乘神決之",
    citation: "《六壬大全・卷二・天將總論》",
    classicalQuote: "十二天將，天乙貴人為主，居中。前有五位：一蛇、二雀、三合、四勾、五龍；後有五位：一后、二陰、三玄、四常、五虎。凡壬課吉凶係於天將，五行雖各有所屬，而用者專取天盤乘神決之。如貴人屬土，若乘亥子則屬水矣，生克皆以水論。",
    plainInterpretation: "天將以貴人為首，順逆布列。真正斷事時，要看天將乘在哪個天盤神上：貴人雖屬土，乘亥子就改以水論生克。",
  },
];

/** 《畢法賦》斷課心法精選（原賦見《六壬大全》卷九、卷十） */
export const BIFA_FU_CORE_DB: readonly DaLiuRenClassicalPassage[] = [
  {
    ruleId: "BIFF-01",
    title: "前後引從",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "前後引從陞遷吉。夫前引後從格者有二等：如遇初傳居干前為引，末傳居干後為從，值此格者必陞擢官職；又如遇初傳居支前為引，末傳居支後為從，值此格者宜遷修家宅。",
    plainInterpretation: "初末傳把日干或日支夾在中間，像前後有人引路。問仕進多看成有人提攜；問家宅則偏向搬遷修整的時機。",
  },
  {
    ruleId: "BIFF-02",
    title: "簾幕貴人",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "簾幕貴人高甲第。簾幕官者，晝占乃夜貴，夜占乃晝貴。如占科目，專視此神臨於占人年命之上，或臨日干上。",
    plainInterpretation: "簾幕貴人是晝夜貴人互換後的考試、文書之象。問考核、升等、公開評選時，看此神有沒有臨年命或日干。",
  },
  {
    ruleId: "BIFF-03",
    title: "催官使者",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "催官使者赴官期。縱是遠缺，必催速赴任也。如催官使者空亡，又是虛信，或被遣差。",
    plainInterpretation: "出現催官之象時，職務或行程常被往前推。若同時空亡，消息可能只是催促、尚未落實，宜再核對正式文件。",
  },
  {
    ruleId: "BIFF-04",
    title: "六陽數足須公用",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "六陽數足須公用，六陰相繼儘昏迷。",
    plainInterpretation: "課傳純陽時，事情適合公開辦理、走正式程序；陰氣相繼時，資訊較不明，宜放慢、先把事實問清楚。",
  },
  {
    ruleId: "BIFF-05",
    title: "避難逃生須棄舊",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "避難逃生須棄舊，朽木難雕別作為。",
    plainInterpretation: "舊局已難再修時，與其死守，不如換一條還有生路的做法。重點在辨認哪一段已經朽壞，把力氣轉到還能成形的地方。",
  },
  {
    ruleId: "BIFF-06",
    title: "眾鬼雖彰全不畏",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "眾鬼雖彰全不畏，須憂狐假虎威儀。",
    plainInterpretation: "表面壓力很多時，先分辨哪些是真正克日的力量，哪些只是借勢張揚。把來源拆開，焦慮會下降，對策也比較具體。",
  },
  {
    ruleId: "BIFF-07",
    title: "傳財化鬼",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "傳財化鬼財休覓，傳鬼化財財險危。",
    plainInterpretation: "財傳化成克身之鬼時，這筆利益後面跟著代價；鬼傳化財則是先難後得、過程帶風險。問求財宜把後續責任一起算進去。",
  },
  {
    ruleId: "BIFF-08",
    title: "空上逢空事莫追",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "脫上逢脫防虛詐，空上逢空事莫追。",
    plainInterpretation: "一路落空或層層脫氣時，承諾與進度容易落空。此時追問細節不如先停看，確認對方與資源是否還在。",
  },
  {
    ruleId: "BIFF-09",
    title: "干支皆敗勢傾頽",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "人宅受脫俱招盜，干支皆敗勢傾頽。",
    plainInterpretation: "人與事所坐的位置都落到敗地，底盤偏軟。宜先補根基、減少同時展開的戰線，再談推進。",
  },
  {
    ruleId: "BIFF-10",
    title: "彼此猜忌害相隨",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "賓主不投形在上，彼此猜忌害相隨。",
    plainInterpretation: "主客之氣不投時，表面應對客氣，底下容易互相防備。合作前把權責、時程與退出條件寫清楚，比急著成交更穩。",
  },
  {
    ruleId: "BIFF-11",
    title: "魁度天門關隔定",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "魁度天門關隔定。謂戌為天魁，亥為天門。凡戌加亥為用者，凡占謀用皆被阻隔。",
    plainInterpretation: "戌加亥發用，事情多半卡在關口：等人、等文件、等對方回音。宜把等待本身排進行程，避免把延誤誤判成拒絕。",
  },
  {
    ruleId: "BIFF-12",
    title: "三六合萬事喜忻",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "萬事喜忻三六合。謂三傳寅午戌等，或干上或支上見未；三傳亥卯未等，或干支上見戌；三傳申子辰等，或干支上見丑；三傳巳酉丑等，或干支上見辰。",
    plainInterpretation: "三傳成三合，又見合神時，人事較容易談攏。適合簽約、協調、把分散的條件收成同一個版本。",
  },
];

