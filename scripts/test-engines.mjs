#!/usr/bin/env node
/**
 * MingLi Studio — Deterministic Metaphysics Engine Regression Test Suite
 *
 * Runs directly on Node 22+/25+ with zero external test framework bloat.
 * Uses Node's native module.registerHooks to resolve `@/*` aliases and `.ts` files.
 *
 * Command: npm run test:engines
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import module from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

// Zero-dependency TypeScript + @/ alias resolver hook for Node 22.15+/25+
module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = path.join(SRC, specifier.slice(2));
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const base = path.resolve(parentDir, specifier);
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const results = [];
async function test(name, fn) {
  const t0 = Date.now();
  try {
    await fn();
    results.push({ name, ok: true, ms: Date.now() - t0 });
    console.log(`  ✓ ${name} (${Date.now() - t0}ms)`);
  } catch (err) {
    results.push({ name, ok: false, err });
    console.error(`  ✗ ${name}\n    ${err?.stack || err}`);
  }
}

console.log("=== MingLi Studio Deterministic Engine Regression Suite ===");

const sampleInput = {
  name: "陳宇軒",
  calendarType: "solar",
  isLeapMonth: false,
  unknownTime: false,
  date: "1992-08-18",
  time: "09:30",
  gender: "male",
  city: "台北",
  longitude: 121.5654,
  latitude: 25.033,
  timezoneOffset: 8,
  targetYear: 2026,
};

const unknownTimeInput = {
  ...sampleInput,
  name: "林清雅",
  gender: "female",
  unknownTime: true,
};

await test("1. True Solar Time: Taipei longitude & equation of time calculation", async () => {
  const { computeTrueSolarTime } = await import("@/lib/engines/trueSolarTime");
  const tst = computeTrueSolarTime("1992-08-18", "09:30", 121.5654, 8);
  assert.ok(tst.trueSolarTime.startsWith("1992-08-18 "), "Expected formatted true solar datetime");
  assert.ok(Math.abs(tst.totalOffsetMin) < 40, "Taipei offset should be within +/-40 minutes");
});

await test("2. BaZi Engine: 4 pillars, 60 Jiazi, Qiongtong/Sanming/BoneWeight & commentaries", async () => {
  const { calculateBazi } = await import("@/lib/engines/baziEngine");
  const bazi = calculateBazi(sampleInput);
  assert.equal(bazi.pillars.length, 4, "Must produce exactly 4 pillars");
  assert.equal(bazi.pillars[2].ganZhi, "丙寅", "1992-08-18 09:30 Taipei Day Pillar must be 丙寅");
  assert.ok(bazi.dayMaster.xiYong.length >= 1, "Must determine favorable elements (喜用神)");
  assert.equal(bazi.annualTransit?.monthlyRhythm?.length, 12, "Must compute 12 monthly transits");
  assert.equal(bazi.daoistProfile?.boneWeight?.components?.length, 4, "Must compute 4-pillar bone weight");
  assert.ok((bazi.facetCommentaries?.length ?? 0) >= 4, "Must include balanced facet commentaries");
});

await test("3. Zi Wei Dou Shu (iztro): 12 palaces, pattern badges & target year pressure", async () => {
  const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
  const zw = calculateZiWei(sampleInput);
  assert.equal(zw.palaces.length, 12, "Must compute 12 palaces");
  assert.ok(zw.fiveElementsClass.length >= 3, "Must identify 五行局");
  assert.ok(zw.targetYearInfo.pressureScore >= 0 && zw.targetYearInfo.pressureScore <= 100);
});

await test("4. Western Natal Chart (NASA VSOP87): 10+ planets, aspects, Big Three & Live Transits", async () => {
  const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
  const nc = calculateNatalChart(sampleInput);
  assert.ok(nc.planets.length >= 10, "Must calculate at least 10 planets");
  assert.ok(nc.aspects.length >= 1, "Must compute Ptolemaic aspects");
  assert.ok(nc.sunSign.includes("獅子"), "Aug 18 Sun must be in Leo (獅子座)");
  assert.equal(nc.liveTransits?.skyPositions?.length, 5, "Must compute 5 live NASA outer-planet sky transits");
});

await test("5. Human Design + Gene Keys: Type, Profile, Authority & 64-gate alignment", async () => {
  const { calculateHumanDesign } = await import("@/lib/engines/humanDesignEngine");
  const hd = calculateHumanDesign(sampleInput);
  assert.ok(hd.type.length > 0, "Must determine HD type");
  assert.ok(hd.personality.length === 13 && hd.design.length === 13, "Must compute 13 Personality + 13 Design gates");
});

await test("6. Kangxi 5-Grid Nameology: real stroke lookup & SanCai classical luck", async () => {
  const { analyzeNameology } = await import("@/lib/engines/nameologyEngine");
  const { calculateBazi } = await import("@/lib/engines/baziEngine");
  const bazi = calculateBazi(sampleInput);
  const nm = analyzeNameology("陳宇軒", undefined, bazi.dayMaster.xiYong, bazi.dayMaster.jiShen, bazi.zodiac);
  assert.equal(nm.charBreakdown.length, 3, "Must analyze 3 characters for 陳宇軒");
  assert.ok(nm.baziMatchScore >= 0 && nm.baziMatchScore <= 100);
  assert.ok(Boolean(nm.sanCaiFlow?.classicalLuck), "Must include classical SanCai luck");
});

await test("7. Tarot v7.8 Engine: 78 unique cards, classicalEssence & 4-tier dignity", async () => {
  const { TAROT_78_DECK } = await import("@/lib/data/tarot78DB");
  const { drawTarotSpread } = await import("@/lib/engines/tarotEngine");
  assert.equal(TAROT_78_DECK.length, 78, "Deck must contain exactly 78 cards");
  assert.equal(new Set(TAROT_78_DECK.map((c) => c.id)).size, 78, "All 78 card IDs must be unique");
  for (const c of TAROT_78_DECK) {
    assert.ok(c.classicalEssence && c.classicalEssence.length >= 8, `Missing classicalEssence on ${c.id}`);
  }

  const cross = drawTarotSpread({ spreadId: "simple_cross", question: "接下來三個月如何突破瓶頸？", seed: "test-seed-1" });
  assert.equal(cross.cards.length, 5);
  assert.equal(cross.elementalDignityEligible, true, "simple_cross must enable Book T dignities");
  assert.equal(cross.clarifierPool.length, 1, "Strict Max-1 clarifier pool");
  assert.ok(cross.pictorialInteraction && cross.pictorialInteraction.pairLinks.length >= 4);

  const usedIds = [
    ...cross.cards.map((c) => c.cardId),
    ...(cross.shadowCard ? [cross.shadowCard.cardId] : []),
    ...cross.clarifierPool.map((c) => c.cardId),
  ];
  assert.equal(new Set(usedIds).size, usedIds.length, "Main, shadow, and clarifier cards must never duplicate");

  const career = drawTarotSpread({ spreadId: "career_wealth", question: "工作轉型方向？", seed: "test-seed-2" });
  assert.equal(career.elementalDignityEligible, false, "career_wealth must NOT force Book T triad clamping");
});

await test("8. Elder Futhark 24 Runes: strict 24 runes (15 reversible / 9 symmetrical), no blank rune", async () => {
  const { ELDER_FUTHARK_24, castRunes } = await import("@/lib/engines/runesEngine");
  assert.equal(ELDER_FUTHARK_24.length, 24, "Must have strictly 24 Elder Futhark runes");
  const revCount = ELDER_FUTHARK_24.filter((r) => r.reversible).length;
  assert.equal(revCount, 15, "Must have strictly 15 reversible and 9 symmetrical runes");
  const cast = castRunes({ spreadId: "three_norns", question: "近期方向？", seed: "rune-seed-1" });
  assert.equal(cast.drawn.length, 3);
  for (const item of cast.drawn) {
    if (!item.rune.reversible) {
      assert.notEqual(item.orientation, "逆位", `Symmetrical rune ${item.rune.name} must never be reversed`);
    }
  }
});

await test("9. LiuYao NaJia: deterministic 6-line hexagram casting", async () => {
  const { calculateLiuYao } = await import("@/lib/engines/liuyaoEngine");
  const ly = calculateLiuYao({ method: "numbers", numbers: [7, 13, 5], question: "此合作是否順利？" });
  assert.equal(ly.lines.length, 6, "Must cast 6 lines");
  assert.ok(ly.baseHexagram.name.length > 0);
});

await test("10. Unified 10-System Analysis (6x10 matrix, 100% zero-conflict audit, unknown-time degradation & zero '。。')", async () => {
  const { runUnifiedAnalysis, calculateCompatibility, calculateAuspiciousDays } = await import(
    "@/lib/engines/multiSystemEngine"
  );
  const full = runUnifiedAnalysis(sampleInput);
  assert.equal(full.crossVerification.dimensions.length, 6, "Must evaluate 6 life dimensions");
  assert.equal(full.crossVerification.systemSummaries?.length, 10, "Must aggregate 10 systems");
  assert.equal(
    full.crossVerification.consistencyAudit?.passedCount,
    full.crossVerification.consistencyAudit?.totalChecks,
    "Consistency audit must pass 100%"
  );
  assert.equal(full.personalProfile.topics.length, 6, "Must generate all 6 personal dossier topics");
  assert.ok(!JSON.stringify(full.personalProfile).includes("。。"), "Personal dossier must have zero double periods (。。)");

  const degraded = runUnifiedAnalysis(unknownTimeInput);
  assert.ok(Boolean(degraded.meta.unknownTimeNotice), "Unknown birth time must emit unknownTimeNotice");
  assert.ok(
    Boolean(degraded.crossVerification.timePrecisionNotice) || Boolean(degraded.meta.unknownTimeNotice),
    "Unknown birth time must propagate degradation notice"
  );

  const compat = calculateCompatibility(sampleInput, unknownTimeInput);
  assert.ok(compat.score >= 0 && compat.score <= 100);
  const timing = calculateAuspiciousDays("2026-12-06", full.bazi.dayMaster.xiYong, full.bazi.dayMaster.jiShen, 7);
  assert.equal(timing.length, 7, "Must compute 7 auspicious timing days");
});

await test("11. ZiWei Northern-School Flying-Star SiHua (48 canons) & BaZi 56 ShenSha Canon DB (100% engine coverage)", async () => {
  const { TEN_STEM_SIHUA_TABLE, ZIWEI_SIHUA_48_DB } = await import("@/lib/data/ziweiSiHuaFeiXingDB");
  const { BAZI_SHENSHA_40_DB, lookupBaziShenShaCanon } = await import("@/lib/data/baziShenShaCanonDB");
  const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
  const { calculateBazi } = await import("@/lib/engines/baziEngine");

  assert.equal(Object.keys(TEN_STEM_SIHUA_TABLE).length, 10, "Must cover all 10 Heavenly Stems");
  assert.equal(Object.keys(ZIWEI_SIHUA_48_DB).length, 48, "Must have all 48 SiHua x 12-palace canons");
  assert.equal(Object.keys(BAZI_SHENSHA_40_DB).length, 56, "Must have all 56 classical BaZi ShenSha entries via backwards-compatible alias");
  assert.ok(Boolean(lookupBaziShenShaCanon("天乙")), "Must resolve alias 天乙 -> 天乙貴人");
  assert.ok(Boolean(lookupBaziShenShaCanon("紅豔")), "Must resolve alias 紅豔 -> 紅豔煞");
  assert.ok(Boolean(lookupBaziShenShaCanon("天德合")), "Must resolve 天德合");
  assert.ok(Boolean(lookupBaziShenShaCanon("空亡")), "Must resolve 空亡");

  // Verify exact LiChun boundary (2024-02-04 16:26:53 CST -> 癸卯/乙丑 vs 甲辰/丙寅) & DaYun polarity direction
  const preLC = calculateBazi({ ...sampleInput, date: "2024-02-04", time: "16:00", longitude: 120, timezoneOffset: 8 });
  const postLC = calculateBazi({ ...sampleInput, date: "2024-02-04", time: "16:50", longitude: 120, timezoneOffset: 8 });
  assert.equal(preLC.pillars[0].ganZhi, "癸卯", "Before 2024 LiChun must remain 癸卯年");
  assert.equal(preLC.pillars[1].ganZhi, "乙丑", "Before 2024 LiChun must remain 乙丑月");
  assert.equal(postLC.pillars[0].ganZhi, "甲辰", "After 2024 LiChun must switch to 甲辰年");
  assert.equal(postLC.pillars[1].ganZhi, "丙寅", "After 2024 LiChun must switch to 丙寅月");
  assert.ok(postLC.startLuckInfo?.direction.includes("陽男順排"), "甲辰陽男 must go forward (順排)");
  const postLCFemale = calculateBazi({ ...sampleInput, gender: "female", date: "2024-02-04", time: "16:50", longitude: 120, timezoneOffset: 8 });
  assert.ok(postLCFemale.startLuckInfo?.direction.includes("陽女逆排"), "甲辰陽女 must go backward (逆排)");

  // Verify 100% 1-to-1 coverage & anti-spam rules: EVERY ShenSha emitted by calculateBazi must exist in BAZI_SHENSHA_40_DB
  const testDates = [
    sampleInput,
    { ...sampleInput, date: "1988-03-12", time: "06:15" },
    { ...sampleInput, date: "1995-11-28", time: "21:45" },
  ];
  for (const inp of testDates) {
    const bz = calculateBazi(inp);
    assert.ok(bz.shenSha.length > 0, "Chart must compute ShenSha");
    const deXiuHits = bz.shenSha.filter((s) => s.name === "德秀貴人");
    assert.ok(deXiuHits.length <= 1, "德秀貴人 must only mark primary pillar (no 4-pillar false-positive spam)");
    for (const s of bz.shenSha) {
      const canon = lookupBaziShenShaCanon(s.name);
      assert.ok(Boolean(canon), `Emitted ShenSha '${s.name}' MUST have a canon entry in BAZI_SHENSHA_40_DB`);
      assert.ok(canon.checkRule.length > 5 && canon.classicalVerse.length > 5, `Canon '${s.name}' must have checkRule & classicalVerse`);
    }
  }

  const zw = calculateZiWei(sampleInput);
  assert.equal(zw.flyingSiHua?.mingPalace?.traces.length, 4, "Ming Palace flying SiHua must trace all 4 mutagens");
  assert.equal(zw.flyingSiHua?.yearly?.traces.length, 4, "Yearly flying SiHua must trace all 4 mutagens");
  const jiTrace = zw.flyingSiHua?.mingPalace?.traces.find((t) => t.sihua === "化忌");
  assert.ok(Boolean(jiTrace?.clashPalace), "化忌 trace must compute opposite-palace clash (忌沖對宮)");
});

await test("12. Feng Shui Period-9 Xuan Kong 24-Mountain, 45 Dual-Star Canon, Monthly Flying Star & Safe 6-Room Guide", async () => {
  const {
    PERIOD9_24_MOUNTAIN_DB,
    SPECIAL_STAR_COMBOS,
    calculateMonthlyFlyingStar,
    evaluateAnnualMonthlyCombo,
    evaluateFengShuiDegree,
    evaluateLuopanMasterVerdict,
    buildSixRoomFengShuiGuide,
  } = await import("@/lib/data/fengShuiXuanKongDB");
  const { calculateFengShui } = await import("@/lib/engines/fengShuiAndCyclesEngine");

  assert.equal(Object.keys(PERIOD9_24_MOUNTAIN_DB).length, 24, "Must cover all 24 Period-9 mountains");
  assert.equal(Object.keys(SPECIAL_STAR_COMBOS).length, 45, "Must cover ALL 45 unordered classical XuanKong dual-star pairs (1-1 through 9-9)");

  // Verify zero generic fallback across all 9x9 = 81 star combinations
  const uniqueTitles = new Set();
  for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 9; b++) {
      const c = evaluateAnnualMonthlyCombo(a, b);
      assert.ok(!c.title.includes("流轉漸進格"), `Pair ${a}-${b} must hit classical DB, not fallback`);
      assert.ok(c.classicalHint.length > 8 && c.plainAdvice.length > 10 && c.remedy.length > 6);
      uniqueTitles.add(c.title);
    }
  }
  assert.equal(uniqueTitles.size, 45, "All 45 unordered dual-star pairs must have unique classical titles");

  // 2026 丙午年 (午年屬於子午卯酉 -> 正月寅月起 8 白逆飛)
  const feb2026 = calculateMonthlyFlyingStar(new Date(2026, 1, 10)); // 寅月 (立春後)
  assert.equal(feb2026.centerStar, 8, "2026 午年寅月 must start at 8白中宮");
  assert.equal(feb2026.palaces.length, 9, "Monthly flying star chart must have 9 palaces");
  const mar2026 = calculateMonthlyFlyingStar(new Date(2026, 2, 10)); // 卯月 (驚蟄後)
  assert.equal(mar2026.centerStar, 7, "2026 午年卯月 must reverse-fly to 7赤中宮");

  const combo19 = evaluateAnnualMonthlyCombo(9, 1);
  assert.equal(combo19.tier, "大吉疊旺", "9x1 combo must be 大吉疊旺");
  const combo25 = evaluateAnnualMonthlyCombo(2, 5);
  assert.equal(combo25.tier, "煞疊須化", "2x5 combo must be 煞疊須化");
  const combo69 = evaluateAnnualMonthlyCombo(6, 9);
  assert.ok(combo69.title.includes("火燒天門"), "6x9 combo must identify 火燒天門");

  assert.equal(evaluateFengShuiDegree(180).status, "正線下卦", "180° exact South must be 正線下卦");
  assert.equal(evaluateFengShuiDegree(22.5).status, "大空亡警戒", "22.5° Bagua boundary must warn 大空亡警戒");

  const fsProfile = calculateFengShui(1992, 8, 15, "male", 2026);
  const wuHuangDir = fsProfile.palaces.find((p) => p.starNumber === 5)?.direction;
  const erHeiDir = fsProfile.palaces.find((p) => p.starNumber === 2)?.direction;
  const rooms = buildSixRoomFengShuiGuide({
    facingDir: "東南",
    sittingDir: "西北",
    kuaName: fsProfile.kuaName,
    bestDirections: fsProfile.bestDirections,
    annualPalaces: fsProfile.palaces,
    monthlyChart: feb2026,
    xiYongElement: "火",
  });
  assert.equal(rooms.length, 6, "Must generate all 6 practical living-room Feng Shui cards");
  for (const r of rooms.filter((x) => ["bedroom", "kitchen", "sanctuary"].includes(x.id))) {
    assert.notEqual(r.recommendedDir, wuHuangDir, `${r.roomName} must never recommend 5-Yellow (${wuHuangDir})`);
    assert.notEqual(r.recommendedDir, erHeiDir, `${r.roomName} must never recommend 2-Black (${erHeiDir})`);
  }

  // Verify unified 4-factor master verdict penalizes 大空亡 and builds crisp zero-scroll HUD fields
  const emptyLineVerdict = evaluateLuopanMasterVerdict({
    facingDir: "東北",
    facingMountainName: "丑",
    annualStarNum: 4,
    annualStarName: "四綠文曲",
    annualNature: "吉星",
    personalMatch: "個人吉方",
    isPersonalBest: true,
    starCombo: evaluateAnnualMonthlyCombo(4, 1),
    period9Mountain: PERIOD9_24_MOUNTAIN_DB["丑"],
    degreePrecision: evaluateFengShuiDegree(22.5),
    qimenScore: 78,
    qimenDoor: "開門",
    qimenDeity: "值符",
    qimenRating: "大吉奇門",
    bestQimenDir: "正西",
    bestQimenDoor: "生門",
    shichenLabel: "辰時",
    shichenRange: "07:00–09:00",
  });
  assert.equal(emptyLineVerdict.badgeLabel, "大空亡警戒");
  assert.equal(emptyLineVerdict.tone, "cinnabar");
  assert.ok(emptyLineVerdict.hudOneLiner.length > 10 && emptyLineVerdict.hudDoTag.length > 3);
});

await test("13. GitHub-Integrated Engines: Astro Dignities & Hellenistic Lots, I-Ching 4-View Transforms & HD Bridging Gates", async () => {
  const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
  const { evaluateClassicalAstroDignities } = await import("@/lib/data/astroDignitySectDB");
  const { computeIChingFourTransforms } = await import("@/lib/data/ichingTransformDB");
  const { calculateHumanDesign } = await import("@/lib/engines/humanDesignEngine");
  const { analyzeHumanDesignStructure } = await import("@/lib/data/humanDesignBridgingDB");

  // 1. Classical Astro Dignities, Sect & Lots
  const natal = calculateNatalChart(sampleInput);
  const astroDig = evaluateClassicalAstroDignities(natal);
  assert.equal(astroDig.dignities.length, 7, "Must audit all 7 classical planets");
  assert.ok(astroDig.lotOfFortune.house >= 1 && astroDig.lotOfFortune.house <= 12, "Lot of Fortune house must be 1..12");
  assert.ok(astroDig.lotOfSpirit.house >= 1 && astroDig.lotOfSpirit.house <= 12, "Lot of Spirit house must be 1..12");

  // 2. I-Ching 錯綜互卦 (地天泰 111000 -> 錯=天地否 000111, 綜=天地否 000111, 互=雷澤歸妹 110100)
  const transforms = computeIChingFourTransforms("111000");
  assert.equal(transforms.length, 4, "Must compute 本卦/互卦/錯卦/綜卦");
  assert.equal(transforms[0].name, "地天泰");
  assert.equal(transforms[1].name, "雷澤歸妹", "Nuclear hexagram of 地天泰 (111000) must be 雷澤歸妹 (110100)");
  assert.equal(transforms[2].name, "天地否", "Opposite hexagram of 地天泰 must be 天地否");
  assert.equal(transforms[3].name, "天地否", "Inverted hexagram of 地天泰 must be 天地否");

  // 3. Human Design Split-Definition Bridging Gates & 4-Gate Cross
  const hd = calculateHumanDesign(sampleInput);
  const hdStruct = analyzeHumanDesignStructure(hd);
  assert.equal(hdStruct.crossPillars.length, 4, "Must decode all 4 Incarnation Cross gates");
  assert.ok(hdStruct.definitionPlainGuide.length > 10, "Must provide plain definition guide");
});

await test("14. Qimen Dunjia ChaiBu Rotating Plate: JieQi boundary, TianQin carriedStem, JiXing/MenPo/JiuDun & Host-Guest", async () => {
  const { calculateLiveQimenBoard } = await import("@/lib/engines/qimenLiveEngine");
  const { auditQimenPalaceConditions } = await import("@/lib/data/qimenCanonDeepDB");
  const { calculateBazi } = await import("@/lib/engines/baziEngine");
  const { calculateQimen } = await import("@/lib/engines/multiSystemEngine");

  // 2026-12-07 10:52:32 is exact 大雪 -> 00:30 must still be 小雪, 12:00 must be 大雪
  const preDaXue = calculateLiveQimenBoard(new Date(2026, 11, 7, 0, 30, 0));
  const postDaXue = calculateLiveQimenBoard(new Date(2026, 11, 7, 12, 0, 0));
  assert.equal(preDaXue.jieQi, "小雪", "Before 2026 大雪 moment must stay 小雪");
  assert.equal(postDaXue.jieQi, "大雪", "After 2026 大雪 moment must switch to 大雪");
  assert.equal(postDaXue.dunType, "陰遁", "大雪 must be 陰遁");

  // Authentic 天禽隨天芮寄干: exactly 1 outer palace must carry earthPlate[5] on 天芮(禽)
  const centerEarthStem = postDaXue.palaces.find((p) => p.palaceNum === 5)?.earthStem;
  const tianRuiPalace = postDaXue.palaces.find((p) => p.star === "天芮(禽)");
  assert.ok(Boolean(tianRuiPalace), "Outer ring must include 天芮(禽)");
  assert.equal(tianRuiPalace?.carriedStem, centerEarthStem, "天芮(禽) must carry center palace earth stem as 寄干");

  // Verify 擊刑, 門迫 & 天遁 deterministic canon rules
  const jx = auditQimenPalaceConditions({ palaceNum: 3, heavenStem: "戊", earthStem: "乙", door: "開門", deity: "值符" });
  assert.equal(jx.jiXing, "戊擊刑", "戊 in 震3宮 must trigger 戊擊刑");
  assert.equal(jx.menPo, "開門迫宮", "開門 in 震3宮 must trigger 開門迫宮");
  const td = auditQimenPalaceConditions({ palaceNum: 8, heavenStem: "丙", earthStem: "丁", door: "生門", deity: "九天" });
  assert.ok(td.jiuDun.includes("天遁") && td.jiuDun.includes("神遁"), "丙+丁+生門+九天 must detect 天遁 & 神遁");

  // Verify unified Birth-Hour Qimen never leaks 中宮 as auspiciousDirection
  const bz = calculateBazi(sampleInput);
  const birthQm = calculateQimen(bz);
  assert.ok(!birthQm.auspiciousDirection.includes("中宮"), "Birth Qimen must寄坤二 and never output 中宮");
});

await test("15. ZiWei Contextual Synthesis: 70 Domain-Star Readings, 24 Dual-Star Combos, Clamps, Strict Canons & Native Flying SiHua", async () => {
  const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
  const { computeZiWeiFlyingSiHua } = await import("@/lib/data/ziweiSiHuaFeiXingDB");
  const { matchZiWeiClassicalVerses } = await import("@/lib/data/ziweiClassicsCanonDB");
  const { ZIWEI_STARS_DB, ZIWEI_PATTERNS_DB } = await import("@/lib/data/ziweiStarsDB");
  const {
    ZIWEI_STAR_DOMAIN_DB,
    ZIWEI_DUAL_STAR_COMBOS,
    findZiWeiPalace,
    getStarContextualReading,
    matchDualStarCombo,
    synthesizePalaceReading,
    buildZiWeiSixDomains,
  } = await import("@/lib/data/ziweiSynthesisDB");

  assert.equal(Object.keys(ZIWEI_STAR_DOMAIN_DB).length, 14, "Must cover all 14 major ZiWei stars");
  assert.equal(ZIWEI_DUAL_STAR_COMBOS.length, 24, "Must cover all 24 canonical dual-star combinations");
  assert.ok(Object.keys(ZIWEI_STARS_DB).length >= 50, "ZIWEI_STARS_DB must include 50+ major/minor/adjective stars");
  assert.ok(ZIWEI_PATTERNS_DB.length >= 22, "ZIWEI_PATTERNS_DB must include 22+ canonical patterns");

  // Verify zero repetition across different palace domains for the same star
  const ziweiSelf = getStarContextualReading("紫微", "命宮");
  const ziweiCareer = getStarContextualReading("紫微", "官祿宮");
  const ziweiWealth = getStarContextualReading("紫微", "財帛宮");
  const ziweiLove = getStarContextualReading("紫微", "夫妻宮");
  const ziweiMove = getStarContextualReading("紫微", "遷移宮");
  assert.equal(new Set([ziweiSelf, ziweiCareer, ziweiWealth, ziweiLove, ziweiMove]).size, 5, "All 5 domains for 紫微 must be distinct");

  const combo = matchDualStarCombo(["廉貞", "七殺"]);
  assert.ok(combo && combo.title.includes("廉殺"), "Must match canonical 廉殺 dual-star synergy");

  const zw = calculateZiWei(sampleInput);

  // CRITICAL: Verify findZiWeiPalace resolves iztro short names ("官祿", "財帛", "夫妻", "疾厄") accurately — NEVER falling back to palaces[0]!
  const careerP = findZiWeiPalace(zw.palaces, "官祿宮");
  const wealthP = findZiWeiPalace(zw.palaces, "財帛宮");
  const spouseP = findZiWeiPalace(zw.palaces, "夫妻宮");
  assert.equal(careerP.name, "官祿", "findZiWeiPalace must resolve 官祿宮 to iztro 官祿");
  assert.equal(wealthP.name, "財帛", "findZiWeiPalace must resolve 財帛宮 to iztro 財帛");
  assert.equal(spouseP.name, "夫妻", "findZiWeiPalace must resolve 夫妻宮 to iztro 夫妻");

  // CRITICAL: Verify Northern-School Flying SiHua ONLY flies to native stars, NEVER borrowed stars in empty palaces!
  // On 1992-08-18, 官祿 (index 5) is EMPTY borrowing 天同/巨門 from 夫妻 (index 11).
  // 癸 stem flies 巨門化權 -> MUST land on 夫妻 (native), NOT 官祿 (borrowed)!
  const mingFly = computeZiWeiFlyingSiHua(zw.palaces, "命宮干", "命宮", "癸");
  const juMenTrace = mingFly?.traces.find((t) => t.star === "巨門");
  assert.equal(juMenTrace?.targetPalaceShort, "夫妻", "Flying SiHua must land on native 夫妻宮, never empty borrowed 官祿宮");

  // CRITICAL: Verify strict classical verse matching does NOT false-trigger 日麗中天 on 太陽 in 卯!
  const canon = matchZiWeiClassicalVerses(zw.palaces);
  assert.ok(!canon.matched.some((v) => v.id === "zw-rili"), "太陽居卯 must NOT false-match 日麗中天格 (午宮 only)");
  assert.ok(!canon.matched.some((v) => v.id === "zw-shouliang"), "天梁居卯 must NOT false-match 壽星入廟格 (午宮 only)");
  assert.ok(!canon.matched.some((v) => v.id === "zw-tanlang-huo"), "Must NOT false-match 火貪格 without 火星/鈴星 + 貪狼 in SanFang");

  // Verify EVERY patternBadge emitted by calculateZiWei matches a concrete entry in ZIWEI_PATTERNS_DB
  for (const badge of zw.patternBadges) {
    const hit = ZIWEI_PATTERNS_DB.find(
      (pt) => pt.name === badge || badge.includes(pt.name.replace("格", "")) || pt.name.includes(badge.replace("格", ""))
    );
    assert.ok(Boolean(hit), `Pattern badge "${badge}" must match a concrete entry in ZIWEI_PATTERNS_DB`);
  }

  const syn = synthesizePalaceReading(zw.palaces, 0);
  assert.ok(syn.strengths.length >= 1 && syn.watchouts.length >= 1 && syn.actionCue.length > 8, "Must output balanced evidence-weighted synthesis");

  // CRITICAL: Verify classical 安星法 placement of all 14 auxiliary & malefic stars on 1992-08-18 09:32 (壬申年 七月 巳時)
  const branchOf = (starName) =>
    zw.palaces.find((p) => p.minorStars.some((s) => s.name === starName))?.earthlyBranch;
  assert.equal(branchOf("祿存"), "亥", "壬年祿存必居亥");
  assert.equal(branchOf("擎羊"), "子", "壬年擎羊必居子");
  assert.equal(branchOf("陀羅"), "戌", "壬年陀羅必居戌");
  assert.equal(branchOf("天魁"), "卯", "壬年天魁必居卯");
  assert.equal(branchOf("天鉞"), "巳", "壬年天鉞必居巳");
  assert.equal(branchOf("天馬"), "寅", "申年天馬必居寅");
  assert.equal(branchOf("左輔"), "戌", "七月左輔必居戌");
  assert.equal(branchOf("右弼"), "辰", "七月右弼必居辰");
  assert.equal(branchOf("文昌"), "巳", "巳時文昌必居巳");
  assert.equal(branchOf("文曲"), "酉", "巳時文曲必居酉");
  assert.equal(branchOf("火星"), "未", "申年巳時火星必居未");
  assert.equal(branchOf("鈴星"), "卯", "申年巳時鈴星必居卯");
  assert.equal(branchOf("地劫"), "辰", "巳時地劫必居辰");
  assert.equal(branchOf("地空"), "午", "巳時地空必居午");

  // CRITICAL: Verify ZERO adjective star truncation & 100% DB coverage across all 12 palaces
  const brotherP = findZiWeiPalace(zw.palaces, "兄弟宮");
  assert.ok(brotherP.adjectiveStars.length >= 7, "兄弟宮 must preserve all 7 adjective stars without truncation");
  for (const p of zw.palaces) {
    for (const s of [...p.majorStars, ...p.minorStars]) {
      assert.ok(Boolean(ZIWEI_STARS_DB[s.name]), `Star ${s.name} must exist in ZIWEI_STARS_DB`);
    }
    for (const adj of p.adjectiveStars) {
      assert.ok(Boolean(ZIWEI_STARS_DB[adj]), `Adjective star ${adj} must exist in ZIWEI_STARS_DB`);
    }
  }

  // Verify all 12 palaces produce unique plain-language summaries
  const plainSet = new Set(zw.palaces.map((_, i) => synthesizePalaceReading(zw.palaces, i).plainSummary));
  assert.equal(plainSet.size, 12, "All 12 palaces must produce unique plain-language summaries");

  const six = buildZiWeiSixDomains(zw);
  assert.equal(six.length, 6, "Must build 6 thematic life arena dossiers");
  assert.equal(new Set(six.map((d) => d.summary)).size, 6, "All 6 life domain summaries must be unique");

  // CRITICAL: Verify Topic-Pure Six Life Domains V2 (84 star-arena profiles + zero cross-domain bleed + 6/6 unique strength/watchout/action)
  const { ZIWEI_STAR_SIX_ARENAS_DB, buildZiWeiSixDomainsV2 } = await import("@/lib/data/ziweiSixDomainsDB");
  assert.equal(Object.keys(ZIWEI_STAR_SIX_ARENAS_DB).length, 14, "Must have 14 major stars in ZIWEI_STAR_SIX_ARENAS_DB");
  for (const [star, entry] of Object.entries(ZIWEI_STAR_SIX_ARENAS_DB)) {
    const vals = [entry.career, entry.wealth, entry.love, entry.migration, entry.mind, entry.assets];
    assert.equal(new Set(vals).size, 6, `Star ${star} must have 6 completely distinct life-arena readings`);
    assert.ok(!entry.migration.includes("健康面") && !entry.migration.includes("用眼過度"), `${star} migration arena must NOT bleed into health copy`);
  }
  const sixV2 = buildZiWeiSixDomainsV2(zw);
  assert.equal(sixV2.length, 6, "V2 must return 6 life arena dossiers");
  assert.equal(new Set(sixV2.map((d) => d.summary)).size, 6, "All 6 V2 summaries must be unique");
  assert.equal(new Set(sixV2.map((d) => d.strength)).size, 6, "All 6 V2 strengths must be topic-specific & unique");
  assert.equal(new Set(sixV2.map((d) => d.watchout)).size, 6, "All 6 V2 watchouts must be topic-specific & unique");
  assert.equal(new Set(sixV2.map((d) => d.action)).size, 6, "All 6 V2 actions must be topic-specific & unique");
  const migrationCard = sixV2.find((d) => d.id === "migration");
  assert.ok(migrationCard && !migrationCard.summary.includes("健康面"), "Migration card must strictly cover external/travel/nobleman arena");

  // CRITICAL: Verify Complete 14 × 12 = 168 Pure Star-in-Palace Matrix & Zero Off-Topic Bleed across ALL 12 Palaces!
  const {
    ZIWEI_STAR_OTHER_SIX_DB,
    getPureStarInPalaceReading,
    getPalacePureStrengthWatchout,
  } = await import("@/lib/data/ziweiTwelvePalacesDB");
  const ALL_12_PALACES = ["命宮", "兄弟宮", "夫妻宮", "子女宮", "財帛宮", "疾厄宮", "遷移宮", "僕役宮", "官祿宮", "田宅宮", "福德宮", "父母宮"];
  assert.equal(Object.keys(ZIWEI_STAR_OTHER_SIX_DB).length, 14, "Must cover all 14 major stars in ZIWEI_STAR_OTHER_SIX_DB");
  for (const star of Object.keys(ZIWEI_STAR_SIX_ARENAS_DB)) {
    const readings12 = ALL_12_PALACES.map((pal) => getPureStarInPalaceReading(star, pal));
    assert.ok(readings12.every((r) => typeof r === "string" && r.length >= 20), `All 12 palace readings for ${star} must be rich & non-empty`);
    assert.equal(new Set(readings12).size, 12, `All 12 palace readings for ${star} must be completely distinct (168/168 unique matrix)`);
    const healthTxt = getPureStarInPalaceReading(star, "疾厄宮") || "";
    const brotherTxt = getPureStarInPalaceReading(star, "兄弟宮") || "";
    const friendsTxt = getPureStarInPalaceReading(star, "僕役宮") || "";
    const parentsTxt = getPureStarInPalaceReading(star, "父母宮") || "";
    assert.ok(!healthTxt.includes("人脈圈層") && !healthTxt.includes("伴侶"), `${star} 疾厄宮 must stay strictly on health/stress`);
    assert.ok(!brotherTxt.includes("甜言蜜語") && !brotherTxt.includes("表達愛意"), `${star} 兄弟宮 must NOT bleed into love copy`);
    assert.ok(!friendsTxt.includes("伴侶") && !friendsTxt.includes("吵架"), `${star} 僕役宮 must NOT bleed into love copy`);
    assert.ok(!parentsTxt.includes("創業破局") && !parentsTxt.includes("業務攻堅"), `${star} 父母宮 must NOT bleed into career entrepreneurship copy`);
  }
  const all12SW = zw.palaces.map((_, i) => getPalacePureStrengthWatchout(zw, i));
  assert.equal(new Set(all12SW.map((x) => x.strength)).size, 12, "All 12 palaces must have unique topic-pure strengths");
  assert.equal(new Set(all12SW.map((x) => x.watchout)).size, 12, "All 12 palaces must have unique topic-pure watchouts");
});

await test("16. Cross-Chart Anti-Boilerplate Audit: Astro 48 Lots, Personal 6 Topics, Cross-Verification & Master Overview", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const { buildAstroDeepAnalysis } = await import("@/lib/engines/astroDeepAnalysisEngine");

  const chartA = runUnifiedAnalysis({
    ...sampleInput,
    name: "林承翰",
    date: "1992-08-18",
    time: "09:32",
    gender: "male",
  });
  const chartB = runUnifiedAnalysis({
    ...sampleInput,
    name: "周書妍",
    date: "1988-03-04",
    time: "21:40",
    gender: "female",
  });

  // 1. Astro 4 Arabic Lots & Chart Ruler must differ across different birth charts (zero generic Lot copy!)
  const astroA = buildAstroDeepAnalysis(chartA.natalChart, 34);
  const astroB = buildAstroDeepAnalysis(chartB.natalChart, 38);
  assert.notEqual(astroA.chartRuler.summary, astroB.chartRuler.summary, "Chart Ruler summary must be house-specific");
  const distinctLotDiffs = astroA.lots.filter((l, i) => l.meaning !== astroB.lots[i].meaning).length;
  assert.ok(distinctLotDiffs >= 3, "At least 3/4 Arabic Lots must have distinct house/sign interpretations across different charts");

  // 2. Personal Profile 6 topics must NOT reuse static hardcoded pros/cons!
  for (let i = 0; i < 6; i++) {
    assert.notEqual(
      chartA.personalProfile.topics[i].pros,
      chartB.personalProfile.topics[i].pros,
      `Personal topic ${chartA.personalProfile.topics[i].key} pros must be chart-specific, not static boilerplate`
    );
    assert.notEqual(
      chartA.personalProfile.topics[i].cons,
      chartB.personalProfile.topics[i].cons,
      `Personal topic ${chartA.personalProfile.topics[i].key} cons must be chart-specific, not static boilerplate`
    );
  }

  // 3. Cross-Verification counterEvidence must cite real lowest-scoring system votes (zero static boilerplate!)
  for (const dim of chartA.crossVerification.dimensions) {
    assert.ok(dim.counterEvidence.includes("實盤反證"), `Cross dim ${dim.dimension} must cite live counter-evidence`);
  }
  const distinctCounter = chartA.crossVerification.dimensions.filter(
    (d, i) => d.counterEvidence !== chartB.crossVerification.dimensions[i].counterEvidence
  ).length;
  assert.ok(distinctCounter >= 5, "At least 5/6 Cross-Verification counterEvidence strings must differ across charts");

  // 4. Master Overview Chapters 3 & 4 brightSide/hardTruth must be chart-specific
  assert.notEqual(
    chartA.masterSynthesis.chapters[2].hardTruth,
    chartB.masterSynthesis.chapters[2].hardTruth,
    "Overview Chapter 3 hardTruth must be chart-specific"
  );
  assert.notEqual(
    chartA.masterSynthesis.chapters[3].hardTruth,
    chartB.masterSynthesis.chapters[3].hardTruth,
    "Overview Chapter 4 hardTruth must be chart-specific"
  );
});

await test("17. GitHub-Integrated Deep DBs: Vedic Panchangam/D9/Sade Sati, BaZi 12 Life Stages & AI-Ready Prompt", async () => {
  const { VEDIC_TITHI_30_DB, VEDIC_YOGA_27_DB, VEDIC_NAVAMSHA_12_DB } = await import("@/lib/data/vedicPanchangDB");
  const { TWELVE_LIFE_STAGES_DB, lookupLifeStageCanon } = await import("@/lib/data/baziTwelveStagesDB");
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const { buildAiReadyPrompt } = await import("@/lib/reportExporter");

  assert.equal(VEDIC_TITHI_30_DB.length, 30, "Must have all 30 Vedic Tithis");
  assert.equal(VEDIC_YOGA_27_DB.length, 27, "Must have all 27 Vedic Nitya Yogas");
  assert.equal(VEDIC_NAVAMSHA_12_DB.length, 12, "Must have all 12 D9 Navamsha signs");
  assert.equal(TWELVE_LIFE_STAGES_DB.length, 12, "Must have all 12 BaZi Life Stages");
  assert.ok(lookupLifeStageCanon("臨官")?.dayBranchInsight.length > 10, "lookupLifeStageCanon must resolve 臨官");

  const res = runUnifiedAnalysis(sampleInput);
  assert.ok(res.vedicNakshatra?.panchang?.tithiIndex >= 1 && res.vedicNakshatra.panchang.tithiIndex <= 30, "Must compute valid Tithi 1..30");
  assert.ok(res.vedicNakshatra?.panchang?.yogaIndex >= 1 && res.vedicNakshatra.panchang.yogaIndex <= 27, "Must compute valid Yoga 1..27");
  assert.ok(Boolean(res.vedicNakshatra?.navamshaMoon?.signZh), "Must compute D9 Navamsha Moon sign");
  assert.ok(["rising", "peak", "setting", "clear"].includes(res.vedicNakshatra?.sadeSati?.phase || ""), "Must compute Sade Sati phase");

  const aiPrompt = buildAiReadyPrompt(res, "測試命造");
  assert.ok(aiPrompt.includes("切勿自行重新推算"), "AI prompt must include anti-hallucination header");
  assert.ok(aiPrompt.includes(res.bazi.pillars[2].ganZhi), "AI prompt must include exact Day Pillar");
  assert.ok(aiPrompt.includes(res.vedicNakshatra.navamshaMoon.signZh), "AI prompt must include D9 Navamsha Moon");
});

await test("18. Live Mercury Retrograde & 8-Planet Retrograde Radar (NASA Ephemeris)", async () => {
  const { calculateNatalChart, calculateLiveRetrogradeRadar } = await import("@/lib/engines/natalChartEngine");
  const chart = calculateNatalChart(sampleInput);
  const liveRadar = chart.liveTransits?.retrogradeRadar;
  assert.ok(Boolean(liveRadar), "NatalChart liveTransits must include retrogradeRadar");
  assert.equal(liveRadar.planets.length, 8, "Retrograde radar must track all 8 planets (Mercury..Pluto)");
  assert.ok(
    ["retrograde", "pre_shadow", "post_shadow", "direct"].includes(liveRadar.mercury.phase),
    "Mercury phase must be valid"
  );
  assert.ok(
    liveRadar.mercury.personalImpact.natalHouse >= 1 && liveRadar.mercury.personalImpact.natalHouse <= 12,
    "Mercury personal impact must map to a valid 1..12 natal house"
  );
  assert.equal(liveRadar.mercury.personalImpact.survivalTips.length, 3, "Must provide 3 house-specific survival tips");

  // Deterministic check on a verified Mercury retrograde date (2025-03-20)
  const retroCheck = calculateLiveRetrogradeRadar(chart.planets, 0, new Date("2025-03-20T12:00:00Z"));
  assert.equal(retroCheck.mercury.phase, "retrograde", "2025-03-20 must be detected as Mercury retrograde");
  assert.ok(Boolean(retroCheck.mercury.currentWindow?.endDate), "Retrograde window must include endDate");
});

await test("19. Ten-System Cross-Verification v2.0: 6D East-West Dim Sync, Dispersion, Plain Advice, Consensus Alignment & Directives", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const res = runUnifiedAnalysis(sampleInput);
  const cv = res.crossVerification;

  assert.equal(cv.algorithmVersion, "v2.0-dim-aligned", "Cross-Verification must report algorithmVersion v2.0-dim-aligned");
  assert.ok(
    typeof cv.eastWestDimSyncScore === "number" && cv.eastWestDimSyncScore >= 38 && cv.eastWestDimSyncScore <= 99,
    "eastWestDimSyncScore must be computed in [38, 99]"
  );

  for (const dim of cv.dimensions) {
    assert.ok(typeof dim.dispersion === "number" && dim.dispersion >= 0, `Dimension ${dim.dimension} must compute non-negative dispersion`);
    assert.ok(Boolean(dim.plainActionAdvice && dim.plainActionAdvice.length >= 16), `Dimension ${dim.dimension} must include concrete plainActionAdvice`);
    assert.ok(Boolean(dim.strongestVoice), `Dimension ${dim.dimension} must identify strongestVoice`);
    assert.ok(Boolean(dim.sharpestDissent), `Dimension ${dim.dimension} must identify sharpestDissent`);
  }

  assert.equal(cv.systemSummaries?.length, 10, "Must provide 10 system summaries");
  for (const sys of cv.systemSummaries || []) {
    assert.ok(
      typeof sys.consensusAlignment === "number" && sys.consensusAlignment >= 40 && sys.consensusAlignment <= 100,
      `System ${sys.name} must compute consensusAlignment in [40, 100]`
    );
  }

  assert.equal(cv.smartArbitration?.actionDirectives?.length, 3, "smartArbitration must provide exactly 3 concrete actionDirectives");
  assert.ok(Boolean(cv.smartArbitration?.divergenceSummary && cv.smartArbitration.divergenceSummary.length >= 12), "smartArbitration must include divergenceSummary");
});

await test("20. GitHub Ten-System Deep Upgrades: HD 4-Arrow Variables, Numerology 4 Pinnacles/Karmic Debt, Profection Lord & Vedic Antardasha", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const { calculateNumerology } = await import("@/lib/engines/fengShuiAndCyclesEngine");

  const res = runUnifiedAnalysis(sampleInput);

  // 1. Human Design 4-Arrow Variables (PHS Digestion, Environment, Perspective, Motivation)
  const vars = res.humanDesign.variables;
  assert.ok(Boolean(vars && /^P[LR]{2} D[LR]{2}$/.test(vars.code)), `HD Variables code must match P[LR][LR] D[LR][LR], got ${vars?.code}`);
  assert.ok(vars.digestion.color >= 1 && vars.digestion.color <= 6, "Digestion color must be 1..6");
  assert.ok(vars.environment.tone >= 1 && vars.environment.tone <= 6, "Environment tone must be 1..6");
  assert.ok(vars.perspective.plainGuide.length >= 10 && vars.motivation.plainGuide.length >= 10, "Perspective & Motivation must include plain guides");

  // 2. Numerology Four Pinnacles, Four Challenges & Karmic Debt
  assert.equal(res.numerology?.pinnacles?.length, 4, "Numerology must compute 4 Pinnacles");
  assert.equal(res.numerology?.challenges?.length, 4, "Numerology must compute 4 Challenges");
  assert.equal(res.numerology?.pinnacles?.filter((p) => p.isCurrent).length, 1, "Exactly 1 Pinnacle must be marked isCurrent");
  assert.ok((res.numerology?.personalMonthNumber ?? 0) >= 1 && (res.numerology?.personalMonthNumber ?? 0) <= 9, "Personal month must be 1..9");

  const kdCheck = calculateNumerology("1992-08-19", 2026);
  assert.ok(kdCheck.karmicDebtNumbers?.some((k) => k.number === 19), "Birth day 19 must trigger Karmic Debt 19/1");

  // 3. Hellenistic Annual Profection with Natal Lord of the Year tracking
  assert.ok(Boolean(res.annualProfection?.lordNatalHouse && res.annualProfection.lordNatalHouse >= 1 && res.annualProfection.lordNatalHouse <= 12), "Profection must resolve natal house of Lord of the Year");
  assert.ok(Boolean(res.annualProfection?.lordActivationAdvice?.includes("本命盤落於第")), "Profection must provide chart-specific Lord activation advice");

  // 4. Vedic Vimshottari Mahadasha x Antardasha (Bhukti)
  const vim = res.vedicNakshatra?.vimshottari;
  assert.ok(Boolean(vim?.mahadashaRuler && vim?.antardashaRuler), "Vedic Nakshatra must compute both Mahadasha and Antardasha rulers");
  assert.ok(Boolean(vim?.combinedAdvice?.includes("大運 ×")), "Vimshottari must synthesize combined Mahadasha x Antardasha advice");
});

await test("21. User-Oriented Ten-System Life Synthesis & Vernacular Text Diversity Across Distinct Charts", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const chartA = runUnifiedAnalysis(sampleInput);
  const chartB = runUnifiedAnalysis({
    ...sampleInput,
    name: "林雅婷",
    date: "1996-11-05",
    time: "21:15",
    gender: "female",
  });

  const synA = chartA.crossVerification.userLifeSynthesis;
  const synB = chartB.crossVerification.userLifeSynthesis;
  assert.ok(Boolean(synA && synB), "Both charts must generate userLifeSynthesis");
  assert.ok(synA.coreEdge.length >= 40 && synA.wealthAndCareerPlaybook.length >= 40, "Synthesis sections must have rich plain-language prose");
  assert.equal(synA.quickCheckpoints.length, 4, "Must provide 4 actionable quickCheckpoints");
  assert.notEqual(synA.coreEdge, synB.coreEdge, "coreEdge must differ across distinct charts (zero boilerplate)");
  assert.notEqual(synA.annualRhythmAndWellness, synB.annualRhythmAndWellness, "annualRhythmAndWellness must differ across distinct charts");
  assert.notEqual(
    chartA.crossVerification.executiveSummary,
    chartB.crossVerification.executiveSummary,
    "Cross-verification executiveSummary must vary across distinct charts"
  );
});

await test("22. GitHub 2026 Expansion: Qizheng Siyu, Astrocartography ACG, Historical DST/Boundary Guard, Yangzhai Gua & 3-System Compatibility", async () => {
  const { computeTrueSolarTime } = await import("@/lib/engines/trueSolarTime");
  const { runUnifiedAnalysis, calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
  const { evaluateYangzhaiGua } = await import("@/lib/engines/yangzhaiGuaEngine");

  // 1. Historical Taiwan DST (1979-08-15 in Taipei -> -60 min) + Shichen boundary guard
  const dstTest = computeTrueSolarTime("1979-08-15", "14:00", 121.56, 8);
  assert.equal(dstTest.dstApplied?.active, true, "Taiwan 1979 summer must trigger historical DST -60 min");
  assert.equal(dstTest.dstApplied?.offsetMin, -60, "Historical DST offset must be -60 min");

  const boundaryTest = computeTrueSolarTime("1992-08-15", "22:55", 120.0, 8);
  assert.equal(typeof boundaryTest.boundaryGuard?.minutesToEdge, "number", "Boundary guard must compute minutesToEdge");

  // 2. Qizheng Siyu (11 bodies: 7 luminaries + 4 shadow points) & Astrocartography ACG
  const res = runUnifiedAnalysis(sampleInput);
  assert.equal(res.natalChart.qizhengSiyu?.bodies.length, 11, "Qizheng Siyu must compute 7 luminaries + 4 shadow points");
  assert.ok(Boolean(res.natalChart.qizhengSiyu?.mingDuMansion), "Qizheng Siyu must compute MingDu 28-mansion");
  assert.equal(res.natalChart.astrocartography?.lines.length, 6, "Astrocartography must compute 6 planetary MC/IC lines");

  // 3. Yijing Yangzhai 64-Gua Role x Direction
  const yzExact = evaluateYangzhaiGua("qian", "qian");
  assert.equal(yzExact.hexagramName, "乾為天", "Father in NW must yield 乾為天");
  assert.equal(yzExact.status, "名位得正", "Matched role & direction must be 名位得正");

  // 4. 3-System Compatibility (BaZi + ZiWei Mutual SiHua + Western Synastry)
  const compat = calculateCompatibility(sampleInput, {
    ...sampleInput,
    name: "林雅婷",
    date: "1996-11-05",
    time: "21:15",
    gender: "female",
  });
  assert.ok((compat.ziweiMutualSiHua?.aToB.length ?? 0) >= 1, "Compatibility must compute ZiWei mutual SiHua A->B");
  assert.ok(Boolean(compat.westernSynastry?.summary), "Compatibility must compute Western Synastry summary");
  assert.ok(Boolean(compat.overallAdvice), "Compatibility must provide 3-system overallAdvice");
});

await test("23. Tone & Anti-Determinism / Zero Dev-Leak Regression Audit", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const res = runUnifiedAnalysis(sampleInput);
  const proseCorpus = [
    res.masterSynthesis.archetypeTitle,
    res.masterSynthesis.honestVerdict?.decisiveConclusion || "",
    res.crossVerification.executiveSummary,
    res.crossVerification.userLifeSynthesis?.coreEdge || "",
    res.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook || "",
    res.crossVerification.userLifeSynthesis?.loveAndSocialGuide || "",
    res.natalChart.qizhengSiyu?.plainSummary || "",
    res.natalChart.astrocartography?.headline || "",
  ].join("\n");

  const forbiddenFatalism = ["必然破產", "注定離婚", "必死無疑", "命中注定失敗", "undefined", "NaN", "[object Object]"];
  for (const bad of forbiddenFatalism) {
    assert.equal(proseCorpus.includes(bad), false, `Output prose must not contain forbidden token: ${bad}`);
  }
});

await test("24. Compatibility Anti-Boilerplate Diversity & 15-Pair / 48-Palace / 10-Synastry DB Coverage", async () => {
  const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
  const {
    ELEMENT_PAIR_ARCHETYPES_DB,
    ZIWEI_FLYING_PALACE_DB,
    SYNASTRY_PAIR_DB,
  } = await import("@/lib/data/compatibilityNarrativeDB");

  assert.equal(Object.keys(ELEMENT_PAIR_ARCHETYPES_DB).length, 15, "Must cover all 15 unordered Five-Element pairs");
  const totalZiWeiEntries = Object.values(ZIWEI_FLYING_PALACE_DB).reduce(
    (sum, m) => sum + Object.keys(m).length,
    0
  );
  assert.equal(totalZiWeiEntries, 48, "Must cover all 4 SiHua x 12 palaces = 48 unique ZiWei flying readings");
  assert.equal(Object.keys(SYNASTRY_PAIR_DB).length, 28, "Must cover all 28 7-planet (Sun/Moon/Mercury/Venus/Mars/Jupiter/Saturn) Synastry pairs");

  const c1 = calculateCompatibility(sampleInput, {
    ...sampleInput,
    name: "對象一",
    date: "1994-05-18",
    time: "10:30",
    gender: "female",
  });
  const c2 = calculateCompatibility(sampleInput, {
    ...sampleInput,
    name: "對象二",
    date: "1989-12-03",
    time: "22:15",
    gender: "female",
  });

  assert.equal(c1.fiveDimensions?.length, 5, "Compatibility must compute 5 relationship dimensions");
  assert.equal(c1.deepPlaybook?.actionRules.length, 3, "Compatibility must generate 3 concrete action rules");
  assert.ok(Boolean(c1.archetype?.title && c1.archetype?.chemistryStory), "Compatibility must include archetype story");
  assert.ok((c1.ziweiMutualSiHua?.aToBEntries?.length ?? 0) >= 1, "Compatibility must emit structured ZiWei flying entries");
  assert.notEqual(
    c1.overallAdvice,
    c2.overallAdvice,
    "Different partner charts must produce distinct non-boilerplate overallAdvice"
  );
  assert.notEqual(
    c1.archetype?.title + "|" + (c1.ziweiMutualSiHua?.aToB[0] || ""),
    c2.archetype?.title + "|" + (c2.ziweiMutualSiHua?.aToB[0] || ""),
    "Different partner charts must not emit identical archetype + ZiWei flying prose"
  );
});

await test("25. Brand Identity, Human Manual Positioning & Zero Stale Commercial Copy Audit", async () => {
  const { BRAND_IDENTITY } = await import("@/lib/brand");
  const { PRICING_PLANS } = await import("@/lib/entitlements");
  const { KB_MANIFEST } = await import("@/lib/data/kbManifest.generated");

  assert.equal(BRAND_IDENTITY.pillars.length, 4, "Brand identity must define all 4 foundational pillars");
  assert.ok(BRAND_IDENTITY.manifestoLead.includes("人類出廠使用說明書"), "Brand manifesto must anchor Human Operating Manual concept");
  assert.ok(BRAND_IDENTITY.manifestoBody.includes("共通之處") && BRAND_IDENTITY.manifestoBody.includes("矛盾"), "Manifesto must articulate East-West convergence and contradiction");
  assert.equal(PRICING_PLANS.length, 3, "Commercial architecture must define 3 tiers (Free/Pro/Master)");
  const pricingCorpus = JSON.stringify(PRICING_PLANS);
  assert.equal(pricingCorpus.includes("29 座"), false, "Pricing plans must not contain stale 29-DB copy");
  assert.equal(pricingCorpus.includes("七脈"), false, "Pricing plans must not contain stale 7-system copy");
  assert.ok(KB_MANIFEST.dbFileCount >= 40, "KB manifest must track 40+ classical DB modules");

  // Commercial Formalization Guard: zero open-source repo names / GitHub links leaked into user-facing UI
  const ossLeakRe = /github\.com|GitHub|開源驗證|開源專案|開源演算法|open_777|liber777json|avi-perl|dajiaohuang|fbosch|astronomy-engine|紫微·iztro/;
  for (const uiFile of [
    "src/app/opengraph-image.tsx",
    "src/components/common/GlossaryModal.tsx",
    "src/components/panels/CrossVerificationPanel.tsx",
    "src/components/panels/KabbalahTreeVisualizer.tsx",
    "src/components/panels/NatalChartPanel.tsx",
    "src/components/panels/RunesPanel.tsx",
    "src/components/panels/tarot/TarotLineageDialog.tsx",
    "src/lib/conventions.ts",
  ]) {
    const raw = fs.readFileSync(uiFile, "utf-8").replace(/\/\*[\s\S]*?\*\//g, "");
    const nonComment = raw.split("\n").filter((l) => !l.trim().startsWith("//") && !l.trim().startsWith("import ")).join("\n");
    assert.equal(ossLeakRe.test(nonComment), false, `${uiFile} must not expose open-source repo names or GitHub references in user-facing copy`);
  }
});

await test("26. GitHub 2026 Architecture Upgrade: BaZi 4-Factor SiHe Audit, MCP 2026 Executor & Transparent Conventions", async () => {
  const { calculateBazi } = await import("@/lib/engines/baziEngine");
  const { MCP_TOOLS_MANIFEST, executeMcpTool } = await import("@/lib/mcp/manifest");
  const { CALCULATION_CONVENTIONS } = await import("@/lib/conventions");

  const bz = calculateBazi(sampleInput);
  assert.ok(Boolean(bz.siheAudit), "BaZi engine must compute BAZI_SIHE 4-factor audit");
  assert.equal(bz.siheAudit.fourFactors.length, 4, "BAZI_SIHE must evaluate all 4 classical factors");
  assert.equal(bz.siheAudit.finalYongShen.length, 2, "BAZI_SIHE must output 2 ranked YongShen elements");
  assert.ok(
    bz.siheAudit.constructiveReframing.actionableShift.length > 10,
    "BAZI_SIHE must provide constructive reframing guidance"
  );

  // Verify MCP 2026 unified manifest & live deterministic tool execution
  assert.equal(MCP_TOOLS_MANIFEST.length, 6, "MCP manifest must expose all 6 canonical tools");
  const convRes = executeMcpTool("mingli_conventions", {});
  assert.equal(convRes.conventions.length, CALCULATION_CONVENTIONS.length);
  const siheRes = executeMcpTool("mingli_bazi_sihe", {
    date: "1992-08-18",
    time: "09:30",
    gender: "male",
  });
  assert.ok(Boolean(siheRes.siheAudit && siheRes.pillars.length === 4), "MCP mingli_bazi_sihe must return 4 pillars + siheAudit");
  const kbRes = executeMcpTool("mingli_kb_search", { query: "紫微", limit: 5 });
  assert.ok(kbRes.totalDbModules >= 44, "MCP KB search must report 44+ DB modules");
});

await test("27. Commercial Dossier Exporter (Human Manual + SiHe) & Zero Stale Manifest/Onboarding Copy", async () => {
  const fs = await import("node:fs");
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const { buildMarkdownDossier } = await import("@/lib/reportExporter");

  const full = runUnifiedAnalysis(sampleInput);
  const md = buildMarkdownDossier(full, {
    userName: "測試緣主",
    studioSignature: "天機玄樞商業測試",
    practitionerNote: "專業覆盤測試備註",
  });
  assert.ok(md.includes("人類原廠使用說明書"), "Exported Markdown dossier must carry Human Operating Manual branding");
  assert.ok(md.includes("四參合定用複核"), "Exported Markdown dossier must include Bazi 4-factor SiHe verification");
  assert.ok(md.includes("正向轉化"), "Exported Markdown dossier must include constructive reframing");

  const manifestRaw = fs.readFileSync("public/manifest.webmanifest", "utf-8");
  assert.equal(manifestRaw.includes("43 座"), false, "PWA manifest must not contain stale 43-DB copy");
  assert.ok(manifestRaw.includes("人類原廠使用說明書"), "PWA manifest must carry Human Operating Manual title");

  const onboardingRaw = fs.readFileSync("src/components/common/OnboardingGuide.tsx", "utf-8");
  assert.equal(onboardingRaw.includes("29 座"), false, "OnboardingGuide must not contain stale 29-DB copy");
});

await test("28. Four-Layer Information Architecture & Navigation Hierarchy Integrity Audit", async () => {
  const fs = await import("node:fs");
  const navSrc = fs.readFileSync("src/components/layout/MobileBottomNav.tsx", "utf-8");
  const expectedLayers = ["原廠總覽・十脈論證", "東方五脈・原典精算", "西方五脈・星曆覺察", "即時占決・東西卜筮", "行運合盤・奇門風水", "命理小工具・開運造物"];
  for (const layer of expectedLayers) {
    assert.ok(navSrc.includes(layer), `Navigation hierarchy must include layer: ${layer}`);
  }
  const expectedKeys = [
    "overview", "cross", "personal",
    "bazi", "ziwei", "iching",
    "natal", "humandesign", "kabbalah",
    "tarot", "runes", "liuyao", "kline", "timing", "compat", "tools", "crystal", "bindrune", "naming",
  ];
  for (const k of expectedKeys) {
    assert.ok(navSrc.includes(`key: "${k}"`), `Navigation hierarchy must include module key: ${k}`);
  }
  // Regression guard: ensure all 5 mobile bottom dock slots have strictly disjoint matchKeys (zero dual-highlight!)
  const matchBlocks = [...navSrc.matchAll(/matchKeys:\s*\[([^\]]+)\]/g)].map((m) =>
    [...m[1].matchAll(/"([a-z]+)"/g)].map((x) => x[1])
  );
  const drawerMatch = navSrc.match(/const DRAWER_MATCH_KEYS:\s*TabKey\[\]\s*=\s*\[([^\]]+)\]/);
  assert.ok(drawerMatch, "DRAWER_MATCH_KEYS must be defined in MobileBottomNav.tsx");
  const drawerKeys = [...drawerMatch[1].matchAll(/"([a-z]+)"/g)].map((x) => x[1]);
  const allDockKeys = [...matchBlocks.flat(), ...drawerKeys];
  assert.equal(
    new Set(allDockKeys).size,
    allDockKeys.length,
    `Mobile dock matchKeys must be strictly disjoint (no dual-highlight), found duplicates in: ${allDockKeys.join(",")}`
  );
  assert.equal(
    allDockKeys.length,
    expectedKeys.length,
    "Mobile dock slots must partition all 19 canonical pages with zero gaps"
  );
});


await test("29. Compatibility 3-Lens Differentiation (All vs Romance vs Business), 10-Stem & East-West Dialectics", async () => {
  const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
  const {
    DAY_MASTER_RELATION_TRAITS_DB,
    lookupDayBranchInteraction,
  } = await import("@/lib/data/compatibilityNarrativeDB");

  assert.equal(Object.keys(DAY_MASTER_RELATION_TRAITS_DB).length, 10, "Must cover all 10 Heavenly Stems");
  assert.equal(lookupDayBranchInteraction("子", "丑").type, "六合", "子丑 must resolve to 六合");
  assert.equal(lookupDayBranchInteraction("子", "午").type, "六沖", "子午 must resolve to 六沖");
  assert.equal(lookupDayBranchInteraction("申", "子").type, "三合", "申子 must resolve to 三合");

  const res = calculateCompatibility(sampleInput, {
    ...sampleInput,
    name: "合夥與伴侶測試對象",
    date: "1994-05-18",
    time: "10:30",
    gender: "female",
  });

  assert.ok(Boolean(res.lensProfiles?.all && res.lensProfiles?.romance && res.lensProfiles?.business), "Must emit all 3 lens profiles");
  const { all, romance, business } = res.lensProfiles;

  assert.notEqual(romance.headline, business.headline, "Romance and Business lenses must have distinct headlines");
  assert.notEqual(romance.narrative, business.narrative, "Romance and Business lenses must have distinct narratives");
  assert.notEqual(romance.roleSplit.aRole, business.roleSplit.aRole, "Romance and Business lenses must have distinct role splits");
  assert.notEqual(romance.cards[0].title, business.cards[0].title, "Romance and Business lenses must render distinct playbook cards");
  assert.notEqual(romance.actionRules.join("|"), business.actionRules.join("|"), "Romance and Business lenses must generate distinct action rules");
  assert.notEqual(romance.summaryVerdict, business.summaryVerdict, "Romance and Business lenses must emit distinct summary verdicts");
  assert.notEqual(all.priorityDimensionIds.join(","), business.priorityDimensionIds.join(","), "Business lens must reprioritize career & wealth dimensions");

  assert.ok(Boolean(res.eastWestSynthesis?.convergence && res.eastWestSynthesis?.contradictionGrowth), "Must emit East-West convergence and contradiction growth synthesis");
});


await test("30. Production Readiness Audit: Error/404 Boundaries, /api/health, Valid Sitemap Deep-Links & Zero Stale PWA Copy", async () => {
  const fs = await import("node:fs");
  const { MCP_TOOLS_MANIFEST } = await import("@/lib/mcp/manifest");

  for (const requiredFile of [
    "src/app/error.tsx",
    "src/app/not-found.tsx",
    "src/app/api/health/route.ts",
  ]) {
    assert.ok(fs.existsSync(requiredFile), `Production file must exist: ${requiredFile}`);
  }

  const { STUDIO_ROUTES } = await import("../src/lib/seoRoutes.ts");
  const sitemapSrc = fs.readFileSync("src/app/sitemap.ts", "utf-8");
  assert.equal(sitemapSrc.includes("?tab="), false, "sitemap.ts must use clean canonical path URLs instead of ?tab= queries");
  assert.ok(STUDIO_ROUTES.some((r) => r.path === "/humandesign"), "STUDIO_ROUTES must expose canonical /humandesign");

  const pwaSrc = fs.readFileSync("src/components/layout/PwaInstallBanner.tsx", "utf-8");
  assert.equal(pwaSrc.includes("43 座"), false, "PwaInstallBanner.tsx must not contain stale 43-DB copy");

  const compatTool = MCP_TOOLS_MANIFEST.find((t) => t.name === "mingli_compatibility");
  assert.ok(Boolean(compatTool?.description.includes("28-Pair")), "MCP compatibility tool description must reflect 7-planet 28-pair upgrade");
});


await test("31. Compatibility Score Calibration Audit: Honest Low-Score Spread (<58) vs High-Score Spread (>=75)", async () => {
  const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
  const base = {
    name: "校準甲",
    date: "1990-06-15",
    time: "12:00",
    gender: "male",
    longitude: 121.56,
    latitude: 25.03,
    timezoneOffset: 8,
  };
  const lowSample = calculateCompatibility(base, {
    ...base,
    name: "張力校準乙",
    date: "1986-03-14",
    time: "11:30",
    gender: "female",
  });
  const highSample = calculateCompatibility(base, {
    ...base,
    name: "契合校準乙",
    date: "2002-09-25",
    time: "20:30",
    gender: "female",
  });

  assert.ok(lowSample.score < 58, `Clashing/JiShen pair must score <58 (got ${lowSample.score})`);
  assert.equal(lowSample.grade, "需多體諒", "Score <58 must classify as 需多體諒");
  assert.ok(highSample.score >= 75, `Harmonious complementary pair must score >=75 (got ${highSample.score})`);
  assert.ok(highSample.score - lowSample.score >= 35, "Score spread between low and high pairs must be >=35 points");
});

await test("32. KB Catalog Hygiene & Client Bundle Decoupling (GlossaryModal -> /api/kb)", async () => {
  const fs = await import("node:fs");
  const { KB_MANIFEST } = await import("@/lib/data/kbManifest.generated");
  const { VERIFIED_GITHUB_REPOS, DISCOVERED_GITHUB_REPOS } = await import(
    "@/lib/data/githubResearchCatalog.generated"
  );

  assert.ok(KB_MANIFEST.dbFileCount >= 44, "KB_MANIFEST must reflect >=44 audited classical DB modules");
  assert.ok(VERIFIED_GITHUB_REPOS.length >= 80, `Expected >=80 live curated GitHub repos, got ${VERIFIED_GITHUB_REPOS.length}`);
  assert.equal(KB_MANIFEST.curatedLiveRepoCount, VERIFIED_GITHUB_REPOS.length, "KB_MANIFEST curatedLiveRepoCount must match VERIFIED_GITHUB_REPOS.length");

  const noiseRe = /(dictatorship|censorship|firewall|\bgfw\b)/i;
  for (const d of DISCOVERED_GITHUB_REPOS) {
    assert.equal(
      noiseRe.test(`${d.repo} ${d.description}`),
      false,
      `DISCOVERED_GITHUB_REPOS must not contain off-topic noise repo: ${d.repo}`
    );
  }

  const modalSrc = fs.readFileSync("src/components/common/GlossaryModal.tsx", "utf-8");
  assert.ok(modalSrc.includes("/api/kb?section="), "GlossaryModal must lazy-load encyclopedia sections via /api/kb");
  assert.ok(modalSrc.includes("/api/kb?q="), "GlossaryModal must run global search via /api/kb?q=");

  // Ensure zero runtime imports of heavy DB modules in GlossaryModal.tsx (import type only)
  const runtimeDataImports = modalSrc
    .split("\n")
    .filter((line) => /^\s*import\s+(?!type\b)/.test(line) && /@\/lib\/(data\/(?!kbManifest\.generated)|glossary)/.test(line));
  assert.equal(
    runtimeDataImports.length,
    0,
    `GlossaryModal.tsx must not statically import heavy DBs at runtime: ${runtimeDataImports.join("; ")}`
  );

  const kbRouteSrc = fs.readFileSync("src/app/api/kb/route.ts", "utf-8");
  assert.ok(kbRouteSrc.includes("VALID_SECTIONS") && kbRouteSrc.includes("VALID_CANON_BOOKS"), "/api/kb must validate section & book query params");
  assert.ok(kbRouteSrc.includes("status: 400"), "/api/kb must reject invalid parameters with HTTP 400");
});

await test("33. Birth Profile Studio 3-Tab UX, Safe 2-Step Deletion & Gallery Visual Primitives Audit", async () => {
  const fs = await import("node:fs");
  const formSrc = fs.readFileSync("src/components/common/BirthProfileForm.tsx", "utf-8");
  const cssSrc = fs.readFileSync("src/app/globals.css", "utf-8");
  const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");

  for (const token of [
    'role="tablist"',
    "生成 / 編輯",
    "收藏命造庫",
    "備份與金庫",
    "新增空白",
    "確認刪除",
    "sticky bottom-0",
    "HOT_CITY_NAMES",
  ]) {
    assert.ok(formSrc.includes(token), `BirthProfileForm.tsx must include UX primitive: ${token}`);
  }

  for (const cssToken of [
    ".mingli-field",
    ".segmented-track",
    ".studio-step-card",
    ".profile-vault-card",
    ".monogram-seal-male",
    ".monogram-seal-female",
    ".masthead-ornament",
  ]) {
    assert.ok(cssSrc.includes(cssToken), `globals.css must define visual token: ${cssToken}`);
  }

  assert.ok(pageSrc.includes("openBirthStudio"), "page.tsx must support direct tab opening for birth studio & saved collection");
  assert.ok(pageSrc.includes("handleUpdateProfile"), "page.tsx must support inline saved profile metadata updates");
});

await test("34. Site-Wide Beginner Onboarding, 11-Module Plain Guides & Instant Jargon Translation Audit", async () => {
  const fs = await import("node:fs");
  const {
    PLAIN_TERM_DICTIONARY,
    SECTION_PLAIN_GUIDES,
    extractMatchingPlainTerms,
  } = await import("@/lib/plainGuides");

  const expectedTabs = [
    "overview",
    "cross",
    "personal",
    "bazi",
    "ziwei",
    "natal",
    "humandesign",
    "kabbalah",
    "tarot",
    "runes",
    "liuyao",
    "kline",
    "compat",
    "tools",
  ];
  for (const key of expectedTabs) {
    const g = SECTION_PLAIN_GUIDES[key];
    assert.ok(Boolean(g), `SECTION_PLAIN_GUIDES must define plain-language guide for tab: ${key}`);
    assert.ok(g.oneLiner.length >= 16 && g.analogy.length >= 16, `Guide ${key} must include rich oneLiner and analogy`);
    assert.equal(g.readingSteps.length, 3, `Guide ${key} must provide 3 concrete beginner reading steps`);
    assert.ok(g.avoidPitfall.length >= 16, `Guide ${key} must include anti-fatalism avoidPitfall note`);
    for (const tk of g.keyTerms) {
      assert.ok(Boolean(PLAIN_TERM_DICTIONARY[tk]), `Guide ${key} references unknown PLAIN_TERM_DICTIONARY key: ${tk}`);
    }
  }

  for (const modernTerm of [
    "四參合定用",
    "人類原廠使用說明書",
    "水星逆行",
    "七政四餘",
    "地理占星ACG",
    "人類圖四箭頭",
    "紫微四化互飛",
    "西洋比較盤",
  ]) {
    assert.ok(Boolean(PLAIN_TERM_DICTIONARY[modernTerm]), `PLAIN_TERM_DICTIONARY must cover 2026 term: ${modernTerm}`);
  }

  const autoMatched = extractMatchingPlainTerms("先看喜用神與三方四正，再對照四參合定用與水星逆行");
  assert.ok(autoMatched.includes("喜用神") && autoMatched.includes("四參合定用"), "extractMatchingPlainTerms must auto-detect jargon terms");

  const onboardingSrc = fs.readFileSync("src/components/common/OnboardingGuide.tsx", "utf-8");
  assert.ok(onboardingSrc.includes("我現在想看什麼？") || onboardingSrc.includes("我想先看什麼？"), "OnboardingTourDialog must provide intent-based quick-start router");
  assert.ok(onboardingSrc.includes('variant="chip"'), "OnboardingTourDialog must include interactive TermExplain chip demos");
  assert.equal(onboardingSrc.includes("墨玉金箋"), false, "OnboardingGuide must use current theme name 玄玉夜覽");

  const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");
  assert.ok(pageSrc.includes("SECTION_PLAIN_GUIDES"), "page.tsx must wire contextual 11-module plain-language guides");
  assert.ok(pageSrc.includes("新手導覽・場景快導"), "page.tsx sidebar must provide permanent re-entry to beginner onboarding tour");
});

await test("35. GENSHU Flat Wabi-Sabi CIS, Taiji Polarity, Unified AppDialog & Pigment Purity Audit", async () => {
  const fs = await import("node:fs");

  for (const requiredArtFile of [
    "BRAND_CIS.md",
    "src/lib/palette.ts",
    "src/components/common/BrandEmblem.tsx",
    "src/components/common/TaijiThemeToggle.tsx",
    "src/components/common/EditorialPrimitives.tsx",
    "public/brand/sumi-ink-day.jpg",
    "public/brand/sumi-ink-night.jpg",
  ]) {
    assert.ok(fs.existsSync(requiredArtFile), `GENSHU CIS asset must exist: ${requiredArtFile}`);
  }

  // Ensure deprecated 3D red-gold assets remain purged
  for (const deprecatedAsset of [
    "public/brand/emblem-seal.png",
    "public/brand/hero-art-day.jpg",
    "public/brand/hero-art-night.jpg",
  ]) {
    assert.equal(fs.existsSync(deprecatedAsset), false, `Deprecated 3D artwork must stay removed: ${deprecatedAsset}`);
  }

  const emblemSrc = fs.readFileSync("src/components/common/BrandEmblem.tsx", "utf-8");
  assert.ok(
    emblemSrc.includes("<svg") &&
      emblemSrc.includes("/brand/sumi-ink-day.jpg") &&
      emblemSrc.includes("/brand/sumi-ink-night.jpg"),
    "BrandEmblem.tsx must render pure flat monochrome Enso-Taiji SVG & monochrome sumi-ink backdrops"
  );

  const brandSrc = fs.readFileSync("src/lib/brand.ts", "utf-8");
  assert.ok(brandSrc.includes('enName: "GENSHU"'), "brand.ts must define official English brand name GENSHU");
  const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");
  assert.ok(
    pageSrc.includes("GENSHU") && pageSrc.includes("TaijiThemeToggle"),
    "page.tsx must integrate GENSHU wordmark and TaijiThemeToggle"
  );

  // All 4 primary common modals must be unified onto AppDialog (zero hand-rolled createPortal drift)
  for (const modalFile of [
    "src/components/common/PricingModal.tsx",
    "src/components/common/CommercialInfoModal.tsx",
    "src/components/common/GlossaryModal.tsx",
  ]) {
    const src = fs.readFileSync(modalFile, "utf-8");
    assert.ok(src.includes("AppDialog"), `${modalFile} must use unified AppDialog primitive`);
    assert.equal(src.includes("createPortal"), false, `${modalFile} must not hand-roll createPortal overlays`);
  }

  // Verify Flat Song-Wabi-Sabi, Unified Brand Accent, 4-Tier Tag & 5-Tier Typography CSS tokens exist
  const cssSrc = fs.readFileSync("src/app/globals.css", "utf-8");
  for (const token of [
    "--accent-brand",
    "--wuxing-wood",
    "--wuxing-fire",
    "--wuxing-earth",
    "--wuxing-metal",
    "--wuxing-water",
    ".wuxing-wood",
    "--shadow-card: none",
    ".song-couplet-plate",
    ".vertical-seal-tag",
    ".tag-neutral",
    ".btn-secondary",
    ".type-display",
    ".type-heading",
    ".type-body",
    "mix-blend-mode: multiply",
    "mix-blend-mode: screen",
    ".gallery-stage-dark",
    ".archival-corner-frame",
    ".editorial-eyebrow",
  ]) {
    assert.ok(cssSrc.includes(token), `globals.css must define GENSHU Song-Wabi-Sabi token: ${token}`);
  }
  assert.ok(fs.existsSync("src/components/common/WuXingGlazePrimitives.tsx"), "WuXingGlazePrimitives.tsx must exist");
  const bindruneEngineSrc = fs.readFileSync("src/lib/engines/bindruneEngine.ts", "utf-8");
  assert.equal(
    bindruneEngineSrc.includes("#10b981") || bindruneEngineSrc.includes("#0ea5e9"),
    false,
    "bindruneEngine.ts WUXING_THEME_COLORS must use Song five-kiln ceramic tones instead of neon Tailwind hexes"
  );
  assert.equal(
    cssSrc.includes("hue-rotate(172deg)"),
    false,
    "globals.css must not tint pure-white sumi-ink backdrop with hue-rotate (causes grey-blue rectangle artifact)"
  );

  // Verify external brand touchpoints carry GENSHU (no stale MingLi Studio brand drift)
  for (const touchpoint of [
    "src/lib/engines/shareCardRenderer.ts",
    "src/components/common/DestinyShareCardModal.tsx",
    "src/lib/reportExporter.ts",
    "public/offline.html",
  ]) {
    const src = fs.readFileSync(touchpoint, "utf-8");
    assert.ok(src.includes("GENSHU"), `${touchpoint} must carry official GENSHU brand identity`);
    assert.equal(src.includes("MingLi Studio"), false, `${touchpoint} must not contain stale MingLi Studio label`);
  }

  // CIS v4.0 Cross-Touchpoint Token Synchronization Guard (zero surface hex drift)
  const paletteSrc = fs.readFileSync("src/lib/palette.ts", "utf-8");
  const layoutSrc = fs.readFileSync("src/app/layout.tsx", "utf-8");
  const manifestSrc = fs.readFileSync("public/manifest.webmanifest", "utf-8");
  const offlineSrc = fs.readFileSync("public/offline.html", "utf-8");
  const ogSrc = fs.readFileSync("src/app/opengraph-image.tsx", "utf-8");
  assert.ok(cssSrc.includes("--bg-page: #e3dcd0") && paletteSrc.includes('canvas: "#e3dcd0"'), "CIS v4.0 Yang canvas (#e3dcd0) must match between globals.css and palette.ts");
  assert.ok(cssSrc.includes("--bg-page: #11100e") && paletteSrc.includes('canvas: "#11100e"'), "CIS v4.0 Yin canvas (#11100e) must match between globals.css and palette.ts");
  assert.ok(layoutSrc.includes("#e3dcd0") && layoutSrc.includes("#11100e"), "layout.tsx viewport themeColor must match CIS v4.0 Yang/Yin canvas");
  assert.ok(manifestSrc.includes("#e3dcd0") && manifestSrc.includes("#3c6e67"), "manifest.webmanifest must match CIS v4.0 Yang canvas & Ru-Ware Celadon");
  assert.ok(offlineSrc.includes("#e3dcd0") && offlineSrc.includes("#11100e"), "offline.html must match CIS v4.0 Yang/Yin canvas");
  assert.ok(ogSrc.includes("GENSHU_PALETTE"), "opengraph-image.tsx must bind directly to GENSHU_PALETTE");

  // Verify BrandEmblem & CelestialArchivalBackdrop are anchored across Shell, Hero & 404
  for (const brandHost of [
    "src/components/StudioAppClient.tsx",
    "src/components/panels/MasterOverviewPanel.tsx",
    "src/app/not-found.tsx",
    "src/app/error.tsx",
  ]) {
    const src = fs.readFileSync(brandHost, "utf-8");
    assert.ok(src.includes("BrandEmblem"), `${brandHost} must render unified BrandEmblem`);
  }

  // Verify purged panels contain zero hardcoded Tailwind rainbow hue drift
  const driftRe = /\b(bg|text|border)-(emerald|amber|rose|violet|sky|slate)-[0-9]{2,3}\b/;
  for (const cleanPanel of [
    "src/components/panels/RunesPanel.tsx",
    "src/components/panels/LiuYaoPanel.tsx",
    "src/components/panels/FengShuiLuopan.tsx",
    "src/components/panels/BindruneStudio.tsx",
    "src/components/panels/KabbalahTreeVisualizer.tsx",
    "src/components/panels/KabbalahTree3DCanvas.tsx",
  ]) {
    const src = fs.readFileSync(cleanPanel, "utf-8");
    assert.equal(driftRe.test(src), false, `${cleanPanel} must use semantic mineral pigment tokens instead of hardcoded Tailwind hues`);
  }

  // Verify unified SongFolioHero CIS framing & zero duplicate full-width InfoExplainer banners across sub-page panels
  const editorialPrimSrc = fs.readFileSync("src/components/common/EditorialPrimitives.tsx", "utf-8");
  assert.ok(editorialPrimSrc.includes("export function SongFolioHero"), "EditorialPrimitives.tsx must export unified SongFolioHero");
  const nonCompactInfoRe = /<InfoExplainer(?![^>]*compact)/;
  for (const folioPanel of [
    "src/components/panels/PersonalDossierPanel.tsx",
    "src/components/panels/CrossVerificationPanel.tsx",
    "src/components/panels/BaziPanel.tsx",
    "src/components/panels/ZiWeiGrid.tsx",
    "src/components/panels/NatalChartPanel.tsx",
    "src/components/panels/HumanDesignPanel.tsx",
    "src/components/panels/FortuneKLineChart.tsx",
    "src/components/panels/RunesPanel.tsx",
    "src/components/panels/LiuYaoPanel.tsx",
    "src/components/panels/QimenStudioPanel.tsx",
  ]) {
    const src = fs.readFileSync(folioPanel, "utf-8");
    assert.ok(src.includes("SongFolioHero"), `${folioPanel} must adopt unified SongFolioHero CIS framing`);
    assert.equal(
      nonCompactInfoRe.test(src),
      false,
      `${folioPanel} must embed compact InfoExplainer inside its Folio header instead of duplicating full-width banners`
    );
  }
});


await test("36. Engine Architecture v3.4: Deterministic LRU Cache & 12-Chart Narrative Diversity Audit", async () => {
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
  const { DeterministicAnalysisCache } = await import("@/lib/engines/analysisCache");
  const { STEM_DOMAIN_PLAYBOOK_DB } = await import("@/lib/data/personalPlaybookDB");

  assert.equal(Object.keys(STEM_DOMAIN_PLAYBOOK_DB).length, 10, "personalPlaybookDB must cover all 10 Heavenly Stems");

  const charts = [
    { name: "甲子男", date: "1984-02-15", time: "06:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "乙丑女", date: "1985-05-22", time: "14:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "丙寅男", date: "1986-08-09", time: "11:45", gender: "male", city: "高雄", longitude: 120.30, latitude: 22.62 },
    { name: "丁卯女", date: "1987-11-03", time: "21:20", gender: "female", city: "台中", longitude: 120.67, latitude: 24.14 },
    { name: "戊辰男", date: "1988-03-28", time: "08:05", gender: "male", city: "香港", longitude: 114.17, latitude: 22.32 },
    { name: "己巳女", date: "1989-07-14", time: "16:40", gender: "female", city: "東京", longitude: 139.69, latitude: 35.69 },
    { name: "庚午男", date: "1990-01-19", time: "03:10", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "辛未女", date: "1991-09-25", time: "19:50", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "壬申男", date: "1992-12-07", time: "00:45", gender: "male", city: "新加坡", longitude: 103.82, latitude: 1.35 },
    { name: "癸酉女", date: "1993-04-11", time: "12:30", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "甲戌男", date: "1994-06-30", time: "09:15", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
    { name: "乙亥女", date: "1995-10-18", time: "23:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
  ];

  // Verify LRU cache MISS -> HIT determinism & bounded eviction
  const cache = new DeterministicAnalysisCache(8, 60_000);
  const first = cache.getOrCompute({ ...charts[0], targetYear: 2026 }, runUnifiedAnalysis);
  const second = cache.getOrCompute({ ...charts[0], targetYear: 2026 }, runUnifiedAnalysis);
  assert.equal(first.cacheStatus, "MISS", "First compute must be a cache MISS");
  assert.equal(second.cacheStatus, "HIT", "Second identical compute must be a cache HIT");
  assert.equal(first.result.masterSynthesis.overallScore, second.result.masterSynthesis.overallScore, "Cached output must match computed output");

  const results = charts.map((c) => cache.getOrCompute({ ...c, targetYear: 2026 }, runUnifiedAnalysis).result);
  assert.ok(cache.getStats().size <= 8, "LRU cache must enforce maxEntries bound");

  // Verify dramatic diversity upgrade across all 6 personalProfile topics
  for (const key of ["personality", "career", "wealth", "love", "health", "social"]) {
    const verdicts = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.verdict));
    const tips = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.actionTips?.[0]));
    const flags = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.redFlags?.[0]));
    assert.ok(verdicts.size >= 10, `personal.${key}.verdict diversity must be >= 10/12 (got ${verdicts.size})`);
    assert.ok(tips.size >= 10, `personal.${key}.actionTips[0] diversity must be >= 10/12 (got ${tips.size})`);
    assert.ok(flags.size >= 10, `personal.${key}.redFlags[0] diversity must be >= 10/12 (got ${flags.size})`);
  }

  // Verify cross-verification plainActionAdvice diversity across all 6 dimensions
  for (let i = 0; i < 6; i++) {
    const advices = new Set(results.map((r) => r.crossVerification.dimensions[i]?.plainActionAdvice));
    assert.ok(
      advices.size >= 10,
      `crossVerification.dimensions[${i}].plainActionAdvice diversity must be >= 10/12 (got ${advices.size})`
    );
  }
});


await test("37. System Architecture v3.5: PanelErrorBoundary, Code-Split Guard, History Sync, AbortController & Compat/Timing Cache", async () => {
  const {
    sharedCompatCache,
    sharedTimingCache,
    buildCompatCacheKey,
    buildTimingCacheKey,
  } = await import("../src/lib/engines/analysisCache.ts");
  const { calculateCompatibility, calculateAuspiciousDays } = await import("../src/lib/engines/multiSystemEngine.ts");

  // 1) PanelErrorBoundary exists & is wired in page.tsx + KabbalahTreeVisualizer.tsx
  const ebSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/PanelErrorBoundary.tsx"), "utf8");
  assert.ok(ebSrc.includes("getDerivedStateFromError"), "PanelErrorBoundary must implement React error boundary");
  const pageSrc = fs.readFileSync(path.join(process.cwd(), "src/components/StudioAppClient.tsx"), "utf8");
  assert.ok(pageSrc.includes("PanelErrorBoundary"), "page.tsx must wrap active panels with PanelErrorBoundary");
  const kabSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/KabbalahTreeVisualizer.tsx"), "utf8");
  assert.ok(kabSrc.includes("PanelErrorBoundary"), "KabbalahTreeVisualizer must isolate 3D WebGL inside PanelErrorBoundary");

  // 2) OnboardingWelcomeBanner code-split guard: page.tsx must NOT statically import OnboardingGuide.tsx
  assert.ok(
    !pageSrc.includes('import { OnboardingWelcomeBanner } from "@/components/common/OnboardingGuide"'),
    "page.tsx must import OnboardingWelcomeBanner from its lightweight standalone module"
  );
  assert.ok(
    pageSrc.includes('from "@/components/common/OnboardingWelcomeBanner"'),
    "page.tsx must use standalone OnboardingWelcomeBanner module"
  );

  // 3) Browser history pushState + popstate navigation sync
  assert.ok(pageSrc.includes("window.history.pushState"), "page.tsx must push tab transitions to browser history");
  assert.ok(pageSrc.includes('"popstate"'), "page.tsx must listen to popstate for Back/Forward tab navigation");

  // 4) All client fetch() call sites must include AbortController / signal protection
  const clientFetchFiles = [
    "src/components/StudioAppClient.tsx",
    "src/components/common/GlossaryModal.tsx",
    "src/components/panels/CompatTimingPage.tsx",
    "src/components/panels/TarotPanel.tsx",
    "src/components/panels/LiuYaoPanel.tsx",
    "src/components/common/DestinyShareCardModal.tsx",
    "src/components/common/PricingModal.tsx",
  ];
  for (const rel of clientFetchFiles) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
    assert.ok(src.includes("AbortController") && src.includes("signal"), `${rel} must guard fetch() with AbortController`);
  }

  // 5) Compat & Timing LRU caches MISS -> HIT determinism
  sharedCompatCache.clear();
  sharedTimingCache.clear();
  const a = { name: "甲", date: "1990-05-15", time: "10:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 };
  const b = { name: "乙", date: "1992-08-22", time: "14:15", gender: "female", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 };
  const ck = buildCompatCacheKey(a, b);
  const c1 = sharedCompatCache.getOrComputeByKey(ck, () => calculateCompatibility(a, b));
  const c2 = sharedCompatCache.getOrComputeByKey(ck, () => calculateCompatibility(a, b));
  assert.equal(c1.cacheStatus, "MISS", "First compat compute must MISS");
  assert.equal(c2.cacheStatus, "HIT", "Second compat compute must HIT");
  assert.equal(c1.result.overallScore, c2.result.overallScore, "Cached compat score must match");

  const tk = buildTimingCacheKey("2026-12-14", ["木", "火"], ["金", "水"], 7);
  const t1 = sharedTimingCache.getOrComputeByKey(tk, () => calculateAuspiciousDays("2026-12-14", ["木", "火"], ["金", "水"], 7));
  const t2 = sharedTimingCache.getOrComputeByKey(tk, () => calculateAuspiciousDays("2026-12-14", ["木", "火"], ["金", "水"], 7));
  assert.equal(t1.cacheStatus, "MISS", "First timing compute must MISS");
  assert.equal(t2.cacheStatus, "HIT", "Second timing compute must HIT");
  assert.equal(t1.result.length, 7, "Timing result must return 7 days");

  // 6) Verify legacy /api/consult & external LLM integration are fully removed
  assert.equal(fs.existsSync(path.join(process.cwd(), "src/app/api/consult/route.ts")), false, "/api/consult must be removed");
  assert.equal(fs.existsSync(path.join(process.cwd(), "src/components/common/MasterConsultantModal.tsx")), false, "MasterConsultantModal must be removed");
});


await test("38. Information Architecture v4.0: Independent Tarot/Runes & Compat/FengShui Pages, Legacy Redirects & 13-Page Related Strip", async () => {
  const relSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/RelatedModulesStrip.tsx"), "utf8");
  const expectedTabs = [
    "overview", "cross", "personal",
    "bazi", "ziwei", "iching",
    "natal", "humandesign", "kabbalah",
    "tarot", "runes", "liuyao",
    "kline", "timing", "compat", "tools", "crystal", "bindrune", "naming",
  ];
  for (const tab of expectedTabs) {
    assert.ok(relSrc.includes(`  ${tab}: {`), `RelatedModulesStrip must define cross-navigation for tab: ${tab}`);
  }

  const pageSrc = fs.readFileSync(path.join(process.cwd(), "src/components/StudioAppClient.tsx"), "utf8");
  assert.ok(!pageSrc.includes("westernOracleMode"), "page.tsx must no longer bundle Tarot & Runes behind westernOracleMode");
  assert.ok(pageSrc.includes('activeTab === "runes"'), "page.tsx must render independent runes page");
  assert.ok(pageSrc.includes('activeTab === "timing"'), "page.tsx must render independent timing page");
  assert.ok(pageSrc.includes('activeTab === "compat"'), "page.tsx must render independent compat page");
  assert.ok(pageSrc.includes('activeTab === "crystal"'), "page.tsx must render independent crystal page");
  assert.ok(pageSrc.includes('activeTab === "bindrune"'), "page.tsx must render independent bindrune page");
  assert.ok(pageSrc.includes('activeTab === "naming"'), "page.tsx must render independent naming page");
  assert.ok(pageSrc.includes("resolveTabFromLocation"), "StudioAppClient.tsx must preserve legacy deep-link compatibility via resolveTabFromLocation");
  assert.ok(pageSrc.includes("<RelatedModulesStrip"), "page.tsx must render RelatedModulesStrip");

  const { MODULE_SLUGS } = await import("../src/lib/seoRoutes.ts");
  for (const requiredSlug of ["runes", "timing", "compat", "crystal", "bindrune", "naming"]) {
    assert.ok(MODULE_SLUGS.includes(requiredSlug), `MODULE_SLUGS must expose canonical /${requiredSlug}`);
  }
});


await test("39. Kabbalah Tree of Life v4.1: Standalone Studio, Natal Planetary Mapping Engine & Tarot-Kabbalah Spread Decoder", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const { buildNatalKabbalahProfile, buildNatalProjectionCards } = await import("../src/lib/engines/natalKabbalahEngine.ts");

  const a1 = runUnifiedAnalysis({ name: "甲子男", date: "1984-02-14", time: "08:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });
  const a2 = runUnifiedAnalysis({ name: "庚午女", date: "1990-07-22", time: "21:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });

  const k1 = buildNatalKabbalahProfile(a1);
  const k2 = buildNatalKabbalahProfile(a2);

  assert.equal(k1.activations.length, 10, "Natal Kabbalah must map all 10 Sephiroth");
  assert.equal(k1.pillars.length, 3, "Natal Kabbalah must compute 3 Pillars");
  assert.equal(k1.worlds.length, 4, "Natal Kabbalah must compute 4 Worlds");
  assert.equal(k1.contemplationSteps.length, 3, "Natal Kabbalah must provide 3 contemplation steps");
  assert.ok(k1.soulPath.pathNumber >= 11 && k1.soulPath.pathNumber <= 32, "Soul path must be a valid 11-32 path");
  assert.ok(k1.tikkunDiagnosis.length >= 40, "Tikkun diagnosis must be substantive");
  assert.notEqual(k1.tikkunDiagnosis, k2.tikkunDiagnosis, "Distinct birth charts must yield distinct Natal Kabbalah Tikkun readings");

  const proj = buildNatalProjectionCards(a1);
  assert.equal(proj.length, 3, "Natal projection must produce 3 DrawnTarotCard entries");

  const tarotSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/TarotPanel.tsx"), "utf8");
  assert.ok(tarotSrc.includes("analyzeKabbalahSpread") && tarotSrc.includes("卡巴拉生命之樹・本陣能量解碼"), "TarotPanel summary must render inline Kabbalah spread decoder");
  const studioSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/KabbalahStudioPage.tsx"), "utf8");
  assert.ok(studioSrc.includes("buildNatalKabbalahProfile") && studioSrc.includes("calculateHebrewGematria"), "KabbalahStudioPage must integrate natal profile, Liber 777 & Gematria");
});


await test("40. Kabbalah v4.2: Classical 10-Sephiroth & 22-Path Mathematical Audit, Latin Gematria, Dignity/Unknown-Time Guard & Plain Guide", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const { buildNatalKabbalahProfile } = await import("../src/lib/engines/natalKabbalahEngine.ts");
  const { SEPHIROTH_NODES, KABBALAH_22_PATHS } = await import("../src/lib/data/kabbalahTreeDB.ts");
  const { calculateHebrewGematria } = await import("../src/lib/engines/kabbalahGematriaEngine.ts");
  const { KABBALAH_BEGINNER_CHAPTERS, SEPHIROTH_PLAIN_DECODER } = await import("../src/lib/data/kabbalahPlainGuideDB.ts");

  // 1. Verify every Sephirah's Hebrew Gematria & Liber 777 triangular mystic number mathematically
  assert.equal(SEPHIROTH_NODES.length, 11, "Must contain 10 Sephiroth + hidden Da'ath");
  for (const node of SEPHIROTH_NODES) {
    const calc = calculateHebrewGematria(node.hebrew);
    assert.equal(calc.standard, node.hebrewGematria, `Sephirah ${node.id} Hebrew gematria mismatch`);
    assert.equal((node.number * (node.number + 1)) / 2, node.mysticNumber, `Sephirah ${node.id} triangular mystic number mismatch`);
    assert.ok(SEPHIROTH_PLAIN_DECODER[node.id]?.plainRole, `Sephirah ${node.id} must have plain-language life role`);
  }

  // 2. Verify all 22 Paths (sum = 1495, 3 Mother / 7 Double / 12 Single)
  assert.equal(KABBALAH_22_PATHS.length, 22, "Must contain exactly 22 Paths");
  const pathSum = KABBALAH_22_PATHS.reduce((acc, p) => acc + p.gematria, 0);
  assert.equal(pathSum, 1495, "Sum of all 22 Hebrew letters on Paths must equal 1495");
  assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("母")).length, 3, "Must have 3 Mother letters");
  assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("雙")).length, 7, "Must have 7 Double letters");
  assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("單")).length, 12, "Must have 12 Single letters");

  // 3. Verify Latin transliteration Gematria works accurately
  assert.equal(calculateHebrewGematria("Ahavah").standard, 13, "Ahavah must equal 13");
  assert.equal(calculateHebrewGematria("Echad").standard, 13, "Echad must equal 13");
  assert.equal(calculateHebrewGematria("YHVH").standard, 26, "YHVH must equal 26");
  assert.equal(calculateHebrewGematria("Tiphareth").standard, 1081, "Tiphareth must equal 1081");
  assert.equal(calculateHebrewGematria("Kabbalah").standard, 137, "Kabbalah must equal 137");

  // 4. Verify Essential Dignity + Unknown Birth Time graceful degradation
  const unknownTimeChart = runUnifiedAnalysis({ name: "無時辰測試", date: "1992-05-10", time: "12:00", unknownTime: true, gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });
  const kUnknown = buildNatalKabbalahProfile(unknownTimeChart);
  assert.equal(kUnknown.timeKnown, false, "Natal Kabbalah must detect timeKnown=false");
  assert.ok(kUnknown.activations.every((a) => a.planetHouse === null), "Unknown birth time must not assign speculative houses");
  assert.ok(KABBALAH_BEGINNER_CHAPTERS.length >= 5, "Must include at least 5 beginner plain-language chapters");
});


await test("41. Astro × Tarot Bidirectional Bridge v4.4: 12 Signs, 10 Planets, 36 Decans, Spread Projection & Refactored Astrolabe", async () => {
  const {
    ZODIAC_TO_MAJOR_ID,
    PLANET_TO_MAJOR_ID,
    DECAN_INDEX_TO_MINOR_ID,
    getCardAstroAttribution,
    getDecanTarotCardByLongitude,
    buildNatalToTarotBridge,
    analyzeTarotSpreadOnNatalChart,
  } = await import("../src/lib/engines/astroTarotBridgeEngine.ts");
  const { TAROT_78_DECK } = await import("../src/lib/data/tarot78DB.ts");
  const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");

  assert.equal(Object.keys(ZODIAC_TO_MAJOR_ID).length, 12, "Must map all 12 zodiac signs to Major Arcana");
  assert.equal(DECAN_INDEX_TO_MINOR_ID.length, 36, "Must map all 36 Golden Dawn decans to Minor Arcana 2-10");
  assert.equal(new Set(DECAN_INDEX_TO_MINOR_ID).size, 36, "All 36 decan Minor Arcana IDs must be unique");

  // Verify every single one of 78 Tarot cards resolves cleanly
  for (const card of TAROT_78_DECK) {
    const attr = getCardAstroAttribution(card.id);
    assert.ok(attr.astroLabel.length > 0, `Card ${card.id} must have astroLabel`);
    assert.ok(attr.artworkPath.startsWith("/tarot/"), `Card ${card.id} must have valid artworkPath`);
  }

  // Verify decan boundary math across 360 degrees
  assert.equal(getDecanTarotCardByLongitude(5).card.id, "wands-2", "Aries 5° must map to 2 of Wands");
  assert.equal(getDecanTarotCardByLongitude(135).card.id, "wands-6", "Leo 15° must map to 6 of Wands");
  assert.equal(getDecanTarotCardByLongitude(355).card.id, "cups-10", "Pisces 25° must map to 10 of Cups");

  // Verify Natal -> Tarot bridge & Tarot Spread -> Natal projection
  const sample = runUnifiedAnalysis({
    name: "星盤塔羅測試",
    date: "1990-08-08",
    time: "14:30",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const bridge = buildNatalToTarotBridge(sample.natalChart);
  assert.ok(bridge.planets.length >= 10, "Bridge must cover all natal planets");
  assert.ok(bridge.ascBridge.decanCard.id.length > 0 && bridge.mcBridge.decanCard.id.length > 0);
  assert.equal(bridge.elementSuits.length, 4, "Must compute 4-element suit affinity");

  const sampleSpread = [
    { positionIndex: 0, positionLabel: "核心現況", positionRole: "核心", cardId: "major-8", roman: "VIII", name: "力量", nameEn: "Strength", suitLabel: "大阿爾克那", element: "火", astro: "獅子座", symbol: "♌", isMajor: true, isReversed: false, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
    { positionIndex: 1, positionLabel: "挑戰阻力", positionRole: "挑戰", cardId: "wands-6", roman: "VI", name: "權杖六", nameEn: "Six of Wands", suitLabel: "權杖", element: "火", astro: "木星在獅子座", symbol: "🜂", isMajor: false, isReversed: false, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
    { positionIndex: 2, positionLabel: "未來指引", positionRole: "指引", cardId: "major-19", roman: "XIX", name: "太陽", nameEn: "The Sun", suitLabel: "大阿爾克那", element: "火", astro: "太陽", symbol: "☉", isMajor: true, isReversed: true, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
  ];
  const proj = analyzeTarotSpreadOnNatalChart(sampleSpread, sample.natalChart);
  assert.ok(proj.resonanceScore >= 50 && proj.resonanceScore <= 100, "Resonance score must be 50..100");
  assert.ok(proj.activatedHouses.length >= 1, "Spread must activate at least 1 natal house");
  assert.ok(proj.wheelOverlays.length >= 3, "Spread must produce wheel overlays for Astrolabe SVG");
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/astro/NatalAstrolabeWheelSvg.tsx")));
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/astro/AstroTarotBridgeSection.tsx")));
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/tarot/TarotAstroResonanceTab.tsx")));
});


await test("42. I Ching & Bagua Studio v4.5: Complete 64 Hexagrams (GuaCi/Tuan/Xiang/ZaGua), 8 Trigrams DB & Meihua Ti-Yong Engine", async () => {
  const {
    ICHING_64_LIST,
    EIGHT_TRIGRAMS_DB,
    getHexagramByKingWen,
    getHexagramByTrigrams,
    parseSixLineQuery,
    parseSixLineDetailed,
    matchHexagramBySixLinePattern,
    computeMovingLineTransformation,
    formatZhouyiLineTitle,
  } = await import("../src/lib/data/iching64Hexagrams.ts");
  const {
    castMeihuaByTime,
    castMeihuaByNumbers,
    castMeihuaByText,
    evaluateMeihuaHexagram,
  } = await import("../src/lib/engines/meihuaTiYongEngine.ts");
  const {
    analyzeHexagramStructure,
    computeJingFangPalaceMeta,
    tossFullSixLines,
    ZHUXI_MOVING_RULES_TABLE,
  } = await import("../src/lib/engines/ichingStructureEngine.ts");
  const { computeIChingFourTransforms } = await import("../src/lib/data/ichingTransformDB.ts");

  assert.equal(EIGHT_TRIGRAMS_DB.length, 8, "Must define all 8 Bagua trigrams");
  assert.equal(ICHING_64_LIST.length, 64, "Must define all 64 King Wen hexagrams");
  assert.equal(new Set(ICHING_64_LIST.map((h) => h.binary)).size, 64, "All 64 hexagram binaries must be unique");

  for (let i = 1; i <= 64; i++) {
    const h = getHexagramByKingWen(i);
    assert.equal(h.kingWen, i, `Hexagram #${i} King Wen mismatch`);
    assert.ok(h.guaCi.length > 0 && h.tuanZhuan.length > 0 && h.xiangZhuan.length > 0 && h.zaGua.length > 0, `Hexagram #${i} missing classical texts`);
    assert.ok(h.careerGuidance.length > 0 && h.relationshipGuidance.length > 0, `Hexagram #${i} missing practical guidance`);
    assert.equal(h.unicode, String.fromCodePoint(0x4dc0 + i - 1), `Hexagram #${i} Unicode mismatch`);
  }

  // Verify trigram combiner matches canonical bottom-to-top hexagrams
  assert.equal(getHexagramByTrigrams("乾", "坤").name, "天地否", "Upper Qian + Lower Kun must be 天地否");
  assert.equal(getHexagramByTrigrams("坤", "乾").name, "地天泰", "Upper Kun + Lower Qian must be 地天泰");
  assert.equal(getHexagramByTrigrams("坎", "震").name, "水雷屯", "Upper Kan + Lower Zhen must be 水雷屯");

  // Verify Meihua Yishu Ti-Yong engine
  const mTime = castMeihuaByTime(new Date("2026-12-14T10:30:00+08:00"), "專案啟動評估");
  assert.ok(mTime.primaryHex.kingWen >= 1 && mTime.changedHex.kingWen >= 1 && mTime.nuclearHex.kingWen >= 1);
  const mNum = castMeihuaByNumbers(1, 8, 2, "數字測試");
  assert.equal(mNum.primaryHex.name, "天地否", "1(乾) over 8(坤) must be 天地否");
  assert.equal(mNum.tiPosition, "upper", "Moving line 2 (in lower) means upper is Ti");
  assert.equal(mNum.stages.initial.relation, "yong_produces_ti", "Earth (坤) produces Metal (乾) -> 用生體");

  const mManual = evaluateMeihuaHexagram({ upper: "離", lower: "坤", movingLine: 5, method: "manual", methodLabel: "test", formulaNote: "test" });
  assert.equal(mManual.primaryHex.name, "火地晉");
  assert.equal(mManual.tiPosition, "lower", "Moving line 5 (in upper) means lower is Ti");
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/IchingBaguaStudioPage.tsx")));
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/iching/BaguaCompassSvg.tsx")));

  // Verify 6-line hexagram search parser (binary, Chinese Yin/Yang, coin/yarrow 6/7/8/9, Unicode, wildcard, top-to-bottom)
  assert.deepEqual(parseSixLineQuery("111000"), ["1", "1", "1", "0", "0", "0"]);
  assert.deepEqual(parseSixLineQuery("陽陽陽陰陰陰"), ["1", "1", "1", "0", "0", "0"]);
  assert.deepEqual(parseSixLineQuery("797686"), ["1", "1", "1", "0", "0", "0"]);
  assert.deepEqual(parseSixLineQuery("⚊⚊⚊⚋⚋⚋"), ["1", "1", "1", "0", "0", "0"]);
  assert.deepEqual(parseSixLineQuery("111000", "top-to-bottom"), ["0", "0", "0", "1", "1", "1"]);
  assert.equal(parseSixLineQuery("地天泰"), null, "Normal Chinese keyword must not trigger 6-line parser");
  const wild = parseSixLineQuery("111***");
  assert.ok(wild && ICHING_64_LIST.filter((h) => matchHexagramBySixLinePattern(h.binary, wild)).length === 8, "111*** must match exactly 8 hexagrams with lower Qian");

  // Verify moving-line detection (9/○ 老陽, 6/× 老陰) & 本卦 → 之卦 + Zhu Xi moving-line rules
  const det = parseSixLineDetailed("797686");
  assert.ok(det && det.hasMovingFromInput, "797686 must detect moving lines");
  assert.deepEqual(det.movingMask, [false, true, false, true, false, true], "797686 has moving lines at 2, 4, 6");
  const tr3 = computeMovingLineTransformation("111000", det.movingMask);
  assert.equal(tr3.baseHex.name, "地天泰");
  assert.deepEqual(tr3.movingLines, [2, 4, 6]);
  assert.equal(tr3.transformedHex.binary, "101101", "Flipping lines 2,4,6 of 111000 yields 101101 (離為火)");
  assert.equal(tr3.transformedHex.name, "離為火");
  assert.ok(tr3.zhuxiRuleGuidance.includes("貞") && tr3.zhuxiRuleGuidance.includes("悔"));

  // Verify 乾為天 6 moving lines -> 坤為地 & 用九
  const tr6 = computeMovingLineTransformation("111111", [true, true, true, true, true, true]);
  assert.equal(tr6.transformedHex.name, "坤為地");
  assert.ok(tr6.zhuxiRuleGuidance.includes("用九"));
  assert.equal(formatZhouyiLineTitle(0, "1"), "初九");
  assert.equal(formatZhouyiLineTitle(5, "0"), "上六");

  // Verify v4.6 algorithm audit: zero drift in ichingTransformDB (#33 天山遁 included) + Jing Fang 64/64 exact palace match
  for (const h of ICHING_64_LIST) {
    const tf = computeIChingFourTransforms(h.binary);
    assert.equal(tf[0].kingWen, h.kingWen, `TransformDB self KingWen drift on #${h.kingWen} ${h.name}`);
    assert.equal(tf[0].name, h.name, `TransformDB self name drift on #${h.kingWen} ${h.name}`);
    const jf = computeJingFangPalaceMeta(h.binary);
    assert.equal(jf.palace, h.palace, `JingFang palace mismatch on #${h.kingWen} ${h.name}: ${jf.palace} vs ${h.palace}`);
  }
  const jiji = analyzeHexagramStructure(63); // 水火既濟 101010: all 6 DangWei, 3/3 ZhengYing
  assert.equal(jiji.dangWeiCount, 6, "水火既濟 must have 6/6 當位");
  assert.equal(jiji.zhengYingPairCount, 3, "水火既濟 must have 3/3 正應");
  const weiji = analyzeHexagramStructure(64); // 火水未濟 010101: 0/6 DangWei, 3/3 ZhengYing
  assert.equal(weiji.dangWeiCount, 0, "火水未濟 must have 0/6 當位");
  assert.equal(weiji.zhengYingPairCount, 3, "火水未濟 must have 3/3 正應");
  const qianStruct = analyzeHexagramStructure(1);
  assert.equal(qianStruct.kingWenPartner.name, "坤為地");
  assert.equal(qianStruct.jingFang.shiLine, 6);
  assert.equal(qianStruct.jingFang.yingLine, 3);
  assert.equal(ZHUXI_MOVING_RULES_TABLE.length, 7);
  const tossed = tossFullSixLines();
  assert.equal(tossed.length, 6);
  assert.ok(tossed.every((t) => [6, 7, 8, 9].includes(t.sum)));

  // Verify v4.6 Meihua Lunar Time Casting, Ti Season Strength & Text Casting
  assert.ok(mTime.formulaNote.includes("農曆"), "Meihua time casting must use authentic Lunar date");
  assert.ok(["旺", "相", "休", "囚", "死"].includes(mTime.tiSeasonStrength.status));
  const mText = castMeihuaByText("天機玄樞", "專案方向");
  assert.ok(mText.primaryHex.kingWen >= 1 && mText.changedHex.kingWen >= 1);
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/iching/IchingReadingModals.tsx")));

  // Verify v4.7 Extended 64-Hexagram Canon DB (序卦傳, 名爻, 財運, 盲區 & 100% textual diversity)
  const { ICHING_64_EXTENDED_DB } = await import("../src/lib/data/iching64ExtendedCanonDB.ts");
  assert.equal(Object.keys(ICHING_64_EXTENDED_DB).length, 64, "Extended DB must cover all 64 hexagrams");
  const tags = new Set();
  const quotes = new Set();
  const warnings = new Set();
  for (let i = 1; i <= 64; i++) {
    const ext = ICHING_64_EXTENDED_DB[i];
    assert.ok(ext && ext.xuGuaZhuan.length > 0 && ext.iconicYaoQuote.length > 0 && ext.wealthTimingNote.length > 0 && ext.blindspotWarning.length > 0, `Extended canon #${i} incomplete`);
    tags.add(ext.archetypeTag);
    quotes.add(ext.iconicYaoQuote);
    warnings.add(ext.blindspotWarning);
  }
  assert.equal(tags.size, 64, "All 64 archetypeTags must be unique");
  assert.equal(quotes.size, 64, "All 64 iconicYaoQuotes must be unique");
  assert.equal(warnings.size, 64, "All 64 blindspotWarnings must be unique");
});

await test("43. BaZi 8-Type Branch Interactions, Adjacent Shichen Comparator & Deterministic Daily Tarot Card (v7.0)", async () => {
  const { analyzeBaziBranchInteractions, buildAdjacentShichenPreviews } = await import("@/lib/engines/baziInteractionsEngine");
  const { drawDailyTarotCard } = await import("@/lib/engines/dailyTarotEngine");
  const { calculateBazi } = await import("@/lib/engines/baziEngine");

  // Same-pillar convergence + clash test (1991-10-18 卯時: 未, 戌, 酉, 卯 -> 卯戌六合 + 卯酉六沖)
  const dualReport = analyzeBaziBranchInteractions(["未", "戌", "酉", "卯"]);
  assert.ok(dualReport.harmonies.some((h) => h.kind === "六合"), "Must detect 卯戌六合");
  assert.ok(dualReport.tensions.some((t) => t.kind === "六沖"), "Must detect 卯酉六沖");
  assert.ok(dualReport.samePillarDuals.length >= 1, "Must detect same-pillar 合沖並見 per 子平真詮");

  // SanHui + SanHe detection
  const sanHuiReport = analyzeBaziBranchInteractions(["寅", "卯", "辰", "亥"]);
  assert.ok(sanHuiReport.harmonies.some((h) => h.kind === "三會方局" && h.element === "木"), "Must detect 寅卯辰三會木局");

  // Adjacent shichen comparator
  const bazi = calculateBazi(sampleInput);
  const previews = buildAdjacentShichenPreviews(bazi);
  assert.equal(previews.length, 3, "Must return previous, current, and next shichen");
  assert.equal(previews[1].offset, 0, "Middle item must be current shichen");
  assert.notEqual(previews[0].hourZhi, previews[1].hourZhi, "Previous shichen must differ from current");
  assert.notEqual(previews[2].hourZhi, previews[1].hourZhi, "Next shichen must differ from current");

  // Deterministic Daily Tarot Card
  const d1a = drawDailyTarotCard("2026-12-14", "user-seed-A");
  const d1b = drawDailyTarotCard("2026-12-14", "user-seed-A");
  const d2 = drawDailyTarotCard("2026-12-15", "user-seed-A");
  assert.equal(d1a.card.id, d1b.card.id, "Daily tarot must be 100% deterministic for same date+seed");
  assert.equal(d1a.orientation, d1b.orientation, "Daily tarot orientation must be deterministic");
  assert.ok(d1a.shareQuote.includes(d1a.card.name), "Daily tarot must include ready-to-share quote");
  assert.ok(Boolean(d2.card.name), "Next calendar day must produce a valid card");
});


await test("44. BaZi 56-Star ShenSha Expansion, Pillar-Diversified Readings & Annual Dynamic Activation (v7.1)", async () => {
  const {
    BAZI_SHENSHA_56_DB,
    lookupBaziShenShaCanon,
    composeShenShaContextualReading,
    detectAnnualDynamicShenSha,
  } = await import("@/lib/data/baziShenShaCanonDB");
  const { calculateBazi } = await import("@/lib/engines/baziEngine");

  assert.equal(Object.keys(BAZI_SHENSHA_56_DB).length, 56, "BAZI_SHENSHA_56_DB must contain 56 classical ShenSha");
  assert.equal(lookupBaziShenShaCanon("大耗")?.name, "元辰", "Alias 大耗 must resolve to 元辰");
  assert.equal(lookupBaziShenShaCanon("吊客")?.name, "弔客", "Alias 吊客 must resolve to 弔客");
  assert.equal(lookupBaziShenShaCanon("三奇")?.name, "三奇貴人", "Alias 三奇 must resolve to 三奇貴人");
  assert.equal(lookupBaziShenShaCanon("夾祿")?.name, "拱祿", "Alias 夾祿 must resolve to 拱祿");

  // Scan a spread of dates to confirm new 16-star detections fire cleanly and have 100% DB coverage
  const probeDates = [
    { ...sampleInput, date: "1988-03-12", time: "06:15", gender: "male" },
    { ...sampleInput, date: "1990-07-19", time: "13:30", gender: "female" },
    { ...sampleInput, date: "1992-05-05", time: "09:10", gender: "male" },
    { ...sampleInput, date: "1995-11-28", time: "21:45", gender: "female" },
    { ...sampleInput, date: "1984-04-15", time: "11:20", gender: "male" },
    { ...sampleInput, date: "1998-09-23", time: "17:40", gender: "female" },
  ];
  const observedNewStars = new Set();
  const new16 = new Set([
    "三奇貴人", "日德", "拱祿", "六秀日", "飛刃", "血刃", "元辰", "勾絞煞",
    "喪門", "弔客", "披麻", "八專日", "九醜日", "四廢日", "天轉日", "地轉日",
  ]);
  for (const inp of probeDates) {
    const bz = calculateBazi(inp);
    const seenPairs = new Set();
    for (const s of bz.shenSha) {
      const pairKey = `${s.name}:${s.pillar}`;
      assert.ok(!seenPairs.has(pairKey), `Duplicate ShenSha ${pairKey} must not occur`);
      seenPairs.add(pairKey);
      assert.ok(Boolean(lookupBaziShenShaCanon(s.name)), `Every emitted ShenSha (${s.name}) must resolve in 56-star DB`);
      if (new16.has(s.name)) observedNewStars.add(s.name);
    }
  }
  assert.ok(observedNewStars.size >= 4, `Expected multiple new 16-star ShenSha detections across sample charts, got ${Array.from(observedNewStars).join(",")}`);

  // Diversified pillar x XiYong readings must differ meaningfully
  const favMonth = composeShenShaContextualReading({
    name: "天乙貴人",
    pillar: "月柱",
    pillarElement: "木",
    xiYong: ["木", "火"],
    jiShen: ["金", "水"],
    dayMasterStrength: "偏弱",
  });
  const unfavDay = composeShenShaContextualReading({
    name: "天乙貴人",
    pillar: "日柱",
    pillarElement: "金",
    xiYong: ["木", "火"],
    jiShen: ["金", "水"],
    dayMasterStrength: "偏弱",
  });
  assert.equal(favMonth.verdictTag, "喜用共振");
  assert.equal(unfavDay.verdictTag, "忌神警醒");
  assert.notEqual(favMonth.headline, unfavDay.headline, "Contextual headlines must diversify by pillar & XiYong");
  assert.notEqual(favMonth.body, unfavDay.body, "Contextual bodies must diversify by pillar & XiYong");

  // Annual dynamic ShenSha activation
  const annualHits = detectAnnualDynamicShenSha({
    yearZhi: "申",
    dayGan: "甲",
    dayZhi: "午",
    targetYearZhi: "午",
  });
  assert.ok(annualHits.length >= 1, "Annual dynamic ShenSha detector must trigger on matching target year branch");
  assert.ok(annualHits.some((h) => h.name === "將星" || h.name === "咸池桃花" || h.name === "紅鸞星" || h.name === "驛馬"), "Must detect classical annual ShenSha triggers");

  // 100% TermExplain popover clickability audit across all 56 ShenSha + key aliases
  const { resolveTermExplainEntry } = await import("@/lib/resolveTermExplain");
  for (const name of Object.keys(BAZI_SHENSHA_56_DB)) {
    const resolved = resolveTermExplainEntry(name);
    assert.ok(Boolean(resolved && resolved.classicalOrigin && resolved.plainTranslation && resolved.practicalTip), `TermExplain MUST resolve ShenSha '${name}' to a clickable popover entry`);
  }
  for (const alias of ["大耗", "吊客", "三奇", "紅豔", "天乙", "夾祿"]) {
    assert.ok(Boolean(resolveTermExplainEntry(alias)), `TermExplain MUST resolve ShenSha alias '${alias}'`);
  }
});

await test("45. Expanded Glossary (+18 entries), Unified Full-Text Search & 14-Book Classical Encyclopedia (v7.3)", async () => {
  const { GLOSSARY_LIST } = await import("@/lib/glossary");
  const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");

  assert.ok(GLOSSARY_LIST.length >= 90, `Glossary must have >= 90 rich entries, found ${GLOSSARY_LIST.length}`);
  const termSet = new Set(GLOSSARY_LIST.map((g) => g.term));
  assert.equal(termSet.size, GLOSSARY_LIST.length, "All glossary terms must be unique");
  assert.ok(termSet.has("三奇貴人（天上・地下・人中三奇）"), "Glossary must include 三奇貴人");
  assert.ok(termSet.has("同柱合沖並見（《子平真詮》貪合忘沖辨證）"), "Glossary must include 同柱合沖並見");
  assert.ok(termSet.has("卡巴拉生命之樹（10 質點 × 22 路徑 × 32 智慧之道）"), "Glossary must include 卡巴拉生命之樹");

  const sanQiHits = searchUnifiedKnowledge("三奇貴人", 10);
  assert.ok(sanQiHits.some((h) => h.id.startsWith("ss56-")), "Unified search must index 56-star BaZi ShenSha DB");
  const siHuaHits = searchUnifiedKnowledge("化忌", 15);
  assert.ok(siHuaHits.some((h) => h.id.startsWith("zwsh-")), "Unified search must index ZiWei 48 Flying SiHua DB");
  const kabHits = searchUnifiedKnowledge("生命之樹", 15);
  assert.ok(kabHits.some((h) => h.id.startsWith("kab-s-")), "Unified search must index Kabbalah Sephiroth DB");
  const p9Hits = searchUnifiedKnowledge("九運", 15);
  assert.ok(p9Hits.some((h) => h.id.startsWith("xk-p9-")), "Unified search must index Period-9 Xuan Kong 24 Mountains DB");
});

await test("46. API Hardening v7.6: Shared apiGuard Rate Limiter, Validators & Removal of External LLM / Consult", async () => {
  const {
    checkRateLimit,
    __resetRateLimitStoreForTests,
    parseJsonBody,
    isValidIsoDate,
    isValidTime24,
    validateBirthInput,
  } = await import("../src/lib/apiGuard.ts");

  // 1) Rate limiter sliding window enforcement
  __resetRateLimitStoreForTests();
  const makeReq = (ip = "203.0.113.42") =>
    new Request("https://mingli-studio.local/api/analyze", {
      method: "POST",
      headers: { "x-forwarded-for": ip },
    });
  const baseNow = 1_700_000_000_000;
  const r1 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow);
  const r2 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 1_000);
  const r3 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 2_000);
  assert.equal(r1.allowed, true);
  assert.equal(r1.remaining, 1);
  assert.equal(r2.allowed, true);
  assert.equal(r2.remaining, 0);
  assert.equal(r3.allowed, false);
  assert.ok(Number(r3.headers["Retry-After"]) >= 1, "429 must include Retry-After header");
  const r4 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 10_500);
  assert.equal(r4.allowed, true, "Request after sliding window must be allowed");
  __resetRateLimitStoreForTests();

  // 2) Calendar date & time validators reject impossible dates
  assert.equal(isValidIsoDate("2024-02-29"), true, "Leap day 2024-02-29 must be valid");
  assert.equal(isValidIsoDate("2025-02-29"), false, "Non-leap 2025-02-29 must be rejected");
  assert.equal(isValidIsoDate("2025-02-31"), false, "Impossible 2025-02-31 must be rejected");
  assert.equal(isValidIsoDate("1899-01-01"), false, "Year < 1900 must be rejected");
  assert.equal(isValidTime24("23:59"), true);
  assert.equal(isValidTime24("24:00"), false);

  // 3) Unified BirthInput validator
  const okBirth = validateBirthInput({
    date: "1990-05-15",
    time: "10:30",
    gender: "male",
    longitude: 999,
    latitude: -999,
  });
  assert.equal(okBirth.ok, true);
  if (okBirth.ok) {
    assert.equal(okBirth.value.longitude, 180, "Longitude must clamp to [-180, 180]");
    assert.equal(okBirth.value.latitude, -90, "Latitude must clamp to [-90, 90]");
  }
  const badBirth = validateBirthInput({ date: "2025-02-31", time: "10:30" });
  assert.equal(badBirth.ok, false, "Impossible solar date must fail validation");

  // 4) Safe JSON parser returns 400 on malformed JSON and 413 on oversized body
  const badJsonReq = new Request("https://mingli-studio.local/api/analyze", {
    method: "POST",
    body: "{not-json",
  });
  const badRes = await parseJsonBody(badJsonReq, { maxBytes: 1024 });
  assert.equal(badRes.ok, false);
  if (!badRes.ok) assert.equal(badRes.status, 400);

  const bigReq = new Request("https://mingli-studio.local/api/analyze", {
    method: "POST",
    body: JSON.stringify({ pad: "x".repeat(2000) }),
  });
  const bigRes = await parseJsonBody(bigReq, { maxBytes: 512 });
  assert.equal(bigRes.ok, false);
  if (!bigRes.ok) assert.equal(bigRes.status, 413);

  // 5) All 8 remaining API routes wire apiGuard & zero OPENAI / consult remnants
  const expectedRoutes = [
    "src/app/api/analyze/route.ts",
    "src/app/api/checkout/route.ts",
    "src/app/api/compat-timing/route.ts",
    "src/app/api/health/route.ts",
    "src/app/api/kb/route.ts",
    "src/app/api/liuyao/route.ts",
    "src/app/api/mcp/route.ts",
    "src/app/api/tarot/route.ts",
  ];
  for (const rel of expectedRoutes) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
    assert.ok(src.includes("@/lib/apiGuard"), `${rel} must import @/lib/apiGuard`);
    assert.ok(src.includes("checkRateLimit"), `${rel} must enforce checkRateLimit`);
    assert.ok(!src.includes("OPENAI_API_KEY"), `${rel} must not reference OPENAI_API_KEY`);
  }
});

await test("47. Multi-Route SEO & Canonical Path Architecture (v7.7): 19 Static Routes, Metadata, JSON-LD & Legacy Redirects", async () => {
  const {
    STUDIO_ROUTES,
    MODULE_SLUGS,
    getPathForTab,
    getStudioRouteBySlug,
    resolveTabFromLocation,
    buildRouteMetadata,
    buildRouteJsonLd,
  } = await import("../src/lib/seoRoutes.ts");

  // 1) All 19 studio routes registered with unique slugs, paths, titles & descriptions
  assert.equal(STUDIO_ROUTES.length, 20, "Must register all 20 studio routes");
  assert.equal(MODULE_SLUGS.length, 19, "Must expose 19 non-root static module slugs");
  const uniquePaths = new Set(STUDIO_ROUTES.map((r) => r.path));
  const uniqueTitles = new Set(STUDIO_ROUTES.map((r) => r.title));
  assert.equal(uniquePaths.size, 20, "Every route must have a unique canonical path");
  assert.equal(uniqueTitles.size, 20, "Every route must have a unique SEO title");
  for (const r of STUDIO_ROUTES) {
    assert.ok(r.description.length >= 45 && r.description.length <= 165, `Route ${r.path} meta description length out of SEO range`);
    assert.ok(r.keywords.length >= 4, `Route ${r.path} must include >= 4 focused keywords`);
  }

  // 2) Path resolution supports canonical paths & legacy ?tab= links
  assert.equal(getPathForTab("overview"), "/");
  assert.equal(getPathForTab("bazi"), "/bazi");
  assert.equal(getStudioRouteBySlug("ziwei")?.tab, "ziwei");
  assert.equal(getStudioRouteBySlug("nonexistent"), null);
  assert.equal(resolveTabFromLocation("/bazi"), "bazi");
  assert.equal(resolveTabFromLocation("/hd"), "humandesign");
  assert.equal(resolveTabFromLocation("/", "?tab=bazi"), "bazi");
  assert.equal(resolveTabFromLocation("/", "?tab=hd"), "humandesign");
  assert.equal(resolveTabFromLocation("/", "?tab=tarot&oracle=runes"), "runes");
  assert.equal(resolveTabFromLocation("/", "?tab=tools&sub=compat_timing"), "compat");

  // 3) Metadata & JSON-LD integrity
  const baziMeta = buildRouteMetadata("bazi");
  assert.equal(baziMeta.alternates?.canonical, "/bazi");
  assert.ok(String(baziMeta.title).includes("八字"), "BaZi route title must mention 八字");
  const baziJsonLd = buildRouteJsonLd("bazi");
  assert.ok(Array.isArray(baziJsonLd["@graph"]) && baziJsonLd["@graph"].length === 2, "JSON-LD must include WebPage + BreadcrumbList");

  // 4) Dynamic [module]/page.tsx uses generateStaticParams + dynamicParams = false
  const modPageSrc = fs.readFileSync(path.join(process.cwd(), "src/app/[module]/page.tsx"), "utf8");
  assert.ok(modPageSrc.includes("generateStaticParams"), "[module]/page.tsx must export generateStaticParams");
  assert.ok(modPageSrc.includes("dynamicParams = false"), "[module]/page.tsx must set dynamicParams = false for clean 404s");
  assert.ok(modPageSrc.includes("generateMetadata"), "[module]/page.tsx must export generateMetadata");

  // 5) PWA manifest shortcuts & not-found.tsx use clean canonical paths (zero ?tab=)
  const manifestSrc = fs.readFileSync(path.join(process.cwd(), "public/manifest.webmanifest"), "utf8");
  assert.equal(manifestSrc.includes("?tab="), false, "manifest.webmanifest shortcuts must use canonical paths");
  const notFoundSrc = fs.readFileSync(path.join(process.cwd(), "src/app/not-found.tsx"), "utf8");
  assert.equal(notFoundSrc.includes("?tab="), false, "not-found.tsx must link to canonical paths");
});

await test("48. GENSHU CIS v5.0: Official SVG Brand Kit, SVG Favicon, Per-Module OG Images & Complete BI Guidelines", async () => {
  const requiredBrandAssets = [
    "public/favicon.svg",
    "public/brand/genshu-mark-yang.svg",
    "public/brand/genshu-mark-yin.svg",
    "public/brand/genshu-lockup-yang.svg",
    "public/brand/genshu-lockup-yin.svg",
    "src/app/opengraph-image.tsx",
    "src/app/[module]/opengraph-image.tsx",
    "public/brand/celestial-armillary-day.jpg",
    "public/brand/celestial-armillary-night.jpg",
    "public/brand/iching-plum-day.jpg",
    "public/brand/iching-plum-night.jpg",
    "public/brand/tarot-tree-day.jpg",
    "public/brand/tarot-tree-night.jpg",
    "public/brand/fengshui-mountain-day.jpg",
    "public/brand/fengshui-mountain-night.jpg",
  ];
  for (const rel of requiredBrandAssets) {
    assert.ok(fs.existsSync(path.join(process.cwd(), rel)), `Missing CIS v5.0 brand asset: ${rel}`);
  }

  // Verify OG images use the authentic Enso-Taiji SVG path rather than legacy single-char box
  const rootOg = fs.readFileSync(path.join(process.cwd(), "src/app/opengraph-image.tsx"), "utf8");
  const modOg = fs.readFileSync(path.join(process.cwd(), "src/app/[module]/opengraph-image.tsx"), "utf8");
  assert.ok(rootOg.includes("M 35.69 14.90"), "Root OG image must render official Enso-Taiji Pivot Mark SVG");
  assert.ok(modOg.includes("M 35.69 14.90") && modOg.includes("generateStaticParams"), "Module OG image must statically prerender Enso-Taiji cards");

  // Verify layout registers /favicon.svg
  const layoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/layout.tsx"), "utf8");
  assert.ok(layoutSrc.includes("/favicon.svg"), "layout.tsx must register /favicon.svg");

  // Verify BRAND_CIS.md includes CIS v5.0 BI & Cross-platform sections
  const cisSrc = fs.readFileSync(path.join(process.cwd(), "BRAND_CIS.md"), "utf8");
  assert.ok(cisSrc.includes("CIS v5.0") && cisSrc.includes("BI 行為識別") && cisSrc.includes("genshu-lockup-yang.svg"), "BRAND_CIS.md must include CIS v5.0 BI & SVG asset guidelines");

  // Verify PaywallGate & PricingModal CIS v5.0 alignment & zero-clipping layout
  const paywallSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/PaywallGate.tsx"), "utf8");
  assert.ok(paywallSrc.includes("BrandEmblem") && paywallSrc.includes("PRICING_PLANS"), "PaywallGate must use BrandEmblem & dynamic PRICING_PLANS");
  assert.equal(paywallSrc.includes("max-h-[360px]"), false, "PaywallGate must not clip unlock card with fixed max-h-[360px]");

  const checkoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/api/checkout/route.ts"), "utf8");
  assert.ok(checkoutSrc.includes("深度覺察版 Pro") && checkoutSrc.includes("顧問旗艦版 Master"), "checkout API must use official CIS tier names");
});

await test("49. Next-Gen Computational Metaphysics Phase 1: 6D Prior Vector, Conjugate Bayesian Living-Chart, Softmax Weights & Anti-Barnum Audit", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
    computeAntiBarnumDiscriminability,
    buildPhase1DecisionGuardrails,
    BEHAVIOR_AXES,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");

  const samples = [
    { name: "甲子男", date: "1984-02-14", time: "08:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
    { name: "庚午女", date: "1990-07-22", time: "21:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
    { name: "丙寅男", date: "1986-11-05", time: "14:40", gender: "male", city: "高雄", longitude: 120.31, latitude: 22.62, targetYear: 2026 },
    { name: "癸酉女", date: "1993-04-18", time: "03:20", gender: "female", city: "台中", longitude: 120.68, latitude: 24.14, targetYear: 2026 },
    { name: "戊辰男", date: "1988-09-29", time: "18:55", gender: "male", city: "東京", longitude: 139.69, latitude: 35.68, targetYear: 2026 },
    { name: "乙亥女", date: "1995-12-11", time: "11:05", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
  ];

  const priors = samples.map((s) => extractTenSystemPriorVector(runUnifiedAnalysis(s)));
  for (const pr of priors) {
    assert.ok(pr.consensusScore >= 25 && pr.consensusScore <= 96, "Consensus score in valid range");
    assert.equal(Object.keys(pr.vector).length, 6, "Must output 6D behavior vector");
    for (const ax of BEHAVIOR_AXES) {
      assert.ok(pr.vector[ax.id] >= 15 && pr.vector[ax.id] <= 92, `Axis ${ax.id} prior in valid range`);
    }
  }

  // Anti-Barnum discriminability across 6 distinct birth charts
  const audit = computeAntiBarnumDiscriminability(priors);
  assert.equal(audit.sampleCount, 6);
  assert.equal(audit.pairCount, 15);
  assert.ok(audit.passed, `Anti-Barnum audit must pass (MAD=${audit.meanAbsoluteDivergence}, cosDist=${audit.meanCenteredCosineDistance})`);

  // Conjugate Normal-Normal Bayesian update shrinks uncertainty & shifts posterior toward observation
  const baseLiving = computeBayesianLivingChart(priors[0], {});
  const calLiving = computeBayesianLivingChart(priors[0], {
    psychometricSelfScores: { O: 88, C: 32, E: 82, A: 40, S: 75, R: 86 },
    milestoneEvents: [
      { id: "e1", year: 2023, title: "創業轉折", domain: "career", valence: 2, intensity: 5 },
      { id: "e2", year: 2024, title: "財務回撤", domain: "wealth", valence: -1, intensity: 4 },
    ],
  });
  assert.equal(baseLiving.calibrationStatus, "prior_only");
  assert.equal(calLiving.calibrationStatus, "living_calibrated");
  assert.ok(calLiving.overallConfidencePct > baseLiving.overallConfidencePct, "Calibrated posterior confidence must exceed prior-only");
  assert.ok(calLiving.axes.O.posteriorStd < calLiving.axes.O.priorStd, "Posterior std must strictly decrease after observation");

  // Softmax adapted weights must sum to ~1.0
  const weightSum = calLiving.systemWeights.reduce((acc, s) => acc + s.adaptedWeight, 0);
  assert.ok(Math.abs(weightSum - 1) < 0.02, `Softmax weights must sum to ~1.0 (got ${weightSum})`);

  // Dual-clock counterfactual guardrail preview
  const preview = buildPhase1DecisionGuardrails(calLiving, 35, "entrepreneurship");
  assert.ok(preview.guardrails.length >= 3 && preview.cbtReframePrompt.includes("CBT"), "Must return CBT reframe & guardrails");

  // Verify standalone /living-chart route & architecture spec doc exist
  assert.ok(fs.existsSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md")), "Architecture spec doc must exist");
  assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/LivingChartLabPanel.tsx")), "Standalone LivingChartLabPanel must exist");
  const { getStudioRouteBySlug } = await import("../src/lib/seoRoutes.ts");
  assert.equal(getStudioRouteBySlug("living-chart")?.tab, "living-chart", "/living-chart route must resolve to living-chart tab");
});

await test("50. Computational Metaphysics v2.0: Prior-Initialized IRT/CAT, ECR-R Attachment, Cosinor OLS & SCM DoWhy Refutation", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
    fitCosinorRhythm,
    buildScmCounterfactualAnalysis,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");
  const {
    evaluateCatSession,
    evaluateAttachmentMini,
    IRT_CAT_ITEM_BANK,
  } = await import("../src/lib/engines/adaptivePsychometricsEngine.ts");

  assert.equal(IRT_CAT_ITEM_BANK.length, 30, "IRT/CAT bank must contain 30 calibrated items (5 per axis)");

  const analysis = runUnifiedAnalysis({
    name: "測試者",
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const prior = extractTenSystemPriorVector(analysis);

  // 1) IRT/CAT adaptive simulation: SE must monotonically decrease & terminate <= 12 items
  let responses = [];
  let session = evaluateCatSession(prior, responses, { maxItems: 12, seThreshold: 0.48 });
  const initialMeanSe = session.meanSe;
  assert.ok(session.nextItem !== null && session.nextItemFisherInfo > 0, "Initial CAT must pick positive Fisher Info item");

  while (!session.isComplete && session.nextItem) {
    responses = [...responses, { itemId: session.nextItem.id, rawChoice: 4 }];
    session = evaluateCatSession(prior, responses, { maxItems: 12, seThreshold: 0.48 });
  }
  assert.ok(session.isComplete && session.totalAnswered <= 12, "CAT must complete within maxItems");
  assert.ok(session.meanSe < initialMeanSe, `CAT mean SE must decrease (${session.meanSe} < ${initialMeanSe})`);

  // 2) ECR-R 4 Bartholomew styles classification
  const sec = evaluateAttachmentMini({ ATT1: 1, ATT2: 1, ATT3: 5, ATT4: 1, ATT5: 1, ATT6: 5 });
  const anx = evaluateAttachmentMini({ ATT1: 5, ATT2: 5, ATT3: 1, ATT4: 1, ATT5: 1, ATT6: 5 });
  const avo = evaluateAttachmentMini({ ATT1: 1, ATT2: 1, ATT3: 5, ATT4: 5, ATT5: 5, ATT6: 1 });
  const fea = evaluateAttachmentMini({ ATT1: 5, ATT2: 5, ATT3: 1, ATT4: 5, ATT5: 5, ATT6: 1 });
  assert.equal(sec?.styleId, "secure");
  assert.equal(anx?.styleId, "anxious");
  assert.equal(avo?.styleId, "avoidant");
  assert.equal(fea?.styleId, "fearful");

  // 3) Cosinor OLS exact recovery on synthetic wave: E(t) = 70 + 15 * cos(2*pi*t/7 - pi/2)
  const w = (2 * Math.PI) / 7;
  const synthetic = [0, 1, 2, 3, 4, 5, 6].map((d) => ({
    id: `d${d}`,
    dayIndex: d,
    energy: 70 + 15 * Math.cos(w * d - Math.PI / 2),
  }));
  const cos = fitCosinorRhythm(synthetic, 7);
  assert.equal(cos.status, "fitted");
  assert.ok(Math.abs(cos.mesor - 70) < 0.5, `Cosinor MESOR recovery error too large: ${cos.mesor}`);
  assert.ok(Math.abs(cos.amplitude - 15) < 0.5, `Cosinor amplitude recovery error too large: ${cos.amplitude}`);
  assert.ok(cos.rSquared > 0.99, `Cosinor R^2 on noiseless wave must be ~1.0 (got ${cos.rSquared})`);

  // 4) SCM Counterfactual & DoWhy-style Refutation sensitivity
  const living = computeBayesianLivingChart(prior, { psychometricSelfScores: session.scores0to100 });
  const scm = buildScmCounterfactualAnalysis(living, 75, "entrepreneurship", cos);
  assert.ok(scm.assumptions.length >= 3, "SCM must state >= 3 explicit causal assumptions");
  assert.ok(scm.ateWithGuardrail > 0 && scm.expectedOutcomeGuarded > scm.expectedOutcomeImpulse, "CBT guardrail intervention must show positive ATE");
  assert.ok(scm.unobservedConfounderFlipThreshold > 0, "Must compute unobserved confounder flip threshold");

  const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
  assert.ok(docSrc.includes("v2.0") && docSrc.includes("Cosinor") && docSrc.toLowerCase().includes("dowhy"), "Architecture doc must reflect v2.0 upgrades");
});


await test("51. NS-CM v5.0 Experimental Neuro-Symbolic & Modern Psychology Lab Engine", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");
  const {
    computeElementFlowAndYongShen,
    computeZiWeiSihuaGraph,
    computeBirthTimeSensitivity,
    computeDempsterShaferFusion,
    evaluateModernPsychologyV4,
  } = await import("../src/lib/engines/neuroSymbolicLabEngine.ts");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });

  // 1) BaZi Coupled Element Flow & 4-Layer YongShen
  const baziAudit = computeElementFlowAndYongShen(analysis);
  assert.equal(baziAudit.flowRows.length, 5, "Must output 5 element flow rows");
  const postSum = baziAudit.flowRows.reduce((acc, r) => acc + r.postFlowPct, 0);
  assert.ok(Math.abs(postSum - 100) < 1.0, `Post-flow element percentages must sum ~100 (got ${postSum})`);
  assert.ok(baziAudit.fourLayerYongShen.tiaoHou.elements.length >= 1, "TiaoHou layer must be populated");
  assert.ok(baziAudit.provenance.length >= 2, "Must emit BaZi provenance nodes");

  // 2) ZiWei 12-Palace Signed Directed Sihua Multigraph
  const zwGraph = computeZiWeiSihuaGraph(analysis);
  assert.ok(zwGraph.edges.length >= 24, `ZiWei Sihua multigraph must emit >=24 directed edges (got ${zwGraph.edges.length})`);
  assert.ok(
    zwGraph.topPressurePalace.pressureInterval[0] <= zwGraph.topPressurePalace.pressureInterval[1],
    "Annotated pressure interval [l, u] must satisfy l <= u"
  );

  // 3) Birth-Time Perturbation Invariance Sweep
  const sens = computeBirthTimeSensitivity(analysis, 60);
  assert.equal(sens.features.length, 4, "Must evaluate 4 birth-time features");
  assert.ok(sens.overallInvariance >= 0 && sens.overallInvariance <= 100, "Invariance must be in [0, 100]");

  // 4) Dempster-Shafer Conflict-Preserving Fusion
  const ds = computeDempsterShaferFusion(analysis);
  assert.ok(ds.conflictMassK >= 0 && ds.conflictMassK < 1, `Conflict mass K must be in [0, 1) (got ${ds.conflictMassK})`);
  assert.ok(Math.abs(ds.combinedBelief + ds.combinedDisbelief + ds.combinedUncertainty - 1) < 0.05, "DS masses must sum ~1");

  // 5) Modern Psychology v4.0 (HEXACO + Schwartz + SDT/JD-R + Schema/ACT + Safety)
  const prior = extractTenSystemPriorVector(analysis);
  const living = computeBayesianLivingChart(prior, {});
  const psych = evaluateModernPsychologyV4({
    livingVector: living.posteriorVector,
    honestyHumility: 75,
    primaryValue: "autonomy",
    exhaustion: 5,
    cynicism: 5,
    autonomyScore: 1,
    topPressurePalaceName: zwGraph.topPressurePalace.palaceName,
  });
  assert.ok(psych.valueAlignmentPct >= 0 && psych.valueAlignmentPct <= 100, "Value alignment must be 0..100");
  assert.equal(psych.burnoutClassification, "結構性倦怠預警（非命格問題）", "High exhaustion/cynicism + low autonomy must trigger burnout warning");
  assert.equal(psych.safetyAlertTriggered, true, "Extreme distress state must trigger regional safety alert");
  assert.ok(psych.regionalSafetyResources.some((r) => r.phone === "1925"), "Must include Taiwan 1925 safety hotline");
});


await test("52. NS-CM v6.0 Bio-Psycho-Cultural Anthropology, Worldline Simulator & Bayesian Birth Rectification", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const { extractTenSystemPriorVector, computeBayesianLivingChart } = await import(
    "../src/lib/engines/computationalMetaphysicsEngine.ts"
  );
  const {
    computeCulturalEcosystemMatch,
    computeAnthropologicalLifeStage,
    computeWorldlineBranches,
    computeWuYunLiuQiRhythm,
    computeBayesianBirthRectification,
  } = await import("../src/lib/engines/neuroSymbolicLabEngine.ts");
  const { CULTURAL_HUB_DB, ANTHROPOLOGICAL_LIFE_STAGES, MORAL_FOUNDATIONS_DB } = await import(
    "../src/lib/data/anthropologyPsychMetaphysicsDb.ts"
  );

  assert.equal(CULTURAL_HUB_DB.length, 12, "Cultural Hub DB must contain 12 global ecosystems");
  assert.ok(ANTHROPOLOGICAL_LIFE_STAGES.length >= 7, "Life-stage DB must cover full lifespan");
  assert.equal(MORAL_FOUNDATIONS_DB.length, 6, "Moral Foundations DB must cover 6 foundations");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

  const cult = computeCulturalEcosystemMatch(living.posteriorVector, 75);
  assert.equal(cult.topMatches.length, 3, "Must return top 3 cultural hub matches");
  assert.ok(cult.topMatches[0].matchScore >= cult.contrastHub.matchScore, "Top match must outrank contrast hub");

  const stage = computeAnthropologicalLifeStage(analysis, living.posteriorVector);
  assert.equal(stage.age, 38, "1988 -> 2026 must compute age 38");
  assert.equal(stage.topMoralFoundations.length, 2, "Must extract top 2 moral foundations");

  const wl = computeWorldlineBranches(analysis, living.posteriorVector, "side_hustle");
  assert.equal(wl.branches.length, 3, "Worldline simulator must output 3 parallel branches");
  assert.equal(wl.branches.filter((b) => b.recommendedTag).length, 1, "Exactly 1 branch must be recommended");

  const wy = computeWuYunLiuQiRhythm(2026, "木");
  assert.equal(wy.ganZhiYear, "丙午年", "2026 must map to 丙午年");
  assert.equal(wy.suiYun, "水運太過", "丙 year must map to 水運太過");

  const rect = computeBayesianBirthRectification(analysis, {
    majorChangeBefore30: "yes",
    stressStyle: "outward",
    achievementSource: "social_network",
  });
  assert.equal(rect.slots.length, 3, "Birth rectification must evaluate 3 adjacent Shichen slots");
  const pctSum = rect.slots.reduce((acc, s) => acc + s.posteriorPct, 0);
  assert.equal(pctSum, 100, `Posterior probabilities must sum to 100 (got ${pctSum})`);
});


await test("53. Daily Rotating EMA Pulse (21-Day Bank), Precision Convergence & PWA Notification SW", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const {
    DAILY_EMA_QUESTION_BANK,
    getTodayEmaQuestion,
    computeDailyEmaPrecision,
  } = await import("../src/lib/engines/dailyEmaPulseEngine.ts");

  assert.equal(DAILY_EMA_QUESTION_BANK.length, 21, "Daily EMA bank must have 21 rotating questions");
  const uniqueIds = new Set(DAILY_EMA_QUESTION_BANK.map((q) => q.id));
  assert.equal(uniqueIds.size, 21, "All 21 daily EMA question IDs must be unique");

  const q1 = getTodayEmaQuestion("2026-12-14", []);
  const q2 = getTodayEmaQuestion("2026-12-14", [q1.id]);
  assert.notEqual(q1.id, q2.id, "Answered question must rotate to a different unanswered question");

  const p0 = computeDailyEmaPrecision([]);
  const p7 = computeDailyEmaPrecision(
    Array.from({ length: 7 }, (_, i) => ({
      dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
      questionId: DAILY_EMA_QUESTION_BANK[i].id,
      axis: DAILY_EMA_QUESTION_BANK[i].axis,
      score: 4,
      answeredAt: new Date().toISOString(),
    }))
  );
  const p21 = computeDailyEmaPrecision(
    Array.from({ length: 21 }, (_, i) => ({
      dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
      questionId: DAILY_EMA_QUESTION_BANK[i].id,
      axis: DAILY_EMA_QUESTION_BANK[i].axis,
      score: 4,
      answeredAt: new Date().toISOString(),
    }))
  );

  assert.ok(p7.precisionPct > p0.precisionPct, "7-day precision must exceed Day 0 baseline");
  assert.ok(p21.precisionPct > p7.precisionPct, "21-day precision must exceed 7-day precision");
  assert.equal(p7.streakDays, 7, "Consecutive 7-day entries must yield streakDays = 7");

  const swSrc = fs.readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
  assert.ok(swSrc.includes("notificationclick") && swSrc.includes("/living-chart"), "sw.js must handle notificationclick to /living-chart");
});


await test("54. Idiographic N=1 Continuous-Time Dynamics, EMA QC, Solar-Term Pixels, Life-Line Overlay & VAPID Web Push", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    computeIdiographicDynamics,
    buildSolarTermPixelGrid,
    computeLifeLineOverlay,
  } = await import("../src/lib/engines/idiographicDynamicsEngine.ts");

  // 1) Continuous-time carryover & EMA quality control
  const sampleEntries = [
    { dateKey: "2026-12-01", questionId: "ema_01", axis: "E", score: 2, answeredAt: "2026-12-01T12:00:00Z" },
    { dateKey: "2026-12-02", questionId: "ema_02", axis: "S", score: 3, answeredAt: "2026-12-02T12:00:00Z" },
    { dateKey: "2026-12-04", questionId: "ema_03", axis: "O", score: 4, answeredAt: "2026-12-04T12:00:00Z" },
    { dateKey: "2026-12-05", questionId: "ema_04", axis: "C", score: 5, answeredAt: "2026-12-05T12:00:00Z" },
    { dateKey: "2026-12-06", questionId: "ema_05", axis: "A", score: 4, answeredAt: "2026-12-06T12:00:00Z" },
    { dateKey: "2026-12-06_p1", questionId: "ema_06", axis: "R", score: 5, answeredAt: "2026-12-06T12:05:00Z" },
  ];
  const dyn = computeIdiographicDynamics(sampleEntries);
  assert.equal(dyn.qc.validDailyCount, 5, "Must isolate 5 valid daily check-ins from practice entry");
  assert.equal(dyn.qc.practiceCount, 1, "Must count 1 practice entry separately");
  assert.equal(dyn.qc.lowVarianceFlag, false, "Varied entries must not trigger lowVarianceFlag");
  assert.ok(dyn.recoveryHalfLifeDays >= 0.4 && dyn.recoveryHalfLifeDays <= 8.0, "Recovery half-life must be within valid bounds");

  const flatEntries = Array.from({ length: 5 }, (_, i) => ({
    dateKey: `2026-12-0${i + 1}`,
    questionId: `ema_0${i + 1}`,
    axis: "E",
    score: 3,
    answeredAt: `2026-12-0${i + 1}T12:00:00Z`,
  }));
  assert.equal(computeIdiographicDynamics(flatEntries).qc.lowVarianceFlag, true, "Identical 5-day scores must trigger lowVarianceFlag");

  // 2) Solar-Term Pixel Grid
  const pixels = buildSolarTermPixelGrid(sampleEntries, new Date("2026-12-14T00:00:00Z"), 28);
  assert.equal(pixels.length, 28, "Must render 28-day pixel grid");
  assert.ok(pixels.some((c) => c.solarTermTag === "大雪"), "28-day grid ending Dec 14 must include 大雪 solar term");

  // 3) Life-Line x DaYun Overlay
  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const overlay = computeLifeLineOverlay(analysis, {});
  assert.equal(overlay.points.length, 6, "Life-Line overlay must have 6 age checkpoints");
  assert.ok(overlay.pearsonR >= -1 && overlay.pearsonR <= 1, "Pearson r must be in [-1, 1]");

  // 4) VAPID Web Push SW listener & API route existence
  const swSrc = fs.readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
  assert.ok(swSrc.includes('addEventListener("push"'), "sw.js must listen for Web Push background events");
  const pushRoutePath = path.join(process.cwd(), "src/app/api/push/subscribe/route.ts");
  assert.ok(fs.existsSync(pushRoutePath), "VAPID /api/push/subscribe route must exist");
});


// Test #55: NS-CM v7.0 (v8.9) — WuYun LiuQi Classical Formula, IRT Adaptive EMA, Active Inference & Frozen-Forecast Brier Ledger
await test("55. NS-CM v7.0 (v8.9) IRT-EMA + Active Inference + Frozen-Forecast Ledger + WuYun Formula", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const { computeWuYunLiuQiRhythm } = await import("../src/lib/engines/neuroSymbolicLabEngine.ts");
  const { selectAdaptiveEmaQuestion } = await import("../src/lib/engines/dailyEmaPulseEngine.ts");
  const { computeActiveInferenceCompass } = await import("../src/lib/engines/activeInferenceCausalEngine.ts");
  const {
    createFrozenForecastBatch,
    computeBrierCalibration,
  } = await import("../src/lib/engines/forecastAuditLedger.ts");

  // 1) WuYun LiuQi 2026 Bing-Wu classical formula verification
  const wuyun2026 = computeWuYunLiuQiRhythm(2026, "火");
  assert.equal(wuyun2026.ganZhiYear, "丙午年");
  assert.equal(wuyun2026.suiYun, "水運太過");
  assert.equal(wuyun2026.siTian, "少陰君火司天");
  assert.equal(wuyun2026.zaiQuan, "陽明燥金在泉");
  assert.ok(wuyun2026.classicalFormulaNote.includes("丙辛化水"), "Must explain 丙辛化水 formula");
  assert.equal(wuyun2026.ruleProvenanceCode, "WYLQ-SW-丙午");

  // 2) IRT Adaptive EMA selection prioritizes unobserved axis
  const skewedEntries = [
    { dateKey: "2026-12-10", questionId: "ema_01", axis: "E", score: 4, answeredAt: "2026-12-10T12:00:00Z" },
    { dateKey: "2026-12-11", questionId: "ema_09", axis: "E", score: 4, answeredAt: "2026-12-11T12:00:00Z" },
    { dateKey: "2026-12-12", questionId: "ema_14", axis: "E", score: 4, answeredAt: "2026-12-12T12:00:00Z" },
  ];
  const sel = selectAdaptiveEmaQuestion("2026-12-14", skewedEntries, 0);
  assert.notEqual(sel.question.axis, "E", "IRT selector should prioritize unobserved axis over heavily sampled E");
  assert.ok(sel.uncertaintyReductionPct >= 5 && sel.uncertaintyReductionPct <= 26, "Uncertainty reduction % must be bounded");
  assert.ok(sel.ruleCode.startsWith("EMA-IRT-"), "Rule code must have EMA-IRT prefix");

  // 3) Active Inference & Counterfactual Causal Refutation
  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const vec = { O: 74, C: 66, E: 62, A: 68, S: 58, R: 70 };
  const compass = computeActiveInferenceCompass(analysis, vec, 1.8);
  assert.equal(compass.epistemicPct + compass.pragmaticPct, 100, "Epistemic + Pragmatic must sum to 100%");
  assert.equal(
    compass.causalDecomposition.environmentTailwindPct + compass.causalDecomposition.personalLeveragePct,
    100,
    "Confounder + Treatment must sum to 100%",
  );
  assert.ok(compass.provenanceTags.length >= 3, "Must output at least 3 provenance tags");

  // 4) Frozen-Forecast Audit Ledger & Brier Calibration
  const batch = createFrozenForecastBatch(analysis, vec, "2026-12", "2026-12-01T00:00:00Z");
  assert.ok(batch.fingerprint.startsWith("GS-"), "Fingerprint must start with GS-");
  assert.equal(batch.items.length, 3, "Monthly forecast batch must contain 3 falsifiable claims");
  batch.items[0].outcome = 1;
  batch.items[1].outcome = 0.5;
  batch.items[2].outcome = 1;
  const cal = computeBrierCalibration([batch]);
  assert.equal(cal.totalScored, 3);
  assert.ok(cal.brierScore !== null && cal.brierScore >= 0 && cal.brierScore <= 1, "Brier score must be in [0, 1]");
});


// Test #56: NS-CM v8.0 (v9.9) — Adaptive Conformal Prediction (MAPIE), Page-Hinkley/ADWIN Changepoint (river), Contextual Action Bandit (MABWiser) & 6D Keystone Network (bootnet)
await test("56. NS-CM v8.0 (v9.9) Conformal ACI + Page-Hinkley CPD + Contextual UCB1 Bandit + 6D Keystone Network", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");
  const {
    computeConformalForecastBand,
    detectLifeRegimeChangepoints,
    createEmptyBanditState,
    recordBanditFeedback,
    recommendContextualBanditAction,
    computeSixDimKeystoneNetwork,
  } = await import("../src/lib/engines/nsCmV8DecisionEngine.ts");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

  // 1) Adaptive Conformal Prediction (cold-start vs empirical ACI & monotonicity)
  const coldBand = computeConformalForecastBand(living, [], [], 0.1);
  assert.equal(coldBand.mode, "prior_bootstrap");
  assert.ok(coldBand.lowerBound <= coldBand.pointEstimate && coldBand.pointEstimate <= coldBand.upperBound, "Point estimate must lie inside conformal bounds");

  const steadyEma = Array.from({ length: 8 }, (_, i) => ({
    dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
    questionId: `ema_0${i + 1}`,
    axis: "E",
    score: i < 4 ? 3 : 4,
    answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
  }));
  const emp90 = computeConformalForecastBand(living, steadyEma, [], 0.1);
  const emp75 = computeConformalForecastBand(living, steadyEma, [], 0.25);
  assert.equal(emp90.mode, "empirical_aci");
  assert.equal(emp90.calibrationCount, 8);
  assert.ok(emp90.halfWidth >= emp75.halfWidth, `90% conformal half-width (${emp90.halfWidth}) must be >= 75% half-width (${emp75.halfWidth})`);

  // 2) Online Changepoint Detection (synthetic upward step shift must trigger Page-Hinkley / ADWIN)
  const stepShiftEma = [
    { dateKey: "2026-12-01", questionId: "ema_01", axis: "E", score: 1, answeredAt: "2026-12-01T12:00:00Z" },
    { dateKey: "2026-12-02", questionId: "ema_02", axis: "S", score: 1, answeredAt: "2026-12-02T12:00:00Z" },
    { dateKey: "2026-12-03", questionId: "ema_03", axis: "C", score: 1, answeredAt: "2026-12-03T12:00:00Z" },
    { dateKey: "2026-12-04", questionId: "ema_04", axis: "O", score: 5, answeredAt: "2026-12-04T12:00:00Z" },
    { dateKey: "2026-12-05", questionId: "ema_05", axis: "E", score: 5, answeredAt: "2026-12-05T12:00:00Z" },
    { dateKey: "2026-12-06", questionId: "ema_06", axis: "S", score: 5, answeredAt: "2026-12-06T12:00:00Z" },
    { dateKey: "2026-12-07", questionId: "ema_07", axis: "R", score: 5, answeredAt: "2026-12-07T12:00:00Z" },
  ];
  const cpdShift = detectLifeRegimeChangepoints(analysis, stepShiftEma);
  assert.equal(cpdShift.emaShiftDetected, true, "Sharp step change (1->5) must trigger Page-Hinkley/ADWIN changepoint");
  assert.equal(cpdShift.emaShiftDirection, "upward");
  assert.ok(cpdShift.emaShiftDateKey !== null, "Detected changepoint must carry dateKey");

  // 3) Contextual Multi-Armed Action Bandit (feedback must lift posterior success rate)
  let store = createEmptyBanditState();
  const initialRec = recommendContextualBanditAction(analysis, living.posteriorVector, store);
  assert.equal(initialRec.arms.length, 5, "Bandit must evaluate 5 micro-intervention arms");
  assert.equal(initialRec.arms.filter((a) => a.isTopPick).length, 1, "Exactly 1 arm must be marked isTopPick");

  const targetArmId = initialRec.arms[initialRec.arms.length - 1].armId;
  const beforePct = initialRec.arms.find((a) => a.armId === targetArmId).posteriorSuccessPct;
  for (let k = 0; k < 5; k++) {
    store = recordBanditFeedback(store, initialRec.contextRegime, targetArmId, true);
  }
  const afterRec = recommendContextualBanditAction(analysis, living.posteriorVector, store);
  const afterPct = afterRec.arms.find((a) => a.armId === targetArmId).posteriorSuccessPct;
  assert.ok(afterPct > beforePct, `5 positive feedbacks must lift posterior success rate (${beforePct}% -> ${afterPct}%)`);

  // 4) 6D Psychological Network & Expected-Influence Centrality
  const net = computeSixDimKeystoneNetwork(living);
  assert.equal(net.nodes.length, 6, "Network must contain all 6 Living-Chart axes");
  assert.equal(net.nodes.filter((n) => n.isKeystone).length, 1, "Exactly 1 axis must be the Keystone Leverage Axis");
  assert.ok(net.edges.length >= 4, "Regularized 6D network must preserve >= 4 meaningful partial-correlation edges");
  assert.equal(net.nodes[0].axisId, net.keystoneNode.axisId, "Nodes must be sorted descending by Expected Influence");

  const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
  assert.ok(docSrc.includes("NS-CM v8.0") && docSrc.includes("MAPIE") && docSrc.includes("mabwiser"), "Architecture doc must document NS-CM v8.0 GitHub references");
});


// Test #57: NS-CM v9.0 (v9.11) — tigramite PCMCI+ Lagged Causal Discovery, CausalImpact BSTS, EconML CATE Uplift & BoTorch Robust Pareto MVaR
await test("57. NS-CM v9.0 (v9.11) tigramite PCMCI+ + CausalImpact BSTS + DML CATE + BoTorch Robust Pareto MVaR", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");
  const {
    discoverTemporalCausalGraph,
    evaluateCausalImpactEvent,
    estimateHeterogeneousUplift,
    computeRobustParetoWorldlines,
  } = await import("../src/lib/engines/nsCmV9FrontierEngine.ts");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

  // 1) N=1 Lagged Temporal Causal Discovery (preview vs >=7-day empirical stream)
  const previewGraph = discoverTemporalCausalGraph([], living);
  assert.equal(previewGraph.mode, "prior_seeded_preview");
  assert.ok(previewGraph.edges.length >= 3, "Preview causal graph must emit >= 3 lagged edges");

  const tenDayEma = Array.from({ length: 10 }, (_, i) => ({
    dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
    questionId: `ema_${String((i % 21) + 1).padStart(2, "0")}`,
    axis: i % 2 === 0 ? "S" : "E",
    score: (i % 4) + 2,
    answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
  }));
  const empGraph = discoverTemporalCausalGraph(tenDayEma, living);
  assert.equal(empGraph.mode, "empirical_stream");
  assert.equal(empGraph.dayCount, 10);

  // 2) CausalImpact BSTS Counterfactual Evaluation
  const ciReport = evaluateCausalImpactEvent(analysis, { 35: 88, 45: 90 }, 3);
  assert.equal(ciReport.series.length, 6, "CausalImpact series must cover all 6 age checkpoints");
  assert.ok(ciReport.series.every((pt) => pt.ciLower <= pt.counterfactual && pt.counterfactual <= pt.ciUpper), "Counterfactual must lie inside [ciLower, ciUpper]");
  assert.ok(ciReport.posteriorTailProb > 0 && ciReport.posteriorTailProb <= 0.5, "Posterior tail prob must be in (0, 0.5]");

  // 3) Heterogeneous Treatment Effects (DML / CATE)
  const cate = estimateHeterogeneousUplift(analysis, living);
  assert.equal(cate.strategies.length, 4, "Must evaluate 4 candidate strategies");
  assert.equal(cate.strategies.filter((s) => s.isOptimalPolicy).length, 1, "Exactly 1 strategy must be marked optimal");
  assert.ok(cate.strategies.every((s) => s.ciLower <= s.cateUpliftPts && s.cateUpliftPts <= s.ciUpper), "CATE point estimate must lie inside CI");

  // 4) Multi-Objective Robust Pareto Frontier (BoTorch MVaR)
  const pareto = computeRobustParetoWorldlines(analysis, living);
  assert.equal(pareto.portfolios.length, 7, "Must evaluate 7 strategy portfolios");
  assert.ok(pareto.paretoFront.length >= 2, "Pareto frontier must contain >= 2 non-dominated solutions");
  assert.equal(pareto.portfolios.filter((x) => x.isKneePick).length, 1, "Exactly 1 Pareto knee pick must be selected");
  assert.ok(pareto.kneePoint.isParetoOptimal, "Knee pick must belong to the non-dominated Pareto front");

  const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
  assert.ok(docSrc.includes("NS-CM v9.0") && docSrc.includes("tigramite") && docSrc.includes("CausalImpact") && docSrc.includes("EconML") && docSrc.includes("botorch"), "Architecture doc must document NS-CM v9.0 GitHub benchmarks");
});


// Test #58: NS-CM v10.0 — Craniofacial Social Lens, FACS/EAR Fatigue & Dual-Band POS rPPG
await test("58. NS-CM v10.0 Craniofacial Lens + FACS/EAR Glare Guard + Dual-Band POS rPPG", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractTenSystemPriorVector,
    computeBayesianLivingChart,
  } = await import("../src/lib/engines/computationalMetaphysicsEngine.ts");
  const {
    computeCraniofacialSocialLens,
    computeFacsAllostaticLoad,
    extractPosRppgVitals,
    fuseFacialWithLivingChart,
  } = await import("../src/lib/engines/facialBioSignalEngine.ts");

  // 1) Craniofacial social lens
  const lens = computeCraniofacialSocialLens({
    upperZonePx: 100,
    middleZonePx: 102,
    lowerZonePx: 98,
    bizygomaticWidthPx: 280,
    upperFaceHeightPx: 140,
    bilateralAsymmetryPct: 3.0,
  });
  assert.equal(lens.fwhr, 2.0);
  assert.equal(lens.firstImpressionArchetype, "高氣場主導型濾鏡");

  // 2) FACS + EAR/PERCLOS fatigue & glare guard
  const fatigued = computeFacsAllostaticLoad({
    au4BrowLowerer: 0.7,
    au6CheekRaiser: 0.1,
    au12LipCornerPuller: 0.65,
    au15LipCornerDepressor: 0.5,
    jawClench: 0.6,
    earSamples: [0.18, 0.19, 0.17, 0.28, 0.18, 0.19],
    ambientGlareFlag: false,
  });
  assert.equal(fatigued.eyeFatigueLevel, "high_fatigue");
  assert.ok(fatigued.duchenneMaskingPct >= 50, "Smile without cheek raiser must flag Duchenne masking");

  const glareSafe = computeFacsAllostaticLoad({
    au4BrowLowerer: 0.1,
    au6CheekRaiser: 0.5,
    au12LipCornerPuller: 0.5,
    au15LipCornerDepressor: 0.1,
    jawClench: 0.1,
    earSamples: [0.16, 0.17, 0.16, 0.17],
    ambientGlareFlag: true,
  });
  assert.equal(glareSafe.glareGuardTriggered, true);
  assert.equal(glareSafe.perclosPct, 0, "Glare guard must suppress false PERCLOS drop");

  // 3) Dual-band POS rPPG recovery (68 BPM = 1.133 Hz, 15 breaths/min = 0.25 Hz)
  const fps = 30;
  const frames = Array.from({ length: fps * 10 }, (_, t) => {
    const sec = t / fps;
    const pulse = Math.sin(2 * Math.PI * 1.133 * sec);
    const breath = Math.sin(2 * Math.PI * 0.25 * sec);
    return {
      r: 190 + 0.5 * pulse + 0.3 * breath,
      g: 145 + 1.5 * pulse + 1.2 * breath,
      b: 125 + 0.4 * pulse + 0.2 * breath,
    };
  });
  const vitals = extractPosRppgVitals(frames, fps);
  assert.equal(vitals.qualityStatus, "valid");
  assert.ok(Math.abs(vitals.heartRateBpm - 68) <= 3, `Expected ~68 BPM, got ${vitals.heartRateBpm}`);
  assert.ok(Math.abs(vitals.respiratoryRateBpm - 15) <= 2, `Expected ~15 breaths/min, got ${vitals.respiratoryRateBpm}`);

  // Low-frame / noisy rejection
  const shortVitals = extractPosRppgVitals(frames.slice(0, 60), fps);
  assert.equal(shortVitals.qualityStatus, "low_signal_quality");
  assert.equal(shortVitals.heartRateBpm, null);

  // 4) Multimodal fusion
  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });
  const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});
  const fusion = fuseFacialWithLivingChart(living, lens, fatigued, vitals);
  assert.ok(fusion.selfReportTrustWeight < 0.85, "High Duchenne masking must downweight self-report trust");
});


// Test #59: Metaphysics-First Living Core Engine (Five-Element Qi, Ten-God Tension, Four-Layer YongShen Calibration)
await test("59. Metaphysics-First Living Core: Five Elements, Ten Gods & Sensor-Driven YongShen Shift", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    extractMetaphysicalPriorState,
    updateMetaphysicalLivingState,
  } = await import("../src/lib/engines/metaphysicalLivingCoreEngine.ts");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });

  const prior = extractMetaphysicalPriorState(analysis);
  assert.equal(prior.fiveElements.length, 5, "Must output all 5 elements");
  assert.equal(prior.tenGods.length, 5, "Must output all 5 Ten-God groups");
  assert.equal(prior.yongShenModes.length, 4, "Must output all 4 YongShen modes");
  const priorSum = prior.fiveElements.reduce((a, b) => a + b.classicalPct, 0);
  assert.ok(Math.abs(priorSum - 100) <= 1.0, `Five elements must sum to ~100, got ${priorSum}`);

  // Baseline without sensors
  const baseline = updateMetaphysicalLivingState(analysis, {});
  assert.equal(baseline.observationCount, 0);

  // High-stress EMA + fatigued/tense facial rPPG sensor should elevate guansha & shift YongShen/Qi
  const stressed = updateMetaphysicalLivingState(analysis, {
    emaEntries: [
      { dateKey: "2026-12-10", questionId: "q1", axis: "S", score: 1, answeredAt: "2026-12-10T10:00:00Z" },
      { dateKey: "2026-12-11", questionId: "q2", axis: "R", score: 1, answeredAt: "2026-12-11T10:00:00Z" },
      { dateKey: "2026-12-12", questionId: "q3", axis: "S", score: 2, answeredAt: "2026-12-12T10:00:00Z" },
    ],
    facialScan: {
      capturedAt: "2026-12-14T09:00:00Z",
      energyVerdict: "高張力硬撐",
      eyeFatiguePct: 68,
      browTensionPct: 64,
      heartRateBpm: 92,
      respRateRpm: 20,
      maskingGapPct: 55,
    },
    milestoneEvents: [
      { id: "m1", year: 2025, title: "高壓專案", domain: "health", valence: -1, intensity: 4 },
    ],
  });

  assert.equal(stressed.observationCount, 5);
  assert.equal(stressed.hasFacialSensor, true);
  assert.equal(stressed.hasEmaSensor, true);
  const baseGuan = baseline.liveTenGods.find((g) => g.id === "guansha").liveScore;
  const stressGuan = stressed.liveTenGods.find((g) => g.id === "guansha").liveScore;
  assert.ok(stressGuan > baseGuan, `Stressed sensor must raise guansha tension (${stressGuan} > ${baseGuan})`);
  assert.ok(stressed.dayMasterStrengthPosteriorPct <= baseline.dayMasterStrengthPosteriorPct, "Fatigue + stress must not inflate day-master strength");

  const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
  assert.ok(docSrc.includes("Metaphysics-First Living Core"), "Architecture doc must document Section 15 Metaphysics-First Living Core");
});

// Test #60: Modern Metaphysics v2.0 Modules (Kuramoto, Hypergraph/Signed Balance, PySINDy, CRPS+KOH)
await test("60. Modern Metaphysics v2.0: Kuramoto Phase Trigger, Hypergraph Balance, PySINDy Rules & CRPS+KOH", async () => {
  const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
  const {
    METAPHYSICAL_CORE_VERSION,
    updateMetaphysicalLivingState,
  } = await import("../src/lib/engines/metaphysicalLivingCoreEngine.ts");

  const analysis = runUnifiedAnalysis({
    date: "1988-09-29",
    time: "18:55",
    gender: "male",
    city: "台北",
    longitude: 121.56,
    latitude: 25.03,
    targetYear: 2026,
  });

  const baseline = updateMetaphysicalLivingState(analysis, {});
  assert.equal(baseline.engineVersion, METAPHYSICAL_CORE_VERSION);
  assert.ok(baseline.v2Dynamics, "Must include v2Dynamics");
  assert.ok(
    baseline.v2Dynamics.kuramoto.orderParameterR >= 0 && baseline.v2Dynamics.kuramoto.orderParameterR <= 1,
    "Kuramoto order parameter R must be in [0, 1]",
  );
  assert.ok(baseline.v2Dynamics.kuramoto.criticalCouplingKc > 0, "Critical coupling Kc must be positive");
  assert.ok(baseline.v2Dynamics.hypergraphBalance.hyperedges.length >= 1, "Must include at least ZiWei 三方四正 hyperedge");
  assert.ok(baseline.v2Dynamics.sindyRules.length >= 1 && baseline.v2Dynamics.sindyRules.length <= 3, "PySINDy must select 1..3 sparse active rules");
  assert.equal(baseline.v2Dynamics.calibrationAudit.hasObservation, false);
  assert.equal(baseline.v2Dynamics.calibrationAudit.crpsScore, null);

  const observed = updateMetaphysicalLivingState(analysis, {
    emaEntries: [
      { dateKey: "2026-12-13", questionId: "q1", axis: "S", score: 1, answeredAt: "2026-12-13T10:00:00Z" },
      { dateKey: "2026-12-14", questionId: "q2", axis: "R", score: 2, answeredAt: "2026-12-14T10:00:00Z" },
    ],
    facialScan: {
      capturedAt: "2026-12-14T09:00:00Z",
      energyVerdict: "高張力硬撐",
      eyeFatiguePct: 65,
      browTensionPct: 70,
      heartRateBpm: 90,
      respRateRpm: 19,
      maskingGapPct: 50,
    },
  });

  assert.equal(observed.v2Dynamics.calibrationAudit.hasObservation, true);
  assert.ok(
    observed.v2Dynamics.calibrationAudit.crpsScore !== null && observed.v2Dynamics.calibrationAudit.crpsScore >= 0,
    "Observed CRPS score must be non-negative",
  );
  assert.ok(
    observed.v2Dynamics.kuramoto.effectiveCouplingKeff >= baseline.v2Dynamics.kuramoto.effectiveCouplingKeff,
    "Sensor tension must raise Kuramoto effective coupling",
  );
});

// Test #61: Living-Chart Unified Facade & Longitudinal JSON Backup/Restore Integrity
await test("61. Living-Chart v2.0 Facade & JSON Backup/Restore Checksum + Allowlist Guard", async () => {
  const {
    LIVING_CHART_BACKUP_VERSION,
    createLivingChartBackupPayload,
    parseAndValidateLivingChartBackup,
  } = await import("../src/lib/engines/livingChartFacade.ts");

  const payload = createLivingChartBackupPayload({
    genshu_daily_ema_entries_v1: JSON.stringify([{ dateKey: "2026-12-14", axis: "S", score: 4 }]),
    genshu_facial_scan_latest_v1: JSON.stringify({ heartRateBpm: 72, eyeFatiguePct: 30 }),
    genshu_living_chart_demo: JSON.stringify({ ok: true }),
    unrelated_evil_key: "should_be_stripped",
  });

  assert.equal(payload.schemaVersion, LIVING_CHART_BACKUP_VERSION);
  assert.equal(payload.keyCount, 3, "Must filter out non-genshu keys");
  assert.equal("unrelated_evil_key" in payload.records, false);

  const valid = parseAndValidateLivingChartBackup(JSON.stringify(payload));
  assert.equal(valid.valid, true, "Valid backup JSON must pass checksum");
  assert.equal(valid.payload.keyCount, 3);

  const tampered = { ...payload, records: { ...payload.records, genshu_living_chart_demo: "tampered" } };
  const invalid = parseAndValidateLivingChartBackup(JSON.stringify(tampered));
  assert.equal(invalid.valid, false, "Tampered backup JSON must fail checksum verification");
});

// Test #62: Zero-Emoji Editorial Policy Regression Guard (v9.21)
await test("62. Zero-Emoji Editorial Policy: Zero Pictorial Emojis Across src/ & Policy Documented", async () => {
  const emojiRe = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1FAFF}\u26A0\u26A1\u2702-\u2705\u2728\u274C\u274E\u2753-\u2755\u2757\u2764\u2B50\u2B55\u23F0-\u23F3]/u;
  const violations = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
        const content = fs.readFileSync(full, "utf8");
        const match = content.match(emojiRe);
        if (match) violations.push(`${path.relative(process.cwd(), full)} (${match[0]})`);
      }
    }
  };
  walk(path.join(process.cwd(), "src"));
  assert.equal(violations.length, 0, `Found forbidden pictorial emojis in src/: ${violations.join(", ")}`);

  const archDoc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
  assert.ok(archDoc.includes("Zero-Emoji Editorial Policy"), "Architecture doc must document Zero-Emoji Editorial Policy");
});

const failed = results.filter((r) => !r.ok);
console.log(`\n=== ENGINE TESTS COMPLETE: ${results.length - failed.length}/${results.length} passed ===`);
if (failed.length > 0) process.exit(1);
