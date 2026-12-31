/**
* 生成管線去重（第二期信任修復）：同句同頁只出現一次。
*
* 總覽／字卡／塔羅等由多個引擎拼裝的頁面，同一句結論常被不同模組
* 重複輸出。渲染前以 used-set 過濾：正規化（去空白與標點差異）後
* 已出現過的句子直接剔除，保留首次出現的位置與視角標籤。
*/
export function normalizeSentence(text: string): string {
return text.replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, "");
}

export class SentenceUsedSet {
private seen = new Set<string>();

/** 回傳 true 表示首次出現（應保留），false 表示重複（應剔除）。 */
claim(text: string | null | undefined): boolean {
if (!text) return false;
const key = normalizeSentence(text);
if (key.length < 8) return true; // 短標籤不去重
if (this.seen.has(key)) return false;
this.seen.add(key);
return true;
}
}

/** 對字串陣列去重（保留順序與首次出現）。 */
export function dedupeSentences<T extends string>(items: readonly T[]): T[] {
const used = new SentenceUsedSet();
return items.filter((item) => used.claim(item));
}

/** 對物件陣列依指定欄位去重。 */
export function dedupeBySentence<T>(
items: readonly T[],
pick: (item: T) => string | null | undefined,
): T[] {
const used = new SentenceUsedSet();
return items.filter((item) => used.claim(pick(item)));
}

/** 修正句號後再接逗號／分號／頓號的拼接錯誤。 */
export function sanitizeJoinPunctuation(text: string): string {
  return text
    .replace(/。{2,}/g, "。")
    .replace(/。，/g, "。")
    .replace(/。；/g, "。")
    .replace(/。、/g, "。")
    .replace(/，。/g, "。")
    .replace(/；。/g, "。")
    .replace(/！。/g, "！")
    .replace(/？。/g, "？");
}

export function stripTrailingStop(text: string): string {
  return text.replace(/[。．.！？]+$/u, "").trim();
}

/** 左句若已收句，右句直接接上；否則用指定分隔。 */
export function joinZhClause(left: string, right: string, sep = ""): string {
  const a = left.trim();
  const b = right.trim();
  if (!a) return sanitizeJoinPunctuation(b);
  if (!b) return sanitizeJoinPunctuation(a);
  if (/[。！？]$/u.test(a)) {
    return sanitizeJoinPunctuation(`${a}${b.replace(/^[，；、]/u, "")}`);
  }
  return sanitizeJoinPunctuation(`${a}${sep}${b}`);
}

export function openingStem(text: string, len = 8): string {
  return normalizeSentence(text).slice(0, len);
}

export function countColonsAndDashes(text: string): { colons: number; dashes: number } {
  return {
    colons: (text.match(/：/g) || []).length,
    dashes: (text.match(/——/g) || []).length,
  };
}

function softenExtraPunctuation(text: string, mark: string, keepCount = 1): string {
  let seen = 0;
  return text.replace(new RegExp(mark, "g"), (m) => {
    seen += 1;
    return seen <= keepCount ? m : "，";
  });
}

/**
 * 相鄰段落避免同一開頭詞幹，並抑制冒號／破折號過密。
 * candidates 依序嘗試；都撞車時保留首個冒號／破折號，只將後續多餘符號柔和為逗號。
 */
export function dedupeAdjacentRhythm(
  previous: string | null | undefined,
  candidates: readonly string[],
): string {
  const prevStem = previous ? openingStem(previous) : "";
  const prevRhythm = previous ? countColonsAndDashes(previous) : { colons: 0, dashes: 0 };
  for (const raw of candidates) {
    const text = sanitizeJoinPunctuation(raw);
    const stem = openingStem(text);
    const rhythm = countColonsAndDashes(text);
    const stemClash = Boolean(prevStem) && stem.length >= 4 && stem === prevStem;
    const colonHeavy = prevRhythm.colons >= 3 && rhythm.colons >= 3;
    const dashHeavy = prevRhythm.dashes >= 2 && rhythm.dashes >= 2;
    if (!stemClash && !colonHeavy && !dashHeavy) return text;
  }
  let fallback = sanitizeJoinPunctuation(candidates[0] || "");
  if (prevRhythm.colons >= 3 && countColonsAndDashes(fallback).colons >= 3) {
    fallback = softenExtraPunctuation(fallback, "：", 2);
  }
  if (prevRhythm.dashes >= 2 && countColonsAndDashes(fallback).dashes >= 2) {
    fallback = softenExtraPunctuation(fallback, "——", 1);
  }
  return sanitizeJoinPunctuation(fallback);
}

/**
 * 過濾單頁跨區塊重複的長句（>= minLen 字），至少保留一句以免段落清空。
 */
export function dedupeIntraPageClauses(
  text: string,
  used: SentenceUsedSet,
  minLen = 18,
): string {
  const parts = String(text || "")
    .split(/(?<=[。！？])/u)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    if (parts[0] && normalizeSentence(parts[0]).length >= minLen) {
      used.claim(parts[0]);
    }
    return sanitizeJoinPunctuation(text);
  }
  const kept: string[] = [];
  for (const part of parts) {
    if (normalizeSentence(part).length < minLen || used.claim(part)) {
      kept.push(part);
    }
  }
  return sanitizeJoinPunctuation((kept.length > 0 ? kept : [parts[0]]).join(""));
}
