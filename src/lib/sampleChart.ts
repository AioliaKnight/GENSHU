/**
 * 範例盤單一常數（第二期信任修復：啟盤預設統一）。
 *
 * 全站只有一套範例命造：工作台預設盤、啟盤精靈範例值、首頁 fallback
 * 一律引用此常數，不再各寫一份不同生日。範例盤在介面上必須常駐
 * 「範例盤」徽章；啟盤精靈的日期／時間僅為範例值標示，性別不預選（必填）。
 */
export const SAMPLE_CHART = {
  name: "陳宇軒",
  year: 1992,
  month: 8,
  day: 18,
  hour: 9,
  minute: 30,
  gender: "male",
  date: "1992-08-18",
  time: "09:30",
} as const;

export const SAMPLE_CHART_LABEL = "範例盤" as const;
export const SAMPLE_VALUE_LABEL = "範例值，請改為你的出生資料" as const;

/** 判斷一份表單是否仍是未修改的範例盤（姓名＋生日一致）。 */
export function isSampleChartForm(form: {
  name: string;
  year: number;
  month: number;
  day: number;
}): boolean {
  return (
    form.name === SAMPLE_CHART.name &&
    form.year === SAMPLE_CHART.year &&
    form.month === SAMPLE_CHART.month &&
    form.day === SAMPLE_CHART.day
  );
}
