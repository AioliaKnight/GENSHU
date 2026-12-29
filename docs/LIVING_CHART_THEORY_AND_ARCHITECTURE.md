# GENSHU · 玄樞活盤實驗室：新一代計算命理學完整理論與模型架構（v2.0）

> **閱讀順序**：現行口徑為五軌校準＋四分類、白話呈現、錢的節奏準備中；下文 M1–M8 為歷史架構對照，勿當現行模組清單。
## 一、公理化理論基礎（Axiomatic Foundations）

新一代命理學預測（神經符號計算命理學，Neuro-Symbolic Computational Metaphysics, NS-CM）建立在四條可檢驗公理之上：

1. **先驗有限性公理（Bounded Informative Prior）**：基於出生時空座標 $c = (t_{\text{solar}}, \phi, \lambda, g)$ 的東西方命理體系，提供個體行為傾向與週期敏感度的初始機率分佈（Prior），其資訊熵恆大於零，不構成決定論判決。
2. **個體非遍歷性公理（Idiographic $N=1$ Non-Ergodicity）**：群體橫斷面規律無法直接等同於單一個體的縱向時間演化；精準預測必須在個體時間序列 $t = 1, \dots, T$ 上動態校準。
3. **可證偽校準公理（Pre-Registered Falsifiability）**：預測必須在事件發生前封存不可竄改的指紋，並在事後以嚴格適當評分規則（Brier Score / CRPS）接受檢驗。
4. **反巴納姆與主權公理（Anti-Barnum & Agency Sovereignty）**：輸出必須在跨命盤對照中維持統計顯著的個人鑑別力，且所有推演皆以賦能個體決策為終點，資料預設留存於本機瀏覽器。

## 二、形式化狀態空間定義

系統在時間 $t$ 與空間方位 $\mathbf{r}$ 上維護複合潛在狀態：

$$\mathcal{S}(t, \mathbf{r}) = \bigl(\mathbf{z}_t,\; \mathbf{P}_t,\; \mathbf{q}_t,\; \mathbf{w}_t,\; \psi_t,\; \mathbf{r}\bigr)$$

- $\mathbf{z}_t \in [0, 100]^6$：六維統一行為空間潛在狀態均值（推進、穩健、共鳴、洞見、變通、修復）。
- $\mathbf{P}_t \in \mathbb{R}^{6 \times 6}$：潛在狀態共變異數矩陣（對角線代表各維度不確定度 $\sigma_{t,d}^2$）。
- $\mathbf{q}_t \in \Delta^4$：玄學五行氣機分佈（木、火、土、金、水，$\sum_{k=1}^5 q_{t,k} = 1$）。
- $\mathbf{w}_t \in \Delta^{M-1}$：$M$ 套命理體系／流派的個人化動態信任權重。
- $\psi_t \in [0, 2\pi)$：天文節氣與太陽黃經相位角；$\mathbf{r}$ 為空間方位與住宅控制項。

## 三、八大核心演算法模組（M1–M8）

| 模組 | 名稱 | 核心演算法與數學形式 | 對應實作檔案 |
| --- | --- | --- | --- |
| M1 | 多系統先驗與衝突檢定 | 六維投影 $\mu_0$、離散度 $\sigma_0$、Dempster-Shafer 衝突質量 $K$ | `computationalMetaphysicsEngine.ts`, `neuroSymbolicLabEngine.ts` |
| M2 | 52 題自適應心理計量 | 2PL-IRT、期望後驗（EAP）、Fisher 資訊量選題（15 OCEAN + 24 Jung8 + 13 Decision） | `psychometricLabSuiteEngine.ts`, `adaptivePsychometricsEngine.ts` |
| M3 | 連續時間貝氏狀態濾波 | Ornstein-Uhlenbeck 回歸過程 + Kalman-Bayesian 共軛更新 | `idiographicDynamicsEngine.ts`, `computationalMetaphysicsEngine.ts` |
| M4 | 玄學本體動力學 | 五行生剋流動、喜用神後驗轉移、Cosinor 諧波、Kuramoto 相位耦合 | `metaphysicalLivingCoreEngine.ts`, `metaphysicalV2Modules.ts` |
| M5 | 線上專家集成權重 | Online Hedge 指數乘權（遺憾上界 $\sqrt{2T\ln M}$） | `predictiveForecastEngine.ts` |
| M6 | 誤差帶與結構變點 | Adaptive Conformal Inference (ACI) + Page-Hinkley 變點偵測 | `nsCmV8DecisionEngine.ts` |
| M7 | 因果圖與反事實沙盤 | 時間滯後條件獨立、Pareto 多目標世界線、Contextual UCB1 | `nsCmV9FrontierEngine.ts`, `activeInferenceCausalEngine.ts` |
| M8 | 事前凍結帳本與轉譯 | 雜湊凍結指紋、Brier / CRPS 評分、Anti-Barnum 稽核、白話收斂轉譯 | `forecastAuditLedger.ts`, `livingChartVernacularEngine.ts` |

## 四、三階段誠實資料成熟度治理（Cold-Start Governance）

| 成熟度階段 | 觸發條件 | 啟用模組與誠實揭露 |
| --- | --- | --- |
| 階段一：先天先驗預覽 | 實測 0–2 天且心理題 < 10 題 | 顯示十脈先驗與節氣預覽，明確標示高階因果僅供結構預覽 |
| 階段二：個人節律顯影 | 實測 3–6 天或心理題 >= 10 題 | 啟用 52 題 IRT-EAP 精準度增益與貝氏後驗偏移 |
| 階段三：真實實測校準 | 實測 >= 7 天（因果 >= 14 天） | 啟用 OU 慣性、Cosinor、Online Hedge 個人權重與月度 Brier 帳本 |

## 五、全站既有引擎反向耦合大一統架構（v2.0 Evolution）

1. **五層嵌套時間尺度共振**：結合 `baziLuckDrilldownEngine`、`ziweiHoroscopeEngine`、`heluoLishuEngine`、`monthlyTransitEngine` 與 `qimenLiveEngine`，將外驅動升級為十年、流年、流月、流日與時辰五層疊加場，區分慢波趨勢與短波雜訊。
2. **不確定性二分法（時辰誤差 × 流派競爭）**：結合 `baziRealLifeCalibrationEngine`、`baziFiveSchoolReasoningEngine` 與 `schoolConflictGraphEngine`，拆分 $\sigma_0^2 = \sigma_{\text{time}}^2 + \sigma_{\text{school}}^2$，以 52 題心理作答支援貝氏定時辰與流派權重競爭。
3. **量化波動率與最大回撤理論**：引入 `klineQuantEngine`（MA5/MA10、黃金交叉、Max Drawdown）至風險層，從單點分數升級為「期望報酬 × 波動回撤」二維策略象限。
4. **時空耦合場論**：整合 `qizhengAndAcgEngine`（ACG 地理占星線）、`xuankongAndBazhaiEngine` 與 `yangzhaiGuaEngine`，將空間方位 $\mathbf{r}$ 視為可主動調節的控制變數。
5. **雙人耦合動力學**：整合 `compatibilityEngine`、`humanDesignCompositeDB` 與 `vedicYogaAndCompatEngine`，將單人 OU 狀態方程擴展為含合盤耦合矩陣 $\mathbf{\Gamma}_{AB}$ 的雙人互動系統。
6. **慢變數活盤（體）× 快變數占卜（用）× 原典與白話詞庫（證）**：將 `tarotDecisionEngine`、`liuyaoEngine` 與 `meihuaTiYongEngine` 作為 M7 世界線的事件條件輸入，並連結 `unifiedKnowledgeRegistry`（即時座數見 kbManifest）提供可追溯依據。
7. **沉浸式 52 題心理儀式與白話張力包裝（`v12.100–v12.103`）**：未完成心理量表自動引導作答並於完賽時觸發視覺回饋，同時透過 `siteWideLexiconDB.ts` 將內部 L1/L2/L3 張力定級轉譯為「微幅波動／變動提醒／轉折高峰」與一鍵白話解說，顯著降低一般使用者理解門檻。

## 五軌真引擎校準（2026-12-23，Lee 批准）

預測五軌皆為真引擎事件，種子相位已刪除：八字流日沖合、星盤真黃經相位、人類圖流日接通、紫微流月階梯、個人節奏打卡擬合（無打卡平線明標未校準）。過去一年原始分校準映射 50 基準（`cal = clamp(50 + 12 × clamp((raw − center)/sd, −3, +3), 5, 95)`），紫微眾數定心。舊四軌核對紀錄歸零重記並明說；順風、摩擦、回血分類記分不混總準度；零核對不顯示準度。分數映射為人定選擇公開可稽核，非準度保證。

星河呈現定案（Lee）：一條主線（校準後五軌合成），五股光證據層點開才看；十脈交叉改共振指標不當獨立看法，避免重複計算。


## v12.352 後補（2026-12-24 文件審計補齊）

- 紫微軌升級：流月底色 55%＋流日節奏 45%（`computeZiWeiDailyTransit`，流月宮起初一、逐日進一宮，流日干四化中州派表；與 iztro 公開口徑交叉驗證一致，未複製程式碼）。
- 心情天氣第四分類（力氣／時機／人際／回血＋心情）：心情由摩擦反向＋五軌合成＋個人節律，非診斷，低落顯示 1925；二軸滑桿（陰天↔晴天、想睡↔精神）EMA 平滑，少於 3 筆明示資料不足不合成。
- 共振改真事件相位：刪除雜湊種子相位，相位來自大限宮、流年宮、命宮地支、印星實測與官殺壓力；十脈交叉為共振指標不重複計票。
- 錢的節奏：無真引擎，明寫還在準備，不給假分數。
- 引擎版本 `five-track-calibrated-v3-ziwei-daily-mood`，權重重置明示、舊紀錄排除計數。
- M1–M8 為早期模組編號，現行以五軌＋四分類為準，M 編號僅供歷史對照。
