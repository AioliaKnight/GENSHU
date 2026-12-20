# GENSHU · 玄樞 — 雙平台 App 上線合規規範書（Apple App Store × Google Play）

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
| **1.4.1 / Google Play Health** | 不得宣稱醫療診斷、醫療級心率／血壓監測或療效；凡涉鏡頭光影節律互動須明載「非醫療器材」聲明 | `FacialBioScanCard.tsx` 內建明確非醫療聲明、以「光影節律參考」取代心率／體檢用語；全站清除「處方／診斷／血壓」醫療化字詞（Test #30 守衛） |
| **1.5 Developer Info** | 須提供有效且可開啟之支援網址與客服管道 | `/support` 頁面提供客服信箱（2 個工作日回覆）、訂閱管理教學與常見問題 |
| **2.1 / 2.2 Completeness** | 正式上架版本不得出現 `Beta`、`搶先體驗`、`商業演示模式` 或失效外部付款按鈕 | 全面移除「Beta / 搶先體驗」標記與未開放付款選項；API 訊息不外洩環境變數或內部術語（Test #30 守衛） |
| **2.3.7 / 4.1 Trademarks** | 中繼資料與介面文案不得暗示未授權之第三方機構或品牌背書（如 `NASA`、`ChatGPT`） | 全站中繼資料、Manifest、OG 卡與 UI 統一改用「VSOP87 高精度天文星曆」與中性說明（Test #30 守衛） |
| **3.1.1 In-App Purchase** | iOS 內數位訂閱須走 Apple StoreKit（經 RevenueCat），嚴禁導流外部刷卡／加密支付，且須提供「回復購買」按鈕 | `PricingModal.tsx` 與 `PaywallGate.tsx` 移除加密支付與外部金流導流按鈕並內建「回復購買」鍵；iOS 原生封裝啟用 StoreKit / RevenueCat |
| **3.1.2 Subscriptions** | 購買前與條款頁須清楚標示實際計費總額與週期、折扣準確度、自動續訂（到期前 24 小時扣款）、取消路徑、回復購買與隱私／條款連結 | `PricingModal.tsx`、`PaywallGate.tsx`、`LandingPageClient.tsx` 定價區與 `/terms#subscriptions` 全數顯眼標示年／月實付總額並對齊 `SUBSCRIPTION_COMPLIANCE_SUMMARY` |
| **4.2 Minimum Functionality** | 不可為單純套殼網頁；具備離線確定性推演、原生觸控體驗與獨立價值 | 98 座離線原典與白話詞庫（3,183.0 KB、48,723 行）、零網路確定性排盤、Capacitor 原生推播／WidgetKit／Haptics 觸覺回饋整合 |
| **4.3 & 免責聲明** | 命理／占卜類 App 須誠實標示娛樂／自我覺察性質，不得宣稱醫療、心理治療或金融保證 | `/terms`、`CommercialInfoModal` 與全站頁尾明載反宿命論與非醫療／非投資免責聲明（Test #23 守衛） |
| **4.8 Login Services（iOS 原生上架提醒）** | 若 iOS 原生二進位版本啟用第三方登入（如 Google Sign-In），須同步提供「Sign in with Apple」作為同等選項 | 網頁／PWA 版已實作選用 Google OAuth 2.0 + PKCE；打包 iOS 原生 App 送審時，若保留 Google 登入須一併啟用 Sign in with Apple（或於純離線模式免登入使用） |
| **5.1.1(i)-(v) Privacy & Deletion** | 明確揭露資料蒐集與用途；提供 App 內與公開網頁之資料／帳號刪除機制 | `/privacy` 完整呈現資料明細表（含選用 Google Drive `appDataFolder` 說明）；工作台 `AccountCloudDialog` 及 `/privacy#data-deletion`、`/support#data-deletion` 內建兩段確認一鍵清除本機資料與永久刪除 Google 雲端備份＋撤銷授權（`DELETE /api/cloud/backup?disconnect=1`）＋ `privacy@genshu.app` 7 工作日刪除 SLA |
| **5.1.2 / ATT** | 零跨 App 廣告追蹤、不存取 IDFA | 不引入任何第三方廣告 SDK 或追蹤像素；App Store Privacy 標示 **Data Not Used to Track You** |

### Apple App Privacy Nutrition Labels 填報基準
- **Data Used to Track You**：**None（無）**
- **Data Linked to You**：**None（無）**（現行免註冊本機優先架構；未來啟用雲端帳號同步時，須同步更新為僅勾選 Contact Info Email / User ID 用於 App Functionality）
- **Data Not Linked to You**：
  - *Purchases*（僅限已訂閱用戶之匿名交易收據驗證，Purpose: App Functionality）
  - *Diagnostics / Usage*（僅限防濫用瞬時速率計數，不建立個人追蹤檔案）

---

## 3. Google Play Console 資料安全表填報基準（Data Safety Form）

| 問卷項目 | 標準填報答案 | 依據與說明 |
| :--- | :--- | :--- |
| **應用程式是否收集或分享任何必要使用者資料類型？** | **是（僅限選用 Google 帳號識別、訂閱憑證與基礎安全限流；生辰備份僅存於使用者自有 Google Drive 隱藏空間，本站伺服器不留存）** | 排盤請求僅於記憶體瞬時計算不落盤；啟用 Google 雲端備份時資料直接寫入使用者個人 Google Drive `appDataFolder` |
| **傳輸中是否加密（Encrypted in transit）？** | **是（HTTPS / TLS + HSTS）** | `next.config.ts` 強制 `Strict-Transport-Security` 與全站 HTTPS |
| **是否提供使用者要求刪除資料的方式？** | **是** | 刪除網址：`https://www.genshu.app/privacy#data-deletion`（本機一鍵清除＋7 工作日內信箱刪除） |
| **是否與第三方分享資料（Data Shared）？** | **否** | 零廣告聯播網、零資料仲介、零數據出售 |
| **目標受眾與內容分級** | **13 歲以上（歐盟 16 歲以上）／非兒童導向 App** | `/privacy` 明載兒童隱私保護條款（COPPA / GDPR-K），不主動蒐集未成年人個資 |
| **權限揭露（Permissions）** | `CAMERA`（選用，僅活盤氣色光學體驗，即時記憶體運算零上傳）、`POST_NOTIFICATIONS`（選用，每日節氣提醒） | 詳見 `/privacy` 第三節與 `PERMISSION_DISCLOSURES` |

---

## 4. 每次發版前合規檢查指令

```bash
npm run verify   # 驗證 Test #23/#25/#30/#48/#70（含 /privacy /terms /support、無外部金流導流、無 Beta 標記、非醫療聲明、無未授權商標與零開源外洩）
npm run build    # 確認 /privacy、/terms、/support、/sitemap.xml、/llms.txt 全數靜態建置通過
npm run test:e2e # 確認 /privacy、/terms、/support 於 Desktop/Mobile × Yang/Yin 皆 HTTP 200、0 橫向溢出、WCAG 2.2 AA 全過
```

---

## 3.5 Apple Guideline 4.2 原生功能核對表（Minimum Functionality Checklist）

為徹底防範 Apple 4.2（拒絕單純 WebView 套殼）審查風險，所有雙端封裝（旗艦與四窯單品）於送審前必須逐項驗證以下原生價值：

1. **零網路全功能離線排盤**：96 座純 TypeScript 引擎與 107 座原典詞庫內嵌於 App 封包內；審核人員開啟飛航模式後，仍可完整執行真太陽時八字、紫微十二宮、西占星盤、78 張塔羅抽牌與活盤實驗室推演。
2. **原生觸覺與儀式互動（Capacitor Haptics）**：塔羅抽牌、易經六爻擲幣、盧恩擲石、活盤 40 題心理量表作答皆綁定細微原生觸覺回饋。
3. **原生本地排程推播與桌面 Widget**：支援 iOS Local Notifications（每日定心儀軌提醒）與 WidgetKit（鎖屏／桌面顯示今日五行氣場與節律提醒）。
4. **原生帳號與內購閉環**：整合 Sign in with Apple（對齊 Google OAuth 並列顯示）與 StoreKit 2 / Google Play Billing 原生訂閱管理與 Restore Purchases 按鈕。
5. **App Review Notes 測試指引**：送審備註中明確列出「離線排盤驗證步驟（開啟飛航模式 → 輸入任意生日 → 產出十脈命盤與原典百科）」並隨附 30 秒實機操作錄影。

---

## 4. 社群廣告與內容投放合規語彙手冊（Meta / TikTok / Google Ads Safe-Copy Playbook）

針對 Meta（Facebook / Instagram / Threads）、TikTok 與 Google Ads 對「玄學／算命／迷信誇大」關鍵字之自動風控與誤判限流，所有付費廣告素材、影片字幕、商品描述與著陸頁文案一律遵循以下「去宿命、去醫療、去投資保證」語彙規範：

### 4.1 紅綠燈語彙替換對照表

| 風險分級 | 觸發語彙範例 | 風控誤判原因 | 推薦安全替換詞（綠燈白名單） |
| :--- | :--- | :--- | :--- |
| **紅燈（嚴禁於廣告素材與標題使用）** | 算命、改運、轉運、招財、偏財必中、破劫、消災、化解血光、百分百準確、逆天改命、治癒焦慮／憂鬱 | 觸發「誤導性承諾、迷信詐騙、金融獲利保證、醫療療效宣稱」自動拒審 | **自我探索、性格分析、個人節律管理、心理狀態校準、東方美學典籍、每日定心儀式、理性決策參考** |
| **黃燈（僅限站內教育與百科語境，避免作為廣告主標）** | 命運、運勢、劫數、煞星、克夫／克妻、流年凶吉、算卦 | 容易拉高廣告帳號敏感度或導致觸及降權 | **階段風向、變動提醒、轉折高峰、關係互動張力、年度環境節奏、古典象徵推演** |
| **綠燈（優先作為廣告 Hook 與品牌定位）** | 宋窯美學、真太陽時天文曆法、40 題心理校準、30 天節律雷達、東西方文化典籍對照、3 分鐘自知檔案 | 明確歸類為「文化教育／生活風格／自我覺察工具」，過審率最高且 CPM 穩定 | 直接作為首圖主標、短影音前 3 秒腳本與商店副標題 |

### 4.2 廣告帳戶與著陸頁防火牆（Account Hygiene）
- **低敏感著陸頁分流**：付費廣告優先導向 `/living-chart`（活盤心理校準體驗）、`/brand`（品牌文化與美學理念）或 `/onboarding`（3 分鐘個人出廠手冊導覽），避免直接以高密度傳統術數術語頁面投廣。
- **程式碼級自動化詞彙稽核**：結合專案內建 `scripts/tests/04-editorial-guards.mjs`（零恐嚇詞彙、零宿命斷語、零浮誇 Emoji），確保產品頁面本身符合廣告平台落地頁審查標準。
- **申訴標準立場聲明**：若偶發演算法誤判，於申訴表單中統一聲明產品屬性為「**結合天文星曆計算、公領域文化典籍資料庫與現代心理量表之自我覺察工具，無任何醫療、金融或超自然療效承諾**」，並附上 `/privacy` 與 `/terms` 免責聲明連結。
