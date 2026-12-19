/**
 * 清代官修《協紀辨方書》建除十二神擇日原典 × 《陽宅三要》門主灶配卦斷訣資料庫
 *
 * 1. 《協紀辨方書》建除十二神（XIEJI-01..XIEJI-12）：
 *    依「月建地支」與「日辰地支」之順數差值 `(dayBranchIdx - monthBranchIdx + 12) % 12` 決定性推算每日建除值神。
 * 2. 《陽宅三要》門・主・灶東四／西四配卦（SANYAO-01..SANYAO-08）：
 *    清代趙九峰《陽宅三要》核心理法，檢核大門、主臥與爐灶（廚房）之八卦相生相剋格局。
 */

export interface XiejiJianchuOfficer {
  ruleId: string;
  index: number; // 0=建..11=閉
  name: string;
  tier: "黃道吉日" | "平和可用" | "慎用避事";
  classicalQuote: string;
  auspiciousFor: string;
  avoidFor: string;
  modernDailyTip: string;
}

export interface YangzhaiSanyaoRule {
  ruleId: string;
  comboName: string;
  group: "東四宅配" | "西四宅配" | "東西混配（須化解）";
  starType: "生氣" | "延年" | "天醫" | "伏位" | "絕命" | "五鬼" | "六煞" | "禍害";
  classicalVerdict: string;
  remedyOrLayoutTip: string;
}

export const XIEJI_12_JIANCHU_DB: XiejiJianchuOfficer[] = [
  {
    ruleId: "XIEJI-01",
    index: 0,
    name: "建日",
    tier: "平和可用",
    classicalQuote: "《協紀辨方書》：建為歲君之健，宜出行、上任、會友、啟動計畫，忌動土開倉。",
    auspiciousFor: "上任履新、拜訪貴人、啟動長期規劃、立定年度目標",
    avoidFor: "大型動土施工、倉促解約或重資本開支",
    modernDailyTip: "適合定調方向與啟動新專案，切忌急躁大額支出。",
  },
  {
    ruleId: "XIEJI-02",
    index: 1,
    name: "除日",
    tier: "黃道吉日",
    classicalQuote: "《協紀辨方書》：除舊布新之日，宜掃除積弊、療養健檢、解除舊約。",
    auspiciousFor: "清理斷捨離、健康檢查、系統重構、結束低效合作",
    avoidFor: "草率締結全新長期盟約或盲目擴編",
    modernDailyTip: "極佳的「做減法」吉日：清理待辦積欠、修補漏洞與調整作息效率最高。",
  },
  {
    ruleId: "XIEJI-03",
    index: 2,
    name: "滿日",
    tier: "黃道吉日",
    classicalQuote: "《協紀辨方書》：滿為豐盈完足之象，宜開市、納財、慶賀、簽訂續約。",
    auspiciousFor: "開幕發表、收款結帳、感恩聚會、擴大既有通路",
    avoidFor: "訴訟紛爭、動土破牆或冒險求醫",
    modernDailyTip: "適合收割成果、舉辦客戶活動與推進商業成交。",
  },
  {
    ruleId: "XIEJI-04",
    index: 3,
    name: "平日",
    tier: "平和可用",
    classicalQuote: "《協紀辨方書》：平為修飾平衡之日，宜修繕、日常例行、協調紛爭。",
    auspiciousFor: "平穩推進日常業務、跨部門對齊、維護修繕",
    avoidFor: "高風險博弈或戲劇性重大轉向",
    modernDailyTip: "按部就班交付進度、把基礎流程修平整最能累積複利。",
  },
  {
    ruleId: "XIEJI-05",
    index: 4,
    name: "定日",
    tier: "黃道吉日",
    classicalQuote: "《協紀辨方書》：定為安頓不易之日，宜訂盟、簽約、入宅、立規章。",
    auspiciousFor: "簽署正式合約、訂立制度規範、團隊定編、長期合作敲定",
    avoidFor: "頻繁變動行程、訴訟爭辯或短線投機",
    modernDailyTip: "適合把懸而未決的方案拍板定案，留存白紙黑字共識。",
  },
  {
    ruleId: "XIEJI-06",
    index: 5,
    name: "執日",
    tier: "平和可用",
    classicalQuote: "《協紀辨方書》：執為固守執行之日，宜營建、立約、執行既定方針，忌遠行移徙。",
    auspiciousFor: "專注執行核心交付、研發實作、稽核把關",
    avoidFor: "倉促搬遷、大幅更動原定計畫",
    modernDailyTip: "鎖定最重要的 1 至 2 項核心任務深度執行，不隨外部訊息分心。",
  },
  {
    ruleId: "XIEJI-07",
    index: 6,
    name: "破日",
    tier: "慎用避事",
    classicalQuote: "《協紀辨方書》：月建相沖為大耗破日，宜拆卸破舊、求醫治病，百事慎舉。",
    auspiciousFor: "淘汰老舊設備、拆除冗餘架構、深度除錯與體檢",
    avoidFor: "開幕、簽大單、婚嫁與重要財務決策",
    modernDailyTip: "避開重大簽約與開幕；改用來拆掉無效流程與處理歷史技術債最對症。",
  },
  {
    ruleId: "XIEJI-08",
    index: 7,
    name: "危日",
    tier: "慎用避事",
    classicalQuote: "《協紀辨方書》：危為高危警戒之象，宜安床守成、風險排查，忌登高涉險。",
    auspiciousFor: "資安與風控盤點、財務安全檢視、低調休整",
    avoidFor: "高空冒險、激進投資與衝動談判",
    modernDailyTip: "凡事多留一份備案與安全邊際，慢一步確認細節勝過搶快。",
  },
  {
    ruleId: "XIEJI-09",
    index: 8,
    name: "成日",
    tier: "黃道吉日",
    classicalQuote: "《協紀辨方書》：成為成就圓滿之日，宜開市、入學、簽約、結婚、立業，百事皆宜。",
    auspiciousFor: "正式簽約、產品上線、開店啟動、重要簡報與合作結盟",
    avoidFor: "無謂爭訟或刻意挑起對立",
    modernDailyTip: "十二神中極佳的「促成成交」吉日，適合把重要里程碑推過終點線。",
  },
  {
    ruleId: "XIEJI-10",
    index: 9,
    name: "收日",
    tier: "平和可用",
    classicalQuote: "《協紀辨方書》：收為收斂入庫之日，宜納財、收帳、歸檔結案，忌外借放貸。",
    auspiciousFor: "回收應收帳款、專案結案復盤、資產入帳歸檔",
    avoidFor: "盲目向外投資放款或展開無邊界新坑",
    modernDailyTip: "專注收尾、催收款項與整理知識資產，把既有成果確實入袋。",
  },
  {
    ruleId: "XIEJI-11",
    index: 10,
    name: "開日",
    tier: "黃道吉日",
    classicalQuote: "《協紀辨方書》：開為通達舒展之日，宜開張、出行、會談、啟動新局。",
    auspiciousFor: "新品發表、公開演講、拓展新市場、啟動合作與求職面試",
    avoidFor: "動土破煞或消極拖延",
    modernDailyTip: "氣場開闊舒展，最適合對外溝通、曝光提案與開啟新合作大門。",
  },
  {
    ruleId: "XIEJI-12",
    index: 11,
    name: "閉日",
    tier: "慎用避事",
    classicalQuote: "《協紀辨方書》：閉為堅固收藏之象，宜修補門戶、閉關深思、儲蓄蓄能。",
    auspiciousFor: "內部深度研究、財務盤點儲蓄、系統備份與身心靜養",
    avoidFor: "盛大開幕、高調發布或重大外擴投資",
    modernDailyTip: "適合關起門來專心把內功與作品打磨到極致，靜待下一個開日釋放。",
  },
];

export const YANGZHAI_SANYAO_8_DB: YangzhaiSanyaoRule[] = [
  {
    ruleId: "SANYAO-01",
    comboName: "震門 × 離主 × 巽灶（木火通明・東四上格）",
    group: "東四宅配",
    starType: "生氣",
    classicalVerdict: "《陽宅三要》：東四三要相生通氣，主文昌聰慧、事業進取且家運和睦。",
    remedyOrLayoutTip: "玄關與書房保持明亮通風，適度以木質與暖光強化向上生氣。",
  },
  {
    ruleId: "SANYAO-02",
    comboName: "坎門 × 巽主 × 離灶（水木相生・東四清貴）",
    group: "東四宅配",
    starType: "延年",
    classicalVerdict: "《陽宅三要》：坎水生巽木、巽木助離明，主夫妻同心、財氣綿長。",
    remedyOrLayoutTip: "動線避免直沖臥室門，客廳以柔和曲線軟裝引氣聚財。",
  },
  {
    ruleId: "SANYAO-03",
    comboName: "乾門 × 坤主 × 兌灶（天地定位・西四厚福）",
    group: "西四宅配",
    starType: "延年",
    classicalVerdict: "《陽宅三要》：乾坤老父老母配兌金，主長壽穩健、家族實業根基深厚。",
    remedyOrLayoutTip: "大門與主臥保持端正簡潔，忌堆放雜物阻礙厚重土金之氣。",
  },
  {
    ruleId: "SANYAO-04",
    comboName: "艮門 × 兌主 × 乾灶（土金相生・西四聚財）",
    group: "西四宅配",
    starType: "生氣",
    classicalVerdict: "《陽宅三要》：艮土生兌乾二金，主蓄財穩當、長幼有序、貴人扶持。",
    remedyOrLayoutTip: "廚房爐灶保持潔淨無油垢，玄關可置陶瓷或石材擺件穩固財庫。",
  },
  {
    ruleId: "SANYAO-05",
    comboName: "東四門 × 西四主（門主相剋・五鬼／絕命警訊）",
    group: "東西混配（須化解）",
    starType: "五鬼",
    classicalVerdict: "《陽宅三要》：門主陰陽失配易生口舌奔波或睡眠不穩，須以「灶向／動線」通關。",
    remedyOrLayoutTip: "優先以屏風玄關緩衝入門直氣，並將主臥床頭調至本命吉方（生氣／天醫）。",
  },
  {
    ruleId: "SANYAO-06",
    comboName: "西四門 × 東四主（金木交戰・六煞耗氣）",
    group: "東西混配（須化解）",
    starType: "六煞",
    classicalVerdict: "《陽宅三要》：金木相戰易分心耗神，宜以「水元素」或柔和間接光通關化煞。",
    remedyOrLayoutTip: "走道與客廳交界保持整潔，避免銳角家具正對床位與書桌。",
  },
  {
    ruleId: "SANYAO-07",
    comboName: "灶壓凶方・火門向吉（《三要》化煞轉吉法）",
    group: "東四宅配",
    starType: "天醫",
    classicalVerdict: "《陽宅三要》秘訣：灶座宜壓於宅之凶方以鎮煞，灶口（開關朝向）迎向本命吉方以納福。",
    remedyOrLayoutTip: "現代廚房保持排煙順暢、水槽與爐具不緊貼對沖，即合「水火既濟」原則。",
  },
  {
    ruleId: "SANYAO-08",
    comboName: "門主同宮伏位（平穩守成・宜增動氣）",
    group: "西四宅配",
    starType: "伏位",
    classicalVerdict: "《陽宅三要》：伏位主安穩守成，然氣場偏靜，宜在生氣方位配置工作區或活水綠植提氣。",
    remedyOrLayoutTip: "書房與工作桌面朝向明亮採光側，適度增加自然光與綠植即可活絡事業動能。",
  },
];

const EAST_FOUR = new Set(["坎", "離", "震", "巽"]);

/**
 * Deterministic Daily Jianchu Officer (建除十二神) from Earthly Branch indices (0=子..11=亥)
 */
export function computeDailyJianchuOfficer(date: Date = new Date()): XiejiJianchuOfficer {
  // Approximate solar month branch (Feb=寅=2 .. Jan=丑=1) & deterministic day branch cycle from 2000-01-01 (戊午日 -> 午=6)
  const monthBranchIdx = (date.getMonth() + 1) % 12; // Jan(0)->1(丑), Feb(1)->2(寅)...
  const refUtc = Date.UTC(2000, 0, 1);
  const curUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((curUtc - refUtc) / 86400000);
  const dayBranchIdx = (((6 + diffDays) % 12) + 12) % 12;
  const officerIdx = (dayBranchIdx - monthBranchIdx + 12) % 12;
  return XIEJI_12_JIANCHU_DB[officerIdx] || XIEJI_12_JIANCHU_DB[0];
}

export function auditYangzhaiSanyao(mingTrigram: string, doorTrigram?: string): YangzhaiSanyaoRule {
  const isMingEast = EAST_FOUR.has(mingTrigram);
  const isDoorEast = doorTrigram ? EAST_FOUR.has(doorTrigram) : isMingEast;
  if (isMingEast && isDoorEast) {
    return mingTrigram === "離" || mingTrigram === "震" ? YANGZHAI_SANYAO_8_DB[0] : YANGZHAI_SANYAO_8_DB[1];
  }
  if (!isMingEast && !isDoorEast) {
    return mingTrigram === "乾" || mingTrigram === "坤" ? YANGZHAI_SANYAO_8_DB[2] : YANGZHAI_SANYAO_8_DB[3];
  }
  return isDoorEast ? YANGZHAI_SANYAO_8_DB[4] : YANGZHAI_SANYAO_8_DB[5];
}
