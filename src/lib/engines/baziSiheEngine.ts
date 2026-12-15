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
  const xiSet = new Set(xiYong);
  const jiSet = new Set(jiShen);

  // 1. 旺衰派 (Strength Balance — aligned with True Follow / Strong / Balanced / Weak)
  const isFollow = strengthLabel === "從格傾向";
  const isStrong =
    strengthLabel === "身極旺" || strengthLabel === "身旺" || strengthLabel === "中和偏旺";
  const isBalanced = strengthLabel === "中和";
  const wangShuaiFav: ElementName[] = isFollow
    ? xiYong.slice(0, 2)
    : isStrong
    ? (xiYong.length >= 2 ? xiYong.slice(0, 2) : [output, wealth])
    : (xiYong.length >= 2 ? xiYong.slice(0, 2) : [mother, dayElement]);
  const wangShuaiVerdict = isFollow
    ? `日主無根順勢（${strengthScore}分・從格傾向），旺衰派依《滴天髓》從勢法則，主張順從原局強勢【${wangShuaiFav.join("、")}】而非逆勢強扶。`
    : isStrong
    ? `日主偏旺（${strengthScore}分・${strengthLabel}），旺衰派主張以「${wangShuaiFav[0]}」與「${wangShuaiFav[1] || wealth}」洩秀耗氣、疏導過剩動能。`
    : isBalanced
    ? `日主趨近中和（${strengthScore}分・中和），旺衰派主張以「${wangShuaiFav[0]}」輕扶穩盤、輔以「${wangShuaiFav[1] || dayElement}」保持結構平衡。`
    : `日主偏弱（${strengthScore}分・${strengthLabel}），旺衰派主張以「${mother}（印星生扶）」與「${dayElement}（比劫幫身）」穩固底盤。`;
  const wangShuaiFactor: SiheFactorItem = {
    id: "wangshuai",
    label: "旺衰平衡",
    favored: wangShuaiFav,
    verdict: wangShuaiVerdict,
    basis: `七字評日主（月令得令＋四柱藏干加權 ${strengthScore}/100）`,
  };

  // 2. 格局派 (Classical Pattern Protection — including 建祿格 & 月刃格)
  let geJuFav: ElementName[] = [xiYong[0] || mother];
  let geJuVerdict = `以【${patternName}】立格，格局派重「護格不破、官印相生或食神吐秀」。`;
  if (patternName.includes("建祿")) {
    geJuFav = [wealth, officer];
    geJuVerdict = `【${patternName}】月令得祿根基深厚，《子平真詮》主「建祿用財官（${wealth}・${officer}）」或食傷吐秀，忌比劫再重爭財。`;
  } else if (patternName.includes("月刃") || patternName.includes("陽刃")) {
    geJuFav = [officer, output];
    geJuVerdict = `【${patternName}】剛健氣盛，格局派主「羊刃駕殺（${officer}）」或「食傷洩秀（${output}）」，有制化權方成大器。`;
  } else if (patternName.includes("七殺") || patternName.includes("殺")) {
    geJuFav = [mother, output];
    geJuVerdict = `【${patternName}】重「食神制殺（${output}）」或「印星化殺（${mother}）」，將壓力轉成權威與實戰戰功。`;
  } else if (patternName.includes("官")) {
    geJuFav = [wealth, mother];
    geJuVerdict = `【${patternName}】講求「財生官（${wealth}）、官生印（${mother}）」清純流通，最忌傷官見官硬碰硬。`;
  } else if (patternName.includes("財")) {
    geJuFav = isStrong ? [output, officer] : [dayElement, mother];
    geJuVerdict = isStrong
      ? `【${patternName}】身強任財，格局派喜「食傷生財（${output}）」拓源、「官星護財（${officer}）」守成。`
      : `【${patternName}】財多須身任，格局派喜「比劫印星（${dayElement}・${mother}）」助身托財，穩住現金流護城河。`;
  } else if (patternName.includes("印")) {
    geJuFav = isStrong ? [output, wealth] : [officer, mother];
    geJuVerdict = isStrong
      ? `【${patternName}】印旺護身足，格局派喜「食傷吐秀（${output}）」或「財星損印（${wealth}）」避免想太多而少行動。`
      : `【${patternName}】以印護格，格局派喜「官印相生（${officer}・${mother}）」清純流通、借勢平台成長。`;
  } else if (patternName.includes("食") || patternName.includes("傷")) {
    geJuFav = isStrong ? [wealth, output] : [mother, dayElement];
    geJuVerdict = isStrong
      ? `【${patternName}】才華外顯，格局派首重「食傷生財（${wealth}）」將創意變現，避免空有靈感缺乏商業落地。`
      : `【${patternName}】洩氣較重，格局派喜「配印生身（${mother}・${dayElement}）」先蓄足底氣，再以作品放大價值。`;
  }
  const geJuFactor: SiheFactorItem = {
    id: "geju",
    label: "格局成敗",
    favored: geJuFav,
    verdict: geJuVerdict,
    basis: `《子平真詮》月令透干取格：${patternName}`,
  };

  // 3. 調候派 (Seasonal Climate — 《窮通寶鑑》)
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
    const springCandidates: ElementName[] = ["火", "金", "水"];
    const preferred = springCandidates.filter((el) => xiSet.has(el));
    tiaoHouFav = preferred.length >= 2 ? preferred.slice(0, 2) : preferred.length === 1 ? [preferred[0], "火" === preferred[0] ? "金" : "火"] : ["火", "金"];
    tiaoHouVerdict = `生於春季【${monthBranch}月】，木氣升發餘寒未盡，調候兼顧「火」暖陽與「金」修枝成器，並優先順應本局喜用【${tiaoHouFav[0]}】。`;
  } else {
    const autumnCandidates: ElementName[] = dayElement === "水" ? ["火", "土", "木"] : ["火", "水", "木"];
    const preferred = autumnCandidates.filter((el) => xiSet.has(el));
    tiaoHouFav = preferred.length >= 2 ? preferred.slice(0, 2) : preferred.length === 1 ? [preferred[0], preferred[0] === "火" ? "水" : "火"] : ["火", "水"];
    tiaoHouVerdict = `生於秋季【${monthBranch}月】，金氣肅殺漸涼，調候重「火」煉金暖局或順勢疏導，本局以【${tiaoHouFav.join("、")}】最利清秀流通。`;
  }
  const tiaoHouFactor: SiheFactorItem = {
    id: "tiaohou",
    label: "氣候調候",
    favored: tiaoHouFav,
    verdict: tiaoHouVerdict,
    basis: `《窮通寶鑑》${monthBranch}月寒暖燥濕調候法則`,
  };

  // 4. 流通派 (Five-Element Flow / Bridging — 100% synced with analyzeWuXingTongGuan so it NEVER picks a JiShen!)
  const sortedEls = (Object.entries(elements) as [ElementName, { weight: number; pct: number }][]).sort(
    (a, b) => b[1].weight - a[1].weight || b[1].pct - a[1].pct
  );
  const strongestEl = sortedEls[0][0];
  const weakestEl = sortedEls[sortedEls.length - 1][0];
  const pctMap = Object.fromEntries(
    sortedEls.map(([el, v]) => [el, v.pct])
  ) as Record<ElementName, number>;
  const sortedNames = sortedEls.map(([el]) => el);

  let clashPair: [ElementName, ElementName] | undefined;
  let bridgeEl: ElementName | undefined;
  for (const attacker of sortedNames) {
    const defender = CONTROLS[attacker];
    const cand = PRODUCES[attacker];
    if (pctMap[attacker] >= 22 && pctMap[defender] >= 18 && xiSet.has(cand)) {
      clashPair = [attacker, defender];
      bridgeEl = cand;
      break;
    }
  }
  if (!clashPair) {
    for (const attacker of sortedNames) {
      const defender = CONTROLS[attacker];
      const cand = PRODUCES[attacker];
      if (pctMap[attacker] >= 24 && pctMap[defender] >= 18 && !jiSet.has(cand)) {
        clashPair = [attacker, defender];
        bridgeEl = cand;
        break;
      }
    }
  }
  if (!clashPair) {
    const target = CONTROLS[strongestEl];
    const cand = PRODUCES[strongestEl];
    if (
      pctMap[strongestEl] >= 32 &&
      (target === dayElement || xiSet.has(target)) &&
      !jiSet.has(cand)
    ) {
      clashPair = [strongestEl, target];
      bridgeEl = cand;
    }
  }

  const effectiveBridge: ElementName = bridgeEl || xiYong[0] || PRODUCES[strongestEl];
  const weakestXi =
    [...xiYong].sort((a, b) => (elements[a]?.weight ?? 0) - (elements[b]?.weight ?? 0))[0] ||
    xiYong[1] ||
    xiYong[0];
  const liuTongFav = [effectiveBridge, weakestXi].filter(
    (v, i, arr): v is ElementName => Boolean(v) && arr.indexOf(v) === i
  );
  const liuTongVerdict = clashPair
    ? `原局最旺為【${strongestEl}】、且見【${clashPair[0]}克${clashPair[1]}】張力，流通派以喜用通關藥引「${effectiveBridge}」作橋梁（${clashPair[0]}生${effectiveBridge} → ${effectiveBridge}生${clashPair[1]}）化克為生。`
    : `原局最旺為【${strongestEl}】、最弱為【${weakestEl}】，無須盲目「缺啥補啥」，流通派以核心喜用「${effectiveBridge}」順勢引流，讓整局五行氣脈環流平衡。`;
  const liuTongFactor: SiheFactorItem = {
    id: "liutong",
    label: "五行流通",
    favored: liuTongFav,
    verdict: liuTongVerdict,
    basis: `四柱藏干權重分布（最旺${strongestEl} → 通關${effectiveBridge}）`,
  };

  const fourFactors = [wangShuaiFactor, geJuFactor, tiaoHouFactor, liuTongFactor];

  // Cross-vote all 4 factors, strictly guaranteeing finalYongShen NEVER contradicts JiShen!
  const voteMap: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const f of fourFactors) {
    f.favored.forEach((el, idx) => {
      voteMap[el] += idx === 0 ? 1.8 : 0.9;
    });
  }
  xiYong.forEach((el, idx) => {
    voteMap[el] += idx === 0 ? 3.0 : idx === 1 ? 2.2 : 1.5;
  });

  const nonJiCandidates = (["木", "火", "土", "金", "水"] as ElementName[])
    .filter((el) => !jiSet.has(el))
    .sort((a, b) => {
      const diff = voteMap[b] - voteMap[a];
      if (Math.abs(diff) > 0.01) return diff;
      const ai = xiYong.indexOf(a);
      const bi = xiYong.indexOf(b);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  const finalYongShen = nonJiCandidates.slice(0, 2);

  // Detect genuine inter-school disagreement (e.g. WangShuai vs extreme-season TiaoHou)
  const wsPrimary = wangShuaiFactor.favored[0];
  const thPrimary = tiaoHouFactor.favored[0];
  const hasSchoolDisagreement =
    !wangShuaiFactor.favored.includes(thPrimary) &&
    (winterBranches.includes(monthBranch) || summerBranches.includes(monthBranch));

  const primaryExactMatches = fourFactors.filter((f) => f.favored[0] === finalYongShen[0]).length;
  const top2Matches = fourFactors.filter((f) =>
    f.favored.some((el) => finalYongShen.includes(el))
  ).length;
  const consensusScore = Math.max(
    40,
    Math.min(
      92,
      Math.round(38 + top2Matches * 6 + primaryExactMatches * 6.5 - (hasSchoolDisagreement ? 14 : 0))
    )
  );
  const confidence: "高" | "中" | "低" =
    consensusScore >= 76 ? "高" : consensusScore >= 60 ? "中" : "低";

  const thIsJi = jiSet.has(thPrimary);
  const disagreementNote = hasSchoolDisagreement
    ? thIsJi
      ? `偵測到古典學派張力：旺衰主局以【${finalYongShen.join("、")}】為核心用神（【${thPrimary}】屬扶抑忌神方向，故不列入綜合用神），惟生於${monthBranch}月氣候偏${winterBranches.includes(monthBranch) ? "寒" : "燥"}，《窮通寶鑑》仍提示日常居住光線與身心作息可適度引入【${thPrimary}】微調寒暖。`
      : `偵測到古典學派張力：旺衰派偏好【${wsPrimary}】平衡日主強弱，而《窮通寶鑑》調候派因生於${monthBranch}月強調【${thPrimary}】調節氣候。實務上建議「生活環境與心態採調候【${thPrimary}】，職涯策略採旺衰【${wsPrimary}】」，這正是多派論證避免單一偏見的價值。`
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
