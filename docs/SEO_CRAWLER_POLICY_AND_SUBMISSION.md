# SEO 爬蟲政策與搜尋引擎提交清單（批次 D，2026-12-23）

## 1. AI 爬蟲政策：要引用、不要訓練

GENSHU 希望被 AI 搜尋／問答引擎找到並引用（GEO），但不同意原典詞庫與編輯內容被收割為基礎模型訓練資料。各家廠商已把「搜尋引用」與「模型訓練」拆成不同的 robots.txt token，因此政策逐 token 設定，實作於 `src/app/robots.ts`。

### 放行（搜尋索引與使用者觸發抓取＝引用面）

| Token | 廠商 | 用途（依廠商文件） | 備註 |
| :--- | :--- | :--- | :--- |
| `OAI-SearchBot` | OpenAI | 讓網站出現在 ChatGPT 搜尋結果並附連結 | 封鎖它＝不在 ChatGPT 搜尋答案中出現 |
| `ChatGPT-User` | OpenAI | 使用者在 ChatGPT 提問時即時抓頁 | OpenAI 說明 robots.txt 規則可能不適用於它；列名以表態度 |
| `PerplexityBot` | Perplexity | Perplexity 搜尋索引與引用 | 廠商聲明不用於訓練基礎模型 |
| `Perplexity-User` | Perplexity | 使用者提問時即時抓頁 | 廠商說明通常忽略 robots.txt；列名以表態度 |
| `Claude-SearchBot` | Anthropic | 索引以提升 Claude 搜尋結果品質 | 封鎖可能降低 Claude 搜尋能見度 |
| `Claude-User` | Anthropic | 使用者向 Claude 提問時抓頁 | Anthropic 聲明遵守 robots.txt |
| `Applebot` | Apple | Spotlight／Siri／Safari 搜尋索引 | 訓練用途由 `Applebot-Extended` 另外退出 |

### 封鎖（模型訓練／訓練語料收割）

| Token | 廠商 | 用途 | 備註 |
| :--- | :--- | :--- | :--- |
| `GPTBot` | OpenAI | 抓取可能用於訓練基礎模型的內容 | 封鎖不影響 ChatGPT 搜尋（那是 OAI-SearchBot） |
| `ClaudeBot` | Anthropic | 抓取可能用於訓練模型的內容 | 注意：它不是搜尋爬蟲；搜尋是 `Claude-SearchBot`。舊版 robots 誤將其放行，本批修正 |
| `anthropic-ai` | Anthropic | 舊 token，廠商已停用 | 保守起見維持封鎖，以防復活；無實際流量預期 |
| `Google-Extended` | Google | 控制 token（非獨立爬蟲）：退出 Gemini 訓練與 Search 以外的 grounding | 取捨：同時退出 Gemini Apps／Vertex grounding；不影響 Google 搜尋、AI Overviews、AI Mode |
| `Applebot-Extended` | Apple | 控制 token（不抓頁）：退出 Apple 基礎模型訓練 | 不影響 Spotlight／Siri／Safari 搜尋出現 |
| `CCBot` | Common Crawl | 公開網頁語料庫，廣泛被用作訓練資料來源 | 依同一政策排除 |

### 一般規則收斂

- `User-agent: *` 與放行組只保留唯一有意義的 `Allow: /api/mcp`（在 `Disallow: /api/` 中開例外）；其餘公開路徑本就可抓，逐條列 Allow 是噪音，已移除。
- 維持 `Disallow: /api/`、`/login`、`/auth/`。
- 限制聲明：robots.txt 是禮貌協議而非存取控制；不守規矩的抓取者擋不住，`ChatGPT-User`／`Perplexity-User` 廠商亦明言可能不適用。政策表達的是授權意圖，不是技術保證。

來源（2026-12-23 查證，廠商文件經第三方彙整交叉確認）：OpenAI crawler overview、Anthropic crawler help article、Perplexity Crawlers docs、Google Google-Extended docs、Apple About Applebot、Common Crawl CCBot FAQ。

## 2. /home 索引裁決：noindex,follow + 移出 sitemap

- 裁決：`/home` 改 `robots: { index: false, follow: true }` 並自 `sitemap.ts` 移除；sitemap 總數 245 → **244 URL**（core 9 → 8）。`llms.txt` 同步移除 /home 連結（啟動器不是可引用內容）。
- 理由（不用 canonical 指向 `/`）：`/home` 是 PWA 啟動器（manifest `start_url: /home?source=pwa`），與 `/` 是不同畫面、不同功能；canonical 指向 `/` 是錯誤陳述，Google 可能忽略。noindex,follow 精確表達「這頁不要索引、但連結照爬」，且不稀釋首頁搜尋意圖。
- 不受影響：PWA 入口、manifest、App 內導航、OG 分享卡皆不變；使用者直接開啟 /home 完全正常。

## 3. Search Console／Bing 提交清單

狀態（2026-12-29 對齊）：Google Search Console 已有資源並於 2026-12-28 發出 robots.txt 封鎖通知（受影響頁清單待查）；sitemap 現行 **249 URL**（以 L0 快照為準，下方 244 為 2026-12-23 歷史數字）。Bing 提交未確認。

### 提交資訊

- 網站：`https://www.genshu.app/`
- Sitemap URL：`https://www.genshu.app/sitemap.xml`（現行 249 URL，以 L0 為準）
- robots.txt：`https://www.genshu.app/robots.txt`（已宣告 sitemap）

### Google Search Console（待 Lee）

1. 以 Lee 的 Google 帳號登入 Search Console，新增資源，建議選「網域」資源 `genshu.app`（涵蓋 www 與非 www）。
2. 驗證方式（擇一，需 Lee 動手，鬥鬥無 DNS／帳號權限證據）：
   - DNS TXT 驗證（網域資源必用）：在域名註冊商／DNS 服務商新增 Google 提供的 TXT 紀錄。
   - 或「網址前置字元」資源 `https://www.genshu.app/`，用 HTML 檔案／meta 標籤驗證（此法需改程式部署，選定後交鬥鬥實作）。
3. 驗證完成後：左側「Sitemap」→ 輸入 `sitemap.xml` → 提交，確認狀態「成功」且讀到約 249 個 URL（以 L0 為準）。
4. 「網址檢查」抽查 `/`、`/bazi`、`/wiki` 與一篇 wiki 文章，確認可索引；`/home` 應顯示 noindex（預期行為）。
5. 之後每月看一次「成效」與「索引建立 > 網頁」，留意「已檢索但未建立索引」是否異常增加。

### Bing Webmaster Tools（待 Lee）

1. 以 Microsoft 帳號登入 Bing Webmaster Tools。
2. 最快路徑：選「從 Google Search Console 匯入」一鍵帶入已驗證網站（需先完成上一步）；或手動新增 `https://www.genshu.app/` 並以 XML 檔案／meta 標籤／DNS 驗證。
3. 「Sitemaps」→ 提交 `https://www.genshu.app/sitemap.xml`，確認狀態成功。
4. Bing 索引同時餵給部分 AI 搜尋面，對 GEO 有加分，值得做。

### 完成後回報格式

Lee 完成後告訴鬥鬥：GSC 驗證方式與日期、sitemap 提交狀態與讀到的 URL 數、Bing 是否匯入。鬥鬥再把狀態寫回本文件，取代「未提交」。

## 4. 發布新鮮度檢核（每次大改版）

1. 新增或大改公開路由（新子站、首頁、情境頁）時，同批更新 `src/lib/seoRoutes.ts` 的 `SITE_RELEASE_LASTMOD`，不讓 sitemap 新鮮度落後內容。
2. 新路由須有專屬 `title`／`description`／OG，不沿用全站通用文案；上線後實抓頁面確認 meta 已生效。
3. `noindex` 頁（如 `/home`、`/login`）不進 sitemap；公開導流頁與站內曝光狀態須與產品公開決策一致，避免文件寫藏著、站內卻已露出。
4. 提交狀態（GSC／Bing）有變動就回寫 §3，不保留過期的「未提交」敘述。
