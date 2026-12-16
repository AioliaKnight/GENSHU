/**
 * GENSHU · 玄樞 — AI 面相推論與七相觀氣解說引擎（v3.0 Zero-Manual, Pure AI-Inference）
 *
 * 演算法原則：
 *   1. 全自動 AI 特徵驅動：完全移除人為手動滑桿與主觀勾選，所有結論均由本機視覺 AI
 *      （MediaPipe 478 點 3D 網格 + 眼軸滾轉補償 + CIELAB 髮際線與氣色光譜）實測數據自動推論。
 *   2. 單一幾何核心複用：直接呼叫 `facialBioSignalEngine.ts` 之 `computeCraniofacialSocialLens`，
 *      零重複計算三停與 fWHR 社交第一印象濾鏡。
 *   3. 透明可解釋白話系統：每一項五官與氣色判讀皆同步公開「AI 實測數據 → 《麻衣神相》《神相全編》
 *      《柳莊相法》《冰鑑》原典依據 → 現代白話深解 → 可落地儀態／作息微調」，杜絕玄虛與宿命論。
 */

import {
  computeCraniofacialSocialLens,
  type CraniofacialSocialLensResult,
} from "./living-chart/facialBioSignalEngine";
import {
  evaluateCaptureQuality,
  type AiFacialMetrics,
  type FaceCaptureQuality,
} from "./faceAiVisionEngine";
import {
  FACE_COMPLEXION_WUXING,
  FACE_TWELVE_PALACES,
  type ComplexionCanon,
  type FacePalaceCanon,
  type WuXingKey,
} from "../data/physiognomyCanonDB";
import { clamp, round2 } from "../utils/mathCore";

export interface AgePalaceContext {
  age: number;
  zone: "上停" | "中停" | "下停";
  zoneLabel: string;
  zoneFocusAdvice: string;
  focusPalaces: FacePalaceCanon[];
}

export interface AiOfficerInference {
  id: "brow" | "eye" | "nose" | "mouth" | "jaw";
  classicalTitle: string;
  organName: string;
  measuredMetricLabel: string;
  inferredTitle: string;
  classicalMeaning: string;
  plainExplanation: string;
  actionableTip: string;
}

export interface AiComplexionInference {
  canon: ComplexionCanon;
  chromaEvidence: string;
  spiritStatusLabel: string;
  plainExplanation: string;
  baziSynergyPrescription: string;
}

export interface AiPhysiognomyReport {
  engineVersion: string;
  detectionMode: AiFacialMetrics["mode"];
  detectionModeLabel: string;
  confidencePct: number;
  poseQualityNote: string;
  hairlineCalibrationNote: string;
  captureQuality: FaceCaptureQuality;
  socialLens: CraniofacialSocialLensResult;
  threeZonePcts: { upper: number; middle: number; lower: number };
  goldenRatioActual: number;
  goldenRatioAlignmentPct: number;
  spiritVitalityIndex: number;
  activeAgeStage: AgePalaceContext;
  executiveSummary: string;
  threeZoneDeepReading: {
    headline: string;
    classicalBasis: string;
    plainInterpretation: string;
    ageSynergyNote: string;
  };
  officerInferences: AiOfficerInference[];
  complexionInference: AiComplexionInference;
  sevenPillarsActionPlan: {
    pillarTag: string;
    title: string;
    detail: string;
  }[];
  sevenAgencyReminder: string;
}

const WUXING_HABIT_ANCHOR: Record<WuXingKey, { habit: string; focus: string }> = {
  木: {
    habit: "早晨接觸 15 分鐘自然綠意並做肩頸舒展，幫助肝氣條達、眉心自然鬆開",
    focus: "舒展眉宇與印堂清明度",
  },
  火: {
    habit: "安排 20 分鐘微流汗有氧並減少深夜螢幕藍光，溫養心神光彩且避免虛火上衝",
    focus: "提亮眼神專注度與自然笑肌張力",
  },
  土: {
    habit: "維持定時溫熱飲食與飯後緩步 10 分鐘，脾胃運化穩定則中停與鼻準氣色自然明潤",
    focus: "穩固中停氣血與面頰明潤度",
  },
  金: {
    habit: "每日練習 5 分鐘深長腹式吐納並整理桌面環境，肺氣清肅能讓臉部輪廓更顯俐落",
    focus: "維持呼吸節律與下停線條緊緻感",
  },
  水: {
    habit: "盡量守住夜間 23:00 前入睡並補足溫開水，腎精充足能最快改善淚堂與眼周暗沉",
    focus: "修護眼周氣色與深層精力儲備",
  },
};

/**
 * Pure helper for chronological age -> Three-Zone & 12-Palace focus (available before photo upload).
 */
export function buildAgePalaceContext(ageInput?: number): AgePalaceContext {
  const age = clamp(Math.round(ageInput ?? 32), 15, 95);
  const zone: "上停" | "中停" | "下停" = age <= 30 ? "上停" : age <= 50 ? "中停" : "下停";
  const zoneLabel =
    zone === "上停"
      ? "上停（15–30 歲・早年學習、志向開展與思維定型期）"
      : zone === "中停"
      ? "中停（31–50 歲・事業推進、資源累積與關係深耕期）"
      : "下停（51 歲後・晚運承載、團隊向心力與從容收成期）";

  const zoneFocusAdvice =
    zone === "上停"
      ? "現階段重點在於打開視野與學習吸收：保持額際與印堂舒展（減少眉頭深鎖），能讓你在求學與職涯起步期展現清晰決斷力。"
      : zone === "中停"
      ? "現階段正值事業與資源推進黃金期：中停（眉、眼、鼻、顴）反映執行力與承擔度，維持眼神定力與穩定作息最能放大貴人信任感。"
      : "現階段重在資源沉澱與團隊向心力：下停（口、頤、地閣）與語速從容度最影響長期口碑，溫潤有度的溝通會成為最大資產。";

  const focusPalaces = FACE_TWELVE_PALACES.filter(
    (p) => (age >= p.ageMin && age <= p.ageMax) || p.zone === zone
  ).slice(0, 4);

  return { age, zone, zoneLabel, zoneFocusAdvice, focusPalaces };
}

function inferFiveOfficers(m: AiFacialMetrics): AiOfficerInference[] {
  // 1. 保壽官・眉 (Brow)
  let browTitle = "眉宇清朗・印堂開闊";
  let browClassical =
    "《麻衣神相・論眉》重「眉清目秀、印堂寬容二指」，主心胸開闊、思慮有條理且易得同輩助力。";
  let browPlain =
    "你的眉間距與眉眼高度協調，給人情緒穩定、容易溝通的第一印象。面對複雜任務時，較能保持理性節奏而不易陷入鑽牛角尖。";
  let browTip =
    "維持兩眉間的日常放鬆，遇到高壓討論時刻意微鬆眉心，能讓團隊更容易接納你的主導意見。";

  if (m.browSpacingRatio < 1.12 || m.browTensionScore >= 52) {
    browTitle = "眉距偏緊・思慮專注型";
    browClassical =
      "《冰鑑・神骨》論眉忌「鎖結逼促」，主心思細密、責任感重，但也容易把未發生的事提前扛在心上。";
    browPlain =
      "AI 偵測到眉心距離較緊或眉間微張力偏高，這通常代表你專注度高、對品質要求嚴格，但初次見面時可能無意間流露嚴肅感。";
    browTip =
      "每工作 90 分鐘閉眼按揉印堂 15 秒，開會聽取意見時稍微放緩語速並輕輕點頭，能顯著提升親和力。";
  } else if (m.browArchDeg >= 12.5) {
    browTitle = "眉峰俐落・主見明確型";
    browClassical =
      "《神相全編・眉部》稱「眉有峰勢、清揚入鬢」，主果斷有擔當、不隨波逐流，適合承擔專案拍板角色。";
    browPlain =
      "你的眉峰弧度清晰，傳遞出強烈的目標感與行動魄力，在需要快速決策或帶隊突圍的場合特別具說服力。";
    browTip =
      "在跨部門協作時，先肯定對方觀點再提出你的結論，能讓果斷的特質轉化為高信任度的領導魅力。";
  }

  // 2. 監察官・眼 (Eye)
  let eyeTitle = "眼神清定・黑白分明感佳";
  let eyeClassical =
    "《冰鑑・神骨》首重「觀神在目」，眼形開合適度且目光平穩者，主洞察力強、判斷不易受情緒牽動。";
  let eyePlain =
    "AI 測得你的眼裂開合比例（EAR）與眼尾傾角相當均衡，與人交談時能傳遞專注、真誠且值得信賴的氣場。";
  let eyeTip =
    "重要簡報或談判時，將視線穩定停留在對方眉眼三角區 3 秒再自然微笑，能把眼神定力放大到最大。";

  if (m.eyeAspectRatio >= 0.31) {
    eyeTitle = "雙眸明朗・表達感染力強";
    eyeClassical =
      "《柳莊相法・論眼》稱「目大有光、神采外露」，主感受力敏銳、人際破冰快，善於帶動現場氣氛與情感共鳴。";
    eyePlain =
      "你的眼部開合度較高，情緒與善意都寫在眼裡，非常容易在陌生場合快速建立好感與共鳴，適合需要溝通與影響力的角色。";
    eyeTip =
      "因情緒表達直率，在面對分歧或尚未定案的條件時，先停頓 2 秒整理重點再開口，能避免過早亮出底牌。";
  } else if (m.eyeAspectRatio <= 0.22) {
    eyeTitle = "眼神沉斂・深思觀察型";
    eyeClassical =
      "《麻衣神相・論目》論「目細長而藏神」，主內斂沉穩、善於暗中觀察細節，不輕易在表面顯露真實想法。";
    eyePlain =
      "你的眼形線條偏沉靜內斂（或拍攝當下略帶疲勞），讓人覺得你冷靜有城府、擅長在幕後把關風險與長線策略。";
    eyeTip =
      "確保充足睡眠以維持瞳孔光彩；與新夥伴破冰時多搭配一句主動問候，能瞬間化解被誤讀為高冷的距離感。";
  } else if (m.canthalTiltDeg >= 4.5) {
    eyeTitle = "眼尾微揚・機敏果決型";
    eyeClassical =
      "《神相全編・論眼》謂「眼尾清揚有勢」，主反應敏捷、企圖心鮮明，對機會與風險的嗅覺皆快人一步。";
    eyePlain =
      "你的眼尾自然上揚，給人聰慧、俐落且有企圖心的印象，在快節奏環境中特別容易被委以重任。";
    eyeTip =
      "適時放軟收尾語氣，能讓這份敏銳顯得從容大氣而非咄咄逼人。";
  }

  // 3. 審辨官・鼻 (Nose)
  let noseTitle = "山根挺直・中停承載穩健";
  let noseClassical =
    "《麻衣神相・論鼻》以鼻為財帛與審辨之官，鼻梁端直、鼻翼比例合度者，主做事有章法且重信用。";
  let nosePlain =
    "AI 測得你的鼻長佔中停比例與鼻翼寬度皆在黃金均衡區間，展現務實、有原則且重視長期積累的處事風格。";
  let noseTip =
    "中停財帛位最忌燥熱與過度熬夜，維持規律三餐與脾胃溫和，能讓鼻準氣色常保明潤。";

  if (m.alarWidthRatio >= 0.3) {
    noseTitle = "準頭飽滿・資源整合型";
    noseClassical =
      "《神相全編・鼻部》云「準頭圓潤、蘭臺廷尉有勢」，主財庫承載力強、抗壓性高，擅長處理實務與資源調度。";
    nosePlain =
      "你的鼻翼與準頭比例較為寬厚飽滿，傳遞出接地氣、能扛大專案且注重實際回報的穩重感。";
    noseTip =
      "發揮你擅長落地的優勢，重大財務或投資決策前先列好止損底線，最能守成又開源。";
  } else if (m.alarWidthRatio <= 0.23) {
    noseTitle = "鼻梁秀挺・審美精準型";
    noseClassical =
      "《柳莊相法・論鼻》論「鼻形秀挺清貴」，主重原則、愛惜羽毛，適合以專業技術、顧問或創意品牌立身。";
    nosePlain =
      "你的鼻形輪廓偏修長俐落，給人重視細節、品位要求高且追求專業純粹度的印象。";
    noseTip =
      "與人合作時適度授權執行細節，把精力聚焦在高價值的核心決策，能大幅減少過度操勞。";
  }

  // 4. 出納官・口 (Mouth)
  let mouthTitle = "唇型勻稱・言辭得體型";
  let mouthClassical =
    "《麻衣神相・論口》以口為出納官，口角端正、唇厚適中者，主守信重諾、溝通兼具理性與溫度。";
  let mouthPlain =
    "你的口寬與唇部比例相當協調，說話時不易顯得過於尖銳或含糊，適合擔任橋樑、協調與對外發言角色。";
  let mouthTip =
    "日常保持嘴角自然微鬆而非緊抿，能讓你的親和力在未開口前就先加分。";

  if (m.mouthWidthRatio >= 0.44 || m.lipFullnessRatio >= 0.34) {
    mouthTitle = "口闊唇豐・重情表達型";
    mouthClassical =
      "《神相全編・口部》稱「口闊能容、唇厚重情」，主表達力豐富、待人慷慨重義，人際連結度高。";
    mouthPlain =
      "你的口部比例開闊飽滿，天生具備說服力與情緒感染力，在談判、教學或社群經營中容易凝聚追隨者。";
    mouthTip =
      "在關係親近後仍保留適度傾聽比例，能讓你的熱情更有餘韻與份量。";
  } else if (m.mouthWidthRatio <= 0.35 || m.lipFullnessRatio <= 0.22) {
    mouthTitle = "唇線俐落・言簡意賅型";
    mouthClassical =
      "《柳莊相法・論口》論「唇薄線明」，主口齒清晰、邏輯精煉，不喜無謂寒暄，重效率與精準表達。";
    mouthPlain =
      "你的唇部線條俐落分明，傳達出冷靜、切中要害的溝通特質，在專業簡報與條文審核時特別具權威感。";
    mouthTip =
      "給予回饋時在結論前先加一句肯定句，能讓精準的建議更容易被對方吸收。";
  }

  // 5. 地閣與下停輪廓 (Jaw & Lower Face — honest front-facing AI geometry)
  let jawTitle = "下停承載均衡・穩中帶靈";
  let jawClassical =
    "《冰鑑・神骨》重「骨氣相稱」，下停線條流暢、腮骨收放有度者，主晚運平穩且具團隊凝聚力。";
  let jawPlain =
    "AI 測得你的下顎寬度與顴骨比例協調，兼具行動彈性與長期耐力，既能適應變化也能在關鍵期守住陣地。";
  let jawTip =
    "留意日常是否不自覺咬牙緊繃；睡前放鬆咀嚼肌與頸部，能讓下停線條更柔和從容。";

  if (m.jawWidthRatio >= 0.82) {
    jawTitle = "地閣方圓・抗壓承重型";
    jawClassical =
      "《麻衣神相・論地閣》謂「地閣方圓、頤骨有勢」，主意志堅定、耐力出眾，越到中晚年越能展現深厚根基。";
    jawPlain =
      "你的下停輪廓紮實有力，帶給人極強的可靠度與抗壓感，遇到長期硬仗或環境劇變時往往是撐到最後的人。";
    jawTip =
      "面對新規則或跨領域合作時，主動保持彈性與幽默感，能避免被誤會為固執。";
  } else if (m.jawWidthRatio <= 0.69) {
    jawTitle = "下頜清秀・靈動創意型";
    jawClassical =
      "《神相全編・頤部》論「下停清秀收斂」，主思維敏捷、美感與適應力突出，適合輕資產、顧問或創意領域發展。";
    jawPlain =
      "你的臉部下半段線條輕盈流暢，給人年輕、靈活且富創意感的第一印象，轉換跑道與吸收新知速度極快。";
    jawTip =
      "在長線計畫中建立固定存糧與團隊分工機制，能為你的高機動性補上最穩固的後勤地基。";
  }

  return [
    {
      id: "brow",
      classicalTitle: "保壽官・眉宇與印堂",
      organName: "眉",
      measuredMetricLabel: `印堂寬度 ${m.browSpacingRatio} 眼寬 · 眉峰傾角 ${m.browArchDeg}°`,
      inferredTitle: browTitle,
      classicalMeaning: browClassical,
      plainExplanation: browPlain,
      actionableTip: browTip,
    },
    {
      id: "eye",
      classicalTitle: "監察官・雙目與神采",
      organName: "眼",
      measuredMetricLabel: `眼裂開合 EAR ${m.eyeAspectRatio} · 眼尾傾角 ${m.canthalTiltDeg > 0 ? "+" : ""}${m.canthalTiltDeg}°`,
      inferredTitle: eyeTitle,
      classicalMeaning: eyeClassical,
      plainExplanation: eyePlain,
      actionableTip: eyeTip,
    },
    {
      id: "nose",
      classicalTitle: "審辨官・山根與鼻準",
      organName: "鼻",
      measuredMetricLabel: `鼻長比 ${m.noseLengthRatio} · 鼻翼寬佔臉寬 ${Math.round(m.alarWidthRatio * 100)}%`,
      inferredTitle: noseTitle,
      classicalMeaning: noseClassical,
      plainExplanation: nosePlain,
      actionableTip: noseTip,
    },
    {
      id: "mouth",
      classicalTitle: "出納官・口型與唇勢",
      organName: "口",
      measuredMetricLabel: `口寬佔臉寬 ${Math.round(m.mouthWidthRatio * 100)}% · 唇厚比 ${m.lipFullnessRatio}`,
      inferredTitle: mouthTitle,
      classicalMeaning: mouthClassical,
      plainExplanation: mouthPlain,
      actionableTip: mouthTip,
    },
    {
      id: "jaw",
      classicalTitle: "地閣輪廓・下停承載",
      organName: "頤",
      measuredMetricLabel: `下顎寬佔顴骨寬 ${Math.round(m.jawWidthRatio * 100)}% · 放鬆微笑度 ${m.smileRelaxationScore}/100`,
      inferredTitle: jawTitle,
      classicalMeaning: jawClassical,
      plainExplanation: jawPlain,
      actionableTip: jawTip,
    },
  ];
}

function inferComplexionFromLab(
  m: AiFacialMetrics,
  primaryXi: WuXingKey
): AiComplexionInference {
  let id: ComplexionCanon["id"] = "radiant";
  if (m.underEyeDeltaL >= 8.5 || m.skinL < 50) {
    id = "dull_dark";
  } else if (m.skinA >= 16.5) {
    id = "flushed";
  } else if (m.skinB >= 21.5 && m.skinL < 66) {
    id = "sallow";
  } else if (m.skinL >= 74 && m.skinA < 8.5) {
    id = "pale";
  } else if (m.skinA < 10 && m.skinB < 13 && m.skinL >= 58) {
    id = "greenish";
  } else {
    id = "radiant";
  }

  const canon =
    FACE_COMPLEXION_WUXING.find((c) => c.id === id) || FACE_COMPLEXION_WUXING[0];

  const chromaEvidence = `CIELAB 明亮度 L* ${m.skinL} · 紅潤軸 a* ${m.skinA} · 黃溫軸 b* ${m.skinB} · 淚堂暗沉差 ΔL* ${m.underEyeDeltaL}`;

  const spiritStatusLabel =
    m.underEyeDeltaL >= 8.5
      ? "眼周略顯耗神・建議優先補眠"
      : m.browTensionScore >= 52
      ? "神氣集中但眉心緊繃・適合適度舒壓"
      : "氣色清潤平穩・狀態在線";

  const plainExplanation = `AI 透過額頭、雙頰與淚堂像素的 CIELAB 色彩光譜自動判讀，你目前的氣色呈現「${canon.label}」（${canon.element}行・${canon.tcmSignal}）。常見成因：${canon.modernCause}`;

  const anchor = WUXING_HABIT_ANCHOR[primaryXi];
  const baziSynergyPrescription = `合參你的本命八字喜用【${primaryXi}行】：優先聚焦「${anchor.focus}」，建議${anchor.habit}；並同步配合目前氣色的調整重點——${canon.recoveryAction}`;

  return {
    canon,
    chromaEvidence,
    spiritStatusLabel,
    plainExplanation,
    baziSynergyPrescription,
  };
}

/**
 * Primary AI Physiognomy Inference Entry Point (v3.0 Zero Manual Parameters).
 */
export function analyzeAiPhysiognomy(
  metrics: AiFacialMetrics,
  context: { age?: number; baziXiYong?: WuXingKey[]; ziweiMainStar?: string } = {}
): AiPhysiognomyReport {
  const socialLens = computeCraniofacialSocialLens({
    upperZonePx: metrics.upperZonePx,
    middleZonePx: metrics.middleZonePx,
    lowerZonePx: metrics.lowerZonePx,
    bizygomaticWidthPx: metrics.bizygomaticWidthPx,
    upperFaceHeightPx: metrics.upperFaceHeightPx,
    bilateralAsymmetryPct: metrics.bilateralAsymmetryPct,
  });

  const totalH = Math.max(
    30,
    metrics.upperZonePx + metrics.middleZonePx + metrics.lowerZonePx
  );
  const upper = Math.round((metrics.upperZonePx / totalH) * 100);
  const middle = Math.round((metrics.middleZonePx / totalH) * 100);
  const lower = Math.max(1, 100 - upper - middle);

  const goldenRatioActual = round2(
    clamp(totalH / Math.max(16, metrics.bizygomaticWidthPx), 1.08, 2.15)
  );
  const goldenDev = Math.abs(goldenRatioActual - 1.618) / 1.618;
  const goldenRatioAlignmentPct = Math.round(clamp((1 - goldenDev * 1.45) * 100, 54, 99));

  const earScore = clamp(((metrics.eyeAspectRatio - 0.16) / 0.18) * 100, 45, 96);
  const lightScore = clamp(
    100 - Math.abs(metrics.skinL - 65) * 1.4 - Math.max(0, metrics.underEyeDeltaL - 4) * 3.2,
    42,
    96
  );
  const relaxScore = clamp(
    100 - metrics.browTensionScore * 0.65 + metrics.smileRelaxationScore * 0.2,
    45,
    96
  );
  const spiritVitalityIndex = Math.round(earScore * 0.35 + lightScore * 0.35 + relaxScore * 0.3);

  const activeAgeStage = buildAgePalaceContext(context.age);
  const officerInferences = inferFiveOfficers(metrics);
  const primaryXi: WuXingKey = context.baziXiYong?.[0] || "木";
  const complexionInference = inferComplexionFromLab(metrics, primaryXi);

  const captureQuality: FaceCaptureQuality =
    metrics.quality ??
    evaluateCaptureQuality({
      poseYawDeg: metrics.poseYawDeg,
      poseRollDeg: metrics.poseRollDeg,
      skinL: metrics.skinL,
      faceCoveragePct: metrics.faceCoveragePct ?? 55,
    });

  const hairlineCalibrationNote =
    metrics.hairlineMethod === "pixel-boundary"
      ? "已透過正中線 CIELAB 髮際線邊界掃描校正上停高度。"
      : "額際受瀏海或光線影響，已採解剖比例法估計上停髮際線。";

  let poseQualityNote =
    "正面角度、光線明度與臉部取景比例皆在理想區間，幾何比例與對稱度參考價值高。";
  if (metrics.mode === "canvas-cv-fallback") {
    poseQualityNote =
      "目前為離線視覺模式（YCbCr 膚色分割＋水平投影＋CIELAB 光譜）；連網時將自動啟用 478 點 3D 神經網格。";
  } else if (captureQuality.tips.length > 0) {
    poseQualityNote = captureQuality.tips[0];
  } else if (Math.abs(metrics.poseRollDeg) > 3) {
    poseQualityNote = `已自動套用眼軸滾轉補償（${metrics.poseRollDeg}°）校準三停與五官幾何，量測結果維持高穩定度。`;
  }

  const zoneHeadlineMap = {
    upper: `上停較舒展（${upper}% : ${middle}% : ${lower}%）——思維遠見先行型`,
    middle: `中停最為飽滿（${upper}% : ${middle}% : ${lower}%）——務實執行推進型`,
    lower: `下停穩重紮實（${upper}% : ${middle}% : ${lower}%）——長線耐壓收成型`,
    balanced: `三停比例均衡（${upper}% : ${middle}% : ${lower}%）——全場景靈活適應型`,
  } as const;

  const zoneClassicalMap = {
    upper: "《麻衣神相》以髮際至眉為「天紋上停」，主早年根基、思考格局與長遠視野。",
    middle: "《麻衣神相》以眉至鼻準為「人紋中停」，主中壯年事業承擔、行動意志與資源調度。",
    lower: "《麻衣神相》以鼻準至地閣為「地紋下停」，主晚年福祿承載、耐壓韌性與團隊向心力。",
    balanced: "《神相全編》稱「三停均勻者，早中晚運節奏平順」，代表不同人生階段轉換阻力最低。",
  } as const;

  const ageZoneMatch =
    (activeAgeStage.zone === "上停" && socialLens.dominantZone === "upper") ||
    (activeAgeStage.zone === "中停" && socialLens.dominantZone === "middle") ||
    (activeAgeStage.zone === "下停" && socialLens.dominantZone === "lower") ||
    socialLens.dominantZone === "balanced";

  const ageSynergyNote = ageZoneMatch
    ? `你目前 ${activeAgeStage.age} 歲正值「${activeAgeStage.zone}」主司期，恰好與你的臉部優勢比例相呼應，代表當下人生階段的外在氣場與節奏最容易自然發力。`
    : `你目前 ${activeAgeStage.age} 歲正值「${activeAgeStage.zone}」流年期，建議多留意${activeAgeStage.focusPalaces
        .slice(0, 2)
        .map((p) => p.name)
        .join("、")}對應的生活課題，用後天作息與神態去補強這個階段的主場。`;

  const ziweiNote = context.ziweiMainStar
    ? `對照你紫微命宮的【${context.ziweiMainStar}】特質，`
    : "";

  const executiveSummary = `AI 視覺解析顯示你的三停比例為 ${socialLens.threeZoneRatioLabel}，屬於「${socialLens.firstImpressionArchetype}」（對稱度 ${socialLens.symmetryScorePct}%・神氣明潤指數 ${spiritVitalityIndex}/100）。五官主軸呈現「${officerInferences[0].inferredTitle}」與「${officerInferences[1].inferredTitle}」，${ziweiNote}你目前 ${activeAgeStage.age} 歲行至${activeAgeStage.zone}，搭配本命八字喜用【${primaryXi}行】與當下「${complexionInference.canon.label}」氣色，把焦點放在「${WUXING_HABIT_ANCHOR[primaryXi].focus}」最能讓外在氣場與內在運勢同頻。`;

  const sevenPillarsActionPlan = [
    {
      pillarTag: "七相・神態微調",
      title: `${officerInferences[0].organName}眼氣場校準`,
      detail: `${officerInferences[0].actionableTip} ${officerInferences[1].actionableTip}`,
    },
    {
      pillarTag: `一命・八字喜用【${primaryXi}】`,
      title: `氣色光譜 × 五行調候`,
      detail: complexionInference.baziSynergyPrescription,
    },
    {
      pillarTag: `二運・${activeAgeStage.age} 歲${activeAgeStage.zone}`,
      title: "當下流年宮位焦點",
      detail: activeAgeStage.zoneFocusAdvice,
    },
  ];

  return {
    engineVersion: "GENSHU-AI-PHYS-v3.0",
    detectionMode: metrics.mode,
    detectionModeLabel:
      metrics.mode === "mediapipe-478-neural"
        ? "MediaPipe 478 點 3D 網格 + 滾轉補償 + CIELAB 光譜"
        : "本機離線視覺演算法（YCbCr＋投影＋CIELAB 光譜）",
    confidencePct: metrics.confidencePct,
    poseQualityNote,
    hairlineCalibrationNote,
    captureQuality,
    socialLens,
    threeZonePcts: { upper, middle, lower },
    goldenRatioActual,
    goldenRatioAlignmentPct,
    spiritVitalityIndex,
    activeAgeStage,
    executiveSummary,
    threeZoneDeepReading: {
      headline: zoneHeadlineMap[socialLens.dominantZone],
      classicalBasis: zoneClassicalMap[socialLens.dominantZone],
      plainInterpretation: socialLens.plainTakeaway,
      ageSynergyNote,
    },
    officerInferences,
    complexionInference,
    sevenPillarsActionPlan,
    sevenAgencyReminder:
      "依「一命二運三風水，四積陰德五讀書，六名七相」七階哲學，AI 面相解析反映的是當下神氣、作息狀態與社交第一印象，著重幫你看見可優化的細節與盲區，絕非宿命定論。",
  };
}
