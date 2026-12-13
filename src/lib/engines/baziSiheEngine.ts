/**
 * BaZi Four-Factor YongShen Verification Engine (八字四參合定用複核 · BAZI_SIHE)
 *
 * Inspired by Johnson-Jia/ziwei-bazi-reading's multi-school verification architecture:
 * Evaluates 4 classical dimensions independently — 旺衰 (Strength), 格局 (Pattern),
 * 調候 (Seasonal Climate), and 流通 (Five-Element Flow) — to prevent naive
 * "weak day master = automatically reject output" misclassifications, explicitly flag
 * inter-school tension when schools disagree, and pair every challenging element with
 * a constructive psychological/practical reframing path.
 */

import type { BaziResult, ElementName } from "../types";

export interface SiheFactorItem {
  id: "wangshuai" | "geju" | "tiaohou" | "liutong";
  label: string;
  favored: ElementName[];
  verdict: string;
  basis: string;
}

export interface BaziSiheAudit {
  finalYongShen: ElementName[];
  confidence: "高" | "中" | "低";
  consensusScore: number; // 0-100 across 4 schools
  hasSchoolDisagreement: boolean;
  disagreementNote?: string;
  fourFactors: SiheFactorItem[];
  constructiveReframing: {
    challengeElement: ElementName;
    oldFatalisticTrap: string;
    modernReframing: string;
    actionableShift: string;
  };
}

const PRODUCES: Record<ElementName, ElementName> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水",
  火: "木",
  土: "火",
  金: "土",
  水: "金",
};

const CONTROLS: Record<ElementName, ElementName> = {
  木: "土",
  火: "金",
  土: "水",
  金: "木",
  水: "火",
};

const CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金",
  火: "水",
  土: "木",
  金: "火",
  水: "土",
};

const ELEMENT_REFRAME_MAP: Record<
  ElementName,
  { trap: string; reframe: string; shift: string }
> = {
  木: {
    trap: "常被舊派貼上「固執、好強、容易與上層衝突」的負面標籤。",
    reframe: "過度木氣其實是「強烈的自主企圖與開拓原動力」，只是缺乏修剪與落地節奏。",
    shift: "將衝動轉化為「專案實驗田」——設定 30 天小規模驗證與明確停損，把野心變成可複利作品。",
  },
  火: {
    trap: "常被警告「急躁、口舌、情緒耗損、投資衝動」。",
    reframe: "偏旺火氣代表「高感染力、表達力與舞台磁場」，問題不在熱情，而在沒有冷卻機制。",
    shift: "把表現欲導向簡報、教學、品牌曝光或內容創作，重大決定前強制隔夜冷靜 24 小時。",
  },
  土: {
    trap: "常被誤判為「保守遲鈍、思慮過重、錯失良機」。",
    reframe: "厚重土氣其實是「高信賴度、抗壓底盤與流程守門能力」，在混亂市場裡最稀缺。",
    shift: "承接營運、風控、資源整合或長線資產管理角色，並刻意安排每季一次跨界新輸入防僵化。",
  },
  金: {
    trap: "常被貼上「剛硬、苛刻、人際疏離、易生口角」的宿命標籤。",
    reframe: "銳利金氣本質是「精準審計、界線清晰與高標準品管力」，只是對人與對事界線未分開。",
    shift: "將高標準用在制度設計、法務財務、技術評審與策略篩選，對家人伴侶刻意先肯定再給建議。",
  },
  水: {
    trap: "常被說成「多疑內耗、漂泊不定、缺乏定性」。",
    reframe: "流動水氣其實是「高敏銳度、跨界情報整合與危機應變智謀」。",
    shift: "把胡思亂想寫成結構化決策清單或研究筆記，專攻顧問、研究、跨境或高變化彈性領域。",
  },
};

export function evaluateBaziSihe(params: {
  dayElement: ElementName;
  monthBranch: string;
  strengthLabel: BaziResult["dayMaster"]["strengthLabel"];
  strengthScore: number;
  patternName: string;
  xiYong: ElementName[];
  jiShen: ElementName[];
  elements: BaziResult["elements"];
}): BaziSiheAudit {
  const { dayElement, monthBranch, strengthLabel, strengthScore, patternName, xiYong, jiShen, elements } =
    params;

  const mother = PRODUCED_BY[dayElement];
  const output = PRODUCES[dayElement];
  const wealth = CONTROLS[dayElement];
  const officer = CONTROLLED_BY[dayElement];

  // 1. 旺衰派 (Strength Balance)
  const isStrong =
    strengthLabel === "身極旺" || strengthLabel === "身旺" || strengthLabel === "中和偏旺";
  const wangShuaiFav: ElementName[] = isStrong ? [output, wealth, officer] : [mother, dayElement];
  const wangShuaiFactor: SiheFactorItem = {
    id: "wangshuai",
    label: "旺衰平衡",
    favored: wangShuaiFav.slice(0, 2),
    verdict: isStrong
      ? `日主偏旺（${strengthScore}分・${strengthLabel}），旺衰派主張以「${output}（食傷洩秀）」與「${wealth}（財星耗氣）」疏導過剩動能。`
      : `日主偏弱（${strengthScore}分・${strengthLabel}），旺衰派主張以「${mother}（印星生扶）」與「${dayElement}（比劫幫身）」穩固底盤。`,
    basis: `月令得令＋四柱藏干加權（${strengthScore}/100）`,
  };

  // 2. 格局派 (Classical Pattern Protection)
  let geJuFav: ElementName[] = [xiYong[0] || mother];
  let geJuVerdict = `以【${patternName}】立格，格局派重「護格不破、官印相生或食神吐秀」。`;
  if (patternName.includes("七殺") || patternName.includes("殺")) {
    geJuFav = [mother, output];
    geJuVerdict = `【${patternName}】重「食神制殺（${output}）」或「印星化殺（${mother}）」，將壓力轉成權威與實戰戰功。`;
  } else if (patternName.includes("官")) {
    geJuFav = [wealth, mother];
    geJuVerdict = `【${patternName}】講求「財生官（${wealth}）、官生印（${mother}）」清純流通，最忌傷官見官硬碰硬。`;
  } else if (patternName.includes("財")) {
    geJuFav = [output, dayElement];
    geJuVerdict = `【${patternName}】需「食傷生財（${output}）」拓源、並防比劫無制爭奪，講求現金流與專業護城河。`;
  } else if (patternName.includes("印")) {
    geJuFav = [officer, output];
    geJuVerdict = `【${patternName}】護身力強，格局派喜「官印相生（${officer}）」或「食傷吐秀（${output}）」避免想太多而少行動。`;
  } else if (patternName.includes("食") || patternName.includes("傷")) {
    geJuFav = [wealth, dayElement];
    geJuVerdict = `【${patternName}】才華外顯，格局派首重「食傷生財（${wealth}）」將創意變現，避免空有靈感缺乏商業落地。`;
  }
  const geJuFactor: SiheFactorItem = {
    id: "geju",
    label: "格局成敗",
    favored: geJuFav,
    verdict: geJuVerdict,
    basis: `《子平真詮》月令透干取格：${patternName}`,
  };

  // 3. 調候派 (Seasonal Climate — 窮通寶鑑)
  const winterBranches = ["亥", "子", "丑"];
  const summerBranches = ["巳", "午", "未"];
  const springBranches = ["寅", "卯", "辰"];
  let tiaoHouFav: ElementName[] = ["火", "水"];
  let tiaoHouVerdict = `生於${monthBranch}月，氣候居中不偏極寒極燥，調候派以順應原局五行清濁為主。`;
  if (winterBranches.includes(monthBranch)) {
    tiaoHouFav = ["火", "木"];
    tiaoHouVerdict = `生於寒冬【${monthBranch}月】，水冷金寒，《窮通寶鑑》首重「丙丁火」暖局解凍、輔以「木」生火，即使身旺亦不可盡去火氣。`;
  } else if (summerBranches.includes(monthBranch)) {
    tiaoHouFav = ["水", "金"];
    tiaoHouVerdict = `生於盛夏【${monthBranch}月】，火炎土燥，《窮通寶鑑》首重「壬癸水」潤澤降燥、輔以「金」發水源，方能凝神聚財。`;
  } else if (springBranches.includes(monthBranch)) {
    tiaoHouFav = ["火", "金"];
    tiaoHouVerdict = `生於春季【${monthBranch}月】，木氣升發餘寒未盡，調候兼顧「火」暖陽與「金」修枝成器。`;
  } else {
    tiaoHouFav = ["水", "火"];
    tiaoHouVerdict = `生於秋季【${monthBranch}月】，金氣肅殺漸涼，調候重「火」煉金成器或「水」淘洗清秀。`;
  }
  const tiaoHouFactor: SiheFactorItem = {
    id: "tiaohou",
    label: "氣候調候",
    favored: tiaoHouFav,
    verdict: tiaoHouVerdict,
    basis: `《窮通寶鑑》${monthBranch}月寒暖燥濕調候法則`,
  };

  // 4. 流通派 (Five-Element Flow / Bridging)
  const sortedEls = (Object.entries(elements) as [ElementName, { weight: number }][]).sort(
    (a, b) => b[1].weight - a[1].weight
  );
  const strongestEl = sortedEls[0][0];
  const weakestEl = sortedEls[sortedEls.length - 1][0];
  const bridgeEl = PRODUCES[strongestEl];
  const liuTongFactor: SiheFactorItem = {
    id: "liutong",
    label: "五行流通",
    favored: [bridgeEl, weakestEl].filter((v, i, arr) => arr.indexOf(v) === i),
    verdict: `原局最旺為【${strongestEl}】、最弱為【${weakestEl}】，流通派建議以「${bridgeEl}」作通關橋梁順勢洩秀，讓能量環流而非硬碰硬。`,
    basis: `五柱權重分布（最旺${strongestEl} → 通關${bridgeEl}）`,
  };

  const fourFactors = [wangShuaiFactor, geJuFactor, tiaoHouFactor, liuTongFactor];

  // Cross-vote all 4 factors
  const voteMap: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const f of fourFactors) {
    f.favored.forEach((el, idx) => {
      voteMap[el] += idx === 0 ? 2 : 1;
    });
  }
  xiYong.forEach((el) => {
    voteMap[el] += 1.5;
  });

  const ranked = (Object.entries(voteMap) as [ElementName, number][]).sort((a, b) => b[1] - a[1]);
  const finalYongShen = [ranked[0][0], ranked[1][0]];

  // Detect inter-school disagreement (e.g. WangShuai vs TiaoHou)
  const wsPrimary = wangShuaiFactor.favored[0];
  const thPrimary = tiaoHouFactor.favored[0];
  const hasSchoolDisagreement =
    !wangShuaiFactor.favored.includes(thPrimary) && (winterBranches.includes(monthBranch) || summerBranches.includes(monthBranch));

  const agreementCount = fourFactors.filter((f) =>
    f.favored.some((el) => finalYongShen.includes(el))
  ).length;
  const consensusScore = Math.min(98, Math.round(58 + agreementCount * 9.5 - (hasSchoolDisagreement ? 8 : 0)));
  const confidence: "高" | "中" | "低" =
    consensusScore >= 84 ? "高" : consensusScore >= 68 ? "中" : "低";

  const disagreementNote = hasSchoolDisagreement
    ? `偵測到古典學派張力：旺衰派偏好【${wsPrimary}】平衡日主強弱，而《窮通寶鑑》調候派因生於${monthBranch}月強調【${thPrimary}】調節氣候。實務上建議「生活環境與心態採調候【${thPrimary}】，職涯策略採旺衰【${wsPrimary}】」，這正是多派論證避免單一偏見的價值。`
    : undefined;

  const challengeElement = jiShen[0] || strongestEl;
  const ref = ELEMENT_REFRAME_MAP[challengeElement];

  return {
    finalYongShen,
    confidence,
    consensusScore,
    hasSchoolDisagreement,
    disagreementNote,
    fourFactors,
    constructiveReframing: {
      challengeElement,
      oldFatalisticTrap: ref.trap,
      modernReframing: ref.reframe,
      actionableShift: ref.shift,
    },
  };
}
