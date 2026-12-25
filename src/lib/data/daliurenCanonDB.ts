import type { ElementName } from "../types";

/**
 * MingLi Studio Classical Canon DB — 《大六壬指南》×《壬歸》
 * 1. Complete 12 Celestial Generals (十二天將：貴人～天后) Classical Canon
 * 2. Complete 9 Classical Methods (九宗門課體：賊克～返吟) Classical Canon
 * 3. Shared result types for the classical engine in `src/lib/engines/daliurenEngine.ts`
 * 4. Plan B 就地加深：《六壬大全》入手法／神將釋原典條目，以及《畢法賦》斷課心法。
 * 5. Package F：另立 BIFA_FU_HUNDRED_DB 收錄《畢法賦》百法全文；BIFA_FU_CORE_DB 仍維持 BIFF-01..12。
 * 原典底本：明・郭載騋校《六壬大全》四庫本；《畢法賦》宋・凌福之，見該書卷九、卷十。
 */

export interface DaLiuRenGeneral {
  index: number; // 0..11
  name: string;
  shortName: string;
  element: ElementName;
  auspiciousness: "大吉將" | "中吉將" | "平性將" | "謹慎將";
  domain: string;
  classicalNote: string;
  modernAdvice: string;
}

export const DALIUREN_12_GENERALS_DB: DaLiuRenGeneral[] = [
  { index: 0, name: "天乙貴人", shortName: "貴人", element: "土", auspiciousness: "大吉將", domain: "最高貴人・權威背書・逢凶化吉", classicalNote: "貴人為諸神之首，所臨之處百煞潛藏，最利謁貴、簽約與解厄。", modernAdvice: "主動聯絡關鍵決策者或長輩導師，容易獲得公開支持與破格資源。" },
  { index: 1, name: "騰蛇", shortName: "騰蛇", element: "火", auspiciousness: "謹慎將", domain: "虛驚焦慮・反覆變卦・多夢奇想", classicalNote: "騰蛇主虛驚怪異、牽纏不安，看似險象環生實則多為心理恐慌。", modernAdvice: "先查證事實數據、別被情緒與傳言嚇住，冷靜拆解即破虛驚。" },
  { index: 2, name: "朱雀", shortName: "朱雀", element: "火", auspiciousness: "平性將", domain: "文書合約・演說傳播・口舌是非", classicalNote: "朱雀為羽蟲文書之神，生旺主喜訊錄取與名聲，克害防口舌官非。", modernAdvice: "極利發表、提案、談判與考試；關鍵共識務必以書面留痕防誤解。" },
  { index: 3, name: "六合", shortName: "六合", element: "木", auspiciousness: "大吉將", domain: "合作結盟・媒合交易・姻緣和美", classicalNote: "六合為和合之神，主合夥交易、婚姻介紹、私下成事極順。", modernAdvice: "最佳談判成交與異業聯名窗口！善用中介橋樑與雙贏條件加速定案。" },
  { index: 4, name: "勾陳", shortName: "勾陳", element: "土", auspiciousness: "謹慎將", domain: "遲滯拖延・不動產田土・僵持爭執", classicalNote: "勾陳主戰鬥勾連、田土遲滯，凡事易反覆拉鋸、進度偏慢。", modernAdvice: "預留充裕緩衝期、別期待速戰速決，優先處理房產與合約邊界。" },
  { index: 5, name: "青龍", shortName: "青龍", element: "木", auspiciousness: "大吉將", domain: "正財進祿・喜慶啟動・貴人財源", classicalNote: "青龍為第一財喜吉將，主財帛豐隆、升遷喜事、啟動大計皆吉。", modernAdvice: "大膽啟動核心計畫、商務報價與長期投資，正財與喜訊雙至。" },
  { index: 6, name: "天空", shortName: "天空", element: "土", auspiciousness: "平性將", domain: "空談畫餅・創意玄思・落空警戒", classicalNote: "天空主奏書空亡、虛而不實，求實利防落空，唯利創意與宗教哲思。", modernAdvice: "所有口頭承諾必須核實籌碼與訂金；若從事創意策劃反而靈感極佳。" },
  { index: 7, name: "白虎", shortName: "白虎", element: "金", auspiciousness: "謹慎將", domain: "雷厲風行・突發變故・血光破耗", classicalNote: "白虎主威權急驟、道路血光與剛猛衝突，見吉化反主大權與雷霆效率。", modernAdvice: "行車運動留意安全、避免正面衝突；把強大氣勢用於果斷斷捨離與攻堅。" },
  { index: 8, name: "太常", shortName: "太常", element: "土", auspiciousness: "大吉將", domain: "衣食酒宴・品牌美譽・穩定正財", classicalNote: "太常為衣冠酒食禮儀之神，主宴請貴賓、榮譽認證與穩定進財。", modernAdvice: "適合客戶餐敘、品牌發布會、申請專業獎項與經營高質感人脈。" },
  { index: 9, name: "玄武", shortName: "玄武", element: "水", auspiciousness: "謹慎將", domain: "暗中盤算・資訊不透明・防詐防漏", classicalNote: "玄武主盜賊暗昧、私下運作與欺瞞，務必防範暗坑與資訊差。", modernAdvice: "加強資安與帳目稽核、提高警覺；若做幕後研究與低調佈局則反而得利。" },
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
  fourClassesSummary?: string;
  zongmenExplanation?: string;
  classicalCitation?: {
    citationLabel: string;
    bookTitle: string;
    originalText: string;
    plainReading: string;
  };
  bifaFuPassages?: Array<{
    canon?: string;
    citation?: string;
    bridge?: string;
    action?: string;
    fallbackText?: string;
  }>;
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

/** 《大六壬指南・卷一・心印賦》與《六壬大全》補充條目。既有十二入手法與十二畢法長度不變。 */
export const DALIUREN_ZHINAN_CORE_DB: readonly DaLiuRenClassicalPassage[] = [
  {
    ruleId: "DLZN-01",
    title: "入式先明日辰",
    citation: "《大六壬指南・卷一・心印賦》",
    classicalQuote: "六壬如入，先明日辰。以月將加占時之上，視陰陽為四課之分。賊克為初用之始，相因作中末之身。",
    plainInterpretation: "起課先定日干支，再以月將加占時布四課。有克則取初傳，中末依地盤遞進。",
  },
  {
    ruleId: "DLZN-02",
    title: "克多則比用涉害",
    citation: "《大六壬指南・卷一・心印賦》",
    classicalQuote: "克多比用、涉害。無克是以遙嗔。夫昴星當俯仰於酉上，若別責取干支之合神。伏反以刑沖為定，八專以逆順為真。",
    plainInterpretation: "克多時先比用，再涉害。無克才走遙克、昴星、別責。伏吟返吟看刑沖，八專看干支是否同位。",
  },
  {
    ruleId: "DLZN-03",
    title: "天乙居中後六前五",
    citation: "《大六壬指南・卷一・心印賦》",
    classicalQuote: "天乙居中，後六前五。",
    plainInterpretation: "貴人定位之後，前五後六排出十二天將。先找到貴人順逆，後面的將才有位置。",
  },
  {
    ruleId: "DLZN-04",
    title: "月將為日躔過宮",
    citation: "《大六壬指南・卷一・心印賦注》",
    classicalQuote: "月將即日宿太陽也。正月雨水後日躔娵訾之次入亥宮，乃登明將也。每以此值月之將而加來人所占之正時上，順布十二宮辰，即天盤也。",
    plainInterpretation: "月將隨太陽過宮移動，名稱隨節氣更換。起課時把當月月將加在占時上，天盤才轉得起來。",
  },
  {
    ruleId: "DLZN-05",
    title: "四課分陰陽",
    citation: "《大六壬指南・卷一・心印賦注》",
    classicalQuote: "天干陽也，干上得者曰日。地支陰也，支上得者曰辰。干上陽神為第一課，干上陰神為第二課，支上陽神為第三課，支上陰神為第四課。",
    plainInterpretation: "四課是日上兩層、辰上兩層。讀課先分清哪一層代表自己、哪一層代表所問之事。",
  },
  {
    ruleId: "DLZN-06",
    title: "重審元首以克為用",
    citation: "《大六壬指南・卷一・心印賦注》",
    classicalQuote: "若有一下克其上神者，雖有二三之上克下不論矣，名曰重審課；若四課中並無下克，唯一上神克下，取而用之名曰元首課。",
    plainInterpretation: "下賊上為重審，只有上克下為元首。先找唯一或最先成立的克，初傳才站得住。",
  },
  {
    ruleId: "DLZN-07",
    title: "晝夜貴人起例",
    citation: "《六壬大全・卷一・貴人》",
    classicalQuote: "甲戊庚牛羊，乙己鼠猴鄉，丙丁豬雞位，壬癸兔蛇藏，六辛逢馬虎，此是貴人方。",
    plainInterpretation: "天乙貴人依日干取兩位，再分晝夜。先定貴人，十二天將才排得下去。",
  },
  {
    ruleId: "DLZN-08",
    title: "三傳為事之始終",
    citation: "《六壬大全・卷一・入手法》",
    classicalQuote: "初傳之上名中次，中上加臨是末居。三傳既定天盤將，此是入式法第一。",
    plainInterpretation: "初傳看起因，中傳看過程，末傳看收束。三傳定了，再配天將看人事色彩。",
  },
];

/** 《畢法賦》百法全表。既有 BIFA_FU_CORE_DB 維持 BIFF-01..12 十二條不變。 */
export const BIFA_FU_HUNDRED_DB: readonly DaLiuRenClassicalPassage[] = [
  {
    ruleId: "BIFF100-01",
    title: "前後引從陞遷吉",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "前後引從陞遷吉。夫前引後從格者有二等：如遇初傳居干前為引，末傳居干後為從，值此格者必陞擢官職；又如遇初傳居支前為引，末傳居支後為從，值此格者宜遷修家宅。",
    plainInterpretation: "初末傳把日干或日支夾在中間，像前後有人引路。問仕進多看成有人提攜；問家宅則偏向搬遷修整的時機。",
  },
  {
    ruleId: "BIFF100-02",
    title: "首尾相見始終宜",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "首尾相見始終宜。謂干上有旬尾、支上有旬首，名周而復始格，亦名一旬周遍格。凡值此者，占事不脫，所謀皆成。",
    plainInterpretation: "干上見旬尾、支上見旬首，事情容易繞回原點再完成。適合把未竟之事收束，不宜用來問徹底解散。",
  },
  {
    ruleId: "BIFF100-03",
    title: "簾幕貴人高甲第",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "簾幕貴人高甲第。簾幕官者，晝占乃夜貴，夜占乃晝貴。如占科目，專視此神臨於占人年命之上，或臨日干上。",
    plainInterpretation: "簾幕貴人是晝夜貴人互換後的考試、文書之象。問考核、升等、公開評選時，看此神有沒有臨年命或日干。",
  },
  {
    ruleId: "BIFF100-04",
    title: "催官使者赴官期",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "催官使者赴官期。縱是遠缺，必催速赴任也。如催官使者空亡，又是虛信，或被遣差。",
    plainInterpretation: "出現催官之象時，職務或行程常被往前推。若同時空亡，消息可能只是催促、尚未落實，宜再核對正式文件。",
  },
  {
    ruleId: "BIFF100-05",
    title: "六陽數足須公用",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "六陽數足須公用。六陽格謂支干四課三傳皆居六陽之位。凡占皆利公幹而不利私謀。",
    plainInterpretation: "課傳純陽時，事情適合公開辦理、走正式程序。私下運作較不易見效，宜把流程攤在可核對的場合。",
  },
  {
    ruleId: "BIFF100-06",
    title: "六陰相繼儘昏迷",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "六陰相繼儘昏迷。六陰格謂課傳皆居六陰之位。凡占利陰謀私幹，不利公聞。",
    plainInterpretation: "陰氣相繼時，資訊較不明，公開場合容易說不清。宜放慢、先把事實問清楚，再決定要不要攤開。",
  },
  {
    ruleId: "BIFF100-07",
    title: "旺祿臨身徒妄作",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "旺祿臨身徒妄作。謂日之祿神又作日之旺神臨於干上者，切不可捨此而別謀動作。",
    plainInterpretation: "日祿又逢旺氣臨身時，眼前已有可守的位置。此時另起爐灶，往往把現成資源放下，宜先把本位做穩。",
  },
  {
    ruleId: "BIFF100-08",
    title: "權攝不正祿臨支",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "權攝不正祿臨支。祿臨支上，權攝不正，宜守舊職，不可妄求遷轉。",
    plainInterpretation: "祿神落到日支，權責容易名實不符。適合把現職做扎實，不宜急著爭一個尚未坐穩的位置。",
  },
  {
    ruleId: "BIFF100-09",
    title: "避難逃生須棄舊",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "避難逃生須棄舊。三傳既無所益，不免只就干上而受生，乃應避難而逃生之語。",
    plainInterpretation: "舊局已難再修時，與其死守，不如換一條還有生路的做法。重點在辨認哪一段已經走不通，把力氣轉到還能成形的地方。",
  },
  {
    ruleId: "BIFF100-10",
    title: "朽木難雕別作為",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "朽木難雕別作為。舊事已壞，不可再雕，宜改圖別事。",
    plainInterpretation: "材料或關係已難再修時，繼續雕琢只會耗時。宜承認現況，把資源轉到還能成形的新題目。",
  },
  {
    ruleId: "BIFF100-11",
    title: "眾鬼雖彰全不畏",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "眾鬼雖彰全不畏。鬼多不畏，須看有無制鬼之神。",
    plainInterpretation: "表面壓力很多時，先分辨哪些是真正克日的力量。把來源拆開，焦慮會下降，對策也比較具體。",
  },
  {
    ruleId: "BIFF100-12",
    title: "須憂狐假虎威儀",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "須憂狐假虎威儀。鬼雖不親克，而乘凶將假勢，亦須防之。",
    plainInterpretation: "有些壓力本身不重，卻借他人聲勢張揚。宜核對真正拍板的人是誰，避免被轉述嚇住。",
  },
  {
    ruleId: "BIFF100-13",
    title: "鬼賊當時無畏忌",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "鬼賊當時無畏忌。鬼臨旺相當時，其勢方張；若休囚則力減。",
    plainInterpretation: "克日之神若正當令，阻力較實；若已休囚，威脅會隨時間下降。先看時令，再決定要硬扛還是等待。",
  },
  {
    ruleId: "BIFF100-14",
    title: "傳財太旺返財虧",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "傳財太旺返財虧。財多身弱，反為財所困。",
    plainInterpretation: "財星過旺而自身承接不足時，機會看起來很多，真正能收下的卻有限。宜先估自己的時間與現金流。",
  },
  {
    ruleId: "BIFF100-15",
    title: "脫上逢脫防虛詐",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "脫上逢脫防虛詐。脫氣疊見，事多虛耗，防人欺瞞。",
    plainInterpretation: "一路脫氣時，承諾與進度容易被抽空。此時追問細節不如先停看，確認對方與資源是否還在。",
  },
  {
    ruleId: "BIFF100-16",
    title: "空上逢空事莫追",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "空上逢空事莫追。空亡又見空亡，所謀難就，不宜再追。",
    plainInterpretation: "層層落空時，再追往往只增加成本。宜把未兌現的條件寫下來，等填實或換旬再議。",
  },
  {
    ruleId: "BIFF100-17",
    title: "進茹空亡宜退步",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "進茹空亡宜退步。進連茹而值空亡，前進無功，宜退守。",
    plainInterpretation: "看起來可以往前連進，但前方落空。此時退一步整理條件，比硬闖更省力。",
  },
  {
    ruleId: "BIFF100-18",
    title: "腳踏空亡進用宜",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "腳踏空亡進用宜。退步傳全值空亡，既退遇空，宜進而不宜退。",
    plainInterpretation: "退路本身也落空時，再退沒有著落。宜改為小步前進，把下一步做成可驗證的動作。",
  },
  {
    ruleId: "BIFF100-19",
    title: "胎財生氣妻懷孕",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "胎財生氣妻懷孕。胎神作財，又逢生氣，占孕多應。",
    plainInterpretation: "問生育或新計畫萌芽時，胎財又見生氣，象徵事情正在成形。宜做好照護與準備，不宜過度催促。",
  },
  {
    ruleId: "BIFF100-20",
    title: "胎財死氣損胎推",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "胎財死氣損胎推。胎神乘死氣，占孕須慎，宜安胎調養。",
    plainInterpretation: "胎財逢死氣時，新芽較脆弱。宜減少折騰、先穩環境，把檢查與休息排進行程。",
  },
  {
    ruleId: "BIFF100-21",
    title: "交車相合交關利",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "交車相合交關利。干支交互相合，主交易、往來、媒合可成。",
    plainInterpretation: "干支交車相合，雙方條件容易對上。適合簽約、互換資源，但仍要把細節寫清楚。",
  },
  {
    ruleId: "BIFF100-22",
    title: "上下相合兩心齊",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "上下相合兩心齊。上下神將相合，主彼此同心，謀事可協。",
    plainInterpretation: "上下相合時，人與事的節奏較一致。適合把分散意見收成同一個版本再推進。",
  },
  {
    ruleId: "BIFF100-23",
    title: "彼求我事支傳干",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "彼求我事支傳干。初傳從支上發用傳入干上，主他人來求我。",
    plainInterpretation: "傳從支走到干，多半是對方先伸手。宜先聽清對方要什麼，再決定給多少。",
  },
  {
    ruleId: "BIFF100-24",
    title: "我求彼事干傳支",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "我求彼事干傳支。初傳從干上發用傳入支上，主我去求人。",
    plainInterpretation: "傳從干走到支，多半是自己要向外求。宜準備好條件與備案，避免把成敗全押在對方一句話。",
  },
  {
    ruleId: "BIFF100-25",
    title: "金日逢丁凶禍動",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "金日逢丁凶禍動。庚辛日見丁神發動，主事有驚擾變動。",
    plainInterpretation: "金日見丁，事情容易突然被推動。宜預留應變時間，先確認變動來源再調整計畫。",
  },
  {
    ruleId: "BIFF100-26",
    title: "水日逢丁財動之",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "水日逢丁財動之。壬癸日見丁神，主財帛、文書有動。",
    plainInterpretation: "水日見丁，財務或文件較容易啟動。適合核對帳目與合約進度，把異動記下來。",
  },
  {
    ruleId: "BIFF100-27",
    title: "傳財化鬼財休覓",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "傳財化鬼財休覓。財傳化成克身之鬼，求財反招負擔。",
    plainInterpretation: "財傳化成克身之鬼時，這筆利益後面跟著代價。問求財宜把後續責任一起算進去。",
  },
  {
    ruleId: "BIFF100-28",
    title: "傳鬼化財財險危",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "傳鬼化財財險危。鬼傳化財，先難後得，過程帶風險。",
    plainInterpretation: "鬼傳化財是先難後得。可以做，但要把風險上限先講清楚，避免中途才發現代價過高。",
  },
  {
    ruleId: "BIFF100-29",
    title: "眷屬豐盈居狹宅",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "眷屬豐盈居狹宅。人多宅狹，宜遷寬或調整居住配置。",
    plainInterpretation: "人多空間少時，摩擦多半來自配置而非感情本身。宜重新分配空間與家務，必要時考慮搬遷。",
  },
  {
    ruleId: "BIFF100-30",
    title: "屋宅寬廣致人衰",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "屋宅寬廣致人衰。宅大人少，氣散難聚，宜收斂人口與開支。",
    plainInterpretation: "空間過大而人手不足時，維護成本會吃掉力氣。宜縮小使用範圍，把資源集中在真正有人住、有人管的區塊。",
  },
  {
    ruleId: "BIFF100-31",
    title: "三傳遞生人舉薦",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "三傳遞生人舉薦。三傳依次相生，主有人層層引薦。",
    plainInterpretation: "三傳一路相生，人事上容易出現接力幫忙。適合請中間人引見，並把感謝與回報說清楚。",
  },
  {
    ruleId: "BIFF100-32",
    title: "三傳互剋眾人欺",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "三傳互剋眾人欺。三傳互相克賊，主人情不和、互相掣肘。",
    plainInterpretation: "三傳互克時，合作容易各說各話。宜先訂共同規則，減少多方同時施壓。",
  },
  {
    ruleId: "BIFF100-33",
    title: "有始無終難變易",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "有始無終難變易。課傳見始不見終，事難改圖，宜慎始。",
    plainInterpretation: "開頭清楚、收尾無力時，中途改方向更難。宜在啟動前就把結束條件寫下來。",
  },
  {
    ruleId: "BIFF100-34",
    title: "苦去甘來樂裏悲",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "苦去甘來樂裏悲。先難後易，或樂中藏憂，須看中末傳。",
    plainInterpretation: "事情常先苦後甘，也可能在順利時埋下後患。宜同時看中傳與末傳，避免只慶祝開頭。",
  },
  {
    ruleId: "BIFF100-35",
    title: "人宅受脫俱招盜",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "人宅受脫俱招盜。干支皆乘脫氣，人宅俱耗，防失竊與漏財。",
    plainInterpretation: "人與宅都在脫氣時，精神與財物都容易被抽走。宜先補睡眠、門禁與帳目，再談擴張。",
  },
  {
    ruleId: "BIFF100-36",
    title: "干支皆敗勢傾頹",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "干支皆敗勢傾頹。干支皆臨敗地，底盤偏軟，宜先固本。",
    plainInterpretation: "人與事所坐的位置都落到敗地，底盤偏軟。宜先補根基、減少同時展開的戰線，再談推進。",
  },
  {
    ruleId: "BIFF100-37",
    title: "末助初兮三等論",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "末助初兮三等論。末傳生助初傳，事有後勁；若克初則後段受阻。",
    plainInterpretation: "末傳若回頭幫助初傳，事情後段有人接手；若末傳克初，收尾會打折。宜把最後一棒的負責人先定好。",
  },
  {
    ruleId: "BIFF100-38",
    title: "閉口卦體兩般推",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "閉口卦體兩般推。旬尾加干或發用，主閉口、不言、資訊不通。",
    plainInterpretation: "閉口之象出現時，關鍵資訊還沒說出口。宜改用書面提問，給對方一個不必當面為難的回答方式。",
  },
  {
    ruleId: "BIFF100-39",
    title: "太陽照武宜擒賊",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "太陽照武宜擒賊。太陽加臨玄武，暗昧得明，失物可尋。",
    plainInterpretation: "暗處被照亮時，適合查帳、找失物、把隱情攤開。宜趁資訊還清楚時一次核對完畢。",
  },
  {
    ruleId: "BIFF100-40",
    title: "后合占婚豈用媒",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "后合占婚豈用媒。天后、六合入課傳，婚嫁、媒合之象已明。",
    plainInterpretation: "問合作或婚盟時，后合入傳代表雙方已有接近之意。宜直接談條件，不必再繞太多中間人。",
  },
  {
    ruleId: "BIFF100-41",
    title: "富貴干支逢祿馬",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "富貴干支逢祿馬。干支上見祿神、驛馬，主名利、遷動可期。",
    plainInterpretation: "祿馬臨干支，升遷或移動的條件較齊。宜把行程與職權一起確認，避免只聽到好消息卻沒有配套。",
  },
  {
    ruleId: "BIFF100-42",
    title: "尊崇傳內遇三奇",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "尊崇傳內遇三奇。三傳見甲戊庚或乙丙丁等三奇，主遇尊長提攜。",
    plainInterpretation: "三奇入傳時，容易得到位階較高者的支持。宜準備一份清楚的簡報，讓對方有理由替你說話。",
  },
  {
    ruleId: "BIFF100-43",
    title: "害貴訟直作曲斷",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "害貴訟直作曲斷。貴人受克害，雖理直亦恐被曲斷。",
    plainInterpretation: "貴人自己受制時，即使道理在你這邊，結果也可能被打折。宜補齊證據，並準備第二條申訴路徑。",
  },
  {
    ruleId: "BIFF100-44",
    title: "課傳俱貴轉無依",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "課傳俱貴轉無依。滿盤貴人而無專主，反無人真正負責。",
    plainInterpretation: "貴人太多時，人人可幫忙、卻無人拍板。宜指定一位窗口，把請求收成單一窗口。",
  },
  {
    ruleId: "BIFF100-45",
    title: "晝夜貴加求兩貴",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "晝夜貴加求兩貴。晝夜貴人皆臨，宜分頭請託，但仍須看空克。",
    plainInterpretation: "晝夜貴人都出現時，可同時請兩路人脈。仍要確認對方是否有空、是否受制，避免兩邊都答應卻都沒做成。",
  },
  {
    ruleId: "BIFF100-46",
    title: "貴人蹉跌事參差",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "貴人蹉跌事參差。貴人不得地或臨空克，助力來得不整齊。",
    plainInterpretation: "貴人站不穩時，幫忙會遲到或打折。宜把時程放寬，並準備沒有貴人也能推進的備案。",
  },
  {
    ruleId: "BIFF100-47",
    title: "貴雖坐獄宜臨干",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "貴雖坐獄宜臨干。貴人雖臨墓獄，若臨日干，仍可告貴。",
    plainInterpretation: "貴人處境不佳，但只要臨到自己身上，仍有開口的空間。宜禮貌而具體地提出請求，不必因對方忙碌就放棄。",
  },
  {
    ruleId: "BIFF100-48",
    title: "鬼乘天乙乃神祇",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "鬼乘天乙乃神祇。日鬼乘貴人，事關尊長、制度或信仰層面的壓力。",
    plainInterpretation: "壓力來自制度或長輩時，硬碰硬效果有限。宜先理解規則，再在規則內找轉圜。",
  },
  {
    ruleId: "BIFF100-49",
    title: "兩貴受剋難干貴",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "兩貴受剋難干貴。晝夜貴人皆受克，切不可告貴用事。",
    plainInterpretation: "兩位貴人都自身難保時，再請託只會添麻煩。宜先把事情做成對方容易答應的小請求，或改找其他窗口。",
  },
  {
    ruleId: "BIFF100-50",
    title: "二貴皆空虛喜期",
    citation: "《六壬大全・卷九・畢法賦》",
    classicalQuote: "二貴皆空虛喜期。晝夜貴人皆空，先允後變，喜信恐不實。",
    plainInterpretation: "貴人落空時，口頭答應不一定落地。宜等書面確認，並把慶祝留到條件真正到位之後。",
  },
  {
    ruleId: "BIFF100-51",
    title: "魁度天門關隔定",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "魁度天門關隔定。謂戌為天魁，亥為天門。凡戌加亥為用者，凡占謀用皆被阻隔。",
    plainInterpretation: "戌加亥發用，事情多半卡在關口：等人、等文件、等對方回音。宜把等待本身排進行程，避免把延誤誤判成拒絕。",
  },
  {
    ruleId: "BIFF100-52",
    title: "罡塞鬼戶任謀為",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "罡塞鬼戶任謀為。謂辰為天罡，寅為鬼戶。凡辰加寅為罡塞鬼門，眾鬼不得窺覷。",
    plainInterpretation: "關口被堵住時，外界干擾進不來。適合低調完成內部事務，不宜大張旗鼓對外宣告。",
  },
  {
    ruleId: "BIFF100-53",
    title: "兩蛇夾墓凶難免",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "兩蛇夾墓凶難免。墓神夾於兩蛇之間，事多纏繞，宜尋沖破之神。",
    plainInterpretation: "事情被反覆纏住時，先找能沖開卡住點的人或條件。宜把最緊的那個結先解開，其餘再排。",
  },
  {
    ruleId: "BIFF100-54",
    title: "虎視逢虎力難施",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "虎視逢虎力難施。虎視課中天將又乘白虎，前後受逼，宜守不宜攻。",
    plainInterpretation: "內外都在緊繃時，再加力只會更僵。宜先停攻、保護核心，等壓力下降再談推進。",
  },
  {
    ruleId: "BIFF100-55",
    title: "所謀多拙逢羅網",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "所謀多拙逢羅網。干支各乘前一辰，身宅俱被網羅，止利守己。",
    plainInterpretation: "計畫被層層條件罩住時，越動越纏。宜先守住現有成果，等網眼鬆開再動。",
  },
  {
    ruleId: "BIFF100-56",
    title: "天網自裹己招非",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "天網自裹己招非。本命作日墓，或墓神覆日，多是自己把路走窄。",
    plainInterpretation: "困局若來自自己先前的決定，先承認哪一步把選項收窄了。宜從可改的那一條開始鬆綁。",
  },
  {
    ruleId: "BIFF100-57",
    title: "費有餘而得不足",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "費有餘而得不足。所費者多，所得者少，宜計算成本。",
    plainInterpretation: "投入看起來很多、回收卻有限時，先把帳算清楚。宜砍掉報酬不成比例的項目。",
  },
  {
    ruleId: "BIFF100-58",
    title: "用破身心無所歸",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "用破身心無所歸。用神被克破，身心無所依，宜先求安頓。",
    plainInterpretation: "主線被打斷時，人容易失去方向。宜先安頓作息與現金流，再重新選定一條可走的路。",
  },
  {
    ruleId: "BIFF100-59",
    title: "華蓋覆日人昏晦",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "華蓋覆日人昏晦。華蓋覆日，心思不明，宜靜養、不宜躁進。",
    plainInterpretation: "判斷被疲勞或雜訊蓋住時，先休息、再決策。宜把重大簽字延到頭腦清楚的時段。",
  },
  {
    ruleId: "BIFF100-60",
    title: "太陽射宅屋光輝",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "太陽射宅屋光輝。太陽照宅，家宅、公開事務較易明朗。",
    plainInterpretation: "光線進來時，適合整理環境、公開說明進度。宜趁資訊透明時把該講的話講完。",
  },
  {
    ruleId: "BIFF100-61",
    title: "干乘墓虎無占病",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "干乘墓虎無占病。日干上乘墓又乘白虎，問病宜慎，先求醫檢。",
    plainInterpretation: "身體訊號偏重時，占辭只作提醒，不作診斷。宜盡快做正規檢查，並減少硬撐。",
  },
  {
    ruleId: "BIFF100-62",
    title: "支乘墓虎有伏屍",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "支乘墓虎有伏屍。日支上乘墓虎，家宅、舊事有未了，宜清理環境。",
    plainInterpretation: "舊問題壓在居所或團隊底層時，表面平靜不代表沒事。宜把積壓的維修、合約或人事一次盤點。",
  },
  {
    ruleId: "BIFF100-63",
    title: "彼此全傷防兩損",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "彼此全傷防兩損。干支俱被克傷，雙方都受傷，宜停戰協商。",
    plainInterpretation: "兩邊都在耗損時，再爭勝負只會一起下滑。宜先停火，找出雙方都能接受的最小方案。",
  },
  {
    ruleId: "BIFF100-64",
    title: "夫妻蕪淫各有私",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "夫妻蕪淫各有私。干支互克又見淫泆之象，關係界線不清。",
    plainInterpretation: "關係裡若各有隱瞞，信任會先裂開。宜把期待、金錢與界線攤開談，必要時請公正第三方。",
  },
  {
    ruleId: "BIFF100-65",
    title: "干墓併關人宅廢",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "干墓併關人宅廢。日干入墓又逢關隔，人宅俱滯，宜先開一條出路。",
    plainInterpretation: "人與居所都被關住時，先打開一扇窗：處理一件最小的待辦。宜避免同時推動多件大事。",
  },
  {
    ruleId: "BIFF100-66",
    title: "支墳財併旅程稽",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "支墳財併旅程稽。財入支墓，出行、財路遲滯，宜改期或改道。",
    plainInterpretation: "錢與行程一起卡住時，硬出發成本更高。宜改期、改路線，或先把款項與證件核對清楚。",
  },
  {
    ruleId: "BIFF100-67",
    title: "受虎剋神為病症",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "受虎剋神為病症。病符或克神乘白虎，身體負荷上升，宜就醫調養。",
    plainInterpretation: "身體警訊出現時，先休息與檢查。宜把工作量降下來，避免用意志力硬扛。",
  },
  {
    ruleId: "BIFF100-68",
    title: "制鬼之位乃良醫",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "制鬼之位乃良醫。能克制日鬼之神，即是解厄之處。",
    plainInterpretation: "找到能制衡壓力的人或方法，就是藥。宜把資源投在真正能克制問題的那一點上。",
  },
  {
    ruleId: "BIFF100-69",
    title: "虎乘遁鬼殃非淺",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "虎乘遁鬼殃非淺。白虎乘遁干之鬼，暗中壓力較重，宜提高警覺。",
    plainInterpretation: "表面看不見的阻力更耗神。宜把風險寫成清單，逐項核對，而不是只憑感覺擔心。",
  },
  {
    ruleId: "BIFF100-70",
    title: "鬼臨三四訟災隨",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "鬼臨三四訟災隨。日鬼臨第三、第四課，口舌、程序糾紛較易出現。",
    plainInterpretation: "程序與文書容易起爭執時，先把往來紀錄留好。宜避免口頭承諾，改用可追溯的文字。",
  },
  {
    ruleId: "BIFF100-71",
    title: "病符剋宅全家患",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "病符剋宅全家患。病符臨宅，家人作息互相影響，宜一起調整。",
    plainInterpretation: "一個人的疲勞會傳到全家或全隊。宜一起調整作息與分工，而不是只要求某一個人撐住。",
  },
  {
    ruleId: "BIFF100-72",
    title: "喪吊全逢掛縞衣",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "喪吊全逢掛縞衣。喪門、吊客入課，宜節哀、探問、減少喜慶鋪張。",
    plainInterpretation: "遇到哀弔之事，行程宜收斂。宜把探問與協助做實，暫緩張揚的宴樂安排。",
  },
  {
    ruleId: "BIFF100-73",
    title: "前後逼迫難進退",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "前後逼迫難進退。前後皆受迫，進退失據，宜先找側門。",
    plainInterpretation: "前後都走不通時，直線思考會卡住。宜改問：有沒有第三條較慢但走得通的路。",
  },
  {
    ruleId: "BIFF100-74",
    title: "空空如也事休追",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "空空如也事休追。課傳盡空，所問無實，不宜再追。",
    plainInterpretation: "整盤落空時，再追只是消耗。宜把問題改寫成可驗證的小目標，等填實再問。",
  },
  {
    ruleId: "BIFF100-75",
    title: "賓主不投形在上",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "賓主不投形在上。干支上神不和，主客表面應對、底下不合。",
    plainInterpretation: "主客之氣不投時，表面客氣、底下防備。合作前把權責、時程與退出條件寫清楚，比急著成交更穩。",
  },
  {
    ruleId: "BIFF100-76",
    title: "彼此猜忌害相隨",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "彼此猜忌害相隨。干支相害，互相猜疑，宜先釋疑再共事。",
    plainInterpretation: "彼此猜忌時，小事也會被放大。宜先核對一件具體事實，用行動降低猜疑。",
  },
  {
    ruleId: "BIFF100-77",
    title: "互生俱生凡事益",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "互生俱生凡事益。干支互相生扶，人事較順，宜把握合作。",
    plainInterpretation: "彼此滋養時，適合把合作做深。宜趁氣氛好時把長期條件談妥。",
  },
  {
    ruleId: "BIFF100-78",
    title: "互旺皆旺坐謀宜",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "互旺皆旺坐謀宜。干支皆旺，宜就地謀劃，不必遠求。",
    plainInterpretation: "雙方都有底氣時，就地就能成事。宜把力氣用在眼前可完成的合作，不必急著向外擴張。",
  },
  {
    ruleId: "BIFF100-79",
    title: "干支值絕凡謀決",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "干支值絕凡謀決。干支臨絕地，舊局難續，宜做決斷。",
    plainInterpretation: "走到盡頭時，拖延不會讓舊局復活。宜做一個清楚的結束或轉向決定。",
  },
  {
    ruleId: "BIFF100-80",
    title: "人宅皆死各衰羸",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "人宅皆死各衰羸。人宅皆臨死氣，精神與環境都偏弱，宜休養。",
    plainInterpretation: "人與環境都疲弱時，先休養再談企圖心。宜減少社交消耗，把睡眠與飲食排回第一位。",
  },
  {
    ruleId: "BIFF100-81",
    title: "傳墓入墓分憎愛",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "傳墓入墓分憎愛。傳入墓中，要看是收藏還是困住，不可一概而論。",
    plainInterpretation: "入墓有時是收藏、有時是困住。宜分辨：這件事是在醞釀，還是已經停擺。",
  },
  {
    ruleId: "BIFF100-82",
    title: "不行傳者考初時",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "不行傳者考初時。中末無力或不傳，仍以初傳與發用時辰為準。",
    plainInterpretation: "後續傳不出來時，回到起點看最初那一步。宜檢查發用當時的條件是否還成立。",
  },
  {
    ruleId: "BIFF100-83",
    title: "萬事喜忻三六合",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "萬事喜忻三六合。謂三傳寅午戌等，或干上或支上見未；三傳亥卯未等，或干支上見戌；三傳申子辰等，或干支上見丑；三傳巳酉丑等，或干支上見辰。",
    plainInterpretation: "三傳成三合，又見合神時，人事較容易談攏。適合簽約、協調、把分散的條件收成同一個版本。",
  },
  {
    ruleId: "BIFF100-84",
    title: "合中犯煞蜜中砒",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "合中犯煞蜜中砒。合中帶刑沖破害，表面和合、內裡有傷。",
    plainInterpretation: "看起來談成了，條款裡卻藏著傷害。宜把合約再讀一遍，特別看違約、退出與分潤。",
  },
  {
    ruleId: "BIFF100-85",
    title: "初遭夾剋不由己",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "初遭夾剋不由己。初傳受上下夾克，起步受制，宜先解夾。",
    plainInterpretation: "一開始就被兩邊夾住時，硬衝會更痛。宜先鬆開其中一邊的壓力，再談進度。",
  },
  {
    ruleId: "BIFF100-86",
    title: "將逢內戰所謀危",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "將逢內戰所謀危。天將與所乘之神相克，內部先亂，所謀難穩。",
    plainInterpretation: "團隊內部先打架時，對外計畫很難穩。宜先對齊內部權責，再對外發言。",
  },
  {
    ruleId: "BIFF100-87",
    title: "人宅坐墓甘招晦",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "人宅坐墓甘招晦。干支坐墓，人宅昏滯，宜掃除、不宜新創。",
    plainInterpretation: "坐在墓庫上時，適合整理舊物與舊帳。宜暫緩開張，先把環境清出來。",
  },
  {
    ruleId: "BIFF100-88",
    title: "干支乘墓各昏迷",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "干支乘墓各昏迷。干支上神皆乘墓，彼此都看不清，宜緩決。",
    plainInterpretation: "雙方都昏沉時，任何重大決定都容易後悔。宜把會議改期，等資訊與精神都回來。",
  },
  {
    ruleId: "BIFF100-89",
    title: "任信丁馬須言動",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "任信丁馬須言動。伏吟課中見丁神、驛馬，靜中有動，宜準備變動。",
    plainInterpretation: "表面不動、內裡已有動象。宜先把行李、文件與交接準備好，等訊號明確再出發。",
  },
  {
    ruleId: "BIFF100-90",
    title: "來去俱空豈動移",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "來去俱空豈動移。往來之神皆空，不宜遷動、出行。",
    plainInterpretation: "來去都落空時，移動成本高、收穫少。宜留在原地把該完成的事做完。",
  },
  {
    ruleId: "BIFF100-91",
    title: "虎臨干鬼凶速速",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "虎臨干鬼凶速速。白虎乘日鬼臨干，事來較急，宜即時處理。",
    plainInterpretation: "壓力來得快時，拖延會放大後果。宜當天就把最急的一件處理掉，並尋求專業協助。",
  },
  {
    ruleId: "BIFF100-92",
    title: "龍加生氣吉遲遲",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "龍加生氣吉遲遲。青龍乘生氣，好事來得慢，宜耐心等待。",
    plainInterpretation: "好事在路上，但節奏偏慢。宜持續做該做的準備，不必因尚未看見結果就放棄。",
  },
  {
    ruleId: "BIFF100-93",
    title: "妄用三傳災福異",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "妄用三傳災福異。三傳取用若誤，同一課可讀出相反結論。",
    plainInterpretation: "取傳一錯，整課都會讀偏。宜先核對九宗門取法，再談後續解讀。",
  },
  {
    ruleId: "BIFF100-94",
    title: "喜懼空亡乃妙機",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "喜懼空亡乃妙機。所喜之神宜實，所懼之神宜空，空亡用法須分喜忌。",
    plainInterpretation: "空亡有時是解脫、有時是落空。宜先問：落空的是助力，還是阻力。",
  },
  {
    ruleId: "BIFF100-95",
    title: "六爻現卦防其剋",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "六爻現卦防其剋。課傳與類神俱現，仍須防克制之神。",
    plainInterpretation: "條件看起來都到齊了，仍要看有沒有克制的力量。宜做一次反向檢查，再宣布完成。",
  },
  {
    ruleId: "BIFF100-96",
    title: "旬內空亡逐類推",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "旬內空亡逐類推。空亡須依所問之類神分別判斷，不可一概而論。",
    plainInterpretation: "同一旬的空亡，問財、問人、問病意義不同。宜先鎖定所問之類，再看該類是否落空。",
  },
  {
    ruleId: "BIFF100-97",
    title: "所筮不入仍憑類",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "所筮不入仍憑類。課傳不見所問之類，仍以類神所臨推之。",
    plainInterpretation: "盤面沒直接出現所問之事時，改看該類神落在何處。宜把問題對應到正確的類神，避免硬套。",
  },
  {
    ruleId: "BIFF100-98",
    title: "非占現類勿言之",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "非占現類勿言之。不是所問之類，即使出現也不宜任意引申。",
    plainInterpretation: "盤上出現很多象，不代表每一象都要講。宜只回答對方真正問的那一件事。",
  },
  {
    ruleId: "BIFF100-99",
    title: "常問不應逢吉象",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "常問不應逢吉象。平常問事若吉象不應，須再察空克與類神。",
    plainInterpretation: "吉象出現卻沒有應驗時，先檢查是否空亡或被克。宜把期待調回可驗證的條件。",
  },
  {
    ruleId: "BIFF100-100",
    title: "已災凶兆返無疑",
    citation: "《六壬大全・卷十・畢法賦》",
    classicalQuote: "已災凶兆返無疑。災禍已見之後再得凶象，其勢已過；未見災之前得之，則須早作準備。",
    plainInterpretation: "事情已經發生後再看到沉重課象，重點在收尾與修復。若尚未發生，則宜提前減險，把能做的準備做完。",
  },
];
