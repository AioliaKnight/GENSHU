# GENSHU · 天機玄樞

**人類原廠使用說明書｜東西十脈科學與古典交叉論證商業平台**  
*The Human Operating Manual — East-West Scientific & Classical Synthesis*

> **品牌核心宗旨**：命理不是宿命論的劇本，而是一本結合**天文曆法科學**與**千年古典實證**的「人類出廠使用說明書」。天機玄樞（**GENSHU**）將東方五脈與西方五脈置於同一套確定性運算座標中——透過比較東西方體系的**共通之處（原廠核心天賦）**與**矛盾張力（內在成長與心靈修煉題）**，幫助使用者更客觀地認識出廠設定、提升自我覺察與心靈層次。

> **文件與工程規範中心**：[品牌企業識別系統 (`BRAND_CIS.md`)](./BRAND_CIS.md) ｜ [系統架構白皮書 (`ARCHITECTURE.md`)](./ARCHITECTURE.md) ｜ [工程協作規範 (`CONTRIBUTING.md`)](./CONTRIBUTING.md) ｜ [AI 代理契約 (`AGENTS.md`)](./AGENTS.md) ｜ [版本更新日誌 (`CHANGELOG.md`)](./CHANGELOG.md) ｜ [環境變數範本 (`.env.example`)](./.env.example) ｜ [核心 Skill (`SKILL.md`)](./skills/mingli-unified/SKILL.md)

---

## 品牌四大支柱（Brand Pillars）

1. **天文曆法與確定性演算法（Astronomical Precision）**：採用秒級天文真太陽時（均時差 EoT）、台灣／中國大陸歷史夏令時自動校準、NASA VSOP87 星曆與牛頓迭代 88° 太陽弧，相同生辰 100% 重現一致盤面，零隨機話術。
2. **44 座歷代典籍原義考證（Classical Dialectics）**：結構化收錄《窮通寶鑑》《滴天髓》《三命通會》《紫微斗數全書》《周易》《增刪卜易》《Liber 777》等 44 座原典與白話敘事庫，每條判斷皆可追溯盤面證據鏈。
3. **東西十脈共通 × 矛盾交叉論證（East-West Comparison）**：東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（星盤、人類圖、塔羅、印度月宿、靈數盧恩）於六大人生維度同台計分，同步揭露「高共識天賦」與「跨派別分歧修煉場」。
4. **人類原廠使用說明書（Human Operating Manual）**：將專業命理轉譯為「出廠硬體規格、最佳運行環境、過熱警訊排錯、東西共通與矛盾修煉題」，堅持反宿命論、反恐嚇語彙稽核。

---

## 東西十脈引擎與核心模組總覽

| 命理體系 | 核心演算法與典籍資料庫 | 模組路徑 |
| :--- | :--- | :--- |
| **子平八字（九典精批）** | 秒級真太陽時＋歷史 DST 校正、《子平真詮》透干取格、《窮通寶鑑》120 調候、《三命通會》120 日時、《滴天髓》、40 神煞原典、袁天罡男女稱骨、45 年運勢 K 線 | `src/lib/engines/baziEngine.ts`<br>`src/lib/data/baziSixtyJiazi.ts` |
| **紫微斗數（南北合參）** | `iztro` 十二宮三方四正、空宮借星標記、北派 48 條飛星四化因果鏈、本命×大限×流年化忌疊沖、36 條古賦與 70 條宮星白話庫 | `src/lib/engines/ziweiEngine.ts`<br>`src/lib/data/ziweiSynthesisDB.ts` |
| **西洋占星・七政四餘・ACG** | NASA VSOP87 星曆、36 黃道十度、15 貝赫尼亞恆星、希臘歲運、七政四餘二十八宿、全球 23 城地理占星（ACG）與印度 27 月宿／Vimshottari 大運 | `src/lib/engines/natalChartEngine.ts`<br>`src/lib/engines/qizhengAndAcgEngine.ts` |
| **人類圖 × 基因天命** | 官方 `302.25°` Rave I-Ching 輪盤、牛頓迭代 88° 設計日、四箭頭生活變數（PHS／環境／視角／動機）、36 通道與 64 閘門三階頻率光譜 | `src/lib/engines/humanDesignEngine.ts`<br>`src/lib/data/geneKeys64DB.ts` |
| **偉特塔羅 × 3D 卡巴拉** | 78 張 1910 原典正逆位全庫、實圖三軸牌面互動、榮格光明／陰影雙面原型、10 大牌陣與 3D 卡巴拉生命之樹（Liber 777 × Gematria） | `src/lib/engines/tarotEngine.ts`<br>`src/components/panels/KabbalahTreeVisualizer.tsx` |
| **北歐盧恩 × 手串刺青工坊** | 24 枚古弗薩克符文（15 可逆／9 對稱）、Bindrune 合體符、生命靈數四大高峰與業力債、五行 × Liber 777 水晶手串配珠計算 | `src/lib/engines/runesEngine.ts`<br>`src/lib/engines/bindruneEngine.ts` |
| **京房六爻・梅花・大六壬** | 銅錢／報數／時間起卦、納甲六親六神、《周易》64 卦大象傳、《增刪卜易》16 鐵律、邵康節梅花易數與《大六壬指南》三傳 | `src/lib/engines/liuyaoEngine.ts`<br>`src/lib/data/daliurenCanonDB.ts` |
| **奇門遁甲與玄空陽宅羅盤** | 拆補定局時家轉盤奇門（81 剋應格局）、下元九運 24 山玄空 45 雙星、易經陽宅 64 卦名位診斷與手機羅盤 Live HUD | `src/lib/engines/qimenLiveEngine.ts`<br>`src/lib/engines/yangzhaiGuaEngine.ts` |
| **東西三脈深度合盤工作台** | 八字喜用互補 × 10 天干 × 12 地支夫妻宮 × 紫微 48 宮四化互飛 × 西洋七星 28 組比較盤、全維度／伴侶／事業三視角獨立計分與常態校準模型 | `src/lib/data/compatibilityNarrativeDB.ts`<br>`src/components/panels/CompatibilityStudioPanel.tsx` |
| **人類原廠手冊・十脈驗證・MCP** | 人類原廠使用說明書（`HumanManualCard`）、八字四參合定用（`BAZI_SIHE`）、6×10 交叉驗證熱力矩陣、盤面證據鏈、MCP 2026 統一端點（`/api/mcp`）、健康檢查（`/api/health`）與伺服器典籍 API（`/api/kb`） | `src/lib/brand.ts`<br>`src/lib/mcp/manifest.ts` |

---

## 商業化產品矩陣與技術架構

| 方案分級 | 目標受眾 | 核心商業價值 |
| :--- | :--- | :--- |
| **探索入門版（Free）** | 大眾自我探索者 | 人類原廠出廠規格卡、全盤總論、東西十脈排盤、前 3 維交叉驗證、44 座原典速查（⌘K） |
| **深度覺察版（Pro）** | 面對職涯／財務／關係轉折的個人用戶 | 完整 6 維東西共通與矛盾論證、三年戰略藍圖、45 年運勢 K 線、三脈深度合盤、7 日擇吉與無限問事 |
| **顧問旗艦版（Master）** | 命理師、諮詢師、心靈教練與工作室 | 專業工作台模式、客戶命造 CRM、自訂工作室署名 PDF、Markdown／JSON 命書匯出與商業 API 擴充 |

- **技術棧**：Next.js `16.5.1`（Turbopack）+ React `19` + TypeScript + Tailwind CSS `4.3` + Framer Motion `15`。
- **隱私與合規**：本機 `IndexedDB + localStorage` 雙軌加密留存，免註冊不外流；內建 Stripe／綠界 ECPay／Binance Pay 結帳端點與反宿命論免責條款。

---

## 本機開發與驗證（需 Node.js >= 22）

```bash
# 1. 安裝依賴與本機開發
npm ci
npm run dev

# 2. 必跑驗證閘門（44 座典籍稽核 + 35 項確定性回歸測試 + TypeScript 嚴格檢查）
npm run verify

# 3. 正式環境建置
npm run build
```

### 一鍵部署至 Vercel
前往 [vercel.com/new](https://vercel.com/new) 匯入 `AioliaKnight/mingli-studio` 儲存庫即可完成自動部署（Vercel Node.js 版本建議設為 `22.x`）。

#### 商業環境變數（Vercel Project Settings → Environment Variables）
- `NEXT_PUBLIC_PAYWALL_MODE=enforced`（啟用正式收費攔截；未設定時為商業演示沙盒模式）
- `OPENAI_API_KEY`（選填：啟用「天機問事顧問」LLM 增強回答）
- `STRIPE_SECRET_KEY` / `ECPAY_MERCHANT_ID` / `BINANCE_PAY_API_KEY`（接入正式金流）
