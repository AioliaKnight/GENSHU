# GENSHU · 玄樞 — 分數門檻登錄簿（SCORE_THRESHOLDS）

> 本頁只做文件登錄，不改引擎邏輯。0–100 指數的全站定性五分帶以 [`src/lib/scoreBands.ts`](../src/lib/scoreBands.ts) 為準。
> 中性基準 `SCORE_NEUTRAL = 60`。呈現分數處應附定性標籤，避免假精確。
> 行號依目前 `main` 原始碼核對；交叉驗證與總論規格見 [`docs/SCORING_AND_CROSS_VERIFICATION.md`](./SCORING_AND_CROSS_VERIFICATION.md)。

## 1. 全站五分帶（Canonical）

| 門檻 | 標籤 | 檔案 |
| :--- | :--- | :--- |
| `score >= 80` | 強勢順風 | `src/lib/scoreBands.ts:16` |
| `score >= 68` | 偏順 | `src/lib/scoreBands.ts:17` |
| `score >= 55` | 中性平穩 | `src/lib/scoreBands.ts:18` |
| `score >= 45` | 偏守 | `src/lib/scoreBands.ts:19` |
| 其餘 | 宜守沉澱 | `src/lib/scoreBands.ts:20` |

目前直接引用 `scoreBands` 的消費者包含 `src/components/panels/RunesPanel.tsx`（`formatScoreWithBand`）與 `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx`（`scoreBandBarColor`／`scoreBandPillClass`）。其餘畫面若自行切色，列入待對齊。

## 2. 分類規則

- **canonical**：`scoreBands.ts` 五分帶。
- **intentional**：領域語意與五分帶不同，刻意保留。包含正格日主扶抑（`strengthScore >= 50`）、消費者三檔旺衰（`dayMasterStrength.ts`：`>= 56` 身強／`44–55` 中和／`<= 43` 身弱）、交叉驗證極性（`>= 68` 利好／`<= 52` 警示，須與 `CrossVerificationPanel.tsx` 圖例一致）、姓名學等第、歲運 L1/L2/L3 層級、合盤刑害破扣分與 `primaryTrigger` 嚴重度。
- **pending-alignment**：同樣是 0–100 生活指數或 UI 色帶，卻使用 `80/65`、`76/64`、`82/70/58`、`76/60` 等切點，後續應對齊 `scoreBands` 或在 `docs/DEVIATIONS.md` 補登理由。
- **pending-or-domain**：引擎內部加權或古法切點，不一定是對使用者展示的五分帶；改動前先讀對應規格。

## 2.1 Wave-1／Wave-2 日主、地支與喜用（intentional）

消費者文案三檔與正格扶抑門檻分開登錄，避免把 44–55 中和誤寫成身弱。

| 檔案:行 | 摘錄 | 分類 | 說明 |
| :--- | :--- | :--- | :--- |
| `src/lib/utils/dayMasterStrength.ts:12` | `export const DAY_MASTER_STRONG_MIN = 56 as const;` | intentional | 消費者三檔：`>= 56` 身強 |
| `src/lib/utils/dayMasterStrength.ts:13` | `export const DAY_MASTER_WEAK_MAX = 43 as const;` | intentional | 消費者三檔：`<= 43` 身弱；`44–55` 中和 |
| `src/lib/utils/dayMasterStrength.ts:16` | `if (score >= DAY_MASTER_STRONG_MIN) return "身強";` | intentional | `dayMasterStrengthTier` |
| `src/lib/engines/baziEngine.ts:282` | `const isStrong = strengthScore >= 50;` | intentional | 正格扶抑／喜用仍用 `>= 50`，見 DEVIATIONS 2026-12-24 |
| `src/lib/engines/baziEngine.ts:298` | `if (isTrueFollow \|\| patternState.kind === "假從") {` | intentional | 真從／假從順從旺勢取喜用 |
| `src/lib/engines/baziEngine.ts:304` | `} else if (patternState.kind === "專旺") {` | intentional | 專旺喜用取比劫＋食傷 |
| `src/lib/engines/baziPatternStateEngine.ts:109` | `params.strengthScore >= 78 &&` | intentional | 專旺成立條件之一 |
| `src/lib/engines/baziPatternStateEngine.ts:129` | `params.strengthScore < 16 && params.deDiCount === 0 && !params.deLing && params.deShiCount === 0 && params.rootScore < 0.2;` | intentional | 真從 |
| `src/lib/engines/baziPatternStateEngine.ts:142` | `params.strengthScore < 28 &&` | intentional | 假從 |
| `src/lib/utils/earthBranchInteractions.ts:120` | `Priority: 同支 → 六合 → 六沖 → 刑 → 害 → 破 → 三合 → 平穩.` | intentional | 合盤地支分類優先序；六合先於破／刑 |
| `src/lib/engines/compatibilityEngine.ts:110` | `branchDetail.type === "六沖" ? -18 : branchDetail.type === "刑" ? -12 : branchDetail.type === "害" ? -8 : branchDetail.type === "破" ? -6 : 0;` | intentional | 合盤刑／害／破分數扣減 |
| `src/lib/utils/primaryTrigger.ts:6` | `Rank: 天剋地沖 > 六沖 > 刑 > 害／破 > 伏吟 > 合` | intentional | 主觸發嚴重度排序 |
| `src/lib/utils/primaryTrigger.ts:13` | `if (/天[剋克]地沖/.test(text)) return 100;` | intentional | 嚴重度分數 |

## 3. 硬編碼門檻清單（含檔名與行號）

| 檔案:行 | 摘錄 | 分類 | 說明 |
| :--- | :--- | :--- | :--- |
| `src/components/panels/BaziNameologyTab.tsx:166` | `nameology.baziMatchScore >= 80` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/BaziNameologyTab.tsx:168` | `: nameology.baziMatchScore >= 65` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/BaziNameologyTab.tsx:516` | `nf.score >= 80 ? "tone-jade" : nf.score >= 65 ? "tone-gold" : "tone-cinnabar"` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/BaziNameologyTab.tsx:529` | `backgroundColor: nf.score >= 80 ? "var(--accent-jade)" : nf.score >= 65 ? "var(--accent-gold)" : ...` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/BaziPanel.tsx:709` | `nameology.baziMatchScore >= 80` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/BaziPanel.tsx:711` | `: nameology.baziMatchScore >= 68` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/CompatibilityStudioPanel.tsx:122` | `if (score >= 82) return { text: "tone-jade", bar: "bg-[var(--accent-jade)]" };` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/CompatibilityStudioPanel.tsx:123` | `if (score >= 70) return { text: "tone-gold", bar: "bg-[var(--accent-gold)]" };` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/CompatibilityStudioPanel.tsx:124` | `if (score >= 58) return { text: "tone-ochre", bar: "bg-[var(--accent-ochre)]" };` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:367` | `<span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: ap.annualScore >= 7...` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:565` | `activeAxis.score >= 80` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:567` | `: activeAxis.score >= 65` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1206` | `ap.annualScore >= 76` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1208` | `: ap.annualScore >= 60` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1251` | `ap.ziweiPressureScore >= 65 ? "pill-cinnabar" : "pill-jade"` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1391` | `m.score >= 78 ? "var(--accent-jade)" : m.score <= 58 ? "var(--accent-cinnabar)" : "var(--accent-g...` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1463` | `data.dailyFortune.score >= 80` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MasterOverviewPanel.tsx:1465` | `: data.dailyFortune.score >= 60` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/MetaphysicalLivingCoreCard.tsx:155` | `god.id === "guansha" && god.liveScore >= 65` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/NamingStudioPage.tsx:90` | `if (score >= 82) return "pill-jade";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/NamingStudioPage.tsx:91` | `if (score >= 70) return "pill-gold";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/NamingStudioPage.tsx:92` | `if (score >= 58) return "pill-indigo";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/PersonalDossierPanel.tsx:324` | `ax.score >= 80 ? palette.barHigh : ax.score >= 65 ? palette.barMid : palette.barLow;` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:491` | `: topic.score >= 76` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:493` | `: topic.score >= 64` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:851` | `gd.score >= 84 ? "#1b664f" : gd.score >= 71 ? "#8c5a14" : gd.score >= 58 ? "#3a5c8f" : "#a62c22",` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:1114` | `topic.score >= 76 ? "pill-jade" : topic.score >= 64 ? "pill-gold" : "pill-cinnabar";` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:1116` | `topic.score >= 76` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/PersonalDossierPanel.tsx:1118` | `: topic.score >= 64` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:61` | `highCount: list.filter((f) => f.score >= 68).length,` | canonical | 十神面向高低切點已對齊 scoreBands 68 |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:62` | `watchCount: list.filter((f) => f.score < 68).length,` | canonical | 十神面向高低切點已對齊 scoreBands 68 |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:68` | `if (facetFilter === "strengths") return list.filter((f) => f.score >= 68);` | canonical | 十神面向高低切點已對齊 scoreBands 68 |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:69` | `if (facetFilter === "watchouts") return list.filter((f) => f.score < 68);` | canonical | 十神面向高低切點已對齊 scoreBands 68 |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:368` | `backgroundColor: scoreBandBarColor(f.score),` | canonical | 改走 scoreBandBarColor |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:372` | `scoreBandPillClass(f.score)` | canonical | 改走 scoreBandPillClass |
| `src/components/panels/fengshui/LuopanInsightTabs.tsx:185` | `spatialScore >= 72 ? "tone-jade" : spatialScore <= 52 ? "tone-cinnabar" : "tone-gold"` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/fengshui/LuopanInsightTabs.tsx:195` | `qimenScore >= 72 ? "tone-jade" : qimenScore <= 52 ? "tone-cinnabar" : "tone-gold"` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/fengshui/LuopanInsightTabs.tsx:480` | `slot.score >= 82 ? "pill-jade" : slot.score >= 68 ? "pill-gold" : "text-[var(--text-muted)]"` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx:136` | `accent: score >= 65 ? "jade" : "violet",` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/naming/CompanyNamingWorkspace.tsx:56` | `if (score >= 86) return "pill-jade";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/naming/CompanyNamingWorkspace.tsx:57` | `if (score >= 76) return "pill-gold";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/naming/CompanyNamingWorkspace.tsx:58` | `if (score >= 64) return "pill-indigo";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/naming/NameDiceRollerCard.tsx:91` | `if (score >= 82) return "pill-jade";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/naming/NameDiceRollerCard.tsx:92` | `if (score >= 70) return "pill-gold";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/naming/NameDiceRollerCard.tsx:93` | `if (score >= 58) return "pill-indigo";` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/components/panels/overview/HumanManualCard.tsx:55` | `bazi.dayMaster.strengthScore >= 52 \|\|` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/components/panels/ziwei/ZiWeiSixDomainsWorkbench.tsx:39` | `if (score >= 76) return "bg-[var(--accent-jade)]";` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/ziwei/ZiWeiSixDomainsWorkbench.tsx:40` | `if (score >= 64) return "bg-[var(--accent-gold)]";` | pending-alignment | UI 色帶未走 scoreBands |
| `src/lib/data/actionAndNarrativePlaybookDB.ts:383` | `if (avgScore >= 68 && bullRatioPct >= 55) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/actionAndNarrativePlaybookDB.ts:401` | `if (avgScore < 58 && recentSpread >= 0) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/actionAndNarrativePlaybookDB.ts:410` | `if (avgScore >= 62 && volatilityIndex < 15) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:345` | `if (score >= 78) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:349` | `if (score <= 58 \|\| isClash) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:636` | `score >= 84` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:638` | `: score >= 71` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:640` | `: score >= 58` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/annualNarrativeDB.ts:716` | `const stageAction = score >= 76 ? stage.goodHint : stage.guardHint;` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/baziClassicalDeepDB.ts:274` | `grade: strengthScore >= 46 ? "清純成格" : "成格帶救",` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/data/baziClassicalDeepDB.ts:275` | `xiangShen: strengthScore >= 46 ? "食傷生財・官星衛財" : "印比助身任財",` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/data/baziClassicalDeepDB.ts:277` | `verdict: strengthScore >= 46` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/data/baziClassicalDeepDB.ts:409` | `if (strengthScore <= 42 && (elements[pillars[2].ganElement]?.pct ?? 20) <= 22 && has("正財") && has...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/data/compatibilityNarrativeDB.ts:1214` | `return score >= 82` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1216` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1234` | `return score >= 80` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1236` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1254` | `return score >= 80` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1256` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/fengShuiXuanKongDB.ts:946` | `const spaceGood = spatialScore >= 72 && !isEmptyLine;` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/fengShuiXuanKongDB.ts:947` | `const spaceBad = spatialScore <= 52 \|\| annualNature === "凶煞須化" \|\| starCombo.tier === "煞疊須化";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/fengShuiXuanKongDB.ts:948` | `const timeGood = qimenScore >= 72 \|\| qimenRating === "大吉奇門";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/fengShuiXuanKongDB.ts:949` | `const timeBad = qimenScore <= 52 \|\| qimenRating === "凶門宜守";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/nameologyDeepDB.ts:418` | `fitScore >= 12` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/nameologyDeepDB.ts:420` | `: fitScore >= 10` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/narrativeDiversificationDB.ts:292` | `if (score >= 75) return "strong";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/narrativeDiversificationDB.ts:293` | `if (score >= 60) return "steady";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/narrativeDiversificationDB.ts:294` | `if (score >= 45) return "guard";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/overviewAndDossierNarrativeDB.ts:208` | `overallScore >= 80 && !highPressure` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:545` | `if (weightedScore >= 68 && signalType !== "矛盾信號") {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:558` | `if (weightedScore >= 68 && signalType !== "矛盾信號") {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:561` | `if (signalType === "矛盾信號" \|\| weightedScore < 58) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:571` | `if (weightedScore >= 68 && !westStronger && !eastStronger) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:584` | `if (weightedScore < 60 \|\| yearPressure >= 65) {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/personalPlaybookDB.ts:595` | `if (weightedScore >= 68 && signalType !== "矛盾信號") {` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/studioDeepNarrativeDB.ts:529` | `const tier: ScoreTier = params.score >= 78 ? "high" : params.score >= 63 ? "mid" : "low";` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/temporalLayerNarrativeDB.ts:179` | `const strongNatal = params.overallScore >= 72;` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/temporalLayerNarrativeDB.ts:181` | `const goodYear = !params.isJiYear && params.annualScore >= 68;` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/temporalLayerNarrativeDB.ts:182` | `const toughYear = params.isJiYear \|\| params.annualScore < 58;` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/vernacularNarrativeDB.ts:415` | `if (strengthScore >= 52) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/data/vernacularNarrativeDB.ts:487` | `eastWestSyncScore >= 85` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/vernacularNarrativeDB.ts:493` | `: eastWestSyncScore >= 72` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/wuxingDeepDB.ts:303` | `flowLabel: flowScore >= 72 ? "五行流通" : "局部失衡",` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/wuxingDeepDB.ts:308` | `flowScore >= 72` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/ziweiSixDomainsDB.ts:756` | `ziwei.targetYearInfo.pressureScore >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:211` | `hasExtremeImbalance: bazi.dayMaster.strengthScore >= 76 \|\| bazi.dayMaster.strengthScore <= 24,` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:422` | `healthScore >= 72 ? "輕快流暢" : healthScore >= 58 ? "平穩可控"` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:487` | `careerScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:489` | `: careerScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:507` | `wealthScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:509` | `: wealthScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:528` | `: marriageScore >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:546` | `healthScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:548` | `: healthScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziClassicalMechanismEngine.ts:162` | `if (bazi.dayMaster.strengthScore <= 26 \|\| bazi.dayMaster.strengthLabel === "從格傾向") {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:274` | `if (strengthScore >= 70) strengthLabel = "身極旺";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:275` | `else if (strengthScore >= 56) strengthLabel = "身旺";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:276` | `else if (strengthScore >= 50) strengthLabel = "中和偏旺";` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziEngine.ts:277` | `else if (strengthScore >= 44) strengthLabel = "中和";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:278` | `else if (strengthScore >= 36) strengthLabel = "中和偏弱";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:282` | `const isStrong = strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziEngine.ts:945` | `mScore >= 76 ? "旺運" : mScore <= 58 ? "宜守" : "平穩";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziEngine.ts:1041` | `(strengthScore >= 38 && strengthScore <= 66 ? 8 : strengthScore < 24 \|\| strengthScore > 76 ? -8...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:1087` | `(isStrong ? 7 : strengthScore < 34 ? -8 : -1) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziFiveSchoolReasoningEngine.ts:107` | `if (score >= 75) return "高";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziFiveSchoolReasoningEngine.ts:108` | `if (score >= 56) return "中";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziFiveSchoolReasoningEngine.ts:349` | `if (strengthScore >= 45 && strengthScore <= 55) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziLuckDrilldownEngine.ts:352` | `score >= 88 ? "L3 主導覆寫" : score >= 75 ? "L2 顯著變動" : "L1 輔助背景";` | intentional | 歲運碰撞層級，不是生活指數五分帶 |
| `src/lib/engines/baziLuckDrilldownEngine.ts:606` | `adjustedScore >= 68 ? "喜用順勢" : adjustedScore >= 52 ? "平穩蓄能" : "承壓修煉";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziLuckDrilldownEngine.ts:628` | `mScore >= 68 ? "順遂" : mScore >= 52 ? "平穩" : "謹慎";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziLuckDrilldownEngine.ts:715` | `dayMaster.strengthScore <= 18 \|\|` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziLuckDrilldownEngine.ts:716` | `dayMaster.strengthScore >= 85;` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziLuckDrilldownEngine.ts:748` | `dayMaster.strengthScore >= 55` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziLuckDrilldownEngine.ts:750` | `: dayMaster.strengthScore <= 45` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziMultiYearEventEngine.ts:154` | `dm.strengthScore < 46 \|\| /弱/.test(dm.strengthLabel);` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziMultiYearEventEngine.ts:227` | `} else if (dm.strengthScore >= 62) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziMultiYearEventEngine.ts:701` | `if ((ganTg === "劫財" \|\| ganTg === "比肩") && (ganIsJi \|\| dm.strengthScore >= 50)) {` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziMultiYearEventEngine.ts:705` | `if ((zhiMainTenGod === "劫財" \|\| zhiMainTenGod === "比肩") && (zhiIsJi \|\| dm.strengthScore >= 50)) {` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziMultiYearEventEngine.ts:746` | `if (ganTg === "七殺" && (dm.strengthScore < 48 \|\| ganIsJi)) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziMultiYearEventEngine.ts:750` | `if (zhiMainTenGod === "七殺" && (dm.strengthScore < 48 \|\| zhiIsJi)) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziPatternStateEngine.ts:109` | `params.strengthScore >= 78 &&` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziPatternStateEngine.ts:129` | `params.strengthScore < 16 && params.deDiCount === 0 && !params.deLing && params.deShiCount === 0 ...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziPatternStateEngine.ts:142` | `params.strengthScore < 28 &&` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:177` | `["正財", "偏財"].includes(annualGanTenGod) && dm.strengthScore < 46;` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:214` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:268` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:313` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:315` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:328` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:347` | `(ziwei.targetYearInfo.pressureScore >= 65 ? 14 : 0) +` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:362` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:364` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:377` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:417` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:419` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:432` | `score >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:549` | `if (ziwei.targetYearInfo.pressureScore >= 65) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:554` | `hasImbalance && (annualCollision.severityLevel >= 2 \|\| owlStealsFood \|\| ziwei.targetYearInfo.pressureScore ...` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:556` | `: hasImbalance \|\| ziwei.targetYearInfo.pressureScore >= 62 \|\| owlStealsFood` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:747` | `dm.strengthScore >= 50 && (wealthCnt >= 2 \|\| wealthHasHuaLu) && !wealthHasHuaJi && peerCnt <= 3` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:749` | `: (peerCnt >= 3 && dm.strengthScore >= 52) \|\| wealthHasHuaJi \|\| dm.strengthScore < 38` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:754` | `hasShaPoLang \|\| (dm.strengthScore >= 58 && (officialCnt >= 2 \|\| peerCnt >= 2))` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:756` | `: outputCnt >= 2 && dm.strengthScore >= 44` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:758` | `: dm.strengthScore < 44 \|\| (sealCnt >= 2 && officialCnt >= 2)` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:823` | `(dm.strengthScore >= 50 ? 12 : -8) +` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:835` | `(dm.strengthScore < 40 ? 10 : 0) -` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:849` | `(dm.strengthScore >= 54 ? 10 : -8) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:872` | `(dm.strengthScore >= 54 ? 14 : -10) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:878` | `(dm.strengthScore < 46 ? 14 : -8) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziSiheEngine.ts:323` | `consensusScore >= 76 ? "高" : consensusScore >= 60 ? "中" : "低";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/companyNamingEngine.ts:367` | `totalScore >= 82` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/companyNamingEngine.ts:369` | `: totalScore >= 70` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/companyNamingEngine.ts:371` | `: totalScore >= 56` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/compatibilityEngine.ts:445` | `careerScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:469` | `longevityScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:497` | `ewGap <= 10 && eastScore >= 70 && westScore >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:768` | `roleTag: `合夥分工・${aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向帶財" : businessScore >= 78 ? "高戰力拍檔" : "需明確權責"}`,` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:41` | `if (score >= 68) return "利好";` | intentional | 交叉驗證極性，須與面板圖例一致 |
| `src/lib/engines/crossVerificationEngine.ts:42` | `if (score <= 52) return "警示";` | intentional | 交叉驗證極性，須與面板圖例一致 |
| `src/lib/engines/crossVerificationEngine.ts:360` | `const baziBull = kPoint ? kPoint.trend === "bull" : bazi.dayMaster.strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/crossVerificationEngine.ts:391` | `const highYearPressure = ziwei.targetYearInfo.pressureScore >= 65;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:398` | `bazi.dayMaster.strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/crossVerificationEngine.ts:733` | `signalType === "強共識信號" && weightedScore >= 65 && cautionW < 0.6` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:790` | `finding: `總格 ${nameology.fiveGrids.zongGe.num} 畫（${nameology.fiveGrids.zongGe.luck}），中晚年蓄財結構${nameology.baz...` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:848` | `signalType === "強共識信號" && weightedScore >= 66` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1123` | `signalType === "強共識信號" && weightedScore >= 66 && cautionW < 0.6` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1125` | `: signalType === "強共識信號" && (cautionW >= 0.6 \|\| weightedScore < 56)` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1144` | `(bazi.dayMaster.strengthScore >= 38 && bazi.dayMaster.strengthScore <= 68 ? 9 : -7) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/crossVerificationEngine.ts:1293` | `avgScore >= 68 ? "偏吉順勢" : avgScore <= 54 ? "須防張力" : "平穩中性";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1379` | `eastWestDimSyncScore >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1381` | `: eastWestDimSyncScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1567` | `isStrong: bazi.dayMaster.strengthScore >= 50,` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:145` | `const bzWealthStrong = wealthTg >= 1 && dmScore >= 50;` | pending-or-domain | 合參財富日主切點已對齊 >= 50 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:197` | `const bzBalanced = dmScore >= 38 && dmScore <= 68;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:243` | `const bzYearGood = annualScore >= 68;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:301` | `nearBoundary ? "需時辰覆核" : confidenceScore >= 76 ? "高把握度" : "中把握度";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/adaptivePsychometricsEngine.ts:274` | `const highAnx = anxietyScore >= 55;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/adaptivePsychometricsEngine.ts:275` | `const highAvo = avoidanceScore >= 55;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/livingChartVernacularEngine.ts:104` | `topDimensionScore >= 72 ? "high" : topDimensionScore >= 58 ? "balanced" : "restorative";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/metaphysicalV2Modules.ts:382` | `// L0 hard-thresholding: keep top 2-3 genuinely active sparse terms (score >= 42)` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/metaphysicalV2Modules.ts:384` | `.filter((c) => c.activationScore >= 42)` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/neuroSymbolicLabEngine.ts:204` | `if (caiXing >= 3 && yinXing > 0 && bazi.dayMaster.strengthScore < 48) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts:668` | `if (score >= 66) return { level: "high", levelLabel: "高顯著" };` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts:669` | `if (score <= 35) return { level: "low", levelLabel: "內斂穩健" };` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts:1039` | `riskScore >= 65 && horizonScore >= 60` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts:1045` | `: riskScore <= 40 && horizonScore >= 55` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts:1051` | `: autonomyScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:377` | `if (score >= 76 && hasChong) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:391` | `} else if (score <= 58) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:414` | `if (isRobWealth \|\| score <= 58) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:429` | `score >= 76 && !hasChong` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:431` | `: score <= 58 \|\| hasChong` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/multiSystemEngine.ts:387` | `score >= 85 ? "上吉日" : score >= 70 ? "順遂日" : score >= 52 ? "平穩日" : "宜低調";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/natalKabbalahEngine.ts:248` | `score >= 82 ? "核心顯化" : score >= 68 ? "穩定支撐" : "潛能待啟";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:157` | `if (score >= 76) return "強勢主場";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:158` | `if (score >= 64) return "穩健向好";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:159` | `if (score >= 52) return "蓄勢待發";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:253` | `const highPressure = pressureScore >= 65;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:292` | `(dm.strengthScore >= 35 && dm.strengthScore <= 72 ? 14 : 6) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/overallSynthesisEngine.ts:326` | `dayMasterDriveCopy(dm.strengthScore).strongDrive` | intentional | 消費者文案改走 dayMasterStrength 三檔，不再內聯 >= 50 |
| `src/lib/engines/overallSynthesisEngine.ts:328` | `dayMasterDriveCopy(dm.strengthScore).coreAdvantage` | intentional | 消費者文案改走 dayMasterStrength 三檔，不再內聯 >= 50 |
| `src/lib/engines/overallSynthesisEngine.ts:409` | `pressureScore >= 65` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:456` | `overallScore >= 76` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:458` | `: overallScore >= 64` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:460` | `: overallScore >= 54` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:623` | `const dmStrong = dayMasterStrengthTier(dm.strengthScore) !== "身弱";` | intentional | 總論 dmStrong 改走三檔：非身弱即視為可推進 |
| `src/lib/engines/overallSynthesisEngine.ts:741` | `nameology.baziMatchScore >= 75` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1069` | `qScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1071` | `: qScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1073` | `: qScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1094` | `avoid: worstInQ && worstTgMeta && worstInQ.score <= 64` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:115` | `score >= 80` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:117` | `: score >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:119` | `: score >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:126` | `else if (evaluated.shenShaTags.includes("天乙貴人月") && score >= 72) tag = "天乙貴人・利合作";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:127` | `else if (isCombo && score >= 72) tag = "六合貴人・利結盟";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:128` | `else if (score >= 80) tag = `喜${zEl}爆發・利推進`;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:129` | `else if (["正財", "偏財"].includes(tenGod) && score >= 68) tag = "財星發力・利談單";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:131` | `else if (score < 56) tag = `忌${zEl}承壓・控節奏`;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:337` | `dmStrong: dm.strengthScore >= 50,` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/personalProfileEngine.ts:413` | `(dm.strengthScore >= 38 && dm.strengthScore <= 66 ? 7 : -6) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:466` | `(dm.strengthScore >= 46 ? 4 : dm.strengthScore < 30 ? -6 : 0) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:513` | `(dm.strengthScore >= 50 ? 6 : dm.strengthScore < 34 ? -8 : 0) +` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/personalProfileEngine.ts:536` | `wealthCopy.profilePros` | intentional | 財富 pros 改走 dayMasterWealthCopy 三檔 |
| `src/lib/engines/personalProfileEngine.ts:544` | `wealthCopy.profileDeep` | intentional | 財富深讀改走 dayMasterWealthCopy 三檔 |
| `src/lib/engines/personalProfileEngine.ts:548` | `wealthCopy.canCarryWealth` | intentional | 財富情境改走 canCarryWealth 三檔 |
| `src/lib/engines/personalProfileEngine.ts:558` | `wealthCopy.profileTrack` | intentional | 財富賽道改走 dayMasterWealthCopy 三檔 |
| `src/lib/engines/qimenLiveEngine.ts:531` | `: rawScore >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:533` | `: rawScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:535` | `: rawScore >= 52` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:676` | `score >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:678` | `: score >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:683` | `score >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:687` | `: score >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:833` | `: primaryPalace.score >= 78 && rel.tone !== "cinnabar"` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:332` | `avgScore >= 76` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:334` | `: avgScore >= 62` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:336` | `: avgScore >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:170` | `if (!isJiYear && annualScore >= 64 && wealthHasJi) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:205` | `if (isDayMasterStrongTier(dm.strengthScore) && pressureScore >= 62) {` | intentional | 衝突圖譜身強改走三檔 >= 56 |
| `src/lib/engines/schoolConflictGraphEngine.ts:219` | `if (!isJiYear && annualScore >= 62 && hasClash) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:356` | `if (cScore - lScore >= 11 && lScore < 68) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:369` | `if (nameology.baziMatchScore < 68 && eastAvg >= 68) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/tarotEngine.ts:1451` | `if (momentumScore >= 58 && !finalCard.isReversed && reversedRatio <= 0.34) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/tarotEngine.ts:1454` | `} else if (momentumScore <= 22 \|\| reversedRatio >= 0.6) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:668` | `totalScore >= 26` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:670` | `: totalScore >= 20` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:672` | `: totalScore >= 14` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/mcp/manifest.ts:290` | `(biJieCluster ? biJieCluster.pct >= 32 : bazi.dayMaster.strengthScore >= 75);` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/ziweiStressHeatmapEngine.ts:139` | `overlapIndex >= 2.5 ? "high" : overlapIndex >= 1.5 ? "watch" : "calm"` | intentional | 紫微多年 Triple-Ji 疊沖分帶，不是生活指數五分帶 |
| `src/lib/engines/ziweiStressHeatmapEngine.ts:73` | `const energyMultiplier: 0.7 \| 0.5 = hasSha ? 0.5 : 0.7;` | intentional | 空宮借星能量折減：無煞 0.70／對宮六煞 0.50 |
| `src/lib/scoreBands.ts:16` | `if (score >= 80) return "強勢順風";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:17` | `if (score >= 68) return "偏順";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:18` | `if (score >= 55) return "中性平穩";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:19` | `if (score >= 45) return "偏守";` | canonical | 全站五分帶 SSOT |

## 4. 維護

1. 新增 0–100 生活指數時，優先呼叫 `scoreBandLabel` / `formatScoreWithBand`。
2. 交叉驗證極性若改門檻，必須同步 `crossVerificationEngine.ts` 與 `CrossVerificationPanel.tsx` 圖例。
3. 消費者日主文案必須走 `dayMasterStrength.ts` 三檔；正格喜用神扶抑仍用 `>= 50`。
4. 本頁不授權直接改引擎；對齊工作另開引擎批並跑 `npm run verify`。
