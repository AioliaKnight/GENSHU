import type { YangzhaiGuaResult } from "../types";

export interface YangzhaiTrigramMeta {
  key: "qian" | "kun" | "zhen" | "xun" | "kan" | "li" | "gen" | "dui";
  gua: string;
  symbol: string;
  direction: "西北" | "西南" | "正東" | "東南" | "正北" | "正南" | "東北" | "正西";
  role: string;
  roleDesc: string;
  element: "金" | "土" | "木" | "水" | "火";
  /** Binary code top-to-bottom (1 = yang, 0 = yin) */
  bits: string;
}

export const YANGZHAI_TRIGRAMS: YangzhaiTrigramMeta[] = [
  { key: "qian", gua: "乾", symbol: "☰", direction: "西北", role: "父親／男主人", roleDesc: "一家之主、決策與事業主軸", element: "金", bits: "111" },
  { key: "kun", gua: "坤", symbol: "☷", direction: "西南", role: "母親／女主人", roleDesc: "居家穩定、財務守成與包容力", element: "土", bits: "000" },
  { key: "zhen", gua: "震", symbol: "☳", direction: "正東", role: "長男", roleDesc: "行動開創、長子成長與衝勁", element: "木", bits: "001" },
  { key: "xun", gua: "巽", symbol: "☴", direction: "東南", role: "長女", roleDesc: "溝通協調、文昌學業與名聲", element: "木", bits: "110" },
  { key: "kan", gua: "坎", symbol: "☵", direction: "正北", role: "中男", roleDesc: "深度思考、智慧沉澱與隱性資源", element: "水", bits: "010" },
  { key: "li", gua: "離", symbol: "☲", direction: "正南", role: "中女", roleDesc: "外在亮點、創意表現與人緣", element: "火", bits: "101" },
  { key: "gen", gua: "艮", symbol: "☶", direction: "東北", role: "少男", roleDesc: "沉穩靠山、專注力與轉折蓄勢", element: "土", bits: "100" },
  { key: "dui", gua: "兌", symbol: "☱", direction: "正西", role: "少女", roleDesc: "喜悅表達、人際親和與口才", element: "金", bits: "011" },
];

// 64 Hexagram names keyed by `${upper.key}_${lower.key}` (Upper = Room Direction, Lower = Resident Role)
const HEXAGRAM_NAME_MAP: Record<string, { name: string; tag: string }> = {
  qian_qian: { name: "乾為天", tag: "名位得正・領導氣場最強" },
  kun_kun: { name: "坤為地", tag: "名位得正・厚德載物守財" },
  zhen_zhen: { name: "震為雷", tag: "名位得正・開創行動果決" },
  xun_xun: { name: "巽為風", tag: "名位得正・文昌人緣兼得" },
  kan_kan: { name: "坎為水", tag: "名位得正・深謀遠慮沉穩" },
  li_li: { name: "離為火", tag: "名位得正・才華光芒外顯" },
  gen_gen: { name: "艮為山", tag: "名位得正・止定專注有靠" },
  dui_dui: { name: "兌為澤", tag: "名位得正・喜悅口才生財" },
  kun_qian: { name: "地天泰", tag: "陰陽和合・家運通泰大吉" },
  qian_kun: { name: "天地否", tag: "上下溝通易塞・宜柔和互動" },
  kan_li: { name: "水火既濟", tag: "各司其職・事半功倍" },
  li_kan: { name: "火水未濟", tag: "步調尚未對齊・宜留緩衝" },
  xun_zhen: { name: "風雷益", tag: "動靜相生・進取受益" },
  zhen_xun: { name: "雷風恆", tag: "細水長流・恆久安定" },
  gen_dui: { name: "山澤損", tag: "先收斂開銷・聚焦核心目標" },
  dui_gen: { name: "澤山咸", tag: "感應融洽・感情與合作和諧" },
  qian_xun: { name: "天風姤", tag: "遇合多變・主導權宜明確" },
  xun_qian: { name: "風天小畜", tag: "蓄勢待發・細節磨合見效" },
  qian_zhen: { name: "天雷無妄", tag: "正道直行・忌投機冒進" },
  zhen_qian: { name: "雷天大壯", tag: "聲勢強旺・防急躁過剛" },
  kun_zhen: { name: "地雷復", tag: "生機回溫・重新啟動良機" },
  zhen_kun: { name: "雷地豫", tag: "順勢舒展・利團隊協力" },
  li_qian: { name: "火天大有", tag: "名利雙收・資源豐沛" },
  qian_li: { name: "天火同人", tag: "同心協力・人脈寬廣" },
  kun_li: { name: "地火明夷", tag: "韜光養晦・低調蓄能為宜" },
  li_kun: { name: "火地晉", tag: "步步高升・貴人提攜明顯" },
  gen_qian: { name: "山天大畜", tag: "厚積薄發・利儲蓄與深造" },
  qian_gen: { name: "天山遯", tag: "以退為進・避開無謂消耗" },
  dui_qian: { name: "澤天夬", tag: "果斷決策・宜留三分餘地" },
  qian_dui: { name: "天澤履", tag: "步步為營・以禮服人則吉" },
  kan_qian: { name: "水天需", tag: "等待時機・切忌急於求成" },
  qian_kan: { name: "天水訟", tag: "意見易生分歧・凡事寫清楚" },
};

const PRODUCES: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };

/**
 * Evaluates Yijing Yangzhai Feng Shui by Resident Role × Room Direction (易經陽宅名位卦象)
 * Inspired by wolke/yijing-fengshui (重神不重形：名位相等、長幼有序)
 */
export function evaluateYangzhaiGua(
  roleKey: YangzhaiTrigramMeta["key"],
  directionKey: YangzhaiTrigramMeta["key"]
): YangzhaiGuaResult {
  const roleMeta = YANGZHAI_TRIGRAMS.find((t) => t.key === roleKey) || YANGZHAI_TRIGRAMS[0];
  const dirMeta = YANGZHAI_TRIGRAMS.find((t) => t.key === directionKey) || YANGZHAI_TRIGRAMS[0];

  const comboKey = `${dirMeta.key}_${roleMeta.key}`;
  const exact = HEXAGRAM_NAME_MAP[comboKey];

  const isMatched = roleMeta.key === dirMeta.key;
  const dirFeedsRole = PRODUCES[dirMeta.element] === roleMeta.element;
  const roleFeedsDir = PRODUCES[roleMeta.element] === dirMeta.element;

  let status: YangzhaiGuaResult["status"] = "平穩可用";
  let score = 74;

  if (isMatched) {
    status = "名位得正";
    score = 95;
  } else if (comboKey === "kun_qian" || comboKey === "li_qian" || comboKey === "xun_zhen" || comboKey === "dui_gen" || comboKey === "kan_li") {
    status = "生旺相助";
    score = 88;
  } else if (dirFeedsRole) {
    status = "生旺相助";
    score = 84;
  } else if (roleFeedsDir) {
    status = "平穩可用";
    score = 72;
  } else {
    status = "錯位宜調";
    score = 60;
  }

  const hexagramName = exact?.name || `${dirMeta.gua}${roleMeta.gua}卦`;
  const hexagramTag = exact?.tag || (isMatched ? "名位得正・氣場最合" : dirFeedsRole ? "方位生助本位・越住越穩" : "方位與本位氣場錯開・宜靠佈局調和");

  const plainReading = isMatched
    ? `【${roleMeta.role}】居住在【${dirMeta.direction}（${dirMeta.gua}位）】構成「${hexagramName}」，屬於易經陽宅最上等的「名位相等」。空間氣場與個人角色完全同頻，能自然放大「${roleMeta.roleDesc}」的優勢，睡眠與判斷力都較為沉穩。`
    : status === "生旺相助"
    ? `【${roleMeta.role}（${roleMeta.gua}${roleMeta.element}）】居住在【${dirMeta.direction}（${dirMeta.gua}${dirMeta.element}）】，合成「${hexagramName}」。房間方位五行對居住者形成生旺助力，雖然不是本位，但能帶來良好的支持與柔和節奏，住起來舒服且利於長期累積。`
    : status === "平穩可用"
    ? `【${roleMeta.role}（${roleMeta.gua}${roleMeta.element}）】居住在【${dirMeta.direction}（${dirMeta.gua}${dirMeta.element}）】，合成「${hexagramName}」。整體格局平順無大礙，但個人容易為環境多花心力，建議保持臥室採光通風並減少雜物堆積。`
    : `【${roleMeta.role}（${roleMeta.gua}${roleMeta.element}）】居住在【${dirMeta.direction}（${dirMeta.gua}${dirMeta.element}）】，合成「${hexagramName}」。方位卦氣與角色名位較不同步，久住容易出現「該放鬆時停不下來」或「角色責任感錯置」的疲勞感，建議優先調整房間配置或透過色彩與作息收斂化解。`;

  const practicalTips: string[] = isMatched
    ? [
        `維持${dirMeta.direction}方位整潔明亮，床頭靠實牆、避免正對房門與尖角即可放大本位優勢。`,
        "易經陽宅重「神」不重「形」，不需要堆砌昂貴風水擺件，規律作息與清爽動線就是最好的催旺。",
      ]
    : [
        `若家中格局允許，優先讓「${roleMeta.role}」回歸【${roleMeta.direction}（${roleMeta.gua}位）】主臥，最能直接校正名位。`,
        `若無法換房，可在目前【${dirMeta.direction}】房間選用貼近「${roleMeta.element}」屬性的床品或燈光色溫，並將書桌／辦公區域與睡眠區清楚分界。`,
      ];

  return {
    role: roleMeta.role,
    roleGua: `${roleMeta.gua}${roleMeta.symbol}`,
    direction: dirMeta.direction,
    directionGua: `${dirMeta.gua}${dirMeta.symbol}`,
    hexagramName,
    hexagramTag,
    status,
    score,
    plainReading,
    practicalTips,
  };
}
