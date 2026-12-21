# GENSHU · 玄樞 — 品牌識別指南與設計系統（CIS v7.5）

> **「一陽一陰謂之道，去繁存真謂之樞。」**  
> **GENSHU · 玄樞** — *The Human Operating Manual · Song Ru-Ware Celadon × Japanese Wabi-Sabi × Classical Latin Typography*

本指南為 **GENSHU · 玄樞** 的完整品牌識別與設計系統標準（演進自 CIS v4.0 色彩系統、v5.0 向量標誌、v5.1 版面減法層級、**CIS v6.2** 編輯語調與有機向量工藝、v6.3 中文閱讀底線與零陰影規範，於 **CIS v7.5** 定錨「**青瓷底 × 白底 × 黑底**」純淨三大官方基底 LOGO，並於 **CIS v7.5** 正式確立「**英文為主、中文為輔 × 西方命理脈絡純英文鎖定**」之跨文化字標紀律；原實驗性多釉分頁變色已於 `v12.157` 收斂移除，保留至未來拆分獨立垂直 App 時再啟用）。凡數位產品介面、動態社群預覽圖、儀式分享印卡、A4 顧問命書列印、認證導師專頁、實體文創包裝及品牌聯名合作，皆依循本指南執行，以確保品牌在每個接觸點呈現一致、從容且恆久的當代美術館氣質。

---

## 0. 品牌宣言與差異化定位（Brand Manifesto & Positioning）

**GENSHU · 玄樞**把千年天文曆法與東西方十套命理體系，整理成一本現代人真正讀得懂、用得上的人生參照。我們以「**零 AI 幻覺（Zero AI Hallucination）**」的確定性天文實算為骨，將實際生活場景（轉職抉擇、關係合盤、流年節奏與自我校準）放在視覺美學之前，重新定義新世代的自我覺察體驗：

1. **零 AI 幻覺的確定性天文底座（Zero-Hallucination Deterministic Core）**：以純 TypeScript 運算核心結合 NASA VSOP87 星曆、秒級真太陽時與歷史夏令時校準，毫秒級推演本命盤、四柱八字、紫微飛星與星盤行運；相同生辰無論何時重逢皆 100% 一致重現，且單次推演邊際成本趨近於零。
2. **東西十脈 × 108 座跨文化原典語意體系**：完整結構化 108 座東西方經典與白話解讀庫（即時統計見 `src/lib/data/kbManifest.generated.ts`），將喜用神、五行氣場、飛星四化、行星相位與人類圖內在權威，轉譯為直白、有分寸且能落實於日常的現代語言，兼具繁中、英、日跨語系延展潛力。
3. **活盤時間校準飛輪（Longitudinal Living-Chart Calibration）**：從一次性排盤走向長期自我觀察，結合流年節律曲線、行星過境雷達、每日吉時與事件回饋紀錄，讓命盤隨時間推移越讀越貼近個人真實節奏。
4. **排盤零 AI 猜測 × 輸出 AI 就緒事實層（Deterministic Core, AI-Ready Output）**：底層排盤、節氣換算與十脈交叉論證 100% 由確定性天文引擎實算（絕不由生成式 AI 自由臆測）；同時透過 `/api/mcp` 與一鍵結構化命盤脈絡包，讓使用者需要延伸討論時，可攜帶零誤差座標與任何 AI 工具安全協作。
5. **當代光影美術館美學 × 實體造物延伸（Gallery Craft-to-Commerce）**：以汝窯天青與松煙墨硯構築雙境閱讀空間，並將精算出的喜用五行、合璧符印與康熙命名延伸至水晶配珠、美術棉紙精裝命書與認證顧問服務。

---

## 1. MI 理念識別（Mind Identity）

### 1.1 品牌命名與核心定位
- **正式品牌全稱**：`GENSHU · 玄樞`
- **主從結構（提案 01 垂直細線鎖定 × 行內文字符號）**：視覺標誌鎖定（`BrandLockup`、官方 SVG、OG 預覽圖與分享印卡）統一採英文 `GENSHU` 為主（全大寫 `Cinzel` 碑銘體）、中文 `玄樞` 為輔（`Noto Serif TC` 宋版明朝體），中間以垂直細線 `|`（`GENSHU | 玄樞`）分隔；純文字行內書寫則以中點銜接作 `GENSHU · 玄樞`。歷史名稱 `天機玄樞` 僅保留於檢索別名與歷史紀錄。
- **正式品牌網域（Official Domain）**：`https://www.genshu.app/`（旗艦完整版主站；單品垂直應用預留子網域 `tarot.genshu.app`、`bazi.genshu.app`、`ziwei.genshu.app`）。
- **對外命名紀律**：所有消費者介面、行銷素材、簡報與應用程式商店一律使用 `GENSHU · 玄樞` 或 `GENSHU`，不對外露出舊開發代號 `MingLi Studio`（僅保留於既有程式碼儲存庫名稱）。
- **核心標語（Tagline）**：GENSHU｜在喧囂的日常裡，留一面真正懂你的安靜明鏡
- **英文副標**：*Architecture of Self, Illuminated — East-West Dual-Mirror Synthesis*
- **品牌原型（Brand Archetype）**：玄樞雙軌語氣架構——主站與分析層採 **「安靜明鏡 × 溫潤清醒」**（溫潤沉靜的當代白話 35% × 心理安全與身體覺察 25% × 古典底蘊自然入文 15% × 具體生活洞察短句 15% × 工藝誠實透明 10%）；書房三靈獸層則以**可愛機智、零壓力的溫暖日常陪伴**自然呈現（前台不自貼人設標籤）。完整規範與場景範例見 [`docs/BRAND_VOICE_AND_TONE.md`](./docs/BRAND_VOICE_AND_TONE.md)。

### 1.1.1 品牌字義與雙語結構（`GEN` + `SHU` × `玄` + `樞`）
- **`GEN`（產生・出生・世代・種類）**：取自英文詞根 *gen-*（Genesis / Generate）與 *Generation*（世代）的雙重意涵。一方面指向每個人出生當下的「時間與生命原點」，另一方面代表**串連並開啟命理新世代**的起點——讓千年智慧跳脫陳舊框架，與當代生活節奏接軌。
- **`SHU`（書・百科 × 樞・中樞）**：音同「書」，承載匯聚東西方古籍與現代白話的**活體百科全書**之意；字落「樞」，泛指最關鍵、負責統籌與串聯的**核心中樞（Nexus）**——把原本各自為政的東西方門派、時間軸與自我覺察工具，統整成一套彼此對話、可查證的系統。
- **`玄` × `樞`**：`玄`代表向內看清表象之下的性格結構與生命底色；`樞`代表門戶轉動的軸心與統籌全局的節點。合而為 **「一陽一陰謂之道，去繁存真謂之樞」**——在陰陽動靜與東西雙鏡之間，去除繁蕪迷霧，留下真正可驗證、能落地的核心秩序。

### 1.2 品牌理念與長期願景：為 AI 世代研發新命理學
> 每個人出生時，都帶著各自不同的性格質地與能量步調。當生活迎來轉職、感情、合作或低潮的轉折點，我們真正想找的，絕非一句武斷的預言，而是一份能幫自己看清現況與方向的現代參照。
>
> **GENSHU · 玄樞**希望串連起命理的新世代：我們先以秒級真太陽時與天文星曆實算立骨，把 108 座東西方古典典籍轉寫成清晰好讀的百科知識，讓東方五脈（外在氣候與時機順逆）與西方五脈（內在動機與心理節奏）在同一畫面**交互驗證**——重疊處確認你的核心優勢，差異處映照外境與內心的時間差。
>
> 更長遠地，GENSHU 不止於重現古籍。傳統命理誕生於古代靜態社會，而 AI 世代的職業形態、人際關係與節奏正快速重組。我們期待以玄樞作為跨體系驗證與研究平台，結合**零誤差天文事實層 × 東西方交叉驗證 × 活盤實驗室的長期真實回饋**，在嚴守個人隱私的前提下，逐步累積、檢驗並研發出**屬於 AI 世代的新一代現代命理學**——讓命理從宿命斷言，進化為結合天文週期、現代心理、行為校準與 AI 協作的動態自我認識科學。

### 1.2.1 五大品牌核心主張（Five Philosophy Pillars）
1. **時間的精密刻度（Astronomical Precision）**：以秒級真太陽時、歷史夏令時與實算星曆為底盤，確保相同生辰在任何時間與裝置皆精準一致。
2. **雙鏡並置（Dual-Mirror Synthesis）**：東方五脈觀測「外在季節與機會風向」，西方五脈映照「內心潮汐與能量電量」；共振處放大天賦主場，落差處誠實點出外境與心境的時間差。
3. **不報喜不報憂的淨收益思維（Candid Net-Benefit Perspective）**：世上沒有零風險的完美流年。玄樞既指出順風優勢，也不迴避忌神、化忌、六煞與落陷結構，在每個關鍵選擇攤開「淨收益亮點」與「具體避雷煞車線」。
4. **零 AI 幻覺實算 × AI 時代協作（Zero AI Hallucination × AI-Ready）**：核心排盤與典籍交叉推演 100% 確定性本地／邊緣實算，同時輸出結構化 MCP 與 AI 脈絡包，讓使用者可攜帶零誤差命盤資料與任何 AI 工具深度對話。
5. **從算命走向日常策展（From Divination to Living Architecture）**：將古老智慧轉譯為清澈的現代設計語言，陪伴深夜決策、職涯談判、關係理解與流年節奏佈局，讓自我覺察成為安穩的日常習慣。

### 1.2.2 玄樞七階哲學（Seven Pillars of Destiny & Human Agency）
GENSHU 尊重傳統五術的清醒位階——**「一命二運三風水，四積陰德五讀書，六名七相」**，將先天格局、後天調適與個人自主權清楚分層：

| 位階 | 層級歸屬 | 核心角色 | GENSHU · 玄樞對應系統 |
| :--- | :--- | :--- | :--- |
| **一命・二運** | 先天主軸 | 定命底盤與大運流年時勢 | 子平八字（25%）、紫微斗數（22%）、NASA 星盤、人類圖與 45 年運勢 K 線 |
| **三風水・六名** | 後天調適 | 空間磁場與對外識別微調 | 九運玄空飛星／八宅風水、康熙正字五格姓名工坊（2% 輔參）、五行水晶與合體符印 |
| **四積陰德・五讀書・七相** | 修身自主 | 善念信用、認知升級與身心神氣 | 108 座原典白話百科、貝氏活盤日常覺察、五行作息調養與生活狀態復盤 |

### 1.3 三大核心受眾矩陣（Target Audiences）

| 受眾分層 | 品牌角色定位 | 核心需求與情緒張力 | 主要入口與價值延伸路徑 |
| :--- | :--- | :--- | :--- |
| **TA 1｜大眾自我探索者**<br>*Everyday Explorers* | **讀懂自己的天賦出廠手冊** | 希望在安靜、有品味的空間裡看懂性格底色、職場進退與流年避雷點，並與伴侶或朋友對照默契 | 品牌首頁（`/`）→ 原廠總論（`/overview`）、十脈驗證（`/cross`）、雙人合盤（`/compat`）、造物工坊 → **Pro 訂閱與文創實體** |
| **TA 2｜命理學習與百科讀者**<br>*Enthusiasts & Learners* | **互動式東西命理百科全書** | 對八字、紫微、易經、星盤、塔羅、卡巴拉、盧恩抱有興趣，但門派分歧且古籍門檻高，渴望系統化原典對照與白話導讀 | 6 層 × 20 卷專館、108 座原典全站速查（⌘K）、白話導覽卡、古籍原義與現代轉譯雙軌視圖 → **Pro 年繳與長期深讀留存** |
| **TA 3｜專業命理師與諮詢顧問**<br>*Practitioners & Mentors* | **高效率排盤 × 專業交付工作台** | 人工核對多派命盤與撰寫客戶報告耗時甚鉅，需要零誤差確定性排盤、原典證據鏈、專業命名／擇吉工具與高品質案源 | 顧問工作台、無限客戶命造金庫、工作室署名 PDF 命書匯出、認證導師媒合入駐 → **Master SaaS 與導師分潤** |

### 1.4 六大核心使用場景（Usage Scenarios）
1. **深夜迷惘與重大人生轉折**：檢視未來三年藍圖、四季攻守曆與活盤節奏，在清醒中辨識盲點與選擇權。
2. **好友聚會與伴侶社交破冰**：開啟雙人三脈合盤與十脈總覽，即時對照彼此的八字、紫微、星盤與人類圖。
3. **Threads / IG 社群品味擴散**：一鍵輸出宋版「命格金句卡」、浮雕「個人化合體符印鎖屏」與「東西反差論點圖」，形成高辨識度自然分享。
4. **靜心自學與古典考證**：點擊術語即見古籍原義與白話轉譯，跨越十大學派建立理性命理素養。
5. **高回訪日常儀式與造物體驗**：書房三靈獸閒聊與定心儀式打卡、本命五行水晶手串配珠、新生兒康熙五格命名 PK、塔羅／盧恩／六爻覺察日誌。
6. **專業顧問實務交付與實體延伸**：諮詢師一鍵產出署名命書，或承接深度讀者的一對一諮詢與客製化五行風格器物與典藏命書需求。

### 1.5 對外品牌溝通標準話術（External Messaging & Pitch Playbook）
凡媒體受訪、社群自我介紹、App Store 商店頁、品牌聯名提案與投資人簡報，統一依情境選用以下四種標準口徑，確保「清醒、有據、無迷信、美術館品味」的單一品牌印象：

1. **一句話版（10 秒破冰／社群 Bio／名片落款）**
   > **GENSHU · 玄樞** 是一本屬於現代人的「天賦出廠手冊」——輸入一次生辰，用零誤差天文實算同步對照東西十脈，不恐嚇、不灌雞湯，把你的天賦主場與人生避雷點一次講明白。

2. **生活口語版（30 秒對朋友、大眾與媒體介紹）**
   > 我們做了一個叫 **GENSHU · 玄樞** 的東西方自我覺察平台。很多人想透過八字、紫微或占星更懂自己，但外面不是講得太玄、太宿命，就是只挑好聽的說。玄樞的做法很單純：只要輸入一次出生時間，系統會用真太陽時與真實天文星曆，同時跑完東方五脈（八字、紫微、易經、奇門、六爻）跟西方五脈（西洋星盤、人類圖、塔羅、卡巴拉、盧恩），把 108 座古今典籍翻成直接看得懂的白話——東方看外在時機與流年風向，西方看內心節奏與情緒張力，好處跟該避開的地雷都直接說清楚。免註冊就能用，資料也預設留在自己手機裡。

3. **商業與合作版（60 秒對投資人、品牌聯名與認證導師介紹）**
   > **GENSHU · 玄樞** 定位為 AI 時代「零 AI 幻覺」的東西十脈自我覺察基礎設施。相較於依賴生成式模型、排盤易漂移且長期承擔 Token 成本的同業，我們全棧自研純 TypeScript 確定性天文與術數核心，結合 108 座結構化原典與白話敘事庫，在零 LLM 邊際成本下實現高毛利運作（目標 92%–96%），並以宋代汝窯青瓷 × 侘寂留白美學建立高辨識度。產品端透過免費總論與日常靈獸定心陪伴拉動留存，向上承接 Pro 個人訂閱、Master 顧問工作台、五行文創實體化與 `/api/mcp` 生態授權，打造從自我覺察到決策陪伴的完整商業閉環。

4. **英文國際標準版（Global Press / App Store / Investor Bio）**
   > **GENSHU** is *The Human Operating Manual* — a deterministic East-West self-awareness studio built with zero AI hallucination. From a single birth timestamp, GENSHU runs true-solar-time and NASA ephemeris calculations across ten classical Eastern and Western systems (BaZi, Zi Wei Dou Shu, Western Astrology, Human Design, Tarot, I Ching, Kabbalah, and Runes), translating 98 structured canons into clear, candid, everyday guidance — illuminating both your natural strengths and the blind spots to watch out for, with complete on-device privacy.

5. **對外溝通四大核心錨點（Always Lead With）**
   - **定位先行**：永遠以「天賦出廠手冊／東西十脈自我覺察平台」自我介紹，不稱呼自己為「算命網站」或「AI 占卜」。
   - **雙鏡互證**：用一句話講透差異——「東方看外在時機與環境風向，西方看內在性格與能量潮汐」。
   - **誠實直斷**：強調「不報喜不報憂、不宿命恐嚇、不含糊帶過」，把容易踩的坑與具體避雷方法說清楚。
   - **隱私與實算**：點出「真太陽時與天文星曆確定性實算、免註冊、資料本機優先」，建立理性與專業信任感。

---

## 2. 商業邏輯與投資價值主張（Business Model & Investor Thesis）

本節整合 GENSHU 的品牌護城河與變現模型摘要；完整市場規模、競品矩陣、三年財務模型、募資計畫與 12 頁簡報大綱詳見 [完整商業藍圖與募資計畫書 (`docs/BUSINESS_BLUEPRINT.md`)](./docs/BUSINESS_BLUEPRINT.md)，技術與金流落地細節對齊 [全平台演進規劃 (`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`)](./docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md)。

### 2.1 單位經濟優勢（Unit Economics）
- **高毛利軟體結構（目標 92%–96%）**：核心排盤與交叉驗證採 100% 確定性本地／邊緣運算，**零外部 AI Token 成本**，具備極高營運槓桿。
- **單一核心跨端複用**：運算引擎（`src/lib/engines/`）與典籍庫（`src/lib/data/`）保持零 DOM 依賴，一套核心直接支撐 Web、PWA、iOS、Android 與 B2B MCP API。
- **低獲客成本的自然流量底座**：21 條獨立 SSG 靜態路由（`/` 品牌首頁 ＋ 20 個 `/[module]` 專館，均含專屬 OG 圖與結構化 JSON-LD）承接長尾搜尋，搭配高質感社群分享卡與雙人合盤自然擴散。

### 2.2 PLG 增長與留存飛輪（Acquisition → Activation → Retention → Monetization）
```
[免費獲客層 Acquisition]
  21 條 SEO 靜態入口 ＋ 品牌首頁情境導引 ＋ 雙人合盤互動體驗
        │
        ▼
[價值體驗層 Activation（免註冊秒開）]
  一頁式「天賦出廠手冊」＋ 東西十脈前三維度印證 ＋ 108 座原典白話百科
        │
        ▼
[高頻留存層 Retention（破解一次性流失）]
  活盤動態追蹤（Living-Chart）＋ 三靈獸陪伴與定心打卡 ＋ 流日吉時／水逆雷達
        │
        ▼
[複利變現層 Monetization（四引擎同時放大 LTV）]
  Pro 個人訂閱 ──► Master 顧問工作台 ──► Craft-to-Commerce 實體文創 ──► 導師媒合／B2B API
```

### 2.3 四引擎複合變現矩陣（Four-Engine Revenue Architecture）

| 變現引擎 | 產品方案 / 形式 | 定價基準（參考） | 目標客群 | 商業角色與毛利特性 |
| :--- | :--- | :--- | :--- | :--- |
| **引擎 1｜B2C 個人訂閱 SaaS** | `探索入門版 Free` → **`深度覺察版 Pro`** | **NT$299 / 月**<br>**NT$2,490 / 年**（約 USD $9.9/月，年繳省 30%） | TA 1 大眾探索者<br>TA 2 自學讀者 | **穩定現金流主力**：解鎖未來三年藍圖、六維完整交叉驗證、45 年運勢 K 線、紫微三代疊宮、雙人三脈深度合盤與無限檔案庫。 |
| **引擎 2｜B2P 顧問工作台 SaaS** | **`顧問旗艦版 Master`** | **NT$699 / 月**<br>**NT$5,990 / 年**（約 USD $22.9/月） | TA 3 命理師、塔羅師、生涯／情感諮詢師 | **高留存、高 LTV 專業生產力工具**：提供顧問模式（完整古籍與權重明細）、客戶分類檔案庫、私人論命筆記與可自訂工作室署名之 PDF 命書匯出。 |
| **引擎 3｜Craft-to-Commerce 實體文創** | 五行節氣水晶手串、客製藏書印記、350g 棉紙精裝命書 | 客單價 **NT$1,800–6,800**（目標毛利 60%–75%） | TA 1 / TA 2 高認同用戶 | **高客單價體驗延伸**：將線上精算出的專屬五行規格卡與合體符印無縫延伸至實體開箱與選物複購。 |
| **引擎 4｜生態平台與企業授權** | 認證導師媒合 / 畫廊聯名 / B2B MCP API | 導師撮合抽成 **15%–20%**；IP 專案費；API 用量階梯費 | 重度決策客群、文化消費品牌、海外身心靈／交友 App | **規模化平台倍數**：以認證導師承接深度諮詢，以「畫廊特展書腰」承接生活風格品牌聯名，透過 `/api/mcp` 輸出確定性命理計算能力。 |

### 2.4 三階段商業里程碑（Milestones & North-Star KPIs）

| 階段 | 核心目標 | 關鍵產品與營運落地 | 核心驗證指標 |
| :--- | :--- | :--- | :--- |
| **Stage 1｜PMF 與台灣現金流閉環**（0–6 個月） | 驗證付費意願與自然分享係數 | 上線雲端帳號同步、Web 金流訂閱（Pro / Master）與單次深度命書買斷；建立台灣公司主體與電子發票 | MAU 自然成長率、免費→Pro 轉換率（目標 ≥ 3%–5%）、年繳佔比（目標 ≥ 45%）、分享卡回流佔比 |
| **Stage 2｜雙系統 App 與文創／導師閉環**（6–18 個月） | 拉升留存與 ARPU，打開高客單營收 | 上架 iOS / Android App（節氣推播與今日吉時 Widget、RevenueCat 三端匯流）；推出首批聯名五行水晶與精裝命書；啟動 20–50 位認證導師媒合 | D30 留存率、LTV / CAC ≥ 3x、Master 顧問活躍數、實體與導師 GMV 佔總營收比重突破 25% |
| **Stage 3｜跨語系出海與 B2B 基礎設施化**（18–36 個月） | 放大市場規模，躍升亞洲文化科技品牌 | 拓展日本、星馬與北美市場（英／日雙語本地化）；開放 `/api/mcp` 企業級 API 商業授權 | 海外營收佔比 ≥ 40%、多語系 ARR、B2B API 合作客戶數與 NRR ≥ 110% |

### 2.5 「宋代名窯・同窯異色」子品牌架構（Same-Kiln, Distinct-Glaze Brand Family）
全產品線統一以 **英文全大寫 `GENSHU` 為母品牌**，採左右並排鎖定結構，共用「**宋代名窯純平面釉面 × 溫潤古宣（`#e3dcd0`）／松煙墨硯（`#11100e`）× 圓相樞點**」視覺骨架，並依單品領域配對專屬宋瓷姊妹釉色，在家族高度一致的前提下建立鮮明的識別記憶點：

| 產品線 | 官方並排鎖定名稱 | 專屬宋窯主釉色 | 樞點／中點輔色 | App Icon 幾何語言 | 目標市場與定位 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **旗艦完整版** | `GENSHU · 玄樞` | **汝窯提純 F6** `#3a6d66` | 印泥朱砂 `#dc6046` | 宣白微刃雕塑圓相 × 18° 負空間太極（純平面無外框） | 全球華語 × 國際雙語｜你的天賦出廠手冊 · 東西十脈映照 |
| **塔羅單品 App** | `GENSHU · TAROT` | **官窯深花青靛** `#284664` | 古茶金 `#c9a66b` | 宣白修長塔羅牌框 × 上弦月／圓相／四芒星 | 歐美英語系 ＋ 繁中雙語｜*Deterministic Archetype Tarot & Daily Mirror* |
| **八字單品 App** | `GENSHU · BAZI` | **鈞窯海棠暗朱** `#8f3b35` | 古茶金 `#c9a66b` | 宣白圓相 × 四柱節氣刻度 | 台港新馬 ＋ 日韓 ＋ 英語｜真太陽時子平四柱 · 四十五年節奏圖譜 |
| **紫微單品 App** | `GENSHU · ZIWEI` | **紫檀星靛** `#463b57` | 定窯月銀 `#d2d7e0` | 宣白圓相 × 北斗星陣軸線 | 台港新馬 ＋ 東南亞｜十二宮四化飛星 · 流年流月行動羅盤 |

- **家族視覺一致準則**：四款產品一致採用純平面霧面宋瓷質感、統一圓角方磚比例、相同 `Cinzel` 大寫字距（`0.22em`）與宣紙／松煙雙極畫布，不採用 3D 斜角、漸層光暈或高飽和霓虹色。

---

## 3. VI 視覺識別（Visual Identity）

### 3.1 品牌標誌系統（CIS v7.5 三大官方基底 LOGO × 英主中輔語系紀律）

#### 3.1.1 原創幾何與字標鎖定原則（Locked Geometry & Typography）
- **核心圖騰 `BrandEmblem`**：完整保留原創「宋代汝窯圓相（`GENSHU_ENSO_PATH`）× `18°` 負空間太極（`GENSHU_TAIJI_PATH`）× 單點印泥朱砂樞眼（`#DC6046`）」純平面幾何（`40×40` 基準視窗），零立體浮雕、零漸層、零投影。
  - **外環圓相（Ensō）**：不閉合禪宗筆勢，開口固定朝右上方「間（Ma）」位，象徵圓融、留白與生生不息。
  - **內核太極與樞點**：陰陽雙儀嵌套於圓相中央，上方以單點印泥朱砂樞眼（`cx=21.55, cy=15.24, r=2.22`）定錨，呼應「去繁存真謂之樞」。
- **原始字標與提案 01 垂直細線（`BrandLockup`）**：鎖定 `Cinzel` 大寫主標 `GENSHU`（字距 `0.22em`）與 `Noto Serif TC` 宋版明朝副標 `玄樞`，並於橫式鎖定（`layout="horizontal"`）採 **提案 01 垂直細線（`GENSHU | 玄樞`）**，另提供置中雙層鎖定（`layout="stacked"`）供典藏封面、青瓷橫幅與實體包裝使用。

#### 3.1.2 語系主從與東西文化語境紀律（CIS v7.5 · `BRAND_SCRIPT_HIERARCHY_SPECS`）
**GENSHU** 視覺識別全面奉行「**英文為主（English-Primary）、中文為輔（Chinese-Secondary）**」的排版權重，並依命理體系的文化源流嚴格區分雙語與純英文兩種字標鎖定模式（`BrandLockup` 之 `scriptMode` 屬性）：

| 字標模式 | 元件屬性 `scriptMode` | 官方呈現形式 | 視覺權重原則 | 適用場域與載體 |
| :--- | :---: | :---: | :--- | :--- |
| **英主中輔雙語鎖定** | `"bilingual"`（預設） | `GENSHU \| 玄樞` | 全大寫 `Cinzel` 英文 `GENSHU` 居視覺主位（較大字級與寬字距），`Noto Serif TC` 中文「玄樞」降階為文化輔助副標 | 旗艦主站頁首、東西十脈合參總覽、東方五脈（八字、紫微、易經、奇門、六爻）與華語品牌專刊 |
| **西方脈絡純英文鎖定** | `"latin-only"` | `GENSHU` | **移除中文「玄樞」與垂直分隔線**，僅保留純英文 `GENSHU` 碑銘字標（搭配或獨立於圓相太極），確保西方語境純粹 | **塔羅（Tarot，含正反牌面、牌盒、占卜桌布）**、西洋占星、卡巴拉、人類圖、北歐盧恩專屬視覺與歐美／國際語系單品 |

- **塔羅與西方牌面純粹性鐵律**：塔羅牌與西方星象載體屬於西方神祕學脈絡，所有塔羅牌面（正面牌名與背面對稱字標）、牌盒燙金與西方單品視覺**一律只使用純英文 `GENSHU`**，禁止置入中文「玄樞」以免破壞東西文化邊界。

#### 3.1.3 三大官方基底 LOGO 完整規範（CIS v7.5 · `TRI_GROUND_VI_SPECS`）
為涵蓋全數位介面、列印文書、精裝出版與實體文創，**GENSHU · 玄樞**確立以下三款官方正式基底（單一程式真相來源：`src/lib/palette.ts` 之 `TRI_GROUND_VI_SPECS`），每款均配備「獨立單標（Mark）× 橫式主標（Lockup）× 置中雙層標（Stacked）」三件套，共計 **9 件官方核心 SVG**（`public/brand/`）：

| 基底版本 | 底色 HEX / 印刷色票 | 圖騰與字標色值 | 樞點／細線 | WCAG 對比度 | 元件 `variant` | 官方 3 件組 SVG 檔案 | 核心應用載體 |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **01 · 青瓷底**<br>*Flagship Celadon* | `#3A6D66`<br>Pantone 5473 C<br>CMYK `76, 30, 50, 18` | 宣白 `#F8F5EE`（圓相／中英字標） | 茶金線 `#D8C29D`<br>朱砂眼 `#DC6046` | `5.64:1`（AA+） | `"celadon-ground"` | `genshu-mark-celadon.svg`<br>`genshu-lockup-celadon.svg`<br>`genshu-lockup-stacked-celadon.svg` | 旗艦頁首／首頁收尾橫幅、App Icon、PWA 安裝提示與教學視窗、社群頭像、品牌禮盒提袋 |
| **02 · 白底**<br>*Archival White* | `#FFFFFF`（純白）<br>`#F7F2E8`（宣箋米白）<br>CMYK `0, 0, 0, 0` | 無外框天青 `#3C6E67`（圓相）<br>松煙墨 `#211E1B`（中英字標） | 天青細線 `#3C6E67`<br>朱砂眼 `#DC6046` | 標誌 `5.86:1`<br>字標 `15.4:1`（AAA） | `"white"` | `genshu-mark-white.svg`<br>`genshu-lockup-white.svg`<br>`genshu-lockup-stacked-white.svg` | A4 顧問命書列印（`ProWorkbenchBar`）、法務頁列印信頭（`LegalPageShell`）、350g 棉紙名片與信封、新聞稿與白底簡報 |
| **03 · 黑底**<br>*Obsidian Gold* | `#141311`<br>Pantone Black 6 C<br>CMYK `60, 55, 55, 88` | 暖香檳鎏金 `#DFC79A`（圓相／英文）<br>柔金 `#C8B08A`（中文副標與星軌）<br>青瓷絲帶 `#6F9E95`（實體點綴） | 朱砂線與眼 `#DC6046` | `8.92:1`（AAA） | `"obsidian"` | `genshu-mark-gold.svg`<br>`genshu-lockup-gold.svg`<br>`genshu-lockup-stacked-gold.svg` | 夜間陰盤介面、Master 顧問尊榮卷宗（`.surface-obsidian-gold`）、精裝燙金典藏命書、9:16 陰盤專刊與聯名暗調主視覺 |

- **全站標誌元件變體總覽（`BrandEmblem` / `BrandLockup`）**：全站統一使用三大官方基底（`celadon-ground` / `white` / `obsidian`）與標準頁首方磚 `seal`（陽版汝窯天青 `#3A6D66` × 陰版松煙黑金 `#141311`），另保留次級素箋線刻 `outline` 與茶金典藏 `gold`。為避免跨頁視覺過於繁雜，主站不啟用分頁多釉變色；各學派專屬釉色將於未來拆分獨立垂直 App（見 §2.5）時再行啟用。


- **黑底鎏金 × 星盤天文儀典藏視覺語法（CIS v7.5 · `.surface-obsidian-astrolabe`）**：黑底典藏數位介面（如西洋本命星盤展台 `NatalAstrolabeWheelSvg`、VIP 數位通行證與年度命書封盒）以深霧松煙黑曜 `#141311` 為底，疊加暖香檳鎏金 `#DFC79A` 雙細框、柔金 `#C8B08A` 黃道十二宮與星座微連線星圖、邊緣微光金暈（禁止霓虹發光）與單一印泥朱砂樞眼 `#DC6046`；實體盒裝可搭配汝窯青瓷絲帶 `#6F9E95` 作為跨基底家族呼應。

#### 3.1.4 安全淨空、最小縮放降級門檻與七大視覺禁忌
- **安全淨空區（Clear Space）**：以標誌方磚高度 `1X` 為基準，四周保留至少 `0.5X`（極窄頁首最低 `0.25X`）純淨留白，禁止任何文字、線條或裁切邊界侵入。
- **最小尺寸與降級門檻（Minimum Scale）**：
  - **獨立單標（Mark）**：數位環境不小於 `24×24px`（`16px` Favicon 採專屬簡化路徑）；實體印刷不小於 `12mm`（燙金工藝建議 `>= 15mm` 以防太極眼糊版）。
  - **橫式主標（Lockup）**：數位環境寬度不小於 `160px`（寬度不足時自動降級為獨立單標）；實體印刷寬度不小於 `32mm`。
  - **置中雙層標（Stacked）**：數位環境寬度不小於 `120px`；實體印刷寬度不小於 `24mm`。
- **七大標誌使用禁忌（Logo Misuse Rules）**：
  1. 嚴禁疊加立體陰影、霓虹外發光、3D 斜角、玻璃反光或高對比金屬漸層。
  2. 嚴禁拉扯長寬比、修改筆畫粗細，或旋轉圓相開口方向（開口永遠朝右上方）。
  3. 嚴禁於深色黑底直接使用未反白的深墨字標，或於白底混用青瓷底專屬淺茶金細線導致對比不足。
  4. 嚴禁以單字「玄」方塊或通用系統圖示充當正式品牌識別（OG 圖、PWA 安裝提示、引導專刊與社群卡一律使用官方圓相太極 SVG／Path2D）。
  5. 嚴禁在雜亂高對比實景照片上無半透明宣紙或黑曜底襯直接疊印無框白底標誌。
  6. 嚴禁在對外視覺、簡報或印刷品中將舊開發代號 `MingLi Studio` 或 `天機玄樞` 與官方標誌並置。
  7. 嚴禁在塔羅牌面（正反面與牌盒）或西洋占星、卡巴拉、盧恩等西方命理專屬視覺中混入中文「玄樞」，此類載體一律採用純英文 `GENSHU`（`scriptMode="latin-only"`）。

### 3.2 陰陽雙極四層紙墨色系（Single Source of Truth：`globals.css` × `palette.ts`）
全站奉行 **Flat Wabi-Sabi（純平面零投影）** 空間語法（`--shadow-card: none`），完全以四階古宣／松煙明度差與 `1px` 絲質細線構築平靜的視覺秩序：

| 語意層級 | CSS 變數 | 陽・汝窯素宣（日間預設） | 陰・松煙墨硯（`.theme-ink`） | 應用規範 |
| :--- | :--- | :---: | :---: | :--- |
| **Tier 0 畫布底層** | `--bg-page` | `#e3dcd0`（溫潤古宣） | `#11100e`（深潤松煙墨） | 全頁畫布、PWA `background_color`、行動端 `themeColor` |
| **Tier 1 主字卡** | `--bg-card` | `#f7f2e8`（暖素宣箋） | `#1b1916`（暖玉墨硯） | 獨立模組主卡片（`.surface-card`） |
| **Tier 2 次級分區** | `--bg-card-elevated` | `#ece5d8`（淺麻書函） | `#25221d`（溫岩淺硯） | 內嵌控制列、資訊分區、次級卡片（`.surface-elevated`） |
| **Tier 3 閱讀紙井** | `--bg-reading-well` | `#f0eadf`（專注閱讀紙井） | `#201d19`（夜讀墨井） | 長文論斷、古籍白話解讀、巢狀卡片自動降階（消除白疊白） |
| **墨色字階（主／次／註）** | `--text-main` / `-secondary` / `-muted` | `#211e1b` / `#3c362f` / `#595249` | `#f0ebe2` / `#d6cfc3` / `#aba397` | 避免純黑 `#000` 或刺眼純白 `#fff` 大面積排版 |
| **唯一品牌主軸** | `--accent-brand` / `--btn-primary-bg` | `#3c6e67`（天青軟玉） | `#87bcb2` / `#386961` | 標誌、主行動鈕（`.btn-imperial`）、選中態與導覽指標主色 |
| **典藏輔色（茶金）** | `--accent-gold` | `#82602d`（溫潤茶金） | `#d1b582`（月華茶金） | 眉標（`.editorial-eyebrow`）、Master 徽章、宋版雙線界欄 |
| **深色獨立展台** | `.gallery-stage-dark` | `#141311`（松煙黑曜展台） | `#141311`（墨硯黑曜展台） | 3D 卡巴拉生命之樹、合成符印與星盤視覺舞台，配細茶金框線 |

- **標誌實心釉色 vs. 介面互動色之光學分工**：實心標誌方磚與 App Icon（`genshu-mark-yang.svg`、`BrandEmblem`）採 **汝窯提純 F6 `#3a6d66`（陰 `#161817`）**，在大面積純色塊下更沉穩耐看；介面文字、按鈕與細框（`--accent-brand`）採 **天青軟玉 `#3c6e67`（陰 `#87bcb2`）**，確保細字與小圖示在宣紙底上達到最高清晰度。
- **青瓷主導 × 淡朱點睛的色彩職責**：全站導覽、主行動鈕與常態控制項（如行動端西元年流年膠囊）統一使用青瓷與素宣色系；**淡朱（`--accent-cinnabar`）**僅保留予「標誌樞點」與「高警戒避雷直斷提醒」，不濫用於一般切換按鈕。
- **色票使用紀律**：全站介面一律呼叫語意 CSS 變數或 `WUXING_SONG_GLAZE`，不硬編碼高飽和 Tailwind 彩虹色盤（由自動化測試 #35 守護）。
- **WCAG 2.2 AA+ 對比標準**：陽／陰主文對比度達 `14.8:1`，次要說明文字維持 `5.6:1–7.0:1`；陽版茶金（`#82602d` 5.05:1）、暖赭（`#8a5b1b` 5.21:1）、淡朱（`#b04038` 5.14:1）與陰版主行動鈕（`#386961` 5.72:1）皆通過 **WCAG 2.2 AA（≥ 5.0:1）** 校準。

### 3.3 五方正色・宋瓷五行色典（`WUXING_SONG_GLAZE`）
取法《黃帝內經》五方五色正統與宋畫礦物設色，兼顧冷暖色相區辨與長時間閱讀的柔和度：

| 五行 | 宋瓷釉名 | 英文雅名 | CSS 變數 / 類別 | 陽（日間） | 陰（夜間） | 材質與生活色系延伸 |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **木**（東方青） | 若竹松綠 | *Bamboo Moss Green* | `--wuxing-wood` / `.wuxing-wood` | `#3b7a4f` | `#7bc490` | 若竹綠、苔松綠、青碧與原木亞麻 |
| **火**（南方赤） | 鈞窯淡朱 | *Jun-Kiln Coral Cinnabar* | `--wuxing-fire` / `.wuxing-fire` | `#b04038` | `#e8847a` | 淡朱砂、珊瑚陶紅、暖紅與海棠紫 |
| **土**（中央黃） | 哥窯暖赭 | *Ge-Kiln Golden Ochre* | `--wuxing-earth` / `.wuxing-earth` | `#8a5b1b` | `#dfb26b` | 暖赭黃、琥珀棕、米杏卡其與原陶 |
| **金**（西方白） | 定窯月銀 | *Ding-Kiln Moonlit Silver* | `--wuxing-metal` / `.wuxing-metal` | `#626773` | `#d2d7e0` | 象牙白、月華銀、冷鉑灰與羊脂白玉 |
| **水**（北方玄） | 官窯花青 | *Guan-Kiln Mineral Indigo* | `--wuxing-water` / `.wuxing-water` | `#2e618d` | `#76b3e2` | 花青藍、煙雨縹藍、京都藍染與松煙墨 |

- **五行三階釉色層次**：每個五行均同步定義「主釉色（`--wuxing-*`）」、「深窯色（`--wuxing-*-deep`）」與「細釉框（`--wuxing-*-border`）」，並內建生剋循環、四季與方位元數據。

#### 3.3.1 宋窯延伸輔助色典（`GENSHU_AUXILIARY_PALETTE`）
於五行正色之外配置四組低飽和宋瓷礦物輔助色，全數通過 **WCAG 2.2 AA+（陽 ≥ 5.1:1／陰 ≥ 8.0:1）**，用以區隔不同學派氛圍而不干擾五行數據語意：

| 宋窯輔助色名 | 英文雅名 | CSS 變數 / 類別 | 陽（日間） | 陰（夜間） | 適用場域 |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **紫檀星靛** | *Starlight Plum-Indigo* | `--accent-plum` / `.pill-plum` | `#5d446e` | `#c3a6db` | 紫微星象、卡巴拉生命之樹、直覺與內在覺察 |
| **官窯星夜靛** | *Guan-Kiln Nocturnal Indigo* | `--accent-starlight` / `.pill-starlight` | `#284664` | `#8bb4db` | `GENSHU · TAROT` 專屬釉色、西洋星盤與深夜抽牌 |
| **建窯赤陶** | *Jian-Kiln Terracotta Clay* | `--accent-terracotta` / `.pill-terracotta` | `#9e4f34` | `#e49c82` | 雙人情感合盤、人類圖暖調互動與日常行動提醒 |
| **龍泉深青** | *Longquan Deep Celadon* | `--accent-celadon-deep` / `.pill-celadon-deep` | `#2f635c` | `#79b7ad` | 活盤貝氏校準、五行調候平衡與長線節律主軸 |

### 3.4 東西平衡與古碑字體系統（East × West × Epigraphic Typography）
平衡東方宋版明朝與西方古典碑銘的視覺份量，並透過自託管古碑字型守護文化符號的純正性：

| 字體角色 | 指定字型 | CSS 變數 / 類別 | 規範用途與排版細節 |
| :--- | :--- | :--- | :--- |
| **西文碑銘展示體** | `Cinzel` | `--font-display-latin` / `.editorial-eyebrow` | `GENSHU` 品牌名、眉標、章節編號、羅馬數字、鎖屏英文落款 |
| **西文典藏襯線體** | `Cormorant Garamond` | `--font-latin-serif` | 與宋體混排於主標題、西洋星盤／塔羅／卡巴拉引文 |
| **中文典藏明朝** | `Noto Serif TC` | `--font-serif` / `.folio-title` | 中文主標、古籍原典引文（`blockquote` 直立不斜體）、宋版書眉與金句 |
| **介面清晰無襯線** | `Inter` + `Noto Sans TC` | `--font-sans` / `--font-sans-tc` | 正文閱讀（行高 `1.75–1.88`）、表單控制項、數據表格（統一 `tabular-nums`） |
| **古北歐碑文字型** | `Erilaz`（自託管 SIL OFL 1.1） | `.font-runic`（限 `U+16A0–16FF`） | 24 古弗薩克盧恩符文專區，零影響非盧恩頁面渲染效能 |

### 3.5 版面語法、材質肌理與視覺藝術指導（Layout, Craft & Art Direction）
- **三層標頭減法結構（Subtraction 3-Tier Rail）**：
  - **Row 1（`.tier-action-row`）**：可點擊／可展開的互動控制項，具清晰細框 affordance。
  - **Row 2（`.tier-tag-row`）**：純靜態語意標籤（`.tier-tag-static`），不與按鈕外觀混淆。
  - **Row 3（`.tier-meta-row`）**：極簡等寬卷目落款，置於分隔線下，安靜承托主標題。
- **60 / 30 / 10 宋版書簽克制原則**：全站標籤統一採 `6px` 宋版書簽輪廓；其中 **60%+ 預設採中性素箋（`.tag-neutral`）**，僅核心定調使用天青主籤（`.pill-brand`）或宋瓷五行釉色，避免畫面流於過度彩色的資訊雜訊。
- **核心容器語彙**：統一使用 `SongFolioHero` 捲首頁首、`.antique-frame` 宋版雙線界欄、`.reading-well` 防眩光閱讀紙井、`.seal-stamp` 淡朱砂細線雅印。
- **宣紙肌理與水墨融紙**：全頁疊加手作宣紙微噪點（陽 `multiply 0.032`／陰 `soft-light 0.038`）；5 組日夜水墨底圖一律採原生 `multiply`／`screen` 融紙，不使用破壞色溫的 `hue-rotate`。
- **有機手刻向量工藝（Organic SVG Craft）**：古符文、符印與神聖幾何透過權威字體輪廓萃取或確定性變寬輪廓演算法（`perfect-freehand` / `organicSvgStroke.ts`）呈現真實鑿刻與書法起收筆；所有 SVG 濾鏡顯式宣告 `filterUnits="userSpaceOnUse"` 並搭配 React `useId()` 隔離 ID。
- **數據視覺化克制原則**：運勢 K 線、六維雷達與活盤曲線僅使用天青主色、茶金與五方正色礦物色階，避免刺眼紅綠股票配色製造焦慮，以「順流區間／蓄勢整理／節點提醒」傳達時間節奏。
- **插畫與攝影藝術指導（Art Direction）**：
  - **書房靈獸插畫**：維持清透宋窯水彩筆觸、溫潤古宣留白與無外框去背工藝，與頁面宣紙自然融合。
  - **品牌形象攝影（行銷／實體文創）**：採自然側光、低飽和暖灰與原木／亞麻／未施釉陶土／宣紙材質背景，強調器物光影與留白呼吸感，避開深紫星空、神祕水晶球或浮誇金色粒子特效。

---

## 4. EI 編輯與語調識別（Editorial & Voice Identity）

### 4.1 品牌語氣光譜（Voice & Tone Spectrum）
**清醒的同行者 × 古典白話翻譯者 × 實用決策參照**（Candid Peer × Practical Clarity）：
- **用途優先於美學自述**：面向使用者的品牌介紹與產品文案，永遠先講「能幫你解決什麼真實問題（轉職、合盤、流年節奏、自我校準）」與「東方五脈 × 西方五脈各自回答什麼」，不以「為什麼這裡這麼安靜」或過度渲染介面美學作為對外賣點。
- **介面文案減法與零雜訊紀律（v12.112+）**：消費端介面不曝光無關的內部數據與系統規格（例如靈獸小劇場 36 齣／閒聊 45 則數量、心情剩餘配額分數、確定性引擎、貝氏校準、Confounder、MOAT／技術護城河等內部術語），讓閱讀與對話保持乾淨直覺。
- **清醒而不冷漠**：客觀呈現結構與趨勢，同時理解讀者在現實生活裡的壓力與掙扎。
- **直白而不宿命**：好處講得有根據，缺點與地雷講得夠明白，並永遠給出具體可執行的避雷做法。
- **博學而不賣弄**：背後站著 108 座古典原典，端到讀者眼前的始終是流暢易讀的當代白話。
- **克制而不空洞**：拒絕空泛雞湯與浮誇行銷詞，每句話都帶著可驗證的星象、干支或生活場景錨點。

#### 4.1.1 雙層語氣邊界（Dual-Register Voice Architecture）
為避免「高冷策展」與「書房靈獸幽默陪伴」產生品牌人格分裂，全站語氣明確劃分為兩大場域，各司其職、互不越界：
- **展廳層（Gallery Register）**：涵蓋十脈排盤、古籍白話解讀、八字／紫微避雷直斷、對外簡報與顧問 PDF 命書。一律維持清醒、克制、結構清晰且有分寸的策展學者語氣，不賣萌、不堆砌口語感嘆詞。
- **書房陪伴層（Study Companion Register）**：限定於 APP 首頁陪伴閣、三靈獸閒聊話匣、三靈小劇場與定心儀式打卡。允許以物種擬聲詞與溫潤冷幽默拉近距離，扮演「在書房陪你泡茶休息的案頭小伴」，讓理性工具多一份日常人情味。

### 4.2 三大編輯核心準則（Automated Editorial Standards）
1. **零 Emoji 編輯準則（Zero-Emoji Editorial Policy · Test #62）**：全站原始碼與介面文案**不使用任何彩色繪文字（Pictorial Emoji）**。所有視覺引導改以宋版文字書簽、極簡單色幾何線框圖示或傳統典藏符號取代，守護美術館典籍般的恆久純淨度。
2. **零宿命恐嚇 × 不諱言直斷準則（Anti-Fatalism & Honest Risk Policy · Test #23）**：杜絕「必然破產、注定離婚、剋夫剋妻、血光死劫」等宿命恐嚇；同時堅守「**不報喜不報憂**」立場，針對原局忌神、刑沖破害、化忌、六煞星與落陷結構**絕不含糊帶過**，須以直白具體的語言點出「容易踩的坑」與「具體避雷法」，將選擇權交回使用者手中。
3. **零開發與內部 VI 規範外洩準則（Consumer-Facing Purity · Test #25 & #69）**：消費端前台（`/`、`/home`、`/brand` 與各彈窗）不暴露原始內部 CIS 版本號、Pantone 色號、安全淨空／印刷公差、色票表或官方 SVG 下載套件（此類規範僅留存於內部 `BRAND_CIS.md`）；同時消費者介面與典籍彈窗不暴露內部版本號（如 `v8.3`、`v12`）、開源套件或儲存庫名稱、程式碼檔名、底層技術名詞（如 `CSPRNG`、`WebGL`、`IndexedDB`、`PWA`、`Seed`）以及無意義的 Unicode 編碼（如 `U+16CB`）。

### 4.3 語氣對照表（Tone of Voice: Do / Don't）

| 場景 | 避免寫法（Don't） | 品牌標準寫法（Do） |
| :--- | :--- | :--- |
| 風險與負面結構 | 「命帶傷官見官，今年必有官非口舌破財！」或含糊帶過「今年人際需多加留意」 | 「容易踩的坑：對不合理的規定耐性偏低，一急就容易當面戳破別人的台階。具體避雷法：重大合約與離職決定一律隔夜冷靜，關鍵溝通先走書面確認。」 |
| 載入狀態 | 「AI 正在瘋狂運算您的命運密碼中！」 | 「正在依真太陽時校準四柱節氣與星曆座標…」 |
| 空狀態 | 「尚無資料（IndexedDB is empty）」 | 「目前尚無收藏紀錄，完成一次排盤或起卦後將自動歸檔於此。」 |
| 限流／錯誤 | 「Error 429: Rate limit exceeded in apiGuard」 | 「目前推演請求較為集中，請靜候片刻後再試。」 |
| 符號介紹 | 「Sowilo (U+16CB) 採 CSPRNG 隨機抽取」 | 「Sowilo（索威羅）象徵太陽引導之力，採雙重獨立洗牌儀式抽取。」 |
| 付費升級 | 「限時最後機會！不解鎖將錯過今年發財大運！」 | 「開啟 Pro 完整全卷，檢視未來三年節奏藍圖、六維東西交叉對照與無限親友檔案。」 |

---

## 5. BI 行為與動效識別（Behavior & Motion Identity）

### 5.1 氣韻動效規範（Motion Identity）
- **物理韻律**：取法宣紙徐徐展開、墨韻輕滲與羅盤緩停的沉靜節奏——標準採用柔緩減速曲線 `cubic-bezier(0.22, 1, 0.36, 1)`，轉場時長 `220ms–360ms`。
- **動效克制原則**：不使用卡通彈簧回彈（bouncy spring）、霓虹閃爍、旋轉賭盤或製造焦慮感的倒數計時器。
- **無障礙降級**：全面尊重 `prefers-reduced-motion: reduce`，自動關閉位移與呼吸動畫，改為平靜淡入。

### 5.2 產品互動誠信原則（Trust-by-Design Behaviors）
1. **陰陽雙極平滑過渡**：使用者可隨時在「陽・汝窯素宣」與「陰・松煙墨硯」之間切換，紙墨色階、水墨底圖與五行釉色同步柔和轉換，不刺眼、不閃白。
2. **未知時辰的誠實降級**：當使用者不確定出生時辰時，系統不虛構假造時柱與上升星座，而是主動降級為三柱／日盤推演，並清楚標示可信度邊界。
3. **漸進式信任階梯（Progressive Trust Ladder × 本機優先隱私）**：為調和「零門檻隱私保護」與「跨裝置訂閱／顧問服務」，產品採三階漸進信任設計——第一階免註冊即享完整基礎排盤，生辰與日誌 100% 預設留存個人裝置；第二階僅在使用者主動需要跨裝置同步時，才啟用選用式 Google 登入並備份至個人 Google Drive 專屬隱藏空間（`appDataFolder`）；第三階於訂閱 Pro／Master 或預約認證導師時，才建立對應權益與加密交付紀錄。全站不進行第三方廣告追蹤，並提供獨立 `/privacy`、`/terms`、`/support` 頁面與兩段確認一鍵清空本機資料工具（詳見 `docs/APP_STORE_COMPLIANCE.md`）。
4. **低打擾升級節奏**：付費鎖封（`PaywallGate`）以宋版封條捲軸從容呈現，清楚列出解鎖價值，不以蓋版倒數彈窗中斷閱讀。

### 5.3 書房三靈獸陪伴與定心儀式體驗規範（Companion & Ritual UX）
- **角色一致性原則**：三靈獸（玄小狐、樞小鶴、窯小猊）在單一儀式流程（六爻占卦、塔羅洗切揭牌、四步開卷、書房定心）內**維持單一物種連貫性**，僅依互動情境切換同一隻靈獸的 9 種表情姿勢圖。
- **陪伴語氣與零 Emoji 純度**：靈獸對話融合專屬物種語助詞（如嚶嗚、嘎咕、汪嗚）與冷幽默反差萌，透過 **45 則閒聊話匣**、**Lv.1 即解鎖的 36 齣分類三靈小劇場**與**零裁切內嵌式時辰語錄卡**營造溫暖平視的書房夥伴感。
- **宋窯器物圖檔與溫潤清音**：定心木魚、硃砂方印、茶點小碟與鎏金籤筒皆採純平面宋窯配色向量 SVG（`public/mascot/emblems/`）；Web Audio 頌缽與木魚清音提供一鍵靜音切換，並支援 `prefers-reduced-motion`（完整規格見 `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`）。

---

## 6. 跨媒介、社群與實體延展規範（Cross-Media, Social & Print）

### 6.1 社群分享卡與三基底印卡規範（Threads / IG Viral Cards · CIS v7.5）
- **標準畫幅**：`4:5`（`1080×1350` 社群貼文高解析印卡，用於 `shareCardRenderer.ts`、`PersonalDossierPanel.tsx`、`DailyAlmanacDeepCard.tsx`）與 `9:16`（`1080×1920` 限時動態與儀式引導專刊，用於 `onboardingMonographRenderer.ts`）。
- **三基底即時切換**：全站三大 1080×1350 印卡引擎原生提供「**青瓷底（`#3A6D66`）× 白底宣紙（`#F7F2E8`/`#FFFFFF`）× 黑底鎏金（`#141311`）**」三種官方基底一鍵切換，並以真實 `Path2D(GENSHU_ENSO_PATH)` × `Path2D(GENSHU_TAIJI_PATH)` 繪製官方圓相太極。
- **黃金構圖公式**：頂部 `GENSHU | 玄樞` 提案 01 垂直細線書眉 ＋ 中央 1 句高共鳴白話金句或東西反差結論（限 28 字內）＋ 底部淡朱砂小印章與精簡網址 `genshu.app` 落款，保留充足留白，讓分享卡本身成為使用者的個人品味簽名。

### 6.2 品牌聯名與策展合作規範（Gallery Exhibition Belly-Band）
所有聯名合作版位一律遵循「**畫廊特展書腰**」設計語言，確保商業合作與宋代侘寂美學渾然一體：
- **版位節制**：僅置於「頁面章節分隔處」或「造物工坊結果頁底部」，不採用蓋版彈窗、閃爍橫幅或干擾排盤表單的浮動廣告。
- **視覺融合**：採用 `surface-elevated`＋`1px` 細線框（`border-subtle`），統一標註 `CURATED PARTNER · 策展合作` 或 `IP COLLABORATION · 聯名企劃` 細體眉標；合作方主視覺置於右側固定 `8px` 圓角畫框內，左側文案沿用品牌字體與墨色階。

### 6.3 導師媒合、顧問命書與實體文創延展
- **認證導師專頁（Mentor Directory）**：導師肖像採宣紙細框裁切，以中性書簽標註專長流派（`子平八字`、`紫微北派`、`西洋占星`）、語言與透明收費區間，建立學術策展與專業顧問信任感。
- **顧問級命書與法務文件 A4 列印規格**：法務與實體文書列印（`@media print` / `LegalPageShell.tsx`）統一啟用 CIS v7.5 **白底無框天青信頭（`<BrandLockup variant="white" />` / `genshu-lockup-white.svg`）**，扉頁採宋版雙細線框（外框 `1.5pt`、內框 `0.75pt`），兼具「暖素宣箋 `#f7f2e8` 螢幕閱覽版」與「純白省墨列印版」；Master 方案支援自訂顧問工作室署名，另可選配 `genshu-lockup-yang.svg` 數位典藏扉頁。
- **五行生活器物與三基底實體工藝（Craft-to-Commerce）**：
  - **青瓷禮盒／提袋**：採霧面青瓷特種紙（Pantone 5473 C / `#3A6D66`）燙宣白（`#F8F5EE`）與單點朱砂印（`#DC6046`），配 `genshu-lockup-stacked-celadon.svg`。
  - **350g 美術棉紙名片與信封**：採溫潤米白／純白棉紙，無外框印製天青圓相（`#3C6E67`）與松煙墨字標（`#211E1B`），配 `genshu-lockup-white.svg`。
  - **精裝典藏命書／限量聯名盒**：採原漿霧面黑曜精裝書殼（`#141311`）燙霧面拉絲香檳金（`#DFC79A`）圓相與字標，側邊配 `12mm` 汝窯青瓷絲帶（`#6F9E95`），單點朱砂點睛，配 `genshu-lockup-stacked-gold.svg`，背面印製專屬 QR Code 導回對應模組與活盤追蹤。

### 6.4 雙系統 App 圖示規範（iOS / Android · 同窯異色系統）
- **iOS App Icon（1024×1024 PNG，無透明通道）**：滿版對應宋窯純色釉面底（旗艦 `GENSHU · 玄樞` 用汝窯提純 F6 `#3a6d66`；`GENSHU · TAROT` 用官窯深花青靛 `#284664`；`GENSHU · BAZI` 用鈞窯海棠暗朱 `#8f3b35`；`GENSHU · ZIWEI` 用紫檀星靛 `#463b57`），宣白幾何主視覺居中佔比 `65%–70%`，保留四角 Squircle 安全邊距。
- **Android Adaptive Icon**：前景層（`108×108dp`，安全圓 `66dp` 內置宣白核心幾何＋單點樞眼）與純色宋窯背景層分離輸出。
- **通知列單色小圖示**：僅保留純白圓相外環與內核輪廓（`24×24dp`），不帶外框方磚。

### 6.5 VI 印刷製程標準、工藝公差與印前限制（Print Production & Pre-Press · CIS v7.5）
凡實體名片、信箋、精裝命書、品牌禮盒與塔羅牌組發包印製，一律依循本節規範與 `src/lib/palette.ts` 之 `VI_PRINT_PRODUCTION_SPECS` 執行，確保數位視覺與實體紙墨工藝一致。

#### 6.5.1 色彩管理與專色／燙金對照（Color Management & Spot Specs）
| 基底與工藝項目 | 指定專色 / 箔號 | CMYK 演色備案 | 紙材與油墨強制要求 |
| :--- | :--- | :--- | :--- |
| **青瓷底（Flagship Celadon）** | Pantone `5473 C` / `5473 U` | `C74 M34 Y50 K18` | **優先專色平印**（避免四色網點偏灰）；宣白圖文須採高覆蓋白墨二次套印或霧白燙印 |
| **白底宣紙（Archival White）** | 底紙 Pantone `7527 U`；天青紋 `5473 U` | 底 `C3 M4 Y10 K0`；紋 `C72 M30 Y48 K16` | `350–420gsm` 無塗佈棉紙／古宣紙；松煙墨字採 `K88`（或 `C20 M18 Y22 K86`），禁滿版四色黑防背印 |
| **黑底鎏金（Obsidian Gold）** | **原漿黑卡** ＋ 霧面拉絲香檳金箔（`#DFC79A`，如 Kurz Luxor 385 級距） | 若須四色印黑：`C40 M35 Y35 K95`（TAC ≤ `260%`） | **優先採用透心染色原漿黑卡**（避免裁切露白邊與折線爆墨）；星盤細線與副標對應柔金 `#C8B08A` |
| **單一朱砂樞點（Cinnabar Pivot）** | Pantone `7579 C` / `179 C` | `C0 M72 Y78 K6` | 採專色絲印或復古印泥封蠟；與金箔交界處須獨立挖空（Knockout）並預留 `0.15mm` 補漏白（Trapping） |
| **青瓷跨基底點綴（Celadon Ribbon）** | Pantone `5483 C`（`#6F9E95`） | `C56 M18 Y38 K4` | 專用於黑底精裝盒抽屜拉帶（寬 `12mm` 霧面平織羅紋絲帶），銜接旗艦汝窯青瓷識別 |

#### 6.5.2 出血、最小線寬、字級與工藝公差（Pre-Press & Finishing Tolerances）
- **出血與安全邊距（Bleed & Safe Margin）**：
  - 所有印刷完稿四周固定預留 **`3mm` 出血（Bleed）**。
  - 文字、細線雙框與標誌距裁切完成線至少保留 **`4mm` 安全距**（塔羅牌面雙細框至少 `3.5–4mm`），以吸收 ±`0.5mm` 裁切公差，避免外框左右不等寬。
- **最小線寬限制（Minimum Stroke Weight）**：
  - 平版專色／四色印刷：正線 ≥ **`0.25pt`（`0.09mm`）**；深底反白細線 ≥ **`0.4pt`（`0.14mm`）**。
  - **熱燙金（Hot Foil Stamping）**：線寬 ≥ **`0.35pt`（`0.12mm`）**，相鄰兩條金線淨距 ≥ **`0.35mm`**；天文儀刻度與星座微連線不得低於 `0.3pt`，以防糊版或斷金。
  - **無墨打凹／凸版（Blind Deboss / Letterpress）**：線寬 ≥ **`0.5pt`**，壓紋深度控制在紙厚 `25%–35%`（建議 `350gsm+` 棉紙）。
- **最小印刷標誌尺寸與字級**：
  - 獨立圓相單標（Mark）：平印 ≥ `12mm`；**燙金／打凹 ≥ `15mm`**（避免中央太極眼與朱砂樞點糊版）。
  - 橫式雙語主標（`GENSHU | 玄樞`）：平印寬度 ≥ `32mm`；**燙金寬度 ≥ `38mm`**。
  - 置中雙層標（Stacked）：平印寬度 ≥ `24mm`；**燙金寬度 ≥ `28mm`**。
  - 正文與落款字級：`Noto Serif TC` 明朝體於深底反白或燙金不小於 **`7.5pt`**；`Cinzel` 全大寫英文不小於 **`6pt`**（字距 ≥ `180–220`）。
- **印前完稿交付規格（Pre-Press Delivery）**：
  - 一律交付 **PDF/X-1a 或 PDF/X-4**（CMYK + 專色通道，嚴禁殘留 RGB），全文字轉外框（Create Outlines）。
  - 點陣底圖（水墨肌理）解析度須達 **`300–350 DPI`**（單色線稿 `1200 DPI`）。
  - 後加工圖層各自獨立命名專色通道：**`FOIL_GOLD`**（燙金）、**`SPOT_CINNABAR`**（朱砂專色）、**`DEBOSS`**（打凹）、**`DIELINE`**（刀模），並正確設定疊印（Overprint）。

#### 6.5.3 塔羅牌組與典藏實體專屬規範（Tarot Deck & Collector Packaging）
- **塔羅牌卡實體標準（`GENSHU` 黑底鎏金純英文版）**：
  - **尺寸與圓角**：標準 `70 × 120mm`（2:3 比例；含出血完稿 `76 × 126mm`），四角圓角半徑 **`R3.5mm`**。
  - **紙芯與表面處理**：指定 **`330–350gsm` 德國黑芯不透光撲克卡紙（Black-Core Cardstock）**，雙面覆 **霧面抗刮防指紋絲絨膜（Matte Anti-Scratch Velvet / Linen Finish）**；側面可選配霧面香檳金刷邊（Matte Champagne Gilded Edges）。
  - **180° 盲抽對稱與正反區辨鐵律**：牌背須嚴格達成 **180° 中心旋轉對稱**（正圓心單一朱砂樞點、純幾何天文刻度、無方向性十二宮符號、上下鏡像純英文 `GENSHU`）以防洩漏正逆位；牌面採極簡金線具象場景與留白構圖，確保攤牌時正反一眼可辨。
  - **西方純英文限制**：塔羅正反牌面、牌盒主視覺與說明書英文版一律採 `scriptMode="latin-only"` 純英文 `GENSHU`，嚴禁出現中文「玄樞」。

#### 6.5.4 六大印刷製程紅線禁忌（Print Production Guardrails）
1. **嚴禁上亮膜（Gloss Lamination）或高反光鏡面亮金箔**：破壞宋瓷侘寂與霧面松煙質感，一律採無塗佈美術紙或霧面絲絨膜＋霧面香檳金箔。
2. **嚴禁白紙滿版印黑替代原漿黑卡**：裁切處易露白邊、精裝包邊折線易龜裂掉墨。
3. **嚴禁在吸墨無塗佈棉紙印製低於 `0.25pt` 的反白線或低於 `7.5pt` 的明朝反白字**：油墨擴張（Dot Gain）將導致細橫筆斷裂或糊版。
4. **嚴禁將朱砂樞點與金箔直接重疊無挖空**：兩色交界必須獨立挖空並保留 `0.15mm` 補漏白，避免套印移位露底或剝落。
5. **嚴禁將數位螢幕漸層光暈（Glow / Opacity）直接置入燙金通道**：熱燙金版僅接受 **100% 純向量色塊**；星盤微光僅能於平版底印層呈現，不可進入 `FOIL_GOLD` 圖層。
6. **嚴禁未經實體打樣即直接量產**：青瓷專色與黑底香檳金在不同紙漿顯色差異顯著，量產前必經實體紙樣（Wet Proof）與燙金打樣（Foil Strike-Off）雙重簽核。

---

## 7. 官方資產目錄、介面可見性準則與自動化治理（Assets & Governance）

### 7.1 官方品牌、字型與視覺資產目錄

| 資產路徑 | 資產類型與用途 | 適用場景 |
| :--- | :--- | :--- |
| `public/favicon.svg` | 瀏覽器向量 Favicon（天青圓相太極） | 瀏覽器分頁、書籤與 PWA |
| `public/brand/genshu-{mark,lockup,lockup-stacked}-celadon.svg` | **CIS v7.5 青瓷底官方三件套**（`#3A6D66` × 宣白 `#F8F5EE`） | 旗艦深青橫幅、App Icon、PWA 安裝卡、品牌禮盒 |
| `public/brand/genshu-{mark,lockup,lockup-stacked}-white.svg` | **CIS v7.5 白底官方三件套**（無框天青 `#3C6E67` × 松煙墨 `#211E1B`） | A4 列印信頭、棉紙名片信封、新聞稿、白底簡報 |
| `public/brand/genshu-{mark,lockup,lockup-stacked}-gold.svg` | **CIS v7.5 黑底鎏金官方三件套**（`#141311` × 暖香檳金 `#DFC79A` × 柔金 `#C8B08A`） | 夜間深墨介面、Master 尊榮卷宗、燙金精裝命書 |
| `public/brand/genshu-mark-yang.svg` / `genshu-mark-yin.svg` | 既有陽／陰雙極獨立標誌（相容引用與自動化守衛） | 跨系統相容引用、夜間秘色輔助 |
| `public/brand/genshu-lockup-yang.svg` / `genshu-lockup-yin.svg` / `genshu-lockup-stacked-yang.svg` | 既有宣紙底橫式／雙層組合標誌（WCAG 2.2 AA 茶金校準） | 官網頁首、合作簡報、數位命書扉頁 |
| `src/app/opengraph-image.tsx` | 首頁 1200×630 靜態 OG 分享卡（提案 01 垂直細線） | LINE / Threads / X / Discord 分享預覽 |
| `src/app/[module]/opengraph-image.tsx` | 22+ 專館動態 1200×630 OG 分享卡（CIS v7.5 旗艦青瓷原色統一識別） | `/bazi`、`/ziwei`、`/runes`、`/living-chart` 等深層分享 |
| `public/brand/sumi-ink-{day,night}.jpg` | 宋代水墨留白通用日夜底圖 | 總論、跨系統驗證與通用典籍頁首 |
| `public/brand/celestial-armillary-{day,night}.jpg` | 宋代渾天儀 × 星曆星圖日夜底圖（`celestial`） | 紫微斗數、西洋星盤、人類圖、運勢 K 線 |
| `public/brand/iching-plum-{day,night}.jpg` | 宋代墨梅 × 易經雲霧卦象日夜底圖（`iching`） | 子平八字、京房六爻、易經梅花專館 |
| `public/brand/tarot-tree-{day,night}.jpg` | 卡巴拉生命之樹 × 月相銅版線刻日夜底圖（`tarot`） | 偉特塔羅、北歐盧恩、合成符文、卡巴拉 |
| `public/brand/fengshui-mountain-{day,night}.jpg` | 宋代青綠雲山 × 羅盤細線日夜底圖（`fengshui`） | 奇門六壬羅盤、專屬擇吉、雙人合盤、五行水晶工坊 |
| `public/brand/wiki-archive-scroll.jpg` | **CIS v7.6 宋版典籍書案圖版**（1200×675，94.5 KB，零文字） | `/wiki` 典籍知識圖譜百科 `PLATE II` 美術館圖版 |
| `public/brand/study-sanctuary-desk.jpg` | **CIS v7.6 書房靜室光影圖版**（1200×675，104.5 KB，零文字） | `/login` 玄樞書房登入靜室 `PLATE III` 門首圖版 |
| `public/brand/support-charter-seal.jpg` | **CIS v7.6 青瓷印泥契書圖版**（1200×675，85.0 KB，零文字） | `/support` 支援與資料刪除中心 `PLATE IV` 書房約定圖版 |
| `public/brand/home-study-horizon.jpg` | **CIS v7.6 宋代遠山晨霧寬幅水墨圖版**（1260×540，39.2 KB，零文字） | `/home` APP 首頁今日覺察書房 Hero 大氣留白底圖 |
| `public/fonts/Erilaz-Regular.woff2` | 自託管古北歐盧恩碑文字型（SIL OFL 1.1） | 24 古弗薩克盧恩符文專區（限定 `U+16A0–16FF`） |
| `public/tarot/` | 78 張 1909 偉特塔羅高解析實圖 ＋ `card-back.png`（CIS v7.5 黑底鎏金立體雕金渾儀 180° 盲抽典藏高解析 PNG 牌背） | 塔羅抽牌、牌面互動分析與 78 牌百科 |
| `public/mascot/` | 書房三靈獸（玄小狐・樞小鶴・窯小猊）57 張零白邊透明 PNG 姿勢圖（9 態含害羞連擊） | APP 首頁陪伴閣、開卷四步、六爻、塔羅與定心儀式 |
| `public/mascot/emblems/` | 18 組宋窯純平面器物 SVG（青瓷木魚、硃砂印、茶點碟、桂花茶酥、松子糖球、青瓷麻糬、鎏金籤筒、掌燈、博山香爐、星軌書卷、清茶盞、成就徽章等） | 定心儀式核心、靈獸餵點心、一言籤與打卡成就彈窗 |

### 7.2 單一真相來源與自動化品質守護（Single Source of Truth）
本指南的所有核心品牌規範皆綁定為程式碼單一真相來源與 CI 自動化驗證（`npm run verify`）：

| 治理維度 | 程式碼單一真相來源 | 自動化驗證守衛 |
| :--- | :--- | :--- |
| 品牌敘事、受眾與四支柱 | `src/lib/brand.ts` | Test #25（品牌定位、零舊稱與開源外洩檢查） |
| 陰陽色票、五行宋瓷與字體 | `src/app/globals.css`、`src/lib/palette.ts`、`src/app/layout.tsx` | Test #35（跨觸點色票同步、零彩虹色盤、Flat Wabi-Sabi） |
| 商業分級、權益契約與雙平台法務合規 | `src/lib/entitlements.ts`、`src/lib/legal.ts`、`src/app/{privacy,terms,support}/page.tsx` | Test #25、#30 & #48（Free / Pro / Master、雙平台獨立法務路由與自動續訂揭露） |
| 官方 SVG 套件與 OG 分享卡 | `public/brand/*`、`src/app/**/opengraph-image.tsx` | Test #48（向量標誌、Favicon、OG 路徑與 CIS v6.2 規範檢查） |
| 編輯純淨度與語調規範 | 全站 `src/**/*.{ts,tsx}` | Test #23（零宿命恐嚇）、Test #62（零 Emoji）、Test #69（零 `U+16xx` 洩漏） |
| 軟體分層與擴充邊界 | `src/lib/{data,utils,engines}` | Test #66（Clean Architecture 零跨層違規） |
| 專館功能選單全展開可見性 | `src/components/StudioAppClient.tsx`、`src/components/panels/**/*.tsx` | Test #70（禁止 `role="tablist"` 專館選單使用 `overflow-x-auto` 隱藏功能） |
| 動態 PWA 清單、GEO 索引與安全標頭 | `src/app/manifest.ts`、`src/app/llms.txt/route.ts`、`next.config.ts` | Test #30 & #70（零靜態撞名、真實圖示路徑與 CSP 安全標頭檢查） |
| 瀏覽器實測與 WCAG 2.2 AA 無障礙 | `scripts/smoke-e2e.mjs`、`src/components/layout/StudioHeader.tsx` | Playwright 65 項矩陣（含 `<main>` 地標、圖片 `alt`、可視按鈕名稱與 0 橫向溢出） |

### 7.3 介面可見性與零冗餘瀏覽空間準則（UI Visibility & Spatial Restraint）
- **專館選單全展開可見**：專館功能選單、分頁列（`role="tablist"`）、模式切換列與篩選工具列統一採**響應式多欄格線（`grid grid-cols-2 sm:grid-cols-3/4/5`）**或**自動換行（`flex flex-wrap`）**，避免使用 `overflow-x-auto` 截斷右側功能入口；僅寬幅數據表格（`<table>`、K 線長圖）與擬真扇形牌桌（塔羅／盧恩實體抽牌）允許橫向捲動。
- **單列融合與精簡西元年流年控制**：行動與平板端須將命造摘要（姓名與完整生辰）、精簡四碼西元年流年切換膠囊（如 `2027 ▾`，以透明原生 `<select>` 疊層免疫 iOS 16px 字體放大與撐寬）、收藏數與換盤鈕整合於同一水平列，統一 `h-8` 高度、細框與青瓷羊皮紙色調，不獨立堆疊多張重複卡片壓縮閱讀視野。

---

## 附錄：CIS v6.3 閱讀底線、版面節奏與零陰影增補規範（`v12.76–v12.77`）

在完全繼承 CIS v6.2 宋代汝窯天青與純平面美學核心下，CIS v6.3 針對跨裝置長文閱讀與觸控精度建立以下強制規範：

1. **中文微字級底線（Typography Floor）**：所有消費端頁面（`/`、`/home`、`/brand`、`/privacy` 及 20 座專館面板）嚴禁使用 `9px–10.5px` 微字級，次要標籤與註記一律維持 `>= 11.5px`（`text-[11.5px]` / `text-xs`）；僅高密度十二宮格盤面（如 `ZiWeiPalaceCells.tsx`）允許 `11px` 緊湊底線以防水平溢位。
2. **編輯排版工具類（`src/app/globals.css`）**：長文敘事與問答區塊一律套用 `.editorial-prose`（`max-width: 62ch; line-height: 1.88; letter-spacing: 0.015em`）；數值指標與分數列一律套用 `.tabular-metrics`（`font-variant-numeric: tabular-nums`）；密集標籤列優先改以 `.meta-dot-strip`（點隔文字取代膠囊堆疊）減噪。
3. **粗指標觸控保護（40px Touch Ergonomics）**：透過 `@media (pointer: coarse)` 保護行動裝置按鈕與可點選控制項達 `40px` 以上安全點擊熱區，避免誤觸。
4. **零陰影純淨度與首屏 LCP**：全站元件禁止殘留 `shadow-sm` / `shadow-md` / `shadow-lg`；非首屏圖片維持 `loading="lazy" decoding="async"`，首屏 Hero 主視覺（如 `/` 渾天儀日夜雙圖）改採 `loading="eager" fetchPriority="high"` 以優化 LCP。

### 增補：宋瓷四窯旗艦矩陣、統一導覽與社群合規語彙（`v12.102–v12.107`）
- **四窯單品識別**：全站首頁與單品矩陣擴編為宋瓷四窯旗艦（`GENSHU · LIVING` 汝窯天青、`GENSHU · TAROT` 官窯深花青靛、`GENSHU · BAZI` 鈞窯海棠暗朱、`GENSHU · ZIWEI` 紫檀星靛），共用統一頂部導覽 `SiteMasthead.tsx`。
- **防複讀白話語彙層**：新增 `siteWideLexiconDB.ts`（第 108 座原典詞庫），以 FNV-1a 決定性輪替消弭制式文案重複，並將內部碰撞定級全面轉譯為「微幅波動／變動提醒／轉折高峰」與一鍵白話解說。
- **對外合規語彙對齊**：所有廣告素材、商店描述與社群卡片同步遵循 `docs/APP_STORE_COMPLIANCE.md` Section 4「自我覺察語彙白名單」，嚴禁宿命恐嚇、醫療療效與投資承諾字眼。
### 增補：CIS v7.6 宋版典藏誌美學系統、全站字卡與編輯圖版規範（`v12.258–v12.262`）
承襲 CIS v6.2 編輯語調、CIS v6.3 零陰影與中文 `>= 11.5px` 閱讀底線、CIS v7.5 三大官方基底 LOGO，CIS v7.6 將 `/brand` 品牌誌淬鍊出的「宋版典藏誌（Song-Edition Archival Monograph）」視覺語彙抽離為全站共用元件（`src/components/common/EditorialPrimitives.tsx`），統一延伸至 20 座命理專館與消費端路由：

1. **五大宋版典藏誌共用語彙**：
   - **四角書版對位線（`SongCornerMarks`）**：以 `1px` 茶金細線 L 型裁切角標構築書版秩序，完全取代投影陰影（Zero `shadow-*`）。
   - **禮儀雙環徽章（Ceremonial Double-Ring Crest）**：於 `BrandEmblem` 外圍加設 `1px` 茶金呼吸細環，用於品牌扉頁、20 座專館 `SongFolioHero` 頁首、`/login` 書房門首與 `/onboarding` 字卡落款。
   - **朱砂單字落款印（`SongVermilionChop`）**：採 `20px–24px` 圓角方印搭配淡朱砂底韻，依場域賦予專屬印文：`樞`（品牌與書房總樞）、`典`（`/wiki` 典籍百科）、`約`（`/support` 隱私與資料刪除約定）、`印 / 箴 / 和`（`/onboarding` 命格字卡三部曲）。
   - **美術館圖版框（`SongExhibitionPlate`）**：以 16:9／24:8 寬幅比例承載宋瓷靜物編輯插畫，內嵌四角對位線與底部 `PLATE I–IV` 雙欄圖說列（等寬羅馬編號 × 宋版明朝中文副標）。
   - **頂部閱讀進度細線（Scroll Progress Hairline）**：於 `/brand` 長篇品牌誌頂部配置 `2px` 天青→茶金→朱砂漸層進度細線，低干擾標示閱讀深度。
2. **全站路由與字卡套用矩陣**：
   - **`/`（產品介紹主頁）**：清零殘留 `shadow-sm` 與 13 處 `11px` 微字級，補齊情境導引「問」與功能一覽「器」朱砂印、三步驟與宋瓷四窯旗艦四角對位線及雙環徽章。
   - **`/onboarding`、`StudioHeader`、`StudioAppClient` 與 `/privacy`**：統一提升 25 處 `text-[11px]` 至 `>= 11.5px` 閱讀底線，並於啟盤頁與隱私權首卡導入朱砂印與四角對位線。
   - **`/home`（APP 首頁）**：導入 `home-study-horizon.jpg` 宋代遠山晨霧寬幅水墨底圖、`SongCornerMarks` 四角對位線、三章朱砂落款印（`樞 / 運 / 藏 / 卷`）、四大專館禮儀雙環徽章，並全面清零投影陰影與 `11px` 微字級。
   - **`/brand`**：品牌誌母艦（`PLATE I`、書房序言、4×2 七階哲學畫廊、不對稱承諾契約帳本、4 大受眾情境與 16 題 FAQ）。
   - **20 座命理專館（`SongFolioHero` / `EmptyGalleryState`）**：全面升級四角書版對位線、禮儀雙環徽章、`11.5px` 眉標底線與可選朱砂單字印。
   - **`/wiki`**：導入 `PLATE II · 典籍書案`（`wiki-archive-scroll.jpg`）與「典」字朱砂印，全頁統一 `>= 11.5px` 字級底線。
   - **`/login`**：導入 `PLATE III · 書房靜室`（`study-sanctuary-desk.jpg`）、禮儀雙環徽章、「樞」字朱砂印與頁尾書眉收束線。
   - **`/support`、`/privacy`、`/terms`**：`LegalPageShell` 升級四角對位線與禮儀雙環徽章；`/support` 導入 `PLATE IV · 書房約定`（`support-charter-seal.jpg`）與「約」字朱砂印。
   - **`/onboarding` 命格字卡（`OnboardingArtCards.tsx`）**：三張分享字卡統一加入四角對位線、專屬朱砂落款印（`印`／`箴`／`和`）與雙環徽章頁尾。
3. **AI 輔助編輯插畫製程紀律（Editorial Artwork Guardrails）**：
   - 嚴禁於圖面內生成任何中英文字、書法印文、標誌或浮水印（文字與印記一律由前端 DOM 與向量元件疊加，確保跨語系與高解析銳利度）。
   - 色票嚴格鎖定汝窯天青（`#2F5D56`）、暖宣紙（`#F4F1EA`）、茶金（`#A8844C`）、松煙墨與淡朱砂，保留充足侘寂負空間。
   - 單張輸出統一壓縮為 `1200×675` 漸進式 JPEG 且檔案體積 `<= 120 KB`，前端非首屏一律加上 `loading="lazy" decoding="async"`。

### 增補：VI 資產系統與檔案架構（`v12.277`）

品牌識別資產由單一產生器 `scripts/generate-brand-assets.mjs`（外框字形來源 `scripts/brand-glyphs.mjs`，Cinzel／Noto Serif TC／Noto Sans TC 皆為 SIL OFL 1.1）統一產出：11 形制（圖標標準／小尺寸／印章／線稿、純英文橫／直、純中文橫／直、中英組合橫／直／英主中輔）× 6 色版（celadon／white／obsidian／transparent／mono-black／mono-white）共 66 件 Logo SVG，字標全面轉外框路徑，不依賴檢視端字體。來源母檔置於 `brand/logo|digital|social|print/`，網站輸出鏡像於 `public/brand/vi/`，舊檔 `public/brand/genshu-*.svg` 與 `public/favicon.svg` 保留相容並同步改為外框版。數位套件含 favicon、iOS 1024、Android adaptive 三層、PWA maskable、社群頭像／封面、OG／Twitter 靜態標準版；印刷套件含 CMYK 色票、燙金單色、朱砂印章、A4 信頭、名片正反、命書封面與圓形貼紙。PNG 為產生檔（`npm run brand:png`，輸出 `brand/png/` 不入庫）；資產完整性以 `npm run brand:check` 守衛。完整索引、安全邊距、最小尺寸與使用禁忌見 `brand/README.md` 與 `docs/BRAND_ASSET_INDEX.md`。

### 增補：VI 延伸應用系統（`v12.278`）

在 v12.277 Logo 核心之上擴充延伸 VI，全部由同一產生器產出並以 `brand:check` 守衛（394 件資產含網站鏡像）：

- **品牌圖紋系統（`brand/pattern/`，31 件）**：圓相星軌、太極格、星軌、宋版格紋、青瓷冰裂紋五種 240 單位無縫平鋪 pattern × 青瓷／宣白／黑金三基底，附 4×4 重複預覽 sheet；青瓷釉面／黑底金箔／宣紙三張 1920×1080 紋理底圖（細微同色階漸層僅限紋理底圖，標誌本身維持純平面零漸層零陰影）；圓相／星軌分隔線、章節裝飾、宋版四角框共 8 件透明裝飾元件（墨／淺雙色調）。
- **子品牌 VI（`brand/subbrand/`，42 件）**：`GENSHU · TAROT`（官窯深花青靛 `#284664`，依西方脈絡鐵律維持純英文 latin-only，圖標為塔羅牌框 × 四芒星）、`GENSHU · BAZI`（鈞窯海棠暗朱 `#8F3B35`，英主中輔「八字」，圖標為四柱節氣刻度）、`GENSHU · ZIWEI`（紫檀星靛 `#463B57`，英主中輔「紫微」，圖標為北斗星陣軸線）；各含橫式 lockup 五色版（主釉底／白底／黑底／mono 黑／mono 白）、直式 lockup 三色版、圖標五色版與 1024 App Icon，字標全面轉外框。
- **社群延伸（`brand/social/` 新增 14 件）**：IG 貼文版型 1080×1350 四款（青瓷引言／白底編輯／黑底鎏金／日課）、限動版型 1080×1920 三基底（預留上下安全區）、頭像框雙色、YouTube 橫幅 2560×1440（置中安全區）、Threads 橫幅 1600×900、分享印卡 v2 三基底（圖紋帶 × 宋版角框 × 朱砂印）。
- **產品應用（`brand/application/`，17 件 SVG + 電子郵件簽名 HTML）**：App 啟動畫面（iPhone 1290×2796 青瓷／黑底、Android 1080×2400、平板 2048×2732）、PWA 安裝卡與橫幅、電子郵件簽名雙基底、簡報封面／內頁／章節頁 16:9、A4 命書內頁、A4 橫式證書、包裝提袋／禮盒盒面／封口貼／吊牌。
- **高畫質輸出**：`brand:png` 擴充至 90 件 PNG——lockup @2x/@3x（3040／4560 寬）、圖標 2048、OG／封面／頭像／分享卡／貼文／限動 @2x、pattern 960、紋理 3840×2160、子品牌 lockup @2x 與 App Icon 1024；印刷母檔 300 dpi（A4 2480×3508、證書 3508×2480、名片、60mm 貼紙、吊牌）並寫入 PNG density metadata。PNG 仍不入庫，由腳本重建。
- **品牌頁**：`/brand` 識別章節新增 VI 資產展示與下載區，引用 `public/brand/vi/` 母檔（標誌鎖定／圖紋紋理／子品牌／社群版型），不揭露內部色碼與版號。
