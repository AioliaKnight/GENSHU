import type { ElementName } from "../types";
import { KANGXI_CHAR_DB } from "../data/kangxiAnd81DB";

/**
 * Name Phonetics (聲調平仄起伏分析) & BaZi XiYong Curated Character Recommendation Engine.
 */

export type PingZeType = "平" | "仄";

export interface NameCharToneInfo {
  char: string;
  toneNum: 1 | 2 | 3 | 4;
  pingZe: PingZeType;
}

export interface NamePhoneticsResult {
  chars: NameCharToneInfo[];
  pattern: string; // e.g. "平仄平"
  harmonyScore: number; // 0..100
  cadenceLabel: "抑揚頓挫" | "溫潤清雅" | "剛勁明快" | "聲調偏平";
  analysis: string;
  recommendedChars: {
    element: ElementName;
    chars: { char: string; strokes: number; nuance: string }[];
  }[];
}

// High-frequency naming/surname characters mapped to Mandarin tone (1=陰平, 2=陽平, 3=上聲, 4=去聲)
const TONE_MAP: Record<string, 1 | 2 | 3 | 4> = {
  // 1聲 (陰平 - 平)
  張: 1, 孫: 1, 周: 1, 朱: 1, 郭: 1, 蕭: 1, 曾: 1, 邱: 1, 施: 1, 潘: 1,
  高: 1, 江: 1, 方: 1, 鍾: 1, 汪: 1, 丁: 1, 翁: 1, 康: 1, 溫: 1, 莊: 1,
  安: 1, 嘉: 1, 佳: 1, 欣: 1, 心: 1, 思: 1, 詩: 1, 軒: 1, 宣: 1, 希: 1,
  熙: 1, 曦: 1, 恩: 1, 均: 1, 鈞: 1, 君: 1, 軍: 1, 彬: 1, 斌: 1, 威: 1,
  芳: 1, 芬: 1, 芝: 1, 菲: 1, 萱: 1, 馨: 1, 菁: 1, 貞: 1, 真: 1, 臻: 1,
  星: 1, 昕: 1, 升: 1, 昇: 1, 昌: 1, 光: 1, 東: 1, 風: 1, 峰: 1, 鋒: 1,
  清: 1, 青: 1, 淵: 1, 溪: 1, 冰: 1, 霏: 1, 霄: 1, 飛: 1, 舒: 1, 書: 1,
  // 2聲 (陽平 - 平)
  陳: 2, 林: 2, 黃: 2, 吳: 2, 劉: 2, 楊: 2, 王: 2, 梁: 2, 徐: 2, 胡: 2,
  何: 2, 羅: 2, 彭: 2, 游: 2, 顏: 2, 韓: 2, 盧: 2, 蘇: 2, 曹: 2, 嚴: 2,
  文: 2, 明: 2, 華: 2, 國: 2, 宏: 2, 弘: 2, 鴻: 2, 豪: 2, 賢: 2, 傑: 2,
  哲: 2, 誠: 2, 承: 2, 辰: 2, 晨: 2, 成: 2, 城: 2, 淳: 2, 純: 2, 涵: 2,
  然: 2, 仁: 2, 榮: 2, 融: 2, 容: 2, 祥: 2, 翔: 2, 陽: 2, 揚: 2, 銘: 2,
  瑜: 2, 瑤: 2, 琳: 2, 琪: 2, 琦: 2, 晴: 2, 婷: 2, 彤: 2, 柔: 2, 嵐: 2,
  蘭: 2, 蓮: 2, 蓉: 2, 萍: 2, 芸: 2, 儀: 2, 宜: 2, 怡: 2, 寧: 2, 澤: 2,
  // 3聲 (上聲 - 仄)
  李: 3, 許: 3, 呂: 3, 沈: 3, 簡: 3, 馬: 3, 董: 3, 蔣: 3, 尹: 3, 史: 3,
  品: 3, 宇: 3, 羽: 3, 禹: 3, 語: 3, 雅: 3, 凱: 3, 愷: 3, 楷: 3, 偉: 3,
  瑋: 3, 煒: 3, 展: 3, 朗: 3, 敏: 3, 美: 3, 婉: 3, 穎: 3, 景: 3, 啟: 3,
  海: 3, 柏: 3, 柳: 3, 梓: 3, 曉: 3, 永: 3, 詠: 3, 彩: 3, 紫: 3, 楚: 3,
  // 4聲 (去聲 - 仄)
  蔡: 4, 鄭: 4, 謝: 4, 賴: 4, 廖: 4, 葉: 4, 鄧: 4, 趙: 4, 杜: 4, 魏: 4,
  戴: 4, 宋: 4, 范: 4, 傅: 4, 賀: 4, 顧: 4, 陸: 4, 邵: 4, 孟: 4, 薛: 4,
  憲: 4, 智: 4, 志: 4, 致: 4, 瑞: 4, 銳: 4, 睿: 4, 浩: 4, 皓: 4, 昊: 4,
  翰: 4, 漢: 4, 瀚: 4, 俊: 4, 峻: 4, 駿: 4, 毅: 4, 義: 4, 藝: 4, 逸: 4,
  靜: 4, 靖: 4, 敬: 4, 鏡: 4, 慶: 4, 勝: 4, 盛: 4, 聖: 4, 政: 4, 正: 4,
  慧: 4, 惠: 4, 蕙: 4, 莉: 4, 麗: 4, 夢: 4, 韻: 4, 耀: 4, 曜: 4, 彥: 4,
  諺: 4, 晏: 4, 宥: 4, 祐: 4, 碩: 4, 建: 4, 健: 4, 佩: 4, 珮: 4,
};

const CURATED_XIYONG_CHARS: Record<ElementName, { char: string; nuance: string }[]> = {
  木: [
    { char: "柏", nuance: "堅毅長青、根基穩厚" },
    { char: "梓", nuance: "棟樑之才、文雅清貴" },
    { char: "謙", nuance: "謙和致遠、廣結善緣" },
    { char: "萱", nuance: "溫潤忘憂、清雅大方" },
    { char: "榮", nuance: "欣欣向榮、事業繁盛" },
    { char: "楷", nuance: "端正典範、氣度恢弘" },
  ],
  火: [
    { char: "昕", nuance: "晨光初啟、明朗開拓" },
    { char: "昱", nuance: "光明照耀、前程遠大" },
    { char: "晟", nuance: "興盛光明、朝氣蓬勃" },
    { char: "朗", nuance: "豁達通透、神采奕奕" },
    { char: "彤", nuance: "溫熱赤誠、靈動雅緻" },
    { char: "曜", nuance: "星光璀璨、領導氣場" },
  ],
  土: [
    { char: "安", nuance: "沉穩安泰、心境平和" },
    { char: "宇", nuance: "胸懷格局、氣宇軒昂" },
    { char: "宥", nuance: "寬厚包容、貴人相助" },
    { char: "碩", nuance: "學識豐碩、厚積薄發" },
    { char: "維", nuance: "思慮周密、守正創新" },
    { char: "辰", nuance: "日月星辰、蓄勢待發" },
  ],
  金: [
    { char: "鈞", nuance: "千鈞重任、公正穩重" },
    { char: "銘", nuance: "銘記初心、名聲遠播" },
    { char: "瑞", nuance: "祥瑞吉兆、順遂圓滿" },
    { char: "誠", nuance: "信實篤行、合作得助" },
    { char: "詩", nuance: "溫文爾雅、靈感豐沛" },
    { char: "靖", nuance: "安寧致遠、處變不驚" },
  ],
  水: [
    { char: "涵", nuance: "涵養深厚、包容通達" },
    { char: "淳", nuance: "淳厚真摯、長久福澤" },
    { char: "清", nuance: "清朗明澈、思緒澄明" },
    { char: "澤", nuance: "恩澤廣被、資源豐沛" },
    { char: "霖", nuance: "甘霖潤物、貴人解厄" },
    { char: "瀚", nuance: "胸懷浩瀚、視野寬廣" },
  ],
};

function inferTone(ch: string): 1 | 2 | 3 | 4 {
  if (TONE_MAP[ch]) return TONE_MAP[ch];
  const code = ch.charCodeAt(0);
  return (((code % 4) + 1) as 1 | 2 | 3 | 4);
}

export function evaluateNamePhoneticsAndRecommendations(
  rawName: string | undefined,
  xiYong: ElementName[]
): NamePhoneticsResult {
  const clean = (rawName || "緣主").trim().replace(/\s+/g, "");
  const charsList = Array.from(clean).slice(0, 4);

  const chars: NameCharToneInfo[] = charsList.map((char) => {
    const toneNum = inferTone(char);
    const pingZe: PingZeType = toneNum <= 2 ? "平" : "仄";
    return { char, toneNum, pingZe };
  });

  const pattern = chars.map((c) => c.pingZe).join("");
  const pingCount = chars.filter((c) => c.pingZe === "平").length;
  const zeCount = chars.length - pingCount;
  const uniqueTones = new Set(chars.map((c) => c.toneNum)).size;

  let harmonyScore = 76;
  let cadenceLabel: NamePhoneticsResult["cadenceLabel"] = "抑揚頓挫";
  let analysis = "聲調平仄交錯自然，念起來朗朗上口且尾音收束得宜，具備良好的聽覺辨識度。";

  if (pingCount > 0 && zeCount > 0 && uniqueTones >= Math.min(chars.length, 3)) {
    harmonyScore = 92;
    cadenceLabel = "抑揚頓挫";
    analysis = `聲調組合為「${pattern}」，平仄互濟且音高起伏層次分明，在自我介紹與品牌稱呼上都特別順耳有力。`;
  } else if (pingCount > 0 && zeCount > 0) {
    harmonyScore = 84;
    cadenceLabel = "溫潤清雅";
    analysis = `聲調組合為「${pattern}」，兼具平聲舒展與仄聲力道，節奏平衡穩重。`;
  } else if (zeCount === chars.length) {
    harmonyScore = 72;
    cadenceLabel = "剛勁明快";
    analysis = `全名屬「${pattern}」全仄結構，氣勢果斷俐落，若未來取字號或品牌名可搭配平聲字增添柔和餘韻。`;
  } else {
    harmonyScore = 74;
    cadenceLabel = "聲調偏平";
    analysis = `全名屬「${pattern}」全平結構，聽感溫和順暢，若搭配一個上聲或去聲字更能拉出記憶點。`;
  }

  const targetElements: ElementName[] =
    xiYong.length > 0 ? xiYong.slice(0, 2) : ["木", "火"];

  const recommendedChars = targetElements.map((el) => ({
    element: el,
    chars: CURATED_XIYONG_CHARS[el].map((item) => ({
      char: item.char,
      strokes: KANGXI_CHAR_DB[item.char]?.[0] ?? 10,
      nuance: item.nuance,
    })),
  }));

  return {
    chars,
    pattern,
    harmonyScore,
    cadenceLabel,
    analysis,
    recommendedChars,
  };
}
