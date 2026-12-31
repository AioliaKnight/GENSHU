# GENSHU · 玄樞 — 雙平台 App 上線合規規範書（Apple App Store × Google Play）

> **狀態（2026-12-29 對齊）**：原生封裝（Capacitor／StoreKit／RevenueCat／WidgetKit／原生推播）**尚未實作**，repo 無 capacitor 設定與相關依賴；下表「實作對照」中涉及原生者一律為**送審前待建清單**，不得宣稱已完成。訂閱揭露在金流未通（藍新商店審核與正式收款尚無證據、先單次不自動續訂）前不啟用。
>
> 本文件為 **GENSHU · 玄樞**（含未來垂直單品 `GENSHU · LIVING`、`GENSHU · TAROT`、`GENSHU · BAZI`、`GENSHU · ZIWEI`）送審 **Apple App Store Connect** 與 **Google Play Console** 之單一合規指南。所有法務條款、資料安全表與訂閱揭露文案均單一來源定義於 [`src/lib/legal.ts`](../src/lib/legal.ts)。

---

## 1. 雙平台必填公開網址總表（Store Listing URLs）

| 商店欄位 | Apple App Store Connect | Google Play Console | 官方永久網址（SSG 靜態頁面） |
| :--- | :--- | :--- | :--- |
| **隱私權政策網址** | Privacy Policy URL | 隱私權政策網址 | `https://www.genshu.app/privacy` |
| **服務條款 / EULA** | Terms of Use (EULA) URL | 服務條款（App 內與定價頁連結） | `https://www.genshu.app/terms` |
| **客服支援網址** | Support URL | 聯絡資訊網站 | `https://www.genshu.app/support` |
| **帳號與資料刪除網址** | Guideline 5.1.1(v) 刪除說明 | 帳號／資料刪除網址（Data Safety） | `https://www.genshu.app/privacy#data-deletion`（或 `/support#data-deletion`） |
| **官方客服信箱** | App Review Contact / Support | 開發者電子郵件 | `support@genshu.app`（隱私窗口：`privacy@genshu.app`） |

> **合規鐵律**：以上三頁（`/privacy`、`/terms`、`/support`）必須維持**免登入、非彈窗、獨立可存取之 HTTP 200 靜態頁面**，且首頁頁尾、工作台頁尾、關於我們彈窗與定價彈窗皆須提供一鍵直達連結（由 `scripts/tests/03-api-and-routes.mjs` Test #30 與 `scripts/smoke-e2e.mjs` 自動驗證）。

---

## 2. Apple App Store 送審檢查清單

| 規範條文 | 核心要求 | GENSHU 實作對照 |
| :--- | :--- | :--- |
| **1.4.1 / Google Play Health** | 不得宣稱醫療診斷、醫療級心率／血壓監測或療效 | 全站清除「處方／診斷／血壓」醫療化字詞，並以自我覺察／能量狀態用語取代醫療宣稱（Test #30 守衛） |
| **1.5 Developer Info** | 須提供有效且可開啟之支援網址與客服管道 | `/support` 頁面提供客服信箱（2 個工作日回覆）、訂閱管理教學與常見問題 |
| **2.1 / 2.2 Completeness** | 正式上架版本不得出現 `Beta`、`搶先體驗`、`商業演示模式` 或失效外部付款按鈕 | 全面移除「Beta / 搶先體驗」標記與未開放付款選項；API 訊息不外洩環境變數或內部術語（Test #30 守衛） |
| **2.3.7 / 4.1 Trademarks** | 中繼資料與介面文案不得暗示未授權之第三方機構或品牌背書（如 `NASA`、`ChatGPT`） | 全站中繼資料、Manifest、OG 卡與 UI 統一改用「VSOP87 高精度天文星曆」與中性說明（Test #30 守衛） |
| **3.1.1 In-App Purchase** | iOS 內數位訂閱須走 Apple StoreKit（經 RevenueCat），嚴禁導流外部刷卡／加密支付，且須提供「回復購買」按鈕 | `PricingModal.tsx` 與 `PaywallGate.tsx` 移除加密支付與外部金流導流按鈕並內建「回復購買」鍵；iOS 原生封裝時須啟用 StoreKit / RevenueCat（規劃，未實作） |
| **3.1.2 Subscriptions** | 購買前與條款頁須清楚標示實際計費總額與週期、折扣準確度、自動續訂（到期前 24 小時扣款）、取消路徑、回復購買與隱私／條款連結 | `PricingModal.tsx`、`PaywallGate.tsx`、`LandingPageClient.tsx` 定價區與 `/terms#subscriptions` 全數顯眼標示年／月實付總額並對齊 `SUBSCRIPTION_COMPLIANCE_SUMMARY` |
| **4.2 Minimum Functionality** | 不可為單純套殼網頁；具備離線確定性推演、原生觸控體驗與獨立價值 | 逾百座離線原典與白話詞庫（即時座數與容量見 L0 `PROJECT_STATE.generated.md`）、零網路確定性排盤、Capacitor 原生推播／Haptics 為規劃待建（未實作） |
| **4.3 & 免責聲明** | 命理／占卜類 App 須誠實標示娛樂／自我覺察性質，不得宣稱醫療、心理治療或金融保證 | `/terms`、`CommercialInfoModal` 與全站頁尾明載反宿命論與非醫療／非投資免責聲明（Test #23 守衛） |
| **4.8 Login Services（iOS 原生上架提醒）** | 若 iOS 原生二進位版本啟用第三方登入（如 Google Sign-In），須同步提供「Sign in with Apple」作為同等選項 | `/login`、`AccountCloudDialog` 與 `SettingsDrawer` 已接入 **Supabase Auth**（Google / Email Magic Link；Sign in with Apple 前端呼叫端已備，Apple 後台 `.p8` 憑證待設定、未驗證可登入，保留舊版 Google OAuth 相容） |
| **5.1.1(i)-(v) Privacy & Deletion** | 明確揭露資料蒐集與用途；提供 App 內與公開網頁之資料／帳號刪除機制 | `/privacy` 完整呈現資料明細表；`/login`、`AccountCloudDialog`、`SettingsDrawer` 及 `/privacy#data-deletion` 均內建兩段確認清除本機資料與永久刪除雲端帳號（`DELETE /api/account/delete` 級聯清除 `user_profiles` / `user_vault_snapshots` / `user_entitlements`），另相容舊版 Google 雲端備份刪除與 `privacy@genshu.app` 7 工作日刪除 SLA |
| **5.1.2 / ATT** | 零跨 App 廣告追蹤、不存取 IDFA | 不引入任何第三方廣告 SDK 或追蹤像素；App Store Privacy 標示 **Data Not Used to Track You** |

### Apple App Privacy Nutrition Labels 填報基準
- **Data Used to Track You**：**None（無）**
- **Data Linked to You**：**Contact Info Email / User ID**（Supabase Auth 與雲端金庫 `user_vault_snapshots`／`user_entitlements` 已上線，Purpose: App Functionality；送審時依實際啟用狀態填報）
- **Data Not Linked to You**：
  - *Purchases*（僅限已訂閱用戶之匿名交易收據驗證，Purpose: App Functionality）
  - *Diagnostics / Usage*（僅限防濫用瞬時速率計數，不建立個人追蹤檔案）

---

## 3. Google Play Console 資料安全表填報基準（Data Safety Form）

| 問卷項目 | 標準填報答案 | 依據與說明 |
| :--- | :--- | :--- |
| **應用程式是否收集或分享任何必要使用者資料類型？** | **是（僅限選用 Google 帳號識別、訂閱憑證與基礎安全限流；登入後生辰備份存 Supabase 雲端金庫（`user_vault_snapshots`），舊版 Google Drive 備份為相容路徑）** | 排盤請求僅於記憶體瞬時計算不落盤；登入同步寫入 Supabase（RLS 保護）；舊版 Google Drive `appDataFolder` 備份為相容路徑 |
| **傳輸中是否加密（Encrypted in transit）？** | **是（HTTPS / TLS + HSTS）** | `next.config.ts` 強制 `Strict-Transport-Security` 與全站 HTTPS |
| **是否提供使用者要求刪除資料的方式？** | **是** | 刪除網址：`https://www.genshu.app/privacy#data-deletion`（本機一鍵清除＋7 工作日內信箱刪除） |
| **是否與第三方分享資料（Data Shared）？** | **否** | 零廣告聯播網、零資料仲介、零數據出售 |
| **目標受眾與內容分級** | **13 歲以上（歐盟 16 歲以上）／非兒童導向 App** | `/privacy` 明載兒童隱私保護條款（COPPA / GDPR-K），不主動蒐集未成年人個資 |
| **權限揭露（Permissions）** | `POST_NOTIFICATIONS`（選用，每日節氣提醒） | 詳見 `/privacy` 第三節與 `PERMISSION_DISCLOSURES` |

---

## 4. 每次發版前合規檢查指令

```bash
npm run verify   # 驗證 Test #23/#25/#30/#48/#70（含 /privacy /terms /support、無外部金流導流、無 Beta 標記、非醫療聲明、無未授權商標與零開源外洩）
npm run build    # 確認 /privacy、/terms、/support、/sitemap.xml、/llms.txt 全數靜態建置通過
npm run test:e2e # 確認 /privacy、/terms、/support 於 Desktop·Yang／Mobile·Yang／Desktop·Yin 抽樣皆 HTTP 200、0 橫向溢出、WCAG 2.2 AA 全過
```

---

## 5. Apple Guideline 4.2 原生功能核對表（Minimum Functionality Checklist）

為徹底防範 Apple 4.2（拒絕單純 WebView 套殼）審查風險，所有雙端封裝（旗艦與四窯單品）於送審前必須逐項驗證以下原生價值：

1. **零網路全功能離線排盤**：純 TypeScript 引擎與原典詞庫座數以 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 為準，並內嵌於 App 封包內；審核人員開啟飛航模式後，仍可完整執行真太陽時八字、紫微十二宮、西占星盤、78 張塔羅抽牌與活盤實驗室推演。
2. **原生觸覺與儀式互動（Capacitor Haptics）**：塔羅抽牌、易經六爻擲幣、盧恩擲石、活盤 52 題心理量表作答皆綁定細微原生觸覺回饋。
3. **原生本地排程推播與桌面 Widget**：支援 iOS Local Notifications（每日定心儀軌提醒）與 WidgetKit（鎖屏／桌面顯示今日五行氣場與節律提醒）。
4. **原生帳號與內購閉環**：整合 Sign in with Apple（對齊 Google OAuth 並列顯示）與 StoreKit 2 / Google Play Billing 原生訂閱管理與 Restore Purchases 按鈕。
5. **App Review Notes 測試指引**：送審備註中明確列出「離線排盤驗證步驟（開啟飛航模式 → 輸入任意生日 → 產出十脈命盤與原典百科）」並隨附 30 秒實機操作錄影。

---

## 6. 社群廣告與內容投放合規語彙手冊（Meta / TikTok / Google Ads Safe-Copy Playbook）

針對 Meta（Facebook / Instagram / Threads）、TikTok 與 Google Ads 對「玄學／算命／迷信誇大」關鍵字之自動風控與誤判限流，所有付費廣告素材、影片字幕、商品描述與著陸頁文案一律遵循以下「去宿命、去醫療、去投資保證」語彙規範：

### 6.1 紅綠燈語彙替換對照表

| 風險分級 | 觸發語彙範例 | 風控誤判原因 | 推薦安全替換詞（綠燈白名單） |
| :--- | :--- | :--- | :--- |
| **紅燈（嚴禁於廣告素材與標題使用）** | 算命、改運、轉運、招財、偏財必中、破劫、消災、化解血光、百分百準確、逆天改命、治癒焦慮／憂鬱 | 觸發「誤導性承諾、迷信詐騙、金融獲利保證、醫療療效宣稱」自動拒審 | **自我探索、性格分析、個人節律管理、心理狀態校準、東方美學典籍、每日定心儀式、理性決策參考** |
| **黃燈（僅限站內教育與百科語境，避免作為廣告主標）** | 命運、運勢、劫數、煞星、克夫／克妻、流年凶吉、算卦 | 容易拉高廣告帳號敏感度或導致觸及降權 | **階段風向、變動提醒、轉折高峰、關係互動張力、年度環境節奏、古典象徵推演** |
| **綠燈（優先作為廣告 Hook 與品牌定位）** | 宋窯美學、真太陽時天文曆法、52 題心理校準、30 天節律雷達、東西方文化典籍對照、3 分鐘自知檔案 | 明確歸類為「文化教育／生活風格／自我覺察工具」，過審率最高且 CPM 穩定 | 直接作為首圖主標、短影音前 3 秒腳本與商店副標題 |

### 4.2 廣告帳戶與著陸頁防火牆（Account Hygiene）
- **低敏感著陸頁分流**：付費廣告優先導向 `/living-chart`（活盤心理校準體驗）、`/brand`（品牌文化與美學理念）或 `/onboarding`（3 分鐘個人出廠手冊導覽），避免直接以高密度傳統術數術語頁面投廣。
- **程式碼級自動化詞彙稽核**：結合專案內建 `scripts/tests/04-editorial-guards.mjs`（零恐嚇詞彙、零宿命斷語、零浮誇 Emoji），確保產品頁面本身符合廣告平台落地頁審查標準。
- **申訴標準立場聲明**：若偶發演算法誤判，於申訴表單中統一聲明產品屬性為「**結合天文星曆計算、公領域文化典籍資料庫與現代心理量表之自我覺察工具，無任何醫療、金融或超自然療效承諾**」，並附上 `/privacy` 與 `/terms` 免責聲明連結。

---

## 5. `GENSHU | TAROT`（`app.genshu.tarot`）獨立雙平台上架合規核對表

針對垂直獨立版塔羅 APP（`/tarot-app` 及其 Capacitor iOS / Android 原生封裝），已於程式碼層完成以下雙系統送審防護：

### 5.1 程式碼級雙平台合規防護（已內建）
1. **Apple Guideline 4.8（登入服務規範）自動防護與 Supabase Auth**：
   - 網頁版已透過 **Supabase Auth**（`src/lib/supabase/authActions.ts`）於 `SettingsDrawer.tsx` 並列支援 Google、Sign in with Apple 與 Email Magic Link 登入；偵測 `platform.isNative === true`（Capacitor 原生環境）時自動隱藏純網頁 OAuth 導轉鈕並切換為**「100% 本機優先免登入模式＋JSON 離線備份」**（待啟用原生 Sign in with Apple 插件與後台 Apple `.p8` 憑證後一鍵開放）。
2. **Apple Guideline 1.5 / 4.3 / 5.1.1(v) & Google Play 資料刪除**：
   - `SettingsDrawer.tsx` 內建「隱私政策（`/privacy`）」「服務條款（`/terms`）」「客服支援（`/support`）」一鍵直達連結、明確非醫療／非投資自我覺察免責聲明，以及**兩段確認「清除本機塔羅資料」工具**（同步清除 `localStorage` 與 Capacitor `Preferences` 內所有 `genshu_tarot_*` 鍵）；若用戶已登入 Supabase 帳號，亦可透過 `DELETE /api/account/delete` 永久級聯刪除雲端帳號與所有 RLS 資料列。
   - `src/lib/legal.ts` 與三個法務頁面已明確將 `GENSHU | TAROT（玄樞塔羅獨立版）` 列為適用產品，確保審核員核對 App 名稱 100% 一致。
3. **零宿命／零醫療／零外部金流語彙**：
   - 全塔羅模組全面採用「能量狀態／自我覺察／文化學習」語彙，避免恐嚇威脅或絕對宿命論斷言（傳統吉凶詞彙若出現亦須以客觀反思語境呈現），無任何外部刷卡或加密貨幣導流。

### 5.2 商店後台填報基準（V1.0 純離線免費版）
| 欄位 | Apple App Store Connect | Google Play Console |
| :--- | :--- | :--- |
| **App 名稱 / Bundle ID** | `GENSHU \| TAROT`（`app.genshu.tarot`） | `GENSHU \| TAROT`（`app.genshu.tarot`） |
| **主要分類** | Lifestyle（生活風格）或 Reference（參考工具） | Lifestyle（生活風格） |
| **年齡分級** | `4+`（無暴力、無成人、無賭博、無外部 UGC） | `Everyone / 普遍級`（IARC 問卷全無敏感項目） |
| **隱私標籤 / 資料安全** | **Data Not Collected**（若 V1.0 全免登入、全本機、零分析 SDK） | **不收集或分享使用者資料**；資料刪除網址填 `https://www.genshu.app/privacy#data-deletion` |
| **權限清單** | 預設零敏感權限（僅未來啟用每日抽牌本地提醒時申請 `UserNotifications`） | 僅可選 `POST_NOTIFICATIONS`（Android 13+ 本地提醒），零相機／定位／聯絡人權限 |

### 5.3 Apple App Review Notes 送審範本（可直接貼上）
> **App Overview**: GENSHU | TAROT is a 100% offline-capable cultural reference, self-reflection journal, and Rider-Waite-Smith (1909 public-domain artwork) learning studio. It is strictly for personal mindfulness, symbolic study, and cultural education — it makes no medical, psychological therapy, legal, or financial claims.
>
> **Offline Verification Steps (Guideline 4.2)**:
> 1. Enable Airplane Mode on the test device.
> 2. Open the app: tap **Today (今日)** to draw the daily card with 3D flip & haptics, and toggle the offline ambient soundscape.
> 3. Tap **Divination (占卜)** to perform any 1-to-6 card spread completely offline and save to **Journal (日誌)**.
> 4. Tap **Atlas (牌典)** to browse all 78 cards offline with structured Yes/No polarity, timing & personal notes, and **Academy (學院)** to practice 3D SRS flashcards, Visual 9 Reversed Methods, and the 132-question interactive quiz.
> 5. Tap **Settings (設定)** to verify Privacy Policy, Terms of Service, Support links, and the 2-step **Clear Local Tarot Data** tool. No account login is required.
