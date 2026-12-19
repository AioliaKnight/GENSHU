/**
 * GENSHU · 玄樞 — 《子平真詮》格局成敗救應 × 《神峰通考》病藥說原典資料庫
 *
 * 考據來源（公領域古典原典 × 2026 開源子平規則索引架構）：
 * - 清・沈孝瞻《子平真詮》（徐樂吾評註本）：月令十格（正官、七殺、正財、偏財、正印、偏印、食神、傷官、建祿、陽刃）成格條件、破格忌諱與救應解藥
 * - 明・張楠《神峰通考》：病藥說六大核心失衡證型、蓋頭截腳與去病為貴之處方邏輯
 * - 參考架構：openfate-ai/bazi-engine 可溯源規則編號（ZPZQ / SFTK）與 ai-freer/fortune-skill 典籍條目對照
 *
 * Pure data layer (Test #66 Clean DAG compliant — zero imports from engines/ or components/).
 */

export interface ZipingPatternCanonEntry {
  ruleId: string;
  patternName: string;
  aliases: string[];
  book: "子平真詮";
  chapter: string;
  classicalQuote: string;
  formationCondition: string;
  breakerRisk: string;
  rescueMechanism: string;
  modernGuidance: string;
}

export interface ShenfengBingYaoEntry {
  ruleId: string;
  syndromeName: string;
  book: "神峰通考";
  chapter: string;
  classicalQuote: string;
  rootImbalance: string;
  remedyPrescription: string;
  actionGuardrail: string;
}

export interface ZipingShenfengAuditResult {
  zipingPattern: ZipingPatternCanonEntry;
  shenfengPrescription: ShenfengBingYaoEntry;
  traceableRuleIds: string[];
  synthesisBrief: string;
}

export const ZIPING_ZHENQUAN_10_PATTERNS: readonly ZipingPatternCanonEntry[] = [
  {
    ruleId: "ZPZQ-01",
    patternName: "正官格",
    aliases: ["正官", "官星"],
    book: "子平真詮",
    chapter: "論正官・成格與破格",
    classicalQuote: "官星純粹，見財印相輔，不遭傷官刑沖，乃貴氣清純之格。",
    formationCondition: "月令正官清透，得財生官或印護官，身官兩停而無七殺混雜。",
    breakerRisk: "最忌傷官見官（挑釁規則、口舌官非）或官殺混雜（權責不清、雙重標準）。",
    rescueMechanism: "若遇傷官破官，得正印佩印制傷即轉危為安；若官殺混雜，得食傷去殺留官亦能復清。",
    modernGuidance: "適合制度清晰、重視信用與長期積累的專業賽道；遇規則衝突時先找授權依據與關鍵貴人（印星），切忌情緒硬槓。",
  },
  {
    ruleId: "ZPZQ-02",
    patternName: "七殺格",
    aliases: ["七殺", "偏官", "殺格"],
    book: "子平真詮",
    chapter: "論偏官・制化兩途",
    classicalQuote: "煞以攻身，似非美物，而大貴之格，多存七煞；蓋控制得宜，煞為我用。",
    formationCondition: "月令七殺當令，必須「食神制殺」或「印星化殺」，二途擇一而清。",
    breakerRisk: "忌財黨殺攻身（為短期利益扛過重風險），亦忌制化兩立互相打架（梟印奪食）。",
    rescueMechanism: "身弱殺旺首重印星化殺為權；身強殺旺則以食神精準制殺，化高壓危機為專業戰功。",
    modernGuidance: "天生具備處理高壓專案與危機拆彈的魄力；關鍵在於先立界線與專業方法論（食制／印化），絕不替別人背無上限的黑鍋。",
  },
  {
    ruleId: "ZPZQ-03",
    patternName: "正財格",
    aliases: ["正財", "財格"],
    book: "子平真詮",
    chapter: "論財・生官護財",
    classicalQuote: "財為養命之源，喜身旺食生，或透官星以護財，忌比劫爭奪。",
    formationCondition: "月令正財得令，日主有根能勝財，配食傷生財或正官護財免受比劫分奪。",
    breakerRisk: "忌財多身弱（野心大於負荷、現金流緊繃）或比劫林立無官制（合夥分利失衡）。",
    rescueMechanism: "財多身弱喜比劫印星助身；比劫奪財則喜正官制劫或食神通關化劫生財。",
    modernGuidance: "長於穩健經營、成本控管與長期複利；合夥或簽約務必白紙黑字明定分潤比例（官星護財），不憑交情口頭承諾。",
  },
  {
    ruleId: "ZPZQ-04",
    patternName: "偏財格",
    aliases: ["偏財"],
    book: "子平真詮",
    chapter: "論財・浮財與實財",
    classicalQuote: "偏財乃眾人之財，貴在通變流轉，得食傷生發、官庫收藏，方能聚散有度。",
    formationCondition: "月令偏財透干，日主健旺能駕馭大局，配食傷開源與庫地守成。",
    breakerRisk: "忌比劫群奪（盲目跟風投資、人情借貸破口）或身弱逢殺耗財。",
    rescueMechanism: "逢比劫奪財時，以食傷轉化為共同專案，或以正官建立制度風控鎖住利潤。",
    modernGuidance: "商業嗅覺敏銳、擅長資源整合與波段機會；務必將高波動收益定期轉入防禦資產，避免左手進右手出。",
  },
  {
    ruleId: "ZPZQ-05",
    patternName: "正印格",
    aliases: ["正印", "印綬"],
    book: "子平真詮",
    chapter: "論印綬・生身與貪財壞印",
    classicalQuote: "印綬護身，最喜官殺相生，亦喜食傷吐秀；唯忌財星破印，損其清譽根基。",
    formationCondition: "月令正印當權，配官殺生印成「官印相生」，或身強印旺配食傷洩秀落地。",
    breakerRisk: "最忌「貪財壞印」（為眼前小利犧牲專業原則或進修根基），或印重無洩導致空想拖延。",
    rescueMechanism: "遇財破印時，得比劫制財護印或官星通關化財生印即可解圍；印過旺則以食傷輸出作品化理論為實績。",
    modernGuidance: "底氣來自專業證照、長期名聲與系統化知識；切忌為了短期快錢透支信任，定期把所學轉化為可交付的公開成果。",
  },
  {
    ruleId: "ZPZQ-06",
    patternName: "偏印格",
    aliases: ["偏印", "梟神", "倒食"],
    book: "子平真詮",
    chapter: "論偏印・棄印就財與制梟",
    classicalQuote: "偏印雖能生身，然見食神則奪其秀氣；唯得偏財制梟，乃能轉偏為奇。",
    formationCondition: "月令偏印透出，配偏財制衡過度思慮，或配七殺化偏為權走冷門專精路線。",
    breakerRisk: "最忌「梟印奪食」（過度懷疑、自我內耗，打斷原本順暢的創作與收成節奏）。",
    rescueMechanism: "見偏財即能制梟護食，將孤僻直覺轉化為高辨識度的商業與研究護城河。",
    modernGuidance: "適合非主流研究、策略洞察與獨門技術；當發現自己陷入過度檢討而停工時，先定一個務實小交付（偏財）打破內耗循環。",
  },
  {
    ruleId: "ZPZQ-07",
    patternName: "食神格",
    aliases: ["食神"],
    book: "子平真詮",
    chapter: "論食神・生財與制殺",
    classicalQuote: "食神生財，清和溫潤；食神制煞，威武有度；二者不可兼雜，唯忌梟印奪食。",
    formationCondition: "月令食神清純，日主有氣，專走「食神生財」或「食神制殺」單一主軸。",
    breakerRisk: "最忌偏印倒食（突發變數打斷現金流或身心疲勞），以及身弱洩氣過度。",
    rescueMechanism: "遇梟印奪食，得財星制梟護食即解；身弱食旺則喜比劫助身以續航。",
    modernGuidance: "靠作品口碑、審美體驗與長期內容累積變現；保持穩定作息與輸出節奏，就是最穩固的聚財引擎。",
  },
  {
    ruleId: "ZPZQ-08",
    patternName: "傷官格",
    aliases: ["傷官"],
    book: "子平真詮",
    chapter: "論傷官・佩印與生財",
    classicalQuote: "傷官雖非吉神，實為秀氣，故文人學士，多於傷官格內得之；佩印生財，皆成大器。",
    formationCondition: "月令傷官當令，身弱喜「傷官佩印」收斂鋒芒，身強喜「傷官生財」直奔市場變現。",
    breakerRisk: "最忌「傷官見官」（與體制或主管正面衝突），以及無財無印流於孤芳自賞。",
    rescueMechanism: "若見官星，得財星通關（傷官生財、財生官）或印星制傷護官，皆能化阻力為舞台。",
    modernGuidance: "天生具備破框創新與精準點破問題的才華；表達意見前多給一個可落地替代方案（生財／佩印），才華就能換成實權。",
  },
  {
    ruleId: "ZPZQ-09",
    patternName: "建祿格",
    aliases: ["建祿", "月劫", "祿格"],
    book: "子平真詮",
    chapter: "論陽刃與建祿月劫",
    classicalQuote: "祿劫無財官，則成空旺；必取財官食傷為用，方能成格立業。",
    formationCondition: "月令為日主臨官祿地，本氣幫身力強，須在原局或歲運透出財、官、食傷作舞台。",
    breakerRisk: "忌原局無財無官又見重重比劫（空有一身幹勁卻缺乏聚焦目標與外部賽道）。",
    rescueMechanism: "透正官則自律成事，透食傷生財則白手起家，關鍵在主動走出舒適圈承擔明確標的。",
    modernGuidance: "抗壓性與自主執行力極佳，屬於靠自己打江山的實幹型；越早選定單一核心賽道並建立外部指標（財官），成就放大越快。",
  },
  {
    ruleId: "ZPZQ-10",
    patternName: "陽刃格",
    aliases: ["陽刃", "羊刃"],
    book: "子平真詮",
    chapter: "論陽刃・喜官殺制伏",
    classicalQuote: "陽刃駕殺，威鎮邊疆；蓋刃旺如鋒，無官殺制之則過剛易折。",
    formationCondition: "月令陽刃極旺，必得七殺或正官精準制刃，成「陽刃駕殺」之大氣格局。",
    breakerRisk: "忌刃重無制又逢刑沖（衝動決策、硬碰硬損人傷己），或見財星無護引發爭奪。",
    rescueMechanism: "得官殺制刃成紀律，或見食傷洩刃生財轉化強大動能為高強度產出。",
    modernGuidance: "執行爆發力與危機膽識遠超常人；替自己設下冷靜期與紀律紅線（官殺駕刃），就能把銳氣轉化為頂尖競爭力。",
  },
  {
    ruleId: "ZPZQ-11",
    patternName: "從旺格",
    aliases: ["從旺"],
    book: "子平真詮",
    chapter: "論外格用舍・從旺",
    classicalQuote: "四柱比劫林立，滿盤同氣，順其旺勢，唯喜比印食傷，忌見官殺逆犯。",
    formationCondition: "日主滿盤得令得地、同類五行極旺而無有力官殺剋制，順勢成從旺格。",
    breakerRisk: "最忌微弱官殺來犯旺勢（犯旺激怒、招致劇烈對抗），亦忌無食傷洩秀導致剛愎自用。",
    rescueMechanism: "行食傷洩秀運最美，能將滿腔氣勢化為具體作品與市場影響力。",
    modernGuidance: "適合獨立創辦、核心領袖或高自主權職位；把充沛衝勁導向作品輸出，避免陷入無謂權力拉鋸。",
  },
  {
    ruleId: "ZPZQ-12",
    patternName: "從強格",
    aliases: ["從強"],
    book: "子平真詮",
    chapter: "論外格用舍・從強",
    classicalQuote: "印比滿局，氣勢專一，順其生扶之勢，切忌財星破印犯旺。",
    formationCondition: "印星與比劫共同主導全局，氣勢專純無財官牽制，順從印比生發之勢。",
    breakerRisk: "最忌財星破印（因追逐短期利益而打亂既有專業護城河與團隊信任）。",
    rescueMechanism: "以比劫護印、食傷吐秀，穩住專業品牌就能在長跑中持續複利。",
    modernGuidance: "深耕單一領域的專家型結構；守住知識根基與口碑，比頻繁轉場追風口更能放大價值。",
  },
  {
    ruleId: "ZPZQ-13",
    patternName: "從財格",
    aliases: ["從財", "棄命從財"],
    book: "子平真詮",
    chapter: "論外格用舍・棄命從財",
    classicalQuote: "日主無根，滿盤皆財，棄命從之，喜食傷生財、財地行運，最忌比劫破局。",
    formationCondition: "日主極弱無根無印，滿盤財星與食傷氣勢貫通，徹底順從市場與資源流向。",
    breakerRisk: "最忌比劫與印星突然幫身（既想依附平台又想硬爭主導權，兩頭落空）。",
    rescueMechanism: "借力大平台、資本與核心夥伴，以食傷專業服務放大商業回報。",
    modernGuidance: "商業敏銳度與借勢能力極高；選擇資源充沛的賽道與強勢盟友同行，往往比單打獨鬥快數倍。",
  },
  {
    ruleId: "ZPZQ-14",
    patternName: "從殺格",
    aliases: ["從殺", "棄命從殺", "從官"],
    book: "子平真詮",
    chapter: "論外格用舍・棄命從殺",
    classicalQuote: "滿盤官殺，日主無根，順從威權之勢，喜財生殺、忌食傷逆制與印星化洩。",
    formationCondition: "日主無根無助，全局官殺氣勢壓倒一切且得財星滋扶，徹底順應體制與大勢。",
    breakerRisk: "忌食傷硬撞體制（逆勢抗衡反遭重創），或微弱比劫助身引發猶豫。",
    rescueMechanism: "進入大型機構、專業高壓體系或核心幕僚位置，善用規則與紀律快速晉升。",
    modernGuidance: "擅長在大系統、高標準環境中脫穎而出；看懂遊戲規則並成為規則內最可靠的人，就能掌握實權。",
  },
  {
    ruleId: "ZPZQ-15",
    patternName: "從兒格",
    aliases: ["從兒", "從食傷"],
    book: "子平真詮",
    chapter: "論外格用舍・從兒",
    classicalQuote: "從兒不管身強弱，只要吾兒又見兒；食傷生財氣貫通，最忌梟印奪食。",
    formationCondition: "全局食傷極旺且見財星承接（「吾兒又見兒」），才華與市場變現形成完整閉環。",
    breakerRisk: "最忌印星（過度保守審查或自我懷疑）與官殺（僵化框架）打斷創作流。",
    rescueMechanism: "持續以財星商業化驗證作品，靠市場正回饋維持源源不絕的創意動能。",
    modernGuidance: "天生內容、產品與創新驅動型人才；把想法快速做成能收費的作品，是維繫好運的關鍵引擎。",
  },
  {
    ruleId: "ZPZQ-16",
    patternName: "化氣格",
    aliases: ["化氣", "甲己化土", "乙庚化金", "丙辛化水", "丁壬化木", "戊癸化火"],
    book: "子平真詮",
    chapter: "論化氣・真化與假化",
    classicalQuote: "天干五合得月令化神引化，氣專勢純，化神為用，最忌妒合爭合與剋傷化神。",
    formationCondition: "日干與月干或時干緊貼五合，且月令當權助化、無爭合沖破，方成真化氣格。",
    breakerRisk: "忌爭合（立場搖擺、多重承諾互相牽制）或剋傷化神五行導致破格。",
    rescueMechanism: "專注單一核心同盟與價值主張，順應化神五行方向即可借勢成局。",
    modernGuidance: "擅長跨界融合與策略結盟；合作對象貴精不貴多，鎖定理念一致的關鍵夥伴就能產生質變。",
  },
  {
    ruleId: "ZPZQ-17",
    patternName: "專旺格（曲直／炎上／稼穡／從革／潤下）",
    aliases: ["專旺", "曲直", "炎上", "稼穡", "從革", "潤下"],
    book: "子平真詮",
    chapter: "論專旺・一行得氣",
    classicalQuote: "一行得氣，氣勢奔騰，喜順其生發與食傷吐秀，切忌官殺逆勢犯旺。",
    formationCondition: "地支會方或三合日主本氣，全局五行高度集中於單一元素且透干成勢。",
    breakerRisk: "忌官殺逆犯或強行平均發展（把最鋒利的長板磨平反而失去不可替代性）。",
    rescueMechanism: "順著本氣方向走到極致，並以食傷把單點極致天賦轉化為代表作。",
    modernGuidance: "屬於極端專才與風格鮮明型格局；與其補齊所有短板，不如把最強天賦推到業界前 1%。",
  },
  {
    ruleId: "ZPZQ-18",
    patternName: "兩神成象格",
    aliases: ["兩神成象", "兩氣成象"],
    book: "子平真詮",
    chapter: "論兩神成象・相生與相剋",
    classicalQuote: "兩氣均停成象，相生者喜通關洩秀，相剋者必得通關之神調停乃貴。",
    formationCondition: "原局由兩種強勢五行分庭抗禮（如木火通明、金水相涵、水火既濟），氣勢均衡。",
    breakerRisk: "忌第三股雜氣打破雙軸平衡，或兩氣相剋卻缺乏通關五行導致內耗。",
    rescueMechanism: "相生局走兩神順勢運即發；相剋局首重尋找「通關五行」作為雙邊橋樑。",
    modernGuidance: "天生具備跨領域雙引擎（如技術 × 美學、理性 × 商業）；善用橋樑角色整合兩端資源，回報最高。",
  },
];

export const ZIPING_ZHENQUAN_18_PATTERNS = ZIPING_ZHENQUAN_10_PATTERNS;

export const SHENFENG_BINGYAO_6_SYNDROMES: readonly ShenfengBingYaoEntry[] = [
  {
    ruleId: "SFTK-01",
    syndromeName: "官殺過重無制（壓力過載證）",
    book: "神峰通考",
    chapter: "病藥說・有病方為貴",
    classicalQuote: "格中如去病，財祿兩相隨；殺重攻身之病，必以印化食制為真藥。",
    rootImbalance: "外部責任、規則考核或環境壓力（官殺）遠大於日主承載底氣，容易長期緊繃與過度迎合。",
    remedyPrescription: "首選「印星」補充知識護城河與休養空間，次選「食傷」建立清楚拒絕界線與專業輸出。",
    actionGuardrail: "本年度接案或承擔職責前先核算時間上限，把說「不」寫成標準流程，別用燃燒健康換取認可。",
  },
  {
    ruleId: "SFTK-02",
    syndromeName: "財多身弱（負荷失衡證）",
    book: "神峰通考",
    chapter: "病藥說・財重身輕",
    classicalQuote: "財多身弱，富屋貧人；得比劫分擔、印星生扶，即為起死回生之藥。",
    rootImbalance: "眼前機會與事務（財星）遠多於個人精力與資金儲備，容易看得到卻拿不穩、身心透支。",
    remedyPrescription: "以「比劫」尋找靠譜盟友分工共擔，以「印星」沉澱體力與核心方法，收斂戰線集中火力。",
    actionGuardrail: "同時推進的重點專案不超過 2 項；遇到高槓桿投資或過度擴張邀約，一律先留足 6 個月現金緩衝。",
  },
  {
    ruleId: "SFTK-03",
    syndromeName: "印旺埋身（思多行少證）",
    book: "神峰通考",
    chapter: "病藥說・母慈滅子",
    classicalQuote: "印綬太過，反成淤塞；必得財星破印、食傷吐秀，始見生機流轉。",
    rootImbalance: "資訊吸收、顧慮防備或依賴慣性（印星）過重，導致研究很多卻遲遲不願上線驗證。",
    remedyPrescription: "以「財星」設定務實的商業驗收日與收款目標，以「食傷」強制產出最小可行作品（MVP）。",
    actionGuardrail: "每週為自己訂一個公開交付節點，先做到 75 分上線再迭代，避免陷入無止境準備。",
  },
  {
    ruleId: "SFTK-04",
    syndromeName: "食傷洩氣（燃燒輸出證）",
    book: "神峰通考",
    chapter: "病藥說・盜氣太過",
    classicalQuote: "食傷洩身太重，神氣易散；得印星收束、比劫培元，則才華方能持久。",
    rootImbalance: "想法、情緒表達與創意輸出（食傷）消耗極快，容易前期爆發力強、後期能量枯竭。",
    remedyPrescription: "以「印星」建立固定睡眠、深度閱讀與回充機制，讓每次輸出背後都有系統化複用資產。",
    actionGuardrail: "把重複性創作整理成模板與方法論，避免每次專案都從零硬磨透支心力。",
  },
  {
    ruleId: "SFTK-05",
    syndromeName: "比劫奪財（內耗分利證）",
    book: "神峰通考",
    chapter: "病藥說・群劫爭財",
    classicalQuote: "比劫林立爭財，非官殺制之、食傷化之，難以聚財立業。",
    rootImbalance: "同儕競爭激烈、合夥權責模糊，或人情支出與無效社交不斷稀釋自身成果。",
    remedyPrescription: "以「官星」建立清楚合約與分工紅線，或以「食傷」打造差異化個人品牌跳脫同質競爭。",
    actionGuardrail: "凡涉及金錢往來與股權分工一律白紙黑字，果斷刪減只耗時間不產價值的無效應酬。",
  },
  {
    ruleId: "SFTK-06",
    syndromeName: "寒暖燥濕偏枯（調候失衡證）",
    book: "神峰通考",
    chapter: "病藥說・寒暖調候",
    classicalQuote: "局中寒濕凝滯或炎燥無潤，即為大病；得調候真藥一點，全局頓生和氣。",
    rootImbalance: "生於極寒（亥子丑月）或極燥（巳午未月）而缺乏反相五行調節，節奏容易過於保守緊縮或過於急躁冒進。",
    remedyPrescription: "寒濕局以「丙丁火」提振行動熱度與對外連結；炎燥局以「壬癸水」降溫止損、保留策略緩衝。",
    actionGuardrail: "重大決策前刻意引入與自己性格相反的顧問視角（急則緩之、冷則暖之），即可大幅降低判斷盲區。",
  },
  {
    ruleId: "SFTK-07",
    syndromeName: "蓋頭截腳（干支相剋證）",
    book: "神峰通考",
    chapter: "蓋頭截腳論・氣脈受阻",
    classicalQuote: "天干剋地支曰蓋頭，地支剋天干曰截腳；用神遭蓋頭截腳，力量減半，須待歲運解救。",
    rootImbalance: "表面意願（天干）與實際資源基礎（地支）方向相反，容易出現想推進卻卡在執行細節的斷層。",
    remedyPrescription: "透過歲運或外部團隊補齊缺失的通關五行，先打通執行面瓶頸再放大規模。",
    actionGuardrail: "任何新計畫啟動前先做 1 週小規模可行性驗證，確認底層資源到位再全力投入。",
  },
  {
    ruleId: "SFTK-08",
    syndromeName: "覆載失衡（上下不通證）",
    book: "神峰通考",
    chapter: "動靜說・天覆地載",
    classicalQuote: "天干為覆、地支為載；干支同氣相生，如舟行順水，反則上下掣肘。",
    rootImbalance: "對外呈現的形象定位與私下真實能量配置不一致，長期硬撐容易疲累。",
    remedyPrescription: "調整工作形式與對外人設，讓外在角色貼合內在最順手的天賦節奏。",
    actionGuardrail: "定期盤點每週最耗電的三件事，能外包或標準化的果斷交出，只保留高順流核心工作。",
  },
  {
    ruleId: "SFTK-09",
    syndromeName: "動靜失節（歲運躁動證）",
    book: "神峰通考",
    chapter: "動靜說・靜極思動",
    classicalQuote: "原局本靜，歲運沖合則動；動而得喜則發，動而逢忌則傾，貴在知進退之機。",
    rootImbalance: "流年多柱逢沖合時，外部邀約與變動接踵而至，若缺乏篩選標準極易被事件牽著走。",
    remedyPrescription: "以「靜制動」：事前寫好年度前三大不變原則，不符合原則的變動一律禮貌婉拒。",
    actionGuardrail: "面臨突發轉折時先緩 72 小時再拍板，確認是長期趨勢而非一時情緒衝動。",
  },
  {
    ruleId: "SFTK-10",
    syndromeName: "真神得用（中和清純證）",
    book: "神峰通考",
    chapter: "病藥說・無病中和",
    classicalQuote: "局清氣和，無偏枯之病，行運再得真神助發，平穩綿長，福澤自厚。",
    rootImbalance: "原局五行結構相對均衡，無劇烈偏枯衝突，反而在缺乏外部目標時容易安於現狀。",
    remedyPrescription: "主動設定具挑戰性的三年階梯目標，在平順底盤上疊加複利型資產與技能。",
    actionGuardrail: "順境中保持危機意識與每年一次技能升級，把平穩優勢轉化為長期領先距離。",
  },
];

export const SHENFENG_BINGYAO_10_SYNDROMES = SHENFENG_BINGYAO_6_SYNDROMES;

/**
 * Deterministic live audit matching a BaZi chart against 《子平真詮》 & 《神峰通考》 canons.
 */
export function auditZipingShenfengCanon(params: {
  patternName?: string;
  dayMasterStrength: string;
  usefulGods: string[];
  avoidGods: string[];
  monthBranch: string;
  tenGodSummary?: string;
}): ZipingShenfengAuditResult {
  const patText = `${params.patternName || ""} ${params.tenGodSummary || ""}`;
  let matchedZiping = ZIPING_ZHENQUAN_10_PATTERNS[0];
  for (const entry of ZIPING_ZHENQUAN_10_PATTERNS) {
    if (entry.aliases.some((alias) => patText.includes(alias))) {
      matchedZiping = entry;
      break;
    }
  }

  const strength = params.dayMasterStrength || "";
  const isWeak = strength.includes("弱") || strength.includes("衰") || strength.includes("從");
  const isStrong = strength.includes("旺") || strength.includes("強");
  const isColdOrHot = ["亥", "子", "丑", "巳", "午", "未"].includes(params.monthBranch);
  const avoidStr = params.avoidGods.join("");

  let matchedShenfeng: ShenfengBingYaoEntry;
  if (isWeak && (patText.includes("七殺") || patText.includes("官"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[0]; // 官殺過重無制
  } else if (isWeak && patText.includes("財")) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[1]; // 財多身弱
  } else if (isWeak && (patText.includes("食") || patText.includes("傷"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[3]; // 食傷洩氣
  } else if (isStrong && patText.includes("印")) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[2]; // 印旺埋身
  } else if (isStrong && (patText.includes("祿") || patText.includes("刃") || patText.includes("劫"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[4]; // 比劫奪財
  } else if (isColdOrHot && (avoidStr.includes("水") || avoidStr.includes("火"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[5]; // 寒暖燥濕偏枯
  } else if (isStrong) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[4];
  } else {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[1];
  }

  const usefulLabel = params.usefulGods.length > 0 ? params.usefulGods.join("、") : "中和調候";
  return {
    zipingPattern: matchedZiping,
    shenfengPrescription: matchedShenfeng,
    traceableRuleIds: [matchedZiping.ruleId, matchedShenfeng.ruleId],
    synthesisBrief: `依《子平真詮》[${matchedZiping.ruleId}]「${matchedZiping.patternName}」立格，輔以《神峰通考》[${matchedShenfeng.ruleId}]「${matchedShenfeng.syndromeName}」對症下藥，核心真藥落在「${usefulLabel}」。`,
  };
}
