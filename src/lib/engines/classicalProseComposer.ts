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

/** 把同一段日主套話依章節／領域槽自然過渡，避免系統拼裝感與跨段撞句。 */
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
      `說到{section}，{lead}。`,
      `放進{section}的日常裡看，{lead}。`,
      `對{stem}而言，{lead}。`,
      `落回{section}現場，{lead}。`,
      `在{section}這條線上，{lead}。`,
      `從{stem}的慣性切入，{lead}。`,
      `{section}裡最值得先看見的是：{lead}。`,
    ],
  }, `${params.fingerprint}|dm-${params.section}`);
}

/** 把跨盤重複的編輯句自然嵌入盤面事實，維持閱讀順暢度。 */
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

/** 逐句嵌入事實槽，採用自然編輯語氣而非機械稽核前綴。 */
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
            "以{fact}來看，{clause}。",
            "落回{fact}的日常，{clause}。",
            "對{fact}來說，{clause}。",
            "放在{fact}上觀察，{clause}。",
            "就{fact}的節奏而言，{clause}。",
            "{clause}——這在{fact}身上尤其明顯。",
            "回到{fact}的生活現場：{clause}。",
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
      "推開{day}日的門，裡面寫著【{method}】。",
      "把{yuejiang}放到{hour}位上，對應出【{method}】。",
      "先確認{question}的起課門戶：【{method}】。",
      "依{day}日{hour}排盤，答案落在【{method}】。",
      "這一占的骨架由【{method}】搭起。",
      "順著{hour}的線索往下查，正對【{method}】。",
      "課盤翻開第一頁，標題就是【{method}】。",
      "就{day}日氣象而論，本課取象【{method}】。",
      "把「{question}」放進{hour}盤面，焦點指向【{method}】。",
      "三傳還沒開講前，先認清【{method}】這個總體路況。",
      "月將{yuejiang}入位後，本占落座【{method}】。",
      "這回替「{question}」問出【{method}】之局。",
      "從{day}日四課往外展開，關鍵字是【{method}】。",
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
  "像換季前先把外套送洗，等風涼時就能直接穿出門。",
  "適合把分散在不同帳號裡的零錢與備用金先歸位。",
  "先幫手邊最重要的兩件事排好順序，其餘往後挪一格。",
  "正好趁安靜空檔替合作條款做一次健康檢查。",
  "不妨像整理書桌一樣清掉不再回報的老雜務。",
  "適合先寫好一頁試跑計畫，不必等萬事俱備才起步。",
  "宜提前備好備案與緩衝時間，遇到臨時改期也不慌。",
  "趁這段空窗把常犯的小漏失寫進便利貼提醒自己。",
  "正好挑一件拖了很久的小事一次劃掉，換回輕鬆感。",
  "適合跟信得過的前輩喝杯咖啡，校準一下眼前的方向。",
  "宜先把睡眠與體力補回滿格，下一段衝刺才不會斷電。",
  "先收好幾個真實案例放進口袋，談判時最有底氣。",
  "不妨給自己訂個輕量檢查點，每兩週看一次進度就好。",
  "適合把腦袋裡的靈感存成草稿，挑最順眼的一則開工。",
  "像出發前先檢查油箱跟胎壓，準備到位再踩油門最穩。",
  "宜先把預算上限寫在桌面角落，順手擋掉衝動開銷。",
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
      "趁{label}來臨前，{suffix}。",
      "把鬧鐘先設在{label}，{suffix}。",
      "給{label}一個具體任務：{suffix}。",
      "如果要在行事曆圈重點，{label}{suffix}。",
      "到了{label}這一段，{suffix}。",
      "順手替{label}留條備註：{suffix}。",
      "從{label}的角度看，{suffix}。",
      "把{label}當成中場補給站：{suffix}。",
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
          "綠燈正朝【{dir}】亮起：值使【{door}】與【{deity}】同場，利於把磨好的提案端上桌。",
          "古訣重「乘門而動」，此刻【{bestDoor}】在【{dir}】開出通道，順勢推進比原地觀望划算。",
          "盤面主軸由【{star}】定調、【{door}】放行，【{dir}】適合做一次清楚對外溝通。",
          "此刻像路況順暢的內側車道，【{bestDoor}】配【{deity}】護航，把重點放到【{dir}】就對了。",
          "奇門看氣流往【{dir}】集中，值使【{door}】偏吉，利於主動敲門、遞出具體條件。",
          "值符【{star}】在上方領路、值使【{door}】在前方開門，此刻把【{bestDoor}】用起來最省力。",
        ]
      : [
          "《遁甲演義》提醒門戶偏守時，先固基本盤再談擴張。值使【{door}】此刻宜收斂。",
          "值使【{door}】偏向競逐或收斂，宜把力氣用在可掌控的交付。值符仍是【{star}】。",
          "古法遇守門多主先察後動，把風險邊界寫清楚再出門。【{dir}】只作觀察座標。",
          "奇門合參主客「{relation}」，此刻宜深耕系統而非四面開花。【{star}】提醒先穩盤。",
          "【{door}】未大開時，先核對【{deity}】所主的人和條件，再決定要不要加碼。",
          "值符【{star}】與值使【{door}】要求先守後攻，【{dir}】不宜一次押上全部力氣。",
          "這局像前方遇到減速帶，值使【{door}】提醒踩輕油門，先檢查【{star}】標出的路況再過。",
          "古法講「閉門修器」，此刻【{door}】偏靜，把力氣拿去修好手邊工具，【{dir}】先當備查方位。",
          "門戶未開時急著推只會手痠：值符【{star}】配【{deity}】在提醒你先核對條件與退路。",
          "外頭風速偏高，【{door}】值守期間適合把衣服收好、帳目點清，不必硬往【{dir}】衝。",
          "奇門看主客呈「{relation}」，此刻【{bestDoor}】與【{deity}】都建議先把小漏洞補實。",
          "此刻像起霧的高速公路，開近燈慢行即可；值守【{door}】配【{star}】，穩住基本盤就贏一半。",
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
      "翻譯成日常提醒：別八個方向都敲門，往【{dir}】走、照【{bestDoor}】的步調談最省力。",
      "像搭捷運選對轉乘口一樣，這局只要走進【{bestDoor}】配【{deity}】就能少繞兩站。",
      "主客「{relation}」說明誰掌握節奏，搭配【{star}】看清時機，再借【{dir}】落子即可。",
      "把盤面當成今天的天氣預報：【{door}】告知該帶傘還是戴墨鏡，【{dir}】指出路最好走的那一側。",
      "不必一次搬完所有行李，先拎起【{bestDoor}】這隻隨身袋、記住【{deity}】的提醒就夠了。",
      "用便利貼記下三個關鍵詞就夠：方位【{dir}】、門戶【{bestDoor}】、主客「{relation}」。",
      "這盤把「該衝哪裡」與「誰會幫忙」分得很開：看【{star}】拿節奏，找【{deity}】補條件。",
      "落回現實選擇：把力氣集中在【{dir}・{bestDoor}】這個小窗口，效果遠勝同時改五個地方。",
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
          "出門談事情前先把底線寫在便利貼上，往【{dir}】把【{bestDoor}】的優勢一次講明白。",
          "趁【{door}】打開的空檔，主動把那個醞釀已久的提案寄給【{deity}】所對應的關鍵窗口。",
          "今天適合「先敲門、再精修」——朝【{dir}】丟出一個清爽初版，聽回饋比關門琢磨快十倍。",
          "把對話重點縮成三句話，順著值符【{star}】的節奏在【{dir}】收束出一個明確時間點。",
          "優先聯繫讓你覺得溝通順暢的夥伴，借【{bestDoor}】配【{deity}】先把小成果敲定下來。",
          "不用等到百分百完美才亮相：今天對準【{dir}】發出第一封信或第一通確認電話就贏了。",
          "把最需要拍板的那一件事排在頭兩小時，帶著【{bestDoor}】的俐落氣場推進【{dir}】。",
          "順著【{star}】與【{door}】的順風，先拿下一個看得到結果的小里程碑再往下一關走。",
        ]
      : [
          "今天先守住既有交付與現金流，非必要的擴張往後挪一格。【{dir}】只做觀察。",
          "把高波動決策延到資料更齊的時段，先做覆盤與條款核對。值使仍是【{door}】。",
          "減少同時進行的戰線，只留一條主線並寫下停損條件。",
          "遇到催促時先回覆收到，給自己一段冷靜期再拍板。主客「{relation}」先核對期待。",
          "把力氣用在補齊缺口與修復流程，比另開新局更省力。【{star}】提醒先穩盤。",
          "今晚只完成一件可勾選的小事，讓節奏重新回到手上（門戶【{door}】）。",
          "先在可掌控的交付上用【{bestDoor}】的方式收口，其餘方位維持觀察。",
          "重大表態延後一格，先把【{deity}】所主的人和條件問清楚。",
          "遇上臨時改期或催單，像過減速帶一樣先踩輕煞車，順著【{door}】把條件複核一次。",
          "今天適合把桌上的舊坑補平、把【{dir}】方向的計畫暫放草稿匣，等風向明朗再送出。",
          "把所有還沒白紙黑字的承諾先標上「待確認」，配【{star}】安安穩穩守住本錢。",
          "像下雨天先檢查窗戶有沒有關好，今天照【{deity}】提醒優先保護既有的信用與現金。",
          "不急著解釋或爭輸贏，主客「{relation}」偏緊時，多問一句「你需要我補哪份資料？」最有效。",
          "把待辦清單砍掉一半，只留下【{bestDoor}】這條最能保住成果的主線安心完成。",
          "此刻不適合跟情緒搶快：先倒杯溫水靜坐五分鐘，再對照【{star}】決定要不要回那則訊息。",
          "先照顧好今晚的休息與帳本邊界，值使【{door}】值守期間，沒有犯錯就是漂亮得分。",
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
      `這就像人生長期劇本印著【${params.soulName}】，而今年單集標題換成【${params.yearName}】。`,
      `若把靈魂牌【${params.soulName}】當成出廠設定，【${params.yearName}】就是今年最常彈出的提醒。`,
      `長線氣場跟著【${params.soulName}】走，今年的日常現場則由【${params.yearName}】領銜。`,
      `把【${params.soulName}】當底色、【${params.yearName}】當年度配速表，兩張一起讀最清楚。`,
      `出生印記指向【${params.soulName}】，今年的新挑戰則寫在【${params.yearName}】上。`,
      `如果用兩張明信片概括你今年：底片是【${params.soulName}】，郵戳印著【${params.yearName}】。`,
    ],
    bridgePool: [
      `八字喜用偏【${xi}】，對上「${params.suitHint}」正位時，通常代表選項與你的節奏較同頻。`,
      `白話來說，喜用【${xi}】的人抽到「${params.suitHint}」正位，比較容易感到使力方向一致。`,
      `把五行與牌組對上：喜用【${xi}】遇上「${params.suitHint}」，可當作順手的參考，不是唯一答案。`,
      `喜用【${xi}】提醒你留意「${params.suitHint}」正位帶來的生活切面，仍要以當下問題為準。`,
      `先看喜用【${xi}】，再看「${params.suitHint}」是否出現，用來核對而不是用來恐嚇。`,
      `當「${params.suitHint}」以正位出現，且與喜用【${xi}】同向，決策成本通常比較低。`,
      `翻譯成日常體感：補【${xi}】遇上「${params.suitHint}」正位，就像搭上同方向公車一樣省力。`,
      `把東西兩把尺疊起來看：喜用【${xi}】配上「${params.suitHint}」，剛好幫你少繞一點彎路。`,
      `就像試鞋先合腳感，喜用【${xi}】對上「${params.suitHint}」正位時，做起來通常更順手。`,
      `對喜用【${xi}】而言，「${params.suitHint}」是張好用的路標，提醒把力氣花在對的地方。`,
    ],
    actionPool: [
      `若【${params.yearName}】與喜用【${xi}】同向，先做一個可撤回的小決定，再觀察三天回饋。`,
      `把今日一個具體選擇寫下來，對照靈魂牌【${params.soulName}】的課題後再踏步。`,
      `遇到猶豫時，先照流年牌【${params.yearName}】的提醒，完成一件十五分鐘內搞定的小事。`,
      `圍繞【${params.yearName}】用四十八小時試跑一個小假設，不必一次改寫整年計畫。`,
      `把【${params.soulName}】收成一句生活動作：補【${xi}】的同時先回覆、先整理或先休息。`,
      `今晚只推進與今年主題牌【${params.yearName}】相符的那一步，其餘雜事安心放明天。`,
      `將【${params.yearName}】貼在手機備忘錄最頂端，遇上【${xi}】順風日就先往前推半格。`,
      `回頭問自己：這件事讓【${params.soulName}】感覺更舒展，還是更消耗？答案通常很直白。`,
      `挑一件與【${params.yearName}】同頻的小習慣養兩週，比給自己列十條大目標容易落地。`,
      `就像替生活加一點【${xi}】行調味料，今天先照【${params.soulName}】的步調好好完成一件代表作。`,
      `想不清楚的時候，翻看【${params.yearName}】裡最吸引你的畫面細節，它多半指向此刻該補的一塊。`,
      `把【${params.soulName}】的優點跟【${params.yearName}】的節奏並排看，先挑風險最低的那一步試水溫。`,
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
          `談戀愛像一起合拍一支舞，「${pairLabel}」說明誰習慣領步、誰習慣補位，踩順了就不容易踩到腳。`,
          `看「${pairLabel}」的親密化學反應，就像看兩張不同材質的拼圖怎麼扣緊，邊角摩擦其實也是貼合點。`,
          `把「${pairLabel}」放回餐桌與週末日常，就能看出這份喜歡究竟是短暫火花還是越養越暖的長情。`,
          `感情裡的安心感往往藏在小事裡；「${pairLabel}」幫你提前看懂對方「最吃哪一套安撫」。`,
          `檢視「${pairLabel}」不必急著下結論，先讀懂彼此累了想躲起來還是想討拍，相處就順一半。`,
          `這組「${pairLabel}」的甜度開關，關鍵在能不能用對方聽得懂的愛之語表達謝謝與在乎。`,
        ]
      : params.lens === "business"
        ? [
            `事業合盤看「${pairLabel}」，先核對雙方擅長的位置，再看財帛與官祿能量能否互補。`,
            `合夥讀法重在分工與拍板權，對照「${pairLabel}」的底層性格，就能看清誰適合開拓、誰適合守成。`,
            `古典合參談合作，講究「各司其職、互不踩線」，從「${pairLabel}」就能看出兩人最省力的協作架構。`,
            `檢視「${pairLabel}」的商業默契，先把決策權責與現金流守門人訂清楚，情誼與業績才能同步長大。`,
            `商業拍檔最怕搶同一支麥克風；拆解「${pairLabel}」的強弱象限，自然知道怎麼把資源配到刀口上。`,
            `從「${pairLabel}」讀事業合夥，重點在把天賦互補轉成可驗收的交付流程，讓信任有制度托底。`,
            `做生意像雙人划槳，「${pairLabel}」幫你們對齊誰負責看航道、誰負責顧速度與補給。`,
            `檢視「${pairLabel}」就像開店前先畫廚房動線：切菜跟炒鍋不打架，尖峰時段出餐才快又穩。`,
            `好合夥靠的是「信任加上邊界感」；拆開「${pairLabel}」，立刻能看出哪些決定該合議、哪些該單獨拍板。`,
            `把「${pairLabel}」放進實際專案裡檢驗，能提前發現誰擅長破冰開門、誰擅長把尾款穩穩收回來。`,
            `合夥最值錢的不是性格一模一樣，而是「${pairLabel}」能否在壓力來臨時互相補位不互甩鍋。`,
            `從「${pairLabel}」切入共創，先把期待值跟退場規則講明白，這段夥伴情誼反而走得最久。`,
          ]
        : [
            `全維度合盤從「${pairLabel}」出發，結合八字底盤、紫微四化與西洋比較盤，一次看清長處與盲點。`,
            `合盤總評把「${pairLabel}」的感情、事業與長線韌性拆開並陳，避免單一數字蓋過真實相處細節。`,
            `兩人盤面要同時看順流與磨合：讀懂「${pairLabel}」的互動節奏，才知道哪些事能自然默契、哪些事要先說白。`,
            `看「${pairLabel}」的雙人結構，分數只做摘要，真正有價值的是看清彼此在哪些場景能互相放大優勢。`,
            `東西三脈合看「${pairLabel}」，能把內在氣場補益與外在溝通火花分層呈現，幫關係找到最舒服的距離。`,
            `先承認「${pairLabel}」各自的天性步調，再決定要把這段緣分深耕在生活、創作還是事業共創上。`,
            `把「${pairLabel}」比作兩首不同調的歌合奏：調對了節拍與音量，混在一起反而更有層次。`,
            `全維度看「${pairLabel}」，就像先看清兩張地圖的交疊處，知道哪裡能並肩加速、哪裡得慢一點等對方。`,
            `讀「${pairLabel}」的雙人底色，重點不在打滿分，而在把省力處用好用滿、把易撞處提前鋪好軟墊。`,
            `這組「${pairLabel}」同時帶著互補紅利與節奏功課，看清各自出廠設定就不必拿同把尺互量。`,
            `放進生活場景細看，「${pairLabel}」能告訴你這段緣分最適合用來一起衝刺、還是一起安穩過日子。`,
            `用東西方三面鏡子照「${pairLabel}」，既看見瞬間來電的亮點，也看見撐得過日常的真實底盤。`,
          ];

  const bridgeLeadPool = [
    "",
    "回到真實相處現場：",
    "落到日常互動來看：",
    "拆開雙方的盤面事實：",
    "對照兩人的互動慣性：",
    "放回生活場景檢視：",
    "翻譯成白話相處畫面：",
    "就像日常碰面會發生的那樣：",
    "攤在餐桌上平實來看：",
    "若拿實際對話來核對：",
    "從兩人習慣的小動作來看：",
    "拿掉濾鏡看底層節奏：",
  ];

  const actionPool =
    params.lens === "romance"
      ? [
          `就「${pairLabel}」來說，本週留一段不滑手機的專屬聊天時光，輪流說出一件最近被對方照顧到的小事。`,
          `趁心情平靜時把「${pairLabel}」的吵架冷卻暗號與安撫方式講好，別等到情緒上頭才靠猜心。`,
          `讓「${pairLabel}」各自保留每週一段不被打擾的獨處充電時段，回血後再相聚反而更親密。`,
          `在「${pairLabel}」遇到意見分歧時，先複述一次對方真正擔心的點，再一起找兩人都能接受的折衷方案。`,
          `把「${pairLabel}」最容易起小摩擦的兩件事（作息、花費或家務）寫成簡單共識，減少反覆消耗。`,
          `每個月替「${pairLabel}」安排一次跳脫日常路線的小約會，用新鮮共同體驗幫關係持續保溫。`,
          `下一次出門旅行，「${pairLabel}」試著一人排大框架、一人留驚喜空檔，剛好都能玩到舒服的節奏。`,
          `這組「${pairLabel}」記得把「謝謝你今天忙完還願意陪我」直接講出口，別讓默默付出被當成空氣。`,
          `感覺語氣變緊繃時，在「${pairLabel}」之間約定先倒杯溫水坐下休息五分鐘，降完溫再繼續聊。`,
          `週末挑一天讓「${pairLabel}」一起逛超市煮一頓飯，從分工小事就能校準彼此最真實的默契。`,
          `重要日程或回家晚了，「${pairLabel}」先傳一句簡單報備，省掉猜測就能多出整晚安全感。`,
          `把彼此最近最希望被傾聽的一件煩惱寫給對方，讓「${pairLabel}」練習「先接情緒、再給建議」。`,
          `每季讓「${pairLabel}」一起挑一個沒去過的小地方散步放空，順手替感情重新充電。`,
          `遇到家務或預算卡關時，「${pairLabel}」先把數字與期待排在紙上，用合作解題取代互相數落。`,
          `替「${pairLabel}」保留幾個不談工作與帳單的輕鬆晚餐，專心笑一笑關係自然變軟。`,
          `想給對方驚喜前先悄悄觀察需求，「${pairLabel}」在精準懂彼此時甜度最長久。`,
        ]
      : params.lens === "business"
        ? [
            `對「${pairLabel}」而言，本週安排 30 分鐘權責對齊會議，把「誰最終拍板、誰做風險把關」寫成一頁清單。`,
            `先替「${pairLabel}」挑一個 4 週內可驗收的小專案試跑，用實際交付結果校準溝通與節奏。`,
            `約定「${pairLabel}」每月固定看一次現金流與關鍵指標，讓數字說話，避免用感覺爭論對錯。`,
            `重大支出前替「${pairLabel}」設下 24 小時冷靜覆核期，讓開拓派與守成派都能完整表達。`,
            `把「${pairLabel}」的核心 KPI 與分潤條件提前白紙黑字化，制度透明反而最能保護長期信任。`,
            `若某項任務進度卡關，「${pairLabel}」先拆解是資源缺口還是分工重疊，立刻重切單一負責人。`,
            `合作開局前「${pairLabel}」先談好「萬一意見談不攏聽誰的」，關鍵時刻能省下大量內耗。`,
            `像廚房分工一樣讓「${pairLabel}」各守一段動線：誰接案、誰交付、誰催尾款，一次寫清楚。`,
            `每季替「${pairLabel}」做一次輕鬆覆盤：留下最賺錢的兩項做法，砍掉最耗工的那一條雜線。`,
            `「${pairLabel}」談新合作時，不妨先收訂金再啟動客製細節，雙方對時間與成本的尊重度立刻提升。`,
            `遇到客戶臨時加需求，「${pairLabel}」先套用統一報價與排期模板回覆，別靠單方情緒硬扛。`,
            `替「${pairLabel}」建立一份共用行事曆與週會五分鐘摘要，資訊透明就不會彼此誤會。`,
            `這組「${pairLabel}」可採「一人主打外部曝光、一人守好內部流程」的黃金陣型，效益最放大。`,
            `合作涉及親友資源或大筆墊款時，「${pairLabel}」一樣先走書面協議，情分跟帳本分開最長久。`,
            `每隔兩個月讓「${pairLabel}」確認一次彼此的投入工時是否對等，提早微調就不會累積心結。`,
            `若要導入新方向，「${pairLabel}」先撥一成預算做迷你測試，數據過關再拉大兵力。`,
          ]
        : [
            `以${lensLabel}看「${pairLabel}」，本週先挑選一件共同小事合力完成，用真實體感校準彼此節奏。`,
            `先把「${pairLabel}」裡必須守住的底線與可以彈性的空間各寫兩條，減少不必要的猜測。`,
            `下一次做重要決定前，「${pairLabel}」可採一方先提方案、另一方補盲點的雙軌討論。`,
            `行程或步調對不上時，「${pairLabel}」優先調整時間並清楚告知，讓承諾始終有安全預期。`,
            `定期幫「${pairLabel}」做一次輕鬆月度覆盤：先肯定做得好的地方，再只微調一個小細節。`,
            `保留七成共同目標與三成各自獨立天地，讓「${pairLabel}」在這段關係裡越走越舒展。`,
            `遇到一時講不通的話題，「${pairLabel}」不妨先暫停換個場景散步再聊，氣氛往往瞬間軟化。`,
            `把「${pairLabel}」各自的充電習慣（安靜／熱鬧）寫出來彼此知曉，就不會誤會對方是在冷淡。`,
            `一起決定吃飯、出門或預算時，「${pairLabel}」可輪流當主導者，讓雙方都有被尊重的體驗。`,
            `這組「${pairLabel}」最怕靠腦補解讀沉默；有疑問時多問一句「你現在還好嗎？」，誤會減半。`,
            `把生活中常碰到的瑣事拆成「我順手做、你順手做」，「${pairLabel}」的日常摩擦立刻降到最低。`,
            `每逢節日或換季，「${pairLabel}」一起回顧一件彼此最感謝對方的小事，關係存摺越積越厚。`,
            `遇到外部壓力變大時，「${pairLabel}」記得先確認「我們站在同一邊」，再一起找解法。`,
            `別拿別人的相處範本硬套在「${pairLabel}」身上，舒服、對等、各自有光就是最好的節奏。`,
            `替「${pairLabel}」留一點不趕進度的空白週末，只做輕鬆的小事，就能把默契養得很紮實。`,
            `想推進下一階段前，「${pairLabel}」先拿一件兩週能完成的小承諾測試，彼此心裡更有底。`,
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

// ============================================================================
// Unified Vernacular Composers for the 6 Newly Integrated Engines (Proposal 3)
// ============================================================================

export function composeHumanDesignReadingProse(params: {
  seed: string;
  type: string;
  profile: string;
  strategy: string;
  authority: string;
  baseGuide: string;
  baseAuthority: string;
}): { typeGuide: string; authorityGuide: string } {
  const cleanGuide = stripTrailingStop(params.baseGuide);
  const cleanAuth = stripTrailingStop(params.baseAuthority);
  const typeGuide = expandDeterministicGrammar("#frame#", {
    type: params.type,
    profile: params.profile,
    strategy: params.strategy,
    guide: cleanGuide,
    frame: [
      "{guide}。",
      "把【{type} {profile}】想成專屬的省電模式：{guide}。",
      "落回日常行程，【{type}】的重點很單純：{guide}。",
      "順著【{type}】的「{strategy}」走：{guide}。",
      "生活體感上，【{type} {profile}】就像有自己的呼吸節拍：{guide}。",
      "不用逼自己活成別人的模板——對【{type}】而言，{guide}。",
    ],
  }, `${params.seed}|hd-type-guide`);
  const authorityGuide = expandDeterministicGrammar("#frame#", {
    auth: params.authority,
    guide: cleanAuth,
    frame: [
      "{guide}。",
      "拍板前先問過【{auth}】：{guide}。",
      "遇上重要選擇時，把【{auth}】當成你的內建煞車與燈號：{guide}。",
      "翻譯成日常操作，【{auth}】的意思是：{guide}。",
      "就像試穿衣服看舒不舒服，【{auth}】提醒你：{guide}。",
      "下次又在腦裡繞圈圈時，回到【{auth}】：{guide}。",
    ],
  }, `${params.seed}|hd-auth-guide`);
  return { typeGuide, authorityGuide };
}

export function composeRuneVerdictProse(params: {
  seed: string;
  spreadId: string;
  aettTheme: string;
  leadLabel: string;
  leadPlain: string;
  finalLabel: string;
  merkstaveCount: number;
}): string {
  const cleanTheme = stripTrailingStop(params.aettTheme);
  const cleanLeadPlain = stripTrailingStop(params.leadPlain);
  const revNote =
    params.merkstaveCount > 0
      ? `（含 ${params.merkstaveCount} 枚逆位，像路上的黃燈提醒先補細節與退路）`
      : "（全陣皆正位，阻礙偏少、順著主軸往前踩就好）";
  if (params.spreadId === "single") {
    return expandDeterministicGrammar("#frame#", {
      lead: params.leadLabel,
      theme: cleanTheme,
      plain: cleanLeadPlain,
      frame: [
        "單符抽得【{lead}】。{theme}。{plain}。",
        "掌心翻出【{lead}】，像替此刻拍下一張速寫：{theme}。{plain}。",
        "今天的主角符文是【{lead}】——{theme}。白話提醒：{plain}。",
        "從石袋裡拎起【{lead}】，{theme}。落回日常就是：{plain}。",
      ],
    }, `${params.seed}|rune-single`);
  }
  return expandDeterministicGrammar("#frame#", {
    lead: params.leadLabel,
    final: params.finalLabel,
    theme: cleanTheme,
    revNote,
    frame: [
      "本陣由{theme}：起手【{lead}】，終局收在【{final}】{revNote}。",
      "這組盧恩像一段短途路線圖——{theme}。從【{lead}】出發，最後落在【{final}】{revNote}。",
      "把石面連成線來看：{theme}。先認清【{lead}】的現場，再朝【{final}】的出口落子{revNote}。",
      "整組畫面定調於{theme}：開場是【{lead}】，收尾交給【{final}】{revNote}。",
    ],
  }, `${params.seed}|rune-multi`);
}

export function composeNameologyVerdictProse(params: {
  seed: string;
  score: number;
  sanCaiLuck: string;
  baseSummary: string;
}): string {
  const cleanBase = stripTrailingStop(params.baseSummary);
  if (params.score >= 78) {
    return pickByFingerprint(params.seed, "name-high", [
      `${cleanBase}（氣場相當合拍，像穿了一件剛剛好合身的外套，順手用出個人辨識度即可。）`,
      `${cleanBase}（三才偏「${params.sanCaiLuck}」，整體與本命喜用呼應良好，平時大方亮出名字與招牌就對了。）`,
      `${cleanBase}`,
    ]);
  }
  if (params.score >= 60) {
    return pickByFingerprint(params.seed, "name-mid", [
      `${cleanBase}（整體算順眼耐看，若對外品牌名或常用暱稱能再補一點喜用氣場，記憶點會更亮。）`,
      `${cleanBase}（三才落「${params.sanCaiLuck}」，屬於穩穩能用的底盤；日常可搭配配色與英文名微調加分。）`,
      `${cleanBase}`,
    ]);
  }
  return pickByFingerprint(params.seed, "name-soft", [
    `${cleanBase}（不必為此焦慮或急著改本名——先從工作代號、品牌字號或日常色彩補入喜用元素，一樣輕鬆轉氣。）`,
    `${cleanBase}（三才呈現「${params.sanCaiLuck}」提醒留意平衡；對外稱呼與環境視覺稍作補強，就能讓節奏順許多。）`,
    `${cleanBase}`,
  ]);
}

export function composeIchingStructureProse(params: {
  seed: string;
  hexName: string;
  palaceName: string;
  rankTitle: string;
  decisionAdvice: string;
}): string {
  const cleanAdvice = stripTrailingStop(params.decisionAdvice);
  return expandDeterministicGrammar("#frame#", {
    hex: params.hexName,
    palace: params.palaceName,
    rank: params.rankTitle,
    advice: cleanAdvice,
    frame: [
      "{advice}。",
      "把【{hex}】（{palace}・{rank}）放回今天的工作與決策現場：{advice}。",
      "讀懂【{hex}】所處的「{rank}」位置後，最實用的提醒是：{advice}。",
      "這卦像一個清楚的路標——{palace}【{hex}】在提醒你：{advice}。",
      "先收起過度分析，【{hex}】的核心心法其實就這一句：{advice}。",
    ],
  }, `${params.seed}|iching-struct`);
}

export function composeVedicYogaAndCompatProse(params: {
  seed: string;
  mode: "yoga" | "compat";
  score?: number;
  tier?: string;
  headlineFacts: string;
  count?: number;
}): string {
  const cleanFacts = stripTrailingStop(params.headlineFacts);
  if (params.mode === "yoga") {
    const cnt = params.count ?? 0;
    if (cnt === 0) {
      return pickByFingerprint(params.seed, "vedic-yoga-none", [
        `${cleanFacts}。沒有觸發特殊極端格局其實代表節奏平實可控，像開平路不用閃坑，靠日常累積最踏實。`,
        `${cleanFacts}。底盤平和反而不易大起大落，把時間花在自己選定的核心專業上一樣走得遠。`,
      ]);
    }
    return pickByFingerprint(params.seed, "vedic-yoga-some", [
      `${cleanFacts}。這些古典格局就像出廠附贈的工具組，懂得在順風期拿出來用，回報會特別有感。`,
      `${cleanFacts}。看成是你天生比較拿手的幾個施力點——配合當運週期發揮，省力程度差很多。`,
      `${cleanFacts}。`,
    ]);
  }
  const s = params.score ?? 0;
  const tier = params.tier || "平和";
  return pickByFingerprint(params.seed, "vedic-compat", [
    `印度吠陀八重星宿合盤（Ashtakoota Guna Milan）實測得 ${s} / 36 分（${tier}）。${cleanFacts}。分數看的是日常磨合成本，真正長久靠彼此說清楚期待與邊界。`,
    `吠陀八重月宿合參為 ${s} / 36 分（${tier}）：${cleanFacts}。把它想成兩人相處的天氣預報——先看哪裡晴朗、哪裡記得帶傘。`,
    `八重星宿評量得 ${s} / 36 分（${tier}）。${cleanFacts}。數字只做體檢表，怎麼一起過日子仍由兩人的習慣決定。`,
  ]);
}

export function composeZiweiPostureProse(params: {
  seed: string;
  stance: "順勢擴張" | "先守後攻" | "結構轉型" | "穩中求進";
  pressure: number;
  yearlyPalace: string;
  strongestAxis: string;
  highlightPalaces: string;
}): string {
  const { stance, pressure, yearlyPalace, strongestAxis, highlightPalaces } = params;
  const axisShort = strongestAxis.split("（")[0] || strongestAxis;
  const palaceLabel = highlightPalaces || yearlyPalace;
  const pools: Record<typeof stance, readonly string[]> = {
    順勢擴張: [
      `流年壓力偏低（${pressure}/100）且【${palaceLabel}】見雙祿共振，像天氣晴朗的好路況——適合主動推進代表作、談升遷或拓展新合作。`,
      `今年【${palaceLabel}】開出雙祿順風（壓力 ${pressure}/100），好機會比平常容易敲開門；記得順手留三成成果進底倉，跑得快也睡得安穩。`,
      `盤勢輕鬆（壓力 ${pressure}/100），資源正往【${palaceLabel}】集中，大膽把準備已久的方案端上檯面，回應通常會很乾脆。`,
    ],
    先守後攻: [
      `本年壓力指數偏高（${pressure}/100）${highlightPalaces ? `，且【${highlightPalaces}】見疊忌考驗` : ""}；像外面起風下雨，重大簽約、借貸與轉職多留備案與冷靜期最划算。`,
      `壓力來到 ${pressure}/100${highlightPalaces ? `（重點留意【${highlightPalaces}】）` : ""}，這段時間就像過減速帶——收斂戰線、穩住現金跟睡眠就是最高分的表現。`,
      `今年【${palaceLabel}】考驗較密（壓力 ${pressure}/100），先把沒必要的耗電外務往後排，專心守住基本盤與核心口碑，等風過了再反彈。`,
    ],
    結構轉型: [
      `本年屬「破舊立新」的調整窗口（壓力 ${pressure}/100），像幫舊房間重新拉動線——主動優化合作與收支結構，比原地硬撐輕鬆得多。`,
      `流年壓力 ${pressure}/100，【${yearlyPalace}】正在提醒換檔升級：先整理掉拖慢進度的舊模式，保留七成底盤、拿三成試跑新方向。`,
      `這一年帶著換軌味道（壓力 ${pressure}/100），與其等環境逼著改，不如趁手邊有餘裕親手調整下一站的座位。`,
    ],
    穩中求進: [
      `本年氣機平順（壓力 ${pressure}/100），像溫和不搶戲的晴朗週末——沿著全盤強勢軸「${axisShort}」穩穩累積成果最省力。`,
      `壓力維持平穩（${pressure}/100），今年不需要跟旁人比誰衝得急，照著「${axisShort}」按部就班存信用與代表作，年底會非常踏實。`,
      `流年走【${yearlyPalace}】且節奏有序（壓力 ${pressure}/100），把力氣押在「${axisShort}」這條拿手主線上，每一步都不容易白費。`,
    ],
  };
  return pickByFingerprint(params.seed, `zw-posture-${stance}`, pools[stance]);
}
