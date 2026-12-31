/**
 * Zi Wei Dou Shu Whole-Chart Structural Posture Analyzer
 * (紫微斗數全盤盤勢總綱解析引擎：盤局骨架 × 欽天來因宮 × 三大對宮軸線 × 身宮轉折 × 限流策論)
 *
 * Grounded in:
 * - 《紫微斗數全書・骨髓賦・太微賦》四大盤局骨架（紫府、機月同梁、殺破狼、巨日陽梁）
 * - 欽天四化「來因宮」生年干落宮因果主軸
 * - 中州派「對宮軸線平衡」與「命身前後運移轉」實戰心法
 */

import type { ZiWeiPalaceView, ZiWeiResult } from "../types";
import {
  analyzeZiWeiFlyingStarMaster,
  type ZiWeiFlyingStarMasterReport,
} from "./ziweiFlyingStarMasterEngine";
import { formatZiWeiPalaceName } from "../data/ziweiSynthesisDB";
import { composeZiweiPostureProse } from "./classicalProseComposer";

export interface ZiWeiAxisDiagnostic {
  id: "ming_qian" | "fu_guan" | "cai_fu";
  axisKey: "命遷線" | "夫官線" | "財福線";
  label: string;
  palaceAIndex: number;
  palaceBIndex: number;
  palaceALabel: string;
  palaceBLabel: string;
  score: number; // 0..100
  status: "強勢主軸" | "穩健平衡" | "張力修煉";
  tone: "jade" | "gold" | "cinnabar";
  summary: string;
}

export interface ZiWeiChartPostureReport {
  archetype: {
    name: string;
    classicalBasis: string;
    tempoTag: string;
    summary: string;
    strategy: string;
  };
  laiYinPalace: {
    index: number;
    palaceIndex: number;
    palaceName: string;
    stemBranch: string;
    meaning: string;
  } | null;
  shenTransition: {
    index: number;
    palaceIndex: number;
    palaceName: string;
    starsText: string;
    narrative: string;
    guidance: string;
  };
  axes: ZiWeiAxisDiagnostic[];
  strongestAxis: string;
  tensionAxis: string;
  annualPosture: {
    stance: "順勢擴張" | "穩中求進" | "結構轉型" | "先守後攻";
    tone: "jade" | "gold" | "indigo" | "cinnabar";
    headline: string;
    guidance: string;
    actionLine: string;
  };
  annualStance: {
    stance: "順勢擴張" | "穩中求進" | "結構轉型" | "先守後攻";
    tone: "jade" | "gold" | "indigo" | "cinnabar";
    headline: string;
    guidance: string;
    actionLine: string;
  };
}

const BENEFIC_SET = new Set(["左輔", "右弼", "文昌", "文曲", "天魁", "天鉞", "祿存", "天馬"]);
const MALEFIC_SET = new Set(["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"]);

const LAIYIN_MEANINGS: Record<string, string> = {
  命宮: "來因在命宮（自立格）：一生因果、財官成敗與人際格局高度由自身選擇主導，靠自己立身最穩。",
  兄弟宮: "來因在兄弟宮：平輩夥伴、手足協作與現金流蓄水池為一生重要推動力，合拍同儕即是關鍵貴人。",
  夫妻宮: "來因在夫妻宮：親密伴侶、一對一核心合夥與婚姻節奏深刻牽動一生福祿與事業轉折。",
  子女宮: "來因在子女宮：創意作品、晚輩傳承、教學帶徒或股東合夥為重要人生課題與資源放大器。",
  財帛宮: "來因在財帛宮：務實變現、專業定價與現金流紀律是人生主軸，靠硬核技藝與商業循環立命。",
  疾厄宮: "來因在疾厄宮：身心能量管理、抗壓體質與深層專注力直接決定一生能承載的事業高度。",
  遷移宮: "來因在遷移宮：走出去、跨區異地發展、公眾舞台與外部貴人緣是一生翻身與放大格局的樞紐。",
  僕役宮: "來因在僕役宮：廣大受眾口碑、團隊組織與社群人脈為核心因果場，懂得借眾人之力者成大器。",
  官祿宮: "來因在官祿宮：事業志業、專業壁壘與社會角色定位是一生最核心的自我實現主軸。",
  田宅宮: "來因在田宅宮：原生家庭根基、不動產庫藏與長線資產沉澱為一生安全感與福澤所繫。",
  福德宮: "來因在福德宮：精神格局、興趣修養、祖蔭與內心安頓為隱性總開關，心定則財官皆順。",
  父母宮: "來因在父母宮：師承長輩提攜、體制平台、學歷證照與合約公信力為一生重要起跳板。",
};

function scorePalaceEnergy(
  p: ZiWeiPalaceView,
  palaces: ZiWeiPalaceView[]
): {
  score: number;
  brightCount: number;
  dimCount: number;
  benCount: number;
  malCount: number;
  hasLu: boolean;
  hasJi: boolean;
} {
  let score = 62;
  let brightCount = 0;
  let dimCount = 0;
  let benCount = 0;
  let malCount = 0;
  let hasLu = false;
  let hasJi = false;

  // Compute borrowed-star attenuation factor (0.70 normal / 0.50 with opposite six-sha)
  let borrowDecay = 1;
  if (p.isEmptyPalace) {
    const opp = palaces[(p.index + 6) % 12];
    const oppHasSha = Boolean(
      opp &&
        [...opp.minorStars.map((m) => m.name), ...opp.adjectiveStars].some((n) =>
          MALEFIC_SET.has(n)
        )
    );
    borrowDecay = oppHasSha ? 0.5 : 0.7;
    score -= oppHasSha ? 6 : 4;
  }

  for (const s of p.majorStars) {
    const weight = s.borrowed ? borrowDecay : 1;
    if (s.brightness === "廟" || s.brightness === "旺") {
      score += 8 * weight;
      if (!s.borrowed) brightCount += 1;
    } else if (s.brightness === "不" || s.brightness === "陷") {
      score -= 7 * weight;
      if (!s.borrowed) dimCount += 1;
    }
    if (s.mutagen === "祿") {
      score += 9 * weight;
      if (!s.borrowed) hasLu = true;
    } else if (s.mutagen === "權" || s.mutagen === "科") {
      score += 5 * weight;
    } else if (s.mutagen === "忌") {
      score -= 8 * weight;
      if (!s.borrowed) hasJi = true;
    }
  }

  for (const m of p.minorStars) {
    if (BENEFIC_SET.has(m.name)) {
      score += 4;
      benCount += 1;
    } else if (MALEFIC_SET.has(m.name)) {
      score -= m.brightness === "廟" || m.brightness === "旺" ? 2 : 5;
      malCount += 1;
    }
    if (m.mutagen === "祿") {
      score += 6;
      hasLu = true;
    } else if (m.mutagen === "忌") {
      score -= 6;
      hasJi = true;
    }
  }

  return {
    score: Math.max(25, Math.min(96, score)),
    brightCount,
    dimCount,
    benCount,
    malCount,
    hasLu,
    hasJi,
  };
}

function classifyMacroArchetype(ziwei: ZiWeiResult): ZiWeiChartPostureReport["archetype"] {
  const ming = ziwei.palaces.find((p) => formatZiWeiPalaceName(p.name) === "命宮") || ziwei.palaces[0];
  const sfIndices = ming.sanFangIndices?.length ? ming.sanFangIndices : [ming.index];
  const sfStars = new Set<string>();
  for (const idx of sfIndices) {
    const pal = ziwei.palaces[idx];
    if (!pal) continue;
    for (const s of pal.majorStars) sfStars.add(s.name);
  }

  const countIn = (list: string[]) => list.filter((s) => sfStars.has(s)).length;
  const shaPoLang = countIn(["七殺", "破軍", "貪狼"]);
  const jiYueTongLiang = countIn(["天機", "太陰", "天同", "天梁"]);
  const ziFuXiang = countIn(["紫微", "天府", "天相", "武曲"]);
  const juRiYangLiang = countIn(["太陽", "巨門", "天梁"]);

  if (shaPoLang >= 3) {
    return {
      name: "殺破狼開創盤局",
      classicalBasis: "《紫微斗數全書》：「竹籮三限、殺破狼逢，動中求變、不破不立。」",
      tempoTag: "開創破局・高彈性變動",
      summary: "命宮三方會齊七殺、破軍、貪狼，天生自帶強烈開拓張力與結構升級動能，不適合僵化一成不變的環境。",
      strategy: "每 3–5 年主動規劃一次職涯或產品迭代，並在每次大轉折前預留 6 個月安全現金墊，動靜皆宜。",
    };
  }
  if (jiYueTongLiang >= 3) {
    return {
      name: "機月同梁企劃盤局",
      classicalBasis: "《太微賦》：「機月同梁作吏人，精於制度、企劃與專業幕僚長跑。」",
      tempoTag: "專業幕僚・穩健複利",
      summary: "命宮三方由天機、太陰、天同、天梁主導，邏輯細膩、重秩序與長期口碑，極利專業研發、顧問、設計與體制治理。",
      strategy: "避免盲目跟風短線博弈，以「高門檻專業壁壘＋系統方法論」堆疊資歷複利，中後期含金量極高。",
    };
  }
  if (ziFuXiang >= 3) {
    return {
      name: "紫府武相統御盤局",
      classicalBasis: "《骨髓賦》：「紫府朝垣、府相朝垣，食祿萬鍾，統籌資源與守成兼備。」",
      tempoTag: "全局統籌・資源厚實",
      summary: "三方匯聚帝星、庫星或印財之氣，格局沉穩大器、重信用與實際交付，天生適合管理決策、資本營運與品牌定調。",
      strategy: "善用組織槓桿與得力幕僚（輔弼／專業團隊），切忌事必躬親，把精力集中在定方向與控風險。",
    };
  }
  if (juRiYangLiang >= 2 && (sfStars.has("太陽") || sfStars.has("巨門"))) {
    return {
      name: "巨日／陽梁名望盤局",
      classicalBasis: "《紫微斗數全書》：「巨日同宮官封三代；陽梁昌祿臚傳第一名。」",
      tempoTag: "專業發聲・先名後利",
      summary: "命遷財官帶太陽、巨門或天梁之氣，核心優勢在於公開影響力、深度研究、教學傳播、法政顧問與跨界談判。",
      strategy: "優先建立公開作品集與專業公信力，讓名望與口碑走在前面，優質資源與變現機會自然隨之而來。",
    };
  }
  return {
    name: "多元複合星系盤局",
    classicalBasis: "中州派星系論：「星曜無絕對順逆，貴在三方中和、得運而發。」",
    tempoTag: "剛柔並濟・跨界整合",
    summary: "命宮三方星曜兼具多維特質，能依不同大限與環境切換攻守姿態，在跨領域整合角色上具獨特優勢。",
    strategy: "依當前十年大限主星鎖定階段主軸，順應當運強宮發力、避開煞忌疊加區即可穩步上行。",
  };
}

export function analyzeZiWeiChartPosture(
  ziwei: ZiWeiResult,
  precomputedFlyingMaster?: ZiWeiFlyingStarMasterReport
): ZiWeiChartPostureReport {
  const archetype = classifyMacroArchetype(ziwei);

  // 1. LaiYin Palace (欽天四化來因宮)
  const origPal = ziwei.palaces.find((p) => p.isOriginalPalace);
  const laiYinPalace = origPal
    ? {
        index: origPal.index,
        palaceIndex: origPal.index,
        palaceName: formatZiWeiPalaceName(origPal.name),
        stemBranch: `${origPal.heavenlyStem}${origPal.earthlyBranch}`,
        meaning:
          LAIYIN_MEANINGS[formatZiWeiPalaceName(origPal.name)] ||
          "此宮為生年天干落位之來因宮，牽動全盤生年四化之因果源頭。",
      }
    : null;

  // 2. Shen Palace Transition (35歲後身宮重心移轉)
  const shenPal = ziwei.palaces.find((p) => p.isBodyPalace) || ziwei.palaces[0];
  const shenName = formatZiWeiPalaceName(shenPal.name);
  const shenStarsText =
    shenPal.majorStars.map((s) => `${s.name}${s.brightness ? `(${s.brightness})` : ""}${s.borrowed ? "借" : ""}`).join("、") ||
    "空宮借對宮星曜";
  const shenNarrativeMap: Record<string, string> = {
    命宮: "命身同宮：一生價值觀與行事主軸高度一致，愈到中年愈堅定自我風格，關鍵在適度保持彈性。",
    夫妻宮: "身落夫妻宮：35歲後情感伴侶、家庭協作與一對一合夥分量顯著提升，好關係直接助旺事業。",
    財帛宮: "身落財帛宮：中後期重心聚焦於專業變現、現金流效率與務實財務自由，越懂理財越有底氣。",
    遷移宮: "身落遷移宮：中年後舞台明顯向外延伸，異地發展、跨界人脈與公眾曝光將帶來關鍵躍升。",
    官祿宮: "身落官祿宮：標準事業導向型後運，35歲後極重視專業成就感、職位高度與長期代表作。",
    福德宮: "身落福德宮：中後期愈加重視精神質感、內心自由與生活美學，心境通透時隱性財源反更豐沛。",
  };
  const shenNarrative =
    shenNarrativeMap[shenName] ||
    `身宮落於${shenName}（${shenStarsText}），35歲後人生資源與關注重心將逐步向此領域靠攏。`;
  const shenTransition = {
    index: shenPal.index,
    palaceIndex: shenPal.index,
    palaceName: shenName,
    starsText: shenStarsText,
    narrative: shenNarrative,
    guidance: shenNarrative,
  };

  // 3. Three Primary Opposite-Palace Axes (命遷線 / 夫官線 / 財福線)
  const findByFull = (fullName: string) =>
    ziwei.palaces.find((p) => formatZiWeiPalaceName(p.name) === fullName) || ziwei.palaces[0];

  const axisSpecs: Array<{
    id: ZiWeiAxisDiagnostic["id"];
    axisKey: ZiWeiAxisDiagnostic["axisKey"];
    label: string;
    aName: string;
    bName: string;
    domainText: string;
  }> = [
    { id: "ming_qian", axisKey: "命遷線", label: "命遷線（自我 × 外拓舞台）", aName: "命宮", bName: "遷移宮", domainText: "個人定位與對外機遇" },
    { id: "fu_guan", axisKey: "夫官線", label: "夫官線（事業 × 伴侶合夥）", aName: "官祿宮", bName: "夫妻宮", domainText: "職涯主軸與親密協作" },
    { id: "cai_fu", axisKey: "財福線", label: "財福線（現金流 × 精神格局）", aName: "財帛宮", bName: "福德宮", domainText: "生財效率與心性福澤" },
  ];

  const axes: ZiWeiAxisDiagnostic[] = axisSpecs.map((sp) => {
    const pA = findByFull(sp.aName);
    const pB = findByFull(sp.bName);
    const eA = scorePalaceEnergy(pA, ziwei.palaces);
    const eB = scorePalaceEnergy(pB, ziwei.palaces);
    const avg = Math.round((eA.score + eB.score) / 2);
    const hasLu = eA.hasLu || eB.hasLu;
    const hasJi = eA.hasJi || eB.hasJi;

    let status: ZiWeiAxisDiagnostic["status"] = "穩健平衡";
    let tone: ZiWeiAxisDiagnostic["tone"] = "gold";
    if (avg >= 72) {
      status = "強勢主軸";
      tone = "jade";
    } else if (avg <= 55 || (hasJi && eA.malCount + eB.malCount >= 2)) {
      status = "張力修煉";
      tone = "cinnabar";
    }

    const summary =
      status === "強勢主軸"
        ? `${sp.domainText}底盤厚實${hasLu ? "且帶生年化祿引動" : ""}，是全盤最值得主動放大槓桿的優勢軸線。`
        : status === "張力修煉"
        ? `${sp.domainText}星曜張力較高${hasJi ? "（見生年化忌牽動）" : ""}，宜立好規則界線、慢半拍決策以化壓力為專精。`
        : `${sp.domainText}結構平和對稱，按部就班深耕主業與溝通節奏即可穩步累積長期紅利。`;

    return {
      id: sp.id,
      axisKey: sp.axisKey,
      label: sp.label,
      palaceAIndex: pA.index,
      palaceBIndex: pB.index,
      palaceALabel: sp.aName,
      palaceBLabel: sp.bName,
      score: avg,
      status,
      tone,
      summary,
    };
  });

  const sortedAxes = [...axes].sort((a, b) => b.score - a.score);
  const strongestAxis = sortedAxes[0].label;
  const tensionAxis = sortedAxes[sortedAxes.length - 1].label;

  // 4. Current Decadal × Yearly Tactical Posture
  const masterFly = precomputedFlyingMaster ?? analyzeZiWeiFlyingStarMaster(ziwei);
  const highJiOverlays = masterFly.layeredOverlays.filter((o) => o.severity === "高壓疊忌");
  const doubleLuOverlays = masterFly.layeredOverlays.filter((o) => o.severity === "雙祿共振");
  const pressure = ziwei.targetYearInfo.pressureScore;

  let stance: ZiWeiChartPostureReport["annualPosture"]["stance"] = "穩中求進";
  let tone: ZiWeiChartPostureReport["annualPosture"]["tone"] = "gold";
  if (doubleLuOverlays.length > 0 && pressure < 58) {
    stance = "順勢擴張";
    tone = "jade";
  } else if (highJiOverlays.length > 0 || pressure >= 68) {
    stance = "先守後攻";
    tone = "cinnabar";
  } else if (masterFly.luJiClashes.length > 0 || pressure >= 55) {
    stance = "結構轉型";
    tone = "indigo";
  }

  const headline = `${ziwei.targetYearInfo.year} 流年行至【${ziwei.targetYearInfo.yearlyPalace}】× 大限【${ziwei.targetYearInfo.decadalPalace}】・盤勢定調「${stance}」`;
  const highlightPalaces =
    stance === "順勢擴張"
      ? doubleLuOverlays[0]?.palaceName || ziwei.targetYearInfo.yearlyPalace
      : stance === "先守後攻"
      ? highJiOverlays.map((o) => o.palaceName).join("、")
      : "";
  const guidance = composeZiweiPostureProse({
    seed: `${ziwei.targetYearInfo.year}|${ziwei.targetYearInfo.yearlyPalace}|${ziwei.targetYearInfo.decadalPalace}|${stance}|${pressure}|${strongestAxis}`,
    stance,
    pressure,
    yearlyPalace: ziwei.targetYearInfo.yearlyPalace,
    strongestAxis,
    highlightPalaces,
  });

  const annualPosture = {
    stance,
    tone,
    headline,
    guidance,
    actionLine: guidance,
  };

  return {
    archetype,
    laiYinPalace,
    shenTransition,
    axes,
    strongestAxis,
    tensionAxis,
    annualPosture,
    annualStance: annualPosture,
  };
}
