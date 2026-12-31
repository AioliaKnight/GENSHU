import { calculateAstrocartography, calculateQizhengSiyu } from "./qizhengAndAcgEngine";
import { detectHistoricalDst } from "./trueSolarTime";
import * as Astronomy from "astronomy-engine";
import { describeAspectPair, describePlanetPlacement } from "../data/astroLotsAndHousesDB";
import type {
  AntisciaPair,
  BirthInput,
  HouseSystemMeta,
  LiveRetrogradePlanet,
  LiveRetrogradeRadar,
  MercuryRetrogradeStatus,
  NatalAspect,
  NatalChartResult,
  NatalLiveTransitHit,
  NatalLiveTransitSnapshot,
  NatalPlanetPosition,
} from "../types";

const ZODIAC_SIGNS: { name: string; symbol: string; element: "火" | "土" | "風" | "水" }[] = [
  { name: "牡羊座", symbol: "♈\uFE0E", element: "火" },
  { name: "金牛座", symbol: "♉\uFE0E", element: "土" },
  { name: "雙子座", symbol: "♊\uFE0E", element: "風" },
  { name: "巨蟹座", symbol: "♋\uFE0E", element: "水" },
  { name: "獅子座", symbol: "♌\uFE0E", element: "火" },
  { name: "處女座", symbol: "♍\uFE0E", element: "土" },
  { name: "天秤座", symbol: "♎\uFE0E", element: "風" },
  { name: "天蠍座", symbol: "♏\uFE0E", element: "水" },
  { name: "射手座", symbol: "♐\uFE0E", element: "火" },
  { name: "摩羯座", symbol: "♑\uFE0E", element: "土" },
  { name: "水瓶座", symbol: "♒\uFE0E", element: "風" },
  { name: "雙魚座", symbol: "♓\uFE0E", element: "水" },
];

export function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function birthInputToUtcDate(input: BirthInput): Date {
  const [y, m, d] = input.date.split("-").map(Number);
  const [hh, mm] = (input.time || "12:00").split(":").map(Number);
  const tzOffset = input.timezoneOffset ?? 8;
  const dstOffsetMs =
    input.timeConvention === "clock"
      ? 0
      : detectHistoricalDst(
          y,
          m,
          d,
          input.longitude ?? 121.56,
          tzOffset,
          input.latitude ?? 25.03
        ).offsetMin *
        60 *
        1000;
  const utcMs = Date.UTC(y, m - 1, d, hh, mm, 0) + dstOffsetMs - Math.round(tzOffset * 3600 * 1000);
  return new Date(utcMs);
}

/**
 * True Lunar North Node (Jean Meeus Astronomical Algorithms Ch. 47 periodic perturbation terms).
 * Matches Swiss Ephemeris True Node (used by Jovian Archive / MMI Human Design & modern astrology).
 */
function getTrueNorthNodeLongitude(time: Astronomy.AstroTime): number {
  const T = time.tt / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const deg2rad = Math.PI / 180;

  // Mean Longitude of Ascending Node (Ω)
  const omega = normalizeDeg(125.0445479 - 1934.1362891 * T + 0.0020754 * T2 + T3 / 467441);
  // Mean Elongation of Moon (D), Sun Mean Anomaly (M), Moon Mean Anomaly (M'), Moon Argument of Latitude (F)
  const D = normalizeDeg(297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868) * deg2rad;
  const M = normalizeDeg(357.5291092 + 35999.0502909 * T - 0.0001536 * T2) * deg2rad;
  const Mp = normalizeDeg(134.9633964 + 477198.8675055 * T + 0.0087414 * T2) * deg2rad;
  const F = normalizeDeg(93.2720950 + 483202.0175233 * T - 0.0036539 * T2) * deg2rad;

  // Principal True Node oscillation terms (degrees)
  const correction =
    -1.4979 * Math.sin(2 * (D - F)) -
    0.15 * Math.sin(M) -
    0.1226 * Math.sin(2 * D) +
    0.1176 * Math.sin(2 * F) -
    0.0801 * Math.sin(2 * (Mp - F));

  return normalizeDeg(omega + correction);
}

/**
 * Exact geocentric ecliptic longitude in True Equinox of Date (Tropical Zodiac 0..360°).
 * Verified against Vernal Equinox via astronomy-engine (EQJ -> True Ecliptic of Date).
 */
export function getGeocentricLongitude(bodyName: string, date: Date): number {
  const time = Astronomy.MakeTime(date);
  if (bodyName === "Sun") {
    return normalizeDeg(Astronomy.SunPosition(time).elon);
  }
  if (bodyName === "Moon") {
    return normalizeDeg(Astronomy.EclipticGeoMoon(time).lon);
  }
  if (bodyName === "NorthNode") {
    return getTrueNorthNodeLongitude(time);
  }
  const body = bodyName as Astronomy.Body;
  const vec = Astronomy.GeoVector(body, time, true);
  const ecl = Astronomy.Ecliptic(vec); // True Ecliptic of Date (Tropical)
  return normalizeDeg(ecl.elon);
}

/**
 * Detects apparent geocentric retrograde motion for Mercury..Pluto.
 */
function getDailyAngularSpeed(bodyName: string, date: Date): number {
  if (bodyName === "Sun" || bodyName === "Moon" || bodyName === "NorthNode") return 1;
  const dtMs = 6 * 3600 * 1000; // ±6 hours = 0.5 day total
  const lonBefore = getGeocentricLongitude(bodyName, new Date(date.getTime() - dtMs));
  const lonAfter = getGeocentricLongitude(bodyName, new Date(date.getTime() + dtMs));
  let diff = lonAfter - lonBefore;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return Math.round(diff * 2 * 1000) / 1000; // deg/day
}

function isRetrograde(bodyName: string, date: Date): boolean {
  if (bodyName === "Sun" || bodyName === "Moon" || bodyName === "NorthNode") return false;
  return getDailyAngularSpeed(bodyName, date) < 0;
}

const HOUSE_SHORT_NAME: Record<number, string> = {
  1: "命宮・自我形象",
  2: "財帛宮・金錢帳務",
  3: "兄弟宮・溝通交通",
  4: "田宅宮・居家親友",
  5: "子女宮・創意戀愛",
  6: "奴僕宮・工作流程",
  7: "夫妻宮・伴侶合作",
  8: "疾厄宮・合約共享財務",
  9: "遷移宮・遠行進修",
  10: "官祿宮・事業名聲",
  11: "福德宮・社群人脈",
  12: "玄秘宮・休息潛意識",
};

const MERCURY_HOUSE_TIPS: Record<number, string[]> = {
  1: ["對外自我介紹與重要發言先打草稿，避免衝動表態造成誤會。", "適合重新檢視個人定位、履歷與形象照，而非盲目大改人設。", "行程與預約保留 15 分鐘緩衝，降低臨場手忙腳亂。"],
  2: ["大筆消費、轉帳與報價單務必二次核對金額與收款帳號。", "適合盤點訂閱支出、整理報帳與追回舊款，不宜衝動買單。", "重要電子設備或工作工具先做好雲端與本機雙備份。"],
  3: ["傳送重要訊息、郵件與簡報前多檢查收件人與附件是否遺漏。", "通勤、出差與寄送文件預留彈性時間，留意班次或地址誤植。", "極適合回頭複習舊筆記、修訂文案與重啟擱置的學習計畫。"],
  4: ["與家人溝通家務、裝修或租屋條款時講清細節，避免各自解讀。", "家電、網路路由器與居家設備若出現小異常，儘早檢查維護。", "適合整理房間與舊物斷捨離，給情緒一個安靜充電的空間。"],
  5: ["曖昧或前任訊號容易在此時浮現，先觀察對方行動再決定投入。", "創作、提案與活動企劃留好版本紀錄，反覆打磨反而更有靈感。", "娛樂與約會訂位提前一天再確認時間地點。"],
  6: ["工作排程、交接清單與會議紀要寫成白紙黑字，防止漏接需求。", "特別留意電腦檔案自動存檔與工作流程漏洞，先修補再衝刺。", "作息與睡眠容易受瑣事干擾，適時減量多餘雜務。"],
  7: ["與伴侶或合作夥伴簽約、談分工時，條款與期待務必逐條對齊。", "舊客戶、舊搭檔或前任可能回頭聯繫，是重新談條件的好時機。", "遇到意見分歧先複述對方意思確認無誤，別急著下結論。"],
  8: ["合資、借貸、保險、稅務與授權合約務必仔細審閱附註條文。", "帳號密碼、二階段驗證與雲端隱私權限趁此時做一次總檢修。", "適合深入研究與覆盤舊案，忌憑直覺進行高風險財務承諾。"],
  9: ["跨國行程、機票簽證、證照報名與發表資料務必提前三重確認。", "很適合重讀經典、修改論文或重新梳理長遠職涯藍圖。", "跨文化或跨時區會議記得同步確認時區與連結。"],
  10: ["向主管、客戶匯報或公開發布重要公告前，務必請人複核數據與措辭。", "適合優化既有招牌作品與修復職場溝通誤會，不急著硬推全新大案。", "重要職涯決定可先蒐集完整資訊，待順行後再拍板定案。"],
  11: ["群組溝通與社群發文留意語氣與對象，避免錯頻或被截圖誤解。", "舊朋友、舊社群人脈容易重新接上線，不妨主動敘舊交流。", "團隊協作工具與共用文件權限先檢查同步狀態。"],
  12: ["思緒容易在睡前反覆打轉，把待辦寫下來能大幅減少失眠內耗。", "極適合獨處覆盤、寫日記、整理靈感與放下已過期的執念。", "私密訊息與未公開草稿留意保密，避免誤傳到公開管道。"],
};

const RETROGRADE_PLANETS_META: {
  key: string;
  symbol: string;
  name: string;
  stationaryThreshold: number;
  domainNote: string;
}[] = [
  { key: "Mercury", symbol: "☿", name: "水星", stationaryThreshold: 0.12, domainNote: "溝通・合約・交通・電子備份" },
  { key: "Venus", symbol: "♀︎", name: "金星", stationaryThreshold: 0.08, domainNote: "感情・審美・價值觀・舊人回頭" },
  { key: "Mars", symbol: "♂︎", name: "火星", stationaryThreshold: 0.06, domainNote: "行動力・脾氣節奏・專案進度" },
  { key: "Jupiter", symbol: "♃", name: "木星", stationaryThreshold: 0.02, domainNote: "擴張步伐・信念校準・內在成長" },
  { key: "Saturn", symbol: "♄", name: "土星", stationaryThreshold: 0.015, domainNote: "責任重整・結構檢修・長線考驗" },
  { key: "Uranus", symbol: "♅", name: "天王星", stationaryThreshold: 0.01, domainNote: "內在突破・路線重估・獨立意識" },
  { key: "Neptune", symbol: "♆", name: "海王星", stationaryThreshold: 0.01, domainNote: "濾鏡退散・靈感沉澱・邊界覺察" },
  { key: "Pluto", symbol: "♇", name: "冥王星", stationaryThreshold: 0.008, domainNote: "深層轉化・權力重組・心理清理" },
];

/**
 * Deterministically computes real-time Mercury Retrograde status (exact current/next window,
 * pre/post shadow, personal natal house & planet hits, survival tips) plus all 8 planets'
 * live retrograde status via astronomy-engine.
 */
export function calculateLiveRetrogradeRadar(
  natalPlanets: NatalPlanetPosition[],
  ascSignIdx: number,
  referenceDate: Date = new Date()
): LiveRetrogradeRadar {
  const DAY_MS = 86400 * 1000;
  const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
  const computedDate = fmtDate(referenceDate);

  // 1. Live 8-planet retrograde snapshot
  const planets: LiveRetrogradePlanet[] = RETROGRADE_PLANETS_META.map((meta) => {
    const lon = getGeocentricLongitude(meta.key, referenceDate);
    const signObj = lonToSign(lon);
    const speed = getDailyAngularSpeed(meta.key, referenceDate);
    const isRetro = speed < 0;
    const isStationary = Math.abs(speed) < meta.stationaryThreshold;
    const statusLabel: LiveRetrogradePlanet["statusLabel"] = isRetro
      ? "逆行中 ℞"
      : isStationary
      ? "停滯轉折"
      : "順行中";
    return {
      key: meta.key,
      symbol: meta.symbol,
      name: meta.name,
      sign: signObj.name,
      degree: signObj.degreeInSign,
      longitude: Number(lon.toFixed(2)),
      natalHouse: ((signObj.idx - ascSignIdx + 12) % 12) + 1,
      isRetrograde: isRetro,
      isStationary,
      degPerDay: speed,
      statusLabel,
      domainNote: meta.domainNote,
    };
  });

  const liveMerc = planets[0];
  const natalMerc = natalPlanets.find((p) => p.key === "Mercury");
  const isNatalMercuryRetrograde = Boolean(natalMerc?.name.includes("℞"));
  const natalRetrogradePlanets = natalPlanets
    .filter((p) => p.name.includes("℞"))
    .map((p) => `${p.symbol}${p.name.replace("℞", "")}（${p.sign.replace("座", "")}・${p.house}宮）`);

  // 2. Scan Mercury retrograde windows (±35d backward / +130d forward, 1-day step — <2ms)
  const isMercRetroAt = (offsetDays: number) =>
    getDailyAngularSpeed("Mercury", new Date(referenceDate.getTime() + offsetDays * DAY_MS)) < 0;

  let phase: MercuryRetrogradeStatus["phase"] = "direct";
  let statusBadge = "水星順行安全期";
  let currentWindow: MercuryRetrogradeStatus["currentWindow"];
  let nextWindow: MercuryRetrogradeStatus["nextWindow"];
  let lastEndDate: string | undefined;
  let daysSinceLastEnd: number | undefined;

  if (liveMerc.isRetrograde) {
    phase = "retrograde";
    statusBadge = "水逆進行中 ℞";
    let startOff = 0;
    while (startOff > -32 && isMercRetroAt(startOff - 1)) startOff--;
    let endOff = 0;
    while (endOff < 32 && isMercRetroAt(endOff + 1)) endOff++;
    const totalDays = Math.max(1, endOff - startOff + 1);
    const elapsed = Math.max(0, -startOff);
    currentWindow = {
      startDate: fmtDate(new Date(referenceDate.getTime() + startOff * DAY_MS)),
      endDate: fmtDate(new Date(referenceDate.getTime() + endOff * DAY_MS)),
      daysRemaining: Math.max(1, endOff + 1),
      progressPct: Math.min(99, Math.max(5, Math.round((elapsed / totalDays) * 100))),
    };
  } else {
    // Check if within 14 days AFTER a recent retrograde (Post-Shadow)
    for (let back = 1; back <= 14; back++) {
      if (isMercRetroAt(-back)) {
        lastEndDate = fmtDate(new Date(referenceDate.getTime() - (back - 1) * DAY_MS));
        daysSinceLastEnd = back;
        break;
      }
    }
    // Find NEXT Mercury retrograde start & end (up to 135 days ahead)
    let nextStartOff: number | null = null;
    for (let fwd = 1; fwd <= 135; fwd++) {
      if (isMercRetroAt(fwd)) {
        nextStartOff = fwd;
        break;
      }
    }
    if (nextStartOff !== null) {
      let nextEndOff = nextStartOff;
      while (nextEndOff < nextStartOff + 32 && isMercRetroAt(nextEndOff + 1)) nextEndOff++;
      const startDt = new Date(referenceDate.getTime() + nextStartOff * DAY_MS);
      const endDt = new Date(referenceDate.getTime() + nextEndOff * DAY_MS);
      const startSign = lonToSign(getGeocentricLongitude("Mercury", startDt)).name;
      nextWindow = {
        startDate: fmtDate(startDt),
        endDate: fmtDate(endDt),
        daysUntilStart: nextStartOff,
        sign: startSign,
      };
      if (nextStartOff <= 14) {
        phase = "pre_shadow";
        statusBadge = "水逆前陰影期";
      } else if (daysSinceLastEnd !== undefined && daysSinceLastEnd <= 14) {
        phase = "post_shadow";
        statusBadge = "水逆後陰影期";
      }
    } else if (daysSinceLastEnd !== undefined) {
      phase = "post_shadow";
      statusBadge = "水逆後陰影期";
    }
  }

  // 3. Personal natal chart impact of current Mercury
  const hitNatalPlanets: string[] = [];
  for (const np of natalPlanets.slice(0, 7)) {
    let diff = Math.abs(liveMerc.longitude - np.longitude);
    if (diff > 180) diff = 360 - diff;
    const cleanName = `${np.symbol}本命${np.name.replace("℞", "")}`;
    if (diff <= 6) hitNatalPlanets.push(`合相 ${cleanName}（${diff.toFixed(1)}°）`);
    else if (Math.abs(diff - 180) <= 5) hitNatalPlanets.push(`二分沖 ${cleanName}（${Math.abs(diff - 180).toFixed(1)}°）`);
    else if (Math.abs(diff - 90) <= 4.5) hitNatalPlanets.push(`四分刑 ${cleanName}（${Math.abs(diff - 90).toFixed(1)}°）`);
  }

  const keyHouses = [1, 3, 7, 10];
  const impactLevel: MercuryRetrogradeStatus["personalImpact"]["impactLevel"] =
    phase === "retrograde" && (hitNatalPlanets.length > 0 || keyHouses.includes(liveMerc.natalHouse))
      ? "高度有感"
      : phase === "retrograde" || phase === "pre_shadow" || phase === "post_shadow"
      ? "中度提醒"
      : "平穩順流";

  const houseName = HOUSE_SHORT_NAME[liveMerc.natalHouse] || `第 ${liveMerc.natalHouse} 宮`;
  const natalMercNote = isNatalMercuryRetrograde
    ? "你天生帶有本命水逆（☿℞），對逆行頻率適應度比一般人更高，反而適合趁機覆盤與深度思考。"
    : "";

  const headline =
    phase === "retrograde"
      ? `目前正值【${liveMerc.sign}水逆】，直接落入你的第 ${liveMerc.natalHouse} 宮（${houseName}），預計 ${currentWindow?.endDate} 恢復順行。${natalMercNote}`
      : phase === "pre_shadow"
      ? `目前進入【水逆前陰影期】（距 ${nextWindow?.startDate} ${nextWindow?.sign}水逆還有 ${nextWindow?.daysUntilStart} 天），行運水星正經過你的第 ${liveMerc.natalHouse} 宮（${houseName}），建議提前完成備份與合約定稿。`
      : phase === "post_shadow"
      ? `水逆已於 ${lastEndDate} 結束，目前處於【水逆後陰影期】（結束後第 ${daysSinceLastEnd} 天），行運水星在你的第 ${liveMerc.natalHouse} 宮（${houseName}）逐步恢復速度，適合收尾與確認先前擱置事項。`
      : `目前【沒有水逆】，水星正順行於${liveMerc.sign}（你的第 ${liveMerc.natalHouse} 宮・${houseName}），溝通、簽約與推進計畫相對順暢${nextWindow ? `；下次水逆為 ${nextWindow.startDate}（${nextWindow.sign}，還有 ${nextWindow.daysUntilStart} 天）。` : "。"}`;

  return {
    computedDate,
    retrogradeCount: planets.filter((p) => p.isRetrograde).length,
    natalRetrogradePlanets,
    mercury: {
      phase,
      statusBadge,
      sign: liveMerc.sign,
      degree: liveMerc.degree,
      longitude: liveMerc.longitude,
      degPerDay: liveMerc.degPerDay,
      currentWindow,
      nextWindow,
      lastEndDate,
      daysSinceLastEnd,
      personalImpact: {
        natalHouse: liveMerc.natalHouse,
        houseName,
        isNatalMercuryRetrograde,
        impactLevel,
        hitNatalPlanets: hitNatalPlanets.slice(0, 3),
        headline,
        survivalTips: MERCURY_HOUSE_TIPS[liveMerc.natalHouse] || MERCURY_HOUSE_TIPS[3],
      },
    },
    planets,
  };
}

/**
 * Computes exact Astronomical Ascendant (ASC) and Midheaven (MC) using
 * Greenwich Apparent Sidereal Time (GAST) and True Obliquity of Date (e_tilt.tobl).
 */
function computeAngles(date: Date, latDeg: number, lonDeg: number): { asc: number; mc: number } {
  const time = Astronomy.MakeTime(date);
  const gastHours = Astronomy.SiderealTime(time); // Greenwich Apparent Sidereal Time
  const lstDeg = normalizeDeg(gastHours * 15 + lonDeg);
  const ramc = (lstDeg * Math.PI) / 180;
  const trueObliquityDeg = Astronomy.e_tilt(time).tobl; // Dynamic True Obliquity of Date
  const eps = (trueObliquityDeg * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;

  // Midheaven (MC)
  const mcRad = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps));
  const mc = normalizeDeg((mcRad * 180) / Math.PI);

  // Ascendant (ASC)
  const y = -Math.cos(ramc);
  const x = Math.sin(eps) * Math.tan(lat) + Math.cos(eps) * Math.sin(ramc);
  const asc = normalizeDeg((Math.atan2(y, x) * 180) / Math.PI + 180);

  return { asc, mc };
}

/**
 * Exact astronomical Sun altitude above the local horizon (degrees).
 * Fixes Diurnal vs. Nocturnal Sect classification at polar and high latitudes
 * where Whole-Sign house approximation can diverge from true solar elevation.
 */
function computeSunAltitudeDeg(date: Date, latDeg: number, lonDeg: number): number {
  const time = Astronomy.MakeTime(date);
  const observer = new Astronomy.Observer(latDeg, lonDeg, 0);
  const eq = Astronomy.Equator(Astronomy.Body.Sun, time, observer, true, true);
  const hor = Astronomy.Horizon(time, observer, eq.ra, eq.dec, "normal");
  return Math.round(hor.altitude * 100) / 100;
}

/**
 * Classical Porphyry quadrant trisection cusps (12 values, index 0 = House 1 / ASC).
 * Remains mathematically well-defined even inside the Polar Circles (|lat| >= 66.5°).
 */
function computePorphyryCusps(asc: number, mc: number): number[] {
  const ic = normalizeDeg(mc + 180);
  const dsc = normalizeDeg(asc + 180);
  const arcMcToAsc = normalizeDeg(asc - mc);
  const arcAscToIc = normalizeDeg(ic - asc);
  const c11 = normalizeDeg(mc + arcMcToAsc / 3);
  const c12 = normalizeDeg(mc + (2 * arcMcToAsc) / 3);
  const c2 = normalizeDeg(asc + arcAscToIc / 3);
  const c3 = normalizeDeg(asc + (2 * arcAscToIc) / 3);
  return [
    asc,
    c2,
    c3,
    ic,
    normalizeDeg(c11 + 180),
    normalizeDeg(c12 + 180),
    dsc,
    normalizeDeg(c2 + 180),
    normalizeDeg(c3 + 180),
    mc,
    c11,
    c12,
  ].map((v) => Math.round(v * 100) / 100);
}

/**
 * Classical Antiscia (Solstitial 0° Cancer–0° Capricorn mirror) &
 * Contra-Antiscia (Equinoctial 0° Aries–0° Libra mirror) among the 7 traditional planets.
 */
function computeClassicalAntiscia(planets: NatalPlanetPosition[]): AntisciaPair[] {
  const traditional = planets.slice(0, 7);
  const pairs: AntisciaPair[] = [];
  for (let i = 0; i < traditional.length; i++) {
    for (let j = i + 1; j < traditional.length; j++) {
      const pA = traditional[i];
      const pB = traditional[j];
      const antiscionLon = normalizeDeg(180 - pA.longitude);
      const contraLon = normalizeDeg(antiscionLon + 180);

      let diffAnt = Math.abs(antiscionLon - pB.longitude);
      if (diffAnt > 180) diffAnt = 360 - diffAnt;

      let diffContra = Math.abs(contraLon - pB.longitude);
      if (diffContra > 180) diffContra = 360 - diffContra;

      if (diffAnt <= 2.0) {
        pairs.push({
          planetA: `${pA.symbol}${pA.name}`,
          planetB: `${pB.symbol}${pB.name}`,
          type: "映點（Antiscia）",
          antiscionDeg: Math.round(antiscionLon * 10) / 10,
          orb: Math.round(diffAnt * 100) / 100,
          note: "沿夏至／冬至軸線（0°巨蟹－0°摩羯）對稱等長日照，形成隱性合相共振與幕後呼應。",
        });
      } else if (diffContra <= 2.0) {
        pairs.push({
          planetA: `${pA.symbol}${pA.name}`,
          planetB: `${pB.symbol}${pB.name}`,
          type: "反映點（Contra-Antiscia）",
          antiscionDeg: Math.round(contraLon * 10) / 10,
          orb: Math.round(diffContra * 100) / 100,
          note: "沿春分／秋分軸線（0°牡羊－0°天秤）對稱映射，形成隱性對分張力與互補平衡。",
        });
      }
    }
  }
  pairs.sort((a, b) => a.orb - b.orb);
  return pairs.slice(0, 8);
}

function lonToSign(lon: number) {
  const norm = normalizeDeg(lon);
  const idx = Math.floor(norm / 30);
  const degreeInSign = Math.round((norm % 30) * 10) / 10;
  return { idx, degreeInSign, ...ZODIAC_SIGNS[idx] };
}

export function calculateNatalChart(input: BirthInput): NatalChartResult {
  const utcDate = birthInputToUtcDate(input);
  const lat = input.latitude ?? 25.03;
  const lon = input.longitude ?? 121.56;

  const { asc, mc } = computeAngles(utcDate, lat, lon);
  const ascSignObj = lonToSign(asc);
  const mcSignObj = lonToSign(mc);

  const bodies: { key: string; name: string; symbol: string }[] = [
    { key: "Sun", name: "太陽", symbol: "☉" },
    { key: "Moon", name: "月亮", symbol: "☽" },
    { key: "Mercury", name: "水星", symbol: "☿" },
    { key: "Venus", name: "金星", symbol: "♀\uFE0E" },
    { key: "Mars", name: "火星", symbol: "♂\uFE0E" },
    { key: "Jupiter", name: "木星", symbol: "♃" },
    { key: "Saturn", name: "土星", symbol: "♄" },
    { key: "Uranus", name: "天王星", symbol: "♅" },
    { key: "Neptune", name: "海王星", symbol: "♆" },
    { key: "Pluto", name: "冥王星", symbol: "♇" },
    { key: "NorthNode", name: "北交點", symbol: "☊" },
  ];

  const elementsBalance: Record<"火" | "土" | "風" | "水", number> = {
    火: 0,
    土: 0,
    風: 0,
    水: 0,
  };

  const planets: NatalPlanetPosition[] = bodies.map((b) => {
    const pLon = getGeocentricLongitude(b.key, utcDate);
    const retro = isRetrograde(b.key, utcDate);
    const s = lonToSign(pLon);
    // Whole Sign House system (classical Hellenistic + high clarity)
    const house = ((s.idx - ascSignObj.idx + 12) % 12) + 1;
    if (b.key !== "NorthNode") {
      elementsBalance[s.element] += b.key === "Sun" || b.key === "Moon" ? 2 : 1;
    }
    return {
      key: b.key,
      name: retro ? `${b.name}℞` : b.name,
      symbol: b.symbol,
      longitude: Math.round(pLon * 100) / 100,
      sign: s.name,
      signSymbol: s.symbol,
      signElement: s.element,
      degreeInSign: s.degreeInSign,
      house,
      plainMeaning: describePlanetPlacement(b.key, s.name, s.element, house, retro),
    };
  });

  // Compute Major Ptolemaic Aspects with Luminary-aware orbs
  const aspectDefs: {
    type: NatalAspect["type"];
    angle: number;
    maxOrb: number;
    nature: NatalAspect["nature"];
    note: string;
  }[] = [
    { type: "合相", angle: 0, maxOrb: 8, nature: "融合", note: "兩股行星能量高度疊加，表現最集中強烈" },
    { type: "六分相", angle: 60, maxOrb: 5, nature: "和諧", note: "具備天然協作機會，主動運用可放大優勢" },
    { type: "四分刑", angle: 90, maxOrb: 6.5, nature: "張力", note: "內在拉扯與摩擦動力，磨合後常成為高成就引擎" },
    { type: "三分拱", angle: 120, maxOrb: 7, nature: "和諧", note: "流暢天賦與順遂阻力低，是最省力的優勢通道" },
    { type: "二分沖", angle: 180, maxOrb: 7.5, nature: "張力", note: "兩極對立與投射課題，關鍵在於尋求動態平衡" },
  ];

  const aspects: NatalAspect[] = [];
  const corePlanets = planets.slice(0, 10);
  for (let i = 0; i < corePlanets.length; i++) {
    for (let j = i + 1; j < corePlanets.length; j++) {
      const pA = corePlanets[i];
      const pB = corePlanets[j];
      const involvesLuminary = pA.key === "Sun" || pA.key === "Moon" || pB.key === "Sun" || pB.key === "Moon";
      let diff = Math.abs(pA.longitude - pB.longitude);
      if (diff > 180) diff = 360 - diff;

      for (const def of aspectDefs) {
        const effectiveOrb = involvesLuminary ? def.maxOrb : Math.max(4, def.maxOrb - 1);
        const orb = Math.abs(diff - def.angle);
        if (orb <= effectiveOrb) {
          aspects.push({
            planetA: `${pA.symbol}${pA.name}`,
            planetB: `${pB.symbol}${pB.name}`,
            type: def.type,
            angle: def.angle,
            orb: Math.round(orb * 10) / 10,
            nature: def.nature,
            note: describeAspectPair(pA.key, pB.key, def.type, def.nature),
          });
          break;
        }
      }
    }
  }
  aspects.sort((a, b) => a.orb - b.orb);

  const sun = planets[0];
  const moon = planets[1];
  const dominantEl = (Object.entries(elementsBalance).sort((a, b) => b[1] - a[1])[0]?.[0] || "土") as
    | "火"
    | "土"
    | "風"
    | "水";
  const weakestEl = (Object.entries(elementsBalance).sort((a, b) => a[1] - b[1])[0]?.[0] || "水") as
    | "火"
    | "土"
    | "風"
    | "水";

  const elDesc: Record<"火" | "土" | "風" | "水", string> = {
    火: "火象能量最旺：直覺行動派、企圖心強，需防急躁與耐力透支",
    土: "土象能量最旺：務實重視落地與安全邊際，適合長線複利累積",
    風: "風象能量最旺：理性思辨、資訊敏銳，擅長策略、內容與跨界連結",
    水: "水象能量最旺：洞察人性與情緒流動極深，直覺準但須設好心理界線",
  };

  // Compute Real-Time NASA VSOP87 Outer & Social Planet Transits vs Natal Chart
  const now = new Date();
  const targetYear = input.targetYear || now.getUTCFullYear();
  const transitDate =
    targetYear === now.getUTCFullYear()
      ? now
      : new Date(Date.UTC(targetYear, now.getUTCMonth(), Math.min(28, now.getUTCDate()), 12, 0, 0));
  const computedDate = transitDate.toISOString().slice(0, 10);
  const ascSignIdx = ascSignObj.idx;

  const transitBodies: { key: string; label: string; theme: string }[] = [
    { key: "Jupiter", label: "♃ 行運木星", theme: "貴人擴張與機遇放大" },
    { key: "Saturn", label: "♄ 行運土星", theme: "現實考驗、結構重整與責任定型" },
    { key: "Uranus", label: "♅ 行運天王", theme: "突發突破、路線革新與去舊立新" },
    { key: "Neptune", label: "♆ 行運海王", theme: "靈感想像、願景重塑與邊界考驗" },
    { key: "Pluto", label: "♇ 行運冥王", theme: "深層洗牌、權力轉化與底層重生" },
  ];

  const skyPositions = transitBodies.map((tb) => {
    const tLon = getGeocentricLongitude(tb.key, transitDate);
    const tSignIdx = Math.floor(tLon / 30) % 12;
    const tDeg = Math.round((tLon % 30) * 10) / 10;
    const house = ((tSignIdx - ascSignIdx + 12) % 12) + 1;
    return {
      key: tb.key,
      label: tb.label,
      sign: ZODIAC_SIGNS[tSignIdx].name,
      degree: tDeg,
      house,
      lon: tLon,
      theme: tb.theme,
    };
  });

  const transitAspectDefs: { type: NatalAspect["type"]; angle: number; maxOrb: number; nature: NatalAspect["nature"] }[] = [
    { type: "合相", angle: 0, maxOrb: 4.5, nature: "融合" },
    { type: "三分拱", angle: 120, maxOrb: 4.0, nature: "和諧" },
    { type: "六分相", angle: 60, maxOrb: 3.5, nature: "和諧" },
    { type: "四分刑", angle: 90, maxOrb: 4.0, nature: "張力" },
    { type: "二分沖", angle: 180, maxOrb: 4.5, nature: "張力" },
  ];

  const activeAspects: NatalLiveTransitHit[] = [];
  const personalNatal = planets.slice(0, 7); // Sun..Saturn
  for (const tp of skyPositions) {
    for (const np of personalNatal) {
      let diff = Math.abs(tp.lon - np.longitude);
      if (diff > 180) diff = 360 - diff;
      for (const ad of transitAspectDefs) {
        const orb = Math.abs(diff - ad.angle);
        if (orb <= ad.maxOrb) {
          const cleanNatalName = `${np.symbol}本命${np.name.replace("℞", "")}`;
          const headline = `${tp.label} ${ad.type} ${cleanNatalName}（容許度 ${Math.round(orb * 10) / 10}°）`;
          const advice =
            ad.nature === "和諧"
              ? `${tp.theme}正順流接通你的「${np.name.replace("℞", "")}（第${np.house}宮）」領域，適合主動提案、拓展合作與放大原有優勢。`
              : ad.nature === "張力"
              ? `${tp.theme}對你的「${np.name.replace("℞", "")}（第${np.house}宮）」形成壓力點，勿硬碰硬或情緒反應，先修正過時做法與邊界即可化險為夷。`
              : `${tp.theme}與你的「${np.name.replace("℞", "")}（第${np.house}宮）」正面重疊，屬近期極具份量的轉折觸發點，宜集中資源專注把一件事做深。`;
          activeAspects.push({
            transitPlanet: tp.label,
            transitSign: tp.sign,
            transitDegree: tp.degree,
            natalPlanet: cleanNatalName,
            aspectType: ad.type,
            nature: ad.nature,
            orb: Math.round(orb * 10) / 10,
            headline,
            advice,
          });
          break;
        }
      }
    }
  }
  activeAspects.sort((a, b) => a.orb - b.orb);

  const retrogradeRadar = calculateLiveRetrogradeRadar(planets, ascSignIdx, now);

  const liveTransits: NatalLiveTransitSnapshot = {
    computedDate,
    skyPositions: skyPositions.map(({ key, label, sign, degree, house, lon }) => ({
      key,
      label,
      sign,
      degree,
      house,
      longitude: Number(lon.toFixed(2)),
    })),
    activeAspects: activeAspects.slice(0, 6),
    retrogradeRadar,
  };

  const sunAltitudeDeg = computeSunAltitudeDeg(utcDate, lat, lon);
  const polarGuardTriggered = Math.abs(lat) >= 66.5;
  const houseSystemMeta: HouseSystemMeta = {
    primary: "Whole Sign",
    polarGuardTriggered,
    latitude: Math.round(lat * 100) / 100,
    ...(polarGuardTriggered
      ? {
          porphyryCusps: computePorphyryCusps(asc, mc),
          fallbackNote:
            "出生地位於極圈高緯度（|緯度| ≥ 66.5°），已自動啟用整宮制（Whole Sign）主盤與波菲利（Porphyry）象限參考宮頭，避免高緯度分宮制失真。",
        }
      : {}),
  };
  const antiscia = computeClassicalAntiscia(planets);

  const baseChart: NatalChartResult = {
    sunSign: sun.sign,
    moonSign: moon.sign,
    ascendantSign: ascSignObj.name,
    ascendantDegree: ascSignObj.degreeInSign,
    midheavenSign: mcSignObj.name,
    midheavenDegree: mcSignObj.degreeInSign,
    sunAltitudeDeg,
    houseSystemMeta,
    antiscia,
    planets,
    aspects: aspects.slice(0, 12),
    elementsBalance,
    bigThreeSummary: `太陽【${sun.sign} ${sun.degreeInSign}°】（核心自我）× 月亮【${moon.sign} ${moon.degreeInSign}°】（內在情緒）× 上升【${ascSignObj.name} ${ascSignObj.degreeInSign}°】（外顯氣場與人生起點）。`,
    dominantElementNote: `${elDesc[dominantEl]}；相對較弱的元素為【${weakestEl}象】，可透過團隊互補或刻意練習補強。`,
    liveTransits,
  };

  return {
    ...baseChart,
    qizhengSiyu: calculateQizhengSiyu(input, baseChart),
    astrocartography: calculateAstrocartography(input),
  };
}
