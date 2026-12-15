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
import { calculateBazi } from "@/lib/engines/baziEngine";
import {
  calculateAuspiciousDays,
  calculateCompatibility,
  runUnifiedAnalysis,
} from "@/lib/engines/multiSystemEngine";
import type { BirthInput, ElementName } from "@/lib/types";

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
      "Return the transparent astronomical, calendrical, and school conventions plus brand methodology adopted by GENSHU · 天機玄樞 for reproducible verification.",
    inputSchema: { type: "object", properties: {} },
  },
];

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
  };
}

export function executeMcpTool(name: string, args: Record<string, unknown> = {}): unknown {
  switch (name) {
    case "mingli_analyze_full": {
      const input = normalizeBirthInput(args);
      const result = runUnifiedAnalysis(input);
      return {
        meta: result.meta,
        dayMaster: result.bazi.dayMaster,
        siheAudit: result.bazi.siheAudit,
        ziweiSummary: {
          fiveElementsClass: result.ziwei.fiveElementsClass,
          mingStars:
            result.ziwei.palaces
              .find((p) => p.name.includes("命"))
              ?.majorStars.map((s) => s.name)
              .join("・") || "空宮借星",
        },
        westernBigThree: {
          sun: result.natalChart.sunSign,
          moon: result.natalChart.moonSign,
          ascendant: result.natalChart.ascendantSign,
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
        },
        masterSynthesis: {
          archetypeTitle: result.masterSynthesis.archetypeTitle,
          overallScore: result.masterSynthesis.overallScore,
          honestVerdict: result.masterSynthesis.honestVerdict,
        },
      };
    }
    case "mingli_bazi_sihe": {
      const input = normalizeBirthInput(args);
      const bazi = calculateBazi(input);
      return {
        solarText: bazi.solarText,
        lunarText: bazi.lunarText,
        trueSolar: bazi.trueSolar,
        pillars: bazi.pillars.map((p) => ({
          label: p.label,
          ganZhi: p.ganZhi,
          tenGod: p.tenGod,
          naYin: p.naYin,
        })),
        dayMaster: bazi.dayMaster,
        siheAudit: bazi.siheAudit,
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
    default: {
      const valid = MCP_TOOLS_MANIFEST.map((t) => t.name).join(", ");
      throw new Error(`Unknown MCP tool "${name}". Available tools: ${valid}`);
    }
  }
}
