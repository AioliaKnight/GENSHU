# GENSHU · 玄樞 — 敘事整理引擎、跨派系衝突仲裁與三層時間縱深架構規格書（v11.0）

本文件定義 **GENSHU · 玄樞（`mingli-studio`）** 從「高精準度命理檢索與欄位填詞（Slot-Filling）」全面升級為「**確定性敘事編排（Deterministic Narrative Composition）＋ 跨派系衝突仲裁圖譜（School Conflict Graph）＋ 三層時間縱深敘事（Temporal Layer Synthesis）**」的資料庫與演算法架構。

---

## 一、核心設計原則：零 AI 幻覺與高敘事密度的平衡

1. **100% 確定性演算法（Deterministic & Reproducible）**
   所有分析結論、衝突偵測、聲線選擇與段落變體皆由真實天文星曆、真太陽時八字、紫微四化、人類圖通道與固定特徵雜湊種子推導，不依賴隨機抽樣或自由生成模型。同一張命盤重算 100% 一致，徹底杜絕 AI 幻覺。
2. **從「名詞替換」升級為「敘事弧線」**
   傳統命理系統只把術語塞進固定模板；v11.0 改以四幕式敘事結構與五大命格聲線組織文章，讓使用者先感到「被看懂當下處境」，再看懂「底層結構與派系張力」，最後拿到「可執行的階段節奏」。
3. **把「派系矛盾」轉化為最高價值的洞察**
   多系統合參最容易讓使用者困惑的時刻，是兩個派系給出相反訊號（例如八字財旺但紫微財帛化忌、星盤火星想衝但人類圖權威要求等待）。本架構將衝突顯性化、量化強度並給出「分層仲裁規則」，讓矛盾成為精準避險與自我覺察的入口。
4. **嚴格編輯紀律與官方雙軌品牌口吻**
   全站知識庫與引擎文字恪守 [《品牌口吻與調性準則》（`docs/BRAND_VOICE_AND_TONE.md`）](./BRAND_VOICE_AND_TONE.md)：核心分析採 **銳利品味 × 現代心理直覺**（克制、精準、兼顧身體界線與具體生活洞察），書房靈獸則以台詞自然呈現可愛機智的溫暖陪伴且前台不自貼標籤；全面零「不是／並非……而是……」對比句模板循環、零圖片表情符號、零內部開發術語與題數／對話數外洩。

---

## 二、第一階段：跨派系衝突仲裁圖譜（School Conflict Graph）

### 模組檔案
- 知識庫（分類見 LEXICON_TAXONOMY_108）：`src/lib/data/schoolConflictArbitrationDB.ts`
- 偵測與仲裁引擎：`src/lib/engines/schoolConflictGraphEngine.ts`

### 四大衝突維度與 12 組具名規則（v11.0 原始口徑；現行 14 組見 §六）
| 衝突類別 | 規則代碼 | 對撞派系與現象 | 仲裁原則（分層裁決） |
| :--- | :--- | :--- | :--- |
| 東方內部衝突 | `EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI` | 八字喜用進財 vs. 紫微財帛／流年化忌 | 八字定進帳引擎、紫微定守成破口，執行先賺後鎖分帳法 |
| 流派法門差異 | `EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE` | 子平月令成格 vs. 窮通寒暖燥濕失衡 | 格局看社會成就高度、調候看體感幸福與續航成本 |
| 東方內部衝突 | `EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE` | 八字日主身強能扛 vs. 紫微流年高壓 | 能力無虞但外部瑣事過載，重在減法防耗而非自我懷疑 |
| 東方內部衝突 | `EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR` | 流年喜用順風 vs. 日支／月令刑沖 | 屬於「動中求進」之局，主動設計換軌遠勝被動僵持 |
| 西方內部衝突 | `WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT` | 星盤火象衝勁 vs. 人類圖等待回應／邀請／情緒波 | 星盤是能量燃料、人類圖權威握有啟動否決權 |
| 西方內部衝突 | `WEST_SATURN_TENSION_VS_JUPITER_EXPANSION` | 星盤張力相位限縮 vs. 和諧相位擴張 | 採雙軌節奏：大方向擴張，細節與合約用土星標準把關 |
| 西方內部衝突 | `WEST_SUN_DRIVE_VS_MOON_SECURITY` | 太陽外顯企圖 vs. 月亮內在防禦 | 先安撫月亮安全感底盤，太陽的事業野心才能長久續航 |
| 東西跨脈衝突 | `CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT` | 東方流年紅利高 vs. 西方心理／精力承壓 | 外部舞台已開但內在過載，先補能縮線再接關鍵機會 |
| 東西跨脈衝突 | `CROSS_EAST_TIGHT_VS_WEST_AWAKENING` | 東方流年忌神收斂 vs. 西方心智覺醒高檔 | 現實層面守穩現金流、內在層面完成認知升級與轉型準備 |
| 東西跨脈衝突 | `CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION` | 事業官祿高分 vs. 情感人際拉扯 | 建立工作與親密關係的時段防火牆，勿把職場節奏帶進伴侶互動 |
| 跨脈結構差異 | `CROSS_NAME_GAP_VS_NATAL_STRENGTH` | 本命底盤強 vs. 姓名外顯助力偏弱 | 實力紮實但外部識別度吃虧，適合透過品牌名、代表作補強能見度 |
| 全盤同頻檢核 | `CROSS_HIGH_CONSENSUS_GUARD` | 東西多脈高度同頻無劇烈衝突 | 方向清晰可集中火力，同時設定反證停損點避免順風盲點 |

### 演算法輸出規格（`SchoolConflictReport`）
- `overallTensionIndex`（0–100）：全盤派系張力指數。
- `dominantConflictType`：最主要的衝突軸線標籤。
- `executiveArbitration`：總覽仲裁結論。
- `conflicts[]`：依衝突強度排序的前 3–4 組具名衝突，每組包含甲乙派系實證節點（`evidenceA`、`evidenceB`）、雙派原聲觀點（`schoolAVoice`、`schoolBVoice`）、矛盾成因（`whyTheyDisagree`）、生活體感（`realLifeFeeling`）、分層裁決（`arbitrationRule`）與雙軌行動（`dualTrackAction`）。

---

## 三、第二階段：確定性敘事架構與五大聲線引擎（Narrative Composer）

### 模組檔案
- 知識庫（分類見 LEXICON_TAXONOMY_108）：`src/lib/data/narrativeVoiceAndMetaphorDB.ts`
- 敘事組裝引擎：`src/lib/engines/narrativeComposerEngine.ts`

### 三大核心機制
1. **五大五行命格聲線（Voice & Metaphor Lens）**
   依主用神與命盤氣質切換語氣骨架與隱喻系統：
   - **木（生木建築師）**：成長曲線、深根拓土、長期架構隱喻。
   - **火（明火舞台家）**：能見度、舞台節奏、控溫續航隱喻。
   - **土（厚土守成家）**：信用底盤、護城河、複利沉澱隱喻。
   - **金（銳金策士）**：精準切割、標準建立、停損效率隱喻。
   - **水（活水縱橫家）**：水流借勢、資訊洞察、靈活穿行隱喻。
2. **四幕式敘事弧線（Four-Act Story Arc）**
   - **第一幕・現況破題（Life Mirror）**：先說中使用者此刻最真實的生活體感與推進狀態。
   - **第二幕・結構溯源（Structural Origin）**：串聯八字日主格局、紫微命宮、西洋三星與人類圖設計，說明為何會形成此運作模式。
   - **第三幕・張力對話（Tension Dialogue）**：直接接入第一階段 `SchoolConflictReport` 的頭號衝突，以對話口吻化解困惑。
   - **第四幕・破局劇本（Turning Playbook）**：結合流年旺守月份與喜用五行，給出具體轉折節奏與聲線專屬收束金句。
3. **確定性雜湊變體＋反重複去重（Deterministic Seed & Anti-Echo）**
   透過 `computeChartNarrativeSeed`（由日柱、月令、太陽星座、人類圖類型、流年干支計算）確定性挑選句型與開場變體，並以 `MotifTracker` 防止同一組比喻在相鄰段落重複出現。

---

## 四、第三階段：本命 × 大運 × 流年三層時間縱深敘事（Temporal Layer Synthesis）

### 模組檔案
- 知識庫（分類見 LEXICON_TAXONOMY_108）：`src/lib/data/temporalLayerNarrativeDB.ts`
- 引擎串接：`src/lib/engines/overallSynthesisEngine.ts`

### 三層疊加矩陣（8 大生命時間原型）
將「本命底盤（強底盤／穩底盤）」×「十年大運（喜用順運／歷練蓄能）」×「當下流年（順風進攻／結構轉折／防禦承壓）」組合成 8 套具時間縱深的連貫故事線（如 **雙喜乘龍局、猛虎遇淺灘、順風借勢局、主動換軌窗、厚積破繭局、深水築牆局、先抑後揚窗、蓄能定錨期**），明確區分「先天能力」、「十年舞台」與「今年考題」，避免使用者把單一流年的暫時低潮誤判成個人能力不足，或把大運順風紅利誤判為永恆常態。

---

## 五、介面整合與驗證清單

- **`/overview`（`MasterOverviewPanel.tsx`）**：呈現「四幕敘事卷宗」、「三層時間縱深（本命 × 大運 × 流年）」與「跨派系衝突仲裁精華」。
- **`/cross`（`CrossVerificationPanel.tsx`）**：呈現完整的「跨派系衝突圖譜與雙派對話仲裁室」，與既有 6×10 東西方深度驗證矩陣互補。
- **品質驗證**：執行 `sync-knowledge-db.mjs --manifest-only`、`npm run kb:audit`、`npm run typecheck` 與 Suite 04 編輯守門測試全數通過。

---

## 六、v11.1 演算法與敘事深化紀錄

1. **衝突圖譜演算法優化（`schoolConflictGraphEngine.ts`）**
   - 擴充至 **14 組具名衝突偵測器**（新增「八字銳氣格局 × 西方水土謹慎」與「人類圖多區定義橋接 × 星盤天頂單線深耕」），並於《窮通寶鑑》偵測中納入「僅見輔候」次級缺候判斷。
   - 導入 **峰值加權張力指數（`0.55 × MaxSeverity + 0.45 × AvgSeverity + 離散度修正`）**，避免單一高強度矛盾被次要訊號稀釋。
   - 導入 **多元類別平衡排序（`selectDiverseTopConflicts`）**，優先從各個不同衝突維度各取最強訊號，杜絕單一陣營衝突洗版，並動態擷取最高落差維度的真實 `strongestVoice` 與 `sharpestDissent`。
2. **四幕敘事多架構與反重複去重（`narrativeComposerEngine.ts`）**
   - 實作 `createMotifTracker()` 跨幕反重複去重器，確保相鄰段落不重複使用相同比喻。
   - 第二幕（結構溯源）提供「由外而內／由內而外／雙軸對照」3 套骨架、第四幕（破局劇本）提供「時間窗雙軌／攻守配比／三段節奏」3 套骨架，並融入人類圖滿足感（`signature`）與非我警訊（`notSelf`）。
3. **個人六大專論專屬推導語彙與純文字卷宗同步**
   - `studioDeepNarrativeDB.ts` 為性格、事業、財富、伴侶、健康、貴人六大專題各自配備領域原生推導語彙，徹底消除跨分頁重複推導句型；`overallSynthesisEngine.ts` 同步將三層時間縱深、跨派系仲裁與四幕收束金句納入可複製／列印純文字卷宗（`plainTextBrief`）。

---

## 七、v11.2 雙軌閱讀視角：一般使用者「生活敘事」× 專業工作者「專業訊號」

為同時滿足一般使用者對深度生活化故事的需求，以及專業命理師／諮詢師對高信噪比盤面訊號的檢索效率，新增跨頁同步的雙軌視角系統：
- **閱讀視角現況**：三段切換元件已於 v12.80 移除。總覽與交叉驗證改以頁內分頁與 `src/components/common/ProSignalTelemetryDeck.tsx` 並列白話敘事與專業核帳；`localStorage` 仍保留 `genshu_reading_lens_v1` 鍵供舊備份相容。
- **一般使用者深度生活長信（`narrativeComposerEngine.ts`）**：新增 `everydayStory` 模組，以零生硬術語、強生活體感的雙段年度長信，將盤勢、內外拉扯與旺守月份自然轉譯為日常行動指引。
- **專業工作者訊號核帳總表（`src/components/common/ProSignalTelemetryDeck.tsx`）**：集中呈現四柱調候得缺天干、紫微流年壓力與四化化忌、星盤和諧／張力相位比、奇門局數與玄空飛星旺煞方、人類圖定義與非我警訊、原局刑沖觸發、具名衝突規則代碼（`RULE: ...`）以及六大維度東西落差 `Δ` 與系統離散度 `σ` 核帳表。
---

## 八、v11.28–v11.35 反套版敘事升級與「白話敘事 × 典籍緣故」雙軌規範

1. **去開發者／簡報術語化（v11.28–v11.30）**：
   - 全面將首頁、全站 6 層 × 20 卷導覽、人生六大專題與東西方交叉對照改寫為一般使用者一眼可懂的日常白話，移除「護城河」「零 Token」「確定性演算法」「陣營內聚度」等技術與簡報用語。
2. **確定性輪轉去重與零對比套話（v11.29–v11.34）**：
   - 透過 `pickDistinctBySeed` 與順序索引輪轉（`idx % N`），確保同頁多張卡片（四幕敘事、雙人合盤三視角、人類圖橋接閘門、64 基因天命活化序列、八字十年大運、紫微十二流月）**鄰近卡片不撞句**，並全面禁絕「不是／並非／不在於……而是……」的機械對比句式。
3. **白話敘事 × 典籍緣故雙軌並陳（v11.31–v11.35）**：
   - 在保持白話易讀的同時，每張核心分析卡皆附上可查證的原典依據：《滴天髓》《窮通寶鑑》《三命通會》《淵海子平》《子平真詮》《紫微斗數全書》《周易》卦辭與大象傳、《托勒密四書 Tetrabiblos》、《Rave I'Ching》、《人類圖全書》、《Gene Keys》與《Brihat Parashara Hora Shastra（BPHS）》。
   - 典籍資料庫即時統計以 `src/lib/data/kbManifest.generated.ts` 為單一權威來源（自 108 座基準解除上限，即時座數見 L0 快照）。分類見 [`docs/LEXICON_TAXONOMY_108.md`](./LEXICON_TAXONOMY_108.md)。
