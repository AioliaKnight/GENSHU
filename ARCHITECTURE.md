# ARCHITECTURE.md — 天機玄樞 · MingLi Studio 系統架構白皮書

本文件為 `mingli-studio` 的權威技術架構參考，涵蓋系統資料流、目錄地圖、API 契約、42 座典籍資料庫分域、本機隱私金庫、效能邊界與演進路線。

## 1. 高階系統架構與資料流

```mermaid
flowchart TB
  subgraph Client["Browser / PWA Client (React 19 + Framer Motion)"]
    Shell["src/app/page.tsx\n輕量殼層 + 生辰表單 + 導覽狀態"]
    Panels["28 Panels (next/dynamic 懶載入)\n總論 / 八字 / 紫微 / 星盤 / 人類圖 / 塔羅盧恩 / 六爻 / 風水"]
    Vault["Hybrid Local Vault\nstorage.ts + vaultDB.ts\n(IndexedDB + localStorage + BroadcastChannel)"]
    SW["PWA Service Worker (public/sw.js)\nCache-First chunks + SWR media + offline.html"]
  end

  subgraph Server["Next.js 16 (Turbopack) App Router API (Vercel Serverless, hkg1)"]
    API_Analyze["POST /api/analyze\n十脈統合排盤 + 6×10 交叉驗證"]
    API_Consult["POST /api/consult\n九脈問事引擎 + 選填 OpenAI (12s Timeout)"]
    API_KB["GET /api/kb\n典籍全文檢索 + Manifest (CDN Cache)"]
    API_Div["POST /api/tarot · /api/liuyao · /api/compat-timing"]
    API_Pay["POST /api/checkout\nFree / Pro / Master 商業閘門"]
  end

  subgraph Core["Deterministic Core (Zero External DB)"]
    Engines["21 Deterministic Engines\nsrc/lib/engines/*.ts"]
    Data["42 Classical Canon DBs\nsrc/lib/data/*.ts (~1.27 MB)"]
  end

  Shell --> Panels
  Shell <--> Vault
  Shell --> API_Analyze --> Engines --> Data
  Panels --> API_Div --> Engines
  Shell --> API_Consult --> Data
  Shell --> API_KB --> Data
  Shell --> API_Pay
```

## 2. REST API 契約總覽（`src/app/api/`）

| 端點 | 方法 | 職責 | 驗證與防護 |
| :--- | :---: | :--- | :--- |
| `/api/analyze` | `POST` | 執行東西十脈完整排盤、6×10 交叉驗證、6 大人生專論與全盤總論 | `YYYY-MM-DD` / `HH:mm` 格式與年份區間驗證（無效回傳 `400`） |
| `/api/consult` | `POST` | 依命盤結果回答事業／財富／感情／時機／風水／塔羅／壓力等問事 | 零金鑰本地九脈推演；設定 `OPENAI_API_KEY` 時附 `AbortSignal.timeout(12000)` 優雅降級 |
| `/api/kb` | `GET` | 伺服器端典籍檢索（`?q=關鍵字&limit=20`）與資料庫 Manifest／統計 | `limit` 限制 `1–50`，附 `Cache-Control: public, s-maxage=3600` |
| `/api/tarot` | `POST` | 78 張偉特塔羅真隨機洗牌、10 大牌陣、四層無衝突流派與實圖三軸互動 | 牌陣結構校驗與主陣權重護欄（主陣 `>= 85%`、補牌 `<= 1`） |
| `/api/liuyao` | `POST` | 京房八宮納甲六爻起卦（銅錢／報數／時間） | 確定性納甲、伏神飛神與 64 卦大象傳對照 |
| `/api/compat-timing` | `POST` | 雙人八字合盤互補評估與未來 7 日個人化擇吉 | 雙人生辰校驗與喜用五行共振精算 |
| `/api/checkout` | `POST` | Free / Pro / Master 方案升級（Stripe / ECPay / Binance Pay 骨架） | 依 `NEXT_PUBLIC_PAYWALL_MODE` 區分沙盒與正式模式 |

## 3. 目錄職責與核心模組地圖

| 目錄 | 檔案數 | 職責說明 |
| :--- | :---: | :--- |
| `src/app/` | 6 + 7 API | App Router 殼層、`layout.tsx`（SEO/JSON-LD/Google Fonts CSS2）、`globals.css`（宣紙／墨玉設計系統） |
| `src/components/panels/` | 28 | 十脈主面板與次級視覺化／工坊（3D 卡巴拉、玄空羅盤 HUD、Bindrune、水晶手串、運勢 K 線） |
| `src/components/common/` | 13 | 共用對話框（`AppDialog`）、生辰表單、典籍百科、問事顧問、商業權限牆、動態原語（`MotionPrimitives`） |
| `src/components/layout/` | 2 | 行動端彈簧底部導覽（`MobileBottomNav`）與 PWA 安裝橫幅 |
| `src/lib/engines/` | 21 | 純確定性推演核心（真太陽時、八字、紫微、NASA VSOP87 星盤、人類圖、姓名學、奇門、六爻、梅花、塔羅、盧恩、合體符、水晶、十脈統合） |
| `src/lib/data/` | 42 | 40 座離線稽核古典原典庫 + 統一知識登錄表 + 自動同步清單 |
| `src/lib/`（根層工具） | 7 | `types.ts`、`storage.ts`、`vaultDB.ts`、`entitlements.ts`、`glossary.ts`、`plainGuides.ts`、`reportExporter.ts` |
| `scripts/` | 2 | `sync-knowledge-db.mjs`（離線稽核＋每週 GitHub 研究同步）與 `test-engines.mjs`（27 項確定性回歸測試） |
| `public/` | 85 | `sw.js`、`manifest.webmanifest`、`offline.html`、PWA 圖示與 79 張塔羅牌 `.jpg`（19.40 MB） |

## 4. 典籍資料庫八大分域地圖（`src/lib/data/`，約 1,270 KB）

| 分域 | 模組數 | 核心檔案與覆蓋原典 |
| :--- | :---: | :--- |
| **子平八字與道統** | 7 | `baziQiongtongDitiansuiDB`（120 調候 + 10 干滴天髓）、`sanmingRishi120DB`（120 日時）、`baziShenShaCanonDB`（40 神煞）、`baziClassicalDeepDB`、`baziSixtyJiazi`（60 甲子）、`daoistMetaphysicsDB`（稱骨／太歲／北斗）、`wuxingDeepDB` |
| **紫微斗數** | 6 | `ziweiStarsDB`、`ziweiTwelvePalacesDB`（14×12=168 星落宮）、`ziweiSixDomainsDB`（84 領域專論）、`ziweiSynthesisDB`（雙星協同）、`ziweiClassicsCanonDB`（36 古賦）、`ziweiSiHuaFeiXingDB`（48 飛星四化） |
| **偉特塔羅** | 5 | `tarot78DB`（78 張 1910 原典）、`tarotVisualJungDB`（榮格光明／陰影）、`tarotPictorialInteractionDB`（實圖三軸互動）、`tarotAdvancedMeta`、`tarotDeepSystemsDB` |
| **風水・奇門・周易・六壬** | 8 | `fengShuiXuanKongDB`（九運 24 山 + 45 雙星）、`fengShuiAndCyclesDB`、`qimen81PatternsDB`（81 格）、`qimenCanonDeepDB`、`iching64Hexagrams`、`ichingClassicsCanonDB`（64 大象 + 增刪 16 律）、`ichingTransformDB`、`daliurenCanonDB`（12 天將 + 9 宗門） |
| **卡巴拉生命之樹** | 1 | `kabbalahTreeDB`（10 質點 + 22 路徑 + Liber 777 四界 132 色階） |
| **西洋占星・人類圖・吠陀** | 7 | `astroAndHumanDesignDB`、`astroClassicsCanonDB`（36 旬度 + 15 貝赫尼亞恆星）、`astroDignitySectDB`、`astroLotsAndHousesDB`（48 阿拉伯點）、`humanDesignBridgingDB`、`geneKeys64DB`（64 基因天命）、`vedicDasha9DB`（9 大行星大運） |
| **康熙五格姓名學** | 2 | `kangxiAnd81DB`（1,185 實查字 + 542 簡轉繁）、`nameologyDeepDB`（125 三才 + 12 生肖字根） |
| **跨系統敘事與清單** | 6 | `unifiedKnowledgeRegistry`、`annualNarrativeDB`（確定性語境輪換）、`editorialCommentaryDB`（日主／格局／星座／人類圖／12 支夫妻宮／五行調候）、`kbManifest.generated`、`githubResearchCatalog.generated`、`index` |

## 5. 本機隱私金庫（Hybrid Local Vault）
- **雙層同步架構**：`storage.ts` 提供 `localStorage` 零延遲同步讀取，並非同步鏡像寫入 `vaultDB.ts`（IndexedDB：`kv_mirror`、`divination_logs`、`analysis_cache`）。
- **跨分頁即時同步**：透過 `BroadcastChannel` 同步親友命造檔案與偏好設定。
- **資料完整性**：備份還原機制內建 FNV-1a 雜湊校驗碼與版本向下相容。

## 6. 效能、安全與 CI 邊界
- **程式碼分割**：首頁 `/` 僅保留殼層（**55.8 kB** 路由體積 / **222 kB** First Load JS），所有十脈面板與重型工坊（3D 卡巴拉、牌面互動、五行羅盤、Bindrune、水晶工坊等）皆透過 `next/dynamic` 懶載入。
- **安全性標頭（`next.config.ts`）**：關閉 `X-Powered-By`，全站注入 `X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy: camera=(), microphone=()`。
- **自動化 CI（`.github/workflows/`）**：
  - `ci.yml`：每次 push/PR 至 `main` 於 Node 22 自動執行 `npm ci → npm run verify → npm run build`。
  - `kb-weekly-sync.yml`：每週一 03:00 UTC 自動同步 GitHub 研究目錄並更新 `*.generated.ts`。

## 7. 演進路線圖（Architecture Backlog）
- [ ] **P1 — 典籍百科瘦身**：將 `GlossaryModal.tsx` 改為呼叫 `GET /api/kb?q=...`，從客戶端移除 ~490 KB 靜態資料庫 chunk。
- [ ] **P1 — 塔羅圖檔現代化**：將 `public/tarot/*.jpg`（19.40 MB）批次轉為 WebP/AVIF 並提供縮圖版，縮減 ~70% 圖片流量。
- [ ] **P2 — 前後端資料庫去重**：將 `ZiWeiGrid` 與 `MasterOverviewPanel` 的前端典籍查詢收斂進 `/api/analyze` 回傳結果。
- [ ] **P2 — 靜態程式碼檢查**：導入 ESLint 9 Flat Config 並納入 `ci.yml`。


---

## 2026 品牌化、商業化與 MCP 協議架構補充

- **`src/lib/brand.ts`**：品牌核心宗旨（「人類原廠使用說明書」）、四大支柱與商業服務承諾的單一真相來源。
- **`src/lib/conventions.ts`**：公開可查核的天文與流派排盤慣例白皮書（真太陽時歷史 DST、立春換年、八字四參合、NASA VSOP87、人類圖 88° 設計日）。
- **`src/lib/engines/baziSiheEngine.ts`**：八字四參合定用複核引擎（旺衰 × 格局 × 調候 × 流通），自動揭露學派分歧並產出反宿命論正向轉化路徑。
- **`src/lib/mcp/manifest.ts` & `src/app/api/mcp/route.ts`**：MCP 2026-07-28 統一探索與 JSON-RPC 2.0 商業開發者端點，與 Web UI 零重複邏輯共用同一套確定性引擎。
