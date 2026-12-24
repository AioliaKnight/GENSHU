# GENSHU · 玄樞 — 分數門檻登錄簿（SCORE_THRESHOLDS）

> 本頁只做文件登錄，不改引擎邏輯。0–100 指數的全站定性五分帶以 [`src/lib/scoreBands.ts`](../src/lib/scoreBands.ts) 為準。
> 中性基準 `SCORE_NEUTRAL = 60`。呈現分數處應附定性標籤，避免假精確。

## 1. 全站五分帶（Canonical）

| 門檻 | 標籤 | 檔案 |
| :--- | :--- | :--- |
| `score >= 80` | 強勢順風 | `src/lib/scoreBands.ts:16` |
| `score >= 68` | 偏順 | `src/lib/scoreBands.ts:17` |
| `score >= 55` | 中性平穩 | `src/lib/scoreBands.ts:18` |
| `score >= 45` | 偏守 | `src/lib/scoreBands.ts:19` |
| 其餘 | 宜守沉澱 | `src/lib/scoreBands.ts:20` |

目前直接引用 `scoreBands` 的消費者：`src/components/panels/RunesPanel.tsx`（`formatScoreWithBand`）。其餘畫面若自行切色，列入待對齊。

## 2. 分類規則

- **canonical**：`scoreBands.ts` 五分帶。
- **intentional**：領域語意與五分帶不同，刻意保留。包含日主旺衰（`strengthScore >= 50` 已於 2026-12-24 對齊八字主盤）、交叉驗證極性（`>= 68` 利好／`<= 52` 警示，須與 `CrossVerificationPanel.tsx` 圖例一致）、姓名學等第、歲運 L1/L2/L3 層級。
- **pending-alignment**：同樣是 0–100 生活指數或 UI 色帶，卻使用 `80/65`、`76/64`、`82/70/58`、`76/60` 等切點，後續應對齊 `scoreBands` 或在 `docs/DEVIATIONS.md` 補登理由。
- **pending-or-domain**：引擎內部加權或古法切點，不一定是對使用者展示的五分帶；改動前先讀對應規格。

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
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:60` | `highCount: list.filter((f) => f.score >= 78).length,` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:61` | `watchCount: list.filter((f) => f.score < 78).length,` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:67` | `if (facetFilter === "strengths") return list.filter((f) => f.score >= 78);` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:68` | `if (facetFilter === "watchouts") return list.filter((f) => f.score < 78);` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:368` | `f.score >= 82` | pending-alignment | UI 色帶未走 scoreBands |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx:370` | `: f.score >= 70` | pending-alignment | UI 色帶未走 scoreBands |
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
| `src/lib/data/compatibilityNarrativeDB.ts:1162` | `return score >= 82` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1164` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1182` | `return score >= 80` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1184` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1202` | `return score >= 80` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/data/compatibilityNarrativeDB.ts:1204` | `: score >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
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
| `src/lib/data/ziweiSixDomainsDB.ts:686` | `ziwei.targetYearInfo.pressureScore >= 68` | pending-alignment | 敘事分層切點待對齊或補登偏差 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:211` | `hasExtremeImbalance: bazi.dayMaster.strengthScore >= 76 \|\| bazi.dayMaster.strengthScore <= 24,` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:422` | `'日主「${dmGan}${dmEl}（${bazi.dayMaster.strengthLabel}）」對照 ${gz} 流年五行（${ganEl}${zhiEl}），氣機負荷${health...` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:487` | `careerScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:489` | `: careerScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:507` | `wealthScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:509` | `: wealthScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:528` | `: marriageScore >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:546` | `healthScore >= 72` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziBenchmarkDomainEngine.ts:548` | `: healthScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziClassicalMechanismEngine.ts:162` | `if (bazi.dayMaster.strengthScore <= 26 \|\| bazi.dayMaster.strengthLabel === "從格傾向") {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:273` | `if (strengthScore >= 70) strengthLabel = "身極旺";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:274` | `else if (strengthScore >= 56) strengthLabel = "身旺";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:275` | `else if (strengthScore >= 50) strengthLabel = "中和偏旺";` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziEngine.ts:276` | `else if (strengthScore >= 44) strengthLabel = "中和";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:277` | `else if (strengthScore >= 36) strengthLabel = "中和偏弱";` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:281` | `const isStrong = strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziEngine.ts:937` | `mScore >= 76 ? "旺運" : mScore <= 58 ? "宜守" : "平穩";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziEngine.ts:1033` | `(strengthScore >= 38 && strengthScore <= 66 ? 8 : strengthScore < 24 \|\| strengthScore > 76 ? -8...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziEngine.ts:1081` | `(isStrong ? 7 : strengthScore < 34 ? -8 : -1) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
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
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:315` | `score >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:328` | `score >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:347` | `(ziwei.targetYearInfo.pressureScore >= 65 ? 14 : 0) +` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:362` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:364` | `score >= 60` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:377` | `score >= 60` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:413` | `level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:415` | `score >= 60` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:428` | `score >= 60` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:545` | `if (ziwei.targetYearInfo.pressureScore >= 65) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:550` | `hasImbalance && (annualCollision.severityLevel >= 2 \|\| owlStealsFood \|\| ziwei.targetYearInfo....` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:552` | `: hasImbalance \|\| ziwei.targetYearInfo.pressureScore >= 62 \|\| owlStealsFood` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:743` | `dm.strengthScore >= 50 && (wealthCnt >= 2 \|\| wealthHasHuaLu) && !wealthHasHuaJi && peerCnt <= 3` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:745` | `: (peerCnt >= 3 && dm.strengthScore >= 52) \|\| wealthHasHuaJi \|\| dm.strengthScore < 38` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:750` | `hasShaPoLang \|\| (dm.strengthScore >= 58 && (officialCnt >= 2 \|\| peerCnt >= 2))` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:752` | `: outputCnt >= 2 && dm.strengthScore >= 44` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:754` | `: dm.strengthScore < 44 \|\| (sealCnt >= 2 && officialCnt >= 2)` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:819` | `(dm.strengthScore >= 50 ? 12 : -8) +` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:831` | `(dm.strengthScore < 40 ? 10 : 0) -` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:845` | `(dm.strengthScore >= 54 ? 10 : -8) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:868` | `(dm.strengthScore >= 54 ? 14 : -10) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts:874` | `(dm.strengthScore < 46 ? 14 : -8) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/baziSiheEngine.ts:323` | `consensusScore >= 76 ? "高" : consensusScore >= 60 ? "中" : "低";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/companyNamingEngine.ts:367` | `totalScore >= 82` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/companyNamingEngine.ts:369` | `: totalScore >= 70` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/companyNamingEngine.ts:371` | `: totalScore >= 56` | intentional | 姓名學等第，不套生活指數五分帶 |
| `src/lib/engines/compatibilityEngine.ts:434` | `careerScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:454` | `longevityScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:480` | `ewGap <= 10 && eastScore >= 70 && westScore >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/compatibilityEngine.ts:747` | `roleTag: '合夥分工・${aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向帶財" : businessScore >= 78 ? "高戰力拍檔" ...` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:41` | `if (score >= 68) return "利好";` | intentional | 交叉驗證極性，須與面板圖例一致 |
| `src/lib/engines/crossVerificationEngine.ts:42` | `if (score <= 52) return "警示";` | intentional | 交叉驗證極性，須與面板圖例一致 |
| `src/lib/engines/crossVerificationEngine.ts:349` | `const baziBull = kPoint ? kPoint.trend === "bull" : bazi.dayMaster.strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/crossVerificationEngine.ts:380` | `const highYearPressure = ziwei.targetYearInfo.pressureScore >= 65;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:387` | `bazi.dayMaster.strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/crossVerificationEngine.ts:718` | `signalType === "強共識信號" && weightedScore >= 65` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:773` | `finding: '總格 ${nameology.fiveGrids.zongGe.num} 畫（${nameology.fiveGrids.zongGe.luck}），中晚年蓄財結構${nam...` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:831` | `signalType === "強共識信號" && weightedScore >= 66` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1100` | `signalType === "強共識信號" && weightedScore >= 66` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1102` | `: signalType === "強共識信號" && weightedScore < 56` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1119` | `(bazi.dayMaster.strengthScore >= 38 && bazi.dayMaster.strengthScore <= 68 ? 9 : -7) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/crossVerificationEngine.ts:1268` | `avgScore >= 68 ? "偏吉順勢" : avgScore <= 54 ? "須防張力" : "平穩中性";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1354` | `eastWestDimSyncScore >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1356` | `: eastWestDimSyncScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/crossVerificationEngine.ts:1542` | `isStrong: bazi.dayMaster.strengthScore >= 50,` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:83` | `const bzWealthStrong = wealthTg >= 1 && dmScore >= 40;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:121` | `const bzBalanced = dmScore >= 38 && dmScore <= 68;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:151` | `const bzYearGood = annualScore >= 68;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/hecanCounterEvidenceEngine.ts:208` | `nearBoundary ? "需時辰覆核" : confidenceScore >= 76 ? "高把握度" : "中把握度";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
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
| `src/lib/engines/monthlyTransitEngine.ts:375` | `if (score >= 76) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:386` | `} else if (score <= 58) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:409` | `if (isRobWealth \|\| score <= 58) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:424` | `score >= 76` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/monthlyTransitEngine.ts:426` | `: score <= 58 \|\| isClash` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/multiSystemEngine.ts:387` | `score >= 85 ? "上吉日" : score >= 70 ? "順遂日" : score >= 52 ? "平穩日" : "宜低調";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/natalKabbalahEngine.ts:248` | `score >= 82 ? "核心顯化" : score >= 68 ? "穩定支撐" : "潛能待啟";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:155` | `if (score >= 76) return "強勢主場";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:156` | `if (score >= 64) return "穩健向好";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:157` | `if (score >= 52) return "蓄勢待發";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:251` | `const highPressure = pressureScore >= 65;` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:290` | `(dm.strengthScore >= 35 && dm.strengthScore <= 72 ? 14 : 6) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/overallSynthesisEngine.ts:324` | `'以 ${dm.gan}${dm.element}（${dm.patternName}）為核心，你的底牌屬於「${dm.strengthScore >= 50 ? "自帶推動力、敢自己扛事" :...` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/overallSynthesisEngine.ts:326` | `'你的先天結構結合【${dm.patternName}】與人類圖【${humanDesign.type}】，核心優勢在於${dm.strengthScore >= 50 ? "主見清晰且能扛住關...` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/overallSynthesisEngine.ts:401` | `pressureScore >= 65` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:448` | `overallScore >= 76` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:450` | `: overallScore >= 64` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:452` | `: overallScore >= 54` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:613` | `const dmStrong = dm.strengthScore >= 50;` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/overallSynthesisEngine.ts:721` | `nameology.baziMatchScore >= 75` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1049` | `qScore >= 78` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1051` | `: qScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1053` | `: qScore >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/overallSynthesisEngine.ts:1074` | `avoid: worstInQ && worstTgMeta && worstInQ.score <= 64` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:114` | `score >= 80` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:116` | `: score >= 70` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:118` | `: score >= 58` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:125` | `else if (evaluated.shenShaTags.includes("天乙貴人月") && score >= 72) tag = "天乙貴人・利合作";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:126` | `else if (isCombo && score >= 72) tag = "六合貴人・利結盟";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:127` | `else if (score >= 80) tag = '喜${zEl}爆發・利推進';` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:128` | `else if (["正財", "偏財"].includes(tenGod) && score >= 68) tag = "財星發力・利談單";` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:130` | `else if (score < 56) tag = '忌${zEl}承壓・控節奏';` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/personalProfileEngine.ts:330` | `dmStrong: dm.strengthScore >= 50,` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/personalProfileEngine.ts:406` | `(dm.strengthScore >= 38 && dm.strengthScore <= 66 ? 7 : -6) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:459` | `(dm.strengthScore >= 46 ? 4 : dm.strengthScore < 30 ? -6 : 0) +` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:506` | `(dm.strengthScore >= 50 ? 6 : dm.strengthScore < 34 ? -8 : 0) +` | intentional | 日主旺衰領域門檻，與生活指數五分帶分開 |
| `src/lib/engines/personalProfileEngine.ts:529` | `pros: '${dm.strengthScore >= 52 ? "八字身強能承財，具備吃下較大商業波段與高單價專案的底氣；" : "八字擅長借勢平台與系統分潤，走長期複利最穩；"}${zwW...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:537` | `'八字層面，你屬【${dm.strengthLabel}】結構：${dm.strengthScore >= 52 ? "身強能任財，具備主動開拓與把握波段紅利的承載力，最適合『高毛利主業現金流＋...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:541` | `practicalScenario: dmVern.buildWealthScenario(dm.strengthScore >= 52, topMonths.slice(0, 2).map((...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/personalProfileEngine.ts:551` | `idealMatchOrTrack: '財富加速器：${dm.strengthScore >= 52 ? "主動開拓＋波段收割" : "專業現金流＋長期資產定投"}（喜用：${dm.xiYong...` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/qimenLiveEngine.ts:531` | `: rawScore >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:533` | `: rawScore >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:535` | `: rawScore >= 52` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:676` | `score >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:678` | `: score >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:683` | `score >= 82` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:687` | `: score >= 68` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/qimenLiveEngine.ts:828` | `: primaryPalace.score >= 78 && rel.tone !== "cinnabar"` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:332` | `avgScore >= 76` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:334` | `: avgScore >= 62` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/runesEngine.ts:336` | `: avgScore >= 50` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:168` | `if (!isJiYear && annualScore >= 64 && wealthHasJi) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:203` | `if (dm.strengthScore >= 54 && pressureScore >= 62) {` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/engines/schoolConflictGraphEngine.ts:216` | `if (!isJiYear && annualScore >= 62 && hasClash) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:353` | `if (cScore - lScore >= 11) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/schoolConflictGraphEngine.ts:366` | `if (nameology.baziMatchScore < 68 && eastAvg >= 68) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/tarotEngine.ts:1451` | `if (momentumScore >= 58 && !finalCard.isReversed && reversedRatio <= 0.34) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/tarotEngine.ts:1454` | `} else if (momentumScore <= 22 \|\| reversedRatio >= 0.6) {` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:668` | `totalScore >= 26` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:670` | `: totalScore >= 20` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/engines/vedicYogaAndCompatEngine.ts:672` | `: totalScore >= 14` | pending-or-domain | 引擎內部門檻，改前先讀規格 |
| `src/lib/mcp/manifest.ts:249` | `(biJieCluster ? biJieCluster.pct >= 32 : bazi.dayMaster.strengthScore >= 75);` | intentional | 日主旺衰相關切點，改動前對照 baziEngine 與 DEVIATIONS |
| `src/lib/scoreBands.ts:16` | `if (score >= 80) return "強勢順風";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:17` | `if (score >= 68) return "偏順";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:18` | `if (score >= 55) return "中性平穩";` | canonical | 全站五分帶 SSOT |
| `src/lib/scoreBands.ts:19` | `if (score >= 45) return "偏守";` | canonical | 全站五分帶 SSOT |

## 4. 維護

1. 新增 0–100 生活指數時，優先呼叫 `scoreBandLabel` / `formatScoreWithBand`。
2. 交叉驗證極性若改門檻，必須同步 `crossVerificationEngine.ts` 與 `CrossVerificationPanel.tsx` 圖例。
3. 本頁不授權直接改引擎；對齊工作另開引擎批並跑 `npm run verify`。
