import type { BaziResult, ElementName, PillarDetail } from "@/lib/types";
import { lookupBaziShenShaCanon } from "@/lib/data/baziShenShaCanonDB";

export type StudioTabKey = "natal" | "wuxing" | "nameology" | "classics_dayun";

export const STUDIO_TABS: {
  key: StudioTabKey;
  label: string;
  sub: string;
  icon: "layers" | "flame" | "type" | "book";
}[] = [
  { key: "natal", label: "原局詳盤・六面向", sub: "古法總表・五階用神・神煞", icon: "layers" },
  { key: "wuxing", label: "五行通關・養生・產業", sub: "生克羅盤・內經開運", icon: "flame" },
  { key: "nameology", label: "五格姓名・補運選字", sub: "三才流向・康熙吉字", icon: "type" },
  { key: "classics_dayun", label: "道統檔案・九典・大運", sub: "三層歲運穿透・太歲北斗", icon: "book" },
];

export const EL_COLOR: Record<ElementName, string> = {
  木: "wuxing-wood",
  火: "wuxing-fire",
  土: "wuxing-earth",
  金: "wuxing-metal",
  水: "wuxing-water",
};

export const EL_BAR_COLOR: Record<ElementName, string> = {
  木: "var(--wuxing-wood)",
  火: "var(--wuxing-fire)",
  土: "var(--wuxing-earth)",
  金: "var(--wuxing-metal)",
  水: "var(--wuxing-water)",
};

export function getShenShaToneClass(name: string): string {
  const canon = lookupBaziShenShaCanon(name);
  if (canon) {
    if (canon.category === "煞星磨練") return "pill-cinnabar";
    if (canon.category === "中性動能") return "pill-indigo";
    return "pill-jade";
  }
  return "pill-jade";
}

export function getShenShaDotColor(name: string): string {
  const canon = lookupBaziShenShaCanon(name);
  if (canon?.category === "煞星磨練") return "bg-[var(--accent-cinnabar)]";
  if (canon?.category === "中性動能") return "bg-[var(--accent-cyan)]";
  return "bg-[var(--accent-jade)]";
}

export function getShenShaSortRank(name: string): number {
  const canon = lookupBaziShenShaCanon(name);
  if (canon?.category === "吉神") return 0;
  if (canon?.category === "中性動能") return 1;
  return 2;
}

export function getPillarShenShaList(p: PillarDetail, bazi: BaziResult): string[] {
  const fromGlobal = (bazi.shenSha || [])
    .filter((s) => s.pillar === p.label)
    .map((s) => s.name);
  const fromPillar = Array.isArray(p.pillarShenSha) ? p.pillarShenSha : [];
  const merged = Array.from(new Set([...fromPillar, ...fromGlobal]));
  return merged.sort((a, b) => getShenShaSortRank(a) - getShenShaSortRank(b));
}

export const STEM_COMBINE_PAIRS: [string, string, string][] = [
  ["甲", "己", "合土"],
  ["乙", "庚", "合金"],
  ["丙", "辛", "合水"],
  ["丁", "壬", "合木"],
  ["戊", "癸", "合火"],
];

export const STEM_CLASH_PAIRS: [string, string][] = [
  ["甲", "庚"],
  ["乙", "辛"],
  ["丙", "壬"],
  ["丁", "癸"],
];

export function detectStemArcs(stems: string[]) {
  const arcs: { i: number; j: number; label: string; kind: "clash" | "combine" }[] = [];
  for (let i = 0; i < stems.length; i++) {
    for (let j = i + 1; j < stems.length; j++) {
      const a = stems[i];
      const b = stems[j];
      const comb = STEM_COMBINE_PAIRS.find(([x, y]) => (a === x && b === y) || (a === y && b === x));
      if (comb) {
        arcs.push({ i, j, label: `${a}${b}${comb[2]}`, kind: "combine" });
        continue;
      }
      const clash = STEM_CLASH_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
      if (clash) {
        arcs.push({ i, j, label: `${a}${b}相沖`, kind: "clash" });
      }
    }
  }
  return arcs;
}

export const SIX_CLASH_PAIRS: [string, string][] = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

export const SIX_COMBINE_PAIRS: [string, string, string][] = [
  ["子", "丑", "合土"],
  ["寅", "亥", "合木"],
  ["卯", "戌", "合火"],
  ["辰", "酉", "合金"],
  ["巳", "申", "合水"],
  ["午", "未", "合土"],
];

export const SIX_HARM_PAIRS: [string, string][] = [
  ["子", "未"],
  ["丑", "午"],
  ["寅", "巳"],
  ["卯", "辰"],
  ["申", "亥"],
  ["酉", "戌"],
];

export function detectPillarArcs(branches: string[]) {
  const arcs: { i: number; j: number; label: string; kind: "clash" | "combine" }[] = [];
  for (let i = 0; i < branches.length; i++) {
    for (let j = i + 1; j < branches.length; j++) {
      const a = branches[i];
      const b = branches[j];
      const clash = SIX_CLASH_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
      if (clash) {
        arcs.push({ i, j, label: `${a}${b}六沖`, kind: "clash" });
        continue;
      }
      const comb = SIX_COMBINE_PAIRS.find(([x, y]) => (a === x && b === y) || (a === y && b === x));
      if (comb) {
        arcs.push({ i, j, label: `${a}${b}${comb[2]}`, kind: "combine" });
        continue;
      }
      if ((a === "子" && b === "卯") || (a === "卯" && b === "子")) {
        arcs.push({ i, j, label: "子卯相刑", kind: "clash" });
        continue;
      }
      const harm = SIX_HARM_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
      if (harm) {
        arcs.push({ i, j, label: `${a}${b}六害`, kind: "clash" });
      }
    }
  }
  return arcs;
}
