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
];
