/**
 * GENSHU · 玄樞 — Next-Gen Psychometric Lab Suite & IRT-EAP Adaptive Calibration Engine
 *
 * Open-source psychometric methodologies integrated (100% deterministic, DOM-free, Next.js-free):
 * 1. IPIP-OCEAN Five-Factor Quick Inventory (reverse-keyed 1<->5, 0-100 normalization, L/M/H bands;
 *    inspired by KatherineGuoGuo/bigfive-open & Goldberg 1992/2006).
 * 2. Jung/Beebe 8-Cognitive Function Vector Space & Cosine Similarity Stack Matcher
 *    (inspired by Chrstm/mbti-jung & felmonon/jungian-typology-assessment).
 * 3. Decision & Stress Recovery Scenario Battery (zero-slider scenario calibration).
 * 4. IRT 2PL/3PL Expected A Posteriori (EAP) Latent Trait Estimator & Fisher Information Gain
 *    (inspired by geekie/irt-js) bridging psychometric answers directly into the 6D Living-Chart AxisVector.
 */

import type { UnifiedAnalysisResponse } from "../../types";
import type { AxisVector, BehaviorAxisId } from "./computationalMetaphysicsEngine";

export type PsychTestId = "ocean" | "jung8" | "decision";

export type OceanDomain = "O" | "C" | "E" | "A" | "N";
export type JungFunction = "Ni" | "Ne" | "Si" | "Se" | "Ti" | "Te" | "Fi" | "Fe";

export interface OceanItem {
  id: string;
  domain: OceanDomain;
  reverse: boolean;
  prompt: string;
  discriminationA: number; // IRT discrimination parameter (a)
  difficultyB: number; // IRT threshold parameter (b)
}

export interface JungScenarioItem {
  id: string;
  prompt: string;
  optionA: { label: string; fn: JungFunction; sub: string };
  optionB: { label: string; fn: JungFunction; sub: string };
}

export interface DecisionScenarioItem {
  id: string;
  dimension: "risk" | "horizon" | "autonomy" | "recovery";
  prompt: string;
  options: Array<{
    value: 1 | 2 | 3 | 4;
    label: string;
    detail: string;
  }>;
}

export interface PsychSuiteAnswers {
  ocean: Record<string, 1 | 2 | 3 | 4 | 5>;
  jung8: Record<string, "A" | "B">;
  decision: Record<string, 1 | 2 | 3 | 4>;
}

export interface OceanDomainScore {
  domain: OceanDomain;
  label: string;
  enLabel: string;
  score: number; // 0-100
  level: "low" | "medium" | "high";
  levelLabel: string;
  insight: string;
}

export interface OceanTestResult {
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
  domains: OceanDomainScore[];
  archetypeTitle: string;
  archetypeSummary: string;
  eastWestResonance: string;
  actionAdvice: string;
}

export interface JungStackMatch {
  code: string;
  title: string;
  stack: [JungFunction, JungFunction, JungFunction, JungFunction];
  similarityPct: number;
}

export interface JungTestResult {
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
  functionScores: Record<JungFunction, number>; // 0-100
  topMatches: JungStackMatch[];
  dominantFn: JungFunction;
  inferiorGripFn: JungFunction;
  gripWarning: string;
  eastWestResonance: string;
}

export interface DecisionTestResult {
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
  riskScore: number;
  horizonScore: number;
  autonomyScore: number;
  recoveryScore: number;
  archetypeTitle: string;
  archetypeSummary: string;
  guardrailAdvice: string;
  eastWestResonance: string;
}

export interface IrtCalibrationSummary {
  thetaMap: Record<BehaviorAxisId, number>; // [-2.5, +2.5]
  calibratedVector: Partial<AxisVector>; // 0-100 mapped directly for Bayesian Living Chart
  fisherInformationTotal: number;
  precisionGainPct: number; // 0-100
  answeredTotal: number;
  totalQuestions: number;
}

export interface PsychSuiteEvaluation {
  ocean: OceanTestResult;
  jung8: JungTestResult;
  decision: DecisionTestResult;
  irt: IrtCalibrationSummary;
  synthesisHeadline: string;
  synthesisBody: string;
}

export const PSYCH_SUITE_STORAGE_KEY = "genshu_living_psych_suite_v1";

/** 10-item IPIP-inspired OCEAN battery (2 items per domain: 1 forward, 1 reverse-keyed) */
export const OCEAN_ITEMS: readonly OceanItem[] = [
  { id: "o1", domain: "O", reverse: false, prompt: "面對未知的新領域或抽象概念時，我會主動探索並聯想跨界可能。", discriminationA: 1.45, difficultyB: -0.2 },
  { id: "o2", domain: "O", reverse: true, prompt: "我傾向沿用已驗證的既有流程，對打破常規的實驗性作法較為保守。", discriminationA: 1.35, difficultyB: 0.3 },
  { id: "c1", domain: "C", reverse: false, prompt: "開始重要任務前，我習慣拆解里程碑並按計畫穩定推進到交付。", discriminationA: 1.55, difficultyB: -0.1 },
  { id: "c2", domain: "C", reverse: true, prompt: "我常依當下靈感與臨場節奏行事，較少嚴格遵守預先排好的清單。", discriminationA: 1.3, difficultyB: 0.2 },
  { id: "e1", domain: "E", reverse: false, prompt: "在多人討論或陌生聚會中，主動開啟話題與交換觀點會讓我更有能量。", discriminationA: 1.5, difficultyB: 0.0 },
  { id: "e2", domain: "E", reverse: true, prompt: "高密度的社交活動結束後，我需要一段完全獨處的安靜時間才能恢復電量。", discriminationA: 1.4, difficultyB: -0.3 },
  { id: "a1", domain: "A", reverse: false, prompt: "合作出現意見分歧時，我會先同理對方立場並尋找雙贏折衷點。", discriminationA: 1.35, difficultyB: -0.2 },
  { id: "a2", domain: "A", reverse: true, prompt: "為了效率與原則底線，我寧可直接指出問題，也不願為了和氣而妥協。", discriminationA: 1.45, difficultyB: 0.25 },
  { id: "n1", domain: "N", reverse: false, prompt: "當未來充滿不確定性或出現突發變故時，我容易反覆推演最壞情境而緊繃。", discriminationA: 1.5, difficultyB: 0.1 },
  { id: "n2", domain: "N", reverse: true, prompt: "即便面對突如其來的壓力與變動，我通常能很快穩住呼吸並冷靜拆解。", discriminationA: 1.6, difficultyB: -0.15 },
  { id: "o3", domain: "O", reverse: false, prompt: "我經常把不同領域的書籍、概念或日常觀察串聯起來，提煉出自己的新觀點。", discriminationA: 1.48, difficultyB: 0.05 },
  { id: "c3", domain: "C", reverse: false, prompt: "面對枯燥但必要的細節收尾與核對工作，我依然能保持紀律把品質顧到底。", discriminationA: 1.52, difficultyB: 0.1 },
  { id: "e3", domain: "E", reverse: false, prompt: "遇到值得推廣的想法或合作機會時，我願意主動站到台前發聲並串聯人脈。", discriminationA: 1.42, difficultyB: 0.15 },
  { id: "a3", domain: "A", reverse: false, prompt: "察覺身邊夥伴情緒低落或壓力過載時，我通常會主動釋出善意與實際協助。", discriminationA: 1.38, difficultyB: -0.1 },
  { id: "n3", domain: "N", reverse: false, prompt: "收到模糊評價或重要訊息久未回覆時，我心裡容易反覆猜測是否哪裡出了錯。", discriminationA: 1.46, difficultyB: 0.0 },
];

/** 8-item Jungian Cognitive Function forced-choice scenarios */
export const JUNG8_ITEMS: readonly JungScenarioItem[] = [
  {
    id: "j1",
    prompt: "拿到一個複雜的新專案，你大腦第一個自動啟動的動作是？",
    optionA: { label: "先收斂出背後唯一的主線與終局方向", fn: "Ni", sub: "內傾直覺・穿透本質" },
    optionB: { label: "先發散出五種以上跨界玩法與可能性", fn: "Ne", sub: "外傾直覺・跨域聯想" },
  },
  {
    id: "j2",
    prompt: "評估一個機會值不值得投入，你最信任哪種訊號？",
    optionA: { label: "過往可驗證的經驗、細節紀錄與歷史規律", fn: "Si", sub: "內傾實感・經驗校準" },
    optionB: { label: "當下現場的真實體感、即時數據與反應速度", fn: "Se", sub: "外傾實感・臨場捕捉" },
  },
  {
    id: "j3",
    prompt: "面對邏輯爭論或系統瓶頸時，你更在意什麼？",
    optionA: { label: "底層模型是否自洽、推理有沒有任何漏洞", fn: "Ti", sub: "內傾思考・嚴密解構" },
    optionB: { label: "方案能否落地、指標是否可量化且提升產出", fn: "Te", sub: "外傾思考・效率執行" },
  },
  {
    id: "j4",
    prompt: "做人生重大取捨時，內心真正的最後一票投給誰？",
    optionA: { label: "是否忠於我內在不可妥協的個人價值與真誠感", fn: "Fi", sub: "內傾情感・核心價值" },
    optionB: { label: "是否能照顧團隊氛圍、關係和諧與共同體需求", fn: "Fe", sub: "外傾情感・關係共振" },
  },
  {
    id: "j5",
    prompt: "當你進入高度心流狀態時，通常是哪一種畫面？",
    optionA: { label: "安靜獨處，把零碎線索壓縮成一個洞見或理論", fn: "Ni", sub: "深度聚焦收斂" },
    optionB: { label: "在現場快速調整動作，直接把想法做成實物", fn: "Se", sub: "即時行動反饋" },
  },
  {
    id: "j6",
    prompt: "同事丟來一個混亂的提案，你的第一反應是？",
    optionA: { label: "拆出框架、訂出分工與截止日，讓它立刻動起來", fn: "Te", sub: "結構化推進" },
    optionB: { label: "先問清楚大家的感受與顧慮，再重新凝聚共識", fn: "Fe", sub: "群體情緒協調" },
  },
  {
    id: "j7",
    prompt: "週末充電時，哪種狀態讓你覺得「終於活過來了」？",
    optionA: { label: "隨興逛新展、聊新點子，不設限地探索未知", fn: "Ne", sub: "開放探索刺激" },
    optionB: { label: "回到熟悉安心的節奏，整理空間或重溫經典", fn: "Si", sub: "秩序安定修復" },
  },
  {
    id: "j8",
    prompt: "當你對某件事感到抗拒時，通常是因為它踩到了哪條線？",
    optionA: { label: "邏輯說不通、規則雙標或設計缺乏精確度", fn: "Ti", sub: "理性結構底線" },
    optionB: { label: "違背良心原則、讓人覺得虛偽或失去自我真實感", fn: "Fi", sub: "內在真實底線" },
  },
  {
    id: "j9",
    prompt: "在資訊嚴重不足的關鍵時刻必須做方向判斷，你更仰賴什麼？",
    optionA: { label: "抽離細節，憑長期趨勢直覺抓出最關鍵的轉折點", fn: "Ni", sub: "遠景格局預判" },
    optionB: { label: "同時列出三條平行路徑，保留彈性邊走邊看回饋", fn: "Ne", sub: "多線創意佈局" },
  },
  {
    id: "j10",
    prompt: "當團隊陷入突發危機、時間只剩兩小時，你最自然接手的角色是？",
    optionA: { label: "迅速盤點過往 SOP 與檢查清單，穩住不出低級失誤", fn: "Si", sub: "穩健經驗護欄" },
    optionB: { label: "直接跳進第一線處理最燙手的現場狀況，當場止血", fn: "Se", sub: "臨場危機反應" },
  },
  {
    id: "j11",
    prompt: "回顧一個失敗的專案，你第一時間最想弄清楚的是？",
    optionA: { label: "核心假設與推理邏輯究竟在哪個節點出現盲區", fn: "Ti", sub: "原理根因剖析" },
    optionB: { label: "資源配置、時程控管或執行指標哪一環沒落實到位", fn: "Te", sub: "流程績效復盤" },
  },
  {
    id: "j12",
    prompt: "面對一段讓你開始覺得勉強的人際或合作關係，你如何決定去留？",
    optionA: { label: "安靜傾聽內心真實感受，若已偏離自我初心便果斷淡出", fn: "Fi", sub: "自我真誠校準" },
    optionB: { label: "先考量雙方長期默契與共同體影響，積極溝通修復橋樑", fn: "Fe", sub: "關係整體維繫" },
  },
];

/** 6-item Decision & Stress Recovery scenario battery (replaces manual sliders) */
export const DECISION_ITEMS: readonly DecisionScenarioItem[] = [
  {
    id: "d1",
    dimension: "risk",
    prompt: "出現一個高報酬但規則尚未明朗的新賽道，你的出手節奏是？",
    options: [
      { value: 1, label: "先觀望等標準成形", detail: "確保安全邊際再入場" },
      { value: 2, label: "小額試水驗證假設", detail: "控制最大虧損上限" },
      { value: 3, label: "快速卡位邊做邊修", detail: "先搶紅利再補制度" },
      { value: 4, label: "全力押注搶第一波", detail: "願承擔高波動換倍數突破" },
    ],
  },
  {
    id: "d2",
    dimension: "horizon",
    prompt: "規劃職涯或資產配置時，你心裡預設的時間刻度偏向？",
    options: [
      { value: 1, label: "聚焦 1–3 個月即時成果", detail: "重視眼前現金流與回饋" },
      { value: 2, label: "以 1 年為週期滾動調整", detail: "兼顧短期彈性與中期目標" },
      { value: 3, label: "佈局 3–5 年複利護城河", detail: "願意忍受前期慢熱" },
      { value: 4, label: "10 年以上格局與代表作", detail: "優先考量長期不可替代性" },
    ],
  },
  {
    id: "d3",
    dimension: "autonomy",
    prompt: "在理想的工作模式中，你對「自主掌控權」的需求程度是？",
    options: [
      { value: 1, label: "喜歡清楚分工與團隊支援", detail: "在穩固體系內發揮專長" },
      { value: 2, label: "偏好雙向協作與彈性授權", detail: "有方向但保有執行空間" },
      { value: 3, label: "高度自主、獨立扛結果", detail: "討厭微管理與無效會議" },
      { value: 4, label: "完全主導節奏與定價權", detail: "天生適合獨立顧問或創辦人" },
    ],
  },
  {
    id: "d4",
    dimension: "recovery",
    prompt: "連續高壓一週後，你通常怎麼察覺自己快過載了？",
    options: [
      { value: 1, label: "很容易焦躁失眠、腦袋停不下來", detail: "需要立刻降載與物理斷網" },
      { value: 2, label: "開始拖延或對原本喜歡的事無感", detail: "屬於隱性耗竭訊號" },
      { value: 3, label: "察覺後能主動排休與調整優先級", detail: "具備中度自我覺察護欄" },
      { value: 4, label: "壓力下反而越清醒，能快速回彈", detail: "高抗壓韌性但仍需防過勞" },
    ],
  },
  {
    id: "d5",
    dimension: "risk",
    prompt: "當原定計畫中途出現變數，你的臨場應變直覺是？",
    options: [
      { value: 1, label: "先暫停止血，回到保守方案", detail: "把不確定性降到最低" },
      { value: 2, label: "盤點備案 B，確認風險再切換", detail: "穩健切換不冒進" },
      { value: 3, label: "把變數視為新切口，主動重組", detail: "善用變化創造槓桿" },
      { value: 4, label: "直接跳級改寫規則，逆勢突圍", detail: "偏好高張力破局" },
    ],
  },
  {
    id: "d6",
    dimension: "recovery",
    prompt: "合作夥伴或環境節奏與你不同調時，你的典型處理方式是？",
    options: [
      { value: 1, label: "先忍耐配合，容易累積內耗", detail: "需練習清楚劃定邊界" },
      { value: 2, label: "私下溫和溝通，逐步微調期待", detail: "重視長期關係穩定" },
      { value: 3, label: "攤開數據與權責，對事不對人", detail: "理性校準彼此節奏" },
      { value: 4, label: "果斷切割不合拍項目，保留心力", detail: "高界線感、低沉沒成本" },
    ],
  },
  {
    id: "d7",
    dimension: "risk",
    prompt: "投入三個月的專案數據始終不如預期，你面對「沉沒成本」的反應通常是？",
    options: [
      { value: 1, label: "捨不得前期心血，傾向再苦撐一陣", detail: "情感投入深、轉向較謹慎" },
      { value: 2, label: "設最後一個月觀察期，未達標才退場", detail: "給足驗證空間再收斂" },
      { value: 3, label: "立刻盤點可複用資產，迅速轉軌升級", detail: "善於把試錯轉為養分" },
      { value: 4, label: "當天果斷止損清空，全力轉投新機會", detail: "極低沉沒成本執念" },
    ],
  },
  {
    id: "d8",
    dimension: "horizon",
    prompt: "如果現在有一筆額外預算或一週完整空檔，你最想優先投資在？",
    options: [
      { value: 1, label: "立刻改善當下生活舒適度與短期痛點", detail: "重視當下體感回饋" },
      { value: 2, label: "補足本季最急需的一項實用工作技能", detail: "對準近期產出效率" },
      { value: 3, label: "建立可持續變現的系統、作品集或資產池", detail: "累積中期複利槓桿" },
      { value: 4, label: "深耕跨領域底層能力與長線個人品牌", detail: "押注五年後格局躍升" },
    ],
  },
  {
    id: "d9",
    dimension: "autonomy",
    prompt: "當外界對你的選擇出現質疑或不同意見時，你的內在定力偏向？",
    options: [
      { value: 1, label: "容易反覆動搖，需要多方確認才安心", detail: "重視外部共識與背書" },
      { value: 2, label: "會仔細參考信任導師的建議後微調", detail: "兼顧外部視角與自我判斷" },
      { value: 3, label: "只採納有數據根據的反饋，其餘照計畫走", detail: "內控主軸明確" },
      { value: 4, label: "愈是主流不看好的方向，愈能堅定獨行", detail: "高度獨立逆向思維" },
    ],
  },
  {
    id: "d10",
    dimension: "recovery",
    prompt: "忙碌一整天後，哪一種修復方式最能讓你真正找回內在平靜？",
    options: [
      { value: 1, label: "容易滑手機放空到深夜，反而更疲憊", detail: "需建立晚間溫和斷網儀式" },
      { value: 2, label: "找信任的朋友聊天吐苦水、獲得同理", detail: "透過安全連結釋放壓力" },
      { value: 3, label: "運動流汗、散步或整理環境切換頻道", detail: "以身體節律重置神經系統" },
      { value: 4, label: "完全獨處靜思、閱讀或寫下今日復盤", detail: "深度內省即可迅速回充" },
    ],
  },
  {
    id: "d11",
    dimension: "horizon",
    prompt: "遇到「短期高薪但成長有限」vs.「前期略低但前景龐大」兩個機會，你偏向？",
    options: [
      { value: 1, label: "優先穩住眼前高現金流與確定保障", detail: "落袋為安、防禦優先" },
      { value: 2, label: "選穩定主業，利用業餘時間低風險試錯", detail: "雙軌並進平衡安全與成長" },
      { value: 3, label: "若安全準備金足夠，果斷選高成長賽道", detail: "以中期空間換取位階升級" },
      { value: 4, label: "直接押注能帶來十倍成長曲線的舞台", detail: "極度重視長期天花板" },
    ],
  },
  {
    id: "d12",
    dimension: "autonomy",
    prompt: "安排每日深度工作時段時，面對臨時插入的訊息與會議請求，你通常會？",
    options: [
      { value: 1, label: "幾乎立刻回覆配合，很難對人說不", detail: "高回應度但易切碎專注力" },
      { value: 2, label: "先看發訊對象重要度，偶爾延後處理", detail: "依關係彈性調整優先序" },
      { value: 3, label: "固定封鎖專注時段，集中於特定窗口回覆", detail: "具備清晰的注意力護欄" },
      { value: 4, label: "嚴格依核心目標篩選，非關鍵請求一律婉拒", detail: "極致守護個人時間主權" },
    ],
  },
  {
    id: "d13",
    dimension: "recovery",
    prompt: "收到來自重要客戶或伴侶的尖銳批評時，你的情緒消化速度與反應是？",
    options: [
      { value: 1, label: "會反覆在腦中重播好幾天，容易自我懷疑", detail: "對負面評價高度敏感" },
      { value: 2, label: "當下有點刺痛，但睡一覺後能慢慢看開", detail: "需要短暫情緒沉澱緩衝" },
      { value: 3, label: "先區分對方情緒與客觀事實，只吸收有用建議", detail: "具備成熟認知重評能力" },
      { value: 4, label: "幾乎不受情緒干擾，直接追問具體改善標準", detail: "高度課題分離與韌性" },
    ],
  },
];

const JUNG_STACKS_16: readonly {
  code: string;
  title: string;
  stack: [JungFunction, JungFunction, JungFunction, JungFunction];
  shadow: [JungFunction, JungFunction, JungFunction, JungFunction];
}[] = [
  { code: "INTJ", title: "玄機戰略家", stack: ["Ni", "Te", "Fi", "Se"], shadow: ["Ne", "Ti", "Fe", "Si"] },
  { code: "INFJ", title: "深境洞察者", stack: ["Ni", "Fe", "Ti", "Se"], shadow: ["Ne", "Fi", "Te", "Si"] },
  { code: "ENTJ", title: "樞紐統御者", stack: ["Te", "Ni", "Se", "Fi"], shadow: ["Ti", "Ne", "Si", "Fe"] },
  { code: "ENFJ", title: "共鳴引路人", stack: ["Fe", "Ni", "Se", "Ti"], shadow: ["Fi", "Ne", "Si", "Te"] },
  { code: "INTP", title: "本體解構師", stack: ["Ti", "Ne", "Si", "Fe"], shadow: ["Te", "Ni", "Se", "Fi"] },
  { code: "INFP", title: "靈韻守望者", stack: ["Fi", "Ne", "Si", "Te"], shadow: ["Fe", "Ni", "Se", "Ti"] },
  { code: "ENTP", title: "跨域破局者", stack: ["Ne", "Ti", "Fe", "Si"], shadow: ["Ni", "Te", "Fi", "Se"] },
  { code: "ENFP", title: "星火策展人", stack: ["Ne", "Fi", "Te", "Si"], shadow: ["Ni", "Fe", "Ti", "Se"] },
  { code: "ISTJ", title: "典章守護者", stack: ["Si", "Te", "Fi", "Ne"], shadow: ["Se", "Ti", "Fe", "Ni"] },
  { code: "ISFJ", title: "溫潤承載者", stack: ["Si", "Fe", "Ti", "Ne"], shadow: ["Se", "Fi", "Te", "Ni"] },
  { code: "ESTJ", title: "秩序建構者", stack: ["Te", "Si", "Ne", "Fi"], shadow: ["Ti", "Se", "Ni", "Fe"] },
  { code: "ESFJ", title: "群體調和者", stack: ["Fe", "Si", "Ne", "Ti"], shadow: ["Fi", "Se", "Ni", "Te"] },
  { code: "ISTP", title: "精工實踐者", stack: ["Ti", "Se", "Ni", "Fe"], shadow: ["Te", "Si", "Ne", "Fi"] },
  { code: "ISFP", title: "侘寂美學家", stack: ["Fi", "Se", "Ni", "Te"], shadow: ["Fe", "Si", "Ne", "Ti"] },
  { code: "ESTP", title: "臨場開拓者", stack: ["Se", "Ti", "Fe", "Ni"], shadow: ["Si", "Te", "Fi", "Ne"] },
  { code: "ESFP", title: "光彩共振者", stack: ["Se", "Fi", "Te", "Ni"], shadow: ["Si", "Fe", "Ti", "Ne"] },
];

const JUNG_FN_ORDER: readonly JungFunction[] = ["Ni", "Ne", "Si", "Se", "Ti", "Te", "Fi", "Fe"];
const JUNG_FN_LABELS: Record<JungFunction, string> = {
  Ni: "Ni 內傾直覺",
  Ne: "Ne 外傾直覺",
  Si: "Si 內傾實感",
  Se: "Se 外傾實感",
  Ti: "Ti 內傾思考",
  Te: "Te 外傾思考",
  Fi: "Fi 內傾情感",
  Fe: "Fe 外傾情感",
};

const OCEAN_META: Record<OceanDomain, { label: string; enLabel: string; high: string; mid: string; low: string }> = {
  O: {
    label: "開放探索",
    enLabel: "Openness",
    high: "對抽象模式、美學與跨界實驗具高度敏銳度，適合原創與策略創新。",
    mid: "兼顧創新想像與務實可行性，能在穩健框架內導入新解法。",
    low: "偏好明確規則與實證路徑，在標準化深耕與落地執行上極為可靠。",
  },
  C: {
    label: "秩序盡責",
    enLabel: "Conscientiousness",
    high: "高度自律與目標導向，擅長長週期複利積累與高標準交付。",
    mid: "關鍵節點能展現紀律，日常保有彈性應變空間。",
    low: "偏向臨場靈感與高彈性運作，宜搭配外部節點或工具防範拖延。",
  },
  E: {
    label: "外向動能",
    enLabel: "Extraversion",
    high: "在人群互動、舞台表達與跨界連結中越戰越勇，天然具場域號召力。",
    mid: "屬雙向調節型，能切換社交推進與安靜獨處兩種節奏。",
    low: "能量來自深度獨處與一對一深談，靜水深流型思考者。",
  },
  A: {
    label: "關係宜人",
    enLabel: "Agreeableness",
    high: "善於傾聽與建立信任共識，在團隊協作與長期口碑上極具優勢。",
    mid: "懂得兼顧同理與原則底線，柔中帶剛。",
    low: "直球對決、目標與效率優先，適合談判、破局與關鍵決策把關。",
  },
  N: {
    label: "情緒敏銳",
    enLabel: "Sensitivity",
    high: "對風險與細微情緒波動極度敏銳，是天然雷達但需定期排解緊繃。",
    mid: "具備正常警覺度與恢復彈性，遇壓力能逐步調適。",
    low: "情緒底座極穩，在高壓動盪期能成為團隊的定海神針。",
  },
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function getOceanBand(score: number): { level: "low" | "medium" | "high"; levelLabel: string } {
  if (score >= 66) return { level: "high", levelLabel: "高顯著" };
  if (score <= 35) return { level: "low", levelLabel: "內斂穩健" };
  return { level: "medium", levelLabel: "均衡彈性" };
}

/**
 * IRT 2PL Expected A Posteriori (EAP) estimator over 11 Gaussian quadrature nodes [-2.5, +2.5].
 * Adapted from open-source IRT EAP methodology (geekie/irt-js).
 */
function estimateLatentThetaEap(
  observations: Array<{ a: number; b: number; y: number }> // y in [0, 1]
): { theta: number; fisherInfo: number } {
  if (observations.length === 0) return { theta: 0, fisherInfo: 0 };

  const nodes = [-2.5, -2.0, -1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5];
  let weightedSum = 0;
  let normConst = 0;

  for (const theta of nodes) {
    // Standard normal prior density N(0, 1)
    let logWeight = -0.5 * theta * theta;
    for (const obs of observations) {
      const p = clamp(1 / (1 + Math.exp(-obs.a * (theta - obs.b))), 0.001, 0.999);
      logWeight += obs.y * Math.log(p) + (1 - obs.y) * Math.log(1 - p);
    }
    const w = Math.exp(logWeight);
    weightedSum += theta * w;
    normConst += w;
  }

  const thetaHat = normConst > 0 ? clamp(weightedSum / normConst, -2.5, 2.5) : 0;

  // Fisher Information I(thetaHat) = sum(a^2 * p * (1 - p))
  let fisherInfo = 0;
  for (const obs of observations) {
    const p = 1 / (1 + Math.exp(-obs.a * (thetaHat - obs.b)));
    fisherInfo += obs.a * obs.a * p * (1 - p);
  }

  return {
    theta: Number(thetaHat.toFixed(2)),
    fisherInfo: Number(fisherInfo.toFixed(2)),
  };
}

export function evaluatePsychometricSuite(
  answers: PsychSuiteAnswers,
  analysis: UnifiedAnalysisResponse
): PsychSuiteEvaluation {
  const dmElement = analysis.bazi?.dayMaster?.element || "木";
  const dmStem = analysis.bazi?.dayMaster?.gan || "甲";
  const sunSign = analysis.natalChart?.sunSign || "太陽星座";
  const moonSign = analysis.natalChart?.moonSign || "月亮星座";
  const hdType = analysis.humanDesign?.type || "生產者";
  const zwMing = analysis.ziwei?.palaces?.find((p) => p.name.includes("命"))?.majorStars?.map((s) => s.name).join("・") || "命宮主星";

  // 1. Evaluate IPIP-OCEAN (with reverse-keying 1<->5)
  const oceanCompleted = OCEAN_ITEMS.filter((it) => typeof answers.ocean[it.id] === "number").length;
  const domainRaw: Record<OceanDomain, number[]> = { O: [], C: [], E: [], A: [], N: [] };
  for (const item of OCEAN_ITEMS) {
    const raw = answers.ocean[item.id];
    if (typeof raw === "number") {
      const scored = item.reverse ? 6 - raw : raw;
      domainRaw[item.domain].push(scored);
    }
  }

  const oceanDomains: OceanDomainScore[] = (["O", "C", "E", "A", "N"] as OceanDomain[]).map((d) => {
    const arr = domainRaw[d];
    const avg = arr.length > 0 ? arr.reduce((s, v) => s + v, 0) / arr.length : 3;
    const score = Math.round(((avg - 1) / 4) * 100);
    const { level, levelLabel } = getOceanBand(score);
    const meta = OCEAN_META[d];
    return {
      domain: d,
      label: meta.label,
      enLabel: meta.enLabel,
      score,
      level,
      levelLabel,
      insight: level === "high" ? meta.high : level === "low" ? meta.low : meta.mid,
    };
  });

  const oMap = Object.fromEntries(oceanDomains.map((d) => [d.domain, d.score])) as Record<OceanDomain, number>;
  const oceanArchetype =
    oMap.O >= 65 && oMap.C >= 60
      ? { title: "星圖建築師", summary: "同時具備高開放視野與強結構執行力，能把抽象洞見打磨成具體作品。" }
      : oMap.O >= 65 && oMap.E >= 60
        ? { title: "跨域策動者", summary: "靈感與舞台推進並駕齊驅，擅長串聯資源、引爆新局。" }
        : oMap.C >= 65 && oMap.N <= 45
          ? { title: "定海操盤手", summary: "高紀律配低情緒波動，在長跑與複雜系統中展現極強可靠性。" }
          : oMap.A >= 65 && oMap.O >= 55
            ? { title: "共鳴洞察家", summary: "深度同理與直覺感知兼具，能精準讀懂人心與關係張力。" }
            : { title: "平衡調頻者", summary: "五維特質分佈均衡，能視場域需求彈性切換探索、執行與協作角色。" };

  const oceanResonance = `你的五大人格主軸為「${oceanArchetype.title}」（開放 ${oMap.O}・盡責 ${oMap.C}・外向 ${oMap.E}），對照本命八字「${dmStem}${dmElement}日主」與星盤「${sunSign}／${moonSign}」：先天底氣與後天心理慣性${
    (dmElement === "火" || dmElement === "木") && oMap.O >= 55
      ? "高度同頻，創新與展開動能極易兌現"
      : (dmElement === "金" || dmElement === "土") && oMap.C >= 55
        ? "形成穩固共振，結構化累積是你的核心護城河"
        : "呈現互補張力，建議善用後天優勢去平衡先天盲區"
  }。`;

  // 2. Evaluate Jungian 8-Cognitive Functions via 8D Cosine Similarity (Chrstm/mbti-jung model)
  const jungCompleted = JUNG8_ITEMS.filter((it) => answers.jung8[it.id] === "A" || answers.jung8[it.id] === "B").length;
  const fnCounts: Record<JungFunction, number> = { Ni: 0, Ne: 0, Si: 0, Se: 0, Ti: 0, Te: 0, Fi: 0, Fe: 0 };
  const fnOpportunities: Record<JungFunction, number> = { Ni: 0, Ne: 0, Si: 0, Se: 0, Ti: 0, Te: 0, Fi: 0, Fe: 0 };

  for (const item of JUNG8_ITEMS) {
    fnOpportunities[item.optionA.fn] += 1;
    fnOpportunities[item.optionB.fn] += 1;
    const ans = answers.jung8[item.id];
    if (ans === "A") fnCounts[item.optionA.fn] += 1;
    if (ans === "B") fnCounts[item.optionB.fn] += 1;
  }

  const functionScores = {} as Record<JungFunction, number>;
  for (const fn of JUNG_FN_ORDER) {
    const opp = Math.max(1, fnOpportunities[fn]);
    functionScores[fn] = jungCompleted > 0 ? Math.round((fnCounts[fn] / opp) * 100) : 50;
  }

  // Center user vector around 50 -> [-1, +1] for true cosine direction matching
  const userVec = JUNG_FN_ORDER.map((fn) => (functionScores[fn] - 50) / 50);
  const userNorm = Math.sqrt(userVec.reduce((s, v) => s + v * v, 0)) || 1;
  const STACK_WEIGHTS = [1.0, 0.72, 0.42, 0.15];
  const SHADOW_WEIGHTS = [-0.25, -0.5, -0.75, -1.0];

  const stackMatches: JungStackMatch[] = JUNG_STACKS_16.map((t) => {
    const typeVec = JUNG_FN_ORDER.map((fn) => {
      const sIdx = t.stack.indexOf(fn);
      if (sIdx >= 0) return STACK_WEIGHTS[sIdx];
      const shIdx = t.shadow.indexOf(fn);
      return shIdx >= 0 ? SHADOW_WEIGHTS[shIdx] : 0;
    });
    const typeNorm = Math.sqrt(typeVec.reduce((s, v) => s + v * v, 0)) || 1;
    const dot = userVec.reduce((s, v, idx) => s + v * typeVec[idx], 0);
    const cos = dot / (userNorm * typeNorm);
    const similarityPct = Math.round(((cos + 1) / 2) * 100);
    return { code: t.code, title: t.title, stack: t.stack, similarityPct };
  }).sort((a, b) => b.similarityPct - a.similarityPct);

  const topJung = stackMatches[0];
  const dominantFn = topJung.stack[0];
  const inferiorGripFn = topJung.stack[3];

  // 3. Evaluate Decision & Stress Recovery Battery
  const decCompleted = DECISION_ITEMS.filter((it) => typeof answers.decision[it.id] === "number").length;
  const dimBuckets: Record<DecisionScenarioItem["dimension"], number[]> = {
    risk: [],
    horizon: [],
    autonomy: [],
    recovery: [],
  };
  for (const item of DECISION_ITEMS) {
    const v = answers.decision[item.id];
    if (typeof v === "number") dimBuckets[item.dimension].push(v);
  }
  const avgTo100 = (arr: number[]) =>
    arr.length > 0 ? Math.round(((arr.reduce((s, v) => s + v, 0) / arr.length - 1) / 3) * 100) : 50;

  const riskScore = avgTo100(dimBuckets.risk);
  const horizonScore = avgTo100(dimBuckets.horizon);
  const autonomyScore = avgTo100(dimBuckets.autonomy);
  const recoveryScore = avgTo100(dimBuckets.recovery);

  const decArchetype =
    riskScore >= 65 && horizonScore >= 60
      ? {
          title: "前瞻槓桿開拓型",
          summary: "敢在早期窗口卡位並具備中長期複利耐力，關鍵在於設定停損上限防範過度擴張。",
          guardrail: "重大決策前必設「最大可承受損失」與 24 小時冷靜期，避免在順風期把槓桿拉滿。",
        }
      : riskScore <= 40 && horizonScore >= 55
        ? {
            title: "複利築底守成型",
            summary: "重視安全邊際與長期可控性，擅長在混亂市場裡靠紀律與口碑穩步拉開差距。",
            guardrail: "避免因追求 100% 確定而錯過高勝率窗口，可保留 15% 資金或時間做低成本試錯。",
          }
        : autonomyScore >= 68
          ? {
              title: "獨立主權操盤型",
              summary: "高度重視決策自主與時間掌控權，獨立專案、顧問或小型精銳團隊最能釋放戰力。",
              guardrail: "建立可委託的協作介面，避免所有執行細節都卡在自己身上造成隱性耗竭。",
            }
          : {
              title: "敏捷動態調校型",
              summary: "擅長依局勢小步快跑、邊做邊修，在多變環境下能維持良好彈性與續航力。",
              guardrail: "每季鎖定 1–2 項不可動搖的核心里程碑，避免過度回應短期變化而分散焦點。",
            };

  // 4. IRT-EAP Bayesian Latent Trait Estimation -> Automatic 6D Living-Chart AxisVector Calibration
  const axisObs: Record<BehaviorAxisId, Array<{ a: number; b: number; y: number }>> = {
    O: [],
    C: [],
    E: [],
    A: [],
    S: [],
    R: [],
  };

  for (const item of OCEAN_ITEMS) {
    const raw = answers.ocean[item.id];
    if (typeof raw !== "number") continue;
    const normY = ((item.reverse ? 6 - raw : raw) - 1) / 4;
    if (item.domain === "O") axisObs.O.push({ a: item.discriminationA, b: item.difficultyB, y: normY });
    if (item.domain === "C") axisObs.C.push({ a: item.discriminationA, b: item.difficultyB, y: normY });
    if (item.domain === "E") axisObs.E.push({ a: item.discriminationA, b: item.difficultyB, y: normY });
    if (item.domain === "A") axisObs.A.push({ a: item.discriminationA, b: item.difficultyB, y: normY });
    if (item.domain === "N") axisObs.S.push({ a: item.discriminationA, b: item.difficultyB, y: 1 - normY });
  }

  for (const item of DECISION_ITEMS) {
    const v = answers.decision[item.id];
    if (typeof v !== "number") continue;
    const normY = (v - 1) / 3;
    if (item.dimension === "risk") axisObs.R.push({ a: 1.5, b: 0, y: normY });
    if (item.dimension === "horizon") axisObs.C.push({ a: 1.25, b: 0, y: normY });
    if (item.dimension === "autonomy") axisObs.E.push({ a: 1.35, b: 0, y: normY });
    if (item.dimension === "recovery") axisObs.S.push({ a: 1.45, b: 0, y: normY });
  }

  for (const item of JUNG8_ITEMS) {
    const ans = answers.jung8[item.id];
    if (ans !== "A" && ans !== "B") continue;
    const pickedFn = ans === "A" ? item.optionA.fn : item.optionB.fn;
    if (pickedFn === "Ne" || pickedFn === "Ni") axisObs.O.push({ a: 1.2, b: -0.1, y: 0.85 });
    if (pickedFn === "Te" || pickedFn === "Si") axisObs.C.push({ a: 1.2, b: -0.1, y: 0.85 });
    if (pickedFn === "Se" || pickedFn === "Te") axisObs.E.push({ a: 1.15, b: 0, y: 0.82 });
    if (pickedFn === "Fe" || pickedFn === "Fi") axisObs.A.push({ a: 1.2, b: 0, y: 0.82 });
    if (pickedFn === "Se" || pickedFn === "Ne") axisObs.R.push({ a: 1.1, b: 0.1, y: 0.78 });
  }

  const thetaMap = {} as Record<BehaviorAxisId, number>;
  const calibratedVector: Partial<AxisVector> = {};
  let fisherInformationTotal = 0;

  (Object.keys(axisObs) as BehaviorAxisId[]).forEach((ax) => {
    const { theta, fisherInfo } = estimateLatentThetaEap(axisObs[ax]);
    thetaMap[ax] = theta;
    fisherInformationTotal += fisherInfo;
    if (axisObs[ax].length > 0) {
      calibratedVector[ax] = Math.round(clamp(50 + theta * 18, 12, 95));
    }
  });

  const answeredTotal = oceanCompleted + jungCompleted + decCompleted;
  const totalQuestions = OCEAN_ITEMS.length + JUNG8_ITEMS.length + DECISION_ITEMS.length;
  const precisionGainPct = Math.min(98, Math.round((fisherInformationTotal / 12) * 100));

  return {
    ocean: {
      completedCount: oceanCompleted,
      totalCount: OCEAN_ITEMS.length,
      isComplete: oceanCompleted === OCEAN_ITEMS.length,
      domains: oceanDomains,
      archetypeTitle: oceanArchetype.title,
      archetypeSummary: oceanArchetype.summary,
      eastWestResonance: oceanResonance,
      actionAdvice:
        oMap.N >= 62
          ? "情緒雷達敏銳度較高，重大決定前建議先睡滿一晚再簽署，並以固定書房節律穩住神經系統。"
          : "心理底座平穩，可將高分維度直接綁定到今年核心專案，擴大長期複利。",
    },
    jung8: {
      completedCount: jungCompleted,
      totalCount: JUNG8_ITEMS.length,
      isComplete: jungCompleted === JUNG8_ITEMS.length,
      functionScores,
      topMatches: stackMatches.slice(0, 3),
      dominantFn,
      inferiorGripFn,
      gripWarning: `當你長期過勞或處於高壓邊界時，第四功能「${JUNG_FN_LABELS[inferiorGripFn]}」容易出現反噬（Grip）——建議透過主導功能「${JUNG_FN_LABELS[dominantFn]}」回到清晰的思考與行動節奏。`,
      eastWestResonance: `8 維認知餘弦最貼近「${topJung.code}・${topJung.title}」（相似度 ${topJung.similarityPct}%），與紫微命宮「${zwMing}」及人類圖「${hdType}」交互映照：主導功能 ${JUNG_FN_LABELS[dominantFn]} 正是你把先天格局轉化為日常決策優勢的槓桿點。`,
    },
    decision: {
      completedCount: decCompleted,
      totalCount: DECISION_ITEMS.length,
      isComplete: decCompleted === DECISION_ITEMS.length,
      riskScore,
      horizonScore,
      autonomyScore,
      recoveryScore,
      archetypeTitle: decArchetype.title,
      archetypeSummary: decArchetype.summary,
      guardrailAdvice: decArchetype.guardrail,
      eastWestResonance: `決策原型「${decArchetype.title}」（風險承受 ${riskScore}・時間格局 ${horizonScore}・自主度 ${autonomyScore}）結合「${dmStem}${dmElement}日主」氣場，已自動經由 IRT-EAP 演算法注入活盤六維權重，無需手動拖拉滑桿微調。`,
    },
    irt: {
      thetaMap,
      calibratedVector,
      fisherInformationTotal: Number(fisherInformationTotal.toFixed(2)),
      precisionGainPct,
      answeredTotal,
      totalQuestions,
    },
    synthesisHeadline:
      answeredTotal === 0
        ? "尚未啟動心理測評校準（目前使用先天十脈先驗基準）"
        : `${oceanArchetype.title} × ${topJung.code} ${topJung.title} × ${decArchetype.title}`,
    synthesisBody:
      answeredTotal === 0
        ? "透過下方三套情境問答（免拖拉滑桿），系統將以 IRT 貝氏後驗估計自動把你的心理特質融合進活盤 3D 軌道模型。"
        : `已完成 ${answeredTotal}/${totalQuestions} 題校準（Fisher 資訊增益 ${fisherInformationTotal.toFixed(1)}，精度提升 +${precisionGainPct}%），你的心理特質向量已自動同步至活盤貝氏後驗引擎。`,
  };
}
