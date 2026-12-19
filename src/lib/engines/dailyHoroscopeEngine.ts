import { Solar } from "lunar-typescript";
import { computeDailyAlmanacDeep, type DailyAlmanacDeepInfo } from "./almanacDeepEngine";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { fnv1a32 } from "../utils/mathCore";
import { DAILY_HOROSCOPE_EXTRA_THEMES, DAILY_RITUAL_CLOSING_WHISPERS, SONG_KILN_EXTRA_COLORS, pickSiteLexicon } from "../data/siteWideLexiconDB";

/**
 * GENSHU · 玄樞 — Deterministic East × West Daily Briefing Engine (v11.52)
 *
 * Combines Western 12-Zodiac daily transit scoring with real lunar-typescript
 * Eastern Almanac calculations (農曆、流日干支、宜忌、二十八宿、財喜福神、月相).
 * 100% deterministic & offline-first: identical date + zodiac always yields
 * consistent readings without external API latency or failure modes.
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
      tag: "主動破局",
      headline: "行動力領先群倫，適合先拿關鍵里程碑",
      summary: "火象星氣與今日日柱相生，把拖延已久的第一步在上午推進，容易順勢帶動周圍資源響應。",
      advice: "重要溝通直指核心，收尾時留 15 分鐘複核細節即可穩拿成果。",
    },
    {
      tag: "定氣蓄勢",
      headline: "收斂鋒芒換取精準度，以質勝量",
      summary: "今日節奏偏向沉澱與檢核，與其多線齊發，不如挑出報酬率最高的一件事做到極致。",
      advice: "遇到意見分歧先聽完對方前提，再給出具體方案會更有說服力。",
    },
    {
      tag: "靈感開鋒",
      headline: "創意與表達張力走高，利於提案與曝光",
      summary: "思緒流暢且容易抓到聽眾痛點，適合簡報、寫作、定價談判或主動聯繫關鍵貴人。",
      advice: "把靈光一閃的點子立刻落成清單，傍晚前完成一次具體交付。",
    },
    {
      tag: "穩中求勝",
      headline: "節奏明快但忌急躁，守住原則即得利",
      summary: "外在變數略多，保持原本排程與預算紅線能避開不必要的消耗，反而顯出你的定力。",
      advice: "午後適合短暫離席散步換氣，避免在疲勞時做財務或人事承諾。",
    },
  ],
  earth: [
    {
      tag: "務實收割",
      headline: "條理與執行力在線，適合敲定合約與預算",
      summary: "今日星氣利於結構化工作，整理帳務、優化流程或推進長期專案都能看見扎實進度。",
      advice: "先處理最花心力的結構任務，下午再回覆零散訊息效率倍增。",
    },
    {
      tag: "厚積薄發",
      headline: "細節見真章，微調舊案帶來意外加分",
      summary: "過去累積的信用與作品今日開始發酵，主動回訪合作夥伴或檢視舊檔案可能有新機會。",
      advice: "給自己保留一段不被打擾的深度工作時段，拒絕臨時插入的低優先請求。",
    },
    {
      tag: "調衡節律",
      headline: "照顧身體與環境秩序，運勢隨之轉順",
      summary: "土象能量偏向修復與校準，整理桌面、補充足夠水分與規律飲食能顯著拉升專注力。",
      advice: "不必急著把所有待辦清零，完成三件核心事項就算圓滿。",
    },
    {
      tag: "借力成局",
      headline: "資源整合運勢抬頭，適合分工與外包",
      summary: "單打獨鬥耗能較高，把重複性事務交給工具或夥伴，你能騰出空間做更高價值的決策。",
      advice: "討論條件時把驗收標準與時程寫清楚，合作會格外順暢。",
    },
  ],
  air: [
    {
      tag: "思路通透",
      headline: "洞察力與串聯力極佳，適合跨界對話",
      summary: "風象星氣活躍，資訊吸收速度快，特別適合腦力激盪、市場研究、寫作或社群交流。",
      advice: "把討論收斂成 3 個可執行的下一步，避免想法太多反而分散焦點。",
    },
    {
      tag: "去蕪存菁",
      headline: "減少資訊雜訊，專注單一主軸見效最快",
      summary: "今日容易被多方訊息牽動注意力，主動關閉非必要通知能讓你比平時早一小時收工。",
      advice: "重要回覆先草擬重點再送出，簡潔有力的語氣最能贏得信任。",
    },
    {
      tag: "貴人相逢",
      headline: "人脈磁場活絡，舊識與新局皆有收穫",
      summary: "一次輕鬆的交流就可能帶來關鍵情報或合作引薦，保持開放好奇的姿態最容易遇見驚喜。",
      advice: "主動發一則簡短問候給許久未聯繫的專業夥伴，效果超乎預期。",
    },
    {
      tag: "彈性應變",
      headline: "計畫略有微調無妨，順勢切換更省力",
      summary: "臨時變動其實藏著更好的捷徑，保持彈性並以終為始思考，就能把突發狀況轉成優勢。",
      advice: "晚間適合閱讀或靜心書寫 5 分鐘，替高速運轉的大腦降溫。",
    },
  ],
  water: [
    {
      tag: "直覺敏銳",
      headline: "對人情與局勢感知精準，適合深度對談",
      summary: "水象星氣溫潤透亮，你能讀懂言外之意，在關係修復、客戶同理或創作表達上特別加分。",
      advice: "相信第一時間的內在判斷，同時用具體事實替直覺加上一層安全網。",
    },
    {
      tag: "靜水流深",
      headline: "適合幕後籌備與美感打磨，不急於表態",
      summary: "今日能量向內收束，把精力放在研究、設計細節或私下準備，待時機成熟再亮牌更具份量。",
      advice: "別把別人的情緒壓力全攬在自己身上，劃清界線反而更有餘裕幫人。",
    },
    {
      tag: "溫潤聚緣",
      headline: "情感與合作溫度升高，善意回饋明顯",
      summary: "真誠的肯定與細膩的體貼今天特別有感染力，利於拉近重要關係、凝聚團隊向心力。",
      advice: "安排一頓舒心的餐食或與信任的人聊聊近況，能快速補滿內在電量。",
    },
    {
      tag: "清心轉念",
      headline: "放下過度推演，回到當下可掌控的小事",
      summary: "情緒波動略微敏感時，把注意力拉回眼前一件具體任務，動起來之後焦慮就會自然消散。",
      advice: "睡前遠離螢幕 20 分鐘並做三次深長呼吸，明天醒來思路會格外清明。",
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
  luckyNumber: number;
  compatibleSign: ZodiacSignMeta;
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
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const dateKey = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  const dateLabel = `${m}月${d}日 週${weekdays[now.getDay()]}`;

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

  // Element harmony bonus with current solar season sign
  const seasonSignId = resolveSunSignFromBirth(m, d);
  const seasonSign = ZODIAC_SIGNS.find((s) => s.id === seasonSignId) ?? ZODIAC_SIGNS[0];
  const harmonyPairs: Record<WesternElement, WesternElement[]> = {
    fire: ["fire", "air"],
    air: ["air", "fire"],
    earth: ["earth", "water"],
    water: ["water", "earth"],
  };
  const elementBonus = harmonyPairs[sign.element].includes(seasonSign.element) ? 6 : 0;

  // Deterministic dimension scores (66..96)
  const h1 = fnv1a32(`${dateKey}:${sign.id}:career`);
  const h2 = fnv1a32(`${dateKey}:${sign.id}:love`);
  const h3 = fnv1a32(`${dateKey}:${sign.id}:wellness`);
  const hMeta = fnv1a32(`${dateKey}:${sign.id}:meta`);

  const career = Math.min(96, 68 + (h1 % 23) + elementBonus);
  const love = Math.min(96, 66 + (h2 % 25) + Math.floor(elementBonus / 2));
  const wellness = Math.min(96, 68 + (h3 % 23) + Math.floor(elementBonus / 2));
  const overall = Math.round(career * 0.36 + love * 0.32 + wellness * 0.32);

  const themes = [...FOCUS_THEMES[sign.element], ...DAILY_HOROSCOPE_EXTRA_THEMES[sign.element]];
  const theme = themes[(hMeta >>> 0) % themes.length] ?? themes[0];
  const allKilnColors = [...SONG_LUCKY_COLORS, ...SONG_KILN_EXTRA_COLORS];
  const luckyColor =
    allKilnColors[(hMeta >>> 4) % allKilnColors.length] ?? allKilnColors[0];
  const closingWhisper = pickSiteLexicon(DAILY_RITUAL_CLOSING_WHISPERS, `${dateKey}:${sign.id}:whisper`);
  const luckyNumber = ((hMeta >>> 8) % 9) + 1;

  // Compatible sign from harmonious element (prefer trine / sextile offset: +4, +8, +2)
  const compatOffsets = [4, 8, 2, 10];
  const compatOffset = compatOffsets[(hMeta >>> 12) % compatOffsets.length] ?? 4;
  const compatIdx = (((signIdx >= 0 ? signIdx : 0) + compatOffset) % 12 + 12) % 12;
  const compatibleSign = ZODIAC_SIGNS[compatIdx] ?? ZODIAC_SIGNS[0];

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
      body: `【${briefing.focusTag}】${briefing.headline}。幸運色「${briefing.luckyColor.name}」${almanacTail}，點開查看完整四維解析。`,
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
