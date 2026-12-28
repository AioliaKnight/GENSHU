/**
 * 清代官修《協紀辨方書》建除十二神擇日原典 × 《陽宅三要》門主灶配卦斷訣資料庫
 *
 * 1. 《協紀辨方書》建除十二神（XIEJI-01..XIEJI-12）：
 *    依「月建地支」與「日辰地支」之順數差值 `(dayBranchIdx - monthBranchIdx + 12) % 12` 決定性推算每日建除值神。
 * 2. 《陽宅三要》門・主・灶東四／西四配卦（SANYAO-01..SANYAO-08）：
 *    清代趙九峰《陽宅三要》核心理法，檢核大門、主臥與爐灶（廚房）之八卦相生相剋格局。
 * 3. Plan B 就地加深：《欽定協紀辨方書》本原、義例、立成、宜忌與主要神煞原典條目（XIEJI_CORE_PASSAGES_DB）。
 *    原典底本：清・允祿等奉敕撰《欽定協紀辨方書》四庫本。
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

/** 《欽定協紀辨方書》本原／義例／立成／宜忌／神煞原典條目 */
export interface XiejiCorePassage {
  ruleId: string;
  title: string;
  category: "本原" | "義例" | "立成" | "宜忌" | "神煞";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const XIEJI_CORE_PASSAGES_DB: readonly XiejiCorePassage[] = [
  {
    ruleId: "XJBF-01",
    title: "本圖書原卦畫",
    category: "本原",
    citation: "《欽定協紀辨方書・卷一・本原》",
    classicalQuote: "朱子曰：本圖書，原卦畫。陰陽家者流，其亦衷諸此也。作本原。",
    plainInterpretation: "全書先把選擇之學收回到河圖洛書與卦畫，意思是神煞起例必須能回到較清楚的陰陽原理，避免只剩口訣堆疊。",
  },
  {
    ruleId: "XJBF-02",
    title: "正五行與二十四方位",
    category: "本原",
    citation: "《欽定協紀辨方書・卷二・本原》",
    classicalQuote: "圖外層所列為正針，乃二十四山之正位。後有雙山、洪範諸家，因名此為正五行。",
    plainInterpretation: "正針二十四山是方位的基準尺。雙山、洪範等後起之法可以參照，但先把正五行方位對準，後面的坐向才不會漂移。",
  },
  {
    ruleId: "XJBF-03",
    title: "義例先正其舛誤",
    category: "義例",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "選擇神煞古有建除、堪輿、叢辰諸家，顧其義不盡傳，起例尤多襲誤。今頗為蒐輯，擇其近理而雅馴者，加之解釋，正其舛誤，庶吉凶之義因例可尋，而不惑於世俗術數之說也。作義例。",
    plainInterpretation: "義例篇的工作是把神煞的名義與起例講清楚，並改正沿襲的錯誤。讀神煞時，先問它為什麼叫這個名字、從哪裡起，再談宜忌。",
  },
  {
    ruleId: "XJBF-04",
    title: "歲德為歲中德神",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "《曾門經》曰：歲德者，歲中德神也。十干之中，五為陽，五為陰。陽者君道也，陰者臣道也。君德自處，臣德從君也。《廣聖曆》曰：甲德在甲，乙德在庚，丙德在丙，丁德在壬，戊德在戊，己德在甲，庚德在庚，辛德在丙，壬德在壬，癸德在戊。",
    plainInterpretation: "歲德是該年天干系統裡的德神。陽年德在本年陽干，陰年則取所合或所從之干。擇日若遇歲德，古典視為可優先考慮的年神。",
  },
  {
    ruleId: "XJBF-05",
    title: "歲德合為歲德五合",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "《考原》曰：歲德合者，歲德五合之干是也。甲年在己，乙年在乙，丙年在辛，丁年在丁，戊年在癸，己年在己，庚年在乙，辛年在辛，壬年在丁，癸年在癸。故歲德屬陽，歲德合屬陰。",
    plainInterpretation: "歲德合是歲德的五合之干，與歲德一剛一柔。兩者常被並列為可用的年神，但仍要合看當日其他神煞的宜忌。",
  },
  {
    ruleId: "XJBF-06",
    title: "太歲與歲星相應",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "太歲者，歲星也。故木星十二年行一周天，一年行一次也。《周禮》馮相氏掌十有二歲。鄭康成註曰：歲謂太歲，歲星與日同次之月，斗所建之辰。",
    plainInterpretation: "太歲是一年的座標原點，與歲星、月建互相對應。後續歲破、大耗等神煞，都以這一年的太歲位置推出來。",
  },
  {
    ruleId: "XJBF-07",
    title: "歲破為太歲所衝",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "《廣聖曆》曰：歲破者，太歲所衝之辰也。其地不可興造、移徙、嫁娶、遠行。……《明時總要》曰：歲破者，子年在午，順行十二辰是也。",
    plainInterpretation: "歲破就是太歲對面那一支。古典把這一方位視為不宜大興土木或遠行的位置；日常使用時，至少避免把重大開工排在歲破方。",
  },
  {
    ruleId: "XJBF-08",
    title: "大耗居歲衝之地",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷三・義例》",
    classicalQuote: "《曆例》曰：大耗者，歲中虛耗之神也。所理之地不可營造倉庫、納財物。……曹震圭曰：大耗者，太歲擊衝破散之神也。物擊則破，衝則散，破散則耗也。",
    plainInterpretation: "大耗與歲破同在太歲對沖處，強調資源容易散失。涉及倉儲、收款、大額入帳時，宜另選較穩的日子與方位。",
  },
  {
    ruleId: "XJBF-09",
    title: "建除從月建起建",
    category: "義例",
    citation: "《欽定協紀辨方書・卷四・義例》",
    classicalQuote: "曆書曰：曆家以建除滿平定執破危成收開閉凡十二日，周而復始，觀所值以定趨避。每月交節則疊兩值日。其法從月建上起建，與斗杓所指相應。如正月建寅，則寅日起建，順行十二辰是也。",
    plainInterpretation: "建除十二神跟著月建走：該月建在哪一支，就從那一天起建，然後順行十二辰。交節時可能出現兩日同值，要按節氣交接處理。",
  },
  {
    ruleId: "XJBF-10",
    title: "建除不可執一而論",
    category: "宜忌",
    citation: "《欽定協紀辨方書・卷四・義例》",
    classicalQuote: "《考原》曰：按月建十二神，除危定執成開為吉，建破平收滿閉為凶。……大抵凡日吉神多則吉，凶神多則凶。又各視其神之宜忌以為趨避，亦未可以執一而論也。",
    plainInterpretation: "建除只是第一層篩選。同一日還疊著其他神煞，要看吉神凶神誰比較多、各自宜什麼忌什麼，不能只憑一個建除名字做決定。",
  },
  {
    ruleId: "XJBF-11",
    title: "天德為天之福德",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷五・義例》",
    classicalQuote: "《乾坤寶典》曰：天德者，天之福德也。所理之方、所值之日，可以興土功、營宮室。《堪輿經》曰：天德者，正月丁，二月坤，三月壬，四月辛，五月乾，六月甲，七月癸，八月艮，九月丙，十月乙，十一月巽，十二月庚。",
    plainInterpretation: "天德按月輪值，有時取天干、有時取四維卦。古典把天德所在之方與所值之日，視為較適合動土營造的窗口。",
  },
  {
    ruleId: "XJBF-12",
    title: "月德為月中德神",
    category: "神煞",
    citation: "《欽定協紀辨方書・卷五・義例》",
    classicalQuote: "《天寶曆》曰：月德者，月之德神也。取土修營宜向其方，宴樂上官利用其日。《曆例》曰：月德者，正五九月在丙，二六十月在甲，三七十一月在壬，四八十二月在庚。",
    plainInterpretation: "月德是月內的德神：寅午戌月在丙，亥卯未月在甲，申子辰月在壬，巳酉丑月在庚。修造、上官、宴樂等事，古典常優先看月德日。",
  },
  {
    ruleId: "XJBF-13",
    title: "立成使起例可覽",
    category: "立成",
    citation: "《欽定協紀辨方書・卷九・立成》",
    classicalQuote: "神煞之所由起，義例備矣。然各為一篇，不能一覽而盡其條理。……今將時憲書及月表所用吉凶神，另編立成，入萬年書外，而合通書萬年書歲月日時吉凶神煞，彙列成表，各分起例，以類相從，庶其例益明而其義亦從可知也。作立成。",
    plainInterpretation: "立成是把分散的起例收成表，方便按年、月、日、時查對。它不另創神煞，只讓義例篇的規則變成可核對的清單。",
  },
  {
    ruleId: "XJBF-14",
    title: "宜忌以情與力分合考訂",
    category: "宜忌",
    citation: "《欽定協紀辨方書・卷十・宜忌》",
    classicalQuote: "《易傳》曰：爻彖以情言，吉凶以情遷。神煞之有宜忌，情也。有其情即有其力，力有相勝，則其情隨之而變矣。舊曆宜忌多與神煞名義不合，且凡吉神所宜之事，一遇凶煞則無論輕重而概忌之，尤為未當。今即其情之愛惡與其力之大小分合考訂，然後趨避各當而取舍得宜。作宜忌。",
    plainInterpretation: "宜忌要按神煞名義與力量分層判斷。先核對這件事是否真的觸到該神，再比較吉神與凶神誰比較有力，然後決定進行或改期。",
  },
  {
    ruleId: "XJBF-15",
    title: "用事以事為綱",
    category: "宜忌",
    citation: "《欽定協紀辨方書・卷十一・用事》",
    classicalQuote: "選擇用事宜忌備矣。然鋪註萬年書則以事為經，以神為緯；選擇吉日時則以神為目，以事為綱。蓋鋪註以事序，而選擇由事起也。",
    plainInterpretation: "真正擇日是先問要做哪一件事，再回頭查哪些神煞對這件事有意義。離開具體事項，只羅列神煞名稱，容易失去輕重。",
  },
  {
    ruleId: "XJBF-16",
    title: "選擇有體有用",
    category: "本原",
    citation: "《欽定協紀辨方書・卷三十三・利用》",
    classicalQuote: "選擇之道有體有用。龍山方向之一定者，體也；年月日時之無定者，用也。補龍扶山、制凶助吉，以無定而合有定者，用之體也。作利用。",
    plainInterpretation: "方位格局相對固定，是體；年月日時不斷更換，是用。擇日是讓流動的時間去配合既有的空間條件，而非只看日課漂不漂亮。",
  },
  {
    ruleId: "XJBF-17",
    title: "年神月神須分層看",
    category: "義例",
    citation: "《欽定協紀辨方書・卷三十四・利用》",
    classicalQuote: "《選擇宗鏡》曰：年家神煞起例有八：一曰本年天干，二曰三合五行，三曰本年十二建星，四曰本年五虎遁，五曰本年納音，六曰四方，七曰納卦，八曰羊刃。凡神煞從此八者而起，則於其中又分輕重：大者避之，中者制之，小者以吉星照之而已。",
    plainInterpretation: "年神有八種起例，不可混為一談。先分清這顆神從天干、三合還是月建而來，再依輕重決定避開、制伏或用吉星扶助。",
  },
  {
    ruleId: "XJBF-18",
    title: "辨譌以免隨聲附和",
    category: "義例",
    citation: "《欽定協紀辨方書・卷三十六・辨譌》",
    classicalQuote: "術士好奇而嗜利，譌言繁興，此以為吉，彼以為凶，自漢褚少孫補《史記》已言之。況又經六代唐宋元明以來，其謬說又不知凡幾。二十四向而神煞盈千，六十甲子而術家盈百。以前民利用之具而成惑世誣民之書，不可不辨也。作辨譌。",
    plainInterpretation: "同一方位、同一甲子，後世常疊上互相矛盾的神煞。使用《協紀》時，優先採用官方辨正過的義例，對來路不明的俗忌保持距離。",
  },
];

export interface TianyuHanlongEntry {
  ruleId: string;
  book: "《天玉經》" | "《撼龍經》";
  title: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  modernSpaceTip: string;
}

/**
 * 唐・楊筠松《天玉經》×《撼龍經》四庫全書原典 12 條（kanripo/KR3g0024 & KR3g0021）
 * 補足二十四山三卦理氣、雌雄交媾與九星行龍之古典根基，並轉化為現代居家與動線佈局參照。
 */
export const TIANYUJING_HANLONG_12_DB: readonly TianyuHanlongEntry[] = [
  {
    ruleId: "TYHL-01",
    book: "《天玉經》",
    title: "江東一卦八神四個一",
    citation: "《天玉經・卷一・內傳上》",
    classicalQuote: "江東一卦從來吉，八神四個一。",
    plainInterpretation: "二十四山依方位與納氣分為三卦，江東一卦對應東方陽氣初升之序，講究氣口順暢、採光開闊。",
    modernSpaceTip: "居室東側與東南側宜保持窗明几淨、通風無雜物，利於清晨醒神與新計畫推進。",
  },
  {
    ruleId: "TYHL-02",
    book: "《天玉經》",
    title: "江西二卦排龍位",
    citation: "《天玉經・卷一・內傳上》",
    classicalQuote: "江西二卦排龍位，八神四個二。",
    plainInterpretation: "江西一卦對應西方收斂成實之氣，重視收口穩固與資源沉澱，與江東開展形成一動一靜的互補。",
    modernSpaceTip: "空間西側與西北側適合配置書櫃、收納櫃或主工作桌靠山，幫助專注收尾與成果落袋。",
  },
  {
    ruleId: "TYHL-03",
    book: "《天玉經》",
    title: "南北八神共一卦",
    citation: "《天玉經・卷一・內傳上》",
    classicalQuote: "南北八神共一卦，端的應無差。",
    plainInterpretation: "南北子午軸線屬水火既濟之主幹，只要動線與氣場彼此呼應，居所中軸便穩而不亂。",
    modernSpaceTip: "檢查家中南北向主走道是否筆直對沖或過於陰暗，加設柔光燈與緩衝屏風即可調和氣流。",
  },
  {
    ruleId: "TYHL-04",
    book: "《天玉經》",
    title: "二十四龍管三卦",
    citation: "《天玉經・卷一・內傳上》",
    classicalQuote: "二十四龍管三卦，莫與時師話，忽然識得便通仙，代代鼓駢闐。",
    plainInterpretation: "二十四山看似繁複，歸納起來離不開東西南北三卦陰陽交會，讀盤時先抓大局軸線再看細節分金。",
    modernSpaceTip: "規劃居家與辦公室時，先定好「動區（客廳／會議）」與「靜區（臥室／專注區）」兩大軸，再調單件擺設。",
  },
  {
    ruleId: "TYHL-05",
    book: "《天玉經》",
    title: "水上排龍點位裝",
    citation: "《天玉經・卷二・內傳中》",
    classicalQuote: "水上排龍點位裝，積粟萬餘倉；正神百步始成龍，水短便遭傷。",
    plainInterpretation: "古稱「山管人丁水管財」，水勢代表流動與動線，動線過急過短則氣難停駐，曲折舒緩方能聚氣。",
    modernSpaceTip: "大門玄關若一眼直穿陽台落地窗，可置矮櫃或綠植做視覺緩衝，讓回家節奏先慢下來。",
  },
  {
    ruleId: "TYHL-06",
    book: "《天玉經》",
    title: "識得父母三般卦",
    citation: "《天玉經・卷二・內傳中》",
    classicalQuote: "識得父母三般卦，便是真神路；北斗七星去打劫，離宮要相合。",
    plainInterpretation: "三元九運理氣講求天地人三盤相通，讓跨空間的採光、氣流與機能彼此呼應，形成順暢循環。",
    modernSpaceTip: "客廳、餐桌與書房三處核心生活場域宜維持一致的色溫與整潔度，減少切換場景時的疲勞感。",
  },
  {
    ruleId: "TYHL-07",
    book: "《天玉經》",
    title: "陰陽會合雌雄相應",
    citation: "《天玉經・卷三・內傳下》",
    classicalQuote: "坎離震兌四生四旺，乾坤艮巽四生四墓，南北東西陰陽會合之情盡於此矣。",
    plainInterpretation: "四正方位主生發與聚焦，四隅方位主承接與收束，好空間總在開放與包覆之間取得恰當比例。",
    modernSpaceTip: "工作書桌前宜留開闊視野、背後有實牆依托，即符合前明堂開展、後靠山安穩的陰陽平衡。",
  },
  {
    ruleId: "TYHL-08",
    book: "《撼龍經》",
    title: "九星行龍辨形勢",
    citation: "《撼龍經・卷一・總論九星》",
    classicalQuote: "須彌山是天地骨，中鎮天地為巨物。如人背脊與項梁，生出四肢龍突兀。",
    plainInterpretation: "形家風水先觀大勢骨幹：山脈走向如同屋宇的支撐結構，外局穩定比屋內瑣碎擺設更關鍵。",
    modernSpaceTip: "選屋或租屋時，優先觀察周邊街區採光、噪音、棟距與地形高低，外環境安穩勝過一切開運小物。",
  },
  {
    ruleId: "TYHL-09",
    book: "《撼龍經》",
    title: "貪狼生氣如筍拔",
    citation: "《撼龍經・卷一・貪狼星》",
    classicalQuote: "貪狼起頂圓而尖，端正清奇如竹筍，木星生氣主文昌與長養。",
    plainInterpretation: "貪狼屬木，象徵向上生長、清晰文思與生機盎然，對應空間中潔淨挺拔的視覺焦點。",
    modernSpaceTip: "書房與學習角落適合擺放一盆葉片向上的常綠植物與暖白護眼燈，營造清朗思緒。",
  },
  {
    ruleId: "TYHL-10",
    book: "《撼龍經》",
    title: "巨門厚重如方屏",
    citation: "《撼龍經・卷一・巨門星》",
    classicalQuote: "巨門端方如玉屏，四面平正土星形，主敦厚誠信與家業穩固。",
    plainInterpretation: "巨門屬土，象形端正厚實，代表信用、根基與長久承載力，最忌格局尖斜破碎。",
    modernSpaceTip: "客廳主沙發與餐桌宜選方正穩重線條、避免過多銳角反光，讓居家聚會氛圍踏實安心。",
  },
  {
    ruleId: "TYHL-11",
    book: "《撼龍經》",
    title: "武曲圓淨主決斷",
    citation: "《撼龍經・卷一・武曲星》",
    classicalQuote: "武曲圓淨如覆鐘，金氣凝肅無偏斜，主果敢執行與財庫有守。",
    plainInterpretation: "武曲屬金，強調簡潔俐落、邊界清楚，空間越少冗餘堆積，決策與執行越容易收斂聚焦。",
    modernSpaceTip: "定期清理桌面與財務文件抽屜，讓常用工具歸位固定，能顯著提升日常行動效率。",
  },
  {
    ruleId: "TYHL-12",
    book: "《撼龍經》",
    title: "左輔右弼護中宮",
    citation: "《撼龍經・卷二・輔弼星》",
    classicalQuote: "輔星如幞頭，弼星平鋪藏草蛇，專為正龍作護衛，使氣不散。",
    plainInterpretation: "輔弼二星扮演左右護持的角色，提醒好格局需要適度留白與動線緩衝，避免孤峰無依。",
    modernSpaceTip: "臥室床頭兩側保持對稱留白與柔和床頭燈，比過度塞滿大型櫃體更能帶來安穩睡眠。",
  },
];

