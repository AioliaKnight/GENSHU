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
