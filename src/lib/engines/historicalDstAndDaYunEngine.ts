/**
 * Historical Daylight Saving Time (DST) Detector & Second-Level DaYun Onset Calculator
 * (台灣 1945–1979 / 中國大陸 1986–1991 歷史夏令時校正 × 八字秒級精確起運引擎)
 *
 * Grounded in:
 * - Official historical DST records for Taiwan (1945–1961, 1974–1975, 1979) & PRC (1986–1991)
 * - Classical ZiPing DaYun onset ratio: 3 days = 1 year, 1 day = 4 months, 1 hour = 5 days,
 *   1 minute = 2 hours, 1 second = 2 minutes (120× time-dilation scale)
 */

import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";

export interface HistoricalDstReport {
  isDstActive: boolean;
  region: "台灣歷史夏令時" | "中國大陸歷史夏令時" | "無夏令時";
  periodLabel: string;
  offsetMinutes: number; // -60 when DST active, else 0
  advisory: string;
}

export interface SecondLevelDaYunOnset {
  direction: "順行" | "逆行";
  anchorJieQiName: string;
  anchorJieQiSolar: string;
  secondsToJieQi: number;
  years: number;
  months: number;
  days: number;
  hours: number;
  exactLabel: string;
  onsetSolarDate: string;
}

interface DstWindow {
  year: number;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

// Official PRC Summer Time windows (1986–1991)
const PRC_DST_WINDOWS: DstWindow[] = [
  { year: 1986, startMonth: 5, startDay: 4, endMonth: 9, endDay: 14 },
  { year: 1987, startMonth: 4, startDay: 12, endMonth: 9, endDay: 13 },
  { year: 1988, startMonth: 4, startDay: 10, endMonth: 9, endDay: 11 },
  { year: 1989, startMonth: 4, startDay: 16, endMonth: 9, endDay: 17 },
  { year: 1990, startMonth: 4, startDay: 15, endMonth: 9, endDay: 16 },
  { year: 1991, startMonth: 4, startDay: 14, endMonth: 9, endDay: 15 },
];

// Official Taiwan Summer Time windows (1945–1961, 1974–1975, 1979)
const TAIWAN_DST_WINDOWS: DstWindow[] = [
  { year: 1945, startMonth: 5, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1946, startMonth: 5, startDay: 15, endMonth: 9, endDay: 30 },
  { year: 1947, startMonth: 4, startDay: 15, endMonth: 10, endDay: 31 },
  { year: 1948, startMonth: 5, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1949, startMonth: 5, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1950, startMonth: 5, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1951, startMonth: 5, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1952, startMonth: 3, startDay: 1, endMonth: 10, endDay: 31 },
  { year: 1953, startMonth: 4, startDay: 1, endMonth: 10, endDay: 31 },
  { year: 1954, startMonth: 4, startDay: 1, endMonth: 10, endDay: 31 },
  { year: 1955, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1956, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1957, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1958, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1959, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1960, startMonth: 6, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1961, startMonth: 6, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1974, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1975, startMonth: 4, startDay: 1, endMonth: 9, endDay: 30 },
  { year: 1979, startMonth: 7, startDay: 1, endMonth: 9, endDay: 30 },
];

function isDateInWindow(year: number, month: number, day: number, w: DstWindow): boolean {
  if (year !== w.year) return false;
  const val = month * 100 + day;
  return val >= w.startMonth * 100 + w.startDay && val <= w.endMonth * 100 + w.endDay;
}

const TAIWAN_CITY_HINTS = ["台北", "臺北", "新北", "桃園", "台中", "臺中", "台南", "臺南", "高雄", "基隆", "新竹", "嘉義", "屏東", "花蓮", "台東", "臺東", "宜蘭", "彰化", "南投", "雲林", "苗栗", "澎湖", "台灣", "臺灣", "Taipei", "Taichung", "Kaohsiung", "Taiwan"];
const MAINLAND_CITY_HINTS = ["上海", "杭州", "蘇州", "南京", "青島", "大連", "寧波", "溫州", "廈門", "福州", "北京", "廣州", "深圳", "成都", "重慶", "武漢", "西安", "天津", "中國", "Shanghai", "Beijing", "Shenzhen", "Guangzhou", "Hangzhou", "Nanjing", "Suzhou", "Chengdu", "Wuhan", "Tianjin", "Qingdao", "Xiamen"];
const NON_PRC_UTC8_HINTS = ["香港", "澳門", "新加坡", "吉隆坡", "Hong Kong", "Macau", "Singapore", "Kuala Lumpur"];

export function detectHistoricalDst(
  year: number,
  month: number,
  day: number,
  city?: string,
  longitude?: number,
  latitude?: number,
  alreadyCorrected = false
): HistoricalDstReport {
  const cityStr = city || "";
  const isTaiwanCity = TAIWAN_CITY_HINTS.some((h) => cityStr.includes(h));
  const isMainlandCity = MAINLAND_CITY_HINTS.some((h) => cityStr.includes(h));
  const isNonPrcUtc8 = NON_PRC_UTC8_HINTS.some((h) => cityStr.includes(h));
  const inTaiwanLatLonBox =
    typeof longitude === "number" &&
    longitude >= 119.3 &&
    longitude <= 122.5 &&
    (typeof latitude === "number"
      ? latitude >= 21.5 && latitude <= 25.6
      : year <= 1980 && cityStr === "");

  const isTaiwanRegion =
    isTaiwanCity || (!isMainlandCity && !isNonPrcUtc8 && inTaiwanLatLonBox);

  if (isTaiwanRegion) {
    const tw = TAIWAN_DST_WINDOWS.find((w) => isDateInWindow(year, month, day, w));
    if (tw) {
      return {
        isDstActive: true,
        region: "台灣歷史夏令時",
        periodLabel: `${tw.year}/${tw.startMonth}/${tw.startDay}–${tw.endMonth}/${tw.endDay}`,
        offsetMinutes: -60,
        advisory: alreadyCorrected
          ? `此出生日期落於台灣歷史日光節約時間（${tw.year} 年 ${tw.startMonth}/${tw.startDay}–${tw.endMonth}/${tw.endDay}），系統已於真太陽時計算時自動回撥 60 分鐘，無須再手動減 1 小時。`
          : `此出生日期落於台灣歷史日光節約時間（${tw.year} 年 ${tw.startMonth}/${tw.startDay}–${tw.endMonth}/${tw.endDay}），當時鐘錶撥快 1 小時；若戶籍出生證明為鐘錶時間，建議將輸入時間減 1 小時覆核時辰。`,
      };
    }
  }

  const isLikelyMainland =
    !isTaiwanRegion &&
    !isNonPrcUtc8 &&
    (isMainlandCity ||
      (typeof latitude === "number"
        ? latitude >= 18.0 &&
          !(
            typeof longitude === "number" &&
            longitude >= 119.3 &&
            longitude <= 122.5 &&
            latitude >= 21.5 &&
            latitude <= 25.6
          )
        : false));

  const prc = isLikelyMainland
    ? PRC_DST_WINDOWS.find((w) => isDateInWindow(year, month, day, w))
    : undefined;
  if (prc) {
    return {
      isDstActive: true,
      region: "中國大陸歷史夏令時",
      periodLabel: `${prc.year}/${prc.startMonth}/${prc.startDay}–${prc.endMonth}/${prc.endDay}`,
      offsetMinutes: -60,
      advisory: alreadyCorrected
        ? `此出生日期落於中國大陸歷史夏令時期間（${prc.year} 年 ${prc.startMonth}/${prc.startDay}–${prc.endMonth}/${prc.endDay}），系統已於真太陽時計算時自動回撥 60 分鐘，無須再手動減 1 小時。`
        : `此出生日期落於中國大陸歷史夏令時期間（${prc.year} 年 ${prc.startMonth}/${prc.startDay}–${prc.endMonth}/${prc.endDay}），當時鐘錶撥快 1 小時；若出生紀錄為當時鐘錶時間，建議減 1 小時交叉核對時柱與紫微命宮。`,
    };
  }

  return {
    isDstActive: false,
    region: "無夏令時",
    periodLabel: "標準時制",
    offsetMinutes: 0,
    advisory: "此出生日期未受台灣或中國大陸歷史夏令時影響，直接採標準時區與真太陽時校正即可。",
  };
}

const YANG_STEMS = new Set(["甲", "丙", "戊", "庚", "壬"]);

/**
 * Second-Level Exact DaYun Onset Calculator (秒級精確起運)
 * Converts exact seconds between birth timestamp and nearest forward/backward JieQi (節)
 * using the canonical 3 days = 1 year (1 day = 120 days = 4 months; 1 hour = 5 days; 1 min = 2 hours).
 */
export function computeSecondLevelDaYunOnset(params: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second?: number;
  gender: "male" | "female";
  yearGan: string;
}): SecondLevelDaYunOnset {
  const { year, month, day, hour, minute, second = 0, gender, yearGan } = params;
  const isYangYear = YANG_STEMS.has(yearGan);
  const forward = (isYangYear && gender === "male") || (!isYangYear && gender === "female");
  const direction: "順行" | "逆行" = forward ? "順行" : "逆行";

  const birthSolar = Solar.fromYmdHms(year, month, day, hour, minute, second);
  const lunar = birthSolar.getLunar();
  const jieQi = forward ? lunar.getNextJie(false) : lunar.getPrevJie(false);
  const jqSolar = jieQi.getSolar();

  const birthMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const jqMs = Date.UTC(
    jqSolar.getYear(),
    jqSolar.getMonth() - 1,
    jqSolar.getDay(),
    jqSolar.getHour(),
    jqSolar.getMinute(),
    jqSolar.getSecond()
  );

  const secondsToJieQi = Math.max(0, Math.round(Math.abs(jqMs - birthMs) / 1000));

  // Canonical conversion: 3 days (259,200 sec) = 1 year (360 canonical days = 12 months)
  // => 1 day = 4 months = 120 days; 1 hour = 5 days = 120 hours; 1 min = 2 hours; 1 sec = 2 minutes.
  const totalExpandedHours = Math.round((secondsToJieQi * 120) / 3600);
  const years = Math.floor(totalExpandedHours / (360 * 24));
  let remHours = totalExpandedHours - years * 360 * 24;
  const months = Math.floor(remHours / (30 * 24));
  remHours -= months * 30 * 24;
  const days = Math.floor(remHours / 24);
  const hours = remHours % 24;

  // Approximate calendar onset date
  const onsetDateObj = new Date(birthMs);
  onsetDateObj.setUTCFullYear(onsetDateObj.getUTCFullYear() + years);
  onsetDateObj.setUTCMonth(onsetDateObj.getUTCMonth() + months);
  onsetDateObj.setUTCDate(onsetDateObj.getUTCDate() + days);
  const onsetSolarDate = `${onsetDateObj.getUTCFullYear()}-${String(onsetDateObj.getUTCMonth() + 1).padStart(2, "0")}-${String(onsetDateObj.getUTCDate()).padStart(2, "0")}`;

  return {
    direction,
    anchorJieQiName: toTraditionalDaoistText(jieQi.getName()),
    anchorJieQiSolar: jqSolar.toYmdHms(),
    secondsToJieQi,
    years,
    months,
    days,
    hours,
    exactLabel: `出生後 ${years} 歲 ${months} 個月 ${days} 天 ${hours} 小時起運`,
    onsetSolarDate,
  };
}
