# 下一代計算命理 × 現代心理學架構與數學規格書

> **版本**：v1.0.0（Phase 1 已實作於 `mingli-studio` v8.2）  
> **定位**：GENSHU · 天機玄樞 — 計算命理與行為節律核心引擎（Computational Metaphysics & Living-Chart Engine）  
> **核心原則**：去外部 LLM 幻覺、純 TypeScript 確定性數學運算、本地隱私優先（Local-First）、非臨床自我覺察邊界

---

## 1. 典範轉移與設計哲學

傳統命理體系（八字、紫微、西洋占星、易經、卡巴拉）定型於農耕與前現代社會，其核心限制在於「靜態出生快照」與「缺乏可證偽的回饋迴路」，無法解釋同年同月同日同時生的人為何走向截然不同的生命軌跡。

下一代計算命理學將古典符號系統重構為**可校準、會演化、以個人決策為核心的四層引擎**：

1. **多系統統一語義層（Unified 6D Archetypal Space）**：將東西方十脈符號投影到同一個與現代心理計量（Big Five / OCEAN + 風險槓桿）對齊的 6 維行為座標。
2. **貝氏活盤校準引擎（Conjugate Bayesian Living-Chart Engine）**：將先天命盤視為 $t=0$ 的先驗分布（Prior），結合使用者現代心理量表與真實人生事件日誌，以確定性閉式解計算後驗活盤狀態（Posterior）與「天性 vs. 後天演化落差（Nature–Nurture Delta）」。
3. **雙軌時間場（Dual-Clock Temporal Field）**：結合宏觀外部週期（流年、大運、星體行運）與微觀個體節律（當下精力、壓力負載），計算內外共振係數。
4. **反事實決策沙盤（Counterfactual Decision Sandbox）**：結合認知行為療法（CBT）認知重評與接納承諾療法（ACT）護欄，針對具體生活選擇輸出盲點觸發風險與可執行防呆步驟。

---

## 2. 系統架構與資料流

```mermaid
flowchart LR
  subgraph L1["先驗輸入層 (Prior Layer)"]
    A["十脈天文先驗\n(BaZi · ZiWei · Natal · HD · Numerology)"]
  end

  subgraph L2["真實世界觀測層 (Observation Layer)"]
    B["現代心理量表\n(IPIP Big Five · ECR-R 依附)"]
    C["附加式事件共振日誌\n(Append-only Event Log + Version)"]
  end

  subgraph L3["核心推論層 (Core Inference)"]
    D["貝氏活盤核心引擎\n(Conjugate Normal-Normal + Softmax 體系權重)"]
    E["雙軌時間場\n(宏觀流年週期 × 微觀精力節律)"]
  end

  subgraph L4["決策干預層 (Action Layer)"]
    F["反事實決策沙盤\n(4 大情境阻力模擬 + CBT 護欄)"]
  end

  A -->|"Prior μ₀, σ₀²"| D
  B -->|"心理觀測 x_obs"| C
  C -->|"Likelihood 更新"| D
  D -->|"Posterior Θₜ + Δ_NN"| F
  E -->|"內外共振係數"| F
```

---

## 3. 開源生態借鏡與技術選型（GitHub Benchmark）

本架構的模組切分與演算法選型參考以下經驗證之開源專案範式：

| 領域 | 參考專案 | 借鏡設計 | 在本專案的實作方式 |
| :--- | :--- | :--- | :--- |
| **大五人格引擎** | [KatherineGuoGuo/bigfive-open](https://github.com/KatherineGuoGuo/bigfive-open) | 零依賴純 TS IPIP-50 題庫、反向計分與 0–100 正規化 | Phase 1 採 6 軸快速對齊，Phase 2 導入 IPIP-50 完整量表 |
| **深度人格面向** | [Alheimsins/b5-johnson-120-ipip-neo-pi-r](https://github.com/Alheimsins/b5-johnson-120-ipip-neo-pi-r) / [rubynor/bigfive-web](https://github.com/rubynor/bigfive-web) | MIT 授權 120 題 IPIP-NEO-PI-R 與 30 子面向架構 | Phase 2 進階會員 30 面向深度校準題庫來源 |
| **盲點與版本控管** | [cercol/cercol](https://github.com/cercol/cercol) | IPIP + AB5C 盲點偵測與嚴格題庫版本號（Dataset Versioning） | 強制為每筆校準與事件標註 `instrumentVersion`，確保歷史可比對 |
| **依附與宣告式量表** | [AshitaOrbis/psyche-public](https://github.com/AshitaOrbis/psyche-public) / [urtuba/psytools](https://github.com/urtuba/psytools) | ECR-R（36 題成人依附）、ERQ-10（情緒調節）與零依賴宣告式計分 | Phase 2 嫁接至雙人合盤與關係動力模組 |
| **長期事件日誌** | [patrickkidd/btcopilot](https://github.com/patrickkidd/btcopilot) | Append-only Command Log 追蹤人際與生命事件並動態修正狀態 | 設計不可變 `MilestoneResonanceEvent[]` 事件日誌 |
| **貝氏推論核心** | [bayesjs/bayesjs](https://github.com/bayesjs/bayesjs) / [vangj/jsbayes-lcg](https://github.com/vangj/jsbayes-lcg) | TS 貝氏網路與連續高斯推論模型 | 以純 TS 共軛常態閉式解實作連續 6 維向量更新，零採樣雜訊 |
| **現代命理工作台** | [tianma-if/zhaoming](https://github.com/tianma-if/zhaoming) / [RedSC1](https://github.com/RedSC1/RedSC1) | Next.js + `iztro` + `lunar-typescript` 與 Local-First 隱私架構 | 堅持本地隱私優先與純確定性運算，拉開與外部 LLM 解盤之差異 |

---

## 4. 完整數學規格（Mathematical Specification）

### 4.1 統一 6 維行為座標（Unified 6D Behavior Vector）

每個個體的行為基底定義於標準化區間 $v \in [0, 100]^6$：

| 軸線 ID | 名稱 | 現代心理學對應（OCEAN+） | 東西方古典對應訊號 |
| :---: | :--- | :--- | :--- |
| `O` | 開放探索 | Openness（經驗開放性） | 八字食傷／偏印、占星火風象與天王星、人類圖閘門變動、靈數 3/5/7 |
| `C` | 秩序執行 | Conscientiousness（盡責與結構力） | 八字正官／正印、紫微紫府武相、占星土象與土星、人類圖定義中心數 |
| `E` | 外向推進 | Extraversion（行動與外顯能量） | 八字陽干／比劫／身強、占星火象與開創星座、人類圖顯示者／生產者 |
| `A` | 關係親和 | Agreeableness（協作與同理連結） | 八字正財／食神、紫微天同天梁太陰、占星水風象、合盤維度 |
| `S` | 情緒韌性 | Emotional Stability（神經質反向） | 八字五行流通度、東西共識度、紫微煞星壓制比、占星土月穩定度 |
| `R` | 風險槓桿 | Risk & Agency（決策膽識與破局傾向） | 八字七殺／偏財、紫微殺破狼格局、占星火象／固定宮、事業財富跨脈分數 |

### 4.2 先天先驗分布（Multi-System Prior $\mu_0, \sigma_0^2$）

對第 $d \in \{O, C, E, A, S, R\}$ 維度，由 $K=6$ 個獨立古典脈絡子引擎（八字、紫微、西洋占星、人類圖、靈數與卡巴拉、十脈交叉矩陣）各自產出標準化評分 $s_{k,d} \in [10, 95]$ 與基礎權重 $w_k$（$\sum w_k = 1$）：

$$\mu_{0,d} = \sum_{k=1}^{K} w_k \, s_{k,d}, \qquad \sigma_{0,d}^2 = \sigma_{\text{base}}^2 + \sum_{k=1}^{K} w_k (s_{k,d} - \mu_{0,d})^2$$

其中 $\sigma_{\text{base}} = 8.5$ 為基準模型不確定性；當各體系對同一維度分歧越大，先驗變異數 $\sigma_{0,d}^2$ 自然放大，代表系統對該維度的先天預設持更謙遜的態度，也更容易被後天真實觀測校準。

- **跨體系共識度（Consensus Score）**：
  $$\text{Consensus} = \text{clamp}_{0..100}\!\left(100 - \frac{1}{6}\sum_{d} \text{SD}_d \times 2.6\right)$$
- **內在張力指數（Inner Tension Index）**：反映先天盤面中東西體系拉扯與高分／低分軸線的極化落差。

### 4.3 共軛常態貝氏活盤更新（Conjugate Normal-Normal Update）

當使用者提供現代心理校準觀測 $x_{\text{psy}, d} \in [0, 100]$（觀測標準差 $\sigma_{\text{psy}} = 10.0$）與 $M$ 筆歷史里程碑事件衍生訊號 $x_{\text{evt}, d}$（等效精度 $\tau_{\text{evt}}$）時，精度（Precision）線性相加：

$$\tau_{0,d} = \frac{1}{\sigma_{0,d}^2}, \qquad \tau_{\text{post}, d} = \tau_{0,d} + \tau_{\text{psy}, d} + \tau_{\text{evt}, d}$$

$$\mu_{\text{post}, d} = \frac{\tau_{0,d}\,\mu_{0,d} + \tau_{\text{psy}, d}\,x_{\text{psy}, d} + \tau_{\text{evt}, d}\,x_{\text{evt}, d}}{\tau_{\text{post}, d}}, \qquad \sigma_{\text{post}, d} = \sqrt{\frac{1}{\tau_{\text{post}, d}}}$$

- **天性與後天演化落差（Nature–Nurture Delta）**：
  $$\Delta_{\text{NN}, d} = \mu_{\text{post}, d} - \mu_{0,d}$$
  - $\Delta_{\text{NN}, d} \ge +10$：後天顯著強化（成長開發或環境鍛鍊）。
  - $\Delta_{\text{NN}, d} \le -10$：後天收斂壓抑（可能為自我保護或長期適應外部期待所致的內耗）。

### 4.4 個人化十脈共振權重（Softmax System Resonance Adaptation）

比較每個子體系向量 $s_k \in \mathbb{R}^6$ 與使用者後驗活盤 $\mu_{\text{post}}$ 的平均絕對誤差 $\text{MAE}_k = \frac{1}{6}\sum_d |s_{k,d} - \mu_{\text{post}, d}|$，以溫度係數 $T = 12$ 進行 Softmax 重加權：

$$w_k^{*} = \frac{\exp(-\text{MAE}_k / T)}{\sum_{j=1}^{K} \exp(-\text{MAE}_j / T)}$$

此機制可誠實找出「對這位特定使用者最準確的 2–3 套體系」，避免強迫所有人都套用相同權重。

### 4.5 抗巴納姆區分度評測（Anti-Barnum Discriminability Metric）

給定兩份不同出生資料的先天 6D 向量 $v_a, v_b$，計算**中心化餘弦距離（Centered Cosine Distance）**與 **平均絕對維度差異（Mean Absolute Divergence, MAD）**：

$$u_i = v_i - 50, \qquad D_{\text{cos}}(v_a, v_b) = 1 - \frac{u_a \cdot u_b}{\|u_a\|_2 \|u_b\|_2}, \qquad \text{MAD}(v_a, v_b) = \frac{1}{6}\sum_{d} |v_{a,d} - v_{b,d}|$$

自動化回歸測試強制驗證跨樣本組的平均 $\text{MAD}$ 與最小區分度門檻，從數學層面杜絕千人一面的巴納姆空話。

---

## 5. 隱私與倫理安全邊界

- **非臨床定位**：本引擎嚴格定位為「自我覺察、特質反思與決策輔助（Self-Reflection & Decision Support）」，不構成任何臨床心理診斷、精神醫療建議或心理諮商替代方案。
- **本地優先與版本控管**：所有心理校準數值與里程碑日誌預設僅存於使用者裝置本機，並附帶 `instrumentVersion` 欄位；未來升級雲端同步時將採端側加密與使用者明示同意。

---

## 6. 四階段演進路線圖

- **Phase 1（已完成・v8.2）**：實作 `computationalMetaphysicsEngine.ts`（6D 統一向量、共軛貝氏活盤更新、Softmax 個人體系權重、抗巴納姆評測、雙軌時間場與反事實沙盤預覽）、獨立 `/living-chart` 頁面與 Test #49 自動化回歸測試。
- **Phase 2（中期）**：導入完整開源 IPIP-50 繁中量表與 ECR-R 成人依附量表，與雙人合盤模組深度連動。
- **Phase 3（進階）**：串接 Supabase 端側加密同步與多年度歷史事件回測視覺化，追蹤個人跨年度 $\Delta_{\text{NN}}$ 演化軌跡。
- **Phase 4（開放研究）**：在嚴格匿名與使用者授權前提下，發布計算命理去雜訊實證報告與開放基準（Open Benchmark）。
