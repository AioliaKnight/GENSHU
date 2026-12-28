/**
 * 七政四餘・星學大成與果老星宗專庫 (Qizheng Siyu Classical Canon Database)
 * Pure data layer: zero imports from engines or UI.
 * Sources: 明・萬民英《星學大成》、唐・《果老星宗》（公版古典術數原典轉寫繁體）
 */

export interface QizhengStarProfile {
  ruleId: string;
  starName: string;
  category: "七政" | "四餘";
  element: "陽火" | "陰水" | "金" | "木" | "水" | "火" | "土" | "餘氣";
  dignityPalaces: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  modernGuidance: string;
  eraNote: string;
}

export interface QizhengCanonRule {
  ruleId: string;
  title: string;
  axis: "命度與星主" | "恩用仇難" | "躔度與格局" | "行限節奏";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  actionTip: string;
}

export const QIZHENG_ELEVEN_STARS_DB: readonly QizhengStarProfile[] = [
  {
    ruleId: "QZ-S01",
    starName: "太陽",
    category: "七政",
    element: "陽火",
    dignityPalaces: "午宮入廟、卯宮旺地、戌宮落陷",
    citation: "《星學大成・卷一・太陽經》",
    classicalQuote: "太陽者，眾星之主，晝生之命最喜升殿向明，最忌暗曜掩光、計羅蝕度。",
    plainInterpretation: "太陽代表一個人的主體意識、公開名望、決斷格局與長期承擔力；晝生見太陽清明，多半在專業領域有清晰定位與發聲位置。",
    modernGuidance: "當太陽成為命主或恩星時，建立可被公開驗證的代表作與穩定信用，最能放大長線回報。",
    eraNote: "古籍將太陽單指朝廷爵祿與父權威望，現代轉譯為個人品牌能見度、領導決斷與核心專業主導權。",
  },
  {
    ruleId: "QZ-S02",
    starName: "太陰",
    category: "七政",
    element: "陰水",
    dignityPalaces: "未宮入廟、辰宮旺地、酉宮喜夜生",
    citation: "《星學大成・卷一・太陰經》",
    classicalQuote: "太陰者，夜生之主，晦朔弦望各有清濁，最喜水木相涵、金星生助。",
    plainInterpretation: "太陰掌管感受力、群眾共鳴、內在安頓與資金流動性；夜生且月相盈滿者，往往善於洞察人心、經營口碑與穩健累積資源。",
    modernGuidance: "先穩住睡眠、居住品質與日常現金緩衝，情緒底盤安穩後，你的洞察與說服力會自然放大。",
    eraNote: "古論常以「母儀、陰私」概括太陰，現代更對應群眾心理敏銳度、內容共鳴力與生活安全感底盤。",
  },
  {
    ruleId: "QZ-S03",
    starName: "木星（歲星）",
    category: "七政",
    element: "木",
    dignityPalaces: "寅亥二宮入廟、申巳二宮偏弱",
    citation: "《果老星宗・星辰總論・木星》",
    classicalQuote: "木星乃仁德福壽之星，得令則清高厚重，失時則好大喜功而少實功。",
    plainInterpretation: "木星象徵格局視野、教育學習、信任資本與貴人提攜；落於得位時能靠寬廣眼界與誠信打開長期合作。",
    modernGuidance: "放大機會的同時保留檢核清單，避免因為過度樂觀而低估執行成本與時間週期。",
    eraNote: "古代多對應科舉儒林與清望官職，現代則落於顧問、教育、跨界整合與品牌信譽複利。",
  },
  {
    ruleId: "QZ-S04",
    starName: "火星（熒惑）",
    category: "七政",
    element: "火",
    dignityPalaces: "卯戌二宮入廟、酉辰二宮受制",
    citation: "《果老星宗・星辰總論・火星》",
    classicalQuote: "火星性急而剛，得水濟之則為威權勇斷，燥烈無制則多口舌紛爭。",
    plainInterpretation: "火星代表行動爆發力、開疆拓土的膽識與危機處理速度；有水星或太陰調濟時果敢俐落，失衡時容易急躁搶拍。",
    modernGuidance: "把衝勁導向有明確期限的攻堅專案，遇衝突先冷卻半小時再回應，即可把銳氣化為執行優勢。",
    eraNote: "古籍多視火星為兵刑剛暴之象，現代常表現為創業破局力、談判魄力與高壓專案推進力。",
  },
  {
    ruleId: "QZ-S05",
    starName: "土星（鎮星）",
    category: "七政",
    element: "土",
    dignityPalaces: "子丑二宮入廟、午未二宮受壓",
    citation: "《星學大成・卷一・土星論》",
    classicalQuote: "土星主信重厚載，行度遲緩而功成於久，最喜火生金洩，忌木剋過甚。",
    plainInterpretation: "土星象徵結構、耐力、制度建設與時間複利；前期進展雖偏慢，一旦把流程與資產根基打牢，後勁最穩。",
    modernGuidance: "把目標拆成可持續三年的標準作業與固定儲蓄比例，不必與短線玩家比前期速度。",
    eraNote: "古論稱土星主田宅倉廩與遲發，現代則對應系統架構、合規風控、不動產與長期專業護城河。",
  },
  {
    ruleId: "QZ-S06",
    starName: "金星（太白）",
    category: "七政",
    element: "金",
    dignityPalaces: "辰酉二宮入廟、戌卯二宮偏弱",
    citation: "《果老星宗・星辰總論・金星》",
    classicalQuote: "金星主裁斷與禮樂，得水淘洗則清俊通達，逢火煉過則剛折易傷。",
    plainInterpretation: "金星兼具審美品味、價值定價能力與果斷取捨；運用得當時既有分寸美感，也能在資源分配上守住界線。",
    modernGuidance: "善用你的審美與定價敏感度打造高質感交付，別因顧全場面而無限讓步底線。",
    eraNote: "古人視金星兼掌兵刑與財帛，現代聚焦在品牌美學、商業定價、財務結構與精準取捨。",
  },
  {
    ruleId: "QZ-S07",
    starName: "水星（辰星）",
    category: "七政",
    element: "水",
    dignityPalaces: "巳申二宮入廟、亥寅二宮易散",
    citation: "《星學大成・卷一・水星論》",
    classicalQuote: "水星隨太陽而行，主智巧文辯，近陽而不焦則機敏過人，逆伏太過則多慮猶豫。",
    plainInterpretation: "水星掌管語言表達、數據分析、資訊整合與商業敏銳度；得度清明者擅長拆解複雜問題並轉成清晰方案。",
    modernGuidance: "資訊量過載時先寫出三條核心判準再做決策，避免陷入反覆比較而錯過窗口。",
    eraNote: "古籍多論詞章書記與商賈智巧，現代全面延伸至軟體工程、研究分析、媒體傳播與策略溝通。",
  },
  {
    ruleId: "QZ-S08",
    starName: "紫氣（木之餘）",
    category: "四餘",
    element: "餘氣",
    dignityPalaces: "寅亥宮得氣、忌與孛火混雜",
    citation: "《果老星宗・四餘總論・紫氣》",
    classicalQuote: "紫氣乃景星之瑞，木之餘氣，主清貴修持、逢險化夷，最喜照命照福。",
    plainInterpretation: "紫氣屬於溫潤的緩衝與精神定力，偏向內在修養、研究深度與在壓力下保持清醒的格局感。",
    modernGuidance: "留出固定獨處閱讀與靜心整理的時間，往往在安靜時刻浮現最省力的破題解法。",
    eraNote: "古籍常以方外清修或清貴文人喻紫氣，現代可理解為高專注研究力、品牌格調與心理復原力。",
  },
  {
    ruleId: "QZ-S09",
    starName: "月孛（水之餘）",
    category: "四餘",
    element: "餘氣",
    dignityPalaces: "巳申亥宮顯象、喜水木清引",
    citation: "《星學大成・卷二・月孛論》",
    classicalQuote: "月孛為太陰極遠之度，水之餘氣，機深多變，得制則奇謀獨出，無制則情執難平。",
    plainInterpretation: "月孛代表強烈直覺、非典型切入角與深層執念；引導得法時極具破框創意，失控時容易鑽牛角尖。",
    modernGuidance: "把你的敏銳觀察用在找出市場盲區與深度創作，感情與合作則需以透明對話取代猜測。",
    eraNote: "古書多對月孛語帶忌諱，現代實務視之為高張力直覺、逆向洞察與需要邊界管理的熱情。",
  },
  {
    ruleId: "QZ-S10",
    starName: "羅睺（火之餘・北交）",
    category: "四餘",
    element: "餘氣",
    dignityPalaces: "午戌宮顯勢、忌近太陽蝕光",
    citation: "《果老星宗・四餘總論・羅計》",
    classicalQuote: "羅睺為火餘，氣盛敢為，首尾與計都對宮相望，遇貴格則驟發聲勢，失度則冒進受阻。",
    plainInterpretation: "羅睺代表強烈進取心、跨界野心與放大效應，推動人走出舒適圈爭取新領域，但也考驗風險控制。",
    modernGuidance: "開拓新賽道時先做小規模驗證並設好停損線，讓企圖心走在可承擔的結構裡。",
    eraNote: "古籍對羅睺蝕日多有戒慎，現代視之為成長張力與野心引擎，重點在控速而非壓抑。",
  },
  {
    ruleId: "QZ-S11",
    starName: "計都（土之餘・南交）",
    category: "四餘",
    element: "餘氣",
    dignityPalaces: "子丑辰戌顯象、喜清靜專注",
    citation: "《星學大成・卷二・計都論》",
    classicalQuote: "計都為土餘，性沉而孤，善於精研一藝，最忌空耗疑慮而自困隅角。",
    plainInterpretation: "計都象徵過往累積的慣性專長、孤詣鑽研與斷捨離能力；適合深耕冷門硬核領域，但須防過度抽離合作。",
    modernGuidance: "盤點你早已駕輕就熟的舊本領作為底盤，同時刻意練習與外部夥伴分工，避免凡事獨扛。",
    eraNote: "古論以「孤高寡合」寫計都，現代多對應專業匠心、深度沉澱與適度抽離雜訊的能力。",
  },
];

export const QIZHENG_CANON_RULES_12_DB: readonly QizhengCanonRule[] = [
  {
    ruleId: "QZ-R01",
    title: "立命安度・先看命度主星",
    axis: "命度與星主",
    citation: "《星學大成・卷三・論命度主》",
    classicalQuote: "宮為屋宇，度為主人；命宮雖美而命度主受傷，猶如華屋無主，必先審度主強弱。",
    plainInterpretation: "七政四餘不只看十二星座宮位，更細分到二十八宿精確度數；命度主星的廟旺與受剋，直接決定個人抗壓與落地能力。",
    actionTip: "評估運勢時不只看大方向順逆，更要核對當下核心負責人的狀態與資源承載度。",
  },
  {
    ruleId: "QZ-R02",
    title: "恩星護度・生我者為貴",
    axis: "恩用仇難",
    citation: "《果老星宗・恩用仇難論》",
    classicalQuote: "生我命度者為恩星，我所剋者為用星，剋我命度者為難星，生難星者為仇星。",
    plainInterpretation: "七政四餘以命度五行為中心建立「恩、用、仇、難」四星座標：恩星代表外部補給與貴人資源，用星代表個人能主動掌控變現的產出。",
    actionTip: "順著恩星與用星的領域安排年度主力，能以較小阻力換取高倍回報。",
  },
  {
    ruleId: "QZ-R03",
    title: "難星剋度・以恩星通關化煞",
    axis: "恩用仇難",
    citation: "《星學大成・卷四・制化論》",
    classicalQuote: "難星當權不可硬敵，見恩星居間引化，反能借勢成器。",
    plainInterpretation: "遇到壓力星（難星）逼近命度時，硬碰硬只會擴大耗損；引入生助自己的「恩星」資源（例如制度、顧問或緩衝資本）即可轉壓為力。",
    actionTip: "面對高壓考題時先補齊支援系統與分工，再進場處理正面衝突。",
  },
  {
    ruleId: "QZ-R04",
    title: "晝生向陽・夜生向月",
    axis: "躔度與格局",
    citation: "《果老星宗・晝夜主星論》",
    classicalQuote: "晝生人以太陽為綱，喜木火土相輔；夜生人以太陰為紀，喜金水木相涵。",
    plainInterpretation: "與古典希臘占星的晝夜分派遙相呼應，出生在白天或夜晚決定了整張盤的能量主調與最舒服的發力方式。",
    actionTip: "白天出生者宜抓緊公開定位與明確目標，夜晚出生者宜重視人際默契、內在節奏與長線蓄能。",
  },
  {
    ruleId: "QZ-R05",
    title: "文星聚垣・水木清奇格",
    axis: "躔度與格局",
    citation: "《星學大成・卷五・格局總目》",
    classicalQuote: "水木清奇照命官，文章謀略冠時流，最忌土計混濁其度。",
    plainInterpretation: "水星的敏銳邏輯搭配木星的宏觀格局，在研究、策劃、寫作與高價值顧問領域具有顯著優勢。",
    actionTip: "把你的零散洞察整理成可複用的方法論或專欄作品，讓知識資產持續替你累積影響力。",
  },
  {
    ruleId: "QZ-R06",
    title: "金水相涵・溝通與美學變現",
    axis: "躔度與格局",
    citation: "《果老星宗・金水相涵賦》",
    classicalQuote: "金得水而愈清，水得金而有源，照臨命財二宮，巧思成業。",
    plainInterpretation: "金星的審美裁斷加上水星的語言與流通力，特別適合設計、品牌溝通、商業談判與精緻服務產業。",
    actionTip: "提案時同時兼顧「視覺質感」與「清楚數據邏輯」，成交與說服效率會明顯拉開。",
  },
  {
    ruleId: "QZ-R07",
    title: "火土相生・高壓歷練成厚器",
    axis: "躔度與格局",
    citation: "《星學大成・卷五・火土論》",
    classicalQuote: "火炎土燥則性急寡和，若得水氣潤澤，火生土厚而能任重致遠。",
    plainInterpretation: "衝勁（火）結合耐力（土）能啃下最難的硬骨頭，但長期緊繃容易耗乾耐心，需要適度留白與彈性潤滑。",
    actionTip: "大型專案中段刻意安排檢討與休整日，避免團隊在高壓推進下出現疲勞決策。",
  },
  {
    ruleId: "QZ-R08",
    title: "二十八宿躔度・四象分界",
    axis: "命度與星主",
    citation: "《星學大成・卷六・二十八宿躔度》",
    classicalQuote: "青龍角亢氐房心尾箕，白虎奎婁胃昴畢觜參，各司其氣，星入本宿為升殿。",
    plainInterpretation: "東方七政四餘以恆星二十八宿作為精細標尺，星曜落於同五行本宿時如同回到自家主場，發揮最純粹自然。",
    actionTip: "辨認自己最不費力就出成果的專業場景，把核心時間集中留在主場而非盲目跨界。",
  },
  {
    ruleId: "QZ-R09",
    title: "日月夾命・雙光護持之象",
    axis: "躔度與格局",
    citation: "《果老星宗・夾拱格》",
    classicalQuote: "日月左右夾命宮而不遭餘星沖破，主一生多得上下兩端提攜。",
    plainInterpretation: "理性目標（日）與情感支持（月）在關鍵時刻都能提供支撐，不易陷入孤立無援的局面。",
    actionTip: "善用你連結高層視野與基層體感的橋樑優勢，成為團隊裡最穩定的協調核心。",
  },
  {
    ruleId: "QZ-R10",
    title: "洞微大限・十年與歲限交接",
    axis: "行限節奏",
    citation: "《星學大成・卷八・洞微限度》",
    classicalQuote: "大限如舟行江河，流年如風浪朝夕；限度初交之際，宜穩舵而觀水勢。",
    plainInterpretation: "七政四餘以洞微大限觀十年趨勢，交限前後常伴隨角色、居住地或事業重心的切換，屬於正常過渡窗口。",
    actionTip: "在階段轉換的前半年先收尾舊帳、保留現金與體力，不必急於在過渡期押上全部籌碼。",
  },
  {
    ruleId: "QZ-R11",
    title: "飛廉驛馬・動中取機",
    axis: "行限節奏",
    citation: "《果老星宗・神煞通變》",
    classicalQuote: "驛馬照限主遷動遠行，逢恩用則因動得財，逢難仇則勞而少功，貴在擇向。",
    plainInterpretation: "變動星動起來代表跨區合作、出差、換環境或轉型機會，核心在於先核對方向是否合拍，而非為了逃避現狀亂動。",
    actionTip: "有跨城市或跨領域邀約時，先列出三個硬性檢核指標，達標再果斷啟程。",
  },
  {
    ruleId: "QZ-R12",
    title: "星盤以中和為貴・過旺亦須疏導",
    axis: "命度與星主",
    citation: "《星學大成・卷九・總斷心法》",
    classicalQuote: "太過與不及皆病也，星多聚一宮須有洩氣去路，方能流暢不塞。",
    plainInterpretation: "群星集中單一宮位代表天賦高度聚焦，但也容易在該領域過度執著；給能量安排出口與次要興趣，整體表現反而更長久。",
    actionTip: "當某一項工作佔據你超過八成情緒時，刻意安排運動或跨領域交流作為調節閥。",
  },
];
