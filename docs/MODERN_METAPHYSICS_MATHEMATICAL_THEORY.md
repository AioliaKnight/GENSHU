# 現代計算命理學：高維進化數學理論與演算法推導

> **核心公理（Metaphysics-First Axiom）**：本理論體系以傳統東方命理學之陰陽消長、五行生剋制化、十神體用、四層用神與紫微十二宮飛星作為**主要潛在狀態空間（Primary Latent State Space）**；現代統計推論、心理計量與端側生理感測則作為**後天觀測算子（Observation Sensors）**與**可證偽驗證器（Falsifiable Validators）**。  
> **關聯文件**：[全倉文件總索引 (`docs/README.md`)](./README.md) ｜ [計算命理架構規格 (`COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`)](./COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md) ｜ [系統架構白皮書 (`ARCHITECTURE.md`)](../ARCHITECTURE.md)

## 第一章 總體狀態空間與時空耦合動態場論（維度躍遷一）

傳統靜態命盤將出生時刻 $t_0$ 凍結為常數向量。現代高維命理學將個體視為**開放動態系統（Open Dynamical System）**，在時間 $t$ 的狀態由五行氣機向量、十神張力與宮位勢能共同張成。

### 1.1 五行氣機動態微分方程（Coupled Five-Element Qi Field）

定義標準五音／五行基空間 $\mathcal{E} = \{\text{木}, \text{火}, \text{土}, \text{金}, \text{水}\}$，個體在時刻 $t$ 的五行即時氣機分佈為單純形向量：

$$
\mathbf{e}(t) = \begin{bmatrix} e_{\text{木}}(t) & e_{\text{火}}(t) & e_{\text{土}}(t) & e_{\text{金}}(t) & e_{\text{水}}(t) \end{bmatrix}^\top \in \Delta^4_{100}, \quad \sum_{i=1}^5 e_i(t) = 100
$$

#### (1) 生剋耦合算子 $\mathbf{A}_{\text{eff}}$

定義 $5\times 5$ 相生矩陣 $\mathbf{G}$（$G_{ji}=1$ 表示 $i$ 生 $j$）與相剋矩陣 $\mathbf{C}$（$C_{ji}=1$ 表示 $i$ 剋 $j$）：

$$
\mathbf{G} = \begin{bmatrix} 0 & 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}, \quad \mathbf{C} = \begin{bmatrix} 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \end{bmatrix}
$$

含阻尼係數 $\alpha, \beta, \gamma > 0$ 的有效耦合算子為：

$$
\mathbf{A}_{\text{eff}} = \alpha(\mathbf{G} - \mathbf{I}_{\text{out}}) - \beta(\mathbf{C} - \gamma\mathbf{C}^\top)
$$

其中第一項刻畫「生入增氣、生出洩氣」，第二項刻畫「受剋減損與反剋耗力」。

#### (2) 外生時空驅動場（Exogenous Spatio-Temporal Forcing）

真實命運軌跡受四股外場共同驅動：

$$
\frac{d\tilde{\mathbf{e}}(t)}{dt} = \mathbf{A}_{\text{eff}}\,\tilde{\mathbf{e}}(t) + \mathbf{u}_{\text{time}}(t) + \mathbf{u}_{\text{geo}}(\phi, \lambda, t) + \mathbf{u}_{\text{load}}(t)
$$

$$
\mathbf{e}(t) = \Pi_{\Delta}\!\left(\tilde{\mathbf{e}}(t)\right), \quad \Pi_{\Delta}(\mathbf{x})_i = 100 \cdot \frac{\max(\epsilon, x_i)}{\sum_{j=1}^5 \max(\epsilon, x_j)}
$$

其中各項驅動向量定義如下：

1. **干支時間場** $\mathbf{u}_{\text{time}}(t)$（大運 + 流年 + 二十四節氣人元司令）：

   $$
   \mathbf{u}_{\text{time}}(t) = w_{\text{大運}}\,\mathbf{v}_{\text{大運}}(t) + w_{\text{流年}}\,\mathbf{v}_{\text{流年}}(t) + w_{\text{節氣}} \sum_{s \in \{\text{餘氣},\text{中氣},\text{正氣}\}} \kappa_s(\Delta d_{\text{節氣}})\,\mathbf{v}_s
   $$

   其中 $\kappa_s(\Delta d_{\text{節氣}})$ 為節氣交界後第 $\Delta d$ 天的月令司令深淺權重（例如《淵海子平》人元司令分野之分段線性／高斯平滑核）。

2. **空間風土與氣候場** $\mathbf{u}_{\text{geo}}(\phi, \lambda, t)$：
   依使用者所在緯度 $\phi$、經度 $\lambda$、季節溫度 $T(t)$ 與相對濕度 $H(t)$ 映射寒暖燥濕補正：

   $$
   \mathbf{u}_{\text{geo}} = \begin{bmatrix} \eta_{\text{木}}\,\text{VegetationIndex} \\ \eta_{\text{火}}\,\max(0, \frac{T - 22}{15}) \\ \eta_{\text{土}}\,\text{UrbanDensity} \\ \eta_{\text{金}}\,\text{DrynessIndex}(1-H) \\ \eta_{\text{水}}\,\max(0, H - 0.55) \end{bmatrix}
   $$

   此式直接解釋「為何同八字在不同氣候與城市土壤下，調候急迫度截然不同」。

3. **行為負荷場** $\mathbf{u}_{\text{load}}(t)$：由作息、睡眠剝奪與心理/生理張力轉化之即時消耗向量。

### 1.2 十神體用張力與氣候失衡指標

設日主所屬五行為 $d \in \mathcal{E}$，定義十神五群對應之元素索引：

* **比劫** $g_{\text{比劫}} = d$

* **食傷** $g_{\text{食傷}} = \text{Gen}(d)$（我生者）

* **財星** $g_{\text{財星}} = \text{Ctrl}(d)$（我剋者）

* **官殺** $g_{\text{官殺}} = \text{Ctrl}^{-1}(d)$（剋我者）

* **印綬** $g_{\text{印綬}} = \text{Gen}^{-1}(d)$（生我者）

定義**日主動態承壓比（Day-Master Strain Index）**與**寒暖燥濕偏離度（Climate Imbalance）**：

$$
\Psi_{\text{strain}}(t) = \frac{e_{g_{\text{官殺}}}(t) + \lambda_{\text{洩}}\,e_{g_{\text{食傷}}}(t)}{e_{g_{\text{比劫}}}(t) + \lambda_{\text{印}}\,e_{g_{\text{印綬}}}(t) + \epsilon}
$$

$$
\Delta_{\text{climate}}(t) = \left(e_{\text{火}}(t) - e_{\text{水}}(t)\right) + \zeta \left(e_{\text{土}}(t) - e_{\text{金}}(t)\right)
$$

當 $\Psi_{\text{strain}}(t) > \tau_{\text{strain}}$ 時，系統觸發「官殺攻身／食傷洩氣過度」警示；當 $\vert{}\Delta_{\text{climate}}(t)\vert{} > \tau_{\text{clim}}$ 時，調候用神權重自動躍升為第一優先。

## 第二章 可證偽閉環校準與逆向參數修正（維度躍遷二）

為消除事後諸葛與巴納姆效應，並解決古典命理「生時誤差」與「身強身弱臨界取用」兩大千古難題，建立雙層逆向校準架構。

### 2.1 事前封存與嚴格適當評分（Strict Proper Scoring & System Resonance）

設第 $k \in \{1,\dots,10\}$ 套術數系統在月初 $m$ 對可觀測事件 $E_{m,j}$ 給出事前機率預測 $p_{k,m,j} \in [0.05, 0.95]$，並於封存當下寫入確定性雜湊指紋：

$$
\text{FP}_m = \text{FNV1a}\!\left(m \,\Vert{}\, \{p_{k,m,j}, \text{ruleCode}_{k,m,j}\}\right)
$$

月底回填真實結果 $y_{m,j} \in \{0, 0.5, 1\}$ 後，計算 Brier 分數與相對於隨機基準（$BS_{\text{ref}} = 0.25$）之技術增益（Brier Skill Score）：

$$
BS_{k,m} = \frac{1}{J}\sum_{j=1}^J (p_{k,m,j} - y_{m,j})^2, \qquad BSS_k = 1 - \frac{\sum_m BS_{k,m}}{\sum_m BS_{\text{ref}}}
$$

據此動態更新「十套術數對該特定個體之個人化應驗權重」（Softmax Resonance）：

$$
w_k^{(t)} = \frac{\exp\!\left(\eta_w \cdot BSS_k^{(t)} + \log w_k^{(0)}\right)}{\sum_{r=1}^{10} \exp\!\left(\eta_w \cdot BSS_r^{(t)} + \log w_r^{(0)}\right)}
$$

### 2.2 命理模糊參數之逆向貝氏更新（Inverse Bayesian Parameter Calibration）

設觀測向量 $\mathbf{y}_t = [\mathbf{y}^{\text{EMA}}_t, \mathbf{y}^{\text{rPPG}}_t, \mathbf{y}^{\text{FACS}}_t]$ 為每日 15 秒體感打卡與端側鏡頭感測之真實訊號。我們定義三個關鍵觀測似然函數，回頭修正命理本體參數：

#### (1) 四層用神模式後驗機率 $P(M_r \mid \mathbf{y}_{1:t})$

令四層用神候選集合 $\mathcal{M} = \{\text{調候}, \text{扶抑}, \text{通關}, \text{格局}\}$，其先驗 $P_0(M_r)$ 由靜態盤面氣候差 $\Delta_{\text{climate}}$ 與日主強弱決定。給定觀測壓力指標 $S_t$（源自低情緒穩態、高心率 $HR_t$、高眉間張力 $\text{AU4}_t$）與疲勞指標 $F_t$（源自眼疲勞 $\text{PERCLOS}_t$）：

$$
\log P(M_r \mid \mathbf{y}_{1:t}) = \log P_0(M_r) + \sum_{\tau=1}^t \ell_r(S_\tau, F_\tau) - \log Z
$$

其中對數似然增量為：

* $\ell_{\text{調候}}(S, F) = \omega_1 \cdot \mathbb{I}(S > \theta_S) \cdot \text{sgn}(\vert{}\Delta_{\text{climate}}\vert{})$（交感升溫與燥熱訊號強化調候需求）

* $\ell_{\text{扶抑}}(S, F) = \omega_2 \cdot \max(0, F - \theta_F) + \omega_3 \cdot \max(0, S - \theta_S)$（疲勞耗竭強化扶抑補氣）

* $\ell_{\text{通關}}(S, F) = \omega_4 \cdot \mathbb{I}(\text{雙星對沖或五行交戰}) \cdot S$

* $\ell_{\text{格局}}(S, F) = \omega_5 \cdot \mathbb{I}(S < \theta_S \land F < \theta_F)$（身心穩態時回歸格局順勢發揮）

#### (2) 日主強弱邊界之貝氏修正（Day-Master Strength Posterior）

古典盤在臨界強弱（$42 \le \theta_{\text{DM},0} \le 58$）極易誤判。設 $\theta_{\text{DM}} \in (0, 100)$，結合人生大事回填 $\{(y_{\text{evt}}, \text{valence}_i, \text{intensity}_i)\}$ 與近期承受力觀測：

$$
\theta_{\text{DM}}^{(t)} = \text{clip}\!\left(\theta_{\text{DM}}^{(0)} + \frac{1}{\tau_0 + N_{\text{obs}}}\left[\sum_{i=1}^{N_{\text{evt}}} \text{val}_i \cdot \text{int}_i \cdot \phi_{\text{domain}(i)} - \kappa_S \bar{S}_t + \kappa_R \bar{R}_t\right],\, 15,\, 88\right)
$$

#### (3) 真太陽時辰歸屬機率（Bayesian Birth-Hour Rectification）

若使用者出生時間存有不確定區間 $[t_0 - \Delta t, t_0 + \Delta t]$，跨過兩小時時辰邊界時，枚舉候選時辰 $h \in \mathcal{H}$，對每筆過往大事評估大運／流年宮位引動之邏輯一致性分數 $L(E_i \mid h)$：

$$
P(h \mid E_{1:N}) = \frac{P_0(h)\exp\!\left(\sum_{i=1}^N \beta_i L(E_i \mid h)\right)}{\sum_{h' \in \mathcal{H}} P_0(h')\exp\!\left(\sum_{i=1}^N \beta_i L(E_i \mid h')\right)}
$$

## 第三章 多盤拓撲與氣機互補工程（維度躍遷三）

個體命盤從來不是孤立運作。將單盤模型推廣至雙人合盤與 $N$ 人團隊拓撲，使「十神互動」與「五行互補」成為可計算的結構網路。

### 3.1 雙盤五行互補算子（Dyadic Complementarity Operator）

給定個體 $A$ 與個體 $B$ 的動態五行向量 $\mathbf{e}_A(t), \mathbf{e}_B(t)$，定義**個人理想平衡目標** $\mathbf{e}^*_A$（依 $A$ 之調候與扶抑用神權重偏移）。$B$ 對 $A$ 的五行互補增益定義為：

$$
\mathcal{C}(B \to A) = \sum_{i=1}^5 \max\!\left(0,\, e^*_{A,i} - e_{A,i}(t)\right) \cdot \max\!\left(0,\, e_{B,i}(t) - 20\right) \cdot \frac{1}{100}
$$

對稱互補指數與不對稱依賴張力分別為：

$$
\text{SymComp}(A, B) = \frac{2\,\mathcal{C}(B \to A)\,\mathcal{C}(A \to B)}{\mathcal{C}(B \to A) + \mathcal{C}(A \to B) + \epsilon}, \qquad \text{AsymDrain}(A, B) = \vert{}\mathcal{C}(B \to A) - \mathcal{C}(A \to B)\vert{}
$$

* **高對稱互補（**$\text{SymComp}$ **高、**$\text{AsymDrain}$ **低）**：彼此多出的五行剛好填平對方的調候缺口，形成「不費力的互補共生」。

* **單向消耗（**$\text{AsymDrain}$ **高）**：一方長期輸出自己本就吃緊的五行來填補另一方。

### 3.2 跨盤宮位與四化引動矩陣（Cross-Chart Palace Coupling Matrix）

設紫微十二宮（或占星十二宮）向量為 $\mathbf{z} \in \mathbb{R}^{12}$。$B$ 之四化飛星（祿、權、科、忌）落入 $A$ 之十二宮的加權引動矩陣為 $\mathbf{T}_{B \to A} \in \mathbb{R}^{12 \times 12}$，其中「忌沖」帶負勢能、「化祿／化科」帶正勢能。定義耦合壓力張量：

$$
\text{Friction}(A, B) = \sum_{p \in \mathcal{P}_{\text{core}}} w_p^{\text{pressure}}(A) \cdot \max\!\left(0, -\left[\mathbf{T}_{B\to A}\right]_{p,\text{忌}}\right)
$$

其中 $\mathcal{P}_{\text{core}} = \{\text{命宮}, \text{夫妻}, \text{官祿}, \text{疾厄}, \text{財帛}\}$。若 $A$ 本身疾厄或官祿已處於高承壓狀態（高 $w_p^{\text{pressure}}$），$B$ 的飛星化忌落入該宮會被放大，必須在關係護欄中預先標註。

### 3.3 多人團隊拓撲優化（Team Resonance Optimization）

對於 $N$ 人團隊 $S = \{1, \dots, N\}$，定義團隊合成氣場 $\bar{\mathbf{e}}_S(t) = \frac{1}{N}\sum_{a\in S} \mathbf{e}_a(t)$，則團隊選才或角色分配的目標函數為最小化**集體五行偏枯 KL 散度**加上**內部宮位衝突懲罰**：

$$
\mathcal{J}(S) = D_{\text{KL}}\!\left(\bar{\mathbf{e}}_S(t) \,\Big\Vert{}\, \mathbf{u}_{\text{ideal}}\right) + \lambda_{\text{team}} \frac{1}{N(N-1)}\sum_{a \neq b \in S} \text{Friction}(a, b)
$$

演算法可藉此直接找出「這個團隊目前最缺哪一種五行／十神角色（例如缺水之通關者、或缺土之穩盤者）」，將合盤昇華為組織氣機配置科學。

## 第四章 主動調候、主權分離與多目標最優控制（維度躍遷四）

現代命理學的最高層次，是將抽象吉凶轉化為**有邊界、可驗證、且把選擇權還給人的最優決策控制問題**。

### 4.1 宿命與主權分離定理（Exogenous Pressure vs. Controllable Agency）

將個體觀測到的總壓力變化 $\Delta Y_t$ 進行結構因果拆解（Structural Causal Decomposition）：

$$
\Delta Y_t = \underbrace{\tau_{\text{time}}\,\Delta \mathbf{u}_{\text{time}}(t)}_{\text{外在天時風向（不可控）}} + \underbrace{\tau_{\text{agency}}\,\mathbf{a}_t}_{\text{個人調候行動（可控）}} + \underbrace{\delta_U}_{\text{未觀測干擾}} + \varepsilon_t
$$

透過反事實比較（Counterfactual Policy Evaluation），定義啟用主動調候行動 $a \in \mathcal{A}$ 相對於「慣性硬撐 $a_0$」的條件處理效應（CATE）：

$$
\text{Uplift}(a \mid \mathbf{e}(t), \Psi_{\text{strain}}(t)) = \mathbb{E}[Y(a) - Y(a_0) \mid \mathbf{e}(t), \Psi_{\text{strain}}(t)]
$$

並計算該結論被未觀測干擾翻轉的最小敏感度門檻 $\delta_U^*$：只有當 $\text{Uplift}(a) > \delta_U^*$ 時，才對使用者輸出高信心行動建議，誠實區分「環境逆風不可硬扛」與「個人行動具高槓桿」。

### 4.2 命理主動推論目標函數（Metaphysical Active Inference）

在有限行動集合 $\mathcal{A} = \{\text{補水靜養}, \text{印星護身}, \text{食傷洩秀}, \text{財星落地}, \text{比劫借力}\}$ 中，系統於時刻 $t$ 選擇最優處方 $a^*_t$，同時極大化**對齊當下用神之實用價值**、**降低未知模糊度之認知價值**與**最壞情境保底值（MVaR）**：

$$
a^*_t = \arg\max_{a \in \mathcal{A}} \Big[ \underbrace{\mathbb{E}_{m \sim P(\cdot\mid \mathbf{y}_{1:t})}\!\left[\text{Align}(a, m, \mathbf{e}(t))\right]}_{\text{用神調候契合度}} + \eta_{\text{epi}}\,\underbrace{\mathcal{I}(a;\,\theta_{\text{DM}}, M)}_{\text{降低盤面不確定度}} - \lambda_{\text{risk}}\,\underbrace{\text{CVaR}_{\alpha}\!\left(\Psi_{\text{strain}}(t+1 \mid a)\right)}_{\text{官殺攻身尾部風險懲罰}} \Big]
$$

### 4.3 閉環演化主演算法（Algorithm 1: Metaphysics-First Living Loop）

```
Algorithm 1: Metaphysics-First Closed-Loop Living Chart
───────────────────────────────────────────────────────────────────────────────
Input : 出生資訊 (t_0, φ, λ), 經典十脈分析 A_classic, 歷史觀測流 {y_τ}
Output: 動態五行向量 e(t), 十神張力 T(t), 用神後驗 P(M|y), 今日調候處方 a*_t

1. [Initialization]
   計算先天生時穩健度 ρ_inv(t_0 ± Δt) 與 5×5 生剋阻尼穩態 e_0
   初始化日主強弱先驗 θ_DM^(0)、四層用神先驗 P_0(M) 與十脈權重 w^(0)

2. [Spatio-Temporal Field Update]
   依當前日期 t 與經緯度 (φ, λ) 計算時間場 u_time(t) 與氣候風土場 u_geo(φ,λ,t)
   推進動態五行方程：e_prior(t) ← Π_Δ( e_0 + Δt·(A_eff e_0 + u_time + u_geo) )

3. [Observation Assimilation (Sensors -> Metaphysical Parameters)]
   讀取近 14 日 EMA 體感脈搏、端側鏡頭 (PERCLOS, AU4, POS-rPPG HR/RR) 與大事紀錄
   計算生理壓力負荷 S_t 與耗竭度 F_t
   更新：
     (a) 用神模式後驗 P(M_r | y_{1:t}) ∝ P_0(M_r) · exp(∑ ℓ_r(S_τ, F_τ))
     (b) 日主實測強弱 θ_DM^(t) 與十神動態張力 [比劫, 食傷, 財星, 官殺, 印綬]
     (c) 融合修正後之即時五行餘氣 e_live(t)

4. [Falsifiable Verification & Weight Update]
   若到達月底結算點：以 FNV-1a 封存批次與實際結果 y_m 計算 BSS_k
   更新十套術數應驗權重 w_k^(t) ← Softmax(η_w · BSS_k)

5. [Optimal Climate-Balancing Prescription]
   評估主權分離門檻 δ_U* 與官殺尾部風險 CVaR_α
   求解最優調候行動 a*_t = argmax_a [ E[Align(a, M)] + η_epi·I(a) - λ_risk·CVaR_α ]
   輸出：最急需補足之五行、首選用神處方、避雷邊界與觀測證據摘要
───────────────────────────────────────────────────────────────────────────────
```

## 第五章 新世代命理學 v2.0 理論迭代（開源計算範式融合）

前四章建立的連續微分場論在工程與數學上仍有五項根本限制：線性外場難以解釋「應期突變」、成對矩陣忽略「三合與三方四正」的多體效應、固定規則權重缺乏「從數據發現稀疏古訣」的能力、離散 Brier 分數無法評量連續軌跡、且缺乏對「古典模型本身盲區」的定量分離。結合當代開源計算科學五項核心範式，本理論迭代至 **v2.0 完整體系**。

### 5.1 確定性排盤與盲審隔離公理（Deterministic Grounding & Blind-Audit）

借鏡開源命理工程生態（如 `cantian-ai/bazi-mcp` 之早晚子時精準分支 `eightCharProviderSect`、`arcanascore/awesome-astrology-skills` 之「先計算、後推論」原則，以及 `ziwei-astrology-skills` 之驗前事盲審規範），確立雙階段隔離公理：

1. **確定性基底層 $\mathcal{D}$**：真太陽時換算、節氣交接秒數、早晚子時日柱歸屬與星曜廟旺落陷，必須由純演算法與天文曆表確定性產出，禁止任何機率模型或語言模型猜測座標。

2. **盲審推論層（Blind Audit）**：在讀取使用者回填結果前，先由確定性盤面鎖定可證偽斷語與機率分佈，徹底阻斷事後合理化迴圈。

### 5.2 倉本耦合振子與「應期相變」動力學（Kuramoto Phase-Transition Triggering）

第一章的平滑微分方程難以解釋命理實務中最關鍵的「應期爆發」現象——為何壓力往往在平靜累積數月後，於某個節氣或流月交界突然跨過臨界點。引入 **Kuramoto 耦合相位振子網路**（`fabridamicelli/kuramoto`）：

將個體的多尺度節律（大運、流年、流月、二十四節氣、生理晝夜節律／伴侶相位）表徵為 $N$ 個相位角 $\theta_i(t) \in [0, 2\pi)$，其自然角頻率為 $\omega_i$，受干支刑沖合會調控的耦合強度為 $K_{ij}(t)$：

$$
\frac{d\theta_i}{dt} = \omega_i + \sum_{j=1}^N \frac{K_{ij}(t)}{N} \sin\!\left(\theta_j(t) - \theta_i(t)\right) + h_i(t)
$$

定義全域相位同調序參量（Order Parameter）$R(t)$ 與平均場臨界耦合閾值 $K_c$：

$$
R(t) e^{i\psi(t)} = \frac{1}{N} \sum_{j=1}^N e^{i\theta_j(t)}, \qquad K_c = \sqrt{\frac{8}{\pi}}\,\sigma(\omega)
$$

當歲運引動使有效耦合強度 $K_{\text{eff}}(t)$ 跨越 $K_c$ 時，$R(t)$ 會發生**非連續的相變跳躍（Abrupt Phase Transition）**。這從動力系統角度嚴格證明了「歲運並臨」或「刑沖疊加」為何會在特定時間窗觸發突發性事件，而非線性漸變。

### 5.3 超圖高階拓撲與符號結構平衡（Hypergraph & Signed Structural Balance）

第一章的 $5\times 5$ 矩陣與第三章的 $12\times 12$ 矩陣僅能描述「兩兩交互（Pairwise Edges）」，無法刻畫命理中最核心的多體結構：八字的**三合局（申子辰合水）、三會局、三刑（寅巳申）**與紫微斗數的**三方四正**。

#### (1) $k$-體超邊激活門檻（Hypergraph Modeling, `pnnl/HyperNetX`）

將三合、三會與三方四正定義為超圖 $\mathcal{H} = (V, E_{\text{hyper}})$ 中的高階超邊 $e_h$，其關聯矩陣為 $\mathbf{H} \in \{0,1\}^{|V| \times |E_{\text{hyper}}|}$。超邊能否成局取決於全體節點的聯合乘積閘門（Joint Activation Gate）：

$$
\Phi(e_h, t) = w_h \prod_{v \in e_h} \sigma\!\left(\frac{e_v(t) - \tau_v}{s_v}\right)
$$

一旦缺一字或某宮位能量低於閾值 $\tau_v$，整條超邊的成局勢能立即崩塌，精準對應古籍「三合缺一不成局、待歲運填實方發」的幾何本質。

#### (2) 符號結構平衡與「通關」最優解（Signed Structural Balance, `alfonsosemeraro/sygno`）

將盤面與關係網路中的「生扶／化祿」賦予正號（$s_{ij} = +1$），「剋洩／化忌沖」賦予負號（$s_{ij} = -1$）。依據結構平衡譜理論（Spectral Structural Balance），三元組 $(i, j, k)$ 處於**受挫狀態（Frustrated Triad）**若且唯若邊符號乘積為負：

$$
\mathcal{F}(G_{\text{signed}}) = \sum_{(i,j,k) \in \triangle} \mathbb{I}\!\left(s_{ij}\,s_{jk}\,s_{ki} < 0\right)
$$

例如「火生土、土生金，但火直接剋金」若無足夠土氣緩衝，即構成高內耗的受挫三角。演算法可透過極小化 $\mathcal{F}(G_{\text{signed}})$，直接計算出**最少需要翻轉或補強哪一條邊（即最佳「通關用神」或團隊中間協調者）**，使系統重新回到無內耗的雙分平衡態。

### 5.4 稀疏符號系統辨識：從古籍口訣到可驗證方程（PySINDy Rule Discovery）

傳統命理累積了數千條經驗口訣，但多數缺乏在真實時間序列上的篩選機制。引入**非線性動力系統稀疏辨識（SINDy, `dynamicslab/pysindy`）**，建構包含古典命理交互項的候選函數庫 $\mathbf{\Theta}(\mathbf{e}, \mathbf{u})$：

$$
\mathbf{\Theta}(\mathbf{e}, \mathbf{u}) = \Big[ \mathbf{e},\; \underbrace{e_{\text{火}} e_{\text{土}}}_{\text{燥土脆金}},\; \underbrace{e_{\text{官殺}}\!\left(1 - \sigma(e_{\text{印}})\right)}_{\text{官殺無印攻身}},\; \underbrace{\kappa_{\text{節氣}}\,\Psi_{\text{strain}}}_{\text{節氣交界承壓}},\; \dots \Big]
$$

透過 $L_0 / L_1$ 稀疏回歸（如 `SR3` 或 `MIOSR`）擬合長期生理與體感導數軌跡 $\dot{\mathbf{e}}$：

$$
\hat{\mathbf{\Xi}} = \arg\min_{\mathbf{\Xi}} \left\| \dot{\mathbf{e}} - \mathbf{\Theta}(\mathbf{e}, \mathbf{u})\mathbf{\Xi} \right\|_2^2 + \lambda_0 \|\mathbf{\Xi}\|_0
$$

非零係數矩陣 $\hat{\mathbf{\Xi}}$ 會自動篩選出「對這個特定個體真正起作用的少數幾條古典法則」，把口訣轉化為稀疏、可解釋且可跨樣本檢驗的符號微分方程。

### 5.5 連續機率評分與 Kennedy–O'Hagan 模型盲區分離（CRPS & KOH Calibration）

為讓實證驗證達到氣象與物理模擬等級的嚴謹度，進行兩項校準升級：

1. **連續排序機率分數（CRPS, `properscoring`）**：針對每日連續能量與承壓指數 $y_t$，以模型輸出的完整累積分佈函數 $F_t$ 進行連續評分：

   $$
   \text{CRPS}(F_t, y_t) = \int_{-\infty}^{\infty} \left(F_t(z) - \mathbb{I}(z \ge y_t)\right)^2 dz
   $$

   相較於僅能評估「發生與否」的 Brier 分數，CRPS 能同時檢驗系統對趨勢均值與不確定性寬度的預測準確度。

2. **Kennedy–O'Hagan 結構盲區分離（`BayCal` + `HBMIN-GP`）**：將真實觀測拆解為命理參數模型 $m_{\text{命理}}$、高斯過程模型盲區項 $\delta_{\text{GP}}$ 與觀測雜訊 $\varepsilon_t$：

   $$
   y_t = m_{\text{命理}}(\mathbf{x}_t, \theta_{\text{DM}}, h) + \delta_{\text{GP}}(\mathbf{x}_t) + \varepsilon_t
   $$

   其中 $\delta_{\text{GP}}(\mathbf{x}_t)$ 專門吸收並量化「古典命理規則本身尚未涵蓋的現代生活變因」。這項設計賦予系統數學層面的謙遜：當古典法則出現系統性偏差時，由 $\delta_{\text{GP}}$ 承接並標記為理論盲區，而不會強行扭曲日主強弱 $\theta_{\text{DM}}$ 或生時 $h$ 來過度擬合雜訊。

## 第六章 演進路線圖：從個人活盤到群體共振

1. **第一階段（已完成 v9.14）**：確立 `metaphysicalLivingCoreEngine.ts`，完成五行氣機、十神張力、四層用神後驗與每日打卡／鏡頭 rPPG 觀測器的閉環對接。

2. **第二階段（相變與超圖核心升級）**：將 Kuramoto 耦合振子應期計算與 HyperNetX／sygno 式三合・三方四正超圖平衡演算法導入引擎，精準捕捉節氣突變與通關解藥。

3. **第三階段（空間風土與多盤拓撲）**：將 $\mathbf{u}_{\text{geo}}(\phi, \lambda, t)$ 接入即時氣象濕溫，並實作 $\mathcal{C}(B \to A)$ 雙人互補算子與 $\mathcal{J}(S)$ 團隊偏枯最小化，升級 `/compatibility` 為「氣機互補工程」。

4. **第四階段（SINDy 規則發現與 CRPS 匿名校準）**：在不觸碰個資的零知識前提下，彙整跨用戶的 `CRPS` / `BSS` 與 $\delta_{\text{GP}}$ 盲區分佈，透過稀疏回歸驗證並進化現代計算命理學之實證規則庫。
