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

## 4. 本機持久化

### IndexedDB `MingLiStudioVaultDB`（`src/lib/vaultDB.ts`）

- `DB_VERSION = 1`
- stores：`kv_mirror`、`divination_logs`、`analysis_cache`、`meta`
- 分析快取 TTL 7 日、最多 16 筆
- `BroadcastChannel("mingli_vault_sync_v3")` 跨分頁同步

### localStorage 核心鍵（`src/lib/vaultSnapshot.ts` `STORAGE_KEYS`）

`mingli_last_form_v1`、`mingli_saved_profiles_v2`、`mingli_demo_tier_v1`、`mingli_theme_v1`、`mingli_active_tab_v1`、`mingli_workspace_mode_v1`、`mingli_practitioner_sig_v1`、`mingli_client_notes_v1`、`mingli_onboarding_state_v1`、`mingli_compat_partner_v1`、`mingli_liuyao_history_v1`、`mingli_tarot_history_v1`、`mingli_runes_history_v1`。

延伸鍵含 `genshu_reading_lens_v1`、`genshu_daily_ema_entries_v1`、`genshu_frozen_forecast_ledger_v1`、`genshu_night_passport_v1`（《夜間營業》雨夜護照與七日進度）、`genshu_night_wishlist_v1`（世界貨架想看清單）等。讀主題時仍容忍舊鍵 `genshu_theme_mode`。混合層：`src/lib/storage.ts`。

快照 schema：`mingli-studio-vault-v2`／`v3`。活盤備份版本 `genshu-living-backup-v1`。

## 5. 雲端邊界

| 層 | 機制 |
| :--- | :--- |
| 本機 | IndexedDB + localStorage |
| Google Drive | `/api/cloud/backup`，伺服器不留副本 |
| Supabase | `user_vault_snapshots`（`app_scope` ∈ genshu/tarot/bazi/ziwei）、`user_profiles`、`user_entitlements` |

RLS：已登入者只能讀寫自己的列（`auth.uid()`）。`user_entitlements` 客戶端只可 select。刪帳走伺服器 admin client。遷移檔屬 Ask-First。用戶端同步：`src/lib/supabase/vaultSync.ts`。
