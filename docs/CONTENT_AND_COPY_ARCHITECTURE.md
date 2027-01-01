# 內容與文案架構（CONTENT_AND_COPY_ARCHITECTURE）

> 本頁記錄消費者文案如何從既有 120 座原典詞庫組出（即時座數見 L0 快照），以及語氣、去重與多樣性守衛。不改引擎。語氣全文見 [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md)。

## 1. 古典散文組裝層

組裝入口是 `classicalProseComposer`（`src/lib/engines/classicalProseComposer.ts`）。它把既有詞庫原典轉成消費者可讀段落。只回傳字串／DTO，不新增詞庫檔。挑選一律走 `fnv1a32` 指紋，禁止 `Math.random()`。確定性槽語法由 `expandDeterministicGrammar(template, grammar, seedKey)` 展開：`{fact}` 代入盤面事實，`#slot#` 依指紋挑選句式，可巢狀組合「盤面事實槽 × 句式槽」。

| 匯出 | 用途 | 主要呼叫方 |
| :--- | :--- | :--- |
| `composeDaLiuRenProse` | 大六壬斷語、四課說明、原典引用 | `daliurenEngine.ts` |
| `composeBaziPatternProse` | 正格／假從／真從／專旺白話 | `baziPatternStateEngine.ts` |
| `composeLiuYaoPlainNotes` | 六爻結構白話 | `liuyaoEngine.ts` |
| `composeProvenanceCitations` | 交叉驗證／總論溯源卡 | `crossVerificationEngine.ts`、`overallSynthesisEngine.ts` |
| `joinHighlightWithWindow` | 流年窗口拼接（後綴依盤指紋輪替） | `overallSynthesisEngine.ts` |
| `composeThreePartProse` | 原典一句 → 白話橋接 → 行動建議，三段各自指紋挑選 | 奇門／塔羅／合盤／紫微敘事 |
| `composeQimenStrategyProse` / `composeQimenBoardProse` | 奇門策略與活盤摘要 | `multiSystemEngine.ts`、`qimenLiveEngine.ts` |
| `composeTarotNatalAdvice` | 本命塔羅喜用建議 | `tarotEngine.ts` |
| `composeCompatLensNarrative` | 合盤三透鏡敘事 | `compatibilityEngine.ts` |
| `splitQimen81PatternView` / `matchBifaFuHundredPassages` / `buildTaiweiDeepCanonViews` | 把既有詞庫拆成前台三段式精簡視圖 | 奇門／大六壬／紫微面板 |

大六壬指紋 `chartFingerprint` 串接日干支、時辰、課式、月將、貴人、三傳與問題。變體以 `pickByFingerprint(fingerprint, salt, pool)` 挑選：`fnv1a32(\`${fingerprint}|${salt}\`) % pool.length`（`src/lib/utils/mathCore.ts`）。

## 2. 盤指紋多樣性

同一組輸入必須重跑一致；不同盤必須產出可區分的開場與建議。

- 共用挑選：`pickByFingerprint`。
- 八字格局指紋：`` `${dayGan}|${monthZhi}|${strengthScore}|…` `` 後呼叫 `composeBaziPatternProse`。
- 敘事庫：`multiPageNarrativeDB.ts`、`overviewAndDossierNarrativeDB.ts` 以盤指紋輪替變體。
- 紫微：`ziweiSynthesisDB.ts` 的 `diversitySeed` 與 `pickDeterministicVariant`。
- 活盤白話：`livingChartVernacularEngine.ts` 可選 `diversitySeed`。

總論優先呈現 `plainLanguageDigest` 與 `plainReason`，再展開術語。`PlainLanguageDigest` 定義於 `src/lib/types/synthesis.ts`，由 `buildMasterSynthesis` 產出。

## 3. 文案去重

`src/lib/utils/dedupeNarrative.ts`：

- `normalizeSentence`：去掉空白與標點後比對。
- `SentenceUsedSet.claim`：先出現者保留；短於 8 字不去重。
- `dedupeSentences` / `dedupeBySentence`：陣列去重。
- `sanitizeJoinPunctuation`、`joinZhClause`、`stripTrailingStop`：拼接衛生。
- `dedupeAdjacentRhythm`：相鄰句首與節奏衝突。

呼叫方包含 `classicalProseComposer.ts`、`narrativeComposerEngine.ts`、`overallSynthesisEngine.ts`、`verdictUnit.ts`。

## 4. 消費者語氣與禁忌

語氣依 [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) 三境光譜切換：境一解盤清透主編、境二品牌溫潤書房、境三靈獸機智書伴。「安靜明鏡」只作內部判準，不上前台。解盤層仍是先白話、再依據、不恐嚇。前台禁止：

- 繪文字、恐嚇式絕對宿命判決（如必然破產／注定離婚／必死無疑／命中注定失敗／無解絕路；`吉凶`／`大凶` 等傳統用語在客觀、不恐嚇前提下皆可自然使用）
- 工程黑話、開源庫名、內部 CIS／色票
- 未驗證宣稱（超準、必中）

完整禁用詞表見 [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) §5。根契約見 [`AGENTS.md`](../AGENTS.md) Never 列。

### 「吉凶可講、不恐嚇」判定範例（2026-12-31 政策）

| 寫法 | 判定 | 理由 |
| :--- | :--- | :--- |
| 「這一年財帛宮偏弱，吉凶參半，守成比擴張合適」 | 可 | 講吉凶但給可行動的節奏建議 |
| 「大凶之年，必然破產」 | 不可 | 宿命恐嚇、無行動出口 |
| 「夫妻宮有煞，溝通容易擦槍走火，先聽完再回」 | 可 | 傳統用語＋具體做法 |
| 「注定離婚，無解」 | 不可 | 絕對判決、逼單式焦慮 |
| 「流年不利，重大簽約多留一週核對期」 | 可 | 風險提示轉成檢查步驟 |

原則：吉凶是資訊，不是威脅。每句不利判語後面要接「所以可以怎麼做」；沒有行動出口的不利句，改寫或刪除。不同流派結論不一致時並列標來源，不強行統一成單一判決。

## 5. 編輯守衛與多樣性基準

`scripts/tests/04-editorial-guards.mjs`：

| ID | 守衛 |
| :--- | :--- |
| 04.1 | 全站零繪文字 |
| 04.2 | 消費者文案純度：反宿命、零開發／開源黑話 |
| 04.3 | CIS 礦物色票、品牌套件、活盤極性 |
| 04.4 | Layer DAG、型別 barrel、SSOT |
| 04.5 | 古典完備：384 小象、十翼、盧恩 |
| 04.6 | UX 與知識守衛 |
| 04.7 | 文案多樣性、標點拼接、獨特句比 `>= 0.70`、開場集中度 `< 0.08`、單句最大重複 `< 20`、重跑一致 |
| 04.8 | 立繪、場景與塔羅牌框不得裁切 |

離線基準：`node scripts/benchmark-copy-diversity.mjs`。樣本為 40 盤 × 30 日加大六壬起課，並加測塔羅、奇門、紫微、合盤與活盤；奇門活盤依各盤獨立時戳起局。檢查句數、獨特句比（門檻 `>= 0.70`）、開場詞集中度（須 `< 0.08`）、`。[，；、]` 錯接（必須為 0）、套話針、每日行動提示獨特數（40 盤須 `>= 30`）、單句最大重複（須 `< 20`）、財帛／感情開場最大次數（須 `<= 8/40`），以及重跑是否位元一致。
