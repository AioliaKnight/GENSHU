import type { BaguaKey } from "./iching64Hexagrams";

/**
 * 《河洛理數》古典原典歌訣與評斷法則資料庫（宋・陳摶傳、邵雍演、明崇禎・史應選校訂）
 *
 * 工程參考與開源對照：
 * - GaoRenYouShu/XuanJiPaiPan（玄機排盤・河洛理數模組）
 * - godvstoaa/bat-tu-dung-than（heluo 河洛命卦橋接八字與周易64卦）
 * - Horace-Maxwell/Horosa-Web-App-comprehensively-improved-MacOS（Heluo Lishu 先後天命卦）
 */

export interface HeluoStemNumberSpec {
  stem: string;
  trigram: BaguaKey;
  number: number;
  polarity: "odd" | "even";
  verse: string;
}

export interface HeluoBranchNumberSpec {
  branch: string;
  direction: string;
  element: "水" | "木" | "火" | "金" | "土";
  oddNum: number;
  evenNum: number;
  verse: string;
}

export interface HeluoCanonRule {
  id: string;
  chapter: string;
  title: string;
  classicalQuote: string;
  plainMeaning: string;
}

/** 1. 天干配洛書數（納甲配卦歌訣） */
export const HELUO_STEM_NUMBERS: Record<string, HeluoStemNumberSpec> = {
  甲: { stem: "甲", trigram: "乾", number: 6, polarity: "even", verse: "壬甲從乾數（乾納甲壬，數六）" },
  乙: { stem: "乙", trigram: "坤", number: 2, polarity: "even", verse: "乙癸向坤求（坤納乙癸，數二）" },
  丙: { stem: "丙", trigram: "艮", number: 8, polarity: "even", verse: "丙須艮處出（艮納丙，數八）" },
  丁: { stem: "丁", trigram: "兌", number: 7, polarity: "odd", verse: "丁向兌家收（兌納丁，數七）" },
  戊: { stem: "戊", trigram: "坎", number: 1, polarity: "odd", verse: "戊從坎戶留（坎納戊，數一）" },
  己: { stem: "己", trigram: "離", number: 9, polarity: "odd", verse: "己以離門起（離納己，數九）" },
  庚: { stem: "庚", trigram: "震", number: 3, polarity: "odd", verse: "庚來震上立（震納庚，數三）" },
  辛: { stem: "辛", trigram: "巽", number: 4, polarity: "even", verse: "辛在巽方遊（巽納辛，數四）" },
  壬: { stem: "壬", trigram: "乾", number: 6, polarity: "even", verse: "壬甲從乾數（乾納甲壬，數六）" },
  癸: { stem: "癸", trigram: "坤", number: 2, polarity: "even", verse: "乙癸向坤求（坤納乙癸，數二）" },
};

/** 2. 地支配河圖生成數（每支含一奇一偶，分入天數與地數） */
export const HELUO_BRANCH_NUMBERS: Record<string, HeluoBranchNumberSpec> = {
  子: { branch: "子", direction: "北方", element: "水", oddNum: 1, evenNum: 6, verse: "亥子一六水（天一生水，地六成之）" },
  亥: { branch: "亥", direction: "北方", element: "水", oddNum: 1, evenNum: 6, verse: "亥子一六水（天一生水，地六成之）" },
  寅: { branch: "寅", direction: "東方", element: "木", oddNum: 3, evenNum: 8, verse: "寅卯三八木（天三生木，地八成之）" },
  卯: { branch: "卯", direction: "東方", element: "木", oddNum: 3, evenNum: 8, verse: "寅卯三八木（天三生木，地八成之）" },
  巳: { branch: "巳", direction: "南方", element: "火", oddNum: 7, evenNum: 2, verse: "巳午二七火（地二生火，天七成之）" },
  午: { branch: "午", direction: "南方", element: "火", oddNum: 7, evenNum: 2, verse: "巳午二七火（地二生火，天七成之）" },
  申: { branch: "申", direction: "西方", element: "金", oddNum: 9, evenNum: 4, verse: "申酉四九金（地四生金，天九成之）" },
  酉: { branch: "酉", direction: "西方", element: "金", oddNum: 9, evenNum: 4, verse: "申酉四九金（地四生金，天九成之）" },
  辰: { branch: "辰", direction: "中央", element: "土", oddNum: 5, evenNum: 10, verse: "辰戌丑未土，五十總生成" },
  戌: { branch: "戌", direction: "中央", element: "土", oddNum: 5, evenNum: 10, verse: "辰戌丑未土，五十總生成" },
  丑: { branch: "丑", direction: "中央", element: "土", oddNum: 5, evenNum: 10, verse: "辰戌丑未土，五十總生成" },
  未: { branch: "未", direction: "中央", element: "土", oddNum: 5, evenNum: 10, verse: "辰戌丑未土，五十總生成" },
};

/** 3. 洛書九宮配八卦 */
export const HELUO_LUOSHU_TRIGRAM: Record<1 | 2 | 3 | 4 | 6 | 7 | 8 | 9, BaguaKey> = {
  1: "坎",
  2: "坤",
  3: "震",
  4: "巽",
  6: "乾",
  7: "兌",
  8: "艮",
  9: "離",
};

/** 4. 《河洛理數》核心原典法則庫（供 ⌘K 檢索與專館典籍展示） */
export const HELUO_CANON_RULES: HeluoCanonRule[] = [
  {
    id: "heluo-01",
    chapter: "卷一・天地數起例",
    title: "天干納甲配洛書數歌訣",
    classicalQuote: "壬甲從乾數，乙癸向坤求。庚來震上立，辛在巽方遊。己以離門起，戊從坎戶留。丙須艮處出，丁向兌家收。",
    plainMeaning: "把出生八字的四個天干依京房納甲歸屬轉為洛書數字，奇數歸入天數、偶數歸入地數。",
  },
  {
    id: "heluo-02",
    chapter: "卷一・天地數起例",
    title: "地支河圖生成數歌訣",
    classicalQuote: "亥子一六水，寅卯三八木，巳午二七火，申酉四九金，辰戌丑未土，五十總生成。",
    plainMeaning: "四個地支各帶一奇一偶兩組河圖生成數，奇數併入天數、偶數併入地數，呈現陰陽共生的結構基底。",
  },
  {
    id: "heluo-03",
    chapter: "卷一・成卦定則",
    title: "滿二十五去天數、滿三十去地數與遇十不用",
    classicalQuote: "天數二十有五，地數三十，凡天地之數五十有五。過則減之，遇十則去零取十位。",
    plainMeaning: "奇數總和超過 25 則遞減 25，偶數總和超過 30 則遞減 30；若餘數為 10、20、30 則去零改取 1、2、3 配洛書八卦。",
  },
  {
    id: "heluo-04",
    chapter: "卷一・五數寄宮",
    title: "三元五數寄宮歌訣",
    classicalQuote: "上元男艮女為坤，女兌男離屬下元；中元陰女陽男艮，陽女陰男亦寄坤。",
    plainMeaning: "洛書中宮五數無對應單卦，須依出生所屬三元甲子（1924 前上元、1924–1983 中元、1984–2043 下元）與性別年干陰陽寄宮取卦。",
  },
  {
    id: "heluo-05",
    chapter: "卷一・先天上下卦",
    title: "陽男陰女天上地下、陰男陽女地上天下",
    classicalQuote: "陽男陰女，天數在上、地數在下；陰男陽女，地數在上、天數在下，合成先天命卦。",
    plainMeaning: "依出生年干陰陽與性別決定天數卦與地數卦的上下位置，形成代表前半生根基的「先天命卦」。",
  },
  {
    id: "heluo-06",
    chapter: "卷二・安元堂訣",
    title: "六式安元堂爻古訣",
    classicalQuote: "陰陽一二重而寄，三位雖重沒寄宮；四五無重應有寄，純爻男女不相同。",
    plainMeaning: "以出生時辰的陰陽（子至巳陽時、午至亥陰時）對照先天卦的陰陽爻數，定出統攝命局核心與大運起點的「元堂爻」。",
  },
  {
    id: "heluo-07",
    chapter: "卷二・翻後天卦",
    title: "元堂變爻、內外易位成後天卦",
    classicalQuote: "先天卦定，以元堂之爻陽變陰、陰變陽，復將上下二體互換，即成後天命卦。",
    plainMeaning: "將先天命卦的元堂爻翻轉陰陽，再把上卦與下卦互換，得出象徵人生後半場轉折與歸宿的「後天命卦」。",
  },
  {
    id: "heluo-08",
    chapter: "卷三・行運歲數",
    title: "陽爻管九年、陰爻管六年大運法",
    classicalQuote: "從元堂爻起行大運，陽爻統管九年，陰爻統管六年；先天六爻周畢，接行後天六爻。",
    plainMeaning: "每一個陽爻大運長 9 年、陰爻大運長 6 年，走完先天卦六爻（共 36 至 54 年）後無縫轉入後天命卦六爻，對應各階段人生節奏。",
  },
  {
    id: "heluo-09",
    chapter: "卷四・元堂得時論",
    title: "元堂得時與應位吉凶總綱",
    classicalQuote: "元堂居正位而得四時旺氣者，主根基穩厚、遇變能守；若元堂受沖失令，宜以柔克剛、徐圖轉機。",
    plainMeaning: "檢視元堂爻在卦中的陰陽得位（陽爻居奇位、陰爻居偶位為當位）與應爻呼應關係，據此評估順勢擴張或穩守蓄力的策略。",
  },
  {
    id: "heluo-10",
    chapter: "卷四・卦氣元氣論",
    title: "月令旺相休囚死與卦氣節律",
    classicalQuote: "卦得月令旺相者為元氣充盈，宜乘勢而作；落休囚死者氣機收斂，宜守成蓄力、避鋒待時。",
    plainMeaning: "以出生月支五行對照上下卦五行，判定命卦的旺、相、休、囚、死五態，作為進退節奏與資源配置的底層依據。",
  },
  {
    id: "heluo-11",
    chapter: "卷五・流年值年卦",
    title: "大運九六統攝・流年逐年變爻法",
    classicalQuote: "陽爻大運九年，初歲視年干陰陽定動靜，次二三歲取應爻相變，餘歲順行六爻；陰爻大運六年，自當值爻位逐年順變。",
    plainMeaning: "在大運框架下，每一年會透過逐年變爻排出專屬的「流年值年卦」與「流年當值爻辭」，用來檢視該年度的具體主題與行動重心。",
  },
];

export type HeluoGuaQiState = "旺" | "相" | "休" | "囚" | "死";

export interface HeluoYaoPositionGuide {
  line: number;
  positionRole: string;
  yi: string;
  ji: string;
  focusPoint: string;
}

/** 元堂爻位（1..6）象義、宜忌與著力點（繁體校定） */
export const HELUO_YAO_POSITION_GUIDES: Record<number, HeluoYaoPositionGuide> = {
  1: {
    line: 1,
    positionRole: "居一卦之始，如事之端基，宜潛養蓄勢，未可驟進",
    yi: "潛養蓄勢、打牢根基、把手上的基本功做實",
    ji: "搶先出手、急求速成、過早與人爭鋒",
    focusPoint: "把時間與力氣投在打基礎：補短板、累積專業籌碼，先把小局做穩。",
  },
  2: {
    line: 2,
    positionRole: "居下卦之中，得中道，進退有據，根基穩健",
    yi: "守中穩步、深耕既有優勢、以誠建立長期信任",
    ji: "冒進擴張、輕易推翻根本、為了面子強出頭",
    focusPoint: "把力氣投在守成與精進：穩住現有盤面與核心關係，循序放大複利。",
  },
  3: {
    line: 3,
    positionRole: "居下卦之終、內外交界，變動多端，宜慎宜勤",
    yi: "勤勉應變、兩頭照應、關鍵節點反覆核驗",
    ji: "疏忽細節、硬撐不退、讓單一失誤拖累全局",
    focusPoint: "把力氣投在銜接與風控：做好過渡期管理與備案，穩渡內外轉折點。",
  },
  4: {
    line: 4,
    positionRole: "近尊位而多懼，輔佐樞紐之位，進退須審時",
    yi: "輔佐協調、貼近決策核心、審時度勢靈活進退",
    ji: "擅專越位、鋒芒過露、未獲共識即驟然改向",
    focusPoint: "把力氣投在整合與協調：成為關鍵推手與橋梁，進退皆留轉圜空間。",
  },
  5: {
    line: 5,
    positionRole: "一卦尊位，得中主事，氣數最旺之核心位",
    yi: "主事擔綱、定錨方向、聚攏資源推進主線",
    ji: "優柔失時、孤行獨斷、只顧位勢而忽略團隊承接",
    focusPoint: "把力氣投在主導與拍板：站穩核心位置定方向、聚資源，把主線推向高峰。",
  },
  6: {
    line: 6,
    positionRole: "居一卦之窮極，物極則變，盛時須知止與轉化",
    yi: "收束總結、知止而退、將成果落袋並鋪陳下一局",
    ji: "貪進不止、戀棧舊局、在氣數高點再盲目加碼",
    focusPoint: "把力氣投在收官與轉場：把既有成果制度化落地，為下一階段預留餘裕。",
  },
};

export interface HeluoGuaQiGuide {
  state: HeluoGuaQiState;
  label: string;
  yi: string;
  ji: string;
}

/** 卦氣旺相休囚死（五行對月令）進退宜忌 */
export const HELUO_GUAQI_GUIDES: Record<HeluoGuaQiState, HeluoGuaQiGuide> = {
  旺: {
    state: "旺",
    label: "得令當旺（元氣最足）",
    yi: "乘勢而作、主動爭取，把核心要事優先推進",
    ji: "恃強輕進、用力過猛、忽略善後細節",
  },
  相: {
    state: "相",
    label: "月令生助（氣勢上升）",
    yi: "借勢推進、尋求同盟相助、順勢拓展版圖",
    ji: "過度依賴外力、坐等其成、失卻主導權",
  },
  休: {
    state: "休",
    label: "功成休養（氣機平緩）",
    yi: "養精蓄銳、整理內部流程、補短修漏",
    ji: "大舉投入、盲目向外擴張、耗散心力",
  },
  囚: {
    state: "囚",
    label: "受制收斂（宜守不宜攻）",
    yi: "收斂守成、精簡戰線、量入為出",
    ji: "強行開拓、爭訟對抗、貿然重起爐灶",
  },
  死: {
    state: "死",
    label: "失令伏藏（以退為進）",
    yi: "避鋒守靜、以退為進、優先保全核心底盤",
    ji: "逆勢強為、涉險冒進、與環境硬碰硬",
  },
};

/** 《皇極經世書》《靈棋經》公版原典（就地增收，不另立詞庫檔） */
export interface HeluoRelatedCanonPassage {
  ruleId: string;
  citation: string;
  title: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const HUANGJI_JINGSHI_CORE_DB: readonly HeluoRelatedCanonPassage[] = [
  {
    ruleId: "HJJS-01",
    citation: "《皇極經世書・卷十二・觀物篇六十》",
    title: "日經天之元",
    classicalQuote: "日經天之元，月經天之會，星經天之運，辰經天之世。",
    plainInterpretation: "元會運世是把時間層層放大的尺。讀長周期先分清此刻落在哪一層，再談進退。",
  },
  {
    ruleId: "HJJS-02",
    citation: "《皇極經世書・卷十二・觀物篇六十》",
    title: "元之元一元之會十二",
    classicalQuote: "元之元一，元之會十二，元之運三百六十，元之世四千三百二十。",
    plainInterpretation: "一會十二，一運三百六十，一世四千三百二十。數字用來對齊尺度，不是用來恐嚇。",
  },
  {
    ruleId: "HJJS-03",
    citation: "《皇極經世書・卷十二・觀物篇六十》",
    title: "三十年為一世",
    classicalQuote: "古者謂三十年為一世，豈徒然哉。俟化之必洽，教之必浹，民之情始可一變矣。",
    plainInterpretation: "一世約三十年，風俗要經過涵養才會改變。個人規劃也可把三十年看成一個完整世代。",
  },
  {
    ruleId: "HJJS-04",
    citation: "《皇極經世書・卷十一・觀物篇五十一》",
    title: "天生于動，地生于靜",
    classicalQuote: "天生于動者也，地生于靜者也。一動一靜交而天地之道盡之矣。",
    plainInterpretation: "動靜交會才成節奏。該推進時行動，該沉潛時守靜，兩者輪替才完整。",
  },
  {
    ruleId: "HJJS-05",
    citation: "《皇極經世書・卷十一・觀物篇五十一》",
    title: "太陽為日，太陰為月",
    classicalQuote: "太陽為日，太陰為月，少陽為星，少陰為辰。日月星辰交而天之體盡之矣。",
    plainInterpretation: "天體以日月星辰展開。看周期時先辨哪一層在主導，再對應人事節奏。",
  },
  {
    ruleId: "HJJS-06",
    citation: "《皇極經世書・卷十一・觀物篇五十二》",
    title: "以一心觀萬心",
    classicalQuote: "以一心觀萬心，一身觀萬身，一物觀萬物，一世觀萬世。",
    plainInterpretation: "把眼前一事放回更大的人事與時間裡看，判斷會比較穩，不易被片刻情緒帶走。",
  },
  {
    ruleId: "HJJS-07",
    citation: "《皇極經世書・卷十二・觀物篇六十二》",
    title: "觀物以理",
    classicalQuote: "天所以謂之觀物者，非以目觀之也。非觀之以目而觀之以心也，非觀之以心而觀之以理也。",
    plainInterpretation: "觀察事情要回到條理。先問因果與條件，再下判斷，避免只憑印象。",
  },
  {
    ruleId: "HJJS-08",
    citation: "《皇極經世書・卷十二・觀物篇五十八》",
    title: "天下將治則人必尚義",
    classicalQuote: "天下將治則人必尚義也，天下將亂則人必尚利也。尚義則謙讓之風行焉，尚利則攘奪之風行焉。",
    plainInterpretation: "看環境風氣：重義則合作可長，重利則爭奪升高。個人選擇也可先問這件事站在哪一邊。",
  },
];

export const LINGQI_JING_CORE_DB: readonly HeluoRelatedCanonPassage[] = [
  {
    ruleId: "LQJ-01",
    citation: "《靈棋經・卷首・造靈棋法》",
    title: "十二棋分上中下",
    classicalQuote: "用霹靂木或梓木棗木檀香木為棋子十二枚，四書上字，四書中字，四書下字。",
    plainInterpretation: "靈棋以十二子分上中下，象天地人三才。問事前先把層級分開，避免混成一句空話。",
  },
  {
    ruleId: "LQJ-02",
    citation: "《靈棋經・卷首・占儀》",
    title: "一擲成卦不可再擲",
    classicalQuote: "以十二棋子一時擲之，依所得上中下成卦，不可再擲，再則無驗。",
    plainInterpretation: "同一件事問一次即可。反覆重擲只會讓判斷失焦，拿到方向後專心落實。",
  },
  {
    ruleId: "LQJ-03",
    citation: "《靈棋經・卷首・靈棋一百二十五卦象》",
    title: "大通卦升騰之象",
    classicalQuote: "第一大通卦，一上一中一下，升騰之象。",
    plainInterpretation: "上中下皆得一陽，象氣機開始上升。適合啟動計畫，但仍要把第一步做實。",
  },
  {
    ruleId: "LQJ-04",
    citation: "《靈棋經・卷首・靈棋一百二十五卦象》",
    title: "漸泰卦待時之象",
    classicalQuote: "第二漸泰卦，一上一中二下，待時之象。",
    plainInterpretation: "條件尚未全熟，宜等待窗口。等待期間把準備做完，時機到了才接得住。",
  },
  {
    ruleId: "LQJ-05",
    citation: "《靈棋經・卷首・靈棋一百二十五卦象》",
    title: "小戒卦慎防之象",
    classicalQuote: "第八小戒卦，一上二中四下，慎防之象。",
    plainInterpretation: "局面尚可，但細節有漏洞。先檢查合約、行程與資訊是否齊全。",
  },
  {
    ruleId: "LQJ-06",
    citation: "《靈棋經・卷首・靈棋一百二十五卦象》",
    title: "安泰卦賁園之象",
    classicalQuote: "第二十二安泰卦，二上二中二下，賁園之象。",
    plainInterpretation: "上下安定，利整理家園、團隊與日常秩序。把眼前可掌握的範圍先顧好。",
  },
  {
    ruleId: "LQJ-07",
    citation: "《靈棋經・後序》",
    title: "靈棋象易而作",
    classicalQuote: "靈棋象易而作也。易道奧而難知，故作靈棋以象之。",
    plainInterpretation: "靈棋是把易理化成可操作的象。讀卦仍回到陰陽消長與人事條件，不離生活。",
  },
  {
    ruleId: "LQJ-08",
    citation: "《靈棋經・後序》",
    title: "以三為經，四為緯",
    classicalQuote: "以三為經，四為緯。以上為天，中為人，下為地。一為少陽，二為少陰，三為太陽，四為老陰。",
    plainInterpretation: "先分天地人，再辨陰陽老少。層級清楚，進退才有依據。",
  },
];

export const HELUO_ZHI_ELEMENT: Record<string, "木" | "火" | "土" | "金" | "水"> = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水",
};
