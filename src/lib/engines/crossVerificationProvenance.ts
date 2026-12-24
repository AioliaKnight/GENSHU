/**
 * 108 詞庫 ruleId 溯源鏈與共線校準信心。
 * 僅附加可選欄位，不改 65/25/10 多年權重。
 */

import type { BaziResult, QimenSnapshot, VedicNakshatraInfo, WesternAstroSnapshot } from "../types";

export interface ProvenanceRef {
  lexiconId: string;
  ruleId: string;
  sourceTitle: string;
  rationale: string;
}

export interface CollinearityConfidence {
  rawConfidence: number;
  calibratedConfidence: number;
  collinearPairs: Array<{ pair: string; sharedBasis: string; discount: number }>;
  note: string;
}

export function buildCrossVerificationProvenance(params: {
  bazi: BaziResult;
  qimen: QimenSnapshot;
  western: WesternAstroSnapshot;
  vedicNakshatra?: VedicNakshatraInfo;
  overallResonanceScore: number;
}): { provenance: ProvenanceRef[]; confidenceCalibration: CollinearityConfidence } {
  const provenance: ProvenanceRef[] = [
    {
      lexiconId: "bazi-nine-classics",
      ruleId: "BAZI-DM-STRENGTH-50",
      sourceTitle: "子平日主旺衰門檻",
      rationale: `日主旺衰分數 ${params.bazi.dayMaster.strengthScore}，以單一門檻 50 判定身強／身弱，格局狀態為${params.bazi.dayMaster.patternState?.kind || "正格"}。`,
    },
    {
      lexiconId: "qimen-chaibu",
      ruleId: "QIMEN-CHAIBU-JU",
      sourceTitle: "時家拆補定局",
      rationale: `奇門${params.qimen.dunType}${params.qimen.juNumber}局，值使${params.qimen.zhiShiDoor}，與八字共用出生年月日時柱。`,
    },
    {
      lexiconId: "nasa-astronomy-natal",
      ruleId: "WESTERN-TROPICAL-SUN",
      sourceTitle: "西洋回歸黃道太陽",
      rationale: `西洋太陽落${params.western.sunSign}，與吠陀月宿共用同一出生天文時刻。`,
    },
  ];

  if (params.vedicNakshatra) {
    provenance.push({
      lexiconId: "vedic-nakshatra-27",
      ruleId: "VEDIC-LAHIRI-NAKSHATRA",
      sourceTitle: "Lahiri 恆星月宿",
      rationale: `吠陀月宿第${params.vedicNakshatra.index}宿${params.vedicNakshatra.nameZh}，歲差與西洋回歸盤同源但分屬不同黃道。`,
    });
  }

  const baziQimenDiscount = 0.12;
  const westVedicDiscount = params.vedicNakshatra ? 0.1 : 0;
  const raw = Math.max(0.35, Math.min(0.96, params.overallResonanceScore / 100));
  const calibrated = Number(Math.max(0.28, raw * (1 - baziQimenDiscount - westVedicDiscount)).toFixed(3));

  return {
    provenance,
    confidenceCalibration: {
      rawConfidence: Number(raw.toFixed(3)),
      calibratedConfidence: calibrated,
      collinearPairs: [
        { pair: "BaZi×Qimen", sharedBasis: "同一真太陽時四柱與節氣", discount: baziQimenDiscount },
        ...(params.vedicNakshatra
          ? [{ pair: "Western×Vedic", sharedBasis: "同一出生天文時刻與行星黃經", discount: westVedicDiscount }]
          : []),
      ],
      note: "八字與奇門、西洋與吠陀共用輸入基底，交叉驗證信心已按共線折扣校準，避免重複計票。",
    },
  };
}
