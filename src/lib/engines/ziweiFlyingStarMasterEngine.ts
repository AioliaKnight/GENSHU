import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";

export type ZiWeiMutagenKey = "祿" | "權" | "科" | "忌";

export interface ZiWeiSelfHuaItem {
  palaceIndex: number;
  palaceName: string;
  palaceStem: string;
  direction: "離心自化" | "向心自化";
  sourcePalaceName: string;
  mutagen: ZiWeiMutagenKey;
  star: string;
  reading: string;
}

export interface ZiWeiLuJiClashItem {
  palaceIndex: number;
  palaceName: string;
  pattern: string;
  reading: string;
}

export interface ZiWeiDoubleJiBracketItem {
  palaceIndex: number;
  palaceName: string;
  leftPalace: string;
  rightPalace: string;
  reading: string;
}

export interface ZiWeiFlyingStarMasterReport {
  outwardSelfHua: ZiWeiSelfHuaItem[];
  inwardSelfHua: ZiWeiSelfHuaItem[];
  luJiClashes: ZiWeiLuJiClashItem[];
  doubleJiBrackets: ZiWeiDoubleJiBracketItem[];
  summaryLine: string;
}

/**
 * Standard Northern-School Ten-Stem SiHua table (北派十干四化表: [祿, 權, 科, 忌])
 */
const TEN_STEM_SIHUA: Record<string, [string, string, string, string]> = {
  甲: ["廉貞", "破軍", "武曲", "太陽"],
  乙: ["天機", "天梁", "紫微", "太陰"],
  丙: ["天同", "天機", "文昌", "廉貞"],
  丁: ["太陰", "天同", "天機", "巨門"],
  戊: ["貪狼", "太陰", "右弼", "天機"],
  己: ["武曲", "貪狼", "天梁", "文曲"],
  庚: ["太陽", "武曲", "太陰", "天同"],
  辛: ["巨門", "太陽", "文曲", "文昌"],
  壬: ["天梁", "紫微", "左輔", "武曲"],
  癸: ["破軍", "巨門", "太陰", "貪狼"],
};

const MUTAGEN_ORDER: ZiWeiMutagenKey[] = ["祿", "權", "科", "忌"];

const OUTWARD_MEANING: Record<ZiWeiMutagenKey, string> = {
  祿: "離心自化祿：此宮資源來得自然但易隨緣流出、較不執著守成，宜設自動留存或合約邊界。",
  權: "離心自化權：此宮遇到外壓會立即啟動主導與抗衡意識，爆發力強但須防過度硬碰硬。",
  科: "離心自化科：此宮具備自我修飾與緩衝能力，危機時能靠體面、名聲與專業解圍。",
  忌: "離心自化忌：此宮能量易因猶豫或過度在意而反覆內耗、留不住成果，最宜採制度化鎖定。",
};

const INWARD_MEANING: Record<ZiWeiMutagenKey, string> = {
  祿: "向心自化祿（對宮飛入）：外部環境或人際主動輸送機會與資源進入此宮，越走出去越能變現。",
  權: "向心自化權（對宮飛入）：外界期待或對手壓力反推你升級掌權，適合承擔高責任主導位。",
  科: "向心自化科（對宮飛入）：外部口碑、貴人背書或制度規範能替此宮加分與解套。",
  忌: "向心自化忌（對宮飛入）：對宮人事物容易把課題與執念拉回本宮，宜先釐清界線再投入資源。",
};

const CORE_BRACKET_PALACES = new Set(["命宮", "命", "財帛", "財帛宮", "官祿", "官祿宮", "夫妻", "夫妻宮", "疾厄", "疾厄宮", "遷移", "遷移宮"]);

function normalizePalaceTitle(name: string): string {
  return name.endsWith("宮") ? name : `${name}宮`;
}

function getPalaceStarNames(p: ZiWeiPalaceView): Set<string> {
  const set = new Set<string>();
  for (const s of p.majorStars || []) {
    if (!s.borrowed) set.add(s.name);
  }
  for (const s of p.minorStars || []) {
    set.add(s.name);
  }
  return set;
}

/**
 * Pure deterministic Northern-School Flying-Star Master Analyzer:
 * - Full 12-palace Outward Self-Hua (離心自化) & Inward Self-Hua (向心自化)
 * - Same-palace Lu-Ji Clash (祿忌交戰 / 雙忌波動)
 * - Double-Ji Bracketing (雙忌夾宮) across core palaces
 */
export function analyzeZiWeiFlyingStarMaster(ziwei: ZiWeiResult): ZiWeiFlyingStarMasterReport {
  const palaces = ziwei.palaces || [];
  if (palaces.length !== 12) {
    return {
      outwardSelfHua: [],
      inwardSelfHua: [],
      luJiClashes: [],
      doubleJiBrackets: [],
      summaryLine: "十二宮資料尚未完整，暫無飛星自化診斷。",
    };
  }

  const outwardSelfHua: ZiWeiSelfHuaItem[] = [];
  const inwardSelfHua: ZiWeiSelfHuaItem[] = [];
  const luJiClashes: ZiWeiLuJiClashItem[] = [];
  const doubleJiBrackets: ZiWeiDoubleJiBracketItem[] = [];

  const palaceHasJiSignal = new Array<boolean>(12).fill(false);

  for (let i = 0; i < 12; i++) {
    const p = palaces[i];
    const opp = palaces[(i + 6) % 12];
    const pStars = getPalaceStarNames(p);
    const pTitle = normalizePalaceTitle(p.name);
    const oppTitle = normalizePalaceTitle(opp.name);

    let hasNatalLu = false;
    let hasNatalJi = false;
    for (const s of [...(p.majorStars || []), ...(p.minorStars || [])]) {
      if (s.mutagen === "祿") hasNatalLu = true;
      if (s.mutagen === "忌") hasNatalJi = true;
    }

    let hasOutwardLu = false;
    let hasOutwardJi = false;

    // 1. Outward Self-Hua (本宮宮干化星入本宮)
    const ownTable = TEN_STEM_SIHUA[p.heavenlyStem];
    if (ownTable) {
      ownTable.forEach((starName, idx) => {
        if (pStars.has(starName)) {
          const mut = MUTAGEN_ORDER[idx];
          if (mut === "祿") hasOutwardLu = true;
          if (mut === "忌") hasOutwardJi = true;
          outwardSelfHua.push({
            palaceIndex: p.index,
            palaceName: pTitle,
            palaceStem: p.heavenlyStem,
            direction: "離心自化",
            sourcePalaceName: pTitle,
            mutagen: mut,
            star: starName,
            reading: OUTWARD_MEANING[mut],
          });
        }
      });
    }

    // 2. Inward Self-Hua (對宮宮干化星射入本宮)
    const oppTable = TEN_STEM_SIHUA[opp.heavenlyStem];
    if (oppTable) {
      oppTable.forEach((starName, idx) => {
        if (pStars.has(starName)) {
          const mut = MUTAGEN_ORDER[idx];
          inwardSelfHua.push({
            palaceIndex: p.index,
            palaceName: pTitle,
            palaceStem: opp.heavenlyStem,
            direction: "向心自化",
            sourcePalaceName: oppTitle,
            mutagen: mut,
            star: starName,
            reading: INWARD_MEANING[mut],
          });
        }
      });
    }

    if (hasNatalJi || hasOutwardJi) {
      palaceHasJiSignal[i] = true;
    }

    // 3. Same-palace Lu-Ji Clash (祿忌交戰 / 雙忌波動)
    if (hasNatalLu && hasNatalJi) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年祿 × 生年忌同宮（祿忌交戰）",
        reading: `${pTitle}同時承載生年祿與生年忌，北派以「雙忌」級波動視之：機會與代價並存，最忌見好就加碼，宜分階段落袋。`,
      });
    } else if (hasNatalLu && hasOutwardJi) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年祿遇離心自化忌（祿隨忌走）",
        reading: `${pTitle}原具生年祿資源，卻因本宮自化忌而易在中後段折損，宜將盈餘轉置到穩健標的或交由制度控管。`,
      });
    } else if (hasNatalJi && hasOutwardLu) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年忌遇離心自化祿（忌出拉扯）",
        reading: `${pTitle}雖有生年執念，但自化祿帶來「想放手又放不下」的擺盪，宜明確定義止損線而非反覆試探。`,
      });
    }
  }

  // 4. Double-Ji Bracketing (雙忌夾宮) on core palaces
  for (let i = 0; i < 12; i++) {
    const p = palaces[i];
    if (!CORE_BRACKET_PALACES.has(p.name)) continue;
    const leftIdx = (i + 11) % 12;
    const rightIdx = (i + 1) % 12;
    if (palaceHasJiSignal[leftIdx] && palaceHasJiSignal[rightIdx]) {
      const pTitle = normalizePalaceTitle(p.name);
      const lTitle = normalizePalaceTitle(palaces[leftIdx].name);
      const rTitle = normalizePalaceTitle(palaces[rightIdx].name);
      doubleJiBrackets.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        leftPalace: lTitle,
        rightPalace: rTitle,
        reading: `${pTitle}受左右鄰宮「${lTitle}」與「${rTitle}」忌星訊號夾制，決策空間較易受兩端牽制，宜預留 20% 以上緩衝資源並避免單線押注。`,
      });
    }
  }

  const summaryLine = `全盤檢出離心自化 ${outwardSelfHua.length} 組、向心自化 ${inwardSelfHua.length} 組、祿忌交戰 ${luJiClashes.length} 處、雙忌夾宮 ${doubleJiBrackets.length} 處。`;

  return {
    outwardSelfHua,
    inwardSelfHua,
    luJiClashes,
    doubleJiBrackets,
    summaryLine,
  };
}
