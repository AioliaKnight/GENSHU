/**
 * Deterministic LiuYao × DaLiuRen Same-Moment Dual-Oracle Cross-Verification Engine
 *
 * Inspired by open-source dual-oracle methodology (`Crazycreate/liuyao`):
 * - DaLiuRen (大六壬) = objective heaven-time field of the current moment (客觀天時盤)
 * - LiuYao (京房六爻) = subjective mental-intent sampling of the querent (個人心念抽樣)
 *
 * Cross-verifies across 4 transparent dimensions WITHOUT fake precision percentages:
 * 1. 成敗傾向 (Direction & Momentum)
 * 2. 應期節奏 (Timing & Cadence)
 * 3. 人物與方位線索 (Direction & Key Roles — DaLiuRen specialty)
 * 4. 風險性質與防護 (Risk Archetype & Guardrails — Six Gods × 12 Celestial Generals)
 */

import type { LiuYaoResult } from "@/lib/types";
import type { DaLiuRenOracleResult } from "@/lib/data/daliurenCanonDB";
import { castDaLiuRenOracle } from "@/lib/engines/daliurenEngine";
import {
  DUAL_ORACLE_VERDICT_OPENINGS,
  pickDiversifiedVariant,
} from "@/lib/data/narrativeDiversificationDB";

export interface DualOracleDimension {
  id: "direction" | "timing" | "orientation" | "risk";
  label: string;
  status: "雙盤一致" | "雙盤互補" | "雙盤分歧";
  liuyaoSignal: string;
  daliurenSignal: string;
  synthesis: string;
}

export interface LiuYaoDaLiuRenCrossReport {
  daliuren: DaLiuRenOracleResult;
  overallAlignment: "高共識同頻" | "內外節奏分歧";
  opening: string;
  dimensions: DualOracleDimension[];
  concreteAction: string;
}

const BRANCH_DIRECTION_MAP: Record<string, string> = {
  子: "正北（水）",
  丑: "東北偏北（土）",
  寅: "東北偏東（木）",
  卯: "正東（木）",
  辰: "東南偏東（土）",
  巳: "東南偏南（火）",
  午: "正南（火）",
  未: "西南偏南（土）",
  申: "西南偏西（金）",
  酉: "正西（金）",
  戌: "西北偏西（土）",
  亥: "西北偏北（水）",
};

export function computeLiuYaoDaLiuRenCross(
  liuyao: LiuYaoResult,
  overrideNow?: Date
): LiuYaoDaLiuRenCrossReport {
  const castDate = overrideNow ?? (liuyao.castTime ? new Date(liuyao.castTime) : new Date());
  const safeDate = Number.isNaN(castDate.getTime()) ? new Date() : castDate;
  const daliuren = castDaLiuRenOracle(liuyao.question || liuyao.baseHexagram.name, safeDate);

  const seed = `${liuyao.baseHexagram.binary}-${liuyao.changedHexagram.binary}-${daliuren.method.id}-${liuyao.question}`;

  // 1. Direction polarity (成敗傾向)
  const lyPositive = liuyao.verdict.tendency === "偏吉";
  const lyNegative = liuyao.verdict.tendency === "阻礙較多";
  const dlrEndGeneral = daliuren.transmissions[2]?.general;
  const dlrStartGeneral = daliuren.transmissions[0]?.general;
  const dlrPositive =
    dlrEndGeneral?.auspiciousness === "大吉將" || dlrEndGeneral?.auspiciousness === "中吉將";
  const dlrNegative = dlrEndGeneral?.auspiciousness === "謹慎將";

  const directionAligned =
    (lyPositive && dlrPositive) ||
    (lyNegative && dlrNegative) ||
    (!lyPositive && !lyNegative && !dlrNegative && !dlrPositive);

  const directionDim: DualOracleDimension = {
    id: "direction",
    label: "成敗傾向",
    status: directionAligned ? "雙盤一致" : "雙盤分歧",
    liuyaoSignal: `${liuyao.baseHexagram.name} → ${liuyao.changedHexagram.name}（${liuyao.verdict.tendency}）`,
    daliurenSignal: `末傳臨「${dlrEndGeneral?.name ?? "平將"}」（${dlrEndGeneral?.auspiciousness ?? "平性將"}）`,
    synthesis: directionAligned
      ? lyPositive
        ? "內在起念與客觀局勢同向偏順，適合在核心條件備齊後果斷推進。"
        : lyNegative
        ? "雙盤同步亮出警戒，此刻硬衝成本偏高，改採保守觀望或重談條件更划算。"
        : "雙盤皆偏向中性審慎，勝負關鍵取決於細節準備與資源到位度。"
      : "六爻與大六壬方向存在落差，顯示你的主觀預期與外部客觀節奏尚未同步，建議先以 20% 小規模試探。",
  };

  // 2. Timing cadence (應期節奏)
  const movingCount = liuyao.movingPositions.length;
  const isSlowMethod = daliuren.method.id === "dlr-fuyin" || daliuren.method.id === "dlr-shehai";
  const isFlipMethod = daliuren.method.id === "dlr-fanyin";
  const timingAligned = (movingCount === 0 && isSlowMethod) || (movingCount >= 2 && !isSlowMethod);

  const timingDim: DualOracleDimension = {
    id: "timing",
    label: "應期節奏",
    status: timingAligned ? "雙盤一致" : "雙盤互補",
    liuyaoSignal:
      movingCount === 0
        ? `六爻靜卦・旬空落「${liuyao.xunKong.join("")}」（進展偏緩）`
        : `${movingCount} 爻發動・旬空「${liuyao.xunKong.join("")}」（變化節奏明確）`,
    daliurenSignal: `${daliuren.method.name}（初傳${daliuren.transmissions[0]?.branch ?? ""} → 末傳${daliuren.transmissions[2]?.branch ?? ""}）`,
    synthesis: isSlowMethod
      ? "客觀局勢屬慢熟或蓄力結構，切忌急於求成，宜把時程表拉寬並等待旬空填實日。"
      : isFlipMethod
      ? "大六壬見返吟變動象，過程容易反覆改期或重談，預留替代方案即可從容應對。"
      : movingCount === 0
      ? "六爻呈靜卦，氣勢尚未全面展開，宜把窗口對準下一個節氣，並等待條件填實後再加速。"
      : movingCount === 1
      ? "六爻僅一爻發動，節奏清楚但幅度有限，把握近兩週至下一個節氣交界內的單一窗口即可。"
      : "氣勢推進明快，把握近兩週至下一個節氣交界內的關鍵窗口最容易見效。",
  };

  // 3. Orientation & Key Roles (人物與方位 — 大六壬強項)
  const initBranch = daliuren.transmissions[0]?.branch ?? "子";
  const dirLabel = BRANCH_DIRECTION_MAP[initBranch] ?? initBranch;
  const shiLine = liuyao.lines.find((l) => l.isShi);
  const orientationDim: DualOracleDimension = {
    id: "orientation",
    label: "方位與關鍵人物",
    status: "雙盤互補",
    liuyaoSignal: shiLine
      ? `世爻持「${shiLine.sixRelative}」臨「${shiLine.sixGod}」`
      : `本卦屬${liuyao.baseHexagram.palace}`,
    daliurenSignal: `初傳${initBranch}方（${dirLabel}）× ${dlrStartGeneral?.name ?? ""}`,
    synthesis: `客觀局勢線索指向「${dirLabel}」與「${dlrStartGeneral?.domain ?? "關鍵協調人"}」；${dlrStartGeneral?.modernAdvice ?? "主動對齊核心關鍵人最省力。"}`,
  };

  // 4. Risk Archetype (風險性質 — 六神 × 十二天將)
  const movingRiskGods = liuyao.lines
    .filter((l) => l.isMoving && ["白虎", "玄武", "騰蛇", "勾陳"].includes(l.sixGod))
    .map((l) => l.sixGod);
  const dlrMalefics = daliuren.transmissions
    .filter((t) => t.general.auspiciousness === "謹慎將")
    .map((t) => t.general.name);
  const sharedRisk = movingRiskGods.length > 0 && dlrMalefics.length > 0;

  const riskDim: DualOracleDimension = {
    id: "risk",
    label: "風險性質與防護",
    status: sharedRisk ? "雙盤一致" : "雙盤互補",
    liuyaoSignal:
      movingRiskGods.length > 0
        ? `動爻見「${Array.from(new Set(movingRiskGods)).join("、")}」`
        : "動爻未見重煞六神",
    daliurenSignal:
      dlrMalefics.length > 0
        ? `三傳見「${Array.from(new Set(dlrMalefics)).join("、")}」`
        : "三傳吉將護持為主",
    synthesis: sharedRisk
      ? "兩盤同時指向細節漏洞、溝通誤判或突發變數，務必在簽約、付款與承諾前做雙重核對。"
      : dlrMalefics.length > 0
      ? `大六壬提醒須防「${dlrMalefics.join("、")}」所主的外在雜訊或拖延，提早預留緩衝即可化解。`
      : "整體風險可控，維持書面共識與既定預算上限即可穩健前進。",
  };

  const overallAlignment = directionAligned ? "高共識同頻" : "內外節奏分歧";
  const opening = pickDiversifiedVariant(
    seed,
    directionAligned ? DUAL_ORACLE_VERDICT_OPENINGS.aligned : DUAL_ORACLE_VERDICT_OPENINGS.divergent,
    1
  );

  const concreteAction = directionAligned
    ? lyPositive
      ? `優先鎖定「${dirLabel}」相關資源或聯絡「${dlrStartGeneral?.name ?? "貴人"}」對應對象，把計畫切分為本週可完成的第一步。`
      : `暫緩不可逆的大額投入，先補齊「${dlrEndGeneral?.domain ?? "關鍵條件"}」並靜待下一個節氣窗口再重評。`
    : `先用 48 小時核實客觀事實與對方底牌（重點檢查 ${dlrEndGeneral?.name ?? "末傳"} 所對應之條款），確認對齊後再決定推進力度。`;

  return {
    daliuren,
    overallAlignment,
    opening,
    dimensions: [directionDim, timingDim, orientationDim, riskDim],
    concreteAction,
  };
}
