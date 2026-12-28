/**
 * 古典散文組裝層：把既有 108 詞庫原典轉成消費者可讀的白話段落。
 * 只回傳字串／DTO，不新增詞庫檔。挑選一律走 fnv1a32 指紋，禁止 Math.random。
 */

import {
  BIFA_FU_CORE_DB,
  BIFA_FU_HUNDRED_DB,
  DALIUREN_CANON_RULES_DB,
  type DaLiuRenClassicalPassage,
} from "../data/daliurenCanonDB";
import { SANMING_CORE_PASSAGES_DB, type SanmingCorePassage } from "../data/sanmingRishi120DB";
import { matchTaiweiGusuiDeepCanons } from "../data/ziweiTaiweiGusuiCanonDB";
import { fnv1a32, pickByFingerprint } from "../utils/mathCore";
import { joinZhClause, sanitizeJoinPunctuation, stripTrailingStop } from "../utils/dedupeNarrative";

/** 事實槽可為單一字串；句式槽為候選池。挑選一律走 fnv1a32，禁止 Math.random。 */
export type DeterministicGrammar = Record<string, string | readonly string[]>;

const GRAMMAR_MAX_DEPTH = 12;

function grammarPool(value: string | readonly string[] | undefined): readonly string[] {
  if (value == null) return [];
  return typeof value === "string" ? [value] : value;
}

/**
 * 零依賴確定性槽語法展開器（Tracery／Rant 風格）。
 * - `#slot#`：句式槽，以 `fnv1a32(seedKey|slot|n|depth)` 挑選後遞迴展開。
 * - `{fact}`：盤面事實槽，只在句式展開完成後代入一次；事實值視為字面，不再掃描 `#slot#`。
 */
export function expandDeterministicGrammar(
  template: string,
  grammar: DeterministicGrammar,
  seedKey: string,
): string {
  const counters = new Map<string, number>();

  const expandSlots = (text: string, depth: number): string => {
    if (depth > GRAMMAR_MAX_DEPTH) return text;
    return text.replace(/#([A-Za-z][A-Za-z0-9_]*)#/g, (raw, key: string) => {
      const pool = grammarPool(grammar[key]);
      if (!pool.length) return raw;
      const occurrence = counters.get(key) ?? 0;
      counters.set(key, occurrence + 1);
      const idx = fnv1a32(`${seedKey}|${key}|${occurrence}|${depth}`) % pool.length;
      return expandSlots(String(pool[idx]), depth + 1);
    });
  };

  const withFacts = expandSlots(template, 0).replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (raw, key: string) => {
    const pool = grammarPool(grammar[key]);
    return pool.length ? String(pool[0]) : raw;
  });
  return sanitizeJoinPunctuation(withFacts);
}

/** 把同一段日主套話依章節／領域槽改寫，避免同一張盤跨段重複原句。 */
export function composeDayMasterSectionLead(params: {
  fingerprint: string;
  section: string;
  stemLabel: string;
  lead: string;
}): string {
  const lead = stripTrailingStop(params.lead);
  return expandDeterministicGrammar("#frame#", {
    lead,
    stem: params.stemLabel,
    section: params.section,
    frame: [
      `{lead}。`,
      `{section}這一層先看{stem}：{lead}。`,
      `落到{section}，{stem}比較容易出現的現場是：{lead}。`,
      `{stem}在{section}的提醒可以收成一句：{lead}。`,
      `若只核對{section}，{lead}。`,
      `{section}不必重講性格全貌，先記住{stem}這條：{lead}。`,
      `把{stem}放回{section}來看，{lead}。`,
      `{section}的執行重點跟著{stem}走：{lead}。`,
    ],
  }, `${params.fingerprint}|dm-${params.section}`);
}

/** 把跨盤重複的編輯句嵌進盤面事實，讓同一日主／格局不再共用同一句。 */
export function composeChartFactSentence(params: {
  fingerprint: string;
  salt: string;
  fact: string;
  core: string;
}): string {
  return composeFramedClauses({
    fingerprint: params.fingerprint,
    salt: params.salt,
    fact: params.fact,
    text: params.core,
  });
}

/** 逐句嵌入事實槽，避免一段套話在句號切開後仍留下完全相同的後半句。 */
export function composeFramedClauses(params: {
  fingerprint: string;
  salt: string;
  fact: string;
  text: string;
}): string {
  const clauses = String(params.text || "")
    .split(/[。！？]/)
    .map((part) => stripTrailingStop(part.trim()))
    .filter((part) => part.length > 0);
  if (!clauses.length) return "";
  return clauses
    .map((clause, index) =>
      expandDeterministicGrammar(
        "#frame#",
        {
          fact: params.fact,
          clause,
          frame: [
            "{clause}。",
            "{fact}：{clause}。",
            "對照{fact}，{clause}。",
            "就{fact}來看，{clause}。",
            "{clause}，對照{fact}會更具體。",
            "把{fact}放回現場：{clause}。",
            "{fact}的可核對重點是：{clause}。",
            "先記住{fact}，再看這句：{clause}。",
          ],
        },
        `${params.fingerprint}|${params.salt}|${index}`,
      ),
    )
    .join("");
}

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
  const dayLabel = `${oracle.dayStem || ""}${oracle.dayBranch || ""}` || "本日";
  const hourLabel = oracle.hourBranch || "占時";
  const monthGeneral = oracle.monthlyGeneralBranch || "月將";
  const question = oracle.question?.trim() || "所問之事";
  const meaning = stripTrailingStop(
    composeFramedClauses({
      fingerprint,
      salt: "dlr-meaning",
      fact: `${dayLabel}・${hourLabel}・${methodName}・${question}`,
      text: oracle.method.modernMeaning,
    }),
  );

  const verdictSummary = expandDeterministicGrammar("#origin#", {
    method: methodName,
    t1: `${t1.branch}・${t1.general.name}`,
    t2: `${t2.branch}・${t2.general.name}`,
    t3: `${t3.branch}・${t3.general.name}`,
    t1b: t1.branch,
    t2b: t2.branch,
    t3b: t3.branch,
    g1: t1.general.name,
    g2: t2.general.name,
    g3: t3.general.name,
    d1: t1.general.domain,
    d3: t3.general.domain,
    day: dayLabel,
    hour: hourLabel,
    yuejiang: monthGeneral,
    question,
    meaning,
    origin: [
      "#lead##path##meaningFrame#",
    ],
    lead: [
      "本課落【{method}】。",
      "這一課取【{method}】。",
      "先看課體【{method}】。",
      "【{method}】把三傳排出先後。",
      "月將加時之後，九宗門落到【{method}】。",
      "讀{day}日、{hour}的這一占，課體屬【{method}】。",
      "就「{question}」起課，先核【{method}】。",
      "月將{yuejiang}加{hour}，本課停在【{method}】。",
      "四課既定，發用走【{method}】。",
      "所問「{question}」先對上【{method}】。",
      "{hour}占得【{method}】，三傳依序展開。",
      "把{day}日的現場收進【{method}】。",
      "九宗門檢查後，留下【{method}】。",
      "這次起課的門戶是【{method}】。",
      "先承認課體是【{method}】，再讀三傳。",
      "{day}日{hour}，月將{yuejiang}，課名寫作【{method}】。",
      "從{day}日干支起四課，定格於【{method}】。",
      "這局以{yuejiang}為月將、落入【{method}】之勢。",
      "針對「{question}」排出課盤，焦點在【{method}】。",
      "三傳自【{method}】展開，節奏先後一目了然。",
      "核完干支課象，本占歸屬【{method}】。",
      "由{hour}起手推演，終得【{method}】定局。",
      "此占取象【{method}】，順著三傳讀便知脈絡。",
      "排定{day}日四課，這回的主軸是【{method}】。",
    ],
    path: [
      "由初傳「{t1}」發動，經中傳「{t2}」轉化，最終收束於末傳「{t3}」。",
      "事情從「{t1}」起念，中段走到「{t2}」，結局落在「{t3}」。",
      "發用之神是「{g1}」乘「{t1b}」，過程由「{g2}」接手，收官看「{g3}」。",
      "三傳排成「{t1b}→{t2b}→{t3b}」。起步氣氛在「{g1}」，轉折在「{g2}」，結果看「{g3}」。",
      "初傳「{t1b}」帶出「{d1}」，末傳「{t3b}」則指向「{d3}」。",
      "這課走的是「{g1}、{g2}、{g3}」這條線。",
      "初傳「{t1}」先露面，中傳「{t2}」改寫節奏，末傳「{t3}」負責收束。",
      "先記發用「{g1}」，再記中段「{g2}」，最後看「{g3}」如何落地。",
      "「{t1b}」開場，「{t2b}」轉手，「{t3b}」交代結局。",
      "人事線從「{d1}」走到「{d3}」，中間經過「{g2}」。",
      "發用乘「{t1}」，過程見「{t2}」，歸結看「{t3}」。",
      "把三傳讀成時間序：先「{g1}」，再「{g2}」，後「{g3}」。",
    ],
    meaningFrame: [
      "{meaning}。",
      "換成生活語言：{meaning}。",
      "這一課的現場比較接近：{meaning}。",
      "若只記一個提醒：{meaning}。",
      "把課意收成日常判斷：{meaning}。",
      "【{method}】落到人事上，重點是{meaning}。",
      "先把術語放下：{meaning}。",
      "讀完三傳再回頭看：{meaning}。",
      "對「{question}」來說，{meaning}。",
      "{day}日這張課提醒：{meaning}。",
      "行動前先核對：{meaning}。",
      "收束句可以寫成：{meaning}。",
    ],
  }, `${fingerprint}|dlr-verdict`);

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
    verdictSummary: sanitizeJoinPunctuation(verdictSummary),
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
  const seed = fingerprint || `${highlight}|${windowLabel}`;
  const suffix = pickByFingerprint(seed, "kline-window-suffix", KLINE_WINDOW_SUFFIXES);
  const windowLine = expandDeterministicGrammar("#window#", {
    label: windowLabel,
    suffix: stripTrailingStop(suffix),
    window: [
      "{label}{suffix}。",
      "把窗口記在{label}：{suffix}。",
      "{label}可以這樣用：{suffix}。",
      "若只抓一個時間點，{label}{suffix}。",
      "{label}先做這件事：{suffix}。",
      "節奏上，{label}{suffix}。",
    ],
  }, `${seed}|kline-window-frame`);
  return joinZhClause(stripTrailingStop(highlight), windowLine, "。");
}

export function composeQimenStrategyProse(params: {
  fingerprint: string;
  header: string;
  isAuspiciousDoor: boolean;
  zhiShiDoor: string;
  relationLabel: string;
  zhiFuStar?: string;
  bestDir?: string;
  bestDoor?: string;
  bestDeity?: string;
}): string {
  const tone = params.isAuspiciousDoor ? "open" : "steady";
  const star = params.zhiFuStar || "值符";
  const dir = params.bestDir || "值使方位";
  const door = params.bestDoor || params.zhiShiDoor;
  const deity = params.bestDeity || "當值之神";
  const composed = expandDeterministicGrammar("#canon#。#bridge#。#action#。", {
    door: params.zhiShiDoor,
    star,
    dir,
    bestDoor: door,
    deity,
    relation: params.relationLabel,
    canon: params.isAuspiciousDoor
      ? [
          "《遁甲演義》論三吉門當令，利於把已成形的計畫推上檯面。值使【{door}】、值符【{star}】此刻偏開。",
          "時家奇門以值使【{door}】定行動門戶，門開則宜主動對齊人事。值符【{star}】落在可調度的一側。",
          "古法看門戶先於看熱鬧，【{door}】當值時重在把條件一次談攏。方位先記【{dir}】。",
          "奇門以門、星、神合參，此刻【{bestDoor}】配【{deity}】偏開，適合把準備好的方案送出去。",
          "值符【{star}】領盤、值使【{door}】開路，【{dir}】適合先完成一次對齊。",
          "門戶【{door}】與星【{star}】同向時，先把方案送到【{dir}】再聽回饋。",
        ]
      : [
          "《遁甲演義》提醒門戶偏守時，先固基本盤再談擴張。值使【{door}】此刻宜收斂。",
          "值使【{door}】偏向競逐或收斂，宜把力氣用在可掌控的交付。值符仍是【{star}】。",
          "古法遇守門多主先察後動，把風險邊界寫清楚再出門。【{dir}】只作觀察座標。",
          "奇門合參主客「{relation}」，此刻宜深耕系統而非四面開花。【{star}】提醒先穩盤。",
          "【{door}】未大開時，先核對【{deity}】所主的人和條件，再決定要不要加碼。",
          "值符【{star}】與值使【{door}】要求先守後攻，【{dir}】不宜一次押上全部力氣。",
        ],
    bridge: [
      "白話來說，這張盤的主客關係落在「{relation}」，先看誰能調度資源。最省力的切入在【{dir}・{bestDoor}＋{deity}】。",
      "換成生活語言：先確認自己站在哪一側，再決定今天要推進還是先觀察。星是【{star}】，門是【{door}】。",
      "盤面把舞台與阻力拆開了，你只要對準【{dir}】那一門即可。",
      "先承認節奏有快慢，再把力氣放在值使【{door}】所指向的那一件事。",
      "這局不必一次做完所有布局，先選對【{bestDoor}】與【{deity}】的組合。",
      "把術語收成一句：門戶【{door}】決定出手方式，主客「{relation}」決定誰先讓步。",
      "讀盤時先記主客「{relation}」，再記【{dir}】與當值之神【{deity}】。",
      "【{star}】給節奏，【{door}】給門戶，【{dir}】給今天可以落地的方位。",
    ],
    action: params.isAuspiciousDoor
      ? [
          "今天可主動發出一則具體邀約或提案，並把回覆期限寫清楚。方位優先【{dir}】。",
          "把合作條件整理成三點清單，趁【{door}】仍開時完成第一次對齊。",
          "優先曝光一件已完成的代表作，其餘支線維持穩定輸出即可。可借【{deity}】的人和條件。",
          "選一個可逆的小步驟先在【{dir}】落地，用真實回饋校正下一步。",
          "把會議或談判排在精神較穩的時段，並預留十分鐘收斂結論。說話節奏跟著【{bestDoor}】。",
          "先完成對外的一次清楚表態，再回頭整理內部流程。值符【{star}】只作節奏參考。",
          "用【{bestDoor}】的方式處理眼前這件事，避免同時改三個方向。",
          "把今日最重要的一步放在【{dir}】，做完再決定要不要加碼。",
        ]
      : [
          "今天先守住既有交付與現金流，非必要的擴張往後挪一格。【{dir}】只做觀察。",
          "把高波動決策延到資料更齊的時段，先做覆盤與條款核對。值使仍是【{door}】。",
          "減少同時進行的戰線，只留一條主線並寫下停損條件。",
          "遇到催促時先回覆收到，給自己一段冷靜期再拍板。主客「{relation}」先核對期待。",
          "把力氣用在補齊缺口與修復流程，比另開新局更省力。【{star}】提醒先穩盤。",
          "今晚只完成一件可勾選的小事，讓節奏重新回到手上。",
          "先在可掌控的交付上用【{bestDoor}】的方式收口，其餘方位維持觀察。",
          "重大表態延後一格，先把【{deity}】所主的人和條件問清楚。",
        ],
  }, `${params.fingerprint}|qimen-strategy-${tone}|${dir}|${door}|${star}|${deity}`);
  return sanitizeJoinPunctuation(`${stripTrailingStop(params.header)}。${composed}`);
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
  return expandDeterministicGrammar("#canon#。#bridge#。#action#。", {
    jieQi: params.jieQi,
    yuan: params.yuanName,
    dun: params.dunType,
    ju: String(params.juNumber),
    timeGZ: params.timeGZ,
    formTag,
    star: params.zhiFuStar,
    door: params.zhiShiDoor,
    zhiShiDir: params.zhiShiDir,
    relation: params.relationLabel,
    bestDir: params.bestDir,
    bestDoor: params.bestDoor,
    bestDeity: params.bestDeity,
    canon: [
      "【{jieQi}{yuan}・{dun}{ju}局・{timeGZ}時{formTag}】值符{star}、值使{door}落{zhiShiDir}。",
      "時家轉盤定局為{dun}{ju}局，節氣在{jieQi}{yuan}，值符由{star}領盤。",
      "《遁甲演義》時家拆補：本局{dun}{ju}，值使{door}坐鎮{zhiShiDir}。",
      "{timeGZ}時起局，局數{dun}{ju}{formTag}，先看值符{star}與值使{door}。",
      "{jieQi}{yuan}起{dun}{ju}局，值符{star}與值使{door}先後定位。",
      "本盤以{timeGZ}時為用，{dun}{ju}局把值使{door}送到{zhiShiDir}。",
      "先記節氣{jieQi}，再記值符{star}如何領{dun}{ju}局。",
      "值使{door}落{zhiShiDir}，值符{star}同時標出本局節奏。",
    ],
    bridge: [
      "主客呈「{relation}」，最省力的切入在【{bestDir}・{bestDoor}＋{bestDeity}】。",
      "換成白話：先看主客「{relation}」，再借【{bestDir}（{bestDoor}・{bestDeity}）】出手。",
      "盤面把方位收斂到【{bestDir}】，門神組合是{bestDoor}配{bestDeity}，值符仍看{star}。",
      "先承認主客「{relation}」，再把行動對準【{bestDir}】這一側。",
      "這局不必八方同時推進，優先經營【{bestDir}・{bestDoor}】即可。",
      "讀盤時先記主客「{relation}」，再記最優方位【{bestDir}】與當值之神{bestDeity}。",
      "【{bestDir}】的{bestDoor}配{bestDeity}，比同時改其他方位更省力。",
      "值使{door}給門戶，最優組合則是【{bestDir}・{bestDoor}・{bestDeity}】。",
    ],
    action: [
      "今天若要推進，先朝【{bestDir}】完成一件可驗證的小事。",
      "把會議或拜訪盡量排向【{bestDir}】，並帶著{bestDoor}的節奏說話。",
      "先在【{bestDir}】完成一次對齊，其餘方位只做觀察。",
      "行動前核對主客「{relation}」，再借{bestDeity}所主的人和條件切入。",
      "用{bestDoor}的方式處理眼前這件事，避免同時改三個方向。",
      "把今日最重要的一步放在【{bestDir}】，做完再決定要不要加碼。",
      "先借【{bestDir}・{bestDeity}】完成一次可撤回的小步驟。",
      "今日只經營【{bestDoor}】這一門，方位對準【{bestDir}】。",
    ],
  }, `${params.seed}|qimen-board|${params.bestDir}|${params.bestDoor}|${params.bestDeity}|${params.zhiFuStar}`);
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

export interface CompatLensProseParts {
  canon: string;
  bridge: string;
  action: string;
  fullText: string;
}

export function composeCompatLensProseParts(params: {
  fingerprint: string;
  lens: "all" | "romance" | "business";
  pairLabel?: string;
  factLine: string;
  detail: string;
}): CompatLensProseParts {
  const lensSalt = `compat-${params.lens}`;
  const pairLabel = (params.pairLabel || "這組雙人配置").trim();
  const lensLabel =
    params.lens === "romance" ? "伴侶視角" : params.lens === "business" ? "事業合夥視角" : "全維度視角";

  const canonPool =
    params.lens === "romance"
      ? [
          `合盤看感情，先對照「${pairLabel}」的日主節奏與夫妻宮默契，再看雙方月亮如何安放情緒。`,
          `親密關係的古典讀法，會把「${pairLabel}」的日主角色與地支合沖分開檢視，才能看清甜度與磨合點。`,
          `感情合盤重視彼此步調能否接得住；檢視「${pairLabel}」時，先看兩人的安全感需求，再談長期公約。`,
          `讀「${pairLabel}」的感情互動，先把表達在乎的方式攤開來看，比單看分數更能對準真實相處。`,
          `從「${pairLabel}」切入親密關係，重點在觀察兩個人放鬆時的節奏、以及壓力來臨時的安撫訊號。`,
          `兩人能否越處越安心，關鍵常藏在「${pairLabel}」的日常小節裡：一個給得出，另一個剛好接得住。`,
        ]
      : params.lens === "business"
        ? [
            `事業合盤看「${pairLabel}」，先核對雙方擅長的位置，再看財帛與官祿能量能否互補。`,
            `合夥讀法重在分工與拍板權，對照「${pairLabel}」的底層性格，就能看清誰適合開拓、誰適合守成。`,
            `古典合參談合作，講究「各司其職、互不踩線」，從「${pairLabel}」就能看出兩人最省力的協作架構。`,
            `檢視「${pairLabel}」的商業默契，先把決策權責與現金流守門人訂清楚，情誼與業績才能同步長大。`,
            `商業拍檔最怕搶同一支麥克風；拆解「${pairLabel}」的強弱象限，自然知道怎麼把資源配到刀口上。`,
            `從「${pairLabel}」讀事業合夥，重點在把天賦互補轉成可驗收的交付流程，讓信任有制度托底。`,
          ]
        : [
            `全維度合盤從「${pairLabel}」出發，結合八字底盤、紫微四化與西洋比較盤，一次看清長處與盲點。`,
            `合盤總評把「${pairLabel}」的感情、事業與長線韌性拆開並陳，避免單一數字蓋過真實相處細節。`,
            `兩人盤面要同時看順流與磨合：讀懂「${pairLabel}」的互動節奏，才知道哪些事能自然默契、哪些事要先說白。`,
            `看「${pairLabel}」的雙人結構，分數只做摘要，真正有價值的是看清彼此在哪些場景能互相放大優勢。`,
            `東西三脈合看「${pairLabel}」，能把內在氣場補益與外在溝通火花分層呈現，幫關係找到最舒服的距離。`,
            `先承認「${pairLabel}」各自的天性步調，再決定要把這段緣分深耕在生活、創作還是事業共創上。`,
          ];

  const bridgeLeadPool = [
    "",
    "回到真實相處現場：",
    "落到日常互動來看：",
    "拆開雙方的盤面事實：",
    "對照兩人的互動慣性：",
    "放回生活場景檢視：",
  ];

  const actionPool =
    params.lens === "romance"
      ? [
          "本週留一段不滑手機的專屬聊天時光，輪流說出一件最近覺得被對方照顧到的小事。",
          "趁心情平靜時先把「吵架冷卻暗號」與安撫方式講好，別等到情緒上頭才靠彼此猜心。",
          "各自保留每週一段不被打擾的獨處充電時段，回血後再相聚反而更能維持親密感。",
          "下一次遇到意見分歧時，先複述一次對方真正擔心的點，再一起找兩人都能接受的折衷方案。",
          "把生活裡最容易起小摩擦的兩件事（作息、花費或家務）寫成簡單共識，減少反覆消耗。",
          "每個月安排一次跳脫日常路線的小約會，用新鮮共同體驗幫關係持續保溫。",
        ]
      : params.lens === "business"
        ? [
            "本週安排一次 30 分鐘的權責對齊會議，把「誰最終拍板、誰做風險把關」寫成一頁清單。",
            "先挑一個 4 週內可驗收的小專案試跑，用實際交付結果校準雙方的溝通與節奏。",
            "約定每月固定看一次現金流與關鍵指標，讓數字替兩人說話，避免用感覺爭論對錯。",
            "重大支出或方向調整前先設定「24 小時冷靜覆核期」，讓開拓派與守成派都能完整表達。",
            "把雙方的核心 KPI 與分潤條件提前白紙黑字化，制度透明反而最能保護長期的合作信任。",
            "若某項任務進度卡關，先拆解是資源缺口還是分工重疊，立刻重新切分單一負責人。",
          ]
        : [
            `以${lensLabel}為基準，本週先挑選一件共同小事合力完成，用真實體感校準彼此的節奏。`,
            "先把這段關係裡「必須守住的底線」與「可以彈性的空間」各寫兩條，減少不必要的猜測。",
            "下一次做重要決定前，採「一方先提方案、另一方補盲點」的雙軌討論，最能發揮互補紅利。",
            "行程或步調對不上時，優先調整時間安排並清楚告知，讓彼此對承諾始終有安全預期。",
            "定期做一次輕鬆的月度覆盤：先肯定彼此做得好的地方，再只針對一個待改進細節微調。",
            "保留七成共同目標與三成各自獨立天地，讓兩個人都在這段關係裡越走越舒展。",
          ];

  const canon = pickByFingerprint(params.fingerprint, `${lensSalt}|canon`, canonPool);
  const bridgeLead = pickByFingerprint(params.fingerprint, `${lensSalt}|bridgeLead`, bridgeLeadPool);
  const cleanFact = stripTrailingStop(params.factLine);
  const cleanDetail = stripTrailingStop(params.detail);
  const mergedFact = cleanDetail ? `${cleanFact}。${cleanDetail}` : cleanFact;
  const bridge = `${bridgeLead}${mergedFact}。`;
  const action = pickByFingerprint(params.fingerprint, `${lensSalt}|action`, actionPool);

  return {
    canon,
    bridge,
    action,
    fullText: `${canon}${bridge}${action}`,
  };
}

export function composeCompatLensNarrative(params: {
  fingerprint: string;
  lens: "all" | "romance" | "business";
  pairLabel?: string;
  factLine: string;
  detail: string;
}): string {
  return composeCompatLensProseParts(params).fullText;
}

export function composeZiweiPalaceThreePart(params: {
  fingerprint: string;
  palaceName: string;
  palacePrinciple: string;
  plainBridge: string;
  actionCue: string;
}): ThreePartProse {
  const principle = stripTrailingStop(params.palacePrinciple);
  const bridge = stripTrailingStop(params.plainBridge);
  const action = stripTrailingStop(params.actionCue);
  const text = expandDeterministicGrammar("#canon#。#bridge#。#action#。", {
    palace: params.palaceName,
    principle,
    plain: bridge,
    cue: action,
    canon: [
      "{principle}。",
      "{palace}所主之事，宜合三方四正一起看。",
      "讀{palace}，先回到宮職本身，再核對星曜如何落到日常。",
      "{principle}，仍須對照對宮與三合。",
      "先記{palace}的舞台，再看星曜怎麼把宮職演成選擇。",
      "{palace}這一格要把宮職、星性、鄰宮三層一起核對。",
    ],
    bridge: [
      "{plain}。",
      "換成白話：{plain}。",
      "生活裡比較接近這樣的畫面：{plain}。",
      "先抓住這一宮的現場：{plain}。",
      "{palace}的現場可以這樣讀：{plain}。",
    ],
    action: [
      "{cue}。",
      "可執行的一步：{cue}。",
      "本週先做這件事：{cue}。",
      "把提醒收成動作：{cue}。",
      "{palace}先落地這一步：{cue}。",
    ],
  }, `${params.fingerprint}|ziwei-${params.palaceName}`);
  return { canon: principle, bridge, action, text };
}

/** Lean consumer view: only the current chart's quote, bridge, action, and citation. */
export interface ClassicalProseView {
  canon?: string;
  citation?: string;
  bridge?: string;
  action?: string;
  fallbackText?: string;
}

export function threePartToProseView(
  parts: ThreePartProse,
  citation?: string,
): ClassicalProseView {
  return {
    canon: parts.canon,
    bridge: parts.bridge,
    action: parts.action,
    citation,
    fallbackText: parts.text,
  };
}

export function citationPassageToProseView(passage: {
  classicalQuote?: string;
  originalText?: string;
  citation?: string;
  citationLabel?: string;
  plainInterpretation?: string;
  plainReading?: string;
  action?: string;
}): ClassicalProseView {
  return {
    canon: passage.classicalQuote || passage.originalText,
    citation: passage.citation || passage.citationLabel,
    bridge: passage.plainInterpretation || passage.plainReading,
    action: passage.action,
  };
}

/** Split Qimen 81-pattern strings into citation chip + action callout without changing DB fields. */
export function splitQimen81PatternView(entry: {
  classicalVerse: string;
  modernDecision: string;
  patternName?: string;
}): ClassicalProseView {
  const verse = entry.classicalVerse || "";
  const decision = entry.modernDecision || "";
  const citationMatch = verse.match(/依據：《[^》]+》/);
  const citation = citationMatch ? citationMatch[0].replace(/^依據：/, "") : "《奇門遁甲統宗》";
  const canon = verse
    .replace(/\s*依據：《[^》]+》[^\s]*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const actionSplit = decision.split(/行動提醒：/);
  const bridge = (actionSplit[0] || decision).trim();
  const action = (actionSplit[1] || "").trim() || undefined;
  return {
    canon: canon || verse,
    citation,
    bridge,
    action,
    fallbackText: `${entry.patternName ? `${entry.patternName}。` : ""}${verse} ${decision}`.trim(),
  };
}

const BIFA_KEYWORD_HINTS: Array<{ needle: string; titles: readonly string[] }> = [
  { needle: "貴人", titles: ["簾幕貴人高甲第", "晝夜貴加求兩貴", "貴人蹉跌事參差", "兩貴受剋難干貴"] },
  { needle: "空亡", titles: ["空上逢空事莫追", "進茹空亡宜退步", "腳踏空亡進用宜", "喜懼空亡乃妙機"] },
  { needle: "伏吟", titles: ["任信丁馬須言動", "有始無終難變易"] },
  { needle: "返吟", titles: ["來去俱空豈動移", "所謀多拙逢羅網"] },
  { needle: "反吟", titles: ["來去俱空豈動移", "所謀多拙逢羅網"] },
  { needle: "遙克", titles: ["彼求我事支傳干", "我求彼事干傳支"] },
  { needle: "賊克", titles: ["互生俱生凡事益", "三傳互剋眾人欺"] },
  { needle: "比用", titles: ["上下相合兩心齊", "交車相合交關利"] },
  { needle: "涉害", titles: ["前後逼迫難進退", "賓主不投形在上"] },
  { needle: "昴星", titles: ["虎視逢虎力難施", "兩蛇夾墓凶難免"] },
  { needle: "別責", titles: ["朽木難雕別作為", "避難逃生須棄舊"] },
  { needle: "八專", titles: ["干支皆敗勢傾頹", "人宅皆死各衰羸"] },
  { needle: "青龍", titles: ["龍加生氣吉遲遲", "萬事喜忻三六合"] },
  { needle: "白虎", titles: ["虎乘遁鬼殃非淺", "虎臨干鬼凶速速"] },
  { needle: "朱雀", titles: ["鬼臨三四訟災隨", "害貴訟直作曲斷"] },
  { needle: "六合", titles: ["后合占婚豈用媒", "萬事喜忻三六合"] },
  { needle: "天后", titles: ["后合占婚豈用媒", "胎財生氣妻懷孕"] },
  { needle: "婚姻", titles: ["后合占婚豈用媒", "夫妻蕪淫各有私"] },
  { needle: "感情", titles: ["后合占婚豈用媒", "交車相合交關利"] },
  { needle: "事業", titles: ["前後引從陞遷吉", "催官使者赴官期"] },
  { needle: "財", titles: ["傳財太旺返財虧", "傳財化鬼財休覓"] },
  { needle: "病", titles: ["干乘墓虎無占病", "受虎剋神為病症"] },
];

/**
 * Match 《畢法賦》百法 against the current课式. Always returns 1–3 lean passages.
 * Existing classicalCitation string fields stay untouched.
 */
export function matchBifaFuHundredPassages(params: {
  fingerprint: string;
  methodName: string;
  generalNames: readonly string[];
  question: string;
  dayStem?: string;
  dayBranch?: string;
}): ClassicalProseView[] {
  const haystack = [
    params.methodName,
    params.question,
    params.dayStem || "",
    params.dayBranch || "",
    ...params.generalNames,
  ].join("｜");

  const scored = BIFA_FU_HUNDRED_DB.map((row) => {
    let score = 0;
    if (haystack.includes(row.title.slice(0, 2))) score += 2;
    for (const hint of BIFA_KEYWORD_HINTS) {
      if (haystack.includes(hint.needle) && hint.titles.includes(row.title)) score += 5;
    }
    if (params.generalNames.some((g) => row.classicalQuote.includes(g) || row.title.includes(g))) {
      score += 3;
    }
    return { row, score };
  }).sort((a, b) => b.score - a.score || a.row.ruleId.localeCompare(b.row.ruleId));

  const hits = scored.filter((x) => x.score > 0).slice(0, 3);
  const picked =
    hits.length > 0
      ? hits
      : [
          scored[fnv1a32(`${params.fingerprint}|bifa-a`) % scored.length],
          scored[fnv1a32(`${params.fingerprint}|bifa-b`) % scored.length],
        ].filter((item, idx, arr) => arr.findIndex((x) => x.row.ruleId === item.row.ruleId) === idx);

  return picked.slice(0, 3).map(({ row }) => ({
    canon: row.classicalQuote,
    citation: row.citation,
    bridge: `${row.title}。${row.plainInterpretation}`,
    fallbackText: row.plainInterpretation,
  }));
}

export function buildTaiweiDeepCanonViews(
  mingStars: readonly string[],
  careerStars: readonly string[] = [],
  wealthStars: readonly string[] = [],
): ClassicalProseView[] {
  return matchTaiweiGusuiDeepCanons(mingStars, careerStars, wealthStars).map((row) => ({
    canon: row.classicalQuote,
    citation: row.citation,
    bridge: row.plainInterpretation,
    fallbackText: row.title,
  }));
}
