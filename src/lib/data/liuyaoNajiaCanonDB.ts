/**
 * 京房納甲六爻實戰規則專庫 (LiuYao NaJia & Six-Relatives Canon Database)
 * Pure data layer: zero imports from engines or UI.
 * Sources: 漢・京房《京氏易傳》、清・王洪緒《卜筮正宗》、清・野鶴老人《增刪卜易》
 */

export interface LiuYaoYongShenRule {
  ruleId: string;
  relative: "父母" | "兄弟" | "官鬼" | "妻財" | "子孫";
  domain: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  readCheckpoints: string;
}

export interface LiuYaoSixSpiritCombo {
  ruleId: string;
  spirit: "青龍" | "朱雀" | "勾陳" | "螣蛇" | "白虎" | "玄武";
  relative: "父母" | "兄弟" | "官鬼" | "妻財" | "子孫";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  actionTip: string;
}

export interface LiuYaoIronRule {
  ruleId: string;
  title: string;
  category: "旺衰狀態" | "動變法則" | "飛伏與應期";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  actionTip: string;
}

export const LIUYAO_YONGSHEN_15_DB: readonly LiuYaoYongShenRule[] = [
  {
    ruleId: "LY-Y01",
    relative: "父母",
    domain: "文書合約・考試學業",
    citation: "《卜筮正宗・十八問答・父母爻》",
    classicalQuote: "父母為印綬文書之神，凡占考試、契約、證照、房宅皆以父母為用神。",
    plainInterpretation: "問簽約、證照、升學或買房過戶時，父母爻旺相且不逢月破旬空，代表文件條款順利且手續完整。",
    readCheckpoints: "喜官鬼生扶、忌妻財動剋；若逢空破須待出空補齊條款再簽。",
  },
  {
    ruleId: "LY-Y02",
    relative: "父母",
    domain: "舟車房產・庇護場域",
    citation: "《增刪卜易・用神總論》",
    classicalQuote: "凡庇護我身者皆屬父母，天地城池、屋宇舟車、師長長輩悉歸此類。",
    plainInterpretation: "父母爻也代表載具、居住場域、公司制度與提攜你的前輩；旺而得位則後盾可靠。",
    readCheckpoints: "檢視是否臨青龍或日建生扶，判斷庇護品質與長期耐用度。",
  },
  {
    ruleId: "LY-Y03",
    relative: "父母",
    domain: "辛勞節奏與執行負荷",
    citation: "《京氏易傳・六親通義》",
    classicalQuote: "父母剋子孫，重於法度與承擔；過旺無洩則事繁勞心。",
    plainInterpretation: "父母爻過旺而財源不足時，往往表現為規範繁雜、行政流程耗時、付出勞力多而快樂感下降。",
    readCheckpoints: "適當簡化流程與文件層級，勿讓形式作業拖慢實質產出。",
  },
  {
    ruleId: "LY-Y04",
    relative: "兄弟",
    domain: "同儕手足・同業競爭",
    citation: "《卜筮正宗・兄弟爻論》",
    classicalQuote: "兄弟為比肩同輩，占同儕互助喜其旺相，占求財則忌其發動劫分。",
    plainInterpretation: "兄弟爻是雙面鏡：問團隊協作、社群凝聚時是助力，問獨家獲利或競標時則代表分潤者與同業競爭。",
    readCheckpoints: "若兄弟發動問財，須看有無子孫通關化兄弟生妻財。",
  },
  {
    ruleId: "LY-Y05",
    relative: "兄弟",
    domain: "合夥分潤・成本邊界",
    citation: "《增刪卜易・求財章》",
    classicalQuote: "兄動剋財，非無進項，乃費耗分攤之象；先立約定則可化阻。",
    plainInterpretation: "兄弟動不代表完全沒商機，而是提醒現金容易被隱性成本、人情分攤或價格戰稀釋。",
    readCheckpoints: "先白紙黑字談清拆帳與報價底線，再啟動合作。",
  },
  {
    ruleId: "LY-Y06",
    relative: "兄弟",
    domain: "風雲阻隔・節奏緩衝",
    citation: "《京氏易傳・世應類象》",
    classicalQuote: "兄弟臨間爻發動，主事中有人介入或意見分歧，宜多一層溝通。",
    plainInterpretation: "兄弟居世應之間發動時，常代表中間窗口傳話落差或競爭者插隊，需要直接對齊關鍵決策者。",
    readCheckpoints: "跳過冗長轉述，建立核心決策人共同確認的書面紀要。",
  },
  {
    ruleId: "LY-Y07",
    relative: "官鬼",
    domain: "事業職位・公信名望",
    citation: "《卜筮正宗・功名官祿章》",
    classicalQuote: "占功名升遷、公職評選以官鬼為用，喜財爻生助、父爻相隨，忌子孫動傷。",
    plainInterpretation: "問升職、管理權、官方評選與品牌權威時，官鬼旺相且臨日辰或長生，代表地位穩固且受肯定。",
    readCheckpoints: "若同時見妻財生官鬼，主名利雙收、權責與報酬對等。",
  },
  {
    ruleId: "LY-Y08",
    relative: "官鬼",
    domain: "法規合規・壓力考核",
    citation: "《增刪卜易・官鬼通論》",
    classicalQuote: "官者管也，鬼者慮也；得位為權柄法度，失位剋世則為壓力與隱憂。",
    plainInterpretation: "官鬼剋世爻且無父母通關時，多反映來自考核、法規審核或內在焦慮的壓力訊號。",
    readCheckpoints: "用合規文件與透明紀錄（父母爻）化解壓力，切忌僥倖繞道。",
  },
  {
    ruleId: "LY-Y09",
    relative: "官鬼",
    domain: "親密關係中的責任承擔",
    citation: "《卜筮正宗・婚姻章》",
    classicalQuote: "女占婚多參官鬼，兼看應爻與世爻相生相合，不可單以一爻定情。",
    plainInterpretation: "情感問卦除了傳統用神，更要合看世應兩爻是否相生合、有無動化回頭剋，評估雙方實質默契與承諾度。",
    readCheckpoints: "以溝通誠意與生活步調一致為核心判準，不以單一符號武斷。",
  },
  {
    ruleId: "LY-Y10",
    relative: "妻財",
    domain: "商業變現・現金流動",
    citation: "《增刪卜易・求財總訣》",
    classicalQuote: "求財以妻財為用，子孫為財源；有財無源難久，有源有財方成氣候。",
    plainInterpretation: "妻財代表眼前可回收的現金與利潤，子孫才是背後的產品力與客源引擎；兩者同旺才能長線複利。",
    readCheckpoints: "檢查獲利是否來自可複製的服務或產品（子孫），而非一次性透支。",
  },
  {
    ruleId: "LY-Y11",
    relative: "妻財",
    domain: "資產配置・資源調度",
    citation: "《卜筮正宗・財帛論》",
    classicalQuote: "財爻持世主掌實權與資源，逢空宜待實、逢庫宜待沖而發。",
    plainInterpretation: "妻財持世且旺相時，主導籌碼在自己手上；若入墓庫或旬空，代表資金暫時鎖定，須等合約到期或特定時間點解鎖。",
    readCheckpoints: "預留流動資金比例，不因短期鎖倉而打亂長期規劃。",
  },
  {
    ruleId: "LY-Y12",
    relative: "妻財",
    domain: "情感滋養與實質付出",
    citation: "《增刪卜易・婚姻章》",
    classicalQuote: "財爻生合世爻，情意體貼而務實；財化回頭剋則須防期望落差。",
    plainInterpretation: "關係裡的妻財象意偏重生活照顧、時間陪伴與務實經營；雙方步調若出現落差，及早對齊期待最有效。",
    readCheckpoints: "把關心轉成具體可兌現的日常小行動，減少猜心消耗。",
  },
  {
    ruleId: "LY-Y13",
    relative: "子孫",
    domain: "產品創意・福德解憂",
    citation: "《卜筮正宗・子孫爻論》",
    classicalQuote: "子孫為福德之神、財源之本，能制官鬼之憂，凡占康復、創作、開源最喜旺動。",
    plainInterpretation: "子孫爻代表創造力、作品魅力、客戶口碑與心理鬆弛感；問創作、銷售成長、身心復原時極為關鍵。",
    readCheckpoints: "官鬼壓力大時，用具體作品輸出與運動休整（子孫）能迅速釋放緊繃。",
  },
  {
    ruleId: "LY-Y14",
    relative: "子孫",
    domain: "技術專業與獨立顧問力",
    citation: "《增刪卜易・藝術醫藥章》",
    classicalQuote: "子孫持世，技藝精專、心性自在，利於自由業與專業服務，唯占官場升遷須另參。",
    plainInterpretation: "子孫持世者重視自主權與專業口碑，適合以作品、顧問、技術與教學變現，對僵化體制較易感到束縛。",
    readCheckpoints: "打造自己的標準化作品集與專業口碑，遠比在人情體制裡內耗有效。",
  },
  {
    ruleId: "LY-Y15",
    relative: "子孫",
    domain: "風險緩衝與身心回穩",
    citation: "《京氏易傳・福德通變》",
    classicalQuote: "福神發動照臨世位，縱有波折亦能逢緩得解，貴在保持從容。",
    plainInterpretation: "子孫旺動猶如內建安全氣囊，即便外部專案出現臨時變動，也往往能靠備案與人緣平穩過關。",
    readCheckpoints: "維持固定休假與檢視備援方案的習慣，讓心理餘裕支撐高難度決策。",
  },
];

export const LIUYAO_SIX_SPIRITS_12_DB: readonly LiuYaoSixSpiritCombo[] = [
  {
    ruleId: "LY-S01",
    spirit: "青龍",
    relative: "妻財",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "青龍臨財，正道進益，體面順遂而得清譽。",
    plainInterpretation: "屬於正規透明、口碑帶動的良性收益，適合走品牌溢價與長期合作路線。",
    actionTip: "把報價與交付條款攤在陽光下，越透明越容易促成體面成交。",
  },
  {
    ruleId: "LY-S02",
    spirit: "青龍",
    relative: "父母",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "青龍臨父，文書清美、簽署順暢，利於學業、出版與合規核准。",
    plainInterpretation: "合約、企劃書或證照申請氣場清朗，按步就班送件即可穩妥推進。",
    actionTip: "注重簡報與文件的排版細節，專業第一印象會替你加分。",
  },
  {
    ruleId: "LY-S03",
    spirit: "朱雀",
    relative: "父母",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "朱雀臨父，文辭雄辯、宣講見功，亦須核對書面字句免生歧義。",
    plainInterpretation: "利於簡報、教學、寫作與公關發聲，但涉及合約條文時要逐字核對避免口誤。",
    actionTip: "重要提案採「口頭亮點＋書面條列」雙軌確認，兼顧說服力與精準度。",
  },
  {
    ruleId: "LY-S04",
    spirit: "朱雀",
    relative: "兄弟",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "朱雀臨兄發動，主議論紛紜、同儕口舌，宜冷靜就事論事。",
    plainInterpretation: "團隊或社群討論容易出現意見交鋒與情緒化爭辯，別被帶入無謂口水戰。",
    actionTip: "遇爭執立刻把議題拉回客觀數據與書面目標，縮短情緒消耗時間。",
  },
  {
    ruleId: "LY-S05",
    spirit: "勾陳",
    relative: "父母",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "勾陳臨父，事關田土房產、舊案續約，節奏偏緩而求穩。",
    plainInterpretation: "不動產、長約或既定流程推進較慢，但一旦談妥往往耐久穩固。",
    actionTip: "替行政流程多留兩週緩衝時間，耐心把細節敲實比催促更有效。",
  },
  {
    ruleId: "LY-S06",
    spirit: "勾陳",
    relative: "妻財",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "勾陳臨財，財從實業積累而來，利於穩健庫存與長期資產。",
    plainInterpretation: "收益來自踏實本業、長約續費或實體資產，而非短線暴起暴落。",
    actionTip: "深耕老客戶續約率與固定現金流，複利效果最可靠。",
  },
  {
    ruleId: "LY-S07",
    spirit: "螣蛇",
    relative: "官鬼",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "螣蛇臨官鬼，多主心緒纏繞、虛驚多慮，宜以實證破疑。",
    plainInterpretation: "許多壓力來自腦中反覆預演的未知假設，一旦拿到實際數據或對話確認，焦慮往往瞬間減半。",
    actionTip: "把擔憂拆成「已發生事實」與「未驗證猜測」兩欄，只針對事實採取行動。",
  },
  {
    ruleId: "LY-S08",
    spirit: "螣蛇",
    relative: "子孫",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "螣蛇臨子孫，思維曲折巧變，善出奇謀與細節創意。",
    plainInterpretation: "創意構想特別跳脫常規，適合發想差異化賣點，但執行前要收斂成清楚步驟。",
    actionTip: "把靈感整理成最小可行版本先做測試，避免想法發散過多而未落地。",
  },
  {
    ruleId: "LY-S09",
    spirit: "白虎",
    relative: "官鬼",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "白虎臨官，威權峻急、限期緊迫，宜嚴守紀律並注意過勞警訊。",
    plainInterpretation: "專案期限緊或標準嚴格，果斷處理能樹立專業威信，但同時要留意身體負荷與溝通語氣。",
    actionTip: "先排優先序砍掉非核心事項，集中火力準時交付最關鍵一項。",
  },
  {
    ruleId: "LY-S10",
    spirit: "白虎",
    relative: "妻財",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "白虎臨財，大筆資金進出明快，須防衝動決策與疏漏風控。",
    plainInterpretation: "面對較大金額的投資、報價或採購窗口，節奏快而果決，但務必先核對風險上限。",
    actionTip: "大額交易前設定冷靜檢核表，確認最壞情況仍在可承受範圍內。",
  },
  {
    ruleId: "LY-S11",
    spirit: "玄武",
    relative: "妻財",
    citation: "《卜筮正宗・六神歌》",
    classicalQuote: "玄武臨財，主暗中渠道或資訊不對稱，務求帳目透明與條款清白。",
    plainInterpretation: "可能涉及私下介紹、尚未公開的合作，或存在資訊不透明處，簽約前務必做好背景盡職調查。",
    actionTip: "任何口頭承諾都要補齊書面憑證與對帳機制，保護彼此信任。",
  },
  {
    ruleId: "LY-S12",
    spirit: "玄武",
    relative: "父母",
    citation: "《增刪卜易・六神輔斷》",
    classicalQuote: "玄武臨父，文書隱諱或細節未明，宜再讀附則與權責條款。",
    plainInterpretation: "文件可能藏有容易忽略的小字、附加條件或時程前提，切忌草草簽署。",
    actionTip: "逐條核對驗收標準、違約條款與時效日期，有疑問先書面釐清。",
  },
];

export const LIUYAO_IRON_RULES_12_DB: readonly LiuYaoIronRule[] = [
  {
    ruleId: "LY-R01",
    title: "月建司權・當令旺相",
    category: "旺衰狀態",
    citation: "《增刪卜易・月將章》",
    classicalQuote: "月建乃一月之司權，能生合沖剋卦中之爻，用神得月生扶者為根基深厚。",
    plainInterpretation: "月令代表當下大環境與產業氣候；用神順著大環境走，事半功倍，逆風時則重在蓄力守成。",
    actionTip: "評估計畫時先確認外部需求是否正處旺季，順勢啟動成本最低。",
  },
  {
    ruleId: "LY-R02",
    title: "日辰主宰・四時不替",
    category: "旺衰狀態",
    citation: "《增刪卜易・日辰章》",
    classicalQuote: "日辰為六爻之主宰，能沖起暗動、能填實旬空，旺者沖之愈明，衰者沖之易散。",
    plainInterpretation: "日建反映眼前立刻可調動的資源與臨場反應；即使大局偏慢，眼前資源夠硬仍能打出局部突破。",
    actionTip: "把握當週手上最現成的夥伴與籌碼，先完成一個可視小勝。",
  },
  {
    ruleId: "LY-R03",
    title: "旬空之辨・旺空非真無",
    category: "旺衰狀態",
    citation: "《卜筮正宗・旬空論》",
    classicalQuote: "旺不為空，動不為空，有日建動爻生扶者，出空沖空即成實象。",
    plainInterpretation: "用神落旬空常代表「時機未到、條件尚未補齊或人暫未就位」，只要本身旺相，待關鍵日期一到便會落地。",
    actionTip: "暫時沒有回音不代表失敗，先把前置準備補齊，等窗口打開直接銜接。",
  },
  {
    ruleId: "LY-R04",
    title: "月破之辨・實破待合",
    category: "旺衰狀態",
    citation: "《增刪卜易・月破章》",
    classicalQuote: "日辰生之、動爻生之，則目下雖破，出月值日合日仍可補全。",
    plainInterpretation: "月破象徵當月結構受阻、資源分散或方案需重修；若有日建與動爻補救，代表調整方向後下個週期可重啟。",
    actionTip: "把本月當作體檢與修改期，不強行在逆風月拍板不可逆的大約。",
  },
  {
    ruleId: "LY-R05",
    title: "靜爻暗動・藏勢待發",
    category: "動變法則",
    citation: "《增刪卜易・暗動章》",
    classicalQuote: "旺相之靜爻逢日辰相沖謂之暗動，主事在幕後已啟動，應期較速。",
    plainInterpretation: "表面看似平靜，實則關鍵人物或市場需求已在檯面下推進，往往很快就會收到具體進展。",
    actionTip: "提前準備好提案與報價單，讓機會敲門時你能立刻接手。",
  },
  {
    ruleId: "LY-R06",
    title: "化進神・層層遞升",
    category: "動變法則",
    citation: "《增刪卜易・進神退神章》",
    classicalQuote: "亥化子、寅化卯、巳化午、申化酉、丑化辰、辰化未、未化戌、戌化丑，皆為化進，主事勢漸長。",
    plainInterpretation: "動爻化進神代表事情走向正循環，規模、信任或回報會一階一階往上疊加，適合長期加碼投入。",
    actionTip: "維持穩定節奏持續交付，不必急於在第一階段就提前獲利了結。",
  },
  {
    ruleId: "LY-R07",
    title: "化退神・收斂轉向",
    category: "動變法則",
    citation: "《增刪卜易・進神退神章》",
    classicalQuote: "子化亥、卯化寅、午化巳、酉化申之類為化退，主聲勢漸收，宜守不宜貪進。",
    plainInterpretation: "化退神提醒熱度或外部推力正在降溫，屬於見好就收、縮減投入或轉移焦點的訊號。",
    actionTip: "優先回收既有成果與帳款，把資源轉移到更具長線成長性的項目。",
  },
  {
    ruleId: "LY-R08",
    title: "回頭生與回頭剋・自成與自耗",
    category: "動變法則",
    citation: "《卜筮正宗・動變總訣》",
    classicalQuote: "動爻變出之爻生本爻為回頭生，綿綿不絕；剋本爻為回頭剋，須防自設掣肘。",
    plainInterpretation: "回頭生代表越做越順、邊做邊長出新助力；回頭剋則是後續條件反噬初衷，必須先修正機制再前行。",
    actionTip: "啟動前先模擬三個月後的維護成本，避免前端成交卻在後端被自己拖垮。",
  },
  {
    ruleId: "LY-R09",
    title: "伏神飛神・尋隱微線索",
    category: "飛伏與應期",
    citation: "《京氏易傳・飛伏論》",
    classicalQuote: "卦中用神不現，須向本宮首卦尋伏神；伏神得飛神生扶或值日沖飛，乃可顯用。",
    plainInterpretation: "用神藏在伏神位置，代表關鍵資源、人脈或真相並未浮在檯面上，需要透過特定引薦人或時間觸發才會浮現。",
    actionTip: "多往既有圈子的深處打聽或重啟舊聯繫，解答往往藏在看似沒動靜的角落。",
  },
  {
    ruleId: "LY-R10",
    title: "反吟伏吟・反覆與停滯對策",
    category: "飛伏與應期",
    citation: "《增刪卜易・反吟伏吟章》",
    classicalQuote: "反吟主事多反覆遷延，伏吟主原地徘徊難動，唯用神旺相仍可待沖開而成。",
    plainInterpretation: "反吟多為條件來回修改、猶豫拉鋸；伏吟多為僵持等待。兩者皆非絕境，核心在找到打破循環的外部節點。",
    actionTip: "遇反覆拉鋸就設明確截止期限；遇停滯僵持就主動提供一個小步替代方案。",
  },
  {
    ruleId: "LY-R11",
    title: "世應生合・雙方共振度",
    category: "飛伏與應期",
    citation: "《卜筮正宗・世應總論》",
    classicalQuote: "世為己方，應為對方；世應相生相合則易成共識，相沖相剋則須重調條件。",
    plainInterpretation: "世應關係直觀反映自己與合作對象／環境的互動張力：相生相合默契高，相沖相剋則須把各自底線說開。",
    actionTip: "談判前先寫出對方最在意的兩件事，用互惠交換取代單向說服。",
  },
  {
    ruleId: "LY-R12",
    title: "遠應年月・近應日時",
    category: "飛伏與應期",
    citation: "《增刪卜易・應期總斷》",
    classicalQuote: "合處逢沖、沖處逢合、空處待實、墓處待開，皆以用神與動爻落點定節奏。",
    plainInterpretation: "判斷事情何時見分曉，須把問題本身的時間尺度納入考量，並鎖定補齊缺口（出空、逢合、逢沖）的關鍵節點。",
    actionTip: "把等待化為主動節點管理：在關鍵時間窗前完成準備，屆時順勢敲門。",
  },
];

export interface LiuYaoEverydayCase {
  ruleId: string;
  topic: string;
  yongShen: "父母" | "兄弟" | "官鬼" | "妻財" | "子孫";
  citation: string;
  classicalRule: string;
  everydayMetaphor: string;
  plainVerdict: string;
  checkpoint: string;
}

/** 六爻現代日常十二問白話實戰案庫（參考先排盤→再核盤→白話斷事工作流） */
export const LIUYAO_EVERYDAY_CASES_12_DB: readonly LiuYaoEverydayCase[] = [
  {
    ruleId: "LY-C01",
    topic: "轉職談薪",
    yongShen: "官鬼",
    citation: "《增刪卜易・求名章》",
    classicalRule: "官鬼旺相生世、父母文書不空，職位與條件皆可實質落袋。",
    everydayMetaphor: "像換跑道先確認新鞋子合不合腳，再看操場照明夠不夠亮——薪水數字只是鞋帶，職權範圍才是鞋底。",
    plainVerdict: "官鬼生世且父母（錄取信）不逢空破時，勇敢談出市場行情；若父母逢空，口頭承諾先別當真。",
    checkpoint: "等書面 offer 列清底薪、試用期考核與獎金算法，再向原公司提離職。",
  },
  {
    ruleId: "LY-C02",
    topic: "合夥分潤",
    yongShen: "妻財",
    citation: "《卜筮正宗・求財章》",
    classicalRule: "世應相生且妻財旺而兄弟靜，合作能生財而不易起爭執。",
    everydayMetaphor: "像兩個人一起開攤賣鹽酥雞，油鍋還沒熱就得先講好誰顧攤、誰採買、打烊怎麼分桶裡的零錢。",
    plainVerdict: "財爻旺又無兄弟爻發動劫分時，最適合推進；若兄弟動旺，帳目與股權比例務必先寫清楚。",
    checkpoint: "啟動前把出資額、退場贖回機制與每週工時分工寫成一頁共識單。",
  },
  {
    ruleId: "LY-C03",
    topic: "曖昧進退",
    yongShen: "妻財",
    citation: "《增刪卜易・婚姻章》",
    classicalRule: "世應相合且用神不逢沖破，雙方意願對齊；逢空則一方仍在觀望。",
    everydayMetaphor: "像丟球過去看對方怎麼接——一直原地撿球會很累，有來有往才叫做對接。",
    plainVerdict: "世應有情且用神旺相，可以主動丟個明確約會邀請；若應爻逢空，先留一點體面距離讓彼此沉澱。",
    checkpoint: "用一次具體邀約測試互動溫度，比起半夜反覆猜訊息已讀意義更省心。",
  },
  {
    ruleId: "LY-C04",
    topic: "租屋買房",
    yongShen: "父母",
    citation: "《卜筮正宗・家宅章》",
    classicalRule: "父母爻安靜旺相、青龍臨宅，居住環境與產權手續穩妥。",
    everydayMetaphor: "像挑一件每天要穿十小時的外套，裝潢漂不漂亮是領口，採光通風與漏水問題才是保暖層。",
    plainVerdict: "父母爻得日月生扶且無官鬼動剋，適合推進簽約；若逢白虎或旬空，要特別留意管線修繕與合約押金條款。",
    checkpoint: "不同時段（早上與雨後傍晚）各看屋一次，核對噪音、濕氣與社區管委會紀錄。",
  },
  {
    ruleId: "LY-C05",
    topic: "考證申學",
    yongShen: "父母",
    citation: "《增刪卜易・科舉章》",
    classicalRule: "父母與官鬼並旺生世，臨朱雀或青龍，筆試面試皆有發揮。",
    everydayMetaphor: "像煮一鍋高湯，臨考前狂塞新材料只會濁掉，先把核心骨頭熬清亮，上桌才喝得到功夫。",
    plainVerdict: "用神旺而無財爻動剋時，實力容易正常發揮；若財爻發動，代表外務分心，須刻意砍掉雜事。",
    checkpoint: "最後兩週停止買新參考書，改做考古題錯題複習與模擬作息。",
  },
  {
    ruleId: "LY-C06",
    topic: "接案報價",
    yongShen: "妻財",
    citation: "《卜筮正宗・交易章》",
    classicalRule: "子孫（源頭）生妻財、應爻生世，客戶爽快且修改成本可控。",
    everydayMetaphor: "像幫客人客製生日蛋糕，不先說清楚幾吋、能改幾次奶油配色，最後一定做到通宵又沒賺頭。",
    plainVerdict: "妻財得子孫生扶時可穩守報價；若遇勾陳或伏吟，代表對方預算來回猶豫，報價應分段收款。",
    checkpoint: "合約明訂修改次數上限、頭期訂金與驗收延遲處理方式。",
  },
  {
    ruleId: "LY-C07",
    topic: "小額試單",
    yongShen: "妻財",
    citation: "《增刪卜易・財物章》",
    classicalRule: "妻財持世且不空破、忌神安靜，小規模進場回饋清楚。",
    everydayMetaphor: "像進餐廳先點一道小菜試口味，好吃再加點整桌，既享受新鮮感又不怕踩雷浪費整頓預算。",
    plainVerdict: "用神旺相但處初動階段，適合拿可承受的小部位試跑驗證；切忌因為一時亢奮就把底倉全押。",
    checkpoint: "下單前先寫下「賺多少收割、虧多少停手」，觸發條件立刻照表執行。",
  },
  {
    ruleId: "LY-C08",
    topic: "出差遠行",
    yongShen: "子孫",
    citation: "《卜筮正宗・出行章》",
    classicalRule: "子孫旺相而無騰蛇白虎交疊，行程順暢、平安收穫。",
    everydayMetaphor: "像收拾登機箱，預留兩成空間給意外伴手禮與塞車緩衝，整趟旅程就從容得多。",
    plainVerdict: "子孫爻解憂護身，旺則一路順風；若逢驛馬沖動或朱雀口舌，班機銜接與證件備份多檢查一遍。",
    checkpoint: "提早確認保險、離線地圖與行程備案，把關鍵聯絡資訊留給信任的人。",
  },
  {
    ruleId: "LY-C09",
    topic: "專案救火",
    yongShen: "子孫",
    citation: "《增刪卜易・避患章》",
    classicalRule: "子孫動能制官鬼，代表抓到問題根因、壓力得以鬆開。",
    everydayMetaphor: "像廚房冒煙先關瓦斯開窗，不是先拍照討論誰忘記轉小火——止血之後再來開檢討會。",
    plainVerdict: "子孫旺相時，果斷砍掉次要功能先保主線交付；若官鬼太旺，主動請求主管協助調度人手。",
    checkpoint: "把眼前的亂象寫成「今天必須止血的一件事」與「明天才修的兩件事」。",
  },
  {
    ruleId: "LY-C10",
    topic: "催收款項",
    yongShen: "妻財",
    citation: "《卜筮正宗・追債章》",
    classicalRule: "妻財旺相逢合、應爻生世，款項有機會在協商節點收回。",
    everydayMetaphor: "像提醒朋友還借走的外套，直接給個具體時間地點（「這週五午休順路拿」），比天天暗示有效十倍。",
    plainVerdict: "財爻不逢空破且逢沖開日，適合明確發出請款紀錄；若遇玄武暗耗，改採書面分期確認較穩妥。",
    checkpoint: "保留往來發票、對話與交付證明，設定分期金額與自動提醒日。",
  },
  {
    ruleId: "LY-C11",
    topic: "副業試水",
    yongShen: "子孫",
    citation: "《增刪卜易・創業求財章》",
    classicalRule: "子孫為財之源、臨青龍或旺相，代表市場接受度與延展性俱佳。",
    everydayMetaphor: "像下班後在陽台試種幾盆香草，先確定自己澆水澆得開心、鄰居也願意買，再考慮去租農地。",
    plainVerdict: "子孫旺而妻財得生時，很適合把專業縮小成第一件可販售產品；若父母壓抑子孫，注意別被法規文書拖垮熱情。",
    checkpoint: "給自己九十天驗證期，不離職不舉債，用前三位付費客戶確認需求真偽。",
  },
  {
    ruleId: "LY-C12",
    topic: "作息調養",
    yongShen: "子孫",
    citation: "《卜筮正宗・養身章》",
    classicalRule: "子孫為醫藥休養之神，旺相無剋代表身體自癒與節律恢復力在線。",
    everydayMetaphor: "像手機電池掉到 20% 還開著導航和藍牙，再厲害的充電寶也比不上先關掉背景程式好好插上電。",
    plainVerdict: "子孫得生扶時，規律作息就能快速回血；若官鬼疊臨白虎，記得給自己掛號檢查而非硬扛。",
    checkpoint: "先連續七天固定起床與放下手機時間，不適持續就尋求專業醫療協助。",
  },
];
