import { Solar } from "lunar-typescript";
import { computeDailyAlmanacDeep, type DailyAlmanacDeepInfo } from "./almanacDeepEngine";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { clamp } from "../utils/mathCore";
import { getGeocentricLongitude } from "./natalChartEngine";
import { taipeiDateParts } from "../utils/taipeiTime";
import { DAILY_HOROSCOPE_EXTRA_THEMES, DAILY_RITUAL_CLOSING_WHISPERS, SONG_KILN_EXTRA_COLORS, pickSiteLexicon } from "../data/siteWideLexiconDB";

/**
 * GENSHU · 玄樞 — Deterministic East × West Daily Briefing Engine (v11.52)
 *
 * Western scores come from real geocentric ecliptic longitudes (astronomy-engine
 * via natalChartEngine) at Taipei noon, read as a whole-sign solar chart:
 * each transiting body activates the house counted from the sign itself.
 * Dimension scores are a published GENSHU event mapping (house weights x body
 * relevance + retrograde adjustments, base 50) — not an accuracy claim.
 * Eastern side uses real lunar-typescript almanac calculations.
 */

export type ZodiacSignId =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type WesternElement = "fire" | "earth" | "air" | "water";

export interface ZodiacSignMeta {
  id: ZodiacSignId;
  name: string;
  shortName: string;
  latin: string;
  symbol: string;
  element: WesternElement;
  elementLabel: string;
  ruler: string;
  dateRange: string;
  startMonth: number;
  startDay: number;
}

export const ZODIAC_SIGNS: readonly ZodiacSignMeta[] = [
  { id: "aries", name: "牡羊座", shortName: "牡羊", latin: "Aries", symbol: "♈\uFE0E", element: "fire", elementLabel: "火象", ruler: "火星", dateRange: "3/21–4/19", startMonth: 3, startDay: 21 },
  { id: "taurus", name: "金牛座", shortName: "金牛", latin: "Taurus", symbol: "♉\uFE0E", element: "earth", elementLabel: "土象", ruler: "金星", dateRange: "4/20–5/20", startMonth: 4, startDay: 20 },
  { id: "gemini", name: "雙子座", shortName: "雙子", latin: "Gemini", symbol: "♊\uFE0E", element: "air", elementLabel: "風象", ruler: "水星", dateRange: "5/21–6/21", startMonth: 5, startDay: 21 },
  { id: "cancer", name: "巨蟹座", shortName: "巨蟹", latin: "Cancer", symbol: "♋\uFE0E", element: "water", elementLabel: "水象", ruler: "月亮", dateRange: "6/22–7/22", startMonth: 6, startDay: 22 },
  { id: "leo", name: "獅子座", shortName: "獅子", latin: "Leo", symbol: "♌\uFE0E", element: "fire", elementLabel: "火象", ruler: "太陽", dateRange: "7/23–8/22", startMonth: 7, startDay: 23 },
  { id: "virgo", name: "處女座", shortName: "處女", latin: "Virgo", symbol: "♍\uFE0E", element: "earth", elementLabel: "土象", ruler: "水星", dateRange: "8/23–9/22", startMonth: 8, startDay: 23 },
  { id: "libra", name: "天秤座", shortName: "天秤", latin: "Libra", symbol: "♎\uFE0E", element: "air", elementLabel: "風象", ruler: "金星", dateRange: "9/23–10/23", startMonth: 9, startDay: 23 },
  { id: "scorpio", name: "天蠍座", shortName: "天蠍", latin: "Scorpio", symbol: "♏\uFE0E", element: "water", elementLabel: "水象", ruler: "冥王星", dateRange: "10/24–11/22", startMonth: 10, startDay: 24 },
  { id: "sagittarius", name: "射手座", shortName: "射手", latin: "Sagittarius", symbol: "♐\uFE0E", element: "fire", elementLabel: "火象", ruler: "木星", dateRange: "11/23–12/21", startMonth: 11, startDay: 23 },
  { id: "capricorn", name: "摩羯座", shortName: "摩羯", latin: "Capricorn", symbol: "♑\uFE0E", element: "earth", elementLabel: "土象", ruler: "土星", dateRange: "12/22–1/19", startMonth: 12, startDay: 22 },
  { id: "aquarius", name: "水瓶座", shortName: "水瓶", latin: "Aquarius", symbol: "♒\uFE0E", element: "air", elementLabel: "風象", ruler: "天王星", dateRange: "1/20–2/18", startMonth: 1, startDay: 20 },
  { id: "pisces", name: "雙魚座", shortName: "雙魚", latin: "Pisces", symbol: "♓\uFE0E", element: "water", elementLabel: "水象", ruler: "海王星", dateRange: "2/19–3/20", startMonth: 2, startDay: 19 },
] as const;

export interface SongKilnColor {
  name: string;
  hex: string;
}

const SONG_LUCKY_COLORS: readonly SongKilnColor[] = [
  { name: "汝窯天青", hex: "#3A6D66" },
  { name: "溫潤茶金", hex: "#8E6B32" },
  { name: "鈞窯淡朱", hex: "#C45446" },
  { name: "靛青釉色", hex: "#3F5878" },
  { name: "蒼松竹青", hex: "#446D53" },
  { name: "定窯月白", hex: "#8B8476" },
  { name: "琥珀暖褐", hex: "#9E6434" },
  { name: "青玉煙嵐", hex: "#547F78" },
] as const;

const FOCUS_THEMES: Record<WesternElement, readonly { tag: string; headline: string; summary: string; advice: string }[]> = {
  fire: [
    {
      tag: "直接啟動",
      headline: "別再替還沒開始的事寫第三版計畫，先送出第一版",
      summary: "今天的推進力比你以為的更足。拖延通常來自想一次做到滿分，上午先把最小可行版本交出去，後續節奏會自然帶起來。",
      advice: "重要對話直說重點，收尾前留 15 分鐘檢查細節即可，不必反覆修改到精疲力竭。",
    },
    {
      tag: "精準刪減",
      headline: "今天考驗的重點在於你敢刪掉多少，而非多做多少",
      summary: "同時開五條線只會讓專注力被切碎。挑出回報最明確的一件事做到位，其他臨時冒出來的念頭先記在草稿裡就好。",
      advice: "遇到意見分歧時先完整聽完對方前提，確認焦點再回應，會省下大量來回解釋。",
    },
    {
      tag: "表達有感",
      headline: "把腦中打轉的觀點說出口，今天聽眾特別買單",
      summary: "思緒清晰、表達直接，適合提案、寫作、談條件或主動聯繫欣賞的人。你不需要把話包裝得很華麗，誠實具體最有力量。",
      advice: "趁靈感還在線上，傍晚前把一個想法變成具體產出或寄出那封關鍵訊息。",
    },
    {
      tag: "穩住邊界",
      headline: "外在催促再多，你依然有權力按自己的步調回答",
      summary: "臨時插隊與變動偏多的一天。守住原本排程與預算底線，能幫你避開出於焦慮而答應的消耗型承諾。",
      advice: "午後若覺得煩躁，離開螢幕走動五分鐘，別在疲累時做財務或關係決定。",
    },
  ],
  earth: [
    {
      tag: "俐落收口",
      headline: "把那件拖了三天的瑣事解決掉，比重新規劃整週更讓人安心",
      summary: "今天適合處理具體、可量化的事：對帳、定案、修訂合約或清掉積壓待辦。每完成一項小收口，心裡的雜訊就會少一層。",
      advice: "上午先處理最耗心力的結構工作，零散訊息留到下午一次回覆完畢。",
    },
    {
      tag: "長期回甘",
      headline: "你過去默默做好的細節，今天會替你說話",
      summary: "先前累積的信用與作品正在發酵。主動回訪舊合作夥伴，或回頭微調一份差一點就完美的舊案，容易迎來實在的進展。",
      advice: "替自己留出 90 分鐘不被打擾的深度工作時段，對低優先請求溫和說稍後。",
    },
    {
      tag: "照顧身體",
      headline: "休息也是節奏的一部分，今天先對自己的身體好一點",
      summary: "精力偏向修復與校準。整理桌面、喝夠溫水、按時吃頓熱飯，這些看似微小的秩序感會直接把你的專注力拉回線上。",
      advice: "不必逼自己把清單全部勾完，完成最關鍵的三件事就可以安心收工。",
    },
    {
      tag: "學會分工",
      headline: "不用把所有重物都扛在自己肩上，把能交出去的交出去",
      summary: "什麼都自己來會悄悄掏空你的耐心。把重複性事務交給工具或夥伴，你才能把清醒的判斷力留給真正重要的選擇。",
      advice: "討論分工時把標準與時間點講清楚，明確的邊界會讓合作更輕鬆。",
    },
  ],
  air: [
    {
      tag: "對話破冰",
      headline: "換個人聊聊，你卡住半週的問題可能十分鐘就解開",
      summary: "資訊串聯與靈感流動很快，適合跨界交流、研究、寫作或重新審視舊假設。別把所有問題都悶在腦子裡單獨推演。",
      advice: "討論結束前收斂成三個具體下一步，讓好點子落地，而不是停留在靈感筆記。",
    },
    {
      tag: "降低雜訊",
      headline: "關掉不需要的群組通知，你會比想像中早一小時下班",
      summary: "今天很容易被零碎訊息切斷思考。主動替注意力設下門禁，讓自己一次只面對一個畫面，頭腦會瞬間輕盈許多。",
      advice: "重要回覆先刪掉多餘鋪陳再送出，簡短誠懇反而最容易建立信任。",
    },
    {
      tag: "主動連繫",
      headline: "發一則沒有目的的簡短問候，給你想起卻一直沒聯絡的人",
      summary: "人際流動自然順暢，一次輕鬆的寒暄就可能帶來意想不到的資訊或新合作。保持好奇與開放，不必急著預設立場。",
      advice: "別等到「準備好大事」才聯絡朋友，真誠的一句近況更新就很有溫度。",
    },
    {
      tag: "順勢微調",
      headline: "計畫被打亂不代表今天毀了，只是換了一條更省力的路",
      summary: "突發變動背後往往藏著更直接的解法。鬆開對原劇本的執著，問自己「現在最想要什麼結果」，你會很快找到出口。",
      advice: "今晚替高速運轉的大腦降溫，遠離手機五分鐘，寫下今天最值得留住的一個念頭。",
    },
  ],
  water: [
    {
      tag: "相信直覺",
      headline: "你第一眼察覺到的不對勁，值得你認真對待",
      summary: "你對氣氛與言外之意的感知特別敏銳，適合深度對談、修復重要關係或投入創作。別急著說服自己「是我想太多」。",
      advice: "尊重內在訊號，同時用一兩個客觀事實交叉確認，讓直覺站得更穩。",
    },
    {
      tag: "守住能量",
      headline: "別把別人的焦慮接進自己心裡，你只需要負責自己的那一半",
      summary: "今天能量偏向向內沉澱，適合幕後準備、研究與細節打磨。尚未想清楚的事不用急著表態，留點時間給自己消化。",
      advice: "清楚劃出情緒界線並不會顯得冷漠，反而能讓你在真正想幫人時更有餘裕。",
    },
    {
      tag: "溫柔連結",
      headline: "對在乎的人直接說聲謝謝，比放在心裡更有力量",
      summary: "真誠的肯定與細膩的體貼今天格外有回音。把時間留給讓你感到安心的關係，不用花力氣討好本來就不在同頻的人。",
      advice: "安排一頓好好坐下來吃的飯，或和信任的人聊聊近況，替內在悄悄補電。",
    },
    {
      tag: "停止彩排",
      headline: "別在腦中反覆彩排還沒發生的爭吵，先回到眼前這一件小事",
      summary: "情緒較容易被放大時，過度推演只會耗盡體力。把注意力拉回手邊一個觸手可及的小任務，身體動起來，焦慮就會慢慢退潮。",
      advice: "睡前把手機放遠一點，做三次慢長吐氣，讓神經系統知道今天已經安全結束。",
    },
  ],
};

export interface DailyHoroscopeBriefing {
  dateKey: string;
  dateLabel: string;
  lunarDateLabel: string;
  moonPhase: string;
  solarTerm: string | null;
  sign: ZodiacSignMeta;
  overallScore: number;
  scores: {
    overall: number;
    career: number;
    love: number;
    wellness: number;
  };
  focusTag: string;
  headline: string;
  summary: string;
  advice: string;
  luckyColor: SongKilnColor;
  /** Moon's whole-sign house today (1-12), shown instead of a lucky number. */
  luckyNumber: number;
  /** Sign Venus transits today, shown instead of a compatible-sign claim. */
  compatibleSign: ZodiacSignMeta;
  /** Plain-language true-transit evidence behind the scores. */
  transitEvidence: string[];
  scoreBasis: string;
  almanac: DailyAlmanacDeepInfo;
  yiList: string[];
  jiList: string[];
}

/** Resolve Western Sun Sign from Gregorian month & day */
export function resolveSunSignFromBirth(month?: number, day?: number): ZodiacSignId {
  if (!month || !day || month < 1 || month > 12 || day < 1 || day > 31) {
    return "leo";
  }
  const md = month * 100 + day;
  if (md >= 321 && md <= 419) return "aries";
  if (md >= 420 && md <= 520) return "taurus";
  if (md >= 521 && md <= 621) return "gemini";
  if (md >= 622 && md <= 722) return "cancer";
  if (md >= 723 && md <= 822) return "leo";
  if (md >= 823 && md <= 922) return "virgo";
  if (md >= 923 && md <= 1023) return "libra";
  if (md >= 1024 && md <= 1122) return "scorpio";
  if (md >= 1123 && md <= 1221) return "sagittarius";
  if (md >= 1222 || md <= 119) return "capricorn";
  if (md >= 120 && md <= 218) return "aquarius";
  return "pisces";
}

/** Resolve Chinese Zodiac animal from Gregorian birth year */
export function resolveChineseZodiacFromYear(year?: number): string {
  if (!year || !Number.isFinite(year)) return "龍";
  const animals = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"];
  const idx = (((year - 1900) % 12) + 12) % 12;
  return animals[idx] || "龍";
}

function resolveMoonPhase(lunarDay: number): string {
  if (lunarDay === 1 || lunarDay >= 29) return "朔月・新月啟始";
  if (lunarDay <= 6) return "眉月・蓄勢萌芽";
  if (lunarDay <= 9) return "上弦・推進定型";
  if (lunarDay <= 13) return "盈凸・漸入高峰";
  if (lunarDay <= 16) return "滿月・圓滿顯化";
  if (lunarDay <= 20) return "虧凸・收斂盤點";
  if (lunarDay <= 24) return "下弦・斷捨減負";
  return "殘月・靜心沉澱";
}

/** Compute today's deterministic East × West Daily Briefing for a given sign & date */
export function computeDailyBriefing(params: {
  signId: ZodiacSignId;
  date?: Date;
  userChineseZodiac?: string;
}): DailyHoroscopeBriefing {
  const now = params.date ?? new Date();
  // 每日簡報曆日統一台北時區，不隨執行環境時區漂移
  const { year: y, month: m, day: d, weekday } = taipeiDateParts(now);
  const dateKey = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  const dateLabel = `${m}月${d}日 週${weekdays[weekday]}`;

  const sign = ZODIAC_SIGNS.find((s) => s.id === params.signId) ?? ZODIAC_SIGNS[4];
  const signIdx = ZODIAC_SIGNS.findIndex((s) => s.id === sign.id);

  // Real lunar calendar & deep almanac calculations
  const solar = Solar.fromYmd(y, m, d);
  const lunar = solar.getLunar();
  const lunarMonth = toTraditionalDaoistText(lunar.getMonthInChinese());
  const lunarDayText = toTraditionalDaoistText(lunar.getDayInChinese());
  const lunarDateLabel = `農曆${lunarMonth}月${lunarDayText}`;
  const moonPhase = resolveMoonPhase(lunar.getDay());
  const rawJieQi = lunar.getJieQi();
  const solarTerm = rawJieQi ? toTraditionalDaoistText(rawJieQi) : null;

  const almanac = computeDailyAlmanacDeep(dateKey, params.userChineseZodiac || "龍");

  const rawYi = (lunar.getDayYi() || []).slice(0, 6).map((s) => toTraditionalDaoistText(s));
  const rawJi = (lunar.getDayJi() || []).slice(0, 5).map((s) => toTraditionalDaoistText(s));

  // --- True transit (whole-sign solar chart, Taipei noon) ---
  const noonTaipei = new Date(`${dateKey}T04:00:00.000Z`);
  const bodies = [
    { key: "Sun", label: "太陽" },
    { key: "Moon", label: "月亮" },
    { key: "Mercury", label: "水星" },
    { key: "Venus", label: "金星" },
    { key: "Mars", label: "火星" },
    { key: "Jupiter", label: "木星" },
    { key: "Saturn", label: "土星" },
  ] as const;
  const houseLabels = ["自我", "錢財", "溝通", "家庭", "創作感情", "日常工作", "伴侶合作", "共享與深處", "遠行學習", "事業", "朋友社群", "休息沉澱"];
  const transits = bodies.map((b) => {
    const lon = getGeocentricLongitude(b.key, noonTaipei);
    const bodySignIdx = Math.floor(lon / 30) % 12;
    const house = ((bodySignIdx - signIdx + 12) % 12) + 1;
    let retrograde = false;
    if (b.key !== "Sun" && b.key !== "Moon") {
      const before = getGeocentricLongitude(b.key, new Date(noonTaipei.getTime() - 12 * 3600e3));
      const after = getGeocentricLongitude(b.key, new Date(noonTaipei.getTime() + 12 * 3600e3));
      let diff = after - before;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      retrograde = diff < 0;
    }
    return { ...b, lon, bodySignIdx, house, retrograde };
  });
  const byKey = Object.fromEntries(transits.map((t) => [t.key, t]));
  // Published event mapping: base 50 + house weight x body relevance + retrograde.
  const houseWeights: Record<"career" | "love" | "wellness", number[]> = {
    career: [4, 5, 3, 0, 3, 6, 4, -3, 5, 10, 7, -6],
    love: [6, 3, 4, 5, 10, -3, 10, 2, 3, 2, 6, -5],
    wellness: [6, 2, 2, 6, 5, 4, 3, -4, 4, 0, 4, -2],
  };
  const relevance: Record<string, Record<"career" | "love" | "wellness", number>> = {
    Sun: { career: 1, love: 0.4, wellness: 0.8 },
    Moon: { career: 0.3, love: 0.9, wellness: 1 },
    Mercury: { career: 0.8, love: 0.5, wellness: 0.4 },
    Venus: { career: 0.3, love: 1, wellness: 0.5 },
    Mars: { career: 0.9, love: 0.6, wellness: 0.6 },
    Jupiter: { career: 0.8, love: 0.6, wellness: 0.5 },
    Saturn: { career: 0.7, love: 0.3, wellness: 0.6 },
  };
  const retroAdjust: Record<string, Partial<Record<"career" | "love" | "wellness", number>>> = {
    Mercury: { career: -3 },
    Venus: { love: -4 },
    Mars: { career: -3, wellness: -2 },
    Saturn: { career: -2 },
  };
  const dimScore = (dim: "career" | "love" | "wellness") =>
    Math.round(clamp(50 + transits.reduce((sum, t) =>
      sum + houseWeights[dim][t.house - 1] * relevance[t.key][dim] +
      (t.retrograde ? (retroAdjust[t.key]?.[dim] ?? 0) : 0), 0), 30, 92));
  const career = dimScore("career");
  const love = dimScore("love");
  const wellness = dimScore("wellness");
  const overall = Math.round(career * 0.36 + love * 0.32 + wellness * 0.32);
  const transitEvidence = transits.map((t) =>
    `${t.label}在${ZODIAC_SIGNS[t.bodySignIdx].name}，落在你的${houseLabels[t.house - 1]}宮${t.retrograde ? "（逆行中）" : ""}`);
  const scoreBasis = "分數由今日真實星位落入的宮位換算（整宮制太陽盤），是 GENSHU 的整理方式，不是準度保證；身心節奏不是醫療判斷。";

  const themes = [...FOCUS_THEMES[sign.element], ...DAILY_HOROSCOPE_EXTRA_THEMES[sign.element]];
  const theme = themes[byKey.Moon.bodySignIdx % themes.length] ?? themes[0];
  const allKilnColors = [...SONG_LUCKY_COLORS, ...SONG_KILN_EXTRA_COLORS];
  const luckyColor = allKilnColors[byKey.Venus.bodySignIdx % allKilnColors.length] ?? allKilnColors[0];
  const closingWhisper = pickSiteLexicon(DAILY_RITUAL_CLOSING_WHISPERS, `${dateKey}:${sign.id}:whisper`);
  const luckyNumber = byKey.Moon.house;
  const compatibleSign = ZODIAC_SIGNS[byKey.Venus.bodySignIdx] ?? ZODIAC_SIGNS[0];

  return {
    dateKey,
    dateLabel,
    lunarDateLabel,
    moonPhase,
    solarTerm,
    sign,
    overallScore: overall,
    scores: {
      overall,
      career,
      love,
      wellness,
    },
    focusTag: theme.tag,
    headline: theme.headline,
    summary: theme.summary,
    advice: `${theme.advice} ${closingWhisper}`,
    luckyColor,
    luckyNumber,
    compatibleSign,
    transitEvidence,
    scoreBasis,
    almanac,
    yiList: rawYi.length > 0 ? rawYi : ["靜心", "籌劃", "閱讀"],
    jiList: rawJi.length > 0 ? rawJi : ["急躁", "盲從"],
  };
}

export interface DailyNotificationPreview {
  title: string;
  body: string;
  url: string;
  tag: string;
}

/** Build authentic Song-edition notification copy from today's live briefing & enabled channels */
export function buildDailyNotificationCopy(
  briefing: DailyHoroscopeBriefing,
  channels: { horoscope: boolean; almanac: boolean; livingChart: boolean }
): DailyNotificationPreview {
  if (channels.horoscope) {
    const almanacTail = channels.almanac
      ? `・${briefing.almanac.dayGanZhi}日財神${briefing.almanac.caiShenDir}`
      : "";
    return {
      title: `GENSHU 玄樞・${briefing.sign.name}今日運勢 ${briefing.overallScore} 分`,
      body: `【${briefing.focusTag}】${briefing.headline}。今日釉色「${briefing.luckyColor.name}」${almanacTail}，點開看今日星位依據。`,
      url: "/home#daily-briefing",
      tag: `genshu-daily-horoscope-${briefing.dateKey}`,
    };
  }
  if (channels.almanac) {
    const yiTop = briefing.yiList.slice(0, 3).join("、");
    return {
      title: `GENSHU 玄樞・今日 ${briefing.almanac.dayGanZhi} 日黃曆晨報`,
      body: `${briefing.lunarDateLabel}・${briefing.almanac.personalZodiacRelation.status}・宜${yiTop}・財神方位${briefing.almanac.caiShenDir}。`,
      url: "/timing",
      tag: `genshu-daily-almanac-${briefing.dateKey}`,
    };
  }
  return {
    title: "GENSHU 玄樞・今日 15 秒活盤脈搏打卡",
    body: `${briefing.dateLabel}（${briefing.almanac.dayGanZhi}日）輪替校準已備妥，記錄今日體感讓個人活盤更精準。`,
    url: "/living-chart",
    tag: `genshu-daily-ema-${briefing.dateKey}`,
  };
}
