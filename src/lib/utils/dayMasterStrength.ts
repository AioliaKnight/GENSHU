/**
 * Shared 3-tier BaZi day-master strength predicates.
 * Copy and narrative engines must use this instead of ad-hoc cutoffs
 * that mislabel 中和 (44–49) as 身弱 or 50–51 as 身偏弱.
 *
 * Fine-grained `strengthLabel` on the BaZi chart (身極旺／身旺／中和偏旺…)
 * stays unchanged; this helper is the consumer-facing 身強／中和／身弱 band.
 */

export type DayMasterStrengthTier = "身強" | "中和" | "身弱";

export const DAY_MASTER_STRONG_MIN = 56 as const;
export const DAY_MASTER_WEAK_MAX = 43 as const;

export function dayMasterStrengthTier(score: number): DayMasterStrengthTier {
  if (score >= DAY_MASTER_STRONG_MIN) return "身強";
  if (score <= DAY_MASTER_WEAK_MAX) return "身弱";
  return "中和";
}

export function isDayMasterStrongTier(score: number): boolean {
  return dayMasterStrengthTier(score) === "身強";
}

export function isDayMasterWeakTier(score: number): boolean {
  return dayMasterStrengthTier(score) === "身弱";
}

export function isDayMasterBalancedTier(score: number): boolean {
  return dayMasterStrengthTier(score) === "中和";
}

/** Wealth / carrying-capacity copy keyed to the 3-tier band. */
export function dayMasterWealthCopy(score: number): {
  tier: DayMasterStrengthTier;
  badge: string;
  canCarryWealth: boolean;
  analysisLead: string;
  profilePros: string;
  profileDeep: string;
  profileTrack: string;
  careerAdvice: string;
  wealthCons: string;
  wealthVerdict: string;
} {
  const tier = dayMasterStrengthTier(score);
  if (tier === "身強") {
    return {
      tier,
      badge: "身強任財・主動創富",
      canCarryWealth: true,
      analysisLead: "身強能承受較高市場波動，逢喜用財星與食傷歲運具備拉開資產級距的爆發力。",
      profilePros: "八字身強能承財，具備吃下較大商業波段與高單價專案的底氣；",
      profileDeep:
        "身強能任財，具備主動開拓與把握波段紅利的承載力，最適合『高毛利主業現金流＋順勢波段配置』雙引擎；但順風年極易因過度自信放大倉位",
      profileTrack: "主動開拓＋波段收割",
      careerAdvice: "你能量底盤厚、主見硬，最該把銳氣投向高門檻作品與開疆任務，少在日常小事上跟人爭輸贏。",
      wealthCons: "最怕順風年自信過頭、盲目擴張或替人扛風險，賺得快但守不住淨利。",
      wealthVerdict: "你能賺波段大錢，但必須用冷酷分帳強制鎖利",
    };
  }
  if (tier === "中和") {
    return {
      tier,
      badge: "中和持平・穩健蓄財",
      canCarryWealth: true,
      analysisLead:
        "日主落在中和帶，承財宜穩中求進：本業現金流與節奏清楚的波段可以並行，但仍須用分帳鎖利，避免把中和誤當成無限槓桿。",
      profilePros: "八字日主中和，承財宜穩中求進，本業現金流與節奏清楚的波段可以並行；",
      profileDeep:
        "日主中和，既能扛住日常開拓，也適合搭配平台與制度；波段可以做，但倉位與週轉要先寫進紀律，不宜把自己誤判成必須處處借力的弱勢盤",
      profileTrack: "本業現金流＋節奏清楚的波段",
      careerAdvice: "你的底盤落在中和帶，能扛也能借力；把主場任務做深，同時保留協作空間，比硬把自己歸成弱勢更穩。",
      wealthCons: "最怕把中和誤當成可以無限加倉，一旦週轉與分帳沒寫清楚，淨利仍容易被節奏拖累。",
      wealthVerdict: "你的財路宜穩中求進，本業現金流與節奏清楚的波段可以並行",
    };
  }
  return {
    tier,
    badge: "身弱借勢・系統蓄財",
    canCarryWealth: false,
    analysisLead:
      "身偏弱代表財來時容易伴隨極大工作負荷或情緒壓力，切忌單兵高槓桿硬拚，靠團隊分潤、專業訂閱與長期定投反而留得住大錢。",
    profilePros: "八字擅長借勢平台與系統分潤，走長期複利最穩；",
    profileDeep:
      "身偏弱須借力成勢，最忌單打獨鬥高槓桿硬扛；一旦負債或週轉太緊，壓力會立刻拖垮判斷力，改採『團隊分潤＋自動化定投＋硬資產底倉』勝率高出許多",
    profileTrack: "專業現金流＋長期資產定投",
    careerAdvice: "你心思細、觀察深，勝在借勢協作與精準切入；切忌為了證明自己而把所有責任硬扛上身。",
    wealthCons: "最怕「見財心急、硬扛超額槓桿」，一旦遇忌神年份，資金鏈與體力會同時吃緊。",
    wealthVerdict: "你的大財在系統與長期複利，絕不碰高槓桿短線博弈",
  };
}

export function dayMasterDriveCopy(score: number): { strongDrive: string; coreAdvantage: string; careerAdviceStrong: boolean } {
  const tier = dayMasterStrengthTier(score);
  if (tier === "身強") {
    return {
      strongDrive: "自帶推動力、敢自己扛事",
      coreAdvantage: "主見清晰且能扛住關鍵場面",
      careerAdviceStrong: true,
    };
  }
  if (tier === "中和") {
    return {
      strongDrive: "能扛也能借力、節奏可進可守",
      coreAdvantage: "判斷清楚且懂得在主場與協作之間切換",
      careerAdviceStrong: true,
    };
  }
  return {
    strongDrive: "細膩觀察、善於借力整合",
    coreAdvantage: "直覺靈敏且擅長整合資源",
    careerAdviceStrong: false,
  };
}
