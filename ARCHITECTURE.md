# ARCHITECTURE.md — GENSHU · 天機玄樞 系統架構白皮書

本文件為 `mingli-studio`（品牌名 **GENSHU · 天機玄樞**，視覺規範見 [`BRAND_CIS.md`](./BRAND_CIS.md)）的權威技術架構參考，涵蓋系統資料流、目錄地圖、API / MCP 契約、44 座典籍資料庫分域（共 46 檔）、本機隱私金庫、效能邊界與演進路線。

## 1. 高階系統架構與資料流

```mermaid
flowchart TB
  subgraph Client["Browser / PWA Client (React 19 + Framer Motion)"]
    Shell["src/app/page.tsx\n輕量殼層 + 四層導覽 + 生辰表單"]
    Panels["35 Panel Files (next/dynamic 懶載入)\n總論 / 十脈驗證 / 八字 / 紫微 / 星盤 / 人類圖 / 塔羅盧恩 / 六爻 / 合盤風水"]
    Glossary["GlossaryModal (按需請求 /api/kb)\n零靜態典籍打包 + 10 百科分頁 + 金庫管理"]
    Vault["Hybrid Local Vault\nstorage.ts + vaultDB.ts\n(IndexedDB + localStorage + BroadcastChannel)"]
    SW["PWA Service Worker v5 (public/sw.js)\nNo-Store Nav + Chunk 自癒 + /api/kb SWR + offline.html"]
  end

  subgraph Server["Next.js 16 (Turbopack) App Router API (Vercel Serverless, hkg1)"]
    API_Analyze["POST /api/analyze\n十脈統合排盤 + 6×10 交叉驗證 + 四參合定用"]
    API_Consult["POST /api/consult\n九脈問事引擎 + 選填 OpenAI (12s Timeout)"]
    API_KB["GET /api/kb\n典籍全文檢索 + 分區／書目按需讀取 (CDN Cache)"]
    API_Div["POST /api/tarot · /api/liuyao · /api/compat-timing"]
    API_MCP["GET/POST /api/mcp\nMCP 2026-07-28 JSON-RPC 2.0 商業與 Agent 端點"]
    API_Health["GET /api/health & POST /api/checkout\n系統健康檢查與 Free / Pro / Master 商業閘門"]
  end

  subgraph Core["Deterministic Core (Zero External DB)"]
    Engines["26 Engine Modules\nsrc/lib/engines/*.ts"]
    Data["44 Classical & Narrative DBs (+2 Generated)\nsrc/lib/data/*.ts (~1,387 KB)"]
  end

  Shell --> Panels
  Shell --> Glossary --> API_KB
  Shell <--> Vault
  Shell --> API_Analyze --> Engines --> Data
  Panels --> API_Div --> Engines
  Shell --> API_Consult --> Data
  API_KB --> Data
  API_MCP --> Engines
  Shell --> API_Health
```

## 2. REST & MCP API 契約總覽（`src/app/api/`）

| 端點 | 方法 | 職責 | 驗證與防護 |
| :--- | :---: | :--- | :--- |
| `/api/analyze` | `POST` | 執行東西十脈完整排盤、八字四參合定用、6×10 交叉驗證、6 大人生專論與全盤總論 | `YYYY-MM-DD` / `HH:mm` 格式與年份區間驗證（無效回傳 `400`） |
| `/api/consult` | `POST` | 依命盤結果回答事業／財富／感情／時機／風水／塔羅／壓力等問事 | 零金鑰本地九脈推演；設定 `OPENAI_API_KEY` 時附 `AbortSignal.timeout(12000)` 優雅降級 |
| `/api/kb` | `GET` | 伺服器端典籍全文檢索（`?q=...&limit=...`）、百科分區按需載入（`?section=meta\|glossary\|ziwei\|iching\|jiazi\|tarot78\|runes24\|cycles\|numhd`）與古籍書目（`?section=canons&book=...`） | `limit` 限制 `1–50`、`q` 上限 80 字、無效 `section`/`book` 回傳 `400`，附 `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400` |
| `/api/tarot` | `POST` | 78 張偉特塔羅真隨機洗牌、10 大牌陣、四層無衝突流派與實圖三軸互動 | 牌陣結構校驗與主陣權重護欄（主陣 `>= 85%`、補牌 `<= 1`） |
| `/api/liuyao` | `POST` | 京房八宮納甲六爻起卦（銅錢／報數／時間） | 確定性納甲、伏神飛神與 64 卦大象傳對照 |
| `/api/compat-timing` | `POST` | 東西三脈雙人合盤（八字 × 紫微四化互飛 × 西洋七星 28 組比較盤 × 三視角常態校準計分）與未來 7 日個人化擇吉 | 雙人生辰校驗與喜用五行共振精算 |
| `/api/mcp` | `GET` / `POST` | MCP `2026-07-28` 統一探索清單與 JSON-RPC 2.0 執行器（6 大工具：`mingli_analyze_full`、`mingli_bazi_sihe`、`mingli_compatibility`、`mingli_auspicious_days`、`mingli_kb_search`、`mingli_conventions`） | 單一真相來源 `src/lib/mcp/manifest.ts`，支援 `initialize` / `tools/list` / `tools/call`，參數無效回傳 JSON-RPC 錯誤 |
| `/api/health` | `GET` | 正式環境健康檢查端點，即時回報品牌識別、典籍模組數、演算慣例數與 MCP 就緒狀態 | `dynamic = "force-dynamic"` + `Cache-Control: no-store` |
| `/api/checkout` | `POST` | Free / Pro / Master 方案升級（Stripe / ECPay / Binance Pay 骨架） | 依 `NEXT_PUBLIC_PAYWALL_MODE` 區分沙盒與正式模式 |

## 3. 目錄職責與核心模組地圖

| 目錄 | 檔案數 | 職責說明 |
| :--- | :---: | :--- |
| `src/app/` | 8 + 9 API | App Router 殼層、`layout.tsx`（SEO/JSON-LD/Google Fonts CSS2/PWA 自癒腳本）、`globals.css`（新東方藝廊日夜雙主題）、`error.tsx`、`not-found.tsx`、`opengraph-image.tsx`、`robots.ts`、`sitemap.ts` |
| `src/components/panels/` | 35 | 十脈主面板、人類原廠手冊卡、八字四參合稽核卡、三脈合盤工作台、地理占星／七政四餘、易經陽宅卦象與 3D 卡巴拉／玄空羅盤／Bindrune／水晶／K 線工坊 |
| `src/components/common/` | 17 | 共用對話框（`AppDialog`）、專屬品牌徽章與策展原語（`BrandEmblem` / `EditorialPrimitives`）、生辰表單、伺服器驅動典籍百科（`GlossaryModal`）、問事顧問、商業權限牆、專業工作台、盤面證據鏈與動態原語 |
| `src/components/layout/` | 3 | 四層導覽行動端底部列（`MobileBottomNav`）、PWA 安裝橫幅（`PwaInstallBanner`）與零重繪閱讀進度條（`ScrollProgressChrome`） |
| `src/lib/engines/` | 26 | 純確定性推演核心（25 座引擎 + `index.ts` 統一匯出層：真太陽時與歷史 DST、八字與四參合、紫微、NASA VSOP87 星盤與水逆雷達、七政四餘／ACG、人類圖四箭頭、姓名學、奇門、六爻、梅花、陽宅卦象、塔羅、盧恩、合體符、水晶、十脈統合） |
| `src/lib/data/` | 46 | 44 座離線稽核古典原典與白話敘事庫（`~1,387 KB` / `21,542` 行）+ 2 份自動生成檔（`kbManifest.generated.ts`、`githubResearchCatalog.generated.ts`） |
| `src/lib/`（根層工具） | 10 | `brand.ts`、`conventions.ts`、`entitlements.ts`、`glossary.ts`、`kbApiTypes.ts`、`plainGuides.ts`、`reportExporter.ts`、`storage.ts`、`types.ts`、`vaultDB.ts` |
| `src/lib/mcp/` | 1 | `manifest.ts`（MCP 2026 工具註冊表與確定性執行器） |
| `scripts/` | 2 | `sync-knowledge-db.mjs`（離線稽核＋每週 GitHub 研究同步，88 實測核心專案）與 `test-engines.mjs`（35 項確定性與反套版回歸測試） |
| `public/` | 86 | `sw.js`（v5）、`manifest.webmanifest`、`offline.html`、PWA 圖示與 79 張塔羅牌 `.jpg`（19.40 MB） |

## 4. 典籍資料庫八大分域地圖（`src/lib/data/`，44 座離線稽核模組 + 2 份自動生成檔，約 1,387 KB）

| 分域 | 模組數 | 核心檔案與覆蓋原典 |
| :--- | :---: | :--- |
| **子平八字與道統** | 8 | `baziQiongtongDitiansuiDB`（120 調候 + 10 干滴天髓）、`sanmingRishi120DB`（120 日時）、`baziShenShaCanonDB`（40 神煞）、`baziTwelveStagesDB`（12 長生）、`baziClassicalDeepDB`、`baziSixtyJiazi`（60 甲子）、`daoistMetaphysicsDB`（稱骨／太歲／北斗）、`wuxingDeepDB` |
| **紫微斗數** | 6 | `ziweiStarsDB`、`ziweiTwelvePalacesDB`（14×12=168 星落宮）、`ziweiSixDomainsDB`（84 領域專論）、`ziweiSynthesisDB`（雙星協同）、`ziweiClassicsCanonDB`（36 古賦）、`ziweiSiHuaFeiXingDB`（48 飛星四化） |
| **偉特塔羅** | 5 | `tarot78DB`（78 張 1910 原典）、`tarotVisualJungDB`（榮格光明／陰影）、`tarotPictorialInteractionDB`（實圖三軸互動）、`tarotAdvancedMeta`、`tarotDeepSystemsDB` |
| **風水・奇門・周易・六壬** | 8 | `fengShuiXuanKongDB`（九運 24 山 + 45 雙星）、`fengShuiAndCyclesDB`、`qimen81PatternsDB`（81 格）、`qimenCanonDeepDB`、`iching64Hexagrams`、`ichingClassicsCanonDB`（64 大象 + 增刪 16 律）、`ichingTransformDB`、`daliurenCanonDB`（12 天將 + 9 宗門） |
| **卡巴拉生命之樹** | 1 | `kabbalahTreeDB`（10 質點 + 22 路徑 + Liber 777 四界 132 色階） |
| **西洋占星・人類圖・吠陀** | 8 | `astroAndHumanDesignDB`、`astroClassicsCanonDB`（36 旬度 + 15 貝赫尼亞恆星）、`astroDignitySectDB`、`astroLotsAndHousesDB`（48 阿拉伯點）、`humanDesignBridgingDB`、`geneKeys64DB`（64 基因天命）、`vedicDasha9DB`（9 大行星大運）、`vedicPanchangDB`（30 Tithi + 27 Yoga + D9 九分盤 + Sade Sati） |
| **康熙五格姓名學** | 2 | `kangxiAnd81DB`（1,185 實查字 + 542 簡轉繁）、`nameologyDeepDB`（125 三才 + 12 生肖字根） |
| **跨系統白話敘事、合盤與清單** | 8 | `unifiedKnowledgeRegistry`、`annualNarrativeDB`（確定性語境輪換）、`editorialCommentaryDB`、`vernacularNarrativeDB`（反套版白話全書庫）、`compatibilityNarrativeDB`（10 天干 × 12 地支 × 15 五行雙線劇本 × 48 紫微四化 × 28 七星比較盤）、`kbManifest.generated`、`githubResearchCatalog.generated`、`index` |

## 5. 本機隱私金庫（Hybrid Local Vault）
- **雙層同步架構**：`storage.ts` 提供 `localStorage` 零延遲同步讀取，並非同步鏡像寫入 `vaultDB.ts`（IndexedDB：`kv_mirror`、`divination_logs`、`analysis_cache`）。
- **跨分頁即時同步**：透過 `BroadcastChannel` 同步親友命造檔案與偏好設定。
- **資料完整性**：備份還原機制內建 FNV-1a 雜湊校驗碼與版本向下相容。

## 6. 效能、安全與 CI 邊界
- **程式碼分割與伺服器按需載入**：所有十脈面板與重型工坊皆透過 `next/dynamic` 懶載入；`GlossaryModal` 改由 `GET /api/kb` 分區按需載入與檢索，徹底移除前端 20 座靜態典籍資料庫打包，並結合 Service Worker v5 的 `/api/kb` SWR 快取兼顧離線瀏覽體驗。
- **安全性標頭（`next.config.ts`）**：關閉 `X-Powered-By`，全站注入 `X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy: camera=(), microphone=()`。
- **自動化 CI（`.github/workflows/`）**：
  - `ci.yml`：每次 push/PR 至 `main` 於 Node 22 自動執行 `npm ci → npm run verify → npm run build`。
  - `kb-weekly-sync.yml`：每週一 03:00 UTC 自動同步 88 座精選 + 自動探索 GitHub 命理專案（內建雜訊過濾），並更新 `*.generated.ts`。

## 7. 品牌化、商業化與 MCP 協議架構
- **`src/lib/brand.ts`**：品牌核心宗旨（「人類原廠使用說明書」）、四大支柱與商業服務承諾的單一真相來源。
- **`src/lib/conventions.ts`**：公開可查核的天文與流派排盤慣例白皮書（真太陽時歷史 DST、立春換年、八字四參合、NASA VSOP87、人類圖 88° 設計日）。
- **`src/lib/engines/baziSiheEngine.ts`**：八字四參合定用複核引擎（旺衰 × 格局 × 調候 × 流通），自動揭露學派分歧並產出反宿命論正向轉化路徑。
- **`src/lib/mcp/manifest.ts` & `src/app/api/mcp/route.ts`**：MCP 2026-07-28 統一探索與 JSON-RPC 2.0 商業開發者端點，與 Web UI 零重複邏輯共用同一套確定性引擎。

## 8. 演進路線圖（Architecture Backlog）
- [x] **P1 — 典籍百科瘦身**：已將 `GlossaryModal.tsx` 全面改接 `GET /api/kb`（`?section=...` / `?q=...`），清除前端所有靜態典籍庫執行期匯入並以 Test #32 鎖定防回歸。
- [ ] **P1 — 塔羅圖檔現代化**：將 `public/tarot/*.jpg`（19.40 MB）批次轉為 WebP/AVIF 並提供縮圖版，縮減 ~70% 圖片流量。
- [ ] **P2 — 前後端資料庫去重**：將 `ZiWeiGrid` 與 `MasterOverviewPanel` 的前端典籍查詢收斂進 `/api/analyze` 回傳結果。
- [ ] **P2 — 靜態程式碼檢查**：導入 ESLint 9 Flat Config 並納入 `ci.yml`。
