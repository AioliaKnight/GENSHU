import type { BaziResult, BirthInput, PillarDetail } from "../types";
import { SIXTY_JIAZI_DB } from "../data/baziSixtyJiazi";
import { BRANCHES } from "../utils/ganZhiCore";

// Authentic《三命通會》神煞歌訣
export const TIAN_YI: Record<string, string[]> = {
  甲: ["丑", "未"], 戊: ["丑", "未"], 庚: ["丑", "未"],
  乙: ["子", "申"], 己: ["子", "申"],
  丙: ["亥", "酉"], 丁: ["亥", "酉"],
  壬: ["卯", "巳"], 癸: ["卯", "巳"],
  辛: ["寅", "午"],
};

export const WEN_CHANG: Record<string, string> = {
  甲: "巳", 乙: "午", 丙: "申", 丁: "酉", 戊: "申",
  己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯",
};

// 十干祿位（甲祿在寅，乙祿在卯，丙戊祿在巳，丁己祿在午，庚祿在申，辛祿在酉，壬祿在亥，癸祿在子）
export const LU_SHEN: Record<string, string> = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

// 陽干真羊刃（《淵海子平》《三命通會》正宗：甲卯、丙戊午、庚酉、壬子）
export const YANG_REN_TRUE: Record<string, string> = {
  甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子",
};

// 太極貴人（《三命通會》：悟性、玄學與深度洞察吉神）
export const TAI_JI_GUIREN: Record<string, string[]> = {
  甲: ["子", "午"], 乙: ["子", "午"],
  丙: ["卯", "酉"], 丁: ["卯", "酉"],
  戊: ["辰", "戌", "丑", "未"], 己: ["辰", "戌", "丑", "未"],
  庚: ["寅", "亥"], 辛: ["寅", "亥"],
  壬: ["巳", "申"], 癸: ["巳", "申"],
};

// 國印貴人（掌權公信力、誠信穩重）
export const GUO_YIN_GUIREN: Record<string, string> = {
  甲: "戌", 乙: "亥", 丙: "丑", 丁: "寅", 戊: "丑",
  己: "寅", 庚: "辰", 辛: "巳", 壬: "未", 癸: "申",
};

// 月德貴人（依月支查四柱天干，逢凶化吉護身吉星）
export const YUE_DE_GUIREN: Record<string, string> = {
  寅: "丙", 午: "丙", 戌: "丙",
  申: "壬", 子: "壬", 辰: "壬",
  亥: "甲", 卯: "甲", 未: "甲",
  巳: "庚", 酉: "庚", 丑: "庚",
};

// 月德合（月德五合天干：丙辛、壬丁、甲己、庚乙）
export const YUE_DE_HE: Record<string, string> = {
  寅: "辛", 午: "辛", 戌: "辛",
  申: "丁", 子: "丁", 辰: "丁",
  亥: "己", 卯: "己", 未: "己",
  巳: "乙", 酉: "乙", 丑: "乙",
};

// 紅鸞星（依年支查四柱地支，主感情喜慶人緣）
export const HONG_LUAN: Record<string, string> = {
  子: "卯", 丑: "寅", 寅: "丑", 卯: "子", 辰: "亥", 巳: "戌",
  午: "酉", 未: "申", 申: "未", 酉: "午", 戌: "巳", 亥: "辰",
};

// 魁罡四日柱（庚辰、庚戌、壬辰、戊戌：剛毅決斷領袖格）
export const KUI_GANG_DAYS = new Set(["庚辰", "庚戌", "壬辰", "戊戌"]);

// 天德貴人（《三命通會》依月支查四柱干支，最大逢凶化吉德星）
export const TIAN_DE_GUIREN: Record<string, string> = {
  寅: "丁", 卯: "申", 辰: "壬", 巳: "辛", 午: "亥", 未: "甲",
  申: "癸", 酉: "寅", 戌: "丙", 亥: "乙", 子: "巳", 丑: "庚",
};

// 天德合（天德所合之干支：丁壬、申巳、壬丁、辛丙、亥寅、甲己、癸戊、寅亥、丙辛、乙庚、巳申、庚乙）
export const TIAN_DE_HE: Record<string, string> = {
  寅: "壬", 卯: "巳", 辰: "丁", 巳: "丙", 午: "寅", 未: "己",
  申: "戊", 酉: "亥", 戌: "辛", 亥: "庚", 子: "申", 丑: "乙",
};

// 天喜星（紅鸞對宮：喜慶人緣、添丁置業之吉星）
export const TIAN_XI: Record<string, string> = {
  子: "酉", 丑: "申", 寅: "未", 卯: "午", 辰: "巳", 巳: "辰",
  午: "卯", 未: "寅", 申: "丑", 酉: "子", 戌: "亥", 亥: "戌",
};

// 金輿（祿前二位：坐車乘輿、高階資源與伴侶厚助）
export const JIN_YU: Record<string, string> = {
  甲: "辰", 乙: "巳", 丙: "未", 丁: "申", 戊: "未",
  己: "申", 庚: "戌", 辛: "亥", 壬: "丑", 癸: "寅",
};

// 紅豔煞（《三命通會》正宗依日干查地支：甲午乙申丙寅丁未戊己辰庚戌辛酉壬子癸申）
export const HONG_YAN: Record<string, string> = {
  甲: "午", 乙: "申", 丙: "寅", 丁: "未", 戊: "辰",
  己: "辰", 庚: "戌", 辛: "酉", 壬: "子", 癸: "申",
};

// 天醫星（依月支查地支前一位：對養生醫療、心理療癒具敏銳直覺）
export const TIAN_YI_DOCTOR: Record<string, string> = {
  寅: "丑", 卯: "寅", 辰: "卯", 巳: "辰", 午: "巳", 未: "午",
  申: "未", 酉: "申", 戌: "酉", 亥: "戌", 子: "亥", 丑: "子",
};

// 孤辰／寡宿（依年支三會方查：獨立精神世界、宜重深度默契）
export const GU_CHEN: Record<string, string> = {
  亥: "寅", 子: "寅", 丑: "寅",
  寅: "巳", 卯: "巳", 辰: "巳",
  巳: "申", 午: "申", 未: "申",
  申: "亥", 酉: "亥", 戌: "亥",
};

export const GUA_SU: Record<string, string> = {
  亥: "戌", 子: "戌", 丑: "戌",
  寅: "丑", 卯: "丑", 辰: "丑",
  巳: "辰", 午: "辰", 未: "辰",
  申: "未", 酉: "未", 戌: "未",
};

// 十惡大敗日 & 陰差陽錯日 & 十靈日 & 孤鸞煞 & 金神（《淵海子平》《三命通會》經典柱位神煞）
export const SHI_E_DA_BAI = new Set(["甲辰", "乙巳", "丙申", "丁亥", "戊戌", "己丑", "庚辰", "辛巳", "壬申", "癸亥"]);
export const YIN_CHA_YANG_CUO = new Set(["丙子", "丁丑", "戊寅", "辛卯", "壬辰", "癸巳", "丙午", "丁未", "戊申", "辛酉", "壬戌", "癸亥"]);
export const SHI_LING_DAYS = new Set(["甲辰", "乙亥", "丙辰", "丁酉", "戊午", "庚戌", "庚寅", "辛亥", "壬寅", "癸未"]);
export const GU_LUAN_DAYS = new Set(["乙巳", "丁巳", "辛亥", "戊申", "壬寅", "戊午", "壬子", "丙午"]);
export const JIN_SHEN_PILLARS = new Set(["乙丑", "己巳", "癸酉"]);

// 16 大古典神煞規則表（擴充至 56 星完整掃描）
export const FEI_REN: Record<string, string> = {
  甲: "酉", 乙: "申", 丙: "子", 丁: "亥", 戊: "子",
  己: "亥", 庚: "卯", 辛: "寅", 壬: "午", 癸: "巳",
};

export const XUE_REN: Record<string, string> = {
  寅: "丑", 卯: "未", 辰: "寅", 巳: "申", 午: "卯", 未: "酉",
  申: "辰", 酉: "戌", 戌: "巳", 亥: "亥", 子: "午", 丑: "子",
};

export const SANG_MEN: Record<string, string> = {
  子: "寅", 丑: "卯", 寅: "辰", 卯: "巳", 辰: "午", 巳: "未",
  午: "申", 未: "酉", 申: "戌", 酉: "亥", 戌: "子", 亥: "丑",
};

export const DIAO_KE: Record<string, string> = {
  子: "戌", 丑: "亥", 寅: "子", 卯: "丑", 辰: "寅", 巳: "卯",
  午: "辰", 未: "巳", 申: "午", 酉: "未", 戌: "申", 亥: "酉",
};

export const PI_MA: Record<string, string> = {
  子: "酉", 丑: "戌", 寅: "亥", 卯: "子", 辰: "丑", 巳: "寅",
  午: "卯", 未: "辰", 申: "巳", 酉: "午", 戌: "未", 亥: "申",
};

export const LIU_XIU_DAYS = new Set(["丙午", "丁未", "戊子", "戊午", "己丑", "己未"]);
export const BA_ZHUAN_DAYS = new Set(["甲寅", "乙卯", "丁未", "戊戌", "己未", "庚申", "辛酉", "癸丑"]);
export const JIU_CHOU_DAYS = new Set(["壬子", "壬午", "戊子", "戊午", "己酉", "己卯", "乙酉", "乙卯", "辛酉", "辛卯"]);
export const RI_DE_DAYS = new Set(["甲寅", "丙辰", "戊辰", "庚辰", "壬戌"]);
export const GONG_LU_PAIRS = new Set(["癸亥:癸丑", "癸丑:癸亥", "丁巳:丁未", "己未:己巳", "戊辰:戊午"]);

export const SI_FEI_BY_SEASON: Record<string, string[]> = {
  春: ["庚申", "辛酉"],
  夏: ["壬子", "癸亥"],
  秋: ["甲寅", "乙卯"],
  冬: ["丙午", "丁巳"],
};

export const TIAN_ZHUAN_BY_SEASON: Record<string, string> = {
  春: "乙卯", 夏: "丙午", 秋: "辛酉", 冬: "壬子",
};

export const DI_ZHUAN_BY_SEASON: Record<string, string> = {
  春: "辛卯", 夏: "戊午", 秋: "癸酉", 冬: "丙子",
};

const ZHI_ORDER_12: readonly string[] = BRANCHES;
const YANG_STEMS_SET = new Set(["甲", "丙", "戊", "庚", "壬"]);

export function getYuanChenZhi(yearZhi: string, isYangMaleOrYinFemale: boolean): string {
  const idx = ZHI_ORDER_12.indexOf(yearZhi);
  if (idx < 0) return "";
  return ZHI_ORDER_12[(idx + (isYangMaleOrYinFemale ? 7 : 5)) % 12];
}

export function getGouJiaoZhi(yearZhi: string, isYangMaleOrYinFemale: boolean): { gou: string; jiao: string } {
  const idx = ZHI_ORDER_12.indexOf(yearZhi);
  if (idx < 0) return { gou: "", jiao: "" };
  const fwd = ZHI_ORDER_12[(idx + 3) % 12];
  const bwd = ZHI_ORDER_12[(idx + 9) % 12];
  return isYangMaleOrYinFemale ? { gou: fwd, jiao: bwd } : { gou: bwd, jiao: fwd };
}

export function detectSanQi(stems: string[]): { type: string; pillar: string } | null {
  const seqs = [
    { pattern: "甲戊庚", type: "天上三奇（甲戊庚）" },
    { pattern: "乙丙丁", type: "地下三奇（乙丙丁）" },
    { pattern: "壬癸辛", type: "人中三奇（壬癸辛）" },
  ];
  const firstThree = stems.slice(0, 3).join("");
  const lastThree = stems.slice(1, 4).join("");
  for (const s of seqs) {
    if (firstThree === s.pattern) return { type: s.type, pillar: "月柱" };
    if (lastThree === s.pattern) return { type: s.type, pillar: "日柱" };
  }
  return null;
}

// 依落柱宮位多樣化解析文字，避免四柱重複千篇一律
export const PILLAR_DIVERSIFIED_MEANINGS: Record<string, Partial<Record<string, string>>> = {
  祿神: {
    年柱: "年柱建祿（歲祿）：早年家境底氣穩實，長輩傳承具實質支撐力",
    月柱: "月柱建祿（建祿格）：青年期憑硬實力開拓事業，主業變現與專業立身極強",
    日柱: "日柱坐祿（專祿）：自帶衣祿底氣與務實定力，親密伴侶亦能共享穩定資源",
    時柱: "時柱歸祿（歸祿格）：中晚年福澤厚實、長尾資產與專業口碑越老越值錢",
  },
  文昌貴人: {
    年柱: "年柱文昌：早年書香啟蒙早、舉一反三能力強，利學業基礎與長輩提攜",
    月柱: "月柱文昌：職場企劃、專業簡報與跨部門溝通表達極具說服力",
    日柱: "日柱文昌：內在邏輯清晰且具個人審美風格，伴侶互動重思想契合",
    時柱: "時柱文昌：適合長期著述、教學傳承與建立知識型代表作，晚輩才氣佳",
  },
  驛馬: {
    年柱: "年柱驛馬：早年即具遠行視野或跨地成長背景，人生舞台不限於出生地",
    月柱: "月柱驛馬：事業版圖利跨城跨國拓展、市場開拓與動態轉型，動中求財",
    日柱: "日柱驛馬：內在行動力與好奇心強，適合彈性節奏與具探索感的伴侶生活",
    時柱: "時柱驛馬：中晚年仍保持開闊視野與海外／異地佈局動能，越走越寬",
  },
  咸池桃花: {
    年柱: "年柱桃花：天生自帶好人緣與親和氣場，從小即具審美直覺與群眾魅力",
    月柱: "月柱桃花：職場公關、品牌曝光與客戶號召力出眾，善把人氣轉成商機",
    日柱: "日柱桃花：情感細膩浪漫、注重儀式感與伴侶吸引力，貴在專一透明",
    時柱: "時柱桃花：外緣魅力持久，利創作表演、美學社群與跨齡人脈連結",
  },
  華蓋: {
    年柱: "年柱華蓋：自幼早熟善思，對哲學、歷史、藝術或精神文化具天然親近感",
    月柱: "月柱華蓋：職場偏愛高門檻專業與獨立深耕，適合顧問、研究與原創設計",
    日柱: "日柱華蓋：內心精神世界豐盈，重靈魂共鳴勝過熱鬧應酬，獨處即是充電",
    時柱: "時柱華蓋：中晚年智慧沉澱深厚，利著書立說、心靈探索與高階專業傳承",
  },
  將星: {
    年柱: "年柱將星：早年即展現群體主導氣場，具備承擔責任與凝聚眾人的底氣",
    月柱: "月柱將星：職場統帥與專案推動力極強，適合帶隊攻堅或掌管核心業務",
    日柱: "日柱將星：行事果斷有主見、抗壓韌性高，關鍵時刻能穩住大局與身邊人",
    時柱: "時柱將星：中晚年具團隊領航威望，善於培養接班與整合長線資源",
  },
  真羊刃: {
    年柱: "年柱羊刃：早年磨練養成硬核抗壓力，性格剛直不服輸，宜收放有度",
    月柱: "月柱羊刃：事業攻堅魄力極強，利高壓談判與破局改革，忌與主管硬碰硬",
    日柱: "日柱羊刃：意志堅定、行動乾脆，親密關係宜多留溫柔傾聽與緩衝空間",
    時柱: "時柱羊刃：中晚年執行決斷依舊俐落，重大投資與健康作息宜設風控紅線",
  },
  飛刃: {
    年柱: "年柱飛刃：早年環境節奏多變，鍛鍊出敏捷的危機嗅覺與臨場應變力",
    月柱: "月柱飛刃：職場變革期敢於果斷止損與破局，忌因一時意氣起口角摩擦",
    日柱: "日柱飛刃：內在反應快、直覺銳利，伴侶溝通切忌冷戰或言語過於鋒利",
    時柱: "時柱飛刃：後期專案與理財須留安全邊際，行車運動保持沉著節奏",
  },
  紅鸞星: {
    年柱: "年柱紅鸞：氣質溫潤討喜、長輩人緣佳，早年即展現優雅審美與親和力",
    月柱: "月柱紅鸞：職場人脈潤滑度高，利美學、公關與合作牽線，易獲良性互動",
    日柱: "日柱紅鸞：感情氛圍浪漫真摯，極重視伴侶間的情感呼應與生活美感",
    時柱: "時柱紅鸞：人際魅力長青，中晚年生活情調豐富、與晚輩相處融洽",
  },
  天喜星: {
    年柱: "年柱天喜：自帶開朗正向氣場，家庭與早年環境多得善意支持",
    月柱: "月柱天喜：職場合作氣氛融洽，專案推進常遇順水推舟的喜慶機緣",
    日柱: "日柱天喜：性情樂觀寬和，親密關係重歡樂共鳴與正向情緒價值",
    時柱: "時柱天喜：中晚年家運與人際和樂，易享天倫、置業與成果豐收之喜",
  },
  國印貴人: {
    年柱: "年柱國印：重視信用與制度規範，早年即能贏得長輩師長高度託付",
    月柱: "月柱國印：職場具公信力與管理印信，利晉升核決、法務合規與大型組織",
    日柱: "日柱國印：待人誠懇踏實、言出必行，在合作與伴侶關係中極具安全感",
    時柱: "時柱國印：中晚年專業聲譽穩固，適合擔任顧問、評審或主導長線事業",
  },
  金輿: {
    年柱: "年柱金輿：早年生活品質與家族資源承載力佳，見識眼界開闊",
    月柱: "月柱金輿：職場易接軌高質感品牌、優質客戶與體面平台資源",
    日柱: "日柱金輿：自身與伴侶皆重生活品位，感情與物質互為實質後盾",
    時柱: "時柱金輿：中晚年資源富足安穩，享高質感生活與長線資產護城河",
  },
  劫煞: {
    年柱: "年柱劫煞：早年歷練養成機敏反應，遇突發狀況比常人更快找到破口",
    月柱: "月柱劫煞：職場競爭中嗅覺靈敏、敢於搶佔先機，忌急躁冒進或輕信口頭承諾",
    日柱: "日柱劫煞：決策果斷俐落，重大財務與感情選擇前宜多留一步冷靜核對",
    時柱: "時柱劫煞：後期拓展新局時重視合約與風險隔離，化急為穩即能取勝",
  },
  亡神: {
    年柱: "年柱亡神：早年思慮細密早熟，對人情世故與局勢變化具敏銳洞察",
    月柱: "月柱亡神：職場策略佈局與底層分析能力強，宜保心態透明防過度消耗",
    日柱: "日柱亡神：城府深沉且善於自我保護，親密關係中適度坦誠反而更省力",
    時柱: "時柱亡神：中晚年謀定而後動，把深謀遠慮轉為長線佈局與風控智慧",
  },
  元辰: {
    年柱: "年柱元辰：早年即具不甘守舊的破框思維，適應環境變動的彈性極高",
    月柱: "月柱元辰：職場賽道易歷經重組升級，主動迭代技能與預算分帳即可化耗為進",
    日柱: "日柱元辰：內在想法跳躍多元，重大決定設下停損與冷靜期最能穩住成果",
    時柱: "時柱元辰：中晚年理財宜採分散穩健配置，避免一時興起過度分散資源",
  },
};

export function diversifyShenShaMeaning(name: string, pillar: string, fallback: string): string {
  return PILLAR_DIVERSIFIED_MEANINGS[name]?.[pillar] || fallback;
}

// 福星貴人（《三命通會》正宗歌訣：甲丙寅子、乙癸丑卯、戊申己未丁亥庚午辛巳壬辰）
export const FU_XING_GUIREN: Record<string, string[]> = {
  甲: ["寅", "子"], 丙: ["寅", "子"],
  乙: ["丑", "卯"], 癸: ["丑", "卯"],
  戊: ["申"], 己: ["未"], 丁: ["亥"],
  庚: ["午"], 辛: ["巳"], 壬: ["辰"],
};

// 天廚貴人（依年干／日干查地支：食祿豐足、品味與資源享受吉星）
export const TIAN_CHU_GUIREN: Record<string, string> = {
  甲: "巳", 乙: "午", 丙: "巳", 丁: "午", 戊: "申",
  己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯",
};

// 學堂（日主長生位：聰穎好學、專業底蘊深厚）
export const XUE_TANG: Record<string, string> = {
  甲: "亥", 乙: "午", 丙: "寅", 丁: "酉", 戊: "寅",
  己: "酉", 庚: "巳", 辛: "子", 壬: "申", 癸: "卯",
};

// 詞館（日主臨官祿位：文才表達、演說寫作與專業權威）
export const CI_GUAN: Record<string, string> = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

// 德秀貴人（《三命通會》正宗：須四柱天干「德」與「秀」兼見方成真德秀）
export const DE_XIU_RULES: Record<string, { de: string[]; xiu: string[] }> = {
  寅: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  午: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  戌: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  申: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  子: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  辰: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  巳: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  酉: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  丑: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  亥: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
  卯: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
  未: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
};

// 流霞（依日干查地支：行程與身心防勞累急躁）
export const LIU_XIA: Record<string, string> = {
  甲: "酉", 乙: "戌", 丙: "未", 丁: "申", 戊: "巳",
  己: "午", 庚: "辰", 辛: "卯", 壬: "亥", 癸: "寅",
};

// 天赦日（四季逢甲子、戊寅、甲午、戊申為道統至吉解厄之日）
export function checkTianShe(monthZhi: string, dayGanZhi: string): boolean {
  if ("寅卯辰".includes(monthZhi) && dayGanZhi === "戊寅") return true;
  if ("巳午未".includes(monthZhi) && dayGanZhi === "甲午") return true;
  if ("申酉戌".includes(monthZhi) && dayGanZhi === "戊申") return true;
  if ("亥子丑".includes(monthZhi) && dayGanZhi === "甲子") return true;
  return false;
}

export function getJiangXing(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "午";
  if (["申", "子", "辰"].includes(branch)) return "子";
  if (["巳", "酉", "丑"].includes(branch)) return "酉";
  return "卯";
}

export function getJieSha(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "亥";
  if (["申", "子", "辰"].includes(branch)) return "巳";
  if (["巳", "酉", "丑"].includes(branch)) return "寅";
  return "申";
}

export function getWangShen(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "巳";
  if (["申", "子", "辰"].includes(branch)) return "亥";
  if (["巳", "酉", "丑"].includes(branch)) return "申";
  return "寅";
}

// 災煞（白虎煞：將星對沖之支——寅午戌子、申子辰午、巳酉丑卯、亥卯未酉）
export function getZaiSha(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "子";
  if (["申", "子", "辰"].includes(branch)) return "午";
  if (["巳", "酉", "丑"].includes(branch)) return "卯";
  return "酉";
}

export function getYiMa(branch: string): string {
  if ("申子辰".includes(branch)) return "寅";
  if ("寅午戌".includes(branch)) return "申";
  if ("巳酉丑".includes(branch)) return "亥";
  return "巳";
}

export function getTaoHua(branch: string): string {
  if ("申子辰".includes(branch)) return "酉";
  if ("寅午戌".includes(branch)) return "卯";
  if ("巳酉丑".includes(branch)) return "午";
  return "子";
}

export function getHuaGai(branch: string): string {
  if ("申子辰".includes(branch)) return "辰";
  if ("寅午戌".includes(branch)) return "戌";
  if ("巳酉丑".includes(branch)) return "丑";
  return "未";
}

/**
 * Authentic 56-Star ZiPing & Daoist ShenSha scan.
 * Populates COMPLETE per-pillar `pillarShenSha` directly on `pillars` and returns the deduplicated full ShenSha list.
 */
export function evaluateBaziShenSha(params: {
  pillars: PillarDetail[];
  gender: BirthInput["gender"];
  birthSeason: "春" | "夏" | "秋" | "冬";
  excludeHourPillar?: boolean;
}): BaziResult["shenSha"] {
  const { pillars, gender, birthSeason, excludeHourPillar = false } = params;
  const activePillars = excludeHourPillar ? pillars.slice(0, 3) : pillars;
  const yearGan = pillars[0].gan;
  const yearZhi = pillars[0].zhi;
  const monthZhi = pillars[1].zhi;
  const dayGan = pillars[2].gan;
  const dayZhi = pillars[2].zhi;
  const timeZhi = excludeHourPillar ? "" : pillars[3].zhi;

  const shenSha: BaziResult["shenSha"] = [];
  const pushSS = (name: string, pillar: string, fallbackMeaning: string) => {
    shenSha.push({ name, pillar, meaning: diversifyShenShaMeaning(name, pillar, fallbackMeaning) });
  };

  const allBranches = activePillars.map((p) => ({ label: p.label, zhi: p.zhi }));
  const tianYiTargets = Array.from(new Set([...(TIAN_YI[dayGan] || []), ...(TIAN_YI[yearGan] || [])]));
  const taiJiTargets = Array.from(new Set([...(TAI_JI_GUIREN[dayGan] || []), ...(TAI_JI_GUIREN[yearGan] || [])]));
  const fuXingTargets = Array.from(new Set([...(FU_XING_GUIREN[dayGan] || []), ...(FU_XING_GUIREN[yearGan] || [])]));
  const yueDeTarget = YUE_DE_GUIREN[monthZhi];
  const yueDeHeTarget = YUE_DE_HE[monthZhi];
  const tianDeTarget = TIAN_DE_GUIREN[monthZhi];
  const tianDeHeTarget = TIAN_DE_HE[monthZhi];
  const deXiuRule = DE_XIU_RULES[monthZhi];
  const allStemsOnly = activePillars.map((p) => p.gan);
  const hasTrueDeXiu =
    Boolean(deXiuRule) &&
    allStemsOnly.some(
      (st, i) =>
        deXiuRule.de.includes(st) &&
        allStemsOnly.some((other, j) => j !== i && deXiuRule.xiu.includes(other))
    );
  const dayKongWang = pillars[2].kongWang || "";
  const yearGanIsYangForSS = YANG_STEMS_SET.has(yearGan);
  const isYangMaleOrYinFemale =
    (yearGanIsYangForSS && gender === "male") || (!yearGanIsYangForSS && gender === "female");
  const yuanChenTarget = getYuanChenZhi(yearZhi, isYangMaleOrYinFemale);
  const gouJiaoTarget = getGouJiaoZhi(yearZhi, isYangMaleOrYinFemale);
  const sanQiHit = detectSanQi(allStemsOnly);

  if (sanQiHit) {
    pushSS(
      "三奇貴人",
      sanQiHit.pillar,
      `四柱順布${sanQiHit.type}：襟懷卓越、跨界悟性高，面對複雜變局能提出高維破局思路`
    );
  }
  if (RI_DE_DAYS.has(pillars[2].ganZhi)) {
    pushSS("日德", "日柱", "《三命通會》日德五日：心地厚道、處事有原則，自帶溫潤貴氣與逢凶化吉護持");
  }
  if (!excludeHourPillar && GONG_LU_PAIRS.has(`${pillars[2].ganZhi}:${pillars[3].ganZhi}`)) {
    pushSS("拱祿", "時柱", "日時夾拱暗藏日主祿位：後勁資源深厚，中晚年常在關鍵節點迎來厚積薄發之機");
  }
  if (LIU_XIU_DAYS.has(pillars[2].ganZhi)) {
    pushSS("六秀日", "日柱", "《淵海子平》六秀日：聰慧清逸、談吐與審美兼具，利創作、策劃、顧問與個人品牌");
  }
  if (BA_ZHUAN_DAYS.has(pillars[2].ganZhi)) {
    pushSS("八專日", "日柱", "干支同氣專旺：目標專注力與執行主見極強，親密關係宜柔中帶剛、多傾聽換位");
  }
  if (JIU_CHOU_DAYS.has(pillars[2].ganZhi)) {
    pushSS("九醜日", "日柱", "個人氣場鮮明易受矚目，非關容貌而重口碑界線：保持情感與公開表達透明即化為聲望");
  }
  if (SI_FEI_BY_SEASON[birthSeason]?.includes(pillars[2].ganZhi)) {
    pushSS("四廢日", "日柱", `${birthSeason}季逢四廢日：早年逆風鍛鍊務實韌性，善借平台與良師團隊合力最易大器晚成`);
  }
  if (TIAN_ZHUAN_BY_SEASON[birthSeason] === pillars[2].ganZhi) {
    pushSS("天轉日", "日柱", `${birthSeason}季天轉當令：爆發力與開拓速度極快，大事配上檢查清單與減速緩衝最能穩健收官`);
  }
  if (DI_ZHUAN_BY_SEASON[birthSeason] === pillars[2].ganZhi) {
    pushSS("地轉日", "日柱", `${birthSeason}季地轉專旺：面對環境轉折適應力強，穩住核心基本盤再分段推進最利轉運`);
  }
  if (KUI_GANG_DAYS.has(pillars[2].ganZhi)) {
    pushSS("魁罡貴人", "日柱", "剛毅果斷、掌權領袖氣場極強，最喜純粹有制、忌刑沖混雜");
  }
  if (SHI_LING_DAYS.has(pillars[2].ganZhi)) {
    pushSS("十靈日", "日柱", "聰慧敏銳、悟性超群，具高度審美直覺與專業研究天賦");
  }
  if (checkTianShe(monthZhi, pillars[2].ganZhi)) {
    pushSS("天赦日", "日柱", "道統至吉解厄之日，遇重大關卡常能化險為夷、得貴人解圍");
  }
  if (SHI_E_DA_BAI.has(pillars[2].ganZhi)) {
    pushSS("十惡大敗", "日柱", "花錢大手筆或初期財務節奏起伏大，透過強制自動化儲蓄與資產配置即可化解");
  }
  if (YIN_CHA_YANG_CUO.has(pillars[2].ganZhi)) {
    pushSS("陰差陽錯", "日柱", "親密關係與家庭觀念較有主見，溝通宜直白透明、晚婚或獨立空間更和睦");
  }
  if (GU_LUAN_DAYS.has(pillars[2].ganZhi)) {
    pushSS("孤鸞煞", "日柱", "自我主體性與精神獨立意識強，事業易獨當一面，親密關係重對等溝通");
  }
  if (JIN_SHEN_PILLARS.has(pillars[2].ganZhi)) {
    pushSS("金神", "日柱", "《三命通會》剛健成器格，性情果敢，行火土暖運最易厚積薄發");
  }
  if (!excludeHourPillar && JIN_SHEN_PILLARS.has(pillars[3].ganZhi)) {
    pushSS("金神", "時柱", "時柱金神歸宿，中晚年爆發力與抗壓擔當強，逢火暖局富貴自顯");
  }
  for (const p of activePillars) {
    if (tianDeTarget && (p.gan === tianDeTarget || p.zhi === tianDeTarget)) {
      pushSS("天德貴人", p.label, `${p.label}逢天德至善護佑：一生逢凶化吉、關鍵時刻常得天時與清望貴人相助`);
    }
    if (tianDeHeTarget && (p.gan === tianDeHeTarget || p.zhi === tianDeHeTarget)) {
      pushSS("天德合", p.label, `${p.label}逢天德相合：遇阻常得意外轉圜與善緣牽線，與天德並見福力倍增`);
    }
    if (yueDeTarget && p.gan === yueDeTarget) {
      pushSS("月德貴人", p.label, `${p.label}見月德福德吉神：天然護身光環，遇險易化險為夷、得正向口碑加持`);
    }
    if (yueDeHeTarget && p.gan === yueDeHeTarget) {
      pushSS("月德合", p.label, `${p.label}見月德相合：人際潤滑力與危機緩解能力出色，合作易成共識`);
    }
    if (p.label !== "日柱" && dayKongWang.includes(p.zhi)) {
      pushSS("空亡", p.label, `${p.label}落入日柱旬空（${dayKongWang}）：凶煞逢空反解厄，吉星逢空宜待流年填實發力`);
    }
  }
  if (hasTrueDeXiu && deXiuRule) {
    const deXiuPillar =
      pillars.find((p) => deXiuRule.xiu.includes(p.gan) && p.label === "月柱") ||
      pillars.find((p) => deXiuRule.xiu.includes(p.gan)) ||
      pillars[1];
    pushSS(
      "德秀貴人",
      deXiuPillar.label,
      "四柱天干「德」與「秀」兼見成真德秀：氣質清雅厚道、涵養深沉，能化戾氣為貴氣與長期口碑"
    );
  }
  for (const b of allBranches) {
    if (tianYiTargets.includes(b.zhi)) {
      const tianYiPosNote =
        b.label === "年柱"
          ? "年柱天乙：早年家蔭長輩提攜、遇事常得前輩指路（最尊吉神）"
          : b.label === "月柱"
          ? "月柱天乙：職場伯樂與同儕貴人強助，事業轉型最易遇良師"
          : b.label === "日柱"
          ? "日柱天乙：貼身護佑與伴侶貴人極旺，一生逢凶化吉氣場最強"
          : "時柱天乙：中晚年福澤安康，得晚輩部屬敬重與長線收成助力";
      pushSS("天乙貴人", b.label, tianYiPosNote);
    }
    if (LU_SHEN[dayGan] === b.zhi) {
      pushSS("祿神", b.label, "衣祿自足、根氣深厚，主憑自身專業立身致富");
    }
    if (fuXingTargets.includes(b.zhi)) {
      pushSS("福星貴人", b.label, `${b.label}逢福星：衣食福澤綿長，心態平和易逢順遂機緣`);
    }
    if (TIAN_CHU_GUIREN[dayGan] === b.zhi || TIAN_CHU_GUIREN[yearGan] === b.zhi) {
      pushSS("天廚貴人", b.label, `${b.label}逢天廚：食祿豐盈、懂生活美學與資源享樂，利餐飲款待與品味事業`);
    }
    if (JIN_YU[dayGan] === b.zhi) {
      pushSS("金輿", b.label, "坐擁資源乘輿之象，主體面生活、優質人脈與伴侶實質助力");
    }
    if (WEN_CHANG[dayGan] === b.zhi || WEN_CHANG[yearGan] === b.zhi) {
      pushSS("文昌貴人", b.label, "思維敏銳、利於學習研究與內容表達輸出");
    }
    if (XUE_TANG[dayGan] === b.zhi) {
      pushSS("學堂", b.label, `${b.label}見學堂：登科博學、專業進修與系統化知識累積能力極佳`);
    }
    if (CI_GUAN[dayGan] === b.zhi) {
      pushSS("詞館", b.label, `${b.label}見詞館：文采斐然、演說寫作與專業簡報極具說服力`);
    }
    if (GUO_YIN_GUIREN[dayGan] === b.zhi || GUO_YIN_GUIREN[yearGan] === b.zhi) {
      pushSS("國印貴人", b.label, "誠信可靠、具組織掌權印信與長遠公信力");
    }
    if (taiJiTargets.includes(b.zhi)) {
      pushSS("太極貴人", b.label, `${b.label}逢太極：悟性深厚、擅長洞察底層規律、道學與哲思研究`);
    }
    if (
      (b.label !== "年柱" && getJiangXing(yearZhi) === b.zhi) ||
      (b.label !== "日柱" && getJiangXing(dayZhi) === b.zhi)
    ) {
      pushSS("將星", b.label, "具統帥管理氣魄與組織執行力，適合帶隊承擔核心專案");
    }
    if (TIAN_YI_DOCTOR[monthZhi] === b.zhi) {
      pushSS("天醫星", b.label, `${b.label}見天醫：對身心養生、醫療健康或心理療癒具天然靈覺與助人緣`);
    }
    if (YANG_REN_TRUE[dayGan] === b.zhi) {
      pushSS("真羊刃", b.label, "陽干剛烈魄力極強，宜制化為權，防急躁冒進");
    }
    if (FEI_REN[dayGan] === b.zhi) {
      pushSS("飛刃", b.label, "陽刃對沖鋒芒暗藏：危機嗅覺銳利，有制化權、無制宜防急躁摩擦");
    }
    if (XUE_REN[monthZhi] === b.zhi) {
      pushSS("血刃", b.label, `${b.label}逢血刃：精細專注力高，高強度工作或出行務必重睡眠與安全防護`);
    }
    if (b.label !== "年柱" && yuanChenTarget === b.zhi) {
      pushSS("元辰", b.label, "又名大耗星：具破框變革意識，做好預算分帳與冷靜期即可化消耗為升級");
    }
    if (b.label !== "年柱" && (gouJiaoTarget.gou === b.zhi || gouJiaoTarget.jiao === b.zhi)) {
      const gjType = gouJiaoTarget.gou === b.zhi ? "勾煞" : "絞煞";
      pushSS(
        "勾絞煞",
        b.label,
        `${b.label}見${gjType}：對條款與利害關係警覺度高，合作財務一律白紙黑字、權責分明即無礙`
      );
    }
    if (b.label !== "年柱" && SANG_MEN[yearZhi] === b.zhi) {
      pushSS("喪門", b.label, `${b.label}逢喪門：重未雨綢繆與家人健康守護，落實定期健檢與充足日照作息`);
    }
    if (b.label !== "年柱" && DIAO_KE[yearZhi] === b.zhi) {
      pushSS("弔客", b.label, `${b.label}逢弔客：同理心細膩，遠行與高壓期保持清晰情緒界線並預留行程備案`);
    }
    if (b.label !== "年柱" && PI_MA[yearZhi] === b.zhi) {
      pushSS("披麻", b.label, `${b.label}逢披麻：重家族責任與情義，把掛心轉化為定期陪伴與實際健康管理`);
    }
    if (HONG_LUAN[yearZhi] === b.zhi) {
      pushSS("紅鸞星", b.label, "主情感喜慶、審美魅力與良緣互動升溫");
    }
    if (TIAN_XI[yearZhi] === b.zhi) {
      pushSS("天喜星", b.label, "喜悅人緣、合作和諧與家族慶典添福吉兆");
    }
    if (HONG_YAN[dayGan] === b.zhi) {
      pushSS("紅豔煞", b.label, `${b.label}見紅豔：自帶藝術感性與獨特個人魅力，宜專注審美表達並守好情感界線`);
    }
    if (getYiMa(yearZhi) === b.zhi || getYiMa(dayZhi) === b.zhi) {
      pushSS("驛馬", b.label, "主變動遠行、跨境發展或頻繁轉場求財");
    }
    if (getTaoHua(yearZhi) === b.zhi || getTaoHua(dayZhi) === b.zhi) {
      pushSS("咸池桃花", b.label, "人緣魅力與公眾影響力強，利於社交傳播");
    }
    if (
      (b.label !== "年柱" && getHuaGai(yearZhi) === b.zhi) ||
      (b.label !== "日柱" && getHuaGai(dayZhi) === b.zhi)
    ) {
      pushSS("華蓋", b.label, "獨立思考、重精神世界與藝術道學領悟力");
    }
    if (GU_CHEN[yearZhi] === b.zhi) {
      pushSS("孤辰", b.label, `${b.label}見孤辰：精神獨立性強、喜靜思獨處，適合深度研究與獨立決策`);
    }
    if (GUA_SU[yearZhi] === b.zhi) {
      pushSS("寡宿", b.label, `${b.label}見寡宿：重內在靈魂契合而非流於表面社交，貴在適度向親近者敞開心扉`);
    }
    if (getJieSha(yearZhi) === b.zhi || getJieSha(dayZhi) === b.zhi) {
      pushSS("劫煞", b.label, "遇突發變故反應敏捷；喜用時化作破局機敏，忌神時宜防衝動決策");
    }
    if (getZaiSha(yearZhi) === b.zhi || getZaiSha(dayZhi) === b.zhi) {
      pushSS("災煞", b.label, `${b.label}見災煞：將星對沖之煞；得吉星護持化為果敢膽識，逢忌神須重行車與合約風控`);
    }
    if (getWangShen(yearZhi) === b.zhi || getWangShen(dayZhi) === b.zhi) {
      pushSS("亡神", b.label, "城府謀略深沉善於籌劃，宜保心念澄明、切忌過度算計消耗心神");
    }
    if (LIU_XIA[dayGan] === b.zhi) {
      pushSS("流霞", b.label, `${b.label}逢流霞：行程緊湊或高壓時期宜留意交通與作息安全，保持沉著節奏`);
    }
  }

  // 天羅地網（戌亥並見為天門天羅、辰巳並見為地戶地網：道佛靈性悟性 × 關鍵風控提醒）
  const branchListOnly = allBranches.map((x) => x.zhi);
  if (branchListOnly.includes("戌") && branchListOnly.includes("亥")) {
    const targetPillar = allBranches.find((x) => x.zhi === "戌" || x.zhi === "亥")?.label || "日柱";
    pushSS("天羅地網", targetPillar, "戌亥天門並見：具深厚哲思與道佛靈性悟性，重大決策宜守規防範約束阻力");
  }
  if (branchListOnly.includes("辰") && branchListOnly.includes("巳")) {
    const targetPillar = allBranches.find((x) => x.zhi === "辰" || x.zhi === "巳")?.label || "日柱";
    pushSS("天羅地網", targetPillar, "辰巳地戶並見：直覺敏銳善察微知著，合約與合作宜留安全緩衝空間");
  }

  // 童子星（正統口訣：春秋寅子貴、冬夏卯未辰；金木馬卯合、水火雞犬多；土命逢辰巳）
  const yearNaYinEl = (SIXTY_JIAZI_DB[pillars[0].ganZhi]?.naYin || pillars[0].naYin).slice(-1);
  const tongZiTargets = new Set<string>(
    birthSeason === "春" || birthSeason === "秋" ? ["寅", "子"] : ["卯", "未", "辰"]
  );
  if (yearNaYinEl === "金" || yearNaYinEl === "木") {
    tongZiTargets.add("午");
    tongZiTargets.add("卯");
  } else if (yearNaYinEl === "水" || yearNaYinEl === "火") {
    tongZiTargets.add("酉");
    tongZiTargets.add("戌");
  } else if (yearNaYinEl === "土") {
    tongZiTargets.add("辰");
    tongZiTargets.add("巳");
  }
  if (tongZiTargets.has(dayZhi) || (!excludeHourPillar && tongZiTargets.has(timeZhi))) {
    const tzPillar = !excludeHourPillar && tongZiTargets.has(timeZhi) ? "時柱" : "日柱";
    pushSS(
      "童子星",
      tzPillar,
      "道家稱「仙緣印記」：心思純淨敏銳、審美與靈性天賦高，對親密關係重精神純粹度"
    );
  }

  const allUniqueShenSha = Array.from(
    new Map(shenSha.map((s) => [`${s.name}:${s.pillar}`, s])).values()
  );

  // Attach COMPLETE per-pillar ShenSha BEFORE any global summary cap so NO pillar (especially 日柱/時柱) is ever truncated!
  for (let i = 0; i < pillars.length; i++) {
    const p = pillars[i];
    if (excludeHourPillar && i === 3) {
      p.pillarShenSha = [];
      continue;
    }
    p.pillarShenSha = allUniqueShenSha
      .filter((s) => s.pillar === p.label)
      .map((s) => s.name)
      .slice(0, 12);
  }

  return allUniqueShenSha;
}
