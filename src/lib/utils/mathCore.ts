/**
 * GENSHU · 玄樞 — 共用確定性數學、捨入與偽隨機核心（mathCore.ts）
 *
 * 單一來源（Single Source of Truth），統一提供：
 * - clamp / round1 / round2 / round3
 * - fnv1a32（32-bit FNV-1a 確定性字串雜湊）
 * - mulberry32（確定性種子偽隨機產生器）
 */

export function clamp(val: number, min = 0, max = 100): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

export function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

export function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

export function round3(val: number): number {
  return Math.round(val * 1000) / 1000;
}

export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** 以圖指紋＋段落鹽值確定性挑選變體，SSR／CSR 與重跑結果一致。 */
export function pickByFingerprint<T>(fingerprint: string, salt: string, pool: readonly T[]): T {
  if (pool.length === 0) {
    throw new Error("pickByFingerprint requires a non-empty pool");
  }
  return pool[fnv1a32(`${fingerprint}|${salt}`) % pool.length];
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
