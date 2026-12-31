import type {
  BirthRuneProfile,
  DrawnRuneItem,
  ElementName,
  RuneAett,
  RuneChoiceComparison,
  RuneDefinition,
  RunePairSynergy,
  RuneSpreadId,
  RuneSpreadResult,
} from "../types";

/**
 * 北歐古弗薩克 24 盧恩符文神諭引擎 (Authentic 24 Elder Futhark Engine)
 * Synthesizes GitHub open-source standards:
 * - dajiaohuang/divination-skills (read-runes-elder-futhark: strictly 24 runes, no ahistorical blank rune, sharp geometry)
 * - sapuyou45-bit/oraclebone (CSPRNG seeded reproducible extraction)
 * - evoluteur/rune-reading (3 Aettir & multi-spread synthesis)
 * - stscoundrel/elder-futhark (authentic Old Norse names & solar half-month Birth Runes)
 */

import { ELDER_FUTHARK_24 } from "../data/runesElderFutharkDB";
import { mulberry32 } from "../utils/mathCore";
import { composeRuneVerdictProse } from "./classicalProseComposer";
export { ELDER_FUTHARK_24 };

// Deterministic xmur3 + mulberry32 CSPRNG (auditable & reproducible like oraclebone)
function xmur3(str: string) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}


let fallbackSeedCounter = 0;

function generateEntropySeed(): string {
  if (typeof globalThis !== "undefined" && globalThis.crypto?.getRandomValues) {
    const arr = new Uint32Array(2);
    globalThis.crypto.getRandomValues(arr);
    return `rune-${arr[0].toString(36)}${arr[1].toString(36)}`;
  }
  fallbackSeedCounter = (fallbackSeedCounter + 1) >>> 0;
  const mix = xmur3(`${Date.now()}-${fallbackSeedCounter}`)();
  return `rune-${Date.now().toString(36)}-${mix.toString(36)}`;
}

// =============================================================================
// 1. Personal Half-Month Solar Birth Rune (本命盧恩符文)
// =============================================================================
export function calculateBirthRune(birthDate: string): BirthRuneProfile {
  const dateOnly = birthDate.trim().split("T")[0] || "";
  const parts = dateOnly.split("-");
  const parsedM = Number.parseInt(parts[1] ?? "", 10);
  const parsedD = Number.parseInt(parts[2] ?? "", 10);
  const m = Number.isFinite(parsedM) && parsedM >= 1 && parsedM <= 12 ? parsedM : 1;
  const d = Number.isFinite(parsedD) && parsedD >= 1 && parsedD <= 31 ? parsedD : 1;
  const md = m * 100 + d;

  // Ordered around the solar year starting June 29 (629)
  const ordered = ELDER_FUTHARK_24.map((r) => ({
    rune: r,
    key: r.startMD[0] * 100 + r.startMD[1],
  }));

  // Find last rune whose startMD <= md (with wraparound across Dec 31 -> Jan 1)
  let matched = ELDER_FUTHARK_24[12]; // fallback Eihwaz (Dec 27 - Jan 11)
  if (md >= 629) {
    const afterJun = ordered.filter((x) => x.key >= 629 && x.key <= md);
    if (afterJun.length > 0) matched = afterJun[afterJun.length - 1].rune;
  } else {
    const beforeJun = ordered.filter((x) => x.key < 629 && x.key <= md);
    if (beforeJun.length > 0) matched = beforeJun[beforeJun.length - 1].rune;
    else matched = ELDER_FUTHARK_24[12]; // Jan 1 - Jan 11 -> Eihwaz
  }

  return {
    rune: matched,
    solarWindow: matched.solarRange,
    lifeTheme: `${matched.aett} · ${matched.oldNorseMeaning}`,
    plainSummary: `你出生於北歐古弗薩克【${matched.nameZh}（${matched.nameEn} ${matched.glyph}）】當令半月（${matched.solarRange}），天生帶著【${matched.element}象】的「${matched.uprightKeywords.slice(0, 2).join("、")}」底色。${matched.uprightPlain}`,
  };
}

// =============================================================================
// 2. Elder Futhark 24 Spreads Casting Engine
// =============================================================================
export const RUNE_SPREAD_META: Record<
  RuneSpreadId,
  { name: string; count: number; subtitle: string; slots: { label: string; desc: string }[] }
> = {
  single: {
    name: "奧丁單符神諭（1 符）",
    count: 1,
    subtitle: "聚焦當下核心破局關鍵字，最快獲得北歐神諭提點",
    slots: [{ label: "核心神諭", desc: "此刻最需要看清的本質與行動關鍵" }],
  },
  norns: {
    name: "諾恩三女神陣（3 符）",
    count: 3,
    subtitle: "北歐最經典時間軸陣：烏爾德（過去）→ 薇兒丹蒂（現在）→ 詩蔻蒂（未來）",
    slots: [
      { label: "烏爾德 · 過去因由", desc: "造成現狀的根源與已累積籌碼" },
      { label: "薇兒丹蒂 · 當下核心", desc: "此刻正在運作的主能量與課題" },
      { label: "詩蔻蒂 · 未來顯化", desc: "照目前軌跡推進的最可能結果" },
    ],
  },
  cross: {
    name: "盧恩五符十字陣（5 符）",
    count: 5,
    subtitle: "全面掃描事件現狀、阻力、助力、底層因果與最終落點",
    slots: [
      { label: "① 現狀核心", desc: "目前局勢的真實樣貌" },
      { label: "② 外在阻力", desc: "眼前最大瓶頸或須防盲點" },
      { label: "③ 內在助力", desc: "你手上最強的底牌與支援" },
      { label: "④ 底層因果", desc: "尚未完全顯露的根基因素" },
      { label: "⑤ 最終走向", desc: "綜合演變後的最終結果" },
    ],
  },
  choice_two: {
    name: "二選一岔路陣（5 符）",
    count: 5,
    subtitle: "專屬 A / B 兩難決策對照，自動精算兩條路線勝率與能量傾向",
    slots: [
      { label: "① 決策核心現狀", desc: "你此刻做決定的底層狀態" },
      { label: "② 選項 A · 過程狀態", desc: "選擇 A 後將面對的實戰過程" },
      { label: "③ 選項 A · 最終走向", desc: "選擇 A 的中長期結果" },
      { label: "④ 選項 B · 過程狀態", desc: "選擇 B 後將面對的實戰過程" },
      { label: "⑤ 選項 B · 最終走向", desc: "選擇 B 的中長期結果" },
    ],
  },
  nine_worlds: {
    name: "奧丁九界之陣（9 符）",
    count: 9,
    subtitle: "3×3 九宮格全景掃描：過去・現在・未來 × 內在根源・現實運作・最終顯化",
    slots: [
      { label: "① 過去・內在根源", desc: "過往經驗留下的深層信念與慣性" },
      { label: "② 現在・內在狀態", desc: "此刻你內心最真實的渴望與顧慮" },
      { label: "③ 未來・內在蛻變", desc: "事件推進後你將獲得的心智成長" },
      { label: "④ 過去・已積籌碼", desc: "過去已經累積完成的資源與條件" },
      { label: "⑤ 現在・局勢核心", desc: "九宮格正中主軸，眼前最關鍵的能量點" },
      { label: "⑥ 未來・外在轉機", desc: "接下來即將出現的關鍵變動或助力" },
      { label: "⑦ 過去・外在遺緒", desc: "過去環境或他人留下的影響脈絡" },
      { label: "⑧ 現在・現實行動", desc: "當下最值得立刻執行的務實動作" },
      { label: "⑨ 未來・最終顯化", desc: "九界能量匯聚後最可能的階段成果" },
    ],
  },
  casting_cloth: {
    name: "北歐拋擲符布（5 符）",
    count: 5,
    subtitle: "模擬傳統圓形符布隨機拋擲：依落點距圓心遠近判讀核心、運作與外緣影響",
    slots: [
      { label: "第 1 落石", desc: "優先檢視其落點環層（內環最核心、外環偏環境背景）" },
      { label: "第 2 落石", desc: "與相鄰落石對照元素共振與正逆位方向" },
      { label: "第 3 落石", desc: "觀察落石傾角與中心距離，辨識能量主次" },
      { label: "第 4 落石", desc: "檢視外部支援或潛在盲點所在位置" },
      { label: "第 5 落石", desc: "作為整塊符布的收尾平衡與落地行動密碼" },
    ],
  },
};

function scoreRune(item: DrawnRuneItem): number {
  const highPos = new Set(["fehu", "wunjo", "sowilo", "jera", "gebo", "ansuz", "dagaz", "tiwaz", "othala", "algiz"]);
  const steadyPos = new Set(["uruz", "raidho", "kenaz", "berkano", "ehwaz", "ingwaz"]);
  const reflective = new Set(["eihwaz", "perthro", "mannaz", "laguz"]);
  const tense = new Set(["hagalaz", "nauthiz", "isa", "thurisaz"]);
  let s = 66;
  if (highPos.has(item.rune.id)) s = 84;
  else if (steadyPos.has(item.rune.id)) s = 74;
  else if (reflective.has(item.rune.id)) s = 67;
  else if (tense.has(item.rune.id)) s = 56;
  if (item.orientation === "逆位") s -= 24;
  return Math.max(25, Math.min(96, s));
}

function evaluateRuneChoice(drawn: DrawnRuneItem[]): RuneChoiceComparison | undefined {
  if (drawn.length < 5) return undefined;
  const aState = drawn[1];
  const aEnd = drawn[2];
  const bState = drawn[3];
  const bEnd = drawn[4];

  const aScore = Math.round(scoreRune(aState) * 0.4 + scoreRune(aEnd) * 0.6);
  const bScore = Math.round(scoreRune(bState) * 0.4 + scoreRune(bEnd) * 0.6);
  const margin = Math.abs(aScore - bScore);

  const verdict: RuneChoiceComparison["verdict"] =
    margin < 6
      ? "勢均力敵・依內在價值定奪"
      : aScore > bScore
      ? "能量偏向選項 A"
      : "能量偏向選項 B";

  return {
    optionAScore: aScore,
    optionBScore: bScore,
    margin,
    verdict,
    optionASummary: `過程【${aState.rune.glyph} ${aState.rune.nameZh}·${aState.orientation}】→ 終局【${aEnd.rune.glyph} ${aEnd.rune.nameZh}·${aEnd.orientation}】：${aEnd.activePlain}`,
    optionBSummary: `過程【${bState.rune.glyph} ${bState.rune.nameZh}·${bState.orientation}】→ 終局【${bEnd.rune.glyph} ${bEnd.rune.nameZh}·${bEnd.orientation}】：${bEnd.activePlain}`,
    tieBreakAdvice:
      verdict === "勢均力敵・依內在價值定奪"
        ? "A、B 兩路盧恩能量分差小於 6 分，代表兩者皆有可為；優先選擇更貼近你「底層核心現狀符」且成本更可控的一方。"
        : verdict === "能量偏向選項 A"
        ? `選項 A 領先 ${margin} 分，終局符能量更順勢顯化；若採行 A，仍請留意過程符提示的細節控管。`
        : `選項 B 領先 ${margin} 分，終局符能量更穩健有利；推進 B 時順著其元素特質佈局最省力。`,
  };
}

const CLASSIC_RUNE_PAIRS: {
  ids: [string, string];
  title: string;
  insight: string;
}[] = [
  { ids: ["fehu", "jera"], title: "財富豐年雙倍複利", insight: "現金流啟動（菲胡）遇上週期收割（耶拉），代表長期耕耘正進入紮實變現期。" },
  { ids: ["fehu", "othala"], title: "流財入庫築護城河", insight: "短期財富（菲胡）正轉化為長期不動產或品牌資產（奧斯拉），宜將盈餘沉澱為核心基業。" },
  { ids: ["ansuz", "kenaz"], title: "神諭火炬洞見破局", insight: "關鍵對話與資訊（安蘇茲）點燃專業洞察（肯納茲），一場高質討論將直接解開核心難題。" },
  { ids: ["tiwaz", "sowilo"], title: "戰神烈陽必勝格局", insight: "鎖定目標的行動力（提瓦茲）加上烈陽榮耀（索維羅），屬北歐極強正面破局與完勝組合。" },
  { ids: ["algiz", "eihwaz"], title: "雙重長線防禦護盾", insight: "直覺避險（阿爾吉茲）與紫杉長青韌性（伊瓦茲）同場，守住風控底線即立於不敗之地。" },
  { ids: ["hagalaz", "dagaz"], title: "破局冰雹後迎黎明", insight: "舊結構洗牌（哈格拉茲）緊接破曉覺醒（達格茲），短暫震盪正是翻開全新高階篇章的門票。" },
  { ids: ["gebo", "wunjo"], title: "雙贏結盟圓滿共識", insight: "對等交換（蓋博）帶來高度和諧成果（烏喬），極利合夥簽約、跨界聯名與情感升溫。" },
  { ids: ["raidho", "ehwaz"], title: "雙駿合軌高速推進", insight: "正軌方向（萊多）搭配默契夥伴（艾瓦茲），團隊協作速度與跨區拓展效率將顯著倍增。" },
  { ids: ["isa", "nauthiz"], title: "靜極生智聚焦剛需", insight: "戰略暫停（伊薩）結合聚焦核心（諾蒂茲），先砍掉雜訊、按兵不動反而能省下最大試錯成本。" },
  { ids: ["berkano", "ingwaz"], title: "新芽孵化完熟破繭", insight: "溫柔孕育（伯卡諾）遇上聚能收官（英格瓦茲），手上的新專案已具破土爆發的成熟條件。" },
];

const RUNE_TO_BAZI_EL: Record<"火" | "水" | "風" | "土", ElementName[]> = {
  火: ["火"],
  水: ["水"],
  風: ["木", "金"],
  土: ["土"],
};

function detectRuneSynergies(drawn: DrawnRuneItem[]): RunePairSynergy[] {
  const out: RunePairSynergy[] = [];
  const idSet = new Set(drawn.map((d) => d.rune.id));
  for (const combo of CLASSIC_RUNE_PAIRS) {
    if (idSet.has(combo.ids[0]) && idSet.has(combo.ids[1])) {
      const a = drawn.find((d) => d.rune.id === combo.ids[0])!;
      const b = drawn.find((d) => d.rune.id === combo.ids[1])!;
      out.push({
        pairLabel: `${a.rune.glyph} ${a.rune.nameEn} × ${b.rune.glyph} ${b.rune.nameEn}`,
        title: combo.title,
        insight: combo.insight,
      });
    }
  }
  // If no named classical pair matched and >=2 runes drawn, synthesize adjacent elemental transition
  if (out.length === 0 && drawn.length >= 2) {
    const first = drawn[0];
    const last = drawn[drawn.length - 1];
    const sameEl = first.rune.element === last.rune.element;
    out.push({
      pairLabel: `${first.rune.glyph} ${first.rune.nameEn} → ${last.rune.glyph} ${last.rune.nameEn}`,
      title: sameEl
        ? `雙【${first.rune.element}】同頻強化鏈`
        : `【${first.rune.element}】轉【${last.rune.element}】能量演進`,
      insight: sameEl
        ? `起手符與終局符同屬【${first.rune.element}象】，主題貫徹到底、能量聚焦度高。`
        : `局勢從起手【${first.rune.element}象（${first.rune.uprightKeywords[0]}）】平滑轉進至終局【${last.rune.element}象（${last.rune.uprightKeywords[0]}）】，順著此轉折調整策略最省力。`,
    });
  }
  return out.slice(0, 3);
}

function buildRuneSpreadResult(params: {
  spreadId: RuneSpreadId;
  question: string;
  seed: string;
  allowMerkstave: boolean;
  drawn: DrawnRuneItem[];
  baziXiYong?: ElementName[];
  birthRuneId?: string;
}): RuneSpreadResult {
  const spread = RUNE_SPREAD_META[params.spreadId] || RUNE_SPREAD_META.norns;
  const cleanQ = params.question.trim() || "此刻最需要洞察的局勢走向與行動策略？";
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const castTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const { drawn, allowMerkstave, seed } = params;

  const aettCounts: Record<RuneAett, number> = {
    弗雷亞之組: 0,
    海姆達爾之組: 0,
    提爾之組: 0,
  };
  const elementCounts: Record<"火" | "水" | "風" | "土", number> = {
    火: 0,
    水: 0,
    風: 0,
    土: 0,
  };
  let merkstaveCount = 0;
  let weightedScoreSum = 0;
  let totalWeight = 0;

  for (const item of drawn) {
    aettCounts[item.rune.aett] += 1;
    elementCounts[item.rune.element] += 1;
    if (item.orientation === "逆位") merkstaveCount += 1;
    const weight =
      params.spreadId === "casting_cloth"
        ? item.clothRing === "內環核心"
          ? 1.5
          : item.clothRing === "外環環境"
          ? 0.65
          : 1.0
        : 1.0;
    weightedScoreSum += scoreRune(item) * weight;
    totalWeight += weight;
  }
  const avgScore = totalWeight > 0 ? Math.round(weightedScoreSum / totalWeight) : 68;

  const dominantAett = (Object.entries(aettCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "弗雷亞之組") as RuneAett;
  const dominantEl = (Object.entries(elementCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "火") as "火" | "水" | "風" | "土";

  const aettThemeMap: Record<RuneAett, string> = {
    弗雷亞之組: "【弗雷亞之組】主導——焦點在現實資源、財富變現、行動啟動與價值交換。",
    海姆達爾之組: "【海姆達爾之組】主導——焦點在外部變局洗牌、耐力淬鍊、防禦保護與深層轉化。",
    提爾之組: "【提爾之組】主導——焦點在策略決斷、夥伴協作、人脈共識與長期資產佈局。",
  };

  const tendency: RuneSpreadResult["tendency"] =
    avgScore >= 76
      ? "順風顯化"
      : avgScore >= 62
      ? "主動破局"
      : avgScore >= 50
      ? "沉澱轉化"
      : "謹慎防禦";

  const choiceComparison =
    params.spreadId === "choice_two" ? evaluateRuneChoice(drawn) : undefined;
  const pairSynergies = detectRuneSynergies(drawn);

  const linkParts: string[] = [];
  if (params.birthRuneId && drawn.some((d) => d.rune.id === params.birthRuneId)) {
    const hit = drawn.find((d) => d.rune.id === params.birthRuneId)!;
    linkParts.push(`✦ 高度呼應！你的個人本命盧恩【${hit.rune.glyph} ${hit.rune.nameZh}】親自現身於「${hit.positionLabel}」，代表此事與你的核心天賦高度相關，請相信自身直覺主導權。`);
  }
  if (params.baziXiYong && params.baziXiYong.length > 0) {
    const mapped = RUNE_TO_BAZI_EL[dominantEl];
    const xiMatch = mapped.some((el) => params.baziXiYong!.includes(el));
    linkParts.push(
      xiMatch
        ? `東西五行共振：本陣主導元素【${dominantEl}象】與你的八字喜用神（${params.baziXiYong.join("、")}）同頻相助，順勢執行勝率加乘！`
        : `東西平衡提醒：本陣偏重【${dominantEl}象】，可搭配補益你八字喜用神（${params.baziXiYong.join("、")}）的節奏與環境來平衡落地。`
    );
  }

  const lead = drawn[0];
  const finalRune = drawn[drawn.length - 1];
  const synthesisVerdict = composeRuneVerdictProse({
    seed: `${seed}|${params.spreadId}|${lead.rune.id}|${finalRune.rune.id}|${merkstaveCount}`,
    spreadId: params.spreadId,
    aettTheme: aettThemeMap[dominantAett],
    leadLabel: `${lead.rune.glyph} ${lead.rune.nameZh}（${lead.orientation}）`,
    leadPlain: lead.activePlain,
    finalLabel: `${finalRune.rune.glyph} ${finalRune.rune.nameZh}（${finalRune.orientation}）`,
    merkstaveCount,
  });

  const actionChecklist = Array.from(
    new Set(drawn.map((d) => `${d.rune.glyph} ${d.rune.nameEn}：${d.rune.actionAdvice}`))
  ).slice(0, 3);

  return {
    spreadId: params.spreadId,
    spreadName: spread.name,
    question: cleanQ,
    seed,
    castTime,
    allowMerkstave,
    drawn,
    aettCounts,
    dominantAett,
    elementCounts,
    merkstaveCount,
    overallScore: avgScore,
    tendency,
    choiceComparison,
    pairSynergies,
    eastWestLinkNote: linkParts.join(" "),
    synthesisVerdict,
    actionChecklist,
  };
}

export function castRunes(input: {
  spreadId: RuneSpreadId;
  question: string;
  seed?: string;
  allowMerkstave?: boolean;
  baziXiYong?: ElementName[];
  birthRuneId?: string;
}): RuneSpreadResult {
  const spread = RUNE_SPREAD_META[input.spreadId] || RUNE_SPREAD_META.norns;
  const cleanQ = input.question.trim() || "此刻最需要洞察的局勢走向與行動策略？";
  const allowMerkstave = input.allowMerkstave !== false;
  const seed = input.seed?.trim() || generateEntropySeed();
  const rng = mulberry32(xmur3(`${seed}|${input.spreadId}|${cleanQ}`)());

  // Fisher-Yates shuffle on authentic 24 Elder Futhark pool
  const pool = [...ELDER_FUTHARK_24];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // Deterministic non-overlapping scatter positions for Casting Cloth mode
  const placedPoints: Array<{ x: number; y: number }> = [];
  const nextClothPlacement = (idx: number) => {
    let bestX = 50;
    let bestY = 50;
    for (let attempt = 0; attempt < 28; attempt++) {
      // Polar sampling inside radius 34% so stones stay well inside circular cloth
      const r = idx === 0 && attempt < 6 ? 4 + rng() * 11 : 10 + Math.sqrt(rng()) * 25;
      const theta = rng() * Math.PI * 2;
      const cx = Math.round((50 + Math.cos(theta) * r) * 10) / 10;
      const cy = Math.round((50 + Math.sin(theta) * r) * 10) / 10;
      const tooClose = placedPoints.some((pt) => Math.hypot(pt.x - cx, pt.y - cy) < 17);
      bestX = cx;
      bestY = cy;
      if (!tooClose) break;
    }
    placedPoints.push({ x: bestX, y: bestY });
    const dist = Math.hypot(bestX - 50, bestY - 50);
    const clothRing: DrawnRuneItem["clothRing"] =
      dist <= 15 ? "內環核心" : dist <= 26 ? "中環運作" : "外環環境";
    const clothAngle = Math.round((rng() - 0.5) * 44);
    return { clothX: bestX, clothY: bestY, clothAngle, clothRing };
  };

  const drawn: DrawnRuneItem[] = spread.slots.map((slot, idx) => {
    const rune = pool[idx];
    let orientation: DrawnRuneItem["orientation"] = "正位";
    if (!rune.reversible) {
      orientation = "對稱不可逆";
    } else if (allowMerkstave && rng() < 0.32) {
      orientation = "逆位";
    }

    const isRev = orientation === "逆位";
    const clothMeta = input.spreadId === "casting_cloth" ? nextClothPlacement(idx) : undefined;
    return {
      positionIndex: idx + 1,
      positionLabel: clothMeta ? `${slot.label} · ${clothMeta.clothRing}` : slot.label,
      positionDesc: clothMeta
        ? clothMeta.clothRing === "內環核心"
          ? "落於符布最中央內環，代表此刻最直接、不可迴避的核心主題"
          : clothMeta.clothRing === "中環運作"
          ? "落於符布中環，代表正在發酵的行動動能與近期互動過程"
          : "落於符布外環，代表外在環境氛圍、遠期影響或背景條件"
        : slot.desc,
      rune,
      orientation,
      activeKeywords: isRev ? rune.merkstaveKeywords : rune.uprightKeywords,
      activePlain: isRev ? rune.merkstavePlain : rune.uprightPlain,
      ...(clothMeta || {}),
    };
  });

  return buildRuneSpreadResult({
    spreadId: input.spreadId,
    question: cleanQ,
    seed,
    allowMerkstave,
    drawn,
    baziXiYong: input.baziXiYong,
    birthRuneId: input.birthRuneId,
  });
}

/**
 * Evaluate physically drawn rune stones (實體符石手動排盤反查)
 * Respects authentic 15-Reversible vs 9-Symmetrical rules automatically.
 */
export function evaluateManualRunes(input: {
  spreadId: RuneSpreadId;
  question: string;
  picks: Array<{ runeId: string; reversed?: boolean }>;
  baziXiYong?: ElementName[];
  birthRuneId?: string;
}): RuneSpreadResult {
  const spread = RUNE_SPREAD_META[input.spreadId] || RUNE_SPREAD_META.norns;
  const byId = new Map(ELDER_FUTHARK_24.map((r) => [r.id, r]));
  const usedIds = new Set<string>();

  const drawn: DrawnRuneItem[] = spread.slots.map((slot, idx) => {
    const pick = input.picks[idx];
    const requested = pick ? byId.get(pick.runeId) : undefined;
    const rune =
      requested && !usedIds.has(requested.id)
        ? requested
        : ELDER_FUTHARK_24.find((r) => !usedIds.has(r.id)) || ELDER_FUTHARK_24[idx % ELDER_FUTHARK_24.length];
    usedIds.add(rune.id);
    const orientation: DrawnRuneItem["orientation"] = !rune.reversible
      ? "對稱不可逆"
      : pick?.reversed
      ? "逆位"
      : "正位";
    const isRev = orientation === "逆位";
    const presetCloth = [
      { clothX: 50, clothY: 48, clothAngle: -6, clothRing: "內環核心" as const },
      { clothX: 30, clothY: 34, clothAngle: 12, clothRing: "中環運作" as const },
      { clothX: 70, clothY: 36, clothAngle: -10, clothRing: "中環運作" as const },
      { clothX: 33, clothY: 69, clothAngle: 14, clothRing: "外環環境" as const },
      { clothX: 69, clothY: 67, clothAngle: -12, clothRing: "外環環境" as const },
    ][idx];
    const clothMeta = input.spreadId === "casting_cloth" ? presetCloth : undefined;
    return {
      positionIndex: idx + 1,
      positionLabel: clothMeta ? `${slot.label} · ${clothMeta.clothRing}` : slot.label,
      positionDesc: slot.desc,
      rune,
      orientation,
      activeKeywords: isRev ? rune.merkstaveKeywords : rune.uprightKeywords,
      activePlain: isRev ? rune.merkstavePlain : rune.uprightPlain,
      ...(clothMeta || {}),
    };
  });

  const seedTag = `manual-${drawn.map((d) => `${d.rune.index}${d.orientation === "逆位" ? "r" : ""}`).join("-")}`;
  return buildRuneSpreadResult({
    spreadId: input.spreadId,
    question: input.question,
    seed: seedTag,
    allowMerkstave: true,
    drawn,
    baziXiYong: input.baziXiYong,
    birthRuneId: input.birthRuneId,
  });
}

// =============================================================================
// 3. Multi-Dialect Runic Transliterator (Riimut / Runify / Rune-Converter Standard)
// =============================================================================
export type RunicDialect = "elder" | "younger" | "futhorc";
export type RunicSeparator = "double" | "single" | "cross" | "space";

export interface RunicTransliterationResult {
  dialect: RunicDialect;
  dialectLabel: string;
  input: string;
  runicText: string;
  latinBack: string;
  matchedRunes: RuneDefinition[];
}

const SEPARATOR_CHAR: Record<RunicSeparator, string> = {
  double: "᛬",
  single: "᛫",
  cross: "᛭",
  space: " ",
};

const ELDER_DIGRAPHS: [string, string][] = [
  ["th", "ᚦ"],
  ["ng", "ᛜ"],
  ["ei", "ᛇ"],
  ["ae", "ᚨ"],
  ["ch", "ᚲ"],
  ["sh", "ᛋ"],
];

const ELDER_SINGLE: Record<string, string> = {
  a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ",
  i: "ᛁ", j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ", p: "ᛈ",
  q: "ᚲ", r: "ᚱ", s: "ᛋ", t: "ᛏ", u: "ᚢ", v: "ᚠ", w: "ᚹ", x: "ᚲᛋ",
  y: "ᛃ", z: "ᛉ", þ: "ᚦ", ð: "ᚦ", æ: "ᚨ", ö: "ᛟ", ø: "ᛟ",
};

const YOUNGER_DIGRAPHS: [string, string][] = [
  ["th", "ᚦ"],
  ["ng", "ᚾᚴ"],
  ["au", "ᛅᚢ"],
];

const YOUNGER_SINGLE: Record<string, string> = {
  a: "ᛅ", b: "ᛒ", c: "ᚴ", d: "ᛏ", e: "ᛁ", f: "ᚠ", g: "ᚴ", h: "ᚼ",
  i: "ᛁ", j: "ᛁ", k: "ᚴ", l: "ᛚ", m: "ᛘ", n: "ᚾ", o: "ᚢ", p: "ᛒ",
  q: "ᚴ", r: "ᚱ", s: "ᛋ", t: "ᛏ", u: "ᚢ", v: "ᚢ", w: "ᚢ", x: "ᚴᛋ",
  y: "ᚢ", z: "ᛦ", þ: "ᚦ", ð: "ᚦ", æ: "ᛅ", ö: "ᚢ", ø: "ᚢ",
};

const FUTHORC_DIGRAPHS: [string, string][] = [
  ["th", "ᚦ"],
  ["ng", "ᛝ"],
  ["ea", "ᛠ"],
  ["eo", "ᛇ"],
  ["ae", "ᚫ"],
  ["oe", "ᛟ"],
];

const FUTHORC_SINGLE: Record<string, string> = {
  a: "ᚪ", b: "ᛒ", c: "ᚳ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚻ",
  i: "ᛁ", j: "ᛄ", k: "ᚳ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᚩ", p: "ᛈ",
  q: "ᚳ", r: "ᚱ", s: "ᛋ", t: "ᛏ", u: "ᚢ", v: "ᚠ", w: "ᚹ", x: "ᛉ",
  y: "ᚣ", z: "ᛋ", þ: "ᚦ", ð: "ᚦ", æ: "ᚫ",
};

const RUNE_TO_LATIN_MAP: Record<string, string> = {
  "ᚠ": "f", "ᚢ": "u", "ᚦ": "th", "ᚨ": "a", "ᚩ": "o", "ᚪ": "a", "ᚫ": "ae",
  "ᚱ": "r", "ᚲ": "k", "ᚳ": "c", "ᚴ": "k", "ᚷ": "g", "ᚹ": "w", "ᚺ": "h",
  "ᚻ": "h", "ᚼ": "h", "ᚾ": "n", "ᛁ": "i", "ᛃ": "j", "ᛄ": "j", "ᛅ": "a",
  "ᛇ": "ei", "ᛈ": "p", "ᛉ": "z", "ᛊ": "s", "ᛋ": "s", "ᛏ": "t", "ᛒ": "b",
  "ᛖ": "e", "ᛗ": "m", "ᛘ": "m", "ᛚ": "l", "ᛜ": "ng", "ᛝ": "ng", "ᛞ": "d",
  "ᛟ": "o", "ᛠ": "ea", "ᚣ": "y", "ᛦ": "r", "᛬": " ", "᛫": " ", "᛭": ". ",
};

const OLD_NORSE_ACCENT_FOLD: Record<string, string> = {
  á: "a", à: "a", â: "a", ä: "a", å: "a", ā: "a",
  é: "e", è: "e", ê: "e", ë: "e", ē: "e",
  í: "i", ì: "i", î: "i", ï: "i", ī: "i",
  ó: "o", ò: "o", ô: "o", ō: "o", ǫ: "o",
  ú: "u", ù: "u", û: "u", ü: "u", ū: "u",
  ý: "y", ÿ: "y", ȳ: "y",
};

const RUNE_BY_GLYPH = new Map<string, RuneDefinition>([
  ...ELDER_FUTHARK_24.map((r) => [r.glyph, r] as [string, RuneDefinition]),
  ["ᛊ", ELDER_FUTHARK_24[15]], // Archaic Kylver 4-stroke Sowilo variant ᛊ -> ᛋ
  ["ᛋ", ELDER_FUTHARK_24[15]],
  // Younger Futhark & Anglo-Saxon Futhorc cognate mappings to their Elder Futhark root
  ["ᛅ", ELDER_FUTHARK_24[3]],  // Younger Ár/Áss -> Ansuz
  ["ᚴ", ELDER_FUTHARK_24[5]],  // Younger Kaun -> Kenaz
  ["ᚼ", ELDER_FUTHARK_24[8]],  // Younger Hagall -> Hagalaz
  ["ᛘ", ELDER_FUTHARK_24[19]], // Younger Maðr -> Mannaz
  ["ᛦ", ELDER_FUTHARK_24[14]], // Younger Ýr (-R) -> Algiz
  ["ᚪ", ELDER_FUTHARK_24[3]],  // Futhorc Āc -> Ansuz
  ["ᚫ", ELDER_FUTHARK_24[3]],  // Futhorc Æsc -> Ansuz
  ["ᚩ", ELDER_FUTHARK_24[3]],  // Futhorc Ōs -> Ansuz
  ["ᚳ", ELDER_FUTHARK_24[5]],  // Futhorc Cēn -> Kenaz
  ["ᚻ", ELDER_FUTHARK_24[8]],  // Futhorc Hægl -> Hagalaz
  ["ᛄ", ELDER_FUTHARK_24[11]], // Futhorc Gēr -> Jera
  ["ᛝ", ELDER_FUTHARK_24[21]], // Futhorc Ing -> Ingwaz
  ["ᛠ", ELDER_FUTHARK_24[18]], // Futhorc Ēar -> Ehwaz
  ["ᚣ", ELDER_FUTHARK_24[1]],  // Futhorc Ȳr -> Uruz
]);

export function decodeRunesToLatin(runicInput: string): string {
  let out = "";
  for (const ch of Array.from(runicInput)) {
    out += RUNE_TO_LATIN_MAP[ch] ?? ch;
  }
  return out.replace(/\s+/g, " ").trim();
}

export function transliterateToRunes(
  text: string,
  options?: {
    dialect?: RunicDialect;
    phonetic?: boolean;
    separator?: RunicSeparator;
  }
): RunicTransliterationResult {
  const dialect = options?.dialect ?? "elder";
  const phonetic = options?.phonetic !== false;
  const sepChar = SEPARATOR_CHAR[options?.separator ?? "double"];

  const dialectLabelMap: Record<RunicDialect, string> = {
    elder: "古弗薩克 24 符（Elder Futhark · 西元 2–8 世紀）",
    younger: "維京小弗薩克 16 符（Younger Futhark · 維京時代）",
    futhorc: "盎格魯-撒克遜（Anglo-Saxon Futhorc · 5–11 世紀）",
  };

  const digraphs =
    dialect === "elder"
      ? ELDER_DIGRAPHS
      : dialect === "younger"
      ? YOUNGER_DIGRAPHS
      : FUTHORC_DIGRAPHS;
  const singles =
    dialect === "elder"
      ? ELDER_SINGLE
      : dialect === "younger"
      ? YOUNGER_SINGLE
      : FUTHORC_SINGLE;

  const lower = Array.from(text.trim().toLowerCase())
    .map((ch) => OLD_NORSE_ACCENT_FOLD[ch] ?? ch)
    .join("");
  let runic = "";
  let i = 0;
  while (i < lower.length) {
    const ch = lower[i];
    if (ch === " ") {
      if (!runic.endsWith(sepChar)) runic += sepChar;
      i += 1;
      continue;
    }
    if (ch === "." || ch === "," || ch === "!" || ch === "?") {
      runic += "᛭";
      i += 1;
      continue;
    }
    if (phonetic && i + 1 < lower.length) {
      const pair = lower.slice(i, i + 2);
      const hit = digraphs.find(([k]) => k === pair);
      if (hit) {
        runic += hit[1];
        i += 2;
        continue;
      }
    }
    runic += singles[ch] ?? ch;
    i += 1;
  }

  // Extract unique Elder Futhark runes present for energetic reading
  const seen = new Set<string>();
  const matchedRunes: RuneDefinition[] = [];
  for (const glyph of Array.from(runic)) {
    const def = RUNE_BY_GLYPH.get(glyph);
    if (def && !seen.has(def.id)) {
      seen.add(def.id);
      matchedRunes.push(def);
    }
  }

  return {
    dialect,
    dialectLabel: dialectLabelMap[dialect],
    input: text,
    runicText: runic,
    latinBack: decodeRunesToLatin(runic),
    matchedRunes,
  };
}

/**
 * Epigraphic Mitered Calligraphic Polygon Builder for Elder Futhark Runes (viewBox 0 0 60 90)
 *
 * Converts centerline `svgPaths` into seamless, true-mitered carved-stone filled contours:
 * - Angle-modulated chisel stroke thickness: vertical staves ~1.11x (3.55px at base 3.2),
 *   45° diagonals ~0.90x (2.87px), shallow 30° twigs ~0.82x (2.63px) — authentic broad-chisel contrast
 * - True 2x2 offset-ray miter intersections at every bend (zero octagon nubs, zero step bumps!)
 * - Clean subtle Nordic chisel-wedge finish on vertical stave terminals (no cartoonish dumbbell flare)
 * - Guaranteed non-zero 2D filled contours for every rune (100% immune to Isa filter clipping)
 */
export function buildChiseledRunePaths(svgPaths: string[], baseWidth = 3.2): string[] {
  type Pt = { x: number; y: number };
  type Polyline = { pts: Pt[]; closed: boolean };

  const polylines: Polyline[] = [];

  for (const d of svgPaths) {
    const tokens = d
      .replace(/([MLZ])/gi, " $1 ")
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean);
    let i = 0;
    let cmd = "";
    let cur: Pt[] = [];
    const flush = (closed: boolean) => {
      if (cur.length >= 2) {
        // Remove duplicate closing point when closed
        if (closed && Math.hypot(cur[0].x - cur[cur.length - 1].x, cur[0].y - cur[cur.length - 1].y) < 0.25) {
          cur.pop();
        }
        if (cur.length >= 2) polylines.push({ pts: cur, closed });
      }
      cur = [];
    };

    while (i < tokens.length) {
      const tk = tokens[i];
      if (tk === "M" || tk === "L" || tk === "Z") {
        if (tk === "M" && cur.length > 0) flush(false);
        if (tk === "Z") flush(true);
        cmd = tk;
        i += 1;
        continue;
      }
      if ((cmd === "M" || cmd === "L") && i + 1 < tokens.length) {
        const nx = Number(tokens[i]);
        const ny = Number(tokens[i + 1]);
        if (Number.isFinite(nx) && Number.isFinite(ny)) {
          const prev = cur[cur.length - 1];
          if (!prev || Math.hypot(nx - prev.x, ny - prev.y) > 0.25) {
            cur.push({ x: nx, y: ny });
          }
          if (cmd === "M") cmd = "L";
        }
        i += 2;
      } else {
        i += 1;
      }
    }
    if (cur.length > 0) flush(false);
  }

  // Flat-chisel calligraphic half-width as a smooth function of stroke angle relative to vertical axis
  const segGeom = (a: Pt, b: Pt) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const absSin = Math.abs(uy);
    // Vertical stave = 0.555 * baseWidth (full 1.11x), 45° = 0.448 (0.90x), 30° = 0.411 (0.82x)
    const halfW = baseWidth * (0.39 + 0.165 * absSin * absSin * absSin);
    const isVertical = Math.abs(dx) <= 1.2 && Math.abs(dy) >= 24;
    return { a, b, dx, dy, len, ux, uy, nx, ny, halfW, isVertical };
  };

  // Exact intersection of two offset lines: (p1 + t*d1) & (p2 + s*d2), with clean miter clamp
  const intersectMiter = (
    vertex: Pt,
    p1: Pt,
    d1: Pt,
    p2: Pt,
    d2: Pt,
    maxDist: number,
  ): Pt[] => {
    const cross = d1.x * d2.y - d1.y * d2.x;
    if (Math.abs(cross) < 1e-4) {
      return [{ x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 }];
    }
    const rx = p2.x - p1.x;
    const ry = p2.y - p1.y;
    const t = (rx * d2.y - ry * d2.x) / cross;
    const ix = p1.x + t * d1.x;
    const iy = p1.y + t * d1.y;
    const dist = Math.hypot(ix - vertex.x, iy - vertex.y);
    if (dist <= maxDist) {
      return [{ x: ix, y: iy }];
    }
    // Crisp bevel clip when acute angle exceeds miterLimit
    const scale = maxDist / dist;
    const bx = vertex.x + (ix - vertex.x) * scale;
    const by = vertex.y + (iy - vertex.y) * scale;
    // Project onto bevel plane perpendicular to vertex->intersection
    const mx = (ix - vertex.x) / dist;
    const my = (iy - vertex.y) / dist;
    const clipRay = (p: Pt, d: Pt): Pt => {
      const denom = d.x * mx + d.y * my;
      if (Math.abs(denom) < 1e-4) return p;
      const k = ((bx - p.x) * mx + (by - p.y) * my) / denom;
      return { x: p.x + k * d.x, y: p.y + k * d.y };
    };
    return [clipRay(p1, d1), clipRay(p2, d2)];
  };

  // Check if an open endpoint touches another polyline's interior (e.g., Fehu/Thurisaz/Algiz branch anchor)
  const touchesOtherPolyline = (pt: Pt, selfPolyIdx: number): boolean => {
    for (let pi = 0; pi < polylines.length; pi++) {
      if (pi === selfPolyIdx) continue;
      const pl = polylines[pi];
      const n = pl.closed ? pl.pts.length : pl.pts.length - 1;
      for (let s = 0; s < n; s++) {
        const a = pl.pts[s];
        const b = pl.pts[(s + 1) % pl.pts.length];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lenSq = dx * dx + dy * dy;
        if (lenSq < 0.1) continue;
        const t = Math.max(0, Math.min(1, ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / lenSq));
        if (Math.hypot(pt.x - (a.x + t * dx), pt.y - (a.y + t * dy)) <= 1.2) return true;
      }
    }
    return false;
  };

  const out: string[] = [];
  const fmt = (p: Pt) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;

  polylines.forEach((pl, polyIdx) => {
    const pts = pl.pts;
    const segCount = pl.closed ? pts.length : pts.length - 1;
    const segs = Array.from({ length: segCount }, (_, s) =>
      segGeom(pts[s], pts[(s + 1) % pts.length]),
    );

    if (pl.closed) {
      const leftRing: Pt[] = [];
      const rightRing: Pt[] = [];
      for (let k = 0; k < segCount; k++) {
        const prev = segs[(k - 1 + segCount) % segCount];
        const curr = segs[k];
        const v = pts[k];
        const maxMiter = Math.max(prev.halfW, curr.halfW) * 2.55;
        const lPts = intersectMiter(
          v,
          { x: v.x + prev.nx * prev.halfW, y: v.y + prev.ny * prev.halfW },
          { x: prev.ux, y: prev.uy },
          { x: v.x + curr.nx * curr.halfW, y: v.y + curr.ny * curr.halfW },
          { x: curr.ux, y: curr.uy },
          maxMiter,
        );
        const rPts = intersectMiter(
          v,
          { x: v.x - prev.nx * prev.halfW, y: v.y - prev.ny * prev.halfW },
          { x: prev.ux, y: prev.uy },
          { x: v.x - curr.nx * curr.halfW, y: v.y - curr.ny * curr.halfW },
          { x: curr.ux, y: curr.uy },
          maxMiter,
        );
        leftRing.push(...lPts);
        rightRing.push(...rPts);
      }
      // Single closed contour with evenodd/nonzero hole (outer clockwise, inner counter-clockwise)
      const outer = `M ${leftRing.map(fmt).join(" L ")} Z`;
      const inner = `M ${rightRing.reverse().map(fmt).join(" L ")} Z`;
      out.push(`${outer} ${inner}`);
      return;
    }

    // Open polyline: build continuous left edge (start -> end) + reversed right edge (end -> start)
    const leftEdge: Pt[] = [];
    const rightEdge: Pt[] = [];

    // Start terminal
    const first = segs[0];
    const startAnchored = touchesOtherPolyline(first.a, polyIdx);
    const startFlare = !startAnchored && first.isVertical ? first.halfW * 1.14 : first.halfW;
    const startBevel = !startAnchored && first.isVertical ? 0.35 : 0;
    leftEdge.push({
      x: first.a.x - first.ux * startBevel + first.nx * startFlare,
      y: first.a.y - first.uy * startBevel + first.ny * startFlare,
    });
    rightEdge.push({
      x: first.a.x + first.ux * startBevel - first.nx * startFlare,
      y: first.a.y + first.uy * startBevel - first.ny * startFlare,
    });
    if (!startAnchored && first.isVertical && first.len > 14) {
      const fd = Math.min(4.2, first.len * 0.14);
      leftEdge.push({
        x: first.a.x + first.ux * fd + first.nx * first.halfW,
        y: first.a.y + first.uy * fd + first.ny * first.halfW,
      });
      rightEdge.push({
        x: first.a.x + first.ux * fd - first.nx * first.halfW,
        y: first.a.y + first.uy * fd - first.ny * first.halfW,
      });
    }

    // Interior vertices: exact razor-sharp offset-ray miter intersections
    for (let k = 1; k < pts.length - 1; k++) {
      const prev = segs[k - 1];
      const curr = segs[k];
      const v = pts[k];
      const maxMiter = Math.max(prev.halfW, curr.halfW) * 2.55;
      leftEdge.push(
        ...intersectMiter(
          v,
          { x: v.x + prev.nx * prev.halfW, y: v.y + prev.ny * prev.halfW },
          { x: prev.ux, y: prev.uy },
          { x: v.x + curr.nx * curr.halfW, y: v.y + curr.ny * curr.halfW },
          { x: curr.ux, y: curr.uy },
          maxMiter,
        ),
      );
      rightEdge.push(
        ...intersectMiter(
          v,
          { x: v.x - prev.nx * prev.halfW, y: v.y - prev.ny * prev.halfW },
          { x: prev.ux, y: prev.uy },
          { x: v.x - curr.nx * curr.halfW, y: v.y - curr.ny * curr.halfW },
          { x: curr.ux, y: curr.uy },
          maxMiter,
        ),
      );
    }

    // End terminal
    const last = segs[segs.length - 1];
    const endAnchored = touchesOtherPolyline(last.b, polyIdx);
    const endFlare = !endAnchored && last.isVertical ? last.halfW * 1.14 : last.halfW;
    const endBevel = !endAnchored && last.isVertical ? 0.35 : 0;
    if (!endAnchored && last.isVertical && last.len > 14) {
      const fd = Math.min(4.2, last.len * 0.14);
      leftEdge.push({
        x: last.b.x - last.ux * fd + last.nx * last.halfW,
        y: last.b.y - last.uy * fd + last.ny * last.halfW,
      });
      rightEdge.push({
        x: last.b.x - last.ux * fd - last.nx * last.halfW,
        y: last.b.y - last.uy * fd - last.ny * last.halfW,
      });
    }
    leftEdge.push({
      x: last.b.x + last.ux * endBevel + last.nx * endFlare,
      y: last.b.y + last.uy * endBevel + last.ny * endFlare,
    });
    rightEdge.push({
      x: last.b.x - last.ux * endBevel - last.nx * endFlare,
      y: last.b.y - last.uy * endBevel - last.ny * endFlare,
    });

    const contour = [...leftEdge, ...rightEdge.reverse()];
    out.push(`M ${contour.map(fmt).join(" L ")} Z`);
  });

  return out;
}


// =============================================================================
// 5. Old Norse Phonetic Pronunciation Map (Web Speech API) & Oracle Report Builder
// =============================================================================
export const RUNE_PRONUNCIATION_MAP: Record<
  string,
  { speechText: string; phonetic: string }
> = {
  fehu: { speechText: "Fay-hoo", phonetic: "/ˈfe.hu/" },
  uruz: { speechText: "Oo-rooz", phonetic: "/ˈuː.ruz/" },
  thurisaz: { speechText: "Thoo-ree-sahs", phonetic: "/ˈθu.ri.saz/" },
  ansuz: { speechText: "Ahn-sooz", phonetic: "/ˈan.suz/" },
  raidho: { speechText: "Rye-thoh", phonetic: "/ˈrai.ðoː/" },
  kenaz: { speechText: "Kay-nahz", phonetic: "/ˈke.naz/" },
  gebo: { speechText: "Gay-boh", phonetic: "/ˈɡe.boː/" },
  wunjo: { speechText: "Woon-yoh", phonetic: "/ˈwun.joː/" },
  hagalaz: { speechText: "Hah-gah-lahz", phonetic: "/ˈha.ɡa.laz/" },
  nauthiz: { speechText: "Now-theez", phonetic: "/ˈnau.θiz/" },
  isa: { speechText: "Ee-sah", phonetic: "/ˈiː.sa/" },
  jera: { speechText: "Yay-rah", phonetic: "/ˈjeː.ra/" },
  eihwaz: { speechText: "Eye-wahz", phonetic: "/ˈei.waz/" },
  perthro: { speechText: "Pair-throh", phonetic: "/ˈper.θroː/" },
  algiz: { speechText: "Ahl-geez", phonetic: "/ˈal.ɡiz/" },
  sowilo: { speechText: "Soh-wee-loh", phonetic: "/ˈsoː.wi.loː/" },
  tiwaz: { speechText: "Tee-wahz", phonetic: "/ˈtiː.waz/" },
  berkano: { speechText: "Bair-kah-noh", phonetic: "/ˈber.ka.noː/" },
  ehwaz: { speechText: "Ay-wahz", phonetic: "/ˈe.waz/" },
  mannaz: { speechText: "Mahn-nahz", phonetic: "/ˈman.naz/" },
  laguz: { speechText: "Lah-gooz", phonetic: "/ˈla.ɡuz/" },
  ingwaz: { speechText: "Ing-wahz", phonetic: "/ˈiŋ.ɡwaz/" },
  dagaz: { speechText: "Dah-gahz", phonetic: "/ˈda.ɡaz/" },
  othala: { speechText: "Oh-thah-lah", phonetic: "/ˈoː.θa.la/" },
};

export function buildRuneReadingCopyText(result: RuneSpreadResult): string {
  const lines: string[] = [
    `【GENSHU 玄樞・古弗薩克盧恩神諭報告】`,
    `牌陣：${result.spreadName}`,
    `占問：${result.question}`,
    `抽石編號：${result.seed} ｜ 時間：${result.castTime}`,
    `綜合能量：${result.overallScore} 分（${result.tendency}）｜ 主導符組：${result.dominantAett}`,
    ``,
    `一、各符位神諭解碼`,
  ];

  for (const item of result.drawn) {
    lines.push(
      `• ${item.positionLabel}：${item.rune.glyph} ${item.rune.nameEn} ${item.rune.nameZh}（${item.orientation}｜${item.rune.aett}・${item.rune.element}象）`
    );
    lines.push(`  古北歐原義：${item.rune.oldNorseMeaning}`);
    if (item.rune.modernTheme) {
      lines.push(`  現代延伸意象：${item.rune.modernTheme}`);
    }
    lines.push(`  關鍵詞：${item.activeKeywords.join("、")}`);
    lines.push(`  解讀：${item.activePlain}`);
    lines.push(`  古詩：「${item.rune.runePoem}」`);
  }

  if (result.choiceComparison) {
    lines.push(``);
    lines.push(`二、二選一能量對照`);
    lines.push(
      `結論：${result.choiceComparison.verdict}（選項 A ${result.choiceComparison.optionAScore} 分 vs 選項 B ${result.choiceComparison.optionBScore} 分，分差 ${result.choiceComparison.margin}）`
    );
    lines.push(`• ${result.choiceComparison.optionASummary}`);
    lines.push(`• ${result.choiceComparison.optionBSummary}`);
    lines.push(`• 定調建議：${result.choiceComparison.tieBreakAdvice}`);
  }

  lines.push(``);
  lines.push(`三、全陣總論與三組 Ætt 分布`);
  lines.push(result.synthesisVerdict);
  lines.push(
    `三組分布：弗雷亞 ${result.aettCounts["弗雷亞之組"]} ｜ 海姆達爾 ${result.aettCounts["海姆達爾之組"]} ｜ 提爾 ${result.aettCounts["提爾之組"]}`
  );
  lines.push(
    `四象分布：火 ${result.elementCounts["火"]} ｜ 土 ${result.elementCounts["土"]} ｜ 風 ${result.elementCounts["風"]} ｜ 水 ${result.elementCounts["水"]}`
  );

  if (result.pairSynergies && result.pairSynergies.length > 0) {
    lines.push(``);
    lines.push(`四、雙符組合神諭`);
    for (const syn of result.pairSynergies) {
      lines.push(`• ${syn.pairLabel}（${syn.title}）：${syn.insight}`);
    }
  }

  if (result.eastWestLinkNote) {
    lines.push(``);
    lines.push(`五、東西跨系統連動：${result.eastWestLinkNote}`);
  }

  lines.push(``);
  lines.push(`六、可逆小步行動清單`);
  result.actionChecklist.forEach((act, idx) => {
    lines.push(`${idx + 1}. ${act}`);
  });

  return lines.join("\n");
}
