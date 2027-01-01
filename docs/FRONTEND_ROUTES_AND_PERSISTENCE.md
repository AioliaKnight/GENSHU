# 前台路由與本機持久化（FRONTEND_ROUTES_AND_PERSISTENCE）

> SEO／GEO SSOT：`src/lib/seoRoutes.ts`。即時路由數見 L0 快照。塔羅子站細節見 [`docs/TAROT_APP_ARCHITECTURE.md`](./TAROT_APP_ARCHITECTURE.md)。

## 1. 三層資訊架構

| 路徑 | 角色 | 檔案 |
| :--- | :--- | :--- |
| `/` | SEO 產品介紹落地頁 | `src/app/page.tsx` |
| `/home` | PWA 書房啟動器；`noindex, follow`；`force-dynamic` | `src/app/home/page.tsx` |
| `/brand` | 品牌故事與 FAQ | `src/app/brand/page.tsx` |

`/home` 不進 sitemap。

## 2. 二十座 SSG 工具

`STUDIO_ROUTES` 經 `src/app/[module]/page.tsx` 靜態產生，`dynamicParams = false`，由 `StudioAppClient` 渲染。二十館導覽圖標 SSOT 為 `src/components/brand/GenshuHallIcons.tsx`（`getHallIconByRoute`）。

`/overview` 原廠總論 · `/cross` 十脈交叉論證 · `/personal` 個人原廠剖析 · `/living-chart` 活盤實驗室 · `/bazi` 子平八字 · `/ziwei` 紫微斗數 · `/iching` 易經八卦 · `/natal` 西洋本命 · `/humandesign` 人類圖 · `/kabbalah` 卡巴拉 · `/tarot` 偉特塔羅 · `/runes` 盧恩 · `/liuyao` 六爻 · `/kline` 人生 K 線 · `/timing` 擇吉 · `/compat` 合盤 · `/tools` 奇門六壬玄空 · `/crystal` 水晶 · `/bindrune` 合成符文 · `/naming` 康熙命名。

個人頁面板是 `PersonalDossierPanel.tsx`；命名頁是 `NamingStudioPage.tsx`。

## 3. 其他公開與應用路由

| 路徑 | 用途 |
| :--- | :--- |
| `/tarot-app` | 獨立塔羅 PWA |
| `/tarot-app/cards/[cardId]` | 78 張靜態牌典 |
| `/wiki`、`/wiki/[slug]` | 百科索引與文章 |
| `/onboarding` | 四步生辰儀式 |
| `/login` | Supabase 登入（noindex） |
| `/pricing` | 方案表 |
| `/research` | 方法說明 |
| `/trust` | 信任與方法核對清單（含 FAQ JSON-LD） |
| `/privacy`、`/terms`、`/support` | 法務與支援 |
| `/auth/callback` | Supabase PKCE／magic link |
| `/home-direction` | 家居方位（命卦＋八宅游年，SEO 入口；工具工坊羅盤區加入口） |
| `/story`、`/story/[bookSlug]`、`/story/[bookSlug]/[chapterSlug]` | 小說《玄樞 起源》書架與閱讀器；`story.genshu.app` rewrite 至此 |
| `/night` | 《夜間營業》情境互動（`src/app/night/page.tsx`、`NightBusiness.tsx`、`NightWorldShelf.tsx`、`public/night/{space.html,space.css,space.js,space-data.js,*.webp}`；42 張原生 WebP；透過 `window.__genshuNight{Chart,Bridge,Data}` 橋接 `baziEngine`／`ziweiEngine`／`natalChartEngine` 與 40 城真太陽時） |
| `/dream` | 《夢境海關》情境互動（`src/app/dream/page.tsx`、`src/components/dream/DreamBusiness.tsx`、`DreamTerminalShelf.tsx`、`public/dream/{dream.html,dream.css,dream.js,dream-data.js,*.webp}`；三路線接八字／占星×塔羅／易經×盧恩真引擎，沒登記生辰不給判語；與 `/night` 共用深夜戀愛養成 `public/shared/{romance.js,romance.css,romance-images.js}`：三角色 15 話×3 幕、好感印章階段（初見／熟客／交心／特別的人，只進不退、不用數字分數、每角色每天一顆印章）、命盤觸發支線、好感 CG 圖鑑、節氣與生日限定；情境圖以 data URI 內嵌 `romance-images.js` 懶載入） |

## 4. 本機持久化

### IndexedDB `MingLiStudioVaultDB`（`src/lib/vaultDB.ts`）

- `DB_VERSION = 1`
- stores：`kv_mirror`、`divination_logs`、`analysis_cache`、`meta`
- 分析快取 TTL 7 日、最多 16 筆
- `BroadcastChannel("mingli_vault_sync_v3")` 跨分頁同步

### localStorage 核心鍵（`src/lib/vaultSnapshot.ts` `STORAGE_KEYS`）

`mingli_last_form_v1`、`mingli_saved_profiles_v2`、`mingli_demo_tier_v1`、`mingli_theme_v1`、`mingli_active_tab_v1`、`mingli_workspace_mode_v1`、`mingli_practitioner_sig_v1`、`mingli_client_notes_v1`、`mingli_onboarding_state_v1`、`mingli_compat_partner_v1`、`mingli_liuyao_history_v1`、`mingli_tarot_history_v1`、`mingli_runes_history_v1`。

延伸鍵含 `genshu_reading_lens_v1`、`genshu_daily_ema_entries_v1`、`genshu_frozen_forecast_ledger_v1`、`genshu_night_passport_v1`（《夜間營業》雨夜護照與七日進度）、`genshu_night_wishlist_v1`（世界貨架想看清單）、`genshu_dream_passport_v1`（《夢境海關》夢境護照，`public/dream/dream.js`）、`genshu-romance-v2`（深夜戀愛養成狀態，`public/shared/romance.js`：三角色好感印章與階段、已讀話目、記憶旗標、支線與 CG 解鎖；改版須維持讀舊鍵相容，不得讓既有好感進度遺失）等。讀主題時仍容忍舊鍵 `genshu_theme_mode`。混合層：`src/lib/storage.ts`。

快照 schema：`mingli-studio-vault-v2`／`v3`。活盤備份版本 `genshu-living-backup-v1`。

## 5. 雲端邊界

| 層 | 機制 |
| :--- | :--- |
| 本機 | IndexedDB + localStorage |
| Google Drive | `/api/cloud/backup`，伺服器不留副本 |
| Supabase | `user_vault_snapshots`（`app_scope` ∈ genshu/tarot/bazi/ziwei）、`user_profiles`、`user_entitlements` |

RLS：已登入者只能讀寫自己的列（`auth.uid()`）。`user_entitlements` 客戶端只可 select。刪帳走伺服器 admin client。遷移檔屬 Ask-First。用戶端同步：`src/lib/supabase/vaultSync.ts`。

## 6. 持久化相容規則（改版前必讀）

本機資料是使用者資產，改版不得讓既有進度遺失：

1. **鍵名只增不改**：新格式用新鍵（`_v2`、`_v3`），讀取時先讀新鍵、缺失再回退舊鍵並遷移；舊鍵至少保留一個大版本才可清理。
2. **未知欄位容忍**：還原備份或讀舊存檔時，忽略未知鍵與未知欄位，不拋錯、不清空整包資料（先例：已移除的 `genshu_facial_scan_latest_v1`）。
3. **情境頁存檔同規格**：`genshu_night_passport_v1`、`genshu_dream_passport_v1`、`genshu-romance-v2` 的欄位增刪須在本頁登記；好感印章、已讀話目、支線與 CG 解鎖只進不退，遷移後逐項核對數量不減少。
4. **日期邊界統一本地日**：每日一話、印章與打卡以使用者本地日期（Asia/Taipei 為預設口徑）換日，不混用 UTC 日，避免台北清晨話目與印章不同步。
5. **雲端不覆蓋本機新資料**：同步衝突以較新的時間戳為準並保留本機副本；刪帳與清除本機資料是兩個獨立動作，文案須分開說明。
