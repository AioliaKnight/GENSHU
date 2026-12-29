# GENSHU · 玄樞 — Deterministic Algorithm Specification Atlas

> **Audience**: AI coding agents and core algorithm engineers modifying, auditing, or extending any engine under `src/lib/engines/`.
> **Design Principle**: Every formula below is **100% deterministic, pure TypeScript, offline-capable, zero-LLM, and guarded by named regression tests** in `scripts/tests/01–06（06 為 story helper，由 03 匯入）`.
> **Related Docs**: [Master Doc Hub (`docs/README.md`)](./README.md) ｜ [Codebase Atlas (`AI_DEVELOPER_GUIDE.md`)](./AI_DEVELOPER_GUIDE.md) ｜ [Algorithm Engineering Skill (`skills/metaphysics-algorithms/SKILL.md`)](../skills/metaphysics-algorithms/SKILL.md)

---

## 1. End-to-End Execution Pipeline (`POST /api/analyze`)

```text
BirthInput (raw)
  → apiGuard.validateBirthInput()            [src/lib/apiGuard.ts]
  → sharedAnalysisCache.getOrCompute()       [src/lib/engines/analysisCache.ts · LRU deterministic key]
  → runUnifiedAnalysis(input)                [src/lib/engines/multiSystemEngine.ts]
      ├── resolveSolarBirthInput()           (Lunar→Solar conversion via lunar-typescript if calendarType="lunar")
      ├── calculateTrueSolarTime()           [trueSolarTime.ts · Longitude offset + NASA EoT + TW/HK-Macau/CN historical DST]
      ├── Eastern 5 Systems:
      │     ├── calculateBazi()              [baziEngine.ts + baziClassicsAndRules.ts + baziShenShaEngine.ts + baziSiheEngine.ts + baziInteractionsEngine.ts]
      │     ├── calculateZiWei()             [ziweiEngine.ts + ziweiHoroscopeEngine.ts]
      │     ├── calculateNameology()         [nameologyEngine.ts + namePhoneticsEngine.ts]
      │     ├── calculateQimen()             [multiSystemEngine.ts / qimenLiveEngine.ts]
      │     └── calculateFengShuiProfile()   [fengShuiAndCyclesEngine.ts + xuankongAndBazhaiEngine.ts + yangzhaiGuaEngine.ts]
      ├── Western & Cross-Tradition 5 Systems:
      │     ├── calculateNatalChart()        [natalChartEngine.ts + astroDeepAnalysisEngine.ts + astroPatternsEngine.ts + qizhengAndAcgEngine.ts]
      │     ├── calculateHumanDesign()       [humanDesignEngine.ts]
      │     ├── calculateVedicProfile()      [vedicYogaAndCompatEngine.ts]
      │     ├── calculateNumerologyProfile() [fengShuiAndCyclesEngine.ts]
      │     └── calculateNatalTarot / Runes  [tarotEngine.ts / runesEngine.ts]
      ├── buildCrossVerification()           [crossVerificationEngine.ts · 6×10 weighted matrix + Smart Arbitration]
      ├── buildPersonalDeepProfile()         [personalProfileEngine.ts · 6 topics + Golden Decades]
      └── buildMasterSynthesis()             [overallSynthesisEngine.ts · schoolConflictGraphEngine + narrativeComposerEngine + temporalLayerNarrativeDB + 12-month panorama]
```

---

## 2. Core System Algorithm Specifications & Non-Negotiable Invariants

### 2.1 Astronomical Time & Calendar Normalization
- **Files**: `src/lib/engines/trueSolarTime.ts`, `src/lib/engines/multiSystemEngine.ts` (`resolveSolarBirthInput`)
- **Formulas**:
  - `trueSolarMinutes = localClockMinutes + 4 * (longitude - timezoneOffset * 15) + equationOfTime(dayOfYear) - historicalDstCorrection`
  - **Historical East Asia DST (Latitude-Aware)**: `detectHistoricalDst()` uses geographic bounding boxes covering Taiwan (`1945–1961, 1974–1975, 1979`), Hong Kong/Macau (`1946–1976, 1979`, late April–mid-October), and Mainland China (`1986–1991`, `lat >= 18°N`, excluding TW/HK/SG), applying exact `-60m` rollback before EoT.
  - **Shichen Boundary Guard**: Flags births within ±5 minutes of odd-hour Shichen boundaries (`23:00`, `01:00`, ..., `21:00`) for adjacent Shichen comparison.
- **Guard Tests**: Tests #1, #22, #43, #83 (`01-classic-engines.mjs`, `05-golden-and-fuzz.mjs`).

### 2.2 子平八字（BaZi）與四參合用神（BAZI_SIHE）
- **Files**:
  - `src/lib/engines/baziEngine.ts` (main orchestrator: pillars, WuXing balance, Ten Gods, DaYun, K-line, annual/monthly transits, Daoist profile)
  - `src/lib/engines/baziClassicsAndRules.ts` (Gan/Zhi tables, 12 Life Stages, Qiongtong/Ditiansui/TiaoHou, Pattern determination, Stem-Branch interactions, `normalizePctTo100`, `scoreGanZhiMonth`)
  - `src/lib/engines/baziShenShaEngine.ts` (56 ShenSha lookup tables, pillar-diversified readings, dynamic annual activation)
  - `src/lib/engines/baziSiheEngine.ts` (4-Factor YongShen Audit: Strength × Pattern × Climate × Flow)
  - `src/lib/engines/baziInteractionsEngine.ts` (8-type branch interactions: 六合/三合/三會/六沖/三刑/六害/六破/暗合)
  - `src/lib/engines/klineQuantEngine.ts` (45-year Fortune K-Line MA5/MA10, Golden/Defense Cross prioritized around `targetYear`, guaranteed Peak + Trough retention, `targetYear`-anchored `recentSpread`, Volatility Index, Bull/Bear Streaks, 5-Regime Classification & Max Drawdown)
- **Hard Invariants**:
  1. **Exact 100% WuXing Normalization**: `normalizePctTo100` MUST use the Largest Remainder Method so `木 + 火 + 土 + 金 + 水 === 100` exactly (Test #81).
  2. **Zero XiYong / JiShen Contradiction**: `dayMaster.xiYong` and `dayMaster.jiShen` MUST be strictly disjoint; SiHe & TongGuan elements cannot simultaneously appear in `jiShen` (Test #81).
  3. **LiChun-Anchored Zodiac**: `bazi.zodiac` MUST derive from the LiChun-anchored `yearZhi` Traditional map (`子→鼠 ... 亥→豬`), NEVER `lunar.getYearShengXiao()`.
  4. **Traditional Chinese Before Scoring**: All `lunar-typescript` strings (`getMonthInChinese`, `getDayYi`, `getDayJi`, `getZhiXing`, `getPengZu*`, `getXiu`, `getDayPosition*`) MUST pass through `toTraditionalDaoistText()` before scoring or returning.
  5. **Unknown-Time Isolation**: When `unknownTime: true`, hour pillar is masked and hour-dependent ShenSha/interactions are isolated cleanly (Tests #10, #81).
  8. **Month Commander uses previous Jie (`getPrevJie(false)`)**: On a Jie day before the exact minute, `daysAfterJie` must not clamp to 1 against the upcoming Jie.
  9. **Four-state pattern (`patternState`)**: 正格／假從／真從／專旺（曲直、炎上、稼穡、從革、潤下）, with clash-root decay weighted by pillar distance. 正格扶抑與交叉驗證 `isStrong` 仍用 `strengthScore >= 50`。消費者文案改走 `src/lib/utils/dayMasterStrength.ts` 三檔：`>= 56` 身強、`44–55` 中和、`<= 43` 身弱。
  10. **專旺／假從喜用神（Wave-2）**: 真從或假從取旺勢中最強兩個非扶元素為喜用、忌印比；專旺取日主五行＋食傷為喜用、忌官殺與印。正格仍以 `>= 50` 分流，避免改寫黃金盤喜用。見 `baziEngine.ts` 與 `docs/DEVIATIONS.md`。
  11. **共用刑害破與主觸發（Wave-2）**: 合盤／敘事地支分類走 `src/lib/utils/earthBranchInteractions.ts`（優先序：同支 → 六合 → 六沖 → 刑 → 害 → 破 → 三合 → 平穩；六合先於破／刑，故寅亥、巳申維持六合）。合盤分數扣減見 `compatibilityEngine.ts`（六沖 −18、刑 −12、害 −8、破 −6）。敘事主觸發走 `src/lib/utils/primaryTrigger.ts`（天剋地沖 > 六沖 > 刑 > 害／破 > 伏吟 > 合）。
  6. **Zero-Drift K-Line AR(1) Equilibrium (v11.5)**: 45-year Fortune K-Line recurrence carries zero constant upward bias; adjustments derive strictly from DaYun favorability (with proper post-8th-DaYun & pre-DaYun bounds), 六沖/六合 branch interactions, and 歲運並臨 volatility.
  7. **3-Level DaYun → LiuNian → LiuYue Drill-Down & 5-Step YongShen Arbitration (v11.85)** (`src/lib/engines/baziLuckDrilldownEngine.ts`): Deterministically expands each 10-year DaYun into 10 LiuNian (with real-time 歲運並臨, 伏吟, 天克地沖/反吟, 沖月令提綱, and 夫妻宮感應 alerts) and 12 solar-term LiuYue via Five-Tiger Method (五虎遁月法), provides rule-ID traceable `R-01`–`R-05` YongShen arbitration + WuXing lifestyle myth-busting, and exports a zero-hallucination Markdown chart bundle for external LLMs.
- **Guard Tests**: Tests #2, #10, #11, #17, #26, #43, #44, #72, #81, #82.

### 2.3 紫微斗數（Zi Wei Dou Shu）
- **Files**: `src/lib/engines/ziweiEngine.ts`, `src/lib/engines/ziweiHoroscopeEngine.ts`, `src/lib/engines/ziweiStressHeatmapEngine.ts`
- **Core Rules**:
  - Powered by `iztro` astrolabe core + 36 classical verses (`ziweiClassicsCanonDB.ts`) + 48 Northern-School Flying-Star SiHua canons (`ziweiSiHuaFeiXingDB.ts`) + 70 contextual domain-star readings + 24 dual-star combos (`ziweiSynthesisDB.ts`, `ziweiSixDomainsDB.ts`).
  - **Classical Small Limit (小限)**: Strictly follows 《紫微斗數全書》 SanHe opposite start (`寅午戌起辰、申子辰起戌、巳酉丑起未、亥卯未起丑`), stepping by nominal age (`虛歲`, male clockwise / female counter-clockwise). Never approximate with `(mingIdx + year) % 12`.
  - **Active conventions (disclosure only; do not silently change)**: Leap month uses `fixLeap: true`（十五日含以前作本月、十六日起作次月；《全書》並列為閏月整月作次月）。晚子時 23:00–23:59 進日作次日早子安星，與八字 Sect 1 子初換日對齊。壬干四化預設「壬梁紫左武」（左輔化科）；可選 `siHuaSchool=quanshu` 改用《全書》「壬梁紫府武」（天府化科），以盤後映射完成、不改 iztro 全域設定。詳見 `src/lib/conventions.ts`。
  - **Triple-Level SiHua Pressure & Alerts (v11.5)**: Detects all three cross-level double-Ji collisions (`本命忌 × 大限忌`, `大限忌 × 流年忌`, and `本命忌 × 流年忌` same-star resonance) alongside normalized 4-palace Flying-Star Self-Mutagen (`自化忌/自化祿`).
  - **12-Month Horoscope**: Combines palace domain context (`palaceAndTransitNarrativeDB.ts`), resident major stars, monthly SiHua activation (化祿/化忌), and flow stars (流祿/流羊/流陀/流馬).
  - **Multi-year Triple-Ji stress heatmap (`ziweiStressHeatmapEngine.ts`)**: Reuses `calculateZiWei` per target year (default span 5, clamp 1–10). Empty-palace borrowed-star energy is `0.70`, or `0.50` when the opposite palace holds any of 擎羊／陀羅／火星／鈴星／地空／地劫. Yearly overlap index starts at `0.5`; more specific 本命忌 × 大限忌 adds `0.7` before generic 雙忌／大限化忌 (`+1.0`) or 流年四化 (`+0.6`). If `pressureScore >= 75` and index `< 2.5`, add `0.5`. Tiers: `>= 2.5` high, `>= 1.5` watch, else calm. MCP `mingli_ziwei_stress_heatmap` defaults `startYear` to the Taipei civil year and returns `calculationReceipt`.
- **Guard Tests**: Tests #3, #11, #15, #71; MCP heatmap/catalog assertions in `01.12`.

### 2.4 西洋占星・七政四餘・地理占星 ACG・吠陀占星
- **Files**: `src/lib/engines/natalChartEngine.ts`, `src/lib/engines/astroDeepAnalysisEngine.ts`, `src/lib/engines/astroPatternsEngine.ts`, `src/lib/engines/qizhengAndAcgEngine.ts`, `src/lib/engines/monthlyTransitEngine.ts`, `src/lib/engines/vedicYogaAndCompatEngine.ts`
- **Core Rules**:
  - Real NASA VSOP87 planetary ephemeris via `astronomy-engine` (10+ bodies, exact aspects, live retrograde radar for 8 planets + Mercury retrograde status).
  - Essential Dignities (Domicile/Exaltation/Triplicity/Term/Face/Detriment/Fall), Sect (Day/Night chart), Hellenistic Lots & Annual Profections, **NASA VSOP87 Newton-Secant Solar Return (`calculateSolarReturn`, `< 0.001°` precision)**, 36 Decans, 15 Behenian Fixed Stars.
  - **Domain-Accurate Synthesis (`astroLotsAndHousesDB.ts`, `natalChartEngine.ts`, `astroDeepAnalysisEngine.ts`, `astroPatternsEngine.ts`)**: Every planet renders specific Planet × Sign × Element × House prose (`describePlanetPlacement`), every aspect renders planet-pair-specific interpretation (`describeAspectPair`), `careerAndWealth` uses Midheaven career track + weak-dignity workplace risk (zero romantic Venus bleed-over), `coreIdentity` checks real Sun/Moon/ASC elemental alignment, `timingGuidance` inspects the active Firdaria major lord's natal dignity & house, and `detectChartAspectPatterns` normalizes planet glyphs (`☉☽☿♀♂♃♄♅♆♇☊℞`) before matching Grand Trine/Kite/T-Square/Grand Cross/Yod.
  - Vedic Sidereal Lahiri Ayanamsa: Julian-century Lahiri (optional nutation) computed separately for birth epoch and target transit epoch. Sade Sati subtracts target-year ayanamsa. Vimshottari uses fractional age from birth month/day. 27 Nakshatras, Panchangam (30 Tithi / 27 Yoga), D9 Navamsha, Classical Yogas, and 36-point Ashtakoota Guna Milan.
- **Guard Tests**: Tests #4, #13, #17, #18, #20, #22, #70, #83.

### 2.5 人類圖與基因天命（Human Design & Gene Keys）
- **Files**: `src/lib/engines/humanDesignEngine.ts`
- **Core Rules**:
  - Personality (birth Sun/Moon/planets) + Design (88° solar arc prior via `astronomy-engine`), 9 Centers, 36 Channels with Circuit/Type enrichment, 64 Gates × 6 Lines, 4-Arrow Variables, Bridging Gates (`humanDesignBridgingDB.ts`), and 64 Gene Keys (`geneKeys64DB.ts`).
  - **Live Transit Conditioning**: Computes daily Sun/Earth/planet gate activations, 64-gate practical cues (`palaceAndTransitNarrativeDB.ts`), and flags **Temporary Conditioning of Open Centers** (空白中心臨時制約偵測).
  - **4-Type Connection Chart**: Classifies pairwise channels into `電磁吸引` / `妥協張力` / `主導引領` / `陪伴共鳴`.
- **Guard Tests**: Tests #5, #13, #20, #68.

### 2.6 奇門遁甲・大六壬・玄空風水・深度黃曆
- **Files**: `src/lib/engines/qimenLiveEngine.ts`, `src/lib/engines/fengShuiAndCyclesEngine.ts`, `src/lib/engines/xuankongAndBazhaiEngine.ts`, `src/lib/engines/yangzhaiGuaEngine.ts`, `src/lib/engines/almanacDeepEngine.ts`
- **Core Rules**:
  - **Qimen ChaiBu Rotating Plate**: Solar-term JieQi boundary, Yang/Yin Dun Ju number, TianQin carried stem (`寄宮`), JiXing/MenPo/JiuDun/81 Stem Patterns (`qimen81PatternsDB.ts`), Host-Guest & YongShen inquiry navigation. Optional `method` (`chaibu`/`zhirun`/`maoshan`, default `chaibu`) and `jiGong` (`kun2`/`yinyang`, default `kun2`); additive `darkStems`. Late-Zi uses Sect 1; civil time is always `Asia/Taipei`.
  - **DaLiuRen classical engine (`daliurenEngine.ts`)**: Exact solar-longitude 中氣 monthly general, 十干寄宮, four classes, full nine-zongmen three transmissions, day/night GuiRen. `daliurenCanonDB.ts` remains data/types only. Verdict prose, four-class explanation, and classical citations are composed in `classicalProseComposer.ts` with chart-fingerprint rotation.
  - **Xuan Kong & BaZhai**: Period-9 (下元九運 2024–2043) 24-Mountain Natal House Chart (9 Palaces × 3 Stars: Mountain/Water/Base), 45 Dual-Star Canons, Monthly Flying Stars, BaZhai MingGua, and Yijing Yangzhai 64-Gua.
  - **Deep Almanac (`almanacDeepEngine.ts`)**: Full earthly-branch Punishment (相刑: 無恩/恃勢/無禮/自刑), Six Harmony (六合), Three Harmony (三合), Six Clash (六沖), 28 Mansions (二十八宿), and Joy/Wealth God directions — all wrapped in `toTraditionalDaoistText()` before scoring.
- **Guard Tests**: Tests #12, #14, #22, #69, #73, #75.

### 2.7 易經八卦・京房六爻・梅花易數・河洛理數
- **Files**: `src/lib/engines/ichingStructureEngine.ts`, `src/lib/engines/liuyaoEngine.ts`, `src/lib/engines/meihuaEngine.ts`, `src/lib/engines/meihuaTiYongEngine.ts`, `src/lib/engines/heluoLishuEngine.ts`
- **Core Rules**:
  - Complete 64 Hexagrams (`iching64Hexagrams.ts`) + 384 YaoCi & 384 XiaoXiang (`iching384YaoCiDB.ts`) + Ten Wings (`ichingTenWingsDB.ts`), 4-View transforms (本/變/互/錯/綜), Zhu Xi 0–6 moving-line focus rules.
  - Jingfang Eight Palaces NaJia LiuYao (Six Relatives, Six Gods, World/Response, 30-day YingQi timing predictor). Late-Zi Sect 1 + `Asia/Taipei`. Additive 《增刪卜易》 fields: `sanHeJu`, `fourSpirits`, `fuShenEmergence`, plus plain `plainStructureNotes`.
  - Heluo Lishu Xiantian/Houtian Hexagram & 12-Step Dayun/LiuNian GuaQi synthesis.
- **Guard Tests**: Tests #9, #13, #42, #63, #64, #68, #73.

### 2.8 塔羅（78 牌）・卡巴拉（生命之樹與 72 聖名）・盧恩（24 符文）・姓名學
- **Files**: `src/lib/engines/tarotEngine.ts`, `src/lib/engines/tarotDecisionEngine.ts`, `src/lib/engines/dailyTarotEngine.ts`, `src/lib/engines/astroTarotBridgeEngine.ts`, `src/lib/engines/natalKabbalahEngine.ts`, `src/lib/engines/kabbalahShem72Engine.ts`, `src/lib/engines/kabbalahGematriaEngine.ts`, `src/lib/engines/runesEngine.ts`, `src/lib/engines/bindruneEngine.ts`, `src/lib/engines/nameologyEngine.ts`, `src/lib/engines/namePhoneticsEngine.ts`
- **Hard Invariants**:
  1. **Tarot 4-Tier Non-Conflicting Lineage**: Tier 1 (1910 Waite `classicalEssence` on all 78 cards + Golden Dawn astrology); Tier 2 (1909 Pamela Colman Smith 3-axis Pictorial Interaction `gaze × bodyFacing × itemSide`); Tier 3 (Book T Elemental Dignities strictly on 3 geometric spreads: `three_time`, `simple_cross`, `choice_two`); Tier 4 (missing elements + Jungian archetypes + 1–10 numerology). Main spread `>= 85%`, Hidden `<= 15%`, Clarifiers `<= 1`.
  2. **Elder Futhark 24**: Strictly 24 authentic runes (zero blank Wyrd rune), strict 15 reversible (Merkstave) vs 9 symmetrical orientation rules, canonical 3-stroke Sowilo `ᛋ`, zero raw `U+16xx` leaks in UI.
  3. **Kabbalah Tree Planet & Aspect Normalization (`natalKabbalahEngine.ts`)**: Planet-to-Sephirah lookups and aspect counts MUST normalize astronomical symbols and retrograde marks (`stripPlanetDecor`) so retrograde outer/personal planets never silently fall back to the Sun sign or zero aspect counts.
  4. **Nameology Dual-Axis Separation**: Kangxi 5-Grid stroke WuXing (五格數理五行) MUST stay cleanly separated from semantic character WuXing (字義五行), with Traditional/Simplified script detection & disjoint zodiac radicals (Tests #6, #74, #79, #80).
- **Guard Tests**: Tests #6, #7, #8, #39, #40, #41, #65, #69, #74, #76, #78, #79, #80.

### 2.9 跨體系 6×10 交叉驗證、三脈合盤與評分防膨脹校準
- **Files**:
  - `src/lib/engines/crossVerificationEngine.ts` (`buildCrossVerification` — 6 dimensions × 10 systems, East vs West Sync, Dispersion, Smart Arbitration)
  - `src/lib/engines/compatibilityEngine.ts` (`calculateCompatibility` — BaZi 10-Stem/12-Branch + ZiWei 48 Mutual SiHua + Western 7-Planet 28-Pair Synastry across 3 lenses: `all`, `romance`, `business`)
  - `src/lib/engines/overallSynthesisEngine.ts` & `src/lib/engines/personalProfileEngine.ts`
- **Hard Invariants**:
  1. **Honest Score Dispersion (Anti-Inflation)**: Scores MUST NOT cluster artificially around 75–85; weak/clashing charts MUST drop genuinely (`< 58` for tough compat pairs) while harmonious charts score `>= 75` (Tests #31, #82).
  2. **Convex-Combination Invariant (v11.5)**: In `buildCrossVerification`, `eastAvg` and `westAvg` apply the identical variance-preserving affine transform as `weightedScore`, guaranteeing `min(eastAvg, westAvg) <= weightedScore <= max(eastAvg, westAvg)` across all 6 dimensions.
  3. **Genuine Cross-Chart Narrative Diversity (Anti-Boilerplate)**: Distinct birth charts MUST produce genuinely distinct narratives across overview, personal topics, cross-verification, compatibility, and 3 lenses, with zero `。。` artifacts (Tests #10, #16, #21, #24, #29, #36).
- **Guard Tests**: Tests #10, #16, #19, #21, #24, #29, #31, #36, #82.

### 2.10 計算玄學與貝氏活盤 v2.0（Computational Metaphysics / NS-CM v5–v10）
- **Files**: Categorized under `src/lib/engines/living-chart/` (`index.ts` barrel + 18 modules incl. `livingChartFacade.ts`, `computationalMetaphysicsEngine.ts`, `neuroSymbolicLabEngine.ts`, `metaphysicalLivingCoreEngine.ts`, `nsCmV8DecisionEngine.ts`, `nsCmV9FrontierEngine.ts`, `livingChartBackup.ts`; root paths preserved as 1-line compatibility shims).
- **Core Math**: See [`COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`](./COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md) & [`MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`](./MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md) for full derivations (6D Prior → Conjugate Normal Posterior, Prior-Initialized IRT/CAT, Cosinor OLS, SCM DoWhy Refutation, Conformal ACI, Page-Hinkley CPD, UCB1 Bandit, PCMCI+, BSTS, DML CATE, Pareto MVaR, Kuramoto Phase Trigger, CRPS+KOH).
- **Guard Tests**: Suite `02-living-chart.mjs` cases `02.1`–`02.5` (see [`docs/TESTING_AND_BENCHMARKS.md`](./TESTING_AND_BENCHMARKS.md)).

### 2.11 跨世紀黃金基準與百盤不變量自動進化網（Suite 05）
- **File**: `scripts/tests/05-golden-and-fuzz.mjs` (`npm run test:engines -- golden`)
- **Test #83 (12-Case Extreme Golden Benchmark)**: Guards exact LiChun 2024 flip (`癸卯/兔` → `甲辰/龍`), Late Zi hour, Latitude-Aware China 1988 DST (Shanghai `-60m` vs Singapore `0m`), Lunar Leap & 12th Month `zh-TW` purity, Southern/High-Lat/Western hemispheres, HD 88.0000° convergence (`< 0.001°`), NASA Solar Return (`< 0.001°`), and ZiWei empty-palace SiHua non-duplication.
- **Test #84 (100-Chart Property/Fuzz Audit 1930–2026)**: Deterministically audits 100 diverse global charts for exact `100` WuXing sum, disjoint `xiYong`/`jiShen`, finite calibrated scores (spread `>= 14`, stdDev `>= 3.0`), zero `zh-CN` / `。。` / `NaN` leaks, and strict repeat determinism.

### 2.12 確定性敘事整理、跨派系衝突仲裁與三層時間縱深（v11.0–v11.5）
- **Files**: `src/lib/engines/schoolConflictGraphEngine.ts`, `src/lib/engines/narrativeComposerEngine.ts`, `src/lib/data/schoolConflictArbitrationDB.ts`, `src/lib/data/narrativeVoiceAndMetaphorDB.ts`, `src/lib/data/temporalLayerNarrativeDB.ts`, `src/lib/data/studioDeepNarrativeDB.ts`
- **Core Formulas & Invariants**:
  - **14-Script Cross-School Conflict Graph (`schoolConflictGraphEngine.ts`)**: Evaluates Eastern-internal, Methodological (子平格局 vs. 窮通調候), Western-internal, and East-West clashes; computes peak-weighted tension index (`0.55 * maxSeverity + 0.45 * avgSeverity + dispersionAdjustment`), selects category-diverse top conflicts (`selectDiverseTopConflicts`), and dynamically extracts real `strongestVoice` / `sharpestDissent` evidence.
  - **Deterministic Four-Act Narrative Composer (`narrativeComposerEngine.ts`)**: Uses `computeChartNarrativeSeed` across 5 WuXing voices + 3×3 structural skeletons + `createMotifTracker()` anti-echo deduplicator, outputting both a zero-jargon `everydayStory` letter for general readers and a 4-act structured dossier.
  - **3-Layer Temporal Depth (`temporalLayerNarrativeDB.ts`)**: Synthesizes Natal (本命) × Current DaYun (十年大運) × Target Year (流年) into a unified multi-year strategy without losing single-year precision.

### 2.13 共用單一來源底層與渲染器分層（v11.6–v11.7）
- **Shared Pure Utilities (`src/lib/utils/`)**:
  - `mathCore.ts`: Canonical `clamp` (NaN-safe), `round1` / `round2` / `round3`, `fnv1a32`, `mulberry32` — **never** re-declare local copies inside engines (strictly enforced by Suite 04 Test #71, including `companyNamingEngine.ts` and `dailyHoroscopeEngine.ts`).
  - `astroCore.ts`: Canonical `ZODIAC_SIGNS`, `norm360`, `CLASSICAL_RULER_ZH`, `CLASSICAL_RULER_KEY`.
  - `ganZhiCore.ts`: Canonical `STEMS`, `BRANCHES`, `ZHI_MAIN_STEM`, `GAN_ELEMENT`, `ZHI_ELEMENT`, `computeTenGod`, and WuXing tables.
  - `dayMasterStrength.ts`: Consumer 3-tier day-master band (`>= 56` 身強 / `44–55` 中和 / `<= 43` 身弱) plus wealth/drive copy helpers.
  - `earthBranchInteractions.ts`: Canonical 六合／三合／六沖／刑／害／破 tables and `classifyEarthBranchRelation`.
  - `primaryTrigger.ts`: Severity-ranked natal/transit trigger picker.
  - `dedupeNarrative.ts`: Sentence-level copy dedupe and join hygiene.
  - `taipeiTime.ts`: `Asia/Taipei` civil-time helpers for daily cuts.
- **Visual Renderers (`src/lib/renderers/`)**: `crystalBraceletRenderer.ts` and `shareCardRenderer.ts` live outside `src/lib/engines/` so computational engines remain 100% pure calculation modules.
### 2.14 人類圖分定義橋接圖論、雙人連線合盤與印度吠陀 D10／Karana（v11.32–v11.35）

1. **人類圖分定義橋接圖論求解器（`humanDesignBridgingDB.ts`）**：
   - 在 9 中心 × 36 通道無向圖中執行 BFS 連通分量分析（`getCenterComponentMap`），精確切分能量島嶼（`islands`）。
   - **三階層橋接判定**：Tier 1（單閘門直連橋接，並合併整合迴路樞紐閘門 `10/20/34/57` 的次要通道至 `extraChannels` 避免漏算）→ Tier 2（相鄰島嶼雙端皆空通道 `direct_channel_bridge`）→ Tier 3（遠距分定義 `wide_split`，BFS 求解跨越未定義中轉中心的最短路徑與已握有的指向懸掛閘門）。
   - 嚴格區分 `splitMode`（`none | single | simple_bridge | direct_channel_bridge | wide_split`），確保遠距二分人不會被誤判為無定義反映者。
2. **人類圖雙人合盤連線引擎（`humanDesignCompositeDB.ts`）**：
   - 參照 `jdempcy/hdkit`、`AnthonyDavidAdams/bodygraph-api`、`timvink/mcp-gethumandesign` 與 Ra Uru Hu《人類圖全書》，對雙人 36 通道聯集嚴格分類 **電磁（Electromagnetic）／夥伴（Companionship）／主導（Dominance）／妥協（Compromise）** 四類通道，並判定 **9-0 至 5-4** 五大合盤定義模式。
3. **紫微流月多流曜併列與空宮借星精準化（`ziweiHoroscopeEngine.ts`）**：
   - 完整保留同宮多顆年度流曜並自動檢出《紫微斗數全書》「流祿會流馬（祿馬交馳）」格局；空宮流月明確標示所借對宮與主星並附上五虎遁月干四化原典出處。
4. **印度吠陀 D10 十分盤與 11 半月日 Karana（`vedicPanchangDB.ts`）**：
   - 參照 `northtara/jyotishganit` 與 `VedAstro/VedAstro`，依《Brihat Parashara Hora Shastra（BPHS）》實作 `computeDasamsaSignIndex`（陽宮起本宮、陰宮起第九宮，每 3° 一分）與 `computeVedicKarana`（60 半月日週期映射 7 可動＋4 固定半月日）。

### 2.15 個人姓名與公司品牌命名反通膨演算法與萬字級資料庫（v11.72–v11.78.1）
- **Files**: `src/lib/engines/nameologyEngine.ts`, `src/lib/engines/namePhoneticsEngine.ts`, `src/lib/engines/companyNamingEngine.ts`, `src/lib/data/kangxiAnd81DB.ts`, `src/lib/data/kangxiBig5Supplement.ts`, `src/lib/data/mandarinToneSupplement.ts`, `src/lib/data/namingLexiconDB.ts`
- **萬字級繁體康熙與聲調資料庫規模**：
  - `KANGXI_CHAR_DB`：**13,073 字** 驗證繁體康熙部首筆畫（核心精校表 ＋ `kangxiBig5Supplement.ts` 緊湊編碼補完），徹底消除罕見字查無筆畫退化。
  - `TONE_MAP`：**13,040 字** 現代國語四聲調查表（核心表 ＋ `mandarinToneSupplement.ts`），確保全繁體常用與次常用字皆具精準平仄聲調。
  - 命名精選詞庫：`NAMING_CHAR_LEXICON` **400 字**、`CLASSICAL_NAME_PAIR_DB` **185 組**、《公司與品牌命名選字庫》`COMPANY_BRAND_CHAR_LEXICON` **180 字**。
- **反字數通膨與反 AI 高分膨脹雙重校準**：
  1. **字數中立正規化（Character-Count Neutrality）**：個人與公司名稱評分改採「按字數取均值＋結構扣分」而非逐字累加，杜絕字數越多總分越高的結構偏差。
  2. **凸冪次曲線 × 72%/28% 算術幾何混合評分**：以 `0.72 * arithmeticMean + 0.28 * geometricMean` 懲罰單一維度短板，再經凸冪次曲線壓縮虛高區間，將個人姓名實測均分校準至約 **64.3**、公司品牌實測均分校準至約 **68.6**，避免 AI 演算法常見的 80+ 分數擠堆。
  3. **全仄多聲調音律校準（`namePhoneticsEngine.ts`）**：全同調組合（如三陰平「張家軒」）維持低分防膨脹（42 分 `< 60`）；具上聲與去聲聲調對比且尾音收束明快之「剛勁明快」組合（如「李品憲」）計入 `openTailBonus` 並校準至合理中上區間（62 分 `>= 60`）。
- **Guard Tests**: Tests #6, #71, #74, #79, #80, #82, #83 (`01-classic-engines.mjs`, `04-editorial-guards.mjs`).
