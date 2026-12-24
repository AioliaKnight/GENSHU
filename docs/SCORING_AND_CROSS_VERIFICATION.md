# 評分與交叉驗證（SCORING_AND_CROSS_VERIFICATION）

> 本頁說明評分管線與三引擎職責。門檻行號以 [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md) 為準。任務分流見 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md)「三引擎職責」。

## 1. 管線

`POST /api/analyze` → `runUnifiedAnalysis`（`multiSystemEngine.ts`）：

1. `buildCrossVerification`（`crossVerificationEngine.ts`）產出六維 × 十脈矩陣。
2. `buildMasterSynthesis`（`overallSynthesisEngine.ts`）讀入交叉驗證維度與總共振分，再呼叫衝突圖譜與實境校準。
3. 合參反證由 UI 直接呼叫，不進入十脈加權。

三者不可互相替代：合參看雙盤是否打架；交叉驗證看十脈分數；衝突圖譜看流派為什麼不同意。

## 2. 交叉驗證 `crossVerificationEngine.ts`

唯一匯出：`buildCrossVerification`。檔案超過 1500 行，載入前先過濾。

- 六維：事業官祿、財運累積、感情人際、壓力健康、流年轉折、天賦決策。
- 十脈：`bazi`、`ziwei`、`fengShui`、`qimen`、`nameology`、`natalChart`、`vedicNakshatra`、`humanDesign`、`natalTarot`、`numerologyRunes`。權重加總 100。
- 有時辰：八字 25、紫微 22、星盤 16、月宿 10、人類圖 9、塔羅 5、風水 4、靈數盧恩 4、奇門 3、姓名 2。
- 未知時辰：改權重後精度指數 82，加總仍為 100。
- 極性：`score >= 68` 利好、`score <= 52` 警示、其餘中性。須與 `CrossVerificationPanel.tsx` 圖例一致。
- 系統摘要語氣另用 `avgScore >= 68` 偏吉順勢、`avgScore <= 54` 須防張力。
- 根契約 Ask-First 的產品層權重敘事為 BaZi+ZiWei 65%／西方緊相位＋人類圖 25%／輔助 10%；引擎內實作是上列十脈百分權重，改任一側都要先問。

東西均分與加權分遵守凸組合：`min(eastAvg, westAvg) <= weightedScore <= max(...)`。

## 3. 合參反證 `hecanCounterEvidenceEngine.ts`

匯出 `runBaziZiWeiCounterEvidenceAudit(bazi, ziwei)`。對齊結果為 `雙盤共振`／`部分分歧`／`顯著反證`，並拆時辰邊界與歷史夏令時把握度。`HecanCounterEvidenceCard.tsx` 直接呼叫；`scripts/tests/01-classic-engines.mjs` 有回歸。不做十脈加權。

## 4. 派系衝突 `schoolConflictGraphEngine.ts`

匯出 `buildSchoolConflictReport`。14 組具名偵測、峰值加權張力（`0.55 * max + 0.45 * avg + 離散度修正`）、類別多樣取前幾筆。資料在 `schoolConflictArbitrationDB.ts`。身強判定走 `isDayMasterStrongTier`；沖刑觸發走 `pickClashOrXingTrigger`。UI：`SchoolConflictArbitrationChamber.tsx`。

## 5. 實境校準 `baziRealLifeCalibrationEngine.ts`

匯出 `buildRealLifeCalibrationReport`。四塊：

1. 給定流年的領域排序（健康長輩、婚戀家宅、財務負債、事業移動、情緒過載）。
2. 早年大運 0–24 與出身／學習。
3. 五行過旺（≥42%）或過弱（≤6%）疊歲運觸發的壓力警示（非醫療）。
4. 婚戀四象限：務實互助／獨立晚婚／現實磨合／高張力分合防線。

由 `overallSynthesisEngine.ts` 掛入總論。

## 6. 總論 `overallSynthesisEngine.ts`

唯一匯出：`buildMasterSynthesis`。不重跑交叉驗證或合參。會呼叫 `buildSchoolConflictReport`、`buildRealLifeCalibrationReport`，並組 `plainLanguageDigest` 與溯源引用。消費者日主文案走 `dayMasterStrength.ts` 三檔。

## 7. 分數帶對齊

全站 0–100 定性五分帶：`80 / 68 / 55 / 45`（`src/lib/scoreBands.ts`）。中性基準 `SCORE_NEUTRAL = 60`。

| 層 | 切點 | 說明 |
| :--- | :--- | :--- |
| 五分帶 | 80／68／55／45 | UI 定性標籤 SSOT |
| 交叉驗證極性 | ≥68 利好／≤52 警示 | intentional，對齊面板圖例 |
| 正格扶抑 | `strengthScore >= 50` | 喜用神分流，見 DEVIATIONS |
| 消費者三檔 | ≥56 身強／44–55 中和／≤43 身弱 | `dayMasterStrength.ts` |

其餘硬編碼切點分類見 [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md)。
