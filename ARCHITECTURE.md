# ARCHITECTURE.md — GENSHU · 天機玄樞 系統與商業生態架構白皮書

本文件為 **GENSHU · 天機玄樞**（視覺與品牌規範見 [`BRAND_CIS.md`](./BRAND_CIS.md)）之權威技術與產品架構白皮書，涵蓋現行 **6 層 19 頁確定性核心**、**47 座典籍資料庫（1,517 KB）**、本機隱私金庫、以及走向正式商業化之 **訂閱分級、認證導師媒合網、小工具電商與 IP 聯名原生廣告架構**。

---

## 1. 高階系統與商業生態架構圖

```mermaid
flowchart TB
  subgraph Client["Browser / PWA Client (Next.js 16 + React 19 + CIS v4.0)"]
    Shell["src/app/page.tsx\n6 層 19 頁導覽 · 雙層子目錄 · 統一日期時間生辰表單"]
    Layer12["Layer 01–02 總論與論證\n全盤總論 / 個人專論 / 十脈 6×10 驗證 / 45 年 K 線 / 三脈合盤 / 專屬擇吉"]
    Layer34["Layer 03–04 東西十脈專館\n八字 / 紫微 / 易經梅花 / 奇門六壬 / 六爻 / 風水 / 星盤ACG / 人類圖 / 塔羅 / 卡巴拉 / 盧恩靈數"]
    Layer6["Layer 06 命理小工具（高流量與電商漏斗）\n開運水晶手串 / 符印鎖屏×微刺青 / 康熙五格命名工坊"]
    Glossary["GlossaryModal (按需請求 /api/kb)\n47 座典籍互動百科 · 白話教育轉譯 · 命造金庫"]
    Vault["Hybrid Local Vault\nstorage.ts + vaultDB.ts\n(IndexedDB + localStorage + BroadcastChannel)"]
  end

  subgraph CoreAPI["Deterministic Core API (Zero-LLM · Vercel Serverless)"]
    API_Analyze["POST /api/analyze\n東西十脈確定性排盤 + 四參合定用 + 6×10 論證"]
    API_KB["GET /api/kb\n47 座典籍檢索與百科分區快取 (SWR)"]
    API_Div["POST /api/tarot · /api/liuyao · /api/compat-timing"]
    API_MCP["GET/POST /api/mcp\nMCP 2026 JSON-RPC 2.0 開發者與生態端點"]
    API_Health["GET /api/health & POST /api/checkout\n系統健康監控與訂閱權限閘門"]
  end

  subgraph Commercial["Phase 2–4 Commercial Ecosystem (Planned Extensions)"]
    Paywall["Entitlement & Paywall Engine\nFree 總論引流 → Pro 訂閱解鎖 → Master 專業工作台"]
    Mentors["認證命理導師媒合網 (Mentor Marketplace)\n流派分類名錄 · 預約時段 · 命盤底稿授權 · 平台分潤"]
    Commerce["Craft-to-Commerce 實體電商\n客製水晶手串 · 符印飾品 · 精裝命名冊／命書"]
    IPBanner["Native IP Co-Branding Slot\nCIS v4.0 畫廊書腰聯名橫幅 · 名人限定主題包"]
  end

  subgraph Deterministic["Deterministic Engine & Canon Layer (Zero External DB)"]
    Engines["28+ Engine Modules (src/lib/engines/*.ts)\n純數學／天文／古籍確定性運算（無 LLM 幻覺）"]
    Data["47 Classical & Narrative DBs (+2 Generated)\nsrc/lib/data/*.ts (1,517.2 KB · 23,071 行)"]
  end

  Shell --> Layer12 & Layer34 & Layer6
  Shell --> Glossary --> API_KB
  Shell <--> Vault
  Shell --> API_Analyze --> Engines --> Data
  Layer34 --> API_Div --> Engines
  API_KB --> Data
  API_MCP --> Engines
  Layer12 & Layer34 -.-> Paywall
  Layer12 -.-> Mentors
  Layer6 -.-> Commerce
  Shell -.-> IPBanner
```

---

## 2. 產品策略調整：暫時移除「天機問事」與 LLM 串接

為強化品牌的**古典實證權威性、零幻覺確定性與清晰變現路徑**，專案確立以下策略：
- **現階段停用與下線規劃**：暫時移除前端「天機問事」抽屜入口與外部 LLM（`OPENAI_API_KEY`）串接流程；現行 `/api/consult` 端點標記為 **Deprecated（待 Phase 1 商業化清理 PR 正式下線）**。
- **替代承接路徑**：
  1. **自助深度解答** → 由 47 座確定性古典原典庫與白話轉譯引擎直接呈現（穩定、零 API 成本、100% 可重現）。
  2. **高階客製疑問** → 導流至「認證命理導師媒合網」，由具備實務經驗的真人命理師承接高單價一對一諮詢。

---

## 3. 商業化四大引擎架構設計

### 3.1 分級權限與訂閱制（`src/lib/entitlements.ts`）
以「**免費體驗建立信任 → 訂閱解鎖深度內容 → 專業版放大命理師產值**」為核心漏斗：

| 方案層級 | 開放區塊與權限 | 商業目的 |
| :--- | :--- | :--- |
| **Free（探索入門版）** | 全盤總論（`overview`）、基礎十脈排盤、Threads 社群金句卡、合盤基礎共識摘要、小工具即時預覽、基礎詞彙百科 | 最大化社群擴散、朋友聚會破冰與自然搜尋流量 |
| **Pro（深度訂閱版）** | 全 19 卷完整白話＋原典深度解讀、完整 6×10 交叉論證與矛盾修煉題、45 年運勢 K 線、雙人三脈深度合盤、專屬 14 日擇吉、無浮水印高解析符印鎖屏與命名 PK 匯出 | 個人長期學習、自我覺察與年度流年追蹤之穩定 MRR |
| **Master（專業命理師版）** | Pro 全功能 ＋ 專業工作台模式、無上限客戶命造 CRM 金庫、自訂工作室署名 PDF／Markdown 命書匯出、認證導師媒合優先入駐資格 | 賦能專業命理老師提升交付品質並導入 B2B2C 生態 |

### 3.2 認證命理導師媒合網（Mentor Marketplace — 家教網模式）
- **資料模型規劃（Phase 2 引入 Supabase / Postgres）**：
  - `mentors`：導師檔案、認證徽章、專攻流派標籤（八字／紫微／占星／塔羅／人類圖／命名／風水）、經歷年資、服務定價、語言、評價分數。
  - `consult_bookings`：預約時段、議題分類、單次授權之去識別化命盤摘要快照（讓導師開會前即可取得標準化十脈底稿）、金流託管與平台抽成結算。
- **站內自然導流點**：在「十脈矛盾張力區」、「雙人合盤低分預警區」、「流年大限轉折點」與「新生兒命名決策頁」嵌入上下文相關的導師推薦卡（Contextual Mentor Card），大幅提升轉化率。

### 3.3 高流量小工具 × 實體電商漏斗（Tool-to-Commerce）
- **開運水晶手串工坊（`?tab=crystal`）** → 直接將計算完成的手圍、珠徑與 15 種天然礦石配珠清單轉為「一鍵訂製實物手串」SKU 購物車。
- **符印鎖屏與微刺青工坊（`?tab=bindrune`）** → 免費／訂閱提供數位鎖屏與 SVG 刺青稿，延伸販售雷雕金屬護符吊墜、客製手機殼與手刻朱砂印章。
- **康熙五格與新生兒命名工坊（`?tab=naming`）** → 延伸販售「精裝宋版新生兒命名書」與專家覆核加購服務。

### 3.4 IP 名人聯名與原生廣告位架構（Native IP Co-Branding）
- 建立輕量設定驅動元件 `CuratedPartnerSlot`（支援 `placement: "section_divider" | "tool_footer" | "share_card_theme"`）。
- 嚴格遵守 `BRAND_CIS.md` 3.2 節「畫廊特展書腰」規範：不干擾排盤、不破壞宣紙色階，支援名人限定符印範本、聯名水晶配色與主題策展導流。

---

## 4. REST & MCP API 契約總覽（`src/app/api/`）

| 端點 | 方法 | 現行狀態 | 職責與防護 |
| :--- | :---: | :---: | :--- |
| `/api/analyze` | `POST` | **核心啟用** | 東西十脈完整確定性排盤、八字四參合、6×10 交叉驗證、6 大人生專論與全盤總論（格式嚴格驗證） |
| `/api/kb` | `GET` | **核心啟用** | 47 座典籍全文檢索與百科分區按需載入（`s-maxage=3600, stale-while-revalidate=86400`） |
| `/api/tarot` | `POST` | **核心啟用** | 78 張偉特塔羅真隨機洗牌、10 大牌陣、四層無衝突流派與實圖三軸互動 |
| `/api/liuyao` | `POST` | **核心啟用** | 京房八宮納甲六爻起卦與 64 卦大象傳對照 |
| `/api/compat-timing` | `POST` | **核心啟用** | 東西三脈雙人合盤（八字 × 紫微四化互飛 × 西洋比較盤）與個人化擇吉 |
| `/api/mcp` | `GET/POST` | **核心啟用** | MCP `2026-07-28` JSON-RPC 2.0 開發者與生態端點（6 大工具） |
| `/api/health` | `GET` | **核心啟用** | 系統健康檢查，回報品牌識別、47 座典籍數與引擎狀態 |
| `/api/checkout` | `POST` | **商業擴充** | Free / Pro / Master 訂閱結帳骨架（Stripe / ECPay / Binance Pay） |

---

## 5. 本機隱私金庫、效能與 CI 品質邊界

- **本機隱私金庫**：`storage.ts` + `vaultDB.ts`（`IndexedDB` + `localStorage` + `BroadcastChannel` 跨分頁同步），生辰資料預設留存於用戶裝置。
- **程式碼分割與零靜態典籍打包**：所有 19 頁面板與重型 3D／Canvas 工坊皆採 `next/dynamic(..., { ssr: false })`；`GlossaryModal` 全面按需請求 `/api/kb`。
- **品質驗證閘門（`npm run verify`）**：
  1. `npm run kb:audit`：驗證 **47 座離線古典資料庫（1,543.5 KB / 23,599 行）** 完整度。
  2. `npm run test:engines`：執行 **47 項確定性回歸測試**（含 API 防護 `apiGuard` #46、19 條靜態 SSG 多路由 SEO #47）。
  3. `npm run typecheck` + `npm run build`：TypeScript 嚴格檢查與全 31 路由（含 19 條 SSG 標準頁面與 8 支防護 API）正式建置。

---

## 6. 商業化工程路線圖（Engineering Roadmap）

- [x] **Milestone 1（已完成）**：6 層 19 頁架構、47 座原典庫、42 項自動化測試、CIS v4.0 全站視覺統一與雙欄符印物理材質工坊。
- [x] **Milestone 2（已完成，v7.6–v7.7）**：已正式移除前端「天機問事」入口與 `/api/consult` 外部 LLM 依賴；全站 8 支 API 接入 `apiGuard` 限流與驗證；19 模組升級為靜態預渲染（SSG）多路由 SEO 架構。
- [ ] **Milestone 2.5（全平台演進規劃詳見 [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md)）**：導入 Supabase Auth（Google 登入＋Apple ID 預留插槽）、統一 `user_entitlements` 權益帳本、雙軌金流 Webhook（藍新/綠界 + RevenueCat IAP）與前端巨型面板模組化拆瘦。
- [ ] **Milestone 3（商業 Phase 2）**：導入認證會員系統與「認證命理導師媒合網」（導師名錄、分類篩選、預約與命盤底稿授權）。
- [ ] **Milestone 4（商業 Phase 3）**：串接小工具電商結帳（水晶手串／開運符印／精裝命名冊）與 `CuratedPartnerSlot` IP 名人聯名原生橫幅管理系統。
