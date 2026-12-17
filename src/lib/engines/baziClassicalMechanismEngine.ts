import {
  BAZI_SIX_CLASHES as SIX_CLASH,
  BAZI_SIX_HARMONIES as SIX_HARMONY,
  BAZI_STEM_FIVE_COMBINES as STEM_COMBINE_RULES,
  BAZI_THREE_HARMONIES as THREE_HARMONY,
} from "@/lib/engines/classicalConstants";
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

export interface StemCombineAuditItem {
  pairLabel: string;
  targetElement: string;
  pillars: string;
  status: "合化得令" | "合而不化（羈絆）" | "爭合妬合";
  reading: string;
}

export interface BranchClashMitigationItem {
  clashLabel: string;
  harmonyLabel: string;
  reading: string;
}

export interface BaziClassicalAnalysisReport {
  opening: string;
  closing: string;
  mechanisms: DetectedClassicalMechanism[];
  boundaryAdvisories: SchoolDivergenceEntry[];
  stemCombineAudits: StemCombineAuditItem[];
  branchClashMitigations: BranchClashMitigationItem[];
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

  // 8. 天干五合化氣真偽與爭合妬合檢核 (Stem Five-Combinations)

  const stemCombineAudits: StemCombineAuditItem[] = [];
  const monthZhi = bazi.pillars[1]?.zhi || "";
  const stemEntries = bazi.pillars.map((p, idx) => ({ idx, label: p.label, gan: p.gan }));

  for (const rule of STEM_COMBINE_RULES) {
    const aList = stemEntries.filter((s) => s.gan === rule.a);
    const bList = stemEntries.filter((s) => s.gan === rule.b);
    if (aList.length === 0 || bList.length === 0) continue;

    const isCompeting = aList.length >= 2 || bList.length >= 2;
    const isAdjacent = aList.some((x) => bList.some((y) => Math.abs(x.idx - y.idx) === 1));
    const hasMonthSupport = rule.monthBranches.includes(monthZhi);
    const involved = [...aList, ...bList].sort((x, y) => x.idx - y.idx).map((x) => `${x.label}${x.gan}`).join("・");

    if (isCompeting) {
      stemCombineAudits.push({
        pairLabel: `${rule.a}${rule.b}爭合化${rule.el}`,
        targetElement: rule.el,
        pillars: involved,
        status: "爭合妬合",
        reading: `四柱見「${involved}」形成兩干爭合一干，古典稱爭合／妬合：人際或合作選擇常同時出現雙軌拉扯，宜定立單一主軸與清楚權責。`,
      });
    } else if (isAdjacent && hasMonthSupport) {
      stemCombineAudits.push({
        pairLabel: `${rule.a}${rule.b}合化${rule.el}`,
        targetElement: rule.el,
        pillars: involved,
        status: "合化得令",
        reading: `${involved}緊貼相合且得月令「${monthZhi}」引化，化氣成象度高，該組天干能量會大幅轉往「${rule.el}」行集中發力。`,
      });
    } else {
      stemCombineAudits.push({
        pairLabel: `${rule.a}${rule.b}合${rule.el}`,
        targetElement: rule.el,
        pillars: involved,
        status: "合而不化（羈絆）",
        reading: `${involved}${isAdjacent ? "雖緊貼但月令未透引化" : "隔柱遙合"}，依《子平真詮》作「合絆」論：雙方能量彼此牽制、難完全變質，遇歲運引動再解絆。`,
      });
    }
  }

  // 9. 地支「貪合忘沖」解沖檢核 (O(1) Branch Index — Six-Harmony & Three-Harmony Clash Mitigation)

  const branchClashMitigations: BranchClashMitigationItem[] = [];
  const zhiByChar = new Map<string, { idx: number; label: string; zhi: string }>();
  bazi.pillars.forEach((p, idx) => {
    if (p.zhi && !zhiByChar.has(p.zhi)) {
      zhiByChar.set(p.zhi, { idx, label: p.label, zhi: p.zhi });
    }
  });

  for (const [c1, c2] of SIX_CLASH) {
    const p1 = zhiByChar.get(c1);
    const p2 = zhiByChar.get(c2);
    if (!p1 || !p2) continue;

    let mitigated = false;
    // 9a. 六合解沖
    for (const [h1, h2] of SIX_HARMONY) {
      if (h1 !== c1 && h1 !== c2 && h2 !== c1 && h2 !== c2) continue;
      const hp1 = zhiByChar.get(h1);
      const hp2 = zhiByChar.get(h2);
      if (!hp1 || !hp2) continue;
      branchClashMitigations.push({
        clashLabel: `${p1.label}${c1} × ${p2.label}${c2}（六沖）`,
        harmonyLabel: `${hp1.label}${h1} × ${hp2.label}${h2}（六合）`,
        reading: `原局雖見${c1}${c2}相沖，但同時有${h1}${h2}六合介入牽引，構成古典「貪合忘沖」：正面撞擊烈度被緩衝轉化為協調與資源折衝。`,
      });
      mitigated = true;
      break;
    }

    // 9b. 三合全合／半合解沖（若無六合介入，檢核三合局是否牽制沖支）
    if (!mitigated) {
      for (const triad of THREE_HARMONY) {
        if (!triad.branches.includes(c1) && !triad.branches.includes(c2)) continue;
        const present = triad.branches
          .map((b) => zhiByChar.get(b))
          .filter((entry): entry is { idx: number; label: string; zhi: string } => Boolean(entry));
        // Full 3-branch triad or 2-branch half-harmony including the cardinal center branch
        const hasCenter = zhiByChar.has(triad.branches[1]);
        if (present.length === 3 || (present.length === 2 && hasCenter)) {
          const isFull = present.length === 3;
          const pairText = present.map((x) => `${x.label}${x.zhi}`).join("・");
          branchClashMitigations.push({
            clashLabel: `${p1.label}${c1} × ${p2.label}${c2}（六沖）`,
            harmonyLabel: `${pairText}（${isFull ? triad.label : `三合半合${triad.element}局`}）`,
            reading: `原局雖見${c1}${c2}相沖，但${pairText}組成${isFull ? triad.label : `三合半合${triad.element}局`}牽引沖支，依《子平真詮》「合能解沖」原理，將對沖動能匯流轉化為「${triad.element}」行聚合力。`,
          });
          break;
        }
      }
    }
  }

  return {
    opening: pickDiversifiedVariant(seed, BAZI_MECHANISM_OPENINGS, 0),
    closing: pickDiversifiedVariant(seed, BAZI_MECHANISM_CLOSINGS, 2),
    mechanisms: mechanisms.slice(0, 4),
    boundaryAdvisories,
    stemCombineAudits,
    branchClashMitigations,
  };
}
