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

export function joinHighlightWithWindow(highlight: string, windowLabel: string): string {
  return joinZhClause(stripTrailingStop(highlight), `${windowLabel}即可提早卡位。`, "。");
}
