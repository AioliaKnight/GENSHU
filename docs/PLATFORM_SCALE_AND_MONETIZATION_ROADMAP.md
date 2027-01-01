# GENSHU · 玄樞｜全平台架構演進、帳號登入、金流訂閱與台灣營運規劃書

> **金流實作狀態（2027-01-01 對齊）**：藍新 NewebPay EPG 快速付款 checkout、AES/SHA256 webhook 與 return handler 已實作進 main（`src/lib/newebpay.ts`、`/api/webhooks/newebpay`、`/api/webhooks/newebpay/return`）；個人會員與商店「GENSHU　玄樞」已建立、收款帳戶已設定，身份影像驗證已於 2026-12-31 14:34 成功；商店審核待補件，唯一審核說明為「網站上客服聯絡資訊非藍新商店客服聯絡資訊」，須先把客服聯絡資訊對齊網站頁尾、再至會員中心送出補件。正式收款尚無證據通過，不可宣稱已可收款；履約冪等與退款規則上線前須再驗。先只賣單次深度報告、免費排盤保留、不做自動續訂。**Paddle／Polar 不推**：兩者對命理／占卜類別有限制或禁止（2026-12-27 研究結論），不可包裝規避；Stripe 不支援台灣商家直接開戶。海外收款待有合規主體再議，下文 Paddle 字樣一律以本段為準。

> **證據標籤**：`實測`／`假設`／`規劃` 分列；Phase 內容未標實測者皆為規劃，不代表已上線。
> **文件狀態**：規劃基準版（已同步至專案正式上線網域 `https://www.genshu.app/` 基準）  
> **適用範圍**：Web（Next.js App Router PWA）＋ 未來雙系統 App（iOS / Android）之帳號體系、跨平台訂閱制、金流架構、前端演進與台灣營運主體決策參考。  
> **文件導覽**：[全倉文件總索引 (`docs/README.md`)](./README.md) ｜ [品牌口吻與調性準則 (`BRAND_VOICE_AND_TONE.md`)](./BRAND_VOICE_AND_TONE.md) ｜ [AI 開發者圖譜 (`AI_DEVELOPER_GUIDE.md`)](./AI_DEVELOPER_GUIDE.md) ｜ [商業藍圖 (`BUSINESS_BLUEPRINT.md`)](./BUSINESS_BLUEPRINT.md)

<!-- AUTO-SYNC:ROADMAP-BASELINE:START -->
## 1. 現行系統基準（v12.425）與待解瓶頸

截至 `v12.425`（`package.json 12.425.0` · SW `v89` · 106 座引擎 · 120 座詞庫 `4329 KB / 66,723 行` · 249 個公開路由 · 21 支 API），專案已完成以下關鍵地基：
<!-- AUTO-SYNC:ROADMAP-BASELINE:END -->

- **零外部 AI 依賴的確定性架構**：全站已完全移除天機顧問（`/api/consult`、`MasterConsultantModal`）與外部 LLM（`OPENAI_*`）串接；核心排盤與塔羅占卜 100% 離線確定性運算，站內推演不呼叫外部 LLM、邊際 token 成本近零（固定成本見 §6.4）。
- **正式網域與多路由靜態 SEO 架構**：正式主網域已啟用 **`https://www.genshu.app/`**（`NEXT_PUBLIC_SITE_URL=https://www.genshu.app`；未來垂直子品預留 `tarot.genshu.app` / `bazi.genshu.app` / `ziwei.genshu.app`，OAuth Callback 統一掛載於 `https://www.genshu.app/auth/callback`）。6 層 × 20 個核心模組＋獨立塔羅子品牌 `/tarot-app` 具備獨立 Metadata、Canonical、動態 OG 圖、JSON-LD（`WebPage` + `BreadcrumbList`）與舊版 `/?tab=` 自動升級相容。
- **Supabase Single GENSHU ID 與 RLS 雲端底座（已完成部署）**：已於正式專案 `GENSHU`（`cuowhzsogsfvrdflxdze`）上線 `user_profiles`（含註冊自動建檔觸發器）、`user_vault_snapshots`、`user_entitlements` 三張嚴格 `auth.uid()` RLS 資料表；前端與 Next.js 16 端已完成 `src/proxy.ts`、`src/lib/supabase/*`、`/auth/callback`、`DELETE /api/account/delete`（Apple 5.1.1(v)）與 `GET /api/supabase/health`。
- **API 層統一安全防護（`src/lib/apiGuard.ts`）**：21 支 API 路由全面接上 IP 滑動視窗限流（`429` + `Retry-After`）、Payload 容量上限（`413`）、安全 JSON 解析（`400`）、統一 `validateBirthInput` 與錯誤遮蔽；`/api/mcp` 支援選用 `MCP_API_KEY` Bearer 認證，另提供 `/api/mcp-export` 結構化匯出。
- **高純度核心資產與已完成之模組化瘦身**：
  - `src/lib/engines/`（確定性引擎座數以 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 為準）與 `src/lib/data/`（已稽核古典原典與實戰敘事庫，即時統計見 `kbManifest.generated.ts` 與 L0）皆為純 TypeScript、零瀏覽器 DOM 依賴（Test #66 強制零跨層違規），可直接抽離為跨平台共用核心。
  - `src/lib/types.ts` 已拆分為 5 個領域模組（`src/lib/types/{core,eastern,western,tarotRunes,synthesis}.ts` + Barrel）；五大 2,000+ 行前端巨型面板（`TarotPanel`、`FengShuiLuopan`、`BaziPanel`、`GlossaryModal`、`BirthProfileForm`）已拆解為 20 個高內聚子元件。
  - 已建立 `npm run verify`（5 套模組化回歸／邊界／文件守衛／黃金基準與百盤壓測 + `tsc --noEmit`）與 `npm run test:e2e`（Playwright 20 路由 × Desktop/Mobile × Yang/Yin 實機瀏覽器煙霧測試）。

### 邁向正式商業化與雙系統 App 的剩餘待解瓶頸

1. **狀態與權益全留本機**：命盤檔案、占卜日誌與方案狀態目前僅存於瀏覽器 `IndexedDB / localStorage`（`vaultDB.ts` / `storage.ts`），無法跨裝置漫遊，也無法承接真實付費權限。
2. **單實例記憶體限流與快取**：`apiGuard` 限流與 `analysisCache` 快取目前存在單一 Node.js 實例記憶體中；未來多實例高併發時需視流量導入分散式儲存（如 Upstash Redis）。
3. **核心引擎大型單檔後續可選拆解**：仍有 2,000+ 行 UI 單檔待拆（MasterOverviewPanel、RunesPanel、CrossVerificationPanel、AppHomeClient）；引擎檔行數以 CODEBASE_MAP.generated.md 為準，勿手寫。
4. **工具鏈收尾項目**：`@types/three` 已移至 `devDependencies`；後續可視團隊規模補齊 `eslint` 靜態規則與深度互動流程 E2E 腳本。

## 2. 四階段全平台架構演進藍圖

### Phase 1｜收費閉環（唯一 P0）＋免費排盤 SEO/GEO 累積＋單一雲端帳號

> **優先序（2026-12-22 決策）**：Phase 1 唯一 P0 是**收費閉環**——後端權益帳本（`user_entitlements` 為唯一真相來源）＋台灣金流 webhook 驗簽（藍新 NewebPay）＋冪等入帳。免費排盤核心功能**不收窄**，定位為 SEO/GEO 流量累積引擎：公開路由數以 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 為準（現行 249 路由），20 個模組持續收割自然搜尋，`/llms.txt` 與結構化資料搶佔 AI 回答引用。付費專注提供解讀深度與事件報告。

**免費排盤 SEO/GEO 累積計畫（Phase 1 並行）**：
- wiki 條目獨立網址（83 格局、14 主星、12 宮位等卡片由分頁改為可索引、可分享的條目頁，附出處版本與更新日期）。
- 78 張塔羅牌義頁補牌圖主視覺、偉特原典出處、作者／編輯與更新日期，補齊全站頁首頁尾與相關牌連結，消除孤兒模板。
- 結構化資料深化：`DefinedTermSet`、`FAQPage`、`HowTo` 與條目頁 `Article` schema 一致化；sitemap 與 `seoRoutes.ts` 單一真相來源維持。
- `/llms.txt`、`/llms-full.txt` 持續維護：免費排盤入口、流派對照說明與引用格式，讓 AI 回答引擎引用 GENSHU 作為確定性事實層。
- 衡量：自然搜尋曝光／點擊、GEO 引用回流、免費排盤完成率、免費→單次報告轉換率（實測後填入，不預寫目標值為事實）。

**煩惱切分單次報告（事件驅動破冰，2026-12-29 更新）**：感情時機（玄小狐子時茶館）／事業轉折（窯小猊清晨渡口）／今年流年（樞小鶴跨年廟口）三題，藍新正式收款通了先上一個 SKU 試水溫量轉換，達閘門再擴；舊四件套（年度命書、雙人合盤、擇吉吉日包、姓名報告）降為次波。章節預告目錄＋第一章免費預覽、報告 email 回看連結、單次買斷無自動續訂。世界聖經模板、情緒貨架與紅線清單見 `BUSINESS_BLUEPRINT.md` §6.4。訂閱賣解讀深度與持續陪跑，金流未通前不假啟用。課程／觀點對照信為輕收入線：流派對照付費專欄、每週觀點對照信（免費版獲客、付費版深度），成本低且反哺 SEO 權威。

**夜間營業流程落地（開發計劃，2026-12-30 對齊 `/night` v2.0 本機現況）**：評估背景見藍圖 §6.4.1。分四里程碑，串行不並行量產三靈獸新世界：
- **M0 定案與架構對齊（本機已完成）**：先以《夜間營業》整合八字（阿靜）／紫微（阿嵐）／占星（阿星）三門主體上線試水溫，三靈獸世界（子時茶館／清晨渡口／跨年廟口）先於 `NightWorldShelf` 排隊預告。
- **M1 接真引擎與品牌化（本機已完成，待 PR 合併）**：已對齊 CIS v7.5 F6 標記、接通三大確定性引擎＋40 城真太陽時、五幕煩惱連動劇情、完整八章報告（藍新審核前限時免費啟封）、42 張無浮水印原生 WebP、`space-data.js`＋`space.js` 拆離、雨夜護照與 3 款本機 Canvas 分享圖卡；已通過 `verify`、`build`（307/307）與 `test:e2e`（101/101）及雙視口回歸測試。
- **M2 收費閉環（待辦）**：藍新商店審核通過後沙箱→小額實測（成功／失敗／逾時／重複回調冪等／退款權益回滾）；永久回看連結、禮物連結、email 回看；漏斗四點埋點（貨架點入／對話完成／生辰填寫／預覽→付費）與 §6.4 量測閘門表對齊，指標實測後填不預寫。
- **M3 擴世界（達閘門才啟動）**：開放 `NightWorldShelf` 排隊之第二、第三世界（各自獨立世界聖經與視覺語言）；未達閘門先修流程與文案，不以折扣或新世界掩蓋轉換問題。
- 紅線：不焦慮逼單、不限時、不自動續訂、免費排盤保留、出生資料不進分享卡、AI 生成標示；所有更新先開分支與 PR、不直推 main，批次部署。

**降級與延後**：實體文創降為品牌延伸與送禮 SKU（先驗證單品，不支撐財測 Base）；導師市集媒合延後，先做 Founding Master 工具訂閱與推薦分潤，供給達 50+ 再評估市集；四窯單品與出海改為條件式（台灣付費轉換與 D30 留存達標後啟動），不與收費閉環搶資源。

#### 帳號與同步（Phase 1 基礎）

- **認證與資料庫選型**：採用 **Supabase Auth + PostgreSQL**（免費層涵蓋 50,000 MAU，內建 Google / Apple OAuth Provider 與 Row Level Security）。避免從零自建 OAuth 簽章、JWT Refresh 與密碼重設流程。
- **登入方式配置**：
  - 初期即開通 **Sign in with Google**（免費、設定完即可實測上線）與 Email 驗證碼登入。
  - 前端介面與後端身份表**同步預留 Sign in with Apple 插槽**，待取得 Apple Developer 資格並配置 `.p8` 金鑰後一鍵啟用。
- **離線優先＋登入無縫合併**：
  - 未登入訪客維持現有 `vaultDB.ts`（IndexedDB）秒開體驗。
  - 首次登入後，自動將本機既有命造與占卜日誌合併上傳至雲端，並改以雲端為權威來源、本機作為離線快取。
- **合規必備功能**：於帳號設定頁內建「**自助刪除帳號與所有雲端資料**」流程（符合 Apple App Store 審核指南 5.1.1(v)）。

### Phase 2｜Web 商業閉環與後端權威權益帳本

- **權益判定後端化**：
  - 保留現有 `src/lib/entitlements.ts` 的 `PlanTier`（`free` / `pro` / `master`）與 `FEATURE_TIER_MAP` 契約。
  - 新增 `GET /api/me/entitlements（規劃，未建）`（依據登入 Session 查詢資料庫 `user_entitlements` 回傳真實有效等級與到期日），淘汰前端 `localStorage` 信任制。
  - 於 `src/lib/apiGuard.ts` 擴充 `requireTier("pro" | "master")` 守衛，保護高價值 API 與顧問級命書匯出。
- **Web 金流串接（低抽成主力變現）**：
  - 已實作藍新 NewebPay EPG 快速付款與獨立 Webhook 驗簽端點（`src/lib/newebpay.ts`、`/api/webhooks/newebpay`、`/api/webhooks/newebpay/return`），身份影像曾驗證失敗、會員資料異動 2026-12-28 已審核通過；商店審核通過後於沙箱全流程驗證再切換上線，正式收款尚無證據不宣稱（海外收款待合規主體另議；Paddle／Polar 命理類受限不採用）。
  - 所有金流通知一律經由後端驗證簽章、寫入冪等紀錄表 `billing_events` 後，再單向更新 `user_entitlements`。前端結帳成功頁僅負責輪詢狀態，不直接觸發解鎖。
- **報告交付與回看**：單次報告付款後以 email 寄送回看連結（連結需登入或簽章驗證、含到期與撤銷機制），站內保留報告庫；不以 email 內文直接寄送出生資料全文。
- **產品數據與錯誤監控**：接入隱私友善分析（PostHog / Plausible / Vercel Analytics）與 Sentry，追蹤各命理模組停留度與升級提示點擊率。

### Phase 3｜前端瘦身、工程品質與跨平台核心抽離（核心項目已於 v9.65 完成）

- **巨型元件與型別模組化（主要項目已完成）**：
  - [x] `src/lib/types.ts` 已按領域拆分為 `src/lib/types/{core,eastern,western,tarotRunes,synthesis}.ts` + Barrel。
  - [x] `TarotPanel`、`FengShuiLuopan`、`BaziPanel`、`GlossaryModal`、`BirthProfileForm`、`ZiWeiGrid`、`IchingBaguaStudioPage` 全 7 大巨型面板已拆解為 29 個高內聚子模組（仍有 2,000+ 行 UI 單檔待拆（MasterOverviewPanel、AppHomeClient 等，見品牌稽核 P1））。
- **前端體積與無障礙優化（主要項目已完成）**：
  - [x] `AppMotionProvider` 已啟用 `<LazyMotion features={domAnimation}>`，11 個純過場面板完成 `motion.* → m.*` 輕量化遷移；`StudioAppClient` 20 模組切換改用 `startTransition`；全局新增 `color-scheme` 雙主題對齊、`.cv-auto` 與 `#main-content` 無障礙跳轉。
  - [x] `@types/three` 已移至 `devDependencies`，確認 `KabbalahTree3DCanvas.tsx` 僅在切入 3D 模式時才動態載入 `three`。
- **工程品質補齊**：
  - [x] 已建立 `npm run test:e2e`（Playwright 20 路由 × Desktop/Mobile × Yang/Yin 煙霧實測，47 項檢查全綠）並整合至 `.github/workflows/ci.yml`。
  - [ ] 視團隊規模導入 `eslint`，並擴充深度互動流程 E2E（排盤送出、術語搜尋、梅花起卦）。
- **核心套件邊界整理**：將 `src/lib/engines/`、`src/lib/data/`、`src/lib/entitlements.ts` 保持零 DOM / 零 Next.js 依賴（Test #66 強制執行），必要時轉型 Monorepo（`packages/core`）供 Web 與行動端共用。

### Phase 4｜雙系統 App（iOS / Android）與原生 IAP 匯流

- **技術路線選擇**：
  - **快速上架方案（Capacitor 混合架構）**：複用現有 Next.js 介面，搭配原生外掛串接 `@revenuecat/purchases-capacitor`、Sign in with Apple、原生推播與觸覺回饋。為符合 Apple 審核條款 4.2（拒絕純網頁套殼），上架前須加入「每日節氣／流日推播提醒」、「桌面今日吉時小工具（Widget）」等原生體驗。
  - **中長期原生方案（Expo / React Native）**：直接引用 `packages/core`（十脈演算法與逾百座已稽核原典及實戰敘事庫零重寫，即時規模見頂部快照），以原生元件重製介面與手勢體驗。
- **跨平台訂閱匯流（RevenueCat）**：
  - iOS（Apple IAP / StoreKit 2）與 Android（Google Play Billing）統一交由 **RevenueCat** 託管收據驗簽、續訂寬限期、退款與恢復購買。
  - 設定 RevenueCat Webhook 呼叫 `/api/webhooks/revenuecat（規劃，未建）`，寫入與 Web 金流**同一張 `user_entitlements` 表**，達成 Web / iOS / Android 三端權限即時同步。

### 多產品線發版順序（Unbundle -> Rebundle 雙軌節奏）
1. **Stage 1｜單一 GENSHU ID 與多 SKU 權益帳本**：先上線 Supabase Auth 與 `(user_id, product_id)` 複合權益表，確保所有單品與完整版共用同一份生辰檔案庫（`user_profiles`）。
2. **Stage 2｜垂直單品出海驗證（`GENSHU · TAROT` → `BAZI` / `ZIWEI`）**：以單一功能輕量訂閱（低門檻月費）於 App Store / Google Play 驗證轉換率與留存；`GENSHU · TAROT` 以英語＋繁中雙語優先出海。
3. **Stage 3｜Monorepo 核心抽離**：依 `ARCHITECTURE.md` §7 將 `src/lib/{data,utils,engines,types}` 抽為 `packages/core`，`common` 元件與 CIS v7.5 抽為 `packages/ui`。
4. **Stage 4｜旗艦完整版匯流（`GENSHU · 玄樞`）**：將單品訂閱戶透過同帳號導流升級至十脈交叉映照旗艦版，並提供向下自動解鎖所有單品的家族權益。

## 3. 雲端資料庫核心 Schema 草案（PostgreSQL / Supabase）

> **關鍵設計原則**：Apple ID 登入允許用戶啟用「隱藏我的電子郵件（`@privaterelay.appleid.com`）」，且僅於**首次登入**提供姓名。系統**絕不可將 `email` 作為主鍵**，一律使用內部 `UUID`（`auth.users.id`）關聯所有業務資料。

```sql
-- 1. 使用者基本資料（對應 Supabase auth.users.id）
create table public.user_accounts (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '緣主',
  avatar_url text,
  primary_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 多產品線統一會員權益帳本（支援單品訂閱 Unbundle 與旗艦全包 Rebundle 向下解鎖）
create table public.user_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  product_id text not null check (product_id in ('tarot', 'bazi', 'ziwei', 'flagship')),
  tier text not null check (tier in ('free', 'pro', 'master')) default 'free',
  status text not null check (status in ('active', 'grace_period', 'canceled', 'expired')) default 'active',
  provider text check (provider in ('ecpay', 'newebpay', 'stripe', 'paddle', 'apple_iap', 'google_play', 'manual')), -- enum 僅預留：paddle 不採用（命理類別受限）、stripe 台灣商家不可直接開戶，海外待合規主體再議
  external_customer_id text,
  external_subscription_id text,
  current_period_end timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, product_id)
);
-- 查詢契約：GET /api/me/entitlements（規劃，未建） 若查得 product_id = 'flagship' 且為 active pro/master，自動向下授權所有單品 App。

-- 3. 金流與 IAP Webhook 冪等事件紀錄（防重複入帳與日後對帳）
create table public.billing_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  external_event_id text not null,
  user_id uuid references public.user_accounts(id) on delete set null,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz not null default now(),
  unique (provider, external_event_id)
);

-- 4. 雲端命造檔案庫（與本機 vaultDB.ts 雙向同步）
create table public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  client_profile_id text not null,
  label text not null,
  category text not null default 'self',
  birth_payload jsonb not null,
  notes text default '',
  updated_at timestamptz not null default now(),
  unique (user_id, client_profile_id)
);

-- 5. 跨體系占卜覺察日誌（塔羅 / 盧恩 / 六爻）
create table public.divination_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  client_log_id text not null,
  kind text not null check (kind in ('tarot', 'runes', 'liuyao')),
  title text not null,
  question text not null,
  summary text not null,
  note text default '',
  created_at timestamptz not null default now(),
  unique (user_id, client_log_id)
);
```

- **Row Level Security（RLS）**：
  - `user_accounts`、`user_profiles`、`divination_logs`：僅允許 `auth.uid() = user_id` 讀寫。
  - `user_entitlements`：用戶僅有 `SELECT` 權限；所有 `INSERT / UPDATE` 僅允許後端 Service Role（經由 Webhook 驗簽後寫入）。
  - `billing_events`：僅允許後端 Service Role 存取。

## 4. Google 帳號、Apple ID 與雙商店申請檢核表

| 項目 | Sign in with Google | Sign in with Apple | Google Play Console |
| :--- | :--- | :--- | :--- |
| **申請平台** | Google Cloud Console | Apple Developer Program | Google Play Console |
| **費用** | **免費** | **USD $99 / 年**（免費帳號無法開通） | **USD $25（一次性）** |
| **必備設定項目** | 建立 Project → OAuth 同意畫面（App 名稱、隱私權與條款網址、客服信箱）→ 建立 Web / iOS / Android OAuth Client ID | 加入開發者計畫 → 建立 App ID（啟用 Sign in with Apple）→ 建立 Services ID（綁定正式 HTTPS 網域與 Return URL）→ 產出 `.p8` Private Key（保留 Team ID / Key ID） | 完成開發者身分驗證、收款銀行帳戶與稅務資料 |
| **審核與測試門檻** | 僅用 `openid / email / profile` 屬非敏感權限，設定完即可啟用 | 個人核准約 1–3 工作天（法人組織需免費 D-U-N-S 編號約 1–2 週）；**不接受 `localhost` 回呼**，須使用正式 HTTPS 網域 | 個人新帳號上架正式版須完成**至少 12 位測試人員連續 14 天封閉測試**（公司帳號免除） |
| **上架強制連動條款** | 無額外綁定 | iOS App 內若有 Google 登入，條款 4.8 **強制要求**並列 Apple 登入；條款 5.1.1(v) 強制提供 App 內自助刪除帳號 | 須提供網頁版與 App 內帳號刪除入口 |

## 5. 跨三端金流與定價策略（Web-to-App 雙軌匯流）

| 管道 | 推薦金流方案 | 實質抽成 | 主力商品定位 | 專案對接端點 |
| :--- | :--- | :---: | :--- | :--- |
| **網站（台灣主力）** | 藍新金流 / 綠界（信用卡、單次報告、後續定期定額與 LINE Pay） | 約 2.2%–2.8% | 單次深度命書先行，後續開放月/年繳訂閱 | `POST /api/checkout` ＋ `/api/webhooks/newebpay` |
| **網站（海外收款）** | 暫緩（Paddle／Polar 命理類別受限不推；待海外合規主體再評估 Stripe） | 約 2.9%（未來海外 Stripe 基準） | 海外華人與英文用戶訂閱 | 待合規主體確認後啟用 |
| **iOS / Android App** | Apple IAP ＋ Google Play Billing（統一由 **RevenueCat** 託管） | **15%**（申請中小企業計畫後，年營收 100 萬美元內適用） | App 內一鍵訂閱 Pro / Master | `/api/webhooks/revenuecat（規劃，未建）` |

- **實務提醒**：
  - Apple Small Business Program 與 Google Play 15% 費率計畫皆須於開發者後台主動申請，可將平台抽成從 30% 降至 15%。
  - RevenueCat 在月追蹤營收 USD $2,500 以內免費（超過收 1%），可大幅降低雙平台訂閱狀態機與退款對帳維護成本。
  - Stripe 目前未開放台灣本地個人或台灣本地公司直接開戶；Paddle、Polar、Lemon Squeezy 等 MoR 平台對命理／占卜類目設有條款限制或禁售規定，切勿包裝規避，海外收款須待設立合規海外主體後再行對接。

## 6. 台灣營運主體與稅務起徵點參考（個人 vs 行號 vs 公司）

> *免責提醒：以下整理係依據台灣財政部現行公開規定供產品與架構階段參考；實際稅負（含個人綜合所得稅級距、二代健保補充保費與免用統一發票核定條件）因個人所得結構而異，正式設立營業主體前請洽會計師或記帳士確認。*

### 6.1 台灣網路銷售勞務稅務起徵點（2025 年 1 月 1 日起新制）

線上命理推演與會員訂閱屬於「**銷售勞務**」，依財政部現行「小規模營業人營業稅起徵點」規定：

- **每月銷售勞務未達新台幣 5 萬元**：個人以營利為目的透過網路銷售者，暫時可免向國稅局辦理稅籍登記。
- **當月銷售勞務達新台幣 5 萬元**：依法必須立即辦理稅籍登記，並於網站銷售頁面明顯位置揭露「**統一編號**」與「**營業人名稱**」。
- **每月銷售額 5 萬～20 萬元**：設立行號者可申請核定「小規模營業人（免用統一發票）」，按季由國稅局查定 1% 營業稅；超過 20 萬元則須開立 5% 統一發票並每兩月申報。

### 6.2 營運主體比較與階段切換建議

| 比較面向 | 個人身分 | 行號（獨資商號／工作室） | 一人有限公司 |
| :--- | :--- | :--- | :--- |
| **開辦與維護成本** | 0 元 | 登記費約 NT$1,000–5,000；免發票記帳 NT$1,000–2,000/月 | 一次性開辦約 NT$1.3–2.7 萬（DIY 約 6K–9K）；借址 2,000–3,500/月＋記帳（含年結攤提）2,700–4,300/月＋電子發票 500–1,200/月 |
| **法律責任** | 個人承擔 | 負責人負**無限清償責任** | 以出資額為限（**有限責任**） |
| **App 商店賣家名稱** | 公開顯示**個人護照英文姓名** | 依平台規定（Apple 組織帳號僅接受法人） | 可公開顯示**公司品牌名稱**，且免除 Google Play 14 天封測門檻 |
| **台灣金流功能** | 藍新／綠界可免費申請個人會員做基本收款，但定期定額與電子發票等進階功能受限 | 具統編，可申請企業會員、信用卡定期定額與電子發票 | 同行號，另利於申請 Apple Pay / LINE Pay 與銀行特約費率 |
| **建議採用時機** | **現在～月營收未達 5 萬元**（低成本驗證市場與付費意願） | 僅做台灣網站收款、月營收 5 萬～20 萬元且無法人品牌需求 | **月營收突破 5 萬元，或確定長期經營 Web + iOS + Android 品牌訂閱制** |

### 6.3 建議落地順序

1. **個人驗證期（現在）**：先以個人名義開啟 Google Cloud OAuth（免費）與 Supabase 免費方案，完成網站帳號與雲端命盤同步；網站若先試水溫收款，須待藍新商店審核通過且沙箱全流程驗證後才可用藍新個人會員（綠界未串接，僅為備選）（單筆或年繳方案）。
2. **正式商業與雙平台期（月營收逼近 5 萬元或啟動 App 上架）**：直接評估設立「一人有限公司」取得統一編號與免費 D-U-N-S 編號，一次解決台灣金流定期定額、電子發票、Apple Organization 品牌署名與 Google Play 免 14 天封測門檻，避免先開行號後又因上 App 重辦整套帳號與金流合約。

### 6.4 台灣每月固定與變動成本速查（2026 法規基準，完整精算見 `BUSINESS_BLUEPRINT.md` §8.4）

- **一次性開辦費（一人有限公司，不含資本額）**：線上規費 NT$850 ＋ 會計師驗資 NT$3,000–5,000 ＋ 代辦 NT$8,000–18,000（DIY 可省）＋ 大小章／開戶 NT$1,500–3,000 ＝ **約 NT$13,350 – NT$27,150**（台灣商標 3 類官費另計 NT$9,000 起）。
- **2026 台灣雇主法定人事附加率（基本工資 NT$29,500／時薪 NT$196）**：勞就保雇主 8.75%（級距封頂 NT$45,800 → 約 NT$4,008）＋職災 ~0.15%＋健保雇主 ~4.84%＋勞退 6% ＝ **月薪之 16%–21%**（未計年終）；5 人以下無員工之一人公司負責人不可單獨於公司加勞保，健保全額自付約 NT$1,800–2,368/月。

| 營運階段 | 固定成本月總額（新台幣，已含 AI 訂閱＋Vercel Pro＋Supabase Pro/Team） | 主要構成 | 月損益兩平（以 NT$299 純 Web 淨貢獻 NT$271 計） |
| :--- | :---: | :--- | :---: |
| **Stage A｜個人精實驗證期** | **NT$5,600 – NT$15,000 / 月** | Vercel Pro（650–1.3K）＋Supabase Pro（850–2.45K）＋網域信箱（600–1.25K）＋每月 AI 訂閱（3.5–8.5K）＋雜支 | **21 – 56 筆 / 月** |
| **Stage B｜一人有限公司營運期** | **不含創辦人薪：NT$16,000 – NT$37,200**<br>**含創辦人支薪：NT$56,000 – NT$92,200** | 借址（2–3.5K）＋記帳含年結（2.7–4.3K）＋電子發票（0.5–1.2K）＋Vercel Pro（0.65–1.95K）＋Supabase Pro 高配（2.45–5.75K）＋每月 AI 訂閱（4.5–10K）＋基礎設施與雜支 | 不含薪：**60 – 138 筆 / 月**<br>含薪：**207 – 341 筆 / 月** |
| **Stage C｜Pre-Seed 3–4 人小團隊** | **NT$344,500 – NT$530,000 / 月** | 團隊薪資含勞健保勞退與年終攤提（26.5–34.5 萬）＋Vercel Pro 多席（2–5K）＋Supabase Pro Large/Team（7.4–22K）＋團隊 AI 訂閱（14–28K）＋借址/空間＋財會＋行銷測試池 | **1,332 – 2,049 筆等值 / 月**（月營收 NT$39.8–61.3 萬） |

- **變動成本速記（隨訂單等比連動）**：AI 推演邊際算力 **近 0%**（站內零外部 LLM；研發 AI 訂閱與雲端固定成本另計）｜藍新金流 **2.2%–2.8%**｜電子發票超額 **NT$0.5–1/張**｜App IAP **15%**（中小企業計畫）｜營業稅 **5%**（進銷項互抵後實質約 4.0%–4.5%）｜營所稅 **淨利 20%**（擴大書審實質約營收 1.2%–2.0%）｜退款預留 **1.5%–2.5%**。純 Web 綜合變動成本率約 **9.3%**（邊際貢獻率 **~90.7%**）。
