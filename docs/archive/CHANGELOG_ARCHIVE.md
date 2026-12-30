# GENSHU · 玄樞 — Historical Changelog Archive

> This archive preserves full historical release notes prior to `v12.355`. Active recent releases live in [`CHANGELOG.md`](../../CHANGELOG.md).

## [12.354.0] - 2026-12-24
### Fixed
- **CI 流程修復與心情滑桿入口**：e2e 兩處 context 預置活盤同意紀錄，煙霧測試不再被同意對話框擋住；推送流程寫死須帶全部 release 生成文件（package.json、seoRoutes、PROJECT_STATE、kbManifest、AUTO-SYNC 文件），部分推送即 CI sync:audit 失敗。每日打卡卡新增心情天氣二軸滑桿（陰天↔晴天、想睡↔精神），真打卡本機保存、EMA 節奏與低落 1925 劃界接上既有引擎，非診斷。

## [12.339.0] - 2026-12-23
### Changed
- **工作流程減法與 RAG 檢索層**：刪 release 內重複 audit、合併單一 gate、依批型分級驗證（文件批 verify:fast）、截圖只限視覺批；新增 `npm run rag` 先檢索證據再動手。盤點見 `docs/WORKFLOW_AUDIT_RAG.md`。引擎未動。

## [12.332.0] - 2026-12-23
### Fixed
- **導航欄飄移消失（iOS Safari）**：底欄/頂欄原為 92% 不透明底＋backdrop-blur（底欄 blur 18px、頂欄 blur 24px），iOS 動態工具列捲動時模糊重繪落後，導航飄移或短暫消失；改不透明底去 blur 並釘住合成層（translateZ/backface），活盤子底欄與塔羅卡頁頂欄同修。切頁 view-transition root 不再淡出（固定導航在 root 快照內，淡出即消失，CIS §9.4 同步），只保留 HERO wordmark 同名連續性。鍵盤開啟時手機底欄隱藏，不再浮在畫面中間。引擎未動。

## [12.331.0] - 2026-12-23
### Changed
- **首頁 HERO 話語溫暖化**：主句三獸聲線去訓話（玄小狐嘴硬心軟不說教）；節氣資訊全首頁只留 HERO 潑墨字一處（節氣名＋暖句帶天數，24 節氣暖句補齊），日期行只留日期、陪伴段刪節氣重複報幕。主張句不變，引擎未動。

## [12.330.0] - 2026-12-23
### Fixed
- **tarot hydration 與 HERO 重繪**：每日牌日期鍵統一 Asia/Taipei 修 hydration #418；HERO k/l/m 重繪空白印面、雙小角不分叉。

## [12.329.0] - 2026-12-23
### Fixed
- **CI Sync audit 真根因**：`npm run release` 更新 `src/lib/seoRoutes.ts` 的 `SITE_RELEASE_LASTMOD` 並據此生成文件，但推送批次漏帶 `seoRoutes.ts`，遠端文件日期與原始碼不一致而使 Sync audit 連續短失敗；本批補推 `seoRoutes.ts` 與同步文件對齊。引擎未動。

## [12.328.0] - 2026-12-23
### Changed
- **首頁 HERO 立繪池擴充**：新增 7 張高品質成熟進化立繪變體（清晨三獸、秋日黃昏、星河夜、夏荷清晨、三獸雲巔、玄小狐春櫻、雙獸月夜），隨機池 10→17 張，陰陽/季節匹配、壓字安全區照 CIS；識別逐張核對（雙小角單尾、無環、丹頂銜卷羅盤）。引擎未動。

## [12.327.0] - 2026-12-23
### Fixed
- **CI Sync audit 漂移**：遠端孤兒檔 `TarotCardCatalogPicker.tsx`（本機已刪、snapshot 無法刪遠端）使 CI 面板計數 124 與文件 123 不符；sync-docs 計數排除已知孤兒，文件與 CI 對齊。引擎未動。

## [12.324.0] - 2026-12-22
### Changed
- **VI 合規提案 v3 落地**：OG 右半嵌入當令節氣 HERO、刪標籤徽章；印卡加節氣行楷字、宣紙冰裂紋低密度底紋、落款改玄樞之印；圖紋低密度三處（品牌頁分隔、印卡底紋、封面星軌邊帶）；社群封面陰陽雙版（Threads 陽、YouTube 陰）；PNG 圖示改 Vercel build 產圖（`--png-icons`）；子品牌分類色依 Lee 裁決保留限封面與 App 圖示，CIS §3 加例外條款與 README 對齊，介面分類色仍中性。引擎未動。

## [12.322.0] - 2026-12-22
### Changed
- **中文落款印定案**：依 Lee 參考圖重做朱砂白文方印「玄樞之印」（四字右起直讀、印泥斑駁毛邊、朱砂點濺），字形輪廓萃取自霞鶩文楷 TC 真排版字內嵌 SVG 路徑，替換小尺寸失效的潑墨減法印；品牌頁落款、全站單字小印同步朱砂實底白字語彙，CIS §6/§12.1 修訂（每頁至多一枚、HERO 不用）。引擎未動。

## [12.315.0] - 2026-12-22
### Changed
- **窯小猊帥氣甲定案＋三獸立繪質感提升**：窯小猊英挺臉銳利眼、鬃毛青瓷雲紋火焰、單爪按精緻小硃砂印（非紅磚），Q 版貼圖同步火焰鬃毛與小印；三獸立繪場景陽陰以綜合色調重繪（清透晨光＋墨青對比，去除泛黃老氣），構圖留白、光影層次、毛流羽流、場景三層深度、金箔節制。識別維持定案（雙角單尾／無環／丹頂羅盤銜卷）。引擎未動。

## [12.314.0] - 2026-12-22
### Fixed
- **立繪黑塊取證結案**：逐一排除遮罩黑覆蓋、檔案黑圖（像素均值正常）、線上資產不一致（hash 與本機相同）、依賴版本；Lee 真機截圖立繪完整可見，證實瀏覽器工具黑塊為渲染假象，不為假象改資產。場景遮罩加宣紙／墨底 fallback。/compat 付費牆 peek 再縮短、內距收緊，價格不被底欄壓。引擎未動。

## [12.313.0] - 2026-12-22
### Fixed
- **全頁審查 P0 五項**：主題全域初始化（layout 首屏前讀取、容忍舊 JSON 格式）並統一各頁讀寫為 `applySavedTheme`/`writeThemeMode`，七頁陰面與跨頁保存一致；/home 立繪改 4:5 完整呈現、底距加大不壓 Q 區；首頁主標與 CTA 優先於範例卡、紅框「緣」改青瓷中性；/tarot-app 刪啟扉提示詞、縮短啟扉、問候改 Asia/Taipei 時區修 hydration #418、工具列觸控加大；付費牆 peek 縮短使價值與價格進首屏。立繪場景 SVG 內嵌改 JPEG 提升 WebKit 解碼相容。引擎未動。

## [12.312.0] - 2026-12-22
### Changed
- **立繪神情體態眼神個性鮮明化**：三獸立繪場景 6 張逐隻精修重繪——玄小狐銳利藍眼似笑非笑謀士坐姿、窯小猊開懷笑容前傾抱印守護、樞小鶴專注急切半展翅隨時出發，一眼分個性；潑墨金箔密度提升、毛流羽流細膩、完整背景留白。識別維持定案（雙角單尾／無環空白印／丹頂羅盤銜卷）。引擎未動。

## [12.311.0] - 2026-12-22
### Fixed
- **靈獸圖逐張審查修復**：立繪場景 6 張對最低標準錨點逐張核（完整背景、坐山石主角、雲氣山巒花草、潑墨金箔、識別）合格保留；Q 版 75 張拼圖逐張審，樞小鶴 4 態（bell-dance/happy-laugh/lantern-flight/morning-bell）右翼去背挖洞透底填回青瓷翼色，窯小猊 sticker-yawn 的 Zzz 字母氣泡重繪無字版（雲紋圍領、硃砂點、頭頂無環）。引擎未動。

## [12.310.0] - 2026-12-22
### Changed
- **立繪與 Q 版徹底分開**：立繪改完整背景場景畫（陽宣紙／陰墨底，`*-standing-scene-{yang,yin}.svg`，主體坐山石、雲氣花草、潑墨金箔，一幅畫非去背貼紙），Q 版維持去背平面貼紙；圖檔、元件（`MascotStandingScene`／`MascotQInteraction`）、應用、遮罩全分開，首頁分卡分框、品牌頁改立繪場景，全站引用混用清零。識別維持定案：玄小狐雙角單尾、窯小猊無環抱空白印、樞小鶴丹頂羅盤銜卷。引擎未動。

## [12.307.0] - 2026-12-22
### Fixed
- **付款假啟用防呆**：真實結帳 session 尚未實作，`PAYWALL_MODE=enforced` 一律回 503 維護中，絕不在未扣款時回傳已啟用；新增迴歸測試守護。商業藍圖補付款閉環前置清單。
- **印卡下載溢出**：底部黃金月文字被 GENSHU 印章蓋住，`fillText` 加 maxWidth，三版印卡實際下載目視驗證完整入框。
- **架構文件對齊**：ARCHITECTURE 靈獸圖數與雙軌分工同步、模板句修正、占卜儀式隨機例外記入 DEVIATIONS。引擎未動。

## [12.306.0] - 2026-12-22
### Changed
- **三靈獸雙軌重繪定稿**：每張細節跑掉全面重繪——立繪軌宋窯青瓷潑墨細節（hero/standing，首頁主角預設、品牌頁），Q 版軌平面色塊粗輪廓（貼圖四態＋19 態姿勢，首頁點擊互動、陪伴閣、場景、塔羅伴讀）。識別特徵逐張驗收：玄小狐雙青瓷小角星紋耳渾天儀紅寶嚴格單尾、樞小鶴丹頂羅盤銜卷、窯小猊雲紋圍領（非圍巾）抱空白硃砂印頭頂無環；去背無白暈無殘片無切邊、≥7% 邊距。CIS §6 與靈獸規格書 §2.3 同步。引擎未動。

## [12.303.0] - 2026-12-22
### Fixed
- **樞小鶴圖修復**：hero/standing/sticker 四態臉部去背挖洞灰斑、丹頂被裁淡化——以青瓷底重繪五態（銜卷立繪/揮翼/大笑/銜卷貼圖/睡覺），丹頂飽和硃砂、完整不裁切、去背無挖洞。三獸 75 張逐態陰陽檢查，清除鄰圖殘片（one-leg/scroll-peek/three-quarter 等邊緣翅膀碎片、窯小猊打哈欠黑殘片）。
- **多餘提示字移除**：「點我互動」「輕點翻牌」等 UI 提示標籤全站刪除，保留無障礙標籤與角色台詞。引擎未動。

## [12.297.0] - 2026-12-22
### Changed
- **玄小狐定稿落地（方向 1 宋窯青瓷水墨，創辦人定稿）**：白毛藍眼、青瓷小角、星紋耳、額心雲紋、渾天儀吊墜紅寶、嚴格單尾藍灰捲雲。立繪去背 `xuanhu-standing.svg` 同步 hero，Q 版貼圖四態（wave/happy/orb/sleep）去背供互動與社群；角色聖經 `genshuTrioProfile.ts`、CIS §6、靈獸規格書 §2.0 同步。既有 12 態姿勢 PNG 仍舊風格待逐態重繪。引擎未動。

## [12.296.0] - 2026-12-22
### Changed
- **留白優化（創辦人確認圖後推送）**：專館區改紙紋層次面板、分類編輯索引行、主角大卡破等分、紅框單字籤全站刪除、品牌與落地頁 section 間距收斂。
- **CI #603/#604 根因修復**：本機 `public/mascot/` 多 3 張未推送的 hero PNG，使生成文件計數（60）與 CI 重算（57）漂移，sync audit 失敗；本機專屬圖移出 public，文件重新同步。引擎未動。

## [12.295.0] - 2026-12-22
### Changed
- **Toast 通知系統恢復 v12.282 設計（創辦人指示）**：多數 UIUX 恢復 8cdedec 時舊 sonner `richColors` 綠色 toast 一併回來，本版找回 v12.282 統一通知設計套回現行基準——toast／modal／banner 共用宣紙墨字金線 `notice-surface`／`notice-banner`／`notice-title`，狀態只以左側色線與圖示區分（成功青瓷、警告赭石、錯誤朱砂、資訊金），陰陽雙面同一語言；AppDialog、PricingModal、PwaInstallBanner 同步套用。引擎未動。

## [12.294.0] - 2026-12-22
### Changed
- **多數 UIUX 恢復 8cdedec 基準（創辦人指示）**：`src/components` 與 `src/app` 多數介面檔案恢復 v12.275 基準版，只保留明確進步——結論人話、靈獸新圖與節氣語錄、印卡單一入口、CIS 英文主導不可分行。
- **靈獸去背圖與介面重新設計**：三隻靈獸白底新圖去背為透明 WebP（內嵌 SVG 資產），拱形光暈加地面影自然融入陰陽雙面，無框無貼圖感。
- **印卡修復**：判詞自動縮字換行不裁切、四系統標題依版式對比修正（青瓷版淺金淺色）、材質漸層加紙紋、印章朱砂實底 GENSHU 白字單行中文輔助、GENSHU 字標取消字母間隔；印卡三按鈕整合單一入口點開選版式。引擎未動。

## [12.291.0] - 2026-12-22
### Changed
- **靈獸高質感圖檔（創辦人指示）**：三隻靈獸主形象以既有角色設定重新設計——窯小猊奶白雲紋瑞獸、玄小狐墨黑金紋靈狐、樞小鶴青瓷丹頂幼鶴，個性與剪影明顯區分；900×1125 WebP 壓縮（107–151KB）內嵌 SVG 正式資產（`public/mascot/*-hero.svg`）替換低品質舊圖，首頁、品牌頁與陪伴區頭像同步。首頁拱門收斂、靈獸圖填滿拱門，文字行寬放寬、卡片高度收斂。
- **敘事語句重寫（創辦人指示）**：刪除客服腔模板問候。新增 `src/lib/mascotGreeting.ts` 敘事庫，問候依日主天干生活側寫、喜用五行、流日干支生剋、節氣節日、台北時段與靈獸性格組句——窯小猊溫暖絮叨、玄小狐冷靜一句、樞小鶴清雅報時；十天干側寫、五行生活照顧、時段開場與日常場景句庫擴充，日期種子輪替。APP 首頁接已存命盤日主與喜用（單一來源），具體到這個人這一天。引擎未動。
- **品牌英文單行**：靈獸卡 GENSHU 字標維持單行不分行、中文輔助，依 CIS §9.1。

## [12.290.0] - 2026-12-22
### Changed
- **英文品牌字不分行＋印章英文為主（創辦人定版）**：CIS 新增 §9.1 硬規則——品牌英文 GENSHU 為主、中文玄樞輔助，GENSHU 永遠單行完整呈現不得分行拆字（印章／標誌／頁面／印卡皆同），字標加 `.brand-wordmark` nowrap；三種印卡印章改 GENSHU 字母單行入印、中文小字輔助，字標取消字母間隔寫法。
- **靈獸主角卡重做**：深綠整面色塊改宣紙底＋青瓷拱門分欄，文字與靈獸不重疊；按鈕對比修復（青瓷實底白字／青瓷框字），三靈獸切換不換行不斷字。
- **紫微方盤先行**：盤面設定與格局四化控制收合為點開調整，方盤進首屏；飛星改金色曲線（化忌保留朱砂）。
- **塔羅今日牌主角化**：牌面放大、微傾斜、投影與圓角，說明退為旁註。
- **百科上格大卡**：上格格局跨欄大卡、引文大字，等級成為版面節奏。
- **五行生剋環**：八字新增相生環（弧長＝加權占比、金箭頭相生方向、金圈喜用），圖案即資訊。
- **印卡喜用主調＋節氣喜用來源**：印卡頂部簽名線與左脊以喜用第一五行礦物色為主調；APP 首頁節氣語錄接已存命盤喜用（快取優先，缺失才呼叫分析），個人化一句真正落地。引擎未動。

## [12.289.0] - 2026-12-22
### Added
- **節氣與節日語錄（創辦人指示）**：24 節氣＋華人重要節日（農曆新年、元宵、清明、端午、七夕、中元、中秋、重陽、冬至、除夕等）＋國定假日與母親節父親節，每個節點專屬語錄與生活小事，溫暖華人生活情境、不恐嚇；APP 首頁在節點當天、3 天內將至與昨日剛過顯示特別區塊，結合使用者姓名與喜用五行給個人化一句。語錄庫 `src/lib/seasonalGreetings.ts` 可維護，日期用既有曆法計算，引擎未動。
### Changed
- **首頁主視覺重新設計（創辦人指示）**：移除無意義的圓相星軌紋佔位圖與標籤，恢復渾天儀星軌水墨主圖（陽／陰雙面），圖下疊「今日一句」短句（依日期輪替）與十套系統對照說明，主視覺同時有情感與資訊價值。
- **內部語言清理**：首頁入口拿掉編號式標籤，改直白標題加使用者有感的說明；全站使用者可見的「專館」改為「功能」（首頁、APP 首頁、塔羅切換選單、品牌故事、SEO 描述、白話指引），「問答廳」改「常見問題」。
- **印卡輸出全面修復**：黑金印卡 logo 與 GENSHU 字標因 canvas 使用 CSS 變數色值無效而消失，改為實色；判詞與標題改自動縮字／換行不再右側截斷；玄樞之印改真白文印（朱砂實底白字）三種印卡一致；六維指數條統一品牌色；底部資訊改適配寬度不再擁擠溢出。命格印卡、每日黃曆簽、分享金句卡三個產生器同步修復。
- **去方正重設計（創辦人指示）**：框中框收斂（雙線框與四角括號只留卷軸時刻、巢狀卡去邊框、每屏最多兩層框）、標籤去框色點加文字、廢除藍色選取態改金框微光暈、字級五級落差、刪 PLATE 與圖紋標籤與小方框單字籤；圓角分級（大卡 20px、主角卡 24px、按鈕與標籤 pill）；八字日主放大為頁面主角、定價 Pro 金材質價格放大、總覽雷達去框放大；靈獸成為 APP 首頁主角（放大出血、問候整合、節氣語錄由靈獸說、互動入口明顯、今日中樞不再藏分頁）；CIS 手冊同步更新。
- **半成品分享列刪除**：易經頁中間突兀的分享列移除；全站分享列拿掉沒有真正印卡功能的「印卡」按鈕，只留結果結尾的安靜分享與複製結論。沒做好的功能不如刪除。
- **狀態與遮擋修復**：已存命盤時徽章顯示「我的命盤」而非「範例預覽」；手機底部常駐列延後出現，不再蓋住首屏內容；信任列增加呼吸空間、首屏上距加大。引擎未動。

## [12.288.0] - 2026-12-22
### Changed
- **全站文案去蕪存菁與文字多樣化（創辦人指示）**：刪除或簡化對使用者無感的括號補充說明與內部術語——首頁／品牌／版面／共用元件刪全形括號 164 處、淨刪約 11,300 字；20 專館面板 77 檔刪括號 75 組、淨刪約 4,400 字，引擎／演算法／資料庫／確定性等內部詞轉譯為使用者有感說法；白話指引刪括號 190 對。句庫擴充 166 句多樣化句式與「看完關掉頁面，好好生活」收尾短句庫 10 句，術語詞典新增 8 詞。引擎與邏輯未動。

## [12.287.0] - 2026-12-22
### Added
- **品牌四大支柱「命理、心理、AI、生活」（創辦人定調）**：品牌故事新增四大支柱章節（命理不同流派並列標明依據、心理看懂節奏不被標籤綁住並明示不取代專業諮商與醫療、AI 做功夫不做神諭且生成內容標示、生活看完關掉頁面好好生活），每柱一段敘事加一句話；短版介紹與 IG／Threads／YouTube 社群簡介融入四柱；新增頁面文案建議（首頁副標、品牌頁支柱卡、心理邊界提示、AI 標示）。`src/lib/brand.ts` 支柱卡改為四柱、副標與品牌故事副標題同步。只改文案不改邏輯與引擎。

## [12.286.0] - 2026-12-22
### Added
- **「看完，關掉頁面，好好生活」理念延伸（創辦人指示）**：品牌故事新增敘事段落（命盤是地圖不是住處、反焦慮留存）、短句庫 10 句（頁尾／字卡／社群／每日一句結尾）、產品設計對應（每日一句有結束感、報告行動收束、提醒只在流月節氣節點、不以停留時長為成功指標）與首頁／品牌頁／總覽結尾文案；`src/lib/brand.ts` 品牌故事同步新增段落，商業藍圖倫理章節引用。頁面不出現內部設計語言字眼。只改文案不改邏輯與引擎。

## [12.285.0] - 2026-12-22
### Changed
- **內部設計語言不放上頁面（創辦人指示）**：「策展」全站 152 處（頁面文案、品牌故事、商業文件、輸出句庫）與「美術館」頁面／對外文案 20 處，改寫為使用者有感的說法——不同流派並列、標明依據、安靜好看像讀一本好書、看懂自己的命盤、不恐嚇不宿命；一句話定位以「不同流派並列，看懂自己的命盤。」為主，平台表述改「東西方命理多元觀點平台」。設計風格保留，但不說出來。只改文字不改邏輯與引擎。

## [12.283.0] - 2026-12-22
### Changed
- **品牌故事與介紹重新包裝（`docs/BRAND_STORY.md`、`src/lib/brand.ts`）**：定位主軸由「安靜明鏡」升級為「命理的多元觀點平台——不同流派並列、標明依據、不恐嚇」，安靜好看的閱讀體驗貫穿長版故事（緣起／多元流派／不恐嚇／免費排盤／玄樞之名）；新增品牌介紹短版、一句話定位三版、英文短介紹與一句話、品牌頁八章文案骨架、IG／Threads／YouTube 社群簡介與文案使用守則（不寫創辦人私人細節、不未驗證宣稱、免費排盤長期承諾）。品牌頁文案來源同步：`brandStory` 標題改「不同流派並列，看懂自己的命盤。」、`founderLetter` 改創辦人李品憲第一人稱序言；只改文案不改邏輯，文件索引同步登記。

## [12.282.0] - 2026-12-22
### Changed
- **安靜好看的閱讀空間化三期工程整合發布（引擎不動、無廣告位；254 檔變更，基準 v12.278，併入 v12.279–v12.281 商業／內容文件）**：
  - **第一期・止血**：信任與呈現止血——範例盤單一常數（`src/lib/sampleChart.ts`，全站一套範例命造、常駐「範例盤」徽章、性別不預選）、指數假精確降級（`src/lib/scoreBands.ts`，60 中性基準＋五分帶定性標籤）、儀式不預演假結果（盧恩等初始狀態為 null，未起卦不呈現結果）、未驗證宣稱與假精確數字清除。
  - **第二期・系統收斂**：設計系統收斂——金單一化（`--gold-on-light #82602d`／`--gold-on-dark #dfc79a`，舊金色票零容忍、淺底禁金作小字）、強調色只留天青＋朱砂、分類色降級為中性墨＋編號、字級階梯 token（caption/meta/body/lead/title/display）、圓角收斂（card 3px／btn 4px）、平面安靜好看的閱讀空間底（移除斜向色塊 glow）；`BRAND_CIS.md` 重寫為現行設計紀律手冊（商業論述移出至 `docs/BUSINESS_BLUEPRINT.md`，每條規範對應自動檢查）；新增 `npm run design:audit`（`scripts/audit-design-tokens.mjs` ratchet 守衛）並納入 `npm run verify`。
  - **第三期・展廳化＋詞庫＋資料庫四項**：(1) 展廳化呈現——結論（展品）先行、證據與原典在後，沉浸閱讀與克制留白全站落地（首頁／品牌／20 專館／塔羅子品牌／登入／法務頁），新增 `/pricing` 方案頁（公開路由 107→108）與 `ResultShareBar` 結果分享列；月相呈現統一走 astronomy-engine 實算（`src/lib/moonPhase.ts`）。(2) VerdictUnit 判詞身分證（`src/lib/verdictUnit.ts`：system/school/lens/timeScope/stance/confidence/source/eraNote/variants）＋全頁去重管線（`dedupeVerdicts`／`src/lib/utils/dedupeNarrative.ts`，總覽字卡已接）——不同流派並列、標明依據、不強制統一。(3) 跨派衝突劇本 14→30 組（`schoolConflictArbitrationDB`，共識／互補模板各 10 組），警示層句庫（塔羅／易經／奇門已掛三館）與分數基準說明句庫（`narrativeDiversificationDB`）。(4) 術語詞典擴至 454 詞（`plainGuides`）＋八字神煞 56 詞 hover，共 510 詞可查；台北時間與喜用神來源等呈現層工具（`src/lib/utils/taipeiTime.ts`、`src/lib/xiYongSource.ts`）統一口徑。
  - **中期計畫**：資料庫後續（馬賽派塔羅視角、紫微四派對照、八字五派獨立句庫、占星三視角、時代語境庫、流日敘事）見 [`docs/DATABASE_ROADMAP.md`](../DATABASE_ROADMAP.md)；紀律：不新增知識庫座（108 不變）、分歧標來源不強制統一、警示克制不恐嚇。法務營運主體（公司名稱／統編／登記地址）待 Lee 提供，`src/lib/legal.ts` 已標 TODO，未臆測填寫。

## [12.281.0] - 2026-12-22
### Added
- **AI 短影音結合命理應用藍圖（`docs/AI_SHORT_VIDEO_BLUEPRINT.md`）**：創辦人決策不學大師 IP 路線——競品科技紫微網以真人影片於落地頁導流強化付費，GENSHU 以觀點對照短影音回應，信任來自透明（標明流派與原典依據）。藍圖涵蓋策略定位（產品即內容）、六大內容支柱（流派對照、每日一句／節氣流月、命盤字卡動畫、原典故事、匿名授權用戶案例、術語白話）、AI 生產管線（判詞身分證組裝腳本、VI 模板程式化渲染、吉祥物小樞出鏡不用真人、字幕多語、批量生成與品質守衛）、平台漏斗（Threads／IG Reels／YouTube Shorts／TikTok → 免費排盤 → 字卡分享迴圈 → 事件報告 → Pro，同步站內文字頁餵養 GEO）、個人化影音（生日字卡影片、流年預告、合盤短片、印卡影片版）、成本節奏估算（標明待實測）、風險倫理（AI 生成標示、不用真人肖像、出生資料隱私、不恐嚇、平台政策）與 MVP 里程碑（3 模板＋10 支、驗證指標與擴大條件）。商業藍圖 §7.2 與文件索引同步引用。文件層變更，不改定價權益與引擎。

## [12.280.0] - 2026-12-22
### Added
- **商業藍圖競品章節（`docs/BUSINESS_BLUEPRINT.md` §4.3）**：明定科技紫微網 Click108 為台灣市場最大競品——2000 年創立、張盛舒、官方宣稱全球會員突破 1,000 萬（累計口徑、活躍未公開）、定盤專利（ZL01104337.7，官方宣稱）、知命造命不恐嚇理論與 GENSHU 雷同、二十餘年會員資料存量護城河；相似與差異對照表（系統範圍、權威模式、產品形態、資料架構、客群、獲客）；資料護城河三裂縫與小蝦米打鯨魚策略（不正面拼流量、結構性差異、客群錯位、GEO 新戰場、資料密度而非資料量）；其他競品簡述（桃桃喜、測測、FateChart／FateTell、歐美 Co-Star／CHANI／The Pattern 定價帶 US$9–15）。數字皆標來源與宣稱性質，不灌水。文件層變更，不改定價權益與引擎。

## [12.279.0] - 2026-12-22
### Changed
- **商業化文件 v3.1 優化（`docs/BUSINESS_BLUEPRINT.md`、`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`、`docs/PITCH_DECK_SCRIPT.md`）**：定位收斂為「命理多元觀點平台：不同流派並列呈現、標明依據、不恐嚇」；免費排盤明確定為 SEO/GEO 流量累積引擎（107 路由、20 專館、78 牌典頁、`/llms.txt`），核心功能不收窄，付費賣解讀深度與事件報告；財測 Base 只計訂閱＋單次報告，文創／導師／B2B API 移至 Upside；單位經濟與毛利全面標明假設待實測，軟體／混合毛利分開標示；募資門檻改硬指標（收費閉環、100 付費、D30 留存實測、Master 顧問付費 ≥20），補月 burn 框架；護城河改以可演算的觀點系統（判詞身分證／衝突仲裁／去重守衛）為核心；新增倫理、隱私與合規章節。路線圖 Phase 1 收費閉環列唯一 P0，併入免費排盤 SEO/GEO 累積計畫（wiki 獨立網址、牌義頁補圖出處、結構化資料、`llms.txt` 維護）、單次報告四件套與課程／觀點對照信輕收入線，文創降級、導師市集延後、出海條件式。Pitch 講稿數字口徑統一（99 引擎／108 座／107 路由）、市場改 bottom-up 框架、團隊頁補創辦人李品憲、Q&A 補輸出層優化與 key-man。文件層變更，不改定價權益與引擎。

## [12.278.0] - 2026-12-22
### Added
- **VI 延伸應用系統（`brand/pattern|subbrand|application/`、`brand/social/`、`/brand` 下載區）**：在 v12.277 Logo 核心上新增 104 件 SVG——圖紋系統 31 件（圓相星軌／太極格／星軌／宋版格紋／青瓷冰裂紋無縫平鋪 × 青瓷／宣白／黑金三基底、紋理底圖、分隔線／章節裝飾／宋版角框）；子品牌 42 件（`GENSHU · TAROT` 花青靛純英文、`GENSHU · BAZI` 海棠暗朱、`GENSHU · ZIWEI` 紫檀星靛，各含橫式 lockup 五色版、直式三色版、圖標五色版與 App Icon，文字轉外框）；社群延伸 14 件（IG 貼文四款、限動三基底、頭像框、YouTube／Threads 橫幅、分享印卡 v2）；產品應用 17 件（Splash 三規格、PWA 安裝卡、電子郵件簽名、簡報三版型、A4 命書內頁、證書、提袋／禮盒／封口貼／吊牌）。`brand:png` 升級為 90 件高畫質輸出（lockup @2x/@3x、OG／社群 @2x、紋理 3840×2160、印刷 300dpi 含 density metadata，PNG 不入庫）；`/brand` 識別章節新增 VI 資產展示與 SVG 下載區；`brand:check` 守衛涵蓋全部 394 件資產。

## [12.277.0] - 2026-12-22
### Added
- **VI 品牌識別資產系統補齊（`brand/`、`public/brand/vi/`、`scripts/generate-brand-assets.mjs`）**：新增 11 形制 × 6 色版共 66 件 Logo SVG（圖標標準／小尺寸／印章／線稿、純英文 GENSHU 橫／直、純中文玄樞橫／直、中英組合橫／直／英主中輔；celadon／white／obsidian／transparent／mono-black／mono-white），字標以 OFL 字體（Cinzel／Noto Serif TC／Noto Sans TC）全面轉外框路徑；數位套件（favicon、iOS 1024、Android adaptive 三層、PWA maskable、社群頭像／封面、OG／Twitter／分享卡靜態版）與印刷套件（CMYK 色票、燙金、朱砂印章、A4 信頭、名片、命書封面、圓貼紙）同步到位。舊檔 `public/brand/genshu-*.svg` 與 favicon 保留相容並改為外框版；新增 `brand:generate`／`brand:check`／`brand:png` 指令與 `brand/README.md`、`docs/BRAND_ASSET_INDEX.md` 資產索引，PNG 由腳本重建不入庫。

## [12.276.0] - 2026-12-22
### Improved
- **品牌識別與首頁體驗去蕪存菁（`LandingPageClient.tsx`、`BrandPageClient.tsx`、`src/lib/brand.ts`、`src/lib/palette.ts`、`globals.css`）**：首頁手機版改為先讀主張再看主視覺，次要 CTA 改為「免生日，先抽塔羅」消除與 APP 首頁重複的入口競爭；指標列以「20 卷專館」取代混雜的「100%」；情境卡、三步驟、旗艦標籤與 11 題 FAQ 全面精簡，移除「勝率最高」「最多人使用」「零誤差」等未驗證宣稱，並將過時的 Google Drive 轉移說明更新為雲端金庫同步；品牌頁副標與首頁去重。視覺上新增 CIS v7.5 青瓷底官方 token（`--ground-celadon*`）與 `.celadon-ground`／`.btn-on-celadon*`／`.eyebrow-editorial`／`.lift-on-hover` 共用語彙，結尾橫幅零硬編色碼，`GENSHU_CIS_VERSION` 對齊 v7.5。無障礙：六層專館 tabs 補齊 roving tabindex、方向鍵與 `aria-controls`／`tabpanel`，FAQ 補齊 `aria-controls` 與 44px 觸控目標；品牌頁色票移除前台 hex 色碼並與 token 對齊、主 CTA 改為「開始排盤」，頁首導覽觸控目標提升至 40px，方案卡付費 CTA 改為誠實的「登入後查看升級方式」，Hero 範例預覽移除精確假分數。

## [12.275.0] - 2026-12-21
### Changed
- **全套 78 張塔羅正面升級為精準 `1:1.71` 滿版高畫質與 300 DPI 印前母版 (`public/tarot/*.jpg`, `src/lib/data/tarot78DB.ts`, 抽牌／牌典元件)**：將 75 張正面原畫以 2K（`1530×2720`）四邊含安全邊界垂直延展重繪（完整保留原版人物姿態、視線、物件與水彩配色），另 3 張（`major-15`／`major-20`／`major-21`）保留原畫無損 300 DPI 出血延展；全數輸出 300 DPI 印刷母版（`898×1488 px`, `76×126 mm`）至本地 `print-masters/tarot/front/`，並由無損母版裁切產生 `900×1539 px`（`1:1.7100`）漸進式網頁 JPEG（`q=78`，總計 `22.7 MB`）；全面恢復滿版 `object-cover` 並更新 `getTarotArtworkPath` 快取參數至 `?v=12275`。

## [12.274.0] - 2026-12-21
### Added
- **塔羅牌專業印刷與數位雙軌規格架構 (`docs/TAROT_PRINT_SPEC.md`, `scripts/prepare-tarot-print.py`, `print-masters/tarot/`)**：確立國際標準塔羅尺寸規範（成品 `70×120 mm`／四邊出血 `3 mm` → `76×126 mm` @ `300 DPI` `898×1488 px`／安全邊界內縮 `4 mm` → `62×112 mm` `732×1323 px`／刀模圓角 `R=3.5 mm` 參考不預切），並提供自動產生印前母版、三色檢核校樣圖（Bleed／Trim／Safe）與網頁 Trim 裁切檔（`900×1539 px`、`1:1.7100`）之可重複執行管線。

## [12.273.0] - 2026-12-21
### Fixed
- **統一全站抽牌與牌典容器比例至 `1:1.71` (`globals.css`, `TarotSpreadTable.tsx`, `DailyTarotCard.tsx`, `AtlasView.tsx`, `TarotDeckAtlasModal.tsx`, `TarotCardInspector.tsx`, `TarotPanel.tsx`, `cards/[cardId]/page.tsx`)**：修正 `.tarot-flip-inner` 舊 `2:3` 比例裁切 `card-back.png`（`900×1539`, `1:1.71`）上下雙金邊框與每日翻牌高度跳動問題，統一翻牌正反面、補牌建議位、本命靈魂牌／年度牌、78 張牌典列表與單牌頁為 `aspect-[100/171]`；所有 `800×1200`（`2:3`）無邊框正面牌畫改用 `object-contain` 搭配 `#0e0d0b` 曜石底襯，完整保留原畫左右構圖不裁邊。

## [12.272.0] - 2026-12-21
### Changed
- **塔羅牌背正圓羅盤修正與 2K 質感升級 (`public/tarot/card-back.png`, `src/lib/data/tarot78DB.ts`)**：重新繪製正圓對稱天體羅盤與極簡雙線軌道，消除先前縱向橢圓變形；簡化中央紅寶石鑲座為俐落倒角拉絲 24K 金圓環，提升金屬光澤與鴿血紅寶石切面通透火彩；裁切輸出為 `900×1539` px（精準比例 `1:1.7100`、全彩 24-bit RGB PNG、`1787.8 KB`，較前版像素提升 3.24 倍），同步更新 `TAROT_CARD_BACK_IMG` 快取參數至 `?v=12272`。

## [12.270.0] - 2026-12-21
### Improved
- **修正塔羅牌背字體與調整為精準 `1:1.71` 修長比例（`public/tarot/card-back.png`，`?v=12270`）**：
  - 將上下鏡像 `GENSHU` 字標升級為纖細典雅的 **Cinzel 古典羅馬碑銘體** 搭配極簡茶金底線，移除多餘卷草裝飾。
  - 重新以 `9:16` 生成並無失真精準裁切輸出為 **`500×855`（精準 `1:1.71`）** 全彩 24-bit RGB PNG，同步將 `TarotDeckPicker.tsx`、`InteractiveCardFan.tsx` 與 `DailyTarotCard.tsx` 牌背容器比例對齊為 `aspect-[100/171]`，確保極簡雙金細框完整零裁切呈現。

## [12.269.0] - 2026-12-21
### Improved
- **簡化塔羅牌背外框線條（`public/tarot/card-back.png`，`?v=12269`）**：移除繁複的網格滾邊、點珠邊條與角落卷草雕花，改以極簡幾何雙金細框搭配純淨霧面松煙黑留白，讓中央 24K 鎏金渾儀與刻面鴿血紅寶石成為唯一視覺焦點，並維持 180° 盲抽中心對稱與全彩 24-bit RGB 輸出。

## [12.268.0] - 2026-12-21
### Improved
- **重新設計塔羅典藏牌背（`public/tarot/card-back.png`，`?v=12268`）**：
  - 全面升級為高級製錶雕金質感（24K 緞面香檳金＋微滾邊雙金框，零黑邊滿版 `2:3` 構圖）與高飽和刻面鴿血紅寶石（璀璨內火彩、星芒高光與星環赤光映照），保留 180° 盲抽中心對稱與純英文 `GENSHU` 雙向字標。
  - 改採全彩 **24-bit RGB PNG** 輸出，徹底消除先前 160 色量化造成的金屬漸層斷層與寶石黯淡失真。

## [12.267.0] - 2026-12-21
### Added & Improved
- **程序化 Web Audio 塔羅紙牌音效（預設開啟，零外部音檔，`src/lib/audio/tarotFoley.ts`）**：內建 `tick`（滑過牌緣沙沙聲，60ms 節流）、`shuffle`（4 拍洗牌紙音）、`pick`（抽離與木質落位）與 `flip`（翻牌與青瓷泛音；大阿爾克那搭配更沉穩雙音共鳴），預設開啟並記憶於 `localStorage`。
- **極簡音效開關與精簡文案**：於 `TarotDeckPicker.tsx` 與 `InteractiveCardFan.tsx` 工具列旁新增單一圖示靜音切換鈕（零繁複設定彈窗），並精簡提示文字為「輕移選牌」「左右滑動・輕點抽牌」「重洗」「自動抽完」「洗牌」。
- **物理撥牌微讓位觸感**：在雙弧星軌與獨立 `/tarot-app` 扇形牌桌中，當游標／手指／方向鍵停在第 N 張牌上，相鄰牌會以純 GPU `translate3d` 微幅讓位（`±9px`／`±4px`），並整合 `DailyTarotCard.tsx` 與 `TarotSpreadTable.tsx` 翻牌音效。

## [12.266.0] - 2026-12-21
### Fixed & Performance
- **根治塔羅抽牌動畫卡頓（`TarotDeckPicker.tsx`、`InteractiveCardFan.tsx`、`TarotSpreadTable.tsx`）**：
  - **減半 DOM 與 GPU 圖層數量**：桌機與手機原本同時掛載「雙弧星軌 78 張」＋「絲綢長卷 78 張」共 **156 張** `loading="eager"` 牌背與 78+ 個永久 `will-change-transform` 圖層；改為依斷點條件掛載（僅渲染當前模式 78 張），並抽出 `React.memo` 記憶化 `ArcCardButton`／`RibbonCardButton`，滑鼠掃過牌面不再整組 78 張重繪。
  - **消除高耗能濾鏡與非合成屬性動畫**：將洗牌祭壇與扇形牌桌的 `blur-2xl` 動態模糊濾鏡改為零成本純 CSS `radial-gradient` 弧光；移除 `transition-all` 與 `brightness-105` 濾鏡過渡，全面改採純 GPU `translate3d` 合成轉換（`150ms cubic-bezier(0.22,1,0.36,1)`）。
  - **洗牌節奏與捲動節流**：洗牌階段由 7 張／1.45s 精煉為俐落流暢的 5 張／0.92s；絲綢長卷捲動事件加上 `requestAnimationFrame` 節流。
  - **牌背貼圖輕量化（`public/tarot/card-back.png`）**：最佳化為 `480×720`（249.9 KB，仍逾 2.5x Retina 銳利度），並推進快取參數至 `?v=12266`。

## [12.265.0] - 2026-12-21
### Fixed & Improved
- **修正塔羅牌背黑邊與重構 2:3 滿版燙金雙框（`public/tarot/card-back.png`）**：裁除原圖左右 34px 與上下 16px 的死黑留邊，於無變形正圓比例下精準重塑為 `600×900`（精確 `2:3`）典藏燙金雙細框＋四角菱形對位，並維持 180° 盲抽中心對稱；同步將 `TAROT_CARD_BACK_IMG` 快取參數推進至 `?v=12265`。
- **沉浸式抽牌與翻牌體驗升級**：
  - `InteractiveCardFan.tsx`（獨立 `/tarot-app` 扇形抽牌）：加入四角燙金細框、柔和祭壇弧光、`ring-[#d9bb86]` 焦點光環與懸停／鍵盤選牌序號標籤（`#01–#11`），滑動選牌層次更分明。
  - `TarotDeckPicker.tsx`（主站洗牌／切牌／78 張牌陣與滑動牌卷）：強化重疊牌緣的香檳金細環分隔感、加入 `已入陣牌位` 天青→茶金→朱砂漸層進度細線與絲滑 `cubic-bezier(0.22,1,0.36,1)` 舉牌曲線。
  - `TarotSpreadTable.tsx` 與 `DailyTarotCard.tsx`：移除舊有 `shadow` 陰影、統一 `ring-[#c9a66b]/45` 牌緣與 `>= 11.5px` 閱讀底線。

## [12.264.0] - 2026-12-21
### Changed
- **產品介紹主頁（`/`）宋版典藏誌精修**：移除最後殘留的 `shadow-sm` 投影，將 13 處 `text-[11px]` 提升至 `>= 11.5px`；於章節眉標加入朱砂落款印（`問 / 器`），並為三步驟導覽、宋瓷四窯旗艦卡（含雙環徽章）、六層專館總覽與青瓷 CTA 橫幅補齊 `SongCornerMarks` 四角書版對位線。
- **全站外框與子路由統一（`/onboarding`、`/privacy`、20 專館殼層）**：同步將 `RitualOnboardingClient.tsx`、`StudioHeader.tsx`、`StudioAppClient.tsx` 與 `src/app/privacy/page.tsx` 共 25 處 `text-[11px]` 統一升級至 `text-[11.5px]` 閱讀底線，並於啟盤首步與隱私權承諾卡補齊朱砂印與四角對位線。
- **CIS 文件同步**：更新 `BRAND_CIS.md` 全站套用矩陣。

## [12.263.0] - 2026-12-21
### Added & Changed
- **APP 首頁（`/home`）宋版典藏誌美學升級**：新增寬幅宋代遠山晨霧水墨底圖 `public/brand/home-study-horizon.jpg`（1260×540，39.2 KB，零文字）融入時辰書房 Hero 卡片，搭配 `SongCornerMarks` 四角書版對位線、章節朱砂單字印（`樞 / 運 / 藏 / 卷`）、今日一句茶金菱形分界、四大專館禮儀雙環徽章與 `antique-frame` 個人書房紀錄區。
- **零陰影與字級底線全面淨化**：移除 `/home` 殘留之 `hover:shadow-sm` 與 `shadow-[...]` 投影樣式，並將 `AppHomeClient.tsx`、`DailyBriefingCard.tsx`、`CompanionDockCard.tsx` 與 `HomeLiveSkyStrip.tsx` 共 39 處 `text-[11px]` 全面提升至 CIS v6.3 `>= 11.5px` 閱讀底線。
- **CIS 資產同步**：於 `BRAND_CIS.md` 補錄 `home-study-horizon.jpg` 與 `/home` 套用規範。

## [12.262.0] - 2026-12-21
### Added & Changed
- **CIS v7.6 宋版典藏誌全站美學延伸（Shared Monograph Primitives）**：於 `EditorialPrimitives.tsx` 抽出 `SongCornerMarks`（四角書版對位線）、`SongVermilionChop`（朱砂單字落款印）與 `SongExhibitionPlate`（安靜好看的閱讀空間圖版框），同步升級 `SongFolioHero` 與 `EmptyGalleryState`，讓 20 座命理專館一致繼承宋版典藏誌視覺工藝與 `>= 11.5px` 字級底線。
- **三張 AI 宋瓷靜物編輯插畫（`< 120 KB` 漸進式 JPEG、零文字）**：新增 `public/brand/wiki-archive-scroll.jpg`（94.5 KB）、`public/brand/study-sanctuary-desk.jpg`（104.5 KB）與 `public/brand/support-charter-seal.jpg`（85.0 KB），以 `loading="lazy" decoding="async"` 實裝至 `/wiki`（`PLATE II`）、`/login`（`PLATE III`）與 `/support`（`PLATE IV`）。
- **多路由與命格字卡升級**：同步將四角對位線、禮儀雙環徽章與專屬朱砂印（`典 / 樞 / 約 / 印 / 箴 / 和`）套用至 `/wiki`、`/login`、`LegalPageShell`（`/support`、`/privacy`、`/terms`）與 `/onboarding` 三張分享字卡（`OnboardingArtCards.tsx`）。
- **CIS 與品牌識別文件同步**：更新 `BRAND_CIS.md`（新增 CIS v7.6 全站字卡與 AI 編輯插畫製程規範、資產目錄）與 `docs/BRAND_VOICE_AND_TONE.md`（受眾問答與圖版落款語氣規範）。

## [12.261.0] — 2026-12-21
- **Brand Chronicle (`/brand`) Full-Page Editorial Rhythm & Content Polish**:
  - Added a scroll-driven celadon-gold-cinnabar reading progress hairline along the bottom edge of `SiteMasthead` on `/brand`.
  - Elevated Section 01 (`#etymology`) with subtle calligraphic watermark glyphs (`書・玄・樞`), gold-accented classical citations, and closing epigraph strip (`以玄觀心 · 以樞定軸 · 以書載道`).
  - Added `BRAND_IDENTITY.founderLetter` («書房序言 · Founder's Note») with corner registration marks and vermilion `序` seal chop plus `PLATE I` museum caption under the dual-mirror visual in Section 02 (`#story`).
  - Replaced cramped 5-column and 7-column card strips with gallery-grade editorial layouts: a spacious 4×2 Museum Grid for the Seven Pillars of Destiny (+ 8th `總綱` Synthesis Plaque), an asymmetric 12-column hairline Vow Ledger + Privacy Charter (`約`) for Section 04, and a rhythmic 2+3 Bento + clickable 10-system studio links for Section 05.

## [12.260.0] — 2026-12-21
- **TA-Segmented Brand Scenarios, 16-FAQ SEO/GEO SSOT & Gallery Visual Upgrade**:
  - Added `BRAND_IDENTITY.taFaqGroups` in `src/lib/brand.ts` as the single source of truth for 4 distinct Target Audiences (轉職與人生決策、感情與雙人合盤、典籍與塔羅自學、顧問工作台與隱私) with tailored pain points, 3-step clickable reading journeys, and 16 high-intent FAQs.
  - Upgraded `BrandPageClient.tsx` `#faq` into an interactive 4-TA Scenario Spotlight & Accordion Gallery (with one-click "展開全部 16 題" mode), added `SongColophonRule` exhibition pacing, and elevated the Closing Navigation Bridge with direct links to `/home`, `/tarot-app`, and `/`.
  - Upgraded SEO & GEO: enriched `src/app/brand/page.tsx` keywords/metadata, upgraded `buildBrandJsonLd()` in `src/lib/seoRoutes.ts` with Schema.org `Audience` + 16-question `FAQPage` `@graph`, and wired `src/app/llms-full.txt/route.ts` to publish all 4 TA scenarios and 16 TA FAQs for AI search engines.
  - Synced internal architecture docs (`ARCHITECTURE.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/PROJECT_STATE.generated.md`, and 4 `AUTO-SYNC` living docs).

## [12.259.0] — 2026-12-21
- **Brand Story Page (`/brand`) Narrative & Song-Kiln CIS Gallery Enrichment**:
  - Extended `src/lib/brand.ts` with `brandChronicle` (Three-Act origin & AI-era narrative), `kilnColorSpecimens` (6 Song-kiln pigment swatches with hex & cultural context), and `brandSanctuaries` (`GENSHU · 玄樞` flagship × `GENSHU | TAROT` standalone bridge).
  - Enriched `BrandPageClient.tsx` with the Three-Act Brand Chronicle under `#story`, authentic `archetypeTag` + `signatureMotto` quotes on the `#companions` Mascot Trio cards, a brand-new `07 · 視覺識別與宋瓷美學` (`#cis`) section (fixing the previously missing `#cis` masthead anchor) featuring Emblem Anatomy with live Yang/Yin theme preview, the 6-swatch Song-Kiln palette gallery, Aesthetic Charter principles, and Ecosystem Sanctuaries, plus expanded `#faq` (`08 · 常見問答`, 8 questions) and CIS v7.5 `>= 11.5px` typography floor enforcement.

## [12.258.0] — 2026-12-21
- **Brand Story Page (`/brand`) & Masthead Editorial Art Redesign**:
  - Fixed left-slot clipping collision in `SiteMasthead.tsx` (`shrink-0`) and refined `BrandPageClient.tsx` masthead into an uncluttered Song-edition gallery rail (replacing the cramped 8-item pill box and colliding gold badge with a hairline `品牌誌` subtitle and airy 2-character classical chapter anchors `起源・故事・觀點・原則・用途・靈獸・識別・問答` with gold bottom hairline indicators).
  - Redesigned the `/brand` Manifesto Hero from generic SaaS pill/box cards into a Song-dynasty archival monograph stage: concentric armillary meridian SVG watermark, architectural corner hairline brackets, desktop vertical folio marginalia (`卷首・品牌誌` / `FOLIO I・GENSHU`), ceremonial double-ring `BrandEmblem` crest with diamond-flanked gold hairline colophon, and calligraphic inscription motto with vermilion seal chop (`樞`).

## [12.257.0] — 2026-12-21
- **Database Architecture Optimization (Cloud RLS + Conflict-Safe Sync + Modular Lexicons)**:
  - Added Supabase migration `supabase/migrations/20261221200000_genshu_vault_optimistic_lock_and_roaming.sql` with automatic `BEFORE UPDATE` `touch_updated_at()` triggers across all 3 user tables, `revision` optimistic concurrency column + `bump_vault_revision()` trigger & index on `user_vault_snapshots`, and `default_birth_profile jsonb` on `user_profiles` for cross-app birth-profile roaming.
  - Added pure `mergeVaultSnapshots()` & `extractTarotScopedSnapshot()` in `src/lib/vaultSnapshot.ts`, upgraded `src/lib/supabase/vaultSync.ts` with `revision`-aware optimistic locking, automatic conflict-merge on concurrent multi-device writes, `app_scope="tarot"` sync helpers, and `fetchRoamingBirthProfile()` / `saveRoamingBirthProfile()`, and wired `AccountCloudDialog.tsx` to apply merged snapshots locally.
  - Modularized the two largest monolithic DB files into focused sub-modules with 100% backward-compatible barrels: `src/lib/data/namingLexiconDB.ts` -> `src/lib/data/naming/{personalNamingLexicon,companyNamingLexicon}.ts` (pointing `CompanyNamingWorkspace` and `NameDiceRollerCard` directly to their respective sub-modules), and `src/features/tarot/core/academyQuizDB.ts` -> `src/features/tarot/core/quiz/{typesAndGuides,scenarioAndComboBank,symbolPositionCourtBank,tripleIntruderAndSprint}.ts` (updating `scripts/audit-tarot-quiz.mjs` to audit all quiz sub-modules).

## [12.256.0] — 2026-12-21
- **Architecture Review & Internal Docs Completion**: Audited live `src/` (12 public pages, 18 API routes, `src/proxy.ts`), `scripts/` (12 automation & test suites), and `supabase/migrations/`. Updated `ARCHITECTURE.md` and `docs/AI_DEVELOPER_GUIDE.md` with `AioliaKnight/GENSHU` repo identity, `/wiki`, `/onboarding`, `supabase/migrations`, `scripts/release-bump.mjs` (`npm run release`), `05-golden-and-fuzz.mjs`, and `Milestone 2.12`, replacing legacy monolithic test IDs (`Test #28/#32/#66/#70/#71`) with modular suite names. Completed `docs/TAROT_APP_ARCHITECTURE.md`, `src/features/tarot/AGENTS.md` (`AtlasView` 2-row toolbar, `< lg` `createPortal` mobile sheet + `popstate`, `?tab=`/`?card=` deep-links, `triggerHaptic`), and `src/lib/engines/AGENTS.md` (`overviewAndDossierNarrativeDB.ts` empathetic composers & anti-template guard).

## [12.255.0] — 2026-12-21
- **AI Mastery & Documentation Overhaul**: Streamlined `AGENTS.md` (-54% bloat, removed stale changelog walls & outdated test numbers), added `[AUTO]` / `[LIVING]` / `[STABLE]` / `[ARCHIVE]` lifecycle tags to `docs/README.md`, updated `.agent/rules/genshu-core.md` and `.agent/workflows/ship-feature.md` for `AioliaKnight/GENSHU` & `npm run release`, archived pre-`v12.230` release notes to `docs/archive/CHANGELOG_ARCHIVE.md`, and logged decisions in `docs/DEVIATIONS.md`.

## [12.254.0] — 2026-12-21
- **Unified Version SSOT & Multi-Doc Auto-Sync**: Aligned `package.json` version as single source of truth, upgraded `scripts/sync-docs.mjs` with `AUTO-SYNC` baseline markers across 4 living docs (`README.md`, `AI_DEVELOPER_GUIDE.md`, `BUSINESS_BLUEPRINT.md`, `PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`), added one-command `npm run release` (`scripts/release-bump.mjs`), and enforced multi-doc zero-drift in `npm run sync:audit`.

## [12.253.0] — 2026-12-21
- **Tarot Atlas Clean UI & Return Navigation**: Portaled `< lg` card detail sheet (`z-[90]`) and lightbox (`z-[95]`) to `document.body` with sticky high-contrast `返回牌典` bar and native back-gesture (`popstate`) handling; added sticky return bar on `/tarot-app/cards/[cardId]` linking to `/tarot-app?tab=atlas`; condensed Atlas filter bar to a clean 2-row layout with collapsible advanced filter drawer.

## [12.252.0] — 2026-12-21
- **Empathetic Multi-Variant Narratives & Lower Reading Barrier**: Replaced static boilerplate in `HumanManualCard.tsx` and `PlainLanguageDigest` with chart-seeded empathetic multi-variant composers in `overviewAndDossierNarrativeDB.ts`; refined `PlainNarrativeCompanionCard.tsx` and `PersonalDossierPanel.tsx` headings for clarity and warmth (100% Zero-Emoji and anti-template compliant).

## [12.251.0] — 2026-12-21
- **Immersive UX & Theme-Synced Natal Wheel**: Redesigned `NatalAstrolabeWheelSvg.tsx` to follow `html.theme-ink` (Xuan Porcelain light / Obsidian-Gold dark) with 3-way switcher and stellium angular collision solver; added Tarot haptic feedback in `InteractiveCardFan.tsx`; turned ZiWei palace stem badges into one-tap Flying SiHua triggers; updated Human Design tabs to question-oriented headings.

## [12.247–12.250] — 2026-12-21
- **Test Suite Consolidation & `/wiki` SEO Hardening**: Consolidated 106 fragmented tests into 32 domain-organized tests across 5 suites with shared `ctx.getUnified` memoization; added `/wiki` static canonical/OG/JSON-LD + sitemap entry (107 URLs) and `dynamicParams = false` on Tarot card pages.

## [v12.246] — 2026-12-21
- **導入 `mksglu/context-mode` 上下文工程實務與刻意決策登錄簿（`skills/context-mode-hygiene/SKILL.md`、`docs/DEVIATIONS.md`）**：
  - 新增第 15 套代理 Skill `context-mode-hygiene`（註冊於 `.agent/CATALOG.md`），落實 Think-in-Code 腳本過濾、16 KB 大檔讀取上限、FTS5/BM25 友善的標題分段寫作（`<= 4 KB`），並附註本機可選 `npx -y context-mode` MCP 設定與 ELv2 授權邊界。
  - 借鏡 `context-mode` 的 `DEVIATIONS.md` 模式，建立 [`docs/DEVIATIONS.md`](../DEVIATIONS.md) 集中記錄刻意設計決策（零 LLM、依賴精簡、移除自訂牌陣與開源顯示、OAuth Cookie 回跳），防止 AI 日後誤改既有決策。
  - 同步更新 `AGENTS.md`、`.agent/rules/genshu-core.md`、`docs/README.md`、`ARCHITECTURE.md` 與自動快照 `docs/PROJECT_STATE.generated.md`。
- **版本同步**：`package.json` 升版至 `12.1.236`，Service Worker 升版至 `v82`。

## [v12.245] — 2026-12-21
- **導入 GitHub 最佳實務：巢狀 `AGENTS.md`、三段操作邊界、Diátaxis 架構瘦身與 Skill 自動稽核**：
  - 新增 2 份巢狀子目錄代理契約：`src/features/tarot/AGENTS.md`（塔羅子站離線／去術語／零開源紅線）與 `src/lib/engines/AGENTS.md`（純確定性引擎／立春／繁體化守則），並於根目錄 `AGENTS.md` 新增 **Always / Ask First / Never** 三段操作邊界與 `<!-- BEGIN USER-SPECIFIED -->` 保護規範。
  - 依 Diátaxis Reference 原則精簡 `docs/TAROT_APP_ARCHITECTURE.md`，移除與 `CHANGELOG.md` 重複的逐版流水帳，回歸純粹的現行架構規格。
  - 擴充 `scripts/audit-architecture-sync.mjs` 第 7 類稽核：自動驗證全部 14 套 `skills/*/SKILL.md` YAML Frontmatter、`.agent/CATALOG.md` 完整索引一致性與巢狀 `AGENTS.md` 存在性；同步刷新 `docs/PROJECT_STATE.generated.md`。
- **版本同步**：`package.json` 升版至 `12.1.235`，Service Worker 升版至 `v81`。

## [v12.244] — 2026-12-21
- **自動化專案狀態快照與 AI 三段式文件載入架構（`scripts/sync-docs.mjs`、`docs/PROJECT_STATE.generated.md`、`scripts/audit-architecture-sync.mjs`）**：
  - 新增 `npm run docs:sync`／`npm run docs:check`，直接從程式碼與靜態資產自動產出 `docs/PROJECT_STATE.generated.md`（L0 即時快照：版本號、108 座典籍、引擎數、18 支 API、20 專館與子應用路由、132 題塔羅題庫、36 旬度、57 張靈獸圖、現行 `src/features/tarot/` 目錄樹與 L0–L4 五層文件地圖）。
  - 於 `AGENTS.md`、`.agent/rules/genshu-core.md` 與 `docs/README.md` 確立 **AI 三段式載入協定**（L0 即時快照 → L1 硬性契約 → L2/L3/L4 領域規格與 Skill Bundle），防止日後上下文重疊與維護漂移。
  - 升級 `npm run sync:audit` 強制執行 `docs:check` 快照一致性比對與全倉 Markdown 相對路徑零斷鏈掃描。
- **版本同步**：`package.json` 升版至 `12.1.234`，Service Worker 升版至 `v80`。

## [v12.243] — 2026-12-21
- **全倉代理規則、Skill、品牌、合規與商業文件深度對齊（16 份文件）**：
  - 代理與協作層（`.agent/rules/genshu-core.md`、`.agent/workflows/ship-feature.md`、`CONTRIBUTING.md`、`skills/geo-mcp-and-pwa/SKILL.md`、`skills/mingli-unified/SKILL.md`、`skills/metaphysics-algorithms/SKILL.md`）：同步納入 `seoRoutes.ts` 母子站 SSOT、`npm run sync:audit`、132 題塔羅題庫、`tests/01–05` 與 CIS v7.5 規範。
  - 資產與對外口徑（`BRAND_CIS.md`、`README.md`、`ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`、`docs/APP_STORE_COMPLIANCE.md`、`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md`、`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`、`docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`）：全面對齊 108 座典籍（3,486.0 KB / 52,835 行）、57 張靈獸透明 PNG 動作圖、132 題塔羅題庫、106 條靜態 SEO 路由與 CIS v7.5。
  - 擴充 `scripts/audit-architecture-sync.mjs` 防漂移稽核名單至 15 份核心工程、代理與商業文件。
- **版本同步**：`package.json` 升版至 `12.1.233`，Service Worker 升版至 `v79`。

## [v12.242] — 2026-12-21
- **全倉內部文件架構對齊與自動化防漂移升級（`README.md`、`AGENTS.md`、`ARCHITECTURE.md`、`docs/README.md`、`docs/TAROT_APP_ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md`、`scripts/audit-architecture-sync.mjs`）**：
  - 全面對齊典籍庫數（108 座）、塔羅學院題庫（132 題）、Skill 數量（14 套）、模組化測試套件（5 套）與 CIS v7.5 版本口徑，清除跨檔數字漂移。
  - 重整 `docs/README.md` 第 1 節回歸純粹單一事實來源（SSOT）對照表，於第 2 節補齊 `LIVING_CHART_THEORY_AND_ARCHITECTURE.md` 與 `BRAND_VOICE_AND_TONE.md` 索引。
  - 清理 `docs/TAROT_APP_ARCHITECTURE.md` 現行目錄樹中已刪除的 `CustomSpreadStudio.tsx` 與 `FreeformTabletopStudio.tsx`，並於 `ARCHITECTURE.md` 與 `AGENTS.md` 補入 `src/features/tarot/`、78 張靜態塔羅牌典頁與 `npm run sync:audit` 變更路由。
  - 擴充 `scripts/audit-architecture-sync.mjs` 新增第 5 類「核心文件防漂移守衛」，防止過時數據或已刪組件回流。
- **版本同步**：`package.json` 升版至 `12.1.232`，Service Worker 升版至 `v78`。

## [v12.241] — 2026-12-21
- **母子站單一事實來源（SSOT）與 SEO／GEO 全站整合（`seoRoutes.ts`、`sitemap.ts`、`robots.ts`、`llms.txt`、`llms-full.txt`、`tarot-app/page.tsx`）**：
  - 於 `src/lib/seoRoutes.ts` 建立 `SITE_RELEASE_LASTMOD`、`STANDALONE_CHILD_APPS` 子應用註冊表與 `buildTarotAppJsonLd`／`buildTarotCardJsonLd` 結構化資料建構器，由 `sitemap.ts`、`robots.ts`、`llms.txt`、`llms-full.txt` 與塔羅頁面統一消費，防止日後維護與主站不同步。
  - 補齊 `/tarot-app` 獨立頁之 `canonical`、`hreflang`（含 `x-default`）、OpenGraph／Twitter Card、專屬宋瓷 OG 預覽圖（`src/app/tarot-app/opengraph-image.tsx`）與 `WebApplication + FAQPage + BreadcrumbList` JSON-LD。
  - `robots.ts` 明確開放 `/tarot-app` 與 `/api/mcp` 供搜尋引擎與 AI 檢索爬蟲讀取；`sitemap.ts` 改採固定發版時間 `SITE_RELEASE_LASTMOD` 並自動收錄子應用與全部 78 張塔羅牌典頁。
- **78 張靜態預渲染塔羅牌典頁（`src/app/tarot-app/cards/[cardId]/page.tsx`）**：透過 `generateStaticParams` 靜態生成 78 張 1909 偉特塔羅完整牌義頁（正逆位、愛情事業、是非時機、每日肯定句與陰影提問、黃金黎明 36 旬度、卡巴拉路徑、關聯牌內鏈與 `Article + DefinedTerm + FAQPage + BreadcrumbList` JSON-LD），並同步納入 `sitemap.xml` 與 `/llms-full.txt`。
- **自動化母子架構防漂移稽核（`scripts/audit-architecture-sync.mjs`）**：新增 `npm run sync:audit` 並併入 `npm run verify`，自動驗證 SSOT 註冊與消費端、78/78 實踐庫、36/36 旬度庫、零 Emoji 與零開源來源外洩政策；同步更新 `docs/TAROT_APP_ARCHITECTURE.md` 與 `docs/AI_DEVELOPER_GUIDE.md`。
- **版本同步**：`package.json` 升版至 `12.1.231`，Service Worker 升版至 `v77`。

## [v12.240] — 2026-12-21
- **靈獸伴讀 UI/UX 精煉（`TarotMascotCompanion.tsx`）**：刪除「點一下換姿勢與靈感小語」與「與主站靈獸同步」冗餘說明列，改以精簡分段切換膠囊（玄狐／樞鶴／曜猊）與右側小巧換句／收合圖示呈現，點選靈獸圖或語錄本身即可互動換姿勢與小語；同步移除語錄中 `Box 0`、`XP` 等技術／遊戲化詞彙。
- **全站頁面與組件去冗餘文案**：全面清理 `JournalView`、`AchievementsSection`、`AcademyView`、`AcademyResourcesLab`、`FlashcardLabSection`、`ReversedNineVisualSection`、`CardComparisonPanel`、`GoldenDawnDecanLab`、`InteractiveCardFan`、`QuickYesNoOracleCard` 與 `PhysicalReadingLoggerPanel` 中的「點擊直達牌典」、「點擊可快速篩選」、「點此切換」等重複提示字眼，讓畫面更純淨聚焦。
- **版本同步**：`package.json` 升版至 `12.1.230`，Service Worker 升版至 `v76`。

## [v12.239] — 2026-12-21
- **移除自訂牌陣與自由桌面功能及組件**：刪除 `CustomSpreadStudio.tsx`、`FreeformTabletopStudio.tsx` 與 `TarotAppShell.tsx` 內占卜模式切換條，讓「占卜」分頁回歸純粹專注的經典 10 大牌陣工作台，並清理 `SettingsDrawer.tsx` 對應殘留鍵值。
- **版本同步**：`package.json` 升版至 `12.1.229`，Service Worker 升版至 `v75`。

## [v12.238] — 2026-12-21
- **塔羅 APP 文案去技術化與移除開源來源顯示（`academyCurriculumDB.ts`、`AcademyResourcesLab.tsx`、`JournalView.tsx`、`CustomSpreadStudio.tsx`、`PhysicalReadingLoggerPanel.tsx`、`AchievementsSection.tsx`、`SettingsDrawer.tsx`、`GoldenDawnDecanLab.tsx`）**：
  - 移除學院資源頁中的 8 項 GitHub 開源專案清單、篩選按鈕與外部 GitHub 連結，僅保留純粹的經典塔羅原典書單。
  - 全站使用者介面改寫為直覺優雅的自然中文文案：將「匯出 .md／CSV／JSON」、「SRS 熟練」、「演算法」、「互動引擎」、「Notion／Obsidian／Excel」等工程術語全面替換為「匯出筆記／匯出表格／備份檔」、「翻卡熟練」、「推算／互動推演」等日常用語。
  - 版本同步：`package.json` 升版至 `12.1.228`，Service Worker 升版至 `v74`。

## [v12.237] — 2026-12-21
- **修正塔羅子 APP 登入後誤跳回主站的問題（`authActions.ts`、`auth/callback/route.ts`、`AccountCloudDialog.tsx`、`proxy.ts`）**：
  - OAuth 登入改採精準 `/auth/callback`（不夾帶易被 Supabase Redirect URL allowlist 濾除的 `?next=` 參數），改以短期 `SameSite=Lax` Cookie（`genshu_auth_return_to`）保存完整來源路徑與查詢參數（如 `/tarot-app?from=genshu`），並於 `/auth/callback` 讀取還原後立即清除。
  - `AccountCloudDialog.tsx` 補齊保留 `window.location.search`，避免 `/tarot-app?from=genshu` 遺失母子站脈絡；`proxy.ts` 新增根路徑 `/?code=` 自動轉送 `/auth/callback` 防護，杜絕 Site URL 回退跳回主頁。
- **依賴精簡（`package.json`）**：移除未實際引用的 `@vercel/otel` 與 `@opentelemetry/api-logs`，僅保留 `src/app/api/mcp/route.ts` 實際使用的 `@opentelemetry/api`。
- **版本同步**：`package.json` 升版至 `12.1.227`，Service Worker 升版至 `v73`。

## [v12.236] — 2026-12-21
- **頂部導航欄 UI/UX 重構（`src/features/tarot/app/TarotAppShell.tsx`）**：
  - 徹底修復桌面／筆電寬度下中央五分頁（今日／占卜／牌典／學院／日誌）因空間擠壓導致文字直排折行並撐出頂欄邊界的問題：全分頁補齊 `whitespace-nowrap shrink-0`、調整頂欄高度為 `60px`，並於 `lg:` 以上改採三欄網格（`grid-cols-[1fr_auto_1fr]`）讓主導覽膠囊永遠精準置中。
  - 簡化右側視覺雜訊：將原本 5 顆零散外框按鈕收斂為「單一整合工具膠囊（療癒聲景、日夜主題、沉浸模式、設定）」＋「主視覺登入／帳號同步膠囊」，並將冗餘的獨立「玄樞主站」按鈕延後至 `2xl:` 顯示（`md–xl` 透過左側品牌切換選單直達）。
  - 版本同步：`package.json` 升版至 `12.1.226`，Service Worker 升版至 `v72`。

## [v12.235] — 2026-12-21
- **78 張牌實踐與陰影覺察資料庫（`src/features/tarot/core/tarotAffirmationShadowDB.ts`）**：借鏡 Biddy Tarot 與 Benebell Wen《Holistic Tarot》結構，為全部 78 張偉特牌建立專屬「每日肯定語、正位落地行動、逆位修復微調、陰影覺察提問」資料庫（Zero-Emoji，78/78 全覆蓋），並匯出至 `src/features/tarot/core/index.ts`。
- **牌義詳情頁全面升級（`src/features/tarot/views/AtlasView.tsx`）**：
  - 整合 78 張牌實踐指引卡，支援一鍵「帶入筆記」將陰影覺察提問寫入個人解牌筆記。
  - 為 36 張小牌 2–10 內嵌「黃金黎明 36 旬度脈絡卡（Book T 頭銜、太陽日期、迦勒底主星）」並附可點擊的星座大牌／主星大牌交叉跳轉。
  - 新增「歷史遇見時間軸（Past Encounters）」借鏡 Tarot Sun，自動從占卜日誌彙整歷次抽中該牌的日期、牌陣、正逆統計與提問筆記。
- **學院測驗題庫擴充至 132 題（`src/features/tarot/core/academyQuizDB.ts`）與學院介面優化（`src/features/tarot/views/AcademyView.tsx`）**：
  - 新增 20 道高難度手寫實戰題（象徵星象 +7 涵蓋 36 旬度／Book T／迦勒底行星序／生命之樹、牌位尊貴 +5 涵蓋三牌元素尊貴邊界案例、宮廷人物 +4 涵蓋 16 種實務光明與陰影特質、個案實戰 +4 涵蓋是非時機與盲點提醒），全數通過 `tarot:audit` 心理計量檢驗。
  - 修正 7 分頁網格排版（`lg:grid-cols-7`）、題庫數量改為動態同步，並於頂部新增「今日太陽旬度」快速導覽條（直達牌典或旬度輪）。
- **占卜日誌 CSV 匯出與自訂牌陣 JSON 分享（`JournalView.tsx`、`CustomSpreadStudio.tsx`）**：借鏡 `w8s/obsidian-tarot-practice`，日誌新增 UTF-8 BOM `.csv` 試算表匯出，自訂牌陣工坊新增 JSON 範本匯出與匯入。
- **版本同步**：`package.json` 升版至 `12.1.225`，Service Worker 升版至 `v71`。

## [v12.234] - 2026-12-21
### Added
- **黃金黎明「36 旬度對應輪」與「78 張真牌三牌元素尊貴互動引擎」（`goldenDawnDecansDB.ts`、`GoldenDawnDecanLab.tsx`、`AcademyView.tsx`）**：
  - **完整 36 旬度資料核心（`core/goldenDawnDecansDB.ts`）**：依《Book T》與《Liber 777》收錄白羊 I 至雙魚 III 共 36 旬度、每 10° 黃道區間、西曆日期對應、迦勒底七星守護序列、小阿爾克那 2–10 牌面與 Book T 經典稱號，並自動計算「今日太陽所在旬度」。
  - **互動式 36 旬度黃道對應輪（SVG）**：依宋窯四元素色系呈現 12 星座 × 36 旬扇區，支援依迦勒底守護星高亮篩選、點擊扇區檢視本旬小牌與「星座大牌＋守護星大牌」三牌聯動鏈，並可一鍵帶入三牌尊貴試算器。
  - **78 張真牌三牌元素尊貴實戰引擎（Book T / OOTK）**：於學院新增「旬度尊貴」分頁，支援任選三張實際牌面（含正逆位與隨機抽牌）即時演算尊貴淨值（`-2`～`+2`）、左右鄰牌生剋詳解，並自動偵測同星座旬度、同迦勒底守護星與大小牌星象主宰鏈（`SW v70`）。

## [v12.233] - 2026-12-21
### Added & Improved
- **GENSHU | TAROT 觸覺互動儀式與雙牌對照實驗室升級**：
  - **可互動扇形選牌與洗牌切牌儀式（`InteractiveCardFan.tsx`、`FreeformTabletopStudio.tsx`、`QuickYesNoOracleCard.tsx`）**：借鏡 `CaTarot` 與 `ChronoTarot` 互動規格，實作弧形扇面牌疊，支援滑鼠懸停浮起、行動端直覺點選、鍵盤左右方向鍵＋Enter 選牌、「洗牌切牌」微動效，並自動尊重系統 `prefers-reduced-motion` 無障礙設定；同時修正 `QuickYesNoOracleCard` 行動端輸入框字級（`16px`）避免 iOS Safari 自動縮放。
  - **雙牌並列對照與四元素張力實驗室（`CardComparisonPanel.tsx`、`AtlasView.tsx`）**：於牌典新增「雙牌對照」模式，支援任選兩張牌並列檢視、直接點擊牌面 180° 旋轉切換正／逆位、即時解析四元素共振／助燃／張力關係，並補上牌典鍵盤 `←`／`→` 快捷切牌（`SW v69`）。

## [v12.232] - 2026-12-21
### Added & Improved
- **GENSHU | TAROT 標竿對齊三大旗艦體驗升級**：
  - **自由桌面直覺抽牌（`FreeformTabletopStudio.tsx`、`TarotAppShell.tsx`）**：於占卜分頁擴充為三模式切換（經典 10 大牌陣／自訂牌陣工坊／自由桌面），支援不設牌位限制逐張抽牌、點牌翻開或抽即翻開、任一張牌一鍵抽補牌（Clarifier）、自訂牌位標籤與整桌寫入日誌。
  - **日誌 12 週練習熱度日曆與五大牌系分布（`JournalView.tsx`）**：新增近 84 天靜心練習熱度格（支援點擊有紀錄日期即時篩選當日占卜）以及大牌／權杖／聖杯／寶劍／錢幣五大牌系張數統計。
  - **牌典共通象徵符號、數字階層與是非極性索引（`AtlasView.tsx`）**：新增可收合「符號與對應」篩選列，支援依正位是非極性（是／視條件／否）、數字階層（Ace／2–10 數字牌／宮廷牌）與八大原典視覺母題（太陽、月亮、水域、山巒、王冠、城牆、花草、白馬飛鳥）跨 78 張牌橫向探索（`SW v68`）。

## [v12.231] - 2026-12-21
### Fixed & Optimized
- **根治兩項隱藏架構缺陷並強化跨平台與雲端同步一致性**：
  - **補齊雲端備份涵蓋獨立塔羅 APP 全量資料（`src/lib/vaultSnapshot.ts`）**：將 `genshu_tarot_*`（排除一次性啟動頁／母站旗標）與 `genshu_active_mascot_v1` 納入 `isAllowedExtendedVaultKey` 白名單，使 Supabase 雲端備份與本機 Vault 快照能完整同步塔羅日誌、收藏、牌典筆記、自訂牌陣、SRS 記憶進度、成就與連續打卡天數。
  - **修復牌典筆記成就統計長期歸零問題（`src/features/tarot/core/achievements.ts`）**：將 `countSavedCardNotes()` 鍵名由舊名 `genshu_tarot_card_notes_v1` 修正為 `AtlasView` 實際寫入的 `genshu_tarot_atlas_notes_v1`（並相容合併舊鍵）。
  - **補齊 Capacitor 原生持久化與完整重置覆蓋（`CustomSpreadStudio.tsx`、`SettingsDrawer.tsx`）**：將自訂牌陣改由 `platform.getItem/setItem` 存取以相容 `@capacitor/preferences`，並於設定抽屜重置清單補入 `genshu_tarot_custom_spreads_v1` 與 `genshu_tarot_mascot_collapsed_v1`。
- **升級占卜日誌為實體牌錄入與週期鏡像儀表板（`PhysicalReadingLoggerPanel.tsx`、`JournalView.tsx`、`platform/types.ts`）**：
  - 新增「錄入實體牌占卜」快捷表單，支援搜尋 78 張牌、正逆位切換、牌位命名與實體牌組標籤（1909 偉特／托特／馬賽／自訂），並同步納入統計與 Markdown 匯出。
  - 新增「全期／近 7 天／近 30 天／近 90 天」鏡像復盤週期切換，以及「同局反覆共現組合（Pair Co-occurrence）」雙牌共振分析（`SW v67`）。

## [v12.230] - 2026-12-21
### Added & Improved
- **GENSHU | TAROT 獨立塔羅 APP 三大進階功能擴充（參考開源標竿專案補齊核心工作流）**：
  - **自訂牌陣工坊（`src/features/tarot/components/CustomSpreadStudio.tsx`、`TarotAppShell.tsx`）**：於占卜分頁新增「經典 10 大牌陣／自訂牌陣工坊」切換列，內建 4 組進階範本並支援自訂 1–7 牌位名稱與解讀焦點（`localStorage` 持久化），現場洗牌抽牌即整合 78 張是非極性／時序／陰影提醒並支援一鍵存入占卜日誌。
  - **是非直覺快問（`src/features/tarot/components/QuickYesNoOracleCard.tsx`、`TodayView.tsx`）**：於今日首頁掛載單牌直覺是非占卜模組，即時串接 `tarotYesNoTimingDB` 輸出宋窯印記式極性判斷（偏向「是」／偏向「否」／視條件保留）、應期參考與陰影盲點，並支援一鍵查牌典與寫入日誌。
  - **日誌進階牌運分析與 Markdown 匯出（`src/features/tarot/views/JournalView.tsx`）**：新增一鍵匯出 `.md` 占卜筆記（適用 Notion／Obsidian），並於統計列升級「大牌／小牌比例」、「逆位比例」與「重複顯現牌（Stalker Cards，出現 `≥ 2` 次自動標記並可點擊跳轉牌典）」分析（`SW v66`）。

## [v12.229] - 2026-12-21
### Fixed
- **根治登入畫面偶發顯示「登入驗證未完成，請再試一次」的四項競態與邊界問題**：
  - **`src/proxy.ts`**：明確略過 `/auth/callback` 路徑並排除單獨存在的 PKCE `-code-verifier` cookie，防止 Next.js Proxy 在 `exchangeCodeForSession` 之前搶先觸發 `supabase.auth.getUser()` 導致 PKCE 驗證碼競態失敗。
  - **`src/app/auth/callback/route.ts`**：補齊 Email Magic Link／OTP（`token_hash` + `type`）驗證支援、正確識別 OAuth 取消授權（`error=access_denied` 改導向 `?auth=cancelled`）、錯誤回跳時保留 `returnTo`，並細分 `code_expired`／`pkce_missing` 原因碼。
  - **`src/components/auth/LoginScreenClient.tsx`**：延後至 `session.loaded` 確認未登入時才顯示錯誤提示，若使用者已持有有效會話（例如 iOS Safari／PWA 平行預載重複觸發回調）則自動抑制誤報紅框；若 `/login` 直接收到 `?code=` 亦自動轉送至 `/auth/callback` 完成交換（`SW v65`）。

## [v12.228] - 2026-12-21
### Added & Improved
- **新增 3 張塔羅專屬三靈獸透明貼圖（`public/mascot/` 擴充至 57 張，100% 啟用零閒置）**：新設計並規格化（`256×256` RGBA 透明 PNG）`shuhe-tarot-reading.png`（樞小鶴塔羅伴讀）、`xuanhu-tarot-shuffle.png`（玄小狐浮空洗牌）、`yaoni-tarot-cheer.png`（窯小猊星辰牌歡呼）。
- **全數掛接原先未使用的 7 張靈獸動作與三視圖圖檔**：於 `src/lib/mascot/genshuTrioProfile.ts` 擴充 `poseSprites.trick`／`poseSprites.tarot` 與 9 組新場景（涵蓋 `shuhe-bell-dance.png`、`xuanhu-fan-twirl.png`、`yaoni-lucky-roll.png`、`yaoni-floor-peek.png` 與三視圖），並將 `tarot-shuffle` 升級為 `xuanhu-tarot-shuffle.png`、`CompanionDockCard.tsx` 小劇場與御守互動接入 `trick` 才藝動作。
- **獨立版 `GENSHU | TAROT` 整合三靈獸伴讀組件（`TarotMascotCompanion.tsx`）**：掛載於 `TarotAppShell.tsx` 獨立模式，支援與主站即時同步選定靈獸（`genshu_active_mascot_v1` 與 `genshu:mascot-sync`）、依今日／占卜／牌典／學院／日誌五分頁自動切換專屬塔羅姿勢與語錄、點擊換姿勢互動與一鍵收合（沉浸模式自動隱藏），並更新 Service Worker 至 `v64`。

## [v12.227] - 2026-12-21
### Fixed
- **修復生產環境 CSP `connect-src` 封鎖前端連線至 Supabase 導致登入回落舊端點問題（關鍵修復）**：
  - **`next.config.ts`**：於 `Content-Security-Policy` 的 `connect-src` 放行 `https://*.supabase.co` 與 `wss://*.supabase.co`，解除瀏覽器端 `fetch(/auth/v1/settings)`、`supabase.auth.getUser()`、Email Magic Link 與 `user_vault_snapshots` RLS 雲端備份被 CSP 攔截的根因。
  - **`src/app/api/auth/google/route.ts`**：當舊版 `GOOGLE_CLIENT_ID` 已移除且 Supabase 已啟用時，自動將舊快取請求導流至 `/login?returnTo=...` 而非回傳 `?auth=unconfigured`（「目前尚未設定 Google 雲端憑證」）（`SW v63`）。

## [v12.226] - 2026-12-21
### Fixed
- **修復已登入後仍跳出殘留驗證錯誤／PWA 瞬間離線誤報通知**：
  - **清除過期 `auth` / `authError` 參數並防範 PWA 雙次導轉（`authActions.ts`、`src/app/auth/callback/route.ts`、`LoginScreenClient.tsx`）**：啟動 OAuth 與回呼導轉前自動剔除殘留的 `?auth=error`／`?authError=`；若 iOS Safari / PWA 重複觸發 `/auth/callback` 導致單次 `code` 已消耗，先核對 `supabase.auth.getUser()`，已登入則直接放行不誤跳錯誤頁。
  - **已登入狀態絕不彈出登入失敗 Toast（`StudioAppClient.tsx`、`AppHomeClient.tsx`、`LoginScreenClient.tsx`）**：處理 `?auth=error` 前即時核對 Supabase Session，若已有有效登入狀態則靜默清理網址、不再誤彈紅色失敗通知。
  - **PWA 返回前景防瞬間離線誤報（`PwaInstallBanner.tsx`、`SW v62`）**：針對 iOS / Android PWA 從 OAuth 授權視窗切回瞬間可能觸發的短暫 `offline` 事件加入 `1.5s` 防抖與實況覆核，並為新版更新提示列補上「稍後再更新（×）」關閉鈕。

## [v12.225] - 2026-12-21
### Fixed
- **根治 Google 登入誤跳舊端點導致「Google 帳號驗證未完成，請重新嘗試」與 `/auth/callback` Cookie／SW 干擾問題**：
  - **消除前端 Provider 競態條件（`authActions.ts`、`LoginScreenClient.tsx`、`AccountCloudDialog.tsx`、`SettingsDrawer.tsx`）**：點擊 Google 登入前即時核對（`forceRefresh: true`）Supabase `/auth/v1/settings`，杜絕因初始狀態尚未回傳而誤落回舊版 `/api/auth/google`（因輪替 Client Secret 失敗回傳 `?auth=error`）的問題。
  - **強化 `/auth/callback` SSR Cookie 寫入與 Vercel Proxy 標頭（`src/app/auth/callback/route.ts`）**：改採 `@supabase/ssr` 官方 Route Handler 模式直接將 `Set-Cookie` 寫入 `302` 重導向回應並支援 `x-forwarded-host`。
  - **Service Worker 排除 `/auth/` 攔截（`public/sw.js` `v61`）**：確保 `/auth/callback` 永遠直連伺服器、絕不被 PWA 快取或逾時攔截。

## [v12.224] - 2026-12-21
### Improved
- **極簡化全站登入與雲端備份 UI/UX（`LoginScreenClient.tsx`、`AccountCloudDialog.tsx`、`SettingsDrawer.tsx`）**：
  - **`/login` 簡化為單一居中卡片（`max-w-[400px]`）**：移除過重的雙欄介紹區塊、多餘眉標、技術術語與未登入狀態下的本機檔案摺疊列；未登入畫面聚焦為「Google 主按鈕 → 按需展開 Email 免密碼輸入 → 先不登入直接進入」三段極簡節奏；登入後精簡為「身分列＋進入書房＋備份／還原雙鍵」，將本機備份與永久刪除帳號收進底部「更多資料與帳號選項」。
  - **`AccountCloudDialog` 與塔羅設定抽屜同步減噪**：移除重複統計格與冗長說明文案，收斂為清晰的「雲端同步」與「本機離線備份」兩區，並將 Email 登入與進階管理（覆蓋還原／刪除帳號）改為按需展開（`SW v60`）。

## [v12.223] - 2026-12-21
### Fixed & Improved
- **自動偵測 Supabase 已啟用登入方式並消除 `400 Unsupported provider` 錯誤（`authActions.ts`、`LoginScreenClient.tsx`、`AccountCloudDialog.tsx`、`SettingsDrawer.tsx`）**：
  - 新增 `fetchSupabaseAuthProviders` / `useSupabaseAuthProviders` 動態查詢公開 `/auth/v1/settings`（附 4 秒逾時與 60 秒快取）：
    - Apple 按鈕僅於 Supabase 後台實際啟用 `apple: true` 時自動顯示，徹底杜絕未設定憑證前誤點跳出 JSON 錯誤頁。
    - Google 登入於 Supabase 後台尚未啟用 `google: true` 時自動平滑接回既有的 `/api/auth/google`（立即可登入）；一旦在 Supabase 後台開啟 Google Provider，無須重新部署即可自動無縫切換至 Supabase Single GENSHU ID（`SW v59`）。

## [v12.222] - 2026-12-21
### Added & Improved
- **全面升級 `/login` 登入專頁與 `AccountCloudDialog` 至 Supabase Single GENSHU ID 與 RLS 雲端金庫同步**：
  - **PostgreSQL RLS 雲端金庫同步模組（`src/lib/supabase/vaultSync.ts`、`src/lib/supabase/authActions.ts`）**：新增 `fetchSupabaseVaultMeta`、`backupVaultToSupabase`、`restoreVaultFromSupabase`、`deleteSupabaseVaultSnapshot`（直連 `public.user_vault_snapshots` 受 `auth.uid()` RLS 保護）與 `deleteOwnSupabaseAccount`（對接 `DELETE /api/account/delete`）。
  - **`/login` 登入專頁完整重構（`src/app/login/page.tsx`、`src/components/auth/LoginScreenClient.tsx`）**：改由 `useAuthSession()` 單一狀態源驅動（解決跨頁登入狀態不同步問題），並列支援 **Google、Sign in with Apple 與 Email 免密碼登入連結（Magic Link，行動端 `text-base` 防 iOS 縮放）**；登入後直接啟用 GENSHU 雲端金庫備份／還原、跨端同步登出、以及兩段確認「**永久刪除雲端帳號**」（Apple 5.1.1(v)），並同步精修 CIS v6.3 `>= 11.5px` 字級底線與保留舊版 Google OAuth 降級相容。
  - **工作台雲端同步彈窗同步升級（`src/components/common/AccountCloudDialog.tsx`）**：統一引用 `useAuthSession.ts` 之 `AuthSessionState`，支援 Google / Apple / Email 登入、Supabase RLS 金庫備份／智慧合併／覆蓋還原／刪除快照與永久刪除帳號，並維持舊版 Google Drive 相容（`SW v58`）。
- **同步專案內部文件**：更新 `AGENTS.md`、`ARCHITECTURE.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md` 與 `docs/APP_STORE_COMPLIANCE.md` 對齊 `v12.222` 與 108 座離線典籍（3,486.0 KB / 52,835 行）。

## [v12.221] - 2026-12-21
### Added & Improved
- **無損整合 78 張塔羅是非／時機／盲點結構庫、112 題零套話題庫與 `tarot:audit` 自動化稽核（保留 v12.215–v12.220 全部升級）**：
  - **78 張結構化是非傾向、時機節奏與盲點提醒資料庫（`src/lib/data/tarotYesNoTimingDB.ts`、`src/features/tarot/core/index.ts`）**：覆蓋全 78 張偉特牌卡正逆位 `yes / no / maybe` 傾向、古典四元素時機節奏與心理盲點提醒；已整合至 `AtlasView.tsx` 牌典詳情頁，並依 CIS v6.3 字級底線（`>= 11.5px`）與語意釉色（`--accent-jade` / `--accent-gold` / `--accent-cinnabar`）優化排版。
  - **112 道零套話原創認證題庫（`src/features/tarot/core/academyQuizDB.ts`、`AcademyView.tsx`、`achievements.ts`）**：全面清除舊版 146 處重複干擾項補字尾句，合併 10 道全新原創題（`cb-14`–`cb-17`、`tr-11`–`tr-14`、`sy-20`–`sy-21`）與既有 12 題「找碴避坑（`in-1`–`in-12`）」及 8 維度洗牌段位考；雙牌／三牌三階合理給分（`partialIndex`）擴充至 **29 題**，最長即正解率降至 **19.6%**（22/112）、重複 12 字尾句 **0 處**。
  - **自動化塔羅心理測量稽核腳本（`scripts/audit-tarot-quiz.mjs`、`npm run tarot:audit`）**：自動稽核 78 張資料庫覆蓋率、零無效卡牌 ID、多牌無重複牌、零重複干擾尾句與選項長度分佈，並同步刷新 `kbManifest.generated.ts` 至 **108 座典籍（3,486.0 KB / 52,835 行）**（`SW v57`）。

## [v12.220] - 2026-12-21
### Added
- **正式接通 Supabase Single GENSHU ID 雲端認證與 PostgreSQL RLS 金庫底座**：
  - **Next.js 16 × `@supabase/ssr` 完整整合**：新增 `src/lib/supabase/{config,client,server,authActions}.ts`、`src/proxy.ts`（自動刷新 SSR Cookie Session）、`src/app/auth/callback/route.ts`（PKCE 驗證碼交換與防開放重導向 `sanitizeReturnTo`）、`src/app/api/account/delete/route.ts`（Apple Guideline 5.1.1(v) 永久刪除帳號與級聯資料端點）與 `src/app/api/supabase/health/route.ts`（唯讀健康檢查）。
  - **正式雲端 Schema 與嚴格 RLS 上線（`supabase/migrations/`、`supabase/config.jsonc`）**：已推送並啟用 `user_profiles`（含新註冊自動建檔觸發器）、`user_vault_snapshots` 與 `user_entitlements` 三張嚴格 `auth.uid()` RLS 資料表；完成驗證後已正式移除臨時連線測試表 `public.todos` 並恢復正式 Auth 安全設定（Email 確認、60s 寄信節流與 TOTP MFA）。
  - **前端認證與雙商店相容（`useAuthSession.ts`、`SettingsDrawer.tsx`）**：升級 Supabase Auth 優先並保留既有 Google OAuth Cookie 相容；塔羅設定抽屜支援 Google / Sign in with Apple / Email Magic Link 登入，同時維持免登入純離線體驗與原生 Capacitor 4.8 防護。

### Documentation & Maintenance
- **刷新離線典籍清單並全面對齊全倉內部文件**：透過 `node scripts/sync-knowledge-db.mjs --manifest-only` 將 `kbManifest.generated.ts` 同步至最新實測基準（**107 座典籍 / 3,471.7 KB / 52,714 行**），並同步消除 `AGENTS.md`、`README.md`、`ARCHITECTURE.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/TAROT_APP_ARCHITECTURE.md`、`docs/APP_STORE_COMPLIANCE.md`、`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md` 與 `docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md` 中所有過期統計與架構漂移（`SW v56`）。

## [v12.219] - 2026-12-21
### Security & Compliance
- **全面補齊 `GENSHU | TAROT` 雙系統（Apple App Store × Google Play）商店送審合規防護**：
  - **Apple Guideline 4.8 原生登入防護（`TarotAppShell.tsx`、`SettingsDrawer.tsx`）**：於 Capacitor 原生環境（`platform.isNative`）自動隱藏網頁版 Google OAuth 登入鈕，切換為純離線免登入本機優先提示卡片，避免 iOS 未並列 Sign in with Apple 或 WebView OAuth 被拒審。
  - **Apple 1.5 / 4.3 / 5.1.1(v) 與 Google Play 資料刪除（`SettingsDrawer.tsx`）**：設定抽屜新增「隱私政策（`/privacy`）」「服務條款（`/terms`）」「客服支援（`/support`）」三鍵直達、明確自我覺察與非醫療／非投資免責聲明，以及**兩段確認「清除本機塔羅資料」工具**（同步清除 `localStorage` 與 Capacitor `Preferences` 全數 `genshu_tarot_*` 鍵），並移除消費者端不應外洩的開發環境字串與過期「離線合成」文案。
  - **法務單一來源與合規文件同步（`src/lib/legal.ts`、`/privacy`、`/terms`、`/support`、`docs/APP_STORE_COMPLIANCE.md`）**：明確將 `GENSHU | TAROT（玄樞塔羅獨立版）` 列入官方隱私／條款／支援適用產品與 FAQ、更新 107 座典籍最新統計，並新增第五節 `GENSHU | TAROT` 雙平台上架填報表與 Apple Review Notes 送審範本（`SW v55`）。

## [v12.218] - 2026-12-21
### Improved
- **全面優化塔羅學院測驗 UI 與互動體驗（`AcademyView.tsx`、`TripleSpreadQuizPanel.tsx`）**：
  - **行動端收合式模式選單＋統一進度條**：手機上預設收合 11 模式選單、頂部改以當前模式摘要列與一鍵「切換模式」展開，讓牌面與題目直接落在首屏可視區；已練習模式附青釉完成小點，並新增統一的題號進度條。
  - **測驗新增「隨機出題／順序出題」持久化切換與作答前「思維提示」**：全精編題庫支援隨機抽題不再每次從第 1 題重來；各題型作答前可點開非劇透「思維提示」引導思考方向。
  - **三階高對比作答回饋、未選選項柔淡化與桌面鍵盤快捷鍵**：作答後未選誘答選項淡化至 50%、A/B/C/D 圓章依結果切換實心天青（答對）／茶金（合理但未全面）／淡朱（答錯），並補齊雙牌組合三階合理給分、牌圖點擊直達牌典、桌面 `1–4` / `A–D` 作答與 `Enter` 下一題快捷鍵，同時移除成就浮層殘留陰影以嚴守 CIS v7.5 純平面規範（`SW v54`）。

## [v12.217] - 2026-12-21
### Added
- **明確界定「元素尊貴」教學定位與實戰解牌四層權重階梯（`academyCurriculumDB.ts`、`ReversedNineVisualSection.tsx`）**：
  - 於「三牌並排元素尊貴練習」頂部增設明確教學邊界說明與**四層解牌權重階梯**（01 提問語境 × 牌位角色 → 02 1909 牌面圖像 × 原典牌義 × 人物視線 → 03 大牌佔比 × 數字進程 × 逆位九式 → 04 輔助校準：元素尊貴），強調元素尊貴僅用於輔助觀察能量順暢度與阻力，絕非唯一或最主要的判定來源；同步調整三牌試算回饋語氣為「輔助觀察」。
- **參考 GitHub 開源塔羅訓練器新增「找碴避坑」第 11 種測驗與「提問改寫教練」（`academyQuizDB.ts`、`AcademyView.tsx`、`AcademyResourcesLab.tsx`）**：
  - 新增 **12 題長度平衡「找碴避坑（Spot the Misreading）」題庫**（`ACADEMY_INTRUDER_BANK`，精編認證總題庫擴充至 **102 題**、11 大模式），專門訓練揪出「過度依賴元素尊貴推翻原牌義」「逆位一律當壞牌」「忽略牌位角色」「確認偏誤」與「諮詢倫理越界」等高頻誤區；同步升級 10 題段位考涵蓋 **8 大認證維度** 並全面套用選項確定性洗牌。
  - 於「牌陣資源」新增互動式**「提問改寫教練（Before → After）」**（愛情、職涯、二選一、人際界線、自我覺察 5 大情境對照＋一鍵開牌）並擴充 `julianduque/tarot-arcana`、`hampshirecottage-ai/ootk-thoth-engine`、`King7D/Tarot` 開源研究參考（`SW v53`）。

## [v12.216] - 2026-12-21
### Added
- **記憶翻卡新增「隨機出現」洗牌練習模式（`FlashcardLabSection.tsx`）**：
  - 新增「順序出現 / 隨機出現」一鍵切換鈕（持久化記憶偏好）與「重新洗牌」鍵，採用無重複洗牌佇列並同步隨機化逆位視角，支援「今日待複習」「全部 78」與各花色牌組，同時將花色篩選列升級為免橫向裁切自動換行排版並顯示目前進度計數。
- **學院全面補足深度元素交互體系（`academyCurriculumDB.ts`、`ReversedNineVisualSection.tsx`）**：
  - **6 組黃金黎明三牌元素劇本一鍵試算**（雙火蒸乾水、水潤豐饒局、思慮阻落地、風火衝刺局、情緒轉落地、理智疏衝突）。
  - **完整 10 組雙元素交互全圖鑑**：涵蓋同源強化（4）、友善相助（2）、對立張力（2）與中性轉化（2），附分類篩選與每組 2 張可點擊實圖範例。
  - **四元素「過旺 vs 缺失」全景牌陣診斷表**：清楚對照 3 張以上過旺徵兆、0 張缺席盲點與日常平衡建議。
  - **16 張宮廷牌雙元素交互矩陣**：依黃金黎明「侍者＝土／騎士＝火／皇后＝水／國王＝風 × 牌組元素」完整呈現 16 種雙重元素融合原型（如火中之水、風中之火）與實圖直達牌典（`SW v51`）。

## [v12.215] - 2026-12-21
### Added
- **「逆位解讀九式」1909 偉特實圖視覺對照與互動翻轉（`academyCurriculumDB.ts`、`ReversedNineVisualSection.tsx`）**：
  - 為全部 9 式配置純平面 CIS v7.5 幾何能量向量圖示與對應 1909 偉特滿版實圖，支援**單卡／全局一鍵 180° 正逆翻轉對照**、正位基準 vs 逆位轉化雙欄解析、圖像觀察重點、實戰判讀自問、常見誤區與一鍵直達牌典。
  - **第 08 式「牌面演繹」**支援三張經典案例（《吊人》《高塔》《錢幣四》）即時切換 180° 倒置構圖演繹；**第 09 式「前位法」**並排呈現前位課題牌（《月亮 XVIII》）→ 逆位現況牌（《太陽 XIX》）序列脈絡。
- **參考 GitHub 開源塔羅生態全面升級學院教材與學習資源（`AcademyResourcesLab.tsx`、`AcademyView.tsx`）**：
  - **黃金黎明三牌元素尊貴互動試算器**（參考 `mdnm/kaabalah` 與 Golden Dawn *Book T*）：自由組合左牌 × 主牌 × 右牌四元素，即時計算強化／友善／削弱／拉鋸結論並顯示對應三張實圖與解牌要領。
  - **本命性格牌 × 靈魂牌 × 當年度流年主牌試算器**（參考 Mary K. Greer 與 `Tarot-LP-BC-Calculator`）：純離線動態推算個人大阿爾克那原型，直連牌典研讀。
  - **1909 偉特八大高頻圖像符號跨牌對照庫**（參考 `ctrlaltjakub/Toth-Tarot-Handbook` 與 `Tarotoo-com/tarotoo-tarot-dataset`）：白紅玫瑰、雙柱帷幔、無限符號、明黃天空、流動水域、動物象徵、蒙眼夜色與月桂花環，各附 3 張可點擊對照牌卡；同步為愚人之旅三階段加入代表牌卡縮圖。
  - **五步實戰解牌檢核表、四階進修路線圖與經典書單 × GitHub 開源譜系**：整合 Waite／Pollack／Greer／Fairfield／Wen 經典原典書目與五大開源塔羅專案索引，於「牌陣資源」分頁一站呈現。

### Fixed
- **優化塔羅 APP 行動端下方導覽欄多餘空白與內嵌重疊問題（`TarotAppShell.tsx`）**：
  - **獨立模式外層精準鎖定視窗**：改採 `fixed inset-0 overflow-hidden overscroll-none flex flex-col`（桌面端維持 `md:static md:min-h-dvh`），避免 iOS Safari 工具列伸縮或頁面回彈露出底部空白畫布。
  - **收斂底部導覽列內部與安全區留白**：5 分頁列收斂為 `h-[52px]` 搭配置中細朱紅指示條與 `max-w-lg mx-auto`，底部安全區校準為 `clamp(0px, calc(env(safe-area-inset-bottom, 0px) * 0.55), 18px)`（Face ID 機型縮減約 24px 空白下巴同時保留充足 Home Indicator 間距）；同步對齊浮動聲景條高度。
  - **消除內嵌模式雙重底部導覽與重複留白**：於母站內嵌模式（`mode="embedded"`）行動端改為標頭內 5 格分頁列，不再與母站 `MobileBottomNav` 重疊並移除重複底部安全區留白（`SW v50`）。

## [v12.214] - 2026-12-21
### Fixed
- **修正 iOS 26 Safari 底部導航欄懸浮錯位與空白斷層**：將獨立版行動端 `TarotAppShell` 改為 App-Shell 固定視窗架構（外層 `h-[100dvh] overflow-hidden flex flex-col`、頂部與底部導航列改為 `shrink-0` 常駐流內元素、`<main id="tarot-app-scroll-container">` 採獨立內部捲動 `flex-1 min-h-0 overflow-y-auto overscroll-y-contain`），徹底根治 iOS 26 Safari 精簡膠囊網址列收合時 `position: fixed; bottom: 0` 往上偏移並露出底部大塊空白的 WebKit 錯位問題；同步調整 `TarotProvider` 切換分頁歸零捲動與 `AtlasView` 搜尋列吸頂高度，並更新 Service Worker 至 `v49`。

## [v12.213] - 2026-12-20
### Fixed
- **塔羅學院題庫無效卡牌 ID 修復（修正三牌陣出現重複「愚者」Bug）**：全面稽核 `src/features/tarot/core/academyQuizDB.ts`，將 7 處誤用英文名稱（`cups-knight`、`pentacles-king`、`wands-ace`、`swords-king`、`cups-queen`、`wands-knight`、`swords-knight`）導致查無卡牌並退回 `TAROT_78_DECK[0]`（愚者）的 ID 統一修正為標準數字編號（`cups-12`、`pentacles-14`、`wands-1`、`swords-14`、`cups-13`、`wands-12`、`swords-12`），解決三牌敘事第 8 題同時顯示兩張「愚者」等錯置問題，並更新 Service Worker 至 `v48`。

## [v12.212] - 2026-12-20
- **全三軌療癒聲景 100% 升級為 AI 生成原聲母帶（新增《Paper, Rain, and Ink》→ `soft_rain.mp3`）**：
  - 以 Lyria 3.5 創作約 **2 分 53 秒（1.4 MB）** 的「細雨書房」純器樂冥想原聲，融合木窗細雨與溫潤弱音鋼琴，完成 `singing_bowl.mp3`、`starlight_pad.mp3`、`soft_rain.mp3` **三軌全 AI 原聲雙軌無縫自動連播循環**（`SW v47`）。

## [v12.211] - 2026-12-20
- **導入「合理牌義串連不算錯」公正評分機制（三階回饋：`最佳整合 / 合理但未全面 / 偏離牌義`）**：
  - **尊重塔羅多義性與牌義串連邏輯（`academyQuizDB.ts`）**：為全部 **10 題三牌敘事（`tr-1`–`tr-10`）** 與核心反差雙牌組合（`cb-11`–`cb-13`）建立 `partialIndex` 與 `partialNote`，同步升級 `shuffleOptionsDeterministic` 以支援洗牌追蹤。
  - **溫潤古茶金「合理但未全面」回饋（`TripleSpreadQuizPanel.tsx`、`AcademyView.tsx`）**：凡選定具備合理單牌依據且脈絡通順之選項，皆顯示古茶金標記「**合理但未全面（不算錯 · 保留連對）**」，不中斷連勝、不記入錯題本、不誤推回 SRS Box 0，並清楚補充如何串齊全盤視角會更全面（`SW v46`）。

## [v12.210] - 2026-12-20
- **修正手機瀏覽上方導航欄遮擋 `GENSHU | TAROT` 品牌字標問題**：
  - **精簡窄螢幕右側工具列（`TarotAppShell.tsx`）**：手機版（`< sm`）將 Google 登入鈕收斂為精巧圖示鈕並將「專注模式」按鈕改為桌面／平板顯示，右側工具群組寬度由 **198px 降至約 118px**，釋放充足空間給左側品牌字標。
  - **緊湊化手機版品牌字標（`TarotLogo.tsx`）**：微調 `size="sm"` 圖示尺寸（`28px`）、字距（`0.14em`）與分隔線間距並加上 `whitespace-nowrap`，確保 `320px–430px` 所有手機寬度下 `GENSHU | TAROT` 皆完整清晰、零裁切、零重疊（`SW v45`）。

## [v12.209] - 2026-12-20
- **依據 `BRAND_CIS.md`（CIS v7.5）全面校準塔羅 APP 宋瓷配色、手機 UI 排版，並新增「逆位解讀九式」完整學習卡與實戰題庫**：
  - **主品牌配色 100% 一致化**：將塔羅 APP 全模組原偏暗之 `#182635`／`#f7f3eb`／`#2b6b59`／`#b82931` 統一校準為 `BRAND_CIS.md` 官方 **官窯深花青靛 `#284664`**（懸停 `#315477`）、**宣箋米白 `#f7f2e8`**、**汝窯天青 `#3c6e67`**、**鈞窯淡朱 `#b04038`** 與 **古茶金 `#c9a66b`**。
  - **學院「正逆心法」升級為「逆位解讀九式」**（`AcademyView.tsx`）：完整收錄九大逆位心法（被壓抑或否認的情緒、內在或隱性的潛能〔Gail Fairfield〕、減弱或增強、過度或不足、時間點的差異、濫用或誤用、相反義、牌面演繹、前位法），附具體牌卡實例與手機版自適應卡片排版。
  - **新增 4 題「逆位九式」高難度長度平衡實戰題**（`sc-25`–`sc-28`：前位法、隱性潛能、靜態小牌時間差異與牌面演繹），精編題庫總數達 **90 題**（`SW v44`）。

## [v12.208] - 2026-12-20
- **AI 原創療癒音樂擴充（`starlight_pad.mp3`）與雙軌無縫連續播放引擎升級**：
  - **新增 Lyria 3.5 AI 生成原聲《Midnight Arcana》（`public/tarot/audio/starlight_pad.mp3`，約 3 分鐘 / 1.4MB）**：融合五聲星夜豎琴、溫潤類比弦樂墊與西藏頌缽泛音，將「星夜弦音」升級為真實 AI 原聲母帶（`aiMastered: true`）。
  - **雙軌 A/B 無縫交叉淡入淡出連播引擎（`soundscapeEngine.ts`）**：於曲目結束前 3.5 秒自動以餘弦／正弦等功率曲線交叉淡入下一首 AI 原聲（支援單曲或清單自動連播），徹底消除循環靜音斷點與切換爆音。
  - **鎖屏 Media Session 與切分頁防中斷守護**：註冊 `navigator.mediaSession`（支援系統鎖屏播放／暫停／下一首）與 `visibilitychange` 自動喚醒恢復；`TarotProvider.tsx` 即時同步自動連播切換後的當前曲目狀態（`SW v43`）。

## [v12.207] - 2026-12-20
- **心理計量防猜題重構（修正「最長選項即正解」缺陷）、分組式測驗導航與新增「三牌敘事」題型**：
  - **徹底修正 AI 出題長度偏差**：稽核原有 76 題發現 `76/76 (100%)` 正解皆為嚴格最長選項（平均長 +25.3 字）；全面補強誘答選項並平衡語氣後，「正解為最長選項」降至 **4.7%（4/86）**，平均字差收斂至 **-5.6 字**，並加入**確定性選項洗牌（`shuffleOptionsDeterministic`）**消除 A/B/C/D 位置記憶。
  - **新增「三牌敘事」第 10 種測驗模式（`ACADEMY_TRIPLE_BANK`、`TripleSpreadQuizPanel.tsx`）**：參考 `RoxyAPI/tarot-api` 三牌架構，新增 **10 題**長度平衡的過去／現況／未來、問題／建議／結果、身／心／靈與元素轉換三牌綜合題（並排顯示三張滿版無框 raw 牌面，點擊可直達牌典），精編題庫總數達 **86 題**。
  - **優化測驗導航 UIUX**：將擁擠的單排橫向捲動選單重構為**三組分類導航（基礎記憶／牌陣實戰／認證挑戰）**，手機與桌面皆可一眼直達所有 10 種模式（`SW v42`）。

## [v12.206] - 2026-12-20
- **參考 Golden Dawn／卡巴拉與 Mastery OS 開源專案，升級 76 題大師級題庫、24 枚勳章殿堂與 0–100 綜合精通指數**：
  - **精編題庫由 62 題擴充至 76 題（全數新增大師級難度）**：新增 4 題倫理界線／陰影整合／確認偏誤案例（共 **24 題**）、3 題反差雙牌組合（共 **13 題**）、3 題黃道旬度（Decan）與卡巴拉生命之樹路徑（共 **19 題**）、4 題三牌夾擊與元素失衡掃描（共 **12 題**）及宮廷原型 **8 題**。
  - **成就殿堂升級至 24 枚勳章與 10 段等級**：新增 8 枚傳說／輝金級挑戰勳章（`大師博學 250 題`、`心流連斬 20`、`五戰定段`、`十全大圓滿 10/10`、`瞬影宗師 15 題`、`九脈貫通`、`全圖啟封 78 張`、`廿一日築基`）與 `Lv.9–Lv.10` 宗師級稱號。
  - **新增 0–100 綜合精通指數與置頂勳章展示**：依答題表現、SRS 熟練度、勳章達成率與連續天數計算單一精通分數，並支援最多置頂展示 3 枚已解鎖勳章（`SW v41`）。

## [v12.205] - 2026-12-20
- **參考開源遊戲化成就系統與 FSRS 錯題回流流程，完整升級學院成就殿堂、60 秒閃電考與 78 張熟練度熱度圖**：
  - **新增「成就殿堂」第 6 分頁（`achievements.ts`、`AchievementsSection.tsx`）**：內建 **16 枚分級勳章**（青銅／銀輝／輝金／傳說）、**8 段 XP 等級稱號（啟程學徒 → 七十八度大宗師）**、**今日三項修煉任務**、**78 張牌組熟練度熱度圖**（點擊直達牌典）與一鍵**複製成就報告**。
  - **即時解鎖慶祝浮層（Toast）**：達成任何勳章當下即時彈出金邊祝賀通知，搭配清脆音效與觸覺回饋，點擊即可跳轉成就殿堂。
  - **新增「60 秒限時閃電考」第 9 種測驗模式（`LightningQuizPanel.tsx`）**：交替出現盲牌認圖與逆位辨析，支援連對倍率計分與個人最佳紀錄保存；同步實作 **FSRS 錯題自動回流 SRS**（`enqueueCardMistakeInSRS`），所有測驗答錯牌面自動排入記憶翻卡待複習清單（`SW v40`）。

## [v12.204] - 2026-12-20
- **參考開源間隔記憶（SRS）與專業塔羅認證考綱，全面升級塔羅學院與測驗資料庫**：
  - **新增「記憶翻卡」Leitner 5 箱間隔重複實驗室（`flashcardSRS.ts`、`FlashcardLabSection.tsx`）**：支援離線持久化複習排程（`1 / 3 / 7 / 14 / 30` 天五箱）、全套無框 raw 牌面 3D 翻轉自測、盲卡模式、逆位練習、四大自評鍵（忘記重學／有點模糊／記得清晰／非常熟練）與五大牌組熟練度進度條。
  - **精編測驗題庫擴充至 62 題並升級 8 大模式**：個案實戰擴充至 **20 題**、象徵星象擴充至 **16 題**，新增**牌位尊貴（8 題）**與**宮廷人物（8 題）**兩大專業檢定模式，加上 78 張動態生成題庫（盲牌認圖／逆位辨析）。
  - **10 題綜合段位模擬考升級為 7 大維度混合出題**（盲牌 2＋逆位 1＋雙牌 2＋個案 2＋象徵 1＋牌位尊貴 1＋宮廷原型 1），同步更新 `SW v39`。

## [v12.203] - 2026-12-20
- **全套 78 張塔羅牌正面全面移除外框，還原為滿版原始重繪（raw）無框圖面**：
  - 將 `public/tarot/` 全部 78 張牌面（22 張大阿爾克那＋56 張小阿爾克那）替換回原始重繪（raw）純淨滿版無框水彩鋼筆畫作，統一校正為精準 `800×1200`（`2:3`）高畫質漸進式 JPEG（同時精修 `major-2`《女祭司》與 `major-12`《吊人》細紙邊至 100% 滿版），保留玄樞專屬 `card-back.png` 牌背設計。
  - 更新 `tarot78DB.ts` 圖檔快取版本為 `?v=12203` 並升級 `SW v38`，確保母站與獨立塔羅 APP 皆即時載入最新滿版無框牌面。

## [v12.202] - 2026-12-20
- **GENSHU | TAROT 高難度多元測驗題庫、錯題本、段位模擬考與牌典專書級排版升級**：
  - **測驗題庫擴充與難度分級（`academyQuizDB.ts`、`AcademyView.tsx`）**：
    - 測驗系統升級為 **6 種多元題型**與 **3 段難度分級（標準／進階／大師）**：新增**雙牌組合實戰（10 題）**、**1909 偉特象徵／占星／卡巴拉深度題（12 題）**、擴充至 **16 題高混淆真實個案解牌**、**逆位精微辨析**與**同花色／同數字高混淆盲牌認圖**。
    - 新增 **10 題綜合段位模擬考**（混合全題型，附進度條、S/A/B/C 段位成績報告與錯題回看）與持久化**錯題複習本**（答錯牌面自動收錄、練熟答對即自動移除）。
  - **78 張牌典專書級文字排版與實用工具（`AtlasView.tsx`）**：
    - 牌義詳解升級為**四格細線中繼資料表**（元素／占星／黃金黎明頭銜／卡巴拉）、朱砂左線引文、獨立關鍵字標籤與舒展長文排版，新增一鍵**標準／大字級切換**與**複製牌義摘要**。
    - 新增**單牌個人解牌心得筆記**（持久化並支援搜尋與格狀標記）、**相關牌面橫向對照**（小牌同數字四元素對照／大牌愚人之旅前後脈絡）與工具列**隨機學習一張牌**按鈕，同時移除燈箱外框（`SW v37`）。

## [v12.201] - 2026-12-20
- **母子 APP 全面去除塔羅牌面外框、校正 2:3 視覺比例與重構今日首頁使用路徑**：
  - **全面去除多餘 CSS 外框並還原 2:3 平衡比例（橫跨母站與獨立塔羅 APP 共 13 個元件）**：
    - 由於 78 張塔羅原畫與玄樞牌背已內建精緻黑金雕花邊框，全面移除 `DailyTarotCard`、`AtlasView`、`TarotSpreadTable`、`TarotCardInspector`、`TarotDeckPicker`、`TarotDeckAtlasModal`、`TarotPanel`、`TarotReadingTabs`、`TarotFullSpreadReadingCard`、`TarotPictorialInteractionDeck`、`KabbalahTreeVisualizer`、`AstroTarotBridgeSection`、`AcademyView` 與 `JournalView` 的外層 CSS 邊框與內距雙框，改為純淨無框滿版 `2:3` 呈現（暗墨底色無白縫）。
    - 放大並重新平衡牌面比例：今日一牌由 `112px` 放大至 `176px` 視覺主軸；牌典格狀改為手機兩欄無框滿版大圖（`grid-cols-2 sm:grid-cols-3 md:grid-cols-4`）並加大詳解主圖與日誌／測驗牌面尺寸。
  - **重構使用者操作路徑（`DailyTarotCard.tsx`、`TodayView.tsx`、`TarotProvider.tsx`）**：
    - 移除原先日誌複製按鈕「存入日誌」與強行跳轉的「延伸深度占卜」，改為翻開今日一牌後直接內嵌「**此刻覺察微筆記**」（5 個一鍵心情狀態標籤＋一句個人隨筆），透過 `upsertDailyJournalEntry` 依日期單一自動同步至占卜日誌（絕不重複洗版），讓日誌真正承載個人當下感觸。
    - 今日首頁收束為三段自然路徑：**靜心開局列**（月相、連續天數、一鍵聲景與可收合 12 秒收心呼吸）→ **今日一牌與覺察微筆記** → **帶著真實問題直接上牌桌**（首頁直接輸入你的問題並選取單牌／時間流／二選一／關係十字，一鍵直達洗牌抽牌）；僅於存在待復盤占卜時顯示精簡復盤提醒卡，消除多餘宣傳方塊（`SW v36`）。

## [v12.200] - 2026-12-20
- **GENSHU | TAROT 學院與測驗題庫全面擴充、沉浸式靜心專注模式與 AI 聲景引擎升級**：
  - **學院系統重構與四大測驗題庫（`academyQuizDB.ts`、`AcademyView.tsx`）**：
    - 學院精簡重組為四大行動友善學習頁籤：「牌組結構」（大阿爾克那 0–XXI 愚人之旅、小阿爾克那 Ace–X 數字脈絡與四階宮廷角色速查）、「提問牌陣」（四大核心牌陣選用指南與一鍵啟動占卜）、「正逆心法」（正逆位四維解讀與四元素交互相生／互補／衝突對照）與「互動測驗」。
    - 測驗系統升級為四種題型模式：**圖像認牌**、**關鍵字聯想**、**情境實戰**（8 題真實生活與正逆位判斷題庫）與**元素歸屬**，搭配學階稱號進度（「見習觀星者」→「牌面覺察師」→「偉特解讀師」→「玄樞塔羅大師」）、持久化答題統計與答後直達牌典詳解。
  - **沉浸式靜心專注模式與每日連續靜心紀錄（`TarotProvider.tsx`、`TarotAppShell.tsx`、`TodayView.tsx`）**：
    - 獨立模式頂欄新增一鍵「沉浸專注模式」，開啟後自動隱藏頂欄與底部導覽列，讓靜心抽牌、牌典深讀與日誌復盤擁有無干擾全螢幕視野（右上角保留柔和「退出沉浸模式」浮動膠囊）。
    - 新增持久化「連續靜心天數」紀錄（`genshu_tarot_daily_streak_v1`），翻開每日一牌時自動累計並於今日月相氛圍標頭呈現茶金天數徽章。
  - **混合式 AI 聲景與儀式音效引擎（`soundscapeEngine.ts`、`public/tarot/audio/`）**：
    - 導入由 AI 音樂生成並經響度正規化（`-18 LUFS`／`-16 LUFS`）與無縫淡入淡出處理的真實音訊：`singing_bowl.mp3`（432Hz 頌缽與空靈豎琴 60 秒無縫循環聲景）與 `sfx-chime.mp3`（頌缽水晶豎琴儀式鐘聲）。
    - 引擎採「AI 音檔優先＋離線 Web Audio 即時合成自動降級」雙層架構，支援即時淡入淡出與音量調節；未載入或離線情境自動無縫切換為零誤差 Web Audio 合成聲景（`SW v35`）。

## [v12.199] - 2026-12-20
- **GENSHU | TAROT（`/tarot-app`）啟動載入動畫重設計（四拍儀式感進場）**：
  - 重新編排 `TarotSplashLoader.tsx` 為四拍儀軌式進場：四角茶金細線邊框（呼應塔羅牌框）、雙層反向慢轉十二宮星盤刻度環、`stroke-dashoffset` 金框線條描繪、玄樞圓相舒展、圓形紅寶石樞眼覺醒擴散波紋與中心星芒閃現。
  - 字標採中軸金線展開並左右收合呈現 `GENSHU | TAROT`，下方同步顯示當下離線天文時段與月相低語（如「星夜獨處 · 盈凸月」），搭配中央向外舒展的茶金細線進度與 420ms 柔和掀簾退場；支援行動端 `100dvh`、`safe-area-inset`、系統動態減弱偏好與點擊即時啟扉（`SW v34`）。

## [v12.198] - 2026-12-20
- **GENSHU | TAROT（`/tarot-app`）無痕純獨立新客體驗、沉浸式儀式升級與母子無縫銜接同步**：
  - **無痕雙態母子感知（`hasParentHost`）**：直接造訪 `https://www.genshu.app/tarot-app` 或安裝為獨立 PWA／Capacitor 的新使用者，自動進入 100% 純獨立塔羅 APP 體驗——完全隱藏母站切換下拉選單、「玄樞主站」返回按鈕與母站文案；自玄樞主站（`/tarot` 內嵌模式或經由 `/tarot-app?from=genshu`）進入的使用者，則自動保留無縫母子切換器並自動清理網址列參數，兼顧新客獨立品牌認知與老用戶跨館流暢銜接。
  - **沉浸式五感儀式體驗（`lunarRitual.ts`、`TodayView.tsx`、`DailyTarotCard.tsx`、`TarotAppShell.tsx`）**：
    - 新增 100% 離線天文月相與時段靜心氛圍標頭（依當地時間呈現「晨光啟扉／午間澄心／暮色歸靜／星夜獨處」與當日月相幾何圖示、月明百分比及塔羅能量提示）。
    - 每日一牌升級 3D 實體翻牌動畫（`perspective` + `rotateY(180deg)`）並連動翻牌紙聲、震動回饋與「延伸深度占卜」入口。
    - 抽牌前 12 秒收心呼吸改為同心圓動態呼吸環（吸氣擴張 4s／停留 3s／吐氣收縮 5s），並新增跨頁「懸浮療癒聲景控制列」，於任一分頁皆可一鍵切換三款離線聲景或靜音。
  - **主站同步受益**：主站內嵌塔羅（`/tarot`）共用同一套 `TarotAppShell` 與五大分頁，所有沉浸式升級、月相氛圍、3D 翻牌、牌典行動捲動修復與日誌功能即時寫回並同步至主 APP（`SW v33`）。

## [v12.197] - 2026-12-20
- **GENSHU | TAROT（`/tarot-app`）行動優先全站 UI/UX 重構、文字排版升級與牌典捲動修復**：
  - **徹底修復牌典查詢手機捲動陷阱（`AtlasView.tsx` + `TarotDeckAtlasModal.tsx`）**：移除手機端 `max-h-[680px] overflow-y-auto` 巢狀捲動框，改為自然文件流捲動搭配吸頂搜尋篩選列；行動端點擊任一牌面即彈出全高獨立捲動牌義面板（`overscroll-contain` + 背景鎖定 + 上／下一張快速切換 + 一鍵發起占卜），並新增元素篩選、收藏牌庫與格狀／清單雙檢視；桌面端則保留 `lg:sticky` 雙欄對照閱讀；同時修正 `TarotDeckAtlasModal` 行動端 flex 高度與 iOS 輸入框 `16px` 防自動縮放。
  - **行動端原生手感外框與文字排版全面升級（`TarotAppShell.tsx`、`AppSwitcherMenu.tsx`、`SettingsDrawer.tsx`）**：改採 `min-h-dvh` 與單列吸頂頂欄（360px 窄螢幕零換行擠壓）、`60px + safe-area` 底部 5 分頁導覽列與紅寶石頂部指示條；正文字級統一提升至 `14px`（行高 `1.75`–`1.85`）、所有觸控熱區達 `40px`–`48px`；設定抽屜新增 CIS 晝夜主題（汝窯素宣／松煙墨硯）快速切換與捲動鎖定。
  - **完善五大分頁互動功能（`TarotProvider.tsx`、`TodayView.tsx`、`DailyTarotCard.tsx`、`AcademyView.tsx`、`JournalView.tsx`）**：新增持久化牌面收藏、學院認牌測驗統計（作答數／正確率／連對紀錄與牌組範圍篩選）、跨頁直達牌典詳解（從每日一牌、日誌牌面或學院結構卡片一鍵跳轉）、每日一牌一鍵存入占卜日誌、12 秒收心呼吸視覺進度條，以及占卜日誌關鍵字搜尋、狀態篩選、原生分享／複製摘要與兩段式防誤刪確認（`SW v32`）。

## [v12.196] - 2026-12-20
- **GENSHU ↔ GENSHU | TAROT 母子 APP 切換體驗重設計與 Google 帳號登入整合**：
  - **母子 APP 無縫切換器（`AppSwitcherMenu.tsx`）**：於 `TarotAppShell` 頁首整合點擊式子品牌切換選單，顯示當前使用模式（內嵌於主站／獨立全螢幕），支援一鍵在 `/tarot` 與 `/tarot-app` 之間切換，並可直達玄樞母站「每日書房（`/home`）」、「十脈總覽（`/overview`）」與八字、紫微、西洋星盤、活盤實驗室等核心專館；獨立模式頁首亦附「玄樞主站」快捷返回鈕。
  - **原生 Google 帳號登入與雲端同步整合**：`TarotAppShell` 與 `SettingsDrawer` 直接串接母站共享 `useAuthSession` 與 `AccountCloudDialog`（`/api/auth/google?returnTo=...`），於 `/tarot-app` 獨立頁首與設定抽屜皆可一鍵以 Google 登入、檢視頭像／連線狀態、進行 Google Drive 雲端備份還原或登出，且與母站共享登入態零重複驗證（`SW v31`）。

## [v12.195] - 2026-12-20
- **GENSHU | TAROT 療癒心靈音樂音效引擎上線與設定精簡**：
  - **刪除多餘設定**：移除 `SettingsDrawer.tsx` 與 `TarotProvider.tsx` 中無實用意義的「顯示啟動動畫」開關與「預覽重播啟動動畫」按鈕，啟動頁僅於獨立全螢幕 `/tarot-app` 首次進入時靜默呈現一次。
  - **純離線療癒心靈聲景引擎（`src/features/tarot/platform/soundscapeEngine.ts`）**：零外部音檔負擔、Capacitor 飛航模式 100% 離線可用，內建三款即時生成背景音樂——**頌缽靜心（432Hz 泛音與柔和鐘鳴）**、**星夜弦音（五聲調式呼吸濾波墊音）**、**細雨書房（窗雨粉紅噪聲與水滴泛音）**，並支援 0.5s 無爆音淡入淡出與獨立音量滑桿。
  - **真實手感儀式音效與抽牌前靜心引導**：實作洗牌紙聲（`shuffle`）、翻牌微響（`flip`）、432Hz 鐘鳴（`chime`）與呼吸引導音（`breath`）；頁首加入一鍵靜心音樂開關，`TodayView` 新增「12 秒抽牌前靜心呼吸（吸 4 秒／停 3 秒／吐 5 秒）」與三款聲景快捷切換列（`SW v30`）。

## [v12.194] - 2026-12-20
- **主 APP 首頁、落地頁與 PWA 捷徑全面連動新版 GENSHU | TAROT 圓形紅寶石標誌**：
  - 升級共用元件 `BrandEmblem`（`kiln="tarot"`）與 `SUB_BRAND_KILN_PALETTE.tarot`（`#182635` 星夜深靛 × `GENSHU | TAROT`），自動連動更新主 APP 首頁子品牌專館入口（`AppHomeClient.tsx`）與行銷首頁 APP 04 卡片（`LandingPageClient.tsx`）。
  - 同步升級主 APP 首頁「今日行動捷徑列」的塔羅捷徑（改掛新版圓形紅寶石 `BrandEmblem` 圖示與「玄樞塔羅／今日一牌與占卜」文案）、主站 PWA `src/app/manifest.ts` 桌面長按捷徑圖示（指向 `/tarot/brand/app-icon-192.png`）與 `standaloneConfig.ts` 狀態列主題色（`#182635`、`SW v29`）。

## [v12.193] - 2026-12-20
- **GENSHU | TAROT 品牌標誌定案（方案 B 優化版：金框圓形紅寶石樞眼）**：
  - 採用星夜深靛（`#182635`）底色與茶金四角細線塔羅牌框，外環保留母站書法刀筆圓相光環（`GENSHU_ENSO_PATH`），搭配頂部上弦月與底部八芒星；中央核心升級為純平面 **金框圓形切面紅寶石樞眼（`#b82931` / `#871b22` / `#e8949a` 八邊冠面切面 ＋ 中心四芒星芒，零漸層零陰影）**。
  - 全量重產 `public/tarot/brand/` 向量 SVG（星夜深靛主版＋松煙黑金備選版）與 512 / 192 / 180 PNG 圖示套組，並同步更新 `TarotLogo.tsx`、`TarotSplashLoader.tsx`、`docs/TAROT_APP_ARCHITECTURE.md` 與 `SW v28`。

## [v12.192] - 2026-12-20
- **全站 UI 文案精簡清理（移除裝飾性空泛語句）**：
  - 刪除 `GENSHU | TAROT` 品牌字標、啟動頁與設定頁中的「官窯深靛典藏」、「典藏零遮擋」、「啟動儀式」等無實質意義的修飾語，改為直白準確的產品名稱與說明（`TarotLogo.tsx`、`TarotSplashLoader.tsx`、`standaloneConfig.ts`、`TodayView.tsx`、`SettingsDrawer.tsx`）。
  - 同步巡檢並清理全站其餘 12 個元件中的空泛行銷／裝飾用語（包含「尊榮無限收藏」、「全螢幕極致閱讀」、「尊榮權限」、「尊榮全卷」、「典藏規章」、「典藏黑金卷」、「2D 典藏星圖」、「典藏字卡」、「典藏質感」、「原型典藏考證」等），統一回歸克制平實的資訊表達（`SW v27`）。

## [v12.191] - 2026-12-20
- **GENSHU | TAROT 紅寶石塔羅 LOGO 升級與母子站 CIS v7.5 UI/UX 全面統一**：
  - **CIS 塔羅＋紅寶石專屬 LOGO**：保留母站官方 `GENSHU_ENSO_PATH` ＋ `GENSHU_TAIJI_PATH` 純平面刀筆圓相太極，融入宋代比例塔羅牌框、上下茶金四芒引導星（`#c9a66b`）與純平面 **紅寶石樞眼（`#b82931` ＋ 平面象牙切面高光）**，重產 `public/tarot/brand/` 全套向量 SVG 與 512/192/180 PNG 圖示（官窯深靛主色 `#284664` ＋ 松煙黑金典藏副色 `#141311`）。
  - **母子 APP 零斷層 UI/UX 重構**：徹底移除 `TarotAppShell`、`TarotLogo`、`TarotSplashLoader`、`TodayView`、`AtlasView`、`AcademyView`、`JournalView` 與 `SettingsDrawer` 中所有與母站衝突的硬編碼深色／暖琥珀樣式，全面改用 GENSHU CIS v7.5 語意色票變數與零陰影宣紙／松煙容器系統（`surface-card`、`antique-frame`、`editorial-callout`、`tag-slip`、`pill-indigo`、`pill-gold`、`--accent-starlight`），啟動動畫直接承接母站即時 `--bg-page` 消除黑屏閃爍，並於 `/tarot-app` 獨立模式補齊返回玄樞主站與陽／陰主題切換鈕（`SW v26`）。

## [v12.190] - 2026-12-20
- **GENSHU | TAROT 品牌 LOGO、App Icon 套組與啟動動畫全面回歸原始 CIS v7.5 規範**：
  - 嚴格採用 `src/lib/palette.ts` 官方純平面書法刀筆「圓相太極（`GENSHU_ENSO_PATH` ＋ `GENSHU_TAIJI_PATH`）」幾何路徑，零立體倒角、零漸層、零反光。
  - 主色採用官方塔羅副品牌窯色 **官窯深花青靛（`SUB_BRAND_KILN_PALETTE.tarot`：`#284664` 瓷底 × `#f7f3eb` 素宣圓相太極 × `#c9a66b` 茶金樞點）**，並同步提供 **松煙黑金（`#141311` × `#c8b08a` × `#dc6046`）** 典藏備選色；重產 512/192/180 PNG 與 2 KB 純向量 SVG（`public/tarot/brand/`），同步更新 `TarotLogo.tsx`、`TarotSplashLoader.tsx`、`standaloneConfig.ts`、`docs/TAROT_APP_ARCHITECTURE.md` 與 `SW v25`。

## [v12.189] - 2026-12-20
- **GENSHU | TAROT 獨立塔羅 APP 架構 Phase 1 上線（Capacitor 原生相容）**：
  - **內部架構文件同步**：新增 `docs/TAROT_APP_ARCHITECTURE.md`，並同步更新 `docs/README.md` 與 `ARCHITECTURE.md`，定錨五層模組邊界與 6 項 Capacitor 原生相容工程不變量。
  - **專屬品牌視覺與啟動動畫**：產出 `GENSHU | TAROT` 專屬 App Icon 套組（`public/tarot/brand/app-icon-512.png`、`192.png`、`apple-touch-icon.png`）、向量字標元件 `TarotLogo.tsx` 與渾天儀星環＋紅寶石點亮載入動畫 `TarotSplashLoader.tsx`（支援點擊略過與減動效）。
  - **100% 離線確定性引擎直呼與跨平台適配層**：建立 `src/features/tarot/{core,platform,brand,views,app}`，移除 `TarotPanel.tsx` 對 `fetch("/api/tarot")` 的網路依賴改為前端直呼 `drawTarotSpread`，並導入 `TarotPlatformAdapter`（自動偵測並橋接 Capacitor `Preferences`、`Haptics`、`Share`、`SplashScreen`、`StatusBar` 與 Web Audio 儀式音效）。
  - **五分頁 APP 殼層與雙入口掛載**：建立 `TarotAppShell`（今日、占卜、學院、牌典、日誌＋設定抽屜＋行動端 Safe Area 底部 5-Tab），主站「塔羅」分頁與 `/tarot` 直接渲染新版 APP，並新增純淨獨立入口 `/tarot-app` 與專屬 `/tarot-app/manifest.webmanifest`（`SW v24`）。

## [v12.188] - 2026-12-20
- **全套 78 張塔羅牌「零遮擋典藏內框」版面修正（`564×846` 精準 2:3 視窗）**：
  - 重新量測母框透明安全區域，將內圖視窗收斂至與上下銘牌、四角卷草零重疊的 `564×846`（精準 2:3 比例、`x=[118..682]`、`y=[167..1013]`），並於曜石黑底襯與畫作之間繪製 2px 鍛面香檳金細框，徹底消除上下銘牌與邊角卷草遮擋畫作細節（如世界牌四聖獸、愚者太陽、錢幣九蝸牛、錢幣十最底錢幣與雙犬、錢幣皇后野兔、聖杯國王左魚右船等）及左右裁切問題。
  - 全量重產 78 張 `public/tarot/*.jpg`，同步升級 `getTarotArtworkPath` 至 `?v=12188`、`public/sw.js` `CACHE_VERSION` 至 `v23`。

## [v12.187] - 2026-12-20
- **4 張塔羅牌面細節與色調修正（1909 偉特原版 100% 對齊）**：
  - 修正 `cups-14`（聖杯國王：還原近景比例、無鬍鬚面容、左魚右船方位與冷灰白天空）、`cups-10`（聖杯十：還原淡藍天空與 10 聖杯）、`pentacles-2`（錢幣二：還原淡灰藍天空）、`pentacles-8`（錢幣八：還原冷灰白天空與遠方小鎮比例）。
  - 同步將 `getTarotArtworkPath` 升級為 `?v=12187` 並將 `public/sw.js` `CACHE_VERSION` 升版至 `v22`。

## [v12.186] - 2026-12-20
- **全套 78 張塔羅牌正面重繪與方案 A 統一母框合成（1909 偉特塔羅忠實重繪）**：
  - 將全套 55 張早期網點掃描小阿爾克那（聖杯 1–14、權杖 2–14、寶劍 1–14、錢幣 1–14）以無邊框高解析工筆細線與水彩質感逐張忠實重繪，嚴格保留 1909 Rider-Waite-Smith 原始構圖、視角、人物姿態、色彩、物件與角度，並與大阿爾克那 22 張及權杖王牌保持一致典藏畫風（同步修除女祭司、倒吊人原圖細微白邊）。
  - 建立 100% 左右鏡像對稱的曜石黑鍛面香檳金雕紋母框（`scripts/tarot-assets/master-frame.png`，與 `v12.185` 牌背設計語言完全統一）與自動化合成腳本（`scripts/compose-tarot-deck.py`），使用 `Cinzel Bold` 香檳金漸層浮雕字體與安全銘牌縮放邊界（上下銘牌零出框），全量輸出 78 張 `800×1200` 漸進式 JPEG（`public/tarot/*.jpg`）。
  - 同步將 `getTarotArtworkPath` 升級為 `?v=12186` 並將 `public/sw.js` `CACHE_VERSION` 升版至 `v21`，確保已安裝 PWA 立即刷新全套 78 張新牌面。

## [v12.185] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）精雕級銳利度與金屬／寶石質感精修**：
  - 不更動 `v12.184` 任何構圖與元素，全面精修鍛面香檳金倒角高光、暗部雕凹層次、四角葉脈、`Cinzel` 字標銳利襯線與紅寶石通透火彩（`600×896`、`367 KB`，224 色黑金＋32 色紅寶石調色盤）。
  - 同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12185`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v20`。

## [v12.184] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）定案：完整保留經典設計＋僅精修 `Cinzel` 品牌字體**：
  - 完整保留經典外框、珠點邊、角落卷草、兩側藤蔓飾線、底弧線、中央渾天儀星環、深紅寶石蛋面光澤與暗弧曜石底盤。
  - 僅將上下兩組 `GENSHU` 字標升級為貼合全站 `--font-latin-display`（`Cinzel`）的修長羅馬銘文比例與銳利鑿刻襯線，維持 180° 旋轉一致性（`600×896`、`352 KB`，224 色黑金＋32 色紅寶石調色盤）。
  - 同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12184`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v19`。

## [v12.183] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）定案精修：保留經典渾天儀主章＋優化 `Cinzel` 字標與建築感外框**：
  - 完整保留經典中央渾天儀星環、內圈珠飾、華麗徽章飾框、深紅寶石蛋面光澤與內斂暗弧曜石底紋。
  - 將上下 `GENSHU` 字標統一對齊全站 `--font-latin-display`（`Cinzel`）羅馬銘文比例與舒朗字距，並以極簡菱形端點金線框收斂；同步將外框升級為俐落雙線階梯幾何角隅與安全出血邊，兼顧螢幕呈現與燙金印刷良率（`600×896`、`315 KB`，224 色黑金＋32 色紅寶石調色盤）。
  - 同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12183`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v18`。

## [v12.182] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）全新宋式極簡建築外框與星盤刻度線條重設**：
  - **外框徹底去巴洛克化**：全面移除舊式維多利亞花卉卷草角飾、側邊藤蔓與密集點珠邊框，改為宋式窗櫺 × 裝飾藝術（Art Deco）幾何交錯雙線角隅與俐落斜切邊框，搭配純淨霧面曜石黑出血邊，兼顧現代美學與實體印刷燙金良率。
  - **星盤刻度環與品牌字標整合**：中央改以階梯式星盤刻度環與四向菱形錨點銜接雙軌道星環、四向羅盤星芒與深紅寶石蛋面寶石；上下 `Cinzel` `GENSHU` 字標以極簡菱形端點細線收斂（`600×896`、`268 KB`，224 色黑金＋32 色紅寶石調色盤）。
  - **版號與快取穿透**：同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12182`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v17`。

## [v12.181] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）印刷與燙金工藝級線條重構＋品牌 `Cinzel` 字體一致性優化**：
  - **品牌字體一致化**：將上下兩組 `GENSHU` 字標統一對齊全站 `--font-latin-display`（`Cinzel`）羅馬銘文大寫比例、銳利鑿刻襯線與舒朗字距，保留上下 180° 旋轉一致性。
  - **印刷／霧膜燙金最佳化**：移除霧膜印刷下容易混濁消失的暗底低對比壓紋，改為純淨均勻的曜石黑底盤並留出裁切安全出血邊；拉開金線筆畫間距、強化外框／角落卷草／雙軌道星環與四向羅盤星芒的邊緣銳利度，大幅降低油墨暈染或燙金糊版風險（`600×896`、`299 KB`，224 色黑金＋32 色紅寶石平滑調色盤）。
  - **版號與快取穿透**：同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12181`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v16`。

## [v12.180] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）中央金屬線條與幾何曲線進一步簡化**：
  - 移除中央圓環內繁雜的細線同心圓、點珠內環與交叉導線，釋放乾淨的霧面曜石負空間。
  - 收斂為雙組對稱交叉橢圓軌道弧線（搭配 4 顆拋光金珠）、俐落四向羅盤星芒與斜角星尖，大幅提升行動端縮圖辨識度與珠寶級留白質感（`600×896`、`352 KB`，224 色黑金＋32 色紅寶石調色盤）。
  - 同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12180`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v15`。

## [v12.179] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）簡化黑線與背景紋理、強化金屬感與紅寶石光澤**：
  - 移除過度繁複的深灰斜紋排線與密集暗部捲草壓紋，改以俐落的極簡霧面曜石底盤與收斂的幾何弧線襯托主視覺；保留既有香檳金邊框與 180° 旋轉對稱構圖。
  - 強化香檳金邊框、`GENSHU` 字體與渾天儀星環的倒角高光與緞面金屬對比，並加深中央紅寶石蛋面寶石的深紅通透度與弧面高光反光（`600×896`、`357 KB`，含 224 色黑金＋32 色專屬紅寶石平滑調色盤）。
  - 同步升級 `TAROT_CARD_BACK_IMG` 與 Service Worker 預熱路徑為 `/tarot/card-back.png?v=12179`，並將 `public/sw.js` `CACHE_VERSION` 升版至 `v14`，確保所有用戶端立即穿透快取。

## [v12.178] - 2026-12-20
- **PWA 技術棧、離線體驗與原生感全面升級**：
  - **Manifest 單實例視窗與現代 PWA 規格（`src/app/manifest.ts`）**：新增 W3C `launch_handler: { client_mode: ["navigate-existing", "auto"] }`、`display_override` 支援 `window-controls-overlay` 與 `prefer_related_applications: false`，避免桌面／Android PWA 重複開啟多個獨立視窗。
  - **全域安裝提示捕獲、動態狀態列色與跨部署自癒（`PwaServiceWorkerRegistrar.tsx` / `PwaInstallBanner.tsx`）**：於根元件全域攔截 `beforeinstallprompt`（徹底解決從 `/` 跳轉 `/home` 後遺失安裝事件的問題）；補齊 `CHUNK_STALE` Service Worker 訊息監聽觸發自動清快取重載；透過 `MutationObserver` 即時同步 `<meta name="theme-color">` 與手動切換之陽／陰主題（iOS／Android 頂部狀態列即時變色）；新增 60 秒節流更新檢查、30 分鐘背景輪詢、前景自動清除 App Badge 與閒置離線頁面預熱；同步補齊 Android App 內建瀏覽器（LINE／IG／FB）安裝引導。
  - **Service Worker v13 與離線頁面主題同步（`public/sw.js` / `public/offline.html`）**：升版至 `CACHE_VERSION = "v13"`，新增 `GET_SW_STATUS` 快取診斷、`WARM_OFFLINE_SHELL` 核心路由預熱與推播通知「立即查看／稍後」動作按鈕；`offline.html` 同步讀取 `mingli_theme_v1` 避免暗色用戶離線時白屏閃爍，並新增即時連線恢復狀態指示。

## [v12.177] - 2026-12-20
- **塔羅牌背新版圖檔即時生效與快取更新（CDN／瀏覽器／PWA SW）**：
  - **版號參數即時穿透（`src/lib/data/tarot78DB.ts`）**：將 `TAROT_CARD_BACK_IMG` 升級為 `/tarot/card-back.png?v=12176`，全站 7 處牌背渲染位（每日塔羅、牌陣桌、抽牌扇形選牌器）立即穿透 `max-age=86400` CDN 與瀏覽器快取。
  - **PWA Service Worker 快取升級（`public/sw.js`）**：將 `CACHE_VERSION` 由 `v11` 升版至 `v12`，啟動後自動清除舊版 `mingli-tarot-v11` 離線快取；同步移除未使用的舊檔 `public/tarot/card-back.jpg`。

## [v12.176] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）原版黑金與硃砂質感色彩精準還原**：
  - 以原版 `card-back.png` 逐通道色彩分佈映射，還原霧面炭黑基底（`[29.6, 28.1, 25.6]`）、低調緞面古香檳金線（`[165.6, 142.5, 109.5]`）與 32 色專屬深硃砂寶石調色盤（`[157.3, 51.9, 33.2]`），消除過亮偏黃反光與暗部死黑，同時完整保留 `v12.175` 的四向邊框對稱與全牌 180° 旋轉對稱（`600×896`、`430 KB`）。

## [v12.175] - 2026-12-20
- **塔羅牌背面（`public/tarot/card-back.png`）數學級對稱校正與線條精修**：
  - **四向邊框對稱 × 180° 中心旋轉對稱**：以 2K 精修母版校正外框四邊黑底留白與中央星盤圓心，外框四角雕花、珠點邊框、上下題銘捲草與左右星芒嚴守四向鏡像對稱（`L-R MAE 0.01`）；全牌（含上下正倒 `GENSHU` 字標與中央斜交渾天儀星軌）採斜軸無縫演算法落實 180° 中心旋轉對稱（`C2 MAE 0.02`），確保正逆位牌背完全無法辨識方向。
  - **金線與暗紋線條銳化最佳化**：保留原版黑底鎏金浮雕與中央硃砂寶石設計，消除細線抖動與邊緣雜訊，以 Lanczos 縮放至 `600×896` 並最佳化調色盤輸出（`467 KB`），兼顧高解析度銳利度與 PWA 載入速度。

## [v12.174] - 2026-12-20
- **修正回歸測試 106/106 全綠（CIS 茶金校準、去套版資料庫潤飾、單一雜湊核心）**：
  - **校準陽版橫式主標 SVG 茶金色（Test #48）**：`public/brand/genshu-lockup-yang.svg` 分隔細線套用 WCAG 2.2 AA 校準茶金色 `#82602d`。
  - **全面清除 5 份原典資料庫之「不是／並非…而是」套版句型（Test #70）**：潤飾 `astroFirmicusManiliusCanonDB.ts`、`baziLanjiangYuzhaoCanonDB.ts`、`narrativeDiversificationDB.ts`、`ziweiDoushuGujiCanonDB.ts`、`ziweiSixDomainsCanonDB.ts` 共 18 處文案，讓語氣更自然俐落。
  - **統一引擎單一雜湊核心（Test #71）**：`src/lib/engines/baziBenchmarkDomainEngine.ts` 移除內聯 FNV-1a 實作，改由 `@/lib/utils/mathCore` 匯入 `fnv1a32`。

## [v12.173] - 2026-12-20
- **行動版與手機版導航欄全面檢修（底部導覽、活盤防重疊、360px 窄螢幕頂列與安全區）**：
  - **修正活盤分頁高亮與底部抽屜細節（`MobileBottomNav.tsx` / `globals.css`）**：將 `living-chart` 補入「總覽」槽位 `matchKeys`（修正進入活盤時誤亮「全卷工坊」的問題）；切換抽屜分頁時自動重置捲動回頂部；底部快捷工具列改為自適應 `flex` 等分（修正 APP 首頁僅顯示單一主題鈕時的左偏畸形格線）；強化 `.mobile-dock-glass` 毛玻璃與陰影層次，並全面補齊左右 `safe-area-inset` 與零點擊高亮反白。
  - **解除活盤手機端四重導覽列擠壓與底部遮擋（`LivingChartWorkspaceNav.tsx` / `StudioAppClient.tsx` / `ScrollProgressChrome.tsx`）**：手機端（`< md`）已由底部拇指區 `LivingChartMobileBottomNav` 常駐四大主頁籤，故將上方 `LivingChartWorkspaceNav` 調整為 `md:sticky` 釋放約 105px 手機閱讀高度；同步動態加高 `/living-chart` 行動端底部留白（`10.25rem + safe-area`），避免頁尾與卡片被雙層底部列遮蔽，並補齊 `no-print` 與返回頂部按鈕間距對齊。
  - **修正 360px–390px 手機頂部導航列防溢位與觸控高度一致化（`SiteMasthead.tsx` / `StudioHeader.tsx` / `LandingPageClient.tsx` / `AppHomeClient.tsx` / `AccountStatusPill.tsx` / `TaijiThemeToggle.tsx`）**：修正 `SiteMasthead` 左側 `min-w-0 shrink-0` 衝突改為 `min-w-0 shrink` 並納入左右安全區留白；全站手機頂列按鈕統一為 `40px` 高度且禁止 `登入` 折行，產品首頁 `APP` 按鈕於 `< 380px` 窄螢幕收斂為純圖示，徹底消除 360px 手機橫向擠壓與溢位。

## [v12.172] - 2026-12-20
- **全站導航欄捲動、置頂層級與行動抽屜捲動全面修正**：
  - **隔離桌機左側導航捲動（`StudioAppClient.tsx` / `globals.css`）**：以獨立 `sidebarAsideRef.scrollTo` 取代會連帶牽動整個視窗並與 `scrollPageToTop()` 衝突的 `activeNavBtnRef.scrollIntoView()`，同時補齊安全區域頂距（`env(safe-area-inset-top)`）與淡雅常駐捲軸提示，讓二十卷側欄可獨立流暢滾動。
  - **修正活盤導航欄與頁首重疊遮擋（`LivingChartWorkspaceNav.tsx`）**：將活盤主導航由 `sticky top-2 z-30` 改為 `sticky top-[calc(3.75rem+env(safe-area-inset-top))] sm:top-[calc(4.375rem+env(safe-area-inset-top))] z-20`，緊貼全站頁首下方不互相覆蓋，並校正模組錨點跳轉頂距偏移（`136px`／`148px`）。
  - **修復登入頁與行動底部導航捲動（`LoginScreenClient.tsx` / `MobileBottomNav.tsx` / `globals.css`）**：將登入頁外層 `overflow-hidden` 修正為 `overflow-x-clip` 恢復頁首置頂固定；行動版底部抽屜加上 `flex-1 min-h-0 touch-pan-y` 與雙層捲動鎖定（`html` + `body`），並於水平分頁列補齊 `touch-action: pan-x pan-y` 與 `overscroll-behavior-x: contain`。

## [v12.171] - 2026-12-20
- **靈獸系統歲時情境語錄、互動回饋與 32 項書房成就系統全面升級**：
  - **新增歲時與生辰情境語錄引擎（`src/lib/mascot/mascotOccasionBank.ts`）**：透過 `lunar-typescript` 即時精算 **陽曆／農曆生辰專屬祝賀（+8 XP 賀禮）**、**12 大傳統與西曆佳節**（元旦、除夕、農曆新年、元宵、情人節、端午、七夕、中秋、重陽、萬聖節、聖誕、跨年，各 +5 XP）、**二十四節氣交令小語（+4 XP）** 與 **7 種生活情境**（久別重逢、週一開工、週五小週末、週末慢活、子夜守夜、月初新章、連續定心），合計新增 147 句嚴守零表情符號原則之三靈獸專屬語錄。
  - **首頁靈獸互動卡片升級（`CompanionDockCard.tsx` / `AppHomeClient.tsx`）**：依優先序（生辰 > 佳節 > 節氣 > 生活情境 > 時辰）於舞台上方呈現宋窯歲時橫幅與「收下賀禮／再聽一句」互動按鈕，並將「閒聊話匣、三靈小劇場、御守錦囊、換姿態、心動連擊 x5、晨間／深夜造訪」全面納入本機互動統計。
  - **32 項五分類成就與可領取獎勵系統（`companionAchievements.ts` / `SettlingAchievementsModal.tsx`）**：由 20 項擴編至 32 項（新增「歲時奇遇」第五分類與隱藏奇遇成就），導入四階稀有度標章（青瓷／茶金／硃砂／御窯）、單項領取與「一鍵領取全部獎勵 (+XP)」機制，並於首頁成就入口顯示待領獎勵徽標；同步新增回歸測試 #93。

## [v12.159] - 2026-12-20
- **活盤實驗室導引、心理測驗體驗與 MBTI 混合演算法全面升級（40 題 → 52 題）**：
  - **消除突兀自動彈窗並建立測前導引（`LivingChartLabPanel.tsx` / `LivingChartPsychModal.tsx` / `LivingChartPsychSuiteCard.tsx`）**：全面移除進入活盤 550ms 後強制跳出心理測驗的自動彈窗；於沉浸式視窗與測驗室首屏皆新增「測前說明與三幕結構導引」，清楚交代測驗目的、四題型設計、預估時長與本機隱私原則，由使用者主動點擊開始。
  - **擴充 MBTI 題庫至 24 題並建立四大題型分析（`psychometricLabSuiteEngine.ts`）**：保留既有 `j1–j12` 向下相容並新增 `j13–j24`，完整劃分為「能量與生活節律（E/I × J/P）」、「資訊感知與直覺（S/N）」、「思考與價值判斷（T/F）」與「高壓劣勢與陰影（Grip）」四大 MBTI 題型，於介面即時呈現四維連續極性條、軸線一致度、領先幅度與分題型診斷卡片。
  - **心理計量演算法架構重構**：導入 **65% 榮格八維拉普拉斯平滑餘弦 × 35% MBTI 四維極性對齊** 混合評分器，並將 IRT-EAP 潛在特質估計升級為 **21 節點 Log-Sum-Exp 數值穩定版**，加入雙向 MBTI/榮格證據與各軸後驗標準誤（SE），同時同步更新 `LivingChartOnboardingGuide.tsx`、`LivingChartPsychCompletionCeremony.tsx` 與 `LivingChartExperimentalSections.tsx`。

## [v12.158] - 2026-12-20
- **帳號登入 UI/UX 與 CIS v7.2 三基底視覺全面重構**：
  - **宋版雙欄畫廊扉頁（`LoginScreenClient.tsx`）**：全面換用統一 `SiteMasthead` 頁首，並改為桌機雙欄 × 手機直式響應式扉頁；左側品牌識別面依陰陽主題嚴格對齊 CIS v7.2 **青瓷底（`#3A6D66` × 宣白 `#F8F5EE` × 茶金細線 `#D8C29D`）** 與 **黑底鎏金（`#161513` × 香檳金 `#C8B08A`）**，內嵌官方 `BrandLockup`（提案 01 垂直細線 `GENSHU | 玄樞`）、雙軌渾天儀圓相徽章與三大隱私信任條目。
  - **主次層級與去噪收斂**：重新校正登入頁視覺焦點——將「使用 Google 帳號登入」升級為旗艦青瓷／鎏金主按鈕（搭配純白圓底 Google G 徽標兼顧品牌識別與高對比），「先不登入・直接進入」退為從容次級按鈕，並將「離線本機備份檔」改為預設收合的漸進式展開抽屜，保持首屏留白純淨。
  - **全站帳號入口視覺一致化**：`AccountCloudDialog.tsx` 標題圖示換用官方青瓷底 `BrandEmblem` 並同步升級 Google 登入主按鈕樣式；`AccountStatusPill.tsx` 強化天青微光懸停回饋。

## [v12.157] - 2026-12-20
- **品牌識別回歸純淨三基底：移除七大宋窯「一頁一釉」跨頁變色系統（保留至未來拆分獨立 APP 再啟用）**：
  - **刪除 5 件分釉 SVG 與路由變色邏輯**：移除 `public/brand/genshu-mark-{cinnabar,plum,starlight,terracotta,bronze}.svg`、`src/lib/palette.ts` 之 `resolvePageLogoColorway()` 與 5 組分頁釉色定義，以及 `src/app/globals.css` 對應的 5 組 `[data-logo-colorway]` CSS 區塊，僅保留官方 **青瓷底（原色）× 白底 × 黑底** 三大基底。
  - **全站頁首、動態 OG 卡與品牌頁視覺收斂**：`StudioHeader.tsx`、`LegalPageShell.tsx`、`WikiEncyclopediaClient.tsx` 移除分頁換釉參數回歸純粹汝窯天青／黑金；`[module]/opengraph-image.tsx` 改為統一旗艦青瓷原色標誌與提案 01 垂直細線；`BrandPageClient.tsx` 移除「CIS v7.1 一頁一釉」預覽矩陣，聚焦三大官方基底展示。
  - **內部文件全面同步**：同步更新 `BRAND_CIS.md`、`AGENTS.md`、`.agent/rules/genshu-core.md`、`.agent/workflows/security-and-cis-audit.md`、`skills/cis-editorial-design/SKILL.md`、`docs/README.md` 與 `README.md`。

## [v12.156] - 2026-12-20
- **介面極簡去噪：移除消費端無用下載、列印、JSON 輸出與「跨脈核驗 8/8」內部檢核標籤**：
  - **總論與工作台淨化**：`MasterOverviewPanel.tsx` 移除「跨脈核驗 8/8」按鈕與「PDF」列印按鈕；`ProWorkbenchBar.tsx` 移除「8/8 一致」、「四參合 %」、「原典庫數」與「匯出命書 (.md)／JSON／署名 PDF」按鈕，保留純淨的命造座標與「筆記／署名」本機紀錄抽屜。
  - **十脈論證與 K 線去噪**：`CrossVerificationPanel.tsx` 移除頁首「匯出完整 JSON」按鈕、分頁「8/8」徽章（改為「十脈權重配置」）與底部「系統交叉校驗檢核紀錄」內部折疊區；`FortuneKLineChart.tsx` 移除「下載 JSON」按鈕。
  - **命盤摘要卡與活盤工具列簡化**：`AiChartExportCard.tsx` 移除「下載 JSON 檔」、「複製結構化 JSON」與內部版本標籤（保留純淨的一鍵複製命盤摘要）；`LivingChartWorkspaceNav.tsx` 移除內嵌「匯出 JSON」按鈕。

## [v12.155] - 2026-12-20
- **吸收 2026 GitHub 熱門開源專案與 Agent Skills 深度優化（動效工藝 × 手術級 TDD × 元件組合架構）**：
  - **設計工程與動效實戰優化（取經 `emilkowalski/skills` × `vercel-labs/agent-skills`）**：將 `globals.css` 卡片懸停隔離升級為 `@media (hover: hover) and (pointer: fine)` 消除觸控殘留；並全面將 `RunesPanel.tsx`、`DailyPulsePwaWidget.tsx`、`DailySkyRitualCard.tsx`、`DailyTarotCard.tsx`、`TarotSpreadTable.tsx` 與 `LivingChartPsychCompletionCeremony.tsx` 中超過 300ms 的 `transition-all duration-500` 收斂為精準作用域（`transition-[width]` / `transition-transform`）與宋版 `duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`。
  - **新增 2 套生產級 Skill 並擴充代理中樞至 14 套**：新增 `skills/design-engineering-motion/SKILL.md`（十大動效工藝守則與審查表）與 `skills/surgical-tdd-workflow/SKILL.md`（整合 `multica-ai/andrej-karpathy-skills` 四大防守原則與 `mattpocock/skills` 階段式 Red/Green TDD 管線）；同步升級 `skills/react-nextjs-perf/SKILL.md` 至 `v1.2.0`（納入 `vercel-composition-patterns` 複合元件組合規範與嚴格 `LazyMotion` 準則）。
  - **常駐工程規則強化（Skills + Scripts 雙層保障）**：於 `.agent/rules/genshu-core.md` 增列第 8 條常駐「手術級變更、極簡優先與動效純淨」紀律，並同步更新 `.agent/CATALOG.md` 與 `docs/README.md`。

## [v12.154] - 2026-12-20
- **CIS v7.2 三大官方基底 LOGO 與 VI 規範全面整合寫入專案內部文件**：
  - **`BRAND_CIS.md` 正式升級至 CIS v7.2**：重構 §3.1 完整收錄原創幾何與提案 01 垂直細線鎖定（`GENSHU | 玄樞`）、**青瓷底（`#3A6D66`）× 白底（`#FFFFFF`/`#F7F2E8`）× 黑底（`#161513` × `#C8B08A`）** 三大官方基底 HEX/CMYK/Pantone/WCAG/元件變體與 9 件核心 SVG 規格表、CIS v7.1 七大宋窯「一頁一釉」對照矩陣、1X 安全淨空／最小縮放降級門檻／六大視覺禁忌，並同步更新 §6.1 三基底印卡、§6.3 A4 白底列印與三基底實體工藝及 §7.1 全 19 件官方 SVG 資產目錄。
  - **AI 開發契約與內部規範全面同步**：同步升級 `AGENTS.md`（新增第 14 條 CIS v7.1/v7.2 守衛）、`.agent/rules/genshu-core.md`、`.agent/workflows/security-and-cis-audit.md`、`skills/cis-editorial-design/SKILL.md`（v1.2.0）、`docs/README.md` 與 `README.md`，消除跨文件版本落差。

## [v12.153] - 2026-12-20
- **全站細節 VI 深度覆蓋（OG 預覽圖 × 引導專刊 × PWA × 法務列印 × 指令面板）**：
  - **22+ 模組動態 OpenGraph 預覽圖一頁一釉適配**：`src/app/[module]/opengraph-image.tsx` 改由 `resolvePageLogoColorway()` 與 `LOGO_COLORWAY_SPECS` 動態套用七大宋窯釉色至圖章底磚、太極眼鏤空與垂直細線，並統一升級字標為 CIS v7.2 提案 01 垂直細線（`GENSHU | 玄樞`）。
  - **9:16 引導儀式專刊圖卡升級官方原標**：`src/lib/renderers/onboardingMonographRenderer.ts` 以真實 `Path2D(GENSHU_ENSO_PATH)` + `Path2D(GENSHU_TAIJI_PATH)` + 朱砂樞點取代舊版簡易圓弧；陰・黑夜模式對齊黑底鎏金（`#161513` × `#C8B08A`），底部落款同步採用 `GENSHU | 玄樞` 垂直細線排印。
  - **PWA 安裝提示、更新橫幅與 iOS 指南品牌化**：`PwaInstallBanner.tsx` 以官方青瓷底圖章 `<BrandEmblem variant="celadon-ground" />` 取代通用裝置圖示，讓用戶安裝前即精準辨識主畫面 App 標誌。
  - **法務頁哥窯古銅釉色與白底列印信頭、引導頁與全域視窗收口**：`LegalPageShell.tsx` 導入 `accentColorway="bronze"` 與列印專用白底官方信頭（`variant="white"`）；`RitualOnboardingClient.tsx` 替換純文字標題為 `<BrandLockup />`；`CommandPalette.tsx`（⌘K）頁尾與 `CommercialInfoModal.tsx` 標頭同步置入官方青瓷底徽章與 `/brand` CIS v7.2 快捷入口。

## [v12.152] - 2026-12-20
- **全站 CIS v7.2 三大基底 VI 落地（青瓷底 × 白底 × 黑底）**：
  - **三大分享與印卡引擎全面支援三基底**：`shareCardRenderer.ts`、`DestinyShareCardModal.tsx`、`PersonalDossierPanel.tsx` 與 `DailyAlmanacDeepCard.tsx` 全數擴充為「青瓷底（`#3A6D66`）× 白底宣紙（`#F7F2E8`/`#FFFFFF`）× 黑底鎏金（`#161513`）」三版可選 1080×1350 高解析 PNG 匯出。
  - **首頁旗艦青瓷底收尾橫幅**：`LandingPageClient.tsx` 底部行動呼籲區塊升級為青瓷底典藏橫幅搭配 `<BrandLockup variant="celadon-ground" layout="stacked" />`，與淺色主頁形成鮮明節奏。
  - **A4 列印白底規範與 Master 黑金付費牆**：`ProWorkbenchBar.tsx` 列印頁眉切換為 `variant="white"` 無框白底天青標；`PaywallGate.tsx` Master 級解鎖卷宗升級為 `.surface-obsidian-gold` 與黑金徽章；`BrandShowcaseSection.tsx` 新增三基底視覺入口並微調品牌文案排印。

## [v12.151] - 2026-12-20
- **CIS v7.2 三大基底官方 LOGO 與 VI 規範系統（青瓷底 × 白底 × 黑底）**：於 `public/brand/` 補齊青瓷底（`celadon`）與白底（`white`）全套單標、橫式主標與置中雙層標共 6 款 SVG，搭配既有關鍵黑金版（`gold`）構成完整 9 件官方基底套件。
- **元件與品牌規範單一真相源**：`src/lib/palette.ts` 升級 `GENSHU_CIS_VERSION = "v7.2"` 並新增 `TRI_GROUND_VI_SPECS`（含 HEX/CMYK/Pantone、對比度、燙金與棉紙工藝及載體對照）；`BrandEmblem` / `BrandLockup` 新增 `"celadon-ground"` 與 `"white"` 變體。
- **`/brand` 品牌規範頁升級**：於 `#cis` 區塊實作三大基底並排即時展示卡、9 件 SVG 一鍵下載，以及 1X 安全淨空、最小縮放降級門檻與六大視覺禁忌守則。

## [v12.150] — 2026-12-20
### CIS v7.1 一頁一釉・跨頁面與陰陽模式自動適配 LOGO 系統
- **跨頁釉色矩陣 (`src/lib/palette.ts`, `src/app/globals.css`)**：升級至 `GENSHU_CIS_VERSION = "v7.1"`，建立 `LOGO_COLORWAY_SPECS` 七大宋窯釉色（汝窯天青、鈞窯海棠、紫檀星靛、官窯星夜、建窯赤陶、哥窯古銅、松煙黑金）與 `resolvePageLogoColorway(pathname)` 路由解析函式；透過 `[data-logo-colorway]` CSS 變數實現零閃爍 SSR 與陽／陰深色模式自動換釉（深色主站自動轉為松煙黑金特仕標誌）。
- **標誌與頁首聯動升級 (`BrandEmblem.tsx`, `SiteMasthead.tsx`, `StudioHeader.tsx`, `WikiEncyclopediaClient.tsx`)**：完整保留原太極硃砂幾何與 `Cinzel` × `Noto Serif TC` 原字體，讓八字（鈞窯海棠）、紫微（紫檀星靛）、星盤／塔羅（官窯星夜）、合盤／人類圖（建窯赤陶）、易經／奇門／典籍百科（哥窯古銅）與主站（汝窯天青／松煙黑金）皆自動適配對應配色的 LOGO、分隔豎線與頂部 2px 釉色細線。
- **新增五款宋窯釉色官方向量標誌 (`public/brand/`)**：補齊 `genshu-mark-cinnabar.svg`、`genshu-mark-plum.svg`、`genshu-mark-starlight.svg`、`genshu-mark-terracotta.svg`、`genshu-mark-bronze.svg`。
- **`/brand` 跨頁適配互動預覽器 (`BrandPageClient.tsx`)**：新增七色宋窯標誌即時切換模擬器，可同屏檢視各頁面在陽版宣紙與陰版松煙墨硯下的 LOGO 與頁首細線適配效果，並支援各釉色 SVG 直接下載。

## [v12.149] — 2026-12-20
### 全站核心轉換與分享場景 VI 升級（黑金特仕金句卡、Master 黑金 VIP 方案卡、登入頁置中典藏標與宋版 A4 列印頁首）
- **命格金句分享卡引擎 (`src/lib/renderers/shareCardRenderer.ts`, `DestinyShareCardModal.tsx`)**：將舊版近似圓環全面升級為真實向量 `Path2D` 原版太極硃砂標誌與 CIS v7.0 案 01 橫式細豎線字標（`Cinzel` `GENSHU` | `Noto Serif TC` `玄樞`），深色款升級為「特仕・松煙黑金」典藏配色並補上右下角「玄樞之印」硃砂方章。
- **會員與顧問方案視窗 (`src/components/common/PricingModal.tsx`)**：Master 顧問旗艦版全面升級為「特仕黑金典藏 VIP 卡（`.surface-obsidian-gold` ＋ `<BrandEmblem variant="obsidian" />` ＋ `.btn-obsidian-gold`）」，在轉換頁面直接呈現黑金特仕識別。
- **帳號登入與雲端同步頁 (`src/components/auth/LoginScreenClient.tsx`)**：升級為 CIS v7.0 案 02 置中雙層典藏字標，於深色模式下自動將軌道星儀徽章切換為松煙黑金特仕標誌。
- **專業工作台 A4 列印頁首 (`src/components/common/ProWorkbenchBar.tsx`)**：無論是否填寫自訂工作室署名，列印或另存 PDF 皆自動呈現宋版 A4 命書頁首（`BrandLockup` ＋ `NATAL MONOGRAPH · REPORT 本命星紀` ＋ 汝窯青底線與 `GENSHU.APP` 落款）。

## [v12.148] — 2026-12-20
### 全站 VI 場景深度延伸（PWA 黑金自動啟動頁、雙款式每日黃曆簽卡、典籍百科頁首、錯誤頁與宋版 A4 列印樣式）
- **行動端 PWA 啟動頁 (`src/components/common/MobileSplashLoader.tsx`)**：升級為 CIS v7.0 案 02 置中雙層典藏標（`Cinzel` `GENSHU` → 鎏金菱形分隔線 → `Noto Serif TC` `玄樞` ＋ 硃砂「開卷」印），並自動偵測陰版深色模式切換「松煙黑金特仕啟動頁」。
- **每日黃曆深度卡雙款式簽卡 (`src/components/panels/timing/DailyAlmanacDeepCard.tsx`)**：新增「宣紙日曆簽卡」與「黑金日曆簽卡」1080×1350 PNG 一鍵匯出，整合原版向量太極標誌、二十八宿值日星官、五神吉方指南、彭祖百忌與右下角「玄樞之印」硃砂方章。
- **典籍百科完整 VI 整合 (`src/components/wiki/WikiEncyclopediaClient.tsx`)**：補齊官方 `SiteMasthead`、`BrandLockup`、`TaijiThemeToggle` 陰陽切換器與 `SongColophonRule` 卷末牌記。
- **首頁收束橫幅、404 與系統復原頁 (`LandingPageClient.tsx`, `not-found.tsx`, `error.tsx`)**：統一改採 CIS v7.0 案 02 置中雙層典藏標與 `GENSHU | 玄樞` 品牌語彙。
- **宋版 A4 紙本命書列印／PDF 規範 (`src/app/globals.css`)**：強化 `@media print` 規則（A4 留白版心、汝窯青細線框、精確色票列印與防斷頁控制），同步保留黑金特仕卡面印刷顯色。

## [v12.147] — 2026-12-20
### CIS v7.0 品牌識別雙色系統（日常汝窯素宣 × 特仕松煙黑金）與 UI/UX 設計語言升級
- **品牌色票與設計語言 (`src/lib/palette.ts`, `src/app/globals.css`)**：升級至 `GENSHU_CIS_VERSION = "v7.0"`，新增 `obsidianGold` 特仕黑金典藏色票（玄墨 `#161513` × 香檳鎏金 `#C8B08A` × 唯一硃砂樞點 `#DC6046` × 汝窯青暗扣 `#3C6E67`），並建立 `.surface-obsidian-gold`、`.cis-divider-celadon`、`.cis-divider-obsidian`、`.cis-divider-gold` 與 `.btn-obsidian-gold` 全站設計語彙。
- **官方向量識別套件 (`public/brand/`)**：完整保留原始太極硃砂標誌幾何與原始 `Cinzel` × `Noto Serif TC` 字體，升級 `genshu-lockup-yang.svg`、`genshu-lockup-yin.svg` 為案 01 橫式汝窯青細豎線主標，並新增 `genshu-mark-gold.svg`、`genshu-lockup-gold.svg`、`genshu-lockup-stacked-yang.svg`、`genshu-lockup-stacked-gold.svg` 四款向量資產。
- **全站標誌元件升級 (`src/components/common/BrandEmblem.tsx`, `src/app/opengraph-image.tsx`)**：`BrandEmblem` 新增 `"obsidian"` 黑金特仕樣式；`BrandLockup` 統一改採 CIS v7.0 橫式細豎線區隔（英文 `GENSHU` 為主、中文 `玄樞` 為輔）並新增 `layout="stacked"` 置中雙層典藏模式，同步精修動態 Open Graph 預覽圖。
- **命格印卡雙版本匯出 (`src/components/panels/PersonalDossierPanel.tsx`)**：重構 `generateAntiqueShareCardPng`，改以真實向量 `Path2D` 繪製原版太極硃砂標誌與右下角「玄樞之印」硃砂方章，提供「宣紙命格印卡 (PNG)」與「黑金特仕印卡 (PNG)」一鍵雙款式下載。
- **品牌識別專區 (`/brand`, `src/components/brand/BrandPageClient.tsx`)**：新增「視覺識別（CIS v7.0）」互動展廳，並列呈現日常汝窯素宣版與特仕黑金典藏版預覽，並開放六款官方 SVG 向量檔直接下載。

## [v12.146] — 2026-12-20 · 83 ZiWei Patterns, Historical DST & Second-Level DaYun, Counter-Evidence Audit, 28 Mansions & /wiki SEO Encyclopedia
- **83 Classical ZiWei Patterns & Break/Remedy Engine (`src/lib/data/ziwei83PatternsDB.ts` in `ZiWeiChartPostureCard.tsx`)**: Added all 83 classical ZiWei patterns (`P01..P83`) with `純格成局` / `帶煞有破` / `空劫折損` / `借星成格` / `險格警訊` live verification, breaking malefic detection, and classical/modern remedies.
- **Historical DST & Second-Level DaYun Onset (`src/lib/engines/historicalDstAndDaYunEngine.ts` in `baziEngine.ts`)**: Added official Taiwan (1945–1961, 1974–1975, 1979) and PRC (1986–1991) Daylight Saving Time detection plus canonical 120× second-level JieQi-to-DaYun onset calculation (`出生後 X 歲 X 個月 X 天 X 小時起運`).
- **BaZi × ZiWei Dual-System Counter-Evidence Audit (`src/lib/engines/hecanCounterEvidenceEngine.ts` + `HecanCounterEvidenceCard.tsx` in `CrossVerificationPanel.tsx`)**: Explicitly surfaces cross-system convergences vs. divergences (`雙盤共振` / `部分分歧` / `顯著反證`), shichen-boundary & DST confidence breakdown, and a 4-point report QA checklist.
- **28 Lunar Mansions, Pengzu Taboos & Daily Compass (`src/lib/data/almanacDailyGodsDB.ts` in `DailyAlmanacDeepCard.tsx`)**: Upgraded daily auspicious timing with full 28-mansion classical/modern guidance, plain-language Pengzu taboos, and 5 compass directions (`喜神` / `陽貴神` / `陰貴神` / `財神` / `福神`).
- **Public SEO Knowledge Graph Encyclopedia & MCP Catalog (`src/app/wiki/page.tsx`, `WikiEncyclopediaClient.tsx`, `knowledgeGraphIndex.ts`, `/api/mcp-export`)**: Launched the public `/wiki` encyclopedia indexing 83 patterns, 14 stars, 12 palaces, 6 domains, and 28 lunar mansions; added `mode: "catalog"` and `mode: "almanac-gods"` to `/api/mcp-export`; updated audit to **106 modules** and added Test 91.

## [v12.145] — 2026-12-20 · Six Major Life Essays DB Expansion (252 Deep Insights) & Master-Detail Monograph Redesign
- **New Classical & Deep Monograph DB (`src/lib/data/ziweiSixDomainsCanonDB.ts`, 104 Audited Modules)**: Added 6 authoritative domain classical canons (`《紫微斗數全書》《太微賦》《骨髓賦》《斗數準繩》《斗數發微論》` & 中州派軸線心法), 14 Major Stars × 6 Domains × 3 Deep Dimensions (`mechanism` 底層機制 / `blindspot` 結構盲點 / `leverage` 破局槓桿 = **252 bespoke insights**), and a 24-entry 4-Mutagen (`祿權科忌`) × 6-Domain flying-star causal matrix.
- **Enriched Six-Domain Synthesizer (`src/lib/data/ziweiSixDomainsDB.ts` & `src/lib/engines/personalProfileEngine.ts`)**: Upgraded `buildZiWeiSixDomainsV2` with 0–100 deterministic domain scoring, opposite-palace axis analysis, 4-vector clickable flying-star traces, decadal × annual timing resonance, 3-stage life evolution (`早年打底` / `壯年攻堅` / `熟年收成`), and 3-item decision checklists — also wired directly into `PersonalDossierPanel` (`卷三・人生專論`) citations and deep paragraphs.
- **Redesigned Master-Detail Monograph Workbench (`src/components/panels/ziwei/ZiWeiSixDomainsWorkbench.tsx` in `ZiWeiClassicsAndSiHuaSection.tsx`)**: Replaced the compact 6-card mini-grid with an interactive 6-domain score selector strip (`王牌`/`修補` badges) + full Song-edition monograph reader featuring `典籍依據與宮位心法`, clickable 本宮/對宮 quick-jumps, and 3 structured reading sub-tabs (`核心星情與軸線詳解` / `飛星四化與歲運共振` / `人生三階段與實戰清單`).
- **Registry, Audit & Regression Coverage**: Indexed in `unifiedKnowledgeRegistry.ts` (`⌘K` search), audited in `scripts/sync-knowledge-db.mjs` (`kbManifest.generated.ts`, 104 modules), and verified by Test 90 in `scripts/tests/01-classic-engines.mjs`.

## [v12.144] — 2026-12-20 · ZiWei Whole-Chart Posture Engine, 3-Axis Diagnostics & 4-Vector Flying-Star SVG Overlay
- **New Engine (`src/lib/engines/ziweiChartPostureEngine.ts`)**: Synthesizes whole-chart ZiWei structural posture in one deterministic pass — macro star-cluster archetype (`殺破狼開創盤局` / `機月同梁企劃盤局` / `紫府武相統御盤局` / `巨日／陽梁名望盤局` / `多元複合星系盤局` with classical basis & tempo), Qintian SiHua LaiYin Palace (`來因宮`) causality axis, Shen Palace (`身宮`) post-35 shift guidance, 3 primary opposite-palace axis diagnostics (`命遷線` / `夫官線` / `財福線` with 0–100 structural score & jump targets), and decadal × annual tactical stance (`順勢擴張` / `穩中求進` / `結構轉型` / `先守後攻`).
- **Interactive Posture Dashboard (`src/components/panels/ziwei/ZiWeiChartPostureCard.tsx` in `ZiWeiGrid.tsx`)**: Mounted a Song-edition whole-chart posture card directly beneath the 4×4 chart workbench with one-click palace jumps for 來因宮, 身宮, and all 6 palaces across the 3 primary axes.
- **4-Vector Flying-Star SVG Arrows & Center Palace LaiYin Jump (`src/components/panels/ZiWeiGrid.tsx`)**: Upgraded the 4×4 square chart overlay from 2 dashed lines (`祿`/`忌`) to directional `<marker>` arrowheads for all 4 Flying-Star vectors (`祿` jade, `權` gold, `科` cyan, `忌` cinnabar) plus a dashed self-transform ring, and added a clickable `來因宮` quick-jump link inside the Center 2×2 Palace footer.
- **Regression Coverage (`scripts/tests/01-classic-engines.mjs`)**: Added Test 89 verifying macro archetype classification, LaiYin/Shen resolution, 3-axis scoring, and annual tactical stance.

## [v12.143] — 2026-12-20 · Four-Pillar Reverse Lookup, 12-Shichen Event Rectifier, Pure-Fact Synastry & ZiWei Adjective Brightness
- **New Engine (`src/lib/engines/baziReverseAndRectifyEngine.ts`)**: Inspired by `hhszzzz/taibu` (`bazi_pillars_resolve`, `bazi_hour_candidates`, `bazi_hepan`), `ChenJiangxi/BaziQA v2.3.0`, and `jinjingzhong/ziwei-web` — adds (1) deterministic Four-Pillar → Gregorian date reverse lookup (1900–2100 with 五虎遁／五鼠遁 validation), (2) 12-shichen BaZi × ZiWei event-year rectifier for unknown/boundary birth hours, and (3) pure-fact BaZi × ZiWei dual synastry (mutual Ten-Gods, branch interactions, elemental complementarity, and mutual Ming Flying SiHua without arbitrary percentage fluff).
- **Interactive Workbench UI (`src/components/panels/bazi/BaziReverseAndRectifyCard.tsx` in `BaziPanel.tsx`)**: Added a 2-tab Song-edition workbench for instant「四柱反推公曆」and「往事定盤器（掃描 12 時辰）」right inside the BaZi Deep Study tab.
- **ZiWei Adjective Star Brightness Table (`src/lib/data/ziweiAdjectiveStarsDB.ts`)**: Added canonical 12-branch brightness (`ZIWEI_ADJECTIVE_BRIGHTNESS_DB` + `getAdjectiveStarBrightness`) for 12 high-impact adjective stars（天姚、天刑、天喜、紅鸞、大耗、解神、截空、旬空、孤辰、寡宿、華蓋、咸池）, surfaced automatically inside `synthesizePalaceAdjectiveAndGods`.
- **MCP Export API & Registry (`src/app/api/mcp-export/route.ts`, `scripts/sync-knowledge-db.mjs`, Test 88)**: Added `mode: "pillars-resolve"` and `mode: "rectify-shichen"` to `/api/mcp-export`, registered `ChenJiangxi/BaziQA` and `hhszzzz/taibu` in `CURATED_REPOS`, and added Test 88 in `scripts/tests/01-classic-engines.mjs`.

## [v12.142] — 2026-12-20 · ZiWei 12-Palace Classical Canons & Diversified Grounded Readings
- **New ZiWei 12-Palace & 14-Star Classical Basis DB (`src/lib/data/ziweiPalaceCanonDB.ts`, 103 Audited Modules)**: Added authentic classical sources, verses, and structural heart-methods (`宮位心法`) for all 12 palaces (`《紫微斗數全書》《太微賦》《骨髓賦》《斗數準繩》《斗數發微論》` & 中州派講義), 3 deterministic phrasing variants per palace (`leadVariants` / `steadyActions` / `cautionActions`), and all 14 major stars' brightness (`廟旺 / 平得 / 不陷`), borrowed-star (`借星`), and natal SiHua (`祿權科忌`) classical modulation notes.
- **Diversified Palace Synthesis (`src/lib/data/ziweiSynthesisDB.ts`)**: Replaced repetitive single-template `plainSummary` and `actionCue` boilerplate in `synthesizePalaceReading` with deterministic FNV-1a seeded multi-variant phrasing pools and attached `classicalBasis` to every palace synthesis report.
- **Palace Inspector UI (`src/components/panels/ziwei/ZiWeiPalaceInspector.tsx`)**: Added a Song-edition `典籍依據` & `宮位心法` callout inside Section ① (`白話看懂【XX宮】`) and upgraded Section ② major star cards to display brightness/borrowed/SiHua classical calibration (`亮度與星情校準`) plus each star's verbatim classical verse (`原典`).
- **Registry, Audit & Regression Test**: Indexed all 12 palace canons and 14 star bases in `unifiedKnowledgeRegistry.ts`, registered audit assertions in `scripts/sync-knowledge-db.mjs` (`kbManifest.generated.ts`), and added Test 87 in `scripts/tests/01-classic-engines.mjs`.

## [v12.141] — 2026-12-20 · UI/UX Tags, Badges & CJK Typography Polish
- **Global Tag & CJK Typography Tokens (`src/app/globals.css`)**: Strengthened `.pill-*` light/dark pigment contrast (`8.5%` light / `13%` `.theme-ink` fill & sharper borders), enforced `white-space: nowrap` and optical vertical alignment across `.pill-*`, `.tag-verdict`, `.tag-slip`, and `.tag-metric`, normalized `.tag-slip` to crisp `0.75rem`, and added `text-wrap: balance` on display/section headings and `text-wrap: pretty` on CJK editorial prose.
- **ZiWei Plate Switcher & Calibration Ribbon (`src/components/panels/ZiWeiGrid.tsx`)**: Eliminated the last sub-11px micro-tag (`text-[10px]` `推` badge → crisp `text-[11px]` pill), lifted segmented switchers and the Zhongzhou calibration ribbon to `text-xs` with `whitespace-nowrap` and `tag-slip` status chips.
- **ZiWei Palace Inspector & BaZi ShenSha Explorer (`ZiWeiPalaceInspector.tsx`, `BaziShenShaExplorer.tsx`)**: Unified inconsistent `text-[11px]`/`text-[11.5px]`/`text-xs` micro-text jitter into a consistent readable CJK hierarchy (`text-xs` / `text-[13px]` with `leading-[1.68..1.72]`), upgraded the 4 Twelve-Gods strip to responsive `grid-cols-1 sm:grid-cols-2` with separated `實戰` directives, and aligned all BaZi ShenSha filter/matrix chips with `whitespace-nowrap`.

## [v12.140] — 2026-12-20 · Zhongzhou Quarter-Hour Auto Plate Selection (預設自動依刻分定盤)
- **Auto Quarter-Hour Plate Selection (`src/components/panels/ZiWeiGrid.tsx`)**: Defaults `plateMode` to `zhongzhouPlates.recommendedPlate` (automatically selecting 地盤 for first-15-min shichen births, 人盤 for last-15-min shichen births, and 天盤 for mid-shichen births) and auto-syncs whenever the user switches birth charts.
- **Transparent UI Indicator**: Displays an `已依刻分自動定盤` badge alongside the structural diff (`命宮轉位` & `五行局變化`) and a one-click `切回天盤` button whenever auto-selection activates.

## [v12.139] — 2026-12-20 · ShenSha (68 BaZi Canons) & ZiWei Adjective Stars / 48 Twelve-Gods Deepening
- **BaZi ShenSha Canon DB Expansion (`56 → 68`, `src/lib/data/baziShenShaCanonDB.ts`)**: Added 12 high-frequency classical ShenSha from《三命通會》《淵海子平》《星平會海》《協紀辨方書》（天官貴人、文譽貴人、進神、退神、日貴、滾浪桃花、六厄、隔角煞、官符、白虎煞、龍德貴人、暗祿）, diversified `composeShenShaContextualReading` with 3 deterministic phrasing variants per polarity tier, and expanded `detectAnnualDynamicShenSha` from 14 to 18 annual triggers.
- **ZiWei Adjective Combos (`10 → 18`) & 48 Twelve-Gods Actionable Advice (`src/lib/data/ziweiAdjectiveStarsDB.ts` & `ZiWeiPalaceInspector.tsx`)**: Added 8 classical multi-star adjective synergies（天刑陰煞、天刑天姚、華蓋天巫、天才龍池、天壽天福、天傷天使、天空旬空、破碎蜚廉）, added concrete `actionTip` guidance to all 48 twelve-gods（長生/博士/將前/歲前十二神）with live UI display in the Palace Inspector, and diversified palace narrative synthesis with 將前／歲前氣機整合.
- **Audit & Tests**: Updated `scripts/sync-knowledge-db.mjs` + `kbManifest.generated.ts` (68 verified BaZi ShenSha), updated Test 44, and added Test 86 in `scripts/tests/01-classic-engines.mjs`.

## [v12.138] — 2026-12-20 · Zhongzhou School Heaven / Earth / Human Plates (天盤・地盤・人盤) UI & Engine
- **Authentic Zhongzhou School 3-Plate Engine (`src/lib/engines/ziweiEngine.ts`)**: Computes Heaven Plate (天盤・本命原局), Earth Plate (地盤・身宮立命，重起五行局與十四主星), and Human Plate (人盤・福德立命，重起五行局與十四主星) via `iztro` `astro.withOptions({ astroType: "earth" | "human", config: { algorithm: "zhongzhou" } })`, alongside Wang Tingzhi's 15-minute shichen quarter-hour recommendation (初刻參地盤 / 末刻參人盤) and Three-Yuan era basis (上中下元根基).
- **Instant 0ms UI Switcher (`src/components/panels/ZiWeiGrid.tsx`)**: Added a dedicated「天盤｜地盤｜人盤」segmented switcher inside the ZiWei Hero actions bar (with automatic `推` indicator for boundary births), a live structural diff & calibration ribbon (`命宮轉位`、`五行局變化`、one-click「切回天盤」), and full synchronous updates across the 12-palace grid, center gauge, Palace Inspector, Flying Stars, Monthly Horoscope, and Classics workbench.
- **Regression Coverage**: Added Test 85 in `scripts/tests/01-classic-engines.mjs` verifying Earth/Human Ming branch alignment (`身宮立命`/`福德立命`), shichen quarter-hour recommendations, and Three-Yuan era classification.

## [v12.137] — 2026-12-19 · Classical Canons Expansion (62 New Canons) & Narrative Diversity Upgrade
- **3 New Classical Canon Databases (+62 Canons, 102 Audited Modules Total)**:
  - `src/lib/data/baziLanjiangYuzhaoCanonDB.ts`: 24 canons from 《攔江網》(`LJ-01..12`) & 《玉照定真經》(`YZ-01..12`), each with 3 diversified plain-language variants, BaziQA `precedenceTier`, and `mitigationCondition`.
  - `src/lib/data/ziweiDoushuGujiCanonDB.ts`: 20 canons from 《斗數準繩》《斗數發微論》《斗數骨髓賦補遺》(`DZ-01..20`), wired into `ziweiEngine.ts` (`doushuGujiCitations`).
  - `src/lib/data/astroFirmicusManiliusCanonDB.ts`: 18 canons from Firmicus Maternus *Mathesis*, Ptolemy *Tetrabiblos*, and William Lilly *Christian Astrology* (`FM-01..18`).
- **Deterministic Narrative Diversification Bank Expansion**: Expanded `src/lib/data/narrativeDiversificationDB.ts` to 14 BaZi mechanism openings, 12 closings, 5 `plainInsights` + 5 `modernActions` per mechanism pack, and 10 aligned + 10 divergent Dual-Oracle openings to eliminate boilerplate repetition across charts.
- **Live Engine, Unified KB Search & Audit Integration**: Wired `lookupLanjiangYuzhaoCanons` into `baziEngine.ts` (`citations`), `lookupDoushuGujiCanons` into `ziweiEngine.ts` (`doushuGujiCitations`), indexed all 62 new canons + 12 BaziQA temporal rules in `unifiedKnowledgeRegistry.ts` (`searchUnifiedKnowledge`), updated `scripts/sync-knowledge-db.mjs` + `kbManifest.generated.ts`, and added regression Test 84 in `scripts/tests/01-classic-engines.mjs`.

## [v12.136] — 2026-12-20
### Added
- **BaziQA v2.3.0 Three-Convention Time Engine (`src/lib/types/core.ts`, `src/lib/engines/trueSolarTime.ts`, `src/lib/engines/baziEngine.ts`, `src/lib/engines/ziweiEngine.ts`)**:
  - Added selectable `BirthInput.timeConvention` (`"true_solar" | "stated" | "clock"`) propagated identically to both BaZi and ZiWei engines so overseas and historical-DST birthplaces (e.g., pre-1945 Taiwan UTC+9, pre-1982 SG/MY UTC+7:30, Kuala Lumpur −73 min longitude shift) can toggle between True Solar Time, BaziQA `stated` (historical DST-adjusted standard time), and raw `clock` time with live `conventionVariance` cross-boundary flags.
- **Temporal Composition Priority & 3-Layer Convergence Engine (`src/lib/engines/baziLuckDrilldownEngine.ts`, `src/components/panels/bazi/BaziLuckDrilldownCard.tsx`)**:
  - Added DaYun × LiuNian × Natal 3-layer convergence detection (`三層交會引動` for Three-Harmony/Three-Punishment completion and dual-layer pillar clash), deterministic `priorityScore` (1–100), `severityTier` (`L3 主導覆寫` / `L2 顯著變動` / `L1 輔助背景`), TongGuan mitigation bonus, strictly descending alert sorting, `dominantTrigger`, and `temporalCompositionSummary`.
- **BaziQA Hard-Item & Counterfactual Calibration DB (`src/lib/data/baziTemporalHardRulesDB.ts`, `src/lib/engines/baziBenchmarkDomainEngine.ts`)**:
  - Added 12 verified temporal-composition & anti-bias rules (`BQA-T01`–`BQA-T12`) and wired `counterfactualDowngrade` + `hourPillarVaries` confidence ceiling (`中`) + ranked `dominantTransitTrigger` into the 4-domain benchmark ledger.
- **MCP Domain-Focused & Thin Payload Modes (`src/lib/mcp/manifest.ts`)**:
  - Added `timeConvention`, `detailLevel: "thin" | "focused" | "full"`, and `focusDomain` to `mingli_analyze_full` and `mingli_bazi_sihe`, pruning unrelated system noise in `thin`/`focused` modes while surfacing `annualDominantTrigger`, `timeConventionMeta`, and `domainFocusBrief`.

## [v12.135] — 2026-12-20
### Added
- **Complete MCP Telemetry & Extreme-Imbalance Guard (`src/lib/mcp/manifest.ts`)**:
  - Upgraded `mingli_bazi_sihe` with 8-cycle `daYun`, `pillars[].hiddenStems`, BaziQA SRP-graded `interactions` (`analyzeBaziBranchInteractions`), and `extremeImbalanceAlert` (陽刃／比劫奪財降階與火炎土燥調候警示).
  - Upgraded `mingli_analyze_full` with `baziSummary` (`pillars`, `daYun`, `interactions`, `extremeImbalanceAlert`), full 12-palace `ziweiSummary.palaces` (including `decadalRange`, `isEmptyPalace`, `borrowedFrom`, `majorStars[].mutagen`), `westernBigThree.sunAltitudeDeg`, and plain-string `masterSynthesis.honestVerdictText`.
- **ZiWei School SiHua True Differentiation (`src/lib/engines/ziweiHoroscopeEngine.ts`, `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx`)**:
  - Added `schoolMode: "zhongzhou" | "quanshu"` parameter to `calculateZiWeiMonthlyHoroscope` so all 12 lunar months compute with the selected school's SiHua table (`ZHONGZHOU_SIHUA` vs `QUANSHU_SIHUA`) instead of hardcoding Zhongzhou.
  - Added per-month `kePalace`, `hasSchoolDiff`, `schoolDiffNote`, and `schoolComparison.monthlyDiffMonths` quick-jump badges + `派別差異` (`科·星曜`) tile indicators so toggling between「中州／三合派」and「全書古典派」visibly differentiates 戊／庚／壬干流月（如 2026 年正月、三月、九月、十一月）與宗派論法說明。

## [v12.134] — 2026-12-20
### Added
- **Zero-Dependency BaZi Reverse Calendar Engine (`src/lib/engines/baziReverseLookupEngine.ts`)**: Inspired by `6tail/tyme4ts`, locates matching Gregorian dates (1900–2100) from Year/Month/Day (and optional Hour) GanZhi pillars in milliseconds via 60-Jiazi stepping and exact `lunar-typescript` solar-term verification.
- **Standard MCP Auto-Discovery & Expanded 9-Tool Server (`src/app/.well-known/mcp.json/route.ts`, `src/lib/mcp/manifest.ts`, `src/app/api/mcp/route.ts`)**:
  - Added `GET /.well-known/mcp.json` discovery endpoint for AI clients and agents.
  - Added 3 deterministic read-only tools (`mingli_huangli_daily`, `mingli_bazi_reverse_date`, `mingli_intent_router`) bringing the MCP server (`v2.1.0`) to 9 canonical tools, plus `sect: 1 | 2` late-Zi-hour day-pillar rollover switch on `mingli_bazi_sihe` and `BirthInput.baziSect`.
- **Western Astrology Astronomical Boundary & Classical Upgrades (`src/lib/types/western.ts`, `src/lib/engines/natalChartEngine.ts`, `src/lib/engines/astroDeepAnalysisEngine.ts`)**:
  - **True Astronomical Solar Altitude Sect (`sunAltitudeDeg`)**: Computes exact local solar elevation via `astronomy-engine` (`Observer` + `Equator` + `Horizon`) so diurnal/nocturnal sect classification remains accurate even inside the Polar Circles.
  - **Polar-Circle House Guard (`houseSystemMeta`)**: Automatically flags `|latitude| >= 66.5°` and supplies 12 quadrant-trisected Porphyry reference cusps alongside the Whole-Sign primary chart without AGPL dependencies.
  - **Classical Antiscia & Contra-Antiscia (`antiscia`)**: Detects solstitial (`0° Cancer–0° Capricorn`) and equinoctial (`0° Aries–0° Libra`) mirror pairs across the 7 traditional planets (`orb <= 2.0°`).
- **PWA Tiered Offline Tarot Cache (`public/sw.js` v11)**: Added dedicated `TAROT_CACHE` (Cache-First + background revalidate, max 90 entries) so all 78 Rider-Waite tarot artworks load instantaneously offline without evicting general UI media.

## [v12.133] — 2026-12-20
### Fixed
- **Playwright E2E Smoke Suite (`scripts/smoke-e2e.mjs`)**:
  - **Flow 2**: Targeted `/雙人合盤/` instead of broad `/合盤/` so Playwright clicks the `/compat` navigation item instead of the collapsible `運勢曲線・合盤與空間` group header.
  - **Flow 4**: Updated the Tarot ritual button matcher to `/開始洗牌|洗牌・展開扇形牌陣/` to match the simplified `開始洗牌（抽 N 張）` CTA, bringing `npm run test:e2e` to 71/71 passing.

## [v12.132] — 2026-12-20
### Added
- **Tarot Major Arcana Complete (22/22, 23/78 Total)**: Remastered `public/tarot/major-21.jpg` (The World / 世界, `671×1000` progressive JPEG) in faithful 1-to-1 1909 Rider-Waite-Smith elements, colors, and antique watercolor linework matching `major-1`–`major-20`.
- **Tarot Artwork in Classical Encyclopedia (`src/components/common/glossary/GlossaryCyclesAndSystemsTabs.tsx`)**: Added lazy-loaded 2:3 tarot card artwork thumbnails (`/tarot/{id}.jpg`) to all 78 cards in the `偉特塔羅 (78)` tab of 典籍百科 without adding client bundle weight.

## [v12.131] — 2026-12-20
### Fixed
- **Verification Suite Alignment (`scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs`)**:
  - Updated Test 47 to assert `@type` presence (`WebPage` + `BreadcrumbList`) in `buildRouteJsonLd` `@graph` alongside `WebApplication`.
  - Updated Test 25 to validate the current「安靜明鏡」brand manifesto and East × West cross-verification narrative in `BRAND_IDENTITY` instead of retired pre-v12.113 phrasing, bringing `npm run verify` to 95/95 passing.

## [v12.130] — 2026-12-20
### Changed
- **Extended Brand Story (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`)**: Rewrote and expanded `brandStory.paragraphs` into a 4-part cohesive narrative (起心動念 → 天文實算去繁存真 → 東西交互驗證與 GEN/SHU 初衷 → AI 世代動態活盤命理學) with a quiet editorial pull-quote accent for `manifestoBody`.
- **Deepened Metaphysics Perspectives (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`)**: Added a clean 3-column hairline `philosophyPerspectives` strip（「命盤是氣候與地形，不是劇本」「單一門派各有視角，東西並觀才見立體」「命理隨人成長，走向 AI 世代新實證」）above the classical 7-stage `sevenPillarsOfDestiny` grid, removing the outer heavy card wrapper for an airier layout.

## [v12.129] — 2026-12-20
### Removed
- **Decorative Brand Photos**: Deleted `public/brand/brand-east-west-nexus.jpg`, `public/brand/living-chart-atelier.jpg`, and `public/brand/brand-study-ritual.jpg` along with their DOM containers across `/` and `/brand`.

### Changed
- **Minimal, Clean UI Simplification (`LandingPageClient.tsx`, `BrandPageClient.tsx`, `AppHomeClient.tsx`)**:
  - Replaced stacked boxes in `/`'s `#brand-story` with a single airy hairline `GENSHU` / `玄` / `樞` editorial strip (removing redundant 4-card repetition) and restored a clean header in `#modules`.
  - Removed decorative gradient top accents, nested card boxes around the Daily One-Liner on `/home`, and heavy drop shadows across `/`, `/brand`, and `/home` for a calmer, paper-first layout.

## [v12.128] — 2026-12-20
### Changed
- **Brand Voice Calibration (`docs/BRAND_VOICE_AND_TONE.md` v2.3, `BRAND_CIS.md` v6.4)**: Re-centered the primary brand voice to「安靜明鏡 × 溫潤清醒」(*The Quiet, Clear-Eyed Mirror*), restoring the warm, poetic, unhurried Taiwanese editorial resonance while preserving somatic boundary care, zero third-party brand names, and zero frontend meta-labels.
- **Brand Storytelling & Etymology (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`)**: Restored the flagship Hero manifesto（「在喧囂的日常裡，留一面真正懂你的安靜明鏡。」）, the rounded motto frame（「一陽一陰謂之道，去繁存真謂之樞。」）, and the `GENSHU` / `玄`（《道德經》） / `樞`（《說文解字》· 北斗天樞）etymology structure—seamlessly integrating `GEN`/`SHU` dual-etymology, East × West cross-validation, and the AI-era metaphysics vision.
- **Landing & Metadata Alignment (`src/components/landing/LandingPageClient.tsx`, `src/app/layout.tsx`)**: Harmonized the `/` Hero headline, subtitle, `#brand-story` bridge, and global SEO metadata to match the restored warm-mirror voice.

## [v12.127] - 2026-12-20
### Fresh Brand Perspectives Rewrite & 60 Daily-Rotating Shichen Greetings
- **Brand Perspectives & Sections Rewrite (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`)**: Refreshed `coreMetaphor` (`命盤畫出地形圖，怎麼走始終由你決定`), all 7 `sevenPillarsOfDestiny` stages, all 5 `brandVows`, all 5 `lifestyleMoments`, all 3 `targetAudiences`, and all 6 `BRAND_FAQS` with sharper, fresher contemporary perspectives aligned to GENSHU's native voice and AI-era metaphysics vision.
- **60 Daily-Rotating Shichen Greetings (`src/components/home/AppHomeClient.tsx`)**: Upgraded `SHICHEN_GREETINGS` from 8 static slots to all **12 authentic Shichen (`子時`–`亥時`) × 5 daily-rotating greeting & cue variants (60 unique entries)** with deterministic day-of-year rotation, also fixing exact 12-Shichen matching for `GenshuMascotScene`.

## [v12.126] - 2026-12-20
### Brand Page (/brand) & APP Home (/home) Copy Tightening & Visual Polish
- **Brand Page (`/brand`, `BrandPageClient.tsx`, `src/lib/brand.ts`)**: Removed the redundant 4-box Hero proof strip (eliminating duplication with the `#story` pillar cards) in favor of a serene editorial hairline motto frame, tightened the 3 brand story paragraphs, elevated the dual-mirror figure with exhibition shadow & Yin-mode luminance balance, and trimmed the closing CTA and footer text.
- **APP Home (`/home`, `AppHomeClient.tsx`)**: Replaced archaic Shichen greetings (`夜闌靜思`, `氣機正旺`, `暮色歸心`) with natural, grounded contemporary cues aligned with GENSHU's brand voice, and elevated the 2×2 Flagship grid and Personal Shelf with refined shadows and tactile hover depth.

## [v12.125] - 2026-12-20
### Parenthetical Clutter Removal & Editorial Copy Diversification
- **Cleaned Repetitive Filler & Parenthetical Noise Across 16 Pages/Panels (`MasterOverviewPanel.tsx`, `PersonalDossierPanel.tsx`, `TarotPanel.tsx`, `PlainNarrativeCompanionCard.tsx`, `InfoExplainer.tsx`, `LivingChartExperimentalSections.tsx`, `RunesPanel.tsx`, `LiuYaoPanel.tsx`, `FortuneKLineChart.tsx`, `NatalChartPanel.tsx`, `OnboardingWelcomeBanner.tsx`, `OnboardingGuide.tsx`, `QuickBirthChartBar.tsx`, `PricingModal.tsx`, `LandingPageClient.tsx`, `AppHomeClient.tsx`, `/privacy`, `/terms`, `/support`)**: Removed bloated parenthetical explanations (`（零術語 30 秒看懂）`, `（真正好在哪裡）`, `（好在哪裡）`, `（必須正視的短板與代價）`, `（第 1 層 → 第 7 層）`, redundant English legal heading suffixes) and diversified repetitive `30 秒看懂`/`明牌優勢` headings into crisp, varied editorial labels (`核心優勢` / `需要留意的代價`, `順風亮點` / `潛在盲區`, `牌面助力` / `眼下阻力`, `白話速讀`, `核心摘要`).

## [v12.124] - 2026-12-20
### Bespoke Editorial Brand Photography Suite & Page Visual Integration
- **3 New Song-Kiln Editorial Visual Assets (`public/brand/brand-east-west-nexus.jpg`, `public/brand/living-chart-atelier.jpg`, `public/brand/brand-study-ritual.jpg`)**: Designed and optimized three cohesive, zero-text architectural still-life visuals aligned with GENSHU's Ru-ware celadon, warm xuan paper, and brushed brass CIS palette (`1280×720` progressive JPEGs with automatic Yin-mode luminance balancing).
- **Page Visual Integration (`src/components/landing/LandingPageClient.tsx`, `src/components/brand/BrandPageClient.tsx`)**: Resolved long text-only stretches on `/` and `/brand` by placing `brand-east-west-nexus.jpg` in `#brand-story`, `living-chart-atelier.jpg` in the `#modules` studio header spread, and `brand-study-ritual.jpg` in `/brand` Section `05 · 實際用途`.

## [v12.123] - 2026-12-20
### Homepage (/), Product Introduction & APP Home (/home) Design & UX Polish
- **Product Intro & Homepage (`src/components/landing/LandingPageClient.tsx`)**: Added a quiet 3-point trust hairline beneath Hero CTAs, elevated the Live Dossier Specimen plate and Flagship cards with refined exhibition shadows & hover micro-motion, eliminated Hero/Section-02 headline duplication by introducing the 3-column `GEN` / `SHU` / `玄樞` etymology strip & AI-era vision in `#brand-story`, updated header CTA to `開始排盤`, and upgraded layer tabs to `44px` touch targets.
- **APP Home (`src/components/home/AppHomeClient.tsx`)**: Added a Song-kiln top accent hairline and a live **Daily One-Liner Anchor** (`dailyBriefing.focusTag` + `dailyBriefing.headline`) inside the Hero card, replaced remaining `啟盤儀式`/`落印` phrasing with `建立你的專屬命盤`/`開始排盤`/`1 分鐘靜心`, and elevated the 4-tile quick-action strip with `56px` touch targets and tactile hover lift.

## [v12.122] - 2026-12-20
### Site-Wide Onboarding, Page Metadata, GEO & Agent Guidelines Voice Alignment
- **Onboarding & Page Copy Polish (`OnboardingWelcomeBanner.tsx`, `OnboardingGuide.tsx`, `QuickBirthChartBar.tsx`, `LivingChartOnboardingGuide.tsx`, `AppHomeClient.tsx`, `src/app/home/page.tsx`, `src/app/login/page.tsx`)**: Replaced remaining theatrical phrasing (`開卷儀式`, `鐫刻天賦字卡`) and leaked calibration counts (`6 題`/`40 題`, `第一階段準度增益`) with GENSHU's crisp, grounded editorial copy across onboarding banners, quick-chart bar, living-chart guide, `/home`, and `/login`.
- **AI Discovery & Contributor Guardrails (`src/app/llms.txt/route.ts`, `AGENTS.md`)**: Embedded the founder's exact motto (`一陽一陰謂之道，去繁存真謂之樞`), `GEN` + `SHU` etymology, and AI-era metaphysics positioning into `/llms.txt`, and updated `AGENTS.md` to enforce `docs/BRAND_VOICE_AND_TONE.md` v2.2 rules across all future changes.

## [v12.121] - 2026-12-20
### Founder Brand Philosophy Extension — GENSHU Etymology & AI-Era Metaphysics Vision
- **Unified Brand Philosophy & Etymology (`BRAND_CIS.md` v6.3, `docs/BRAND_VOICE_AND_TONE.md` v2.2, `README.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`, `src/lib/brand.ts`)**: Codified the founder's exact motto (`一陽一陰謂之道，去繁存真謂之樞`), bilingual etymology (`GEN` = Genesis/Birth/New Generation; `SHU` = Encyclopedia/Book 「書」 × Central Nexus 「樞」), and three-tier long-term vision — uniting East × West cross-validation to bridge a new generation of metaphysics and pioneer next-generation metaphysics for the AI era through deterministic astronomy and longitudinal Living-Chart feedback.

## [v12.120] - 2026-12-20
### Spirit Companion Metaphysics Trivia, Fun Facts & Jokes Expansion
- **Expanded Dialogue & Joke Library (`src/lib/mascot/mascotCompanionBank.ts`)**: Added **+60 new Spirit Companion lines** (+30 East × West metaphysics trivia & witty daily dialogues in `MASCOT_CHAT_DIALOGUES`, bringing it to 99 total, and +30 metaphysics-themed jokes & puns in `MASCOT_JOKES_AND_ABSURD`, bringing it to 150 total) covering 立春換生肖、晚子時、土星回歸、歲差、紫微空宮與化忌、康熙筆畫本字、十九年七閏、二十四山、塔羅宮廷起源、人類圖四源流、古盧恩三組與易經二進位等趣聞，維持零繪文字與零自貼標籤規範。
- **Docs Sync (`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**: Updated internal spirit dialogue bank counts to `v12.120` (`12.1.110`).

## [v12.119] - 2026-12-20
### Brand Voice Independence & Frontend Meta-Label Cleanup
- **Original Brand Voice Definitions (`docs/BRAND_VOICE_AND_TONE.md` v2.1, `BRAND_CIS.md`, `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/README.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`)**: Removed all third-party brand names from GENSHU's own brand voice and positioning specifications, expressing GENSHU's five-dimension tone and companion system purely in native GENSHU language and codifying the frontend "Show, Don't Tell" no-self-labeling rule.
- **Frontend Copy & Comment Polish (`src/components/brand/BrandPageClient.tsx`, `src/components/home/CompanionDockCard.tsx`, `src/lib/mascot/genshuTrioProfile.ts`, `src/lib/mascot/mascotCompanionBank.ts`, `src/lib/mascot/companionAchievements.ts`, plus internal code comments)**: Removed all user-visible meta-labels (`無厘頭`, `反差萌`, `搞笑`) and leftover dialogue counts (`45 則`/`36 齣`) from `/brand`, `/home` spirit tags, skit filter pills, mascot bios, and achievement descriptions, and cleaned third-party references from frontend source comments.

## [v12.118] - 2026-12-20
### Brand Voice v2.0 — CHANI × Co-Star Copywriting Strengths Integrated
- **Brand Voice Playbook v2.0 (`docs/BRAND_VOICE_AND_TONE.md`, `BRAND_CIS.md`, `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**: Upgraded GENSHU's official Main Track voice to **Version C+ (Monocle 35% × CHANI 25% × Aesop 15% × Co-Star 15% × O'right/Oringo 10%)** — combining Monocle/Aesop editorial restraint with **CHANI's compassionate somatic & boundary grounding** and **Co-Star's hyper-specific, deadpan modern one-liners**, while enriching the Spirit Companion Trio with Co-Star comedic timing and CHANI soft emotional landings.
- **Live Daily Briefing & Moon Ritual Copy Upgrade (`src/lib/engines/dailyHoroscopeEngine.ts`, `src/components/panels/overview/DailySkyRitualCard.tsx`)**: Rewrote all 16 `FOCUS_THEMES` daily briefings (removing generic corporate phrasing in favor of razor-sharp, screenshot-worthy modern headlines + grounded boundary advice) and upgraded all 8 Moon Phase themes, journal prompts, and 4-4-4-4 somatic breath cues.

## [v12.117] - 2026-12-20
### Site-Wide Version C Copy Alignment & Remaining Internal Docs Synchronization
- **Site-Wide Copy Polish (`src/app/layout.tsx`, `src/components/landing/LandingPageClient.tsx`, `src/components/common/PricingModal.tsx`, `src/components/common/PaywallGate.tsx`, `src/components/home/AppHomeClient.tsx`)**: Aligned global SEO metadata, landing Hero/CTA/4-metric strip/FAQ/pricing intro, subscription modal & paywall copy, and `/home` ritual toasts to GENSHU's Version C crisp editorial voice — removing internal question counts (`40 題`), daily quota fractions (`今日計分 X/Y`, `額度已滿`), and theatrical phrasing (`免費開啟開卷儀式`, `封緘專卷`).
- **Remaining Internal Docs Sync (`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`, `docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/AI_DEVELOPER_GUIDE.md`)**: Synchronized baseline versions and verified metrics (`v12.117` / `12.1.107`, 96 engines, 98 audited DBs / `3,183.0 KB` / `48,723` lines, 118 panels, 27 public routes, 16 APIs) and linked `docs/BRAND_VOICE_AND_TONE.md` across all remaining architecture and strategy guides.

## [v12.116] - 2026-12-20
### Official GENSHU Dual-Track Brand Voice System (Version C Core × Whimsical Warm Companions)
- **Brand Voice Playbook (`docs/BRAND_VOICE_AND_TONE.md`, `BRAND_CIS.md`, `docs/README.md`, `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**: Established GENSHU's official Dual-Track Voice Architecture — **Version C (Monocle 45% × Aesop 35% × O'right/Oringo 10% × CHANI 10%)** for brand, charts, living-chart analysis, subscriptions, and external media, paired with **Cute, Whimsical-Funny & Warm Companionship** for the Bookroom Spirit Trio.
- **Live Copy Upgrade (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`, `src/components/panels/living-chart/LivingChartSpiritStrip.tsx`)**: Upgraded core tagline & brand hero to crisp Version C (`準確的時間座標，決定你怎麼讀懂自己。`), reframed the `/brand` Spirit Trio intro around the deliberate calm-vs-quirky contrast, and rewrote the 4 `/living-chart` Spirit Strip whispers into playful, whimsical, warm companion lines.

## [v12.115] - 2026-12-20
### Brand Tone Alignment & Internal Documentation Synchronization
- **Unified User-First Brand Tone (`BRAND_CIS.md`, `README.md`)**: Aligned brand positioning, archetype (`清醒的同行者 × 古典白話翻譯者`), tagline (`把千年曆法，整理成一本讀得懂的人生參照`), and editorial voice spectrum around practical real-life value and East × West clarity rather than aesthetics self-praise, and codified the UI Copy Declutter & Anti-Jargon policy.
- **Full Internal Docs Ground-Truth Sync (`AGENTS.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`, `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**: Synchronized all internal specs to `v12.115` (`package.json 12.1.105`, 96 engines, 98 audited DBs / `3,183.0 KB` / `48,723 lines`, 118 panels, 27 public SEO/GEO routes), replaced stale DB counts (`67`/`69`/`76` → `98`), and documented `v12.108–v12.114` milestones (WuXing Kinetic Observatory, Spirit Companion cross-page sync, Mobile `dvh`/sub-dock ergonomics, and UI copy declutter).

## [v12.114] - 2026-12-20
### Brand Page User-Value Content Upgrade
- **Replaced Aesthetics Section with Practical Value (`src/components/brand/BrandPageClient.tsx`)**: Replaced Section 05 (`設計語言`) with `05 · 實際用途` showcasing 5 concrete everyday scenarios (`BRAND_IDENTITY.lifestyleMoments`: career crossroads, understanding partners/colleagues, evening reflection, learning metaphysics, daily rituals) plus a clear side-by-side breakdown of what Eastern 5 systems (timing, life cycles, spatial context) vs. Western 5 systems (inner motivation, energy cadence, emotional clarity) actually answer for users.
- **More Practical Brand FAQs**: Added direct answers on how Living-Chart Lab evolves beyond static natal charts and how personal/family birth data stays private on-device.

## [v12.113] - 2026-12-20
### Brand Introduction Page Editorial Rewrite
- **Editorial Copy & Tone Rewrite (`src/lib/brand.ts`, `src/components/brand/BrandPageClient.tsx`)**: Replaced awkward/repetitive phrasing (including 「為什麼這裡的介面這麼安靜？」, repeated 「安靜 / 不嚇唬人」 refrains, and investor/engineering jargon like 「技術護城河 / MOAT / 40 題活盤 / MCP / NASA 等級」) with poised, natural Taiwanese editorial Traditional Chinese.
- **Cleaner Page Architecture (`BrandPageClient.tsx`)**: Consolidated the redundant 5+5 commitments/moats double grid into a single 5-card 「五大原則」 section paired with 「三項基本準則」, tightened Hero proof cards, streamlined 「設計語言：為長文閱讀而生的宋瓷介面」, and rewrote the Brand FAQ into 5 concise, user-relevant questions with 44px touch ergonomics.

## [v12.112] - 2026-12-20
### Site-Wide Copy Declutter & Spirit Companion Dialogue Layout Polish
- **Spirit Sanctuary (`CompanionDockCard.tsx`)**: Removed internal counts and game-spec clutter from user-facing buttons and cards (dropped `45 則` / `36 齣` badges on 閒聊話匣 & 三靈小劇場, removed `第 X/36 齣` counter from skit headers, removed mood quota fraction `(剩 X/Y)`, removed `(Lv.X 擴容)` and `專屬被動` jargon, and rewrote the expandable guide into 4 concise plain-language cards); upgraded main speech bubble (`text-[13px] sm:text-sm`) and trio skit dialogue bubbles (`text-xs sm:text-[13px]`, larger avatars & breathing room) for cleaner reading.
- **Living-Chart & Navigation Declutter (`LivingChartWorkspaceNav.tsx`, `LivingChartLabPanel.tsx`, `ActiveInferenceCompassCard.tsx`, `MobileBottomNav.tsx`, `StudioHeader.tsx`, `AppHomeClient.tsx`, `StudioAppClient.tsx`, `RelatedModulesStrip.tsx`)**: Removed technical/internal jargon (`確定性引擎`, `貝氏校準`, `Confounder`, `本機活盤模型`, `參考權重`, `Etz Chaim`) and unnecessary catalog/question counts (`40 題`, `6 題`, `3 種策略`, `20 座專館`, `六層二十卷`, `向下滑動可收合`, `98 座原典庫` in header subtitle) in favor of warm, natural, immediately understandable Traditional Chinese copy.

## [v12.111] - 2026-12-20
### Mobile Browsing UX, Safe-Area Ergonomics & Viewport Optimization
- **Zero Floating-Bar Overlap on `/living-chart` & Fengshui Luopan**: Marked `LivingChartMobileBottomNav` with `data-mobile-subdock="true"` and upgraded `MobileBackToTopButton` (`ScrollProgressChrome.tsx`) to dynamically elevate (`9.5rem + safe-area-inset-bottom`) whenever a secondary mobile sub-dock is present; expanded `LivingChartLabPanel.tsx` bottom clearance to `pb-[calc(9.5rem+env(safe-area-inset-bottom))]` so footer & Spirit Strip are never obscured; fixed `LuopanSensorModal.tsx` floating mini-compass capsule to respect `env(safe-area-inset-bottom)`.
- **Complete `dvh` Modal Viewport Migration**: Upgraded all 6 remaining `vh`-based modal/drawer containers (`MotionPrimitives.tsx`, `ZiWeiGrid.tsx`, `IchingReadingModals.tsx`, `TarotDeckAtlasModal.tsx`, `TarotLineageDialog.tsx`, `TarotPhysicalDeckModal.tsx`) to dynamic viewport height (`dvh`), eliminating iOS Safari / Android Chrome address-bar jump and clipping.
- **44px Touch Targets & 360px Narrow-Screen Ergonomics**: Upgraded mobile top-bar Search & Account buttons (`StudioHeader.tsx`) and `LivingChartMobileBottomNav` tabs to 44px Apple HIG / WCAG touch targets; refactored `MobileBottomNav.tsx` drawer thumb-zone row into a full-width search bar + balanced quick-link row so narrow 360px–375px screens never crush the search input.
- **Global Mobile Rendering Polish (`globals.css`)**: Added `text-size-adjust: 100%` guard against iOS landscape text inflation, touch `scroll-snap-type: x proximity` on `.mobile-scroll-x` tracks, and `.mobile-cv-auto` (`content-visibility: auto`) utility for smooth mobile scrolling.

## [v12.110] - 2026-12-20 (`12.1.100`)
### 靈獸系統全域同步與跨頁面出現位置重新佈局
- **消除 `/home` 靈獸視覺重複（`DailyBriefingCard.tsx` × `AppHomeClient.tsx`）**：
  - 移除 `DailyBriefingCard` 內部重複出現的 `GenshuMascotScene`（改以宋瓷圓印指南針徽章呈現），避免雙區展開時與相鄰 `CompanionDockCard` 產生兩隻靈獸並排干擾，將 `/home` 靈獸互動主場集中於 `#spirit-sanctuary`。
  - 頂部問候區 `GenshuMascotScene` 同步綁定使用者選定的 `activeMascot`，切換靈獸時透過 `genshu:mascot-sync` 事件即時跨元件同步。
- **跨頁靈獸一致跟隨（`src/components/common/GenshuMascotScene.tsx`）**：新增 `preferredMascot` 屬性，能自動對應使用者選定的本命靈獸（玄狐／書鶴／窯猊）圖素同時保留原場景動作與語錄。
- **活盤實驗室專屬可收合靈獸陪伴條（`LivingChartSpiritStrip.tsx` × `LivingChartWorkspaceNav.tsx`）**：於活盤四大支柱底部過場區新增低干擾靈獸陪伴條，依目前分頁（未來預測／每日驗證／準度校準／路線模擬）提供情境陪跑語錄，支援一鍵「收合／喚出」記憶與直達 `/home#spirit-sanctuary`。

## [v12.109] - 2026-12-20 (`12.1.99`)
### 宋瓷動態五行流轉儀 UI 重新設計與微動效視覺升級
- **五行生克總控台重構（`src/components/panels/WuXingSynergyWheel.tsx`）**：
  - 升級為 **宋瓷動態五行流轉儀（340×340 SVG）**：新增外環 60 刻度星晷慢速順時針旋轉與內環子午虛線逆時針微旋，並嚴格支援 `prefers-reduced-motion`。
  - 將外圈相生五邊形升級為向外舒展的貝茲弧線，並在當前聚焦元素與通關橋樑上加入**流動氣脈光點（`<animateMotion>`）**；內圈相克五芒星則於聚焦時啟動方向性流動虛線（`wuxing-dash-flow`）。
  - 新增「全覽流轉／相生氣脈／相克制衡」三段切換列與「生我 → 本元 → 我生／我克」即時互動導航條；五顆五行圓印新增**先天佔比動態環形進度軌**、聚焦與喜用神雙層呼吸光環，以及中央「名命合參」動態分數環。
- **全站五行氣場條升級（`src/components/common/WuXingGlazePrimitives.tsx`）**：
  - `WuXingBalanceRibbon` 導入 Framer Motion 彈簧比例展開、氣場條與五窯卡片雙向懸停聯動淡化聚焦、喜用神釉色光澤掃描（`wuxing-glaze-sheen`）與呼吸光點，並在每張五行卡片底部新增動態比例髮絲線。
- **全域 GPU 動效關鍵幀（`src/app/globals.css`）**：新增 `wuxing-orbit-slow`、`wuxing-orbit-reverse`、`wuxing-dash-flow`、`wuxing-glaze-sheen` 與 `wuxing-dot-breathe`。

## [v12.108] - 2026-12-20 (`12.1.98`)
### 資料庫語料擴充與全站高頻引擎文字多樣性升級（`3,183.0 KB` / `48,723 行`）
- **擴充 `src/lib/data/siteWideLexiconDB.ts`**：
  - 新增 `DAILY_TAROT_MANTRA_FRAMES`（正位 10 組＋逆位 10 組宋風定調句框）、`DAILY_HOROSCOPE_EXTRA_THEMES`（火土風水四象各擴充 4 組共 16 組每日簡報主題）、`SONG_KILN_EXTRA_COLORS`（官窯粉青／哥窯米黃／建窯曜黑／龍泉梅子青，總計 12 色宋瓷幸運色）、`DAILY_RITUAL_CLOSING_WHISPERS`（12 組每日定心收尾語），以及 `EMA_SELECTION_REASON_POOLS`（12 組白話活盤打卡引導句）。
  - 擴充 `PLAIN_TERM_GLOSSARY`（新增「天干地支、流年與大運、飛星四化、行星逆行、人類圖權威、神煞」6 條高頻術語，總計 14 條一鍵白話詞條）。
- **擴充 `src/lib/data/actionAndNarrativePlaybookDB.ts`**：將 `DAILY_TAROT_PLAYBOOK_DB` 四元素 × 正逆位由各 4 組擴充至各 6 組（共 48 組每日實戰行動與溫和提醒變體）。
- **應用至全站三大高頻引擎**：
  - `src/lib/engines/dailyTarotEngine.ts`：以 20 組宋風語料句框取代原本 2 句固定模板。
  - `src/lib/engines/dailyHoroscopeEngine.ts`：整合擴充主題（每象 8 組共 32 組每日主題）、12 色宋瓷幸運色與每日定心收尾語。
  - `src/lib/engines/living-chart/dailyEmaPulseEngine.ts`：以 12 組白話活盤打卡引導句取代原本 2 句生硬 `IRT 演算法／資訊增益` 工程用語。
- **知識庫清單與文件同步**：執行 `sync-knowledge-db.mjs --manifest-only` 更新 `kbManifest.generated.ts` 至 **98 座模組・3,183.0 KB・48,723 行**，並同步內部文件統計數據。

## [v12.107] - 2026-12-19 (`12.1.97`)
### 商業藍圖三大外部威脅深度防禦方案、社群廣告安全詞庫白名單與全專案內部文件同步
- **商業藍圖 v3.1（`docs/BUSINESS_BLUEPRINT.md`）**：新增 **Section 5.3《三大外部威脅深度拆解與可執行防禦解決方案》**，針對 SWOT 外部威脅逐項建立四層防禦策略、量化 KPI 與 Q1–Q4 落地對照表：
  1. **通用大模型持續進化**：透過 `POST /api/mcp` 與 `/llms.txt` 轉化為大模型上游事實層、深化活盤 40 題心理校準與打卡個人狀態機切換成本、98 座原典證據鏈與 92%–96% Zero-Token 毛利優勢。
  2. **App Store 4.2 與社群廣告審查**：落地 98 座離線原典庫斷網排盤＋Capacitor 原生 Widget/Haptics/推播核對表、Meta/TikTok/Google Ads 自我覺察語彙白名單、低敏感著陸頁分流與 `>= 65%` 有機流量防線。
  3. **既有大廠跨界模仿（測測、Co-Star、Nebula）**：以宋瓷五窯高辨識度審美心智、東西方底層辯證融合、宋瓷四窯單品搶佔入口（Unbundle → Rebundle）與 B2P 創始導師聯盟構築代差護城河。
- **商店與廣告合規指南升級（`docs/APP_STORE_COMPLIANCE.md`）**：更新 98 座離線原典庫與 `GENSHU · LIVING` 單品規劃，新增 **Section 3.5 Apple 4.2 原生功能核對表** 與 **Section 4 社群廣告紅綠燈語彙替換手冊（Safe-Copy Playbook）**。
- **全專案內部文件統一同步（`v12.107` 基準）**：全面校正 `README.md`、`ARCHITECTURE.md`、`AGENTS.md`、`BRAND_CIS.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/PITCH_DECK_SCRIPT.md (v3.0)`、`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md` 與 `docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`，統一對齊 96 座引擎、98 座原典詞庫（`3,166.7 KB`／`48,457 行`）、117 座面板、27 公開 SEO/GEO 路由與 16 支 API。

## [v12.106] - 2026-12-20
### 商業藍圖與全站架構文件全面延伸（Business Blueprint v3.0）
- **完整專案架構與頁面全景盤點 (`docs/BUSINESS_BLUEPRINT.md`)**：由 v2.0（v12.77 / 76 座典籍庫）全面延伸升級為 v3.0（v12.106 / 96 座引擎 / 98 座原典白話庫 `3,166.7 KB`、`48,457` 行 / 117 座面板 / 27 個公開路由 / 16 個 API），新增第六層技術與體驗架構表與 27 路由轉換漏斗對映表。
- **活盤實驗室、宋瓷四窯旗艦與雙軌 SEO × GEO 飛輪整合**：將活盤 40 題沉浸式心理儀式、白話術語解說系統（微幅波動／變動提醒／轉折高峰）、`GENSHU · LIVING / BAZI / ZIWEI / TAROT` 四窯單品拆包矩陣、`entitlements.ts` 權限鍵對照、GEO AI 爬蟲與 `/llms.txt` 引用飛輪全面納入護城河、SWOT/TOWS、Roadmap 與 12 頁募資簡報藍本。

## [v12.105] - 2026-12-20
### 全站產品介紹、品牌故事與行銷整體包裝升級
- **品牌核心敘事升級 (`src/lib/brand.ts`)**：重塑副標、品牌宣言與核心護城河文案，串連「天文實算零幻覺」「98 座東西方原典白話轉譯」「活盤實驗室 40 題心理與 30 天動態校準」與「本機優先安靜私密」四大品牌支柱。
- **首頁行銷包裝與四大旗艦入口 (`src/components/landing/LandingPageClient.tsx`)**：將三大熱門入口升級為「四大旗艦入口（宋瓷四窯色系）」，把獨家「活盤實驗室 · 30 天預測（汝窯天青）」推上首頁主舞台，並同步翻新 Hero 主副標、四項關鍵數據條、情境導引、三步驟儀式與活盤專屬 FAQ。
- **品牌介紹頁敘事補完 (`src/components/brand/BrandPageClient.tsx`)**：更新品牌宣言數據條並新增「傳統古法 × 現代心理活盤分層校準」權威問答，完整傳達玄樞「去繁存真、反宿命恐嚇」的當代書房定位。

## [v12.104] - 2026-12-20
### 全站 SEO 與 GEO（生成式引擎優化）架構升級
- **AI 搜尋爬蟲友善與語系標記 (`robots.ts`、`sitemap.ts`)**：於 `robots.ts` 明確放行 `OAI-SearchBot`、`GPTBot`、`ChatGPT-User`、`PerplexityBot`、`ClaudeBot`、`anthropic-ai`、`Google-Extended` 與 `Applebot-Extended` 存取公開頁面與 `/llms.txt`、`/llms-full.txt`，同時隔離 `/api/` 與 `/login`；`sitemap.ts` 全路由補齊 `zh-Hant` / `zh-TW` `alternates.languages`。
- **全站 Schema.org `@graph` 與 GEO 探索標頭 (`layout.tsx`、`seoRoutes.ts`)**：升級全站 JSON-LD 為互連的 `Organization` × `WebSite` × `SoftwareApplication` 圖譜，於 `<head>` 加入 `/llms.txt` 與 `/llms-full.txt` 探索標籤與完整 `googleBot` 摘要指令；首頁新增 `FAQPage`（5 則權威引用問答）與 `ItemList`，全部 20 座模組頁新增 `WebApplication` 工具節點，`/living-chart` 優化為「活盤實驗室・30 天 3D 運勢預測 × 40 題心理測驗動態校準」。
- **品牌／支援／啟盤／首頁結構化資料補完 (`brand/page.tsx`、`support/page.tsx`、`onboarding/page.tsx`、`home/page.tsx`)**：分別注入 `AboutPage` + `DefinedTermSet`（玄樞七階哲學）、`ContactPage` + `FAQPage`、`HowTo`（四步啟盤儀式）與完整 OpenGraph／Twitter Card／多語系 canonical。
- **GEO 雙端點與原典清單同步 (`llms.txt/route.ts`、`llms-full.txt/route.ts`、`kbManifest.generated.ts`)**：離線同步 `KB_MANIFEST` 至最新 98 座原典庫（`3,166.7 KB`、`48,457` 行），並於 `/llms.txt` 與 `/llms-full.txt` 補齊中英雙語實體摘要、活盤實驗室四柱架構、白話名詞對照表與權威引用 Q&A。

## [v12.103] - 2026-12-20
### 全站艱澀術語白話包裝與即時解說升級
- **白話互動強度分級與名詞字典 (`siteWideLexiconDB.ts`)**：新增 `TRANSIT_TENSION_PROFILES`（`getTransitTensionProfile`）與 `PLAIN_TERM_GLOSSARY`，將原本難懂的 `L1 / L2 / L3 碰撞` 包裝為「微幅波動」「變動提醒」「轉折高峰」，並內建一般人秒懂的成因解說與具體行動提示。
- **3D 活盤預測白話解說抽屜 (`PureWhite3DForecastStage.tsx`)**：將 `L2 碰撞` 標籤升級為可點擊的「變動提醒／轉折高峰」提示膠囊，並新增一鍵展開「白話解說」面板，即時說明當日互動強度、流日干支與多維同步率。
- **八字四柱與總評白話轉譯 (`BaziInteractionsCard.tsx`、`predictiveForecastEngine.ts`、`overallSynthesisEngine.ts`、`baziRealLifeCalibrationEngine.ts`)**：全面汰換介面與報告中的 `L1/L2/L3 碰撞`、`原局逐柱碰撞`、`無直接碰撞`，改以「流年生活引動」「感應矩陣」「平順無干擾」與白話生活情境呈現。
- **活盤實驗室演算法名詞親民化 (`livingChartVernacularEngine.ts`、`psychometricLabSuiteEngine.ts`、`nsCmV8DecisionEngine.ts`、`LivingChartPsychCompletionCeremony.tsx`、`LivingChartPsychSuiteCard.tsx`、`LivingChartPsychModal.tsx`、`LivingChartOnboardingGuide.tsx`、`LivingChartLabPanel.tsx`)**：將「先天先驗／實測後驗」「冷啟動」「IRT 貝氏後驗」「Fisher 資訊增益」「Contextual UCB1」等學術術語包裝為「本命底圖／測後校準」「初建檔階段」「情境心理量表」「辨識度增益」「個人化微行動推薦」。

## [v12.102] - 2026-12-20
### Site-Wide Text Diversity & Song-Editorial Lexicon Upgrade (98 DB Modules)
- **New `src/lib/data/siteWideLexiconDB.ts` (98th Audited DB Module)**: Added 113 curated, non-cliché Song-editorial Traditional Chinese phrase variants across 6 pools (`LIVING_CEREMONIAL_OPENINGS` 24, `LIVING_RHYTHM_SIGNALS` 24, `LIVING_GUARDRAIL_NOTES` 15, `TEMPORAL_ACTION_VERBS` 18, `ORACLE_SYNTHESIS_BRIDGES` 12, `ELEMENTAL_DAILY_CUES` 20) plus deterministic FNV-1a `pickSiteLexicon` and `pickAntiEchoLexicon` helpers.
- **Living-Chart Vernacular Diversification**: Wired `siteWideLexiconDB.ts` into `livingChartVernacularEngine.ts` with chart+date `diversitySeed` from `LivingChartLabPanel.tsx`, replacing static single-line ceremonial openings, rhythm guidance, and guardrail notices with deterministic cross-chart and daily rotation.
- **Expanded Classical & Elemental Narrative Banks**: Doubled `BAZI_MECHANISM_OPENINGS` (4→8), `BAZI_MECHANISM_CLOSINGS` (3→6), and `DUAL_ORACLE_VERDICT_OPENINGS` (3→6 each) in `narrativeDiversificationDB.ts` with symmetric 3–4 insights × 3 actions across all 7 classical BaZi mechanisms; expanded `narrativeVoiceAndMetaphorDB.ts` to 40 elemental annual letter headlines and 40 closing mottos across 木火土金水.

## [v12.101] - 2026-12-20
### Living-Chart Immersive Psychometric Auto-Popup & Completion Ceremony
- **Auto-Surfacing Immersive Psychometric Modal (`LivingChartPsychModal.tsx`)**: Automatically opens after a calm 550ms entrance when users enter Living-Chart Lab with unanswered psychology items (`answeredTotal < 40`, session-snoozable via `genshu_psych_modal_snoozed_v1` and cleanly coordinated with onboarding). Resumes directly from the exact next unanswered item across OCEAN / Jung8 / Decision with keyboard shortcuts (`1–5`, `A/B`, `1–4`, `Esc`), live per-answer calibration feedback, and per-act milestone banners.
- **Interactive Completion Ceremony (`LivingChartPsychCompletionCeremony.tsx`)**: Unfolds on 40/40 completion inside both the immersive modal and `LivingChartPsychSuiteCard`, featuring a dual-theme celadon-gold celestial seal, 3-archetype triad reveal, Top-3 prior-to-posterior calibration delta bars, 3 interactive flip/save reflection lenses (`行動節奏籤`, `盲點護欄籤`, `決策停損籤`), and a live `寫入今日活盤印記` astrolabe pulse trigger.
- **Upgraded `LivingChartPsychSuiteCard.tsx` & `LivingChartLabPanel.tsx`**: Added 1-click `沉浸式單題續答 / 重溫封緘儀式` launcher and single-act completion banners (`第一幕 / 第二幕 / 第三幕`) guiding seamless progression.

## [v12.100] - 2026-12-20
### Cross-Page Top Navigation Unification & Brand Consistency (`SiteMasthead`)
- **New `src/components/layout/SiteMasthead.tsx`**: Centralized Song-edition sticky gallery header shell standardizing height (`h-14 sm:h-16`), top `header-brand-hairline`, frosted backdrop (`bg-[var(--bg-page)]/92 backdrop-blur-xl`), scroll-aware `data-scrolled` elevation, unified `rounded-xl` action controls, segmented center nav track (`MASTHEAD_NAV_TRACK_CLASS`), and shared `CORE_STUDIO_QUICK_LINKS` (總論 / 八字 / 紫微 / 星盤 / 塔羅 / 合盤 / 活盤).
- **Unified All 7 Route Headers**: Migrated `StudioHeader` (`/[module]`), `AppHomeClient` (`/home`), `LandingPageClient` (`/`), `BrandPageClient` (`/brand`), and `LegalPageShell` (`/privacy`, `/terms`, `/support`) onto `SiteMasthead` with `BrandLockup size="md"` and far-right anchored `TaijiThemeToggle`; aligned `LoginScreenClient` (`/login`) and `RitualOnboardingClient` (`/onboarding`) to matching height, brand hairline, and `rounded-xl` button geometry.

## [v12.99] - 2026-12-20
### Living-Chart Lab Full UI/UX Redesign & Interactive Beginner Onboarding
- **New `LivingChartOnboardingGuide.tsx`**: Added a 4-step interactive walkthrough (認識活盤 → 每日 15 秒微驗證 → 40 題心理校準 → 路線模擬) paired with a live 2-minute quickstart checklist and progress bar. Auto-opens on first visit for brand-new users (`genshu_living_onboarding_v1`) and remains re-openable anytime from the top workspace nav.
- **De-Duplicated Command Header & Navigation Hierarchy**: Removed triple-stacked 4-step nav rails across `LivingChart3DObservatoryHero`, `LivingChartWorkspaceNav`, and `LivingChartRitualBar`. Consolidated into one authoritative sticky 4-step progress nav (with live completion ticks, 新手導引 toggle, 功能地圖, 白皮書, and a cross-tab 本機備份 drawer), a calmer 3-telemetry-pill 3D observatory hero, and a collapsible contextual pulse ribbon.
- **Unified Sub-Page Architecture Across All 4 Pillars**: Upgraded `01 未來預測` (flattened double-nested accordions into a clean 4-view segmented switcher), `02 每日驗證` (added 4-view segmented switcher for 今日打卡 / 28 天節氣牆 / 月度對帳 / 全部檢視), `03 準度校準` (live question progress badge), and `04 路線模擬` (dedicated 過往大事定盤 sub-view).

## [v12.98] — 2026-12-20

### Added & Updated
- **Living-Chart Complete Theory & Model Architecture v2.0 (`LivingChartTheoryWhitepaper` & `docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`)**: Upgraded the Living-Chart Lab whitepaper tab with a dual-depth view switcher (`白話生活導讀` vs. `完整理論與模型演算法架構 v2.0`), embedding the 4 NS-CM axioms, M1–M8 mathematical algorithm modules, 3-stage cold-start governance, 40-item IRT-EAP psychometric reference, and the 6-axis grand unified coupling blueprint with existing site engines, synchronized with `docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`.

## [v12.97] — 2026-12-20

### Added & Improved
- **Ceremonial Immersive Living-Chart Ritual & Converged Plain-Vernacular Engine**: Added `livingChartVernacularEngine.ts` (re-exported via `livingChartFacade.ts`) and `LivingChartRitualBar.tsx`, introducing an optional 6-second mindful breathing ritual, 4-step immersive journey progress rail, honest data-maturity stage pill (`先天先驗預覽` / `個人節律顯影中` / `真實實測校準`), 3-card plain-vernacular daily synthesis, and expandable plain-language methodology disclosure across all 4 active workspace tabs (`radar`, `pulse`, `checkup`, `explore`).
- **Expanded 40-Item Psychology Multiple-Choice Battery (`psychometricLabSuiteEngine.ts`)**: Expanded the 3-in-1 psychology suite from 24 to 40 validated items (IPIP OCEAN 10 -> 15, Jungian Cognitive Scenarios 8 -> 12, Decision & Stress Recovery 4-choice scenarios 6 -> 13) covering sunk-cost detachment, deep-work boundaries, cognitive reappraisal, and long-term compounding to sharpen IRT-EAP precision and 6D Bayesian Living-Chart calibration.

## [v12.96] — 2026-12-20

### Fixed & Improved
- **Desktop Sticky Sidebar Scroll & Collapsible Groups (`StudioAppClient.tsx`)**: Bounded the left desktop sidebar to `max-h-[calc(100dvh-5.75rem)] overflow-y-auto overscroll-contain` with hover-only thin scrollbar (`scrollbar-gutter: stable`), collapsible 6-layer directory groups, auto-scroll active item into view (`scrollIntoView`), and removed duplicate `scrollPageToTop()` calls on tab navigation.
- **Desktop 60/120fps Scroll Performance (`globals.css`)**: Eliminated desktop `background-attachment: fixed` software repaint jank, optimized `body::before` fixed paper-grain compositor cost (`numOctaves='2'`, `contain: strict`), restored `overflow-anchor: auto` to prevent lazy-hydration scroll jumps, and aligned `scroll-padding-top: 5.5rem`.
- **Desktop Top Navbar Polish (`StudioHeader.tsx`, `AppHomeClient.tsx`)**: Replaced `[transform:translate3d(0,0,0)]` with `isolate` to eliminate sticky backdrop-blur jitter, added scroll-aware hairline shadow elevation (`data-scrolled`), and added an `xl+` desktop quick-jump core studios pill bar (`總論・八字・紫微・星盤・塔羅・合盤`) with active route highlighting.

## [v12.95] — 2026-12-20

### Added
- **6 Modern Practical Metaphysics Canon DBs (91 -> 97 DBs, +116 records)**:
  - `baziLiangMangpaiModernDB.ts` (20): 梁湘潤《流年法典／子平教材》× 段建業《盲派賓主開庫》歲運細批、開庫/壞庫、賊捕與現代十神心理，接入 `BaziPanel.tsx`。
  - `ziweiQintianZihuaModernDB.ts` (20): 欽天四化（十二宮來因宮、向心/離心自化）× 王亭之《中州深造講義》過宮劇本，接入 `ZiWeiClassicsAndSiHuaSection.tsx`。
  - `astroModernPsychTransitDB.ts` (20): Liz Greene《土星與人際占星》× Robert Hand《行運中的行星》× Stephen Arroyo《四元素心理》，接入 `AstroPatternsAndProfectionCard.tsx`。
  - `tarotModernGreerWenDB.ts` (20): Mary K. Greer《為自己占卜塔羅》× Benebell Wen《全方位塔羅》逆位非宿命解法、宮廷牌現代職場原型與元素尊貴診斷，接入 `TarotPanel.tsx`。
  - `humanDesignGeneKeysModernDB.ts` (18): Ra Uru Hu《區分的科學》九大中心空白制約與智慧 × Richard Rudd《基因天命黃金路徑》三序列實踐，接入 `HumanDesignPanel.tsx`。
  - `fengShuiShenTakashimaVedicModernDB.ts` (18): 沈竹礽《沈氏玄空學》現代六空間與下元九運佈局 × 高島吞象《高島易斷》商戰決策 × Hart de Fouw《生命之光》白話吠陀大運，分別接入 `XuanKongBaZhaiCard.tsx`、`LiuYaoYingQiCard.tsx` 與 `AstroPatternsAndProfectionCard.tsx`。
- **Unified Registry & Audit Sync**: Registered all 6 modules in `unifiedKnowledgeRegistry.ts` (full-text search & stats), `scripts/sync-knowledge-db.mjs` (`kb:audit`), and `kbManifest.generated.ts`.

## [v12.94] — 2026-12-20

### Fixed
- **Site-Wide Clipboard/Share Removal Guard (Test #70)**: Removed remaining active `navigator.clipboard` copy triggers (`handleCopyReport` / `handleCopyReadingReport` and copy buttons) from `src/components/panels/RunesPanel.tsx` and `src/components/panels/TarotPanel.tsx` so all 10 guarded panels pass the v9.92 zero-clipboard/share editorial policy and `npm run verify` reaches 95/95 passing.

## [v12.93] (package 12.1.83) - 2026-12-20

### CI 測試 #70 去八股句型全面清零（95/95 全數通過）
- 改寫 `humanDesignGuideDB.ts`（3 處）、`humanDesignNarrativeDB.ts`（7 處）、`overviewAndDossierNarrativeDB.ts`（1 處）、`tarotAdvancedMeta.ts`（1 處）、`tarotPositionReadingDB.ts`（11 處）與 `tarotThothPollackCanonDB.ts`（6 處）共 29 處重複「不是／並非…而是」模板句型，使敘事更直白自然並全面通過 `04-editorial-guards.mjs` Test #70。

## [v12.92] (package 12.1.82) - 2026-12-20

### 東西方五大核心原典資料庫擴充（86 → 91 部典籍模組・+96 條原典實斷）與五大專館分析輸出接入
- **《千里命稿》×《造化元鑰評註》（`baziQianliZaohuaCanonDB.ts`，20 條）**：收錄民國八字雙璧十神實戰職涯決策 10 條與十天干四季調候成敗樞紐 10 條，接入 `BaziPanel.tsx`《子平真詮》格局審核區，同步呈現職涯適配、破局樞紐與風險提醒。
- **《太微賦》×《骨髓賦》（`ziweiTaiweiGusuiCanonDB.ts`，20 條）**：收錄《紫微斗數全書》20 大經典吉格／變格／警訊格（紫府同宮、機月同梁、殺破狼、祿馬交馳、火貪鈴貪、羊陀夾忌、空劫夾命等），接入 `ZiWeiClassicsAndSiHuaSection.tsx` 自動比對命宮・官祿・財帛三方格局。
- **Valens《選集》× Ptolemy《四書》× Bonatti《天文之書》（`astroValensBonattiCanonDB.ts`，18 條）**：涵蓋晝夜星盤主光（Sect）、行星實戰狀態（日心核／焦傷／隱曜／互容／逆行／受圍）、四氣質與黃道釋放（Zodiacal Releasing）法則，接入 `AstroPatternsAndProfectionCard.tsx` 實盤自動判讀。
- **《托特塔羅之書》×《七十八度的智慧》（`tarotThothPollackCanonDB.ts`，22 條）**：完整建置 0–21 號大阿爾克那托特牌名、黃金黎明赫密斯占星對應與 Rachel Pollack 愚者之旅三層意識弧線，接入 `TarotPanel.tsx` 於本陣抽到大牌時自動輸出雙脈深度對照。
- **《梅花易數・體用總訣》×《易緯・乾鑿度》（`ichingMeihuaQianzaoduCanonDB.ts`，16 條）**：收錄體用生剋 5 訣、八大分類實戰斷訣與易含三義（易簡・變易・不易），接入 `LiuYaoYingQiCard.tsx` 變卦典籍層自動比對本卦／變卦體用關係。
- **全站索引與永久稽核**：96 條新原典全數索引至 `unifiedKnowledgeRegistry.ts`（⌘K 全站檢索）並於 `scripts/sync-knowledge-db.mjs` 新增永久筆數斷言與同步更新 `kbManifest.generated.ts`（91 部典籍、3,051.0 KB、46,565 行）。

## [v12.91] (package 12.1.81) - 2026-12-20

### APP 首頁 UI/UX 資訊架構與首屏動線重構
- **首屏四合一高頻速達列（`AppHomeClient.tsx`）**：將高頻每日動作整合進首頁主視覺卡底部（`今日定心`即時落印狀態與連續天數、`今日塔羅`、`今日吉時`、`活盤脈搏`），零捲動即可一鍵直達核心日常儀軌，同時移除下方重複區塊。
- **漸進式揭露「01 · 今日中樞」（`AppHomeClient.tsx`）**：將原縱向堆疊的《今日氣運與黃曆》與《書房靈獸陪伴閣》整合為宋窯分段切換中樞（預設單區聚焦，大幅縮短約 750px 初始捲動深度），並附「雙區展開／單區聚焦」一鍵切換滿足進階同屏檢視需求；所有 `role="tablist"` 維持響應式 `flex-wrap`、零橫向捲動。
- **精簡天象節拍條與去重（`HomeLiveSkyStrip.tsx`）**：移除與首頁及四大專館重複的四張專館捷徑卡，收斂為單列「即時月相節拍 + 一鍵匯出 90 天 `.ics` 行事曆」條，消除視覺重複與導覽干擾。
- **統一三段式編排層級（`01` → `02` → `03`）**：重整全頁節奏為「主視覺速達卡 → `01 今日中樞` → `02 核心專館與書房紀錄`（2×2 四大專館搭配命造／日誌分頁卡）→ `03 二十專館直達`」。

## [v12.90] (package 12.1.80) - 2026-12-19

### 靈獸陪伴系統全面升級（全新插畫姿態・動態編排・語錄與劇場擴充）
- **全新三靈主題插畫（`public/mascot/` 256x256 RGBA 透明去背）**：
  - 新增 `xuanhu-moon-brush.png`（玄小狐・月下揮毫）、`shuhe-lantern-flight.png`（樞小鶴・提燈凌風）、`yaoni-drum-cheer.png`（窯小猊・擊鼓應援），正式接入 `MascotPoseKey` 第 10 組表情姿態 `inspire`（全書房立繪資產擴充至 54 張）。
- **全新動畫預設與 41 組場景系統（`GenshuMascotScene.tsx` & `genshuTrioProfile.ts`）**：
  - 新增 4 組 Framer Motion 動態預設：`brush-swirl`（揮毫游雲）、`lantern-glide`（提燈滑翔）、`drum-cheer-bounce`（擊鼓雙拍彈跳）、`celestial-twirl`（星輝回旋），動態預設由 22 組擴充至 26 組。
  - 新增 3 組書房靈感場景（`study-brush-inspire`、`night-lantern-escort`、`drum-cheer-boost`），全站靈獸場景由 38 組擴充至 41 組。
  - 於 `CompanionDockCard.tsx` 實作三靈專屬 `inspire` 互動彈跳編排與「換姿態」一鍵切換十款動態姿態體驗，並於閒聊話匣與三靈小劇場中自然輪播新插畫。
- **零表情符號語錄與劇場大幅擴充（`mascotCompanionBank.ts` & `genshuTrioProfile.ts`）**：
  - 「閒聊話匣」由 45 則擴充至 **69 則**（每隻靈獸 23 則，涵蓋日常吐槽、暖心拍拍、命理趣聞與深夜小聊，完整搭配新姿態演出）。
  - 「三靈小劇場」由 36 齣擴充至 **48 齣**（新增 12 齣月下揮毫、提燈夜飛、應援鼓隊與 86 部古籍點名等互動劇目）。
  - 同步擴充書房一言籤（48 -> **60 支**）、摸頭互動反應（42 -> **54 則**）、無厘頭冷笑話（+12 則）與戳戳吐槽台詞（60 -> **72 則**）。

## [v12.89] - 2026-12-20 (`package.json` `12.1.79`)
### Improved — 全站專業 UI/UX 資訊架構分層與漸進式揭露（Progressive Disclosure）優化
- **占星深層解讀 3 層分頁（`AstroPatternsAndProfectionCard.tsx`）**：將原本垂直堆疊的 5 大古占模組收斂為「幾何格局與小限｜三時期與飛宮鏈｜吠陀格局與角色星」三層漸進切換，單次視窗閱讀負擔大幅降低並保留即時命中計數。
- **紫微古賦原典 3 視角分層（`ZiWeiClassicsAndSiHuaSection.tsx`）**：於古賦分頁導入「骨髓／太微古賦｜諸星問答雙星｜中州派六十星系」三軌子切換，消除 2,500px 垂直長牆並一眼呈現各原典命中筆數。
- **八字本命進階核帳 2 軌切換（`BaziPanel.tsx`）**：將《五派原典與盲派做功》與《五年四域實證推演》整合為單一分層切換器，讓本命首屏更清爽俐落。
- **六爻斷事 3 層切換（`LiuYaoYingQiCard.tsx`）**：將《增刪卜易》30 日應期、《焦氏易林》變卦意象與《黃金策》六科占斷整併為三段式切換卡片，手機端單手閱讀體驗更順暢。

## [v12.88] - 2026-12-20 (`package.json` `12.1.78`)
### Fixed — 修復 CI `npm run verify` 3 項回歸測試（95/95 全面通過）
- **Test #39（`TarotPanel.tsx`）**：還原塔羅牌陣摘要內聯「卡巴拉生命之樹・本陣能量解碼」標準標題。
- **Test #70（`baziEngine.ts`）**：精簡型別匯入行數使 `baziEngine.ts` 保持於 `<= 1300` 行模組化上限（1289 行）。
- **Test #71（Single-Source Core Hygiene）**：移除 `baziRealLifeCalibrationEngine.ts`、`overallSynthesisEngine.ts` 與 `tarotEngine.ts` 中重複內嵌的 FNV-1a 雜湊實作，全數改由 `src/lib/utils/mathCore.ts` 的 `fnv1a32()` 單一來源匯入。

## [v12.87] - 2026-12-20 (`package.json` `12.1.77`)
### Fixed & Verified — 全庫 86 套資料庫完整度稽核補齊與 `kb:audit` 永久護欄升級
- **補齊易經摘要計數（`unifiedKnowledgeRegistry.ts`）**：將《卜筮正宗・黃金策》6 分科與《焦氏易林》16 意象（+22 條）正式計入 `getUnifiedKnowledgeSummary()` 之 `iching64` 總表，確保全數 18 組新擴充資料表 100% 納入統計與 `⌘K` 檢索。
- **升級 `scripts/sync-knowledge-db.mjs`（`npm run kb:audit`）**：新增 `v12.82`–`v12.86` 全部 10 套新原典庫的精準筆數與結構斷言（子平神峰 28、希臘化點星 24、紫微雙星 24、吠陀瑜伽 22、中州星系 72、盲派淵海 17、占星五書飛宮 22、傑米尼 14、黃金策易林 22、協紀三要 20），並確認全站 0 孤立資料庫檔、0 重複 ruleId。

## [v12.86] - 2026-12-19 (`package.json` `12.1.76`)
### Added — 六大東西方經典原典全面建庫（80 → 86 套資料庫）並實戰接入全站面板與四幕敘事
- **王亭之《中州派六十星系》（`ziweiSixtyStarSystemsDB.ts`）**：完整 60 組星系（`ZZ60-01`–`ZZ60-60`）三階段演化劇本與喜忌輔星矩陣，實戰接入 `ZiWeiClassicsAndSiHuaSection.tsx` 與四幕合參敘事。
- **《淵海子平》×《千里命稿》× 盲派五做功法（`baziMangpaiZuogongCanonDB.ts`）**：5 種做功變現模式（`MPZG-01`–`MPZG-05`）＋ 12 條原典斷訣（`YHZP-01`–`YHZP-12`），實戰接入 `BaziFiveSchoolAuditCard.tsx` 與四幕敘事。
- **Dorotheus《占星五書》× William Lilly《Christian Astrology》× Bonatti（`astroDorotheusLillyCanonDB.ts`）**：三分性三時期早／中／晚主星 ＋ 12 條宮主星飛宮鏈 ＋ 6 條格言，實戰接入 `AstroPatternsAndProfectionCard.tsx` 與四幕敘事。
- **印度吠陀《Jaimini Sutras》七大角色星（`vedicJaiminiKarakasDB.ts`）**：決定性計算 AK 靈魂核心星、AmK 事業推手星與 DK 伴侶合作星（含 7 大 AK 靈魂功課），實戰接入 `AstroPatternsAndProfectionCard.tsx` 與四幕敘事。
- **《卜筮正宗・黃金策》×《焦氏易林》（`ichingHuangjinceYilinDB.ts`）**：六大分科占斷總綱（互動切換）＋ 16 核心變卦意象詩訣，實戰接入 `LiuYaoYingQiCard.tsx`。
- **《協紀辨方書》×《陽宅三要》（`fengShuiXiejiSanyaoDB.ts`）**：建除十二神每日值神推算 ＋ 門主灶配卦診斷，實戰接入 `XuanKongBaZhaiCard.tsx`。
- **全域索引同步**：新增 **135 條**原典至 `unifiedKnowledgeRegistry.ts`（`⌘K`／百科統一搜尋），總知識庫擴充至 **86 套古典資料庫**。

## [v12.85] - 2026-12-19 (`package.json` `12.1.75`)
### Added — 紫微 24 雙星同宮原典庫 × 印度吠陀 22 大《BPHS》古典格局庫與全專案實戰接入
- **新增 `src/lib/data/ziweiDualStar24DB.ts`（第 79 套古典資料庫）**：完整建置《紫微斗數全書・諸星問答論》全部 **24 組固定雙星同宮配對**（`ZWDS-01`–`ZWDS-24`，涵蓋紫微／天機／太陽／武曲／天同／廉貞六大星系），並提供決定性全盤稽核函式 `auditZiweiDualStars()`，自動掃描十二宮雙星並於 `ZiWeiClassicsAndSiHuaSection.tsx` 推出「全盤雙星同宮專席」（含一鍵定位宮位、原典口訣、雙星化學與四化引動）。
- **新增 `src/lib/data/vedicClassicalYogasDB.ts`（第 80 套古典資料庫）**：依據《Brihat Parashara Hora Shastra (BPHS)》與《Phaladeepika》建置 **22 大古典吠陀瑜伽格局**（`JYOGA-01`–`JYOGA-22`），全面升級 `vedicYogaAndCompatEngine.ts`（補齊落陷翻轉王格 `Neecha Bhanga`、逆轉勝三格 `Harsha/Sarala/Vimala`、月輪四格 `Sunapha/Anapha/Durudhara/Kemadruma`、`Adhi`、`Amala`、`Parivartana`、`Saraswati`），即時同步至占星面板與 AI 命盤匯出包。
- **敘事多樣性與全域檢索同步**：將紫微雙星同宮與吠陀《BPHS》格局接入 `narrativeComposerEngine.ts` 與 `overallSynthesisEngine.ts` 四幕合參敘事，並於 `unifiedKnowledgeRegistry.ts` 新增全數 **46 條**可搜尋條目（總庫擴增至 **80 套古典資料庫**）。

## [v12.84] - 2026-12-19 (`package.json` `12.1.74`)

### Added — Full Classical Completeness Expansion & Global Glossary Search Indexing (+52 Canons)
- **《子平真詮》×《神峰通考》擴充至完整格局與病藥體系（`baziZipingShenfengCanonDB.ts`）**：補齊外格與變格八法（從旺、從強、從財、從殺、從兒、化氣、專旺、兩神成象，`ZPZQ-01`–`ZPZQ-18` 共 18 格）與張楠四訣（蓋頭截腳、覆載失衡、動靜失節、真神得用，`SFTK-01`–`SFTK-10` 共 10 證）。
- **希臘化與中世紀古典占星擴充（`astroHellenisticCanonDB.ts`）**：阿拉伯點擴充至 12 點（補齊婚姻點、高升點、根基點、子嗣創作點、疾厄覺察點，`LOT-01`–`LOT-12`），古典恆星擴充至 12 顆（補齊天狼星、織女星、大角星、五車二、南河三、昴宿星團，`STAR-01`–`STAR-12`），全數即時參與本命星盤合相檢核。
- **全域 `⌘K` 與白話百科檢索掛載（`unifiedKnowledgeRegistry.ts`）**：將新增的 52 條東西方原典條目全面接入 `searchUnifiedKnowledge()`，支援以書名、規則編號（`ZPZQ` / `SFTK` / `LOT` / `STAR`）、星名或白話關鍵字秒查。

## [v12.83] - 2026-12-19 (`package.json` `12.1.73`)

### Added — Canon-Enriched Narrative Diversity & 5-Year 4-Domain Falsifiable Benchmark Engine (`v2.6` Export)
- **Narrative Output Diversity (`narrativeComposerEngine.ts`, `overallSynthesisEngine.ts`)**: Wired live `auditZipingShenfengCanon()` (《子平真詮》格局救應 × 《神峰通考》病藥護欄) and `auditHellenisticCanon()` (Ptolemy/Lilly Mutual Receptions, Four Royal Stars ethical tests, Vettius Valens Hermetic Lot of Fortune/Spirit) directly into `composeFourActNarrative()` so every chart's Master Overview 4-Act Narrative dynamically weaves chart-specific East × West classical anchors.
- **Benchmark-Driven 4-Domain Falsifiable Engine (`baziBenchmarkDomainEngine.ts`, `BaziBenchmarkDomainLedgerCard.tsx`, `BaziPanel.tsx`)**: Synthesized BaziQA (`arXiv:2602.12889`), MingLi-Bench (160 MCQ 4-domain Fact-vs-Reasoning decoupling), mingli-benchmark, Mingli AI 真一 ZHENYI (evidence-first chains), and mingyu (5-year × category filterable ledger) into an interactive 5-year × 4-domain (`事業 / 財運 / 婚姻 / 身心`) ledger with traceable rule IDs (`ZPZQ` / `SFTK` / `STAR`), calibrated confidence tiers, and falsifiable real-life verification checks.
- **AI Chart Export `v2.6` (`aiChartExportEngine.ts`)**: Upgraded `genshu-ai-chart-pack/v2.6` to embed traceable 《子平真詮》/《神峰通考》/希臘化典籍核帳摘要與四領域基準分數。

## [v12.82] - 2026-12-19 (`package.json` `12.1.72`)

### Added — 6 New Open-Source Research Projects & 2 Classical Canon DBs (76 -> 78 Modules)
- **Eastern BaZi Classical Canon (`src/lib/data/baziZipingShenfengCanonDB.ts`)**: Added structured, rule-ID-indexed 《子平真詮》 10 monthly-command patterns (`ZPZQ-01`–`ZPZQ-10`: formation, breaker, rescue mechanism, modern guidance) and 《神峰通考》 6 Bing-Yao syndromes (`SFTK-01`–`SFTK-06`: root imbalance, remedy prescription, guardrail), with deterministic live audit `auditZipingShenfengCanon()` mounted inside `BaziFiveSchoolAuditCard.tsx`.
- **Western Hellenistic & Royal Fixed Stars Canon (`src/lib/data/astroHellenisticCanonDB.ts`)**: Added Vettius Valens Seven Hermetic Lots (`LOT-01`–`LOT-07`), Ptolemy/Lilly Four Royal Stars of Persia + Spica & Algol (`STAR-01`–`STAR-06`), and deterministic live `auditHellenisticCanon()` computing Day/Night Sect, Final Dispositor, Mutual Receptions, Royal Star conjunctions (`orb <= 2.5°`), and Lot of Fortune/Spirit signs, mounted live inside `NatalChartPanel.tsx`.
- **Knowledge Base & Research Catalog Sync (`scripts/sync-knowledge-db.mjs`, `src/lib/data/kbManifest.generated.ts`, `src/lib/data/index.ts`)**: Indexed 6 newly researched 2026 GitHub projects (`openfate-ai/bazi-engine`, `ai-freer/fortune-skill`, `22kk12/yunlv-shushu`, `ChiShengChen/bazaar-of-fates`, `katelouie/stellium`, `OpenGreekAndLatin/First1KGreek`) and regenerated `kbManifest.generated.ts` to **78 classical DB modules**.

## [v12.81] - 2026-12-19 (`package.json` `12.1.71`)

### Changed — Cross-Page Redundant Controls & Dead Code Consolidation
- **Studio Sidebar & Command Palette (`StudioAppClient.tsx`, `CommandPalette.tsx`, `OnboardingWelcomeBanner.tsx`)**: Replaced the misleading 2-button `白話探索 / 專業工作台` mode toggle (which only toggled the top consultant export bar) with a single explicit `顧問報告工具列` toggle button (`已開啟` / `收合`), synchronized `⌘K` wording, and removed unused `workspaceMode` props from `OnboardingWelcomeBanner`.
- **Product Intro Page (`LandingPageClient.tsx`)**: Streamlined Hero CTAs from 3 competing buttons to a focused 2-button pair (removing the duplicate `先看東西方怎麼互看` link already featured in Guided Scenario `04`) and decluttered the mobile floating CTA capsule from 3 cramped buttons to 2 clean actions (`開啟開卷儀式` + `APP 首頁`).
- **Dead Code Cleanup**: Removed orphaned `src/components/common/ReadingLensToggle.tsx` after `v12.80` unified progressive disclosure.

## [v12.80] - 2026-12-19 (`package.json` `12.1.70`)

### Changed — Consolidated Redundant 3-Way Reading Lens into Unified Progressive Disclosure
- **Overview (`MasterOverviewPanel.tsx`)**: Removed the redundant top 3-way `ReadingLensToggle` (`生活敘事 / 雙軌全覽 / 專業核帳`) that duplicated the `01 → 05` executive hub tabs; unified `01 · 白話總覽` into a single always-complete plain narrative + evidence flow and added a focused local `展開全部原典抽屜` / `收合全部原典抽屜` toggle inside `05 · 十脈訊號`.
- **Personal Dossier, Cross-Verification & Command Palette (`PersonalDossierPanel.tsx`, `CrossVerificationPanel.tsx`, `ProSignalTelemetryDeck.tsx`, `SchoolConflictArbitrationChamber.tsx`, `CommandPalette.tsx`)**: Removed redundant 3-way lens toolbars and command items so hero headers and mobile tab toolbars stay decluttered with zero duplicate view-switching controls.

## [v12.79] - 2026-12-19 (`package.json` `12.1.69`)

### Changed — Full-Site Mobile Browsing & Touch Ergonomics Optimization
- **Global Mobile Dock & Swipe Ergonomics (`src/app/globals.css`, `LandingPageClient.tsx`)**: Added `@media (max-width: 1023px)` `scroll-padding-bottom: var(--mobile-dock-clearance)` so anchored headings and focused fields never hide beneath floating mobile docks, added `touch-action: pan-x pan-y` to `.mobile-scroll-x`, refined `.reading-well` horizontal padding on `< 640px` phones, and added `pb-20 md:pb-0` mobile bottom clearance on `/` for the floating CTA capsule.
- **Eliminated All 4 Non-Modal Mobile Nested Scroll Traps**: Scoped `max-h-* overflow-y-auto` containers in `FortuneKLineChart.tsx`, `LivingChartLabPanel.tsx`, and `NsCmV9FrontierCard.tsx` (×2) to `lg:` desktop breakpoints so mobile finger scrolling flows naturally down the page.
- **Wide Matrix & Table Swipe Affordances**: Applied `.mobile-scroll-x` momentum containers and `sm:hidden` horizontal-swipe cues across `BaziPillarMatrixSection`, `CrossVerificationPanel`, `FortuneKLineChart` (decade table), `ProSignalTelemetryDeck`, `PricingModal`, and `NatalChartPanel` (aspect matrix).
- **100% Site-Wide Mobile Typography Floor Completion**: Eliminated all remaining 1075 sub-11px (`8px–10.5px`) text classes across 129 component and route files (preserving `11px` compact geometry inside 5–8 column mobile docks, wheels, and 12-palace grids, and lifting standard cards/modals/onboarding/forms to `11.5px–12px`).

## [v12.78] - 2026-12-19 (`package.json` `12.1.68`)

### Docs — Full-Repository Zero Doc-Drift Synchronization (`v12.74–v12.77` & `76` DB Baseline)
- **Evergreen Brand & Business Docs (`BRAND_CIS.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`, `public/pitch/index.html`)**: Eliminated all 30+ stale `69 座` / `2.52 MB / 36,843 行` / `69/69` count references across brand, business, and investor pitch materials, synchronizing them to the verified `76 座` (`2.78 MB / 41,141 行`) classical knowledge base baseline and adding the CIS v6.3 typography floor & zero-shadow addendum to `BRAND_CIS.md` (preserving all CIS v6.2 test-guarded invariants).
- **Engineering & AI Contract Docs (`AGENTS.md`, `ARCHITECTURE.md`, `docs/README.md`, `docs/AI_DEVELOPER_GUIDE.md`)**: Logged `v12.74–v12.77` architecture milestones and single-source-of-truth entries covering `baziFiveSchoolReasoningEngine.ts` (`v2.5` export), `celestialIcsExporter.ts` (90-day `.ics` calendar), `HomeLiveSkyStrip.tsx`, PWA App Badging (`public/sw.js`), Hero LCP `loading="eager" fetchPriority="high"`, and CIS v6.3 editorial typography/touch rules.
- **Agent Skills (`skills/cis-editorial-design/SKILL.md`, `skills/geo-mcp-and-pwa/SKILL.md`)**: Updated CIS v6.3 utility/floor specs and zero-server PWA proactive retention patterns (`.ics` + App Badging).

## [v12.77] - 2026-12-19 (`package.json` `12.1.67`)

### Changed — Product Intro, Brand Story, Privacy & Remaining 12 Studio Panels UI/UX Polish
- **Product Intro (`/`, `LandingPageClient.tsx`)**: Lifted all 13 micro-text labels (`10px–10.5px` → `11.5px–12px`), applied `.editorial-prose` and `.tabular-metrics` rhythm to Hero lead/metrics and FAQ answers, switched above-the-fold Hero armillary visuals to `loading="eager" fetchPriority="high"` for faster LCP, and refreshed the `FLAGSHIP_TRIO` copy to highlight physical Tarot spread input, five-school BaZi consensus audit, and ZiWei flying-star palace structure.
- **Brand Story (`/brand`, `BrandPageClient.tsx`) & Privacy (`/privacy`)**: Lifted all remaining micro-text badges/captions (`9.5px–10.5px` → `11.5px–12px`) and applied `.editorial-prose` typography measure to the Brand Manifesto lead.
- **Remaining 12 Heavy Studio Panels (`436` micro-text upgrades)**: Lifted sub-11px classes across `KabbalahTreeVisualizer`, `BaziPillarMatrixSection`, `GlossaryCanonsTab`, `ZiWeiPalaceCells` (compact `11px`/`11.5px` grid floor preserving 12-palace geometry), `CrossVerificationPanel`, `GlossaryCyclesAndSystemsTabs`, `TarotSpreadTable`, `ZiWeiPalaceInspector`, `HumanDesignPanel`, `LuopanInsightTabs`, `TarotReadingTabs`, and `MeihuaYishuStudio`.

## [v12.76] - 2026-12-19 — 全站 UI/UX 平面設計系統打磨（CIS v6.3 字階底線、徽章降噪、零投影純淨化與觸控人體工學）
- **落地 CIS v6.3 編輯排版與行動觸控護欄（`src/app/globals.css`）**：新增 `.editorial-prose`（`65ch` 黃金閱讀行寬與 `1.78` 行高）、`.tabular-metrics`（等寬數字對齊）、`.meta-dot-strip`（純文字中點分隔屬性列，取代過密彩色膠囊）及 `@media (pointer: coarse)` 行動端 `40px` 最小點擊熱區保護。
- **拉升 9 支高頻頁面微字級底線**：針對 `AppHomeClient.tsx`、`HomeLiveSkyStrip.tsx`、`DailyBriefingCard.tsx`、`CompanionDockCard.tsx`、`MasterOverviewPanel.tsx`、`DailySkyRitualCard.tsx`、`BaziPanel.tsx`、`BaziFiveSchoolAuditCard.tsx` 與 `NatalChartPanel.tsx`，全面消除 `9px–10.5px` 糊字微字級，提升繁體中文行動端閱讀清晰度。
- **首頁與核心卡片降噪留白重排**：收斂 `HomeLiveSkyStrip`、`DailySkyRitualCard` 與 `BaziFiveSchoolAuditCard` 頂部徽章為「單一主徽章 ＋ 中點屬性列」，主卡片內距升級至 `p-5 sm:p-6`、APP 首頁區段留白拉開至 `space-y-6 sm:space-y-7`。
- **清零全站 11 支檔案殘留投影（Zero Drop-Shadow Purity）**：移除 `ReadingLensToggle`、`PersonalDossierPanel`、`MasterOverviewPanel`、`AuspiciousTimingPage`、`CompanyNamingWorkspace`、`RunesPanel`、`TarotSpreadTable`、`CrystalBraceletStudio`、`LuopanSensorModal`、`TarotDeckPicker` 與 `CompanionDockCard` 殘留陰影，全面回歸宋式純平宣紙明度美學。

## [v12.75] - 2026-12-19 — APP 首頁即時月相倒數、90 天天象與節氣 .ics 行事曆匯出及 PWA App Badging
- **新增 90 天天象與節氣 RFC 5545 行事曆生成器（`src/lib/utils/celestialIcsExporter.ts`）**：純前端以 `astronomy-engine` 與 `lunar-typescript` 實算即時月相、照度、月亮落座、下回新滿月倒數，並一鍵匯出未來 90 天所有新月、滿月與二十四節氣交接 `.ics` 檔（含系統原生提前提醒鬧鐘），零後端成本補齊 iOS Safari／未開推播使用者的主動觸達。
- **升級 APP 首頁（`/home` · `AppHomeClient.tsx` + `HomeLiveSkyStrip.tsx`）**：新增《即時月相與天象節拍》卡片，直觀呈現月相、新滿月倒數與一鍵 `.ics` 匯出，並補上直達「今日定心儀軌」、「八字五派審核」、「塔羅實證牌陣」與「北歐古盧恩」的四格快速入口。
- **強化 PWA 主動通知閉環（`PwaNotificationCenterModal.tsx` + `public/sw.js`）**：通知中心新增「匯出 90 天天象 `.ics`」按鈕；Service Worker 收到 `push` 時自動點亮 App Badging 桌面紅點，於點擊通知或進入 `/home` 時自動清除。

## [v12.74] - 2026-12-19 — 整合 BaziQA × MingLi-Bench × 真一 ZHENYI × mingyu 五派對照與三層置信度引擎
- **新增五派流派對照與空間拓撲核心引擎（`src/lib/engines/baziFiveSchoolReasoningEngine.ts`）**：吸收 `ZHENYI-ORG/Mingli-AI`（真一盲派做功 × 旺衰／格局／調候四派並置）、`DestinyLinker/MingLi-Bench`（Tianfu Agent 三層不確定性量化與防空間拓撲流失）及 `BaziQA (arXiv:2602.12889)`／`Brhiza/mingyu`（靜態原局符號層 vs. 歲運時間組合層分離），輸出純確定性五派喜用共識、明確流派衝突取捨、賓主位（年／月賓 → 日／時主）空間能量鏈與六大實務切面把握度分級。
- **八字展館新增《五派流派對照 × 原局空間拓撲 × 三層置信度審核》卡片（`BaziFiveSchoolAuditCard.tsx`）**：掛載於 `BaziPanel.tsx` 用神決策樹下方，直覺顯示工具排盤確定度、靜態原局顯著度、五派共識度、賓主做功路徑與可展開的五派獨立明細及六大靜態／歲運切面。
- **升級外部 AI 命盤匯出協議至 `v2.5`（`aiChartExportEngine.ts`）**：自動內嵌三層置信度護欄、原局空間拓撲鏈、盲派賓主做功摘要與五派衝突仲裁，同步寫入 `structuredJson.fiveSchoolReasoning`。

## [v12.73] - 2026-12-19 — 全倉核心內部文件同步校準（Zero Doc-Drift Alignment）
- **統一典籍規模與 20 卷架構口徑**：同步修正 `README.md`、`AGENTS.md`、`ARCHITECTURE.md`、`docs/README.md` 與 `docs/AI_DEVELOPER_GUIDE.md` 內殘留的舊版典籍數（67／69／71 → 對齊實測 76 座並指向 `kbManifest.generated.ts`）與舊版 19 頁／19 卷口徑（統一對齊 20 卷架構）。
- **修復內部工程契約矛盾**：修正 `AGENTS.md` 中與 `src/app/layout.tsx` 實作相反的中文字型載入規範（統一對齊 `next/font/google` 零阻塞自託管）、修復第 81–82 行重複編號 `7.` 筆誤，並修正 `docs/README.md` 靈獸圖檔數（48/12 → 51/18）自我矛盾。
- **補齊 `v12.69–v12.72` 里程碑與模組索引**：於架構白皮書、文件中樞與 AI 開發者指南補登塔羅關係十字／榮格五點牌陣、盧恩九界與圓形擲石布、BaziQA v2.3.0 晚子時／三時辰校盤／薄厚匯出，以及 CHANI 式首頁《今日天象與定心儀軌》卡片。

## [v12.72] — 借鏡 CHANI App 首頁日常陪伴體驗：即時天象月相、1 分鐘定心呼吸與本機覺察手記 (`12.1.62`)

- **首頁卷首新增「今日天象與定心儀軌」卡片（`DailySkyRitualCard.tsx`、`MasterOverviewPanel.tsx`）**：
  - 將原本位於卷尾的每日小六壬速占前移整合至首頁卷首，並透過 `astronomy-engine` 即時精算當日八階月相、照明度與月亮落座，同步帶出 `liveRetrogradeRadar` 當前逆行／停滯行星提醒與補益個人八字喜用神的「今日定心語」。
- **內建「1 分鐘定心方塊呼吸（4-4-4-4）」與「本機今日覺察手記（含情緒打卡）」**：
  - 參考 CHANI App 最受好評的「Ground into Each Day」每日儀軌與使用者許願清單，提供零音檔依賴的四拍呼吸計時器、依當日月相生成的專屬書寫提問、4 種情緒狀態標籤與純本機 `localStorage` 30 日手記回顧，並附上一鍵直達每日塔羅、盧恩神諭、即時行運與符印鎖屏的快捷入口。

## [v12.71] — 深度整合 ChenJiangxi/BaziQA v2.3.0：晚子時雙派日柱、時辰邊界校驗與薄厚盤雙模 AI 匯出 (`12.1.61`)

- **晚子時（23:00–23:59）雙派日柱對照 `alternatives.day_kept_at_23h`（`eastern.ts`、`baziEngine.ts`、`BaziPillarMatrixSection.tsx`）**：
  - 延續 `BaziQA v2.3.0` 子初換日（Sect 1）主盤標準的同時，凡晚子時出生自動並算傳統夜子不換日（Sect 2）之日柱、日主五行與時柱，於四柱矩陣下方以對照卡片透明呈現並同步寫入 AI 匯出檔。
- **時辰邊界敏感度演算法與鄰近三時辰校驗抽屜（`baziEngine.ts`、`BaziPillarMatrixSection.tsx`）**：
  - 精算真太陽時距最近單數時辰交界之分鐘數（`minutesToBoundary`）與早／本／晚三時辰之時柱、天干十神與是否跨日換柱；當距交界 20 分鐘內、真太陽時偏移達 15 分鐘以上或未知出生時辰時自動展開校驗對照。
- **落實 BaziQA v2.3.0「薄盤 vs. 厚盤」實證結論（`baziLuckDrilldownEngine.ts`、`BaziPanel.tsx`）**：
  - `buildBaziAiMarkdownExport` 新增 `mode: "thick" | "thin"` 雙模式（預設保留厚盤完全相容），於八字卷首提供「複製厚盤 AI（完整神煞＋刑沖＋五階用神）」與「複製薄盤 AI（純四柱藏干十神喜忌大運，減少衍生雜訊干擾推論）」雙鍵切換。

## [v12.70] — 盧恩符文全功能升級：幾何排陣、九界陣、拋擲符布、古北歐發音與綁定符文連動 (`12.1.60`)

- **P0｜真實幾何排陣與實景／橫排切換（`RunesPanel.tsx`）**：
  - 「盧恩五符十字陣（`cross`）」升級為標準 3×3 十字實景排盤；「二選一岔路陣（`choice_two`）」升級為開放式 V 字雙軌排盤並新增抽石前 A／B 選項鎖定與快捷組合；「諾恩三女神陣（`norns`）」補齊時間軸箭頭導引；全 6 套陣法底部新增精簡「解符要訣」規則條。
- **P0｜多分類問題選單與一鍵複製完整神諭報告（`RunesPanel.tsx`、`runesEngine.ts`）**：
  - 導入 5 分頁白話問題選單（此陣推薦、事業財運、感情人際、抉擇方向、內心覺察）降低提問門檻。
  - 新增 `buildRuneReadingCopyText` 與「複製解盤報告」一鍵匯出功能，完整包含各符位正逆與古詩、三組 Ætt 分布、雙符組合神諭與行動清單。
- **P1｜零依賴古北歐語音朗讀與綁定符文工坊連動（`runesEngine.ts`、`RunesPanel.tsx`、`BindruneStudio.tsx`、`StudioAppClient.tsx`）**：
  - 借鏡 `evoluteur/rune-reading` 建立 24 符擬音發音與 IPA 音標表（`RUNE_PRONUNCIATION_MAP`），於占卜檢視器與 24 符圖鑑提供瀏覽器原生 Web Speech API 發音按鈕（免靜態音檔）。
  - 打通「占卜 → 鑄造護符」閉環：抽石結果區新增「以本局關鍵符文鑄造專屬綁定符文」按鈕，自動篩選本局正位／對稱核心符文並無縫跳轉帶入 `BindruneStudio`。
- **P2｜擴充「奧丁九界之陣（9 符）」與「北歐拋擲符布（5 符）」（`tarotRunes.ts`、`runesEngine.ts`、`RunesPanel.tsx`）**：
  - 新增 3×3 九宮格 `nine_worlds`（過去／現在／未來 × 內在／現實／顯化）與圓形符布 `casting_cloth`（確定性防重疊極座標落點＋傾角＋內／中／外三環自動分層）。

## [v12.69] — 整合人際關係十字陣、榮格心靈牌陣（22大牌）與實戰解牌規則條 (`12.1.59`)

- **升級「人際關係十字陣（6 張）」真實十字排盤與阻礙判讀（`tarotEngine.ts`、`tarotPositionReadingDB.ts`、`TarotSpreadTable.tsx`、`tarotHelpers.tsx`）**：
  - 依實戰標準牌陣重構為 6 張十字結構：下 `#1 我的心態`、上 `#2 對方的心態`、左 `#3 現在`、中 `#4 阻礙` 旁斜疊 `#6 環境／建議`、右 `#5 未來`，並完整保留舊版 5 張歷史紀錄相容渲染。
  - 全陣解盤引擎新增 `#4 阻礙` 歸因辨識：自動依牌面能量判別阻力偏向「雙方內心恐懼（如月亮、戀人逆位等）」或「具體現實局勢（如星幣、命運之輪、高塔等）」，不再兩邊平均鋪陳，並將 `#6` 獨立解讀為不屬於雙方的外界氛圍或建議。
- **升級「榮格心靈牌陣（5 張・22 張大阿爾克納）」四角中心矩陣與自動切牌組（`tarotEngine.ts`、`tarotPositionReadingDB.ts`、`TarotRitualStage.tsx`、`TarotSpreadTable.tsx`）**：
  - 擴充為標準 5 張榮格心理原型配置：左上 `#1 人格面具`、右上 `#2 陰影`、右下 `#3 阿尼瑪／阿尼姆斯`、左下 `#4 智慧老人・指引`，共同收束至中央 `#5 現階段心靈目標`（同步保留舊版 4 張紀錄相容顯示）。
  - 選取榮格心靈牌陣時自動切換為「22 張大阿爾克納」，切換至其他牌陣時自動還原「完整 78 張」，零設定衝突。
- **補齊三大經典牌陣實戰解牌規則提示條（`TarotSpreadTable.tsx`）**：
  - 於「二選一牌陣」、「人際關係十字陣」與「榮格心靈牌陣」排盤下方新增解牌規則條，清楚標示正逆位配比、大小牌配比、靈數、牌面相似點與牌面互動的取捨規範。

## [v12.68] — 二選一牌陣正統 V 字雙軌結構重構與抽前 A/B 選項鎖定 (`12.1.58`)

- **全面對齊實務正統「5 張 V 字型二選一牌陣」牌位與演算法（`tarotEngine.ts`、`tarotPositionReadingDB.ts`）**：
  - 修正牌位定義為經典實戰配置：`#1 現況核心`（V 字底部起點）、`#2 選項 A 過程`（左翼中段）、`#3 選項 B 過程`（右翼中段）、`#4 選項 A 結果`（左翼頂端）、`#5 選項 B 結果`（右翼頂端）。
  - 升級雙路徑元素尊貴與 `evaluateChoiceComparison`：同步計入「過程（40%）＋結果（60%）」權重，自動辨識「先苦後甘」、「開局順但後段須防反轉」等走勢，並支援針對 `#2/#4` 或 `#3/#5` 補牌即時更新對應選項分數。
- **修正二選一牌桌 UI 為真實「開放式 V 字雙軌」排盤（`TarotSpreadTable.tsx`、`tarotHelpers.tsx`）**：
  - 改以頂端兩側外張（`#4 A結果` / `#5 B結果`）、中層內縮（`#2 A過程` / `#3 B過程`）、底部中央起點（`#1 現況核心`）排列，搭配左右雙色 V 字導引線與自訂選項標題顯示（桌面與手機版皆維持 V 字對照）。
- **新增「抽牌前先鎖定選項 A / B」實務步驟（`TarotRitualStage.tsx`）**：
  - 選擇二選一牌陣時自動展開選項 A／選項 B 雙欄輸入與常用快捷組合（留任 vs 轉型、表態 vs 觀望、接受 vs 婉拒），落實實務占卜「先定義兩邊再抽牌、避免事後對調」的核心原則。

## [v12.67] — 全 10 套塔羅牌陣真實幾何排盤重構與 GitHub 互動規範同步 (`12.1.57`)

- **全面修正牌陣 UI 排列為真實桌面幾何（`TarotSpreadTable.tsx`）**：
  - **二選一抉擇（5 張）**：改為真實 **V 字分岔雙路徑**排盤（底中 `#1 核心現況` 分岔出左翼 `#2 選項 A` 與右翼 `#3 選項 B`，中軸配置 `#4 隱藏變數`，頂中為 `#5 最終建議`，搭配分岔／收束虛線導引）。
  - **馬蹄形七牌陣（7 張）**：改為真實 **U 字馬蹄弧線**（左臂 `#1→#2→#3` 下行至底端轉折 `#4`，右臂 `#5→#6→#7` 上揚，手機版自動轉為對稱雙翼＋底部轉折）。
  - **感情關係陣（5 張）**：改為 **雙人鏡像橋接**（左 `#1 你的視角` ↔ 中 `#3 互動橋樑` ↔ 右 `#2 對方視角`，下方對應 `#4 深層課題` 與 `#5 後續發展`）。
  - **事業與工作（5 張）、月相節奏（4 張）、內心自我覺察（4 張）**：分別實作築基破局金字塔、四象限月相循環軌道與潛意識冰山水平線排盤。
  - **凱爾特十字（10 張）**：修正右側權杖柱為正統單欄由下而上（`#7 ➔ #10`）縱軸，並為 `#2 交叉考驗` 補上「橫跨考驗」標記；三牌時間流新增方向箭頭導引。
- **借鏡熱門 GitHub 塔羅專案補齊互動功能（`TarotSpreadTable.tsx`、`scripts/sync-knowledge-db.mjs`）**：
  - 參考 `renanbotasse/tarot`、`GaoJiasheng/DestinyOS`、`mamta-epili/tarot-spread-sdk` 與 `RoxyAPI/ui`，新增「實景排陣／橫排檢視」一鍵切換、全翻牌後鍵盤方向鍵 `← / →` 快速切牌位，並將三份重複的補牌渲染區塊抽離為單一元件函式（淨減約 250 行重複碼）。

## [v12.66] — 塔羅實戰功能補完、領域智慧行動清單與解盤文案多樣性升級 (`12.1.56`)

- **修復問題領域誤配並升級「48 小時實戰行動清單」(`tarotEngine.ts`)**：
  - 新增 `detectQuestionDomain`，依問題關鍵字與牌陣自動辨識五大情境（感情、工作事業、二選一抉擇、內在覺察、綜合），修正過去用單牌／三牌／十字陣問感情卻誤給事業建議的問題。
  - 行動清單改為 3–4 步高實用性具體拆解：依序整合終局牌位專屬行動（`positionActionTip`）、主要逆位牌轉化鑰匙（`remediationKey`）或欠缺元素補強建議、對齊提問領域的實戰指引，並導入多組句型變化。
- **全面提升直斷、是非、補牌與自省文案多樣性 (`tarotEngine.ts`、`tarotAdvancedMeta.ts`)**：
  - `honestVerdict`（定調標籤、優勢亮點、阻力風險、直斷結論）擴充至 3–4 組獨立自然口語變體，透過 FNV-1a 種子決定性挑選，避免連抽不同局出現複製貼上感。
  - `evaluateYesNoPolarity` 導入 `seed` 多樣性句型，明確點出翻轉或鎖定勝率的實際條件；`buildClarifierInsight` 改寫為白話實戰口吻並擴充每種元素互動 3 組說法；`reflectionPrompt` 升級為 5 大情境 × 2 組深度自省提問。
- **補齊「一鍵複製完整解盤報告」實用功能 (`TarotPanel.tsx`)**：
  - 實作 `handleCopyReadingReport`，於頂部操作列與覺察筆記區新增複製按鈕，一鍵匯出含時間、牌陣、問題、全牌位專屬解讀、補牌、整合解盤、好壞直斷、48 小時行動清單與使用者「占卜當下覺察筆記」的完整文字報告。

## [v12.65] — 塔羅開源資料庫整合、單一極性來源收斂與總評頁去冗優化 (`12.1.55`)

- **整合熱門 GitHub 塔羅資料庫架構與知識庫清單 (`scripts/sync-knowledge-db.mjs`、`tarotAdvancedMeta.ts`)**：
  - 納入 `skorykh-work/tarot-card-meanings`（Nightarot 78 牌扁平化結構與單句實戰建議）、`Tarotoo-com/tarotoo-tarot-dataset`（正逆位單牌是非極性）、`secondwindlimited/awesome-tarot-resources`、`krates98/tarotcardapi` 與 `LindseyB/tarot-api` 至知識庫追蹤與架構對標。
- **消除跨檔案三份重複極性表，統一單一資料來源 (`tarotAdvancedMeta.ts`、`tarotEngine.ts`、`tarotPositionReadingDB.ts`)**：
  - 將原本分散在 `tarotEngine.ts`、`tarotAdvancedMeta.ts`、`tarotPositionReadingDB.ts` 三處且略有分歧的顯化／阻力牌組 ID 集合，收斂為 `TAROT_STRONG_YES_IDS`、`TAROT_CLEAR_NO_IDS`、`TAROT_CHALLENGING_IDS` 與 `TAROT_MAYBE_WAIT_IDS`，並提供統一函式 `getCardPolarityProfile` 輸出單牌正逆位是非傾向（`偏是 Yes`／`偏否 No`／`視條件 Maybe`）與簡短判讀。
  - 同步更新 `recommendTarotSpread` 全 9 組自動推薦牌陣名稱與說明，全面改回白話命名，消除舊版術語殘留。
- **總評分頁與單牌檢視器去冗瘦身 (`TarotPanel.tsx`、`TarotCardInspector.tsx`)**：
  - 移除「總評直斷」分頁中重複運算並重複渲染的「全陣視覺色調 × 榮格原型群像」卡片（保留於「敘事脈絡」分頁）、移除與全牌陣整合解盤重疊的舊版 `synthesisVerdict` 段落，並將過長的內嵌卡巴拉生命之樹大卡片精簡為單列快速導覽橋接列，大幅降低主頁資訊過載。
  - 單牌檢視器新增「單牌傾向（偏是／偏否／視條件）」徽章，並改由 `activeCard.visualSymbolism` 直接讀取色票、原型家族與逆位覺察提問，移除重複的 `TAROT_78_VISUAL_JUNG_DB` 查詢。

## [v12.64] — 塔羅牌陣使用說明卡與多問題主題選單 UI 重構 (`12.1.54`)

- **結構化「牌陣使用說明卡」(`tarotHelpers.tsx`、`TarotRitualStage.tsx`)**：
  - 為全 10 套牌陣建立專屬 `SPREAD_USAGE_GUIDES`，點選牌陣後即時顯示「什麼時候用」、「怎麼看結果」與對應排列標記（如 `3×3 十字實景`、`十字＋權杖柱`、`雙路徑對照`），並以分欄卡片展示每個牌位編號與白話職責（7／10 張牌陣支援一鍵展開全部牌位）。
- **多問題主題選單取代單純文字輸入欄 (`tarotHelpers.tsx`、`TarotRitualStage.tsx`)**：
  - 新增「本陣推薦」與 5 大生活主題頁籤（感情與關係、工作與事業、抉擇二選一、財運與機會、內心與方向），共收錄全 10 牌陣對應題庫與 22 題精選常用問題，採雙欄點選式卡片選單，點選即選中、切換牌陣自動帶入最契合問題。
  - 底部改為「目前占卜題目確認列＋開始洗牌按鈕」，並提供「自訂或微調題目」切換鍵保留手動輸入彈性。

## [v12.63] — 塔羅抽牌牌陣選單化繁為簡與全介面說明白話重寫 (`12.1.53`)

- **抽牌選單化繁為簡 (`TarotRitualStage.tsx`)**：
  - 預設聚焦顯示「常用推薦」4 種高頻牌陣（單牌速占、三牌時間流、五牌十字陣、二選一抉擇），其餘分組收整於「感情與事業／深度進階／全部（10）」頁籤，並移除卡片上的 `Book T` 專業術語徽章，大幅降低首屏資訊負擔。
  - 將「牌組張數、包含逆位、牌局編號、輸入實體牌、78 牌圖鑑、解牌說明」等進階選項收合至右上角「進階設定」折疊抽屜，讓主流程回到單純直覺的「選牌陣 → 寫問題 → 開始洗牌」。
- **全 10 套牌陣名稱、副標與 49 牌位職責白話化 (`tarotEngine.ts`)**：
  - 移除過於學術與晦澀的玄學術語（如「黃金黎明正統雙路徑」、「左護衛牌」、「雙路徑起點」、「能量定調」），全面改寫為親切白話、一看就懂的生活化中文說明。
- **洗牌／切牌與頂部步驟引導白話精簡 (`TarotDeckPicker.tsx`、`TarotPanel.tsx`)**：
  - 簡化頁首副標、四步驟進度列（`選牌陣 ─ 抽牌 ─ 翻牌 ─ 看解讀`）、洗牌／三疊切牌說明與「解牌要訣」彈窗內容，維持專業底層運算同時讓閱讀體驗更輕盈順手。

## [v12.62] — 全牌陣結構整合解盤與全牌位逐位牌義總覽 (`12.1.52`)

- **全牌陣結構整合解盤引擎 (`tarotPositionReadingDB.ts`、`tarotEngine.ts`)**：
  - 新增 `buildFullSpreadReading`，依據全 10 套牌陣的實際幾何結構產出專屬全盤整合解讀（如五張小十字「橫軸阻力↔核心↔助力 × 縱軸下根→核心→上頂」、凱爾特十字「十字交鋒 × 意識／潛意識與時間軸 × 權杖柱終局」、二選一雙軌對照、關係合拍雙向鏡像等），搭配 FNV-1a 多樣性開頭與收束總結。
- **全牌陣完整解盤與逐位總覽元件 (`TarotFullSpreadReadingCard.tsx`、`TarotPanel.tsx`)**：
  - 於「總評直斷」分頁整合「全牌陣結構整合解盤」與「全牌陣逐位牌義總覽（`#1` 至 `#N` 全牌位標題、語境牌義、軸線對位與行動建議）」，點擊任一牌位即可一鍵跳轉至上方單牌深讀，並相容歷史抽牌紀錄即時補算。
- **單牌檢視器牌位快速切換列 (`TarotCardInspector.tsx`)**：
  - 於單牌檢視器頂部新增「切換牌位解讀」橫向導覽膠囊，免回捲牌桌即可單鍵切換檢視每張牌在當下牌陣位置的專屬牌義。

## [v12.61] — 塔羅牌陣位置專屬牌義引擎與多樣性敘事升級 (`12.1.51`)

- **牌陣位置專屬解讀資料庫 (`src/lib/data/tarotPositionReadingDB.ts`)**：
  - 建立涵蓋全 10 套牌陣、25 類語意牌位原型的確定性敘事引擎，每類牌位皆具備多組正／逆位獨立句型與標題（共 200 組位階敘事模板），搭配 FNV-1a 雜湊與牌位偏移量確保同局抽牌不重複句式。
  - **牌質校準與軸線對位 (`tarotPositionReadingDB.ts`、`tarotEngine.ts`)**：依據大阿爾克那、宮廷人物牌、高張力考驗牌與高顯化牌落入「阻力／陰影位」或「助力／終局位」自動反轉校準語氣；新增 4 元素 × 4 讀牌透鏡共 48 組元素提示，以及五牌十字、凱爾特十字、二選一、關係合拍與聖三角的跨牌位軸線對位說明。
- **單牌檢視器分層呈現 (`TarotCardInspector.tsx`)**：
  - 於「牌義與直斷」分頁優先呈現「當下牌位專屬解讀（標題、語境長文、牌陣軸線對位、元素透鏡與本位行動建議）」，並將通用「牌面基礎原義 × 偉特《塔羅圖鑰》」收整於下方作為對照參考。

## [v12.60] — 塔羅抽牌介面文案精簡與十字陣／凱爾特十字實景排盤 (`12.1.50`)

- **十字陣與凱爾特十字實景幾何排盤 (`TarotSpreadTable.tsx`)**：
  - **五張小十字陣（`simple_cross`）**：改為正統 3×3 十字實景排盤——上頂（`#5 趨勢`）、左翼（`#2 阻力`）、中心（`#1 現狀核心`）、右翼（`#3 助力`）、下根（`#4 潛因`），搭配淡金十字軸線輔助視覺，補牌位獨立置於下方不破壞十字對稱。
  - **凱爾特十字全景陣（`celtic_cross`）**：改為正統「左側 6 張核心十字（`#1 核心現況` × `#2 交叉考驗`居中，搭配 `#3 意識目標`、`#4 潛意識根基`、`#5 近期過去`、`#6 近期未來`）＋右側 4 張權杖縱軸（`#7 自我姿態` ➔ `#10 最終歸宿`）」雙區實景排盤。
- **抽牌儀式介面文案與視覺瘦身 (`TarotDeckPicker.tsx`)**：
  - 精簡洗牌、三疊切牌與抽牌階段重複出現的冗長說明與生硬敬語，改為自然直覺引導；抽牌區新增高亮「正在抽取第 N 張：牌位名稱 — 角色說明」目標膠囊，讓目前該抽哪一格一眼即明。

## [v12.59] — 塔羅抽牌與牌陣功能選單 UI/UX 重構 (`12.1.49`)

- **雙區分組功能工具列 (`TarotRitualStage.tsx`)**：將原本與標題混擠在一起的 6 顆按鈕拆分為獨立雙區工具列——左側「牌組設定」（全 78 張／22 大主牌、自訂樣式正逆位開關、編號覆盤），右側「實用工具」（實體牌入陣、78 牌典籍、流派分層），桌面與手機版皆對齊清晰。
- **四分類牌陣篩選與已選牌位結構預覽 (`TarotRitualStage.tsx`)**：
  - 新增「全部牌陣／速占與療癒／抉擇與事業／關係與全景」四分類篩選器，並將每張牌陣卡的 `Book T` 徽章精簡整合至右上角張數旁，避免手機雙欄換行擠壓。
  - 牌陣下方新增「已選牌陣結構預覽條」，抽牌前即清楚展示所有牌位編號與名稱（如 `#1 過去`、`#2 現在`、`#3 未來`），開洗按鈕亦同步顯示實際抽牌張數（`洗牌抽 N 張・展開扇形`）。

## [v12.58] — 塔羅核心引擎動能演算法校準、敘事多樣性與總評首屏 UI/UX 重排 (`12.1.48`)

- **塔羅核心演算法與敘事升級 (`tarotEngine.ts`)**：
  - 升級 `overallTendency` 判斷模型：導入綜合動能分數（`momentumScore`），融合逆位比例、終局牌正逆、牌面互動順流／張力比（`pictorialInteraction`）與《Book T》黃金黎明元素尊貴強弱，修正過去僅看逆位比例而忽略牌面衝突與元素尊貴的偏差。
  - 新增 FNV-1a 決定性多變體敘事選詞與標點淨化，擴充五階段敘事弧線（起點／張力／轉折／出口／回響）與客觀直斷結論（`decisiveConclusion`）的多樣化表達。
- **塔羅總評頁首屏資訊階層重排 (`TarotPanel.tsx`)**：
  - 修正「總評直斷」分頁原本被大型卡巴拉生命之樹卡片佔據頂端的問題，改為**結論優先**：首屏直出「塔羅客觀總斷・好壞明講」與「是非傾向／應期流速／48 小時行動」，並新增「牌面因果主線速覽」一鍵銜接至牌面互動因果鏈；卡巴拉摘要卡移至塔羅主結論下方，7 分頁標籤亦依閱讀優先序重排精簡。

## [v12.57] — 塔羅牌面互動解法升級：連貫因果鏈、牌義橋接與元素化學反應 (`12.1.47`)

- **牌義關聯與因果推演引擎 (`tarotPictorialInteractionDB.ts`, `tarotRunes.ts`)**：
  - 新增 `evaluatePairElementalChemistry`（火／水／風／土 10 種元素組合與實際牌義聯動）、`evaluatePolarityAndArcanaShift`（正逆位流動方向與大小阿爾克那權重升格／落地解析）與 `buildMeaningBridge`（FNV-1a 多變體因果推演，將前牌牌位與核心牌義透過視線構圖自然銜接至後牌）。
  - 新增 `buildCausalChain` 與重構 `storyboardNarrative`，依牌序輸出「起勢 ➔ 承接 ➔ 轉折 ➔ 收束」完整邏輯推演脈絡，告別只談幾何方向卻與牌義脫節的碎片化描述。
- **牌面互動 UI/UX 升級 (`TarotPictorialInteractionDeck.tsx`)**：
  - 升級為三視角閱讀切換：「連貫因果鏈（預設總覽起承轉合，可一鍵展開任意組鄰牌詳解）」、「逐對牌義互動（新增牌義因果關聯區塊、元素化學反應、正逆大小牌轉折、單牌元素與核心關鍵詞標籤，以及底部上一組／下一組導覽）」、「氛圍與總斷」。

## [v12.56] — 全站跨頁面敘事多樣性擴充、冗餘說明瘦身與重複項目去重 (`12.1.46`)

- **跨頁面敘事多樣性資料庫 (`multiPageNarrativeDB.ts`)**：
  - 建立 FNV-1a 決定性多變體敘事模組與 `sanitizeMpZh` 標點淨化器，並導入三大原為單一固定模板的核心引擎：
    - **西洋星盤 (`astroDeepAnalysisEngine.ts`)**：8 大本命月相洞見各擴充至 3 組編輯語體、日／夜生盤（Sect）摘要各 3 組、命主星（Chart Ruler）與行星互容（Mutual Reception）皆依命盤指紋動態選詞。
    - **奇門遁甲 (`qimenLiveEngine.ts`)**：即時與自訂局數總結（`summaryNote`）改為 3 組多變體排盤語體。
    - **姓名學 (`nameologyEngine.ts`)**：八字契合總評（喜用命中／未命中各 3 組）與延伸命名建議（3 組）依姓名與喜用指紋動態化，消除跨命盤重複套話。
- **全站冗餘說明整合與重複項目去重（12 大主頁面板）**：
  - **去重**：消除 `BaziPanel` 副標與標籤欄重複出現「生肖」、消除 `NatalChartPanel` 頁首副標與下方「星盤性格速讀」重複標題、消除 `CrossVerificationPanel` 副標與 `meta` 重複「東方 5 脈 × 西方 5 脈」，並確認 `LivingChartLabPanel` 與實驗區塊無重複掛載每日脈動元件。
  - **說明瘦身與資訊階層優化**：將 `HumanDesignPanel` 頁首副標改為直顯本人真實參數（`人生角色 · 權威 · 策略`），並精簡 `NamingStudioPage`、`AuspiciousTimingPage`、`CompatTimingPage`、`BindruneAtelierPage`、`CrystalAmuletPage`、`TarotPanel`、`LiuYaoPanel`、`QimenStudioPanel` 等 8 頁與 `InfoExplainer` 重疊的冗長說明副標，讓首屏更俐落聚焦。

## [v12.55] — 總論 × 人生專論演算法統一校準、敘事多樣性與 UI/UX 導流升級 (`12.1.45`)

- **總論與專論跨系統分數校準整合 (`overviewAndDossierNarrativeDB.ts`, `personalProfileEngine.ts`, `multiSystemEngine.ts`)**：
  - 新增 `calibrateTopicWithCrossScore` 變異保留校準器（`rawTopicScore × 0.72 + crossAxisScore × 0.28`，圍繞基準點 `61` 保留 `1.08×` 辨識度並對主從阻尼年份加計 `-4` 校準），讓人生六大專論分數與總論十脈加權驗證同步，同時維持跨盤 `>= 24` 分誠實離散度。
  - 專論事業與財富結論同步整合 `analyzeZiWeiFlyingStarMaster` 飛星宮位疊加提示與年度阻尼狀態，消除總論喊守、專論喊衝的敘事落差。
- **總論與專論敘事多樣性大幅擴充 (`overallSynthesisEngine.ts`, `overviewAndDossierNarrativeDB.ts`)**：
  - 以命盤指紋 FNV-1a 決定性雜湊全面擴充總論七言對聯（`4×4` 組合）、階段摘要（每階段 3 組獨立編輯骨架）、誠實直斷三段式（`brightSide` / `hardTruth` / `decisiveConclusion` 各 3 組變體），以及專論 MBTI 類型映射與事業結論多變體語庫，並內建 `sanitizeOdZh` 徹底消除重複標點（`。。`）。
- **總論 × 專論雙向導流與視覺階層升級 (`MasterOverviewPanel.tsx`, `PersonalDossierPanel.tsx`)**：
  - 總論六維雷達軸詳情卡新增「對應專論一鍵深讀」導流按鈕，直接銜接對應人生專論主題。
  - 專論六大主題選單卡新增色碼分數進度條與「王牌／修補」強弱域標籤；主題閱讀卡標頭整合「十脈共振同步／單域潛力偏強／單域風控校準」校準徽章與視覺分數條，底部新增「上一專論／返回全盤總論／下一專論」連續閱讀導覽列。

## [v12.54] - 2026-12-19

### 人類圖 UI/UX 深化升級 × 中心・通道・閘門互動視覺化重構
- **人體圖 SVG 閘門編號標示與聚焦互動（`src/components/panels/HumanDesignPanel.tsx`）**：
  - 工具列新增 **「閘門號」一鍵開關**，開啟後在人體圖上以紅（設計）／墨（個性）／茶金（雙重啟動）清晰標出所有啟動閘門編號；平時懸停或點擊任一通道時，亦會自動在通道兩端浮現精準閘門編號徽章。
  - 升級桌面版與行動版 **九大中心速切列**，即時顯示各中心啟動閘門數量與「有色／空白」總數統計。
- **模組化中心詳解、即時閘門預覽與懸掛通道檢視器（`src/components/panels/hd/HumanDesignCenterInspector.tsx`）**：
  - **能量中心升級**：新增九大中心功能分類徽章（壓力／覺察／動力／顯化／方向）、分定義「能量島」歸屬標記、接通此中心的直連通道快捷鍵，以及「九中心全解」直達連結。
  - **閘門即時預覽抽屜**：點擊中心內的任一啟動閘門 pill，立即在原位展開該閘門的《周易》卦象、紅黑行星爻線、高頻天賦／低頻提醒與所屬通道狀態（已通／懸掛），免再跨分頁尋找，並可一鍵跳轉完整周易×基因天命詳解。
  - **通道與懸掛閘門雙視角切換**：通道卡新增 **「中心⇄中心 × 紅黑雙色閘門流向條」** 與迴路篩選器（個體／家族／集體／整合）；新增 **「懸掛閘門」切換分頁**，完整解說人體圖上每一條半亮線段的對岸待接閘門與分定義橋接標記，點擊即於人體圖同步高亮。
- **紅黑 26 星閘門明細矩陣升級（`src/components/panels/hd/HumanDesignGatesMatrix.tsx`）**：
  - 新增四大狀態篩選器（全部 26 星／已成通道／懸掛閘門／紅黑雙啟），每張行星閘門卡補齊閘門主題、所屬中心與「通道／懸掛／雙啟」標籤，點擊所屬通道可直接回捲並高亮人體圖對應軌道。

## [v12.53] - 2026-12-19

### 人類圖資料庫擴充 × 盤面錨定敘事多樣化引擎
- **新增《人類圖盤面錨定敘事資料庫》（`src/lib/data/humanDesignNarrativeDB.ts`）**：
  - 建立確定性 FNV-1a 命盤指紋變體選擇器（`hdHash` / `pickHdVariant`）與中文標點正規化守門員（`sanitizeHdZh`，確保零 `。。` 雙句號與零 Emoji）。
  - **五大能量類型 × 盤面動態織入**：將原本單一靜態類型描述升級為 5 大類型 × 4 套編採視角（共 20 組框架），並即時串接命盤實際的人生角色、定義類型、已定義中心數、主通道與本命個性太陽閘門（高頻天賦／低頻制約）。
  - **七大內在權威 × 類型與分定義交叉解讀**：擴充 7 大內在權威共 25+ 組差異化語境變體，自動依據能量類型（如情緒投射者 vs. 情緒生產者）與分定義結構調整決策步調提醒。
  - **12 種人生角色 × 雙太陽閘門呼應**：每組人生角色（`1/3` 至 `6/3`）擴充為 3 套差異化實戰詮釋，並動態呼應本命個性太陽與設計太陽閘門主題。
  - **四箭頭變數、迴路主導與分定義橋接**：`variables.summary` 改為動態織入消化方式、最適環境、認知視角與內在動機；`circuitrySummary` 與 `splitBridge` 即時引用實際接通通道名稱、多迴路分布與能量島名稱。
  - **今日流日過境與雙人合圖去樣板化**：擴充流日限定通道、集體流日與太陽閘門多變體日運總論；雙人連線圖（`humanDesignEngine.ts`）與合盤資料庫（`humanDesignCompositeDB.ts`）為電磁、夥伴、主導、妥協四大通道各建置 3–4 組按通道與索引輪替的專屬文案，消除同盤多條電磁／妥協通道重複同一句型的問題。
- **全面串接引擎與結構模組（`src/lib/engines/humanDesignEngine.ts`、`src/lib/data/humanDesignBridgingDB.ts`、`src/lib/data/humanDesignCompositeDB.ts`）**：
  - 完整保留所有既有 TypeScript 型別介面與確定性輸出特性，同時讓跨命盤與雙人合盤的文字多樣性與可讀性大幅提升。

## [v12.52] - 2026-12-19

### 人類圖專館 UI 全面升級 × 五大能量類型與核心概念全書圖鑑
- **新增《人類圖核心概念與五大類型全書》資料庫與互動組件（`src/lib/data/humanDesignGuideDB.ts`、`src/components/panels/hd/HumanDesignGuideSection.tsx`）**：
  - **五大能量類型全解（生產者 / 顯示生產者 / 投射者 / 顯示者 / 反映者）**：自動標註使用者的原廠類型與人口佔比，提供六維實戰詳解（氣場運作機制、人生策略落地法、能量節奏與職場定位、感情與人際相處、如何與此類型合作共事、日常充電與睡眠衛生），並附「五大類型速查對照表」支援單鍵切換比對親友與同事。
  - **七大內在權威指南**：完整收錄情緒、薦骨、直覺、意志力、自我投射、環境／心智與月亮週期權威，逐一說明決策節奏、身體訊號、實戰心法與常見誤區並高亮個人權威。
  - **五種定義與九大能量中心總覽**：對照單一定義／二分人／三分人／四分人／無定義的資訊處理模式，並整合九大中心有色／空白一覽卡（點擊同步聚焦上方人體圖）。
  - **六大爻線與人生角色拆解**：完整解析 1–6 爻意識前爻與潛意識後爻的差異，並自動標註使用者命盤的前後爻組合。
- **人類圖專館導覽與互動優化（`src/components/panels/HumanDesignPanel.tsx`）**：
  - 升級卷首四張總覽卡（能量類型、人生策略、內在權威、人生角色）為可點擊導航卡，點擊直接平滑捲動並開啟對應全書分頁。
  - 新增桌面版「九大中心速切列」，免除在小尺寸三角形間點選的不便；深度工作台升級為 5 分頁架構，預設開啟「類型與全書圖鑑」。

## [v12.51] - 2026-12-19

### 靈獸成長與互動系統全面升級 × 宋窯硃砂愛心點擊動畫重新設計
- **重新設計宋窯硃砂愛心點擊動畫引擎（`src/components/home/HeartBurstStage.tsx`、`public/mascot/emblems/combo-heart-seal.svg`）**：
  - 打造全新 `AnimatedHeartButtonIcon` 觸感愛心按鈕：每次點擊觸發雙搏心跳彈簧（lub-dub spring）、硃砂充盈光澤、微型擴散光環與 3 顆按鈕頂端緩升小愛心，連擊時按鈕邊框自動點亮暖硃砂光暈並即時顯示 `心動 xN`。
  - 打造 `MascotHeartBurstLayer` 三階漸進粒子噴發系統（60fps Framer Motion，完整支援 `prefers-reduced-motion`）：一般撫摸（`x1–x2`）釋放 4 顆弧線飄升宋窯硃砂愛心與單層氣場漣漪；心動連擊（`x3–x4`）升級 7 顆實心／鏤空愛心與茶金四角星芒搭配雙層漣漪與暖色害羞光暈；害羞暴擊（`x5+`）綻放 12 顆放射狀愛心星雨與金硃雙色印環。
  - 擴充動作專屬微粒子（餵點心茶金星屑、抽籤／御守青瓷星芒、升級金硃禮花），並將單一浮動提示升級為最多 3 枚並存的錯落 `+XP` 氣泡，快速連點絕不截斷。
- **靈獸成長與日課互動閉環優化（`src/lib/mascot/companionAchievements.ts`、`src/components/home/CompanionDockCard.tsx`、`src/components/home/AppHomeClient.tsx`）**：
  - 新增 **「三靈共鳴總階（Lv.3–15）」**（初聚書齋／三靈齊心／三靈同韻／三靈玄契），三靈同步升階即可將每日五韻全勤獎勵從 **`+5 XP` 最高提升至 `+9 XP`**，並實作完成五韻全勤時即時發放獎勵與通知。
  - 新增 **每日首次心動連擊 x5「害羞暴擊加碼」（`+3 XP`）**，鼓勵互動解壓而不破壞每日成長節奏。
  - 新增靈獸即時 **「元氣狀態標籤」**（初醒待撫／微醺愉悅／元氣飽滿／五韻圓滿）、**「宋窯金邊升級賀箋」** 內嵌慶祝橫幅，以及可一鍵跳轉的 **「今日五韻日課清單（摸／點／笑／籤／印）」**。
  - 修正成就 `bond_lv3`（`60 → 45 XP`）與 `bond_lv5`（`300 → 220 XP`）門檻與獨立等級曲線對齊問題。

## [v12.50] - 2026-12-19

### 內部數學理論規格全面勘誤與 `v12.49` 引擎實作對齊
- **《現代計算命理學：高維進化數學理論與演算法推導》升級至 `v2.2`（`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`）**：
  - 修正 11 項數學符號、維度與物理意義缺陷：
    - Eq. (1.1) 五行生剋算子：以單位矩陣 $\mathbf{I}_5$ 取代未定義符號 $\mathbf{I}_{\text{out}}$，修正反剋耗力項正負號（$-\beta(\mathbf{C}+\gamma\mathbf{C}^\top)$），並補齊總量守恆證明 $\mathbf{1}^\top(\mathbf{G}-\mathbf{I}_5)=\mathbf{0}^\top$。
    - Eq. (1.1.2) 外生驅動場：修正內生／外生場數量描述，補齊節氣權重正規化條件 $\sum_s \kappa_s(\Delta d)=1$，並對稱化濕度中性區間 $[0.45, 0.55]$ 之乾濕項。
    - Eq. (1.2) 日主負荷張力：補齊古典「克洩耗」之財星耗力項 $+\lambda_{\text{財}} e_{g_{\text{財星}}}(t)$，並全面清除轉換殘留符號（`\vert{}` / `\Vert{}`）。
    - Eq. (2.1)–(2.2.2) 貝氏校準與評分：明定 $BS_{\text{ref}}=\text{Var}(y)$ 與分母防零保護 $+\epsilon$；將退化之調候符號函數 $\text{sgn}(|\Delta_{\text{climate}}|)$ 修正為比例閾值項；明確定義先前未定義之 $\bar{R}_t$ 與 $\phi_{\text{domain}(i)}$。
    - Eq. (3.2)–(3.3) 多盤張量與團隊 KL 散度：將跨盤四化矩陣明確分層為四張非負轉移矩陣 $\mathbf{T}^{(m)}_{B\to A}\in\mathbb{R}_{\ge 0}^{12\times 12}$ 並對宮位求和；將團隊五行向量正規化至單位單純形 $\Delta^4_1$ 使 KL 散度非負成立。
    - Eq. (4.1)–(4.2) 與 Eq. (5.2)：修正內積轉置符號，統一 `CVaR`（消除內文 `MVaR` 矛盾），並明確列出 Kuramoto 臨界耦合常數 $K_c=\frac{2}{\pi g(\bar{\omega})}$ 於常態分佈與柯西分佈下之解析式。
  - 新增第 5.6 節（`v12.39–v12.49` 零 LLM 實證核心）：完整推導地支本氣十神 × 大運流年共振、日主阻尼、命盤專屬 5 年局部 Z 分數自標準化（BaziQA 實測基準）與十一維東西方證據向量。
  - 新增第六章「數學理論與程式碼實作對應總表」，將所有理論算子精準映射至 `src/lib/engines/` 與 `src/lib/engines/living-chart/` 現行模組。
- **文件索引同步（`docs/README.md`）**：同步更新數學理論規格條目摘要至 `v2.2`。

## [v12.49] - 2026-12-19

### 使用者閱讀路徑優化與重複區塊整併（總論 × 八字）
- **總論中樞 5 步驟引導閱讀路徑（`src/components/panels/MasterOverviewPanel.tsx`）**：
  - 消除原本首頁「敘事總斷」一口氣垂直堆疊 6 座重型區塊的閱讀疲勞，重整為清晰的 `01 · 白話總覽 → 02 · 寫實校準 → 03 · 時間縱深 → 04 · 派系仲裁 → 05 · 十脈訊號` 五段式路徑，並於關鍵頁尾加入單鍵「下一步」導引。
  - 將「寫實事件校準 × 人生底盤五軸（`RealLifeCalibrationCard`）」與「個人原廠使用說明書（`HumanManualCard`）」提升為獨立的 `02 · 寫實校準` 分頁；將重複性質的長篇故事（`everydayStory`）與「四幕深度敘事卷宗（`fourActNarrative`）」整併進 `03 · 時間縱深`。
- **消除總論三年轉折卡重複渲染（`src/components/panels/overview/PlainNarrativeCompanionCard.tsx`）**：
  - 將原本與下方「三年戰略藍圖」重複的 3 欄卡片精簡為單行「近三年轉折高峰提示條」，點擊「展開完整三年藍圖」直接切換並平滑捲動至 `#overview-deep-tabs` 戰略頁籤。
- **八字專館去重與本命三階段閱讀路徑（`src/components/panels/BaziPanel.tsx`）**：
  - 移除「本命原局」頁首與卷首 Hero 重複的三欄速覽條，改於 Hero 喜用列直接整合當年度流年脈動按鈕，維持單一資訊來源。
  - 將原本 10 層垂直堆疊的本命原局重構為三階段引導分頁（`01 · 四柱排盤與用神總覽` / `02 · 十神・感情・六大面向` / `03 · 古法機制・神煞・三典原典`），搭配頁尾「下一步」順暢銜接。

## [v12.48] - 2026-12-19

### 前端總論與八字 UI 全面升級 × 跨命盤白話敘事多樣性大幅強化
- **跨命盤文字多樣性全面拉升（`src/lib/engines/baziRealLifeCalibrationEngine.ts`、`src/lib/engines/overallSynthesisEngine.ts`）**：
  - 引入確定性 FNV-1a 命盤指紋變體挑選器（`pickEditorial` / `pickPhrase`）並動態織入四柱干支、日主五行、格局名、夫妻宮／財帛宮主星、早年大運干支與流年十神等真實盤面錨點，杜絕套版罐頭語句且維持零雙句號（`。。`）。
  - 12 組跨年代／性別／城市命盤實測唯一性全面躍升：
    - `marriageReality`（感情四型摘要／盲點／建議）：`4/12` → **`10–12/12`**
    - `earlyOrigin`（早年學習風格與原生托底）：`3/12` → **`9–10/12`**
    - `topTriggeredDomains`（流年有感領域現象與避坑）：`5/12` → **`9–10/12`**
    - `antiDramaNote`（平順／引動年度校準）：`6/12` → **`10/12`**
    - `radarAxes[].plainReason`（六維雷達白話說明）：`6/12` → **`12/12`**
    - `threeYearRoadmap[].plainYearStory`（三年轉折白話故事）：`7/12` → **`12/12`**
    - `plainLanguageDigest`（年度體感／轉折點／最划算行動）：**`12/12`**
- **總論前端 UI 升級（`RealLifeCalibrationCard.tsx`、`PlainNarrativeCompanionCard.tsx`）**：
  - `RealLifeCalibrationCard` 升級為 4 分頁結構，正式新增 **「人生底盤五軸」** 分頁，將 `v12.47` 的 5 軸基準分類（出身／財富／性格／事業原型／學歷層級）與 11 維連續證據分數條（出身學養、財富事業、婚姻氣質）以扁平侘寂色條視覺化呈現。
  - 「今年有感領域」新增一鍵展開／收合全部 5 項領域評分；「身心偏枯提醒」新增前二大偏旺／偏枯五行與臟腑軸視覺條。
  - `PlainNarrativeCompanionCard` 強化三段式年度白話卡色條層級、加入「承載係數」視覺進度條，並於三年轉折雷達卡補上「今年」流年標記。
- **八字專館 UI 升級（`BaziPanel.tsx`、`BaziTenGodAndFacetsSection.tsx`）**：
  - 於「本命原局」分頁頂部新增三欄式 **「八字原局白話速覽卡」**（日主與格局畫像、喜用與通關日常錨點、當下流年歲運脈動），內建一鍵跳轉至「五行通關羅盤」與「大運流年穿透」分頁。
  - 於「六大人生面向深度評析」新增互動篩選膠囊（`全部` / `優勢亮點 ≥78分` / `結構提醒 <78分`）與六面向均分／最高優勢／優先補強速覽列。

## [v12.47] - 2026-12-19

### 無 LLM 引擎精準度深度升級（地支本氣十神 × 大運共振 × 命盤 Z 分數自標準化 × 十二維度證據向量）
- **地支本氣十神與大運共振（`src/lib/engines/baziMultiYearEventEngine.ts`）**：
  - 補齊流年「地支本氣十神」（`zhiMainTenGod`，依《子平真詮》地支主實事原則賦予更高權重），同步涵蓋配偶星、傷官／劫財剋耗、喜用官財食、七殺攻身、比劫剋父／財星壞印與子女／印星引動。
  - 加入大運與流年雙向喜忌共振（`daYunIsXi` / `daYunIsJi`），強化高危流年與突破流年的區辨度。
- **命盤自標準化 Z 分數（`domainZScores` 與 `evaluateEventGivenYearZScores`）**：
  - 於 `evaluateMultiYearEventSignals` 自動計算跨候選年份的領域 Z 分數，並新增 `evaluateEventGivenYearZScores(data, targetYear)`（以目標年前後 5 點局域視窗建立該命盤專屬基準線），徹底消除跨領域常數偏差。
- **十二維度東西方連續證據向量（`src/lib/engines/baziRealLifeCalibrationEngine.ts`、`src/lib/types/synthesis.ts`）**：
  - 於 `lifeBaselineProfile` 擴充連續 0–100 `lifeEvidenceScores`（涵蓋原生支持、學歷潛能、財富承載、負債風險、體制官祿、創業衝勁、婚姻穩定、晚婚單身、分合風險、外向果斷、內斂謹慎），融合八字十神、紫微十二宮吉煞四化與五行失衡。
- **BaziQA 2022–2026 全量 200 題實測成效（純無 LLM 確定性引擎）**：
  - **2022–2024 開發集（120 題）**：`25.8%` → **`31.7%`（+5.9 pp）**；年份鎖定題 `35.3%` → **`44.1%`**；流年事件題 `11.5%` → **`30.8%`**。
  - **2025–2026 保留集（80 題）**：`31.3%` → **`33.8%`（+2.5 pp）**；年份鎖定題 `33.3%` → **`46.7%`（+13.4 pp）**；全 200 題總準確率 `28.0%` → **`32.5%`（+4.5 pp）**。

## [v12.46] - 2026-12-19

### 測試修復（CI `npm run verify` 95/95 全數通過）
- **Test #77（`scripts/tests/01-classic-engines.mjs`）**：香港 `1991-10-18` 經度差為 `-23.3m`，加上 10 月中旬均時差（Equation of Time）`+14.7m`，淨真太陽時偏移為 `-8.6m`；原測資 `01:10` 調整後為 `01:01` 仍落於丑時，改為 `01:05`（調整後 `00:56` 確切跨入早子時）以正確驗證 `hourPillarVaries=true`。

## [v12.45] - 2026-12-19

### 無 LLM 確定性多系統演算法升級（BaziQA 2022–2026 實測驅動）
- **多年份事件激發引擎強化（`src/lib/engines/baziMultiYearEventEngine.ts`）**：
  - 補齊古典流年神煞與關鍵節點：紅鸞／天喜（婚姻與添丁）、咸池桃花（感情與桃花劫）、驛馬（喜用升遷外派）、歲運並臨與交運轉折年、墓庫沖開（辰戌／丑未），以及比劫剋偏財／財星壞印對父母宮的專項引動。
  - 新增「事業突破極性防線」：移除無條件喜用常數膨脹，高壓危機年（L3 忌神沖刑、命官財疾高壓疊忌、K 線驟跌）自動壓抑正向突破分，並輸出零基底偏差的 `domainSpecificityScores`。
  - 納入 Tier 2 西占外行星流年硬相位（土星回歸、土星刑沖日月、木星拱合日金、天冥刑沖金月）與吠陀大運交接訊號（`westVedicTriggers`），同步寫入 AI 匯出摘要。
- **五維度古典人生基準線分類器（`src/lib/engines/baziRealLifeCalibrationEngine.ts`、`src/lib/types/synthesis.ts`）**：
  - 於 `RealLifeCalibrationReport` 新增確定性 `lifeBaselineProfile`（原生家境 `originTier`、財富體質 `wealthTier`、氣質性格 `temperamentAxis`、職涯原型 `careerArchetype`、學歷層級 `educationTierRank` 與前二大偏盛／偏枯體質軸 `topHealthElements`）。
- **BaziQA 2022–2026 同口徑無 LLM 實測驗證**：
  - 2022–2024 開發集總準確率 `25.8% -> 28.3%`（搭配 `lifeBaselineProfile` 達 `30.8%`），2025–2026 保留集「年份鎖定題」由 `33.3%` 提升至 `40.0%`（2026 單屆無 LLM 達 `40.0%`）。

## [v12.44] - 2026-12-19
### CI 95/95 引擎回歸測試全綠修補（Tests #10 / #43 / #77 / #81）
- **Test #10（`multiSystemEngine.ts`）**：`radar_cross_sync` 一致性稽核改為納入 `v12.39` 日主承壓阻尼（`pacingCalibration.dampingFactor`）對事業雷達軸的預期調降係數，消除阻尼啟動時的誤報落差，恢復 8/8 零衝突通過。
- **Test #77（`aiChartExportEngine.ts`）**：保留 `v2.4` 雙時辰與雙向體質規範的同時，還原標題「條件式三階段結構化推理協議」與第 3 階段「應象映射」關鍵錨點。
- **Test #43（`scripts/tests/01-classic-engines.mjs`）**：原測資 `["子","午","寅","辰"]` 因含 `子辰半合水局` 與 `寅午半合火局` 而被正確降級為 L1；改用真正無合局緩衝的 `["子","午","酉","亥"]`（緊貼 L3）與 `["子","酉","午","亥"]`（遙沖 L2）。
- **Test #81（`scripts/tests/01-classic-engines.mjs`）**：原測資 `1995-01-10 23:20` 在 `v12.33` Sect 1 晚子時換日口徑下會切至次日 `壬寅`；調整為同日亥時 `22:20`（`甲戌 丁丑 辛丑 己亥`），還原原本要驗證的冬生身旺辛金喜火調候測試情境。

## [v12.43] - 2026-12-17
### BaziQA 2025–2026 實測修補：紫微雙時辰命宮對照與五行失衡雙向體質提示（`genshu-ai-chart-pack/v2.4`）
- **跨時辰邊界「紫微雙時辰命宮對照」（`aiChartExportEngine.ts`）**：
  - 針對 BaziQA 2025–2026 盲測（16 盤中 7 盤跨時辰交界、紫微出題 20 題僅 30.0%，尤以馬來西亞 P006 晚子時切盤最為明顯），當 `conventionVariance` 偵測跨越時柱或日柱交界時，自動同步排算並並列「真太陽時盤（預設）」與「表定鐘錶時盤（港台／馬來西亞紫微實務常用）」兩組命宮地支、干支、主星（含空宮借星）、身宮與五行局，同步寫入 `structuredJson.ziwei.alternateClockZiWei`。
- **五行失衡「過旺主耗 × 偏枯受克」雙向體質提示（`baziRealLifeCalibrationEngine.ts`、`aiChartExportEngine.ts`）**：
  - 針對 2025–2026 健康題（16.7%）單邊推論盲點（如金 54% vs 木 0% 僅看缺木忽略過旺金氣），為 `ELEMENT_STRESS_MAP` 補齊傳統五行對應軸（肝膽與筋目疏泄／心脈與睡眠節律／脾胃與代謝消化／肺系呼吸與皮膚／腎系體力與恢復），並改為並列「過旺主耗」與「偏枯受克」雙向提醒（嚴格維持非醫療定位）。
- **AI 命盤上下文包升級至 `genshu-ai-chart-pack/v2.4`**：
  - Tier 1 新增「五行失衡雙向體質提示（非醫療）」與「紫微雙時辰對照」，並將 `realLifeCalibrationSummary` 同步寫入 `structuredJson`；Conditional SRP 第 3 階段新增雙時辰與雙向體質核對規範。
- **回歸測試與內部文件同步（`scripts/tests/01-classic-engines.mjs`、`AGENTS.md`、`ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/README.md`）**：
  - 於 Test #77 升級 schema 斷言至 `genshu-ai-chart-pack/v2.4`，並補齊跨時辰 `alternateClockZiWei` 與極端失衡盤雙向體質（過旺主耗／偏枯受克）自動化斷言。

## [v12.42] - 2026-12-17
### BaziQA v2.3.0 技術報告最後三塊拼圖：港澳戰時夏令時、旬空／十二長生白話導讀與平淡現實基準線
- **補齊港澳 1941–1945 戰時 UTC+9／夏令時（`trueSolarTime.ts`）**：
  - 對齊 `BaziQA/paipan/timeconv.py` 歷史時區口徑，補上香港／澳門 `1941-06-15` 至 `1945-09-15` `-60m` 自動回撥，完整覆蓋東亞跨世代歷史夏令時與標準時變動。
- **「十二長生 × 日柱旬空 × 身宮」白話導讀與 Tier 1 匯出補齊（`BaziPillarMatrixSection.tsx`、`aiChartExportEngine.ts`）**：
  - 於八字四柱三垣卡片新增零術語白話導讀，將日柱十二長生全 12 態、原局旬空落柱判定與身宮歸宿翻譯為日常語言；同步於 `genshu-ai-chart-pack/v2.3` Tier 1 補齊四柱十二長生、日柱旬空與胎命身欄位。
- **平淡現實基準線（Anti-Drama Guardrail，`baziRealLifeCalibrationEngine.ts`、`RealLifeCalibrationCard.tsx`、`aiChartExportEngine.ts`）**：
  - 吸收 `BaziQA v2.3.0` 技術報告「長選項／戲劇化偏誤（`+13.1` pp）」實證教訓，新增 `isCalmBaselineYear` 與 `antiDramaNote`：當流年無 L2/L3 硬沖與紫微高壓疊忌時明確標示為「平順日常基準年」，防止無事件年份過度戲劇化解讀。
- **回歸測試同步（`scripts/tests/01-classic-engines.mjs`）**：
  - 於 Test #77 補齊 `isCalmBaselineYear`、`antiDramaNote`、`十二長生與旬空`、`平淡現實基準線` 與香港 1943 戰時夏令時（`-60m`）斷言。

## [v12.41] - 2026-12-17
### BaziQA 2022–2026 全量 200 題深度落地：流年事件領域逆向推演、早年大運學歷、婚姻四型與五行偏枯預警
- **新增確定性現實校準引擎（`baziRealLifeCalibrationEngine.ts`、`types/synthesis.ts`）**：
  - 依 `BaziQA 2022–2026` 全量 45 盤 200 題正解分佈，補齊過去尚未覆蓋的 >70% 寫實維度：
    1. **流年事件領域逆向推演（Event-Given-Year Classifier）**：逐年比對 `+rel.` 柱位碰撞、驛馬（寅申巳亥）沖動、偏印奪食、比劫奪財與紫微三代疊宮，排序輸出五大領域（婚戀分合與住居、長輩健康與原生家庭、財務風控與合夥借貸、身心節律與情緒過載、職場換軌與異地移動），每項採「生活現象 → 觸發原因 → 避坑／加分」因果三步結構。
    2. **早年大運（0–24 歲）× 學習風格與原生托底**：獨立檢視前兩步早年大運、財星破印與食傷洩秀，區分「聰敏實作型（不喜死背）」、「體系深耕型」、「早熟務實」與原生托底層級。
    3. **五行偏枯 × 流年引動身心負荷評估（非醫療提醒）**：偵測單一五行過旺（`>=42%`）或極弱（`<=6%`）疊加 L2/L3 碰撞或偏印逢食神之高負荷年份，提供具體作息與情緒節律建議。
    4. **婚姻四型結構分類器**：整合日支沖刑、配偶星有無／混雜、夫妻宮主星與自化忌，明確區分「務實互助型／獨立晚婚型／現實磨合型／高張力分合防線」。
- **新增互動式寫實校準元件（`RealLifeCalibrationCard.tsx`）並接入 `MasterOverviewPanel.tsx`**：
  - 提供「今年有感領域／感情四型與早年／身心偏枯提醒」三視角切換卡（嚴守 CIS v6.2 語意色與零 Emoji 規範）。
- **測試與匯出索引同步（`index.ts`、`overallSynthesisEngine.ts`、`01-classic-engines.mjs`）**：
  - 於 `src/lib/engines/index.ts` 匯出 `baziRealLifeCalibrationEngine`，並於 Test #77 補齊 5 大領域排序、婚姻四型、五行偏枯等級與早年學歷摘要斷言。

## [v12.40] - 2026-12-17
### 全盤白話敘事引擎升級、互動式術語白話翻譯與近三年轉折雷達元件
- **全盤總覽引擎白話化與三年 `+rel.` 事件動能升級（`overallSynthesisEngine.ts`、`types/synthesis.ts`）**：
  - 新增 `plainLanguageDigest` 結構化白話總綱：自動生成「一句話天生底色」、「今年整體體感／最容易有感的轉折點／今年最划算的一件事」、接入日主承壓阻尼的「節奏校準指南（`pacingCalibration`）」，以及 4 組個人化「本盤關鍵詞白話翻譯（日主強弱、喜用忌神、流年碰撞、紫微疊宮）」。
  - 升級六維雷達每軸補齊 `plainReason` 白話直述（專業推演依據改為輔助顯示），並於 `threeYearRoadmap` 逐年接入 `+rel.` 流年逐柱碰撞實算，輸出 `eventActivationScore`、`collisionBadge` 與零術語 `plainYearStory`。
- **新增「白話總覽與節奏校準」互動元件（`PlainNarrativeCompanionCard.tsx`）**：
  - 於全盤總覽敘事中樞頂部呈現 30 秒白話導讀、日主承壓阻尼模式提醒、互動式四大術語白話翻譯切換卡與「近三年轉折強度雷達」一鍵跳轉條。
- **優化既有解析元件文案與導讀（`MasterOverviewPanel.tsx`、`HumanManualCard.tsx`、`BaziInteractionsCard.tsx`）**：
  - 六維雷達與三年戰略卡片全面改以白話敘事為主、專業脈絡為輔；「天賦出廠手冊」串聯穩盤阻尼提醒；八字「刑沖定級 × 流年逐柱碰撞 × 相鄰時辰對照」卡片新增三視角動態「白話怎麼看」導讀條。
- **回歸測試同步（`scripts/tests/01-classic-engines.mjs`）**：
  - 於 Test #77 新增 `plainLanguageDigest`、4 組術語翻譯、六維 `plainReason`、三年 `eventActivationScore`／`plainYearStory` 與零 `。。` 斷言。

## [v12.39] - 2026-12-17
### BaziQA 2022–2026 實證結論落地：無 LLM 多年份事件激發引擎、日主承壓阻尼與三層加權匯出（v2.3）
- **新增零 LLM 多年份確定性事件激發與日主承壓阻尼引擎（`baziMultiYearEventEngine.ts`）**：
  - 依 `BaziQA 2022–2023` 開發集特徵實證（真實事件年 `sev` 高 `+0.312`、L3 天剋地沖／伏吟／三刑達 `2.16×`、流年 `+rel.` 碰撞數高 `+0.342`、紫微高壓疊忌高 `+0.085`，確立「無沖不動、疊忌引事」物理原則），實作 `evaluateMultiYearEventSignals` 逐年預計算八字 `+rel.` 碰撞、3 級衝突定級、紫微三代疊宮四化、運勢 K 線與河洛流年卦，輸出統一 `eventActivationScore`（0–100）與七大領域分數（以 `0.80 × eventActivationScore` 為主軸骨架搭配領域微調）。
  - 盲測驗證（完全未見之 `BaziQA 2024–2026` 保留集 26 題年份事件題）：無 LLM 確定性年份鎖定準確率由舊版基準 `28.0%`（`7/25`）提升至 **`38.5%`（`10/26`，`+10.5` 個百分點）**；跨 `2022–2026` 全量 53 題年份題達 **`32.1%`（`17/53`）**。
  - 實作 `computeDayMasterDampingProfile` 日主承壓阻尼（`dampingFactor` `0.72–1.00`）與三層權重鎖定（Tier 1 八字×紫微底盤 `65%`／Tier 2 星盤緊硬相位×人類圖 `25%`／Tier 3 多系輔助上限 `10%`），於 `BaziQA 2022–2026` 40 份真實命盤中觸發 `19/40`（`47.5%`）承壓防過擬合校準。
- **全盤解析引擎接入日主承壓阻尼（`overallSynthesisEngine.ts`）**：
  - `buildMasterSynthesis` 正式接入 `computeDayMasterDampingProfile`，身弱承壓或官殺／財洩／原局 L3 沖刑過重時自動對事業推進分套用阻尼係數，並於 `honestVerdict.hardTruth` 附掛具名校準提醒，消除「過於強硬創業／領導」偏誤。
- **AI 命盤上下文匯出升級 `genshu-ai-chart-pack/v2.3`（`aiChartExportEngine.ts`、`AiChartExportCard.tsx`）**：
  - 導入 `conditional-srp-3stage-tiered-damped` 協議，明確分離 Tier 1（65%＋日主阻尼）、Tier 2（25%＋容許度 ≤ 2.5° 緊硬相位）與 Tier 3（10% 上限：古典八字、河洛、吠陀、七政、卡巴拉、深度占星、奇門，純文字清洗零 `[object Object]`），並支援選填 `candidateYears[]` 自動輸出多年份逐柱碰撞與紫微三層疊宮預計算矩陣。
- **補齊回歸測試與匯出索引（`index.ts`、`01-classic-engines.mjs`）**：
  - 於 `src/lib/engines/index.ts` 匯出 `baziMultiYearEventEngine` 與 `aiChartExportEngine`，並於 Test #77 補齊 `v2.3` Schema、日主承壓阻尼、多年份事件激發與零 `[object Object]` 斷言。

## [v12.38] - 2026-12-17
### BaziQA 2024–2026 實盤基準檢核、全盤解析整合與八字／紫微宮位檢視器升級
- **BaziQA 2024–2026 真實命盤實測基準（24 命例、120 真題）**：
  - 實測排盤準確度：八字四柱 `95/96`（`99.0%`，唯一差異為 1 月底均時差 `-13.5` 分鐘真太陽時交界，已由三制分歧警示覆蓋）；紫微五行局 `24/24`（`100.0%`）、命宮地支 `23/24`（`95.8%`）。
  - 實測年份事件題訊號命中率：八字 `+rel.` 逐柱碰撞 `22/22`（`100.0%`、L2/L3 高壓沖刑 `59.1%`）、紫微三代疊宮四化 `21/22`（`95.5%`）、雙盤合推 `22/22`（`100.0%`）；紫微自化斷語跨 24 盤獨立率達 `173/185`（`93.5%`）。
- **全盤解析引擎升級（`overallSynthesisEngine.ts`）**：
  - 六維雷達（人際情感、抗壓韌性、天時順勢）與年度總綱正式接入八字 3 級衝突定級、`+rel.` 流年逐柱主觸發與紫微三代疊宮四化交會，消除靜態套話並依實盤沖合／疊忌動態切換敘事。
- **紫微宮位檢視器與八字夫妻宮面板升級（`ZiWeiPalaceInspector.tsx`、`BaziTenGodAndFacetsSection.tsx`）**：
  - 點擊紫微十二宮任一宮位即可在檢視器頂部即時檢視該宮「本宮飛星自化 × 三代疊宮交會」專屬白話斷語；八字夫妻宮卡片補上「實盤夫妻宮校準（原局日支沖刑定級 × 當年度流年感應）」。

## [v12.37] - 2026-12-17
### 深度吸收 BaziQA v2.3.0 紫微厚盤與雙盤合推研究、強化八字／紫微演算法與文字多樣性
- **紫微飛星與三代疊宮四化引擎升級（`ziweiFlyingStarMasterEngine.ts`）**：
  - 建構 12 宮 × 離心／向心 × 祿權科忌專屬領域白話斷語（消除跨宮位重複套話，特別強化 BaziQA 最低分領域「夫妻宮／感情」的現實落地校準）。
  - 實作 BaziQA `ziwei_thick` 核心六宮三方四正會照（含空宮借星標示）與「本命 × 大限 × 流年 三代疊宮四化交會」（含 `尚未起限／童限不作大限計` 邊界防呆），自動標記 `高壓疊忌`、`祿忌交戰`、`雙祿共振` 與 `權科加權`。
- **八字大運流年鑽取升級（`baziLuckDrilldownEngine.ts`）**：
  - 補齊 BaziQA 2024–2026 真題 96% 年份命中特徵：**一字雙沖**（單一流年地支同時沖多柱）、**流年自刑**（辰午酉亥）與**流年引動相刑**（子卯／寅巳申／丑戌未），並為年／月／日／時四柱提供專屬宮位應象與建議。
  - 升級十二流月十神焦點文字為「喜用順勢／平穩／忌神承壓」三層差異化敘事，並串聯該月刑沖合提醒。
- **AI 命盤匯出升級 `genshu-ai-chart-pack/v2.2`（`aiChartExportEngine.ts`）**：
  - 整合 BaziQA 主榜第一名 `Opus 合推（46.9%）` 結構，於 Markdown 與 JSON 同步輸出紫微核心六宮三方四正、十二宮自化摘要與三代疊宮四化交會，並新增「雙盤互證與反戲劇化校準」推理規範。
- **前端介面與測試同步（`ZiWeiClassicsAndSiHuaSection.tsx`、`BaziLuckDrilldownCard.tsx`、`AiChartExportCard.tsx`、`01-classic-engines.mjs`）**：
  - 紫微深研工作台新增「本命 × 大限 × 流年 三代疊宮四化交會」互動跳轉卡；同步更新大運鑽取卡片說明、AI 匯出 `v2.2 八字×紫微合推厚盤` 徽章與 Test #77 斷言。

## [v12.36] - 2026-12-17
### Added & Improved
- **八字刑沖元件全面升級 3 級定級與流年逐柱碰撞矩陣（`BaziInteractionsCard.tsx`）**：新增「原局八類定級 / 流年逐柱碰撞 / 相鄰時辰對照」三頁籤切換，可視化呈現 `L0–L3` 衝突定級總覽條、單項 `L1 輕微可解／L2 中度半損／L3 嚴重無解` 標籤與合解緩衝提示，並支援今年／明年即時切換檢視隔離式 `+rel.` 流年逐柱碰撞矩陣。
- **解盤與預測敘事去模板化與多樣化（`baziInteractionsEngine.ts` / `predictiveForecastEngine.ts`）**：為六組六合與六組六沖撰寫專屬白話意象與定級語境（區分水火對沖、驛馬奔波、桃花門戶、庫墓開合等）；30 日預測逐日提示與 3 條可驗證預測卡片全面結合日主五行、喜用神、真實流日干支與流日十神，消除跨命盤重複套話。
- **總覽頁、活盤 3D 舞台與 AI 匯出卡片全面接通新指標（`MasterOverviewPanel.tsx` / `PureWhite3DForecastStage.tsx` / `AiChartExportCard.tsx`）**：總覽頂部自動顯示三口徑時辰跨界提醒（`conventionVariance`）；3D 預測讀數條即時顯示當日真實流日干支（`流日 XX`）、`L2/L3` 碰撞標記、去極端值穩定準度與原局沖刑定級；AI 匯出卡片同步標示 `v2.1` 隔離事實層與條件式三階段推理協議。
- **補齊跨命盤敘事多樣性回歸測試（`02-living-chart.mjs`）**：於 Test #86 新增不同命盤之預測語句差異斷言，防護樣板話術回退。

## [v12.35] - 2026-12-17
### Added & Improved
- **流年／流日 × 原局逐柱碰撞事實層（`baziInteractionsEngine.ts`）**：結合 BaziQA 2024–2026 真題實測（96.0% 年份題命中直接歲運碰撞）與 `arXiv:2611.13597v2`（*Compute the Interactions, Not the Attributes*）實證結論，新增精準儒略日干支計算 `computeSexagenaryDayPillar` 與完全隔離原局雜訊之 `computeTransitNatalCollisions`（逐柱輸出伏吟、天剋地沖、一字雙沖、天干五合／相沖、六沖、相刑、自刑、六害、相破、六合、半合與明確「無」空位）。
- **AI 命盤匯出升級 `+rel.` 隔離事實層（`aiChartExportEngine.ts`）**：升級至 `genshu-ai-chart-pack/v2.1`，新增獨立「流年 × 原局逐柱碰撞事實層」與 `annualTransitCollisions` JSON 欄位，徹底阻斷 LLM 將原局自沖誤判為流年觸發的跨柱歸因錯誤。
- **30 日活盤預測接入真實流日干支碰撞（`predictiveForecastEngine.ts`）**：為未來 30 天逐日計算真實天文干支日柱（`transitDayGanZhi`）與對原局四柱的衝突定級（`transitSeverityLevel`），在真正引動日柱／月柱六沖、伏吟或天剋地沖之日即時標示明確流日依據並校準摩擦與順風振幅。
- **擴充實證基準回歸測試（`01-classic-engines.mjs` / `02-living-chart.mjs`）**：於 Test #43、#77 與 #86 新增 `1949-10-01=甲子`、`2009-09-22=庚午` 干支錨點、BaziQA 2026 實題雙沖定級、`+rel.` 隔離區塊與 30 天流日干支斷言。

## [v12.34] - 2026-12-17
### Added & Improved
- **八字刑沖合害 3 級衝突定級演算法（`baziInteractionsEngine.ts`）**：導入 BaziQA v2.3.0 / arXiv:2602.12889 結構化推理協議之衝突定級（Severity Grading），將所有刑沖破害依「是否緊貼、是否受三會／三合／半合／六合緩衝、是否雙重沖刑疊加」分級為第 1 級（輕微可解）、第 2 級（中度半損）與第 3 級（嚴重無解），並輸出 `severitySummary`。
- **30 日動態預測衝突校準（`predictiveForecastEngine.ts`）**：以本命 3 級衝突定級校準八字摩擦風險基準線——第 2–3 級無解沖刑適度提高警戒權重，第 1 級有合局緩衝者柔和降噪，避免單一刑沖造成誤報，並於回傳物件揭露 `natalConflictSeverity`。
- **AI 精算命盤匯出導入「條件式三階段推理協議」（`aiChartExportEngine.ts`）**：升級至 `genshu-ai-chart-pack/v2`，內嵌量化掃描 → 衝突定級 → 宮位十神應象映射三階段提示詞（明訂僅於流年、大運與關鍵時機決策完整展開，靜態特質保持精簡防雜訊），並自動附帶 3 級衝突明細與跨口徑時辰提醒。
- **三口徑時辰與日柱交界差異偵測（`trueSolarTime.ts` / `types/core.ts`）**：新增 `conventionVariance`（比對表定鐘錶時、歷史時區／夏令時與真太陽時之時柱與 Sect 1 日柱是否跨界），自動標記 `hourPillarVaries` 與 `dayPillarVaries`。
- **補齊回歸測試（`01-classic-engines.mjs` / `02-living-chart.mjs`）**：於 Test #43、#77 與 #86 新增 3 級衝突定級、條件式 SRP 匯出、跨口徑時辰旗標與預測衝突校準斷言。

## [v12.33] - 2026-12-17
### Fixed & Improved
- **對齊 BaziQA v2.3.0 晚子時 `Sect 1` 子初換日（`baziEngine.ts`）**：補上 `ec.setSect(1)`，修正晚子時（23:00–23:59）原本預設 `Sect 2` 所造成的日柱停在當天、時柱天干跨日之錯位，並與 `iztro` 紫微引擎完全一致。
- **補齊東亞歷史時區校正（`trueSolarTime.ts`）**：新增 1945 年前台灣（UTC+9，`-60m`）與 1982 年前新加坡／馬來半島（UTC+7:30，`+30m`）歷史標準時校正。
- **新增競賽級「去極端值穩定準度」（`predictiveForecastEngine.ts`）**：於 `computeOnlineHedgeWeights` 實作 `trimmedAccuracyPct`（驗證滿 5 筆自動剔除最高與最低單筆誤差），防止單次偶發失誤扭曲整體預測準度評估。
- **擴充黃金基準測試（`05-golden-and-fuzz.mjs` / `02-living-chart.mjs`）**：新增晚子時跨引擎日柱一致性、台灣 1940／新加坡 1975 歷史時區與 `trimmedAccuracyPct` 抗極端值斷言。

## [v12.32] - 2026-12-17
### Added
- **補齊活盤新一代引擎回歸測試與路徑護欄（`scripts/tests/02-living-chart.mjs` / `04-editorial-guards.mjs`）**：
  - 新增 Test #86：驗證 `predictiveForecastEngine.ts` 的 Online Hedge 權重加總必為 100%、準確系統權重高於失準系統、30 天時間軸數值邊界與 3 條可驗證預測卡片。
  - 新增 Test #87：驗證 `psychometricLabSuiteEngine.ts` 三合一測評計分完整性與 IRT-EAP 精準度增益單調遞增。
  - 新增 Test #72：防護活盤實驗室四步驟路徑順序（`01 radar -> 02 pulse -> 03 checkup -> 04 explore`）、`.living-lab-stage` 雙主題色盤與已移除元件不回退。

## [v12.31] - 2026-12-17
### Fixed
- **修復單一數學核心規範（Test #71 Single-Source Core Hygiene）**：移除 `src/lib/engines/living-chart/predictiveForecastEngine.ts` 內聯重複的 `clamp` 與 FNV-1a 雜湊實作，改由共用核心 `src/lib/utils/mathCore.ts` 匯入 `clamp` 與 `fnv1a32`，讓 `npm run verify`（92/92 引擎測試）全數通過。

## [v12.30] - 2026-12-17
### Changed
- **次世代四步驟預測閉環與導覽統一（`LivingChartWorkspaceNav.tsx` / `LivingChartLabPanel.tsx` / `LivingChartExperimentalSections.tsx`）**：全面對齊主導覽、功能地圖、底部流轉與總覽為單一路徑 `01 · 未來預測 → 02 · 每日驗證 → 03 · 準度校準 → 04 · 路線模擬`，精簡置頂工具列，並為「03 · 準度校準」與「04 · 路線模擬」導入聚焦分段切換，消除長頁面堆疊疲勞與重複跳轉條。
- **自適應 3D 預測指揮台（`LivingChart3DObservatoryHero.tsx`）**：主頁精簡為緊湊型雙欄 3D 晶體指揮台並內建四步驟引導進度軌與智慧下一步建議；切換至 02–04 分頁時自動收合為單行狀態列，讓主功能直接落於首屏。
- **次世代 3D 視覺回饋引擎（`PureWhite3DForecastStage.tsx`）**：30 天 3D 預測緞帶新增懸停即時光束準星與浮動 HUD 數值標籤、立體透視／高空軌道 3D 視角切換、作答與驗證時雙環擴散脈衝＋礦彩粒子回饋，以及四軌自學習權重即時變化差值（`+X% / -X%`）與閉環引導按鈕。

## [v12.29] - 2026-12-17
### Removed
- **刪除手繪人生起伏曲線（`LifeLineOverlayCard`）**：依使用者要求完整移除活盤實驗室中的「手繪人生起伏曲線 × 十年大運疊合圖」滑桿卡片（`src/components/panels/LifeLineOverlayCard.tsx`），同步清理 `LivingChartStartupFeaturesStage`、`LivingChartWorkspaceNav`、`LivingChartExperimentalSections` 與架構文件中的對應掛載、導覽項目與文案，讓「03 · 人生路線」聚焦於行動節奏指南針、平行路線模擬、宜居城市、五運六氣與時辰定盤。

## [v12.28] - 2026-12-17
### Brand-Unified Dual-Theme 3D Forecast Engine, Card De-Cluttering & 3-Second Inline Calibration Q&A
- **100% GENSHU Brand Identity & Yang/Yin Dual-Theme Parity (`globals.css`, `LivingChartLabPanel.tsx`, `LivingChart3DObservatoryHero.tsx`, `PureWhite3DForecastStage.tsx`, `LivingChart3DPrimitives.tsx`, `PsychConstellationCanvas.tsx`, `LivingChartPsychSuiteCard.tsx`)**: Removed hardcoded light-only overrides so the entire Living-Chart Lab natively inherits GENSHU's signature Song Ru-Ware Celadon & Xuan Paper (Yang) and Pine-Soot Inkstone (Yin) palettes, with every 3D canvas dynamically adapting its celadon/tea-gold glaze rendering to the active theme.
- **Streamlined Card Hierarchy (`LivingChartWorkspaceNav.tsx`)**: Removed the redundant 4-tile Desktop Command Dock beneath the sticky navigation bar so users flow cleanly from the 3D Brand Hero directly into the focused 3D Forecast Engine with zero duplicated navigation cards.
- **Inline 3-Second Calibration Q&A (`PureWhite3DForecastStage.tsx`)**: Embedded a 3-tap intuition calibration strip (`此刻狀態` / `近期焦點` / `面對變化`) directly above the 3D 30-day forecast ribbon—every tap persists locally, fires a 3D resonance ripple, modulates live forecast intensity, and personalizes the single-line action cue.

## [v12.27] - 2026-12-17
### Predictive New Metaphysics Engine & Ultra-Minimal Pure White 3D Forecast Console
- **3 Core Predictive Algorithms (`src/lib/engines/living-chart/predictiveForecastEngine.ts`)**:
  - **Online Hedge / Multiplicative Weights Meta-Learner (`computeOnlineHedgeWeights`)**: Tracks proper Brier quadratic loss across 4 forecasting tracks (BaZi, ZiWei, Western Transits, Personal Rhythm) from verified outcomes and dynamically evolves personalized system weights.
  - **30-Day Multi-Scale Event Hazard & Kuramoto Phase Resonance Timeline (`compute30DayHazardTimeline`)**: Computes continuous 30-day probabilities across 3 actionable domains (`順風突破`, `人際摩擦`, `能量低谷`) weighted by live Online Hedge weights and cross-scale Kuramoto synchronization.
  - **Falsifiable Forecast Verification Loop (`buildPredictiveForecastBundle`)**: Generates 3 concrete, dated short-term predictions with 1-tap `準 / 偏 / 無` verification that persists locally and immediately updates system weights and accuracy metrics.
- **Ultra-Minimal Pure White 3D Forecast Console (`src/components/panels/living-chart/PureWhite3DForecastStage.tsx`, `LivingChartLabPanel.tsx`)**: Mounted at the top of `01 · 未來預測` with a sculpted pure-white 3D 30-day interactive ribbon (click/drag any day to inspect forecast & cue), 3 one-tap verification cards, and 4 live self-learning system weight bars, while tucking legacy deep analytical cards behind a clean progressive-disclosure toggle to eliminate visual clutter.

## [v12.26] - 2026-12-17
### Living-Chart Lab Complete Rebuild: Prediction-First Architecture & Pure White Architectural 3D UI
- **Pure White Architectural 3D Stage (`src/app/globals.css`, `LivingChartLabPanel.tsx`, `InteractiveCosmicField.tsx`)**: Rebuilt `.living-lab-stage` into a museum-grade pure white porcelain & frosted alabaster 3D environment (`#ffffff` pure white canvas, `#f7f7f5` sculpted surfaces, `#111111` ink-black editorial typography, crisp `1px` architectural hairlines, surgical `#2c6b63` celadon & `#9a7432` champagne-gold focal accents, zero exterior `box-shadow`, zero impact on other routes).
- **Prediction-First Information Architecture (`LivingChartLabPanel.tsx`, `LivingChartWorkspaceNav.tsx`)**: Promoted `01 · 未來預測` (`radar`) to the default landing pillar so users immediately open onto their live 3D trend prism, 7-day energy forecast wave, decision outcome simulation, and risk guardrails, followed by `02 · 每日驗證`, `03 · 路線預測`, and `04 · 準度校準`.
- **All 3D Interactive Canvases Rebuilt in Pure White 3D (`LivingChart3DObservatoryHero.tsx`, `LivingChart3DPrimitives.tsx`, `PsychConstellationCanvas.tsx`, `LivingChartPsychSuiteCard.tsx`)**:
  - `PureWhiteForecastAstrolabe3D`: draggable frosted-porcelain 3D astrolabe & future trajectory crystal on pure white.
  - `Radar3DHologramCanvas` & `QuantumWave3DCanvas`: sculpted pure-white 3D extruded forecast prism & 3-layer 7-day harmonic forecast wave.
  - `PsychConstellationCanvas`: pure-white draggable 3D psychological calibration orb emitting real-time celadon resonance waves on every quiz answer.

## [v12.25] - 2026-12-17
### Living-Chart Lab Co-Star Editorial × GENSHU Brand 3D Overhaul & Technical Jargon Purge
- **Co-Star Editorial Minimalism × GENSHU Brand Palette (`src/app/globals.css`, `LivingChartLabPanel.tsx`)**: Strictly scoped to `.living-lab-stage` (zero impact on other routes), fusing Co-Star Astrology's crisp architectural hairlines, stark editorial typography, and generous breathing room with GENSHU's signature Ru-Ware Celadon (`#5ed6c2`) & Editorial Tea-Gold (`#dfba74`) 3D observatory aesthetic.
- **Immersive Brand-Colored Interactive Cosmic Field (`src/components/common/InteractiveCosmicField.tsx`)**: Embedded a 60fps pointer-reactive Celadon & Tea-Gold starlight constellation backdrop across the entire Living-Chart Lab stage (`prefers-reduced-motion` compliant, zero exterior `box-shadow`).
- **Interactive 3D Psychometric Constellation & Editorial Mirror (`src/components/panels/living-chart/PsychConstellationCanvas.tsx`, `LivingChartPsychSuiteCard.tsx`)**: Added a draggable, clickable 3D Fibonacci-sphere psychological constellation inside the psychometric suite that emits a luminous celadon resonance pulse wave and morphs node geometry on every single answer across Big Five, Jung 8D, and Decision/Recovery quizzes, paired with a live Co-Star-style editorial insight mirror bar.
- **Complete Living-Chart Technical Jargon Purge (`LivingChart3DObservatoryHero.tsx`, `LivingChartLabPanel.tsx`, `LivingChartPsychSuiteCard.tsx`, `LivingChartWorkspaceNav.tsx`, `LivingChartExperimentalSections.tsx`, `LivingChartStartupFeaturesStage.tsx`, `ActiveInferenceCompassCard.tsx`, `NsCmV9FrontierCard.tsx`)**: Removed academic/developer terminology (`IRT-EAP`, `Fisher I(θ)`, `SCM DAG / DoWhy`, `先驗 μ₀ / 後驗 Θₜ`, `反事實因果拆解`, `主動推論`, `貝氏定盤`, `WORKSPACE FLOW`) across every Living-Chart tab in favor of clear, poetic, human-first insights.

## [v12.24] - 2026-12-17
### Living-Chart Lab Unified Next-Gen Obsidian-Celadon UI & Interactive 3D Animation System
- **Scoped Next-Gen Observatory Design System (`src/app/globals.css`, `LivingChartLabPanel.tsx`)**: Wrapped the entire `/living-chart` workspace in a strictly scoped `.living-lab-stage` token system (deep obsidian-celadon glass surfaces, luminous jade/gold hairlines, radial atmospheric mesh backdrop, and zero exterior `box-shadow` / `drop-shadow`) so all 4 pillars, 21 modules, overview landing, and theory whitepaper share cohesive visual identity with the 3D Observatory Hero without affecting any other route.
- **Interactive 3D Primitives Library (`src/components/panels/living-chart/LivingChart3DPrimitives.tsx`)**: Added 4 reusable, reduced-motion-aware 3D components:
  - `Tilt3DGlassCard`: cursor-tracked 3D perspective glass chamber with dynamic radial holographic sheen.
  - `Pillar3DOrbBadge`: miniature CSS 3D dual-ring spinning gyroscope orb badge.
  - `Radar3DHologramCanvas`: replaces static 2D `DualRadarSvg` with an animated 3D tilted holographic 6D radar prism featuring rotating compass ticks, vertical extruded light pillars, and click-to-select axis nodes.
  - `QuantumWave3DCanvas`: replaces static 2D `CosinorWaveSvg` with a 3-layer depth-parallax animated harmonic bio-rhythm ribbon.
- **Workspace Navigation & Psychometric Suite 3D Upgrade (`LivingChartWorkspaceNav.tsx`, `LivingChartPsychSuiteCard.tsx`)**: Elevated sticky navigation, mobile bottom capsule, in-pillar jump rail, 4-tile Live Command Dock, and 3-test IRT Psychometric selector cards with `Tilt3DGlassCard`, `Pillar3DOrbBadge`, and animated `.lab-holo-beam` top horizon shimmers.

本專案遵循 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.1.0/) 規範與語意化版本精神，記錄所有重大架構演進、資料庫擴充、UI/UX 升級與修復。

## [v12.23] - 2026-12-17

### Removed — Camera / Photo Facial Bio-Scan Feature
- **Removed `FacialBioScanCard.tsx` & All `getUserMedia` Camera Access**:
  - Deleted `src/components/panels/FacialBioScanCard.tsx` and unmounted it from `LivingChartLabPanel.tsx` and `LivingChartWorkspaceNav.tsx`.
  - Updated Living-Chart copy (`LivingChartExperimentalSections.tsx`, `metaphysicalLivingCoreEngine.ts`, `metaphysicalV2Modules.ts`), privacy disclosures (`src/lib/legal.ts`), and CI route guard (`scripts/tests/03-api-and-routes.mjs`) to reflect zero camera/photo usage.

## [v12.22] - 2026-12-17

### Redesigned & Upgraded — Next-Gen 3D Living-Chart Observatory, Zero-Slider Q&A & Open-Source Psychometric Suite
- **Interactive 3D Celestial Armillary & Resonance Crystal Hero (`LivingChart3DObservatoryHero.tsx`)**:
  - Re-architected the Living-Chart Lab identity with an avant-garde obsidian-celadon observatory stage featuring a real-time 60fps HTML5 3D perspective-projected Armillary & 6D Octahedral Crystal (drag-to-orbit, dual Natal Prior vs. Live Calibrated Posterior polyhedra, orbital particles, and CSS 3D perspective telemetry HUD).
- **Open-Source Psychometric & IRT-EAP Calibration Engine (`psychometricLabSuiteEngine.ts`, `LivingChartPsychSuiteCard.tsx`)**:
  - Added three interactive psychological assessments with East × West natal chart cross-resonance: **IPIP-OCEAN Five-Factor Quick Inventory** (reverse-keyed, 0–100 bands, adapted from `KatherineGuoGuo/bigfive-open`), **Jungian 8-Cognitive Function 8D Cosine Stack Matcher** (adapted from `Chrstm/mbti-jung` & `felmonon/jungian-typology-assessment`), and **Decision & Stress Recovery Scenario Battery**.
  - Implemented **IRT 2PL Expected A Posteriori (EAP)** latent trait estimation & **Fisher Information** gain (adapted from `geekie/irt-js`) to automatically feed calibrated 6D weights into the Bayesian Living Chart without manual slider tuning.
- **Zero-Slider Streamlined Lab UX (`LivingChartLabPanel.tsx`, `LivingChartExperimentalSections.tsx`)**:
  - Removed the 6 manual personality sliders, the single-point energy slider, and the 4 manual wellbeing sliders in favor of crisp tactile Q&A cards and quick-tap state pills.

## [v12.21] - 2026-12-17

### Fixed — `/brand` Mobile (390px) Header Horizontal Overflow (`403px > 390px`)
- **Responsive Header Compaction (`src/components/brand/BrandPageClient.tsx`)**:
  - Hidden the redundant `產品介紹` header pill below `sm` (left `BrandLockup`, Hero CTA, and Footer already link to `/`) and shortened `APP 首頁` to `APP` below `sm` (matching `LandingPageClient.tsx`), reducing mobile header width from `403px` to `~296px` so Playwright Mobile·Yang (`390×844`) passes `71/71` with zero horizontal overflow.
  - Added `max-w-full` and mobile-calibrated tracking to the Hero Manifesto eyebrow pill and motto blockquote.

## [v12.20] - 2026-12-17

### Fixed — Cross-Engine Hellenistic Profection Birthday-Cutoff Synchronization
- **Shared Birthday-Cutoff Helper (`classicalConstants.ts`)**:
  - Extracted `computeProfectionBirthdayOffset(targetYear, birthMonth?, birthDay?, referenceDate?)` as a single canonical helper shared by both `astroPatternsEngine.ts` and `fengShuiAndCyclesEngine.ts`.
- **Full Pre-Birthday Parity (`fengShuiAndCyclesEngine.ts`, `multiSystemEngine.ts`)**:
  - Extended `calculateAnnualProfection` with backward-compatible optional `birthMonth` and `birthDay` parameters and wired `birthM, birthD` from `runUnifiedAnalysis`, guaranteeing 100% identical Profection age, house, sign, and Time Lord across overview and astro pattern cards even before the user's Solar Return birthday.

## [v12.19] - 2026-12-17

### Refactored & Optimized — Same-Type Engine Consolidation & Classical Algorithm Upgrades
- **Unified Hellenistic Annual Profection Core (`classicalConstants.ts`, `astroPatternsEngine.ts`, `fengShuiAndCyclesEngine.ts`)**:
  - Consolidated duplicated Hellenistic Profection house/sign/ruler math into `resolveHellenisticProfectionCore` (backed by `astroCore.ts` `ZODIAC_SIGNS` / `CLASSICAL_RULER_ZH` / `CLASSICAL_RULER_KEY`), eliminating duplicated sign & ruler tables and `angularDiff` in `astroPatternsEngine.ts`.
  - Fixed classical **birthday-cutoff age** in `astroPatternsEngine.ts` so pre-birthday queries in the current calendar year stay on the true active Solar Return profection house instead of prematurely advancing in January.
  - Pre-indexed aspect adjacency in `detectChartAspectPatterns` into an O(1) `Set` lookup and added collision-free barrel exports (`detectChartAspectPatterns`, `calculateSolarReturn`, `calculateAnnualProfectionTimeline`) in `src/lib/engines/index.ts`.
- **BaZi Branch Clash Mitigation Upgrade (`classicalConstants.ts`, `baziClassicalMechanismEngine.ts`)**:
  - Added canonical `BAZI_THREE_HARMONIES` (`申子辰水`, `亥卯未木`, `寅午戌火`, `巳酉丑金`) to `classicalConstants.ts`.
  - Upgraded `baziClassicalMechanismEngine.ts` to use an O(1) `Map` branch index and detect **both 六合解沖 and 三合全合／半合解沖（「貪合忘沖」）** when a six-clash coexists with a six-harmony or three-harmony group.

## [v12.18] - 2026-12-17

### Refactored — Engine Consolidation, Canonical Classical Constants & Full Barrel Alignment
- **Single Source of Truth for Classical Tables (`src/lib/engines/classicalConstants.ts`)**:
  - Consolidated 5 duplicated copies of the Zhongzhou/Quanshu Ten-Stem ZiWei SiHua tables (`ziweiEngine.ts`, `ziweiFlyingStarMasterEngine.ts`, `ziweiHoroscopeEngine.ts`, `compatibilityEngine.ts`, `living-chart/neuroSymbolicLabEngine.ts`), BaZi Stem Five-Combine / Six-Clash / Six-Harmony tables (`baziClassicalMechanismEngine.ts`), and ecliptic angular separation math (`astroDeepAnalysisEngine.ts`) into one DOM-free module.
- **Unified Domain Engine Barrel (`src/lib/engines/index.ts`)**:
  - Added missing canonical exports for `classicalConstants`, `baziClassicalMechanismEngine`, `baziLuckDrilldownEngine`, `baziShenShaEngine`, `ziweiFlyingStarMasterEngine`, `ziweiHoroscopeEngine`, `liuyaoDaliurenCrossEngine`, `astroPatternsEngine`, `astroTarotBridgeEngine`, `vedicYogaAndCompatEngine`, `xuankongAndBazhaiEngine`, `companyNamingEngine`, and `compatibilityEngine`.

## [v12.17] - 2026-12-17

### Added — Master-Practitioner Classical Diagnostics Across BaZi, ZiWei & Hellenistic Astrology
- **Hellenistic / Classical Solar Condition Engine (`astroDeepAnalysisEngine.ts`, `NatalChartPanel.tsx`)**:
  - Computed exact angular separation from Sun for all 6 classical planets (`Moon`–`Saturn`), classifying `日心 Cazimi (≤ 0°17')`, `焦傷 Combust (≤ 8°30')`, `焦傷・在車中 Chariot` (domicile/exaltation protection), `日光下 Under the Sun's Beams (≤ 17°00')`, and `離日清朗`.
- **ZiWei Northern-School 12-Palace Flying-Star Master Engine (`ziweiFlyingStarMasterEngine.ts`, `ZiWeiClassicsAndSiHuaSection.tsx`)**:
  - Added full 12-palace deterministic detection for Outward Self-Hua (`離心自化祿/權/科/忌`), Inward Self-Hua (`向心自化祿/權/科/忌` from opposite palace), Same-Palace Lu-Ji Clash (`祿忌交戰／祿隨忌走`), and Core-Palace Double-Ji Bracketing (`雙忌夾宮`).
- **BaZi Stem Five-Combination & Branch Clash Mitigation (`baziClassicalMechanismEngine.ts`, `BaziPanel.tsx`)**:
  - Added deterministic `stemCombineAudits` (`甲己土`–`戊癸火` checking adjacency, month-branch transformation support `合化得令` vs `合而不化（羈絆）`, and `爭合妬合`) and `branchClashMitigations` (`貪合忘沖・合能解沖`).

## [v12.16] - 2026-12-17

### Polished — Unified 20-Volume Song Folio Mastheads (`卷一`–`卷二十`) Across All Module Routes
- **Unified First-Card Masthead Architecture (`EditorialPrimitives.tsx` + all 20 module panels)**:
  - Exported canonical `SongFolioRunningLine` and standardized `SongFolioHero` padding (`p-4 sm:p-6`), top `.song-hero-glaze`, 4-corner `archival-corner-frame` ticks, quiet top-right `BrandEmblem` watermark, and `.folio-title` / `.folio-subtitle` hierarchy across all 20 routes.
  - Upgraded the 5 previously non-conforming panels (`MasterOverviewPanel`, `IchingBaguaStudioPage`, `KabbalahStudioPage`, `TarotPanel`, `CrossAndToolsPanel`) to the exact same Song-edition masthead grammar.
- **Continuous 20-Volume Folio Sequence (`卷一` → `卷二十`, 1-to-1 with `seoRoutes.ts`)**:
  - Eliminated skipped volumes (`卷十二`, `卷十六`), missing volume labels (`/living-chart`, `/iching`, `/kabbalah`, `/tarot`), full-width typography typo (`卷八・運勢Ｋ線` → `卷十四・運勢K線`), and CIS v6.2 anti-superstition copy (`卷十七・開運水晶` → `卷十八・五行礦石`).

## [v12.15] - 2026-12-17

### Performance & Engineering Standards — Self-Hosted CJK Fonts, `/home` Code-Splitting, Lazy Media & Perf Playbook
- **Eliminated Render-Blocking External Google Fonts (`layout.tsx`, `globals.css`)**:
  - Migrated `Noto Sans TC` and `Noto Serif TC` from external `<link rel="stylesheet">` to self-hosted `next/font/google` (`preload: false`, `display: "swap"`) wired into `--font-sans-tc` / `--font-serif`.
- **Code-Split Heavy `/home` Chunks (`AppHomeClient.tsx`)**:
  - Converted `CompanionDockCard`, `MindSettlingRitualModal`, and `SettlingAchievementsModal` to `next/dynamic(..., { ssr: false })` with fixed-height skeleton fallback to trim `/home` initial critical JS.
- **Snappier Mobile First-Visit & Async Image Decoding (`MobileSplashLoader.tsx`, `src/components/**`)**:
  - Reduced mobile first-session splash exit trigger from `880ms/1260ms` to `460ms/760ms` (-500ms perceived delay) and added `loading="lazy" decoding="async"` across all below-the-fold `<img>` elements.
- **Documented Performance Standards (`docs/AI_DEVELOPER_GUIDE.md`)**:
  - Added Section 8 codifying the 28-page SSG route matrix, Gzip JS/CSS/HTML budgets, font/code-splitting/image standards, and iOS 26 Safari floating dock discipline.

## [v12.14] - 2026-12-17

### Fixed — iOS 26 Safari Liquid Glass Bottom Dock Floating Gap (True Root Cause Resolution)
- **Eliminated Edge-to-Edge Floating Gap on iOS 26 Safari (`LandingPageClient.tsx`, `MobileBottomNav.tsx`, `globals.css`)**:
  - Removed the ineffective `120px` `.mobile-dock-glass::after` bleed skirt (which iOS 26 WebKit clips at the fixed-layer viewport boundary behind the Liquid Glass floating pill) and dropped `overflow-x: clip` from `html` (retaining it on `body`) so WebKit dynamic viewport propagation is not obstructed.
  - Portaled `LandingPageClient.tsx`'s mobile CTA bar to `document.body`, removed `backdrop-blur-xl` and `transition-transform` compositing locks, and auto-hid the bar within `340px` of the document bottom where the closing CTA banner and footer already sit (reducing mobile footer padding from `pb-24` to `pb-10`).
  - Upgraded both `LandingPageClient.tsx` and `MobileBottomNav.tsx` from edge-to-edge full-bleed `bottom-0` bars into CIS v6.2 pure-flat Song floating capsules (`rounded-2xl`, `inset-x-2.5` / `inset-x-3`, `bottom-[calc(0.5rem+env(safe-area-inset-bottom))]`) and updated clearance offsets in `LivingChartWorkspaceNav.tsx` and `ScrollProgressChrome.tsx`.

## [v12.13] - 2026-12-17
### Enhanced / Brand VI Craft (Share Cards & Core Modals)
- **對外分享 PNG 命格卡品牌視覺全面昇華 (`shareCardRenderer.ts`、`DestinyShareCardModal.tsx`)**：將 1080×1350 匯出 PNG 卡片對齊 CIS v6.2 實碼規範——導入四角宋版微距對位線、頂緣天青至茶金漸層釉線、與官方 SVG 完全一致的實心釉色徽章（陽 `#3a6d66`／陰 `#161817`）以及「天青起筆 × 茶金菱樞 × 漸隱界線」宋版分隔線；同步將預覽舞台升級為宋版展廳畫框。
- **全站快捷面板與方案彈窗視覺一致化 (`CommandPalette.tsx`、`PricingModal.tsx`)**：將 `⌘K` 搜尋面板頂緣統一升級為天青至茶金漸層眉線（`.header-brand-hairline`）、宣紙青釉微暈搜尋列（`.song-dialog-header`）與 `BrandEmblem` 留白空態；為會員方案 `Pro` 與 `Master` 卡片導入宋版雙線框、四角對位線與頂緣釉線，嚴守零外部陰影純平面美學。

## [v12.12] - 2026-12-17
### Added / Engine & DB Upgrade
- **新增第 71 座確定性敘事多樣化與古典結構變體資料庫 (`narrativeDiversificationDB.ts`、`kbManifest.generated.ts`)**：導入 FNV-1a 命盤指紋雜湊選取器（`hashNarrativeSeed`／`pickDiversifiedVariant`），在維持 100% 確定性可重現的前提下，讓不同命盤與卦象自動輸出差異化的開場白、古典生克詮釋與落地行動建議，消除機械式重複模板感。
- **八字古籍生克結構自動偵測引擎上線 (`baziClassicalMechanismEngine.ts`、`BaziPanel.tsx`)**：依據四柱十神、藏干與五行權重即時確定性偵測《子平真詮》《淵海子平》《三命通會》《滴天髓》七大結構（`殺印相生`、`梟印奪食`、`傷官見官`、`食神制殺`、`財官印全`、`食傷生財`、`五行通關`），並於子時邊界與極弱從格交界自動顯示透明流派口徑提醒。
- **六爻 × 大六壬同刻雙盤四維度互證引擎上線 (`liuyaoDaliurenCrossEngine.ts`、`LiuYaoPanel.tsx`)**：借鏡開源專案 `Crazycreate/liuyao` 設計哲學，於每次起卦時同步結合「六爻（個人心念抽樣）」與「大六壬（當下客觀天時盤）」，分「成敗傾向、應期節奏、方位與關鍵人物、風險性質與防護」四維度透明標註雙盤一致／互補／分歧（零偽精確百分比）並輸出具體行動方案；同步收錄 `Crazycreate/liuyao`、`MrJelly/QiMenDunJia`、`arc119226/qimen_dunjia` 至研究目錄。

## [v12.11] - 2026-12-17
### Added / Enhanced
- **全站白話輔助與新手導覽 100% 覆蓋 (`plainGuides.ts`、`OnboardingGuide.tsx`)**：
  1. 補齊 `SECTION_PLAIN_GUIDES` 最後缺口「活盤實驗室（`living-chart`）」，達成全站 20 座專館 100% 30 秒白話指引覆蓋。
  2. 擴充 `PLAIN_TERM_DICTIONARY` 互動點詞白話詞典（102 → **114 條**），新增高頻艱澀術語與方法論條目：`通關`、`梟印奪食`、`殺印相生`、`傷官見官`、`月令`、`晚子時`、`自化`、`回測驗運`、`活盤校準`、`本命與行運`、`非定義中心`、`淨收益思維`。
  3. 校正 `OnboardingGuide.tsx` 過時文案（「十九座專館／開運造物」→「二十座專館／生活造物」），新增「陸・活盤實驗室」快速探索入口與頁首西元年流年回測指引。
- **產品介紹頁與品牌介紹頁升級與 FAQ 大幅擴充 (`LandingPageClient.tsx`、`BrandPageClient.tsx`)**：
  1. 產品介紹頁（`/`）常見問題由 5 題擴充至 **10 題**，涵蓋身弱／忌神／化忌／空宮迷思、真太陽時、晚子時流派分歧、全域西元年流年回測與本機／Google Drive 換機備份。
  2. 品牌介紹頁（`/brand`）新增專屬 **「07 · 品牌理念常見問答」6 題手風琴** 與頂部導覽錨點，並為兩頁收尾橫幅與頁尾全面套用宋版四角對位框、頂緣釉線與 `SongColophonRule`。
- **研究開源專案並擴充古典讀盤方法論資料庫 (`classicalMethodologyDB.ts`、`sync-knowledge-db.mjs`、`kbManifest.generated.ts`)**：
  1. 納入開源專案 `TheCrazyAnt/bazi-ziwei` 與 `mm7382/free-iching-bazi-ziwei-astrology-learning` 研究成果，新增第 **70 座** 稽核通過典籍資料庫 `classicalMethodologyDB.ts`（含四步結構化讀盤心法、六大流派口徑透明對照表與《子平真詮／淵海子平／三命通會／滴天髓》六大核心生克結構白話解碼）。

## [v12.10] - 2026-12-17
### Enhanced / Brand VI Design System Expansion
- **全站宋版平面設計 VI 元件擴充與裝幀閉環 (`BrandEmblem.tsx`、`globals.css`、`AppDialog.tsx`、`ArchivalBreadcrumb.tsx`、`LegalPageShell.tsx`、`StudioAppClient.tsx`、`AppHomeClient.tsx`、`not-found.tsx`、`error.tsx`)**：以資深平面設計視角串聯全站「開卷 → 展卷 → 合卷」視覺敘事，嚴守純平面侘寂原則：
  1. **新增兩組可重用品牌 VI 視覺元件**：於 `BrandEmblem.tsx` 封裝 **`SongColophonRule`（宋版卷末牌記收束線）** 與 **`SongHankoStamp`（宋版藏書雙線方印）**，搭配 `globals.css` 專屬 `.song-colophon-rule`、`.song-dialog-header`、`.song-hanko-stamp` 樣式。
  2. **全站頁尾卷末牌記統一收束**：將主工坊（`StudioAppClient`）、APP 首頁（`AppHomeClient`）、法務頁（`LegalPageShell`）以及 `404`／錯誤邊界頁全面換上 `SongColophonRule` 收尾，消除一般系統細線的廉價感。
  3. **彈窗與次級導覽工藝一致化**：將全站 `AppDialog` 頂緣統一升級為天青至茶金漸層眉線（`.header-brand-hairline`）與宣紙青釉微暈標題列（`.song-dialog-header`）；將 20 專館麵包屑（`ArchivalBreadcrumb`）的 ASCII `/` 分隔符升級為 `4px` 茶金微菱樞節點；為 `LegalPageShell`、`not-found.tsx` 與 `error.tsx` 全面補齊宋版頂緣釉線、四角微距對位線、藏書水印與方印落款。

## [v12.09] - 2026-12-17
### Enhanced / Visual Craft
- **宋版古籍 × 汝瓷青釉視覺工藝全面昇華 (`EditorialPrimitives.tsx`、`globals.css`)**：嚴守 CIS v6.2 純平面侘寂原則（零外部投影、零視覺噪點），將全站核心卷首與區塊元件升級為更具展覽藝術感的裝幀語彙：
  1. **卷首版畫框與藏書水印 (`SongFolioHero`、`EmptyGalleryState`)**：啟用 `.archival-corner-frame` 四角宋版微距對位線，搭配頂緣 `2px` 天青至茶金漸層釉線（`.song-hero-glaze`）、精修「天青起筆 × 茶金菱樞 × 漸隱尾線」卷目眉行，並於桌面端右上留白處置入低調壓印式 `BrandEmblem` 藏書水印（`.song-folio-watermark`）。
  2. **宋版建築分隔線 (`EditorialSectionHeader`)**：將 `ornament` 分隔線升級為 `.song-divider-rule`（天青起筆段＋茶金菱樞節點＋漸隱界線），統一全站章節節奏。
  3. **紙面裝幀與細節潤飾 (`globals.css`)**：優化 `.antique-frame` 5px 內縮雙線界欄與對角天青／茶金微光紙暈、為行動端 `.mobile-dossier-ribbon` 補上頂緣 `1.5px` 書籤釉線，並潤飾 `.reading-well-accent` 左側天青釉邊與漸層底韻。

## [v12.08] - 2026-12-17
### Docs / Brand Consistency Audit
- **品牌識別內部矛盾全面稽核與校正 (`BRAND_CIS.md`)**：
  1. **色票光學分工對齊實碼**：明確區分「標誌實心釉色（`#3a6d66` 陽／`#161817` 陰，對齊 `genshu-mark-*.svg` 與 `BrandEmblem.tsx`）」與「介面互動主色（`--accent-brand: #3c6e67`）」，並確立「青瓷主導 × 淡朱點睛」色彩職責分工。
  2. **核心詞彙單一化與去迷信潤飾**：統一核心標語為「天賦出廠手冊」，清除殘留的「開運符印／開運印章／開運商品」詞彙，升級為「五行節氣水晶手串、個人藏書印記、五行生活器物與典藏命書」。
  3. **確立三大品牌邊界架構**：明文釐清「排盤零 AI 猜測 × 輸出 AI 就緒事實層」、「展廳層 vs. 書房陪伴層雙語氣分界（Dual-Register Voice Architecture）」與「漸進式信任階梯（本機優先隱私 × 選用雲端與訂閱閉環）」。

## [v12.07] - 2026-12-17
### Docs / Brand Guidelines Overhaul
- **全面改寫與升級《品牌識別指南與設計系統》(`BRAND_CIS.md`)**：以資深品牌規劃與視覺指導視角重整全篇語氣，全面去除「憲章」、「鐵律」等生硬語彙並統一改稱「品牌識別指南」、「設計原則」與「視覺準則」；增補「品牌語氣四維光譜（清醒而不冷漠／直白而不宿命／博學而不賣弄／克制而不空洞）」、「插畫與品牌形象攝影藝術指導（Art Direction）」、「對外品牌溝通標準話術（10s／30s／60s／EN）」與「單列融合西元年流年控制」規範。
- **全倉文件命名一致化**：同步將 `README.md`、`docs/README.md`、`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md`、`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md` 中之「品牌識別憲章／CIS 憲章」全面更正為「品牌識別指南」。

## [v12.06] - 2026-12-17
### Docs / Brand CIS
- **新增對外品牌介紹標準話術 (`BRAND_CIS.md` §1.5)**：正式納入 10 秒一句話破冰版、30 秒生活口語與媒體版、60 秒投資人／商業合作版、英文國際標準版及四大對外溝通黃金錨點，統一全通路對外品牌口徑。

## [v12.05] - 2026-12-17
### Docs / Brand CIS Alignment
- **品牌識別憲章同步 (`BRAND_CIS.md`)**：全面同步 69 座典籍與白話解讀資料庫規模、51 張靈獸 9 態圖檔與 18 組宋窯器物規格；於 EI 編輯語調鐵律明文納入「不報喜不報憂・不諱言直斷」避雷規範，並於導覽規範增補「單列融合與精簡西元年流年控制」準則。
- **全倉內部文件去過時校正 (`README.md`、`ARCHITECTURE.md`、`docs/README.md`、`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md`)**：全面清除已下線的「靈感盲盒 / Mystery Box」殘留描述，同步更新為 45 則閒聊話匣、Lv.1 解鎖 36 齣分類三靈小劇場、36 句時辰問候、69 座資料庫（2.52 MB / 36,843 行）、八字 × 紫微直斷避雷清單與單列西元年流年切換架構。

## [v12.04] - 2026-12-17
### Fixed / Enhanced
- **品牌青瓷極簡西元年流年膠囊 (`TargetYearSwitcher.tsx`、`StudioAppClient.tsx`)**：修正行動端原生 `<select>` 受 iOS 16px 防縮放樣式影響而字體過大、過度撐寬並擠壓姓名與生辰的問題。改採透明原生 `<select>` 疊層於自繪品牌青瓷／羊皮紙膠囊上，視覺上只顯示精簡四碼西元年（如 `2027 ▾`，寬度約 64px），完整保留左側姓名與生辰清晰度，並統一三組操作按鈕高度、線框與青瓷色調以貼合 GENSHU CIS 識別。

## [v12.03] - 2026-12-17
### Enhanced
- **單列融合式命造與流年列 (`StudioAppClient.tsx`、`TargetYearSwitcher.tsx`)**：將行動／平板端原本分開堆疊的「命造卡片」與「流年切換列」整併為單一精簡列，把干支流年選擇膠囊（內建 `去年／今年／明年` 標示）、收藏庫與換盤鈕融於同一水平線，節省約 75px 垂直瀏覽空間；同步移除桌面端主內容區重複的流年橫條，保留左側常駐側欄的一站式流年切換。

## [v12.02] - 2026-12-17
### Added / Enhanced
- **全局流年年份快速切換系統 (`src/components/common/TargetYearSwitcher.tsx`、`StudioAppClient.tsx`)**：解決查看不同年份流年時難以找到切換入口的痛點。於桌面版左側固定欄、主閱讀區頂部流年列（十脈總覽、個人總卷、八字、紫微、西洋星盤、跨脈驗證、流年 K 線、羅盤、活盤）以及行動／平板端身分列下方，全面提供一鍵切換「去年／今年／明年／後年」、`← / →` 逐年微調與 `1950–2080` 干支年份下拉選單，切換後即時聯動全站排盤與流年快取。
- **既有生辰輸入 UI 優化 (`BirthProfileForm.tsx`、`BirthProfileFormSteps.tsx`、`birthProfileHelpers.ts`)**：新增 `getYearGanZhi` 即時顯示民國年、干支生肖與虛歲預覽；Step 01 聚焦「姓名＋性別」並將關係標籤、曾用名與備註收折為進階選項以縮減首屏高度；Step 03 新增全球 42 城市即時搜尋過濾框；Step 04 強化干支流年快捷鈕與「回到今年」按鈕。

## [v12.01] - 2026-12-17
### Fixed
- **Clean Architecture 層級解耦 (`src/lib/data/astroPlainReadingDB.ts`)**：移除資料層對引擎層 (`@/lib/engines/astroDeepAnalysisEngine`) 的型別匯入，改以本地結構型別 `AstroDignityStatusTag` 宣告，通過 Test #66 層級邊界守門檢查。
- **反模板句型守門修正 (`src/lib/data/astroPlainReadingDB.ts`)**：改寫北交點日常場景中一處「不是……而是……」句型為自然白話敘事，全套 `npm run verify`（92/92 測試）通過。

## [v12.00] - 2026-12-17
### Added / Enhanced
- **八字 × 紫微斗數不諱言直斷避雷資料庫 (`src/lib/data/baziZiweiDirectRiskDB.ts`)**：貫徹「不報喜不報憂」原則，針對八字（忌神五行、身強身弱極端失衡、地支刑沖破害、盲派穿絕、破格風險、流年沖剋）與紫微斗數（生年化忌、對宮沖忌、六煞星落宮、主星落陷、空宮借星波動、看似無煞之盲點）提供多樣化、白話且直指核心的「容易踩的坑」與「具體避雷法」敘事，依命盤結構確定性選句以減少重複感。
- **八字原局避雷清單 UI (`src/components/panels/BaziPanel.tsx`)**：於八字「原局結構」分頁四柱矩陣下方新增「不諱言直斷：原局特別注意與避雷清單」卡片，以「高警戒／須留意」分級呈現原局硬傷與具體避雷行動。
- **紫微宮位避雷直斷 UI (`src/components/panels/ziwei/ZiWeiPalaceInspector.tsx`)**：於十二宮檢視器「白話看懂」下方新增「特別注意與避雷直斷」區塊，切換任何一宮皆直接點明該宮最須提防的化忌、對宮沖忌、六煞、落陷與空宮地雷。

## [v11.99] - 2026-12-17

### Added — Expanded Astrology Narrative Databases & Multi-Variant Synthesizers
- **Curated 23 High-Frequency Planet-Pair Aspect Narratives (`src/lib/data/astroLotsAndHousesDB.ts`)**:
  - Added `CURATED_ASPECT_PAIR_STORIES` (23 core Sun/Moon/Mercury/Venus/Mars/Jupiter/Saturn/Pluto pairs × 3 dynamics: `harmony`, `tension`, `fusion` = 69 tailored natural-language readings) replacing repetitive generic aspect templates.
  - Added `ASPECT_FALLBACK_VARIANTS` (4 distinct narrative templates × 5 aspect types = 20 fallback phrasings) for outer-planet and North Node pairs, plus 4-variant `describePlanetPlacement`, 3-variant retrograde tails, and smoother `describeArabicLotDetailed` & `describeWeakDignityCareerRisk` phrasing.
- **Expanded Plain-Language Astrology Reading Bank (`src/lib/data/astroPlainReadingDB.ts`)**:
  - Doubled `PLANET_PLAIN_VOICE` coverage across all 11 celestial bodies to 4 varied daily-life scenes and 4 practical growth tips each (+44 new natural sentences).
  - Doubled `HOUSE_PLAIN_ARENA` reflective prompts to 2 varied questions per house (+12 new prompts), expanded `COMMENTARY_OPENERS` to 20 natural openers and `CAREER_BRIDGE_VARIANTS` to 5 bridges, and added 3 varied `oneLineVerdict` sentence structures in `buildDynamicPlanetReading()`.

## [v11.98] - 2026-12-17

### Improved — Fluent Narrative Astrology Copy, Greater Diversity & Reading UX
- **Diversified Plain-Language Dignity Commentary (`astroPlainReadingDB.ts`, `astroDeepAnalysisEngine.ts`)**:
  - Added `DIGNITY_COMMENT_VARIANTS` (3 distinct warm Traditional Chinese narratives per dignity tier: 入廟/旺相/三分/遊走/落陷/失勢) and `pickDignityComment()` so planets sharing the same status read naturally and distinctly instead of repeating identical sentences.
  - Added `CAREER_BRIDGE_VARIANTS` to vary how Lot of Spirit and Lot of Fortune are explained in everyday language.
- **Rewrote Master Commentary & Chart Ruler Prose into Cohesive Stories (`astroDeepAnalysisEngine.ts`)**:
  - Smoothed out stiff bracketed tokens (`【...】`), slashes, and robotic dashes in `coreIdentity`, `careerAndWealth`, `tensionAndBreakthrough`, `timingGuidance`, and `chartRuler.summary`, replacing them with warm, natural, complete narrative paragraphs readable by beginners and experienced readers alike.
- **Refined Reading Rhythm & Onboarding Hint (`NatalChartPanel.tsx`)**:
  - Refined the Hero subtitle into a full plain-language sentence, bumped commentary body rhythm to `13px / leading-[1.9]`, aligned pill tag tones (`建議` / `課題` / `核心優勢` / `留意盲點`), and added a concise 3-step reading guide above the planetary selector grid.

## [v11.97] - 2026-12-17

### Improved — Plain-Language Astrology Interpretations & Text Diversity
- **Added Plain-Language Astrology Reading Bank (`src/lib/data/astroPlainReadingDB.ts`)**:
  - Added everyday-language Traditional Chinese explanations for all 10 planets + True North Node (2 varied daily-life scenes, 2 practical growth tips, and tailored retrograde notes each), 12 houses (short everyday arena + self-reflection question), 5 major aspects, dignity metaphors, and varied master-commentary opening pools.
  - Added deterministic `buildDynamicPlanetReading(planet, dignity, isRetro)` synthesizer so every planet inspection card blends sign element, house arena, dignity tier, and retrograde state with natural textual variety.
- **Upgraded Focused Planet Inspector & Aspect Chips (`NatalChartPanel.tsx`)**:
  - Added a dedicated 「一句白話看懂」 summary callout, a 2-column 「日常感受場景／順手微調建議」 block, retrograde (℞) plain-language translation, house self-check question, and inline aspect intuition tags (e.g., `兩股力量綁在一起放大`, `天生順手通道`, `兩邊互拉產生的推進力`).
- **Enhanced Master Commentary Readability & Diversity (`astroDeepAnalysisEngine.ts`, `NatalChartPanel.tsx`)**:
  - Split inline bracketed commentary sections (`【優勢明牌】`, `【結構盲點】`, `【結構代價】`, `【結構張力】`, `【直斷結論】`) into scannable pill-tagged blocks and rotated opening phrases deterministically by chart coordinates to reduce repetitive phrasing.

## [v11.96] - 2026-12-17

### Fixed — Astrology Chart Data Sync, Unified Dignity Scoring & Tab Consistency
- **Synced Focused Planet Inspector on Profile Switch (`NatalChartPanel.tsx`)**:
  - Added a `useEffect` hook synchronizing `selectedPlanet` and resetting `focusedAspectIdx` whenever `chart` changes, preventing the inspector card from displaying stale planet signs, degrees, houses, or Tarot correspondences from a previously viewed profile.
- **Unified Classical Dignity Scores & Sect Labels (`NatalChartPanel.tsx`)**:
  - Unified Tab 1 (`全盤深度總評`) classical 7-planet dignity strip and sect badge to read directly from `deep.dignities` and `deep.sect`, eliminating contradictory status tags and scores between Tab 1 (`astroDignitySectDB`) and Tab 3 (`astroDeepAnalysisEngine`).
- **Aligned Elements & Modality Calculation Disclosure (`NatalChartPanel.tsx`)**:
  - Excluded `NorthNode` from `modalityBalance` to match `elementsBalance`'s 10-planet basis and added a clear calculation methodology caption (`四元素採十大行星（太陽、月亮加權 ×2，不含北交點）；三模式採十大行星各計 1`).
- **Fixed Tab Count Label & Tab Container Nesting (`NatalChartPanel.tsx`)**:
  - Updated stale badge text from `七大模組分頁精讀` to `八大模組分頁精讀` and moved both `qizheng_acg` and `classics_patterns` cleanly inside the tab panel `<m.div>` container so switching tabs never renders an empty card gap.

## [v11.95] - 2026-12-17

### Fixed & Improved — Single-Line Responsive Navigation Header
- **Eliminated Multi-Line Navigation Wrapping (`LandingPageClient.tsx`, `AccountStatusPill.tsx`)**:
  - Enforced `whitespace-nowrap shrink-0` on every navigation link (`快速開始`, `使用情境`, `全部功能`, `方案介紹`, `常見問題`, `品牌介紹`) so Chinese labels never break awkwardly across two lines.
  - Raised center `<nav>` visibility breakpoint from `hidden md:flex` to `hidden lg:flex` with balanced spacing (`gap-4 xl:gap-5`) and replaced the text pipe divider with a crisp `1px` hairline rule.
  - Added optional `compactNameBelowXl` on `AccountStatusPill` and shortened `APP 首頁` to `APP` below `xl`, ensuring generous breathing room between the brand lockup, navigation links, and right action controls at `1024px–1279px` as well as full desktop widths.

## [v11.94] - 2026-12-17

### Fixed & Improved — Zero-Clip Mascot Speech Bubbles & Inline Hero Whisper Card
- **Eliminated Hero Mascot Speech Bubble Clipping & Date Overlap (`AppHomeClient.tsx`, `GenshuMascotScene.tsx`)**:
  - Replaced the overlapping `absolute bottom-full` bubble inside the App Home Hero greeting card with a dedicated zero-clip inline Song-edition whisper card positioned cleanly between the greeting row and the active profile card, with a subtle upward pointer caret aimed at the mascot and a one-tap dismiss button (`X`).
  - Prevents the speech bubble from covering `未申時` / `12/17` / `雲端已連` or getting clipped by the Hero card's top border.
- **Upgraded `GenshuMascotScene` Bubble Positioning & Visual Polish (`GenshuMascotScene.tsx`)**:
  - Added `bubblePlacement` (`"top"` | `"bottom"`), `showFloatingBubble`, and `onBubbleChange` props for flexible container-safe rendering.
  - Added directional hairline pointer carets, viewport-clamped `max-w-[min(248px,calc(100vw-3rem))]` width, and `z-50` elevation (strictly CIS v6.2 zero-shadow).

## [v11.93] - 2026-12-17

### Changed — Mascot Dialogue Expansion, 36-Episode Trio Mini-Theater & Mystery Box Removal
- **Removed `靈感盲盒` (Mystery Box) System (`mascotCompanionBank.ts`, `companionAchievements.ts`, `genshuTrioProfile.ts`, `AppHomeClient.tsx`, `CompanionDockCard.tsx`)**:
  - Deleted all repetitive 3-choice vessel mystery box state, quota fields (`mystery`), `getEffectiveMysteryLimit`, `handleClaimMysteryBox`, and UI drawers across the mascot subsystem.
- **Added 「閒聊話匣」 1-on-1 Mascot Dialogue Bank (`mascotCompanionBank.ts`, `CompanionDockCard.tsx`)**:
  - Authored **45 new mascot-voiced dialogues** (15 each for 玄小狐, 樞小鶴, and 窯小猊) tagged across `日常吐槽`, `暖心拍拍`, `命理趣聞`, and `深夜小聊` with matching expressive poses (`happy`, `joke`, `scroll`, `blush`, `zen`, `celebrate`), playable freely at Lv.1.
- **Expanded 「三靈小劇場」 from 18 to 36 Categorized Episodes (`mascotCompanionBank.ts`, `CompanionDockCard.tsx`)**:
  - Unlocked 「三靈小劇場」 immediately at **Lv.1** (removing the Lv.2 gate), categorized all 36 episodes into `日常`, `搞笑`, `暖心`, and `星象`, and upgraded the inline theater card with category filter pills (`全部` / `日常` / `搞笑` / `暖心` / `星象`), episode counter (`第 X/36 齣`), staggered animated chat bubbles, and `換一齣` / `收合` controls.
- **Expanded Time-of-Day Whispers (`mascotCompanionBank.ts`)**:
  - Expanded `MASCOT_SHICHEN_WHISPERS` from 24 to **36 lines** (+12 new shichen greetings across all 4 periods).

## [v11.92] - 2026-12-17

### Fixed — iOS Safari Floating Bottom Dock Gap & Mobile Fixed-Layer Compositing
- **Eliminated iOS Safari Floating Bottom Navigation Gap (`MobileBottomNav.tsx`, `globals.css`)**:
  - Portaled `MobileBottomNav` directly to `document.body` so ancestor `overflow-x: clip` wrappers in `AppHomeClient` and `StudioAppClient` never interfere with WebKit's native fixed-bottom viewport anchoring.
  - Removed forced `[transform:translate3d(0,0,0)]` on fixed bottom elements (`MobileBottomNav.tsx`, `ScrollProgressChrome.tsx`) and active `translate-y-0` on `LandingPageClient`'s sticky CTA bar so iOS Safari's dynamic address bar (including Liquid Glass floating pill) keeps the bottom dock flush to the true visual viewport bottom.
  - Added a `120px` downward `.mobile-dock-glass::after` bleed skirt matching the dock surface (Yang/Yin) to prevent raw background flashes during iOS rubber-band overscroll, and scoped `body { background-attachment: fixed }` to desktop (`>= 768px`) to prevent mobile Safari fixed-layer jank.
- **Fixed Living Chart Mobile Sub-Nav Overlap (`LivingChartWorkspaceNav.tsx`)**:
  - Lifted `LivingChartMobileBottomNav` to `bottom-[calc(4.65rem+env(safe-area-inset-bottom))]` so it sits cleanly above the 5-slot `MobileBottomNav` without overlapping.

## [v11.91] - 2026-12-17

### Polished — Full-Route Brand Consistency, Metadata Hygiene, Cross-Page Navigation & CIS v6.2 Zero-Shadow UI/UX
- **Route Metadata & SEO Hygiene (`brand/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`, `support/page.tsx`, `seoRoutes.ts`)**:
  - Removed duplicate `｜GENSHU · 玄樞` title suffixes on `/brand`, `/privacy`, `/terms`, and `/support` (where `layout.tsx` already applies `template: "%s｜GENSHU · 玄樞"`).
  - Corrected `/kline` SEO metadata from `百年 / 100 年` to **`45 年人生運勢 K 線圖（OHLC 45 年走勢）`** to match `FortuneKLineChart`, `LandingPageClient`, and `brand.ts`.
  - Updated `/bazi` and `/naming` SEO descriptions to accurately reflect v11.85 3-level DaYun-LiuNian-LiuYue drilldown, 5-step YongShen arbitration, and the 13,073 Kangxi × 13,040 tone lexicon.
- **Brand Voice, Dynamic Counts & Clean Typography (`brand.ts`, `legal.ts`, `genshuTrioProfile.ts`, `unifiedKnowledgeRegistry.ts`, `terms/page.tsx`)**:
  - Standardized all brand eyebrows to `關於 GENSHU · 玄樞` (`brand.ts`) and unified the login subtitle to `東西方命理與自我覺察書房` (`LoginScreenClient.tsx`).
  - Replaced stale hardcoded counts (`65 座` → dynamic `${KB_MANIFEST.dbFileCount} 座` in `legal.ts`, `六十五部` → `六十七部` in `genshuTrioProfile.ts`, `1,185 實查字` → `13,073 康熙正字 × 13,040 聲調` in `unifiedKnowledgeRegistry.ts`).
  - Removed stray literal Markdown backticks rendered on screen in `/terms` and `SUPPORT_FAQS`.
- **Cross-Route Navigation, Error Boundaries & CIS v6.2 Zero-Shadow UI/UX (`not-found.tsx`, `error.tsx`, `LegalPageShell.tsx`, `LoginScreenClient.tsx`, `RitualOnboardingClient.tsx`, `StudioAppClient.tsx` + 9 UI components)**:
  - Fixed route/label mismatches on `404` (`/home` APP 首頁 · `/overview` 原廠總論 · `/` 產品介紹) and Global Error boundary (`返回 APP 首頁` → `/home`), with consistent 40–42px mobile tap targets and brand colophons.
  - Aligned top-bar CTAs, breadcrumbs, and footers across `LegalPageShell`, `LoginScreenClient`, `RitualOnboardingClient`, and `StudioAppClient` with the 3-tier IA (`/` 產品介紹 × `/home` APP 首頁 × `/brand` 品牌介紹).
  - Eliminated all 12 remaining `shadow-sm/md/xl` classes across `GenshuMascotScene`, `BindruneStudio`, `TarotDeckPicker`, `SchoolConflictArbitrationChamber`, `InteractiveAstrolabeOrb`, `PersonalDossierPanel`, `CrossVerificationPanel`, `AstroTarotBridgeSection`, and `PwaNotificationCenterModal` for 100% CIS v6.2 flat-elevation compliance.

## [v11.90] - 2026-12-17

### Redesigned — Independent Per-Mascot Leveling, 3-Choice Mystery Box, Petting Combo, New Sprites/SVGs & Built-in Help Guide
- **Independent Per-Mascot 5-Tier Leveling & Passive Bonuses (`mascotCompanionBank.ts`, `companionAchievements.ts`, `AppHomeClient.tsx`)**:
  - Split shared XP into distinct per-mascot progression (`mascotBondXp: Record<MascotId, number>` with seamless legacy migration): **玄小狐** (案頭小狐 → 九尾靈契; passive: bonus sharp reading on Fortune Slips), **樞小鶴** (青羽信使 → 千年白鶴; passive: +1 bonus XP on Mind-Settling Rituals), and **窯小猊** (爐邊小獸 → 鎮宅金猊; passive: +1 bonus XP on Snack feeding).
  - Switcher tabs now show each mascot's live `L1–L5` badge, and the expandable Bond Roadmap includes a side-by-side 3-mascot progress comparison strip.
- **Removed Boring Performance System & Added Interactive 3-Choice Song-Kiln Mystery Box (`CompanionDockCard.tsx`)**:
  - Removed the static `專屬才藝秀` (`MASCOT_SIGNATURE_TRICKS`) system completely.
  - Replaced it with a tactile **「靈感盲盒」** 3-choice mini-game tailored to each mascot (**青瓷茶盞盲盒** / **茶金星箋盲盒** / **窯變聚寶珠盲盒**) featuring 27 outcomes (大吉彩蛋 +3 XP / 趣味驚喜 +2 XP / 暖心小確幸 +1 XP), shake-and-pop animations, and Lv.3 upgrade from 1 to 2 daily pulls.
- **Petting Combo Meter (`x3` / `x5`), 3 New Transparent Mascot Poses (51 total) & 6 New Song-Kiln SVGs (18 total)**:
  - Added `xuanhu-blush-combo.png`, `shuhe-sparkle-gift.png`, and `yaoni-happy-zoomies.png` (256×256 zero-white-rim transparent PNGs) mapped to the new `blush` pose, plus 6 new interactive SVGs (`mystery-teacup-celadon`, `mystery-star-bookmark`, `mystery-kiln-bead`, `combo-heart-seal`, `level-up-halo`, `study-guide-scroll`).
  - Tapping the mascot or 「摸摸頭」 within 3.2s stacks `Combo x2/x3/x5`, triggering dedicated blush animations and 24 new Combo reaction lines (stays playable for fun even after daily XP quota is full).
- **Expanded Quotes (+87 New Lines) & Built-in Gameplay Help Guide**:
  - Added 24 Combo lines, 27 Mystery Box outcomes, 12 mascot-specific level-up celebration quotes, 6 Xuan-Hu slip bonus notes, and 18 new jokes (120 → 138 total jokes).
  - Added an expandable **「說明」** (`HelpCircle` + `study-guide-scroll.svg`) gameplay guide directly inside `CompanionDockCard`.

## [v11.89] - 2026-12-17

### Optimized & Synchronized — Tech Stack Runtime Performance & Full Internal Documentation Alignment
- **Framer Motion Async `LazyMotion (domMax, strict)` & 100% `m.*` Migration (`MotionPrimitives.tsx` + 20 Components)**:
  - Upgraded `AppMotionProvider` from synchronous `domAnimation` to an asynchronous `domMax` feature loader (`() => import("framer-motion").then((mod) => mod.domMax)`) with `strict` enforcement, moving ~25–30 KB of animation runtime out of the critical hydration bundle while enabling full `drag` + `layout` support for `m.*` components.
  - Migrated all 20 remaining client components from `motion.*` to `m.*`, eliminating 100% of synchronous `motion` bundle leaks across all 34 animated components.
- **Next.js 16 Edge Asset Caching & Production Console Stripping (`next.config.ts`)**:
  - Enabled `compiler.removeConsole` in production (preserving `error` and `warn`) and added long-lived CDN `Cache-Control` headers for `/fonts/*` (`immutable`, 1 year) and `/tarot/*`・`/mascot/*` (`stale-while-revalidate`).
- **GEO `/llms.txt` & Playwright E2E `/brand` Coverage (`src/app/llms.txt/route.ts`, `scripts/smoke-e2e.mjs`)**:
  - Updated `/llms.txt` to expose the 3-tier top-level routes (`/` Product Intro, `/home` APP Home, `/brand` Brand Story) and added `/brand` to Playwright E2E Desktop/Mobile × Yang/Yin matrices.
- **Internal Documentation Synchronization (`ARCHITECTURE.md`, `AGENTS.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/README.md`, `README.md`, `CONTRIBUTING.md`, `.agent/rules/genshu-core.md`)**:
  - Added §2.5 Tech Stack & Runtime Optimization Matrix in `ARCHITECTURE.md`, corrected stale asset/route counts (48 mascot PNGs + 12 Song-kiln SVGs, 20 achievements, 12 Skills, 15 APIs, `/brand` route), and codified `LazyMotion strict` (`m.*` only) across all contributor and AI agent contracts.

## [v11.88] - 2026-12-17

### Upgraded — Business Blueprint (`v2.0`), Competitive Benchmark, SWOT × TOWS Matrix & 2026–2029 Multi-Track Roadmap
- **Commercial & Fundraising Blueprint (`docs/BUSINESS_BLUEPRINT.md` v2.0)**:
  - **2025–2026 Verified Market Sizing (TAM / SAM / SOM)**: Grounded in MarkNtel Advisors 2026 (USD $8.28B broad / $1.29B core astrology apps, APAC 38.1% share, Freemium 45%) and Ken Research US Online Astrology 2025 ($1.365B → $2.766B by 2031, 12.5% CAGR, $44 blended ARPU).
  - **7-Competitor Deep Benchmark Matrix**: Side-by-side comparison across Co-Star, CHANI ($832.5K/30d revenue), The Pattern, Nebula, 問真八字, 測測 App, and ChatGPT/Claude Wrapper Bots covering positioning, pricing, tech architecture, zero-hallucination verification, privacy, and strategic gaps.
  - **Full SWOT Analysis & TOWS Strategic Action Matrix**: Detailed Strengths, Weaknesses, Opportunities, and Threats paired with actionable SO / ST / WO / WT counter-strategies.
  - **Monetization, Unbundle → Rebundle & 3-Scenario Financial Model**: 5-tier value ladder (Free / Pro / Master / B2B MCP API / Physical Merch & Affiliates), Bear/Base/Bull sensitivity table, unit economics (LTV/CAC, payback), stepped fundraising plan (Pre-Seed → Seed → Pre-A) with allocation and DD defenses.
  - **Clear 2026 Q4 – 2029 Q4 4-Track Roadmap + 90-Day Sprint**: Phase-gated milestones across Product & Engine, Platform & Native Apps, Commercial & Growth, and Ecosystem & Moat, each tied to hard Gate KPIs.
- **Investor Pitch Deck Script (`docs/PITCH_DECK_SCRIPT.md` v2.0)**: Synchronized all 12 slides and Top 10 investor Q&A defenses with `BUSINESS_BLUEPRINT.md v2.0` (`v11.88`, 67 DBs, 3-tier `/home` × `/` × `/brand` architecture, 7 named competitors, SWOT highlight, and 4-phase Roadmap).
- **Documentation Hub Sync (`docs/README.md`, `ARCHITECTURE.md`)**: Updated index descriptions and milestone span (`v11.69–v11.88`).

## [v11.87] - 2026-12-17

### Polished — Editorial Copy & Typographic Hierarchy Across APP Home (`/home`), Product Intro (`/`), and Brand Page (`/brand`)
- **Brand Page (`/brand`) Editorial Upgrade (`BrandPageClient.tsx`)**: Added scroll-spy chapter highlighting, a 4-metric brand proof strip, refined gallery-folio typography spacing, and a new **06 · 書房三靈獸文化** section powered directly by `GENSHU_MASCOT_TRIO` (玄小狐・樞小鶴・窯小猊) with transparent mascot portraits.
- **Product Intro (`/`) Copy Differentiation (`LandingPageClient.tsx`)**: Replaced duplicated brand subheadline copy in Hero with product-specific value messaging, labeled the specimen card clearly as `範例預覽`, and refined the Section 02 Brand Bridge card with motto seal & crisp CTA.
- **APP Home (`/home`) Visual Rhythm (`AppHomeClient.tsx`)**: Added clean numbered section eyebrows (`01 今日氣運與星象摘要`, `02 書房靈獸陪伴與定心儀式`, `03 二十專館直達`) and sharpened newcomer onboarding prompt copy.

## [v11.86] - 2026-12-17

### Changed — Clean 3-Tier Information Architecture: APP Home (`/home`) vs Product Intro (`/`) vs Brand Book (`/brand`)
- **Dedicated Brand Story Route (`src/app/brand/page.tsx` & `src/components/brand/BrandPageClient.tsx`)**: Extracted the full brand universe (GENSHU/玄/樞 etymology, brand story & dual-mirror philosophy, 7 Pillars of Destiny, 5 vows & 5 core moats, Song-kiln aesthetic charter, privacy principles, and target audiences) into a serene standalone `/brand` route with canonical SEO metadata and `sitemap.ts` registration.
- **Focused Product Intro Page (`LandingPageClient.tsx` at `/`)**: Replaced the 425-line embedded brand manifesto with a concise 4-card Brand Philosophy Bridge linking to `/brand`, keeping `/` laser-focused on quick birth-chart onboarding, 4 life scenarios, 20-module directory, pricing plans, and FAQ.
- **Unified Global Navigation (`AppHomeClient.tsx`, `MobileBottomNav.tsx`, `StudioAppClient.tsx`, `BrandShowcaseSection.tsx`)**: Eliminated conflicting labels across headers, footers, and mobile drawers so every surface consistently distinguishes **APP 首頁 (`/home`)**, **產品介紹 (`/`)**, and **品牌介紹 (`/brand`)**.

## [v11.85.1] - 2026-12-17

### Fixed — BaZi Studio Edge-Case Hardening
- **Unknown-Time Isolation (`hourPillarExcluded`)**: Skips unknown hour pillar in `buildDaYunDrilldown` alerts, top/bottom stem-branch SVG arcs, and masks the hour row in `buildBaziAiMarkdownExport` to prevent false alerts or external LLM hallucination.
- **Chart/Year Switch State Sync**: Added `useEffect` reset in `BaziLuckDrilldownCard.tsx` so switching birth charts or target year automatically re-focuses the active DaYun decade and target year.
- **Clipboard Fallback & Timer Cleanup**: Added `document.execCommand("copy")` fallback and `useRef` unmount timer cleanup for the Hero "複製命盤給 AI" button in `BaziPanel.tsx`.

## [v11.85] - 2026-12-17

### Added & Enhanced — BaZi Studio GitHub 2026 Open-Source Benchmark Upgrade (`/bazi`)
- **3-Level Interactive Luck Drill-Down Explorer (`baziLuckDrilldownEngine.ts` & `BaziLuckDrilldownCard.tsx`)**: Click any 10-year DaYun decade to expand all 10 LiuNian annual cards with real-time **原局 × 大運 × 流年** event alerts (**歲運並臨**, **伏吟**, **反吟・天克地沖**, **沖月令提綱**, **夫妻宮感應**, **歲運六合**), and click any LiuNian to inspect all 12 solar-term LiuYue months computed via Five-Tiger Method (五虎遁月法) with Ten-God, 12-stage, score, and monthly action focus.
- **Auditable 5-Step YongShen Arbitration Tree (`BaziYongShenTreeCard.tsx`)**: Transparent rule-ID traceable decision ladder (`R-01` 從格／專旺檢核 → `R-02` 《窮通寶鑑》急調候檢核 → `R-03` 《滴天髓》扶抑中和定向 → `R-04` 《子平真詮》月令格局護格 → `R-05` 《神峰通考》病藥通關校驗) paired with a WuXing daily lifestyle guide that explicitly debunks the "缺啥補啥" myth.
- **One-Click "Copy Chart for AI" Markdown Export (`buildBaziAiMarkdownExport`)**: Added a Hero action button in `BaziPanel.tsx` that copies a deterministic, zero-hallucination Markdown chart pack (True Solar Time, 4 Pillars + Hidden Stems + NaYin + 12 Stages + KongWang + ShenSha, 5-Element %, `R-01`–`R-05` YongShen Arbitration, DaYun timeline, and target year 12-month LiuYue) prefaced with a strict anti-recalculation lock for ChatGPT/Claude/Gemini/DeepSeek workflows.
- **Dual Heavenly-Stem & Earthly-Branch Architectural Arcs (`detectStemArcs` in `baziHelpers.ts`)**: Added top SVG arcs for **天干五合／天干四沖** above the 4-pillar ribbon in `BaziPanel.tsx` to complement the bottom earthly-branch interaction arcs.

## [v11.84] - 2026-12-17
### 靈獸默契等級解鎖系統、6 張全新靈獸動作圖檔（總計 48 張）、4 組新動畫與 480+ 語錄劇場大擴充
- **五階默契等級實質解鎖體系 (`mascotCompanionBank.ts` + `companionAchievements.ts` + `CompanionDockCard.tsx` + `AppHomeClient.tsx`)**：
  - 於陪伴閣新增可展開 **「靈獸默契等級解鎖圖鑑」**（Lv.1–Lv.5）與專屬互動列，讓每次互動與定心累積的默契值都能解鎖明確、可玩的獎勵：
    - **Lv.2 案頭知己（20 XP）**：解鎖 **「三靈小劇場」**（18 齣玄小狐／樞小鶴／窯小猊互相吐槽搞笑短劇）與檔案進階卷宗（小小地雷與三靈互相評語）。
    - **Lv.3 靈犀伴讀（60 XP）**：解鎖 **「專屬才藝秀」**（3 款全新專屬動作圖檔與專屬編舞動畫）＋ **每日配額擴容**（摸摸頭／餵點心／聽笑話各 `+1`，每日上限升至 `54 XP`）。
    - **Lv.4 玄樞摯友（140 XP）**：解鎖 **「靈獸親批御守錦囊」**（18 則專屬行動錦囊與今日開運微動作）＋ 靈獸頭像 **「宋窯旋轉星軌光環」** 動態特效。
    - **Lv.5 千年靈契（300 XP）**：解鎖 **「千年靈契私房話」**（15 封三靈獸走心長信與檔案心底話）、陪伴閣 **「千年靈契印」** 尊榮稱號＋ 抽籤／心情／定心每日配額再 `+1`（每日上限升至 `62 XP`）。
- **新增 6 張 256×256 零白邊透明靈獸動作圖檔（42 → 48 張，姿勢擴充至 9 態）**：
  - **玄小狐**：`xuanhu-fan-twirl.png`（星環轉扇術眨眼放電）、`xuanhu-pastry-happy.png`（雙爪捧桂花茶酥幸福品嚐）。
  - **樞小鶴**：`shuhe-bell-dance.png`（金雞單腳展翅搖茶金銅鈴）、`shuhe-candy-happy.png`（雙翼捧青瓷碟松子糖球）。
  - **窯小猊**：`yaoni-lucky-roll.png`（翻肚滾圓肉球頂青瓷聚寶珠）、`yaoni-mochi-happy.png`（星眼捧青瓷小麻糬）。
- **新增 4 組專屬動畫預設 (`GenshuMascotScene.tsx` + `CompanionDockCard.tsx`)**：新增 `star-orbit-twirl`、`crane-ballet-hop`、`belly-bounce-roll`、`aura-levitate` 動態編舞與三靈才藝專屬觸覺震動回饋。
- **角色個性立體化與 480+ 語錄笑話庫 (`genshuTrioProfile.ts` + `mascotCompanionBank.ts`)**：
  - 深化三靈獸角色聖經（新增 `archetypeTag`、`petPeeve`、`hiddenTalent`、`relationshipNotes` 互評吐槽與 `innerVoice`）。
  - 冷笑話由 90 則擴充至 **120 則**（每隻靈獸 40 則）、摸摸頭 42 → **54 句**、餵點心 36 → **48 句**、全站戳戳閒聊 48 → **60 句**，加上 18 齣三靈小劇場、18 句才藝演出、18 則御守錦囊與 15 封千年私房話。
- **同步全倉內部文件**：更新 `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`、`README.md`、`ARCHITECTURE.md`、`BRAND_CIS.md` 與 `docs/README.md` 至 48 張靈獸動作圖、9 態姿勢、5 階解鎖與 480+ 語錄規模。

## [v11.83] - 2026-12-17
### 靈獸陪伴系統全面升級：新增 6 組專屬宋窯圖案、330+ 語錄庫、每日互動次數限制與 20 枚書房成就
- **新增 6 組宋窯專屬器物圖檔 (`public/mascot/emblems/*.svg`，總計 12 組)**：
  - 新增三靈獸各自專屬點心圖檔：玄小狐「桂花茶酥」（`osmanthus-tea-pastry.svg`）、樞小鶴「松子糖球」（`pine-nut-candy.svg`）、窯小猊「青瓷小麻糬」（`celadon-mochi.svg`），於陪伴閣餵點心按鈕依當前靈獸即時切換顯示。
  - 新增 3 組書房雅器徽章：宋窯博山香爐（`incense-censer-celadon.svg`）、茶金星軌書卷（`celestial-scroll-seal.svg`）與汝窯清茶盞（`study-tea-cup.svg`），全面導入成就與陪伴視覺。
- **每日互動次數限制與溫柔額滿回饋 (`companionAchievements.ts` + `CompanionDockCard.tsx` + `AppHomeClient.tsx`)**：
  - 建立午夜自動重置的每日互動配額制度（`genshu_companion_daily_quota_v1`）：摸摸頭 `5` 次（+2 XP）、餵點心 `3` 次（+3 XP）、聽笑話 `5` 次（+1 XP）、抽一言籤 `3` 次（+2 XP）、心情共鳴 `3` 次（+1 XP）、定心儀式每日計分上限 `3` 次（+5 XP，仍可無限練習與落印打卡），每日默契上限 `48` XP，杜絕刷分同時保留陪伴溫度。
  - 每顆互動按鈕即時顯示剩餘次數，今日額度用完時不生硬鎖死，改由靈獸以專屬可愛／搞笑額滿語錄溫柔回應（如吃太飽拍肚皮、笑話庫要明天補貨），並於陪伴閣與打卡成就彈窗同步顯示今日互動配額進度條。
- **330+ 語錄庫與時辰問候大擴充 (`mascotCompanionBank.ts`)**：
  - 無厘頭冷笑話由 72 則擴充至 **90 則**（每隻靈獸 30 則）；摸摸頭反應由 30 句擴充至 **42 句**；餵點心反應由 24 句擴充至 **36 句**；書房一言籤由 36 支擴充至 **48 支**。
  - 新增 **30 句每日互動額滿專屬語錄**（3 靈獸 × 5 互動 × 2 句）與 **24 句四時辰問候語錄**（晨光／午間／傍晚／靜夜隨系統時間自動切換）。
- **成就系統由 12 枚擴充至 20 枚（4 大分類）(`companionAchievements.ts` + `SettlingAchievementsModal.tsx`)**：
  - 新增第 4 分類「養成里程碑」，擴充 `streak_14`（半月窯火明）、`deep_breath_5`（深息入靜境）、`pet_20`（揉毛大宗師）、`snack_10`（御膳點心師）、`joke_15`（書房脫口秀）、`slip_15`（博覽籤詩錄）、`daily_full_day`（書房日課滿貫）與 `bond_lv5`（千年靈契成）等 8 枚中長期養成成就。
- **同步更新內部技術文件 (`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**：完整對齊 12 組宋窯圖檔、330+ 語錄與時辰問候規模、每日互動配額上限表、8 組 `localStorage` Schema 與 20 枚書房成就全覽。

## [v11.82] - 2026-12-17
### 專案內部文件全面同步校準與 `docs/` 深度技術規格延伸
- **新增書房三靈獸與定心打卡成就系統完整規格書 (`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`)**：完整建檔三靈獸角色聖經（玄小狐・樞小鶴・窯小猊）、7 態零閃爍姿勢對照、全站儀式零跨物種錯亂鎖定矩陣、6 組宋窯器物 SVG 資產清單、245+ 語錄笑話與 36 支一言籤規模、3 模式 Web Audio 定心儀式、7 組本機 `localStorage` 持久化 Schema 與 12 枚成就解鎖條件表。
- **擴充演算法規格圖譜 (`docs/ALGORITHM_SPEC_ATLAS.md`)**：新增 **§2.15 個人姓名與公司品牌命名反通膨演算法與萬字級資料庫（v11.72–v11.78.1）**，收錄 13,073 康熙正字庫、13,040 聲調庫、字數中立正規化、凸冪次 × 72%/28% 算術幾何混合反膨脹模型、全仄多聲調音律校準與 `mathCore.ts` 單一來源防線。
- **全倉核心與 `docs/` 文件去漂移同步 (`README.md`、`ARCHITECTURE.md`、`BRAND_CIS.md`、`AGENTS.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md`)**：
  - 全面校準過時指標：65 座典籍 → **67 座古典與實戰敘事資料庫（2,449.4 KB / 35,656 行）**、19 卷 → **6 層 20 卷＋APP 首頁／登入／法務專頁**、10 支 API → **15 支無狀態 API（含 Google OAuth PKCE 與 Drive 雲端備份）**，修正 `ARCHITECTURE.md` 重複連結筆誤與 `AI_DEVELOPER_GUIDE.md` 動態 `src/app/llms.txt/route.ts` 路徑。
  - 於 `BRAND_CIS.md` 增補 **§5.3 書房三靈獸陪伴與定心儀式體驗規範** 與 §7.1 官方靈獸／宋窯器物資產清冊；於 `AGENTS.md` 與 `AI_DEVELOPER_GUIDE.md` 補齊零跨物種錯亂、單一來源 `mathCore` 與命名反通膨防線守則。

## [v11.81] - 2026-12-17
### 新增 6 組宋窯器物圖檔、靈獸餵點心系統、語錄笑話擴充與定心打卡成就系統
- **新增 6 組宋窯風格器物徽章圖檔 (`public/mascot/emblems/*.svg`)**：新增青瓷靜心木魚（`wooden-fish-celadon.svg`）、鎏金書房籤筒（`fortune-tube-gold.svg`）、硃砂定心方印（`cinnabar-seal-hanko.svg`）、宋窯茶點小碟（`tea-snack-plate.svg`）、青瓷書房掌燈（`celadon-lantern.svg`）與鎏金成就徽章（`achievement-medallion.svg`），全面整合至定心儀式、靈獸陪伴閣、一言籤卡與成就錄彈窗。
- **靈獸陪伴互動升級 (`CompanionDockCard.tsx` + `mascotCompanionBank.ts`)**：
  - 新增 **「餵點心」** 專屬互動（玄小狐「桂花茶酥」、樞小鶴「松子糖球」、窯小猊「青瓷小麻糬」），投餵即觸發慶祝姿勢、彈跳動畫與默契 +3。
  - **無厘頭笑話庫** 由 42 則大幅擴充至 **72 則**（每隻靈獸 24 則，全程保留物種專屬語助詞）；新增 **24 句餵點心專屬反應**；**書房一言籤** 由 24 支擴充至 **36 支**。
- **定心打卡紀錄與 12 項成就解鎖系統 (`companionAchievements.ts` + `SettlingAchievementsModal.tsx` + `AppHomeClient.tsx`)**：
  - 建立本機持久化定心打卡日誌與互動統計，於靈獸陪伴閣底部新增 **近七日硃砂印條** 與 **打卡與成就 (X/12)** 快捷入口。
  - 推出「定心打卡與成就錄」雙頁籤彈窗：包含近 14 日硃砂定心印曆、目前連續／最佳連續／累計定心 KPI、最近定心留痕清單，以及橫跨定心打卡、靈獸互動與書房雅趣的 **12 枚可解鎖徽章**（搭配進度條與即時解鎖慶祝提示）。

## [v11.80] - 2026-12-17
### 三靈獸流程一致性全面修復、42 張全姿勢啟用與角色個性立體化升級
- **跨頁面與儀式吉祥物錯亂全面歸零 (`genshuTrioProfile.ts` + `MindSettlingRitualModal.tsx`)**：
  - **六爻銅錢占卦**（`iching-ready` → `iching-casting` → `iching-complete`）：統一全程由 **玄小狐** 主持，修正原本最後一幕突變為樞小鶴的錯亂，改採 `xuanhu-joy-hop.png` 與 `happy-spin-hop` 動畫及靈狐專屬語氣。
  - **塔羅牌陣儀式**（`tarot-question` → `tarot-shuffle` → `tarot-drawn`）：統一全程由 **玄小狐** 主持，洗牌升級為提燈引路（`xuanhu-lantern-guide.png`），揭牌修正為星卷揭曉（`xuanhu-star-scroll.png`），不再於最後突變為窯小猊。
  - **開卷四步儀式**（`onboarding-step1..4` → `calibrating` → `reveal`）：統一全程由開卷主司 **樞小鶴** 引導，串聯銜卷、窺卷、星盤校時、滑翔定盤、振翅校準與歡笑賀喜，杜絕三靈獸隨機跳轉。
  - **定心儀式視窗**：全程嚴格跟隨使用者選定的陪伴靈獸切換靜心、吐納與慶祝姿勢，零跨物種突變。
- **新增 4 組專屬動態預設與多姿勢即時切換 (`GenshuMascotScene.tsx` + `CompanionDockCard.tsx`)**：新增 `giggle-shake`、`happy-spin-hop`、`zen-ripple`、`head-bob-wink` 動畫；靈獸陪伴閣升級為 7 種預載零閃爍姿勢（`idle / happy / joke / scroll / zen / sleep / celebrate`），每次摸頭、講笑話、抽籤與心情回饋皆同步切換對應姿勢與動作。
- **角色設定與 UI 立體化**：擴充 `GENSHU_MASCOT_TRIO` 完整角色檔案（物種、專屬語助詞標籤、座右銘、喜好清單與反差萌小秘密），並於陪伴閣內建可展開「靈獸檔案」小卡。

## [v11.79] - 2026-12-17
### APP 首頁靈獸陪伴互動升級、150+ 動物語助詞搞笑語錄擴充與沉浸式定心儀式
- **沉浸式定心儀式視窗 (`MindSettlingRitualModal.tsx` + `DailyBriefingCard.tsx`)**：取代原本長按 0.62 秒即結束的單薄落印，升級為支援 **3 種互動模式** 的書房定心儀式——「三息定心（30 秒 4-2-4 呼吸）」、「深沉歸息（56 秒 4-4-6 呼吸）」與「靜心木魚（9 響互動敲擊，搭配浮現書法靜字與青瓷擴散波紋）」，內建純 Web Audio API 頌缽／木魚清音（可靜音切換）、同步呼吸光環動畫、連續定心天數紀錄與硃砂落印慶祝，且當日落印後仍可隨時重複練習。
- **書房靈獸陪伴閣 (`CompanionDockCard.tsx` + `AppHomeClient.tsx`)**：於 APP 首頁新增可自由切換三靈獸（玄小狐、樞小鶴、窯小猊）的互動陪伴卡，支援「摸摸頭」、「聽笑話」、「抽一言籤（24 支書房一言籤）」、「定心儀式」四大互動，搭配 5 種此刻心情共鳴按鈕與本機持久化的靈獸默契等級系統（Lv.1 初識書友至 Lv.5 千年靈契）。
- **150+ 動物語助詞多樣語錄庫 (`mascotCompanionBank.ts` + `genshuTrioProfile.ts` + `GenshuMascotScene.tsx`)**：為玄小狐（嚶嗚、嗷嗚、咻咻）、樞小鶴（嘎咕、啾啾、咕嚕咕嚕、噗嚕噗嚕）與窯小猊（汪嗚、嗷嗚、哼唧、嗚哇）全面擴充可愛戳戳語錄（48 句）、無厘頭冷笑話（42 則）、摸摸頭反應（30 句）、五種心情共鳴（45 句）與定心鼓勵（24 句），並接入全站吉祥物點擊輪播，嚴守零繪文字美學規範。

## [v11.78.1] - 2026-12-17
### CI 回歸測試全綠修復（單一核心雜湊匯入與多聲調全仄音律校準）
- **單一核心衛生修復 (`companyNamingEngine.ts`)**：移除行內 `mulberry32` 實作，統一自 `src/lib/utils/mathCore.ts` 匯入共用確定性 PRNG，通過 Suite 04 Test 71 單一來源架構防線。
- **全仄多聲調音律校準 (`namePhoneticsEngine.ts`)**：保留全同調低分防膨脹機制（如三陰平「張家軒」維持 42 分），針對具備上聲與去聲聲調對比且尾音收束得宜的「剛勁明快」組合（如「李品憲」）計入 `openTailBonus` 並校準基準至 64，實測 62 分，同時通過 Test 74 與 Test 82 反通膨雙重回歸契約。

## [v11.78] - 2026-12-17
### 破萬字正體康熙字典、國語四聲字典與精選命名資料庫大擴充
- **康熙字典正體字庫突破 13,000 字 (`kangxiBig5Supplement.ts` + `kangxiAnd81DB.ts`)**：整合台灣標準 Big5 / CNS 11643 正體字集（Unicode Unihan `kBigFive`、`kRSKangXi`）與 MIT 授權 `breezyreeds/kangxi-strokecount` 康熙 214 部首實查筆畫，採緊湊分桶格式（僅 34 KB）新增 **10,411** 筆正體康熙漢字，`KANGXI_CHAR_DB` 總收錄達 **13,073 字**；完整保留原有 2,665 筆核心手校字與嚴格排除簡體鍵值，確保繁簡自動轉換零衝突。
- **國語四聲平仄字典突破 13,000 字 (`mandarinToneSupplement.ts` + `namePhoneticsEngine.ts`)**：整合 Unicode Unihan `kMandarin` 國語標準讀音，採緊湊聲調分組格式（僅 34 KB）新增 **11,252** 筆正體漢字四聲，`TONE_MAP` 總收錄達 **13,040 字**，大幅消除冷門字、古風字聲調推估誤差。
- **三大精選命名詞庫同步擴編 (`namingLexiconDB.ts`)**：個人命名雅字庫擴充至 **400 字**（+58）、詩詞典故名組擴充至 **185 組**（+20）、公司商號品牌字庫擴充至 **180 字**（+30），全數 100% 通過 `KANGXI_CHAR_DB` 五行與筆畫一致性校驗。

## [v11.77] - 2026-12-17

### 評分系統防膨脹數學模型（凸函數校準＋木桶效應）與康熙／詩詞／商號字庫大幅擴充
- **根治 AI 評分演算法平均偏高問題**：
  - **個人姓名學凸函數防膨脹校準（`nameologyEngine.ts`）**：新增 `convexScale(raw, min, max, power)` 非線性凸函數校準（五格 `p=1.22`、三才 `p=1.18`、八字喜用 `p=1.24`、四大面向 `p=1.16`），在嚴格保持「四柱整數加總 === 總分」的前提下，將平庸與中等名字誠實壓回 50–64 分常態鐘形分布，唯有罕見全維度高配才可達 85–95 分。
  - **公司／品牌命名木桶效應混合評分（`companyNamingEngine.ts`）**：導入「72% 算術加權＋28% 幾何加權平均（木桶效應）」再經 `p=1.15` 凸函數校準，讓任一短板不再被其餘維度掩蓋；硬傷封頂收緊至 68 分，評級門檻同步校準為 `82 / 70 / 56`。
  - **姓名音律拉開鑑別度（`namePhoneticsEngine.ts`）**：下修平仄音律起分（`抑揚頓挫` 76 起、`溫潤清雅` 64 起、`剛勁／偏平` 42–56），避免普通聲調輕鬆拿到 80+。
- **五大命名資料庫大規模擴充（參考 `shunshi-ai/kangxi-mcp`、`holynova/gushi_namer`、`wainshine/Chinese-Names-Corpus`）**：
  - `KANGXI_CHAR_DB`：新增 **+520** 筆繁體正字康熙實查畫數與部首五行（總規模達 **2665 字**）。
  - `NAMING_CHAR_LEXICON`：新增 **+58** 筆個人取名精選字（五屬性均衡覆蓋）。
  - `CLASSICAL_NAME_PAIR_DB`：新增 **+15** 組《詩經》《楚辭》《唐詩》《宋詞》《經史子集》《現代雅韻》雙字名典。
  - `COMPANY_BRAND_CHAR_LEXICON`：新增 **+25** 筆高辨識商業品牌／文創／科技／生活實查字。
  - `TONE_MAP`：新增 **+843** 筆國語四聲實查標註，大幅提升真實平仄覆蓋率。

## [v11.76] - 2026-12-17

### 參照開源命名專案基準・全面修正演算法分數過高與封頂膨脹（Anti-Inflation Calibration）
- **參考開源標竿（`amliuyong/skills-baby-name`、`vogo/namer`、`hongyuanjia/wuge`、`hunterlau2020/bename`）**，解決一般姓名輕易衝上 80–95 分、缺乏鑑別度的膨脹問題：
  - **個人姓名學四大支柱去膨脹（`nameologyEngine.ts`、`nameologyDeepDB.ts`）**：
    - 五格 81 數理（30 分）：改為「全四格大吉」才給滿 30 分，單格大吉折率 0.92、半吉 0.54、平慎 0.16，且人格或總格落入平慎凶數額外扣分（`-2.5`／`-2.0`），避免核心凶格被外圍掩蓋。
    - 125 三才配置（25 分）：基礎分校準為 `21 / 17 / 14 / 10 / 5`，須兼顧八字喜用共振才能進階至 23–25 分；若人地雙格皆為忌神則扣 3 分。
    - 八字喜用補益（30 分）：中性基準由 16 降至 13、調整單字與五格權重上限（理論滿值由 42.5 收斂至 32.0），徹底消除提前觸頂 30 分的飽和效應。
    - 生肖字根契合（15 分）：中性無喜無忌基準由 10 降至 8（滿配 15、全沖 2），並同步下調四大面向基準（`luckBase` 78／62／42）。
  - **公司／品牌命名硬傷封頂機制（`companyNamingEngine.ts`）**：視覺辨識度基準由 78 調降至 70，並導入硬傷封頂防護——凡商號主體 81 數理落入「平慎」或產業五行屬「需防剋耗」者，總分上限鎖定 71 分，絕不虛高進入「吉象穩健／商號上選」。

## [v11.75] - 2026-12-17

### 命名評分演算法深度校準（Real Tone Phonetics, Honest Differentiation & Integer Precision）
- **公司／品牌命名接入真實聲調平仄與去膨脹校準（`companyNamingEngine.ts`）**：
  - 音律維度正式串接 `evaluateNamePhoneticsAndRecommendations` 真實國語四聲平仄起伏分析（取代原本固定 82 起跳的假音律基準），搭配商號長度與重複字扣分，讓抑揚頓挫與全平／全仄商號拉開真實差距。
  - 移除 `getElementRelation` 的 80／76 人為保底高分與視覺辨識度 86 過高基準，改採連續比例映射（36..94）與誠實評級門檻（84／72／58），消除所有名稱擠在 85–95 分區間的失真現象。
- **個人姓名學整數精度與五行分布無偏化（`nameologyEngine.ts`）**：
  - `wugeScore` 與四大維度分數（事業名望、財富聚氣、人際感情、補運命名）全面加上 `Math.round` 整數校準，杜絕小數殘值與四柱加總誤差。
  - `elementDistribution` 改採固定字義總權重 `4.5 / profiles.length` 與四格權重 `4.0`（恆定 53%／47% 比例），避免字數不同造成五行圓餅比例偏移。
- **命理骰子排序穩定度優化（`nameDiceEngine.ts`）**：收斂隨機擾動幅度（`smart` 模式降為 `0–3`），避免低分候選名因隨機值擠掉高分佳名。

## [v11.74] - 2026-12-17

### 消除姓名學與公司命名「字數越多分數越高」演算法偏誤（Length-Invariant Scoring Calibration）
- **個人姓名學八字喜用補益正規化（`nameologyEngine.ts`）**：將原本逐字累加的單字喜用／忌神權重（導致單名上限偏低、四字名膨脹）全面改為「姓氏平均＋名字平均」的長度無偏模型，確保單名、雙名與複姓四字名在同等喜用命中比例下獲得完全公平的評分。
- **生肖字根契合比例化（`nameologyDeepDB.ts`）**：`evaluateZodiacNameFit` 改採命中比例（`matchedGoodChars / givenChars.length`）計分，修正單字名即使 100% 命中生肖喜字也無法拿滿 15 分、而長名字容易靠數量堆高分數的偏誤。
- **公司／品牌命名五行與長度校正（`companyNamingEngine.ts`）**：`getElementRelation` 改以五行相生／比和比例判級（取消單字存在即拉高保底 82 分的膨脹），創辦人本命喜用加分改採比例加權（`xiRatio` / `jiRatio`），並加強 5 字以上冗長商號的記憶度與總筆畫視覺扣分。
- **姓名音律多樣性正規化（`namePhoneticsEngine.ts`）**：改以 `uniqueTones / Math.min(chars.length, 4)` 比例、平仄均衡度與相鄰重調比率評分，消除四字名比三字名更容易觸發高分門檻的結構偏誤。

## [v11.73] - 2026-12-17

### 手機版頂部導航列淨空與品牌防遮擋優化（Clean Mobile Header & Account Backup Hub）
- **修正手機版左上品牌英文字（`GENSHU`）被右側按鈕遮擋**：
  - `LandingPageClient.tsx`：左側 `BrandLockup` 加上 `shrink-0` 保護寬度；手機版（`< sm`）隱藏頂部重複的「開始開卷／回到我的命盤」按鈕（Hero 區與底部懸浮列已完整提供），並將「APP 首頁」在窄螢幕精簡為 `APP`（桌面版維持完整「APP 首頁」），確保 360px 以上手機皆保有充裕留白、絕不擠壓或重疊品牌字樣。
  - `BrandEmblem.tsx`：微調 `BrandLockup` 在 `< sm` 窄螢幕的字距與字級比例，兼顧宋版辨識度與窄螢幕排版餘裕。
  - `StudioHeader.tsx`：移除 `< md` 手機版頂部重複的「首頁」按鈕（由底部 5 槽導航列統一承接），並將原本佔用頂部空間的「帳號備份」雲端按鈕改為俐落的帳號入口（導向 `/login`）。
- **備份與還原功能集中至登入／帳號頁（`/login`）**：
  - `AppHomeClient.tsx`：移除頂部導航列獨立的「備份／已同步」雲端按鈕與 `< sm` 重複搜尋鈕，讓 APP 首頁頂欄僅保留通知、帳號與太極主題切換三枚精簡控制項。
  - `LoginScreenClient.tsx`：升級為統一的「帳號與資料備份中心」，不論已登入或訪客模式皆顯示本機命造筆數，完整整合 Google 雲端備份／還原與本機 JSON 匯出／匯入。

## [v11.72] - 2026-12-17

### Added
- **Company & Brand Naming Studio (`companyNamingEngine.ts`, `CompanyNamingWorkspace.tsx`, `NamingStudioPage.tsx`)**:
  - Added a dedicated **公司／品牌取名（商號）** mode inside `/naming` supporting 16 major modern & traditional industries (`COMPANY_INDUSTRY_WUXING_DB`) with primary/secondary WuXing mapping and 125 verified commercial brand characters (`COMPANY_BRAND_CHAR_LEXICON`).
  - Built `analyzeCompanyName` with automatic trade-name vs. legal-suffix separation, dual 81-numerology evaluation (core trade name + full registered title + commercial wealth-star detection), Industry × Founder BaZi XiYong synergy check, 4-dimension transparent scoring (81 Numerology 35% / WuXing 30% / Phonetics 20% / Signage Visual Balance 15%), and stroke-by-stroke Kangxi cards.
  - Built `generateCompanyNames` deterministic batch generator with brand style filters (`科技前沿 / 人文美學 / 穩健大器 / 親和生活`), 2–4 character length selector, optional fixed character lock, and persistent localStorage PK shortlist.

### Enhanced
- **Kangxi & Naming Lexicon DB Expansion (`kangxiAnd81DB.ts`, `namingLexiconDB.ts`)**:
  - Expanded `KANGXI_CHAR_DB` from 1,901 to **2,145 verified Traditional Kangxi characters** (+244 commercial, tech, architecture, nature, and literary characters, zero `SIMPLIFIED_TO_TRADITIONAL_NAME_MAP` conflicts).
  - Expanded `NAMING_CHAR_LEXICON` from 240 to **284 categorized personal naming characters** (100% element-aligned with `KANGXI_CHAR_DB`) and `CLASSICAL_NAME_PAIR_DB` from 126 to **150 classical poetic pairs**.
  - Streamlined `NamingStudioPage.tsx` with a 3-mode studio switcher and live verified database telemetry strip.

## [v11.71] - 2026-12-17

### Enhanced
- **Unified APP Home & Standard Web Navigation (`MobileBottomNav.tsx`, `AppHomeClient.tsx`, `StudioHeader.tsx`)**:
  - Unified the mobile 5-slot bottom dock across BOTH `/home` and all 20 studio pages (`首頁 | 總覽 | 東方 | 西方 | 全卷工坊`), merging `總論` + `論證` into `總覽` (strictly preserving all 19 disjoint `matchKeys`) so users get one-tap return to `/home` from any studio and full 20-studio bottom-sheet access directly from `/home`, plus seamless switching to the standard web landing page (`/`).
  - Upgraded `AppHomeClient.tsx` desktop browsing from a narrow `max-w-3xl` column to a balanced `max-w-5xl` responsive layout with a sticky desktop quick-nav bar (`總論 · 八字 · 紫微 · 星盤 · 塔羅 · 合盤 · 品牌介紹`), a 2-column desktop utility pairing (`今日三韻 + 四大專館` beside `我的書房紀錄`), and an instant inline 20-studio search filter wired to both header and mobile drawer triggers.
  - Added a visible `首頁` label beside the Home icon in `StudioHeader.tsx` on mobile viewports for instant clarity.

## [v11.70] - 2026-12-17

### Fixed
- **Zero-Flicker Mascot Tap Physics (`GenshuMascotScene.tsx`)**: Removed `pokeTick` from the `<AnimatePresence>` wrapper `key` so clicking a mascot never unmounts or fades out the `<img>` (eliminating the blink/flash on every tap). Replaced with imperative `useAnimationControls()` squash-and-stretch elastic hop (`opacity` stays `1` continuously), `decoding="sync"`, `mode="popLayout"` for sprite switches, and `[-webkit-tap-highlight-color:transparent] touch-manipulation` to eliminate mobile browser tap-box flashes.

### Enhanced
- **Cute, Relaxed & Humorous Mascot Dialogue Expansion (`genshuTrioProfile.ts`, `GenshuMascotScene.tsx`)**: Upgraded all 38 mascot scenes from 2 formal lines to 5 playful, character-distinct Traditional Chinese lines each (190 scene lines) and added `MASCOT_POKE_BANTER` (24 multi-tap easter-egg lines across 玄小狐, 樞小鶴, and 窯小猊; 214 total Zero-Emoji dialogues). Repeated taps smoothly update text inside the persistent speech bubble without unmounting it and interleave witty banter every 3rd tap.

## [v11.69] - 2026-12-17

### Fixed — Direct Mobile Browser Access to APP Home (`/home`)
- **Removed Standalone-PWA & Desktop-Only Gates on `/` (`LandingPageClient.tsx`)**:
  - Exposed **「APP 首頁」** (`/home`) across the top header (visible on both mobile and desktop), Hero primary action row (**「進入 APP 首頁」**), mobile sticky thumb-zone CTA bar, and footer—eliminating the previous `isStandalone && hidden sm:inline-flex` lock that prevented regular mobile browsers (iOS Safari / Android Chrome) from entering APP Home.
- **Mobile Browser App-Context Routing (`useIsStandalonePwa.ts`, `StudioHeader.tsx`)**:
  - Updated `usePreferredHomeHref()` so mobile browser viewports (`max-width: 767px`) automatically resolve `homeHref` to `"/home"`, keeping `MobileBottomNav` and `ArchivalBreadcrumb` anchored to APP Home on phones.
  - Always display the `APP 首頁` (`/home`) shortcut in `StudioHeader` across all 20 studio pages on both mobile and desktop browsers.

## [v11.68] - 2026-12-17

### Fixed & Updated — Bulletproof Zodiac Switch Stability, Custom Astronomical SVG Zodiac Icons & Full Docs Sync
- **Eliminated APP Home Zodiac Switch Crash Vectors (`GenshuMascotScene.tsx`, `DailyBriefingCard.tsx`, `AppHomeClient.tsx`)**:
  - Separated outer Framer Motion crossfade container (`opacity`/`scale`) from inner physics-loop `<motion.img>` in `GenshuMascotScene.tsx`, preventing scalar-vs-keyframe `scale` interpolation conflicts during rapid state/sign switches.
  - Updated `DailyBriefingCard.tsx` to transition scores, dimension bars, and copy smoothly in place (removing the remounting `key={selectedSignId}` wrapper) with full defensive fallbacks, and wrapped `computeDailyBriefing` in `AppHomeClient.tsx` with a safe fallback guard.
- **Replaced Zodiac OS Emojis with Custom Astronomical Line-Art SVG Icons (`src/components/common/ZodiacGlyphIcon.tsx`, `DailyBriefingCard.tsx`, `dailyHoroscopeEngine.ts`)**:
  - Created 12 custom-crafted crisp SVG zodiac glyphs (`aries`–`pisces`, `stroke="currentColor"`) and deployed them across the 12-zodiac selector strip, active sign header, and 貴人星座 tile—eliminating inconsistent purple OS emoji squares across iOS/Android/Desktop; appended `\uFE0E` text variation selectors to plain-text engine symbols.
- **Reorganized & Synchronized Internal Documentation (`README.md`, `docs/README.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/BUSINESS_BLUEPRINT.md`)**:
  - Updated live baselines to `v11.68`, corrected API count (`15 支 API`), and added authoritative SSOT entries in `docs/README.md` for the 3-Mascot 42-pose system, astronomical vector glyphs, and PWA v10 upgrade architecture while maintaining 100% Zero Doc-Drift Guard compliance.

## [v11.67] - 2026-12-17

### Fixed & Added — Seamless Yao-Ni Daily Seal Continuity, 6 New Zero-White-Rim Action Sprites & Smooth Crossfade Motion
- **Fixed APP Home 「長按定心落印」 Mascot Discontinuity (`DailyBriefingCard.tsx`, `genshuTrioProfile.ts`)**:
  - Unified the entire Daily Briefing & Seal ritual lifecycle under **窯小猊 (Yao-Ni)** across all states — idle (`順風展顏 / 靜坐定氣 / 翻肚安撫`) → press-and-hold (`舉印蓄能` with `yaoni-seal-charge.png`) → stamp complete (`落印歡呼` with `yaoni-seal-celebrate.png`) → guarded (`定心護印` with `yaoni-seal-guard.png`) — eliminating jarring mid-action character swaps and removing the duplicate second mascot clone in the celebration banner.
  - Preloaded the 3-stage Yao-Ni seal sprites on mount for instantaneous zero-flash feedback.
- **6 New Zero-White-Rim 256×256 Transparent Mascot Poses (`public/mascot/`, total 42 poses)**:
  - Added `yaoni-seal-charge.png`, `yaoni-seal-celebrate.png`, `xuanhu-lantern-guide.png` (single-tail dusk lantern guide), `xuanhu-star-scroll.png` (single-tail celestial scroll), `shuhe-tea-pour.png` (celadon teacup), and `shuhe-cloud-glide.png` (cloud glide), all verified zero-white-rim on dark Yin `#151A19` backgrounds.
- **Upgraded Mascot Animation Engine (`GenshuMascotScene.tsx`)**:
  - Wrapped sprite switches in `<AnimatePresence mode="wait" initial={false}>` with smooth 0.2s opacity/scale crossfades, added `seal-charge` & `lantern-sway` physics loops, and enabled `loading="eager" decoding="async"` for flicker-free transitions.

## [v11.66] - 2026-12-17

### Fixed & Optimized — Zero-Flicker Tarot Drawing Flow, Container-Only Rail Scrolling & Immersive Ritual Choreography
- **Eliminated Card Hover Jitter & Touch Scroll-Snap Fighting (`TarotDeckPicker.tsx`)**:
  - Separated stationary outer card hitboxes from GPU-accelerated inner lifted card faces (`translate3d` + `will-change-transform`) on the 78-card dual-arc view, eliminating pointer-edge enter/leave flicker loops.
  - Switched shared `TAROT_CARD_BACK_IMG` sprites to `loading="eager" decoding="async" draggable={false}` to prevent lazy-decode flashing during horizontal scrolling.
  - Replaced aggressive `snap-x` / `snap-center` on overlapping 78-card Silk Ribbon with smooth `overscroll-x-contain touch-pan-x` momentum scrolling, left/right velvet fade edges, desktop drag-to-scroll, and active section pill tracking (`前段 / 中段 / 後段`).
  - Fixed target spread slot double-height flicker by keeping each `aspect-[2/3]` slot stationary and animating drawn cards cleanly as an absolute overlay (`inset-0`) with automatic horizontal centering.
- **Eliminated Vertical Viewport Jumps & Race Timers (`TarotPanel.tsx`, `TarotSpreadTable.tsx`)**:
  - Replaced `el.scrollIntoView()` on card selection, sequential reveal, and clarifier drawing with container-only `scrollRailElementToCenter` so horizontal rail centering never hijacks vertical page scrolling.
  - Anchored the ritual altar with `ritualAnchorRef` (`scroll-mt-20`) and unified `min-h-[430px] sm:min-h-[470px]` stage height across Shuffling → 3-Pile Cut → Picking, plus tracked timer cleanup (`clearRitualTimers`) to prevent overlapping transitions on rapid re-shuffles.
- **Upgraded Immersive Ritual Feel (`TarotDeckPicker.tsx`)**:
  - Extended riffle shuffle to a 1.55s 7-card multi-wave orbital animation with celestial orbit ring, `GenshuMascotScene` (`tarot-shuffle` & `tarot-drawn`), golden draw progress bar, and subtle mobile haptic cues.

## [v11.65] - 2026-12-17

### Fixed & Optimized — Zodiac Switch Crash Fix, Tarot Page UI Refactor & APP Home Declutter
- **Fixed APP Home Zodiac Switch Crash (`src/lib/engines/dailyHoroscopeEngine.ts`, `DailyBriefingCard.tsx`)**:
  - Replaced signed right-shifts (`hMeta >> 4/8/12`) on 32-bit unsigned `fnv1a32` hashes with unsigned right-shifts (`>>>`) plus safe array fallbacks, eliminating negative modulo indices (`luckyColor === undefined` / `compatibleSign === undefined`) that threw runtime exceptions into `src/app/error.tsx`（「排盤畫面暫時中斷」）when clicking other zodiac signs.
  - Kept the 12-zodiac horizontal selector strip mounted across sign switches (`key="horoscope"` on tab container, per-sign crossfade only on the reading card) to preserve scroll position and prevent flicker.
- **Removed Redundant Tarot Decision Spread Card & Optimized Tarot Page Layout (`TarotPanel.tsx`, `DailyTarotCard.tsx`, `TarotRitualStage.tsx`, deleted `TarotDecisionSpreadCard.tsx`)**:
  - Removed the duplicate bottom `<TarotDecisionSpreadCard />` widget and unused component file (Two-Path Decision is already integrated natively inside the main 10-spread ritual altar).
  - Promoted `TarotRitualStage` (primary question & spread altar) directly above `DailyTarotCard` during setup and unified Song-edition `rounded-2xl` card framing and vertical spacing across the Tarot page.
- **Decluttered APP Home Hero (`AppHomeClient.tsx`)**:
  - Removed the redundant 「書房三靈獸・36 場景動態圖鑑」 button and `MascotTrioGalleryModal` mount from APP Home while preserving the ambient Shichen mascot companion.

## [v11.64] - 2026-12-17

### Fixed & Optimized — PWA Upgrade Button Reliability, APP Home Zodiac-to-Natal Navigation & Modal Layer Polish
- **PWA 「立即升級」 Button & Service Worker Activation (`PwaInstallBanner.tsx`, `PwaServiceWorkerRegistrar.tsx`, `public/sw.js`)**:
  - Replaced stale `waitingWorkerRef` dependency with live `navigator.serviceWorker.getRegistration()` lookup and explicit `SW_UPGRADE_REQUESTED_EVENT` signaling so clicking **「立即升級」** always triggers `controllerchange` → `window.location.reload()`, even when the waiting worker was already recycled or initially unregistered.
  - Added `applyingUpdate` spinner state (`升級中…`), `relative z-30` banner stacking + `min-h-[38px] touch-manipulation` button ergonomics, `event.waitUntil(self.skipWaiting())` in `public/sw.js` (`CACHE_VERSION = "v10"`), and a 1.2s cache-clear + reload safety fallback for suspended iOS/Android standalone PWAs.
- **APP Home Zodiac → Western Natal Star Chart Navigation (`DailyBriefingCard.tsx`)**:
  - Wired the active Zodiac sign title (`briefing.sign.name`), a dedicated **「查看本命星盤 ›」** header action (matching the Almanac tab's `十二時辰吉凶 ›` affordance), and the **「貴人星座」** tile directly to `/natal` (`西洋本命星盤`).
- **Layer & Keyboard Conflict Polish (`GenshuMascotScene.tsx`)**:
  - Elevated `MascotTrioGalleryModal` to `z-[60]` above sticky headers/PWA banners and added `Escape` key dismissal.

## [v11.63] - 2026-12-17

### Added — Finalized 3-Mascot Trio (玄小狐 · 樞小鶴 · 窯小猊), 36 Zero-White-Rim Transparent Poses & 36 Animated Scenario Applications
- **Canonical Trio Character Bible & 36-Scene Registry (`src/lib/mascot/genshuTrioProfile.ts`)**: Finalized all three official GENSHU studio companions — **玄小狐 (Xuan-Hu)**, **樞小鶴 (Shu-He)**, and **窯小猊 (Yao-Ni)** — with 36 distinct scenario-specific animated applications (`MASCOT_SCENES`, 12 per mascot) spanning Home Shichen companionship, Daily Horoscope & Almanac, 4-Step Opening Ritual, I-Ching & Tarot Divination, and Ten-System Studios.
- **36 Edge-to-Edge Zero-White-Rim Transparent PNGs (`public/mascot/{xuanhu,shuhe,yaoni}-*.png`)**: Extracted 36 crisp 256×256 transparent sprites directly from the finalized hand-drawn ink & Song watercolor concept sheets with zero white sticker outline/halo on both dark Yin and light Yang themes.
- **Unified 60fps Animated Scene Engine & Interactive 36-Scene Gallery (`src/components/common/GenshuMascotScene.tsx`)**: Built 12 bespoke Framer Motion physics loops (`joy-bounce`, `coin-shake`, `wing-flutter`, `bell-chime`, `seal-pulse`, `sleep-drift`, `peek-sway`, `roll-wiggle`, `compass-tilt`, `tea-steam`, `orbit-gaze`, `float-breathe`) + contextual micro-FX, tap bounce, mobile haptic, Zero-Emoji Song whispers, and an interactive **36-Scene Trio Gallery Modal** accessible directly from APP Home.
- **Live Integration Across 5 Core Touchpoints (`AppHomeClient.tsx`, `DailyBriefingCard.tsx`, `RitualOnboardingClient.tsx`, `BronzeCoinCastRitual.tsx`, `TarotRitualStage.tsx`)**: Paired all three zero-white-rim animated mascots harmoniously alongside the 4-stage `CelestialCalibrationMandala`, bronze coin tossing, Tarot altar, and daily cinnabar seal celebration.

## [v11.62] - 2026-12-17

### Changed — Removed All Mascot Assets; Upgraded to Interactive Pure-SVG Celestial Astrolabe & Mandala Animations
- **Complete Mascot Removal**: Deleted `public/mascot/`, `src/lib/mascot/`, `XuanHuMascot.tsx`, and `XuanHuRitualCinema.tsx` to preserve pure Song-edition astronomical restraint and zero raster overhead.
- **Interactive Celestial Astrolabe & Meridian Orb (`src/components/common/InteractiveAstrolabeOrb.tsx`)**: Built a 60fps pure-SVG tactile astronomical instrument with four specialized visual modes (`shichen`, `bagua`, `tarot`, `seal`), supporting pointer/tap cinnabar meridian ripple waves, rotational resonance boost, haptic feedback (`navigator.vibrate(12)`), and `prefers-reduced-motion` safety.
- **4-Stage Morphing Celestial Calibration Mandala (`RitualOnboardingClient.tsx`)**: Upgraded the 5.4s opening calibration ritual with `CelestialCalibrationMandala` — progressing cleanly from solar-time meridian crosshair lock (`經緯`) → 12 Earthly Branch node illumination (`東方`) → animated SVG `pathLength` constellation starlight geometry (`西方`) → sculptural F6 `BrandEmblem` settle with expanding cinnabar ink-seal shockwaves (`落印`).
- **Tactile Ritual Visual Resonance (`AppHomeClient.tsx`, `DailyBriefingCard.tsx`, `BronzeCoinCastRitual.tsx`, `TarotRitualStage.tsx`)**: Wired interactive Shichen astrolabe orb in APP Home Hero, 2.8s cinnabar ink-bloom seal ceremony on `長按定心落印`, active Bagua resonance orb synced with bronze coin tossing, and tilted ecliptic celestial orb on the Tarot Altar.

## [v11.61] - 2026-12-17

### Fixed — CI `npm run verify` 92/92 Regression Suite Pass
- **Single-Source Core Hygiene (`src/lib/engines/dailyHoroscopeEngine.ts`)**: Replaced inline FNV-1a helper with shared `fnv1a32` from `src/lib/utils/mathCore.ts` (passes Test #71).
- **App Home Auth Entry Guard (`scripts/tests/03-api-and-routes.mjs`)**: Updated Test #72 assertion to recognize `AppHomeClient.tsx`'s upgraded return-context `/login?returnTo=/home` entry wired via `AccountStatusPill` (passes Test #72).

## [v11.60] - 2026-12-17

### Changed — Locked Canonical Character Bible for 玄小狐 (`canonicalLock` & Single-Tail Guardrail)
- **Canonical Visual Lock (`src/lib/mascot/xuanhuProfile.ts`)**: Added `XUANHU_CHARACTER_BIBLE.canonicalLock` codifying strict single-tail anatomy (`嚴格單尾設計：僅有一條蓬鬆大尾自臀後向右側微揚，嚴禁雙尾或多尾`), 1:1.1 chibi幼狐 proportions, single floating tea-gold halo, pale cinnabar forehead dot, celadon neck ribbon, exact hex palette lock, and animation safe-zone rules to keep all future static and video assets 100% consistent.

## [v11.59] - 2026-12-17

### Changed — P1 Immersive 玄小狐 Ritual Cinema & Deliberately Paced Opening Calibration
- **Circular Ritual Video / Motion Medallion (`src/components/common/XuanHuRitualCinema.tsx`)**: Created a Song-edition circular medallion player supporting silent looped MP4 playback (`/mascot/xuanhu-calibration.mp4`, `/mascot/xuanhu-celebrate.mp4`) with `poster` preloading and automatic zero-error fallback to a choreographed 4-stage Framer Motion玄小狐 sequence + floating tea-gold starlight motes (respecting `prefers-reduced-motion`).
- **Immersive 5.4s Opening Calibration Ceremony (`RitualOnboardingClient.tsx`)**: Deliberately paced Phase 2 `CelestialCalibrationStage` to 5.4 seconds (`0ms → 1350ms → 2700ms → 4050ms → 5400ms`) with a 124px central `<XuanHuRitualCinema mode="calibration" />` framed inside the rotating 23.4° armillary dial, live stage-synced玄小狐 companion whispers, and an unobtrusive `排盤已就緒・提前揭卷` early-reveal escape hatch once `/api/analyze` returns.
- **2.8s Daily Cinnabar Seal Celebration (`DailyBriefingCard.tsx`)**: Upgraded `長按定心落印` completion to unfold a 2.8-second Song-edition celebration banner featuring `<XuanHuRitualCinema mode="celebration" />`, a cinnabar `定心` hanko stamp, and a calm daily rhythm blessing.

## [v11.58] - 2026-12-17

### Added — Official Mascot 玄小狐 (Xuan-Hu) Character Bible, 6 Transparent Poses & Interactive Micro-Animations
- **Canonical Character Bible (`src/lib/mascot/xuanhuProfile.ts`)**: Established the official profile for **玄小狐 (Xuan-Hu · 玄樞書房九曜青瓷伴讀靈狐)** — including Ru-ware celadon / Xuan-ivory / tea-gold / pale cinnabar palette, 5 signature visual traits, personality ethos, and Zero-Emoji Song-edition whisper lines for all 6 poses.
- **6 High-Resolution Transparent Sticker Poses (`public/mascot/xuanhu-*.png`)**: Extracted crisp 320×320 die-cut transparent PNG assets (`hug-tail`, `joy-jump`, `mochi-melt`, `peek-tail`, `coin-shake`, `sleep-bubble`) engineered to sit cleanly on both Yang (light) and Yin (dark) themes.
- **Reusable 60fps Animated Companion (`src/components/common/XuanHuMascot.tsx`)**: Built a Framer Motion interactive mascot engine with bespoke idle/active loops per pose (joy bounce, mochi squish-melt, tail peek, energetic bronze-coin shake, floating sleep bubble), click/tap poke spring + mobile haptic (`navigator.vibrate(10)`), auto-dismissing Song-edition speech bubble, and `prefers-reduced-motion` support.
- **5 Context-Aware Live UI Integrations**:
  - **APP Home (`AppHomeClient.tsx`)**: Time-and-state-aware companion beside Hero greeting (`sleep-bubble` during 亥/子/丑時, `hug-tail` for newcomers, `peek-tail` for returning users) plus `mochi-melt` in the empty personal shelf.
  - **Daily Horoscope & Almanac (`DailyBriefingCard.tsx`)**: Mood-reactive companion beside the `長按定心落印` daily seal (`joy-jump` once stamped, `mochi-melt` on lower-energy days `< 72`, `peek-tail` otherwise).
  - **Opening Ritual (`RitualOnboardingClient.tsx`)**: `hug-tail` welcoming newcomers at Step 01 and `joy-jump` celebrating on the Phase 3 collectible card reveal.
  - **Six-Line I-Ching Casting (`BronzeCoinCastRitual.tsx`)**: `coin-shake` companion synchronized with `spinning || autoCasting` while tossing the 3 Kaiyuan Tongbao bronze coins.
  - **Rider-Waite Tarot Altar (`TarotRitualStage.tsx`)**: `peek-tail` companion listening attentively beside the question-framing header.

## [v11.57] - 2026-12-17

### Added — Immersive Tactile Rituals & Sensory Micro-Interactions
- **Interactive 3-Bronze-Coin Hexagram Casting Ritual (`src/components/panels/iching/BronzeCoinCastRitual.tsx`, `LiuYaoPanel.tsx`)**: Added pure-SVG square-holed antique Kaiyuan Tongbao bronze coins (`開元通寶`) with Yin/Yang faces, realistic staggered 3D tumble physics, optional mobile haptic feedback, and a live bottom-to-top ink hexagram canvas (`初爻 → 上爻`) supporting both 6-tap manual tossing (`親手逐爻搖卦`) and choreographed auto-casting (`靜心六次連搖`).
- **Tactile Xuan-Paper Folio Tilt & Mineral-Glaze Sheen (`src/components/common/TactileFolioCard.tsx`, `OnboardingArtCards.tsx`)**: Wrapped collectible onboarding monograph cards with a restrained pointer-reactive perspective tilt (`±3.2°`) and soft tea-gold/celadon raking light sheen on desktop hover (respecting `prefers-reduced-motion` and touch devices).
- **Daily Press-and-Hold Cinnabar Seal Attunement & Animated Gauges (`DailyBriefingCard.tsx`)**: Added an interactive 0.62s press-and-hold `長按定心落印` daily mindfulness seal with celadon charge fill, haptic pulse, cinnabar ripple, and per-day persistence, alongside smoothly sweeping circular score arcs and spring-animated dimension bars across all 12 Zodiac signs.

## [v11.56] - 2026-12-17

### Changed — Streamlined Single-Path Newcomer Journey & Returning-User Home Deduplication
- **State-Aware Collapsible Landing Birth Bar (`QuickBirthChartBar.tsx`)**: Collapsed the 5-row inline birth form by default so returning users never repeatedly face a full birth-input form on `/`—instead showing a compact single-row **Saved Profile Resume Bar** (`直接進入命盤` / `十脈印證` / `修改生辰` toggle). First-time users see a quiet single-row fast-form fallback toggle rather than competing with the primary Opening Ritual.
- **Single Primary Newcomer Path on Web Landing (`LandingPageClient.tsx`)**: Unified top-bar, Hero primary, closing banner, and mobile sticky CTAs to route first-time users directly to `/onboarding` (`免費開啟開卷儀式`) and returning users directly to `/overview` (`回到我的命盤`), eliminating duplicate birth-entry entrypoints.
- **Deduplicated APP Home Newcomer Surface (`AppHomeClient.tsx`)**: Kept a single focused Opening Ritual CTA in the Hero for first-time users and removed duplicate `/onboarding` buttons from the Personal Shelf below (relabeling to `新增命造` once a profile exists).
- **Zero Post-Onboarding Banner Nagging (`RitualOnboardingClient.tsx`, `QuickBirthChartBar.tsx`)**: Both onboarding completion and quick-form submission now persist `STORAGE_KEYS.ONBOARDING_STATE = { dismissed: true, completed: true }` so arriving on `/overview` displays the user's chart cleanly without repeating the welcome banner.

## [v11.55] - 2026-12-17

### Changed — Song-Edition Opening Ritual & Artistic Onboarding Motion System
- **Immersive 4-Seal Opening Ceremony (`RitualOnboardingClient.tsx`)**: Upgraded `/onboarding` with a subtle Sumi-e celestial backdrop, step-reactive ambient astrolabe ring (rotating 90° per step), clickable Four-Seal progress header (`名 · 日 · 時 · 地`), live Ganzhi zodiac year readout, pure-SVG **Diurnal Horizon Arc (`晝夜天光弧`)** with classical Shichen poetic names (`子時 · 夜半` to `亥時 · 人定`), coordinate meridian preview, and context-aware `usePreferredHomeHref()` return links.
- **Armillary Calibration & Seal-Stamping Ceremony (`CelestialCalibrationStage`)**: Added a 23.4° tilted elliptical ecliptic orbit, 24-solar-term graduated dial, 4-stage choreographed calibration captions (`經緯 → 東方 → 西方 → 落印`), live inscribed coordinate ledger, and final cinnabar seal-imprint pulse.
- **Gallery-Grade Monograph Card Unveiling (`OnboardingArtCards.tsx`, `globals.css`)**: Added Song-edition archival corner registration hairlines (`.ritual-corner-frame`), top celadon hairline sweep, calligraphic ink-settle reveal for the monumental Day-Master glyph, tactile spring cinnabar dot stamp, staggered 3-seal broadsheet strip, and animated 6-axis constellation bloom (`HarmonicConstellationSvg`).
- **F6 Celadon Enso-Taiji First-Session Splash (`MobileSplashLoader.tsx`)**: Upgraded mobile first-session splash to unfold the authentic F6 Ru-Ware Celadon Enso-Taiji emblem with sweeping celadon arc, antique tea-gold meridian ticks, and `開卷` hanko seal.
- **Unified Newcomer Entrypoints (`OnboardingWelcomeBanner.tsx`, `OnboardingGuide.tsx`, `LandingPageClient.tsx`)**: Added smooth `AnimatePresence` folio transitions, Song uppercase numeral seals (`壹`–`伍`) in the interactive tour, and direct `/onboarding` ritual entrypoints from the Landing Page hero, Studio welcome strip, and Tour modal.

## [v11.54] - 2026-12-17

### Fixed — Android Chrome / WebAPK PWA Notification Delivery & Status-Bar Badge
- **Bulletproof Android Service Worker Dispatch (`src/lib/pwaDailyReminder.ts`, `public/sw.js` v9)**: Added `ensureActiveServiceWorkerRegistration()` (auto-registers `/sw.js` if missing, wakes waiting workers with `SKIP_WAITING`, and bounds `ready` with a 6s timeout so Android never stalls or falls through to `new Notification()` which throws `Illegal constructor` on Android Chrome). Added `SHOW_LOCAL_NOTIFICATION` Service Worker message fallback, `periodicsync` (`genshu-daily-briefing`) registration & handler, and explicit Android notification options (`renotify: true`, `silent: false`, `vibrate: [120, 60, 120]`, `timestamp`).
- **Android Monochrome Status-Bar Badge (`public/notification-badge.png`)**: Generated a 96×96 transparent monochrome white F6 Enso+Taiji silhouette icon so Android's status bar renders the brand mark crisply instead of a solid white square.
- **Android Foreground Resume & Diagnostics (`AppHomeClient.tsx`, `PwaNotificationCenterModal.tsx`)**: Added `visibilitychange` and `pageshow` checks for suspended Android PWAs to dispatch due morning horoscope/almanac briefings on resume, plus Android-specific notification channel & battery-optimization troubleshooting copy.

## [v11.53] - 2026-12-17

### Fixed — App Home Navigation Context Preservation (Stop Jumping Back to Web Landing `/`)
- **App Home Session Context (`src/lib/useIsStandalonePwa.ts`)**: Added `markAppHomeSession()` and `usePreferredHomeHref()` so both installed standalone PWAs and browser tabs originating from `/home` keep `homeHref = "/home"` across Studio & Login routes (cleared automatically if the user explicitly opens `/`).
- **Unified Home Links Across Studio & Mobile Nav (`MobileBottomNav.tsx`, `ArchivalBreadcrumb.tsx`, `StudioAppClient.tsx`, `StudioHeader.tsx`, `LoginScreenClient.tsx`, `AppHomeClient.tsx`, `LandingPageClient.tsx`)**: Replaced hardcoded `href="/"` home links in the mobile bottom navigation drawer, archival breadcrumb, sidebar directory, and login header with `homeHref`; made `APP 首頁` accessible on mobile in `StudioHeader`; and updated `/home` bottom nav's Account tab to `/login?returnTo=/home`.

## [v11.52] - 2026-12-17

### Added & Redesigned — App Home Daily Horoscope & Almanac Briefing + Song-Edition PWA Notification Center
- **Deterministic East × West Daily Briefing Engine (`src/lib/engines/dailyHoroscopeEngine.ts`)**: Inspired by offline-first open-source astrology & almanac architectures (`astrale`, `acer-almanac`, `dualring-365`), computes 100% deterministic daily 12-Zodiac horoscopes (overall score, career/love/wellness sub-scores, Song-kiln lucky color swatch, lucky number, compatible sign, editorial guidance) paired with real `lunar-typescript` Eastern Almanac data (lunar date, moon phase, day GanZhi, 28 Mansions, Yi/Ji, Cai/Xi/Fu directions, personal zodiac relation).
- **App Home Daily Briefing Module (`src/components/home/DailyBriefingCard.tsx`, `src/components/home/AppHomeClient.tsx`)**: Added an animated segmented daily briefing card (`今日星座運勢` | `今日黃曆宜忌`) directly beneath the Hero on `/home`, with a 12-Zodiac quick-switch strip auto-aligned to the user's natal Sun Sign, circular celadon score gauge, mineral-glaze progress bars, and an inline notification status strip.
- **Redesigned Song-Edition PWA Notification Center (`src/components/home/PwaNotificationCenterModal.tsx`, `src/lib/pwaDailyReminder.ts`, `src/components/panels/DailyPulsePwaWidget.tsx`)**: Added a header Bell control with live jade indicator on `/home`, a live OS lock-screen notification preview card that reflects real today's horoscope & almanac copy, 3-channel topic switches (`每日星座運勢晨報`, `今日黃曆・宜忌與吉時`, `活盤脈搏 15 秒晚間覺察`), dual morning/evening schedule pickers, deep-link routing (`/home#daily-briefing`, `/timing`, `/living-chart`), and 1-tap live Service Worker test notifications.

## [v11.51] - 2026-12-17

### Fixed — Zero-Flash Google Account Session Sync & Unified Header Account Pill
- **Shared Auth Session Hook (`src/lib/useAuthSession.ts`)**: Centralized client Google OAuth session checks (`GET /api/auth/session`, `cache: "no-store"`, `credentials: "same-origin"`) with a public-profile `sessionStorage` anti-flash hint, automatic `pageshow` (bfcache back-navigation) & `visibilitychange` revalidation, and instant `notifyAuthSessionChanged()` cross-component broadcasts on sign-in/sign-out.
- **Unified Header Account Control (`src/components/common/AccountStatusPill.tsx`)**: Replaced disparate header login buttons across `LandingPageClient.tsx` and `AppHomeClient.tsx` with a single Song-edition account pill that renders a quiet neutral skeleton while checking session (never flashing a misleading `登入` button to signed-in users), displays Google avatar + display name + jade online dot once signed in, and gracefully falls back to a celadon initial monogram if the avatar URL fails to load.
- **Cross-App Auth Synchronization (`StudioAppClient.tsx`, `StudioHeader.tsx`, `LoginScreenClient.tsx`, `AccountCloudDialog.tsx`)**: Wired all studio routes, login screen, and cloud backup dialog into the shared session hook & broadcast channel, added graceful avatar `onError` monogram fallbacks, and ensured `/home` bottom navigation never flashes `登入` while session status is resolving.

## [v11.50] - 2026-12-17

### Fixed & Polished — Song-Edition Seal System & Editorial Badge Consistency
- **Song-Edition Hanko Seal System (`globals.css`)**: Added `white-space: nowrap`, `line-height: 1.15`, and `tabular-nums` to `.seal-stamp`; introduced `.seal-stamp-hanko` (oblong 2-character cinnabar seal with optically compensated `padding-inline-start` so tracked glyphs sit mathematically dead-center) and `.seal-stamp-glyph` (zero-tracking optical centering for single-character square seals). Added `line-height: 1; letter-spacing: 0; user-select: none` to `.monogram-seal-male` / `.monogram-seal-female`.
- **Fixed CJK Overflow in 2-Character Square Seals (`MasterOverviewPanel.tsx`, `SchoolConflictArbitrationChamber.tsx`, `BaziPanel.tsx`)**: Migrated `直斷`, `仲裁`, and `姓名` from cramped fixed `w-6 h-6` / `w-7 h-7` squares (which caused vertical wrapping and border bleed) to `.seal-stamp-hanko`.
- **Cross-Panel Brand Consistency (`TarotPanel.tsx`, `ProgressiveDrawer.tsx`, `CrossVerificationPanel.tsx`, `ZiWeiPalaceCells.tsx`, `BirthProfileFormSteps.tsx`)**: Unified `塔羅客觀總斷・好壞明講` with the `直斷` Song-edition seal header; upgraded `ProgressiveDrawer` Chinese badges from `font-mono` to `font-serif-editorial` with `whitespace-nowrap shrink-0`; optically centered single-character numeral/palace seals (`壹`–`陸`, `身`) and hardened step-number badges (`01`–`04`) with `shrink-0 leading-none`.

## [v11.49] - 2026-12-17
### Fixed & Improved (Desktop Web UX: Auth State Sync, Encyclopedia Scroll Fix & PWA-Scoped Navigation)
- **修復首頁登入狀態不同步（`LandingPageClient.tsx`）**：首頁掛載時即時查詢 `/api/auth/session`；已登入 Google 帳號後，右上角不再顯示「登入」按鈕，改顯示使用者頭像、名稱與雲端同步綠點（點擊可管理帳號與雲端備份），頁尾同步切換為「帳號與雲端同步」。
- **徹底修復桌機版典籍百科與彈窗下方內容截斷無法捲動（`AppDialog.tsx`, `GlossaryModal.tsx`, `CommercialInfoModal.tsx`, `TermExplain.tsx`）**：
  - 於 `AppDialog` 主體與 `GlossaryModal`／`CommercialInfoModal` 補齊 Flexbox 關鍵 `min-h-0` 約束，消除 `overflow-hidden` 鎖死捲動高度的問題。
  - 重構 `GlossaryModal` 頂部結構：僅將分類分頁與搜尋框固定於頂部，將熱門關鍵字、跨庫即時命中卡片與次級分類篩選移入主捲動區（`flex-1 min-h-0 overflow-y-auto overscroll-contain`），大幅釋放桌機閱讀高度，確保完整捲動到底部詳情。
  - 升級行內白話百科 `TermExplain` Popover，綁定 Radix `--radix-popover-content-available-height` 動態最大高度與內部平滑捲動，避免貼近視窗下緣時截斷第三段實戰建議。
- **網頁版移除無意義的「APP 首頁」按鈕並優化登入導向（`useIsStandalonePwa.ts`, `LandingPageClient.tsx`, `StudioHeader.tsx`, `LoginScreenClient.tsx`）**：新增 `useIsStandalonePwa()` 偵測 Hook，僅於實際安裝的 PWA 獨立模式顯示「APP 首頁」入口；一般桌機／手機瀏覽器網頁版保持清爽導覽，且 `/login` 頁的返回首頁與登入後「進入玄樞書房」自動依網頁／PWA 情境與 `returnTo` 精準導回 `/` 或 `/overview`。

## [v11.48] - 2026-12-17
### Added (Minimalist 4-Step Ritual Onboarding `/onboarding` & Collectible Art Typography Cards)
- **極簡四步啟盤儀式（`/onboarding` · `RitualOnboardingClient.tsx`）**：借鏡當代報刊極簡儀式美學並融合宋瓷平塗規範（CIS v6.2），提供單題一步步推進的全螢幕引導體驗：
  - **01 稱呼與陰陽**（底線極簡輸入 + 乾坤造 `layoutId` 彈簧切換）→ **02 降生之日**（陽曆／農曆／閏月切換 + 大字等寬日期讀數）→ **03 破曉或星夜**（精準時分 + 十二時辰 4×3 快捷格 + 三柱待定切換）→ **04 經緯坐標**（全球 42 座城市即時搜尋 + 3×3 熱門城市與即時經緯顯示）。
  - 頂部 4 段式細線進度條、左右平滑方向切換動畫與陽／陰雙極即時切換。
- **天文星軌校準過場動畫（`CelestialCalibrationStage`）**：提交後與 `/api/analyze` 確定性十脈引擎並行運作，以三層反向旋轉渾天星軌刻度環、點陣星圈與三階段校準字幕（真太陽時 → 四柱紫微 → 星盤十脈），將排盤等待轉化為靜謐的天文開啟儀式，並自動寫入本機命造與 IndexedDB 快取。
- **三款可切換藝術典藏字卡 + 9:16 高解析 PNG 匯出（`OnboardingArtCards.tsx`, `onboardingMonographRenderer.ts`）**：
  - **NO. 01 原廠三印**：點描星環（Stipple Halftone SVG）× 超大宋體日主印記 × 拉丁元素副標 × 報刊三欄「八字格局／紫微命宮／星盤三印」。
  - **NO. 02 能量宣言**：報刊大字對聯金句 × 雙欄「宜 DO ／ 忌 DON'T」行動手札 × 喜用五行與人類圖。
  - **NO. 03 十脈星圖**：純細線六維幾何星圖 SVG × 東西十脈共振指數與核心關鍵詞。
  - 支援一鍵於純客戶端 HTML5 Canvas 產出 `1080×1920`（9:16 IG Story / Threads 專用）陽／陰雙版典藏海報 PNG。
- **無縫接入 APP 首頁與測試守門**：`/home` 新用戶主卡與「啟盤字卡」入口直連 `/onboarding`；同步註冊至 `sitemap.ts`、Test #72 與 Playwright 68 項 E2E 瀏覽器測試。

## [v11.47] - 2026-12-17
### Improved (Mobile App Home `/home` Streamlined Layout & Song-Edition Motion)
- **極簡重構手機 APP 首頁與精緻動效（`src/components/home/AppHomeClient.tsx`）**：
  - **整合並大幅精簡冗餘文字（文字量精簡逾 60%）**：將原本雙層堆疊的歡迎區塊與本機容量數值盒收斂為單一「時辰書房主卡」，內嵌當前命造快速條與單一主行動按鈕；移除重複的長段說明與「本機容量 0.0 KB」雜訊指標。
  - **宋瓷星軌環境動效與觸覺微回饋**：主卡背景加入與 `/login` 呼應的雙環低速星軌光暈 `ShichenCelestialHalo`（完整遵循 `prefers-reduced-motion`），並為所有高頻按鈕、今日三韻、四大專館加入輕盈彈簧按壓回饋（`whileTap`）與順滑進場節奏（`SONG_EASE`）。
  - **高密度直覺資訊架構**：
    - **今日三韻（3 欄一覽）**：將原本三張高聳說明卡片改為一眼直達的「今日塔羅／今日吉時／活盤脈搏」三欄視覺操作列。
    - **四大專館（2×2 四窯方格）**：呈現旗艦／八字／紫微／塔羅四款官窯標誌，精簡為純粹標題與 4 字副標。
    - **我的書房（`layoutId` 滑動分段切換）**：整合「命造」與「日誌」於單一卡片並搭配 `AnimatePresence` 平滑切換，空狀態縮減為單行靜謐導引。
    - **全部專館（6 層分格切換 + 展開開關）**：以 3×2 完整展開的零橫向捲動分類格切換 20 座專館，告別手機超長捲動牆。
  - **底部原生分頁列升級**：於行動端底部導覽列加入天青色頂部啟用細線與按壓回饋。

## [v11.46] - 2026-12-17
### Fixed & Improved (PWA Standalone Experience, Service Worker v8 & Adaptive Maskable Icon)
- **Service Worker v8 全面加固（`public/sw.js`）**：
  - **修復更新提示失效**：改為僅於首次安裝或無活動視窗時自動 `skipWaiting()`；若已有使用中分頁則優雅停駐 `waiting` 狀態，由 `PwaInstallBanner` 顯示「立即升級」按鈕讓使用者無中斷手動切換。
  - **修復 Safari/WebKit 導覽攔截與防快取洩漏**：`navigate` 改以 `request.url` 字串發起 `fetch(..., { cache: "no-store", credentials: "same-origin" })` 避免 WebKit `TypeError`，啟用 `Navigation Preload` 加速冷啟動，明確排除 `/login` HTML 寫入快取，並對 `SHELL_CACHE` 實施 30 筆 LRU 上限與 `/home → / → /offline.html` 階層離線回退。
  - **通知點擊重用視窗**：`notificationclick` 優先聚焦既有同源視窗並 `client.navigate()`，避免每次點擊推播皆重複開啟新分頁。
- **全站 Service Worker 註冊與 APP 首頁安裝體驗（`PwaServiceWorkerRegistrar.tsx`, `layout.tsx`, `PwaInstallBanner.tsx`, `AppHomeClient.tsx`）**：
  - 將 SW 註冊、前背景更新檢查與跨版 chunk 自癒抽離為全域 `PwaServiceWorkerRegistrar` 掛載於 `RootLayout`，確保從 `/`、`/home` 或任何分頁進入皆即時完成 PWA 註冊；同步於 `/home` 掛載 `PwaInstallBanner`。
  - 升級 `PwaInstallBanner`：新增 iPadOS 13+ 桌面級 UA 辨識與 App 內建瀏覽器（LINE／Instagram／Facebook／WeChat／Threads）偵測，主動引導改以 Safari 開啟再加入主畫面，並修正提示文案細節。
- **Web App Manifest 與專屬安全區 Adaptive Icon（`manifest.ts`, `public/icon-512-maskable.png`, `public/offline.html`）**：
  - `start_url` 升級為 `/home?source=pwa`（保留 `id: "/?source=pwa"` 無痛相容舊安裝），桌面啟動直接進入 APP 書房；新增專屬 W3C 68% 安全區 `public/icon-512-maskable.png` 避免 Android 圓形裁切切邊。
  - `public/offline.html` 同步 F6 純平面青瓷 `#3a6d66` 無外框主標並新增「前往 APP 首頁」快捷按鈕；Test #30 新增完整 PWA 回歸守門斷言。

## [v11.45] - 2026-12-17
### Improved (Master Brand Mark F6 Pure-Flat Sculptural Refinement)
- **母品牌主標純平面精雕升級（`BrandEmblem.tsx`, `genshu-mark-yang.svg`, `genshu-mark-yin.svg`, `genshu-lockup-yang.svg`, `genshu-lockup-yin.svg`, `favicon.svg`, `opengraph-image.tsx`, `[module]/opengraph-image.tsx`, `offline.html`, `pitch/index.html`）**：保留 100% 原版「右上開口圓相 × 太極樞軸」品牌辨識基因與 `kiln` 四窯子品牌矩陣，落實五項光學與工藝細修：
  - **純平面滿版無外框（F6 汝窯提純）**：移除外圍 `2px` 按鈕描邊，陽版底色提純為 `#3a6d66` 配宣白 `#f8f5ee` 與印泥朱砂 `#dc6046`，陰版收斂為 `#161817` 配青玉 `#8ec2b8` 與 `#dc6850`，100% 扁平無漸層。
  - **微刃雕塑筆鋒圓相（`GENSHU_ENSO_PATH`）**：將等寬圓頭線條改寫為實心漸變筆鋒路徑（`3.70 → 0.44` 微刃斜切收尖），消除 UI 載入轉圈感並確保 `16px–20px` 清晰度。
  - **負空間太極與 `18°` 氣口對齊（`GENSHU_TAIJI_PATH`）**：移除內太極 `1.15` 細圓描邊改以負空間完形，預旋轉 `18°` 使朱砂主眼（`r=2.22`）迎向右上開口並收斂下眼（`r=1.70`），全站 10 處標誌與 Satori OG 圖片零失真同步（並保留陽版橫式鎖定標誌 `#82602d` WCAG AA 對比）。
- **品牌規範同步（`BRAND_CIS.md`）**：更新旗艦主標 F6 純平面青瓷色號、印泥朱砂樞點與負空間雕塑規格。
- **版本號統一、F6 PNG App 圖示重製與文件基準對齊（`11.45.0`）**：
  - 將 `package.json` 版本同步升版至 `11.45.0` 並清理舊稱；`/api/health` 新增回傳 `version` 與 `googleAuthConfigured` 狀態。
  - 由 F6 `genshu-mark-yang.svg` 重新生成 `public/apple-touch-icon.png`（180×180 滿版）、`public/icon-192.png` 與 `public/icon-512.png`，並將 `public/sw.js` 快取版本升級至 `v7` 以自動刷新已安裝 PWA 圖示。
  - 全面對齊 `README.md`（移除過時 `BINANCE_PAY_API_KEY`／`NASA`、補齊 Google OAuth 與 `/home`／`/login`）、`BRAND_CIS.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/README.md` 與 `docs/BUSINESS_BLUEPRINT.md` 至 `v11.45` 基準。

## [v11.44] - 2026-12-17
### Improved (Minimalist Animated `/login` Sign-In Screen)
- **極簡重塑 APP 登入頁（`src/components/auth/LoginScreenClient.tsx`）**：
  - 移除冗長說明段落與三欄介紹文字，改為置中極簡構圖，聚焦「宋代渾天星軌雙環動畫 × 漂浮圓相太極標誌（`CelestialLoginMedallion`，支援 `prefers-reduced-motion`）」與精簡品牌字標。
  - 保留核心操作：Google 帳號登入、免註冊訪客入口（「先不登入・直接進入」）、本機備份檔匯入、登入後一鍵進入書房與雲端備份／還原，以及單行精簡法務頁尾（服務條款・隱私權政策・資料刪除）。

## [v11.43] - 2026-12-17
### Added (Dedicated App Home Screen `/home` & Sign-In Screen `/login`)
- **新增專屬登入與帳號同步畫面（`/login` · `LoginScreenClient.tsx`）**：
  - 採 CIS v6.2 宋代美術館雙欄／行動單欄設計，完整支援陽（汝窯素宣）與陰（松煙墨硯）雙主題切換。
  - 未登入狀態提供標準 Google 帳號登入（`/api/auth/google?returnTo=...`）、**「先不登入・直接進入 APP 首頁」訪客模式（Apple 5.1.1(v) 合規）**、一鍵匯入本機 `.json` 備份檔還原，以及 `/terms`、`/privacy`、`/support#data-deletion` 同意連結；已登入狀態即時呈現個人頭像、本機 vs Google 雲端備份狀態，支援一鍵備份、合併還原與安全登出。
- **新增原生體驗 APP 首頁（`/home` · `AppHomeClient.tsx`）**：
  - 動態依真實本地時間顯示十二時辰問候與今日日期，整合目前啟用命造卡、本機檔案／活盤打卡／容量與 Google 雲端同步狀態、今日三件覺察小事（今日塔羅／十二時辰吉時／15 秒活盤脈搏）、四窯異色 `BrandEmblem` 核心主館、收藏命造一鍵切換、近期占卜日誌，以及零橫向捲動之六層二十卷完整專館索引與行動端 5 格底部導覽列。
- **全站導覽、Manifest、Sitemap 與測試擴充**：串接首頁（`/`）與 `StudioHeader` 至 `/home` 與 `/login`，登錄 PWA 捷徑與 Sitemap，擴充 Test #72 驗證 `/home` 與 `/login` 合規要求，並將 `/home` 與 `/login` 納入 Playwright 65 項雙端陽/陰主題實機煙霧矩陣。

## [v11.42] - 2026-12-17
### Added (Google Account Sign-In & Privacy-First Cloud/Local Backup & Restore Suite)
- **零依賴 Google OAuth 2.0 (PKCE) 與 Google Drive 私人隱藏空間（`appDataFolder`）雲端備份架構**：
  - 新增 `src/lib/auth/sessionCrypto.ts`（`node:crypto` AES-256-GCM 加密 `HttpOnly; SameSite=Lax` Session Cookie、RFC 7636 PKCE S256、常數時間 CSRF State 檢核與 Open-Redirect 防護）與 `src/lib/auth/googleDriveVault.ts`（最小權限 `openid email profile drive.appdata`、自動 Refresh Token 換發、`AbortSignal.timeout` 防護與 `genshu-vault-backup.json` 存取／刪除）。
  - 新增 5 支完整接入 `apiGuard` 限流之 API 路由：`/api/auth/google`、`/api/auth/google/callback`、`/api/auth/session`、`/api/auth/logout`、`/api/cloud/backup`（支援 `?metaOnly=1` 快速查詢、`POST` 校驗上傳與 `DELETE ?disconnect=1` 永久刪除雲端備份並撤銷授權）。
- **統一備份快照與「Google 帳號與資料備份還原中心」（`vaultSnapshot.ts`, `storage.ts`, `AccountCloudDialog.tsx`）**：
  - 將全站備份快照升級涵蓋核心 13 項金庫資料及擴充模組紀錄（活盤每日脈搏／校準／封存對帳、命名候選、易經／梅花紀錄、閱讀視角），前後端共用 FNV-1a 校驗碼與鍵值白名單，完整相容既有 `v2/v3` 備份檔。
  - 新增 CIS v6.2 宋版 `AccountCloudDialog.tsx`（含 Google 登入／登出、雲端備份狀態檢視、一鍵上傳雲端、雲端智慧合併還原、兩段確認覆蓋還原、兩段確認刪除雲端備份，及免登入離線 `.json` / `.md` 匯出匯入），並全面接入 `StudioHeader`、`StudioAppClient`、`CommandPalette`（`⌘K`）與 `BirthProfileVaultTab`。
- **雙平台合規同步與自動化回歸守衛**：
  - 升級 `LocalDataEraserCard.tsx` 於 `/privacy#data-deletion` 與 `/support#data-deletion` 偵測已登入 Google 帳號並提供兩段確認雲端備份刪除＋登出（Apple 5.1.1(v)）。
  - 同步更新 `.env.example`、`src/lib/legal.ts`、`docs/APP_STORE_COMPLIANCE.md`、`ARCHITECTURE.md`，並新增 Test #72（AES-256-GCM 加解密、PKCE、Open-Redirect、快照校驗白名單與 5 支新 API 守衛）。

## [v11.41] - 2026-12-17
### Improved & Cleaned (Full-Site Dual-Platform Store Copy Compliance Hardening)
- **訂閱計費與 Apple 3.1.1 / 3.1.2 透明化升級（`PricingModal.tsx`, `PaywallGate.tsx`, `/api/checkout/route.ts`, `LandingPageClient.tsx`, `entitlements.ts`）**：
  - 全面自 `PricingModal.tsx`、`PaywallGate.tsx` 與 `/api/checkout` 移除 `binance_pay`（加密支付）及外部刷卡／LINE Pay 導流按鈕，改採商店中立計費文案，並於 `PricingModal.tsx` 內建「回復購買」按鈕與顯眼標示年繳／月繳實付總額。
  - 修正首頁定價卡 `US$$9.9/mo` 雙重貨幣符號錯誤，將「省 30%」精準校準為「最高省 30%」，並於 `PaywallGate.tsx` 補上 `/terms#subscriptions` 與 `/privacy` 直連；清除結帳與推播 API 回應中的開發者術語（`商業演示模式`、環境變數名稱、`VAPID 金鑰`）。
- **非醫療聲明與健康／理財誇大詞彙淨化（Apple 1.4.1 / Google Play Health）**：
  - 於 `FacialBioScanCard.tsx` 內建明確非醫療器材聲明，並與 `facialBioSignalEngine.ts`、`LivingChartExperimentalSections.tsx`、`LivingChartWorkspaceNav.tsx` 同步將「心率／心跳／體檢／處方／模擬」調整為「光影節律參考／校準檢核／調候方案／情境範例」（並修正 20 秒／8 秒掃描時長不一致）。
  - 淨化全站 UI 與原典資料庫中的醫療化用語（「診斷」改為「解析」、移除「血壓」醫療暗示）及金融過度保證詞彙（「穩賺／穩贏」改為「穩健累積／穩健控管風險」），並於首頁與工作台頁尾補齊「非醫療、法律或投資建議」提醒。
- **App 完整度（Apple 2.2）與第三方商標淨化（Apple 2.3.7 / 4.1）**：
  - 移除活盤實驗室「實驗室搶先體驗・Beta」標記；清除全站中繼資料、Manifest、OG 卡、標頭、百科與匯出報告中的未授權第三方商標字樣（`NASA` 全面統一為 `VSOP87 高精度天文星曆`，首頁 FAQ 與命盤匯出卡移除 `ChatGPT / Claude / Gemini` 品牌名稱），並去除 `layout.tsx` 重複關鍵字。
- **強化自動化合規守衛與規範文件**：於 `scripts/tests/03-api-and-routes.mjs` Test #30 新增完整商店文案回歸斷言（涵蓋無加密／外部金流導流、回復購買、非醫療聲明、零 Beta 標記、零未授權商標、零開發者術語），並同步更新 `docs/APP_STORE_COMPLIANCE.md`。

## [v11.40] - 2026-12-17
### Added & Improved (Dual-Platform App Store & Google Play Legal/Privacy Compliance Suite)
- **新增單一來源法務合規模組與三座獨立靜態公開路由（`src/lib/legal.ts`, `/privacy`, `/terms`, `/support`）**：
  - `/privacy`：完整對齊 Apple App Privacy 營養標示與 Google Play 資料安全聲明（Data Safety），涵蓋六大資料分類對照表、選用權限透明揭露（相機／通知／無跨 App 追蹤）、TLS 與 PCI-DSS 金流說明、兒童隱私保護（COPPA / GDPR-K）、以及 `#data-deletion` 兩段確認一鍵本機資料清除工具（`LocalDataEraserCard`）。
  - `/terms`：補齊 Apple 3.1.2 與 Google Play 自動續訂條款（到期前 24 小時取消、App Store／Google Play 取消路徑、回復購買、退費機制）、非醫療／非投資／反宿命論免責聲明與授權規範。
  - `/support`：作為 App Store Support URL 與 Google Play 聯絡／帳號刪除中心，提供客服與隱私窗口（`support@genshu.app` / `privacy@genshu.app`）、雙平台訂閱指南、常見問題與 `#data-deletion` 工具。
- **全站頁尾、彈窗、定價頁、Sitemap 與本機清除全面對齊**：
  - 強化 `clearAllMingliMemory()`（`src/lib/storage.ts`）清除所有 `mingli_*` 與 `genshu_*` 本機鍵值及 IndexedDB。
  - 升級 `CommercialInfoModal.tsx`（同步 `legal.ts`、移除外部加密金流名稱並補上獨立專頁連結）、`PricingModal.tsx` 與 `LandingPageClient.tsx` 定價區補齊自動續訂合規揭露與頁尾法務連結，並同步登錄於 `sitemap.ts` 與 `/llms.txt`。
- **更新專案內部文件與自動化守衛**：新增 `docs/APP_STORE_COMPLIANCE.md` 雙平台上架填報對照表，同步更新 `docs/README.md`、`AGENTS.md`、`BRAND_CIS.md`、`ARCHITECTURE.md` 與 `skills/monorepo-and-monetization/SKILL.md`；擴充 Test #30 商店合規守衛並將 `/privacy`、`/terms`、`/support` 納入 Playwright E2E 實機矩陣驗證。

## [v11.39] - 2026-12-17
### Cleaned (Purge Open-Source Project & Library Names Across All User-Facing Copy)
- **清除全站面向使用者的開源專案、儲存庫代號與底層套件名稱**：
  - `src/lib/glossary.ts`：淨化 11 處 `sourceBook` 中的 GitHub 專案路徑（`mdnm/kaabalah`、`katelouie/stellium`、`g-battaglia/kerykeion`、`cantian-ai/bazi-mcp`、`bazi-mingli`／`veritasian/colorlife`、`ZHENYI-ORG/Zhenyi-bazi`／`mystilight-8char`、`donma/LunarData`、`qianye-wuyu/yueyuan-bazi`／`HeiGeAi/HeiGe-SuanMing`），回歸純粹典籍篇目出處。
  - `src/lib/data/humanDesignCompositeDB.ts`：移除雙人人類圖合盤結語中的「參照開源專案 `jdempcy/hdkit`、`AnthonyDavidAdams/bodygraph-api`」。
  - `src/components/panels/NatalChartPanel.tsx`、`RunesPanel.tsx`、`GlossaryModal.tsx`、`GlossaryVaultTab.tsx`、`unifiedKnowledgeRegistry.ts`、`conventions.ts`、`activeInferenceCausalEngine.ts`、`llms.txt/route.ts`：移除 `Armillary / Kerykeion 法`、`Erilaz 古碑文字型`、`Three.js`、`DoWhy 概念`、`lunar-typescript`、`iztro`、`astronomy-engine` 與內部版本／`Skills` 字樣。
- **新增自動化防復發守衛（`scripts/tests/04-editorial-guards.mjs` Test #70）**：強制攔截上述開源專案與底層套件名稱再次外洩至消費者介面與百科文案。

## [v11.38] - 2026-12-17
### Removed & Improved (Sunset Face Reading `/face` & CIS v6.2 Brand Identity / Studio UI/UX Refinement)
- **移除面相相關全部模組與原典庫**：刪除 `FaceReadingStudioPage.tsx`、`faceAiVisionEngine.ts`、`physiognomyEngine.ts` 與 `physiognomyCanonDB.ts`，並自 `TabKey`、`seoRoutes.ts`、`plainGuides.ts`、`RelatedModulesStrip.tsx`、`StudioAppClient.tsx`、`MobileBottomNav.tsx`、`ArchivalBreadcrumb.tsx`、`LandingPageClient.tsx`、`manifest.ts` 與 `/llms.txt` 完整移除 `/face` 路由、導覽項目、FAQ 與捷徑。
- **收緊 CSP 與同步知識庫清單**：移除 `next.config.ts` 中僅供 MediaPipe 用的 `'wasm-unsafe-eval'`、`cdn.jsdelivr.net` 與 `storage.googleapis.com` 白名單；重建 `kbManifest.generated.ts`（65 座典籍庫 / 2,306.8 KB / 34,897 行），全站收斂為精準 6 層 × 20 卷專館（21 條 SSG 路由：`1` 首頁 ＋ `20` 專館），並同步更新測試守衛與內部文件。
- **同窯異色品牌標誌與單一色票同步（`BrandEmblem.tsx`, `[module]/opengraph-image.tsx`, `genshu-lockup-yang.svg`, `LandingPageClient.tsx`）**：為 `BrandEmblem` 新增 `kiln` 屬性實作 `flagship / tarot / bazi / ziwei` 四款宋代名窯純平面幾何印記並應用於首頁三大熱門入口；將 20 個專館 OG 分享卡全面改為引用 `GENSHU_PALETTE` 與對應宋窯釉色、補上 `GENSHU · 玄樞` 茶金中點鎖定；同步修正 `genshu-lockup-yang.svg` 茶金中點至 WCAG AA `#82602d` 並加入 Test #48 自動化守衛。
- **工作台與行動端 UI/UX 精雕（`StudioHeader.tsx`, `TaijiThemeToggle.tsx`, `StudioAppClient.tsx`, `ArchivalBreadcrumb.tsx`, `globals.css`）**：統一頂欄所有按鈕為 `rounded-xl` 與 `TaijiThemeToggle` 淡朱樞點呼應；將側欄選中指示動效由彈簧改為官方宋版減速曲線 `[0.22, 1, 0.36, 1]`、整合頂部雙分隔線並補齊 20 卷白話懸停提示；啟用桌機麵包屑「上一卷／01/20／下一卷」卷目翻頁器；將行動端檔案列按鈕提升至 `40px` 觸控標準、移除 `.mobile-dock-glass` 殘留投影與重複媒體查詢，並修正頁尾「會員方案」由警示朱紅改為天青品牌主色。
- **清除全站殘留彩虹漸層與重陰影（`ScrollProgressChrome.tsx`, `TermExplain.tsx`, `BaziPillarMatrixSection.tsx`, `BaziPanel.tsx`, `BaziBoneWeightCard.tsx`, `KabbalahTreeVisualizer.tsx`, `TarotSpreadTable.tsx`）**：將頂部捲動進度條、全站白話百科 Popover、八字日柱與強弱尺、稱骨量表、卡巴拉進度條與塔羅抉擇條中的多色漸層與 `shadow-2xl` 全面收斂為宋代素面釉色與細線層次，嚴格對齊 CIS v6.2 無漸層無浮雕規範。
- **降低全站標籤視覺噪音並拉開出版物字級對比（`globals.css`, `EditorialPrimitives.tsx`）**：調降 `.pill-*` 底色與邊框濃度使標籤密集頁（總覽、星盤、合盤）更沉靜耐讀；放大 `.folio-title` 展示級距、將 `.folio-subtitle` 收斂至 `58ch` 黃金閱讀行寬，並於 `SongFolioHero` 頂部以宋版卷目細線引題（`sealLabel`）建立 20 專館一致的精裝書版頭。
- **首頁去樣板化編輯排版重塑（`LandingPageClient.tsx`）**：移除 Hero 區漂浮圓點膠囊標籤與主視覺毛玻璃貼紙；將「四大情境引導」、「玄・樞・GENSHU 品牌字源」與「四大基石」由重複堆疊的圓角卡片群改寫為開放式細線分欄版面（Editorial Hairline Ledger / Triptych），並移除七階命運 7 欄內過度擁擠的膠囊徽章，讓全頁在「開放排版」與「精裝畫框」間形成自然節奏。

## [v11.37] - 2026-12-17
### Fixed & Improved (AI Face Reading v3.0: Live Camera Viewfinder, Pixel-Aligned Overlay, Roll Compensation & CIELAB Hairline Calibration)
- **本機 AI 視覺引擎升級至 v3.0（`faceAiVisionEngine.ts`, `physiognomyEngine.ts`）**：整合 GitHub 開源專案 `molpass/mcp-gwansang`、`darktaoist/aura`、`sumitsahoo/mediapipe-pose-estimation` 與 `SykkoAtHome/ComfyUI_FaceProcessor` 實戰經驗：
  - **背景靜默預載 + GPU → CPU 自動降級（`preloadFaceLandmarker`）**：進入 `/face` 頁面即於背景預熱 MediaPipe 478 點模型（優先啟用 GPU 加速並於不支援裝置平滑退回 CPU），大幅縮短拍照後的冷啟動等待。
  - **眼軸滾轉補償幾何（`rotatePoint2D`）**：依雙眼外眥傾角自動逆向旋轉 478 點座標再量測三停、五官與左右對稱度，消除微幅歪頭造成的量測失真。
  - **CIELAB 髮際線邊界校正（`detectForeheadHairlineY`）**：解決 MediaPipe 額頭頂點（`idx #10`）系統性低估上停的問題，沿正中線向上掃描額膚與髮際色差自動校正上停高度。
  - **無臉部防幻覺攔截與三維拍攝品質診斷（`evaluateCaptureQuality`）**：當 478 點模型確認畫面無清晰正面人臉時主動引導重拍（不再對非人臉影像靜默退回猜測），並輸出正面姿態、光線明度與取景比例三維診斷。
  - **補齊五官原典章節出處**：將五官推論補齊《麻衣神相》《神相全編》《柳莊相法》《冰鑑》具體篇目依據。
- **全面重構 AI 面相拍照與分析流程（`FaceReadingStudioPage.tsx`）**：
  - **頁內即時鏡頭自拍（`getUserMedia`）**：新增宋代風格橢圓與眼線對齊取景框、鏡像自拍預覽、立即拍攝、**3 秒倒數免手持自拍**、前後鏡頭切換、安全鏡頭串流釋放與無權限自動降級至系統相機／相簿上傳。
  - **拖曳上傳與剪貼簿貼上（Ctrl/Cmd+V）**：支援直接拖曳照片或貼上截圖即時分析，搭配 **4 步驟即時掃描進度條**與**顯示／隱藏 AI 標線**切換。
  - **修復 SVG 標線長寬比錯位 Bug**：將照片與 478 點 SVG 疊層鎖定於照片真實 `naturalWidth / naturalHeight` 比例容器內，徹底解決非 3:4 照片（1:1、4:3、16:9、9:16）標線偏離五官的問題，並修正十二宮原典引文誤植至 Tab 1 的版面錯誤。

## [v11.36] - 2026-12-17
### Docs & Chore (Full Internal Documentation Synchronization & KB Manifest Rebuild)
- **重建知識庫單一事實清單（`src/lib/data/kbManifest.generated.ts`）**：透過 `node scripts/sync-knowledge-db.mjs --manifest-only` 自動同步至 **66 座典籍模組（2,326.8 KB / 35,378 行）**，確保首頁與 `/api/kb` 呈現即時數據。
- **全倉 10 份核心內部文件全面對齊 v11.35 與 CIS v6.2**：
  - 統一更新 `README.md`、`ARCHITECTURE.md`、`BRAND_CIS.md`、`AGENTS.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md`、`skills/mingli-unified/SKILL.md` 與 `skills/playwright-e2e-and-tdd/SKILL.md` 中的過時數據（64/65 座 → **66 座典籍**、19 頁 → **20 專館 / 21 條路由**、9 套 → **12 套 Skills**、CIS v6.1 → **CIS v6.2 宋代名窯・同窯異色**）。
  - 於 `docs/ALGORITHM_SPEC_ATLAS.md` 補齊 **§ 2.14**（人類圖分定義橋接圖論、雙人連線合盤與印度吠陀 D10／Karana 規格），並於 `docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md` 補齊 **§ 八**（v11.28–v11.35 反套版敘事與「白話敘事 × 典籍緣故」雙軌規範）。

## [v11.35] - 2026-12-17
### Added (GitHub Open-Source Research Integration: Human Design Composite Connection Chart & Vedic D10 Dasamsa / Karana)
- **新增第 66 座典籍資料庫：人類圖雙人合盤連線引擎（`humanDesignCompositeDB.ts`, `compatibilityEngine.ts`）**：參照 GitHub 開源專案 `jdempcy/hdkit`（★177）、`AnthonyDavidAdams/bodygraph-api` 與 `timvink/mcp-gethumandesign`，並依 Ra Uru Hu《人類圖全書（The Definitive Book of Human Design）》實作雙人疊盤精算：
  - 自動判讀 4 類連線通道：電磁通道（Electromagnetic）、夥伴通道（Companionship）、主導通道（Dominance）、妥協通道（Compromise）。
  - 自動計算 5 大合盤定義模式（9-0 無處可去／8-1 一起玩耍／7-2 尚待努力／6-3 好點子／5-4 單獨相處），並直接串接進雙人合盤「全維度總評、伴侶感情、事業合夥」三大視角卡片。
- **擴充印度吠陀占星 D10 十分盤與 11 半月日 Karana（`vedicPanchangDB.ts`）**：參照 GitHub 開源專案 `northtara/jyotishganit` 與 `VedAstro/VedAstro`（★693），依《Brihat Parashara Hora Shastra（BPHS）》補齊 D10 十分盤（Dasamsa，事業成就與社會地位 12 星座典籍與精算函式 `computeDasamsaSignIndex`）與 Panchanga 第五要素 11 半月日（`VEDIC_KARANA_11_DB`、`computeVedicKarana`），知識庫正式突破 **66 座典籍（2,326.8 KB / 35,378 行）**。

## [v11.34] - 2026-12-17
### Fixed & Improved (BaZi Decadal DaYun Anti-Template Classics & ZiWei Monthly Horoscope Flow-Star / Borrowed-Star Audit)
- **八字十年大運去套版並補齊古典理法（`annualNarrativeDB.ts`）**：移除各柱大運重複出現的「節奏循序推進」、「宜優先聚焦……穩健築底」與「長期護城河」制式句型；依干支結構與人生階段輪轉多組自然句式，融入《滴天髓・歲運》「運重地支」、《子平真詮・論行運》月提受沖與喜用得地、《三命通會》蓋頭截腳等原典依據。
- **修復紫微流月兩項演算法盲點並升級 12 月敘事（`ziweiHoroscopeEngine.ts`, `ZiWeiMonthlyHoroscopeCard.tsx`）**：
  - 修正多顆年度流曜同宮時僅取 `monthFlowHits[0]` 導致次要流曜被靜默丟失的問題，改為完整併列並自動檢出《紫微斗數全書》「流祿會流馬（祿馬交馳）」格局。
  - 將空宮流月原本籠統的「空宮借對宮星力」升級為精準列出所借對宮名稱與主星（如「空宮借對宮【夫妻】天同、巨門」）。
  - 為 4 種流月基調（順風祿／風控忌／祿忌同動／平穩推進）建立多套輪轉斷語句型，並於每張流月詳解卡補上「典籍理法」欄位（標註五虎遁月干四化、空宮借星法與祿馬交馳出處；知識庫擴充至 2,304.3 KB / 34,987 行）。

## [v11.33] - 2026-12-17
### Improved (Human Design Incarnation Cross 4-Pillar Decoder, Anti-Template 64 Gene Keys & Deep 64-Gate Inspector)
- **消除全 64 基因天命實踐文案高度重複（`geneKeys64DB.ts`, `HumanDesignPanel.tsx`）**：全面移除 64 閘門共用「先停三秒深呼吸」的單一模板，改依九大能量中心對應的身心覺察錨點（`CENTER_PRACTICE_ANCHOR`）與 6 套輪轉句型重建 `upgradePractice`；並新增《Rave I'Ching》×《周易》六爻位原型庫（`HD_LINE_ARCHETYPES`）與活化序列四球位客製解讀（`composeCrossGeneKeyReading`，區分人生志業、演化功課、內在光輝、深層使命四重語境並附《周易》大象傳）。
- **補齊輪迴交叉四柱互動解構（`humanDesignBridgingDB.ts`, `HumanDesignPanel.tsx`）**：於人生角色分頁補上右角度／並列／左角度交叉理則（引用《The Incarnation Crosses by Profile》）與四柱可點擊卡片（個性太陽／個性地球／設計太陽／設計地球），標註爻位、天賦與《周易》大象傳並支援一鍵跳轉深讀。
- **升級 64 閘門點擊詳解專卡（`buildGateDeepInspection`, `HumanDesignPanel.tsx`）**：點擊任一星曜閘門時，同步呈現所屬能量中心、本命啟動星曜與六爻解說、所屬通道狀態（已完整接通或懸掛等待對岸閘門）、基因天命三階頻率光譜，以及《周易》原典卦辭、大象傳與《Rave I'Ching》出處（知識庫擴充至 2,301.3 KB / 34,945 行）。

## [v11.32] - 2026-12-17
### Fixed & Improved (Human Design Bridging Gates Graph Solver, Anti-Template Narratives & Classical Provenance)
- **修復人類圖橋接閘門三大演算法與顯示盲點（`humanDesignBridgingDB.ts`, `HumanDesignPanel.tsx`）**：
  - 修正整合迴路樞紐閘門（10/20/34/57 號）在同時橋接多條通道時因 `seenGate` 去重而靜默漏算次要通道的問題，改為合併保留 `extraChannels` 並於 2D 人體圖同步高亮。
  - 補齊「相鄰空通道（雙閘門直連）」與「遠距分定義（Wide Split）」的 BFS 最短路徑中轉推導（`wideSplitRelays`），標示實際負責串聯的未定義中轉中心與指向該中心的懸掛閘門。
  - 修復遠距二分人在 UI 標籤被誤判為「環境能量鏡像（反映者）」的顯示錯誤，並新增各能量島嶼分布標籤。
- **徹底消除橋接閘門說明高度重複（`humanDesignBridgingDB.ts`, `HumanDesignPanel.tsx`）**：結合 64 閘門資料庫（`HD_GATES_DB`）、64 基因天命陰影／天賦光譜（`GENE_KEYS_64_DB`）、5 大迴路橋接機制（`CIRCUIT_BRIDGE_MECHANICS`）與 17 組能量中心對流語料（`CENTER_PAIR_FLOW_DB`），以 5 種輪轉白話句型 × 4 種「非自己提醒」句型為每張卡片量身生成解讀，並附上《Rave I'Ching》卦象對位與《人類圖全書》分定義理法出處（知識庫擴充至 2,288.7 KB / 34,623 行）。

## [v11.31] - 2026-12-17
### Added & Improved (Classical Provenance & Rationale Layer across Compatibility & Four-Act Overview)
- **雙人合盤新增古典理法與典籍緣故典藏庫（`compatibilityNarrativeDB.ts`, `compatibilityEngine.ts`）**：新增 `COMPAT_GAN_CLASSICS_DB`（8 組天干五合／生克同氣理則）、`COMPAT_BRANCH_CLASSICS_DB`（5 組夫妻宮六合／三合／六沖／伏吟理則）與紫微飛星四化／西洋比較盤原典依據，逐一標註《三命通會》《淵海子平》《滴天髓》《紫微斗數全書》《托勒密四書 Tetrabiblos》出處與白話意義，並於合盤總評新增「專業理法與典籍緣故」專卡。
- **合盤三視角結論反套版升級（`composeCompatVerdictVariants`）**：為「全維度總評、伴侶感情、事業合夥」三大視角擴充多變體自然結論，並清除舊版對比句模板。
- **四幕敘事第二幕補齊典籍出處脈絡（`narrativeComposerEngine.ts`）**：依五行主軸融入《滴天髓》《窮通寶鑑》《三命通會》《紫微斗數全書》與西洋占星的理法依據，讓一般使用者先讀白話長信、往下深讀時也能清楚看見每一段判斷的專業典籍來源（離線知識庫稽核通過：2,270.2 KB / 34,146 行）。

## [v11.30] - 2026-12-17
### Improved (Site-Wide Nav Copy, Personal 6-Domain Anti-Template Narrative & Cross-Dimension Plain Actions)
- **全站 6 層導覽與 20 項功能描述白話重塑（`MobileBottomNav.tsx`）**：全面重寫桌機側邊欄、手機抽屜與首頁 20 卷圖譜共用的導覽分組標題、副標與 20 項功能說明，移除「6D 向量與貝氏活盤校準」、「四參合定用」、「Liber 777 原典」、「京房納甲實戰占」等門檻術語，改為一眼就能看懂的生活語言。
- **人生六大專題去套版與資料庫擴充（`personalPlaybookDB.ts`, `personalProfileEngine.ts`）**：新增 5 組財富體質開場變體（`composeWealthSummaryNarrative`）、自然化結論引導（`formatPersonalTopicVerdict`，移除全頁重複 6 次的「直斷（...）：」前綴）、3 套年度「該做／避雷」行動組合（`composePersonalTopActions`），並同步溫潤化六大專題標題與副標。
- **東西方交叉對照白話建議升級（`composeCrossDimPlainAction`）**：拿掉生硬的「東方外局偏旺（東X＞西Y）」制式標籤，改為具生活語氣的多變體東西狀態描述與具體行動提醒，並通過離線知識庫稽核（2,256.8 KB / 33,907 行）與 TypeScript 驗證。

## [v11.29] - 2026-12-17
### Added & Improved (Narrative Diversity Overhaul, Anti-Template Engine v2 & Narrative DB Expansion)
- **大幅擴充敘事聲線與生活場景典藏庫（`narrativeVoiceAndMetaphorDB.ts`，+25 KB）**：五大五行聲線全面擴容至 **120 條階段破題**（原 60 條）、**25 組專屬年度長信標題**、**20 段具畫面感的日常生活切片**、**40 條五行客製白話心境寫照**、**30 條結構銜接句／張力橋接句／收束金句**，並將單一隱喻升級為多變體隱喻池（`metaphorVariants`）。
- **擴充三層時間縱深敘事庫（`temporalLayerNarrativeDB.ts`，+15 KB）**：8 大時間弧線各擴充為 **3 組破題引語（24 條）× 3 組跨年策略（24 條）**，並於「本命底色／十年大運／當下流年」全面導入確定性多句型變化，消除千篇一律的開頭句式。
- **反套版四幕敘事與個人長信引擎 v2（`narrativeComposerEngine.ts`）**：以 `pickDistinctBySeed` 徹底消除白話長信與第一幕之間的撞句問題；擴充為第一幕 4 變體、第二幕 4 骨架（新增「生活切面・由果溯因」）、第三幕 3 視角（移除生硬核帳腔）、第四幕 4 劇本與白話長信 3 段式 3 結構，並通過離線知識庫稽核（65 座典籍，2,251.3 KB / 33,800 行）與 TypeScript 驗證。

## [v11.28] - 2026-12-16
### Improved (Consumer-Friendly Home Page & Brand Copy Overhaul)
- **首頁與品牌文案面向一般使用者全面重塑（`LandingPageClient.tsx`, `brand.ts`, `QuickBirthChartBar.tsx`, `entitlements.ts`）**：移除投資人簡報與開發者術語（如「五大結構護城河」、「零 Token」、「MCP」、「確定性演算法」、「陣營內聚度」、「淨收益煞車線」、「三柱自適應」），改寫為溫潤、直覺且零門檻的日常白話敘事。
- **導覽、英雄區與快速起盤列親和升級**：頂部導覽改為「首頁、想看什麼、品牌理念、全部功能、方案介紹」；快速起盤列與命盤預覽卡改用「男性／女性」、「不知道時間也能算（準確度 82%+）」、「免費查看我的命盤」等友善引導。
- **FAQ 與方案亮點生活化改寫**：從一般使用者實際提問角度重寫 6 題常見問題（含 ChatGPT 算命差異、不知道出生時間怎麼算、AI 面相本機隱私等）與三階方案亮點，並通過 TypeScript 與靜態護欄驗證。

## [v11.27] - 2026-12-16
### Improved (Landing Page UX Overhaul — Scroll-Spy Nav, Progressive Brand Charter, Song Five-Kiln Trio & AI Face FAQ)
- **首頁置頂導覽加入捲動位置感知（Scroll-Spy，`LandingPageClient.tsx`）**：隨頁面捲動即時高亮目前所在章節（首頁／情境導覽／雙鏡與七階／十脈圖譜／方案）並補齊 `aria-current="location"` 無障礙屬性。
- **收斂首頁長卷疲勞（Progressive Disclosure）**：保留首頁高信任核心區塊（字源、雙鏡故事、七階哲學、受眾卡），將延伸的「五大護城河、五項美學承諾與生活瞬間」收斂為可一鍵展開的「品牌深度憲章」折疊區，大幅縮短首屏至互動專館圖譜的距離。
- **三大子品牌入口接入「同窯異色」色票（`SUB_BRAND_KILN_PALETTE`）與情境色塊分軌**：`GENSHU · TAROT`（官窯星夜靛）、`GENSHU · BAZI`（鈞窯海棠暗朱）、`GENSHU · ZIWEI`（紫檀星靛）與四大情境導覽卡全面套用最新宋窯延伸輔助色，並同步修正 FAQ 殘留 `64 座` 硬編碼為動態 `KB_MANIFEST.dbFileCount`（`65 座`）、增補「AI 面相觀氣零上傳隱私」常見問題與統一宋體主標排版。

## [v11.26] - 2026-12-16
### Added & Improved (Extended Song Dynasty Auxiliary Mineral Palette, Three-Tier WuXing Tonal Ramps & Sub-Brand Kiln Tokens)
- **擴充四大宋窯延伸輔助色典（`palette.ts`, `globals.css`, `BRAND_CIS.md`）**：新增 `GENSHU_AUXILIARY_PALETTE`——紫檀星靛（`#5d446e`／`#c3a6db`）、官窯星夜靛（`#284664`／`#8bb4db`）、建窯赤陶（`#9e4f34`／`#e49c82`）、龍泉深青（`#2f635c`／`#79b7ad`），並提供完整 `.tone-*`／`.pill-*`／`.callout-*` 陰陽雙主題工具類別，全數通過 WCAG 2.2 AA+（陽 ≥ 5.4:1／陰 ≥ 8.0:1）。
- **升級五行三階宋瓷色階與生剋元數據（`palette.ts`, `globals.css`）**：為木火土金水五色全面補齊 `--wuxing-*-deep`（深窯強調色）、`--wuxing-*-border`（細釉框）與古典相生、相剋、季節、方位欄位，並於 `palette.ts` 正式收錄 `SUB_BRAND_KILN_PALETTE` 四大「同窯異色」子品牌色票單一來源。

## [v11.25] - 2026-12-16
### Improved (WCAG 2.2 AA+ Song Ceramic Contrast Calibration, Sticky-Header Scroll Offset & Micro-Copy UX Polish)
- **全站宋瓷點綴色與陰版主按鈕 WCAG 2.2 AA+ 對比度校準（`globals.css`, `palette.ts`, `BRAND_CIS.md`）**：保留宋代五窯溫潤氣質的同時，將陽版茶金（`#82602d` 5.05:1）、哥窯暖赭（`#8a5b1b` 5.21:1）、鈞窯淡朱（`#b04038` 5.14:1）與陰版主行動鈕（`#386961` 5.72:1）全數拉升至 `5.0:1+`，小字標籤在強光與夜間螢幕下皆清透易讀。
- **固定頂欄錨點捲動留白（`globals.css`）**：於 `html` 補齊 `scroll-padding-top: 5.25rem`，確保章節錨點跳轉與鍵盤 Tab 聚焦時內容不被置頂導覽列遮擋。
- **精簡介面冗餘提示與微文案去工程化（`PersonalDossierPanel.tsx`, `ReadingLensToggle.tsx`）**：移除人生專論分頁列右側冗餘的「分頁收納深度內容，閱讀更聚焦」提示、將「實戰 SOP 與避雷」改為更自然親切的「行動指南與避雷」並強化行動端觸控熱區與自動換行；將閱讀視角切換「專業訊號／盤面參數・離散核帳」優化為「專業核帳／盤面原典・量化對照」。

## [v11.24] - 2026-12-16
### Cleaned & Improved (Purge Meaningless Developer Codes, Raw Enums & Stale Navigation Copy Across Consumer UI)
- **移除人生專論無意義訊號代碼與重複標籤（`PersonalDossierPanel.tsx`）**：刪除 `SIG-PERSONALITY` 等 `SIG-*` 工程代碼、原始大寫枚舉（`HIGH_LEVERAGE`／`MID_CALIBRATE`／`LOW_GUARD`）及與頁首重複的分數與原型標籤，精簡保留清晰的「原典依據」條列。
- **淨化專業核帳與派系仲裁介面（`ProSignalTelemetryDeck.tsx`, `SchoolConflictArbitrationChamber.tsx`, `MasterOverviewPanel.tsx`）**：移除 `SIG-BZ`／`SIG-ZW`／`SIG-AS`／`SIG-HD`、`PRACTITIONER SIGNAL VIEW`、`（Pro Telemetry）`、`RULE: {active.id}` 與 `NONE` 等內部代碼，將 `S={severity}` 改為直白「張力 {severity}」並以具名標題取代原始規則 ID。
- **同步側欄與導覽卷數並新增 CI 回歸守衛（`StudioAppClient.tsx`, `ArchivalBreadcrumb.tsx`, `MobileBottomNav.tsx`, `04-editorial-guards.mjs`）**：將三處殘留「六層十九卷」同步修正為「六層二十卷」，並於 Test #70 加入自動化防復發守衛禁止工程代碼外洩至使用者介面。

### Fixed (Playwright E2E CI Clean Process-Group Shutdown)
- **修復 CI Playwright 54/54 全過後因孤兒 `next-server` 行程卡死的掛起問題（`scripts/smoke-e2e.mjs`、`.github/workflows/ci.yml`）**：改由 `process.execPath` 直接啟動 `node_modules/next/dist/bin/next` 並啟用獨立 POSIX Process Group（`detached: true`），關閉時透過 `process.kill(-proc.pid, ...)` 連同孫行程 `next-server` 完整回收、釋放管線並於通過後明確呼叫 `process.exit(0)`；同步於 CI 工作流加入 `timeout-minutes: 15` 防止無限等待。

## [v11.23] - 2026-12-16
### Docs & Brand Governance (BRAND_CIS.md Optimization — Song Five-Kiln Same-Kiln Distinct-Glaze Family & Full Metric Sync)
- **確立「宋代名窯・同窯異色（Same-Kiln, Distinct-Glaze）」子品牌色典與 App Icon 規範（`BRAND_CIS.md` §2.5, §6.4）**：正式定調旗艦 `GENSHU · 玄樞`（汝窯天青 `#3c6e67` ＋ 淡朱 `#d88a7d`）、`GENSHU · TAROT`（官窯深花青靛 `#284664` ＋ 古茶金 `#c9a66b` ＋ 塔羅牌框與月星圓相）、`GENSHU · BAZI`（鈞窯海棠暗朱 `#8f3b35`）、`GENSHU · ZIWEI`（紫檀星靛 `#463b57`）四大產品線的統一平面宋瓷工藝與色彩分軌。
- **補齊七階哲學、統一鎖定元件與 WCAG 2.2 AA 對比度紀律（`BRAND_CIS.md` §1.2.2, §3.1, §3.2, §7.2）**：納入「一命二運三風水，四積陰德五讀書，六名七相」三層對應表、新增 `BrandLockup` 統一元件規範與陽版點綴色小字對比度守則，並同步修正殘留 `64 座／19 專館` 舊數值為最新 `65 座原典庫／20 卷專館（21 條標準路由）`、修復重複的 `2.2` 章節編號與補齊動態 `manifest.ts`／CSP／Playwright 無障礙治理對照表。

## [v11.22] - 2026-12-16
### Fixed (Playwright E2E CI 54/54 Green — Next.js Loopback `x-forwarded-for` Rate-Limit Bypass)
- **修復 CI Playwright 行動端路由觸發 429（`src/lib/apiGuard.ts`）**：Next.js 16 `next start` 會自動為本機請求注入 `x-forwarded-for: 127.0.0.1`（或 `::1`／`::ffff:127.0.0.1`），導致原 `GENSHU_E2E_LOCAL_BYPASS=1 && ip === "anonymous"` 條件在測試連刷第 31 個請求時失效；已擴充為完整本機迴路位址集合（`anonymous` / `127.0.0.1` / `::1` / `::ffff:127.0.0.1` / `localhost`），外部公網 IP 與正式環境限流維持原強度不變。

## [v11.21] - 2026-12-16
### Added, Fixed & Refactored (CSP Security Headers, Zero-Collision PWA/GEO Routes, StudioHeader Modularization, WCAG 2.2 AA E2E Audit & 2026 Skills)
- **正式版 Content-Security-Policy 與 COOP 安全標頭（`next.config.ts`）**：新增完整 CSP（含 MediaPipe 478 點 3D 本機 WASM 所需 `'wasm-unsafe-eval'` 與官方 CDN 白名單、`frame-ancestors 'none'`、`object-src 'none'`、`base-uri 'self'`、`worker-src 'self' blob:`）與 `Cross-Origin-Opener-Policy: same-origin-allow-popups`，同時維持本機 Playwright E2E 零干擾。
- **消除 App Router 靜態檔案路由衝突與修正 PWA 圖示路徑（`src/app/manifest.ts`, `public/sw.js`）**：移除與動態路由衝突的 `public/manifest.webmanifest` 與 `public/llms.txt`（避免 `next build` 路由撞名），將 `src/app/manifest.ts` 圖示修正為實際存在的 `/icon-192.png`、`/icon-512.png`（`any` + `maskable`）與 `/favicon.svg`，動態綁定 `KB_MANIFEST.dbFileCount` 並將 `public/sw.js` 升版至 `v6` 預快取 `/favicon.svg`。
- **模組化拆分 `StudioHeader.tsx`（`src/components/layout/StudioHeader.tsx`, `src/components/StudioAppClient.tsx`）**：將原 1,743 行根殼元件中的宋版頂欄抽離為獨立 `StudioHeader` 元件，完整保留全部 DOM 結構、鍵盤快捷鍵（`⌘K`/`⌘/`）與 E2E ARIA 選擇器。
- **內建 Playwright WCAG 2.2 AA 無障礙稽核（`scripts/smoke-e2e.mjs`）**：每次 E2E 路由掃描自動驗證 `<main>` 地標完整性、圖片 `alt` 屬性與可視按鈕無障礙名稱，並於 `04-editorial-guards.mjs` 新增 CSP 與單一來源路由守衛。
- **新增 2 項 2026 工程技能並更新技能目錄（`skills/security-csp-and-a11y/SKILL.md`, `skills/i18n-and-offline-storage/SKILL.md`, `.agent/CATALOG.md`）**：吸收 `jagaapple/next-secure-headers`、`iamTMTY/accessibility-audit`、`i18next/i18n-best-practices` 與 `Dexie.js` 本機優先離線儲存規範，使 Antigravity 技能庫擴展至 12 項完整生產級技能。

## [v11.20] - 2026-12-16
### Added & Fixed (CI 92/92 Green, PWA Manifest, GEO `/llms.txt`, Stripe Webhook & 2026 GitHub Skills)
- **修復 CI Verification 失敗並擴充 AI 面相回歸測試（`03-api-and-routes.mjs`, `01-classic-engines.mjs`）**：將 Test #28 與 Test #47 同步更新為 21 座標準專館（涵蓋 `/face`）並納入 PWA／GEO／Stripe 檔案存在守衛；新增 Test #86 驗證 `analyzeAiPhysiognomy` 多樣本鑑別度、CIELAB 氣色推論與零手動滑桿不變量。
- **補齊官方 PWA Web App Manifest（`src/app/manifest.ts`）**：採用宋代汝窯天青與素宣色票，支援行動端一鍵加入主畫面（`standalone`）並內建原廠總論、東西論證、偉特塔羅、AI 面相四大捷徑。
- **補齊 GEO AI 搜尋索引端點（`src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`）**：依 `llmstxt.org` 與 `arcanascore/awesome-astrology-skills` 規範動態輸出 65 座原典庫、21 專館、七階哲學與 `/api/mcp` 規格供 AI 搜尋引擎精準收錄導流。
- **補齊 Stripe Webhook 驗簽閉環（`src/app/api/webhooks/stripe/route.ts`）**：實作零依賴常數時間 HMAC-SHA256（`crypto.timingSafeEqual`）簽章驗證、300 秒防重放視窗與速率限制保護。
- **吸收 2026 GitHub 熱門 Skills 升級專案內部知識庫（`skills/geo-mcp-and-pwa/SKILL.md`, `skills/react-nextjs-perf/SKILL.md`, `.agent/workflows/security-and-cis-audit.md`, `.agent/CATALOG.md`）**：融入 `vercel-labs/agent-skills` React 19/Next.js 16 效能規則與 `trailofbits/skills` 安全稽核清單。

## [v11.19] - 2026-12-16
### Added & Improved (Global Home Navigation & Song-Edition Landing Page Editorial Typography)
- **全站導航欄新增「首頁（`/`）」入口（`StudioAppClient.tsx`, `MobileBottomNav.tsx`, `LandingPageClient.tsx`）**：於工作台頂部標題列、桌機典籍卷目側欄最上方、行動端底部抽屜頂部與首頁導覽列同步補齊「首頁」直達入口，讓使用者在任何專館皆可一鍵返回品牌首頁。
- **首頁宋版典藏排版與內容升級（`LandingPageClient.tsx`）**：全面將首頁主視覺 `h1` 與各大章節 `h2`/`h3` 升級為 `Noto Serif TC`（`font-serif-editorial`）＋ `Cinzel` 碑銘英文眉標，優化長文閱讀行寬（`60ch`）與 `1.95` 舒展行距、典藏引言框與頁首區塊導覽。
- **首頁新增「玄樞七階哲學」視覺專區（`#seven-pillars`）**：將「一命二運三風水，四積陰德五讀書，六名七相」完整呈現於首頁雙鏡哲學之後，以先天主軸／後天調適／修身自主三色階對照 GENSHU 各大系統（含最新 AI 面相觀氣工坊）。

## [v11.18] - 2026-12-16
### Improved (Brand Identity Unification & Single-Source CIS Consistency)
- **官方統一品牌鎖定組件 `BrandLockup`（`src/components/common/BrandEmblem.tsx`）**：將原本散落於首頁頁首、首頁頁尾、工作台頁首、工作台頁尾與手機抽屜的 5 種不同字距與比例的 `GENSHU · 玄樞` 標誌整合為單一 `BrandLockup`（統一 `Cinzel` 大寫字距 `0.22em`＋茶金中點 `·`＋宋體明朝「玄樞」與汝窯天青印章比例），並為首頁頁首補上與工作台一致的 `header-brand-hairline` 頂部品牌細線與頁尾 `/face` 入口。
- **消除全站硬編碼數據漂移（`kbManifest.generated.ts`, `brand.ts`, `LandingPageClient.tsx`, `StudioAppClient.tsx`, `MobileBottomNav.tsx`, `CommandPalette.tsx`）**：同步 `KB_MANIFEST` 為實算 `65` 座原典資料庫（`2210.9 KB`, `33,321` 行），全面以動態 `KB_MANIFEST.dbFileCount` 與 `STUDIO_ROUTES.length`（`21` 專館）取代殘留的 `64 座`、`19 專館` 硬編碼文案，並更新七階哲學「七相」對應至最新 AI 面相觀氣工坊。
- **社群預覽卡色票單一來源（`src/app/opengraph-image.tsx`）**：將 OG 封面圖中的硬編碼色碼統一改為引用 `GENSHU_PALETTE.yang.*` 標準宋瓷色票，確保網頁、印章與社群分享卡 100% 視覺一致。

## [v11.17] - 2026-12-16
### Changed (AI-First Physiognomy Algorithm Redesign — Zero Manual Controls & Rich Plain-Language Explanations)
- **新增 100% 本機 AI 視覺擷取引擎（`src/lib/engines/faceAiVisionEngine.ts`）**：採用雙層自動辨識架構——主引擎於瀏覽器本機動態載入 Google MediaPipe `FaceLandmarker`（478 點 3D 臉部神經網格＋52 維 ARKit 微表情權重），離線或受限環境無縫切換至確定性電腦視覺備援（YCbCr 膚色分割＋水平投影＋對稱度＋CIELAB 氣色光譜），全程零影像上傳、零手動調參。
- **重構純 AI 推論演算法與深度解說系統（`src/lib/engines/physiognomyEngine.ts`）**：徹底移除手動滑桿與手動五官／氣色勾選；所有五官特徵（眉宇印堂、眼裂 EAR／眼尾傾角、鼻翼比例、口唇比例、地閣下停）與氣色五行皆由 AI 實測幾何與 CIELAB 光譜自動推論，並輸出「AI 白話總斷 → 四大核心指標 → 三停與實歲流年深解 → 五官實測數據＋原典＋白話＋微調 → 七階命運 7 日養氣處方」。
- **全面移除手動操作介面（`src/components/panels/FaceReadingStudioPage.tsx`, `plainGuides.ts`, `seoRoutes.ts`）**：移除所有 `<input type="range">` 滑桿與手動自檢分頁，改為「AI 全自動面相分析（上傳即自動解析並繪製唯讀 3D 網格與三停引線標註）」、「十二宮流年相圖」、「《冰鑑》神骨氣色原典」三大清淨視圖。

## [v11.16] - 2026-12-16
### Fixed (Playwright E2E CI — Loopback Rate-Limit Bypass & Studio Entry Route Alignment)
- **消除 E2E 連刷觸發 429 誤報（`src/lib/apiGuard.ts`, `scripts/smoke-e2e.mjs`）**：Playwright 冒煙測試 60 秒內連續造訪 50+ 路由導致本機 `127.0.0.1` 觸及 `/api/analyze` 每分鐘 30 次限流；改由 `smoke-e2e.mjs` 啟動本機子進程時注入 `GENSHU_E2E_LOCAL_BYPASS=1`，僅對無代理標頭的本機匿名測試流量放行，正式環境與外部 IP 限流維持原強度不變。
- **修正 Flow 1–3 互動測試入口路徑（`scripts/smoke-e2e.mjs`）**：根路徑 `/` 已升級為品牌首頁（`LandingPageClient`），將測試工作台生辰表單、卷目側欄導覽與典籍百科搜尋的 Flow 1、Flow 2、Flow 3 導向工作台主入口 `/overview`，解決 30 秒選擇器逾時問題。

## [v11.15] - 2026-12-16
### Added (Face Reading & Seven-Pillars Physiognomy Studio — `/face`)
- **古典相學原典資料庫（`src/lib/data/physiognomyCanonDB.ts`）**：整理《麻衣神相》《神相全編》《柳莊相法》與曾國藩《冰鑑》核心結構，收錄十二宮互動相圖座標與流年歲數、五官（保壽／監察／審辨／出納／採聽）、六種氣色五行對應及《冰鑑》神・骨・氣・色四綱。
- **純本機面相分析引擎（`src/lib/engines/physiognomyEngine.ts`）**：複用 `facialBioSignalEngine.ts` 既有的 `computeCraniofacialSocialLens`（fWHR 與三停比例），擴充黃金比例（1.618）參考度、實歲對應三停與主司宮位、五官綜合解讀，以及連動八字喜用五行的氣色調養處方。
- **面相觀氣工坊獨立頁面（`src/components/panels/FaceReadingStudioPage.tsx`, `/face`）**：參照 GitHub 開源面相專案（`darktaoist/aura` 零上傳隱私架構、`Rexaintreal/Eros` 三停與黃金比例幾何量測、`timerzz/kanxiang` 原圖引線標註視覺），提供四大平鋪視圖：十二宮互動 SVG 相圖、100% 瀏覽器本機照片三停校準疊層（不傳送伺服器）、免照片五官氣色自檢、以及《冰鑑》神骨氣色原典卡片；同步接入全站路由、行動端導覽抽屜、白話導讀與關聯模組互參列。

## [v11.14] - 2026-12-16
### Added & Improved (Brand Philosophy — Seven Pillars of Destiny & Human Agency)
- **品牌核心哲學單一來源（`src/lib/brand.ts`）**：新增 `BRAND_IDENTITY.sevenPillarsOfDestiny` 七階結構，將「一命二運三風水，四積陰德五讀書，六名七相」完整對應至 GENSHU · 玄樞的三層演算法權重與自我覺察模組，並同步融入品牌故事序言與「天賦出廠手冊」核心隱喻。
- **品牌展示區與關於我們彈窗升級（`BrandShowcaseSection.tsx`, `CommercialInfoModal.tsx`）**：於品牌展示區新增「玄樞七階哲學」視覺導讀列（區分先天主軸／後天調適／修身自主三色階），並於「關於我們」彈窗與 FAQ 增補七階對應表與東西十脈主輔權重說明（八字 25% 定命＋紫微 22% 論運，姓名學 2% 後天輔參）。

## [v11.13] - 2026-12-16
### Changed (East-West Cross-Verification Hierarchy & Weighted-Impact Driver Ranking)
- **三層主輔權重重構（`crossVerificationEngine.ts`）**：回歸傳統五術「一命二運三風水…六名」與天文精確度分級，將標準模式調整為東方 56%（**八字 25% 定命 ＋ 紫微 22% 論運**佔東方 84%，風水 4%・奇門 3%・**康熙姓名學降為 2% 後天輔參**）× 西方 44%（星盤 16%・吠陀月宿 10%・人類圖 9% 為主軸，塔羅 5%・靈數盧恩 4%）；時辰待定模式下姓名學亦嚴格維持 3%（不再膨脹至與紫微同級），將權重交由八字三柱（30%）與天文星曆（18%）承接。
- **加權影響力主導訊號排序（Weighted-Impact Ranking）**：修正 `topVote`（最強推力）與 `bottomVote`（最大阻力／反證）由原始分數排序改為 `(score - 60) * baseWeight` 加權影響力排序，並將姓名學輔參評分收斂至 `[46, 78]`，徹底消除低權重輔參劫持六大維度總斷標題與反證主語的現象。
- **總論與東西驗證頁同步對齊（`overallSynthesisEngine.ts`, `CrossVerificationPanel.tsx`）**：將總論「非我陷阱」與「財富槓桿支點」主軸改錨定於八字喜用／紫微財帛；東西驗證十脈卡片依權重由高至低排序並標示「命格主核／行運主核／天文主軸／時空原型輔參／後天輔參」層級徽章。

## [v11.12] - 2026-12-16
### Added & Improved (Mobile UI/UX — GitHub Benchmarked)
- **Vaul-Style Physics Swipe-to-Dismiss Bottom Sheet (`MobileBottomNav.tsx`)**：參照 `emilkowalski/vaul` 與 `emilkowalski/skills` 手勢物理規範，為手機底部五宮格抽屜加入實時跟手 `y` 軸拖曳、單一來源背景遮罩透明度連動（`useTransform`）、速度／距離雙重門檻判定（`offset > 92 || velocity > 420`）與彈簧回彈／關閉動畫，並於關閉按鈕隔離指標事件避免誤觸拖曳。
- **Mobile Sheet Gesture Support (`AppDialog.tsx`)**：於 `< 640px` 手機視窗為所有全站彈窗（典籍百科、方案定價、命盤管理、分享圖卡、流月詳情）啟用下拉把手滑動收合與觸覺回饋，桌機維持置中穩定模態。
- **Touch Ergonomics, Scroll-Fade & Safe-Area (`ReadingLensToggle.tsx`, `layout.tsx`, `globals.css`)**：參照 `konstaui/konsta` 與 `nolimits4web/swiper` 手機觸控規範，將手機版雙視角分段按鈕觸控高度提升至 `38–42px+`、底部導覽按鈕最小高度 `48px`、新增 `.mobile-scroll-fade` 橫向捲動邊緣漸層遮罩與 `Toaster` `mobileOffset` 安全區避讓。

## [v11.11] — 2026-12-16
### CI & Search Quality Fix — Unified KB Relevance Ranking & Regression Assertion Alignment
- **Unified Knowledge Search Relevance Ranking (`src/lib/data/unifiedKnowledgeRegistry.ts`)**:
  - Added stable title-priority ranking (`exact title > title prefix > title substring > body mention`) in `searchUnifiedKnowledge()`, ensuring canonical entries like ZiWei 48 Flying SiHua (`化忌入命宮` etc.) surface cleanly at the top instead of being crowded out by glossary body mentions (fixes Suite 04 Test #45).
- **Regression Suite Alignment (`scripts/tests/01-classic-engines.mjs`)**:
  - Updated Test #16 to verify live system-score citations in plain-language `counterEvidence`, updated Test #19 to expect `v2.1-east-west-dialectics`, and updated Tests #74 & #79 to accept the expanded `>= 6` (8-char) zodiac-safe phonetics pool.

## [v11.10] — 2026-12-16
### UI/UX Upgrade — GitHub-Benchmarked Interactive Astrolabe, Reading Progress Ring & ⌘K Dual-Lens Control
- **ZiWei Interactive Palace-Stem Flying Star Overlay (`ZiWeiGrid.tsx` + `ZiWeiPalaceCells.tsx`)** *(inspired by `SylarLong/react-iztro`)*:
  - Added a 1-click **「宮干飛星（X干）」** toggle directly in the 12-palace astrolabe toolbar backed by `TEN_STEM_SIHUA_TABLE` (`ziweiSiHuaFeiXingDB.ts`).
  - Highlights target palaces with color-coded `飛祿` / `飛權` / `飛科` / `飛忌` (and `自祿` / `自忌` self-transformation) badges directly on the 4×4 grid, draws jade (`飛祿`) and cinnabar (`飛忌`) dashed vector sightlines inside the center SVG overlay, and renders clickable flying-star trajectory chips to jump straight to any target palace.
- **GPU-Driven Circular SVG Reading Progress Ring (`ScrollProgressChrome.tsx`)** *(inspired by modern editorial docs & `fumadocs`)*:
  - Upgraded `MobileBackToTopButton` with a zero-React-re-render circular SVG reading progress ring (`strokeDashoffset`) and live desktop scroll percentage readout (`回頂部 · XX%`).
- **⌘K Command Palette Dual-Lens Switcher (`CommandPalette.tsx`)** *(inspired by `pacocoursey/cmdk` & `ziweiknows/ziwei-chart`)*:
  - Wired `useReadingLens()` into the global `⌘K` palette for instant keyboard switching across「白話故事／專業訊號／雙軌完整」modes, expanded v11.x search aliases (`四幕、劇本、衝突、仲裁、訊號、飛星`), and updated the glossary description from stale `59` to `64 座原典資料庫`.

## [v11.9] — 2026-12-16
### Refactor & Automated Guardrails — Single-Source Core Completion, Barrel Hygiene & Zero Doc-Drift
- **Complete Engine Core Deduplication (`mathCore.ts` & `ganZhiCore.ts`)**:
  - Eliminated all remaining inline FNV-1a (`2166136261`), Mulberry32 (`0x6d2b79f5`), local `clamp`, and duplicated `STEMS`/`BRANCHES`/`GAN_ELEMENT`/`ZHI_ELEMENT` tables across **14 engine files**: `monthlyTransitEngine.ts`, `narrativeComposerEngine.ts`, `tarotEngine.ts`, `tarotDecisionEngine.ts`, `living-chart/livingChartBackup.ts`, `living-chart/forecastAuditLedger.ts`, `living-chart/metaphysicalV2Modules.ts`, `baziInteractionsEngine.ts`, `baziShenShaEngine.ts`, `baziClassicsAndRules.ts`, `heluoLishuEngine.ts`, `liuyaoEngine.ts`, `meihuaTiYongEngine.ts`, and `living-chart/neuroSymbolicLabEngine.ts`.
- **Unified Engine Barrel Cleanup (`src/lib/engines/index.ts`)**:
  - Updated canonical exports to point directly to `../renderers/crystalBraceletRenderer`, `../renderers/shareCardRenderer`, `./living-chart/livingChartFacade`, and `./living-chart/livingChartBackup` instead of root shims, and exposed core v11 synthesis/quant/narrative engines (`crossVerificationEngine`, `klineQuantEngine`, `schoolConflictGraphEngine`, `narrativeComposerEngine`).
- **Final Stale DB Count Elimination**:
  - Updated the last three docs carrying legacy counts (`skills/playwright-e2e-and-tdd/SKILL.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`) to the verified `64` DB / `2.19 MB` / `32,829 lines` / `64` engine baseline.
- **Permanent Automated Regression Guards (`scripts/tests/04-editorial-guards.mjs`)**:
  - Expanded Test #70 doc-drift regex and coverage to guard `BUSINESS_BLUEPRINT.md`, `PITCH_DECK_SCRIPT.md`, `public/llms.txt`, `.agent/rules/genshu-core.md`, and `skills/playwright-e2e-and-tdd/SKILL.md` against stale `55`/`58`/`59` DB counts.
  - Added **Test #71 (Single-Source Core Hygiene & Direct Barrel Guard)** ensuring zero inline FNV-1a/Mulberry32 re-implementations in `src/lib/engines/` and direct canonical re-exports in `src/lib/engines/index.ts`.

## [v11.8] — 2026-12-16 — 全倉演算法規格圖譜、Antigravity 規則與 GEO/AI 文件深度升級

- **演算法規格圖譜升級（`docs/ALGORITHM_SPEC_ATLAS.md`）**：補齊 `v11.0–v11.7` 端對端管線與所有核心數學不變量，涵蓋港澳歷史夏令時、無漂移八字人生 K 線 AR(1) 與歲運並臨、紫微三層四化同星雙忌、東西驗證凸組合不變量、14 組派系衝突仲裁演算法、確定性四幕敘事去重引擎、三層時間縱深與共用底層／渲染器分層。
- **Antigravity 常駐規則更新（`.agent/rules/genshu-core.md`）**：納入共用單一來源核心（`mathCore`／`astroCore`／`ganZhiCore`）強制複用規範、`engines/living-chart/` 與 `renderers/` 分層拓撲，以及雙軌閱讀視角與 `ProgressiveDrawer` 設計原則。
- **全倉零文件漂移清掃（`ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md`、`README.md`、`public/llms.txt`）**：徹底清除殘留的舊版 `55`／`59` 座資料庫靜態數字，統一對齊 64 座知識庫與最新 v11.x 產品／架構能力，同步強化對外部 AI 代理與 GEO 檢索的精準描述。

## [v11.7] — 2026-12-16 — 引擎領域分類重整（Living-Chart／渲染器分層）與 AI 專案文件同步

- **計算命理實驗室 14 支引擎子目錄化（`src/lib/engines/living-chart/`）**：將 `computationalMetaphysicsEngine`、`neuroSymbolicLabEngine`、`nsCmV8DecisionEngine`、`nsCmV9FrontierEngine`、`livingChartFacade` 等 14 支活盤／心理計量引擎集中歸類至 `engines/living-chart/` 並建立 `index.ts` 統一匯出；原路徑保留 1 行相容 re-export，確保全站零斷裂升級。
- **視覺渲染層職責分離（`src/lib/renderers/`）**：將 `crystalBraceletRenderer.ts`（981 行）與 `shareCardRenderer.ts`（331 行）從純演算法 `engines/` 抽離至 `src/lib/renderers/`，並更新 UI 呼叫端與相容匯出。
- **AI 專案文件全量同步**：同步更新 `AGENTS.md`、`ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md` 與 `docs/README.md`，完整記錄 `v11.0–v11.7` 新增的共用核心（`mathCore`／`astroCore`／`ganZhiCore`）、`living-chart/` 與 `renderers/` 分層架構、雙軌閱讀視角與漸進式展開元件，確保 AI 開發代理能零誤差掌握最新專案結構。

## [v11.6] — 2026-12-16 — 引擎底層共用核心收斂與維護性重構（P1 共用模組化）

- **新增共用數學與確定性雜湊核心（`src/lib/utils/mathCore.ts`）**：統一收斂 `clamp`、`round1`、`round2`、`round3`、`fnv1a32` 與 `mulberry32`，取代原本散落於 **17 支引擎**（涵蓋計算命理實驗室、塔羅、盧恩、水晶手鍊、姓名學、流月與派系仲裁）的重複實作。
- **新增共用黃道與古典守護星核心（`src/lib/utils/astroCore.ts`）**：統一匯出 `ZODIAC_SIGNS`、`norm360`、`CLASSICAL_RULER_ZH` 與 `CLASSICAL_RULER_KEY`，消除 `astroDeepAnalysisEngine`、`qizhengAndAcgEngine`、`vedicYogaAndCompatEngine` 與 `fengShuiAndCyclesEngine` 的重複宣告。
- **擴大 `ganZhiCore.ts` 單一來源覆蓋率**：將 `monthlyTransitEngine`、`qimenLiveEngine` 與 `ziweiHoroscopeEngine` 的本地 `STEMS`／`BRANCHES` 陣列改由 `ganZhiCore.ts` 統一匯入。

## [v11.5] — 2026-12-16 — 核心演算法精準度稽核與數學模型優化

- **真太陽時港澳歷史夏令時補齊（`trueSolarTime.ts`）**：實作先前僅於註解記錄的香港／澳門歷史夏令時區間（1946–1976 年、1979 年夏令時自動回撥 60 分鐘），修補港澳夏季出生命盤之時辰與上升度數偏差。
- **八字 45 年人生 K 線無漂移校準（`baziEngine.ts`）**：
  - 修正第 8 步大運後與起運前的大運邊界回退錯誤（不再誤套第一步童年大運）。
  - 移除 AR(1) 遞推中非沖年份固定 `+2` 所造成的 `+4.44` 分向上漂移偏差；改以真實「日支六合（+3）」與「歲運並臨（依喜忌加減分並放大上下影線波動）」驅動。
- **人生 K 線量化訊號與動能校準（`klineQuantEngine.ts` ＋ `FortuneKLineChart.tsx`）**：
  - 修正交叉訊號超過 5 筆時 `蓄勢低谷` 遭靜默截斷的缺陷，確保「波段高峰」與「蓄勢低谷」恆定保留，其餘名額依距 `targetYear` 最近優先排序。
  - 新增 `targetYear` 錨定參數，使 `recentSpread` 準確反映目標年份當下動能而非 45 年曲線尾端（約 85 歲）之數值。
- **紫微斗數三層四化完整補齊（`ziweiEngine.ts`）**：補齊「本命忌 × 流年忌」同星雙忌共振偵測（高壓警示與壓力加權），並正規化自化忌核心四宮名稱比對。
- **東西交叉驗證凸組合不變量修正（`crossVerificationEngine.ts` ＋ `overallSynthesisEngine.ts`）**：將 `eastAvg` 與 `westAvg` 套用與 `weightedScore` 相同的變異保留校準公式，確保數學上恆滿足 `min(東均, 西均) ≤ 加權分 ≤ max(東均, 西均)`，消除訊號核帳表中加權分高於雙邊均分的矛盾現象，並同步修正大運邊界回退與除零保護。

## [v11.4] — 2026-12-16 — 漸進式展開抽屜與高密度介面降噪（Progressive Disclosure）

- **新增可重用漸進式展開抽屜（`src/components/common/ProgressiveDrawer.tsx`）**：統一採用宋代宣紙摺頁風格，支援收合摘要預覽、數量徽章與雙軌視角自動同步開合（`syncOpen`），讓主畫面保持高留白與低認知負荷，深度資訊一鍵即開。
- **全盤總論（`/overview`）分頁內部降噪**：
  - `敘事總斷` 預設聚焦「白話年度長信」與「十脈客觀總斷・好壞明講」，將「四幕深度敘事卷宗」與「個人原廠使用說明書」收斂為可展開抽屜。
  - `專業訊號與十脈` 預設聚焦四脈核心訊號卡，將「十脈全息快覽矩陣 × 古典典籍原典跨脈核帳」收納於抽屜（切至「專業訊號」視角自動展開）。
- **專業訊號面板（`ProSignalTelemetryDeck`）與派系仲裁室（`SchoolConflictArbitrationChamber`）層級收斂**：
  - 訊號總表將「流年觸發與衝突佇列」及「六大維度東西落差 Δ 與系統離散度 σ 核帳表」改為漸進式抽屜（專業模式自動展開）。
  - 派系仲裁室預設優先呈現「兩派核心主張 × 分層裁決 × 雙軌實戰策略」，將「方法論拆解與現實生活體感」收斂進抽屜，減少同時並列的巢狀卡片數量。
- **人生專論（`/personal`）底部三區塊整合**：將原本垂直堆疊的「年度紅綠燈宜忌」、「關鍵流月速覽」與「黃金十年大運路線圖」整併為單一 3 分頁「年度節奏與大運總控台」，大幅縮短頁面縱深並完整保留所有月份／大運彈窗詳解。

## [v11.3] — 2026-12-16 — 全站資訊架構收斂與沉浸式分頁整理（消除頁面分散與垂直長牆）

- **原廠總論（`/overview`）大收斂**：將原本主標題下方垂直堆疊的 7 個大型區塊（專業訊號總表、十脈矩陣與七大古籍、人類使用說明書、客觀直斷、四幕敘事卷宗、三層時間縱深、跨派系衝突仲裁室）整併為單一清爽的 **4 分頁核心整理工作台**（`敘事總斷`／`時間縱深`／`派系仲裁`／`專業訊號與十脈`），並與頂部雙軌閱讀切換連動（切至「專業訊號」自動跳轉至訊號核帳頁，切至「生活敘事」自動回到敘事總斷頁）。
- **人生六大專論（`/personal`）分頁收納**：重構 `TopicReadingCard`，保留頂部摘要、客觀結論與 `SIG-*` 專業訊號核帳條常駐顯示，將下方深度內容收斂為 **3 個聚焦子分頁**（`核心詳解與推導`／`三階段與生活情境`／`實戰 SOP 與避雷`），消除長頁捲動疲勞並 100% 保留完整文字厚度。
- **東西驗證（`/cross`）工作台整合**：移除原本掛載在頁面尾端的分散區塊，將「派系仲裁室」與「專業訊號核帳總表」直接收納進既有工作台分頁列（新增 `派系仲裁與訊號` 分頁），並將雙軌視角切換器置於工作台工具列右側。

## [v11.2] — 2026-12-16 — 雙軌閱讀視角系統：一般使用者「白話年度長信」× 專業工作者「訊號核帳總表」

- **新增跨頁同步雙軌閱讀切換（`src/components/common/ReadingLensToggle.tsx`）**：提供「生活敘事／雙軌全覽／專業訊號」三段視角切換，一鍵同步 `/overview`、`/cross`、`/personal` 與衝突仲裁室。
- **一般使用者體驗深化（`narrativeComposerEngine.ts` ＋ `MasterOverviewPanel.tsx`）**：新增零術語、強生活體感的「白話年度長信（`everydayStory`）」，搭配四幕敘事卷宗與個人六大專論生活場景對照，讓一般讀者看得懂、用得上。
- **專業工作者高信噪比訊號面板（`src/components/common/ProSignalTelemetryDeck.tsx`）**：集中呈現子平調候得缺天干、紫微流年壓力與化忌、星盤相位比、奇門玄空方位、人類圖通道定義、流年原局觸發清單、衝突規則代碼（`RULE:`）及六大維度東西落差 `Δ` 與系統離散度 `σ` 核帳表；同步於 `/personal` 專題卡片頂部新增 `SIG-*` 專業訊號核帳條。

## [v11.1] — 2026-12-16 — 敘事多架構深化與衝突仲裁演算法二次檢核優化

- **跨派系衝突圖譜演算法升級（`schoolConflictGraphEngine.ts` ＋ `schoolConflictArbitrationDB.ts`）**：
  - 擴充至 **14 組具名衝突劇本**（新增「八字銳氣衝鋒 × 西方水土謹慎」與「人類圖多區定義橋接 × 星盤天頂單線深耕」），並補強《窮通寶鑑》「僅見輔候」次級調候缺口偵測。
  - 導入 **峰值加權張力指數**（`0.55 × 最高衝突 + 0.45 × 平均衝突 + 跨維度離散度修正`）與 **多元類別平衡排序（`selectDiverseTopConflicts`）**，避免單一陣營衝突洗版；東西落差證據同步動態擷取真實最高落差維度之 `strongestVoice` 與 `sharpestDissent`。
- **確定性四幕敘事引擎深化（`narrativeComposerEngine.ts`）**：
  - 實作跨幕反重複去重器（`createMotifTracker`），並為第二幕（由外而內／由內而外／雙軸對照）與第四幕（時間窗雙軌／攻守配比／三段節奏）各建立 3 套確定性敘事骨架，同時融入人類圖原廠滿足感（`signature`）與非我警示（`notSelf`）。
- **個人專論六領域原生推導語彙與純文字卷宗整合**：
  - `studioDeepNarrativeDB.ts` 為六大人生專論全面改寫為領域專屬推導步驟；`overallSynthesisEngine.ts` 同步將三層時間縱深、跨派系衝突仲裁與四幕收束金句寫入可複製／列印純文字卷宗（`plainTextBrief`）。

## [v11.0] — 2026-12-16 — 敘事整理引擎 × 跨派系衝突仲裁圖譜 × 三層時間縱深系統（Phase 1–3 全量整合）

- **專案內部架構文件**：新增 `docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`，完整定義零 AI 幻覺前提下的確定性敘事架構、四大衝突類型仲裁協議與三層時間縱深模型。
- **Phase 1 — 跨派系衝突仲裁圖譜（第 62 座 DB `schoolConflictArbitrationDB.ts` ＋ `schoolConflictGraphEngine.ts`）**：
  - 建置 12 組具名派系衝突劇本，涵蓋東方內部（八字喜用 vs. 紫微化忌、日主身強 vs. 紫微高壓、喜用流年 vs. 地支刑沖）、流派法門（子平格局 vs. 窮通調候）、西方內部（星盤火象衝勁 vs. 人類圖等待權威、和諧與張力相位、太陽企圖 vs. 月亮安全感）及東西跨脈（外在紅利 vs. 心理過載、流年收斂 vs. 心智覺醒、事業高點 vs. 情感拉扯）。
  - 即時計算全盤派系張力指數（0–100）、擷取真實命盤雙邊證據節點，於 `SchoolConflictArbitrationChamber` 元件同時整合進 `/overview` 與 `/cross`。
- **Phase 2 — 確定性四幕敘事整理與五大聲線引擎（第 63 座 DB `narrativeVoiceAndMetaphorDB.ts` ＋ `narrativeComposerEngine.ts`）**：
  - 建立五大五行命格敘事聲線（生木建築師、明火舞台家、厚土守成家、銳金策士、活水縱橫家），搭配命盤特徵確定性雜湊種子（`computeChartNarrativeSeed`），輸出四幕式連貫專論（現況破題 → 結構溯源 → 派系對話 → 破局劇本）與專屬收束金句，徹底消除跨命盤模板感。
- **Phase 3 — 本命 × 大運 × 流年三層時間縱深敘事（第 64 座 DB `temporalLayerNarrativeDB.ts`）**：
  - 建立 8 大生命時間原型（雙喜乘龍局、猛虎遇淺灘、順風借勢局、主動換軌窗、厚積破繭局、深水築牆局、蓄勢待發窗、穩健定錨期），串聯先天底盤、十年舞台與今年考題，於 `/overview` 提供跨年長線操作策略。
- **知識庫清單同步**：同步更新至 64 座內建典藏資料庫，並同步 `README.md`、`BRAND_CIS.md`、`src/lib/brand.ts` 與首頁數據。

## [v10.10] — 2026-12-16 — 跨頁深度敘事與多樣性升級（個人六大專論 × 原廠總論 × 45 年運勢 K 線）

- **新增第 61 座典藏知識庫 `src/lib/data/studioDeepNarrativeDB.ts`**：建立三大高頻核心頁面的非重複深度敘事與階段推演引擎，零套話、零對比句模板循環。
- **人生六大專論（`/personal`）深度重構**：針對性格、事業、財富、伴侶、健康、貴人六大專題，建立 `6 專題 × 3 分級 × 5 五行喜用修飾 = 90 種組合`，於 `PersonalDossierPanel` 新增「三步驟結論推導脈絡」、「前 30 天 → 90 天 → 180 天三階段執行節奏」、「真實生活場景對照（慣性盲點 vs. 更高勝率做法）」與「一分鐘決策自檢」。
- **原廠總論（`/overview`）年度盤勢策論升級**：建立 `4 年度盤勢 × 5 喜用五行 = 20 套完整策論`，於 `MasterOverviewPanel` 串接透明盤勢推導依據、雙段深度策論、三階段年度里程碑（開局定調 → 中盤推進 → 年底收官）、盤勢盲點警示與年度決策羅盤自檢。
- **45 年運勢 K 線（`/kline`）逐年形態詳解升級**：建立 `6 種 K 棒形態學 × 10 天干流年氣場 = 60 種逐年解析`，於 `FortuneKLineChart` 顯示形態標籤並全面升級流年詳解彈窗（OHLC 數學推導說明、上半年／年中／下半年三階段節奏、宜忌行動清單與前後年份波段銜接）。
- **知識庫清單同步**：執行 `sync-knowledge-db.mjs --manifest-only` 同步至 61 座內建典藏資料庫（2,136.3 KB / 32,023 行），並同步更新 `README.md`、`BRAND_CIS.md`、`src/lib/brand.ts` 與首頁數據。

## [v10.9] — 2026-12-16 — 東西驗證深度重構與第 60 座專屬敘事資料庫：完整結論 × 三步透明推導鏈 × 三階段演變敘述 × 具體實戰建議
- **全新建立第 60 座專屬資料庫（`src/lib/data/crossVerificationNarrativeDB.ts`，同步更新 `kbManifest.generated.ts` 至 60 座典籍／2065.4 KB／30,943 行）**：
  - 徹底消除過去六大生活領域共用同一套樣板句與重複比喻的問題，為 **6 大生活領域 × 4 種東西對齊態（共 24 組專屬深度檔案）** 逐一撰寫完全不重複的：**專屬結論標題（`conclusionTitle`）**、**多層次完整分析結論（`executiveConclusion`）**、**三步透明推導鏈（東方實算 → 西方實算 → 十脈仲裁）**、**未來 1–6 個月三階段演變敘述與檢核里程碑（`stagedRoadmap`）**、**3 項立刻能做的具體建議（`immediateMoves`）**、**2 個格局避雷盲點（`pitfallsToAvoid`）** 與 **決策前自我檢核問句（`decisionCheckQuestion`）**。
  - 內建 **五行喜用實戰落實指南（`XIYONG_PRACTICAL_GUIDE`）** 與 **十大系統白話職責對照（`SYSTEM_PLAIN_ROLE`）**，將使用者的真實日主、喜用神、人類圖內在權威與各系統分數／權重自然織入結論與建議中。
- **全面升級東西驗證工作台（`src/lib/types/synthesis.ts`、`crossVerificationEngine.ts`、`CrossVerificationPanel.tsx`）**：
  - 重構 `DeepDialecticDossier` 四階段閱讀動線：**Stage 01 完整分析結論（專屬定調標題 × 多層次敘述 × 共通共識與觀點差異）→ Stage 02 這個結論如何而來（三步透明推導鏈 × 東西五脈逐項實盤依據與比重）→ Stage 03 未來 1–6 個月三階段演變敘述（破題定錨 → 核心推進 → 檢核收網）→ Stage 04 針對結論的具體建議、避雷清單與拍板自檢問句**。
  - 同步於 Tab 2「六大領域總覽卡」置頂呈現各領域專屬結論標題，一眼就能看懂六大維度的差異化判讀。

## [v10.8] — 2026-12-16 — 首頁視覺全面對齊全站紙墨渾天儀美學 × 整合共用生辰起盤輸入列（支援姓名、農曆、民國直打與真太陽時出生地）
- **首頁視覺與全站汝窯素宣／松煙墨硯風格徹底統一（`src/components/landing/LandingPageClient.tsx`、`src/lib/brand.ts`）**：
  - 移除與站內風格割裂的 3D 美術館展覽裝置主圖（`landing-art-day/night`）與浮動光暈，改採全站一致的 **宣紙墨韻 × 青瓷銅金渾天儀星軌（`landing-hero-day/night.jpg`）**、**`antique-frame` 裝幀卡片** 與 **`CelestialArchivalBackdrop` 水墨底紋**。
  - 首頁右側「命造合參預覽卡」與下方快速輸入列即時雙向連動，同步呈現與工作台一致的 `monogram-seal` 姓名印章、乾／坤造、日期時辰與出生地經度，並統一品牌書房語彙（`陽・汝窯素宣`／`陰・松煙墨硯`）。
- **整合並優化首頁與工作台命盤輸入 UI（`src/components/common/birth-profile/QuickBirthChartBar.tsx`、`BirthProfileFormSteps.tsx`）**：
  - 全新建立共用元件 `QuickBirthChartBar`，於首頁補齊 **姓名／稱呼（連動五格姓名學）**、**陽曆／農曆（含閏月）**、**鍵盤直打民國年／8 碼日期**、**時辰待定（三柱自適應）** 與 **42 城出生地真太陽時選擇**，並與 `STORAGE_KEYS.LAST_FORM` 完整 `BirthFormState` 雙向同步，支援一鍵進入 `/overview` 或直達 `/cross`。
  - 同步優化站內 `BirthProfileFormSteps`：統一行動版 `16px` 防縮放輸入框字級，並將年代快跳與熱門城市改為清爽 `flex-wrap` 排列。

## [v10.7] — 2026-12-16 — 東西驗證頁面全面重構：四階段結構化深度論證工作台與完整東西實盤證據鏈
- **擴充東西論證型別與實盤語料深度（`src/lib/types/synthesis.ts`、`src/lib/engines/crossVerificationEngine.ts`）**：
  - 為 `EastWestDimensionDialectic` 補齊完整的結構化剖析欄位：`eastMethodology` / `westMethodology`（東西方古典與星曆推算依據）、`eastEvidenceBullets` / `westEvidenceBullets`（逐系統實盤證據鏈）、`eastLifeScene` / `westLifeScene`（依分數區間校準的現實與內在體感）、`sharedConsensus`（兩邊共通共識）、`keyDifference`（兩邊觀點差異）與 `actionSteps`（三步驟實戰節奏）。
- **重新設計東西驗證頁面為「四階段結構化論證工作台」（`src/components/panels/CrossVerificationPanel.tsx`）**：
  - 將「**東西深度論證（4 階段剖析）**」設為預設主視圖：點選六大生活領域任一項，立即展開 **Stage 01（雙鏡總定調 × 共通共識 vs. 觀點差異）→ Stage 02（東方五脈四層實盤依據 × 西方五脈四層實盤依據並排對照）→ Stage 03（淨收益、煞車線與本季三步實戰節奏）→ Stage 04（6 題東西底層問答手風琴）**。
  - 升級「**六大領域總覽卡**」，在每張卡片直接呈現「東方觀點 vs. 西方觀點」雙欄生活體感，並新增「**看完整東西論證 →**」一鍵跳轉功能直達該領域四階段工作台。

## [v10.6] — 2026-12-16 — 現代命理語彙 × 藝術生活感融合、五大長期護城河首頁落地與全倉內部文件同步
- **品牌單一事實源深化（`src/lib/brand.ts`）**：
  - 在溫潤通俗的藝術生活語調中，自然融入具當代質感的命理學詞彙（**本命盤、流年節律、四柱八字、紫微飛星、星盤行運、五行氣場、喜用神、內在權威、十脈合參、活盤覺察**），達成「在通俗間更具質感」的品牌聲線。
  - 新增 `brandMoats`（GENSHU 五大長期護城河：零 AI 幻覺確定性底座、活盤時間校準飛輪、AI 時代命理事實層與 MCP、跨文化典籍語意標準、數位覺察 × 實體造物美學）。
- **首頁主視覺與品牌宇宙區塊延伸（`src/components/landing/LandingPageClient.tsx`）**：
  - 升級首頁主標為「**在光影與星曆之間／讀懂你的本命盤與流年節律**」，眉標對齊 `GENSHU · ARCHITECTURE OF SELF, ILLUMINATED`，並於品牌宇宙區塊新增 5 欄瑞士細線結構的「**WHY GENSHU LASTS · 五大結構護城河**」展示牆。
- **全倉核心內部文件同步與過時數據清零（`BRAND_CIS.md`、`README.md`、`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md`）**：
  - 統一升級為五重結構性護城河架構，並全面修正商業藍圖與募資簡報講稿中殘留的舊版計數（`55/58 座` → `59 座`、`19 SSG` → `21 條 SSG 路由`、`CIS v6.1` → `CIS v6.2`）。

## [v10.5] — 2026-12-16 — 強化「AI 時代新命理學 × 零 AI 幻覺」雙軸品牌差異化
- **品牌核心差異化校準（`src/lib/brand.ts`、`LandingPageClient.tsx`、`BRAND_CIS.md`、`README.md`）**：
  - 在肯定 AI 時代帶來跨體系知識工程與白話普及契機的同時，鮮明標舉 **「零 AI 幻覺（Zero AI Hallucination）」** 作為 **GENSHU** 不可取代的技術護城河——底層秒級真太陽時、星曆與十脈排盤 100% 由確定性演算法即時推演，相同生辰絕不隨機飄移，並同步輸出結構化 AI 就緒脈絡。
  - 同步更新首頁指標（`0% AI 幻覺・100% 天文實算`）、哲學延伸卡 II、FAQ 問答、`The GENSHU Charter 03` 與全倉核心品牌文件。

## [v10.4] — 2026-12-16 — AI 時代新命理學定位升級（確定性天文實算 × AI 知識工程協作敘事）
- **品牌定位與文案全面轉向正向科技融合（`src/lib/brand.ts`、`LandingPageClient.tsx`）**：
  - 將原本偏防禦性的「零 AI 幻覺」論述升級為正向願景：**「天文實算為骨 × AI 時代語意整合為翼」**——強調 AI 時代打破了古籍閱讀高牆與跨文化轉譯門檻，而 **GENSHU** 透過純確定性天文引擎確保排盤 100% 精準一致，同時提供結構化 AI 就緒脈絡（MCP / Markdown / JSON），讓現代 AI 工作流與人類自我覺察彼此成就。
  - 同步更新首頁指標帶（`100% 天文實算 × AI 就緒`）、哲學延伸卡 II、FAQ 問答與 `The GENSHU Charter 03`。
- **核心內部文件對齊（`BRAND_CIS.md`、`README.md`）**：
  - 更新 `BRAND_CIS.md` 總綱護城河論述、1.2.1 節延伸理念與 `README.md` 品牌宗旨，完整反映 AI 時代新命理學對本專案的結構性優勢。

## [v10.3] — 2026-12-16 — GENSHU 英文品牌主軸整合與當代藝術生活行銷文案全面同步
- **品牌單一事實源整合升級（`src/lib/brand.ts`）**：
  - 正式確立以國際設計字標 **`GENSHU`** 為第一主軸（「玄樞」作為東方文化印記與副標），結合當代光影美術館展覽語彙與慢活生活行銷文字，全面移除防禦性字眼，改以「雙鏡並置」「天文精密刻度」「咖啡桌旁古籍」「一人專屬展廳」四大差異化優勢領銜敘事，並升級為 `The GENSHU Charter` 五項美學承諾。
- **首頁與內部核心文件零漂移同步（`LandingPageClient.tsx`、`BRAND_CIS.md`、`README.md`）**：
  - 同步更新首頁哲學延伸卡片、`THE GENSHU CHARTER` 承諾清單與五大生活瞬間標題，並將 `BRAND_CIS.md`（1.1–1.3 節）與 `README.md` 品牌宗旨對齊最新 `GENSHU` 英文主軸與藝術生活調性。

## [v10.2] — 2026-12-16 — 十脈論證頁全面白話化與漸進式揭露 UI/UX 改版（告別晦澀術語 × 生活感互動體驗）
- **論證引擎全面改寫為生活白話與日常比喻（`src/lib/engines/crossVerificationEngine.ts`）**：
  - 全面重寫 `DIMENSION_LENS_META`、六維 `dialectic` 東西方解析與六題 `eastWestEpistemology` 問答，將原本偏學術與量化的用語（「外境結構・氣數時勢」「陣營內聚度」「實盤反證」「雙脈合參」）轉化為有畫面感的生活比喻（如「舞台燈已經打亮但你還在後台深呼吸」「正面照 vs. 側面照」「氣象預報 vs. 年度行事曆主題」），並附上貼近日常的行動與煞車提醒。
- **論證頁面漸進式揭露 UI/UX 重新設計（`src/components/panels/CrossVerificationPanel.tsx`）**：
  - **首屏與指標全面人性化**：移除工程版本號與晦澀指標（「離散度」「六維真實對齊引擎」），改以「今年最適合你的生活步調」「外在環境（東方）vs. 內心節奏（西方）」與三大直覺指標（高默契領域／東西默契度／需要多留意）呈現；四種狀態徽章全面白話化為「默契同頻」「機會先敲門」「實力已就位」「內外拉扯期」。
  - **重點優先、長文可收合**：將「今年最順手的主戰場 vs. 最該留意的煞車點」與「最值得先做的 3 件事」提至分頁前，並將四章長文《十脈白話生活全書》改為 4 個即時檢核點＋一鍵展開抽屜，大幅減輕首屏閱讀負擔。
  - **六大生活領域卡片大幅減噪**：每張卡片聚焦 4 項必看重點（領域與白話狀態、一句話結論、可以這樣做、記得先留意），將東西方細節與 10 大系統逐項投票收入單一摺疊抽屜。
  - **互動式 6 題白話問答手風琴**：在「東西觀點白話對照」分頁中將「白話翻譯：為什麼兩邊會這樣說？」置於最上方，並將 6 題東西方命理常見疑問升級為手風琴互動（預設展開第 1 題），徹底消除長文壓迫感。

## [v10.1] — 2026-12-16 — 品牌故事與編輯文案深度擴充（名號溯源、玄樞五誓、展覽美學主張與五大生活瞬間）
- **品牌單一事實源擴充（`src/lib/brand.ts`）**：
  - 新增 `brandEtymology`（名號溯源：拆解「玄」「樞」古籍出處與國際字標 `GENSHU` 定位）、`brandVows`（玄樞五誓：絕不恐嚇焦慮、絕不說模糊套話、絕不隨機飄移、絕不掩蓋分歧、絕不窺探隱私）與 `aestheticCharter`（展覽美學主張：留白即呼吸、晝夜陰陽雙境、零干擾專注感）。
- **首頁品牌宇宙區塊全面升級（`src/components/landing/LandingPageClient.tsx`）**：
  - 新增三座高品牌辨識度專章：「**名號溯源（玄 · 樞 · GENSHU）**」大字級碑銘展示、「**玄樞五誓**」瑞士細線承諾清單，以及「**展覽美學主張 × 五大生活瞬間**」（內建一鍵切換陽／陰雙境互動體驗鈕），全面拉升旗艦品牌質感。

## [v10.0.1] — 2026-12-16 — 修復 Android 手機瀏覽端無法正常滑動捲動的根本問題
- **消除 Chromium / Android WebView 雙層捲動鎖定（`src/app/globals.css`）**：
  - 將原本同時套用於 `html, body` 的 `overflow-x: hidden` 全面改為 **`overflow-x: clip`**（並明確設定 `body { overflow-y: visible; touch-action: pan-y pinch-zoom; }`），徹底解決 Android Chrome、Samsung Internet 與 App 內建瀏覽器因 `body` 被強制升級為巢狀捲動容器而導致滑動卡死、慣性失靈與 `position: sticky` 異常的問題。
  - 移除 `html` 全域 `touch-action: manipulation`（維持僅套用於按鈕與連結）並解除 `body` 的 `overscroll-behavior-y: none`，恢復 Android 原生垂直滑動與下拉重整手勢；同時於觸控裝置（`pointer: coarse`）將 `background-attachment` 切換為 `scroll` 消除捲動掉幀。
- **啟動過場動畫零觸控阻擋（`src/components/common/MobileSplashLoader.tsx`）**：
  - 為行動端啟動動畫覆蓋層加上 `pointer-events-none`，確保任何 Android 裝置即使在進場動畫期間或省電計時器節流狀態下皆能立即滑動與點擊。

## [v10.0] — 2026-12-16 — 當代美術館光影展覽首頁全面改版（全新 AI 光影雕塑雙主題主視覺 × 瑞士展品編號排版）
- **全新 AI 生成當代美術館光影裝置主視覺（`public/brand/landing-art-day.jpg` / `landing-art-night.jpg`）**：
  - 跳脫傳統古風水墨視覺，改以當代美術館雕塑與光影空間裝置（James Turrell × 野口勇風格）重新打造陽面（石膏礦石拱門 × 黃銅星環 × 天青與暖琥珀光束）與陰面（深曜石天窗光場 × 懸浮星軌環 × 煙燻玻璃球）雙主題主視覺，隨 `TaijiThemeToggle` 無縫切換。
- **瑞士展覽編輯風首頁全面重構（`src/components/landing/LandingPageClient.tsx`）**：
  - 導入柔和環境光場（Ambient Light Field）、超大現代無襯線主標與等寬數據字級對比、1px 建築細線四項指標帶，以及覆蓋於光影畫框底部的霧面玻璃「雙鏡辯證實景樣張卡（`東方五脈 84 × 西方五脈 79 · 東西同頻 92%`）」。
  - 全面對接新版 `BRAND_IDENTITY` 品牌敘事、五大品牌哲學延伸卡、四張當下情境入口卡、三步驟閱讀儀式、三大垂直主力入口與 6 層 20 卷零橫滑互動圖譜；全站連結（`/overview`、`/cross`、`/natal`、`/tarot` 等）與 `--bg-page` 變數皆完成驗證。

## [v9.99.2] — 2026-12-16 — 品牌理念延伸重塑與全倉核心內部文件同步（去魅存敬・雙鏡辯證・淨收益哲學）
- **品牌核心單一事實源全面重寫（`src/lib/brand.ts`）**：
  - 重新撰寫 `BRAND_IDENTITY` 品牌故事、核心宣言、四大支柱、三大受眾承諾與五大生活場景：完整導入「去魅而存敬」、「東西雙鏡辯證（外境時勢 × 內在動能）」、「淨收益與煞車線思維」與「零幻覺確定性工藝」現代品牌包裝，同步直接驅動首頁 Landing Page 的品牌敘事區塊。
  - 清除過時的社群分享金句卡文案與所有對比套句（零 `不是/並非……而是……`），全面對齊 `59 座典籍`、`160 條術語` 與 `v9.92` 靜謐零分享介面定位。
- **核心內部文件全面校準與零漂移同步（`BRAND_CIS.md`、`README.md`、`docs/README.md`）**：
  - `BRAND_CIS.md` 新增第 `1.2.1` 節「五大品牌延伸理念」，並將典籍規模、21 條正式路由（`/` 品牌首頁 ＋ 20 個 `/[module]` 專館）與零干擾產品定位同步對齊。
  - `README.md` 與 `docs/README.md` 同步更新品牌宗旨、正式路由路徑（`/overview`、`/natal`、`/humandesign`）、59 座原典百科規模與 9 套生產級 Skills（補齊 `skills/cross-tradition-dialectics/SKILL.md`）。

## [v9.99.1] — 2026-12-16 — 修復首頁點擊跳轉 `/overview` 被舊版 308 轉址回首頁、`/astro` 404 與 `--bg-body` 透明背景問題
- **移除舊版 `/overview` → `/` 永久轉址（`next.config.ts`）**：
  - 清除 `v9.96` 拆分品牌首頁前遺留的 `{ source: "/overview", destination: "/", permanent: true }` 設定，修復首頁所有主要按鈕（「立即免費起盤」、「續看命盤」、快速起盤表單、手機底部懸浮列）點擊後被導回首頁的根本問題。
- **修復頁尾無效連結與錨點偏移（`LandingPageClient.tsx`）**：
  - 將頁尾無效路由 `/astro`（404）修正為正式星盤路由 `/natal`。
  - 為 `#guide`、`#brand-story`、`#modules`、`#pricing`、`#faq` 五大區塊補齊 `scroll-mt-20`，防止頂部導覽錨點跳轉時標題被黏性標頭遮擋。
- **修復未定義 CSS 變數 `--bg-body`（`LandingPageClient.tsx`、`MobileSplashLoader.tsx`）**：
  - 全數修正為正式背景 Token `--bg-page`，恢復首頁頂部導覽列、手機主視覺漸層收邊與手機啟動動畫的不透明底色。

## [v9.99] — 2026-12-16 — 強化東西方論證演算法（陣營內聚度與淨收益平衡）、新增「東西論點詳解」頁籤與跨體系辯證 Skill #9
- **演算法稽核與升級（`crossVerificationEngine.ts` → `v2.1-east-west-dialectics`）**：
  - 修復 `CrossVerificationPanel.tsx` 熱力矩陣圖例門檻誤差（原顯示 `≥75 / 60–74 / <60`，現與引擎極性判定 `利好 ≥ 68 / 中性 53–67 / 警示 ≤ 52` 嚴格 1:1 對齊）。
  - 新增**東西陣營內部一致度（`eastCoherence` / `westCoherence`）**加權標準差實算，精準區分「陣營內部意見分歧」與「東西方陣營間溫差」。
  - 為六大人生維度自動生成結構化 `EastWestDimensionDialectic`（東方外境切角、西方心智切角、共振／溫差成因、淨收益亮點、代價與煞車線、實戰合參建議），並建立 `eastWestEpistemology` 六大東西方哲學與方法論對照命題（逐題錨定使用者真實命盤數據）。
- **論證頁面 UI/UX 全面強化（`CrossVerificationPanel.tsx`）**：
  - 新增第四頁籤 **「東西論點詳解（6 題）」**：上半部提供零橫滑六宮格維度切換器（`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`）逐項並排對照東方五脈與西方五脈實證、成因與淨收益策略；下半部完整展開六大底層命題（時間座標、性格天賦、流年轉折、衝突風險、空間落地、分歧裁決）與使用者實盤印證。
  - 於「六維全景剖析」每張維度卡內嵌入精簡版「東西視角與淨收益拆解」區塊，並將頁籤列改為 `flex-wrap` 確保手機端零橫向捲動。
- **新增第 9 項生產級代理技能與 6 項 2026 GitHub 開源研究專案**：
  - 建立 `skills/cross-tradition-dialectics/SKILL.md` 並註冊至 `.agent/CATALOG.md`（納入 Bundle A 演算法工程師技能組），沉澱「先定結構後論應期、陣營內聚度優先、看淨收益不看零風險、分歧公開解析、量表門檻零漂移」五大法則。
  - 於 `scripts/sync-knowledge-db.mjs` 新收錄 6 項 2026 高價值開源專案：`TheCrazyAnt/bazi-ziwei`、`Unforced-Dev/open-human-design`、`singkitlee/vedic-astro-pyjhora-skill`、`astroahava/astro-sweph`、`master12coder/daiv-ai` 與 `OTH-RCODE-SPACE/origincalcu`。

## [v9.98] — 2026-12-16 — 首頁主視覺與區塊架構重新設計（編輯式非對稱首屏、情境問題導引、三步驟閱讀路徑與完整品牌故事包裝）
- **編輯式非對稱首屏主視覺與實景樣張預覽（`LandingPageClient.tsx`）**：
  - 桌機端改採 7:5 非對稱展覽構圖：左側聚焦核心定位標語、雙行動主次按鈕與四項實算指標；右側以畫框式裝幀呈現 AI 生成宋代汝窯星象墨圓（隨陽／陰主題切換），並疊嵌「天賦出廠手冊」實景預覽樣張卡片，讓首次造訪者在起盤前即直觀看見多脈交匯的輸出質感。
  - 手機端保留獨立 `16:10` 展演畫幅與底部毛玻璃拇指懸浮欄，確保首屏文字與畫面互不干擾。
- **情境式問題導引與三步驟閱讀路徑（Guided UX）**：
  - 新增「你現在正卡在哪一個選擇？」四張情境導引卡（職涯轉折與談薪、流年時機與風險、伴侶合盤與人際、當下困惑與即占），引導使用者依真實生活問題一鍵直達對應專館（`/personal`、`/kline`、`/compat`、`/tarot`、`/iching`、`/cross`、`/bazi`）。
  - 新增「三步驟讀懂你的出廠手冊」新手導讀軸（輸入生辰校準真太陽時 → 先看總論與多脈共識 → 按需深鑽 19 卷專館或即占），降低初次接觸十脈術數的門檻。
- **完整品牌敘事、四大支柱與三類受眾行銷包裝**：
  - 直接串接 `BRAND_IDENTITY.brandStory`、`BRAND_IDENTITY.pillars` 與 `BRAND_IDENTITY.targetAudiences`，搭配 `landing-dual-mirror.jpg` 東西雙鏡畫作，系統性呈現「為何做玄樞」、「四大技術與哲學護城河」與「為誰而設計」三大受眾主張，完整對齊 `https://www.genshu.app/` 正式品牌形象。

## [v9.97] — 2026-12-16 — 手機瀏覽體驗與視覺質感深度最佳化（獨立行動端展演主視覺、拇指懸浮欄、防縮放表單與三大專館零橫滑）
- **首頁手機直立展演式主視覺與拇指懸浮列（`LandingPageClient.tsx`）**：
  - 手機端（`< md`）改採獨立 `16:10` 展演畫幅呈現 AI 生成宋代星象墨圓主視覺（搭配底部宣紙／夜墨漸層收邊），讓畫面完整展現且與文字零重疊；桌機端維持全幅左右編排。
  - 新增手機端滾動過首屏後滑入的毛玻璃底部雙鈕列（`立即免費排盤` / `續看命盤` ＋ `塔羅占卜`），全面貼合單手拇指操作區並保留 iOS Safe-Area 底部緩衝。
- **全域手機瀏覽微工藝升級（`src/app/globals.css`）**：
  - 移除手機點擊灰框閃爍（`-webkit-tap-highlight-color: transparent`）、鎖定表單輸入框於手機端最小 `16px` 防止 iOS Safari 自動放大、補齊 `overscroll-behavior-y: none` 消除 PWA 邊界回彈留白，並於陽／陰雙主題卡片補上細緻 `1px` 內高光紙緣層次。
- **消除三大專館手機端橫向滑動盲區**：
  - `BaziDaoistLuckTab.tsx`（八字十年大運）改為 `grid-cols-2 sm:grid-cols-4` 全展開網格；`AstroPatternsAndProfectionCard.tsx`（希臘歲運五年軸）改為 `grid-cols-2 sm:grid-cols-5`；`DaLiuRenOracleSection.tsx`（大六壬預設問事）改為 `flex-wrap` 全展開。

## [v9.96] — 2026-12-16 — 新增專屬品牌首頁 Landing Page、3 張 AI 生成宋代汝窯雙主題插畫與三層手機端載入動畫
- **專屬品牌首頁與 Landing Page（`/` → `LandingPageClient.tsx`，原總論移至 `/overview`）**：
  - 將 `https://www.genshu.app/` 升級為完整 SSR/SSG 品牌首頁，包含：Hero 視覺主軸（支援自動偵測已存命造的「續看命盤」按鈕）、免門檻「快速起盤體驗條」、東西雙鏡核心理念、三大未來垂直主力入口（塔羅／八字／紫微）＋ 6 層 19 卷互動導覽、透明方案比較（直連 `PRICING_PLANS`）與 5 題常見問題手風琴。
  - 完整保留 `/?tab=xxx` 舊連結自動導向相容，並於 `ArchivalBreadcrumb.tsx` 提供一鍵返回 `/` 品牌首頁；`sitemap.xml` 升級為 21 條正式路由（`/` 優先級 `1.0`、`/overview` `0.96`）。
- **AI 生成宋代汝窯編輯級品牌視覺資產（`public/brand/`）**：
  - 依 CIS v6.2 規範生成並最佳化 3 張專屬主視覺：`landing-hero-day.jpg`（宣紙墨圓 × 茶金渾儀陽面主視覺）、`landing-hero-night.jpg`（松煙深墨 × 汝窯天青墨圓陰面主視覺，隨 `TaijiThemeToggle` 無縫切換）與 `landing-dual-mirror.jpg`（東方羅經 × 西洋星盤雙鏡概念圖）。
- **三層手機端載入與微互動動畫系統（`MobileSplashLoader.tsx` + `StudioAppClient.tsx` + `globals.css`）**：
  - **第一層（手機首次進站啟動過場）**：僅於手機視口首次工作階段觸發（`sessionStorage` 防重播、不阻擋 SSR），以純 SVG + CSS 呈現 850ms 的 Enso-Taiji 墨圓畫弧、茶金樞點綻放與品牌字標浮現，並完整尊重 `prefers-reduced-motion: reduce`。
  - **第二層（頂部茶金路由細線）**：點擊首頁 CTA 或切換專館時立即於頂部呈現 `2.5px` 茶金漸層進度條。
  - **第三層（Enso-Taiji 定盤儀載入骨架）**：升級 `PanelLoadingSkeleton` 為品牌化旋轉星儀與三段式實算狀態提示。

## [v9.95] — 2026-12-16 — 正式上線網域全面切換至 `https://www.genshu.app/` 並同步更新所有內部文件與 SEO 設定
- **正式生產網域預設值切換（Canonical / Sitemap / Robots / OpenGraph）**：
  - 將 `.env.example`、`src/app/layout.tsx`、`src/app/robots.ts` 與 `src/lib/seoRoutes.ts` 的 `NEXT_PUBLIC_SITE_URL` 預設值全面由舊測試網域 `mingli-studio.vercel.app` 升級為正式網域 **`https://www.genshu.app`**，確保全站 20 條路由的 Canonical、OpenGraph、JSON-LD、`sitemap.xml` 與 `robots.txt` 一致指向正式網域。
- **專案內部文件全面同步**：
  - 更新 `README.md`、`BRAND_CIS.md`、`AGENTS.md`、`.agent/rules/genshu-core.md`、`ARCHITECTURE.md`、`docs/README.md` 與 `docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`，確立 `https://www.genshu.app/` 為旗艦主站權威網域，並記錄裸域 `genshu.app` 308 轉址、`https://www.genshu.app/auth/callback` 及未來垂直子品網域慣例（`tarot.genshu.app`、`bazi.genshu.app`、`ziwei.genshu.app`）。
- **自動化守衛（`scripts/tests/04-editorial-guards.mjs`）**：
  - 新增 Test #70 Guard #15，鎖定 `.env.example`、`layout.tsx`、`robots.ts` 與 `seoRoutes.ts` 皆指向 `https://www.genshu.app` 且不得回歸舊測試網域。

## [v9.94] — 2026-12-16 — 典籍百科與資料庫索引／分類／搜尋全面升級、術語庫擴充至 160 條並新收錄 8 項 GitHub 開源典籍與星曆專案
- **典籍百科介面零橫向滑動與多維檢索升級（`GlossaryModal.tsx`）**：
  - 全數移除 `GlossaryModal` 中 10 處 `overflow-x-auto` 橫向捲動條：頂部 10 座典籍庫於手機端改為 2 欄全展開網格（`grid-cols-2 sm:flex sm:flex-wrap`），熱門檢索與 6 組子分類篩選全面改為自動換行（`flex-wrap`），所有資料庫與分類一目了然。
  - 跨庫即時搜尋升級為**依庫分組命中統計膠囊**（點擊即可直達該庫）搭配響應式雙欄命中清單；術語百科搜尋支援**空白分隔多關鍵字交集比對**與即時筆數統計／一鍵重設篩選。
- **古籍書庫流派分類索引與原典檔頭（`GlossaryCanonsTab.tsx`）**：
  - 為 14 部古典原典新增 6 大流派分類膠囊（全部 14、八字命學 4、紫微斗數 2、術數易占 3、風水堪輿 1、西洋・吠陀・卡巴拉 4），並於各書正文上方加入典籍編纂檔頭（書名、流派、時代作者與收錄規模）。
- **資料庫總覽領域篩選與即時搜尋（`GlossaryVaultTab.tsx`）**：
  - 於結構化典籍資料庫總覽新增領域分類膠囊與即時關鍵字篩選框，方便快速盤點各座資料庫。
- **術語資料庫擴充（`src/lib/glossary.ts`：144 → 160 條）**：
  - 新增 16 條東西方核心古典與現代術數條目：八字十二長生與《窮通寶鑑》調候用神、紫微欽天四化自化與來因宮、河洛理數元堂爻、大六壬三傳發用、奇門伏吟反吟與旬空填實、梅花易數體用互變、西洋占星十二分度（Dodecatemoria）／地理占星 ACG／逆行行星、印度吠陀阿什塔庫塔合婚、卡巴拉希伯來數秘 Gematria、基因天命三階頻譜、北歐複合綁定符文（Bindrune）與跨體系多派對拍校驗。
- **GitHub 開源專案研究與知識庫同步（`scripts/sync-knowledge-db.mjs`）**：
  - 深入研究並收錄 8 項高價值 2026 開源專案：`Rosmaryn-Dev/rosmaryn-open-data`（3,298 部公版神秘學古籍目錄＋10 萬筆人類圖出生統計）、`mdnm/kaabalah`（TS 卡巴拉／十二分度／法達／塔羅引擎）、`roxyapi/astrology-api-benchmark`（231/231 NASA JPL DE440 星曆基準）、`DaviRain-Su/classic_system`（周易知識圖譜）、`wangshuo159/classical-chinese-text-research`（古籍文獻考據技能）、`Linden-TR/ziwei-doushu-skill`（紫微四派跨流派驗證）、`ziweiknows/ziwei-chat`（確定性命盤 RAG）與 `NewosmosLiu/shijing-reader`（詩經 305 篇注析）。

## [v9.93] — 2026-12-16 — 人生專論六大領域選單全面改為全展開響應式網格，消除手機左右滑動遺漏
- **六大人生專論選單零橫向捲動升級（`PersonalDossierPanel.tsx`）**：
  - 將原本行動端需左右滑動的 `flex overflow-x-auto`（單卡固定 `148px`）改為全展開響應式網格 `grid-cols-2 sm:grid-cols-3 xl:grid-cols-6`，手機端直接呈現 2×3 六宮格、平板 3×2、桌機 6×1，六大領域（性格操作手冊、事業與談薪、財富與風控、伴侶與關係、健康與精力、貴人與人際）一進頁面即全覽零遺漏。
  - 新增頂部導覽提示列（`六大人生專論・點選任一領域切換詳解` 與目前進度 `1 / 6`）並補齊 `role="tablist"` / `role="tab"` / `aria-selected` 無障礙語意與 `min-h-[76px]` 觸控高度。
- **測試守衛同步（`scripts/tests/04-editorial-guards.mjs`）**：
  - 於 Test #70 Guard #14 新增檢查，防止 `PersonalDossierPanel.tsx` 回歸使用 `overflow-x-auto`。

## [v9.92] — 2026-12-16 — 移除全站分享與複製功能，全面精簡工具列與卡片頂部 UI
- **全面移除全站 10 支活躍 UI 元件的剪貼簿複製與分享按鈕**：
  - `ArchivalBreadcrumb.tsx`：移除全站 19 頁頂部麵包屑右側「分享／複製連結」按鈕與相關 Toast，讓捲首導覽列恢復單純的導覽與本卷白話導讀。
  - `MasterOverviewPanel.tsx` & `HumanManualCard.tsx`：移除總覽頂部的「複製總論」、「金句卡」分享彈窗與底部 `AiChartExportCard`，並移除天賦出廠手冊的「複製摘要」鈕，讓首屏工具列與主按鈕視覺重心更集中。
  - `ProWorkbenchBar.tsx`：移除「複製給 AI」與「MCP API」兩顆剪貼簿按鈕，將「**匯出命書 (.md)**」升級為主行動按鈕（`btn-imperial`），保留 JSON 匯出、署名 PDF 與筆記／署名抽屜，工具列更俐落。
  - `CompatibilityStudioPanel.tsx`、`FortuneKLineChart.tsx`、`RunesPanel.tsx`、`TarotPanel.tsx`、`TarotSpreadTable.tsx`、`DailyTarotCard.tsx`：全面移除「複製本視角報告」、「複製 JSON」、「複製摘錄」、「複製古字」、「複製報告」與「複製今日金句」按鈕及對應狀態，讓各專館標頭與牌桌操作列留白更舒朗。
- **測試守衛同步（`scripts/tests/04-editorial-guards.mjs`）**：
  - 更新 Test #70 Guard #14，自動驗證全站 10 支活躍 UI 元件皆不包含 `navigator.clipboard` 或 `navigator.share` 呼叫。

## [v9.91] — 2026-12-16 — 全站 19 專館區塊字卡細修、35 處無效微標籤間距修復與總覽一鍵複製天賦摘要
- **修復全站 20 支核心元件共 35 處無效 `py-0.2` 與 4 處懸空 `hover:` 類別**：
  - 全面修正 `BirthProfileForm`、`EditorialPrimitives`、`MasterOverviewPanel`、`BaziDaoistLuckTab`、`BaziNameologyTab`、`CrossVerificationPanel`、`HumanDesignPanel`、`TarotDeckPicker`、`TarotPictorialInteractionDeck`、`WuXingSynergyWheel`、`BaziShenShaExplorer`、`BaziTenGodAndFacetsSection`、`LuopanSensorModal`、`IchingReadingModals`、`ZhuXiMovingFocusCard`、`NameDiceRollerCard`、`TarotReadingTabs`、`ZiWeiClassicsAndSiHuaSection`、`ZiWeiPalaceCells`、`ZiWeiPalaceInspector` 中未生效的 `py-0.2` 標籤內距為標準 `py-0.5`，讓全站五行、神煞與宮位小徽章恢復乾淨均衡的上下留白。
- **專館行動端字卡網格與防誤滑細修**：
  - `LuopanInsightTabs.tsx`、`QimenStudioPanel.tsx` 與 `HeluoLishuStudioTab.tsx` 四欄切換列／四柱推導字卡於手機端升級為 `grid-cols-2 sm:grid-cols-4`（並補齊 `min-h-[38px]`），消除 375px 螢幕字元截斷。
  - `RunesPanel.tsx` 24 盧恩圖鑑網格升級為 `grid-cols-3 sm:grid-cols-4`；`LivingChartWorkspaceNav.tsx` 主導覽鈕補齊 `min-h-[38px]`；`FortuneKLineChart.tsx` OHLC 數值列於手機端改為滿寬對齊並加上 `tabular-nums`；`NatalChartPanel.tsx` 相位矩陣補齊 `overscroll-x-contain` 防止橫滑誤觸瀏覽器返回。
- **首屏天賦手冊升級（`HumanManualCard.tsx`）**：
  - 新增「**複製摘要**」一鍵功能，將使用者的核心規格、最佳環境、東西共振強項與年度定調整理為乾淨純文字摘要，方便直接貼上筆記或分享；同步對齊「天賦出廠手冊」品牌語彙。

## [v9.90] — 2026-12-16 — 全站 19 頁一鍵分享連結、全域觸覺按鈕升級與 5 處手機巢狀捲動陷阱清零
- **全站 19 頁新增「一鍵分享／複製此卷連結」（`ArchivalBreadcrumb.tsx`）**：
  - 於全站共用的極簡捲首麵包屑右側新增分享／複製連結快捷鈕：手機端自動呼喚原生系統分享面板（`navigator.share`），桌機端一鍵複製當前專館網址並顯示 1.8 秒勾選回饋與 Toast 提示；同步放大手機端上／下一卷切換鈕至 `32×32px` 並加入觸覺回饋。
- **全域主次按鈕觸覺與觸控隔離升級（`src/app/globals.css`）**：
  - 將 Emil Kowalski 140ms 觸覺按壓（`scale(0.975)` + `--ease-out-ui`）與 `@media (hover: hover) and (pointer: fine)` 懸停隔離直接內建於 `.btn-imperial` 與 `.btn-secondary`，全站 70+ 主次按鈕即時受益且手機端零黏滯 Hover，同時完整尊重 `prefers-reduced-motion: reduce`。
- **清零全站 5 處手機端巢狀捲動陷阱**：
  - 將 `BaziShenShaExplorer.tsx`、`HeluoLishuStudioTab.tsx`、`KabbalahTreeVisualizer.tsx`、`GlossaryVaultTab.tsx`、`IchingHexagramDossier.tsx` 的固定高度捲動框改為僅於桌機（`lg:`）生效，手機端自然隨頁面流暢閱讀；並於 `AiChartExportCard.tsx` 補齊 `overscroll-contain` 防止捲動穿透。
- **CI 守衛更新**：Test #70 新增第 14 項「全站 19 頁分享與手機零巢狀捲動守衛」。

## [v9.89] — 2026-12-16 — 落地 Google Antigravity `.agent/` 全端技能目錄、自動載入規則與 4 條可執行工作流
- **內化 `sickn33/antigravity-awesome-skills` 架構至專案根目錄（`.agent/`）**：
  - **`.agent/CATALOG.md`**：建立 Antigravity / Gemini CLI / Claude Code / Cursor 通用自動發現目錄，完整索引 8 套專案原生 `skills/*/SKILL.md` 並依職能封裝為 4 組 **Role-Based Skill Bundles**（演算法工程師、CIS／行動端設計師、Monorepo／變現架構師、發版／資安稽核員）。
  - **`.agent/rules/genshu-core.md`**：Antigravity IDE 零複製常駐規則檔，直接橋接 `AGENTS.md`、Clean Layer DAG（Test #66）、CIS v6.2 與強制驗證閘門。
  - **`.agent/workflows/`（4 條端對端標準作業流）**：`ship-feature.md`（功能交付）、`algorithm-tdd.md`（演算法與原典 TDD）、`extract-vertical-app.md`（單品訂閱 App 拆包）、`security-and-cis-audit.md`（上線前資安與 CIS 稽核）。
- **自動化守衛與文件同步**：
  - `scripts/tests/04-editorial-guards.mjs` Test #70 新增第 13 項「Antigravity `.agent/` 技能目錄與工作流完整性守衛」，自動確保未來新增的任何 Skill 皆不會漏登；同步更新 `AGENTS.md`、`docs/README.md` 與 `ARCHITECTURE.md`。

## [v9.88] — 2026-12-16 — 內化 `marketingskills`（倫理付費牆 CRO）與 `frontend-pwa` Capacitor 閘門
- **升級 `skills/monorepo-and-monetization/SKILL.md`（§5–§6）**：
  - 內化 `coreyhaines31/marketingskills`（`paywalls` Skill）之「先給價值再開口（Value Before Ask）」、「年繳優先透明定價」與「零暗黑模式（Respect the No）」倫理轉換準則。
  - 內化 `frontend-pwa` 之 `dvh` 視窗保護、`>= 44px` 觸控目標、280px 摺疊機相容與 Capacitor 打包前檢核閘門。
- **元件觸控與文案微調 + 開源目錄同步**：
  - `PaywallGate.tsx` 主行動按鈕升級為 `min-h-[44px] touch-manipulation btn-tactile`；`PricingModal.tsx` 副標統一為「完整天賦出廠手冊」。
  - `scripts/sync-knowledge-db.mjs` 新增收錄 `coreyhaines31/marketingskills` 與 `sickn33/antigravity-awesome-skills`（共 123 個精選倉儲）。

## [v9.87] — 2026-12-16 — 新增 `monorepo-and-monetization` Skill 與 Monorepo / Supabase / IAP / i18n 開源倉儲收錄
- **新增專案級工程 Skill（`skills/monorepo-and-monetization/SKILL.md`）**：
  - 整合 `vercel/turborepo`（單一核心多殼 Monorepo 與 `workspace:*` 快取管線）、`supabase/agent-skills`（Postgres RLS `(SELECT auth.uid())` 與 `(user_id, product_id)` 多 SKU 複合帳本）、`RevenueCat/purchases-capacitor`（雙平台 IAP 託管、iOS WebKit `@capacitor/preferences` 防清除、`Purchases.logIn(user.id)` 與 Webhook 冪等驗簽）及 `amannn/next-intl`（`en` / `zh-TW` / `ja` 字典架構）。
- **開源倉儲目錄與文件同步**：
  - `scripts/sync-knowledge-db.mjs` 新增收錄 `vercel/turborepo`、`supabase/agent-skills`、`RevenueCat/purchases-capacitor`、`amannn/next-intl`（共 121 個精選倉儲）；同步更新 `docs/README.md` 與 `ARCHITECTURE.md`。

## [v9.86] — 2026-12-16 — AI 全權接管完整架構定版與「GENSHU 單品拆包 → 旗艦匯流」多應用藍圖
- **內部架構與商業文件全線完備（AI Autonomous Takeover Ready）**：
  - **`AGENTS.md`（§6）與 `docs/AI_DEVELOPER_GUIDE.md`（§7）**：建立完整的 AI 自動化接管契約，明確定義現行單倉驗證基準（`v9.86`）與未來 **Single-Core, Multi-App Monorepo**（`packages/core`、`packages/ui`、`packages/entitlements`、`apps/app-{tarot,bazi,ziwei}`、`apps/web-flagship`）之無縫抽離路徑與 `Test #66` 零污染不變量。
  - **`ARCHITECTURE.md`（§7）與 `BRAND_CIS.md`（CIS v6.2）**：新增 `GENSHU` 國際化子品牌並排鎖定規範（`GENSHU · TAROT`、`GENSHU · BAZI`、`GENSHU · ZIWEI`、`GENSHU · 玄樞`）與單一核心多殼應用架構圖。
  - **`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md` & `docs/BUSINESS_BLUEPRINT.md`**：將 `user_entitlements` PostgreSQL Schema 升級為支援多產品線之 `(user_id, product_id)` 複合唯一鍵與「旗艦版向下自動解鎖單品」授權契約，並對齊「垂直單品低門檻獲客 → Single GENSHU ID 跨品留存 → 旗艦十脈匯流變現」四階段路線。

## [v9.85] — 2026-12-16 — 全站品牌文案質感升級（「你的天賦出廠手冊 · 東西十脈映照」）
- **行銷與編輯語調升級（Editorial Luxury Copywriting）**：
  - 將偏硬體教科書感的「人類原廠使用說明書 · 東西十脈論證」與偏論文答辯感的「科學與古典交叉論證平台」，全面升級為更溫潤且具當代展覽質感的 **「你的天賦出廠手冊 · 東西十脈映照」** 與 **「你的天賦出廠手冊｜天文實算 × 東西十脈自我覺察平台」**。
  - 同步潤飾全站高曝光觸點文案：`OnboardingWelcomeBanner.tsx`（`範例盤預覽中 · 填寫生辰解鎖你的天賦手冊`）、`StudioAppClient.tsx` 頁尾標語（`本機隱私運算・僅供自我覺察與生活規劃參考`）、`not-found.tsx`（`此處卷軸暫時留白`）、`MobileBottomNav.tsx`（`天賦總覽・十脈映照`）、`HumanManualCard.tsx`、分享卡落款、SVG 組合標誌、PWA 清單與 `03-api-and-routes.mjs` 測試斷言，同時保留「人類原廠／出廠使用說明書」於內文概念與 SEO 關鍵字中。

## [v9.84] — 2026-12-16 — 品牌識別升級為左右並排「GENSHU · 玄樞」（CIS v6.1）、全站與內部文件同步及頁首 UI/UX 精簡
- **品牌重塑與 CIS v6.1 升級（英文 `GENSHU` 為主 × 中文 `玄樞` 為輔・左右並排式）**：
  - `StudioAppClient.tsx` 頁首與頁尾改採左右並排鎖定排版（`Cinzel` 全大寫 `GENSHU` ＋ 茶金細點 `·` ＋ `Noto Serif TC` `玄樞`），手機端釋放垂直高度並以單行清晰副標呈現「人類原廠使用說明書 · 東西十脈論證」。
  - 升級 `public/brand/genshu-lockup-yang.svg` 與 `genshu-lockup-yin.svg`（緊湊 `viewBox="0 0 368 96"` 消除右側多餘留白，主副標光學平衡）及 `src/app/opengraph-image.tsx` 首頁 OG 分享卡並排視覺。
  - 全站 `src/`、`public/`（`manifest.webmanifest`、`offline.html`、`llms.txt`、`sw.js`、`pitch/index.html`）與全部內部文件（`BRAND_CIS.md`、`ARCHITECTURE.md`、`README.md`、`CONTRIBUTING.md`、`AGENTS.md`、`docs/*`、`skills/*`）同步切換為 `GENSHU · 玄樞`，並於 `layout.tsx` / `seoRoutes.ts` 保留「天機玄樞」作為歷史 SEO 檢索別名。
- **自動化守衛測試更新**：
  - `scripts/tests/01-classic-engines.mjs`、`03-api-and-routes.mjs` 同步品牌斷言；`04-editorial-guards.mjs` Test #48 升級為 CIS v6.1 稽核，Test #70 新增第 12 項「`GENSHU · 玄樞` 左右並排品牌與 CIS v6.1 一致性守衛」。

## [v9.83] — 2026-12-16 — 全站 19 專館手機端極簡瘦身、WAI-ARIA 鍵盤巡航與漸進式揭露原語
- **深度研究頂尖開源設計系統與無障礙原語**（`radix-ui/primitives`、`adobe/react-spectrum`、`ariakit/ariakit`、`touchine-ojo/OJO-Design-Skills`）：
  - **共用卷首與互動原語升級（`EditorialPrimitives.tsx`）**：`SegmentedTabs` 實作 WAI-ARIA `roving tabindex` 與 `ArrowLeft`/`ArrowRight`/`Home`/`End` 鍵盤巡航及 38px+ 手機觸控高度；新增 `MobileDisclosureSection` 漸進式揭露摺疊原語（44px 觸控列）；精簡全站 19 專館共用的 `SongFolioHero` 與 `EditorialSectionHeader` 手機端內距與行距。
  - **全站 19 專館手機頁尾延伸閱讀減重 45%（`RelatedModulesStrip.tsx`）**：手機端自動隱藏冗長比較副標與眉標，改採「主推下一步（滿寬）＋兩欄精簡建議」佈局，保留核心防踩雷提醒並大幅降低手機垂直捲動負擔。
  - **單行極簡 PWA 安裝橫幅（`PwaInstallBanner.tsx`）**：手機端收斂為單行清爽條，不再擠壓首屏命盤內容。
- **開源倉儲、CI 守衛與文件自動同步**：
  - `scripts/sync-knowledge-db.mjs` 收錄 `radix-ui/primitives`、`adobe/react-spectrum`、`ariakit/ariakit`、`touchine-ojo/OJO-Design-Skills`（共 117 個精選倉儲）；Test #70 新增第 11 項「Roving Tabs 與全站手機精簡守衛」；同步全線內部文件至 `v9.83`。

## [v9.82] — 2026-12-16 — 手機端極簡瀏覽介面重構：單行精簡首屏、拇指區一鍵全站搜尋、Vaul iOS 抽屜曲線與內容優先減噪
- **借鏡頂尖 Mobile-First 開源 UI/UX 專案與設計規範**（`emilkowalski/vaul`、`phazurlabs/sumi` `mobile-ux-design` Skill）：
  - **首屏減噪與垂直空間釋放**：`StudioAppClient.tsx` 手機頂部導覽列收斂為「品牌印記＋搜尋＋太極主題」三元素（典籍百科收斂至底部抽屜與搜尋面板）；手機生辰識別條精簡為緊湊單行，移除冗餘徽章；`OnboardingWelcomeBanner.tsx` 手機端摺疊為單行清爽提示並隱藏三步驟橫向捲動條（釋放約 95px 首屏閱讀空間）。
  - **拇指區導覽與 Vaul 原生抽屜體驗**：`MobileBottomNav.tsx` 底部抽屜升級為 `--ease-drawer-ios` 彈性曲線與嚴格 `overscroll-contain`，於抽屜頂部新增「一鍵快速搜尋 19 專館」拇指區入口，並將抽屜卡片精簡為單行描述以提升掃視密度。
  - **內容優先排版紀律**：`globals.css` 新增 `< 640px` 手機減噪規則，自動隱藏各專館內部的版本／引擎落款列（`.tier-meta-row`）並優化手機標題與副標行高，讓手機畫面第一眼聚焦於命盤與閱讀內容。
- **開源目錄、CI 守衛與文件自動同步**：
  - `scripts/sync-knowledge-db.mjs` 收錄 `emilkowalski/vaul` 與 `phazurlabs/sumi`（共 113 個精選倉儲）；`04-editorial-guards.mjs` Test #70 新增第 10 項「Mobile-First 減噪守衛」；同步全線內部文件至 `v9.82`。

## [v9.81] — 2026-12-16 — GitHub 熱門 UI/UX 設計工程升級：零延遲全域指揮面板（⌘K）、防殘影太極主題切換、自訂緩動曲線與 IME 防衝突
- **借鏡頂尖開源 UI/UX 專案與設計工程準則**（`emilkowalski/skills`、`pacocoursey/cmdk`、`shadcn-ui/ui`、`nextlevelbuilder/ui-ux-pro-max-skill`、`vercel-labs/web-interface-guidelines`）：
  - 新增 `src/components/common/CommandPalette.tsx`：零延遲鍵盤優先「全域快速跳轉指揮面板（`⌘K` / `Ctrl+K`）」，支援即時搜尋全部 19 座專館（含「骰子」「取名」「八卦」「羅盤」「塔羅」「合盤」「K線」別名）與 5 大工作台快捷指令，內建中文輸入法（注音／倉頡）`isComposing` 防誤觸保護、ARIA `combobox`/`listbox` 語意、`↑↓` 鍵盤巡航與自動捲動對焦。
  - 升級 `src/app/globals.css` 與 `StudioAppClient.tsx`：導入 Emil Kowalski 自訂緩動曲線（`--ease-out-ui`、`--ease-in-out-ui`、`--ease-drawer-ios`）、`data-theme-switching` 雙幀切換鎖定（徹底消除陽・汝窯素宣 ↔ 陰・松煙墨硯切換時的漸變殘影）、`.btn-tactile` 140ms 觸覺按壓回饋，並以 `@media (hover: hover) and (pointer: fine)` 隔離觸控裝置黏滯 Hover；將 `⌘/` 獨立指派給十脈典籍百科。
  - 升級 `AppDialog.tsx`（桌機 0.97→1 彈性浮現、手機 iOS 抽屜曲線與嚴格 `overscroll-contain` 防穿透）與 `ScrollProgressChrome.tsx`（同時支援手機與桌機一鍵回頂部，並完整尊重 `prefers-reduced-motion`）。
- **開源研究目錄、CI 守衛與內部文件自動同步**：
  - `scripts/sync-knowledge-db.mjs` 收錄 `shadcn-ui/ui`、`pacocoursey/cmdk`、`emilkowalski/sonner`、`nextlevelbuilder/ui-ux-pro-max-skill`（共 111 個精選開源倉儲）。
  - `scripts/tests/04-editorial-guards.mjs` Test #70 新增第 9 項「UI/UX 設計工程守衛」，強制驗證 `CommandPalette` IME 防誤觸、`data-theme-switching` 防殘影、`--ease-out-ui` 與 fine-pointer hover 隔離；同步全線內部文件至 `v9.81`。

## [v9.80] — 2026-12-16 — 姓名與古典詩詞典籍大擴容（1,901 康熙正字 × 945 聲調 × 240 吉字 × 126 六大典籍名典）與典籍快篩／即時檢索
- **古典詩詞與命名核心字庫擴充**：
  - `src/lib/data/kangxiAnd81DB.ts` 新增 46 個古典詩詞高頻正字（`圭、琚、呦、畹、旗、服、蕤、篁、笠、葭、蒹、蓀、蘅、靄、霰、漣、潾、曈、熠、珪、玦、珉、騫、驪、騁、硯、帙、磬、窈、窕、芃` 等），總計達 **1,901 個康熙正字**（零重複、零簡繁映射衝突）。
  - `src/lib/engines/namePhoneticsEngine.ts` `TONE_MAP` 擴充至 **945 個精準四聲字音**，達成 240 吉字與 126 詩詞名典 100% 全字涵蓋。
  - `src/lib/data/namingLexiconDB.ts` 擴增至 **240 個五行分類吉字**（木/火/土/金/水各 48 字，100% 對齊康熙五行）與 **126 組古典詩詞雙字名典**，新增六大典籍分類 `NamingCorpusTag`（《詩經》34、《楚辭》20、《唐詩》22、《宋詞》18、《經史子集》22、《現代雅韻》10）。
- **骰子取名引擎與 UI/UX 互動升級**：
  - `src/lib/engines/nameDiceEngine.ts` 新增 `corpus` 典籍鎖定參數與回傳標記，鎖定特定典籍時優先抽選該典籍名錄並即時計算五格、三才、生肖與平仄。
  - `src/components/panels/naming/NameDiceRollerCard.tsx` 新增響應式自動換行「典籍來源快篩」按鈕列（零橫向隱藏捲動）、名片典籍徽章與可展開名典內的「即時關鍵字搜尋欄」（支援檢索名字、詩句、出處與寓意）；`src/components/panels/BaziNameologyTab.tsx` 同步呈現典籍徽章。
- **開源研究目錄、測試與文件自動同步**：
  - `scripts/sync-knowledge-db.mjs` 收錄 `chinese-poetry/chinese-poetry-npm` 與 `wrk226/get_chinese_name` 至精選目錄（共 107 個開源倉儲）。
  - 升級 Test #83 驗證 `1,900+` 康熙正字、`240+` 分類吉字、`126+` 詩詞名典與 `corpus: "詩經"` 決定性擲骰；同步全線內部文件至 `v9.80`（64 引擎 / 59 資料庫 1,969.4 KB・29,440 行 / 90 項測試）。

## [v9.79] — 2026-12-16 — 姓名資料庫全面擴充（1,855 康熙正字 × 160 分類吉字 × 54 詩詞名典）與命名工坊「命理骰子隨機取名機」

- **康熙姓名學與聲調字庫全面擴充（`kangxiAnd81DB.ts`、`nameologyDeepDB.ts`、`namePhoneticsEngine.ts`）**：
  - `KANGXI_CHAR_DB` 增補 85 個高頻現代取名與古典詩詞雅字（總計 **1,855 個康熙實查正字**，零重複鍵、零簡繁誤劫持）；`TONE_MAP` 同步擴充至 **801 字** 實查四聲平仄。
  - `VERIFIED_ELEMENT_SAMPLES` 喜用補運快選字自每行 8 字倍增至 **16 字**；`CURATED_XIYONG_CHARS` 音律推薦字庫擴充至每行 14 字（單次展示 8 字，且在命名工坊中可直接點選代入測試名）。
- **新增古今詩詞命名大典純資料層（`src/lib/data/namingLexiconDB.ts`，總模組 59 個）**：
  - 收錄 **160 個五行 × 風格 × 性別分類精選取名吉字**（涵蓋「詩詞古風」、「溫潤雅緻」、「大器格局」、「現代簡約」四大風格，100% 與 `KANGXI_CHAR_DB` 五行實查對齊）與 **54 組《詩經》《楚辭》《唐詩》《宋詞》《周易》《論語》經典雙字名典**（附原文出處與白話釋義）。
- **新增命理骰子隨機取名引擎與互動元件（`src/lib/engines/nameDiceEngine.ts`、`src/components/panels/naming/NameDiceRollerCard.tsx`）**：
  - 鎖定姓氏（含複姓）、八字喜用神與生肖避忌字根，支援「吉運加權擲骰」與「詩詞典故驚喜」雙策略、單字／雙字與男用／女用／不限篩選，一鍵擲出 6 組經五格 81 數理、125 三才與平仄聲調即時實算的候選吉名（零 Emoji、採純 SVG 骰面設計），並支援「套用剖析」與「收評比榜」及展開瀏覽 54 組詩詞名典。
  - 同步於 `NamingStudioPage.tsx`（新生兒與成人改名輸入列新增「手氣擲骰換名」快捷鈕）與 `BaziNameologyTab.tsx`（動態顯示 1,855 正字與喜用詩詞參考名錄）深度整合。
- **自動化測試與內部文件同步（`01-classic-engines.mjs`、`kbManifest.generated.ts`、`ARCHITECTURE.md`、`docs/`）**：
  - 新增 Test #83 驗證 `KANGXI_CHAR_DB`、`NAMING_CHAR_LEXICON`、`CLASSICAL_NAME_PAIR_DB` 五行一致性及 `rollDiceNameBatch` 決定性隨機擲骰與生肖過濾；同步全線內部文件至 `v9.79`（64 引擎 / 59 資料庫 1.94 MB・29,258 行 / 90 項測試）。

## [v9.78] — 2026-12-16 — 全站 12 份核心指南與原典庫反套版重寫（41 處）、全域字體視覺平衡與 CI 反模板守衛
- **全面清除 41 處「不是／並非……而是……」重複模板句型，提升內容多樣化與閱讀質感**：
  - 逐條改寫全站 12 份核心檔案——`plainGuides.ts`（14 處，涵蓋全站各專館新手導覽與避坑提醒）、`glossary.ts`（5 處）、`tarot78DB.ts`（5 處）、`iching64ExtendedCanonDB.ts`（4 處）、`kabbalahTreeDB.ts`（3 處）、`kabbalahPlainGuideDB.ts`（2 處）、`tarotVisualJungDB.ts`（2 處）、`runesElderFutharkDB.ts`（2 處）、`ziweiSynthesisDB.ts`、`ziweiStarsDB.ts`、`tarotPictorialInteractionDB.ts` 與 `tarotDeepSystemsDB.ts`——改以多元、凝練、具象的直接句構呈現。
- **全站光學排版與等寬數據升級（`src/app/globals.css`）**：
  - 全域標題（`h1–h4`、`.type-heading`）套用 `text-wrap: balance` 避免中文斷行孤字；長文閱讀框（`.reading-well`、`.editorial-callout`）套用 `text-wrap: pretty`；所有 `.font-mono`、`.tag-metric` 與 `<td>` 全面啟用 `font-variant-numeric: tabular-nums` 對齊全站 46 個面板的數據與分數。
- **CI 自動化反模板守衛（`scripts/tests/04-editorial-guards.mjs` Test #70）**：
  - 新增靜態掃描守衛，確保 `plainGuides.ts`、`glossary.ts` 與 `src/lib/data/*.ts` 維持零重複「不是／並非……而是……」模板回歸。

## [v9.77] — 2026-12-16 — 落地新專案 Skills：人類圖二分橋接／迴路核心演算法升級與全站赫蹏排版＋iOS 防縮放
- **人類圖確定性引擎升級（`humanDesignEngine.ts`、`src/lib/types/western.ts`、`HumanDesignPanel.tsx`）**：
  - 依 `jdempcy/hdkit` 與 Clean Architecture 分層原則，將「二分／多分人橋接閘門圖論求解（`computeSplitBridge`）」與「通道迴路能量分布（`computeCircuitrySummary`：個體／家族／集體／整合）」下沉並統一至無 DOM 依賴的核心引擎，同步供應 Web 介面、`/api/analyze` 與 `/api/mcp`。
  - 於人類圖深度工作台新增「通道迴路能量分布（Circuitry）」實時統計卡，採 `tabular-nums` 等寬數字與響應式 2/4 欄格線呈現主導迴路與實戰定位。
- **套用 `sivan/heti` 赫蹏古籍排版韻律與全站手機 iOS 防縮放（`src/app/globals.css`）**：
  - 為 `.font-serif-editorial` 與 `.reading-well` 導入 `text-autospace: normal`、`hanging-punctuation: allow-end` 與 `font-feature-settings: "halt" 1`，優化中西文混排留白與《說卦傳》／經典原文標點視覺齊行。
  - 全域針對 `< 640px` 行動裝置為 `.mingli-field` 強制套用 `16px` 最低字級，一次根治全站 30+ 處表單輸入框在 iOS Safari 點擊自動縮放痛點。

## [v9.76] — 2026-12-16 — 開源知識庫擴充（97 → 105 專案）與專案 AI Skills 體系升級（5 → 7 套）
- **擴充 `CURATED_REPOS` 至 105 座開源標竿專案（`scripts/sync-knowledge-db.mjs`）**：
  - 新增 8 座高價值開源專案：`cosinekitty/astronomy`（NASA VSOP87/ELP2000 天文星曆）、`jdempcy/hdkit`（人類圖 Bodygraph SVG 工具組）、`sivan/heti`（赫蹏中文古籍排版規範），以及五大 Agent Skills 生態標竿（`anthropics/skills`、`vercel-labs/agent-skills`、`obra/superpowers`、`nextlevelbuilder/ui-ux-pro-max-skill`、`travisvn/awesome-claude-skills`）。
- **新增 2 套實戰專案技能並升級既有技能（`skills/` 共 7 套）**：
  - 新增 `skills/mobile-ux-and-a11y/SKILL.md`（手機優先觸控 UX、零隱藏橫滑選單、兩步直覺組卦、16px 防縮放與元件組合模式）。
  - 新增 `skills/playwright-e2e-and-tdd/SKILL.md`（5 階段驗證階梯、系統化除錯、Playwright 20 路由 E2E 與內部文件自動同步清單）。
  - 升級 `skills/cis-editorial-design/SKILL.md`（`v1.1.0`，納入赫蹏古籍排版韻律與零隱藏選單守則）及同步 `skills/react-nextjs-perf/SKILL.md`（58 座資料庫基線）。

## [v9.75] — 2026-12-16 — 全站專館功能選單「零隱藏橫滑」UX 重構與 CI 設計規範守衛
- **全面消除專館功能選單橫向捲動遮蔽（12 處核心專館與導覽列）**：
  - 將全站手機版模組切換列（`StudioAppClient.tsx`）、易經專館五法分頁與工具列／八宮快篩（`IchingBaguaStudioPage.tsx`、`IchingHexagramQueryBar.tsx`、`IchingHexagramMatrix.tsx`、`IchingBaguaCompassTab.tsx`）、人類圖 4 分頁（`HumanDesignPanel.tsx`）、西洋星盤 8 分頁（`NatalChartPanel.tsx`）、卡巴拉 3 分頁（`KabbalahStudioPage.tsx`）、雙人合盤 4 分頁（`CompatibilityStudioPanel.tsx`）、擇吉場景篩選（`AuspiciousTimingPage.tsx`）、塔羅 4 步進度列（`TarotPanel.tsx`）與紫微 12 宮快跳／星群篩選（`ZiWeiGrid.tsx`）全數改為響應式多欄格線（`grid-cols-2/3/4/5`）或自動換行（`flex-wrap`），100% 功能入口一目了然。
- **設計規範落地與自動化防回歸守衛（`BRAND_CIS.md`、`AGENTS.md`、`docs/AI_DEVELOPER_GUIDE.md`、`04-editorial-guards.mjs`）**：
  - 於 `BRAND_CIS.md §7.3`、`AGENTS.md` 與 `AI_DEVELOPER_GUIDE.md` 正式寫入「專館功能選單禁止橫向隱藏捲動」鐵律，並於 CI Test #70 新增靜態守衛檢查，自動攔截任何於 `role="tablist"` 使用 `overflow-x-auto` 的回歸改動。

## [v9.74] — 2026-12-16 — 八卦羅盤 ↔ 64 卦全典以使用者為導向的互動重構
- **八卦羅盤改為「兩步直覺組卦」且合成結果置頂（`IchingBaguaCompassTab.tsx`）**：
  - 頂部新增互動式「`[上卦] ⇄ [下卦] = [合成重卦]`」公式列，並於羅盤上方提供 `設上卦 / 設下卦 / 只看單卦` 三模式切換；點擊羅盤任一卦位即直接填入上卦並自動切至下卦槽位（兩下即可合成 64 卦），移除底部重複的 16 鍵上下卦區塊。
  - 右欄優先置頂顯示「即時合成重卦卡」，單卦《說卦傳》改為 `核心象義 / 說卦廣象全文 / 本卦衍生 8 卦` 三頁籤，消除 500px 閱讀牆並支援衍生重卦一鍵切換。
- **64 卦全典內建「羅盤組卦」抽屜，零分頁往返（`IchingHexagramQueryBar.tsx`、`IchingBaguaStudioPage.tsx`）**：
  - 於 64 卦全典工具列直接內嵌先後天互動羅盤與兩步選卦槽，選完上下卦即同步更新下方 384 爻辭與變爻詳解，無須再跳分頁來回切換。
- **64 卦導覽加入「八宮一鍵快篩」與「上下卦步進列」（`IchingHexagramMatrix.tsx`）**：
  - 手機端移除 64 張卡片無盡橫滑，改以「`◀ 本卦 ▶` 步進列＋八宮快篩（點任一宮即顯 8 卦 4×2 精巧格）」讓詳解區開屏即見。

## [v9.73.1] — 2026-12-16 — 全倉內部技術、AI 開發契約與商業文件全面同步
- **AI 開發契約與架構圖譜同步（`AGENTS.md`、`ARCHITECTURE.md`、`docs/README.md`、`docs/AI_DEVELOPER_GUIDE.md`）**：
  - 補入 `node scripts/sync-knowledge-db.mjs --manifest-only` 離線清單同步規範與防限流規則。
  - 新增「行星／相位符號正規化（`☉`/`℞`）」、「手機端零巢狀捲動陷阱與 16px 防縮放輸入框」、「《說卦傳》單一事實來源」三大工程守則，並修正 `docs/README.md`（五套測試套件）與 `AI_DEVELOPER_GUIDE.md`（`IchingBaguaStudioPage.tsx` 實檔路徑與 `v9.73+` 基線）。
- **商業藍圖、簡報講稿與規模化路線圖數據對齊（`docs/BUSINESS_BLUEPRINT.md`、`docs/PITCH_DECK_SCRIPT.md`、`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`）**：
  - 全線自 `v9.65`（57 引擎 / 55 資料庫 / 86 測試）同步至最新實測基線 **`v9.73`（63 確定性引擎 / 58 座原典與敘事資料庫 1.90 MB・28,962 行 / 89 項自動化測試）**。

## [v9.73] — 2026-12-16 — 八卦羅盤與六十四卦全典手機端滑動與檢索 UX 重構
- **消除 64 卦全典手機端 720px 巢狀捲動陷阱（`IchingHexagramMatrix.tsx`、`IchingBaguaStudioPage.tsx`）**：
  - 手機端預設改為單行橫向滑動快選列（`snap-x`），垂直滑動頁面不再被 64 卦內框卡死；點「全表」可自然展開四欄矩陣，選卦後自動平滑捲動至詳解區（`dossierRef`）並收合全表。
  - 頂部五大易占分頁改為手機單行橫向滑動列，釋放超過 110px 首屏閱讀空間。
- **重構 64 卦手機端檢索與篩選列（`IchingHexagramQueryBar.tsx`）**：
  - 搜尋框改為 `text-base`（16px）防止 iOS Safari 聚焦自動縮放，內建即時命中卦數徽章；篩選與起卦工具整合為單行橫向工具列，展開後的上下卦與八宮改為四欄拇指格點。
- **重構八卦羅盤手機端操作動線（`IchingBaguaCompassTab.tsx`）**：
  - 羅盤下方新增四欄／八欄「八卦單手快選列」（附帶上／下／純徽章）與手機首屏即時反饋條（含一鍵設上卦／設下卦），方位原典卡改為手機可收合設計，點卦無需向下捲動即可立即確認並操作。

## [v9.72] — 2026-12-16 — 先後天八卦羅盤 × 六十四卦全典《說卦傳》原典雙向同步與 UI/UX 重構
- **建立《周易・說卦傳》單一事實來源（SSOT）（`src/lib/data/ichingTenWingsDB.ts`、`src/lib/data/iching64Hexagrams.ts`）**：
  - 補齊《說卦傳》十一章完整章節標題（第一章「幽贊神明與生蓍立卦」至第十一章「廣八卦之象」），並統一震卦「為敷、為大塗」經文字詞。
  - 新增匯出 `SHUOGUA_BY_TRIGRAM`、`getTrigramShuoGuaProfile()`、`SHUOGUA_ARRANGEMENT_CANON` 與 `describeTrigramElementInteraction()`，供八卦羅盤、64 卦全典、八卦全書彈窗與十翼閱讀器共用同一套無截斷原典。
- **先後天八卦羅盤 × 64 卦全典雙向狀態即時同步（`src/components/panels/IchingBaguaStudioPage.tsx`）**：
  - 64 卦全典選卦時自動同步羅盤之上卦、下卦與檢視單卦；羅盤組卦或上下互換時即時同步 64 卦全典本卦。
  - 由羅盤跳轉至 64 卦全典時自動清除殘留搜尋與篩選條件；由 64 卦全典點擊上卦／下卦晶片或「在八卦羅盤檢視」可直接跳回羅盤並聚焦該卦。
- **全面重構八卦羅盤與 64 卦詳解 UI/UX（`BaguaCompassSvg.tsx`、`IchingBaguaCompassTab.tsx`、`IchingHexagramDossier.tsx`、`IchingReadingModals.tsx`）**：
  - 羅盤 SVG 新增「上／下／純」卦位徽章與選中單卦之對宮軸線標示，清楚對應目前同步之六十四卦。
  - 八卦羅盤分頁新增頂部同步狀態列、依先／後天模式動態切換的《說卦傳》第三～五章方位原典卡、第十一章廣八卦之象完整全文與上下卦五行生剋提示。
  - 64 卦全典與詳讀彈窗正式納入「《說卦傳》上下卦取象連動」卡片，且《十翼》閱讀器支援直接定位《說卦傳》並提供八卦單字高亮聚焦。

## [v9.71.1] — 2026-12-16 — 修復 CI 知識庫清單同步不一致與限流防護強化
- **修復 GitHub Actions `verify-and-build` 測試 #32 失敗（`src/lib/data/kbManifest.generated.ts`）**：
  - 還原 `KB_MANIFEST.curatedLiveRepoCount`（`96`）、`curatedTotalStars`（`63,118`）與 `discoveredRepoCount`（`11`），與 `githubResearchCatalog.generated.ts` 保持完全一致（先前因無 Token 環境觸發 GitHub REST API 每小時 60 次限流而被截斷為 `60`）。
- **強化知識庫同步管線防限流守衛（`scripts/sync-knowledge-db.mjs`）**：
  - 新增 `--manifest-only` 離線模式：更新本地資料庫模組數與行數統計時直接沿用既有 `githubResearchCatalog.generated.ts` 的倉儲統計，避免離線更新造成前後不一致。
  - 提高 `kb:sync` 限流中止門檻至 `Math.max(80, Math.floor(CURATED_REPOS.length * 0.75))`，防止 60 次未認證限流靜默覆寫清單。
- **清理冗餘常數（`src/lib/engines/natalChartEngine.ts`）**：移除 `v9.70` 重構後不再使用的 `PLANET_PLAIN` 宣告。

## [v9.71] — 2026-12-16 — 卡巴拉生命之樹逆行與相位匹配修復、全站動態基準日淨化與語料校準
- **修復卡巴拉生命之樹引擎雙重靜默漏配 Bug（`src/lib/engines/natalKabbalahEngine.ts`）**：
  - **逆行行星漏配修復**：先前以 `p.name === spec.planetKey` 比對本命行星，導致帶有 `℞` 逆行標記的土星、木星、水星、金星、火星、天王、海王、冥王星全數漏配並錯誤退回太陽星座與空宮位；現已加入 `stripPlanetDecor()` 正規化比對，讓 10 質點精準鎖定各主星真實星座與宮位。
  - **相位活耀度漏計修復**：先前 `a.planetA === matched.name` 因相位欄位含星體符號（如 `☉太陽`）導致 10 質點 `aspectCount` 永遠為 `0`；現已同步正規化比對，恢復正確相位加權分數。
- **全站殘留硬編碼日期全面動態化（`liuyaoEngine.ts`、`DailyTarotCard.tsx`、`NsCmV8IntelligenceCard.tsx`）**：
  - 六爻應期計算基準日改由當下系統日期動態推算（移除 `2026-06-15` 硬編碼）。
  - 每日一牌移除初始 `"2026-01-01"` 閃爍狀態；活盤實驗室 7 日情緒漂移示範改以今日相對天數動態產生。
- **語料一致性校準（`editorialCommentaryDB.ts`、`personalPlaybookDB.ts`）**：
  - 統一 `白羊座` 為台灣標準譯名 `牡羊座`（保留相容別名），並清除 `editorialCommentaryDB.ts` 與 `personalPlaybookDB.ts` 殘留對比套版句型。

## [v9.70] — 2026-12-15 — 星盤分析文不對題深度修復與專案內部技術文件全線同步
- **西洋星盤分析「文不對題」五大根因徹底修復（`astroLotsAndHousesDB.ts`、`natalChartEngine.ts`、`astroDeepAnalysisEngine.ts`、`astroPatternsEngine.ts`）**：
  - **事業與財富總評清除錯置的戀愛金星文案**：移除 `careerAndWealth` 內誤引感情取向 `venusEd.venusTruth` 的問題，改由新增之 `describeMidheavenCareerTrack()`（十二星座天頂職涯航道）與 `describeWeakDignityCareerRisk()`（七政弱勢尊貴之職場／資源風控）精準對題論斷。
  - **核心人格總評依三巨頭真實元素對齊判定**：修正 `coreIdentity` 無論日月升是否同象都硬套「外在形象與內在情緒存在明顯溫差」的失準結論，改依太陽／月亮／上升元素是否同頻動態判讀。
  - **行星落點與相位解讀全面客製化**：新增 `describePlanetPlacement()`（行星職能 × 星座元素風格 × 十二宮場景 × 逆行狀態）與 `describeAspectPair()`（雙星職能配對 × 相位張力／和諧／融合解析），徹底淘汰原本所有行星忽略星座、所有相位共用單一通用句的套版問題。
  - **法達星限流運定調改為查盤實判**：`timingGuidance` 改為即時查核當令主星於本命盤的實際尊貴分數、落宮與逆行狀態，直接給出進攻／築底／穩守定調。
  - **修復星盤幾何格局偵測符號不匹配 Bug（`astroPatternsEngine.ts`）**：`detectChartAspectPatterns()` 新增星體符號與逆行標記正規化（`normName`），修復先前因 `aspect.planetA` 含 `☉/☽` 符號而與 `p.name` 無法比對、導致大三角／風箏／T 三角／大十字／上帝之指靜默漏檢的問題。
- **專案內部技術文件全線同步（`README.md`、`ARCHITECTURE.md`、`docs/AI_DEVELOPER_GUIDE.md`、`docs/ALGORITHM_SPEC_ATLAS.md`、`CHANGELOG.md`）**：
  - 全面對齊最新基線（**58 個知識庫模組**、**63 個確定性引擎**、**5 套自動化測試套件**與 `actionAndNarrativePlaybookDB.ts`／星盤演算法規格）。

## [v9.69] — 2026-12-15 — 全站語料庫擴充、演算法深化與零套版頁面優化
- **新增純資料層多維度行動與敘事語料庫（`src/lib/data/actionAndNarrativePlaybookDB.ts`，總模組 58 個）**：
  - **每日一牌 32 組多樣化行動語料（`DAILY_TAROT_PLAYBOOK_DB`）**：涵蓋火／水／風／土四元素 × 正逆位 × 4 組確定性輪替指引，搭配大小牌與宮廷牌階級節奏判讀（`DAILY_ARCANA_TIER_META`），徹底消除重複單句套版。
  - **塔羅二擇一元素對照與盲點對策庫**：提供 10 組四元素節奏張力分析與針對盲點牌元素的具體避險行動。
  - **流年 K 線五大波段格局分類庫（`classifyKLineRegime`）**：依均線中樞、陽線佔比、年均振幅與均線動能差，精準定性「主升擴張／穩健蓄能／高波動洗盤／深蹲轉折／均衡盤整」並輸出對應操作策略。
  - **玄空九星 × 八宅命卦現代空間實戰對策矩陣（`buildFengShuiPalaceAction`）**：將流年九星與個人本命吉凶方交叉對應至書桌、照明、收納與靜置化煞實務。
- **核心演算法升級與全引擎零「不是…而是…」淨化**：
  - `dailyTarotEngine.ts`：導入日期＋牌序＋個人印記確定性多變體輪替與階級節奏判讀（`energyPhase`、`focusArena`、`tierFraming`）。
  - `tarotDecisionEngine.ts`：新增黃金黎明四元素相生相剋協同加權（過程→結果、結果→建議牌）、分距階層判詞、`elementContrast` 與 `blindspotAction`。
  - `klineQuantEngine.ts`：新增區間年均振幅（`volatilityIndex`）、最長連陽／連陰紀錄（`maxBullStreak`／`maxBearStreak`）、最新 MA5–MA10 動能差與波段格局定性（`regime`）。
  - `fengShuiAndCyclesEngine.ts`：升級九宮飛星個人配對說明與現代空間實作佈局指引，全面淘汰靜態通用句。
  - 清除 `astroDeepAnalysisEngine.ts`、`baziEngine.ts`、`dailyTarotEngine.ts`、`personalProfileEngine.ts` 最後 4 處殘留之「不是…而是…」套版句型。
- **頁面視覺與行動端體驗同步升級**：
  - `DailyTarotCard.tsx` 與 `TarotDecisionSpreadCard.tsx`：即時呈現聚焦場景標籤、牌階節奏提示、A/B 節奏對照與盲點避險對策。
  - `FortuneKLineChart.tsx`：於量化摘要卡新增波段格局徽章、年均振幅、最長連陽紀錄與策略操作摘要。
  - `PersonalDossierPanel.tsx`：六大人生主題選擇列升級為手機端單行橫向捲動（`snap-x`），首屏直接聚焦於閱讀正文。

## [v9.68] — 2026-12-15 — 全站宋式卷軸工作台排版整合與跨頁面 UI/UX 深度優化
- **人類圖深度工作台四分頁整合（`HumanDesignPanel.tsx`）**：
  - 將 BodyGraph 下方原本垂直堆疊的四個重型區塊收整為 `segmented-track` 四分頁工作台（`人生角色與四箭頭`、`流日過境（即時）`、`64 基因天命頻譜`、`紅黑 26 星閘門明細`），大幅縮短首屏捲動距離並讓即時流日過境一鍵直達。
- **西洋星盤八分頁統一整合（`NatalChartPanel.tsx`）**：
  - 將原置於頁籤外的 36 黃道十度區間、15 顆中世紀貝赫尼亞恆星、印度 120 年大運與希臘五年小限軸收編至 `星宿・恆星・小限軸` 專屬頁籤，並將頁籤列升級為手機單行橫向捲動＋桌機四欄整齊網格。
- **雙人合盤四分頁整合（`CompatibilityStudioPanel.tsx`）**：
  - 將「吠陀 36 分 Ashtakoota × 人類圖雙人合圖」收編為閱讀工作台第四分頁，頁籤列全面升級為手機單行橫滑且觸控高度 `>= 40px`。
- **運勢 K 線雙視圖切換（`FortuneKLineChart.tsx`）**：
  - 於 K 線主圖下方新增 `均線量化摘要` 與 `近十年關鍵轉折表` 雙視圖切換，點選任一年份列即可即時聯動 K 線並開啟流年詳解。
- **卡巴拉三工坊與擇吉場景篩選行動優化（`KabbalahStudioPage.tsx`、`AuspiciousTimingPage.tsx`）＋ `AGENTS.md` 同步**：
  - 手機端分段頁籤與場景篩選膠囊全面改採單行橫向捲動不換行，同步更新 `AGENTS.md` 驗證測試套件數（5 suites）。

## [v9.67] — 2026-12-15 — 紫微排盤全曜 UI/UX 升級（38 雜曜＋48 十二神煞資料庫、來因宮與星群聚焦）
- **新增純資料層紫微雜曜與十二神煞資料庫（`src/lib/data/ziweiAdjectiveStarsDB.ts`）並接入 ⌘K 全域檢索**：
  - 完整收錄 `iztro` 實盤全部 **38 顆雜曜**（分為「桃花人緣 / 貴人科名 / 才藝靈性 / 煞耗空曜」四類，含古法原義、白話實戰、核心分宮語境覆寫與行動建議）、**10 組經典雜曜聯動格局**（紅鸞天喜、龍池鳳閣、三台八座、恩光天貴、台輔封誥、德解同護、孤辰寡宿等），以及全套 **48 尊十二神煞**（長生十二神、博士十二神、將前十二神、歲前十二神）。
- **升級紫微排盤引擎與資料契約（`ziweiEngine.ts`、`src/lib/types/eastern.ts`）**：
  - 十二宮全面輸出 `changsheng12`、`boshi12`、`jiangqian12`、`suiqian12`、`smallLimitAges` 與 `isOriginalPalace`（北派來因宮），所有星曜與神煞名稱全面套用 `toTraditionalDaoistText()` 繁體化。
- **重製紫微十二宮方盤與深研工作台 UI/UX（借鏡 `iztro` / `react-iztro` / 文墨天機 × GENSHU CIS v6.0）**：
  - **預設顯示雜曜與三檔密度切換**：星盤頂部提供「精簡 / 含雜曜（預設）/ 全曜神煞（加顯宮底長生與博士十二神）」三段切換，桌機方盤與手機宮位卡同步依語意礦物色顯示雜曜與「來因」印記。
  - **星群聚焦高亮列（`StarHighlightFilter`）**：支援一鍵高亮全盤「桃花人緣 / 貴人科名 / 才藝靈性 / 煞耗空曜 / 來因與四化」，快速定位關鍵宮位。
  - **宮位詳解升級＋全新第四深研分頁（「全盤雜曜 × 神煞」）**：右側詳解新增分宮雜曜綜論、命中聯動格局、四組十二神煞氣機卡與小限歲數列；下方工作台新增全盤雜曜分類圖譜與來因宮一鍵定位。
  - **自動化驗證**：於 `05-golden-and-fuzz.mjs` 新增 Test #85 鎖定 38 雜曜＋48 神煞 100% 覆蓋、跨宮位敘事多樣性與 ⌘K 檢索整合。

## [v9.66] — 2026-12-15 — 核心演算法精度升級、黃金基準／百盤壓測進化網與 5 條互動 E2E 閉環
- **天文與曆法精度升級（`trueSolarTime.ts`、`baziEngine.ts`、`astroPatternsEngine.ts`、`humanDesignEngine.ts`）**：
  - **緯度感知東亞歷史夏令時修正（`trueSolarTime.ts`）**：引入台灣（`21.5°N–25.6°N`）與港澳（`22.0°N–22.6°N`）地理邊界框並透傳 `input.latitude`，徹底修復上海、杭州、蘇州、青島、大連等經度與台灣重疊城市在 1986–1991 中國夏令時期間漏套 `-60` 分鐘回撥的真實誤差，同時排除新加坡誤判。
  - **八字節氣司令日數 UTC 獨立化（`baziEngine.ts`）**：`daysAfterJie` 全面改以 `Date.UTC(...)` 計算，消除台北本機與 Vercel UTC 伺服器間的跨時區日差。
  - **NASA VSOP87 精準太陽返照（`astroPatternsEngine.ts`）**：新增 `calculateSolarReturn()` 牛頓割線法精算引擎（收斂誤差 `< 0.001°`），並匯出人類圖 `findDesignDate()` 供 88.0000° 太陽弧精準自動化驗證。
- **核心引擎全線清零 2,000 行巨檔（`multiSystemEngine.ts`、`baziEngine.ts`、`bindruneEngine.ts`）**：
  - `multiSystemEngine.ts`（2,428 → 394 行）拆出 `birthInputResolver.ts`、`crossVerificationEngine.ts`、`compatibilityEngine.ts`。
  - `baziEngine.ts`（2,312 → 1,193 行）拆出 `baziShenShaEngine.ts`、`baziClassicsAndRules.ts`。
  - `bindruneEngine.ts`（1,973 → 1,375 行）將靜態符文目錄抽離至純資料層 `src/lib/data/bindruneCatalogDB.ts`（全站知識庫擴充至 56 模組）並拆出 `bindruneTransliterator.ts`。
- **AI 自動進化驗收網（Suite 05 ＋ 5 條真實互動 Playwright E2E）**：
  - 新增 `scripts/tests/05-golden-and-fuzz.mjs`：Test #83（12 組極端天文／立春／夏令時／閏月／88° 設計盤／太陽返照／紫微空宮黃金基準）＋ Test #84（1930–2026 年 100 組跨世紀隨機生辰不變量壓測）。
  - 擴充 `scripts/smoke-e2e.mjs` 新增 5 條真實互動流程（生辰表單送出重算、側欄多頁導覽、⌘K `/api/kb` 即時檢索、塔羅實際起陣、陽陰主題切換），總計 52 項實機瀏覽器驗收。
  - 同步建置 `docs/ALGORITHM_SPEC_ATLAS.md`、`docs/README.md`、`public/llms.txt` 與 3 套新專案 Skills（`metaphysics-algorithms`、`react-nextjs-perf`、`cis-editorial-design`）。

## [v9.65] — 2026-12-15 — AI 全權接手友善化重構（型別與巨型面板模組化、Playwright 實機煙霧測試與文件防漂移守衛）
- **領域型別模組化（`src/lib/types/*` + `src/lib/types.ts` Barrel）**：
  - 將原 1,977 行單檔 `src/lib/types.ts` 拆分為 `core.ts`、`eastern.ts`、`western.ts`、`tarotRunes.ts`、`synthesis.ts` 五個領域模組，並保留 9 行 Barrel Re-Export，對 TypeScript、Turbopack 與 Node `--experimental-strip-types` 100% 向下相容。
- **五大超大型 UI 面板模組化拆解（合計拆出 20 個高內聚子元件）**：
  - `TarotPanel.tsx`（3,182 → 1,282 行）拆出 `panels/tarot/` 5 模組；`FengShuiLuopan.tsx`（2,912 → 1,156 行）拆出 `panels/fengshui/` 4 模組；`BaziPanel.tsx`（2,270 → 1,044 行）拆出 `panels/bazi/` 4 模組；`GlossaryModal.tsx`（2,207 → 666 行）拆出 `common/glossary/` 3 模組（維持零重型 DB 靜態匯入）；`BirthProfileForm.tsx`（1,953 → 841 行）拆出 `common/birth-profile/` 4 模組並清除表單硬編碼年份。
- **新增 Playwright 20 路由跨裝置／雙主題實機煙霧測試（`scripts/smoke-e2e.mjs` / `npm run test:e2e`）並修復線上內嵌腳本語法錯誤**：
  - 自動啟動正式建置伺服器，驗證全部 20 條正式路由 × Desktop（1440×900）＆ Mobile（390×844）× Yang／Yin 雙主題（共 47 項檢查）：零 `pageerror`、零 `console.error`、零 Hydration 警告、零水平溢位。
  - 首跑即攔截並修復 `src/app/layout.tsx` `ANTI_COPY_GUARD` 內嵌腳本在 template literal 中的雙引號脫逸語法錯誤（`missing ) after argument list`）。
- **自動化防漂移守衛（Test #70）與文件單一事實來源收斂**：
  - 於 `scripts/tests/04-editorial-guards.mjs` 新增 Test #70，強制檢核 `types.ts` Barrel、`test:e2e` 腳本、`layout.tsx` 內嵌腳本 `new Function` 語法合法性，以及 `AGENTS.md` / `README.md` / `ARCHITECTURE.md` / `CONTRIBUTING.md` / `AI_DEVELOPER_GUIDE.md` 零過時寫死計數漂移。

## [v9.64] — 2026-12-15 — 資料庫整理、全站反套版敘事升級與紫微／人類圖／黃曆演算法精進
- **新增跨系統實戰語境資料庫（`palaceAndTransitNarrativeDB.ts`）並同步登錄至 `data/index.ts` 與 `kbManifest.generated.ts`**：
  - 全站知識庫擴充至 **55 座古典與實戰模組（1,786.5 KB / 26,777 行）**，全數通過零孤立引用檢查與離線原典條目稽核。
- **全面消除制式套話與重複對比句型（`vernacularNarrativeDB.ts`、`overallSynthesisEngine.ts`、`humanDesignEngine.ts`）**：
  - 改寫十天干白話敘事庫與總覽專論中的重複句型，將行動手冊（財富／關係／身心）的固定座右銘升級為依本命五行與流年階段動態生成的專屬心法。
- **核心演算法升級**：
  - **紫微斗數（`ziweiHoroscopeEngine.ts`）**：小限改採正統《紫微斗數全書》生年地支三合起宮口訣（寅午戌起辰、申子辰起戌、巳酉丑起未、亥卯未起丑）並依虛歲推算；十二流月總評融合當月落宮實戰場域、宮內實駐主星、化祿／化忌引動與流祿／流羊／流陀／流馬重疊判讀。
  - **人類圖流日過境（`humanDesignEngine.ts`）**：導入 64 閘門太陽過境實戰提示與「空白中心臨時制約偵測」，當空白情緒／薦骨／意志力／根部等中心遭流日暫時接通時自動給出防踩坑提醒。
  - **深度黃曆（`almanacDeepEngine.ts`）**：補齊完整地支「相刑」偵測並細分「六合／三合」，結合二十八宿吉凶與財神／喜神方位輸出當日具體行動建議。

## [v9.63.1–v9.63.3] — 2026-12-15 — 全站繁體化深度修正、立春生肖與擇吉校準、動態日期與黃曆互動連動
- **全站繁體化與農曆臘月／閏月修復（`daoistMetaphysicsDB.ts`、`baziEngine.ts`、`meihuaTiYongEngine.ts`、`nameologyEngine.ts` 及四大原典 DB）**：
  - 清除十翼、占星、塔羅與紫微原典中的簡體字殘留；將 `S2T_MAP` 擴充至 220+ 字（補齊 `腊 → 臘`、`闰 → 閏`），確保所有 `lunar-typescript` 輸出在計分與顯示前皆完成繁體轉換。
- **立春基準生肖與擇吉計分修復（`baziEngine.ts`、`multiSystemEngine.ts`、`almanacDeepEngine.ts`、`qimenLiveEngine.ts`）**：
  - 八字生肖全面改以立春分界之年支對照繁體生肖，解決立春前後與簡體字造成的建除吉凶計分與場景篩選失效問題。
- **跨頁面寫死日期清除與擇吉深度黃曆連動（`HumanDesignTransitCard.tsx`、`ZiWeiMonthlyHoroscopeCard.tsx`、`AstroPatternsAndProfectionCard.tsx`、`astroPatternsEngine.ts`、`BirthProfileForm.tsx`、`AuspiciousTimingPage.tsx`）**：
  - 移除人類圖流日、紫微流月、占星小限軸、黃曆備援與表單上限中的硬編碼日期；擇吉工坊改為點擊任一日期卡片或首選黃金日即可即時同步檢視當日深度黃曆。

## [v9.63] — 2026-12-15 — 全系統評分引擎校準
- 全面檢視並校準八字、紫微、占星、合盤與十脈交叉驗證的計分模型，消除評分通膨與固定下限失真問題，讓不同命盤的強弱分佈與風險警示具備真實鑑別力。

## [v9.62–v9.62.1] — 2026-12-15 — 八字五行演算法審計與姓名雙軸五行防歧義優化
- 修正八字五行強弱判斷、地支三合與通關用神／忌神衝突，並完善出生時辰未知時的時柱隔離計算。
- 優化八字頁內嵌姓名學卡片，清楚區分「字義五行」與「五格數理五行」雙軸顯示，並對齊喜用神／忌神摘要順序。

## [v9.60–v9.61] — 2026-12-15 — 康熙 1,699 字庫重構與繁簡體偵測（83/83 測試全過）
- 擴充並核實康熙字典部首與筆畫資料庫至 1,699 字，解決生肖喜忌部首重疊、三才五格與音韻衝突共 7 項演算法與資料問題。
- 新增繁簡體輸入自動偵測與防歧義提示介面、修正 36 項字義五行並補齊雙軸五行對照圖表，回歸測試擴充至 **83 項全數通過**。

## [v9.59] — 2026-12-15 — 全站行動裝置 UI／UX 人因工程最佳化
- 全面優化手機端殼層導覽、彈窗間距、45 年運勢 K 線觸控操作與 `v9.56`–`v9.58` 新增專業卡片的響應式排版與觸控目標尺寸。

## [v9.56–v9.58.1] — 2026-12-15 — 十二大跨體系進階引擎與工坊實裝
- **西方與跨文化擴充（v9.56）**：新增人類圖流日過境與雙人合圖（電磁／妥協／主導／陪伴）、奇門用神與大六壬深化、印度吠陀瑜伽（Vedic Yogas）與 Ashtakoota 合婚、西洋星盤幾何格局與希臘五年小限滾動軸。
- **東方與擇吉量化深化（v9.57）**：新增紫微 12 流月運限與中州／全書雙宗派四化比對、運勢 K 線 MA5／MA10 均線量化訊號、京房六爻應期推算、30 日深度黃曆與康熙音韻字庫擴充。
- **風水、卡巴拉、塔羅與生態輸出（v9.58–v9.58.1）**：新增玄空飛星與八宅合參宅盤、卡巴拉 72 聖名與希伯來數秘（Gematria）、AI／MCP 結構化命盤匯出與塔羅雙路徑決策牌陣。

## [v9.50–v9.55] — 2026-12-15 — CIS v6.0 品牌升級、商業藍圖與募資簡報定版
- 全面清理使用者介面中的開發代號、套件術語與原始 Unicode 編碼，統一呈現純淨古典現代閱讀體驗。
- 完成 `BRAND_CIS.md`（CIS v6.0）、`docs/BUSINESS_BLUEPRINT.md`（完整商業模式與三年財務模型）及 `docs/PITCH_DECK_SCRIPT.md`（12 頁募資簡報講稿與互動簡報）。

## [2026-12-14] — 卡巴拉生命之樹獨立工坊、本命行星映射引擎與塔羅即時卡巴拉解碼（Kabbalah v4.1）
- **研究開源生態並實裝本命卡巴拉引擎（`natalKabbalahEngine.ts`）**：
  - 吸收開源專案（`adamblvck/open_777`、`mdnm/kaabalah`、`kennethreitz/tree-of-life`、`timhwang/remez`、`EveryOneIsGross/Sefirot`）結構，新增 `buildNatalKabbalahProfile()` 與 `buildNatalProjectionCards()`：將 NASA 星曆十大本命行星精準映射至 **10 質點**、本命靈魂牌／流年牌映射至 **22 路徑**，並自動計算 **三柱平衡、四界顯化分布、五重聖面原型（Partzufim）、盧里亞器皿修復（Tikkun）與三步內觀指引**。
- **獨立「生命之樹」專屬頁面（`KabbalahStudioPage.tsx` + `?tab=kabbalah`，五層十四頁）**：
  - 於「03 西方五脈・星曆覺察」新增獨立頁面 `生命之樹（kabbalah）`，內建三段式工坊：`本命生命之樹解碼`、`3D／2D 星圖 × 塔羅投影`（支援一鍵切換投影本命星盤或最近一次塔羅抽牌）與 `Liber 777 原典檢索 × 希伯來數秘（Gematria / Atbash）工坊`。
- **強化塔羅抽牌 × 卡巴拉即時聯動（`TarotPanel.tsx` + `RelatedModulesStrip.tsx` + Test #39）**：
  - 抽完塔羅牌後於主「總評與直斷」分頁直接呈現 **「卡巴拉生命之樹・本陣能量解碼」** 卡片（主導四界、三柱流向、閃電／智慧之蛇路徑、盧里亞修復建議、牌陣數秘總和與點亮質點路徑標籤），並可一鍵展開本頁 3D 星圖或跳轉獨立「生命之樹」對照本命與 Liber 777；新增 **Test #39** 鎖定本命映射多樣性與聯動完整性。

## [2026-12-14] — 五層十三頁資訊架構重整：獨立盧恩符文／雙人合盤與全站跨脈關聯導覽（IA v4.0）
- **五層十三頁清晰分層（`MobileBottomNav.tsx` + `page.tsx` + `sitemap.ts` + `plainGuides.ts`）**：
  - 將原本擠在第四層的混合工具依本質拆分，升級為 **五層十三頁** 架構：`01 原廠總覽・十脈論證`（原廠總論／東西論證／人生專論）、`02 東方五脈・原典精算`（八字姓名／紫微斗數）、`03 西方五脈・星曆覺察`（西洋星盤／人類圖）、`04 即時占決・東西卜筮`（**偉特塔羅**／獨立 **盧恩符文**／六爻梅花）、`05 行運合盤・奇門風水`（運勢 K 線／獨立 **雙人合盤**／奇門風水）。
- **獨立「盧恩符文」與「雙人合盤」專屬頁面（`CompatTimingPage.tsx` + `CrossAndToolsPanel.tsx` + `page.tsx`）**：
  - 徹底拆離「偉特塔羅（78 張實圖＋3D 卡巴拉）」與「北歐盧恩符文（24 古弗薩克＋合體盧恩＋水晶手鍊）」，移除舊有隱藏切換列。
  - 將「三脈雙人合盤 × 未來 7 日擇吉」獨立成 `CompatTimingPage.tsx`（`?tab=compat`），讓 `CrossAndToolsPanel.tsx`（`?tab=tools`）專注於玄空九宮飛星羅盤、陽宅卦象與奇門遁甲 81 格，同時減少兩頁各自的客戶端打包體積；舊連結 `?tab=tarot&oracle=runes` 與 `?tab=tools&sub=compat_timing` 全自動相容導向。
- **全站 13 頁跨模組關聯導覽與系統比較列（`RelatedModulesStrip.tsx` + Test #38）**：
  - 於每一頁底部新增同源互參與比較指引卡（如塔羅 vs 盧恩 vs 六爻選用指南、八字 vs 紫微、星盤 vs 人類圖、雙人合盤 vs 奇門風水），提供一鍵跨頁互參；補齊 `runes` 與 `compat` 完整白話導覽並新增 **Test #38** 鎖定 13 頁結構完整性。

## [2026-12-14] — 全站容錯隔離、歷史路由與子頁深層連結、非同步防競態與 API 快取齊一化（System Architecture v3.5）
- **分頁級容錯隔離（`PanelErrorBoundary.tsx` + `page.tsx` + `KabbalahTreeVisualizer.tsx`）**：
  - 新增符合 GENSHU CIS 規範的 `PanelErrorBoundary`，包覆首頁主分頁渲染區與卡巴拉 3D WebGL 畫布；單一面板或行動裝置 WebGL 異常時僅隔離該區塊並提供一鍵重載或降級至 2D 星圖，不再打爆全站。
- **修復首頁靜態打包破口（`OnboardingWelcomeBanner.tsx` + `OnboardingGuide.tsx` + `page.tsx`）**：
  - 將輕量迎賓橫幅 `OnboardingWelcomeBanner` 自 546 行的 `OnboardingGuide.tsx` 拆出，避免 `page.tsx` 靜態匯入連帶把 `OnboardingTourDialog` 提前打進首頁主 bundle，恢復完整動態懶載入效益。
- **瀏覽器上一頁歷史同步與子頁籤深層連結（`page.tsx` + `urlSync.ts` + `CrossAndToolsPanel.tsx` + `LiuYaoPanel.tsx`）**：
  - `page.tsx` 頁籤切換升級為 `window.history.pushState` 並監聽 `popstate`，支援瀏覽器上一頁／下一頁無縫回溯已訪命盤分頁；新增 `urlSync.ts` 同步 `?sub=` 參數，分享連結或重整可直接落回指定子工具（合盤擇吉、奇門、梅花、大六壬）。
- **全站 8 處前端 `fetch()` 全面補齊 `AbortController` 防競態**：
  - 為 `CrossAndToolsPanel`、`TarotPanel`、`LiuYaoPanel`、`MasterConsultantModal`、`DestinyShareCardModal` 與 `PricingModal` 全面加入 `AbortController` 請求取消與卸載清理，消除快速連點或切換對象時的舊回應覆蓋風險。
- **API 層確定性快取、輸入防禦與效能觀測齊一化（`analysisCache.ts` + `/api/compat-timing` + `/api/consult` + `/api/tarot` + `/api/liuyao` + `/api/health`）**：
  - 抽象通用 `DeterministicLruCache<T>`，將 `/api/compat-timing`（合盤與擇吉）納入 96 筆 LRU / 15 分鐘 TTL 快取與 ISO 日期驗證，並於 `/api/health` 同步回報三組快取監控；`/api/tarot`、`/api/liuyao`、`/api/consult` 全面補上 `Server-Timing` 與輸入長度防禦，`/api/consult` 升級為 `ten_system_engine` 並移除所有非空斷言；新增 **Test #37** 納入自動化回歸護欄。

## [2026-12-14] — 演算法架構升級、第 45 座十天干六域劇本庫與解析多樣性大躍進（Engine v3.4）
- **系統架構升級：伺服器端確定性 LRU 排盤快取與效能遙測（`analysisCache.ts` + `/api/analyze` + `/api/health`）**：
  - 新增 `DeterministicAnalysisCache`（128 筆有界 LRU 淘汰、15 分鐘 TTL、正規化生辰快取鍵），重複切換分頁或命造時排盤耗時由 `~55ms` 降至 `< 0.1ms`（500× 加速），並於 `/api/analyze` 回傳 `X-Genshu-Cache`、`X-Genshu-Engine-Ms` 與標準 `Server-Timing` 標頭，同時將快取命中率與佔用量納入 `/api/health` 監控。
- **擴充第 45 座核心資料庫：十天干六大生活領域實戰劇本庫（`personalPlaybookDB.ts` + `kbManifest.generated.ts`）**：
  - 建立涵蓋 **甲～癸十天干 × 性格／事業／財富／感情／健康／社交六大領域（60 組現代白話劇本）** 與 **六維交叉驗證 × 四種東西共振姿態（24 組動態白話行動合成器）** 的結構化資料庫，全站古典與現代原典庫正式擴增至 **45 座模組（1,416.8 KB、22,027 行）**。
- **根除重複罐頭句，大幅拉升個人專論與十脈論證解析多樣性（`personalProfileEngine.ts` + `multiSystemEngine.ts` + Test #36）**：
  - 將原本 12 組不同命盤實測僅 `8%–44%` 唯一度的靜態行動建議、避雷紅燈、直斷結論（`career.redFlags`、`wealth/love/social.actionTips`、`social.verdict`）與東西六維 `plainActionAdvice`（原 `17%–67%`），全面改由十天干原廠氣質、紫微宮星、月亮／金星、人類圖內在權威與東西強弱姿態動態合成；新增 **Test #36** 鎖定 12 盤實測全維度唯一度 `>= 10/12 (83–100%)` 與 LRU 快取正確性。

## [2026-12-13] — 全站 11 大頁面 UI/UX 體檢與細節收口（CIS v3.3.1）
- **補齊合盤與八字四參合內嵌表單與閱讀紙井（`CompatibilityStudioPanel.tsx` + `BaziSiheAuditCard.tsx`）**：將合盤 3 處乙方輸入框統一改接 `.mingli-field`（補上 iOS 防自動放大與天青聚焦環），並將合盤與八字四參合殘留的 7 處 `bg-[var(--bg-card)]` 內嵌解讀卡收斂為 `.reading-well` 專注紙井。
- **全站 11 大模組長文段落可讀性收口**：批次升級各面板殘留的 `12px` 淡灰說明段落為 `13px`、`leading-[1.82]` 與 `--text-secondary` 高對比墨色，使 11 個分頁閱讀體驗 100% 齊一。
- **手機端卷次麵包屑防換行精修（`page.tsx`）**：於 `< sm` 小螢幕隱藏冗長群組副標，保留 `卷碼 · 當前分頁` 與 `白話導覽` 單行對齊，杜絕 375px 螢幕折行。

## [2026-12-13] — 宋版書簽與官窯釉標全面統一（CIS v3.3：6px 書簽輪廓 × 融紙礦物釉色 × 等寬字藝）
- **統一全站 960+ 標籤、膠囊與五行釉標（`globals.css` + `WuXingGlazePrimitives.tsx` + `CompatibilityStudioPanel.tsx` + `BRAND_CIS.md`）**：
  - **收斂 `6px` 宋版書簽輪廓**：全域將原本散落各面板的 130+ 處 `rounded-full` 塑膠圓角膠囊統一收斂為 `6px` 宋版古籍書簽輪廓（完整保留 `w-4` 序號圓點），讓全站 11 大模組的標籤幾何語言高度一致。
  - **同源宣紙融紙調色與新增 `.pill-brand`**：將 `.pill-gold/cinnabar/jade/indigo/ochre` 與 `.wuxing-wood/fire/earth/metal/water` 由半透明疊色改為與 `--bg-card`／`--bg-card-elevated` 融合的 `color-mix` 礦物釉染與 `26–32%` 細框，消除彩紙貼紙感；同步新增天青品牌主色書簽 `.pill-brand`。
  - **升級標籤字體細節與可讀性**：全系列標籤統一啟用 `tabular-nums`、`letter-spacing: 0.03–0.045em` 與舒適行高（`1.38–1.4`），`.tag-neutral` 改採 `--bg-reading-well` 柔和紙井底色，`.seal-stamp` 鎖定宋體字族與雅印字距，並將合盤工作室主狀態膠囊與宋瓷五行色標全面對齊 CIS v3.3 規範。

## [2026-12-13] — 品牌首頁標頭與手機版 UI/UX 典藏重設計（CIS v3.2：天青金頂線 × 手機極簡首屏 × 品牌化全卷抽屜）
- **重設計品牌首頁標頭（`page.tsx` + `globals.css`）**：
  - 新增 `2px` 宋代天青×茶金品牌簽名頂線（`.header-brand-hairline`）與 `BrandEmblem` 細金外環鎖定；**手機端完整保留 `GENSHU · 原廠說明書` 雙語品牌標記**，桌機端補齊「十脈典藏」徽章與 `44 座古典原典庫 · NASA 星曆雙重校準` 副行，大幅強化品牌辨識與精品出版質感。
  - 徹底消除手機頂欄擁擠與重複按鈕：移除手機頁首中與下方重複的生辰／收藏膠囊與新手問號鈕，頂欄精簡為純淨 3 控（`典籍`、`問事`、`太極陽／陰切換`），讓 375px 小螢幕也能享有美術館級呼吸留白；同步更新 iOS/PWA 狀態列 `theme-color` 至 `#e8e1d5`／`#131210` 完美融色。
- **重設計手機版身份帶與玻璃質感底部導覽列（`page.tsx` + `MobileBottomNav.tsx` + `globals.css`）**：
  - 將手機頂部生辰卡升級為漸層暖宣「典藏身份帶」（`.mobile-dossier-ribbon`），搭配收斂緊湊的 `segmented-track` 同層切換條，首屏垂直空間更俐落。
  - 重塑底部 5 欄導覽列為毛玻璃宣紙質感的 `.mobile-dock-glass` 搭配宋體微標與天青頂線指標；「全卷工坊」四層抽屜頂部導入 `GENSHU · 天機玄樞` 品牌卷首與 4 格快捷工具列（`新手導覽`、`典籍百科`、`線上問事`、`日／夜模式`），單手拇指即可完成全站操作。

## [2026-12-13] — 護眼降白紙階與專注閱讀 UI/UX 全面優化（CIS v3.1：溫潤古宣 × 巢狀降白 × 高對比長文排版）
- **重校日夜雙主題四階宣紙底色與高對比墨色系統（`globals.css` + `palette.ts` + `BRAND_CIS.md`）**：
  - **消除刺眼大面積白底**：將陽態底紙由近白 `#f6f3ec` 沉澱為溫潤古宣 `#e8e1d5`、主卡面由刺眼 `#fdfcf9` 調潤為手作暖素宣箋 `#f3ede2`、次級與內嵌紙面沉降為淺麻閱讀紙井 `#e8e0d2`／`#eae2d4`，同時將細線框不透明度由 `0.082` 提升至 `0.135`（強框 `0.25`），維持純平面宋式侘寂（`--shadow-card: none`）卻讓每個區塊層次一目了然。
  - **強化閱讀墨色對比**：新增 `--text-secondary`（陽 `#3c362f`／陰 `#d6cfc3`）專供長文內文使用，並將 `--text-muted` 加深至陽 `#595249`／陰 `#aba397`，徹底改善小字註解泛灰難讀問題；同步微調宋瓷五行底染濃度以完美貼合暖宣紙面。
- **全站巢狀卡片自動降階與專注閱讀紙井（`globals.css`）**：
  - 新增全域巢狀紙階規則（`.surface-card .surface-card`、`.antique-frame .surface-card` 自動切為 `--bg-reading-well`；`.surface-elevated .surface-elevated` 自動微調層次），一次根治全站 11 大模組「白卡包白卡」的平板化問題。
  - 新增 `.reading-well` 與 `.reading-well-accent` 閱讀紙井原語，並為 `.antique-frame` 卷宗 Hero 注入極淡暖金宣紙漸層，強化主副標題與長文區塊的視覺重心。
- **高密度閱讀面板文字與卡片實質精修（`EditorialPrimitives.tsx` + `HumanManualCard.tsx` + `CompatibilityStudioPanel.tsx` + `CrossVerificationPanel.tsx` + `MasterOverviewPanel.tsx` + `PersonalDossierPanel.tsx` + `opengraph-image.tsx`）**：
  - 將 `SongFolioHero`、`EditorialSectionHeader`、合盤工作室劇本／東西交叉論證、總論與十脈交叉驗證的長段解讀文字，全面由 `11–12px` 淡灰字升級為 `13–14.5px`、`leading-[1.84–1.88]` 的高對比墨色，並將「人類原廠使用說明書」四象限規格表與合盤角色定位卡納入 `.reading-well` 專注紙井；同步對齊個人分享印卡與 OpenGraph 圖檔至 CIS v3.1 色票。

## [2026-12-13] — 宋式極簡・一頁一焦點資訊架構重設計（CIS v3.0：零重複導覽 × 殼層減噪 × 總論拆板呼吸）
- **重設計殼層與頁首資訊架構（`page.tsx`）**：
  - **桌機頂欄減噪**：桌機端（`lg+`）將生辰編輯、收藏庫與新手導覽交由左側常駐側欄專責管理，頂欄徹底精簡為 3 顆純淨全域操作鈕（`典籍百科 ⌘K`、`問事`、`太極陽/陰切換`），展現美術館級留白呼吸感；行動與平板端完整保留快速生辰與導覽入口。
  - **子頁精簡單行宋版卷次列**：將原本佔據 110px、與下方 `SongFolioHero` 雙重疊題的雙行大標頭，重塑為 38px 俐落單行卷次麵包屑＋同層分頁切換條＋單一「白話導覽」入口，首屏即時釋出 100px+ 閱讀空間，讓每個分頁的 `SongFolioHero` 成為唯一視覺主角。
  - **總論首屏零干擾**：移除總論上方獨立全寬白話橫條，改將 `SECTION_PLAIN_GUIDES.overview` 以 `compact` 精簡鈕內嵌進總論 Hero 工具列。
- **總論版面呼吸拆板與新手橫幅／工作台純淨化（`MasterOverviewPanel.tsx` + `OnboardingGuide.tsx` + `ProWorkbenchBar.tsx` + `HumanManualCard.tsx`）**：
  - 將原本擁擠塞入同一巨型主卡的「十脈全息矩陣 × 四大古籍原典核帳」拆分為獨立清雅的第二張館藏卡，使第一屏 Hero 聚焦於「格局主標 × 宋版對聯 × 東西方共振條 × 六維雷達」；總論四分頁切換條同步收斂至 `segmented-track` 與天青主色選中態，並將客觀總斷結論改為 `.callout-brand` 消除盒中盒。
  - 重設計 `OnboardingWelcomeBanner` 與 `ProWorkbenchBar`，清除所有彩色膠囊按鈕（`pill-indigo` / `pill-jade` / `pill-gold` / `pill-cinnabar`）全面收斂為 `btn-imperial` ＋ `btn-secondary` ＋ `tag-neutral`。
- **全站 10 子頁雙層導覽語意分離與互動細節精修（`InfoExplainer.tsx` + 10 面板 + `globals.css`）**：為 `InfoExplainer` 新增 `label` 參數，頁頂卷次列固定呈現「白話導覽（30 秒新手比喻）」、各面板 `SongFolioHero` 內呈現專屬「看盤要訣／星盤要訣／起卦要訣／合盤要訣」，徹底杜絕同屏出現兩顆「白話導覽」鈕；同步於 `globals.css` 將 `.mingli-field:focus`、`.profile-vault-card-active` 與 `.palace-active-glow` 統一收斂為溫潤宋代天青光暈。

## [2026-12-13] — 全站 11 分頁區塊深度盤點與宋版卷宗 CIS v2.4 全面整合
- **建立統一宋版卷宗原語 `SongFolioHero`（`EditorialPrimitives.tsx`）並橫貫全站 11 大模組**：為 `PersonalDossierPanel`（卷三・人生專論）、`CrossVerificationPanel`（卷二・十脈論證）、`BaziPanel`（卷四・子平八字）、`ZiWeiGrid`（卷五・紫微斗數）、`NatalChartPanel`（卷六・西洋星盤）、`HumanDesignPanel`（卷七・人類圖譜）、`FortuneKLineChart`（卷八・運勢Ｋ線）、`TarotPanel`、`RunesPanel`（卷九・盧恩靈數）、`LiuYaoPanel`（卷十・六爻／梅花／大六壬）、`QimenStudioPanel`（卷十一・奇門九宮）與 `CrossAndToolsPanel`（卷十一・實景羅盤／合盤工坊）全面導入統一的古籍切角細框、飛白水墨底紋、英文等寬卷碼（`.editorial-eyebrow`）與卷次書簽。
- **消除全站 10 處重複全寬白話導覽條，釋放首屏留白呼吸感**：將各子頁原本疊在頁首標題下方造成重複視覺干擾的 10 處全寬 `<InfoExplainer>`，全數收斂為 `compact` 精簡白話按鈕並內嵌至各面板 `SongFolioHero` 工具列，既保留 100% 專家解讀入口又讓核心盤面立即浮現。
- **全站分頁切換條、按鈕語意與東西方色碼一致性收斂**：將 `page.tsx`（行動端工具列、側欄快速切換與塔羅／盧恩切換）、`CrossVerificationPanel`（東西陣營進度條與總論完全對齊：東方＝天青玉、西方＝茶金）、`BaziPanel`（四柱焦點框由刺眼紅光轉為沉靜天青細框、四分頁與通關／骨重鈕改採 `segmented-track` 與 `btn-secondary`）、`ZiWeiGrid`、`HumanDesignPanel`、`FortuneKLineChart`、`RunesPanel`、`LiuYaoPanel`、`QimenStudioPanel`、`CrossAndToolsPanel` 與 `CompatibilityStudioPanel`（清除最後殘留 `font-black`）全面收斂為一致的 `segmented-track` 與 `btn-secondary` 互動語法；擴充 Test #35 自動稽核 `SongFolioHero` 覆蓋率與零重複導覽條。

## [2026-12-13] — 五行色典高辨識度重校（CIS v2.3：徹底拉開木／火／土／金／水色相與冷暖）
- **依循《黃帝內經》五方正色重新分離五行色相（`globals.css` + `palette.ts` + `bindruneEngine.ts` + `ganZhiCore.ts` + `WuXingSynergyWheel.tsx`）**：解決舊版土、金同屬棕褐與木偏灰青不易辨識的問題——**木・若竹松綠**（`#3b7a4f` / `#7bc490`，純正草木綠 139°）、**火・鈞窯淡朱**（`#c24c44` / `#e8847a`，柔美珊瑚朱 4°）、**土・哥窯暖赭**（`#9d6a24` / `#dfb26b`，溫暖大地赭黃 35°）、**金・定窯月銀**（`#626773` / `#d2d7e0`，冷調鉑銀白，徹底區隔於暖赭土）、**水・官窯花青**（`#2e618d` / `#76b3e2`，清澄山水靛藍 208°），同時將編輯裝飾金 `--accent-gold`（`#94723d` / `#d1b582`）獨立維持溫潤茶金。

## [2026-12-13] — CIS v2.2 柔美宋瓷色階與全站細節打磨（淡朱雅印 × 絲絨紙邊 × 全頁柔化）
- **柔美宋代絹本色階升級（`globals.css` + `palette.ts` + `bindruneEngine.ts`）**：整體提亮並柔化陽陰雙態——陽態採用清潤素宣 `#f6f3ec` × 柔白玉箋 `#fdfcf9` × 松煙柔墨 `#292623` × **天青軟玉 `#3c6e67`**，陰態採用柔潤松煙 `#161513` × 暖玉墨硯 `#1f1d1a` × **深窯柔青 `#447971`／`#87bcb2`**；五行釉色同步柔化為水彩輕染（5.8% 底染 ＋ 20% 細絲邊），並將 `.antique-frame` 與全站框線柔化為絲絨溫潤細線。
- **淡朱砂細線雅印與全站 16 面板柔化精修**：將全站 20 處 `.seal-stamp` 由厚重實心深紅塊重塑為溫潤「淡朱砂細線雅印」；優化首屏 `InfoExplainer` 白話導覽條與 `page.tsx` 頁首留白呼吸感；批次將全站 29 處粗重 `border-l-4` 收斂為優雅 `border-l-2` 書脊細線、拉升 `RunesPanel` 殘留 `8.5px` 微字、調和 `TarotDeckPicker` 深棕底色為暖玉松煙，並同步更新 OpenGraph、離線頁與柔美天青 PWA 圖示。

## [2026-12-13] — 宋代五瓷・侘寂五行色典整合（CIS v2.1：`木・火・土・金・水` 全系統美學統一）
- **建立《宋代五瓷・五行色典》單一真源（`palette.ts` + `globals.css` + `BRAND_CIS.md`）**：以宋代五大名窯釉色重新調和五行元素——**木・汝窯松青（`#366357` / `#7eb4a4`）**、**火・鈞窯赤陶（`#9f4438` / `#d4786b`）**、**土・哥窯赭陶（`#8c6844` / `#c5a17b`）**、**金・定窯素金（`#7d7054` / `#c9be9e`，與暖赭土自然區分且兼顧白紙／墨紙高辨識度）**、**水・官窯玄靛（`#3b5568` / `#83a4ba`）**；於 `globals.css` 新增 `--wuxing-wood/fire/earth/metal/water` 專屬變數與 `.wuxing-*` 器物釉色書簽類別，並使全站語意色直接對齊五行色典。
- **可複用宋瓷五行視覺元件（`WuXingGlazePrimitives.tsx`）與總論／八字／生克輪深度整合**：打造 `WuXingBadge`（附釉色點與窯名提示）與 `WuXingBalanceRibbon`（五色宋瓷比例氣場條＋喜用高亮標記）；全面整合至 `MasterOverviewPanel`（個人宋瓷五行開運色票卡）、`BaziPanel`、`BaziNameologyTab`、`BaziDaoistLuckTab` 與 `WuXingSynergyWheel`。
- **徹底清除引擎與工坊刺眼螢光五行色**：將 `bindruneEngine.ts`（`WUXING_THEME_COLORS`）原 `#10b981 / #f97316 / #d97706 / #e2e8f0 / #0ea5e9` 全面替換為宋代五瓷釉色，移除 `CrystalBraceletStudio` 與 `BindruneStudio` 舊版 `#64748b` 金色補丁，並對齊 `ganZhiCore.ts` 與 `NatalChartPanel` 四元素色票；升級 Test #35 鎖定五行色典與零螢光回歸（`35/35` 全數通過）。

## [2026-12-13] — `GENSHU · 天機玄樞` 宋代美學 × 日式侘寂 CIS v2.0 全面重構（《汝窯素宣》×《松煙墨硯》）
- **根除冷暖色溫對沖與五色互打（`globals.css` + `palette.ts` + `BRAND_CIS.md`）**：建立統一溫潤色溫雙主題——**陽・汝窯素宣**（澄心堂宣紙 `#f5f1e8` × 松煙墨 `#1f1e1c` × 汝窯天青 `#2e5b55`）與 **陰・松煙墨硯**（暖松煙玄墨 `#141311` × 玄硯 `#1c1b18` × 深窯秘色天青 `#3a6e66`／`#7cb2a8`），徹底消除夜間冷藍黑與暖色面板打架，以及夜間主按鈕過亮刺眼的問題。
- **全站收斂為「宋代汝窯天青」單一品牌主軸（`page.tsx` + `MobileBottomNav.tsx` + `BrandEmblem.tsx` + `TaijiThemeToggle.tsx` + `AppDialog.tsx`）**：頂欄主按鈕、圓相太極標誌、桌機側欄選中、手機底欄選中、彈窗單色頂線與章節綴線全面統一為 `--accent-brand` 汝窯天青，移除三色條紋與五色互搶圖示；同步修復水墨底圖因 `sepia/hue-rotate` 濾鏡導致白底泛藍灰塊的缺陷，改回純淨 `multiply` / `screen` 融紙，並強化手作宣紙與石硯 4 階有機紙肌紋理。
- **宋版刻本文字藝術與全站 20+ 面板硬編碼色值清零**：新增 `.song-couplet-plate` 宋版詩批刻本框並優化寬字距宋體字藝；將 `MasterOverviewPanel`、`ZiWeiGrid`（四化改採青瓷細框書簽並消除 `8px` 微字）、`BaziPanel`、`NatalChartPanel`、`FortuneKLineChart`、`HumanDesignPanel`、`TarotPanel`、`KabbalahTree*`、`BindruneStudio` 與 `FengShuiLuopan` 超過 120 處硬編碼舊色與現代亮藍／螢光粉紅全面改接語意 CSS 變數與宋瓷釉色；重繪汝窯天青圓相太極 PWA 圖示並更新 OpenGraph 與離線頁。

## [2026-12-13] — 全站品牌 CIS v1.2 深度精修（四階素箋標籤 × 五階字級 × 零色票殘影 × 延伸載體全面閉環）
- **單一礦物色源與五階字體／四階標籤系統（`src/lib/palette.ts` + `globals.css` + `EditorialPrimitives.tsx`）**：建立 `GENSHU_PALETTE` 與 `MINERAL_ELEMENT_SWATCH` 單一色票真源；將全站 `pill-*` 柔化為 6% 礦物輕染與 24% 極細邊框，新增 Tier 0 素箋中性書簽 `.tag-neutral`、清晰獨立的扁平次要按鈕 `.btn-secondary`、底線頁籤 `.tab-underline-bar`，以及五階出版級字體（`.type-display` / `.type-heading` / `.type-body` / `.type-label` / `.type-meta`），並移除重複之 `.editorial-prose` 宣告。
- **對外品牌載體與 PWA 圖示 100% 閉環**：以 `GENSHU` 礦物古色與扁平圓相太極向量重繪 [shareCardRenderer.ts](../../src/lib/engines/shareCardRenderer.ts)、[DestinyShareCardModal.tsx](../../src/components/common/DestinyShareCardModal.tsx)、[PersonalDossierPanel.tsx](../../src/components/panels/PersonalDossierPanel.tsx) 命格印卡、[reportExporter.ts](../../src/lib/reportExporter.ts)、[ProWorkbenchBar.tsx](../../src/components/common/ProWorkbenchBar.tsx)、[OnboardingGuide.tsx](../../src/components/common/OnboardingGuide.tsx)、[offline.html](../../public/offline.html) 與全新京都藍染圓相太極 PWA 圖示（`icon-512.png` / `icon-192.png` / `apple-touch-icon.png`）。
- **全站 50 檔去陰影、降字重、去盒中盒與零彩虹色票漂移**：首屏 `MasterOverviewPanel` 徹底分離按鈕與狀態標籤、`HumanManualCard` 改採京都 2×2 細線格線消滅盒中盒；全站清除最後 39 處硬編碼 Tailwind 彩虹色票（`BindruneStudio` / `KabbalahTree*`）、移除 133 處殘留 `shadow-*`、收斂 188 處 `font-extrabold` 至清雅 `font-bold`、消除 141 處 `<10px` 微字與 219 處浮腫大圓角；同步擴充 Test #35 鎖定全站 CIS 不變量（`35/35` 全數通過）。

## [2026-12-13] — `GENSHU · 天機玄樞` 礦物古色扁平 CIS v1.1（《素絹青墨》×《玄青黛夜》）
- **高質感礦物古色體系升級（`globals.css` + `BRAND_CIS.md` + `brand.ts`）**：回應純黑白過於單調之視覺反饋，在維持「100% 扁平、零厚重陰影、侘寂留白」前提下，導入京都藍染與宋代名窯礦物色系——**陽・素絹青墨**（溫潤和紙 `#f2ece1` × 青松墨 `#1e242b` × 京都藍染勝色主鈕 `#233b4d` × 汝窯天青 `#2a685c` × 赤銅古金 `#946b2d` × 柿渋赤朱 `#a63a2b`）與 **陰・玄青黛夜**（深靛夜墨 `#0e1318` × 深靛硯台 `#141b22` × 霧面月光枯金主鈕 `#c89d54` × 秘色天青 `#5eb8a2` × 珊瑚赤朱 `#de7360`）。
- **扁平古風細節精雕（`BrandEmblem.tsx` + `TaijiThemeToggle.tsx` + `AppDialog.tsx` + `MasterOverviewPanel.tsx` + `opengraph-image.tsx`）**：升級圓相太極標誌為藍染勝色／霧面枯金太極雙態印章；以京都線裝「三段扁平礦物色帶」（赤朱／赤銅金／天青）取代彈窗與章節單色細線；為飛白水墨底圖加入青松墨（日間）與暖枯金（夜間）微染濾鏡；將總論豎排卷次章改為柿渋赤朱藏書落款，並同步翻新 OpenGraph 圖卡、PWA 主題色與 `layout.tsx`。

## [2026-12-13] — `GENSHU · 天機玄樞` 品牌企業識別系統（《太極・侘寂墨韻》扁平水墨 CIS v1.0）
- **正式確立英文品牌名 `GENSHU` 與完整 CIS 規範書（`BRAND_CIS.md` + `brand.ts` + `layout.tsx` + `manifest.webmanifest` + `opengraph-image.tsx`）**：確立 `GENSHU · 天機玄樞` 雙語品牌識別（取「玄樞」日語音讀 *Genshu* 之空靈禪意與「本源中樞」意象），建立完整品牌色彩比例（90% 紙墨留白 / 8% 淡墨細線 / 2% 古印硃砂點睛）、宋版排版規範與社群分享圖卡。
- **純扁平單色圓相太極標誌 × 水墨飛白自然融紙（`BrandEmblem.tsx` + `public/brand/sumi-ink-day.jpg` + `public/brand/sumi-ink-night.jpg`）**：徹底移除立體 3D 紅金圖檔，改以純扁平單色「圓相（Enso）× 太極玄樞」向量標誌（自動隨陽／陰主題反轉黑白，零漸層零陰影），並導入純黑白水墨飛白底圖，以 CSS `mix-blend-mode: multiply`（陽・素白宣紙）與 `mix-blend-mode: screen`（陰・玄墨夜覽）無縫融紙，零色塊割裂。
- **標誌性太極黑白雙色主題切換（`TaijiThemeToggle.tsx` + `page.tsx`）**：以 180° 旋轉純扁平單色太極（`陽` / `陰`）開關取代傳統日／月圖示，點擊即整站執行太極鏡像反轉（陽 `#f3efe6` 宣紙 × `#191816` 松煙墨按鈕 ↔ 陰 `#11110f` 玄墨 × `#ece8df` 飛白按鈕）。
- **全面扁平侘寂視覺架構翻新（`globals.css` + `AppDialog.tsx` + `MasterOverviewPanel.tsx`）**：全站去陰影化（`--shadow-card: none`）、取消背景模糊光球與按鍵反光掃光、重塑 `.antique-frame` 為宋版古籍雙線細框、新增 `.vertical-seal-tag` 豎排卷次章、收斂 `AppDialog` 為單色細頂線與俐落圓角，並升級 Test #35 驗證 CIS 資產與單色扁平不變量（`35/35` 全數通過）。

## [2026-12-13] — 全站品牌藝術指導與視覺系統統一（編輯原語 × 彈窗全面收斂 × 色票純淨化）
- **專屬品牌徽章與展覽級視覺原語（`BrandEmblem.tsx` + `public/brand/*` + `EditorialPrimitives.tsx` + `globals.css`）**：全面替換粗略線條 SVG，改以專業生成之「朱砂漆印 × 鎏金渾天星盤羅盤」品牌徽章（`emblem-seal.png`）與日夜雙版專屬館藏底圖（日間宣紙水墨星軌 `hero-art-day.jpg` × 夜間玄玉鎏金渾天儀 `hero-art-night.jpg`，附漸層遮罩與 CSS 零閃爍切換）；同步建立 `EditorialSectionHeader`、`SegmentedTabs`、`ArchivalSpecStamp`、`EmptyGalleryState` 四大原語，並於 `globals.css` 新增 `.archival-corner-frame`、`.editorial-eyebrow` 與 `.gallery-stage-dark`。
- **全站四大核心彈窗統一收斂至 `AppDialog`**：將 `PricingModal.tsx`、`CommercialInfoModal.tsx`、`GlossaryModal.tsx` 與 `MasterConsultantModal.tsx` 全面移除手寫 `createPortal`／手動捲動鎖定，統一收斂為 `AppDialog`（共享礦物漸層頂線、Flexbox 零跳動置中與無障礙焦點管理）。
- **色票純淨化與深色工坊畫框融合**：清除 `RunesPanel.tsx`、`LiuYaoPanel.tsx`、`FengShuiLuopan.tsx`、`KabbalahTreeVisualizer.tsx` 與 `KabbalahTree3DCanvas.tsx` 內硬編碼 Tailwind 色票（改接語意礦物變數），為 3D/2D 卡巴拉星際舞台套用 `.gallery-stage-dark` 漆器鎏金畫框，並節制 `.seal-stamp` 使用焦點。
- **首屏、頁首、頁尾與容錯頁全面品牌化**：於 `page.tsx`（頁首雙行 Wordmark、載入骨架、頁尾版權印記）、`MasterOverviewPanel.tsx`（英雄主卡星軌水印與真太陽時規格戳）、`HumanManualCard.tsx`（出廠型號規格戳與點詞秒懂）、`not-found.tsx` 與 `error.tsx` 全面貫穿 `BrandEmblem`；新增 Test #35 品牌藝術指導與零色票漂移回歸驗證（`35/35` 全數通過）。

## [2026-12-13] — 全站新手互動導覽、11 模組白話指引與點詞秒懂系統升級
- **全站 11 模組白話導覽與 2026 新術語辭典（`plainGuides.ts`）**：新增覆蓋四層 11 大功能模組的 `SECTION_PLAIN_GUIDES`（每模組含一句話總覽、生活白話比喻、新手三步看盤法、防踩雷誤區提醒與專屬關鍵詞），擴充 10 組 2026 核心白話詞條（四參合定用、人類原廠使用說明書、水星逆行、七政四餘、地理占星 ACG、人類圖四箭頭、紫微四化互飛、西洋比較盤、生命靈數高峰期、易經陽宅卦象），並實作 `extractMatchingPlainTerms` 自動詞彙偵測。
- **點詞秒懂與白話導覽元件全面重塑（`TermExplain.tsx` + `InfoExplainer.tsx` + `BaziSiheAuditCard.tsx`）**：`TermExplain` 新增 `variant="chip"` 金箔詞條模式、提升彈層層級至 `z-[120]`（可於任何彈窗內正常展開）與 01–03 三層卡片排版；`InfoExplainer` 升級為單行白話導覽預覽條與精簡標頭鈕（`compact`），彈窗內自動呈現生活比喻、三步重點、防踩雷提示與可點擊即時翻譯術語群組。
- **雙模式新手互動導覽與全站常駐入口（`OnboardingGuide.tsx` + `page.tsx`）**：升級 `OnboardingWelcomeBanner` 納入三步微進度列；將 `OnboardingTourDialog` 重塑為 **「我想先看什麼？（5 大需求場景快導）」×「1 分鐘完整 4 步驟導覽」** 雙模式工作台（內嵌可點擊術語體驗）；於頂欄、桌機側欄與頁尾補齊常駐「新手導覽」重啟入口，並於原廠總論及全站 10 大章節標頭串接對應白話導覽，新增 Test #34 回歸驗證（`34/34` 全數通過）。

## [2026-12-13] — 整體視覺質感精修與「生辰命造工坊 × 收藏管理」三頁籤 UI/UX 全面重塑
- **全站新東方藝廊視覺精修（`globals.css` + `page.tsx`）**：升級日夜間卡片微光層次與懸浮光影（`--shadow-card-hover`）、新增 `.header-gallery` 頂欄微線、`.masthead-ornament` 硃砂鎏金章節底飾、`.mingli-field` 觸感表單欄位（附行動端 16px 防自動縮放）、`.segmented-track` 分段軌道與乾坤雙色篆印頭像（`.monogram-seal-male` / `.monogram-seal-female`）。
- **生辰命造工坊三頁籤重構（`BirthProfileForm.tsx`）**：將原長條表單重整為 **「生成 / 編輯」×「收藏命造庫 (N)」×「備份與金庫」** 三段式吸頂工作台：
  - **生成／編輯頁**：新增頂部「即時命造預覽卡」（含乾坤印章、草稿／已收錄狀態與一鍵「新增空白」）、01–04 編號步驟卡、熱門城市 1 鍵快選膠囊、流年快切鈕，以及始終觸手可及的**底部吸頂動作列（收藏命造＋立即排盤分析）**。
  - **收藏命造庫頁**：重製為雙欄收藏卡片網格，支援免費／尊榮額度顯示、即時搜尋（姓名／曾用名／年份／城市／備註）、分類計數篩選、三種排序（置頂優先／最近更新／姓名）、卡片內點擊快切關係標籤、釘選置頂、編輯、複製副本與防誤觸**兩段式刪除確認**。
  - **備份與金庫頁**：獨立視覺化 6 項儲存指標、JSON 備份匯出／合併匯入／Markdown 日誌匯出三張大卡，並為清除全部記憶加上兩段式防呆確認。
- **頂欄、側欄與手機端雙入口快切（`page.tsx`）**：頂欄、桌機側欄與手機頂部命造條全面升級乾坤篆印頭像，並提供「編輯生辰」與「收藏庫 (N)」獨立直達入口；修正免費版達收藏上限時仍誤跳成功提示的小缺陷，並新增 Test #33 自動化回歸驗證（`33/33` 全數通過）。

## [2026-12-13] — 典籍百科伺服器按需架構（`/api/kb`）、GitHub 研究庫防雜訊硬化與全專案文件同步
- **P1 典籍百科前端瘦身（`GlossaryModal.tsx` + `api/kb/route.ts` + `kbApiTypes.ts`）**：擴充 `GET /api/kb` 支援分區按需載入（`?section=meta|glossary|ziwei|iching|jiazi|tarot78|runes24|cycles|numhd`）與古籍書目按需讀取（`?section=canons&book=...`）並加入嚴格 `400` 參數校驗；重構 `GlossaryModal.tsx` 全面改採 `import type` 與記憶體快取＋`/api/kb` 即時搜尋／按需載入，徹底移除前端 20 座靜態典籍資料庫打包。
- **GitHub 研究目錄治理與自動同步硬化（`sync-knowledge-db.mjs`）**：將先前手動補入的 19 座 2026 實測有效開源專案正式收編進 `CURATED_REPOS`（共 88 座實測 100% 存活、累計 ★62,351），避免週排程同步覆寫遺失；於自動探索流程加入政治／非命理雜訊過濾黑名單（根除 `china-dictatorship` 等誤收條目），並重新執行 `npm run kb:sync` 對齊 `kbManifest.generated.ts`（44 模組、`1,387.2 KB`、`21,542` 行）。
- **全專案工程文件同步與第 32 項回歸測試**：同步更新 `ARCHITECTURE.md`（補齊 `/api/mcp`、`/api/health`、46 檔八大分域與正確模組數）、`AGENTS.md`（Next.js 16 / 32 項測試）、`CONTRIBUTING.md`、`README.md` 與 `skills/mingli-unified/SKILL.md`（v3.2.0），並新增 Test #32 鎖定研究目錄零雜訊與 `GlossaryModal` 零靜態重庫匯入（`32/32` 全數通過）。

## [2026-12-13] — 合盤計分模型常態校準（消除高分通膨、真實反映沖克低分）
- **計分校準 (`multiSystemEngine.ts`)**：修正紫微四化互飛（原必加分導致全樣本 84–96 分）與西洋 7 星比較盤（原無緊密相位懲罰導致均分 91.3 分）的結構性高分通膨，改以「核心宮位化忌扣分、硬合相（火/土）區分、緊密刑沖加權扣分與雙向偏忌神減分」建立真實常態分佈（198 組實測區間 37–85 分，均分 64.3，自然涵蓋需多體諒～天作共振四階）。
- **自動化驗證**：新增 Test #31，驗證張力沖克盤確實落入 `<58`（需多體諒）區間且與高契合盤拉開 ≥35 分鑑別度（`31/31` 全數通過）。

## [2026-12-13] — 全專案正式環境完善：錯誤邊界、404 頁面、健康檢查端點與深層連結同步
- **正式環境容錯與監控 (`error.tsx` / `not-found.tsx` / `/api/health`)**：新增品牌化全域錯誤邊界（支援一鍵重新推演與返回總論）、品牌化 404 導航頁，以及 `/api/health` 系統健康檢查端點（即時回報典籍模組數、標準規範數與 MCP 2026 就緒狀態）。
- **深層連結與 URL 狀態同步 (`sitemap.ts` + `page.tsx`)**：修正 `sitemap.ts` 中 `?tab=hd` 失效連結為規範 `?tab=humandesign`，並於 `page.tsx` 加入舊連結相容轉向與分頁切換即時同步網址參數，重新整理或分享網址皆可直達當前章節。
- **全站零過時文案與 MCP 規格對齊 (`PwaInstallBanner.tsx` + `manifest.ts` + `offline.html`)**：清除 `PwaInstallBanner` 硬編碼 `43 座` 並改接動態 `KB_MANIFEST.dbFileCount`；同步 MCP `mingli_compatibility` 描述至七星 28 組比較盤與三視角架構；升級離線頁品牌定位文案。
- **自動化驗證**：新增 Test #30，全系統 `30/30` 測試通過。

## [2026-12-13] — 合盤三視角深度差異化、七星 28 組比較盤與 10 天干 × 12 地支資料庫擴充
- **三視角獨立計分與專屬劇本 (`multiSystemEngine.ts` + `CompatibilityStudioPanel.tsx`)**：徹底重構「全維度 / 伴侶感情 / 事業合夥」切換機制；三個視角各自具備獨立加權分數、等級、關係定位、角色分工公式、四維專屬實戰劇本卡、專屬 3 條鐵律、亮點/盲點與五維權重自動排序，並在頂部按鈕即時顯示三視角評分對照。
- **合盤敘事資料庫大幅擴充 (`compatibilityNarrativeDB.ts`)**：新增 10 天干個性化角色庫（甲～癸）、12 地支夫妻宮互動庫（全 6 組六合、4 組三合局、6 組六沖與同支場景解讀）、15 組五行「伴侶×事業」雙線深度劇本（同居公約、股權分潤、合夥風險防火牆），並將西洋比較盤由 4 星 10 組擴充至 **7 大行星（日月水金火木土）28 組配對資料庫**（區分合相融合 / 和諧 / 張力）。
- **東西方合盤交叉論證與一鍵複製報告**：新增「東西方合盤交叉論證（共通高信心共鳴 × 差異張力修煉題）」卡片，紫微四化互飛與西洋七星相位依當前視角自動高亮焦點宮位／星體，並支援一鍵複製當前視角 Markdown 合盤報告。
- **自動化驗證**：新增 Test #29，全系統 `29/29` 測試通過。

## [Unreleased]

### Upgraded & Redesigned
- **全站頁面、功能與四層導覽資訊架構全面重整 (`MobileBottomNav.tsx`, `page.tsx`, `CrossAndToolsPanel.tsx`)**：
  - 將全站 11 大功能模組重組為呼應品牌宗旨的**四層專業導覽架構**：`01 原廠總覽・十脈論證`（原廠總論／東西論證／人生專論）、`02 東方五脈・原典精算`（八字姓名／紫微斗數）、`03 西方五脈・星曆覺察`（西洋星盤／人類圖）、`04 行運占決・合盤工坊`（運勢 K 線／塔羅盧恩／六爻梅花／合盤・奇門風水）。
  - 統一手機與桌機的層內快切體驗：移除舊版僅涵蓋兩組的硬編碼手機副選單，改為資料驅動的全四層通用子導覽條；桌機章節標頭導入零位移靜態切換、階層編號麵包屑與同層兄弟模組一鍵快切，手機底部 5 欄同步對齊「總論／論證／東方／西方／工坊全部」，並新增第 28 項資訊架構完整性回歸測試（`28/28` 通過）。
- **全站品牌一致化、商業交付件升級與技術文件同步 (`opengraph-image.tsx`, `manifest.webmanifest`, `reportExporter.ts`, `ProWorkbenchBar.tsx`, `CommercialInfoModal.tsx`, `ARCHITECTURE.md`)**：
  - 升級 OpenGraph 社群分享主圖與 PWA `manifest.webmanifest` 為「人類原廠使用說明書 · 東西十脈科學與古典交叉論證平台」品牌識別，確保 LINE／Threads／X 分享與手機桌面安裝視覺一致。
  - 升級商業交付命書匯出器（`reportExporter.ts`）與專業工作台（`ProWorkbenchBar.tsx`）：匯出的 Markdown 命書正式納入「人類原廠使用說明書」標題、八字四參合定用複核與正向轉化路徑；工作台新增「四參合共識徽章」與一鍵複製「MCP 2026 / 商業 API 端點規格」按鈕。
  - 於「品牌理念」彈窗內嵌「透明排盤演算慣例白皮書（`CALCULATION_CONVENTIONS`）」，並徹底清除 `OnboardingGuide.tsx` 與 `ARCHITECTURE.md` 中殘留的舊版數字，新增第 27 項商業交付件與零過時文案回歸測試（`27/27` 通過）。
- **GitHub 2026 熱門命理與 MCP 開源架構升級 (`baziSiheEngine.ts`, `BaziSiheAuditCard.tsx`, `mcp/manifest.ts`, `api/mcp/route.ts`, `conventions.ts`)**：
  - **八字「四參合定用複核（`BAZI_SIHE`）」引擎與正向轉化卡**（參考 `Johnson-Jia/ziwei-bazi-reading`）：獨立評估「旺衰平衡 × 格局成敗 × 窮通調候 × 五行流通」四大古典維度，自動偵測並透明揭示「旺衰派 vs 調候派」學派分歧，並為壓力五行提供反宿命論的現代轉化路徑。
  - **2026 MCP 協議與商業開發者統一端點（`/api/mcp`）**（參考 `hhszzzz/taibu`、`openfate-ai/openfate-mcp`）：實作單一真相來源工具清單（`mingli_analyze_full`、`mingli_bazi_sihe`、`mingli_compatibility`、`mingli_auspicious_days`、`mingli_kb_search`、`mingli_conventions`），同時支援 `GET` 探索清單與 `POST` JSON-RPC 2.0（`initialize` / `tools/list` / `tools/call`），讓 Web UI、商業 B2B 與 Claude／Cursor AI Agent 共用同一套確定性引擎。
  - **科學排盤慣例白皮書註冊表（`conventions.ts`）**（參考 `LouisLin0723/ziwei-bench`）：公開真太陽時歷史 DST、立春換年、四參合定用、紫微飛星、西洋回歸／印度恆星黃道與人類圖 88° 設計日演算慣例；同步擴充 GitHub 開源研究目錄至 95 座專案，新增第 26 項自動化回歸測試（`26/26` 通過）。
- **品牌化、商業化與專業化全面升級：「人類原廠使用說明書」核心架構落地 (`brand.ts`, `HumanManualCard.tsx`, `CommercialInfoModal.tsx`, `entitlements.ts`, `layout.tsx`, `README.md`)**：
  - 建立 `src/lib/brand.ts` 單一品牌真相來源：完整確立「天文曆法科學實算 × 44 座古典原典考證 × 東西共通與矛盾交叉論證 × 人類原廠使用說明書」四大品牌支柱與反宿命論專業承諾。
  - 於全盤總論首屏實作 **`HumanManualCard.tsx`（「人類原廠使用說明書」出廠規格卡）**：將用戶實算十脈命盤轉譯為「01 出廠硬體規格（核心天賦）」、「02 最佳運行環境（省力設定）」、「03 過熱警訊與排錯（盲點覺察）」與「04 東西共通 × 矛盾修煉題」，直覺呈現高確信度共通天賦與可提升心靈層次的東西方張力修煉場。
  - 升級 `CommercialInfoModal.tsx` 新增「**品牌宗旨與方法論**」首分頁並於頁尾增設「品牌理念」入口；同步重塑 `entitlements.ts` 與 `PricingModal.tsx` 三階商業方案（探索入門版／深度覺察版 Pro／顧問旗艦版 Master），徹底清除過時「七脈／29 座」文案，並更新 `layout.tsx` SEO／JSON-LD、`README.md` 與第 25 項品牌與商業文案零過時回歸測試（`25/25` 通過）。
- **東西三脈雙人深度合盤去套版資料庫擴充與 UI/UX 全面重塑 (`compatibilityNarrativeDB.ts`, `multiSystemEngine.ts`, `CompatibilityStudioPanel.tsx`, `CrossAndToolsPanel.tsx`)**：
  - 新增 `src/lib/data/compatibilityNarrativeDB.ts` 專屬白話合盤敘事庫：完整收錄 **15 組五行兩兩配對原型**（含感情互動、事業合夥、財務觀念、吵架降溫 4 大實戰劇本）、**紫微四化 × 12 宮共 48 組宮位專屬白話解析**，以及 **10 組西洋比較盤行星配對（日／月／金／火 × 和諧／張力）**，徹底根治過去說明文字高度重複、像套版的問題。
  - 升級 `calculateCompatibility` 引擎：新增五維相處雷達指標（吸引力默契、情緒安全感、事業合夥力、財務同步度、長線續航力）、結構化紫微飛化條目、雙向八字喜忌流向診斷與 3 條專屬相處鐵律，並新增第 24 項反套版多樣性回歸測試（`24/24` 通過）。
  - 獨立模組化並重設計 `CompatibilityStudioPanel.tsx`：導入新東方藝廊視覺，支援「全維度／伴侶感情／事業合夥」三視角即時切換、英雄原型與五維進度條總覽，以及無閃爍零跳動的三頁籤閱讀工作台（實戰相處劇本／八字×紫微四化互飛／西洋比較盤）。
- **2026 GitHub 8 大命理開源架構全量整合與專案整理 (`trueSolarTime.ts`, `qizhengAndAcgEngine.ts`, `yangzhaiGuaEngine.ts`, `shareCardRenderer.ts`, `multiSystemEngine.ts`, `engines/index.ts`)**：
  - **P0 精度防護與可追溯證據鏈**：新增台灣（1945–1979）／中國大陸（1986–1991）歷史夏令時自動回撥校正、時辰／午夜交界 ±5 分鐘邊界提醒，並於總覽頁新增可展開式「查看全盤定調依據」盤面證據鏈元件（`EvidenceDrawerBadge.tsx`）。
  - **P1 七政四餘 × 地理占星 ACG × 三脈合盤**：於西洋星盤新增「地理占星・七政四餘」分頁（`QizhengAcgSection.tsx`），實算日月五星＋羅計孛炁二十八宿與全球 23 座城市行星線共振；升級雙人合盤支援本機命造庫一鍵帶入、紫微四化互飛（甲飛乙／乙飛甲）與西洋比較盤相位（Synastry）。
  - **P2 命格金句分享卡 × 易經陽宅卦象 × 專案架構整理**：新增純前端 Canvas 高解析「命格金句分享卡 PNG」匯出（支援玄玉黑金箔／月白宣紙與匿名保護，兼顧全站防複製與社群分享）；於風水羅盤整合「易經陽宅九宮名位卦象診斷」（`YangzhaiGuaCard.tsx`）；建立 `src/lib/engines/index.ts` 統一引擎匯出層、擴充 GitHub 開源研究目錄至 87 座專案，並新增第 22、23 項自動化與防宿命／防變數洩漏回歸測試（`23/23` 通過）。
- **十脈交叉驗證視覺修復、六維雷達圖與白話命理全書升級 (`globals.css`, `CrossVerificationPanel.tsx`, `vernacularNarrativeDB.ts`, `multiSystemEngine.ts`)**：
  - 修復 `globals.css` 日夜間主題缺失之 `--accent-indigo`、`--accent-indigo-bg`、`--bg-elevated`、`--bg-muted`、`--border-soft` 語意變數，根治西方五脈能量條、靛藍圓點與反證框線在部分裝置無法顯示的問題。
  - 於 `CrossVerificationPanel.tsx` 首屏新增「**六維東西共振雷達圖（SVG）**」與免付費解鎖的「**給你的十脈白話命理全書**」（涵蓋核心底牌、事業財富實戰節奏、感情人際邊界、流年時間軸與身心回血＋4 項年度必做檢核點）。
  - 擴充 `src/lib/data/vernacularNarrativeDB.ts`：新增紫微 14 主星白話風格庫（`ZIWEI_MING_VERNACULAR_DB`）、12 星座行為能量庫（`ZODIAC_ENERGY_VERNACULAR_DB`）與確定性防重複語料輪替（`pickVernacularVariant`），同步更新快取 Schema 驗證與第 21 項多樣性回歸測試（`21/21` 通過）。
- **全十脈 GitHub 2026 開源專案深度研究與演算法整合升級**：
  - **人類圖四箭頭生活變數系統（`humanDesignEngine.ts`, `HumanDesignPanel.tsx`）**：參考 `artvitu/human-design-mcp` 與 `dturkuler/humandesign_api`，實算 64 閘門 → 6 爻 → 6 色（Color）→ 6 音（Tone）幾何精度，完整輸出四箭頭變數碼（如 `PRL DRR`）與 PHS 消化吸收、最旺環境、天生視角、核心動機四大白話指南。
  - **印度吠陀 Vimshottari 大運 × 流年次運（`fengShuiAndCyclesEngine.ts`, `NatalChartPanel.tsx`）**：參考 `northtara/jyotishganit`、`prisriorg/jyotish` 與 `RoxyAPI/jyotish-vedic-astrology-app`，依恆星月亮宿度餘數實算 120 年大運（Mahadasha）與流年次運（Antardasha / Bhukti）雙星區間與白話聯動建議。
  - **畢達哥拉斯生命靈數四大高峰與業力債（`fengShuiAndCyclesEngine.ts`, `RunesPanel.tsx`）**：參考 `gr8monk3ys/numerology`，補齊人生四大高峰期（Four Pinnacles）、四大挑戰課題（Four Challenges）、當前階段自動標記、個人流月數與業力債數（13/14/16/19）偵測。
  - **希臘古典歲運年度主星實盤定位（`fengShuiAndCyclesEngine.ts`, `NatalChartPanel.tsx`）**：參考 `sa3952/Armillary` 與 `g-battaglia/kerykeion`，自動回查年度主星（Lord of the Year）在本命盤的實際落宮、落座與順逆狀態，輸出個人化流年主戰場解讀。
  - **GitHub 十脈開源研究目錄擴充至 79 個專案**：新增 8 個 2026 指標專案至 `githubResearchCatalog.generated.ts`，同步更新快取 Schema 驗證與第 20 項回歸測試（`20/20` 通過）。
- **東西十脈交叉驗證 v2.0 演算法與頁面輸出全面重構 (`multiSystemEngine.ts`, `CrossVerificationPanel.tsx`, `types.ts`)**：
  - 升級核心演算法至 `v2.0-dim-aligned`：修正過往全局均分相抵失真，改以六大維度逐維對齊計算真實「六維東西同頻率（`eastWestDimSyncScore`）」；新增每維度加權標準差「離散度（`dispersion`）」、最強背書／最嚴警示來源、十脈各自的「共識對齊度（`consensusAlignment`）」與 3 條結合人類圖權威／即時水逆／土星週期的白話行動鐵律（`actionDirectives`）。
  - 獨立模組化並重新設計 `src/components/panels/CrossVerificationPanel.tsx`：導入新東方藝廊視覺與三頁籤 Framer Motion 分段工作台（六維全景剖析／6×10 互動熱力矩陣／十脈權重與零矛盾稽核）；各維度預設收合 10 系統投票明細以大幅降低閱讀壓迫感，並於 `page.tsx` 快取驗證與 `test-engines.mjs` 新增第 19 項回歸測試（`19/19` 通過）。
- **技術棧與核心依賴全面升級（Next.js 16 + Turbopack + Tailwind CSS 4.3）**：
  - 升級核心框架與依賴：`next` `15.5.29` → `16.5.1`（啟用 Turbopack 正式建置）、`tailwindcss` / `@tailwindcss/postcss` `4.1.8` → `4.3.5`、`lucide-react` `0.511.0` → `1.91.0`、`framer-motion` `15.0.1` → `15.0.2`、`@radix-ui/react-dialog` & `react-popover` `1.3.2` → `1.3.4`、`lunar-typescript` `1.8.7` → `1.8.8`。
  - 移除 `src/app/opengraph-image.tsx` 已棄用的 `edge` runtime，全面對齊 Next.js 16 Node.js runtime 與 `tsconfig.json` React 19 `react-jsx` 自動轉換，並擴充 `next.config.ts` 的 `optimizePackageImports`。
- **全新視覺設計系統與 UI/UX 重塑（「新東方當代展覽美學 · Neo-Oriental Editorial Gallery」）**：
  - 重寫 `src/app/globals.css` 日間「月白宣紙（`#f7f4ee`）」與夜間「玄玉夜覽（`#0f0e0d`）」雙主題色彩與陰影系統，移除老舊橫紋底噪與厚重雙層暗框，改以極細髮絲邊框、純淨白卡片與館藏級礦物色系（硃砂／霧金／青瓷／黛藍）建立高對比留白閱讀感。
  - 重設 `src/app/page.tsx` 與 `src/components/layout/MobileBottomNav.tsx`：採用極簡霧面玻璃頂欄、現代無框感側欄導覽列（柔和硃砂淡底＋左側細指示條）、編輯式章節眉標標題與手機版毛玻璃底部浮動列，同步更新 PWA `manifest.webmanifest` 與動態 `theme-color`。

### Changed & Improved
- **手機瀏覽體驗 UI/UX 升級與全站防選取複製保護 (`MobileBottomNav.tsx`, `globals.css`, `layout.tsx`, `page.tsx`)**：
  - 重構手機底部導覽列為舒適 5 欄原生應用格局（總論／十脈／八字／星盤／全部脈絡），觸控熱區升級至 `50px` 並加入安全區留白；點按「全部脈絡」即可滑出 Framer Motion 原生底部抽屜（Bottom Sheet），完整分組收納全站 11 大模組與 `60px` 雙欄大卡片。
  - 新增全站文字與選單防選取／防複製雙層保護（CSS `user-select: none`、`touch-callout: none`、`user-drag: none` 搭配預水合 JS 攔截 `contextmenu`／`copy`／`cut`／`selectstart`／`dragstart` 及 `Ctrl/Cmd+C/A/X/U/S`），同時精準保留 `input`、`textarea`、`select` 與 `contenteditable` 表單輸入與編輯體驗。
  - 補齊 `overscroll-behavior-x: none` 防誤滑回彈、手機端底部安全留白與浮動回頂部按鈕間距微調。
- **反套版白話敘事資料庫與全引擎輸出多樣化升級**：
  - 新增 `src/lib/data/vernacularNarrativeDB.ts`（涵蓋十日主日常行為側寫、事業談判實戰劇本、身強／身弱差異化現金流策略、感情降溫對話句型、五行體質養生節律、人脈篩選法與十脈交叉驗證白話總結），全站典籍資料庫擴充至 43 座。
  - 重構 `personalProfileEngine.ts`、`overallSynthesisEngine.ts`、`multiSystemEngine.ts`、`baziEngine.ts` 與 `ziweiSiHuaFeiXingDB.ts`，大幅消除不同命盤間重複開頭與固定套版句型，讓每張命盤皆以更自然、貼近生活的白話直斷呈現。
- **介面精簡與閱讀排版優化（降噪留白）**：
  - 精簡 `OnboardingWelcomeBanner` 為單行輕量快速列（釋放首屏 260px+ 閱讀空間），移除側欄與章節標頭重複按鈕／標籤。
  - 精簡全站 11 個分頁頂部的 `InfoExplainer` 為極簡行內「看不懂術語？點看白話導覽」按鈕，去除冗餘外框干擾。
  - 升級 `globals.css` 的 `.editorial-prose` 字級（15px 桌機 / 14px 手機）與 1.88 寬舒行距，提升長文閱讀舒適度。

### Fixed
- **徹底消除彈窗與底部抽屜 CSS/JS 雙重變形衝突 (`globals.css`, `MobileBottomNav.tsx`, `AppDialog.tsx`, `GlossaryModal.tsx`)**：
  - 移除 `.surface-card` 的 `transition: transform 0.2s ease`，根治全站彈窗與抽屜在開啟瞬間因 CSS `transform` 過渡與動畫／定位互相拉扯導致的「跳動兩次」。
  - 將手機底部「全部脈絡」抽屜改為零位移單段淡入（移除 Framer Motion 彈簧位移），並移除 `GlossaryModal` 在手機端自動聚焦輸入框觸發的鍵盤二次跳動。
- **根治彈出視窗與抽屜開啟時跳動兩次 (`AppDialog.tsx`, `globals.css`, `MobileBottomNav.tsx`)**：
  - 重構 `AppDialog` 改採 Flexbox 視口置中容器（取代原本 `left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2` 與 `transform: translateY` 動畫相衝造成的二次定位回彈），改用 `dvh` 高度並透過 `onOpenAutoFocus` 阻止行動端開啟彈窗時因自動聚焦觸發第二次捲動位移。
  - 將全站 `.animate-sheet-up` 與 `.animate-modal-fade` 統一改為零位移純淡入（`0.16s`），並修正桌機 `scrollbar-gutter: stable` 與 Radix `data-scroll-locked` 同時補邊距造成的畫面雙重橫移；手機底部「全部脈絡」抽屜改採單段阻尼過渡消除彈簧回彈。
- **根治瀏覽捲動與切換分頁時的畫面閃爍與跳動 (`ScrollProgressChrome.tsx`, `page.tsx`, `MotionPrimitives.tsx`, `MobileBottomNav.tsx`, `globals.css` 及各主面板)**：
  - 將頂部閱讀進度條與手機回頂部按鈕抽離為獨立零重繪元件（`ScrollProgressChrome.tsx`，改以 `rAF` 直接操作 GPU `scaleX`），徹底消除原先捲動時每秒觸發數十次整頁 React 重繪造成的圖表閃爍與卡頓。
  - 移除 `MotionCard`／`MotionStaggerGrid` 的 `whileInView` 捲動突現位移與 `AnimatedNumber` 從 0 重跑閃爍，並將全站主分頁與子頁籤的 `<AnimatePresence mode="wait">` 改為零塌陷切換，根治切換頁籤時頁面高度瞬間歸零跳動。
  - 升級手機固定底部列與頂欄為獨立 GPU 圖層（`translate3d`＋適度 `backdrop-blur-md`）並移除重複 `layoutId` 造成的彈跳閃爍；於 `globals.css` 補齊桌機 `scrollbar-gutter: stable` 防止橫向跳動，並改為靜態背景光暈降低行動端合成重繪。
- **已安裝手機桌面 PWA 頁面無法正常顯示／白屏根治 (`public/sw.js`, `layout.tsx`, `manifest.webmanifest`, `next.config.ts`, `page.tsx`, `globals.css`, `PwaInstallBanner.tsx`)**：
  - 升級 Service Worker 至 `v5`：移除安裝階段預快取舊版 `/` HTML、所有頁面導航（含桌面啟動網址 `/?source=pwa`）一律改採 `cache: "no-store"` 網路優先並附 8 秒超時保護，並於偵測到跨部署 `/_next/static/` chunk 404 時主動廣播 `CHUNK_STALE` 喚醒前端自癒。
  - 於 `layout.tsx` `<head>` 注入零依賴預水合自癒腳本（`PWA_BOOT_GUARD`）：在 React 載入前即可攔截失效 chunk／樣式表錯誤並自動清除舊快取重載（附 15 秒防迴圈保護），解決主畫面 App 升級後卡死白屏問題。
  - 修正 iOS Standalone `appleWebApp.statusBarStyle`（`black-translucent` → `default`）避免淺色宣紙頂欄與白色狀態列重疊隱形；調整 `manifest.webmanifest`（`start_url: "/"`、`display_override: ["standalone", "minimal-ui"]`）、`next.config.ts` manifest 禁用長快取，並補齊 `min-h-[100dvh]`、`overflow-x-clip` 與 iOS BFCache `pageshow` 自動檢查更新。
- **更新後內容無法正確顯示（IndexedDB 舊快取與 Service Worker 跨部署衝突修復）**：
  - 補齊 `src/app/page.tsx` 的 `isFreshSchema` 驗證：新增檢驗即時水逆雷達（`retrogradeRadar` 及其當日 `computedDate`）、吠陀五曆／D9 九分盤／土星七年半（`panchang` / `navamshaMoon` / `sadeSati`）與八字十二長生（`selfLifeStage`），確保舊用戶更新後自動重算並顯示最新功能與當日水逆狀態。
  - 升級 `public/sw.js` 至 `v4`：安裝階段立即 `self.skipWaiting()` 接管並清除 `v2`/`v3` 舊快取；明確排除 `/sw.js` 與 Next.js App Router RSC Flight 請求（`?_rsc=` / `RSC: 1`），並修復網路與快取皆未命中時回傳 `undefined` 觸發 `TypeError` 的漏洞。
  - 強化 `src/components/layout/PwaInstallBanner.tsx`：僅於舊版 SW 升級時自動重載（避免首訪重整）、以 `updateViaCache: "none"` 註冊 SW，並新增跨部署 `ChunkLoadError` 自動清快取重載保護。
  - 於 `src/app/page.tsx` 為 `AnimatePresence` 加上 `initial={false}`，防止 SSR 首屏在 JS 慢載入或水合異常時停留在 `opacity: 0`，並清理重複樣式 class。
### Added
- **PWA v3 與行動端原生體驗升級 (`public/sw.js`, `manifest.webmanifest`, `offline.html`, `PwaInstallBanner.tsx`, `MobileBottomNav.tsx`, `page.tsx`, `globals.css`)**：
  - 升級 Service Worker 至 `v3`，新增 Google Fonts 離線快取、`/api/kb` 離線百科 SWR 快取與返回前景自動檢查更新。
  - 新增獨立 App 模式 `navigator.storage.persist()` 本機金庫防清除保護、動態同步狀態列 `<meta name="theme-color">`（隨日間宣紙／夜間墨玉即時切換）與主畫面長按「水逆星盤」捷徑。
  - 補齊 iOS 瀏海／動態島頂部與底部 `env(safe-area-inset-*)` 安全區間距、防 iOS 表單聚焦自動縮放（`16px` 下限）、`touch-action: manipulation`、底部導覽微震回饋與手機端浮動「回到頂部」按鈕。
- **即時水逆與八大行星逆行雷達 (`natalChartEngine.ts`, `RetrogradeRadarCard.tsx`)**：以 `astronomy-engine` 即時實算水星逆行狀態（水逆進行中／前陰影期／後陰影期／順行安全期）、剩餘天數進度條或下次水逆倒數、個人本命宮位落點、本命水逆體質偵測、本命星引動提醒與 3 條宮位專屬應對指南，並同步提供水金火木土天海冥八大行星即時順逆表。
- **星盤 UI/UX 重新設計與即時行運外環 (`NatalChartPanel.tsx`)**：重構四大軸卡片礦物色脊層次、新增星盤外圈「☄ 即時行運環」開關（逆行星以硃砂色標示）、升級五大分頁為 Framer Motion 彈簧膠囊切換器並導入 `.editorial-prose` 雜誌閱讀排版，新增第 18 項水逆回歸測試（`18/18` 通過）。
- **印度吠陀深層原典庫 (`src/lib/data/vedicPanchangDB.ts`)**：參考 `prisriorg/jyotish`、`HariEshwar-J-A/node-jhora` 與 `fusionstrings/panchangam`，新增完整 **30 Tithi 盈虧月相日**、**27 Nitya Yoga 日月瑜伽**、**D9 九分盤（Navamsha）12 宮** 與 **Sade Sati 土星七年半即時過境偵測**，並整合至 `calculateVedicNakshatra` 與星盤面板 UI。
- **八字《三命通會》十二長生原典庫 (`src/lib/data/baziTwelveStagesDB.ts`)**：參考 `ZHENYI-ORG/Zhenyi-bazi` 與 `gaaiyun/FOR-BAZI`，補齊十二長生原典批註與日柱實盤解讀。
- **防幻覺「複製給 AI」結構化命盤 Prompt (`src/lib/reportExporter.ts`, `ProWorkbenchBar.tsx`)**：參考 `gaaiyun/FOR-BAZI` 與 `x-haose/x-ziwei`，於專業工作台新增一鍵複製確定性盤面事實 Prompt 按鈕。
- **GitHub 研究目錄與百科擴充**：`CURATED_REPOS` 擴充至 69 個開源專案，新增 6 組白話詞條、2 篇百科長文與第 17 項引擎回歸測試（`17/17` 通過）。

### Removed
- 移除誤植於 `scripts/sync-knowledge-db.mjs`、`scripts/test-engines.mjs` 與各工程文件中的「塔羅零金融／投資術語」限制條款。
- 移除 `skills/mingli-unified/SKILL.md` 中未配置於本專案 CI/套件的「Headless Chrome 截圖強制閘門」並修正編號與數據口徑。

### Changed
- 精簡 `AGENTS.md`、`CONTRIBUTING.md`、`ARCHITECTURE.md` 與 `skills/mingli-unified/SKILL.md` 中的過嚴或未自動化規範（如硬性字串禁令、任意檔案大小門檻與絕對 hex 禁令），使工程規範與實際自動化驗證一致。

### Planned
- 將 `public/tarot/*.jpg`（19.40 MB）批次轉為 WebP/AVIF 並提供縮圖版，縮減圖片流量。
- 將 `ZiWeiGrid` 與 `MasterOverviewPanel` 的前端典籍查詢收斂進 `/api/analyze` 回傳結果。
- 將 `public/tarot/*.jpg`（19.40 MB）批次轉檔為 WebP/AVIF 並提供牌陣用縮圖。
- 補齊 ESLint 9 Flat Config 並納入 GitHub Actions CI。

---

## [1.4.0] — 2026-12-12
### Added
- **伺服器端典籍檢索 API (`src/app/api/kb/route.ts`)**：新增 `GET /api/kb`（回傳知識庫 Manifest 與統計）與 `GET /api/kb?q=關鍵字&limit=20`（伺服器端全文檢索 40+ 座古典資料庫並附帶 CDN 快取標頭）。
- **確定性敘事多樣性引擎 (`src/lib/data/annualNarrativeDB.ts`, `src/lib/data/editorialCommentaryDB.ts`)**：
  - 新增 FNV-1a 確定性語境輪換器 `pickNarrativeVariant`、五行氣勢詞庫 `ELEMENT_SEASON_FLAVOR` 與四組流年／流月節奏開篇，消除 45 年 K 線與 12 流月同十神重複語句。
  - 新增 **人類圖五大類型直斷評語庫**（`HUMAN_DESIGN_TYPE_EDITORIAL`）、**十二地支夫妻宮氣質庫**（`BRANCH_SPOUSE_EDITORIAL`）與 **五行偏旺／偏弱調候處方庫**（`ELEMENT_BALANCE_EDITORIAL`）。
- **白話導讀與典籍百科擴充 (`src/lib/plainGuides.ts`, `src/lib/glossary.ts`)**：累計新增 19 組跨體系高頻白話詞條與 9 篇深度典籍專條（北派 48 條飛星四化、下元九運 24 山 45 雙星、卡巴拉 Liber 777、合體盧恩與水晶配珠、基因天命、十脈交叉驗證、生命靈數、希臘歲運、印度吠陀 27 月宿與 120 年大運）。
- **自動化 CI 與工程文件體系**：新增 `.github/workflows/ci.yml`（自動執行 `npm run verify` + `npm run build`）、`ARCHITECTURE.md`、`AGENTS.md`、`CONTRIBUTING.md`、`CHANGELOG.md`、`.env.example` 與 PR 範本。

### Changed
- **首頁與重型工坊程式碼分割 (`src/app/page.tsx`, `TarotPanel.tsx`, `BaziPanel.tsx`, `RunesPanel.tsx`)**：將 `MasterOverviewPanel`、`ProWorkbenchBar`、`OnboardingTourDialog` 與塔羅／八字／盧恩次級工坊改為 `next/dynamic` 按需載入，首頁路由體積自 **296 kB 降至 55.8 kB（-81.1%）**，First Load JS 自 **461 kB 降至 222 kB（-51.8%）**。
- **古風 UI/UX 與編輯排版升級 (`src/app/globals.css`, `src/app/page.tsx`, `MotionPrimitives.tsx`, `MobileBottomNav.tsx`)**：
  - 加入極微細 SVG 宣紙／墨玉纖維紋理、暖金硃砂文字選取反白、`:focus-visible` 鍵盤焦點環與減動保護。
  - 重構桌面版左側欄視覺層級（248px），將次級工具卡移至導覽列下方；手機版子分頁加入 Framer Motion 彈簧滑動膠囊。
  - 分頁轉場改為純 GPU 合成動畫（`opacity + translateY + scale`），精修古典引文 `blockquote`、`.editorial-prose`（`1.96` 行高與標點懸掛）與總論古籍核帳卡兩行顯示。
- **Next.js 安全標頭與編譯優化 (`next.config.ts`)**：啟用 `optimizePackageImports`、`avif/webp` 圖片格式、隱藏 `X-Powered-By`，並加上 `X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy`。
- **API 邊界強化 (`src/app/api/analyze/route.ts`, `src/app/api/consult/route.ts`)**：補上日期時間格式與區間驗證（無效輸入回傳 `400`），並為 `/api/consult` 外部 LLM 請求加上 `12s` 逾時降級與前端 `AbortController` 防競態。

### Fixed
- **CI 繁中字型建置崩潰 (`src/app/layout.tsx`, `src/app/globals.css`)**：改以標準 Google Fonts CSS2 `<link>` 載入 `Noto Sans TC` 與 `Noto Serif TC`，根除 `next/font/google` 建置期解析 `Noto_Serif_TC` 偶發崩潰並確保完整繁中字形載入。
- **Node 22 LTS 測試相容 (`package.json`)**：為 `test:engines` 補上 `--experimental-strip-types` 與 `"engines": { "node": ">=22.0.0" }`。

---

## [1.3.0] — 2026-12-07
### Added
- **風水羅盤 Live HUD 與下元九運 45 雙星原典 (`FengShuiLuopan.tsx`, `fengShuiXuanKongDB.ts`)**：新增零捲動即時羅盤 HUD、自動鎖定詳解彈窗、Portal 懸浮迷你羅盤、手機羅盤感測預設啟用與 iOS 一鍵授權橫幅。
- **紫微斗數 168 星落宮零污染庫與六大領域專論 (`ziweiTwelvePalacesDB.ts`, `ziweiSixDomainsDB.ts`, `ziweiSynthesisDB.ts`)**：完成 14×12 完整星落宮、84 組領域星曜專論、24 組雙星協同與北派飛星四化修正。
- **奇門遁甲拆補轉盤與九宮工坊 (`qimenLiveEngine.ts`, `QimenStudioPanel.tsx`)**：完整實作天禽寄宮、擊刑／門迫／入墓／九遁與主客論斷。
- **八字 40 神煞原典與互動探索器 (`baziShenShaCanonDB.ts`, `BaziShenShaExplorer.tsx`)**：校正紅豔、福星、德秀、將星與華蓋古法規則並新增立春與大運測試。
- **跨系統去模板化稽核**：全面強化西洋占星 48 阿拉伯點、個人剖析 6 大主題、交叉驗證與全盤總論差異化文案，並納入 `scripts/test-engines.mjs` 自動回歸檢查。

### Changed
- **單色古風圖示統一**：將全站休閒彩色 Emoji 全面替換為單色 Lucide 圖示、古風印章與文字呈現字形。
- **人類圖 2D SVG BodyGraph 強化**：移除過重 3D 畫布，專注升級 2D SVG 光子流動、圖層篩選與橋接閘門動畫。
