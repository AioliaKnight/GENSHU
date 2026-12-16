/**
 * GENSHU · 玄樞 — 七相・面相觀氣與幾何比例整合引擎（Clean-Room MIT）
 *
 * 綜合開源研究範式與中華相學原典：
 *   - On-Device Privacy-First Geometry（參照 `darktaoist/aura` 與 `Rexaintreal/Eros`：零上傳、本機計算三停／黃金比例／寬高比）
 *   - 複用 `facialBioSignalEngine.ts` 之 `computeCraniofacialSocialLens`（零重複公式）
 *   - 結合《麻衣神相》《冰鑑》十二宮流年年齡對照與使用者八字喜用五行，輸出非宿命論的「七相養氣建議」
 */

import {
  computeCraniofacialSocialLens,
  type CraniofacialSocialLensResult,
} from "./living-chart/facialBioSignalEngine";
import {
  FACE_COMPLEXION_WUXING,
  FACE_FIVE_OFFICERS,
  FACE_TWELVE_PALACES,
  type ComplexionCanon,
  type FacePalaceCanon,
  type FiveOfficerOption,
  type WuXingKey,
} from "../data/physiognomyCanonDB";
import { clamp, round2 } from "../utils/mathCore";

export interface PhysiognomyCalibrationInput {
  /** Normalized 0..100 vertical coordinates on photo/canvas */
  hairlineY: number;
  browY: number;
  noseBaseY: number;
  chinY: number;
  /** Normalized 0..100 horizontal cheekbone span */
  cheekSpanPct: number;
  /** Estimated bilateral mirror deviation 0..15% */
  asymmetryPct: number;
  /** Selected 5-officer self-audit option IDs */
  selectedOfficers: {
    brow: string;
    eye: string;
    nose: string;
    mouth: string;
    ear: string;
  };
  /** Selected current complexion ID */
  complexionId: ComplexionCanon["id"];
  /** Optional user chronological age & BaZi favorable elements for integrated advice */
  age?: number;
  baziXiYong?: WuXingKey[];
}

export interface PhysiognomyAnalysisResult {
  socialLens: CraniofacialSocialLensResult;
  threeZonePcts: { upper: number; middle: number; lower: number };
  goldenRatioActual: number;
  goldenRatioAlignmentPct: number;
  activeAgeStage: {
    age: number;
    zone: "上停" | "中停" | "下停";
    zoneLabel: string;
    focusPalaces: FacePalaceCanon[];
  };
  officerReadings: {
    classicalTitle: string;
    organName: string;
    selected: FiveOfficerOption;
  }[];
  complexion: ComplexionCanon;
  baziSynergyNote: string;
  sevenAgencyReminder: string;
}

export const DEFAULT_PHYSIOGNOMY_INPUT: PhysiognomyCalibrationInput = {
  hairlineY: 16,
  browY: 42,
  noseBaseY: 67,
  chinY: 91,
  cheekSpanPct: 54,
  asymmetryPct: 3.5,
  selectedOfficers: {
    brow: "brow_clear",
    eye: "eye_steady",
    nose: "nose_straight",
    mouth: "mouth_balanced",
    ear: "ear_full",
  },
  complexionId: "radiant",
};

const WUXING_HABIT_ANCHOR: Record<WuXingKey, string> = {
  木: "多親近早晨綠意與伸展運動，舒展肝氣能讓眉宇與印堂更見清明。",
  火: "保持微笑與適度有氧暖身，溫養心神光彩並防熬夜虛火上衝。",
  土: "規律三餐與腹部核心放鬆，脾胃穩健則鼻準與中停氣色自然明潤。",
  金: "多做深長腹式呼吸與極簡空間整理，肺氣充盈讓臉部輪廓更顯俐落。",
  水: "守住夜間十一點前入睡與足量溫水，腎精充足能迅速淡化淚堂暗沉。",
};

export function analyzePhysiognomyProfile(
  input: PhysiognomyCalibrationInput
): PhysiognomyAnalysisResult {
  const upperZonePx = Math.max(8, input.browY - input.hairlineY);
  const middleZonePx = Math.max(8, input.noseBaseY - input.browY);
  const lowerZonePx = Math.max(8, input.chinY - input.noseBaseY);
  const totalHeight = upperZonePx + middleZonePx + lowerZonePx;

  const upper = Math.round((upperZonePx / totalHeight) * 100);
  const middle = Math.round((middleZonePx / totalHeight) * 100);
  const lower = Math.max(1, 100 - upper - middle);

  // Upper face height (brow to upper lip approx = middleZone + 32% of lowerZone)
  const upperFaceHeightPx = middleZonePx + lowerZonePx * 0.32;
  const bizygomaticWidthPx = clamp(input.cheekSpanPct, 25, 85);

  const socialLens = computeCraniofacialSocialLens({
    upperZonePx,
    middleZonePx,
    lowerZonePx,
    bizygomaticWidthPx,
    upperFaceHeightPx,
    bilateralAsymmetryPct: clamp(input.asymmetryPct, 0, 18),
  });

  // Classical facial length-to-width golden ratio reference (Marquardt / Eros 1.618 benchmark)
  const goldenRatioActual = round2(clamp(totalHeight / Math.max(12, bizygomaticWidthPx), 1.05, 2.2));
  const goldenDev = Math.abs(goldenRatioActual - 1.618) / 1.618;
  const goldenRatioAlignmentPct = Math.round(clamp((1 - goldenDev * 1.45) * 100, 52, 99));

  // Age-to-Zone & 12-Palace mapping
  const age = clamp(Math.round(input.age ?? 32), 15, 95);
  const zone: "上停" | "中停" | "下停" = age <= 30 ? "上停" : age <= 50 ? "中停" : "下停";
  const zoneLabel =
    zone === "上停"
      ? "上停（15–30 歲・早年學習、志向開展與思維定型期）"
      : zone === "中停"
      ? "中停（31–50 歲・事業推進、資源累積與關係深耕期）"
      : "下停（51 歲後・晚運承載、團隊向心力與從容收成期）";

  const focusPalaces = FACE_TWELVE_PALACES.filter(
    (p) => (age >= p.ageMin && age <= p.ageMax) || p.zone === zone
  ).slice(0, 4);

  const officerReadings = FACE_FIVE_OFFICERS.map((officer) => {
    const pickedId = input.selectedOfficers[officer.id];
    const selected =
      officer.options.find((o) => o.id === pickedId) || officer.options[0];
    return {
      classicalTitle: officer.classicalTitle,
      organName: officer.organName,
      selected,
    };
  });

  const complexion =
    FACE_COMPLEXION_WUXING.find((c) => c.id === input.complexionId) ||
    FACE_COMPLEXION_WUXING[0];

  const primaryXi: WuXingKey = input.baziXiYong?.[0] || "木";
  const baziSynergyNote = `結合你的本命八字喜用【${primaryXi}行】與當下氣色【${complexion.label}】：${WUXING_HABIT_ANCHOR[primaryXi]} 同步留意「${complexion.recoveryAction}」`;

  const sevenAgencyReminder =
    "依「一命二運三風水，四積陰德五讀書，六名七相」古訓，面相屬第七階外在映照而非宿命判決；眼神定力、從容語速與規律作息所養出的氣色，遠勝單一靜態五官比例。";

  return {
    socialLens,
    threeZonePcts: { upper, middle, lower },
    goldenRatioActual,
    goldenRatioAlignmentPct,
    activeAgeStage: {
      age,
      zone,
      zoneLabel,
      focusPalaces,
    },
    officerReadings,
    complexion,
    baziSynergyNote,
    sevenAgencyReminder,
  };
}
