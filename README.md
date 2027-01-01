# GENSHU · 玄樞

**把千年曆法，整理成一本讀得懂的人生參照｜天文實算 × 東西十脈自我覺察平台**  
*The Human Operating Manual — East-West Scientific & Classical Synthesis*  
**正式官網**：[https://www.genshu.app/](https://www.genshu.app/)  
<!-- AUTO-SYNC:README-BASELINE:START -->
**目前版本**：`v12.425`（`package.json 12.425.0` · SW `v89` · **106** 座確定性引擎 · **120** 座已稽核原典與敘事詞庫 `4329 KB / 66,723 行` · 主站 sitemap **249** 個公開 SEO/GEO 路由（story 子站另計） · **21** 支 API · **132** 題塔羅測驗）
<!-- AUTO-SYNC:README-BASELINE:END -->

> **品牌核心宗旨**：**「一陽一陰謂之道，去繁存真謂之樞。」** **`GEN`** 代表出生原點與命理新世代（Generation），**`SHU`** 音同「書」（東西方活體百科）而字落「樞」（統籌串聯的核心中樞）。**GENSHU · 玄樞**以零誤差真太陽時與天文星曆實算立骨，整合 **逾百座東西方古典原典**（即時規模見 `kbManifest.generated.ts` 與頂部快照），讓東方五脈與西方五脈展開**跨文明交互驗證**；並透過**活盤實驗室長期回饋**與 **MCP AI 就緒事實層**，串連命理新世代，持續研發屬於 **AI 世代的新一代現代命理學**。

> **文件與規範中心**：[全倉文件總索引 (`docs/README.md`)](./docs/README.md) ｜ [AI 代理契約 (`AGENTS.md`)](./AGENTS.md) ｜ [AI 開發者全庫導覽 (`docs/AI_DEVELOPER_GUIDE.md`)](./docs/AI_DEVELOPER_GUIDE.md) ｜ [系統架構白皮書 (`ARCHITECTURE.md`)](./ARCHITECTURE.md) ｜ [品牌識別指南 (`BRAND_CIS.md`)](./BRAND_CIS.md) ｜ [商業藍圖 (`docs/BUSINESS_BLUEPRINT.md`)](./docs/BUSINESS_BLUEPRINT.md) ｜ [12 頁募資簡報講稿 (`docs/PITCH_DECK_SCRIPT.md`)](./docs/PITCH_DECK_SCRIPT.md) ｜ [全平台演進規劃 (`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`)](./docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) ｜ [協作規範 (`CONTRIBUTING.md`)](./CONTRIBUTING.md) ｜ [更新日誌 (`CHANGELOG.md`)](./CHANGELOG.md)
>
> **閱讀路徑**：工程與 AI 代理先讀 `docs/PROJECT_STATE.generated.md`（L0 即時快照）→ `AGENTS.md`（契約）→ 依 `docs/AGENT_ROUTING.md` 只載入任務對應規格；商業與募資讀 `docs/BUSINESS_BLUEPRINT.md` 與 `docs/PITCH_DECK_SCRIPT.md`，其中財測為假設待驗證、收款狀態以藍圖檔頭為準。即時數字只認 L0 快照，本頁散文不另行維護一份。

---

## 目標受眾與核心使用場景（TA & Use Cases）

| 目標受眾（TA） | 核心價值定位 | 代表使用場景 |
| :--- | :--- | :--- |
| **一般大眾自我探索者** | 看「總論」即刻讀懂原廠設定，零門檻了解自身性格與運勢節奏 | 朋友聚會互相交流東西方命理、趣味開運小工具 |
| **命理愛好者與學習者** | 互動式「東西十脈百科全書」，透過白話轉譯理解古典原義與流派差異 | 逾百座古籍原典與 510 條術語／神煞百科速查（⌘K）、白話導覽自學、東西方共通與分歧對照研究 |
| **專業命理師與諮詢顧問** | 零誤差天文確定性排盤、跨派交叉證據鏈與高附加價值客戶服務工具 | 多檔案命造金庫、顧問級命書報告匯出、未來「認證命理導師媒合網」入駐接案 |

---

## 三層入口 × 六層二十卷產品架構（`/`・`/home`・`/brand` + 20 Studio Modules + `/login`・`/privacy`・`/terms`・`/support`）

| 層級 | 模組定位 | 包含頁面與核心功能 |
| :--- | :--- | :--- |
| **01 · 總論層** | 大眾入門與原廠說明書 | 產品介紹（`/`）、APP 首頁（`/home`）、品牌故事專頁（`/brand`）、登入與同步（`/login`）→ 原廠總論（`/overview`，含即時月相×4-4-4-4 呼吸×30 日定心日誌卡片）、個人六大專論檔案（`/personal`）、貝氏活盤實驗室（`/living-chart`） |
| **02 · 論證層** | 跨派交叉驗證與決策時機 | 東西十脈 6×10 交叉驗證與東西論點詳解（`/cross`）、45 年運勢 K 線（`/kline`）、東西三脈雙人合盤（`/compat`）、專屬黃曆擇吉（`/timing`） |
| **03 · 東方五脈** | 華夏古典實證與術數工具 | 子平八字（`/bazi`，含 BaziQA v2.3.0 晚子時雙日柱×邊界三時辰校盤×薄／厚 AI 匯出）、紫微斗數（`/ziwei`）、易經八卦×梅花×河洛理數（`/iching`）、奇門遁甲×大六壬×玄空飛星（`/tools`）、京房六爻（`/liuyao`） |
| **04 · 西方五脈** | 西洋星曆、原型與神秘學 | VSOP87 天文星盤×七政四餘×ACG×希臘黃道解放運×印度九宿擇時（`/natal`）、人類圖×基因天命×七大迴路與時間敏感度核對（`/humandesign`）、78 張實圖偉特塔羅（`/tarot` ＋ 獨立五分頁子品牌 App `/tarot-app` 與 78 張靜態牌典頁 `/tarot-app/cards/[cardId]`，含 132 題 11 模式學院、黃金黎明 36 旬度、3D SRS 翻卡、圖像化逆位九式與 4 軌 AI 無縫療癒配樂）、3D/2D 卡巴拉生命之樹×拉馬克換字數秘×陰影殼覺察×72 聖名（`/kabbalah`）、古弗薩克盧恩×畢達哥拉斯靈數（`/runes`，含 3×3 十字／奧丁九界／圓形擲石布／古諾斯發音） |
| **05 · 典籍檢索** | 百科教育與工具總覽 | 全站逾百座古籍原典與 510 條術語／神煞百科速查（⌘K）、統一頂部導覽 `SiteMasthead`、活盤 52 題沉浸式儀式與白話張力詞庫、母子站 SSOT SEO×GEO（`src/lib/seoRoutes.ts` 統一同步所有公開主子站、78 張塔羅牌典頁與 `/wiki/[slug]` 百科文章至 `sitemap.xml`、`/llms.txt`、`/llms-full.txt`）、奇門・六壬・玄空羅盤（`/tools`） |
| **06 · 命理小工具** | 高流量造物工坊與電商入口 | 開運水晶手串工坊（`/crystal`）、東西合璧符印鎖屏與微刺青工坊（`/bindrune`）、萬字級康熙五格、反通膨新生兒與公司品牌命名工坊（`/naming`）、家居方位命卦八宅（`/home-direction`，免費四好方位白話標籤、完整宅盤報告規劃中） |
| **07 · 獨立子站** | 獨立入口、不進二十個工具導覽 | 《夜間營業》情境互動（`/night`，八字／紫微／占星三門 × 五幕連動 × 完整八章報告 × 分享圖卡與雨夜護照）、《夢境海關》情境互動（`/dream`，三路線接八字／占星×塔羅／易經×盧恩 × 夢境護照；與 `/night` 共用深夜戀愛養成 `public/shared/romance.js`）、小說《玄樞 起源》（`story.genshu.app`，書架與閱讀器） |

---

## 商業模式與平台演進藍圖（Commercial Ecosystem）

平台已確立**「純確定性引擎優先、暫時移除 AI 天機問事／LLM 串接」**之產品策略，聚焦於高信任度的古典原典運算與多元變現閉環：

1. **分級內容訂閱制（Freemium × Subscription）**
   - **免費探索層（Free）**：開放「全盤總論、基礎十脈排盤、朋友合盤基礎摘要、基礎小工具預覽」，最大化自然流量與口碑傳播。
   - **進階訂閱層（Pro / Master）**：解鎖全 20 卷深層原典解讀、完整 6×10 交叉論證、45 年 K 線與流年細批、高解析鎖屏／命名 PK 完整匯出，以及命理師專用客戶金庫與署名報告。
2. **認證命理導師媒合網（Mentor Marketplace，家教網模式）**
   - 當使用者閱讀總論或遭遇重大人生決策需要真人深度對談時，自然導流至站內「認證導師專區」——依專長流派（八字、紫微、西洋占星、塔羅、人類圖、姓名擇日等）分類媒合付費諮詢，平台提供預約分潤與標準化排盤底稿。
3. **命理小工具 × 實體電商（Tool-to-Commerce）**
   - 將高流量工坊直接串聯實體選物與客製化商品：開運水晶手串實物訂製、符印雕刻飾品／手機殼、新生兒精裝命名冊與實體典藏命書。
4. **IP 名人聯名與原生內容廣告（Native IP Co-Branding）**
   - 依循 `BRAND_CIS.md` 畫廊書腰規範，於章節分隔與小工具結果頁提供不破壞宋代侘寂美學的原生 IP 聯名橫幅與限定主題（如名人聯名符印、聯名水晶配色、專欄合作）。

---

## 技術規格與品質稽核（CIS v7.5）

- **技術棧**：Next.js `16.5.1`（App Router + Turbopack + Edge SWR Caching）+ React `19.1` + TypeScript `5.8`（`strict: true`）+ Tailwind CSS `4.3`（Oxide）+ Framer Motion `15`（Async `LazyMotion` `domMax` + `strict` 全站 `m.*` 零冗餘打包）+ Anime.js `5.1.0`（`animejs`，MIT 零依賴，動態 import 只進活盤 chunk 做星河曲線描繪與星點亮起，尊重 `prefers-reduced-motion`；Motion／Konva／gifenc 評估後不引入，理由見 `docs/DEVIATIONS.md`）+ Recharts `3` + Three.js `0.187` + Radix UI + `astronomy-engine`／`iztro`／`lunar-typescript`／`perfect-freehand`。
- **確定性引擎核心與潔淨分層**：零外部資料庫依賴、零 LLM 幻覺風險；核心分層為 `src/lib/utils/`（`mathCore`／`astroCore`／`ganZhiCore` 單一來源）、`src/lib/engines/`（含 `living-chart/` 計算命理子套件、跨派系衝突仲裁圖譜與四幕敘事整理引擎）、`src/lib/renderers/`（手串與古風印卡渲染層）與逾百座離線古典原典／實戰敘事資料庫（即時統計見 [`kbManifest.generated.ts`](./src/lib/data/kbManifest.generated.ts)）。
- **白話敘事 × 專業核帳並列與漸進式降噪介面**：總覽與交叉驗證透過頁內分頁與 `ProSignalTelemetryDeck` 同時兼顧一般讀者的零術語白話年度長信與專業命理師的高信噪比 `SIG-*` 核帳總表，並透過 `ProgressiveDrawer` 宣紙摺頁控制視覺密度。
- **視覺識別與字型規範（CIS v7.5）**：統一聚焦「**青瓷底（`#3A6D66`）× 白底（`#FFFFFF`/`#F7F2E8`）× 黑底（`#141311` × `#DFC79A`）**」純淨三大官方基底 LOGO（9 件核心 SVG ＋ 1080×1350 三基底分享印卡 ＋ A4 白底列印信頭 ＋ Master 黑金卷宗；`Cinzel` + `Cormorant Garamond` + `Noto Serif TC` + 自託管 `Erilaz` 古盧恩碑文字型，詳見 [`BRAND_CIS.md`](./BRAND_CIS.md)）。
- **沉浸式儀式與三靈獸陪伴打卡系統**：全站實裝 **玄小狐・樞小鶴・窯小猊** 57 款零白邊水彩動作圖（9 態含全新害羞連擊姿勢）、18 組宋窯器物向量徽章（`public/mascot/emblems/`）與零跨物種錯亂轉場引擎；APP 首頁內建「三靈獸各自獨立 5 階等級與專屬被動／摸摸頭心動連擊 Combo／閒聊話匣（45 則主題對話）／Lv.1 即解鎖分類『三靈小劇場』（36 齣）／36 句四時辰問候與零裁切內嵌語錄卡／餵點心／聽笑話（138 則）／一言籤（48 支）／御守錦囊・千年私房話／每日溫柔配額／三模式 Web Audio 定心儀式」與 14 日硃砂印曆、20 項成就解鎖系統（詳見 [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md)）。
- **隱私優先與單一雲端帳號**：生辰與占卜日誌預設採本機 `IndexedDB + localStorage` 雙軌留存，免註冊即可完整離線體驗；同時支援 **Supabase Auth（Google / Sign in with Apple / Email Magic Link + PostgreSQL RLS 金庫）** 跨端同步與 `DELETE /api/account/delete` 永久帳號刪除（並保留 Google Drive `appDataFolder` 個人備份相容），內建 `/privacy`、`/terms`、`/support` 雙平台上架合規專頁。

---

## 本機開發與驗證（需 Node.js >= 22）

```bash
# 1. 安裝依賴與本機開發
npm ci
npm run dev

# 2. 必跑驗證閘門（離線典籍稽核 + 塔羅題庫稽核 + 母子架構防漂移稽核 + 全套確定性／架構／CIS 回歸測試 + TypeScript 嚴格檢查）
npm run verify

# 3. 正式環境建置與 Playwright 20 路由跨裝置／雙主題實測
npm run build
npm run test:e2e
```

### 部署至 Vercel 與正式網域
- **正式主網域**：`https://www.genshu.app/`（建議於 Vercel Domains 設定 `www.genshu.app` 為主網域，並將裸域 `genshu.app` 308 永久轉址至 `https://www.genshu.app`）。
- 前往 [vercel.com/new](https://vercel.com/new) 匯入 `AioliaKnight/GENSHU` 即可自動部署（Node.js 版本請設為 `22.x`）。

#### 商業與網域環境變數
- `NEXT_PUBLIC_SITE_URL=https://www.genshu.app`（Canonical、OpenGraph、Sitemap 與 OAuth 回呼預設值已對齊此正式網域）
- `NEXT_PUBLIC_PAYWALL_MODE=enforced`（啟用正式訂閱制分級攔截；未設定時為開放體驗模式）
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_SECRET_KEY`（選用：接通 Supabase Auth Google／Apple／Email 登入、PostgreSQL RLS 雲端命造金庫與 `DELETE /api/account/delete` 自助刪除帳號）
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` / `AUTH_SESSION_SECRET`（選用：舊版 Google Drive `appDataFolder` 個人雲端備份還原相容模式）
- `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` / `ECPAY_MERCHANT_ID`（接入正式網頁金流；iOS / Android 原生版採官方商店內購）
- *(註：`OPENAI_API_KEY` 與「天機問事」LLM 串接已列為暫時停用／下線項目，核心產品全面回歸純確定性天文與古典原典推演。)*

- 敘事整理引擎、跨派系衝突仲裁圖譜與三層時間縱深架構規格：[`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`](./docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md)
- 書房三靈獸陪伴系統、宋窯器物圖檔與定心打卡成就規格：[`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md)
