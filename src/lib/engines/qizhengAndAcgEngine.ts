import * as Astronomy from "astronomy-engine";
import type {
  AstrocartographyCityMatch,
  AstrocartographyLine,
  AstrocartographyResult,
  BirthInput,
  NatalChartResult,
  QizhengBodyItem,
  QizhengSiyuResult,
} from "../types";

const ZODIAC_SIGNS = [
  "牡羊座",
  "金牛座",
  "雙子座",
  "巨蟹座",
  "獅子座",
  "處女座",
  "天秤座",
  "天蠍座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "雙魚座",
] as const;

const TWELVE_PALACES_ZH = [
  "命宮",
  "財帛宮",
  "兄弟宮",
  "田宅宮",
  "男女宮",
  "奴僕宮",
  "夫妻宮",
  "疾厄宮",
  "遷移宮",
  "官祿宮",
  "福德宮",
  "相貌宮",
] as const;

// Traditional 28 Lunar Mansions (二十八宿) approximate tropical boundary ordering for classical reference
const TWENTY_EIGHT_MANSIONS = [
  { name: "角木蛟", group: "東方青龍" },
  { name: "亢金龍", group: "東方青龍" },
  { name: "氐土貉", group: "東方青龍" },
  { name: "房日兔", group: "東方青龍" },
  { name: "心月狐", group: "東方青龍" },
  { name: "尾火虎", group: "東方青龍" },
  { name: "箕水豹", group: "東方青龍" },
  { name: "斗木獬", group: "北方玄武" },
  { name: "牛金牛", group: "北方玄武" },
  { name: "女土蝠", group: "北方玄武" },
  { name: "虛日鼠", group: "北方玄武" },
  { name: "危月燕", group: "北方玄武" },
  { name: "室火豬", group: "北方玄武" },
  { name: "壁水貐", group: "北方玄武" },
  { name: "奎木狼", group: "西方白虎" },
  { name: "婁金狗", group: "西方白虎" },
  { name: "胃土雉", group: "西方白虎" },
  { name: "昴日雞", group: "西方白虎" },
  { name: "畢月烏", group: "西方白虎" },
  { name: "觜火猴", group: "西方白虎" },
  { name: "參水猿", group: "西方白虎" },
  { name: "井木犴", group: "南方朱雀" },
  { name: "鬼金羊", group: "南方朱雀" },
  { name: "柳土獐", group: "南方朱雀" },
  { name: "星日馬", group: "南方朱雀" },
  { name: "張月鹿", group: "南方朱雀" },
  { name: "翼火蛇", group: "南方朱雀" },
  { name: "軫水蚓", group: "南方朱雀" },
] as const;

const WORLD_CITIES: { name: string; region: string; lat: number; lon: number }[] = [
  { name: "台北", region: "台灣", lat: 25.03, lon: 121.56 },
  { name: "東京", region: "日本", lat: 35.68, lon: 139.69 },
  { name: "京都／大阪", region: "日本", lat: 34.69, lon: 135.5 },
  { name: "首爾", region: "韓國", lat: 37.57, lon: 126.98 },
  { name: "香港", region: "港澳", lat: 22.32, lon: 114.17 },
  { name: "新加坡", region: "東南亞", lat: 1.35, lon: 103.82 },
  { name: "上海", region: "華東", lat: 31.23, lon: 121.47 },
  { name: "北京", region: "華北", lat: 39.9, lon: 116.41 },
  { name: "曼谷", region: "東南亞", lat: 13.76, lon: 100.5 },
  { name: "雪梨", region: "澳洲", lat: -33.87, lon: 151.21 },
  { name: "墨爾本", region: "澳洲", lat: -37.81, lon: 144.96 },
  { name: "奧克蘭", region: "紐西蘭", lat: -36.85, lon: 174.76 },
  { name: "杜拜", region: "中東", lat: 25.2, lon: 55.27 },
  { name: "倫敦", region: "英國", lat: 51.51, lon: -0.13 },
  { name: "巴黎", region: "法國", lat: 48.86, lon: 2.35 },
  { name: "蘇黎世", region: "瑞士", lat: 47.37, lon: 8.54 },
  { name: "阿姆斯特丹", region: "荷蘭", lat: 52.37, lon: 4.9 },
  { name: "柏林", region: "德國", lat: 52.52, lon: 13.4 },
  { name: "紐約", region: "美東", lat: 40.71, lon: -74.01 },
  { name: "多倫多", region: "加拿大", lat: 43.65, lon: -79.38 },
  { name: "舊金山", region: "美西", lat: 37.77, lon: -122.42 },
  { name: "洛杉磯", region: "美西", lat: 34.05, lon: -118.24 },
  { name: "溫哥華", region: "加拿大", lat: 49.28, lon: -123.12 },
];

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function norm180(deg: number): number {
  let d = norm360(deg);
  if (d > 180) d -= 360;
  return d;
}

function angularDistDeg(a: number, b: number): number {
  const diff = Math.abs(norm360(a) - norm360(b));
  return diff > 180 ? 360 - diff : diff;
}

function toBirthUtcDate(input: BirthInput): Date {
  const [y, m, d] = input.date.split("-").map(Number);
  const [hh, mm] = (input.time || "12:00").split(":").map(Number);
  const tz = Number.isFinite(input.timezoneOffset) ? Number(input.timezoneOffset) : 8;
  return new Date(Date.UTC(y, m - 1, d, hh, mm, 0) - Math.round(tz * 3600 * 1000));
}

function signFromLon(lon: number): string {
  return ZODIAC_SIGNS[Math.floor(norm360(lon) / 30) % 12];
}

function mansionFromLon(lon: number) {
  // Aligns 0° Libra (~180° tropical) near 角木蛟 for classical Chinese 28-mansion mapping
  const shifted = norm360(lon - 180);
  const idx = Math.floor((shifted / 360) * 28) % 28;
  return TWENTY_EIGHT_MANSIONS[idx];
}

function houseFromLon(lon: number, ascLon: number): string {
  const ascSign = Math.floor(norm360(ascLon) / 30);
  const bodySign = Math.floor(norm360(lon) / 30);
  const offset = (bodySign - ascSign + 12) % 12;
  return TWELVE_PALACES_ZH[offset];
}

/**
 * Computes Chinese Classical Astral Astrology — 七政四餘 (Seven Luminaries + Four Shadow Points)
 * Reference: ChiShengChen/bazaar-of-fates & classical 《果老星宗》 mapping
 */
export function calculateQizhengSiyu(input: BirthInput, chart: NatalChartResult): QizhengSiyuResult {
  const utcDate = toBirthUtcDate(input);
  const jd = utcDate.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0; // Julian centuries since J2000.0

  // Mean Lunar Ascending Node (羅睺 Rahu) & Descending Node (計都 Ketu)
  const rahuLon = norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T);
  const ketuLon = norm360(rahuLon + 180);

  // Mean Lunar Apogee (月孛 Lilith)
  const yuebeiLon = norm360(83.3532465 + 4069.0137287 * T - 0.01032 * T * T);

  // 紫炁 (Zi Qi): Classical 28-year prograde cycle (≈ 12.857°/year, J2000 anchor ≈ 211.5°)
  const daysSinceJ2000 = jd - 2451545.0;
  const ziqiLon = norm360(211.5 + (daysSinceJ2000 / (28 * 365.2422)) * 360);

  const ascSignIdx = Math.max(0, ZODIAC_SIGNS.indexOf(chart.ascendantSign as (typeof ZODIAC_SIGNS)[number]));
  const ascLon = norm360(ascSignIdx * 30 + (chart.ascendantDegree || 0));
  const ascMansion = mansionFromLon(ascLon);

  const sevenMap: { key: string; name: string; category: "七政" }[] = [
    { key: "Sun", name: "太陽（日）", category: "七政" },
    { key: "Moon", name: "太陰（月）", category: "七政" },
    { key: "Mercury", name: "水星（辰）", category: "七政" },
    { key: "Venus", name: "金星（太白）", category: "七政" },
    { key: "Mars", name: "火星（熒惑）", category: "七政" },
    { key: "Jupiter", name: "木星（歲星）", category: "七政" },
    { key: "Saturn", name: "土星（鎮星）", category: "七政" },
  ];

  const bodies: QizhengBodyItem[] = [];
  for (const item of sevenMap) {
    const p = chart.planets.find((x) => x.key.toLowerCase() === item.key.toLowerCase());
    if (!p) continue;
    const m = mansionFromLon(p.longitude);
    bodies.push({
      name: item.name,
      category: "七政",
      longitude: Math.round(p.longitude * 100) / 100,
      sign: signFromLon(p.longitude),
      palace: houseFromLon(p.longitude, ascLon),
      mansion: m.name,
      mansionGroup: m.group,
    });
  }

  const fourExtras: { name: string; lon: number }[] = [
    { name: "羅睺（北交）", lon: rahuLon },
    { name: "計都（南交）", lon: ketuLon },
    { name: "月孛（遠地點）", lon: yuebeiLon },
    { name: "紫炁（清貴之炁）", lon: ziqiLon },
  ];

  for (const ex of fourExtras) {
    const m = mansionFromLon(ex.lon);
    bodies.push({
      name: ex.name,
      category: "四餘",
      longitude: Math.round(ex.lon * 100) / 100,
      sign: signFromLon(ex.lon),
      palace: houseFromLon(ex.lon, ascLon),
      mansion: m.name,
      mansionGroup: m.group,
    });
  }

  const sunLon = chart.planets.find((p) => p.key.toLowerCase() === "sun")?.longitude ?? 0;
  const jupLon = chart.planets.find((p) => p.key.toLowerCase() === "jupiter")?.longitude ?? 0;
  const marsLon = chart.planets.find((p) => p.key.toLowerCase() === "mars")?.longitude ?? 0;
  const venLon = chart.planets.find((p) => p.key.toLowerCase() === "venus")?.longitude ?? 0;

  const jupToSun = angularDistDeg(jupLon, sunLon);
  const marsToRahu = angularDistDeg(marsLon, rahuLon);
  const ziqiToAsc = angularDistDeg(ziqiLon, ascLon);

  const patterns: string[] = [];
  let regime: QizhengSiyuResult["regime"] = "中和守成";

  if (jupToSun <= 15 || Math.abs(jupToSun - 120) <= 10) {
    patterns.push("歲星拱照太陽：天生帶貴人提攜與長線口碑紅利");
    regime = "歲星拱照";
  }
  if (angularDistDeg(venLon, ascLon) <= 15 || Math.abs(angularDistDeg(venLon, ascLon) - 120) <= 10) {
    patterns.push("太白朝命：審美敏銳、人際親和力與品牌魅力突出");
    if (regime === "中和守成") regime = "歲星拱照";
  }
  if (ziqiToAsc <= 18 || Math.abs(ziqiToAsc - 120) <= 10) {
    patterns.push("紫炁照命：適合專業深耕、顧問、文化研究與獨立清譽路線");
  }
  if (marsToRahu <= 15 || angularDistDeg(marsLon, sunLon) <= 10) {
    patterns.push("火羅交鋒：爆發力與執行魄力極強，但須防急躁決策與口舌衝突");
    regime = regime === "歲星拱照" ? "剛柔並濟" : "火羅激盪";
  }
  if (patterns.length === 0) {
    patterns.push("七政分布勻稱：行事不走極端，靠穩健累積與階段性主星行運拉開差距");
  }

  const plainSummary = `你的七政四餘命度落在【${signFromLon(ascLon)} · ${ascMansion.name}】（${ascMansion.group}），主體星氣屬於「${regime}」。在古典星命裡，${
    regime === "歲星拱照"
      ? "木星與吉曜照拂明顯，適合走正統專業、長期口碑與合作槓桿路線"
      : regime === "火羅激盪"
      ? "火星與餘曜能量較銳利，遇到競爭與變局反而能激發超常突破，關鍵是把急躁轉成節奏控管"
      : regime === "剛柔並濟"
      ? "吉曜護持與銳氣爆發並存，既有貴人舞台也有開疆魄力，適合攻守兼備"
      : "七政結構沉穩平衡，不靠一時運氣暴衝，而是靠選對賽道與複利堆疊勝出"
  }。`;

  return {
    mingGongSign: signFromLon(ascLon),
    mingDuMansion: ascMansion.name,
    mingDuGroup: ascMansion.group,
    regime,
    patterns,
    bodies,
    plainSummary,
  };
}

/**
 * Computes Astrocartography (ACG 地理占星線與全球城市共振)
 * Reference: heavyblotto/caelus & NASA astronomy-engine equatorial coordinates
 */
export function calculateAstrocartography(input: BirthInput): AstrocartographyResult {
  const utcDate = toBirthUtcDate(input);
  const astroTime = Astronomy.MakeTime(utcDate);
  const gastDeg = norm360(Astronomy.SiderealTime(astroTime) * 15);
  const observer = new Astronomy.Observer(0, 0, 0);

  const targets: {
    body: Astronomy.Body;
    planet: string;
    zh: string;
    theme: AstrocartographyLine["theme"];
    mcAdvice: string;
    icAdvice: string;
    ascAdvice: string;
  }[] = [
    {
      body: Astronomy.Body.Sun,
      planet: "Sun",
      zh: "太陽",
      theme: "事業舞台",
      mcAdvice: "能見度與領導聲望放大，適合衝刺職涯主舞台或創立個人品牌",
      icAdvice: "回到內在安定與家庭根基，適合休養與重整人生方向",
      ascAdvice: "自信與個人氣場全開，容易成為人群焦點",
    },
    {
      body: Astronomy.Body.Jupiter,
      planet: "Jupiter",
      zh: "木星",
      theme: "貴人擴張",
      mcAdvice: "跨界機會、升遷與海外資源最旺，是公認的事業擴張福地",
      icAdvice: "生活豐盛舒心，適合置產、長居或累積長期財富",
      ascAdvice: "心態開闊樂觀，走到哪都容易遇到願意拉你一把的貴人",
    },
    {
      body: Astronomy.Body.Venus,
      planet: "Venus",
      zh: "金星",
      theme: "桃花美學",
      mcAdvice: "好人緣直接轉化為口碑與商業合作，利藝術、設計與公關",
      icAdvice: "居家與生活品質極佳，適合放鬆療癒與談一場舒服的感情",
      ascAdvice: "魅力值與人際吸引力拉滿，最適合社交、戀愛與美學創作",
    },
    {
      body: Astronomy.Body.Moon,
      planet: "Moon",
      zh: "月亮",
      theme: "歸屬療癒",
      mcAdvice: "適合經營社群、照顧他人或需要高度共鳴的內容事業",
      icAdvice: "最強的「像回家一樣」歸屬感，適合慢活定居與身心回血",
      ascAdvice: "直覺與感受力敏銳，適合創作與深度情感連結",
    },
    {
      body: Astronomy.Body.Mars,
      planet: "Mars",
      zh: "火星",
      theme: "衝刺開拓",
      mcAdvice: "行動力與競爭野心極高，適合短期攻堅創業，但要防過勞",
      icAdvice: "生活節奏較緊繃，適合短期專案不建議長期高壓硬扛",
      ascAdvice: "果斷敢衝、效率翻倍，適合突破停滯期",
    },
    {
      body: Astronomy.Body.Saturn,
      planet: "Saturn",
      zh: "土星",
      theme: "鍛鍊紮根",
      mcAdvice: "責任重但含金量極高，熬過前 1–2 年磨練就能站穩權威地位",
      icAdvice: "需要自律與務實規劃，適合低調存錢與打地基",
      ascAdvice: "成熟穩重感增強，適合需要高度紀律的專業修煉",
    },
  ];

  const lines: AstrocartographyLine[] = [];
  const planetCoords: {
    meta: (typeof targets)[number];
    raDeg: number;
    decRad: number;
    mcLon: number;
    icLon: number;
  }[] = [];

  for (const meta of targets) {
    const eq = Astronomy.Equator(meta.body, astroTime, observer, true, true);
    const raDeg = norm360(eq.ra * 15);
    const decRad = (eq.dec * Math.PI) / 180;
    const mcLon = norm180(raDeg - gastDeg);
    const icLon = norm180(mcLon + 180);

    planetCoords.push({ meta, raDeg, decRad, mcLon, icLon });
    lines.push({
      planet: meta.planet,
      planetZh: meta.zh,
      theme: meta.theme,
      mcLongitude: Math.round(mcLon * 10) / 10,
      icLongitude: Math.round(icLon * 10) / 10,
      summary: `${meta.zh}天頂線（MC）落在 ${mcLon >= 0 ? `東經 ${Math.abs(mcLon).toFixed(1)}°` : `西經 ${Math.abs(mcLon).toFixed(1)}°`}：${meta.mcAdvice}。`,
    });
  }

  const cityMatches: AstrocartographyCityMatch[] = [];

  for (const city of WORLD_CITIES) {
    const latRad = (city.lat * Math.PI) / 180;
    let best: {
      planetZh: string;
      angle: "MC" | "IC" | "ASC" | "DSC";
      orb: number;
      theme: AstrocartographyLine["theme"];
      advice: string;
      score: number;
    } | null = null;

    for (const pc of planetCoords) {
      const candidates: { angle: "MC" | "IC" | "ASC" | "DSC"; lon: number; advice: string }[] = [
        { angle: "MC", lon: pc.mcLon, advice: pc.meta.mcAdvice },
        { angle: "IC", lon: pc.icLon, advice: pc.meta.icAdvice },
      ];

      const cosH = -Math.tan(latRad) * Math.tan(pc.decRad);
      if (cosH >= -0.99 && cosH <= 0.99) {
        const Hdeg = (Math.acos(cosH) * 180) / Math.PI;
        const ascLon = norm180(pc.raDeg - Hdeg - gastDeg);
        const dscLon = norm180(pc.raDeg + Hdeg - gastDeg);
        candidates.push(
          { angle: "ASC", lon: ascLon, advice: pc.meta.ascAdvice },
          { angle: "DSC", lon: dscLon, advice: `${pc.meta.zh}下降線：容易在當地遇見關鍵合夥人或重要伴侶緣分` }
        );
      }

      for (const c of candidates) {
        const orb = angularDistDeg(city.lon, c.lon);
        if (orb <= 11.5) {
          const isBenefic = ["木星", "金星", "太陽", "月亮"].includes(pc.meta.zh);
          const score = Math.round((isBenefic ? 95 : 82) - orb * 2.4);
          if (!best || score > best.score) {
            best = {
              planetZh: pc.meta.zh,
              angle: c.angle,
              orb: Math.round(orb * 10) / 10,
              theme: pc.meta.theme,
              advice: c.advice,
              score: Math.max(60, Math.min(98, score)),
            };
          }
        }
      }
    }

    if (best) {
      cityMatches.push({
        city: city.name,
        region: city.region,
        planetZh: best.planetZh,
        angle: best.angle,
        orbDeg: best.orb,
        theme: best.theme,
        score: best.score,
        advice: best.advice,
      });
    }
  }

  cityMatches.sort((a, b) => b.score - a.score || a.orbDeg - b.orbDeg);
  const topCities = cityMatches.slice(0, 6);

  const headline =
    topCities.length > 0
      ? `你的本命地理能量最旺城市為【${topCities[0].city}】（${topCities[0].planetZh} ${topCities[0].angle} 線，誤差僅 ${topCities[0].orbDeg}°），主打「${topCities[0].theme}」。`
      : "你的主要行星天頂線多落於遠洋或跨洲經度，代表你在各地適應力均衡，不受單一城市侷限。";

  return {
    headline,
    lines,
    topCities,
  };
}
