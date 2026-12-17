/**
 * Deterministic BaZi Classical Mechanism & School-Divergence Engine
 *
 * Inspects a live BaziResult (Four Pillars ten-gods, five-element weights, dayMaster strength)
 * to deterministically detect classical structural mechanisms from 《子平真詮》《淵海子平》
 * 《三命通會》《滴天髓》, surface transparent school-divergence boundaries, and assemble
 * chart-seeded diversified plain-language readings.
 */

import type { BaziResult, ElementName } from "@/lib/types";
import {
  SCHOOL_DIVERGENCE_CATALOG,
  type SchoolDivergenceEntry,
} from "@/lib/data/classicalMethodologyDB";
import {
  BAZI_MECHANISM_CLOSINGS,
  BAZI_MECHANISM_OPENINGS,
  CLASSICAL_MECHANISM_VARIANT_BANK,
  pickDiversifiedVariant,
} from "@/lib/data/narrativeDiversificationDB";

export interface DetectedClassicalMechanism {
  id: string;
  name: string;
  sourceBook: string;
  classicalQuote: string;
  polarity: "助力結構" | "張力修煉" | "轉化樞紐";
  evidenceTag: string;
  plainInsight: string;
  modernAction: string;
}

export interface BaziClassicalAnalysisReport {
  opening: string;
  closing: string;
  mechanisms: DetectedClassicalMechanism[];
  boundaryAdvisories: SchoolDivergenceEntry[];
}

const CLASH_BRIDGE_TRIADS: readonly {
  a: ElementName;
  b: ElementName;
  bridge: ElementName;
  pairLabel: string;
}[] = [
  { a: "金", b: "木", bridge: "水", pairLabel: "金木交戰" },
  { a: "水", b: "火", bridge: "木", pairLabel: "水火相沖" },
  { a: "木", b: "土", bridge: "火", pairLabel: "木土相克" },
  { a: "火", b: "金", bridge: "土", pairLabel: "火金相戰" },
  { a: "土", b: "水", bridge: "金", pairLabel: "土水相克" },
];

export function analyzeBaziClassicalMechanisms(bazi: BaziResult): BaziClassicalAnalysisReport {
  const seed = bazi.pillars.map((p) => `${p.gan}${p.zhi}`).join("-") || bazi.solarText;

  // Gather all visible Ten-God labels across stems & hidden stems
  const tenGodSet = new Set<string>();
  for (const p of bazi.pillars) {
    if (p.tenGod && p.tenGod !== "日主") tenGodSet.add(p.tenGod);
    for (const hs of p.hiddenStems || []) {
      if (hs.tenGod) tenGodSet.add(hs.tenGod);
    }
  }

  const has = (tg: string) => tenGodSet.has(tg);
  const mechanisms: DetectedClassicalMechanism[] = [];

  const pushMech = (key: string, evidenceTag: string, salt: number) => {
    const pack = CLASSICAL_MECHANISM_VARIANT_BANK[key];
    if (!pack) return;
    mechanisms.push({
      id: pack.id,
      name: pack.name,
      sourceBook: pack.sourceBook,
      classicalQuote: pack.classicalQuote,
      polarity: pack.polarity,
      evidenceTag,
      plainInsight: pickDiversifiedVariant(seed, pack.plainInsights, salt),
      modernAction: pickDiversifiedVariant(seed, pack.modernActions, salt + 3),
    });
  };

  // 1. 殺印相生 (七殺 + 正印)
  if (has("七殺") && has("正印")) {
    pushMech("killing-generates-seal", "原局見七殺 × 正印", 1);
  }
  // 2. 梟印奪食 (偏印 + 食神)
  if (has("偏印") && has("食神")) {
    pushMech("owl-seizes-food", "原局見偏印 × 食神", 2);
  }
  // 3. 傷官見官 (傷官 + 正官)
  if (has("傷官") && has("正官")) {
    pushMech("hurting-meets-officer", "原局見傷官 × 正官", 3);
  }
  // 4. 食神制殺 (食神 + 七殺)
  if (has("食神") && has("七殺")) {
    pushMech("food-controls-killing", "原局見食神 × 七殺", 4);
  }
  // 5. 財官印全 (正/偏財 + 正官/七殺 + 正/偏印)
  if ((has("正財") || has("偏財")) && (has("正官") || has("七殺")) && (has("正印") || has("偏印"))) {
    pushMech("wealth-officer-seal-flow", "財星 × 官殺 × 印星俱見", 5);
  }
  // 6. 食傷生財 (食神/傷官 + 正/偏財)
  if ((has("食神") || has("傷官")) && (has("正財") || has("偏財"))) {
    pushMech("output-generates-wealth", "食傷 × 財星相生", 6);
  }

  // 7. 五行通關檢測 (兩強相克 + 通關五行權重)
  const weights = bazi.elements;
  if (weights) {
    let bestTriad: (typeof CLASH_BRIDGE_TRIADS)[number] | null = null;
    let bestMin = 0;
    for (const t of CLASH_BRIDGE_TRIADS) {
      const wa = weights[t.a]?.weight ?? 0;
      const wb = weights[t.b]?.weight ?? 0;
      const minPair = Math.min(wa, wb);
      if (minPair >= 18 && minPair > bestMin) {
        bestMin = minPair;
        bestTriad = t;
      }
    }
    if (bestTriad) {
      const bridgeWeight = weights[bestTriad.bridge]?.weight ?? 0;
      const status =
        bridgeWeight >= 12
          ? `${bestTriad.pairLabel}・得「${bestTriad.bridge}」通關`
          : `${bestTriad.pairLabel}・急需補「${bestTriad.bridge}」通關`;
      pushMech("mediation", status, 7);
    }
  }

  // Transparent school-divergence advisories based on actual chart boundaries
  const boundaryAdvisories: SchoolDivergenceEntry[] = [];
  const hourPillar = bazi.pillars[3];
  const isZiHour = hourPillar?.zhi === "子";
  if (isZiHour) {
    const lateZi = SCHOOL_DIVERGENCE_CATALOG.find((e) => e.id === "late-zi-hour");
    if (lateZi) boundaryAdvisories.push(lateZi);
  }
  if (bazi.dayMaster.strengthScore <= 26 || bazi.dayMaster.strengthLabel === "從格傾向") {
    const followEntry = SCHOOL_DIVERGENCE_CATALOG.find((e) => e.id === "follow-vs-weak");
    if (followEntry) boundaryAdvisories.push(followEntry);
  }

  return {
    opening: pickDiversifiedVariant(seed, BAZI_MECHANISM_OPENINGS, 0),
    closing: pickDiversifiedVariant(seed, BAZI_MECHANISM_CLOSINGS, 2),
    mechanisms: mechanisms.slice(0, 4),
    boundaryAdvisories,
  };
}
