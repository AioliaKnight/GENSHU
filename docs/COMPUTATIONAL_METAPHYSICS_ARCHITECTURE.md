# 下一代計算命理 × 現代心理學架構與數學規格書（v2.0）

> **版本**：v2.0.0（持續演進至 NS-CM v10 / 活盤 v2.0）  
> **定位**：GENSHU · 天機玄樞 — 計算命理、自適應心理計量與結構因果決策引擎  
> **核心原則**：去外部 LLM 幻覺、純 TypeScript 確定性數學運算、Local-First 零知識隱私準備、非臨床自我覺察邊界  
> **關聯文件**：[全倉文件總索引 (`docs/README.md`)](./README.md) ｜ [高維進化數學理論 (`MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`)](./MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md) ｜ [AI 開發者圖譜 (`AI_DEVELOPER_GUIDE.md`)](./AI_DEVELOPER_GUIDE.md)

---

## 1. 典範轉移與 v2.0 四大核心升級

相較於傳統靜態命理與第一版啟發式原型，v2.0 架構吸收了開源心理計量、因果推論、時間生物學與本地優先同步四大領域的工程範式，形成四項結構升級：

1. **先驗驅動 IRT / CAT 自適應心理校準（Prior-Initialized CAT）**：以東西十脈先天先驗 $\mu_0$ 作為初始特質估計 $\hat{\theta}_0$，透過最大費雪資訊量（MFI）動態挑出 10–12 題高資訊量題目，並以標準誤停止規則（$\text{SE} \le 0.48$）自動收斂；同步納入 6 題 ECR-R 成人依附快篩。
2. **貝氏活盤校準與 Softmax 體系權重**：以共軛常態閉式解融合先天先驗、CAT 心理估計與附加式人生里程碑日誌，計算「天性 vs. 後天演化落差（$\Delta_{\text{NN}}$）」與個人化十脈共振權重。
3. **時間生物學 Cosinor 生理節律擬合**：以最小平方法閉式解擬合使用者的 7 日或近期精力打卡波，估計中值基線 $M$（MESOR）、振幅 $A$ 與峰值相位 $\phi$（Acrophase），與宏觀流年週期構成雙軌時間場。
4. **結構因果模型（SCM / DAG）與強制反駁敏感度檢驗**：顯式建立混雜因子（先驗 $C$、宏觀週期 $M_t$、未觀測干擾 $U$）、中介變數（微觀精力 $E_t$）與干預動作（$\text{do}(A)$），輸出 CBT 護欄淨提升效應（ATE）與**未觀測干擾翻轉門檻 $\delta_U^*$**。

---

## 2. v2.0 系統架構與資料流

```mermaid
flowchart LR
  subgraph L1["先驗與自適應觀測層"]
    A["十脈天文先驗\n(6D Prior μ₀, σ₀² → 初始 θ₀)"]
    B["IRT / CAT 自適應測評\n(MFI 選題 · SE 停題 · ECR-R 依附)"]
  end

  subgraph L2["零知識本地資料層 (Local-First Vault)"]
    C["附加式事件與節律日誌\n(Append-only Log · Versioned · CRDT Ready)"]
  end

  subgraph L3["核心推論層"]
    D["貝氏活盤核心\n(Conjugate Posterior Θₜ + Softmax 權重)"]
    E["Cosinor 雙軌時間場\n(宏觀流年 × E(t) = M + A cos(ωt - φ))"]
  end

  subgraph L4["形式因果與決策干預層"]
    F["SCM 因果決策沙盤\n(DAG · 顯式干擾 U · ATE · 翻轉門檻 δ_U*)"]
  end

  A -->|"Prior θ₀, σ₀"| B
  A -->|"Prior μ₀, σ₀²"| D
  B -->|"高信度觀測 x_cat"| C
  C -->|"Likelihood 更新"| D
  C -->|"精力序列"| E
  D -->|"Posterior Θₜ + Δ_NN"| F
  E -->|"雙軌共振係數"| F
```

---

## 3. 開源生態借鏡基準（GitHub Benchmark）

| 領域 | 參考專案 | 借鏡設計 | 在本專案的實作方式 |
| :--- | :--- | :--- | :--- |
| **大五人格引擎** | [KatherineGuoGuo/bigfive-open](https://github.com/KatherineGuoGuo/bigfive-open) / [b5-johnson-120-ipip-neo-pi-r](https://github.com/Alheimsins/b5-johnson-120-ipip-neo-pi-r) | 公領域 IPIP 題庫架構、反向計分與 0–100 正規化 | 建構 30 題分層題庫（含正反向計分與 6 維對齊） |
| **自適應測評（CAT）** | [douglasrizzo/catsim](https://github.com/douglasrizzo/catsim) / [bigdata-ustc/EduCAT](https://github.com/bigdata-ustc/EduCAT) / [eribean/girth](https://github.com/eribean/girth) | IRT 費雪資訊量（MFI）選題與標準誤停止規則 | 實作於 `adaptivePsychometricsEngine.ts`，以十脈先驗初始化 $\hat{\theta}_0$ |
| **依附與版本控管** | [cercol/cercol](https://github.com/cercol/cercol) / [AshitaOrbis/psyche-public](https://github.com/AshitaOrbis/psyche-public) / [urtuba/psytools](https://github.com/urtuba/psytools) | 嚴格題庫版本號（Dataset Versioning）與 ECR-R 成人依附維度 | 強制標註 `instrumentVersion` 並內建 6 題 ECR-R 依附分類 |
| **形式因果與反駁** | [py-why/dowhy](https://github.com/py-why/dowhy) / [causal-inference](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills/blob/main/skills/23-Learning-Bayesian-Statistics-baygent-skills/causal-inference/SKILL.md) | 顯式 DAG、未觀測干擾節點 $U$ 與反駁敏感度檢驗 | 升級 `buildScmCounterfactualAnalysis`，輸出假設清單、ATE 與 $\delta_U^*$ |
| **時間生物學節律** | [nnc-ufmg/circadipy](https://github.com/nnc-ufmg/circadipy) / [circadian-data-standards](https://github.com/circadianmentalhealth/circadian-data-standards) | Cosinor 餘弦節律擬合與標準化穿戴節律欄位 | 實作閉式最小平方 `fitCosinorRhythm` 並預留穿戴裝置欄位 |
| **零知識本地同步** | [evoluhq/evolu](https://github.com/evoluhq/evolu) / [btcopilot](https://github.com/patrickkidd/btcopilot) / TinyBase | Append-only Command Log、Local SQLite CRDT 與端對端加密 | 採版本化附加日誌結構，未來無縫銜接 Web IndexedDB 與 Expo SQLite 同步 |
| **貝氏推論與曆算** | [bayesjs/bayesjs](https://github.com/bayesjs/bayesjs) / [jsbayes-lcg](https://github.com/vangj/jsbayes-lcg) / [tianma-if/zhaoming](https://github.com/tianma-if/zhaoming) / [RedSC1](https://github.com/RedSC1/RedSC1) | 確定性連續高斯貝氏推論與 Local-First 曆算架構 | 以純 TS 閉式解運算，零採樣雜訊、零外部 LLM 依賴 |

---

## 4. 完整數學規格（v2.0）

### 4.1 統一 6 維行為座標與先天先驗
每個個體定義於 $v \in [0, 100]^6$：`O`（開放探索）、`C`（秩序執行）、`E`（外向推進）、`A`（關係親和）、`S`（情緒韌性）、`R`（風險槓桿）。由 $K=6$ 個獨立古典子引擎計算加權先驗均值 $\mu_{0,d}$ 與先驗變異數 $\sigma_{0,d}^2 = \sigma_{\text{base}}^2 + \sum_k w_k(s_{k,d}-\mu_{0,d})^2$。

### 4.2 先驗驅動 IRT / CAT 選題與更新
以 2PL 邏輯斯費雪資訊量（Fisher Information）評估每題對軸線 $d$ 的資訊貢獻：
$$P_i(\theta) = \frac{1}{1 + e^{-a_i(\theta - b_i)}}, \qquad I_i(\theta) = a_i^2 P_i(\theta)\bigl(1 - P_i(\theta)\bigr)$$
系統選取最大化效用 $U_i = I_i(\hat{\theta}_d)\cdot \text{SE}_d \cdot \gamma_{\text{cov}}$ 的題目，並以精準度疊加更新後驗估計與標準誤，當所有 6 軸 $\text{SE}_d \le 0.48$ 或達 12 題上限即自動停止。

### 4.3 共軛貝氏活盤與 Softmax 體系權重
$$\tau_{\text{post}, d} = \tau_{0,d} + \tau_{\text{obs}, d} + \tau_{\text{evt}, d}, \qquad \mu_{\text{post}, d} = \frac{\tau_{0,d}\mu_{0,d} + \tau_{\text{obs}, d}x_{\text{obs}, d} + \tau_{\text{evt}, d}x_{\text{evt}, d}}{\tau_{\text{post}, d}}$$
$$\Delta_{\text{NN}, d} = \mu_{\text{post}, d} - \mu_{0,d}, \qquad w_k^{*} = \frac{\exp(-\text{MAE}_k / 12)}{\sum_j \exp(-\text{MAE}_j / 12)}$$

### 4.4 Cosinor 微觀生理節律擬合
給定 $N \ge 3$ 筆時間點精力觀測 $(t_n, y_n)$ 與週期 $\tau = 7$ 天（$\omega = 2\pi/\tau$），展開為線性模型 $y_n = M + \beta \cos(\omega t_n) + \gamma \sin(\omega t_n) + \varepsilon_n$，透過 $3 \times 3$ 正規方程（Normal Equations）閉式求解 $(M, \beta, \gamma)$：
$$A = \sqrt{\beta^2 + \gamma^2}, \qquad \phi = \text{atan2}(\gamma, \beta) \bmod 2\pi, \qquad t_{\text{peak}} = \frac{\phi}{\omega}$$

### 4.5 結構因果模型（SCM）與未觀測干擾翻轉門檻
在因果圖 $\{C, M_t, U\} \to E_t \to Y$ 與 $\text{do}(A) \to Y$ 下：
- **護欄平均處理效應（ATE）**：$\text{ATE}_{\text{CBT}} = \mathbb{E}[Y \mid \text{do}(A=\text{guarded})] - \mathbb{E}[Y \mid \text{do}(A=\text{impulse})]$。
- **反駁敏感度門檻（$\delta_U^*$）**：給定當前共振指數 $R$ 與防呆警戒線 $R_{\text{crit}} = 52$，計算需承受多少強度的外部未觀測負向衝擊 $U$（以標準化衝擊點數計）才會使決策姿態翻轉為「蓄力防呆窗」，並與前提假設一併揭示給使用者。

### 4.6 抗巴納姆區分度（Anti-Barnum Discriminability）
跨樣本兩兩計算中心化餘弦距離 $D_{\text{cos}}$ 與平均絕對維度差異 $\text{MAD}$，並鎖定於自動化測試（Test #49）作為硬性回歸門檻。

---

## 5. 隱私、非臨床邊界與跨平台路線
- **非臨床聲明**：嚴格限定於自我覺察、特質校準與決策輔助，絕不構成臨床心理診斷或醫療建議。
- **跨平台演進**：核心引擎（`computationalMetaphysicsEngine.ts` + `adaptivePsychometricsEngine.ts`）零瀏覽器依賴，可直接共用至未來 React Native / Expo 雙系統 App；本機儲存結構預留 `instrumentVersion` 與附加事件模型，後續可直接切換至 Evolu / TinyBase 端對端加密 SQLite 同步層。


---

## 9. NS-CM v5.0 實驗階段升級規格（神經符號計算命理 × 現代實證心理學 v4.0）

> **隔離原則**：所有 v5.0 實驗性演算法獨立封裝於 `src/lib/engines/neuroSymbolicLabEngine.ts` 與 `/living-chart` 活盤實驗室，列為專案內部**實驗階段（Experimental Lab）**，完全不修改既有的八字、紫微、西洋占星與十脈經典排盤引擎。

### 9.1 五層總體架構（L0–L4）
1. **L0 精密天文與生時穩健層（Birth-Time Perturbation & Invariance Sweep）**：對輸入真太陽時前後 `±Δt` 分鐘進行 21 點均勻採樣，計算八字三柱、時柱／紫微十二宮、占星上升點（ASC）與宮位軸線之不變性分數 $\rho_{\text{inv}} \in [0, 1]$，區分「完全穩健」與「邊界敏感」項目並引導貝氏定盤。
2. **L1 確定性十脈排盤與 `ChartFacts` 白名單層**：貫徹「算析分離（Compute-First, Interpret-Second）」，所有推演結論均須綁定結構化 `ProvenanceNode`。
3. **L2 神經符號推理核心（Stratified Datalog × Annotated Temporal Graph）**：
   - **八字動態五行流通與四層用神裁決**：以 $5\times 5$ 生剋耦合矩陣執行 12 步阻尼收斂算出流通餘氣與樞紐五行；獨立拆解「調候、扶抑、格局、通關」四層用神並檢出五類格局之病（官殺混雜、傷官見官、財星破印、比劫奪財、梟神奪食）。
   - **紫微十二宮飛星四化有向多重圖**：依十天干四化表展開 48 條帶符號有向邊（祿 $+1.0$、權 $+0.7$、科 $+0.5$、忌 $-1.0$），追蹤 2-hop「忌轉忌壓力鏈」與「祿轉祿資源鏈」，輸出各宮註解區間真值 $[l(v), u(v)]$。
4. **L3 跨十脈 Dempster-Shafer 衝突保留融合 × 現代心理學 v4.0**：
   - 以 Dempster's Rule of Combination 合成跨系統信念分配 $(b_m, d_m, u_m)$，顯式計算衝突質量 $K$，當 $K > 0.35$ 時保留為「高張力分歧期」而不做平庸平均。
   - 整合 **HEXACO 誠實－謙遜（$H$）**、**Schwartz 基本人類價值觀失配度（$\Delta_{\text{align}}$）**、**SDT × JD-R 結構性倦怠早期預警**與**個人心理網路高槓桿樞紐節點**。
5. **L4 治療轉譯與地區危機安全護欄**：將古典張力格局轉譯為 Jeffrey Young 早期適應不良基模與 **ACT 10 分鐘價值微行動**，並常駐台灣地區危機安全支援路由（1925 安心專線、1995 生命線、1980 張老師）。

### 9.2 授權合規聲明（Clean-Room MIT）
針對研究過程中所參考的 AGPL 授權開源專案（如 `EGAnet`、`Kerykeion`），本專案僅借鏡公開論文與數學理論，所有程式碼均以 TypeScript 在內部獨立重寫（Clean-Room Implementation），確保未來 Web 與行動端商業發行零授權衝突。


## 10. NS-CM v6.0 生理－心理－人類學跨文化計算命理擴充規格（實驗階段）

為回應「個體天賦與社會文化土壤、人生生命階段交互作用」的真實需求，v6.0 在獨立資料庫 `src/lib/data/anthropologyPsychMetaphysicsDb.ts` 與 `src/lib/engines/neuroSymbolicLabEngine.ts` 新增五大跨領域新創模組，完整落地於 `/living-chart` 步驟 3「新創探索」：

1. **跨文化宜居與組織土壤配對（Hofstede 6D × World Values Survey Cultural Map）**：收錄 12 個全球代表性文化樞紐（台北、東京、新加坡、阿姆斯特丹、舊金山、蘇黎世、倫敦、柏林、墨爾本、首爾、溫哥華、清邁），以歐氏距離反演契合度並標示高摩擦反差文化。
2. **人類學生命禮儀 × 英雄旅程 × 道德羅盤**：融合 Arnold van Gennep 生命過渡禮儀（啟程／閾限／回歸）、Joseph Campbell 英雄旅程、Erikson 心理社會發展階段、東方十二長生與 Jonathan Haidt 六大道德基礎理論（仁、義、忠、禮、智、自主）。
3. **貝氏世界線分支模擬器（I Ching 5D Projection Concept）**：結合 Dempster-Shafer 衝突質量 $K$ 與活盤行為向量，針對職涯、副業、關係與移居四大抉擇同步推演「主動破局」、「穩健蓄勢」、「跨界小步實驗」三條平行世界線。
4. **五運六氣 × 時間生物學生活節律**：依干支歲運、司天與在泉結合個人五行流通樞紐，產出純生活節律與專注視窗建議（非醫療診斷）。
5. **過往大事貝氏定盤（Bayesian Birth-Time Rectification）**：結合生時微擾先驗與三項生活行為線索，即時計算相鄰三時辰（前一時辰／輸入時辰／後一時辰）的後驗機率分佈。


## 11. NS-CM v7.0 完整五層架構與理論白皮書（v8.9 實驗階段）

本節整合 2026 年最新開源術數差分驗證框架、大規模心理計量實證、主動推論（Active Inference）、反事實因果反駁與凍結預言盲測機制，將 `/living-chart` 活盤實驗室升級為可證偽、可溯源的個人化因果決策引擎（全程隔離於實驗室，零侵入核心排盤引擎）。

### 11.1 新增開源基準與跨領域理論來源

| 領域 | 參考專案 / 資料集 | 吸收之核心方法論 | 本專案 Clean-Room MIT 落地模組 |
| :--- | :--- | :--- | :--- |
| **確定性術數與規則溯源** | `openfate-ai/bazi-engine` (111 萬筆 CC BY 4.0 命盤庫)、`yaomancy/liuyao-engine` (Apache-2.0)、`perfhelf/bigfishmarquis-qimen` | 硬事實與解釋分離、雙實作差分交叉驗證、每條斷語綁定規則 ID | `ProvenanceTag`、`WYLQ-SW-*` / `AI-EFE-*` / `BZ-YS-*` 溯源標籤 |
| **天文曆法與盲測驗證** | `6tail/tyme4ts`、`cosinekitty/astronomy`、`shani8dev/jyotish-engine` (`kundali_verify`) | 凍結預言時間戳指紋與事後真實結果對照（Proper Scoring） | `forecastAuditLedger.ts`（FNV-1a 封存指紋 + Brier Score / BSS） |
| **連續特質與自適應測評** | `Big-Five-Personality-Analysis` (60.3 萬筆 IPIP-FFM)、`SachaEpskamp/bootnet`、CRAN `mirt` | 連續潛在維度、心理症狀網路中心節點、2PL Fisher Information 自適應選題 | `selectAdaptiveEmaQuestion()`（升級 `dailyEmaPulseEngine.ts`） |
| **主動推論、因果與時序記憶** | `infer-actively/pymdp`、`py-why/dowhy`、`getzep/graphiti` | 預期自由能（Epistemic vs. Pragmatic）、安慰劑反駁檢驗、雙時序生命圖譜 | `activeInferenceCausalEngine.ts`（探索／收割配比 + DoWhy 因果拆解） |

### 11.2 五層閉環理論模型（L1–L5）

1. **L1 雙重差分確定性底座（Deterministic & Provenance Core）**：確保天文曆法、干支、紫微飛星與五運六氣之計算可完全重現，並將規則出處編號顯式暴露於 UI 卡片。
2. **L2 連續潛在特質與 IRT 自適應每日脈搏（Dimensional IRT-EMA）**：在 21 天輪替微題庫上引入 2PL Fisher Information $I_i(	heta) = a_i^2 P_i(	heta)(1-P_i(	heta))$ 與軸線樣本不確定度加權，優先挑選資訊增益最高之題目，顯著加速個人後驗分佈收斂。
3. **L3 雙時序個人生命軌跡（Bi-Temporal Life Graph & Idiographic Inertia）**：整合手繪人生起伏曲線（`LifeLineOverlayCard`）、近 28 天節氣能量像素牆與連續時間情緒慣性半衰期（`idiographicDynamicsEngine.ts`），區分事件真實發生區間與打卡更新時間，防止過期狀態污染當下模型。
4. **L4 主動推論行動配比 × 反事實因果反駁（Active Inference × Causal Refutation）**：
   - 以預期自由能（Expected Free Energy）將流年波動、跨系統衝突質量 $K$ 與個人情緒恢復半衰期轉譯為 **認知探索（Epistemic %）** 與 **務實收割（Pragmatic %）** 黃金配比。
   - 以反事實因果框架拆分 **環境順逆風（Confounder）** 與 **個人策略槓桿（Treatment）**，附帶安慰劑反駁偏移量 $\Delta$ 與策略翻轉臨界點。
5. **L5 凍結預言盲測驗證帳本（Frozen-Forecast Audit Loop）**：每月／節氣開始前將 3 條具體可觀察趨勢預言壓上 FNV-1a 雜湊指紋封存於本地端；月底由使用者回填實際發生結果（`1 / 0.5 / 0`），即時計算 Brier Score $= rac{1}{N}\sum(p_i - y_i)^2$ 與相較 0.25 隨機基準之預測增益（Brier Skill Score）。

### 11.3 經典術數邊界註記：五運六氣「丙午年水運太過」與子平八字「丙午純火」之定義對照

實務上使用者常疑問「丙午年天干丙屬火、地支午屬火，為何五運六氣稱『水運太過』？」本架構在引擎與 UI 明確標示兩套古典體系之運算定義差異：

- **子平八字（本氣五行）**：天干「丙」為陽火、地支「午」為陽火，故八字論本氣屬純火旺象。
- **《黃帝內經・素問》五運六氣（五合化氣 × 司天在泉）**：
  - **歲運（中運）**依「天干五合化氣」定運：`甲己化土、乙庚化金、丙辛化水、丁壬化木、戊癸化火`，陽干為太過、陰干為不及；故「丙」年定為 **水運太過**。
  - **六氣（司天／在泉）**依地支定氣：`子午少陰君火司天，陽明燥金在泉`。
  - 兩者合參下，**2026 丙午年呈現「司天君火在上（外熱）、歲運寒水在中（內寒）」之水火激盪節律**，上半年外顯熱度高、底層又伴隨冷靜收斂與暗流波動。


---

## 12. NS-CM v8.0 決策智能升級規格（v9.9 實驗階段）

本節延續「算析分離、嚴格隔離於 `/living-chart`、零侵入經典十脈引擎」原則，整合 4 個經過社群大規模驗證之開源統計與決策框架，以 Clean-Room MIT 純 TypeScript 落地於 `src/lib/engines/nsCmV8DecisionEngine.ts` 與 `src/components/panels/NsCmV8IntelligenceCard.tsx`，將活盤實驗室由「靜態校準與回測」推進至「**有覆蓋率保證的線上自適應決策閉環**」。

### 12.1 新增開源基準對照表（NS-CM v8.0）

| 領域 | 參考 GitHub 專案 | 核心數學與演算法範式 | 本專案 Clean-Room MIT 落地函式 |
| :--- | :--- | :--- | :--- |
| **自適應保形預測（ACI）** | [`scikit-learn-contrib/MAPIE`](https://github.com/scikit-learn-contrib/MAPIE) / [`valeman/pyconformal`](https://github.com/valeman/pyconformal) | 無分佈假設之有限樣本信賴區間（Split Conformal + Gibbs & Candès ACI 動態更新 $\alpha_t$） | `computeConformalForecastBand()`（`CP-ACI-01`） |
| **線上相變與拐點偵測** | [`online-ml/river`](https://github.com/online-ml/river) / [`centre-borelli/ruptures`](https://github.com/centre-borelli/ruptures) / [`AllanDBB/online-cpd-pipeline`](https://github.com/AllanDBB/online-cpd-pipeline) | 串流 Page-Hinkley 累積和漂移檢驗 + ADWIN 滑動視窗 Hoeffding 切分 | `detectLifeRegimeChangepoints()`（`CPD-PH-02`） |
| **情境多臂賭博機（Bandit）** | [`fidelity/mabwiser`](https://github.com/fidelity/mabwiser) | Contextual UCB1 + Beta-Bernoulli 個人化微行動線上學習 | `recommendContextualBanditAction()` / `recordBanditFeedback()`（`MAB-UCB-03`） |
| **貝氏心理網路中心性** | [`SachaEpskamp/bootnet`](https://github.com/SachaEpskamp/bootnet) / [`KarolineHuth/easybgm`](https://github.com/cran/easybgm) | 正則化偏相關心理網路（L1 軟門檻）與有符號預期影響力（Expected Influence） | `computeSixDimKeystoneNetwork()`（`NET-EI-04`） |

### 12.2 四大核心數學規格

1. **自適應保形預測區間（`CP-ACI-01`）**：
   - 收集每日脈搏（EMA）與凍結預言帳本（Frozen-Forecast Ledger）之非一致性殘差 $r_t = |y_t - \hat{y}_t|$。
   - 以 Split Conformal 分位數 $q_{1-\alpha_t} = \text{Quantile}\bigl(\frac{\lceil (n+1)(1-\alpha_t)\rceil}{n}, \{r_i\}\bigr)$ 建構有限樣本保證區間 $[\hat{y} - q, \hat{y} + q]$。
   - 針對個人情緒與流年之非平穩（Non-Exchangeable）特性，依 ACI 規則迭代更新 $\alpha_{t+1} = \text{clamp}\bigl(\alpha_t + \gamma(\alpha - \mathbf{1}[r_t > q_{1-\alpha_t}]), 0.02, 0.35\bigr)$；一旦檢出節律飄移，自動展寬區間並標註「節律飄移・區間已自動加寬」。
2. **線上相變與大運拐點對照（`CPD-PH-02`）**：
   - 雙邊 Page-Hinkley 統計量追蹤每日脈搏累積偏移：$U_T^+ = \sum_{t=1}^T (x_t - \bar{x}_T - \delta)$，當 $U_T^+ - \min_{k \le T} U_k^+ > \lambda$ 或反向統計量突破 $\lambda$ 時觸發結構相變警示。
   - 輔以 ADWIN 切分視窗檢驗，並同步掃描手繪人生曲線與八字十年大運斜率，標定「體感與大運同向抬升／轉折」或「體感與大運反向分化」之關鍵年齡節點。
3. **情境多臂賭博機個人化處方（`MAB-UCB-03`）**：
   - 依當下 Dempster-Shafer 衝突質量 $K$ 與主動推論配比，將狀態分類為三種情境 $c \in \{\text{順風推進窗}, \text{穩態深耕窗}, \text{高張力防禦窗}\}$。
   - 在 5 項具體微行動臂（深度獨處、節律體能降載、結構化覆盤、關鍵夥伴對齊、低風險小步實驗）中，以共軛 Beta 後驗均值結合 Contextual UCB1 探索加權：
     $$\text{UCB}_a(c) = \frac{\alpha_{0,a,c} + S_{a,c}}{\alpha_{0,a,c} + \beta_{0,a,c} + N_{a,c}} + c_{\text{exp}}\sqrt{\frac{\ln(N_c + 2)}{N_{a,c} + 1}}$$
   - 使用者一鍵點選「有效／無感」即即時更新本機 `localStorage`（`genshu_nscm_v8_bandit_v1`），實現真正「越用越懂個人體質」的 N=1 線上學習。
4. **六維心理網路預期影響力（`NET-EI-04`）**：
   - 對六維活盤後驗向量（`O, C, E, A, S, R`）建構 L1 軟門檻正則化偏相關網路，計算各軸有符號預期影響力 $\text{EI}_i = \sum_{j \neq i} w_{ij}$，精準鎖定 1 個「最高槓桿樞紐軸（Keystone Axis）」與最強負向拉扯瓶頸邊（Bottleneck Edge），避免同時要求使用者一次改六件事。


---

## 13. NS-CM v9.0 前沿因果發現與多目標決策架構（v9.11 實驗階段）

本節將 `/living-chart` 活盤實驗室從 v8.0 推向真正的 **N=1 縱貫因果科學與多目標穩健決策**，以 Clean-Room MIT 純 TypeScript 落地於 `src/lib/engines/nsCmV9FrontierEngine.ts` 與 `src/components/panels/NsCmV9FrontierCard.tsx`，完全不更動既有十脈經典引擎。

### 13.1 新增開源學術基準對照表（NS-CM v9.0）

| 領域 | 參考 GitHub 專案 | 核心數學與演算法範式 | 本專案 Clean-Room MIT 落地函式 |
| :--- | :--- | :--- | :--- |
| **時間序列因果發現** | [`jakobrunge/tigramite`](https://github.com/jakobrunge/tigramite) / `graphicalVAR` | PCMCI+ 條件獨立性偏相關篩選（控制自迴歸干擾之滯後邊 $t-1 \to t$） | `discoverTemporalCausalGraph()`（`TGM-PCMCI-01`） |
| **反事實結構時間序列** | [`google/CausalImpact`](https://github.com/google/causalimpact) | 貝氏結構時間序列（BSTS）建構轉折前協變量基線與反事實區間 | `evaluateCausalImpactEvent()`（`BSTS-CI-02`） |
| **異質處理效應（CATE）** | [`py-why/EconML`](https://github.com/py-why/econml) / [`uber/causalml`](https://github.com/uber/causalml) | 正交化雙重機器學習（DML / R-learner）估計個人化策略淨增益 | `estimateHeterogeneousUplift()`（`DML-CATE-03`） |
| **多目標抗雜訊柏拉圖** | [`pytorch/botorch`](https://botorch.org/docs/v0.15.1/tutorials/robust_multi_objective_bo) | 非支配柏拉圖前緣（Pareto Frontier）× 輸入雜訊下 MVaR 底線保護 | `computeRobustParetoWorldlines()`（`BO-PARETO-04`） |

### 13.2 四大前沿規格

1. **N=1 滯後時間因果圖（`TGM-PCMCI-01`）**：對每日脈搏序列計算控制目標自迴歸後的偏相關 $\text{ParCorr}(X_{t-1}, Y_t \mid Y_{t-1})$，區分「時間因果驅動源（Driver Axis）」與「被動承接軸（Receiver Axis）」，累積 $\ge 7$ 天實測後自動切換為全實測序列推論。
2. **BSTS 反事實轉折檢驗（`BSTS-CI-02`）**：以人生轉折或十年大運錨點前的數據與古典大運協變量擬合局部線性基準，推算轉折後的反事實期望與 90% 狀態空間區間，輸出淨因果效應 $\Delta$ 與後驗尾機率 $p$。
3. **正交化 DML / CATE 個人化增益（`DML-CATE-03`）**：將「生時穩健度、跨系統衝突質量 $K$、開放探索與情緒穩定軸」納入條件協變量，算出 4 種策略的個人化淨提升與 90% 信賴區間。
4. **三目標穩健柏拉圖前緣（`BO-PARETO-04`）**：同步最佳化「事業突破 × 情緒韌性 × 關係餘裕」，依據生時誤差與衝突度量化輸入雜訊擾動下的 15% 最壞情境底線（MVaR），自動剔除劣勢支配解並標定均衡膝點（Knee Point）。


---

## 14. NS-CM v10.0 端側氣色神韻 × FACS 眼部疲勞 × 雙頻段 POS rPPG 架構（實驗階段）

本節將古典面相「骨相 vs. 氣色神韻」轉譯為嚴格隔離的零上傳端側多模態引擎（`src/lib/engines/facialBioSignalEngine.ts`）：

1. **靜態骨相社會濾鏡（`PHYS-LENS-01`）**：以三停比例與臉部寬高比（fWHR）量化他人第一印象與溝通阻力，嚴格不作為性格或吉凶定論。
2. **FACS 慢性負荷與 EAR / PERCLOS 眼部疲勞（`FACS-EAR-02`）**：追蹤 AU4 皺眉、AU6/AU12 杜興氏真偽笑掩飾差，以及眨眼閉合比 PERCLOS 與 EAR 變異數（內建強光環境防呆旗標）。
3. **雙頻段 POS 非接觸式 rPPG（`RPPG-POS-03`）**：採 Wang et al. (2016) 正交色彩平面投影（POS）於單段 RGB 序列同時抽取心率（`0.83–3.0 Hz`）、呼吸頻率（`0.18–0.50 Hz`）與 RMSSD 恢復指數，並強制執行 `SNR >= 3.0 dB` 品質防呆門檻。


---

## 15. 命理本體優先重構架構（Metaphysics-First Living Core — v9.14）

針對「避免現代心理學反客為主」之理論反思，本系統自 v9.14 起正式確立 **「命理為主體、科學為觀測器（Metaphysics as Primary Latent State, Psychometrics & Biosignals as Observation Sensors）」** 的雙層分流架構（實作於 `src/lib/engines/metaphysicalLivingCoreEngine.ts`）：

1. **核心潛在狀態空間（Metaphysical Latent State）**：
   - **五行動態餘氣（`木火土金水`）**：由 5×5 生剋阻尼矩陣得出先天流通基準後，隨每日體感與鏡頭氣機訊號即時更新，區分「當令旺相 / 流通平和 / 受剋偏虛 / 過旺待洩」。
   - **十神體用張力（`比劫 / 食傷 / 財星 / 官殺 / 印綬`）**：將現實壓力映射為「官殺攻身」、修復力映射為「印綬護持」、才華消耗映射為「食傷洩氣」，直接追蹤命理結構的動態消長。
   - **日主強弱後驗與四層用神權重切換**：透過貝氏更新動態調整 `調候急用`、`扶抑平衡`、`通關疏導`、`順格發揮` 四種用神處方的後驗權重，解決傳統靜態盤面在臨界強弱或生時邊界難以取用的困境。
2. **現實觀測與驗證層（Observation Sensors）**：
   - **每日 15 秒打卡（EMA）**、**端側眉眼疲勞與雙頻 POS rPPG（心跳／呼吸）** 與 **人生里程碑回填** 不再主導心理標籤，負責提供高信噪比的生理與行為證據，確認或修正盤面上的用神假設，並輸出對應的五行調候行動與避雷提醒。


---

## 16. 新世代計算命理學 v2.0 進化架構（v9.15–v9.17）

完整數學推導見 `docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`，工程實作位於 `src/lib/engines/metaphysicalV2Modules.ts` 並由 `metaphysicalLivingCoreEngine.ts`（`Metaphysics-First-v2.0`）與 `MetaphysicalLivingCoreCard.tsx` 統一調度呈現：

| v2.0 進化模組 | 開源計算範式 | 命理本體問題與工程實作 |
| --- | --- | --- |
| **Kuramoto 應期相變** | `fabridamicelli/kuramoto` | 以 5 維耦合振子（大運、流年、節氣、生理節律、外境張力）與臨界耦合 $K_c = \sqrt{8/\pi}\,\sigma(\omega)$ 解釋「刑沖應期突變」(`computeKuramotoPhaseTrigger`) |
| **超圖與符號結構平衡** | `pnnl/HyperNetX` + `alfonsosemeraro/sygno` | 以多體乘積閘門 $\Phi(e_h)$ 偵測八字「三合局／三刑」與紫微「三方四正」成局或待填實狀態，並求解五行交戰之最佳「通關用神」(`computeHypergraphAndBalance`) |
| **PySINDy 稀疏規則辨識** | `dynamicslab/pysindy` | 對 6 組古典非線性交互項執行 $L_0$ 稀疏篩選，萃取出當下真正起作用的前 1–3 條法則 (`computeSindySparseRules`) |
| **CRPS 與 KOH 盲區分離** | `TheClimateCorporation/properscoring` + `idaholab/BayCal` / `HBMIN-GP` | 以高斯連續排序機率分數（CRPS）與 Kennedy–O'Hagan 殘差分解，分離「命盤參數修正」與「現代作息生活干擾 $\delta_{\text{GP}}$」(`computeCrpsAndKohCalibration`) |


---

## 17. 編輯與介面文案規範：零 Emoji 原則（Zero-Emoji Editorial Policy — v9.21）

為維持天機玄樞（GENSHU）宋版典籍美學與高信賴專業語境，全站程式碼與文案嚴格執行以下規範，並由 `scripts/test-engines.mjs` 第 62 項回歸測試強制守門：

1. **禁止使用彩色圖形 Emoji**：所有 UI 元件、標題、標籤、提示語、通知、引擎輸出文字與資料敘述，一律禁止出現圖形化 Emoji（涵蓋 Unicode `U+1F300–U+1F6FF`、`U+1F900–U+1FAFF`、`⚡`、`⚠️`、`✨`、`⭐`、`✅`、`❌`、`💡`、`🎯`、`🔮` 等）。
2. **視覺引導改用單色向量圖示**：需要視覺階層或狀態標記時，統一採用 `lucide-react` 單色線條圖示搭配 CIS v5 語意色票（`--accent-brand`、`--accent-gold`、`--accent-cinnabar`）。
3. **專業術數符號白名單**：僅允許保留具備真實天文、鍊金、盧恩或易經卦象意義之傳統單色符號（如行星符號 `☉☽☿♀♂♃♄♅♆♇☊℞⊗`、四元素鍊金符 `🜁🜂🜃🜄`、古盧恩 `ᚠ–ᛰ` 與八卦六十四卦 `☰–☷`）。
