/**
 * MingLi Studio — Unified MCP 2026 & Commercial Developer Tool Manifest
 *
 * Inspired by hhszzzz/taibu (MCP 2026-07-28) & openfate-ai/openfate-mcp:
 * Single-source-of-truth tool manifest + deterministic executor reusing the exact same
 * TypeScript engines that power our Web UI (zero duplicated calculation logic).
 */

import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { searchUnifiedKnowledge } from "@/lib/data/unifiedKnowledgeRegistry";
import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "@/lib/data/daoistMetaphysicsDB";
import { computeDailyAlmanacDeep } from "@/lib/engines/almanacDeepEngine";
import { calculateBazi } from "@/lib/engines/baziEngine";
import { analyzeBaziBranchInteractions } from "@/lib/engines/baziInteractionsEngine";
import { buildDaYunDrilldown } from "@/lib/engines/baziLuckDrilldownEngine";
import type { BaziResult } from "@/lib/types";
import { reverseLookupBaziDates } from "@/lib/engines/baziReverseLookupEngine";
import { calculateZiWeiStressHeatmap } from "@/lib/engines/ziweiStressHeatmapEngine";
import {
  calculateAuspiciousDays,
  calculateCompatibility,
  runUnifiedAnalysis,
} from "@/lib/engines/multiSystemEngine";
import type { BirthInput, BirthTimeConvention, ElementName } from "@/lib/types";
import { taipeiDateParts } from "@/lib/utils/taipeiTime";

export const MCP_PROTOCOL_VERSION = "2026-07-28";

export interface McpToolAnnotations {
  title: string;
  readOnlyHint: boolean;
  destructiveHint: boolean;
  idempotentHint: boolean;
  openWorldHint: boolean;
}

export interface McpToolDefinition {
  name: string;
  title: string;
  description: string;
  annotations: McpToolAnnotations;
  inputSchema: Record<string, unknown>;
}

const READ_ONLY_DETERMINISTIC = (title: string): McpToolAnnotations => ({
  title,
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
});

export const MCP_TOOLS_MANIFEST: McpToolDefinition[] = [
  {
    name: "mingli_analyze_full",
    title: "Unified 10-System East-West Synthesis",
    annotations: READ_ONLY_DETERMINISTIC("Unified 10-System East-West Synthesis"),
    description:
      "Run full deterministic 10-system East-West synthesis (BaZi + ZiWei + Western Natal + Human Design + Tarot + Vedic + Numerology/Runes + Nameology + Qimen + FengShui) and return Human Operating Manual + 6x10 cross-verification.",
    inputSchema: {
      type: "object",
      required: ["date", "time", "gender"],
      properties: {
        name: { type: "string", description: "Optional user name for Nameology & personalized manual" },
        date: { type: "string", description: "Solar birth date YYYY-MM-DD" },
        time: { type: "string", description: "Birth time HH:MM (24h)" },
        gender: { type: "string", enum: ["male", "female"] },
        longitude: { type: "number", default: 121.56, description: "Birthplace longitude for True Solar Time" },
        latitude: { type: "number", default: 25.03 },
        timezoneOffset: { type: "number", default: 8 },
        targetYear: { type: "number", description: "Optional target annual transit year" },
        unknownTime: { type: "boolean", default: false },
        timeConvention: {
          type: "string",
          enum: ["true_solar", "stated", "clock"],
          default: "true_solar",
          description: "Birth time convention (BaziQA v2.3.0): true_solar (default), stated (historical DST-adjusted standard time), or clock (raw civil time)",
        },
        siHuaSchool: {
          type: "string",
          enum: ["zhongzhou", "quanshu"],
          default: "zhongzhou",
          description: "Optional ZiWei natal SiHua school. Default zhongzhou (壬梁紫左武); quanshu uses 壬梁紫府武.",
        },
        detailLevel: {
          type: "string",
          enum: ["thin", "focused", "full"],
          default: "full",
          description: "Payload density (BaziQA v2.3.0 anti-noise): thin (core pillars + dominant annual trigger), focused (domain-pruned), or full (10-system synthesis)",
        },
        focusDomain: {
          type: "string",
          enum: ["all", "career", "wealth", "marriage", "health", "annual", "personality"],
          default: "all",
          description: "Optional domain focus to extract targeted ZiWei palace, ranked DaYun × LiuNian trigger, and counterfactual guard",
        },
      },
    },
  },
  {
    name: "mingli_bazi_sihe",
    title: "True Solar Time BaZi & Four-Factor YongShen",
    annotations: READ_ONLY_DETERMINISTIC("True Solar Time BaZi & Four-Factor YongShen"),
    description:
      "Compute True Solar Time BaZi chart with Four-Factor YongShen Verification (BAZI_SIHE: Strength × Pattern × Climate × Flow), inter-school disagreement detection, and constructive reframing.",
    inputSchema: {
      type: "object",
      required: ["date", "time", "gender"],
      properties: {
        date: { type: "string" },
        time: { type: "string" },
        gender: { type: "string", enum: ["male", "female"] },
        longitude: { type: "number", default: 121.56 },
        timezoneOffset: { type: "number", default: 8 },
        sect: {
          type: "number",
          enum: [1, 2],
          default: 1,
          description: "Late Zi-hour sect: 1 = roll day pillar at 23:00 (default), 2 = keep day pillar until 00:00",
        },
        timeConvention: {
          type: "string",
          enum: ["true_solar", "stated", "clock"],
          default: "true_solar",
          description: "Birth time convention: true_solar (default), stated (DST-adjusted standard time), or clock (raw civil)",
        },
        targetYear: { type: "number", description: "Optional target year for ranked DaYun × LiuNian temporal trigger" },
        detailLevel: {
          type: "string",
          enum: ["thin", "focused", "full"],
          default: "full",
          description: "Payload density: thin (lean pillars + Day Master + dominant annual trigger) or full",
        },
      },
    },
  },
  {
    name: "mingli_compatibility",
    title: "Three-System Dual-Chart Compatibility",
    annotations: READ_ONLY_DETERMINISTIC("Three-System Dual-Chart Compatibility"),
    description:
      "Compute 3-System Dual-Chart Compatibility (BaZi 10-Stem & 12-Branch Complement + ZiWei 48-Palace Mutual Flying SiHua + Western 7-Planet 28-Pair Synastry) with 3 distinct relationship lenses (all/romance/business) and East-West cross-verification.",
    inputSchema: {
      type: "object",
      required: ["personA", "personB"],
      properties: {
        personA: { type: "object", required: ["date", "time", "gender"] },
        personB: { type: "object", required: ["date", "time", "gender"] },
      },
    },
  },
  {
    name: "mingli_auspicious_days",
    title: "Personalized Auspicious Timing Calendar",
    annotations: READ_ONLY_DETERMINISTIC("Personalized Auspicious Timing Calendar"),
    description:
      "Compute personalized 7-day auspicious timing calendar weighted by user's BaZi favorable elements (XiYongShen) and classical JianChu 12 officers.",
    inputSchema: {
      type: "object",
      required: ["startDate", "xiYong"],
      properties: {
        startDate: { type: "string", description: "YYYY-MM-DD" },
        xiYong: { type: "array", items: { type: "string", enum: ["木", "火", "土", "金", "水"] } },
        jiShen: { type: "array", items: { type: "string", enum: ["木", "火", "土", "金", "水"] } },
        days: { type: "number", default: 7 },
      },
    },
  },
  {
    name: "mingli_kb_search",
    title: "Classical & Narrative Canon Full-Text Search",
    annotations: READ_ONLY_DETERMINISTIC("Classical & Narrative Canon Full-Text Search"),
    description: `Search across ${KB_MANIFEST.dbFileCount} structured Eastern & Western classical canon databases (Qiongtong, Ditiansui, Sanming, ZiWei 48 SiHua, Qimen 81 Patterns, I-Ching 64, Gene Keys 64, Tarot 78).`,
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string", description: "Classical term, star, hexagram, or pattern keyword" },
        limit: { type: "number", default: 10 },
      },
    },
  },
  {
    name: "mingli_conventions",
    title: "Transparent Astronomical & School Conventions",
    annotations: READ_ONLY_DETERMINISTIC("Transparent Astronomical & School Conventions"),
    description:
      "Return the transparent astronomical, calendrical, and school conventions plus brand methodology adopted by GENSHU · 玄樞 for reproducible verification.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "mingli_huangli_daily",
    title: "Traditional Chinese Daily Almanac (Huangli)",
    annotations: READ_ONLY_DETERMINISTIC("Traditional Chinese Daily Almanac (Huangli)"),
    description:
      "Return deterministic Traditional Chinese Almanac (Huangli) telemetry for any Gregorian date: Lunar date, GanZhi pillars, solar term, Yi/Ji activities, PengZu taboos, 28 Mansions, wealth/joy/blessing directions, and personal zodiac clash check.",
    inputSchema: {
      type: "object",
      properties: {
        date: { type: "string", description: "Gregorian date YYYY-MM-DD (defaults to today)" },
        zodiac: { type: "string", description: "Optional user Chinese zodiac (鼠/牛/虎/兔/龍/蛇/馬/羊/猴/雞/狗/豬)" },
      },
    },
  },
  {
    name: "mingli_bazi_reverse_date",
    title: "BaZi Pillars to Gregorian Date Reverse Lookup",
    annotations: READ_ONLY_DETERMINISTIC("BaZi Pillars to Gregorian Date Reverse Lookup"),
    description:
      "Reverse-lookup matching Gregorian calendar dates (1900–2100) from Chinese BaZi Year, Month, Day (and optional Hour) GanZhi pillars.",
    inputSchema: {
      type: "object",
      required: ["yearPillar", "monthPillar", "dayPillar"],
      properties: {
        yearPillar: { type: "string", description: "2-char GanZhi year pillar, e.g. 壬申" },
        monthPillar: { type: "string", description: "2-char GanZhi month pillar, e.g. 戊申" },
        dayPillar: { type: "string", description: "2-char GanZhi day pillar, e.g. 癸亥" },
        hourPillar: { type: "string", description: "Optional 2-char GanZhi hour pillar, e.g. 丁巳" },
        startYear: { type: "number", default: 1900 },
        endYear: { type: "number", default: 2100 },
        limit: { type: "number", default: 12 },
      },
    },
  },
  {
    name: "mingli_intent_router",
    title: "Metaphysics Question Intent Router",
    annotations: READ_ONLY_DETERMINISTIC("Metaphysics Question Intent Router"),
    description:
      "Deterministically classify a user's question into the most appropriate GENSHU metaphysics system, web route, and MCP tool (Qimen for single tactical decisions, LiuYao for binary divination, Compatibility for relationships, Huangli for date selection, BaZi/ZiWei for life blueprint, Tarot/Runes for present-moment reflection, KB for classical lookup).",
    inputSchema: {
      type: "object",
      required: ["question"],
      properties: {
        question: { type: "string", description: "User question in Traditional Chinese or English" },
      },
    },
  },
  {
    name: "mingli_ziwei_stress_heatmap",
    title: "ZiWei Multi-Year Triple-Ji Stress Heatmap & Borrowed-Star Decay",
    annotations: READ_ONLY_DETERMINISTIC("ZiWei Multi-Year Triple-Ji Stress Heatmap"),
    description:
      "Scan 1-10 consecutive annual transits for Natal/Decadal/Yearly Hua-Ji overlap stress (>=2.5 high risk, >=1.5 watch) and compute exact borrowed-star energy decay multipliers (0.70 normal / 0.50 with opposite Sha stars) with a transparent calculation receipt.",
    inputSchema: {
      type: "object",
      required: ["date", "time", "gender"],
      properties: {
        date: { type: "string", description: "Solar birth date YYYY-MM-DD" },
        time: { type: "string", description: "Birth time HH:MM (24h)" },
        gender: { type: "string", enum: ["male", "female"] },
        longitude: { type: "number", default: 121.56 },
        latitude: { type: "number", default: 25.03 },
        timezoneOffset: { type: "number", default: 8 },
        startYear: { type: "number", description: "First year to scan (default: current year)" },
        spanYears: { type: "number", default: 5, description: "Number of consecutive years (1-10, default 5)" },
        siHuaSchool: { type: "string", enum: ["zhongzhou", "quanshu"], default: "zhongzhou" },
      },
    },
  },
  {
    name: "mingli_pattern_catalog",
    title: "GENSHU Calculation & Pattern Rule Catalog",
    annotations: READ_ONLY_DETERMINISTIC("GENSHU Calculation & Pattern Rule Catalog"),
    description:
      "Inspect GENSHU's transparent calculation conventions, ZiWei stress heatmap thresholds, borrowed-star decay rules, and supported East-West chart systems (mode: catalog).",
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          enum: ["all", "ziwei", "bazi", "western", "eastern"],
          default: "all",
        },
      },
    },
  },
];


function buildExtremeImbalanceAlert(bazi: BaziResult) {
  const pattern = bazi.dayMaster.patternName || "";
  const strength = bazi.dayMaster.strengthLabel || "";
  const biJieCluster = bazi.tenGodDistribution?.find((c) => c.key === "biJie");
  const isYangRenExtreme =
    (strength === "身極旺" || pattern.includes("刃")) &&
    (biJieCluster ? biJieCluster.pct >= 32 : bazi.dayMaster.strengthScore >= 75);
  const missingWaterDry =
    (bazi.dayMaster.element === "火" || bazi.dayMaster.element === "土" || bazi.dayMaster.element === "木") &&
    Boolean(bazi.classicalCanon?.missingStems?.some((st) => st === "壬" || st === "癸")) &&
    bazi.dayMaster.jiShen.includes("火");

  if (isYangRenExtreme) {
    return {
      triggered: true,
      type: "比劫奪財／陽刃過旺降階警示",
      note: `原局【${pattern || strength}】比劫過旺（日主強度 ${bazi.dayMaster.strengthScore}），若缺有力官殺制刃或食傷洩秀，易出現比劫奪財、學業或早運起伏與格局降階，解讀切忌單憑身強誤判為一路順遂。`,
    };
  }
  if (missingWaterDry) {
    return {
      triggered: true,
      type: "調候失衡／火炎土燥提醒",
      note: "原局火土偏燥且調候水氣不足，解盤時須優先檢視濕土／水木大運是否到位，未得調候前不宜高估體制學歷或財庫穩定度。",
    };
  }
  return {
    triggered: false,
    type: "格局中和無極端破格",
    note: "原局五行未見極端陽刃奪財或嚴重偏枯，可依四合用神與大運節奏正常推演。",
  };
}

function formatDaYunCompact(bazi: BaziResult) {
  return (bazi.daYun || []).slice(0, 8).map((dy) => ({
    startAge: dy.startAge,
    endAge: dy.endAge,
    startYear: dy.startYear,
    endYear: dy.endYear,
    ganZhi: dy.ganZhi,
    ganTenGod: dy.ganTenGod,
    favorability: dy.favorability,
  }));
}

function formatInteractionsCompact(bazi: BaziResult) {
  const report = analyzeBaziBranchInteractions(bazi.pillars.map((pl) => pl.zhi));
  return {
    severityLevel: `L${report.severitySummary.maxLevel}`,
    severitySummary: report.severitySummary,
    harmonies: report.harmonies.map((h) => ({
      kind: h.kind,
      title: h.title,
      pillars: h.pillars,
      branches: h.branches,
      element: h.element,
    })),
    tensions: report.tensions.map((t) => ({
      kind: t.kind,
      title: t.title,
      pillars: t.pillars,
      branches: t.branches,
      severityLevel: t.severityLevel,
      severityLabel: t.severityLabel,
      mitigatedBy: t.mitigatedBy,
    })),
  };
}

function normalizeBirthInput(raw: Record<string, unknown>): BirthInput {
  return {
    name: typeof raw.name === "string" ? raw.name : "緣主",
    date: String(raw.date || "1992-08-18"),
    time: String(raw.time || "09:30"),
    gender: raw.gender === "female" ? "female" : "male",
    longitude: typeof raw.longitude === "number" ? raw.longitude : 121.56,
    latitude: typeof raw.latitude === "number" ? raw.latitude : 25.03,
    timezoneOffset: typeof raw.timezoneOffset === "number" ? raw.timezoneOffset : 8,
    targetYear: typeof raw.targetYear === "number" ? raw.targetYear : new Date().getFullYear(),
    unknownTime: Boolean(raw.unknownTime),
    baziSect: raw.sect === 2 || raw.baziSect === 2 ? 2 : 1,
    timeConvention:
      raw.timeConvention === "stated" || raw.timeConvention === "clock"
        ? (raw.timeConvention as BirthTimeConvention)
        : "true_solar",
    siHuaSchool: raw.siHuaSchool === "quanshu" ? "quanshu" : raw.siHuaSchool === "zhongzhou" ? "zhongzhou" : undefined,
  };
}

function resolveTargetYearDominantTrigger(bazi: BaziResult, targetYear: number) {
  const activeDy = (bazi.daYun || []).find((dy) => targetYear >= dy.startYear && targetYear <= dy.endYear);
  if (!activeDy) return null;
  const drilldown = buildDaYunDrilldown(bazi, activeDy);
  const slot = drilldown.find((ln) => ln.year === targetYear);
  if (!slot) return null;
  return {
    year: slot.year,
    age: slot.age,
    daYunGanZhi: activeDy.ganZhi,
    annualGanZhi: slot.ganZhi,
    favorability: slot.favorability,
    score: slot.score,
    dominantTrigger: slot.dominantTrigger || null,
    temporalCompositionSummary: slot.temporalCompositionSummary || "",
    topAlerts: slot.alerts.slice(0, 3).map((a) => ({
      label: a.label,
      scope: a.scope,
      priorityScore: a.priorityScore,
      severityTier: a.severityTier,
    })),
  };
}

const DOMAIN_ZIWEI_PALACE_KEY: Record<string, string> = {
  career: "官祿",
  wealth: "財帛",
  marriage: "夫妻",
  health: "疾厄",
  personality: "命宮",
  annual: "遷移",
};

function routeMetaphysicsIntent(questionRaw: string) {
  const q = questionRaw.trim();
  const lower = q.toLowerCase();

  if (/(合盤|配對|伴侶|曖昧|合夥|結婚對象|compatibility|synastry|partner)/i.test(lower)) {
    return {
      intent: "relationship_compatibility",
      primarySystem: "雙人三系統合盤（八字 × 紫微飛星 × 西洋合盤）",
      recommendedTool: "mingli_compatibility",
      recommendedRoute: "/compat",
      rationale: "涉及兩人互動、情感或合夥配對，適合使用三系統合盤檢視互補與張力。",
    };
  }
  if (/(擇日|黃曆|宜忌|動土|搬家|開業|簽約日|良辰|吉日|huangli|almanac|auspicious)/i.test(lower)) {
    return {
      intent: "timing_almanac",
      primarySystem: "個人擇日與傳統黃曆",
      recommendedTool: "mingli_huangli_daily",
      recommendedRoute: "/timing",
      rationale: "聚焦特定日期宜忌、神煞方位或擇日行動窗口。",
    };
  }
  if (/(反推|哪一天|公曆|西元幾年|幾月幾號).*(八字|四柱|干支)|(八字|四柱|干支).*(反推|公曆|西元)/i.test(lower)) {
    return {
      intent: "bazi_reverse_lookup",
      primarySystem: "八字四柱反推公曆引擎",
      recommendedTool: "mingli_bazi_reverse_date",
      recommendedRoute: "/tools",
      rationale: "由已知年月日時干支反查對應西元日期與節氣區間。",
    };
  }
  if (/(奇門|談判|面試|這件事|這次|該不該|能不能成|失物|方位|qimen|decision)/i.test(lower)) {
    return {
      intent: "tactical_decision",
      primarySystem: "奇門遁甲（拆補轉盤）與六爻起卦",
      recommendedTool: "mingli_auspicious_days",
      recommendedRoute: "/liuyao",
      rationale: "針對單一具體事件的勝負、時機與行動策略，優先採用奇門或六爻占斷。",
    };
  }
  if (/(塔羅|抽牌|盧恩|符文|心境|現在狀態|tarot|rune)/i.test(lower)) {
    return {
      intent: "reflective_divination",
      primarySystem: "偉特塔羅 78 張 × 古北歐盧恩符文",
      recommendedTool: "mingli_kb_search",
      recommendedRoute: "/tarot",
      rationale: "著重當下心理投射、關係氛圍與直覺梳理，適合塔羅或盧恩牌陣。",
    };
  }
  if (/(典籍|古籍|什麼意思|格局|名詞|神煞|窮通|滴天髓|紫微賦|wiki|glossary)/i.test(lower)) {
    return {
      intent: "classical_knowledge",
      primarySystem: "典籍百科全文檢索（98 模組）",
      recommendedTool: "mingli_kb_search",
      recommendedRoute: "/tools",
      rationale: "查詢傳統命理術語、格局定義或經典出處。",
    };
  }
  return {
    intent: "natal_life_blueprint",
    primarySystem: "十系統東西方整合本命與流年分析",
    recommendedTool: "mingli_analyze_full",
    recommendedRoute: "/overview",
    rationale: "屬於個人天賦、職涯路線、長期流年或全局命盤探索，建議啟動十系統交叉驗證。",
  };
}

export function executeMcpTool(name: string, args: Record<string, unknown> = {}): unknown {
  switch (name) {
    case "mingli_analyze_full": {
      const input = normalizeBirthInput(args);
      const detailLevel =
        args.detailLevel === "thin" || args.detailLevel === "focused" ? args.detailLevel : "full";
      const focusDomain = typeof args.focusDomain === "string" ? args.focusDomain : "all";
      const result = runUnifiedAnalysis(input);
      const hv = result.masterSynthesis.honestVerdict;
      const honestVerdictText = hv
        ? `${hv.stanceLabel}：${hv.decisiveConclusion}（優勢：${hv.brightSide}；風險：${hv.hardTruth}）`
        : result.masterSynthesis.plainTextBrief || "";
      const targetYear = input.targetYear ?? new Date().getFullYear();
      const annualDominantTrigger = resolveTargetYearDominantTrigger(result.bazi, targetYear);
      const timeConventionMeta = {
        activeConvention: result.bazi.trueSolar?.activeConvention ?? input.timeConvention ?? "true_solar",
        dstApplied: result.bazi.trueSolar?.dstApplied,
        conventionVariance: result.bazi.trueSolar?.conventionVariance,
      };
      const palaceKey = DOMAIN_ZIWEI_PALACE_KEY[focusDomain];
      const focusedPalace = palaceKey
        ? result.ziwei.palaces.find((p) => p.name.includes(palaceKey))
        : undefined;
      const domainFocusBrief =
        focusDomain !== "all"
          ? {
              focusDomain,
              targetYear,
              annualDominantTrigger,
              focusedZiWeiPalace: focusedPalace
                ? {
                    name: focusedPalace.name,
                    stem: focusedPalace.heavenlyStem,
                    branch: focusedPalace.earthlyBranch,
                    majorStars: focusedPalace.majorStars.map((s) => `${s.name}${s.mutagen ? `(化${s.mutagen})` : ""}`),
                  }
                : null,
              counterfactualGuard: timeConventionMeta.conventionVariance?.hourPillarVaries
                ? "時柱跨口徑交界（hourPillarVaries=true），本域推論信心上限封頂為「中」，建議同步對照相鄰時辰。"
                : "時柱三口徑一致；若現實已有通關緩衝資源，動態波動依 BQA-T05 降一階判讀。",
            }
          : undefined;

      if (detailLevel === "thin") {
        return {
          detailLevel,
          timeConventionMeta,
          dayMaster: result.bazi.dayMaster,
          baziPillars: result.bazi.pillars.map((p) => ({
            label: p.label,
            ganZhi: p.ganZhi,
            tenGod: p.tenGod,
          })),
          daYun: formatDaYunCompact(result.bazi),
          annualDominantTrigger,
          extremeImbalanceAlert: buildExtremeImbalanceAlert(result.bazi),
          ziweiCore: {
            fiveElementsClass: result.ziwei.fiveElementsClass,
            mingStars:
              result.ziwei.palaces
                .find((p) => p.name.includes("命"))
                ?.majorStars.map((s) => s.name)
                .join("・") || "空宮借星",
            siHuaSummary: result.ziwei.siHuaSummary,
          },
          domainFocusBrief,
          honestVerdictText,
        };
      }

      const fullPayload = {
        detailLevel,
        meta: result.meta,
        timeConventionMeta,
        dayMaster: result.bazi.dayMaster,
        siheAudit: result.bazi.siheAudit,
        annualDominantTrigger,
        domainFocusBrief,
        baziSummary: {
          pillars: result.bazi.pillars.map((p) => ({
            label: p.label,
            ganZhi: p.ganZhi,
            tenGod: p.tenGod,
            naYin: p.naYin,
          })),
          daYun: formatDaYunCompact(result.bazi),
          interactions: formatInteractionsCompact(result.bazi),
          extremeImbalanceAlert: buildExtremeImbalanceAlert(result.bazi),
        },
        ziweiSummary: {
          fiveElementsClass: result.ziwei.fiveElementsClass,
          shenPalaceName: result.ziwei.shenPalaceName,
          mingStars:
            result.ziwei.palaces
              .find((p) => p.name.includes("命"))
              ?.majorStars.map((s) => s.name)
              .join("・") || "空宮借星",
          siHuaSummary: result.ziwei.siHuaSummary,
          palaces:
            detailLevel === "focused" && focusedPalace
              ? [focusedPalace].map((p) => ({
                  name: p.name,
                  stem: p.heavenlyStem,
                  branch: p.earthlyBranch,
                  decadalRange: p.decadalRange,
                  isBodyPalace: p.isBodyPalace,
                  isEmptyPalace: p.isEmptyPalace,
                  borrowedFrom: p.borrowedFrom,
                  majorStars: p.majorStars.map((st) => ({
                    name: st.name,
                    brightness: st.brightness,
                    mutagen: st.mutagen,
                    borrowed: st.borrowed,
                  })),
                }))
              : result.ziwei.palaces.map((p) => ({
                  name: p.name,
                  stem: p.heavenlyStem,
                  branch: p.earthlyBranch,
                  decadalRange: p.decadalRange,
                  isBodyPalace: p.isBodyPalace,
                  isEmptyPalace: p.isEmptyPalace,
                  borrowedFrom: p.borrowedFrom,
                  majorStars: p.majorStars.map((st) => ({
                    name: st.name,
                    brightness: st.brightness,
                    mutagen: st.mutagen,
                    borrowed: st.borrowed,
                  })),
                })),
        },
        ...(detailLevel === "focused"
          ? {}
          : {
              westernBigThree: {
                sun: result.natalChart.sunSign,
                moon: result.natalChart.moonSign,
                ascendant: result.natalChart.ascendantSign,
                sunAltitudeDeg: result.natalChart.sunAltitudeDeg,
              },
              humanDesign: {
                type: result.humanDesign.type,
                profile: result.humanDesign.profile,
                strategy: result.humanDesign.strategy,
                authority: result.humanDesign.authority,
                notSelf: result.humanDesign.notSelf,
              },
              crossVerification: {
                overallResonanceScore: result.crossVerification.overallResonanceScore,
                eastWestDimSyncScore: result.crossVerification.eastWestDimSyncScore,
                executiveSummary: result.crossVerification.executiveSummary,
                dimensions: result.crossVerification.dimensions.map((d) => ({
                  dimension: d.dimension,
                  signalType: d.signalType,
                  eastAvg: d.eastAvg,
                  westAvg: d.westAvg,
                  eastWestStatus: d.eastWestStatus,
                  consensusVerdict: d.consensusVerdict,
                })),
                provenance: result.crossVerification.provenance,
                confidenceCalibration: result.crossVerification.confidenceCalibration,
              },
            }),
        masterSynthesis: {
          archetypeTitle: result.masterSynthesis.archetypeTitle,
          overallScore: result.masterSynthesis.overallScore,
          honestVerdict: result.masterSynthesis.honestVerdict,
          honestVerdictText,
        },
      };
      return fullPayload;
    }
    case "mingli_bazi_sihe": {
      const input = normalizeBirthInput(args);
      const detailLevel =
        args.detailLevel === "thin" || args.detailLevel === "focused" ? args.detailLevel : "full";
      const bazi = calculateBazi(input);
      const targetYear = input.targetYear ?? new Date().getFullYear();
      const annualDominantTrigger = resolveTargetYearDominantTrigger(bazi, targetYear);
      const timeConventionMeta = {
        activeConvention: bazi.trueSolar?.activeConvention ?? input.timeConvention ?? "true_solar",
        dstApplied: bazi.trueSolar?.dstApplied,
        conventionVariance: bazi.trueSolar?.conventionVariance,
      };
      if (detailLevel === "thin") {
        return {
          detailLevel,
          sect: input.baziSect ?? 1,
          timeConventionMeta,
          pillars: bazi.pillars.map((p) => ({
            label: p.label,
            ganZhi: p.ganZhi,
            tenGod: p.tenGod,
          })),
          dayMaster: bazi.dayMaster,
          daYun: formatDaYunCompact(bazi),
          annualDominantTrigger,
          extremeImbalanceAlert: buildExtremeImbalanceAlert(bazi),
        };
      }
      return {
        detailLevel,
        sect: input.baziSect ?? 1,
        timeConventionMeta,
        solarText: bazi.solarText,
        lunarText: bazi.lunarText,
        trueSolar: bazi.trueSolar,
        pillars: bazi.pillars.map((p) => ({
          label: p.label,
          ganZhi: p.ganZhi,
          tenGod: p.tenGod,
          naYin: p.naYin,
          hiddenStems: p.hiddenStems.map((h) => h.gan),
        })),
        dayMaster: bazi.dayMaster,
        siheAudit: bazi.siheAudit,
        daYun: formatDaYunCompact(bazi),
        interactions: formatInteractionsCompact(bazi),
        annualDominantTrigger,
        extremeImbalanceAlert: buildExtremeImbalanceAlert(bazi),
      };
    }
    case "mingli_compatibility": {
      const a = normalizeBirthInput((args.personA as Record<string, unknown>) || {});
      const b = normalizeBirthInput((args.personB as Record<string, unknown>) || {});
      return calculateCompatibility(a, b);
    }
    case "mingli_auspicious_days": {
      const startDate = String(args.startDate || new Date().toISOString().slice(0, 10));
      const xiYong = (Array.isArray(args.xiYong) && args.xiYong.length > 0
        ? args.xiYong
        : ["火", "木"]) as ElementName[];
      const jiShen = (Array.isArray(args.jiShen) ? args.jiShen : ["水"]) as ElementName[];
      const days = typeof args.days === "number" ? Math.min(14, Math.max(1, args.days)) : 7;
      return {
        startDate,
        days: calculateAuspiciousDays(startDate, xiYong, jiShen, days),
      };
    }
    case "mingli_kb_search": {
      const query = String(args.query || "").trim();
      const limit = typeof args.limit === "number" ? Math.min(25, Math.max(1, args.limit)) : 10;
      const hits = searchUnifiedKnowledge(query, limit);
      return {
        query,
        totalDbModules: KB_MANIFEST.dbFileCount,
        count: hits.length,
        hits,
      };
    }
    case "mingli_conventions": {
      return {
        brand: {
          name: BRAND_IDENTITY.fullName,
          tagline: BRAND_IDENTITY.tagline,
          manifestoLead: BRAND_IDENTITY.manifestoLead,
        },
        protocolVersion: MCP_PROTOCOL_VERSION,
        dbFileCount: KB_MANIFEST.dbFileCount,
        conventions: CALCULATION_CONVENTIONS,
      };
    }
    case "mingli_huangli_daily": {
      const dateStr =
        typeof args.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(args.date.trim())
          ? args.date.trim()
          : new Date().toISOString().slice(0, 10);
      const userZodiac = typeof args.zodiac === "string" && args.zodiac.trim() ? args.zodiac.trim() : "龍";
      const [y, m, d] = dateStr.split("-").map(Number);
      const solar = Solar.fromYmdHms(y, m, d, 12, 0, 0);
      const lunar = solar.getLunar();
      const prevJie = lunar.getPrevJieQi(true);
      const deep = computeDailyAlmanacDeep(dateStr, userZodiac);
      return {
        date: dateStr,
        lunarDate: `農曆${lunar.getYearInChinese()}年${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`,
        solarTerm: prevJie ? prevJie.getName() : "",
        yi: (lunar.getDayYi() || []).slice(0, 8).map((item) => toTraditionalDaoistText(item)),
        ji: (lunar.getDayJi() || []).slice(0, 8).map((item) => toTraditionalDaoistText(item)),
        ...deep,
      };
    }
    case "mingli_bazi_reverse_date": {
      return reverseLookupBaziDates({
        yearPillar: String(args.yearPillar || ""),
        monthPillar: String(args.monthPillar || ""),
        dayPillar: String(args.dayPillar || ""),
        hourPillar: typeof args.hourPillar === "string" ? args.hourPillar : undefined,
        startYear: typeof args.startYear === "number" ? args.startYear : 1900,
        endYear: typeof args.endYear === "number" ? args.endYear : 2100,
        limit: typeof args.limit === "number" ? args.limit : 12,
      });
    }
    case "mingli_intent_router": {
      const question = String(args.question || "").trim();
      return {
        question,
        ...routeMetaphysicsIntent(question),
      };
    }
    case "mingli_ziwei_stress_heatmap": {
      const birthInput = normalizeBirthInput(args);
      const startYear = typeof args.startYear === "number" ? args.startYear : taipeiDateParts().year;
      const spanYears = typeof args.spanYears === "number" ? args.spanYears : 5;
      const result = calculateZiWeiStressHeatmap(birthInput, { startYear, spanYears });
      return {
        calculationReceipt: {
          brand: BRAND_IDENTITY.enName,
          protocolVersion: MCP_PROTOCOL_VERSION,
          siHuaSchool: birthInput.siHuaSchool ?? "zhongzhou",
          longitude: birthInput.longitude,
          timezoneOffset: birthInput.timezoneOffset,
          method: "GENSHU Triple-Ji Overlap & Borrowed-Star Decay",
        },
        ...result,
      };
    }
    case "mingli_pattern_catalog": {
      const domain = typeof args.domain === "string" ? args.domain : "all";
      const catalogSystems = [
        { key: "bazi", label: "BaZi (Four Pillars + 5-School Topology + 68 ShenSha)" },
        { key: "ziwei", label: "ZiWei Dou Shu (Zhongzhou/Quanshu + 83 Patterns + Triple-Ji Stress Heatmap + Borrowed-Star Decay 0.70/0.50)" },
        { key: "western", label: "Western Astrology (Natal + Transit + Synastry + Solar Return + Aspect Geometries)" },
        { key: "western", label: "Vedic Jyotish (Lahiri Ayanamsa + D9/D10 + 22 BPHS Yogas)" },
        { key: "western", label: "Human Design & Gene Keys" },
        { key: "eastern", label: "I-Ching 64 Hexagrams (384 YaoCi) & Meihua Yishu" },
        { key: "eastern", label: "Kabbalah Tree of Life, Elder Futhark Runes & 78-Card Tarot" },
      ] as const;
      const supportedSystems = catalogSystems
        .filter((item) => {
          if (domain === "all") return true;
          if (domain === "eastern") return item.key === "bazi" || item.key === "ziwei" || item.key === "eastern";
          return item.key === domain;
        })
        .map((item) => item.label);
      return {
        mode: "catalog",
        domain,
        protocolVersion: MCP_PROTOCOL_VERSION,
        dbFileCount: KB_MANIFEST.dbFileCount,
        supportedSystems,
        ziweiThresholds:
          domain === "all" || domain === "ziwei" || domain === "eastern"
            ? {
                highRiskOverlap: 2.5,
                watchOverlap: 1.5,
                borrowedStarNormalMultiplier: 0.7,
                borrowedStarWithShaMultiplier: 0.5,
              }
            : null,
        conventions: CALCULATION_CONVENTIONS,
      };
    }
    default: {
      const valid = MCP_TOOLS_MANIFEST.map((t) => t.name).join(", ");
      throw new Error(`Unknown MCP tool "${name}". Available tools: ${valid}`);
    }
  }
}
