/**
 * 卡巴拉深層典籍專庫：拉馬克字母四法 × PaRDeS 四層 × 十質點陰影覺察（Qliphoth）× 光輝／光明之書
 * (Kabbalah Deep Classics, Ramak Gate 30 Letter Science, Qliphoth Shadow Awareness & Zohar/Bahir Canon DB)
 * Pure data layer: zero imports from engines or UI.
 * Sources: 《Sefer HaBahir》《Sefer HaZohar》《Pardes Rimmonim (Gate 30)》《Etz Chaim》（公版古典轉寫繁體）
 */

import type { SephirahId } from "./kabbalahTreeDB";

export interface RamakLetterMethodEntry {
  ruleId: string;
  family: "拉馬克字母四法" | "PaRDeS 四層解讀";
  term: string;
  hebrew: string;
  zhTitle: string;
  citation: string;
  classicalExample: string;
  plainExplanation: string;
  modernUse: string;
}

export interface QliphothShadowProfile {
  ruleId: string;
  sephirahId: Exclude<SephirahId, "daath">;
  sephirahZh: string;
  qliphahName: string;
  qliphahZh: string;
  citation: string;
  shadowPattern: string;
  dailyTrigger: string;
  tikkunGrounding: string;
}

export interface ZoharBahirCanonEntry {
  ruleId: string;
  book: "光輝之書 Zohar" | "光明之書 Bahir" | "石榴園 Pardes Rimmonim" | "生命之樹 Etz Chaim";
  title: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  modernPractice: string;
}

export const RAMAK_LETTER_OPERATIONS_8_DB: readonly RamakLetterMethodEntry[] = [
  {
    ruleId: "KB-M01",
    family: "拉馬克字母四法",
    term: "Gematria",
    hebrew: "גימטריא",
    zhTitle: "數秘換算（九制數值共振）",
    citation: "《石榴園 Pardes Rimmonim・第三十門》",
    classicalExample: "אהבה（愛 = 13）與 אחד（合一 = 13）同值；אין סוף（無限 = 207）與 אור（光 = 207）共振。",
    plainExplanation: "將每個希伯來字母映射為標準數、尾字大數（Gadol）、約減數（Katan）、序數（Siduri）或全拼展開（Milui），藉同值共振發現看似無關概念間的深層關聯。",
    modernUse: "用來提煉個人名字或年度關鍵詞的核心數秘軸線，尋找值得對齊的生命主題。",
  },
  {
    ruleId: "KB-M02",
    family: "拉馬克字母四法",
    term: "Temurah · Atbash",
    hebrew: "תמורה・אתב״ש",
    zhTitle: "阿特巴希鏡像換字法",
    citation: "《石榴園 Pardes Rimmonim・第三十門・換字篇》",
    classicalExample: "首尾鏡像對換（א↔ת、ב↔ש、ג↔ר），如聖名 יהוה 經 Atbash 映射為 מצפץ（數值 300）。",
    plainExplanation: "將 22 字母首尾反轉對照，用來觀察表層訊號背後的對稱暗面與隱藏推力。",
    modernUse: "遇到卡關議題時做「反面換位思考」：把顯性目標翻轉看清自己真正害怕失去什麼。",
  },
  {
    ruleId: "KB-M03",
    family: "拉馬克字母四法",
    term: "Temurah · Albam",
    hebrew: "תמורה・אלב״ם",
    zhTitle: "阿爾巴姆對折換字法",
    citation: "《石榴園 Pardes Rimmonim・第三十門・換字篇》",
    classicalExample: "將 22 字母折成前後兩半各 11 字對換（א↔ל、ב↔מ、ג↔נ……כ↔ת）。",
    plainExplanation: "對折映射象徵「內外半場對照」：前半段代表構想與起心動念，後半段代表承載與外顯結果。",
    modernUse: "檢視你的想法與實際交付之間是否存在半場落差，找出最需要補強的轉換節點。",
  },
  {
    ruleId: "KB-M04",
    family: "拉馬克字母四法",
    term: "Tzeruf & Notarikon",
    hebrew: "צירוף ונוטריקון",
    zhTitle: "字母重排（Tzeruf）與首尾縮字（Notarikon）",
    citation: "《石榴園 Pardes Rimmonim・第三十門・組合篇》",
    classicalExample: "同組字母重排：ענג（喜悅 Oneg = 123）與 נגע（困擾 Nega = 123）僅差字母次序；首字縮合：אל מלך נאמן → אמן（Amen）。",
    plainExplanation: "相同的三個元素，只要調整排列優先順序，困擾就能轉成滋養；縮字法則把長段原則壓縮為一句可隨時喚醒的錨點。",
    modernUse: "當生活壓力變重時，不必換掉整個人生素材，先調整每日時間與優先次序就能改寫體感。",
  },
  {
    ruleId: "KB-M05",
    family: "PaRDeS 四層解讀",
    term: "Peshat",
    hebrew: "פשט",
    zhTitle: "字面實相層（Peshat）",
    citation: "《光輝之書 Zohar・PaRDeS 四層法》",
    classicalExample: "先看文字與盤面最直接、無須延伸聯想的事實陳述。",
    plainExplanation: "任何深入解讀都不可架空現實事實：先確認出生時間、生活處境、收支與身體作息等客觀條件。",
    modernUse: "讀盤第一步先寫下眼前三個具體事實，避免把想像當成現況。",
  },
  {
    ruleId: "KB-M06",
    family: "PaRDeS 四層解讀",
    term: "Remez",
    hebrew: "רמז",
    zhTitle: "暗示共振層（Remez）",
    citation: "《光輝之書 Zohar・PaRDeS 四層法》",
    classicalExample: "透過數秘、字母路徑與重複出現的意象看見潛在脈絡。",
    plainExplanation: "Remez 意為「提示」，正是數秘學與生命之樹路徑對照所處的層次——看見反覆出現的模式與共振線索。",
    modernUse: "觀察最近三個月反覆出現的阻礙或機緣，把它對回生命之樹的對應質點。",
  },
  {
    ruleId: "KB-M07",
    family: "PaRDeS 四層解讀",
    term: "Derash",
    hebrew: "דרש",
    zhTitle: "比較推演層（Derash）",
    citation: "《光輝之書 Zohar・PaRDeS 四層法》",
    classicalExample: "把不同典籍、星盤與塔羅並列比對，從異同之間推導可行策略。",
    plainExplanation: "透過跨系統對照與自我提問，把抽象符號轉成具體可驗證的生活實驗與選擇準則。",
    modernUse: "將生命之樹與本命星盤、塔羅牌陣並排檢視，抓出交集最明確的單一行動。",
  },
  {
    ruleId: "KB-M08",
    family: "PaRDeS 四層解讀",
    term: "Sod",
    hebrew: "סוד",
    zhTitle: "內在洞見層（Sod）",
    citation: "《光輝之書 Zohar・PaRDeS 四層法》",
    classicalExample: "靜心觀照後的直接明瞭，從「向外追問答案」轉為「向內安頓中心」。",
    plainExplanation: "Sod 指向踏實走過前面三層之後，內心自然沉澱出的平靜與篤定感，遠離玄奧賣弄。",
    modernUse: "在重要抉擇前留給自己十分鐘安靜空白，確認這個決定是否符合你真實的長遠方向。",
  },
];

export const QLIPHOTH_SHADOW_10_DB: readonly QliphothShadowProfile[] = [
  {
    ruleId: "KB-Q01",
    sephirahId: "kether",
    sephirahZh: "王冠 Kether",
    qliphahName: "Thaumiel",
    qliphahZh: "雙頭分裂殼（意志分歧）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "同時追逐兩個互相矛盾的終極目標，或在完美主義與虛無逃避之間反覆擺盪。",
    dailyTrigger: "想法極宏大卻遲遲不願選定單一主線，總覺得還沒等到最完美時機。",
    tikkunGrounding: "只選一件未來九十天最重要的事寫在紙上，允許其他九個選項先暫緩。",
  },
  {
    ruleId: "KB-Q02",
    sephirahId: "chokhmah",
    sephirahZh: "智慧 Chokhmah",
    qliphahName: "Ghagiel",
    qliphahZh: "阻滯迷霧殼（失焦散亂）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "靈感爆棚卻缺乏容器收束，不斷開啟新計畫來逃避舊計畫的收尾摩擦。",
    dailyTrigger: "每週都有新點子，卻發現上個月的專案仍停在 60% 進度。",
    tikkunGrounding: "為自己設下「同時最多兩條進行中主線」規則，完成一條才准開啟下一條。",
  },
  {
    ruleId: "KB-Q03",
    sephirahId: "binah",
    sephirahZh: "理解 Binah",
    qliphahName: "Satariel",
    qliphahZh: "隱蔽僵化殼（過度設防）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "把保護品質的規則變成阻擋變化的高牆，因害怕犯錯而拒絕真實回饋。",
    dailyTrigger: "習慣先找出一百個會失敗的理由，或對自己與夥伴過度挑剔苛責。",
    tikkunGrounding: "區分「不可逆底線」與「可修正小實驗」，把風險可控的事先推出去驗證。",
  },
  {
    ruleId: "KB-Q04",
    sephirahId: "chesed",
    sephirahZh: "慈悲 Chesed",
    qliphahName: "Gamchicoth",
    qliphahZh: "過度溢流殼（無界討好）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "善意失去邊界，過度答應、過度給予或盲目樂觀，最後耗乾自身資源。",
    dailyTrigger: "明知行程已滿卻因不好意思拒絕而接下消耗型人情。",
    tikkunGrounding: "練習溫和而清楚地說「這週檔期已滿，下個月初再幫你評估」，守住給予的續航力。",
  },
  {
    ruleId: "KB-Q05",
    sephirahId: "geburah",
    sephirahZh: "嚴厲 Geburah",
    qliphahName: "Golachab",
    qliphahZh: "焦灼過剛殼（急躁硬碰）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "把果斷變成急躁攻擊或非黑即白，為了效率與輸贏燒掉合作信任。",
    dailyTrigger: "遇意見不合立刻想反駁或切斷關係，事後才發現其實有折衷空間。",
    tikkunGrounding: "發火或下重決定前先強制延遲三十分鐘，把指責改寫為具體修改條件。",
  },
  {
    ruleId: "KB-Q06",
    sephirahId: "tiphareth",
    sephirahZh: "美麗 Tiphareth",
    qliphahName: "Thagirion",
    qliphahZh: "虛榮爭勝殼（形象綁架）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "把重心從「內在真實一致」滑向「維持外在光鮮與他人掌聲」，內外逐漸失聯。",
    dailyTrigger: "做決定前第一個念頭是「別人會怎麼看」，而非「這是否對齊我的核心價值」。",
    tikkunGrounding: "每週留一段無人觀看的時間做一件單純滋養自己的事，校準內在真實中心。",
  },
  {
    ruleId: "KB-Q07",
    sephirahId: "netzach",
    sephirahZh: "勝利 Netzach",
    qliphahName: "A'arab Zaraq",
    qliphahZh: "情緒逸散殼（依附成癮）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "被即時多巴胺、浪漫投射或情緒起伏牽著走，讓長期承諾在波動中鬆動。",
    dailyTrigger: "心情好就過度承諾，心情低落就想立刻抽身或刷手機逃避。",
    tikkunGrounding: "把熱情接上固定的日常小習慣，不靠情緒高點撐進度，改靠平靜時的節律。",
  },
  {
    ruleId: "KB-Q08",
    sephirahId: "hod",
    sephirahZh: "榮耀 Hod",
    qliphahName: "Samael",
    qliphahZh: "巧辯內耗殼（過度合理化）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "用大量邏輯分析、名詞研究與自我說服來合理化拖延，卻迴避真正的情感與行動。",
    dailyTrigger: "做了十頁比較表依然沒有踏出第一步，或在爭論裡只想證明自己邏輯無懈可擊。",
    tikkunGrounding: "關掉多餘分頁，把眼前問題縮成三行重點，今天內完成一個可驗證的實體動作。",
  },
  {
    ruleId: "KB-Q09",
    sephirahId: "yesod",
    sephirahZh: "基礎 Yesod",
    qliphahName: "Gamaliel",
    qliphahZh: "幻象慣性殼（腦補焦慮）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "被未經核實的深夜腦補、舊創傷投射或混亂作息拖住，把擔憂誤當成直覺。",
    dailyTrigger: "還沒向對方確認就先在腦中演完十場最壞劇本，影響睡眠與專注。",
    tikkunGrounding: "先顧好睡眠與水分，隔天白天用一句直接而溫和的提問核對事實。",
  },
  {
    ruleId: "KB-Q10",
    sephirahId: "malkuth",
    sephirahZh: "王國 Malkuth",
    qliphahName: "Nahemoth",
    qliphahZh: "沉重滯留殼（瑣事麻木）",
    citation: "《生命之樹 Etz Chaim・器皿殼層論》",
    shadowPattern: "陷入日復一日的瑣碎帳單與機械忙碌，對身體疲勞與長遠方向逐漸麻木。",
    dailyTrigger: "每天都很忙卻說不出這季累積了什麼代表作，對改變感到提不起勁。",
    tikkunGrounding: "先整理桌面與財務帳目，每天早晨把前四十五分鐘留給最能創造長線價值的事。",
  },
];

export const ZOHAR_BAHIR_CANON_12_DB: readonly ZoharBahirCanonEntry[] = [
  {
    ruleId: "KB-Z01",
    book: "光明之書 Bahir",
    title: "十道神聖言說與生命之樹雛形",
    citation: "《光明之書 Sefer HaBahir・§118–124》",
    classicalQuote: "樹幹立於中軸，枝葉承載十道源泉，水流自上而下澆灌全園，無一枝獨斷於根。",
    plainInterpretation: "《光明之書》最早以「樹」比喻十質點之間的有機滋養，提醒我們靈感、情緒、邏輯與現實交付是一體相連的生態系統。",
    modernPractice: "遇見單一領域卡關時，往上檢視初衷、往下檢視作息與執行，往往一處鬆動全盤皆通。",
  },
  {
    ruleId: "KB-Z02",
    book: "光明之書 Bahir",
    title: "光與器皿的對稱法則",
    citation: "《光明之書 Sefer HaBahir・§13》",
    classicalQuote: "無器則光散，無光則器空；先造能承重之器，再迎澎湃之流。",
    plainInterpretation: "好機會（光）降臨時，如果日常作息、現金流與團隊分工（器皿）沒有先擴容，反而會手忙腳亂。",
    modernPractice: "在追逐更大流量或職位前，先把交付流程與體能緩衝墊厚一層。",
  },
  {
    ruleId: "KB-Z03",
    book: "光輝之書 Zohar",
    title: "三柱調和・慈悲與嚴厲的中道",
    citation: "《光輝之書 Zohar・創世卷 Bereshit》",
    classicalQuote: "右為擴張之水，左為收束之火；唯有中柱以清風調和，水火方不相滅。",
    plainInterpretation: "太過寬鬆容易失序、太過嚴苛容易折斷；真正的成熟是在擴張與設限之間動態校準中軸。",
    modernPractice: "重大方案同時設定「進攻目標」與「止損紅線」，讓右柱願景與左柱風控並肩運作。",
  },
  {
    ruleId: "KB-Z04",
    book: "光輝之書 Zohar",
    title: "上行與下行的覺醒呼應",
    citation: "《光輝之書 Zohar・出埃及卷 Shemot》",
    classicalQuote: "下方先動一念清淨實踐，上方始降相應之回應。",
    plainInterpretation: "改變不會憑空從天而降，往往是我們先在現實生活裡踏出一個誠實小步，外部資源與貴人機緣才隨之啟動。",
    modernPractice: "別等完全想通才開始，先交付第一個小成果去換取真實世界的回饋。",
  },
  {
    ruleId: "KB-Z05",
    book: "光輝之書 Zohar",
    title: "言語即建築材料",
    citation: "《光輝之書 Zohar・民數卷 Bamidbar》",
    classicalQuote: "口出之言非止聲波，乃在形成界構築關係與事實的磚石。",
    plainInterpretation: "我們反覆對自己與他人說的句子，會直接塑造合作信任度與潛意識的行動門檻。",
    modernPractice: "把習慣性的自我貶抑或抱怨，改寫成清楚的需求表達與下一步動作。",
  },
  {
    ruleId: "KB-Z06",
    book: "光輝之書 Zohar",
    title: "七十二聖名三句交織結構",
    citation: "《光輝之書 Zohar・Beshalach》",
    classicalQuote: "出埃及記十四章十九、二十、二十一節各含七十二字，順逆交織成七十二組三字母印記。",
    plainInterpretation: "Shem HaMephorash 七十二聖名源於嚴謹的古典矩陣構造：將三段等長經文按「順行—逆行—順行」逐字縱向拼合為七十二組三字母印記，精準對映黃道每五度區間。",
    modernPractice: "將本命守護聖名視為一份年度靜心提醒詞，提醒自己最容易發光的靈魂天賦方向。",
  },
  {
    ruleId: "KB-Z07",
    book: "石榴園 Pardes Rimmonim",
    title: "十質點互含・質點之中皆有十質點",
    citation: "《石榴園 Pardes Rimmonim・第五門》",
    classicalQuote: "每一質點皆非孤立單色，其內復涵十質點之全息微構。",
    plainInterpretation: "例如在嚴厲（紀律）之中仍保有慈悲（善意），在慈悲（分享）之中也需要理解（邊界）；卡巴拉拒絕單一標籤化的扁平解讀。",
    modernPractice: "設立工作界線時保留尊重溫度，對人溫柔時同樣守住原則底線。",
  },
  {
    ruleId: "KB-Z08",
    book: "石榴園 Pardes Rimmonim",
    title: "四界色階與意識頻率轉換",
    citation: "《石榴園 Pardes Rimmonim・第十門・色階論》",
    classicalQuote: "同一質點在原型、創造、形成、物質四界呈現不同色光，依觀照層次而定。",
    plainInterpretation: "同一個天賦在靈感層、規劃層、溝通層與執行層展現的樣貌不同，這正是《Liber 777》四色階（King／Queen／Emperor／Empress）的理論源頭。",
    modernPractice: "在生命之樹切換四色階觀察你的主導質點，分辨目前該強化構想、情緒溝通還是落地執行。",
  },
  {
    ruleId: "KB-Z09",
    book: "石榴園 Pardes Rimmonim",
    title: "器皿清潔與情緒轉譯",
    citation: "《石榴園 Pardes Rimmonim・第二十四門》",
    classicalQuote: "怒氣與焦慮皆為未經疏導之火，收斂其過激則反成勇氣與專注。",
    plainInterpretation: "拉馬克主張直接辨識負面情緒背後的真實能量，將之轉化為界線保護或行動燃料，取代無效壓抑。",
    modernPractice: "情緒湧起時先寫下「我在保護哪一個重要價值」，立刻能把內耗轉成建設性選擇。",
  },
  {
    ruleId: "KB-Z10",
    book: "生命之樹 Etz Chaim",
    title: "收縮留白（Tzimtzum）・先退一步方能開局",
    citation: "《生命之樹 Etz Chaim・首門・收縮論》",
    classicalQuote: "無限之光主動收縮留出空隙，萬物器皿始得存立空間。",
    plainInterpretation: "塞滿日程與控制欲只會窒息創造力；懂得主動刪減、留白與退讓一步，新機會與好夥伴才進得來。",
    modernPractice: "每週刻意清出兩小時無會議留白時段，讓重要決策有呼吸與沉澱的空間。",
  },
  {
    ruleId: "KB-Z11",
    book: "生命之樹 Etz Chaim",
    title: "碎裂化重組・器皿升級（Shevirah → Tikkun）",
    citation: "《生命之樹 Etz Chaim・器皿碎裂門》",
    classicalQuote: "舊器不勝新光而裂，散落火花待後人於日常善舉中逐一拾回修復。",
    plainInterpretation: "人生計畫受挫或關係重整，往往是因為內在格局長大了、舊容器裝不下；修復（Tikkun）的本質是在碎片裡挑出真正有價值的經驗重建結構。",
    modernPractice: "把一次不如意的專案經驗拆出三條可複用原則，碎裂就轉化為長期底氣。",
  },
  {
    ruleId: "KB-Z12",
    book: "生命之樹 Etz Chaim",
    title: "五重聖面（Partzufim）・從孤點走向協作系統",
    citation: "《生命之樹 Etz Chaim・聖面重構門》",
    classicalQuote: "單一質點易偏易折，重組為五重完整聖面後，各部彼此支撐方能恆久。",
    plainInterpretation: "成熟的人生講求系統協作：讓願景、創意、制度、心輪協調與落地交付彼此照應，勝過單一長板孤軍奮戰。",
    modernPractice: "檢視你的五重聖面原型，刻意在日常工作流中補上與你互補的檢核習慣或夥伴。",
  },
];

export function lookupQliphothBySephirah(
  sephirahId: SephirahId,
): QliphothShadowProfile | undefined {
  if (sephirahId === "daath") return undefined;
  return QLIPHOTH_SHADOW_10_DB.find((row) => row.sephirahId === sephirahId);
}
