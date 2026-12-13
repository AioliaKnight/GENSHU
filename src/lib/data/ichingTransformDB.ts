/**
 * 《周易》錯卦・綜卦・互卦四維變換引擎 (I-Ching 4-View Hexagram Transformation Engine)
 *
 * Inspired by live verified GitHub open-source I-Ching projects:
 * - kentang2017/ichingshifa
 * - muyen/meihua-yishu
 * - bnchiang96/iChing-JS
 * - muyen/decoding-iching
 *
 * Single Source of Truth: resolves all 64 hexagrams directly via `getHexagramByBinary`
 * from `iching64Hexagrams.ts` (eliminates variant-character drift such as #33 天山遁/遯).
 *
 * Canonical Binary Convention (bottom-to-top: line1..line6, "1"=陽, "0"=陰):
 * - 本卦 (Original): b[0..5]
 * - 互卦 (Nuclear):  lower = b[1..3], upper = b[2..4] -> reveals hidden internal process
 * - 錯卦 (Opposite): flip every bit 0↔1 -> reveals complementary/opposite perspective
 * - 綜卦 (Inverted): reverse b[5..0] -> reveals flipped situation / role reversal
 */

import {
  getHexagramByBinary,
  TRIGRAM_BY_BINARY,
} from "@/lib/data/iching64Hexagrams";

export interface HexagramTransformView {
  role: "本卦" | "互卦" | "錯卦" | "綜卦";
  roleTag: string;
  binary: string;
  name: string;
  kingWen: number;
  upperTrigram: string;
  lowerTrigram: string;
  plainMeaning: string;
  decisionAdvice: string;
  perspectiveTip: string;
}

function resolveHexagramMeta(binary: string) {
  const entry = getHexagramByBinary(binary);
  const lowerTri = TRIGRAM_BY_BINARY[binary.slice(0, 3)];
  const upperTri = TRIGRAM_BY_BINARY[binary.slice(3, 6)];
  return {
    name: entry.name,
    kingWen: entry.kingWen,
    lowerTrigram: lowerTri ? `${lowerTri.key}${lowerTri.unicode}` : "乾☰",
    upperTrigram: upperTri ? `${upperTri.key}${upperTri.unicode}` : "乾☰",
    plainMeaning: entry.plainMeaning,
    decisionAdvice: entry.decisionAdvice,
  };
}

/**
 * Compute authentic 《周易》本卦 × 互卦 × 錯卦 × 綜卦 4-view structural analysis
 * from a bottom-to-top 6-bit binary string (e.g., "111000" = 地天泰).
 */
export function computeIChingFourTransforms(baseBinary: string): HexagramTransformView[] {
  const b = baseBinary.length === 6 ? baseBinary : "111111";

  // 互卦: lines 2,3,4 (idx 1,2,3) as lower; lines 3,4,5 (idx 2,3,4) as upper
  const nuclearBin = b.slice(1, 4) + b.slice(2, 5);
  // 錯卦: flip every yin/yang line
  const oppositeBin = b
    .split("")
    .map((ch) => (ch === "1" ? "0" : "1"))
    .join("");
  // 綜卦: invert top-to-bottom
  const invertedBin = b.split("").reverse().join("");

  const specs: Array<{
    role: HexagramTransformView["role"];
    roleTag: string;
    binary: string;
    perspectiveTip: string;
  }> = [
    {
      role: "本卦",
      roleTag: "當下現狀",
      binary: b,
      perspectiveTip: "此時此刻你手中握有的真實籌碼與主要格局。",
    },
    {
      role: "互卦",
      roleTag: "中段暗線",
      binary: nuclearBin,
      perspectiveTip: "由二三四爻與三四五爻互成，揭示事情推進到中段時真正起作用的隱藏關鍵。",
    },
    {
      role: "錯卦",
      roleTag: "反向視角",
      binary: oppositeBin,
      perspectiveTip: "六爻陰陽全反，代表事件背後的互補面、盲區或與你立場相反的視角。",
    },
    {
      role: "綜卦",
      roleTag: "局勢翻轉",
      binary: invertedBin,
      perspectiveTip: "整卦上下倒置，代表換個角色（從對手／客戶角度看）或局勢反轉後的樣貌。",
    },
  ];

  return specs.map((sp) => {
    const meta = resolveHexagramMeta(sp.binary);
    return {
      role: sp.role,
      roleTag: sp.roleTag,
      binary: sp.binary,
      name: meta.name,
      kingWen: meta.kingWen,
      upperTrigram: meta.upperTrigram,
      lowerTrigram: meta.lowerTrigram,
      plainMeaning: meta.plainMeaning,
      decisionAdvice: meta.decisionAdvice,
      perspectiveTip: sp.perspectiveTip,
    };
  });
}
