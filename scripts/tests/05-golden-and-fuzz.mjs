/**
 * Suite 05 · Golden Reference Benchmark & 100-Chart Property/Fuzz Invariant Audit
 *
 * Ensures AI-driven algorithm evolution NEVER breaks astronomical accuracy, classical calendar
 * boundaries, localization purity, score dispersion, or cross-century stability.
 */

import * as Astronomy from "astronomy-engine";

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function run({ assert, test }) {
  await test("05.1 Golden Reference Benchmark: 12 Extreme Astronomical, Calendar, DST, HD 88-deg, ZiWei & Solar Return Boundaries", async () => {
    const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
    const { calculateBazi } = await import("@/lib/engines/baziEngine");
    const { findDesignDate } = await import("@/lib/engines/humanDesignEngine");
    const { calculateSolarReturn } = await import("@/lib/engines/astroPatternsEngine");
    const { calculateZiWeiMonthlyHoroscope } = await import("@/lib/engines/ziweiHoroscopeEngine");

    // 1 & 2. Exact LiChun 2024 boundary (2024-02-04 16:27 CST Taipei):
    // 15 minutes before -> 癸卯 (兔); 15 minutes after -> 甲辰 (龍)
    const preLiChun = calculateBazi({
      name: "立春前基準",
      calendarType: "solar",
      date: "2024-02-04",
      time: "16:10",
      gender: "male",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const postLiChun = calculateBazi({
      name: "立春後基準",
      calendarType: "solar",
      date: "2024-02-04",
      time: "16:45",
      gender: "male",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(preLiChun.pillars[0].ganZhi, "癸卯", "Before 2024 LiChun must be 癸卯 year pillar");
    assert.equal(preLiChun.zodiac, "兔", "Before 2024 LiChun zodiac must be Traditional 兔");
    assert.equal(postLiChun.pillars[0].ganZhi, "甲辰", "After 2024 LiChun must flip to 甲辰 year pillar");
    assert.equal(postLiChun.zodiac, "龍", "After 2024 LiChun zodiac must flip to Traditional 龍");

    // 3 & 4. Late Zi hour (23:30) vs Early Zi hour (00:15) + Mainland China 1988 Historical DST
    const lateZi = runUnifiedAnalysis({
      name: "晚子時基準",
      calendarType: "solar",
      date: "1995-05-20",
      time: "23:30",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(lateZi.bazi.pillars.length, 4, "Late Zi hour must compute full 4 pillars cleanly");
    const nextDayEarly = calculateBazi({
      name: "次日早子對照",
      calendarType: "solar",
      date: "1995-05-21",
      time: "00:15",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(
      lateZi.bazi.pillars[2].ganZhi,
      nextDayEarly.pillars[2].ganZhi,
      "BaziQA v2.3.0 Sect 1: Late Zi (23:30) day pillar must match next day early Zi (00:15)",
    );
    const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
    const lateZiWei = lateZi.ziwei;
    const nextDayEarlyZiWei = calculateZiWei({
      name: "次日早子紫微對照",
      calendarType: "solar",
      date: "1995-05-21",
      time: "00:15",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const sameDayHaiZiWei = calculateZiWei({
      name: "同日亥時紫微對照",
      calendarType: "solar",
      date: "1995-05-20",
      time: "22:20",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(lateZiWei.mingPalaceBranch, "巳", "Late Zi 1995-05-20 23:30 Ming palace branch must stay 巳");
    assert.equal(
      lateZiWei.mingPalaceBranch,
      nextDayEarlyZiWei.mingPalaceBranch,
      "Late Zi Ming palace must match next-day early Zi (dayDivide forward / 進日安星)",
    );
    assert.equal(lateZiWei.chineseDate, nextDayEarlyZiWei.chineseDate, "Late Zi lunar GanZhi day must match next-day early Zi");
    assert.equal(lateZi.bazi.pillars[2].ganZhi, "壬子", "Late Zi Bazi day pillar must advance to next day 壬子");
    assert.notEqual(
      lateZiWei.mingPalaceBranch,
      sameDayHaiZiWei.mingPalaceBranch,
      "Late Zi Ming palace must differ from same-calendar-day Hai hour chart",
    );

    // BaziQA 2018_C5 historical timezone benchmark: Taiwan 1940 (UTC+9) & SG 1975 (UTC+7:30)
    const tw1940 = calculateBazi({
      name: "台灣1940歷史時區",
      calendarType: "solar",
      date: "1940-10-13",
      time: "14:00",
      gender: "female",
      city: "台北",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(tw1940.trueSolar.dstApplied?.offsetMin, -60, "Pre-1945 Taiwan must apply -60m UTC+9 correction");

    const sg1975 = calculateBazi({
      name: "新加坡1975歷史時區",
      calendarType: "solar",
      date: "1975-06-15",
      time: "12:00",
      gender: "male",
      city: "新加坡",
      longitude: 103.8198,
      latitude: 1.3521,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(sg1975.trueSolar.dstApplied?.offsetMin, 30, "Pre-1982 Singapore must apply +30m UTC+7:30 correction");

    const chinaDst = runUnifiedAnalysis({
      name: "夏令時基準",
      calendarType: "solar",
      date: "1988-07-15",
      time: "10:30",
      gender: "male",
      city: "上海",
      longitude: 121.4737,
      latitude: 31.2304,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(chinaDst.bazi.trueSolar.dstApplied?.active, true, "Mainland China 1988-07-15 (Shanghai) must flag historical DST active");
    assert.equal(chinaDst.bazi.trueSolar.dstApplied?.offsetMin, -60, "Mainland China 1988-07-15 (Shanghai) must apply -60m historical DST");
    const sgNoDst = calculateBazi({
      name: "新加坡非夏令時",
      calendarType: "solar",
      date: "1988-07-15",
      time: "10:30",
      gender: "male",
      city: "新加坡",
      longitude: 103.8198,
      latitude: 1.3521,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(sgNoDst.trueSolar.dstApplied?.active, false, "Singapore 1988-07-15 (UTC+8, lat 1.35°N) must NOT apply Mainland China DST");

    // 5 & 6. Lunar Leap Month & 12th Lunar Month (臘月) — zero Simplified leaks
    const leapLunar = runUnifiedAnalysis({
      name: "農曆閏月基準",
      calendarType: "lunar",
      isLeapMonth: true,
      date: "2023-02-15",
      time: "14:00",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const twelfthLunar = runUnifiedAnalysis({
      name: "農曆臘月基準",
      calendarType: "lunar",
      isLeapMonth: false,
      date: "1990-12-18",
      time: "08:15",
      gender: "male",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(/[腊闰龙马鸡猪]/.test(leapLunar.bazi.lunarText + leapLunar.bazi.zodiac), false, "Leap lunar output must be pure zh-TW");
    assert.equal(/[腊闰龙马鸡猪]/.test(twelfthLunar.bazi.lunarText + twelfthLunar.bazi.zodiac), false, "12th lunar month output must be pure zh-TW (臘月)");

    // Leap-month ZiWei Ming palace: fixLeap first half (days 1–15) vs second half (days 16+)
    const leapFirstHalf = runUnifiedAnalysis({
      name: "閏月前半基準",
      calendarType: "lunar",
      isLeapMonth: true,
      date: "2023-02-08",
      time: "14:00",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const leapSecondHalf = runUnifiedAnalysis({
      name: "閏月後半基準",
      calendarType: "lunar",
      isLeapMonth: true,
      date: "2023-02-20",
      time: "14:00",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const regularSecondMonth = runUnifiedAnalysis({
      name: "二月初八對照",
      calendarType: "lunar",
      isLeapMonth: false,
      date: "2023-02-08",
      time: "14:00",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const regularThirdMonth = runUnifiedAnalysis({
      name: "三月二十對照",
      calendarType: "lunar",
      isLeapMonth: false,
      date: "2023-03-20",
      time: "14:00",
      gender: "female",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(leapLunar.ziwei.mingPalaceBranch, "申", "Leap month day 15 (inclusive first half) Ming palace must stay 申");
    assert.equal(leapFirstHalf.ziwei.mingPalaceBranch, "申", "Leap month first-half day 8 Ming palace must be 申");
    assert.equal(
      leapFirstHalf.ziwei.mingPalaceBranch,
      regularSecondMonth.ziwei.mingPalaceBranch,
      "Leap month days 1–15 must place Ming palace as the intercalated month (二月)",
    );
    assert.equal(leapSecondHalf.ziwei.mingPalaceBranch, "酉", "Leap month second-half day 20 Ming palace must be 酉");
    assert.equal(
      leapSecondHalf.ziwei.mingPalaceBranch,
      regularThirdMonth.ziwei.mingPalaceBranch,
      "Leap month days 16+ must place Ming palace as the next month (三月)",
    );
    assert.notEqual(
      leapFirstHalf.ziwei.mingPalaceBranch,
      leapSecondHalf.ziwei.mingPalaceBranch,
      "Leap month first-half and second-half Ming palaces must diverge under fixLeap split",
    );

    // 7, 8, 9. Global Geography (Sydney Southern Hemisphere, Stockholm High-Lat, New York West)
    const geoCases = [
      { name: "雪梨南半球", date: "1991-11-08", time: "19:45", gender: "female", longitude: 151.2093, latitude: -33.8688, timezoneOffset: 10 },
      { name: "斯德哥爾摩高緯", date: "1986-06-21", time: "04:20", gender: "male", longitude: 18.0686, latitude: 59.3293, timezoneOffset: 1 },
      { name: "紐約西半球", date: "1999-03-12", time: "21:10", gender: "female", longitude: -74.006, latitude: 40.7128, timezoneOffset: -5 },
    ];
    for (const g of geoCases) {
      const res = runUnifiedAnalysis({ ...g, calendarType: "solar", targetYear: 2026 });
      assert.ok(res.natalChart.planets.length >= 10, `${g.name}: must compute >=10 natal planets`);
      assert.ok(Number.isFinite(res.masterSynthesis.overallScore), `${g.name}: overallScore must be finite`);
    }

    // 10. Human Design 88.0000° Solar Arc astronomical convergence (< 0.001°)
    const sampleUtcDates = [
      new Date("1985-01-15T06:30:00Z"),
      new Date("1992-08-18T01:30:00Z"),
      new Date("2001-11-29T18:45:00Z"),
      new Date("2024-02-04T08:45:00Z"),
    ];
    for (const dt of sampleUtcDates) {
      const designDt = findDesignDate(dt);
      const pLon = ((Astronomy.SunPosition(dt).elon % 360) + 360) % 360;
      const dLon = ((Astronomy.SunPosition(designDt).elon % 360) + 360) % 360;
      const arc = ((pLon - dLon) + 360) % 360;
      assert.ok(Math.abs(arc - 88.0) < 0.001, `HD 88-deg arc error too large for ${dt.toISOString()}: got ${arc.toFixed(6)}°`);
    }

    // 11. Western Solar Return NASA VSOP87 precision (< 0.001°)
    const sr = calculateSolarReturn(145.3215, "1992-08-18", 2026);
    assert.ok(sr.arcErrorDeg < 0.001, `Solar Return arcErrorDeg must be < 0.001°, got ${sr.arcErrorDeg}`);
    assert.equal(sr.targetYear, 2026);
    assert.equal(sr.age, 34);
    assert.ok(sr.exactUtcIso.startsWith("2026-08-"), `Expected August 2026 solar return, got ${sr.exactUtcIso}`);

    // 12. ZiWei Empty-Palace Borrowed-Star Non-Duplication + Classical SanHe Small Limit check
    const zwRes = calculateZiWeiMonthlyHoroscope(lateZi.ziwei, "1995-05-20", "female", 2026);
    assert.equal(zwRes.months.length, 12, "ZiWei monthly horoscope must produce 12 months");
    assert.ok(zwRes.smallLimitPalace && zwRes.smallLimitBranch, "ZiWei classical Small Limit palace & branch must be populated");
    // Ensure native SiHua markers (祿/權/科/忌) are not falsely duplicated by empty-palace borrowed stars
    assert.ok(lateZi.ziwei.siHuaSummary.length <= 4, `Natal SiHua must have <= 4 unique transforms, got ${lateZi.ziwei.siHuaSummary.length}`);
  });

  await test("05.2 100-Chart Cross-Century Property & Fuzz Invariant Audit (1930-2026)", async () => {
    const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
    const rand = mulberry32(20261215);

    const CITIES = [
      { city: "台北", lon: 121.5654, lat: 25.033, tz: 8 },
      { city: "東京", lon: 139.6917, lat: 35.6895, tz: 9 },
      { city: "新加坡", lon: 103.8198, lat: 1.3521, tz: 8 },
      { city: "倫敦", lon: -0.1276, lat: 51.5072, tz: 0 },
      { city: "紐約", lon: -74.006, lat: 40.7128, tz: -5 },
      { city: "雪梨", lon: 151.2093, lat: -33.8688, tz: 10 },
    ];
    const SURNAMES = ["陳", "林", "黃", "張", "李", "王", "吳", "劉", "蔡", "楊"];
    const GIVENS = ["宇軒", "清雅", "柏翰", "詠晴", "冠廷", "思妤", "子涵", "家豪", "品妍", "承恩"];
    const SIMP_LEAK_RE = /[腊闰龙马鸡猪]/;

    const scores = [];
    let firstInput = null;
    let firstSnapshot = null;

    const FUZZ_COUNT = Math.max(10, Math.min(100, Number(process.env.FUZZ_COUNT) || 100));
    for (let i = 0; i < FUZZ_COUNT; i++) {
      const year = 1930 + Math.floor(rand() * 96); // 1930..2025
      const month = 1 + Math.floor(rand() * 12);
      const day = 1 + Math.floor(rand() * 28);
      const hour = Math.floor(rand() * 24);
      const minute = Math.floor(rand() * 60);
      const gender = rand() < 0.5 ? "male" : "female";
      const unknownTime = rand() < 0.12;
      const loc = CITIES[Math.floor(rand() * CITIES.length)];
      const name = SURNAMES[i % SURNAMES.length] + GIVENS[Math.floor(rand() * GIVENS.length)];

      const input = {
        name,
        calendarType: "solar",
        isLeapMonth: false,
        unknownTime,
        date: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
        gender,
        city: loc.city,
        longitude: loc.lon,
        latitude: loc.lat,
        timezoneOffset: loc.tz,
        targetYear: 2026,
      };

      const res = runUnifiedAnalysis(input);

      if (i === 0) {
        firstInput = input;
        firstSnapshot = JSON.stringify({
          pillars: res.bazi.pillars.map((p) => p.ganZhi),
          elements: res.bazi.elements,
          overallScore: res.masterSynthesis.overallScore,
          hdType: res.humanDesign.type,
        });
      }

      // 1. Exact 100% WuXing sum invariant
      const wuxingSum = Object.values(res.bazi.elements).reduce((s, e) => s + e.pct, 0);
      assert.equal(wuxingSum, 100, `Chart #${i} (${input.date}) WuXing pct sum must be 100, got ${wuxingSum}`);

      // 2. Disjoint XiYong vs JiShen invariant
      const jiSet = new Set(res.bazi.dayMaster.jiShen);
      for (const xy of res.bazi.dayMaster.xiYong) {
        assert.equal(jiSet.has(xy), false, `Chart #${i} (${input.date}) has overlapping XiYong/JiShen element: ${xy}`);
      }

      // 3. Finite scores & zero NaN/undefined leaks
      assert.ok(
        Number.isFinite(res.masterSynthesis.overallScore) &&
          res.masterSynthesis.overallScore >= 20 &&
          res.masterSynthesis.overallScore <= 98,
        `Chart #${i} overallScore out of bounds: ${res.masterSynthesis.overallScore}`
      );
      scores.push(res.masterSynthesis.overallScore);

      // 4. Zero Simplified Chinese leak in lunarText & zodiac
      assert.equal(
        SIMP_LEAK_RE.test(res.bazi.lunarText + res.bazi.zodiac),
        false,
        `Chart #${i} (${input.date}) leaked Simplified Chinese in lunar/zodiac: ${res.bazi.lunarText} / ${res.bazi.zodiac}`
      );

      // 5. Zero double-period ("。。") or raw "NaN"/"undefined" prose leaks
      const prose = [
        res.masterSynthesis.executiveSummary,
        res.masterSynthesis.honestVerdict,
        res.crossVerification.executiveSummary,
      ].join(" ");
      assert.equal(prose.includes("。。"), false, `Chart #${i} emitted double period '。。'`);
      assert.equal(/\b(NaN|undefined)\b/.test(prose), false, `Chart #${i} leaked NaN/undefined in prose`);
    }

    // 6. Score dispersion honesty across 100 charts (anti-inflation check)
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const stdDev = Math.sqrt(scores.reduce((s, x) => s + (x - mean) ** 2, 0) / scores.length);
    assert.ok(maxScore - minScore >= 14, `100-chart score spread too narrow: min=${minScore}, max=${maxScore}`);
    assert.ok(stdDev >= 3.0, `100-chart score stdDev too flat: ${stdDev.toFixed(2)}`);

    // 7. Strict determinism check on re-run
    const rerun = runUnifiedAnalysis(firstInput);
    const rerunSnapshot = JSON.stringify({
      pillars: rerun.bazi.pillars.map((p) => p.ganZhi),
      elements: rerun.bazi.elements,
      overallScore: rerun.masterSynthesis.overallScore,
      hdType: rerun.humanDesign.type,
    });
    assert.equal(rerunSnapshot, firstSnapshot, "Repeated unified analysis on identical input must be 100% deterministic");
  });

  await test("05.3 ZiWei 38 Adjective Stars (雜曜), 48 Twelve-Gods (長生/博士/將前/歲前), Palace Diversity & KB Search Audit", async () => {
    const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
    const {
      ZIWEI_ADJECTIVE_STARS_38_DB,
      ZIWEI_BOSHI_12_DB,
      ZIWEI_CHANGSHENG_12_DB,
      ZIWEI_JIANGQIAN_12_DB,
      ZIWEI_SUIQIAN_12_DB,
      synthesizePalaceAdjectiveAndGods,
      summarizeChartAdjectiveStars,
    } = await import("@/lib/data/ziweiAdjectiveStarsDB");
    const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");

    // 1. Exact coverage of all 38 iztro adjective stars + 48 twelve-gods
    assert.equal(Object.keys(ZIWEI_ADJECTIVE_STARS_38_DB).length, 38, "Must cover all 38 iztro adjective stars");
    assert.equal(Object.keys(ZIWEI_CHANGSHENG_12_DB).length, 12, "Must cover all 12 ChangSheng gods");
    assert.equal(Object.keys(ZIWEI_BOSHI_12_DB).length, 12, "Must cover all 12 Boshi gods");
    assert.equal(Object.keys(ZIWEI_JIANGQIAN_12_DB).length, 12, "Must cover all 12 JiangQian gods");
    assert.equal(Object.keys(ZIWEI_SUIQIAN_12_DB).length, 12, "Must cover all 12 SuiQian gods");

    // 2. Engine outputs adjectiveStars + all 4 twelve-gods + smallLimitAges across all 12 palaces
    const zw = calculateZiWei({
      name: "紫微雜曜驗證",
      calendarType: "solar",
      date: "1992-08-18",
      time: "09:30",
      gender: "male",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    assert.equal(zw.palaces.length, 12);
    for (const p of zw.palaces) {
      assert.ok(p.changsheng12 && ZIWEI_CHANGSHENG_12_DB[p.changsheng12], `Palace ${p.name} missing valid changsheng12`);
      assert.ok(p.boshi12 && ZIWEI_BOSHI_12_DB[p.boshi12], `Palace ${p.name} missing valid boshi12`);
      assert.ok(p.jiangqian12 && ZIWEI_JIANGQIAN_12_DB[p.jiangqian12], `Palace ${p.name} missing valid jiangqian12`);
      assert.ok(p.suiqian12 && ZIWEI_SUIQIAN_12_DB[p.suiqian12], `Palace ${p.name} missing valid suiqian12`);
      assert.ok(Array.isArray(p.smallLimitAges) && p.smallLimitAges.length >= 6, `Palace ${p.name} missing smallLimitAges`);
      for (const adj of p.adjectiveStars) {
        assert.ok(ZIWEI_ADJECTIVE_STARS_38_DB[adj], `Adjective star "${adj}" in ${p.name} must exist in ZIWEI_ADJECTIVE_STARS_38_DB`);
      }
    }

    // 3. Palace-contextual diversity & chart overview
    const overview = summarizeChartAdjectiveStars(zw.palaces);
    assert.ok(overview.totalAdjectiveCount >= 30, `Expected >= 30 adjective placements across 12 palaces, got ${overview.totalAdjectiveCount}`);
    assert.ok(overview.originalPalace, "Chart must identify Northern-School Original Palace (來因宮)");
    const narratives = new Set(zw.palaces.map((p) => synthesizePalaceAdjectiveAndGods(p, zw.palaces).richNarrative));
    assert.ok(narratives.size >= 10, `Expected >= 10 distinct palace adjective/god narratives, got ${narratives.size}`);

    // 4. ⌘K unified KB search indexes new adjective stars & 12-gods
    assert.ok(searchUnifiedKnowledge("紅鸞", 10).some((h) => h.id.startsWith("ziwei-adj-")), "KB search must find 紅鸞 in ziweiAdjectiveStarsDB");
    assert.ok(searchUnifiedKnowledge("奏書", 10).some((h) => h.id.startsWith("ziwei-god-")), "KB search must find 奏書 in 12-gods DB");
  });
}
