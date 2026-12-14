import type { AxisVector, BehaviorAxisId, TenSystemPriorProfile } from "./computationalMetaphysicsEngine";

export const CAT_ITEM_BANK_VERSION = "v2.0.0-irt-cat-30";

export interface IrtCatItem {
  id: string;
  axis: BehaviorAxisId;
  prompt: string;
  /** IRT discrimination parameter (a > 0) */
  a: number;
  /** IRT difficulty / location parameter (b in [-2, 2]) */
  b: number;
  keyed: "plus" | "minus";
}

export interface CatResponseRecord {
  itemId: string;
  /** 1 (非常不符合) to 5 (非常符合) */
  rawChoice: 1 | 2 | 3 | 4 | 5;
}

export interface CatAxisState {
  axis: BehaviorAxisId;
  theta: number;
  se: number;
  answeredCount: number;
  score0to100: number;
  converged: boolean;
}

export interface CatSessionSnapshot {
  version: string;
  axes: Record<BehaviorAxisId, CatAxisState>;
  answeredIds: string[];
  totalAnswered: number;
  maxItems: number;
  seThreshold: number;
  meanSe: number;
  isComplete: boolean;
  nextItem: IrtCatItem | null;
  nextItemFisherInfo: number;
  scores0to100: AxisVector;
}

export type AttachmentStyleId = "secure" | "anxious" | "avoidant" | "fearful";

export interface AttachmentItem {
  id: string;
  dimension: "anxiety" | "avoidance";
  prompt: string;
  keyed: "plus" | "minus";
}

export interface AttachmentAssessmentResult {
  styleId: AttachmentStyleId;
  styleLabel: string;
  anxietyScore: number; // 0-100
  avoidanceScore: number; // 0-100
  summary: string;
  relationshipGuardrail: string;
}

/**
 * 30-item public-domain-inspired graded-response item bank (5 items per 6D axis)
 * calibrated across low, medium, and high latent trait locations (b in [-1.2, +1.2]).
 */
export const IRT_CAT_ITEM_BANK: readonly IrtCatItem[] = [
  // O - 開放探索 (Openness)
  { id: "O1", axis: "O", a: 1.55, b: -0.9, keyed: "plus", prompt: "我喜歡接觸與自己本業無關的新領域或跨界觀點。" },
  { id: "O2", axis: "O", a: 1.72, b: 0.0, keyed: "plus", prompt: "面對既有規則，我常會思考有沒有更聰明的替代解法。" },
  { id: "O3", axis: "O", a: 1.64, b: 0.9, keyed: "plus", prompt: "即使沒有現成範本，我仍享受從零構築抽象概念或原型。" },
  { id: "O4", axis: "O", a: 1.48, b: -0.4, keyed: "minus", prompt: "我更偏好沿用已驗證的傳統流程，不太想花時間試錯。" },
  { id: "O5", axis: "O", a: 1.58, b: 0.5, keyed: "minus", prompt: "太過理論化或前衛的討論通常讓我覺得不切實際。" },

  // C - 秩序執行 (Conscientiousness)
  { id: "C1", axis: "C", a: 1.6, b: -0.8, keyed: "plus", prompt: "重要任務開始前，我習慣先拆解步驟並設定明確截止點。" },
  { id: "C2", axis: "C", a: 1.78, b: 0.1, keyed: "plus", prompt: "即使沒有人監督，我也能長期維持穩定的執行紀律。" },
  { id: "C3", axis: "C", a: 1.62, b: 1.0, keyed: "plus", prompt: "細節誤差或流程失序會讓我渾身不自在，一定要整理到位。" },
  { id: "C4", axis: "C", a: 1.52, b: -0.3, keyed: "minus", prompt: "我常依當下靈感臨時調整計畫，不太喜歡被排程綁死。" },
  { id: "C5", axis: "C", a: 1.5, b: 0.6, keyed: "minus", prompt: "重複性的收尾與歸檔工作很容易讓我分心或拖延。" },

  // E - 外向推進 (Extraversion)
  { id: "E1", axis: "E", a: 1.58, b: -0.9, keyed: "plus", prompt: "在陌生團隊或新場合中，我通常能很快主動破冰建立連結。" },
  { id: "E2", axis: "E", a: 1.74, b: 0.0, keyed: "plus", prompt: "當團隊陷入僵局時，我傾向主動站出來推動議程與表態。" },
  { id: "E3", axis: "E", a: 1.66, b: 0.95, keyed: "plus", prompt: "高強度的公開發表、談判或社交聚會反而能讓我越講越有精神。" },
  { id: "E4", axis: "E", a: 1.54, b: -0.35, keyed: "minus", prompt: "密集互動一整天後，我迫切需要長時間獨處才能恢復電量。" },
  { id: "E5", axis: "E", a: 1.49, b: 0.55, keyed: "minus", prompt: "相較成為全場焦點，我更自在於幕後專注把事做好。" },

  // A - 關係親和 (Agreeableness)
  { id: "A1", axis: "A", a: 1.52, b: -0.85, keyed: "plus", prompt: "察覺身邊的人情緒低落時，我會自然放慢步調給予支持。" },
  { id: "A2", axis: "A", a: 1.7, b: 0.05, keyed: "plus", prompt: "遇到意見分歧，我會優先尋找讓雙方都有台階下的共贏解。" },
  { id: "A3", axis: "A", a: 1.6, b: 0.9, keyed: "plus", prompt: "為了維護長期的團隊和諧，我常願意先退一步吸收摩擦。" },
  { id: "A4", axis: "A", a: 1.56, b: -0.3, keyed: "minus", prompt: "討論事情時我更在意邏輯對錯，不太會為了客氣而修飾實話。" },
  { id: "A5", axis: "A", a: 1.62, b: 0.6, keyed: "minus", prompt: "若對方踩到我的原則底線，我能毫不猶豫直接拒絕或攤牌。" },

  // S - 情緒韌性 (Emotional Stability)
  { id: "S1", axis: "S", a: 1.6, b: -0.9, keyed: "plus", prompt: "面對突發計畫生變時，我通常能很快穩住呼吸並重新評估。" },
  { id: "S2", axis: "S", a: 1.76, b: 0.0, keyed: "plus", prompt: "即使連續承受外界質疑或挫折，我的日常作息與判斷力仍保持穩定。" },
  { id: "S3", axis: "S", a: 1.65, b: 0.95, keyed: "plus", prompt: "在極高壓的危機時刻，我反而比平常更冷靜清醒。" },
  { id: "S4", axis: "S", a: 1.55, b: -0.35, keyed: "minus", prompt: "事情懸而未決時，我很容易在腦中反覆預演最壞情境。" },
  { id: "S5", axis: "S", a: 1.58, b: 0.5, keyed: "minus", prompt: "人際摩擦或一次失誤常會讓我低落好幾天才能完全釋懷。" },

  // R - 風險槓桿 (Risk & Agency)
  { id: "R1", axis: "R", a: 1.56, b: -0.85, keyed: "plus", prompt: "只要下檔風險可控，我願意嘗試高報酬但不確定性高的新機會。" },
  { id: "R2", axis: "R", a: 1.78, b: 0.05, keyed: "plus", prompt: "在資訊只有七成完整時，我敢先拍板搶占先機，邊走邊修正。" },
  { id: "R3", axis: "R", a: 1.68, b: 1.0, keyed: "plus", prompt: "面對職涯或財務躍遷窗口，我願意適度動用資源槓桿放大成果。" },
  { id: "R4", axis: "R", a: 1.54, b: -0.3, keyed: "minus", prompt: "我把「本金與生活安全邊際」看得比高倍數成長重要得多。" },
  { id: "R5", axis: "R", a: 1.52, b: 0.55, keyed: "minus", prompt: "未看到明確保障前，我通常會選擇保守觀望而非搶先投入。" },
];

export const ECR_R_MINI_ITEMS: readonly AttachmentItem[] = [
  { id: "ATT1", dimension: "anxiety", keyed: "plus", prompt: "當重要對象或夥伴回覆變慢時，我容易擔心關係是否出現裂痕。" },
  { id: "ATT2", dimension: "anxiety", keyed: "plus", prompt: "我常需要對方的明確肯定，才能安心投入更深的合作或感情。" },
  { id: "ATT3", dimension: "anxiety", keyed: "minus", prompt: "即使暫時各忙各的，我仍對核心關係的穩固度感到踏實。" },
  { id: "ATT4", dimension: "avoidance", keyed: "plus", prompt: "遇到深層壓力或脆弱時刻，我的第一反應是自己消化，不太想向人求助。" },
  { id: "ATT5", dimension: "avoidance", keyed: "plus", prompt: "當關係靠得太近或期待過高時，我會本能想拉開一點獨立空間。" },
  { id: "ATT6", dimension: "avoidance", keyed: "minus", prompt: "我很自在與信任的伴侶或核心夥伴坦承自己的真實弱點與需求。" },
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function scoreToTheta(score: number): number {
  return clamp((score - 50) / 18, -2.2, 2.2);
}

function thetaToScore(theta: number): number {
  return Math.round(clamp(50 + theta * 18, 5, 98) * 10) / 10;
}

/**
 * Logistic 2PL Fisher Information for an item at latent trait theta:
 * I(theta) = a^2 * P(theta) * (1 - P(theta))
 */
export function computeItemFisherInfo(item: IrtCatItem, theta: number): number {
  const z = item.a * (theta - item.b);
  const p = 1 / (1 + Math.exp(-z));
  return item.a * item.a * p * (1 - p);
}

/**
 * Prior-Initialized Computerized Adaptive Testing (CAT) Session Evaluator.
 * Uses Ten-System Prior (mu_0, sigma_0) as initial theta_0 and selects the next
 * item maximizing Information * Current SE across all 6 axes until stopping criteria are met.
 */
export function evaluateCatSession(
  prior: TenSystemPriorProfile,
  responses: CatResponseRecord[],
  options: { maxItems?: number; seThreshold?: number } = {}
): CatSessionSnapshot {
  const maxItems = options.maxItems ?? 12;
  const seThreshold = options.seThreshold ?? 0.48;

  const itemMap = new Map<string, IrtCatItem>(IRT_CAT_ITEM_BANK.map((i) => [i.id, i]));
  const answeredIds = responses.map((r) => r.itemId);
  const answeredSet = new Set(answeredIds);

  const axisIds: BehaviorAxisId[] = ["O", "C", "E", "A", "S", "R"];
  const axes = {} as Record<BehaviorAxisId, CatAxisState>;
  const scores0to100 = {} as AxisVector;

  let seSum = 0;

  for (const ax of axisIds) {
    const pDetail = prior.axes[ax];
    // Convert prior std (approx 8.5..22) to latent theta prior variance
    const theta0 = scoreToTheta(pDetail.priorMean);
    const se0 = clamp(pDetail.priorStd / 18, 0.55, 1.35);
    let precision = 1 / (se0 * se0);
    let weightedTheta = theta0 * precision;
    let answeredCount = 0;

    for (const resp of responses) {
      const item = itemMap.get(resp.itemId);
      if (!item || item.axis !== ax) continue;
      answeredCount += 1;

      const oriented = item.keyed === "plus" ? resp.rawChoice : (6 - resp.rawChoice);
      // Map 1..5 graded choice to continuous latent observation around item location b
      const yCentered = (oriented - 3) / 2; // -1 .. +1
      const obsTheta = clamp(item.b + yCentered * 1.45, -2.5, 2.5);
      // Item information weight scaled by discrimination a^2
      const itemInfo = Math.max(0.35, computeItemFisherInfo(item, weightedTheta / precision) * 2.1);

      weightedTheta += itemInfo * obsTheta;
      precision += itemInfo;
    }

    const thetaPost = clamp(weightedTheta / precision, -2.5, 2.5);
    const sePost = Math.round(Math.sqrt(1 / precision) * 1000) / 1000;
    const score = thetaToScore(thetaPost);
    seSum += sePost;

    axes[ax] = {
      axis: ax,
      theta: Math.round(thetaPost * 1000) / 1000,
      se: sePost,
      answeredCount,
      score0to100: score,
      converged: answeredCount >= 1 && sePost <= seThreshold,
    };
    scores0to100[ax] = score;
  }

  const allConverged = axisIds.every((ax) => axes[ax].converged);
  const isComplete = responses.length >= maxItems || allConverged;

  let nextItem: IrtCatItem | null = null;
  let nextItemFisherInfo = 0;

  if (!isComplete) {
    let bestScore = -1;
    for (const item of IRT_CAT_ITEM_BANK) {
      if (answeredSet.has(item.id)) continue;
      const st = axes[item.axis];
      const info = computeItemFisherInfo(item, st.theta);
      // Priority boost for axes not yet answered at least once, scaled by current SE
      const coverageBoost = st.answeredCount === 0 ? 1.65 : st.converged ? 0.35 : 1.0;
      const utility = info * st.se * coverageBoost;
      if (utility > bestScore) {
        bestScore = utility;
        nextItem = item;
        nextItemFisherInfo = Math.round(info * 1000) / 1000;
      }
    }
  }

  return {
    version: CAT_ITEM_BANK_VERSION,
    axes,
    answeredIds,
    totalAnswered: responses.length,
    maxItems,
    seThreshold,
    meanSe: Math.round((seSum / axisIds.length) * 1000) / 1000,
    isComplete,
    nextItem,
    nextItemFisherInfo,
    scores0to100,
  };
}

/**
 * Evaluates the 6-item ECR-R Adult Attachment mini-battery into 4 Bartholomew styles.
 */
export function evaluateAttachmentMini(
  answers: Record<string, 1 | 2 | 3 | 4 | 5>
): AttachmentAssessmentResult | null {
  const anxItems = ECR_R_MINI_ITEMS.filter((i) => i.dimension === "anxiety");
  const avoItems = ECR_R_MINI_ITEMS.filter((i) => i.dimension === "avoidance");

  const anxVals = anxItems
    .map((i) => {
      const raw = answers[i.id];
      if (!raw) return null;
      return i.keyed === "plus" ? raw : 6 - raw;
    })
    .filter((v): v is number => v !== null);

  const avoVals = avoItems
    .map((i) => {
      const raw = answers[i.id];
      if (!raw) return null;
      return i.keyed === "plus" ? raw : 6 - raw;
    })
    .filter((v): v is number => v !== null);

  if (anxVals.length === 0 || avoVals.length === 0) return null;

  const avgTo100 = (arr: number[]) =>
    Math.round(((arr.reduce((a, b) => a + b, 0) / arr.length - 1) / 4) * 100);

  const anxietyScore = avgTo100(anxVals);
  const avoidanceScore = avgTo100(avoVals);
  const highAnx = anxietyScore >= 55;
  const highAvo = avoidanceScore >= 55;

  if (!highAnx && !highAvo) {
    return {
      styleId: "secure",
      styleLabel: "安全型依附（Secure）",
      anxietyScore,
      avoidanceScore,
      summary: "在親密與長期合作中能兼顧自我邊界與信任連結，面對衝突時傾向直接溝通而非冷戰或過度猜測。",
      relationshipGuardrail: "維持透明節奏，在壓力週期主動表達需求即可發揮最大關係穩定度。",
    };
  }
  if (highAnx && !highAvo) {
    return {
      styleId: "anxious",
      styleLabel: "焦慮型依附（Anxious / Preoccupied）",
      anxietyScore,
      avoidanceScore,
      summary: "對關係溫度與回應速度極度敏銳，壓力期容易因訊息空窗而啟動過度確認或自我懷疑。",
      relationshipGuardrail: "高壓流月啟動「24 小時冷靜緩衝」，將「對方暫時忙碌」與「關係動搖」明確分開檢驗。",
    };
  }
  if (!highAnx && highAvo) {
    return {
      styleId: "avoidant",
      styleLabel: "逃避型依附（Dismissive-Avoidant）",
      anxietyScore,
      avoidanceScore,
      summary: "重視高度自主與情緒自給自足，當關係期待升溫或壓力增加時，本能以抽離與理智化來保護自己。",
      relationshipGuardrail: "需要獨處充電時先提前告知歸隊時間（「我需要靜思兩小時，晚上八點再深聊」），避免無聲消失引發對方焦慮。",
    };
  }
  return {
    styleId: "fearful",
    styleLabel: "矛盾型依附（Fearful-Avoidant）",
    anxietyScore,
    avoidanceScore,
    summary: "內在同時渴望深度連結又警戒受傷，在關鍵關係推進期容易出現「想靠近卻又突然防禦退縮」的擺盪。",
    relationshipGuardrail: "採取「小步可驗證承諾」取代一次性的全有全無投入，搭配 CBT 紀錄區分當下事實與過往防禦記憶。",
  };
}
