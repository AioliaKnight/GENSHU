/**
 * 古典散文組裝層：把既有 108 詞庫原典轉成消費者可讀的白話段落。
 * 只回傳字串／DTO，不新增詞庫檔。挑選一律走 fnv1a32 指紋，禁止 Math.random。
 */

import {
  BIFA_FU_CORE_DB,
  DALIUREN_CANON_RULES_DB,
  type DaLiuRenClassicalPassage,
} from "../data/daliurenCanonDB";
import { SANMING_CORE_PASSAGES_DB, type SanmingCorePassage } from "../data/sanmingRishi120DB";
import { pickByFingerprint } from "../utils/mathCore";
import { joinZhClause, sanitizeJoinPunctuation, stripTrailingStop } from "../utils/dedupeNarrative";

export interface PatternStateLike {
  kind: "正格" | "假從" | "真從" | "專旺";
  zhuanWangName?: string;
  rootScore: number;
  clashDecay: number;
  note: string;
}

export interface ReadableClassicalCitation {
  citationLabel: string;
  bookTitle: string;
  originalText: string;
  plainReading: string;
}

export interface DaLiuRenProseInput {
  question: string;
  hourBranch: string;
  method: { id: string; name: string; classicalRule: string; modernMeaning: string };
  transmissions: Array<{ branch: string; general: { name: string; domain: string } }>;
  fourClasses?: Array<{
    label: string;
    lower: string;
    upper: string;
    relation: string;
  }>;
  monthlyGeneralBranch?: string;
  guirenBranch?: string;
  guirenDirection?: string;
  dayStem?: string;
  dayBranch?: string;
  dayNight?: string;
  heavenPlate?: Record<string, string>;
}

export interface DaLiuRenProseBundle {
  verdictSummary: string;
  fourClassesSummary: string;
  zongmenExplanation: string;
  classicalCitation: ReadableClassicalCitation;
}

export interface BaziPatternProseBundle {
  note: string;
  lifeInterpretation: string;
  classicalCitation: ReadableClassicalCitation;
}

export interface ProvenanceCitationView {
  citationLabel: string;
  rationale: string;
  passage?: ReadableClassicalCitation;
}

const ZONGMEN_RULE_TO_CANON: Record<string, string> = {
  "dlr-zeike": "DLRQ-02",
  "dlr-biyong": "DLRQ-03",
  "dlr-shehai": "DLRQ-04",
  "dlr-yaoke": "DLRQ-05",
  "dlr-maoxing": "DLRQ-06",
  "dlr-bieze": "DLRQ-07",
  "dlr-bazhuan": "DLRQ-08",
  "dlr-fuyin": "DLRQ-09",
  "dlr-fanyin": "DLRQ-10",
};

const PATTERN_PASSAGE_IDS: Record<PatternStateLike["kind"], readonly string[]> = {
  正格: ["SMTH-01", "SMTH-02", "SMTH-03", "SMTH-18"],
  假從: ["SMTH-16", "SMTH-18", "SMTH-02"],
  真從: ["SMTH-01", "SMTH-16", "SMTH-18"],
  專旺: ["SMTH-12", "SMTH-13", "SMTH-01"],
};

function citationLabel(citation: string): string {
  const trimmed = citation.trim();
  return trimmed.startsWith("依據：") ? trimmed : `依據：${trimmed}`;
}

function fromDaLiuRenPassage(row: DaLiuRenClassicalPassage): ReadableClassicalCitation {
  return {
    citationLabel: citationLabel(row.citation),
    bookTitle: row.title,
    originalText: row.classicalQuote,
    plainReading: row.plainInterpretation,
  };
}

function fromSanmingPassage(row: SanmingCorePassage): ReadableClassicalCitation {
  return {
    citationLabel: citationLabel(row.citation),
    bookTitle: row.title,
    originalText: row.classicalQuote,
    plainReading: row.plainInterpretation,
  };
}

function findDaLiuRenPassage(ruleId: string): DaLiuRenClassicalPassage {
  return (
    DALIUREN_CANON_RULES_DB.find((row) => row.ruleId === ruleId) ||
    BIFA_FU_CORE_DB.find((row) => row.ruleId === ruleId) ||
    DALIUREN_CANON_RULES_DB[0]
  );
}

function findSanmingPassage(ruleId: string): SanmingCorePassage {
  return SANMING_CORE_PASSAGES_DB.find((row) => row.ruleId === ruleId) || SANMING_CORE_PASSAGES_DB[0];
}

function chartFingerprint(oracle: DaLiuRenProseInput): string {
  const tx = oracle.transmissions.map((t) => `${t.branch}${t.general.name}`).join("");
  return [
    oracle.dayStem || "",
    oracle.dayBranch || "",
    oracle.hourBranch,
    oracle.method.id,
    oracle.monthlyGeneralBranch || "",
    oracle.guirenBranch || "",
    tx,
    oracle.question,
  ].join("|");
}

function initiatingClass(
  classes: DaLiuRenProseInput["fourClasses"],
  firstBranch: string,
): NonNullable<DaLiuRenProseInput["fourClasses"]>[number] | undefined {
  if (!classes?.length) return undefined;
  const matched = classes.filter((c) => c.upper === firstBranch);
  return (
    matched.find((c) => c.relation === "下賊上") ||
    matched.find((c) => c.relation === "上克下") ||
    matched[0]
  );
}

const YANG_BRANCHES = new Set(["子", "寅", "辰", "午", "申", "戌"]);
const SANHE_GROUPS = [
  ["寅", "午", "戌"],
  ["亥", "卯", "未"],
  ["申", "子", "辰"],
  ["巳", "酉", "丑"],
] as const;

function matchBifaFuPassage(oracle: DaLiuRenProseInput): DaLiuRenClassicalPassage | null {
  const branches = oracle.transmissions.map((t) => t.branch);
  const matched: DaLiuRenClassicalPassage[] = [];
  const kuiDuTianMen =
    branches[0] === "戌" &&
    (oracle.heavenPlate?.["亥"] === "戌" ||
      (oracle.fourClasses || []).some((c) => c.upper === "戌" && c.lower === "亥"));
  if (kuiDuTianMen) {
    const row = BIFA_FU_CORE_DB.find((p) => p.ruleId === "BIFF-11");
    if (row) matched.push(row);
  }
  if (SANHE_GROUPS.some((group) => group.every((b) => branches.includes(b)))) {
    const row = BIFA_FU_CORE_DB.find((p) => p.ruleId === "BIFF-12");
    if (row) matched.push(row);
  }
  if (branches.length === 3 && (branches.every((b) => YANG_BRANCHES.has(b)) || branches.every((b) => !YANG_BRANCHES.has(b)))) {
    const row = BIFA_FU_CORE_DB.find((p) => p.ruleId === "BIFF-04");
    if (row) matched.push(row);
  }
  if (matched.length === 0) return null;
  return pickByFingerprint(chartFingerprint(oracle), "dlr-bifa-matched", matched);
}

export function composeDaLiuRenProse(oracle: DaLiuRenProseInput): DaLiuRenProseBundle {
  const fingerprint = chartFingerprint(oracle);
  const [t1, t2, t3] = oracle.transmissions;
  const methodName = oracle.method.name;
  const meaning = stripTrailingStop(oracle.method.modernMeaning);

  const skeletons = [
    `本課落【${methodName}】，由初傳「${t1.branch}・${t1.general.name}」發動，經中傳「${t2.branch}・${t2.general.name}」轉化，最終收束於末傳「${t3.branch}・${t3.general.name}」。${meaning}。`,
    `這一課取【${methodName}】。事情從「${t1.branch}・${t1.general.name}」起念，中段走到「${t2.branch}・${t2.general.name}」，結局落在「${t3.branch}・${t3.general.name}」。${meaning}。`,
    `先看課體【${methodName}】。發用之神是「${t1.general.name}」乘「${t1.branch}」，過程由「${t2.general.name}」接手，收官看「${t3.general.name}」。${meaning}。`,
    `【${methodName}】把三傳排成「${t1.branch}→${t2.branch}→${t3.branch}」。起步的氣氛在「${t1.general.name}」，轉折在「${t2.general.name}」，結果看「${t3.general.name}」。${meaning}。`,
    `月將加時之後，九宗門落到【${methodName}】。初傳「${t1.branch}」帶出「${t1.general.domain}」，末傳「${t3.branch}」則指向「${t3.general.domain}」。${meaning}。`,
    `從初傳到末傳，這課走的是「${t1.general.name}、${t2.general.name}、${t3.general.name}」這條線，課體屬【${methodName}】。${meaning}。`,
  ];

  const start = initiatingClass(oracle.fourClasses, t1.branch);
  const classLines = (oracle.fourClasses || [])
    .map((c) => `${c.label}下「${c.lower}」上「${c.upper}」見${c.relation}`)
    .join("；");
  const fourClassesSummary = sanitizeJoinPunctuation(
    start
      ? `初傳「${t1.branch}」取自${start.label}（下「${start.lower}」上「${start.upper}」，關係為${start.relation}）。四課全貌：${classLines}。本課採${oracle.dayNight || "晝夜未標"}，貴人落「${oracle.guirenBranch || "未標"}」，天將${oracle.guirenDirection || "順逆未標"}。`
      : oracle.fourClasses?.length
        ? `初傳「${t1.branch}」由【${methodName}】取出，並非直接對應某一課的上神。四課全貌：${classLines}。本課採${oracle.dayNight || "晝夜未標"}，貴人落「${oracle.guirenBranch || "未標"}」，天將${oracle.guirenDirection || "順逆未標"}。`
        : `本課四課資料不足，先以課體【${methodName}】與三傳為準。`,
  );

  const zongmenExplanation = sanitizeJoinPunctuation(
    pickByFingerprint(fingerprint, "dlr-zongmen", [
      `之所以取【${methodName}】，是因為${stripTrailingStop(oracle.method.classicalRule)}。初傳既定，中末再依天盤上神依次推出。`,
      `九宗門依序檢查後，本課停在【${methodName}】：${stripTrailingStop(oracle.method.classicalRule)}。這決定了三傳從哪一課抽出。`,
      `取傳沒有跳步。先核四課上下克，再落到【${methodName}】——${stripTrailingStop(oracle.method.classicalRule)}。`,
      `本課三傳的來路由【${methodName}】決定：${stripTrailingStop(oracle.method.classicalRule)}。讀課時先懂為什麼用這一門，再看三傳故事。`,
    ]),
  );

  const canonId = ZONGMEN_RULE_TO_CANON[oracle.method.id] || "DLRQ-02";
  const matchedBifa = matchBifaFuPassage(oracle);
  const classicalCitation = fromDaLiuRenPassage(matchedBifa || findDaLiuRenPassage(canonId));

  return {
    verdictSummary: sanitizeJoinPunctuation(pickByFingerprint(fingerprint, "dlr-verdict", skeletons)),
    fourClassesSummary,
    zongmenExplanation,
    classicalCitation,
  };
}

const PATTERN_NOTES: Record<PatternStateLike["kind"], readonly string[]> = {
  正格: [
    "日主仍有自立條件，以正格扶抑調候為主。",
    "根氣與月令尚未走到從勢，先按正格看扶抑與調候。",
    "日主還站得住，格局以正格論，喜忌跟著扶抑走。",
    "原局未成專旺或從格，正格是這張盤的主讀法。",
  ],
  假從: [
    "日主偏弱仍帶微根或輕透，從勢未純，先以假從觀察。",
    "弱中帶根，從得不乾淨，假從只作過渡讀法，歲運一扶便可能回頭。",
    "日主偏弱卻未全無依靠，先以假從看待，不宜直接當棄命從勢。",
    "微根還在，從象未純，假從提醒你：助力一來，盤面可能改讀。",
  ],
  真從: [
    "日主無根、失令、無比劫印綬透出，從其旺勢。",
    "日主孤立無援，真從成立，宜順旺神之勢，不宜再硬補日主。",
    "根氣、月令與比印都站不到日主這邊，從旺是這張盤的主軸。",
    "真從盤最怕歲運突然扶起日主，平時先順著當令之勢安排進退。",
  ],
  專旺: [
    "日主當令通根且同類成勢，格局歸入專旺。",
    "一氣成象，專旺成立，宜順其旺勢疏導，不宜逆克硬折。",
    "同類五行佔了全局主位，專旺盤重在流通與洩秀。",
    "專旺不是普通身強，整盤氣勢已經歸於一行，讀法要跟著改。",
  ],
};

const PATTERN_LIFE: Record<PatternStateLike["kind"], readonly string[]> = {
  正格: [
    "生活上先把自己的節奏站穩，再談擴張。能扛事，也需要清楚的休息與界線。",
    "正格盤適合一步步累積專業與信用，機會來時接得住，低潮時也還有根。",
    "你比較能靠穩定輸出換位置，不必把自己逼成孤注一擲的賭局。",
    "先把日常秩序顧好，格局的力氣才用得出來。",
  ],
  假從: [
    "外在看起來常要借力，但心裡仍留一點自己的主意。合作可以，主權別一次交光。",
    "假從提醒你：環境強的時候先順勢，根氣回來時再把主導權拿回一部分。",
    "這類盤最怕兩頭不到岸。選定可依靠的平台，同時保留可撤回的底線。",
    "先承認自己需要支援，再談何時能獨立扛局，節奏會比較誠實。",
  ],
  真從: [
    "真從盤適合把自己放進更大的勢裡，硬撐獨立門戶反而耗損。",
    "順勢仍需要主見：先看清哪一邊的力量真正成局，再決定站位。",
    "生活上宜減少與大局對撞的硬仗，把力氣用在能被局勢托住的位置。",
    "當環境已經一面倒，先求站對邊、留後路，比證明自己更能扛更重要。",
  ],
  專旺: [
    "專旺盤力氣很集中，適合深耕同一條長線，也要記得把過剩的勁導出去。",
    "一氣很旺時，最怕只會加碼。疏導、作品化、制度化，比再往同一方向堆更重要。",
    "你的優勢是持續力，代價是轉彎慢。重大轉向宜拆成可逆的小步驟。",
    "把旺氣做成可交付的成果，比反覆證明自己很強更有用。",
  ],
};

export function composeBaziPatternProse(params: {
  patternState: PatternStateLike;
  fingerprint: string;
  dayMasterLabel: string;
}): BaziPatternProseBundle {
  const kind = params.patternState.kind;
  const zhuan = params.patternState.zhuanWangName ? `「${params.patternState.zhuanWangName}」` : "";
  const notePool = PATTERN_NOTES[kind].map((line) =>
    kind === "專旺" ? line.replace("專旺。", `專旺${zhuan}。`).replace("格局歸入專旺。", `格局歸入專旺${zhuan}。`) : line,
  );
  const passageId = pickByFingerprint(params.fingerprint, `bazi-cite-${kind}`, PATTERN_PASSAGE_IDS[kind]);
  const passage = findSanmingPassage(passageId);
  const life = pickByFingerprint(params.fingerprint, `bazi-life-${kind}`, PATTERN_LIFE[kind]);
  return {
    note: sanitizeJoinPunctuation(pickByFingerprint(params.fingerprint, `bazi-note-${kind}`, notePool)),
    lifeInterpretation: sanitizeJoinPunctuation(
      `${params.dayMasterLabel}目前讀作${kind}${zhuan}。${life} 根氣 ${params.patternState.rootScore}，沖剋衰減 ${params.patternState.clashDecay}。`,
    ),
    classicalCitation: fromSanmingPassage(passage),
  };
}

export function composeLiuYaoPlainNotes(params: {
  sanHeJu?: Array<{ kind: string; label: string }>;
  fourSpirits?: { yongShen: string; yuanShen: string; jiShen: string; chouShen: string };
  fuShenEmergence?: Array<{ relative: string; canEmerge: boolean; flyingRelation: string }>;
  fingerprint: string;
}): string[] {
  const notes: string[] = [];
  if (params.sanHeJu?.length) {
    const labels = params.sanHeJu.map((j) => j.label).join("、");
    notes.push(
      pickByFingerprint(params.fingerprint, "ly-sanhe", [
        `盤面見到${labels}。三合把分散的地支收成一股氣，事情比較容易往同一個方向推進，也比較不容易半途拆夥。`,
        `${labels}已經成形。這代表相關人事會互相牽動，宜把條件一次談攏，避免只改其中一支卻期待全局不變。`,
      ]),
    );
  } else {
    notes.push("本卦未成明顯三合局，事情比較靠單爻生克與動靜推進，不必先用合局去套結局。");
  }

  if (params.fourSpirits) {
    const { yongShen, yuanShen, jiShen, chouShen } = params.fourSpirits;
    notes.push(
      pickByFingerprint(params.fingerprint, "ly-four", [
        `用神取【${yongShen}】，原神【${yuanShen}】來生它，忌神【${jiShen}】來克它，仇神【${chouShen}】再去生忌。讀卦時先看這四神誰旺誰動。`,
        `四神鏈是：用神【${yongShen}】、原神【${yuanShen}】、忌神【${jiShen}】、仇神【${chouShen}】。原神得力則用神較穩，忌仇發動則先守後攻。`,
      ]),
    );
  }

  if (params.fuShenEmergence?.length) {
    const ready = params.fuShenEmergence.filter((f) => f.canEmerge).map((f) => f.relative);
    const waiting = params.fuShenEmergence.filter((f) => !f.canEmerge).map((f) => f.relative);
    const bits = [
      ready.length ? `【${ready.join("、")}】已具備出伏條件` : "",
      waiting.length ? `【${waiting.join("、")}】仍受飛神壓住，須待沖飛、飛空或日月生扶` : "",
    ].filter(Boolean);
    notes.push(`飛伏關係上，${bits.join("；")}。伏神代表還沒露面的人事，出伏才比較看得到進展。`);
  }

  return notes.map((n) => sanitizeJoinPunctuation(n)).slice(0, 3);
}

const PROVENANCE_BOOK: Record<string, { citation: string; passageId?: string; kind: "sanming" | "liuren" | "plain" }> = {
  "bazi-nine-classics": { citation: "《三命通會・卷十一・喜忌篇》", passageId: "SMTH-02", kind: "sanming" },
  "qimen-chaibu": { citation: "《遁甲演義》時家拆補定局", kind: "plain" },
  "nasa-astronomy-natal": { citation: "西洋回歸黃道太陽位置（出生天文時刻）", kind: "plain" },
  "vedic-nakshatra-27": { citation: "印度吠陀 Lahiri 恆星月宿", kind: "plain" },
};

export function composeProvenanceCitations(
  provenance: Array<{ lexiconId: string; sourceTitle: string; rationale: string }> | undefined,
): ProvenanceCitationView[] {
  if (!provenance?.length) return [];
  return provenance.map((row) => {
    const mapped = PROVENANCE_BOOK[row.lexiconId];
    const citationLabelText = citationLabel(mapped?.citation || row.sourceTitle);
    let passage: ReadableClassicalCitation | undefined;
    if (mapped?.kind === "sanming" && mapped.passageId) {
      passage = fromSanmingPassage(findSanmingPassage(mapped.passageId));
    }
    return {
      citationLabel: citationLabelText,
      rationale: sanitizeJoinPunctuation(row.rationale),
      passage,
    };
  });
}

/** 流年窗口後綴池：同一季標籤依盤指紋輪替，避免 40 盤重複同一句收尾。 */
export const KLINE_WINDOW_SUFFIXES: readonly string[] = [
  "即可提早把節奏排進行事曆。",
  "適合先整理作品與條件再出手。",
  "宜先核對現金流與交付節奏。",
  "可以先圈出一個可驗證的小步驟。",
  "不妨先把關鍵對話排進日程。",
  "利於提前備妥作品集與報價依據。",
  "正好用來盤點手上的合作名單。",
  "適合把下一季的主線先寫清楚。",
  "可以先完成一輪小規模試做。",
  "宜把休息與推進的比例先訂好。",
  "不妨先對齊家人或夥伴的時間表。",
  "適合把風險邊界寫成三條備忘。",
  "可以先清掉積壓的行政與帳務。",
  "宜提前確認場地、檔期與對口窗口。",
  "正好把學習清單收成可執行的週計畫。",
  "適合先把代表作打磨到可公開的程度。",
];

export interface ThreePartProse {
  canon: string;
  bridge: string;
  action: string;
  text: string;
}

/** 原典一句 → 白話橋接 → 行動建議；三段各自依指紋挑選，重跑一致。 */
export function composeThreePartProse(params: {
  fingerprint: string;
  salt: string;
  canonPool: readonly string[];
  bridgePool: readonly string[];
  actionPool: readonly string[];
}): ThreePartProse {
  const canon = pickByFingerprint(params.fingerprint, `${params.salt}|canon`, params.canonPool);
  const bridge = pickByFingerprint(params.fingerprint, `${params.salt}|bridge`, params.bridgePool);
  const action = pickByFingerprint(params.fingerprint, `${params.salt}|action`, params.actionPool);
  const text = sanitizeJoinPunctuation(
    `${stripTrailingStop(canon)}。${stripTrailingStop(bridge)}。${stripTrailingStop(action)}。`,
  );
  return { canon, bridge, action, text };
}

export function joinHighlightWithWindow(highlight: string, windowLabel: string, fingerprint = ""): string {
  const suffix = pickByFingerprint(
    fingerprint || `${highlight}|${windowLabel}`,
    "kline-window-suffix",
    KLINE_WINDOW_SUFFIXES,
  );
  return joinZhClause(stripTrailingStop(highlight), `${windowLabel}${suffix}`, "。");
}

export function composeQimenStrategyProse(params: {
  fingerprint: string;
  header: string;
  isAuspiciousDoor: boolean;
  zhiShiDoor: string;
  relationLabel: string;
}): string {
  const tone = params.isAuspiciousDoor ? "open" : "steady";
  const composed = composeThreePartProse({
    fingerprint: params.fingerprint,
    salt: `qimen-strategy-${tone}`,
    canonPool: params.isAuspiciousDoor
      ? [
          `《遁甲演義》論三吉門當令，利於把已成形的計畫推上檯面。`,
          `時家奇門以值使【${params.zhiShiDoor}】定行動門戶，門開則宜主動對齊人事。`,
          `古法看門戶先於看熱鬧，【${params.zhiShiDoor}】當值時重在把條件一次談攏。`,
          `奇門以門、星、神合參，此刻門戶偏開，適合把準備好的方案送出去。`,
        ]
      : [
          `《遁甲演義》提醒門戶偏守時，先固基本盤再談擴張。`,
          `值使【${params.zhiShiDoor}】偏向競逐或收斂，宜把力氣用在可掌控的交付。`,
          `古法遇守門多主先察後動，把風險邊界寫清楚再出門。`,
          `奇門合參主客「${params.relationLabel}」，此刻宜深耕系統而非四面開花。`,
        ],
    bridgePool: [
      `白話來說，這張盤的主客關係落在「${params.relationLabel}」，先看誰能調度資源。`,
      `換成生活語言：先確認自己站在哪一側，再決定今天要推進還是先觀察。`,
      `盤面把舞台與阻力拆開了，你只要對準最省力的那一門即可。`,
      `先承認節奏有快慢，再把力氣放在值使所指向的那一件事。`,
      `這局不必一次做完所有布局，先選對切入的門戶即可。`,
      `把術語收成一句：門戶決定出手方式，主客決定誰先讓步。`,
    ],
    actionPool: params.isAuspiciousDoor
      ? [
          "今天可主動發出一則具體邀約或提案，並把回覆期限寫清楚。",
          "把合作條件整理成三點清單，趁門戶仍開時完成第一次對齊。",
          "優先曝光一件已完成的代表作，其餘支線維持穩定輸出即可。",
          "選一個可逆的小步驟先落地，用真實回饋校正下一步。",
          "把會議或談判排在精神較穩的時段，並預留十分鐘收斂結論。",
          "先完成對外的一次清楚表態，再回頭整理內部流程。",
        ]
      : [
          "今天先守住既有交付與現金流，非必要的擴張往後挪一格。",
          "把高波動決策延到資料更齊的時段，先做覆盤與條款核對。",
          "減少同時進行的戰線，只留一條主線並寫下停損條件。",
          "遇到催促時先回覆收到，給自己一段冷靜期再拍板。",
          "把力氣用在補齊缺口與修復流程，比另開新局更省力。",
          "今晚只完成一件可勾選的小事，讓節奏重新回到手上。",
        ],
  });
  return sanitizeJoinPunctuation(`${stripTrailingStop(params.header)}。${composed.text}`);
}

export function composeQimenBoardProse(params: {
  seed: string;
  jieQi: string;
  yuanName: string;
  dunType: string;
  juNumber: number;
  timeGZ: string;
  boardFormation: string;
  zhiFuStar: string;
  zhiShiDoor: string;
  zhiShiDir: string;
  relationLabel: string;
  bestDir: string;
  bestDoor: string;
  bestDeity: string;
}): string {
  const formTag = params.boardFormation !== "常規活局" ? `・${params.boardFormation}` : "";
  return composeThreePartProse({
    fingerprint: params.seed,
    salt: "qimen-board",
    canonPool: [
      `【${params.jieQi}${params.yuanName}・${params.dunType}${params.juNumber}局・${params.timeGZ}時${formTag}】值符${params.zhiFuStar}、值使${params.zhiShiDoor}落${params.zhiShiDir}。`,
      `時家轉盤定局為${params.dunType}${params.juNumber}局，節氣在${params.jieQi}${params.yuanName}，值符由${params.zhiFuStar}領盤。`,
      `《遁甲演義》時家拆補：本局${params.dunType}${params.juNumber}，值使${params.zhiShiDoor}坐鎮${params.zhiShiDir}。`,
      `${params.timeGZ}時起局，局數${params.dunType}${params.juNumber}${formTag}，先看值符${params.zhiFuStar}與值使${params.zhiShiDoor}。`,
    ],
    bridgePool: [
      `主客呈「${params.relationLabel}」，最省力的切入在【${params.bestDir}・${params.bestDoor}＋${params.bestDeity}】。`,
      `換成白話：先看主客「${params.relationLabel}」，再借【${params.bestDir}（${params.bestDoor}・${params.bestDeity}）】出手。`,
      `盤面把方位收斂到【${params.bestDir}】，門神組合是${params.bestDoor}配${params.bestDeity}。`,
      `先承認主客「${params.relationLabel}」，再把行動對準【${params.bestDir}】這一側。`,
      `這局不必八方同時推進，優先經營【${params.bestDir}・${params.bestDoor}】即可。`,
      `讀盤時先記主客，再記最優方位【${params.bestDir}】與當值之神${params.bestDeity}。`,
    ],
    actionPool: [
      `今天若要推進，先朝【${params.bestDir}】完成一件可驗證的小事。`,
      `把會議或拜訪盡量排向【${params.bestDir}】，並帶著${params.bestDoor}的節奏說話。`,
      `先在【${params.bestDir}】完成一次對齊，其餘方位只做觀察。`,
      `行動前核對主客期待，再借${params.bestDeity}所主的人和條件切入。`,
      `用${params.bestDoor}的方式處理眼前這件事，避免同時改三個方向。`,
      `把今日最重要的一步放在【${params.bestDir}】，做完再決定要不要加碼。`,
    ],
  }).text;
}

export function composeTarotNatalAdvice(params: {
  fingerprint: string;
  xiYong: readonly string[];
  suitHint: string;
  soulName: string;
  yearName: string;
}): string {
  const xi = params.xiYong.join("、") || "中和";
  return composeThreePartProse({
    fingerprint: params.fingerprint,
    salt: "tarot-natal",
    canonPool: [
      `本命靈魂牌落在【${params.soulName}】，流年牌則是【${params.yearName}】。`,
      `瑪麗・格里爾本命法：靈魂牌【${params.soulName}】對上流年牌【${params.yearName}】。`,
      `塔羅本命先看靈魂牌【${params.soulName}】，再看今年主題牌【${params.yearName}】。`,
      `牌面上，你的長線底色由【${params.soulName}】定調，今年功課落在【${params.yearName}】。`,
    ],
    bridgePool: [
      `八字喜用偏【${xi}】，對上「${params.suitHint}」正位時，通常代表選項與你的節奏較同頻。`,
      `白話來說，喜用【${xi}】的人抽到「${params.suitHint}」正位，比較容易感到使力方向一致。`,
      `把五行與牌組對上：喜用【${xi}】遇上「${params.suitHint}」，可當作順手的參考，不是唯一答案。`,
      `喜用【${xi}】提醒你留意「${params.suitHint}」正位帶來的生活切面，仍要以當下問題為準。`,
      `先看喜用【${xi}】，再看「${params.suitHint}」是否出現，用來核對而不是用來恐嚇。`,
      `當「${params.suitHint}」以正位出現，且與喜用【${xi}】同向，決策成本通常比較低。`,
    ],
    actionPool: [
      "若牌面與喜用同向，先做一個可撤回的小決定，再觀察三天回饋。",
      "把今日一個具體選擇寫下來，對照靈魂牌的課題後再行動。",
      "遇到猶豫時，先完成一件與流年牌主題相關的小事。",
      "用四十八小時驗證一個假設，不必一次改寫整年計畫。",
      "把牌面提醒收成一句生活動作：先回覆、先整理、或先休息，擇一執行。",
      "今晚只推進與今年主題牌相符的那一步，其餘先放下。",
    ],
  }).text;
}

export function composeCompatLensNarrative(params: {
  fingerprint: string;
  lens: "all" | "romance" | "business";
  factLine: string;
  detail: string;
}): string {
  const lensSalt = `compat-${params.lens}`;
  const canonPool =
    params.lens === "romance"
      ? [
          "合盤先看日主互動與夫妻宮節奏，再看雙方月亮如何安放情緒。",
          "親密關係的古典讀法，是把日主角色與地支合沖分開陳述。",
          "感情合盤重在節奏是否接得住，而不是追求完全相同。",
          "先核對雙方表達在乎的方式，再談長期相處的公約。",
        ]
      : params.lens === "business"
        ? [
            "事業合盤先看雙方擅長的位置，再看財帛與官祿能否互補。",
            "合夥讀法重在分工與拍板權，而不是只看分數高低。",
            "古典合參把開拓與守成分開，避免兩人搶同一支麥克風。",
            "商業合作先寫清權責，再談情誼能走多遠。",
          ]
        : [
            "全維度合盤先看日主組合的化學反應，再補紫微與比較盤。",
            "合盤總評把感情、事業與財務拆開，避免一句話蓋過差異。",
            "兩人盤面要合看長處與盲點，分數只是節奏的摘要。",
            "先承認彼此步調，再決定這段關係適合深耕的領域。",
          ];
  return composeThreePartProse({
    fingerprint: params.fingerprint,
    salt: lensSalt,
    canonPool,
    bridgePool: [
      `${params.factLine}${params.detail}`,
      `換成生活語言：${params.factLine}${params.detail}`,
      `把盤面事實攤開：${params.factLine}${params.detail}`,
      `先記住這組配置的現場：${params.factLine}${params.detail}`,
      `若只看互動現場：${params.factLine}${params.detail}`,
      `兩人實際相處時，比較接近這樣的畫面：${params.factLine}${params.detail}`,
    ],
    actionPool: [
      "本週安排一次只談分工與界線的短對話，把期待寫成三條。",
      "先選一件共同小事合作完成，用結果校正彼此的節奏。",
      "遇到摩擦時先暫停五分鐘，再各自說出需要被聽見的那一句。",
      "把金錢、時間與情緒降溫的規則提前講好，減少猜心。",
      "各自保留一段不被打擾的時間，再回來對齊共同目標。",
      "下一次做決定前，先交換彼此的底線與可退讓的範圍。",
    ],
  }).text;
}

export function composeZiweiPalaceThreePart(params: {
  fingerprint: string;
  palaceName: string;
  palacePrinciple: string;
  plainBridge: string;
  actionCue: string;
}): ThreePartProse {
  return composeThreePartProse({
    fingerprint: params.fingerprint,
    salt: `ziwei-${params.palaceName}`,
    canonPool: [
      params.palacePrinciple,
      `${params.palaceName}所主之事，宜合三方四正一起看。`,
      `讀${params.palaceName}，先回到宮職本身，再看星曜如何落地。`,
      `${params.palacePrinciple.replace(/。$/, "")}，仍須對照對宮與三合。`,
    ],
    bridgePool: [
      params.plainBridge,
      `換成白話：${stripTrailingStop(params.plainBridge)}。`,
      `生活裡比較接近這樣的畫面：${stripTrailingStop(params.plainBridge)}。`,
      `先抓住這一宮的現場：${stripTrailingStop(params.plainBridge)}。`,
    ],
    actionPool: [
      params.actionCue,
      `可執行的一步：${stripTrailingStop(params.actionCue)}。`,
      `本週先做這件事：${stripTrailingStop(params.actionCue)}。`,
      `把提醒收成動作：${stripTrailingStop(params.actionCue)}。`,
    ],
  });
}
