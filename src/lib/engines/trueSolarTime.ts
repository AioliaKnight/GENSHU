import * as Astronomy from "astronomy-engine";
import type { BirthTimeConvention, TrueSolarTimeResult } from "../types";

export interface CityPreset {
  name: string;
  longitude: number;
  latitude: number;
  timezoneOffset: number;
}

export const CITY_PRESETS: CityPreset[] = [
  // 台灣主要城市
  { name: "台北 (121.56°E)", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 },
  { name: "桃園 (121.30°E)", longitude: 121.3, latitude: 24.99, timezoneOffset: 8 },
  { name: "新竹 (120.97°E)", longitude: 120.97, latitude: 24.81, timezoneOffset: 8 },
  { name: "台中 (120.68°E)", longitude: 120.68, latitude: 24.15, timezoneOffset: 8 },
  { name: "嘉義 (120.45°E)", longitude: 120.45, latitude: 23.48, timezoneOffset: 8 },
  { name: "台南 (120.23°E)", longitude: 120.23, latitude: 23.0, timezoneOffset: 8 },
  { name: "高雄 (120.30°E)", longitude: 120.3, latitude: 22.63, timezoneOffset: 8 },
  { name: "花蓮 (121.60°E)", longitude: 121.6, latitude: 23.99, timezoneOffset: 8 },
  // 港澳與中國主要城市
  { name: "香港 (114.17°E)", longitude: 114.17, latitude: 22.32, timezoneOffset: 8 },
  { name: "澳門 (113.54°E)", longitude: 113.54, latitude: 22.2, timezoneOffset: 8 },
  { name: "北京 (116.41°E)", longitude: 116.41, latitude: 39.9, timezoneOffset: 8 },
  { name: "上海 (121.47°E)", longitude: 121.47, latitude: 31.23, timezoneOffset: 8 },
  { name: "廣州 (113.26°E)", longitude: 113.26, latitude: 23.13, timezoneOffset: 8 },
  { name: "深圳 (114.06°E)", longitude: 114.06, latitude: 22.54, timezoneOffset: 8 },
  { name: "杭州 (120.16°E)", longitude: 120.16, latitude: 30.27, timezoneOffset: 8 },
  { name: "南京 (118.80°E)", longitude: 118.8, latitude: 32.06, timezoneOffset: 8 },
  { name: "蘇州 (120.59°E)", longitude: 120.59, latitude: 31.3, timezoneOffset: 8 },
  { name: "廈門 (118.09°E)", longitude: 118.09, latitude: 24.48, timezoneOffset: 8 },
  { name: "武漢 (114.31°E)", longitude: 114.31, latitude: 30.59, timezoneOffset: 8 },
  { name: "成都 (104.07°E)", longitude: 104.07, latitude: 30.57, timezoneOffset: 8 },
  { name: "重慶 (106.55°E)", longitude: 106.55, latitude: 29.56, timezoneOffset: 8 },
  { name: "西安 (108.94°E)", longitude: 108.94, latitude: 34.34, timezoneOffset: 8 },
  { name: "天津 (117.20°E)", longitude: 117.2, latitude: 39.08, timezoneOffset: 8 },
  { name: "青島 (120.38°E)", longitude: 120.38, latitude: 36.07, timezoneOffset: 8 },
  // 亞太主要城市
  { name: "新加坡 (103.82°E)", longitude: 103.82, latitude: 1.35, timezoneOffset: 8 },
  { name: "吉隆坡 (101.69°E)", longitude: 101.69, latitude: 3.14, timezoneOffset: 8 },
  { name: "曼谷 (100.50°E)", longitude: 100.5, latitude: 13.76, timezoneOffset: 7 },
  { name: "胡志明市 (106.66°E)", longitude: 106.66, latitude: 10.82, timezoneOffset: 7 },
  { name: "東京 (139.69°E)", longitude: 139.69, latitude: 35.68, timezoneOffset: 9 },
  { name: "大阪 (135.50°E)", longitude: 135.5, latitude: 34.69, timezoneOffset: 9 },
  { name: "首爾 (126.98°E)", longitude: 126.98, latitude: 37.57, timezoneOffset: 9 },
  { name: "雪梨 (151.21°E)", longitude: 151.21, latitude: -33.87, timezoneOffset: 10 },
  { name: "墨爾本 (144.96°E)", longitude: 144.96, latitude: -37.81, timezoneOffset: 10 },
  { name: "奧克蘭 (174.76°E)", longitude: 174.76, latitude: -36.85, timezoneOffset: 12 },
  // 歐美主要城市
  { name: "倫敦 (0.13°W)", longitude: -0.13, latitude: 51.51, timezoneOffset: 0 },
  { name: "巴黎 (2.35°E)", longitude: 2.35, latitude: 48.86, timezoneOffset: 1 },
  { name: "法蘭克福 (8.68°E)", longitude: 8.68, latitude: 50.11, timezoneOffset: 1 },
  { name: "紐約 (74.01°W)", longitude: -74.01, latitude: 40.71, timezoneOffset: -5 },
  { name: "多倫多 (79.38°W)", longitude: -79.38, latitude: 43.65, timezoneOffset: -5 },
  { name: "舊金山 (122.42°W)", longitude: -122.42, latitude: 37.77, timezoneOffset: -8 },
  { name: "洛杉磯 (118.24°W)", longitude: -118.24, latitude: 34.05, timezoneOffset: -8 },
  { name: "溫哥華 (123.12°W)", longitude: -123.12, latitude: 49.28, timezoneOffset: -8 },
];

const SHICHEN_NAMES = [
  "早子時 (00:00-01:00)",
  "丑時 (01:00-03:00)",
  "寅時 (03:00-05:00)",
  "卯時 (05:00-07:00)",
  "辰時 (07:00-09:00)",
  "巳時 (09:00-11:00)",
  "午時 (11:00-13:00)",
  "未時 (13:00-15:00)",
  "申時 (15:00-17:00)",
  "酉時 (17:00-19:00)",
  "戌時 (19:00-21:00)",
  "亥時 (21:00-23:00)",
  "晚子時 (23:00-24:00)",
];

function hourToShichenIndex(hour: number): number {
  if (hour === 0) return 0;
  if (hour === 23) return 12;
  return Math.floor((hour + 1) / 2);
}

/**
 * Computes effective BaZi day key under Sect 1 (23:00 late-Zi advances to next day),
 * matching BaziQA v2.3.0 & iztro ZiWei convention.
 */
function effectiveSect1DayKey(utcMs: number): string {
  const dt = new Date(utcMs);
  const effective = dt.getUTCHours() >= 23 ? new Date(utcMs + 3600 * 1000) : dt;
  const y = effective.getUTCFullYear();
  const m = String(effective.getUTCMonth() + 1).padStart(2, "0");
  const d = String(effective.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Exact Astronomical Equation of Time (均時差, in minutes) computed via NASA-grade astronomy-engine:
 * EoT = (Apparent Solar Time - Mean Solar Time) = (GAST - Sun_Apparent_RA - UT_hours + 12h) * 60
 * Accurate to < 1 second across centuries (replaces 3-term Fourier approximation).
 */
export function equationOfTimeMinutes(utcDate: Date): number {
  const time = Astronomy.MakeTime(utcDate);
  const gastHours = Astronomy.SiderealTime(time);
  const eq = Astronomy.Equator(Astronomy.Body.Sun, time, new Astronomy.Observer(0, 0, 0), true, true);
  const utHours =
    utcDate.getUTCHours() + utcDate.getUTCMinutes() / 60 + utcDate.getUTCSeconds() / 3600;

  // Apparent Solar Time at Greenwich = GAST - Sun_RA + 12h (mod 24)
  // Mean Solar Time at Greenwich = UT_hours
  let diffHours = (gastHours - eq.ra + 12 - utHours) % 24;
  if (diffHours > 12) diffHours -= 24;
  if (diffHours < -12) diffHours += 24;
  return diffHours * 60;
}

/**
 * Historical Daylight Saving Time (歷史夏令時 / 日光節約時間) detector for East Asia (UTC+8 regions):
 * - Taiwan (119.5°E–122.5°E): pre-1945 UTC+9; 1945–1961, 1974–1975, 1979 DST
 * - Singapore / Peninsular Malaysia: pre-1982 UTC+7:30
 * - Mainland China (100°E–135°E, excluding TW/HK): 1986–1991 (mid-April to mid-September)
 * - Hong Kong / Macau (113°E–115°E): 1946–1976, 1979 (late April to mid-October)
 * Reference: BaziQA v2.3.0 / openfate-ai/bazi-engine IANA historical timezone & DST rules
 */
export function detectHistoricalDst(
  year: number,
  month: number,
  day: number,
  longitude: number,
  timezoneOffset: number,
  latitude?: number
): { active: boolean; offsetMin: number; region: string; note: string } {
  if (timezoneOffset !== 8) {
    return { active: false, offsetMin: 0, region: "標準時區", note: "未落入東亞歷史夏令時區間" };
  }
  const md = month * 100 + day;
  const lat = typeof latitude === "number" && Number.isFinite(latitude) ? latitude : 25.03;

  // Taiwan geographic bounding box (21.5°N–25.6°N, 119.3°E–122.5°E)
  // Distinguishes Taiwan cleanly from Shanghai (31.2°N), Hangzhou (30.3°N), Qingdao (36.1°N), Dalian (38.9°N)
  const isTaiwanBox = longitude >= 119.3 && longitude <= 122.5 && lat >= 21.5 && lat <= 25.6;
  // Hong Kong / Macau bounding box (did not adopt Mainland 1986–1991 DST)
  const isHkMacauBox = longitude >= 113.4 && longitude <= 114.6 && lat >= 22.0 && lat <= 22.6;

  // Taiwan pre-1945 Japanese-era standard time (UTC+9, 60 min ahead of UTC+8)
  if (isTaiwanBox && year < 1945) {
    return {
      active: true,
      offsetMin: -60,
      region: "台灣歷史時區（UTC+9）",
      note: `${year} 年台灣當時採用東九區標準時（UTC+9），已自動將表定時間回撥 60 分鐘再計算真太陽時。`,
    };
  }

  // Singapore / Peninsular Malaysia pre-1982 standard time (UTC+7:30, 30 min behind UTC+8)
  const isSgMyBox = longitude >= 99.5 && longitude <= 105.0 && lat >= 1.0 && lat <= 6.8;
  if (isSgMyBox && year < 1982) {
    return {
      active: true,
      offsetMin: 30,
      region: "馬新歷史時區（UTC+7:30）",
      note: `${year} 年新加坡與馬來半島採用 UTC+7:30 標準時，已自動校正 +30 分鐘再計算真太陽時。`,
    };
  }

  // Taiwan historical DST (台灣日光節約時間)
  if (isTaiwanBox) {
    const twRanges: Record<number, [number, number]> = {
      1945: [501, 930], 1946: [515, 930], 1947: [415, 1031], 1948: [501, 930],
      1949: [501, 930], 1950: [501, 930], 1951: [501, 930], 1952: [301, 1031],
      1953: [401, 1031], 1954: [401, 1031], 1955: [401, 930], 1956: [401, 930],
      1957: [401, 930], 1958: [401, 930], 1959: [401, 930], 1960: [401, 930],
      1961: [401, 930], 1974: [401, 930], 1975: [401, 930], 1979: [701, 930],
    };
    const rng = twRanges[year];
    if (rng && md >= rng[0] && md <= rng[1]) {
      return {
        active: true,
        offsetMin: -60,
        region: "台灣歷史夏令時",
        note: `${year} 年台灣實施日光節約時間，已自動將表定時間回撥 60 分鐘再計算真太陽時。`,
      };
    }
  }

  // Hong Kong / Macau wartime DST & UTC+9 occupation period (1941-06-15 to 1945-09-15)
  if (
    isHkMacauBox &&
    ((year === 1941 && md >= 615) ||
      (year >= 1942 && year <= 1944) ||
      (year === 1945 && md <= 915))
  ) {
    return {
      active: true,
      offsetMin: -60,
      region: "港澳歷史夏令／戰時時區（UTC+9）",
      note: `${year} 年香港／澳門實施夏令時與戰時東九區標準時（UTC+9），已自動將表定時間回撥 60 分鐘再計算真太陽時。`,
    };
  }

  // Hong Kong / Macau historical DST (1946–1976, 1979: late April to mid-October)
  if (isHkMacauBox && ((year >= 1946 && year <= 1976) || year === 1979)) {
    const hkStart = year === 1979 ? 513 : 420;
    const hkEnd = 1020;
    if (md >= hkStart && md <= hkEnd) {
      return {
        active: true,
        offsetMin: -60,
        region: "港澳歷史夏令時",
        note: `${year} 年香港／澳門實施夏令時，已自動將表定時間回撥 60 分鐘再計算真太陽時。`,
      };
    }
  }

  // China Mainland historical DST (1986-1991, excluding Taiwan & HK/Macau & Singapore/Malaysia < 18°N)
  if (year >= 1986 && year <= 1991 && !isTaiwanBox && !isHkMacauBox && lat >= 18.0) {
    const cnStart = year === 1986 ? 504 : 412;
    const cnEnd = 915;
    if (md >= cnStart && md <= cnEnd) {
      return {
        active: true,
        offsetMin: -60,
        region: "中國大陸歷史夏令時",
        note: `${year} 年屬中國大陸夏令時期間，已自動將表定時間回撥 60 分鐘再計算真太陽時。`,
      };
    }
  }

  return { active: false, offsetMin: 0, region: "標準時區", note: "非夏令時實施期間" };
}

export function computeTrueSolarTime(
  dateStr: string,
  timeStr: string,
  longitude = 120.0,
  timezoneOffset = 8,
  latitude?: number,
  timeConvention: BirthTimeConvention = "true_solar"
): TrueSolarTimeResult {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);

  const standardMeridian = timezoneOffset * 15;
  const longitudeOffsetMin = (longitude - standardMeridian) * 4;

  // Historical DST check (Taiwan 1945-1979 / Mainland China 1986-1991)
  const dstApplied = detectHistoricalDst(y, m, d, longitude, timezoneOffset, latitude);

  // Compute exact UTC timestamp for civil time so EoT evaluates at the exact birth instant
  const civilAsUtcMs = Date.UTC(y, m - 1, d, hh, mm, 0);
  const dstAdjustedMs = civilAsUtcMs + dstApplied.offsetMin * 60 * 1000;
  const actualUtcDate = new Date(
    dstAdjustedMs - Math.round(timezoneOffset * 3600 * 1000)
  );
  const eotMin = equationOfTimeMinutes(actualUtcDate);
  const totalOffsetMin = dstApplied.offsetMin + longitudeOffsetMin + eotMin;

  // Apply offset in UTC milliseconds to avoid host TZ interference
  const trueSolarUtcMs = civilAsUtcMs + Math.round(totalOffsetMin * 60 * 1000);
  const trueSolarAdj = new Date(trueSolarUtcMs);
  const trueSolarShichenIdx = hourToShichenIndex(trueSolarAdj.getUTCHours());

  // Select active effective timestamp per BirthTimeConvention (BaziQA v2.3.0: true_solar | stated | clock)
  const effectiveMs =
    timeConvention === "clock"
      ? civilAsUtcMs
      : timeConvention === "stated"
      ? dstAdjustedMs
      : trueSolarUtcMs;
  const adj = new Date(effectiveMs);

  const sy = adj.getUTCFullYear();
  const sm = adj.getUTCMonth() + 1;
  const sd = adj.getUTCDate();
  const sh = adj.getUTCHours();
  const smin = adj.getUTCMinutes();

  const pad = (n: number) => String(n).padStart(2, "0");
  // iztro time index convention: 0=早子(00), 1=丑(01-02), ..., 11=亥(21-22), 12=晚子(23)
  const shichenIndex = hourToShichenIndex(sh);

  // Three-Convention Time Variance Audit (BaziQA v2.3.0: raw civil clock vs DST/historical TZ vs true solar)
  const clockShichenIdx = hourToShichenIndex(hh);
  const dstAdjDate = new Date(dstAdjustedMs);
  const dstShichenIdx = hourToShichenIndex(dstAdjDate.getUTCHours());
  const toBranchIdx = (idx: number) => (idx === 12 ? 0 : idx);
  const hourPillarVaries =
    new Set([toBranchIdx(clockShichenIdx), toBranchIdx(dstShichenIdx), toBranchIdx(trueSolarShichenIdx)]).size > 1;
  const dayPillarVaries =
    new Set([
      effectiveSect1DayKey(civilAsUtcMs),
      effectiveSect1DayKey(dstAdjustedMs),
      effectiveSect1DayKey(trueSolarUtcMs),
    ]).size > 1;
  const activeConvLabel =
    timeConvention === "clock"
      ? "原樣鐘錶時（clock）"
      : timeConvention === "stated"
      ? "扣除歷史夏令時標準時（stated）"
      : "真太陽時（true_solar）";
  const conventionVariance = {
    hourPillarVaries,
    dayPillarVaries,
    clockShichenName: SHICHEN_NAMES[clockShichenIdx],
    dstAdjustedShichenName: SHICHEN_NAMES[dstShichenIdx],
    trueSolarShichenName: SHICHEN_NAMES[trueSolarShichenIdx],
    note:
      hourPillarVaries || dayPillarVaries
        ? `表定鐘錶時間（${SHICHEN_NAMES[clockShichenIdx]}）、標準去夏令時（${SHICHEN_NAMES[dstShichenIdx]}）與真太陽時（${SHICHEN_NAMES[trueSolarShichenIdx]}）跨越${
            dayPillarVaries ? "日柱與時柱交界" : "時柱交界"
          }，目前以「${activeConvLabel}」排盤；依 BaziQA 實證建議同步對照相鄰時辰以反事實校驗。`
        : undefined,
  };

  // Boundary Guard: detect ±5 min near any odd-hour Shichen switch or 00:00/23:00 midnight switch
  const totalMins = sh * 60 + smin;
  const edgeMins = [0, 60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140, 1260, 1380, 1440];
  let minutesToEdge = 999;
  let closestEdge = 0;
  for (const em of edgeMins) {
    const dEdge = Math.abs(totalMins - em);
    if (dEdge < minutesToEdge) {
      minutesToEdge = dEdge;
      closestEdge = em;
    }
  }
  const nearShichenBoundary = minutesToEdge <= 5;
  const nearMidnight = (closestEdge === 0 || closestEdge === 1380 || closestEdge === 1440) && minutesToEdge <= 5;
  const adjIdx = totalMins < closestEdge
    ? (shichenIndex + 1) % SHICHEN_NAMES.length
    : (shichenIndex - 1 + SHICHEN_NAMES.length) % SHICHEN_NAMES.length;
  const adjacentShichen = nearShichenBoundary ? SHICHEN_NAMES[adjIdx] : undefined;
  const boundaryGuard = {
    nearShichenBoundary,
    nearMidnight,
    minutesToEdge,
    adjacentShichen,
    warning: nearShichenBoundary
      ? `真太陽時（${pad(sh)}:${pad(smin)}）距離時辰交界僅差 ${minutesToEdge} 分鐘，若記憶誤差幾分鐘即會落入「${adjacentShichen}」，建議同步對照相鄰時辰驗證人生事件。`
      : undefined,
  };

  return {
    civilTime: `${dateStr} ${pad(hh)}:${pad(mm)}`,
    trueSolarTime: `${sy}-${pad(sm)}-${pad(sd)} ${pad(sh)}:${pad(smin)}`,
    longitudeOffsetMin: Math.round(longitudeOffsetMin * 10) / 10,
    equationOfTimeMin: Math.round(eotMin * 10) / 10,
    totalOffsetMin: Math.round(totalOffsetMin * 10) / 10,
    shichenIndex,
    shichenName: SHICHEN_NAMES[shichenIndex],
    solarDate: { year: sy, month: sm, day: sd, hour: sh, minute: smin },
    activeConvention: timeConvention,
    dstApplied,
    boundaryGuard,
    conventionVariance,
  };
}
