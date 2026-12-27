# Changelog

> Active recent releases (`v12.230`–latest). Older historical releases are preserved in [`docs/archive/CHANGELOG_ARCHIVE.md`](./docs/archive/CHANGELOG_ARCHIVE.md).

## [12.401.0] - 2026-12-28
### Changed
- **`/2027` 文案多樣性與順暢度・詞庫擴充去重**：新增文案詞庫 `Year2027Copy.ts`——逐月節奏句推進／慢行／日常各五種說法、月份主題三種接法，依月份確定性輪換（不用隨機、重查一致），十二個月不再同一句複製貼上；分享文案三語氣各兩種說法依生肖輪換、邀請文案兩種輪換，朋友圈不撞句；各章白話區塊標題分化（不再每章都叫「白話翻譯」）；起盤等待句補齊五套系統。靈獸聊天台詞每隻三句擴充為六句。順暢度整理：紫微十二宮、五行日主、六件大事結論去除重複「今年」開頭與模板句型（全頁「今年」出現 94→70 次），長段切短句。去重檢查：文案字串 688 條、唯一 640 條，重複僅剩標籤與專名。引擎零改動、不給假分數、太歲仍其中一項。

## [12.400.0] - 2026-12-28
### Changed
- **`/2027` 減少文字閱讀疲勞・排版文字樣式重設計**（併入動畫優化批）：掃讀先行、層級拉開、段落切塊、行長收窄。Hero 長段改一句主述＋三列掃讀（六件大事／推進・慢行／三靈獸陪讀）；揭曉推進／慢行月改色點掃讀列＋小字口徑，不再埋在長句裡；「白話先說」切三段（主題大字結論／推進慢行色字／太歲小字註記），PlainBlock 加左色邊與行長上限；六件大事結論升襯線 17px 主色，問題與依據退後一階；章節標題放大加粗、金線縮短加厚；靈獸泡泡與逐月白話收窄行長、全頁 text-pretty 避免孤字斷行、行高 1.95 統一收至 1.85 減少捲動長度。動畫層與效能降級沿 v12.399。引擎零改動、不給假分數、太歲仍其中一項。

## [12.399.0] - 2026-12-28
### Changed
- **`/2027` 體驗與設計動畫・手機優先效能降級**：新增零依賴動效層 Year2027Motion（只動 transform／opacity 合成層、IntersectionObserver 一次性揭曉、stagger 上限封頂）。十二格年曆逐格浮現、逐月年曆與六件大事卡捲動揭曉、章節標題與靈獸泡泡入場、靈獸聊天換句輕彈、起盤步驟圓圈放大與 casting 進度條（scaleX）、四關 HUD 顏色過渡、主按鈕按壓回饋。修靈獸聊天室切換改寬高造成的 layout thrash，改固定盒 scale。降級：prefers-reduced-motion、省流量、低核心／低記憶體直接顯示不播；3D 太歲環手機 DPR 上限 1.5、關 antialias、星塵與幾何減量、30fps 上限、背景分頁暫停、指標視差只限 fine pointer，省流量／低記憶體不載 WebGL 退 SVG 環同資訊。引擎零改動、不給假分數、太歲仍其中一項。

## [12.398.0] - 2026-12-28
### Changed
- **`/2027` 社群活潑版・三靈獸敘事**：Lee 要求重新設計內容區塊、更社群與活潑、導入靈獸說明解析更有沉浸感。入場 Hero 加三靈獸 Q 版陣容（玄小狐毒舌軍師看盤、窯小猊守印保鑣顧大事、樞小鶴報時管家盯月份，雙軌不混、Q 軌互動）；起盤前新增「三靈獸聊天室」點誰誰說話（每隻三句輪換）與社群投票「2027 你最想先看哪一件」六件大事選一，查完揭曉處直達該卡並朱砂高亮標記。揭曉新增三靈獸判讀對話泡泡（依真結果月份與主題生成）與社群分享列前移：自嘲／認真／邀朋友三語氣 Threads 文案一鍵複製＋下載分享卡，不再埋頁尾；頁尾改「拉朋友一起查，對月份」邀請文案。六件大事每卡加靈獸旁白（戀愛事業玄小狐、金錢健康窯小猊、家庭學習樞小鶴）；八字紫微占星人類圖姓名學太歲各詳細章加靈獸開場白教怎麼讀這一章，「一起看」改三靈獸圓桌；逐月年曆三靈獸輪值值日講該月白話。靈獸只講白話陪伴，判讀全真引擎並列標來源、不給假分數、太歲仍其中一項、印章全頁一枚、引擎零改動。

## [12.397.0] - 2026-12-28
### Changed
- **`/2027` B 案《2027 流年年曆》**：Lee 選 B 流年年曆，潮汐包裝退場。宣紙晨光編輯排版：入場十二格月曆預覽（立春 2/4 朱砂標記）、「十二個月，哪月推進、哪月慢行」；揭曉改十二格流年年曆總覽（朱砂推進月／青瓷日常月／金慢行月，格內紫微流月主題），逐月改一頁一月年曆頁（日期大字＋白話＋紫微／活盤／人類圖標記），新增 ICS 下載把推進／慢行月、立春與逆行窗口寫進使用者行事曆。輸入三步改寫名字→定生辰→翻開年曆，年曆封面即時預覽；分享卡改宣紙編輯版＋十二月色點，分享文案改推進／慢行身分句；決策玩法改名「這件事放哪個月」。六件大事保留（詞彙同步推進／慢行）。人類圖與星座占星升為詳細章、與六件大事同權重：人類圖補類型策略、內在權威決策步驟、人生角色、九中心圖逐中心白話、通道天賦、簽名／非自己自我檢測、2027 逐月行運接通表、生活情境；占星補太陽月亮上升三巨頭、水金火等個人行星落點對應戀愛金錢事業、木土星 2027 行運宮位、十二宮地圖、2027 水金火逆行雷達（星曆黃經日速實算窗口，翻成回頭整理期）、生活情境。出生時間未填明示上升宮位與人類圖類型權威僅供參考。全站潮汐詞彙（大潮／緩潮／船名／出海／靠港／水勢／暗流）清零，SEO 描述同步年曆包裝。真引擎零改動、並列標來源、不給未驗證分數、太歲仍只是其中一項、印章全頁一枚。

## [12.396.0] - 2026-12-27
### Added
- **`/2027` 六件大事分析**：Lee 要求多加大家想知道的戀愛、金錢、事業等分析資訊，利用演算法計算並研究 GitHub 命理專案優化。新增六主題卡（戀愛感情／金錢財運／事業工作／健康作息／家庭人際／學習成長），結構借 GitHub 專案的證據流水線（本命底盤→流年觸發→月份窗口→一個行動，Renhuai ziwei-doushu／iztro／lunar／astronomy-engine 等只借結構、斷語自寫，AGPL 專案只看概念）：每卡白話結論先行、強度標籤依三系統證據同向程度透明計算、順水／緩潮月份取八字流月領域評估排序的定性結果（不上畫面分數）、一個具體行動，依據摺疊三系統並列標來源。訊號全真引擎：八字流年十神（配偶星／財星／官殺／印星／食傷）與桃花文昌神煞、紫微夫妻財帛官祿疾厄田宅福德宮星曜與流年四化落宮、占星金星火星木星土星行運宮位與相位。方法說明標明三系統換年邊界不同；健康與財務明示不構成醫療或投資建議。引擎零改動。

## [12.395.0] - 2026-12-27
### Changed
- **`/2027` 潮汐表白話版＋儀式感輸入**：Lee 要求更多白話解說與分析、重新設計具儀式感的資料輸入互動。輸入改三步儀式（壹刻船名→貳定生辰→參啟航），墨底船名牌即時預覽名字與生辰、步驟進度隨填寫點亮、啟航鈕文案隨步驟變化。結果揭曉新增「白話先說」：今年主題、大潮／緩潮月做什麼、工作與錢／關係與家人／身體與節奏三情境卡；決策玩法逐項白話（換工作／搬家／告白／創業／簽約大潮做什麼、緩潮避什麼）；八字五行、紫微十二宮主題、占星木土星、人類圖類型、姓名學五格各章加白話翻譯與生活情境，術語與引擎原文收摺疊（人類圖行運、逐月判讀原文）；新增「三套系統一起看」綜合分析（同向大潮月、共同慢行月、說法不同不強行統一）；十二月主河岸邊改逐月白話句。判讀全來自真引擎欄位，引擎零改動，不給假分數，太歲仍只是其中一項。

## [12.394.0] - 2026-12-27
### Changed
- **`/2027` 綜合運用版《2027 潮汐表》**：Lee 綜合運用三創意並糾正主軸——太歲只是其中一項、地形不用。主軸改潮汐：十二個月水勢查表，哪月出海、哪月靠港；揭曉水柱依八字流月水勢升降、活盤曲線金線並列、柱頂標紫微流月門，決策玩法選換工作／搬家／告白／創業／簽約，告訴你放在哪個月順水（節奏參考、不保證結果）。借紫微的門（流年命宮主門、四化鑰匙、流月逐月換門）與八字的風向（五行生剋）；姓名學真算五格三才刻上船名，人類圖 2027 行運逐月接通通道，活盤五軌曲線逐月取月中主河相對平常一天，紫微流月逐月並列——各系統標來源不合成假分數。沖太歲降為證據區最後一項資訊卡（真引擎五類、立春換年、口徑明示、不賣化解，3D 太歲環為該卡視覺）。四關輕提示（入場→起盤→潮汐→證據），分享文案改大潮／緩潮身分句。引擎零改動，印章全頁一枚。

## [12.393.0] - 2026-12-27
### Changed
- **`/2027` UIUX 重新設計・太歲環版**：先回答「今年沖不沖太歲」——接真引擎道教六十甲子太歲五類檢測（值／沖／刑／害／破，立春換年），2027 丁未值年繆丙大將軍與本命太歲並列，判斷口徑與安太歲精神明示、不賣化解商品。3D 收斂到唯一讚嘆時刻：結果揭曉的太歲環（十二生肖令牌、未太歲朱砂光柱、你的生肖金環、關係線——沖貫穿／刑害破弧線／平順柔光，WebGL 不可用退 SVG 環同資訊）；刪除入場假資料月柱舞台與卡片透視噱頭。每章資訊視覺化：八字五行生剋圖、紫微十二宮格（流年命宮與大限標記）、占星黃道軌道、流月節奏圖加主河；Hero 改犯太歲生肖預告與資訊條。真引擎並列標來源，不給未驗證分數。

## [12.392.0] - 2026-12-27
### Changed
- **`/2027` 3D 遊戲感立體儀式升級**：入場全屏 3D 舞台（傾斜年輪盤面、十二月立體柱與星球、線框山河地形、金色主河、星塵、指標視差，WebGL 不可用與減少動態時靜態降級、DPR 上限與離屏暫停）；起盤新增姓名輸入，名字刻入結果標題與分享卡、只留裝置；儀式進度四關 HUD（入場→起盤→地形→主河）；結果三章改立體卡片透視、黃道軌道傾斜呈現、十二月主河透視節奏。真引擎三系統與口徑不動，不給未驗證分數。

## [12.391.0] - 2026-12-27
### Changed
- **`/2027` 全面重新設計・儀式版**：四章儀式動線——全屏入場（緩轉年輪、朱砂日輪、山稜主河、直式題字）、宋版框線起盤卡、起盤時三系統逐一點亮（減少動態偏好直接顯示）、結果三章（八字適合推進／慢行留意雙欄、紫微四化籤與流耀、占星黃道軌道圖實算木星土星年中位置）、十二月主河（旺運朱砂／平穩青瓷／宜守金，顏色說話不給分數）、收尾落「玄樞之印」一枚。真引擎與口徑不動，不焦慮逼單。

## [12.390.0] - 2026-12-27
### Added
- **2027 丁未流年免費查詢導流頁 `/2027`（B 宣紙晨光）**：首屏青瓷大字年份、朱砂日輪與山稜，一句話加出生日期即可免費查詢，不用註冊、資料不離開裝置。結果三系統真引擎並列標來源——八字丁未流年與日主生剋、紫微流年命宮與四化流耀、占星木星土星行運相位——加十二流月節奏與分享卡下載；不給未驗證分數、不焦慮逼單，立春換年口徑明示，進 sitemap 與 SEO 路由註冊。引擎不動。

## [12.389.0] - 2026-12-27
### Changed
- **動畫庫評估進專案（只進一個，不盲加）**：Motion（framer-motion 包裝層、專案已用）、Konva（無編輯器需求）、gifenc（停滯且無 GIF 出口）不引入，理由記入 DEVIATIONS；Anime.js 5.1.0 動態載入活盤星河，主曲線描繪入場、三十天星點依序亮起，減少動態偏好與載入失敗時直接完整顯示。引擎與曲線資料不動。

## [12.388.0] - 2026-12-27
### Changed
- **十脈典籍百科彈窗手機閱讀重構**（Lee 真機截圖：彈窗難讀難查，上一批百科頁重構未覆蓋此組件）：標題與說明縮為單行；10 個分類等分格子改兩層分類（第一層按閱讀意圖分「術語／古籍書庫／系統圖鑑／資料庫」，系統圖鑑內第二層才展開紫微、64卦、塔羅等 7 系統）；搜尋框放大至 48px、16px 字級、短提示；熱門檢索 9→3；術語分類手機改下拉選單（桌面保留 chip），子篩選觸控拉高至 40px；術語 167 筆全渲染改首批 12 筆分批展開，卡片標題 16px、摘要 14px/1.75 行高，詳解與實戰判讀收合點開讀（搜尋時自動展開），加 content-visibility 捲動效能；切換分類捲動重置回頂。引擎與條目內容不動。

## [12.387.0] - 2026-12-27
### Changed
- **百科手機閱讀與查詢分層重構**：六分頁平鋪改兩層分類（第一層按問題分「紫微條目／二十八宿／典籍與術語」，紫微內第二層「古典格局／主星／宮位／大專論」）；搜尋與分類改吸頂查詢列，捲長列表隨時可查，搜尋命中數在兩層分類上直接顯示；手機表頭瘦身（標題單行、刪計數 pills 與英文眉題，表頭 544→188px、首張卡 759→585px 進首屏）；格局首批 16→8、星宿 28→8、術語 167→24 分批展開（全典籍分頁頁高 49,940→7,753px），卡片加 content-visibility 捲動效能；分頁切換不再 smooth 捲動拉扯，只在面板離屏時定位。引擎與條目內容不動。

## [12.385.0] - 2026-12-26
### Fixed
- **CI sync:audit 修復**：story 批次合併後 CODEBASE_MAP 與 PROJECT_STATE 生成檔未同步，導致 main CI verify 早期失敗；重新 map:sync＋docs:sync 對齊計數。引擎與功能不動。

## [12.384.0] - 2026-12-26
### Changed
- **羅盤分層分類整合**：頂層分頁改「羅盤・測向／奇門・占決」；羅盤內資訊按時間尺度分四分類「此刻／今天／我家／全盤」（原為什麼／12時辰／我家六域／九宮全盤重排改名，分頁觸控 44px）；玄空八宅、陽宅卦、家居方位入口併入「我家」分類唯一住處，刪頁尾平鋪摺疊與連結；出生時奇門本命參考併入「專業細節」摺疊層。引擎不動。

## [12.383.0] - 2026-12-26
### Fixed
- **羅盤結論先行 A 版落地（真機截圖四修＋專業資訊格）**：結論句不再被頂欄截斷（scroll-padding 加大至 masthead＋safe-area 之下）；場景 chip 標時間尺度（出門談事正南・此刻／避動土正南・今年五黃）解同方位矛盾；浮動膠囊不截斷；盤心未驗證數字分改定性「空間順・此刻順」。B 專業儀表八格（定局／值符值使／最佳宮／格局／避方／五黃／流年流月／本命）借進「盤面細節」摺疊層，首屏維持一盤到底。引擎不動。

## [12.382.0] - 2026-12-26
### Changed
- **羅盤減法整合（重複資訊一處為家、專業深度不刪、引擎不動）**：刪表頭速覽三行（與結論句、術語行、盤面讀數重複）；盤面區刪實景／手動／桌機三條感測橫幅（狀態已在表頭 pill 與讀數列，iPhone 授權橫幅保留）、HUD 卡刪與盤心重複的雙分數、盤下刪分金／九運／年月標籤列（「為什麼」層為家）；洞察「為什麼」刪與盤面重複的方位坐向度數行、雙分數盒改一行讀數、適合／留意／佈置三盒與流年流月／九運／即時奇門卡去框改髮絲線分隔、即時奇門刪重複分數與 81 格局全文（九宮全盤為家）；12 時辰刪與格子重複的今日前三大吉時條、改在格內標「吉時」；我家六域刪重複的本命流年流月行；九宮全盤刪與表頭及盤面細節重複的定局行、81 剋應去古框；盤面細節值符值使併入定局行、當前宮只留山度坐向與格局名。手機羅盤頁高約 4,271→3,891px。

## [12.381.0] - 2026-12-26
### Changed
- **羅盤專業版整合重組（現有組件重組、引擎不動）**：刪三層重複標題，首屏改結論先行「現在，往某方」＋一句依據（門・神・宮・81 格局・死門避開）＋兩行術語（奇門遁局時辰值符值使拆補定局／風水九運流年流月本命卦）＋速覽三行；場景四卡收成一列 chip（辦公／睡覺／出門談事／避開），出門談事直達奇門九宮層；感測狀態併入表頭 pill、iPhone 授權橫幅收成一行；玄空八宅與陽宅卦收進「我與我家」摺疊層、新增「盤面細節・定局口徑」層（節氣三元、旬首、局型、主客、空亡驛馬、當前宮刑迫墓遁、四柱）；洞察分頁改名為什麼／我家六域／奇門九宮，九宮層加定局口徑與主客行、宮格加宮名。手機頁高 7,025→約 4,260px。

## [12.380.0] - 2026-12-26
### Added
- **家居方位・入宅看房（新工具 MVP）**：獨立頁 `/home-direction`，輸入出生年（立春界線可勾選）免費看個人四個好方位與房子坐向合不合，畫面全白話、術語不上；不恐嚇、不賣化解商品，完整宅盤報告明標規劃中、付費未接金流。命卦公式以數字根法實作並交叉驗證 worked examples，游年方位重用既有八宅引擎表；玄空整宅盤列第二期。工具工坊羅盤區加新工具入口，sitemap／llms 隨 CORE_PUBLIC_ROUTES 自動收錄。

## [12.378.0] - 2026-12-26
### Fixed
- **全路由同類檢查小修**：35 路由手機 390 陰陽雙面截圖量測後，工具工坊／易經／六爻子分頁切換補捲動重置到頂（與卡巴拉一致）；塔羅 App 頂欄圖示鈕與登入鈕手機放大至 40px；落地頁情境連結、品牌頁開始排盤鈕、八字 56 神煞錨點、引導頁略過連結觸控高度補至 40px。

## [12.377.0] - 2026-12-26
### Fixed
- **塔羅學院手機 UIUX 與捲動**：學院表頭收斂（手機隱藏長說明、分段改 4 欄不孤兒、旬度標籤改文字金），正逆九式去框中框改髮絲線分隔、翻轉／牌典按鈕放大至 40px；分段與底部分頁切換後捲動重置到頂，捲動容器防錨定跳動、手機頂欄取消 backdrop-blur 降低 iOS 長頁繪製負擔。
- **活盤今日立繪框回到原生 4:5**：修正方形＋橫式裁切踩到立繪不可裁切守衛、main CI 連續失敗的問題；桌面版面不變。

## [12.376.0] - 2026-12-24
### Fixed
- **百科 soften() 不再單字改寫古典術語**：`wikiArticles.ts` 只替換 `大凶`／`吉凶`／`凶煞`／`極凶`／`逢凶` 等整詞恐嚇用語，保留 `刑忌夾印`、`無吉見煞`、`得吉化`、`見忌則`、`招忌`、`化忌`、`吉星`、`祿存`。`04-editorial-guards` 新增 137 篇回歸守衛。
### Changed
- **Wiki-1＋Wiki-2 百科優化**：`/wiki` 索引卡直連 `/wiki/[slug]`，六大專論標為本頁綜論；跨分頁搜尋、命中數與 `?tab=&q=` 同步且維持 `force-static`。觸控目標 `>= 40px`、手機搜尋 `text-base`、書案圖恢復原生 `16/9`。新增全典籍與 167 術語探索（伺服器精簡 props + `/api/kb?q=`）、二十八宿原典引文、`DefinedTermSet`／`DefinedTerm` JSON-LD、`/wiki` OG 圖，以及紫微格局雙向深鏈。詞庫仍維持 108 座，未 bump 版號。
- **UI-1＋UI-2 前台古典文案升級**：新增共用 `ClassicalProseBlock`（原典句、書名卷次籤、白話橋接、行動提醒，可摺疊深讀）。引擎在既有字串欄位之外附加精簡 `{ canon, bridge, action, citation }` 視圖，不把大型詞庫打進新的客戶端匯入。總覽、交叉驗證、合盤、奇門、大六壬、紫微、塔羅、易經／易林、吠陀大運套小運與角色星、盧恩合符、卡巴拉、命名部首、八字十二長生、黃曆二十八宿均露出先前未上屏的詞庫內容。詞庫仍維持 108 座，未 bump 版號。
- **UI-1＋UI-2 審查修正**：二十八宿查表先轉繁體，避免簡體宿名落到角宿預設；解牌卡分開顯示時機細讀與宮廷／數字牌關係指引；命名字源補上常用取名用字對部首對照。
- **跨系統與剩餘薄庫就地加深（Package F）**：維持 108 座稽核詞庫，不新增檔案、不 bump 版號。`daliurenCanonDB.ts` 另立 `BIFA_FU_HUNDRED_DB` 收錄《六壬大全》卷九、卷十《畢法賦》百法，既有 `BIFF-01..12` 長度不變。`qimen81PatternsDB.ts` 加深 81 組天盤干×地盤干克應，並對上《奇門遁甲統宗》具名格局。`tarot78DB.ts` 為十六宮廷牌與四十數字牌補偉特《塔羅圖鑰》（1911）關係指引。`kabbalahPlainGuideDB.ts` 與 `kabbalahGematriaLexiconDB.ts` 補《Sefer Yetzirah》十質點與阿格里帕七曜對應。`vernacularNarrativeDB.ts` 增收畢達哥拉斯 1–9 與 11／22／33 敘事。`astroValensBonattiCanonDB.ts` 與 `astroHellenisticCanonDB.ts` 另表增收阿格里帕 1651 七曜與四元素，既有 VB／LOT／STAR 計數不變。新條目接入 `unifiedKnowledgeRegistry`。
- **確定性槽語法文案多樣性升級（Package D）**：`classicalProseComposer.ts` 新增零依賴 `expandDeterministicGrammar`，以 `fnv1a32` 展開 `{fact}` 盤面事實槽與 `#slot#` 句式槽。大六壬開場與課意、奇門活盤／策略、合盤行動句、紫微宮位收束改走事實感知句式；同一日主套話依章節槽改寫。多樣性基準修正奇門 40 盤共用同一時戳的問題，並把門檻提高到獨特句比 `>= 0.70`、開場集中度 `< 0.08`、單句最大重複 `< 20`。詞庫仍維持 108 座，未 bump 版號。
- **東方未充分利用古典詞庫與說文／康熙字源就地加深（Package E）**：維持 108 座稽核詞庫，不新增檔案、不 bump 版號。`ziweiTaiweiGusuiCanonDB.ts` 將《太微賦》《骨髓賦》二十條改錄《紫微斗數全書・卷一》公版原句，並增收 TWX 卷次白話；`ziweiAdjectiveStarsDB.ts` 為 38 雜曜補全書安星訣與問答原句。`ichingMeihuaQianzaoduCanonDB.ts` 加深體用生剋與外應，另以 MHX 增收《梅花易數・卷二／卷三》；`heluoLishuCanonDB.ts` 增收《皇極經世書》元會運世與《靈棋經》卦象。`astroClassicsCanonDB.ts` 增收《張果星宗》《星學大成》《星命溯源》《星命總括》。`baziZipingShenfengCanonDB.ts` 改錄《神峰通考》病藥、動靜、蓋頭原句並增收 SFXD；`baziLanjiangYuzhaoCanonDB.ts` 改錄《玉照定真經》四庫本原句並增收 YZX。`kangxiAnd81DB.ts` 增收說文／康熙部首字源。新條目接入 `unifiedKnowledgeRegistry`。
- **西方與占卜公版詞庫就地加深（Package B）**：維持 108 座稽核詞庫，不新增檔案、不 bump 版號。大運套小運改用獨立的小運指引，避免把大運年數寫進小運讀法。`tarotYesNoTimingDB.ts` 為 78 張補上偉特《塔羅圖鑰》（1911）象徵母題、時機細讀與正逆位指引；`tarot78DB.ts` 加深正逆位牌義並改以公版圖鑰自行轉寫。`astroDignitySectDB.ts` 與 `astroDorotheusLillyCanonDB.ts` 補 Ashmand《四書》（1822）與 Lilly《Christian Astrology》（1647）的廟旺、晝夜、接納與行星狀態。`vedicDasha9DB.ts` 加深九大 Vimshottari 大運並新增 81 組大運套小運；`vedicJaiminiKarakasDB.ts` 補角色星×七曜讀法。`bindruneCatalogDB.ts` 接入中世紀盧恩詩；`kabbalahGematriaLexiconDB.ts` 增收《Sefer Yetzirah》二十二字母路徑。`ichingTransformDB.ts` 為互卦、錯卦、綜卦提供專屬讀法，本卦仍沿用原典白話。新條目接入 `unifiedKnowledgeRegistry`。
- **東方公版古典詞庫就地加深（Package A）**：維持 108 座稽核詞庫，不新增檔案、不 bump 版號。`baziTwelveStagesDB.ts` 改錄《三命通會・卷二》十二長生原文，並增收《李虛中命書》《珞琭子三命消息賦注》旺相條目；`baziQiongtongDitiansuiDB.ts` 增收《五行精紀》《蘭臺妙選》；`ichingHuangjinceYilinDB.ts` 將《焦氏易林》改為六十四本卦之同卦林辭，並保留乾坤泰否關鍵變卦查詢；`ichingClassicsCanonDB.ts` 增收《火珠林》《卜法詳考》《易隱》；`fengShuiAndCyclesDB.ts` 增收《黃帝宅經》《葬書》《青囊奧語》《撼龍經》；`almanacDailyGodsDB.ts` 為二十八宿與建除十二神補《協紀辨方書》卷次原文；`daliurenCanonDB.ts` 增收《大六壬指南・心印賦》；`qimenCanonDeepDB.ts` 增收《遁甲演義》超神接氣與格局條目。新條目均附《書名・卷次》、原文與白話，並接入 `unifiedKnowledgeRegistry`。
- **確定性文案多樣性升級（方案 C）**：流年窗口後綴改依盤指紋輪替，去掉 40 盤重複 80 次的固定收尾。小六壬日提示改為宮位 × 日主五行 × 日期指紋矩陣。總覽、財帛事業、感情人際開場與三層時間縱深收束句擴池。古典散文組裝層新增三段式（原典→白話→行動）並接入奇門、塔羅、合盤與紫微敘事。多樣性基準與 04.7 守衛同步加嚴。詞庫仍維持 108 座，未 bump 版號。
### Fixed
- **內部文件全面對齊近期主線**：修正文件索引仍寫 MCP 九工具、技能與子契約未收錄 11 工具／紫微熱力圖／雙層金／Motion VI／20 館 V3 圖標、商業與品牌故事殘留 101 座引擎、CIS 手冊 Motion VI 與圖標章節錯置、sitemap 語系與測試套件舊數。L0 快照增列 MCP 工具數與 20 館圖標數；RAG 納入 Cursor 規則；`sync:audit` 擴大漂移掃描。未改執行期程式、未 bump 版號。
- **CI 與近期主線對齊**：MCP 清單已增至 11 個工具，引擎測試改鎖定 `mingli_ziwei_stress_heatmap` 與 `mingli_pattern_catalog`；熱力圖改走共用出生資料正規化與台北曆年，化忌疊加權重先匹配十年同軸再計雙忌；契約文件與 20 館 V3 圖標規格同步現行實作。
### Changed
- **文件與稽核腳本對齊現行 main**：同步 Wave-1／Wave-2 門檻與行號、測試項數改為 36、修正面板檔名與引擎／詞庫舊數、觸控標準統一為 `>= 40px`（緊湊網格 `>= 38px`）。新增六份 L2 規格（文案、評分、API／MCP、詞庫分類、路由持久化、測試基準），RAG 納入巢狀 `AGENTS.md`，並補 `utils`／`renderers` 子契約與漂移守衛。未改執行期程式、未 bump 版號。
- **跨代理入口改為廠商中立**：根目錄 `AGENTS.md` 作為 Muse、Gemini、Cursor、Codex 與其他編碼代理的統一契約。新增薄指標 `GEMINI.md`（只轉入 `AGENTS.md`、L0 快照、任務路由、程式地圖與子目錄契約）。Cursor 仍由 `.cursor/rules/genshu-core.mdc` 常駐載入。`sync:audit` 改核對上述入口，並確認活動文件與腳本不再指向已移除的舊 Claude 專用入口檔。
### Fixed
- **P0+P1 UI/UX 系統重構（修正 PR #12 視覺退化與導覽統一）**：`/home` 首頁與 `/living-chart` 今日立繪改採桌機左 4:5 原生立繪＋右敘事雙欄畫冊卡、手機滿寬出血並移除三重濃霧遮罩，消除左右空洞與糊圖；`/login`、`/wiki`、`/support` 裝飾版畫恢復 `16:7`/`24:8` 讓核心表單與搜尋回首屏；`/brand` 手機三靈獸改 `5:6`（桌機維持 `4:5`）；全站公開頁頂欄統一 `max-w-6xl` 消除切頁跳動，並為 `/wiki/[slug]`（137 頁）與 `/tarot-app/cards/[cardId]`（78 頁）補齊共用頂欄、麵包屑與桌機 sticky 塔羅牌面閱讀版式；全站塔羅 `100/171` 修正完整保留。
- **立繪與牌面完整顯示**：首頁 HERO 改回 900×1125 原生 4:5 直式畫框，完整露出三獸立繪，並保留首屏 CTA、底欄淨空與雙主題遮罩。品牌頁立繪場景改回 4:5；活盤今日立繪不再以 16:10 裁切。塔羅牌框由 2:3 改回原生 100/171，避免牌邊被切。品牌雙鏡、登入書房、百科／支援圖版改回影像原生比例。
- **Wave-2A／2B 算法與文案一致性**：共用日主三檔旺衰（`>=56` 身強、`44–55` 中和、`<=43` 身弱）、地支刑害破表與嚴重度排序 `primaryTrigger`。合盤不再把子未害、子卯刑等讀成平和並行；個人檔與八字財富文案不再把 44–51 中和寫成身弱借勢。專旺喜用改順勢比劫食傷、假從改順從旺勢。衝突圖譜改依財帛宮化忌與實際沖刑觸發取證。校準引擎分開雙祿共振與高壓疊忌，並修正驛馬標籤。奇門用神納入反吟／伏吟警示。詞庫仍維持 108 座。
### Added
- **跨代理統一入口與架構文件去重**：新增 `.cursor/rules/genshu-core.mdc`，以及 `src/lib/data/`、`src/components/`、`src/app/api/` 三份子目錄契約。`ARCHITECTURE.md` 收斂為系統架構與 Layer DAG；`docs/AI_DEVELOPER_GUIDE.md` 收斂為開發劇本與 20 頁擁有權。索引同步寫入 `AGENTS.md`、`docs/README.md`、`docs/AGENT_ROUTING.md`。
- **墨金版三獸細緻化場景化入池**：依 Lee 墨金九尾參考畫風（墨黑金箔細線、毛流金紋、宣紙霧山、白牡丹梅枝）只借技法不借身分；紙色提亮清透不泛黃，岩石坐姿改三種場景景別——玄小狐月下溪亭行走、窯小猊窯院守門、樞小鶴晨霧江面飛行送信。識別逐張核對（雙青瓷短圓角單尾、火焰鬃無環按空白小印、飽和丹頂銜卷羅盤），無 AI 字、頂部留白給品牌真排版，入首頁隨機池平日輪換。
### Changed
- **前台輸出內容與確定性文本多樣性（方案 A＋B＋C）**：修正總論／四幕／白話庫的句號拼接，流年窗口改依台北季度動態產生。總覽開場、交叉驗證生活書與盤勢策論改以盤指紋輪替。消費者介面去掉「吉凶／凶煞警戒／演算法／共振度／開掛」，大六壬、八字格局、六爻結構與溯源改以白話＋「依據：《書名・卷次》」呈現。小六壬改台北時區並可依命盤指紋給出不同日提示。新增 `classicalProseComposer.ts`、文案多樣性基準腳本與 40 盤開場／標點／重跑一致性守衛。詞庫仍維持 108 座。大六壬「為什麼這樣說」改依實際初傳對應四課；《畢法賦》僅在課象成立時引用。
- **方案一至三核心算法與護城河升級**：八字節氣司令改取交節前一節、日主旺衰門檻統一為 50、統一分析只算一次真太陽時。奇門／六爻晚子時採 Sect 1，排盤一律取台北時區。大六壬改為《六壬大全》四課九宗門真引擎（`daliurenEngine.ts`），詞庫仍留在 `daliurenCanonDB.ts`。吠陀 Lahiri 歲差改儒略世紀，流年土星用目標年歲差；Vimshottari 改用出生日月的實際年齡。奇門可選拆補／置閏／茅山與寄宮，並附加暗干。紫微可選中州／全書四化，請求間不改全域設定。八字新增正格／假從／真從／專旺與沖根衰減。交叉驗證與總論附加 108 詞庫溯源與共線校準信心。新增離線 `scripts/benchmark-baziqa.mjs`。既有欄位維持向後相容。
- **古典詞庫就地加深（Plan B）**：維持 108 座稽核詞庫，不新增檔案。`sanmingRishi120DB.ts` 增收《三命通會》格局／用神／喜忌／歲運 18 條；`daliurenCanonDB.ts` 增收《六壬大全》12 條與《畢法賦》12 條；`qimenCanonDeepDB.ts` 增收《遁甲演義》10 條與《煙波釣叟賦》8 條；`fengShuiXiejiSanyaoDB.ts` 增收《欽定協紀辨方書》本原／義例／立成／宜忌／神煞 18 條。新條目均附卷次、原典原文與白話轉譯，並接入 `unifiedKnowledgeRegistry` 與 `/api/kb` 檢索。既有 120 論日時、十二天將、九宗門、建除十二神與門主灶結構未改。
- **紫微口徑透明揭露與黃金測試加固（Plan A）**：`conventions.ts`／`mingli_conventions` 增列閏月 `fixLeap: true` 前十五／後十六分割、晚子時進日日界、壬干「壬梁紫左武」（並列《全書》「壬梁紫府武」）。計算表與盤面輸出未改。`05-golden-and-fuzz.mjs` 鎖定閏月前後半月與晚子時命宮。
- **演算法 Skill 與知識庫同步（Plan C）**：`skills/metaphysics-algorithms/SKILL.md` 增列先宣告口徑、敘事與盤面事實一致、典籍出處可追溯。`CURATED_REPOS` 補納甲規則表與 Kanripo KR3g《三命通會》；自動發現兼採 `updated` 排序與基準／古籍定向查詢，避免低星高訊號資料集被純星數截斷。

## [12.375.0] - 2026-12-24
### Fixed
- **文件漂移 P0/P1 補齊**：BUSINESS_BLUEPRINT 內文數字改真值（97 引擎／245 路由／3,415.7KB／52,833 行）、爬蟲政策改要引用不要訓練；BRAND_STORY 99→97；facial 三處標已移除（v12.351）；docs 索引補登 7 份；CIS 與 brand README 版號改引用 PROJECT_STATE 防漂移、立繪池擴充登記；LIVING_THEORY 補紫微流日／心情天氣／共振真事件／錢明標準備中；PITCH 與 BLUEPRINT「美術館」對外語轉譯；MODERN／ARCHITECTURE 歷史標示；DEVIATIONS 與 WORKFLOW 補登 12-24 決策。引擎未動。

## [12.374.0] - 2026-12-24
### Fixed
- **文件組件檢視修正**：CHANGELOG 補記 12.355–12.373（下）；刪四個無引用孤兒組件（DestinyShareCardModal、WuxingRing、LivingOneRiverPrototype、AiChartExportCard，遠端殘留計數排除待手動刪）；aria-label「核心總覽策展分頁」去內部設計語言改「核心總覽分頁」。引擎未動。

## [12.355.0]–[12.373.0] - 2026-12-24（補記）
### Changed
- **12.355–12.358 體驗與活盤**：卡中卡壓平與全站字級下限 11.5px；K 線軸字放大、活盤一屏原型；總論首圖青瓷洗色與底欄遮內容修復；活盤沉浸串接六章（今日立繪、星河、命盤地圖、點星、日記印記、記分本）。
- **12.359–12.362 節慶與問候通知**：西方節慶問候與立繪入池、節慶限定獨立靈獸立繪、問候字詞庫擴充去重（節氣 212 句、陪伴 420 句零重複）、通知溫柔三種靈獸口吻可全關。
- **12.363–12.368 塔羅與立繪創意**：塔羅頂欄重疊修復、月相改真星曆與真月面 UI（滿月月海可辨）；節慶立繪只在節慶前後三天出現；立繪同質性分析後自主創意場景批次（踏星河、守窯、穿雲、書房、天文台、雨巷、燈塔、礦洞），零坐岩石排排站。
- **12.369–12.373 品牌與曆法**：創辦人序言重寫去自誇、品牌口吻問題異議金句（命盤看季節，日子自己過）；活盤節氣區間與節日分開算（冬至後第幾天、倒數不被節日蓋住）；節慶節氣假期特殊節日整合不分東西；首頁問候共用層單一來源、台北時區跨時辰自動更新。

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
  - **中期計畫**：資料庫後續（馬賽派塔羅視角、紫微四派對照、八字五派獨立句庫、占星三視角、時代語境庫、流日敘事）見 [`docs/DATABASE_ROADMAP.md`](./docs/DATABASE_ROADMAP.md)；紀律：不新增知識庫座（108 不變）、分歧標來源不強制統一、警示克制不恐嚇。法務營運主體（公司名稱／統編／登記地址）待 Lee 提供，`src/lib/legal.ts` 已標 TODO，未臆測填寫。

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
  - 借鏡 `context-mode` 的 `DEVIATIONS.md` 模式，建立 [`docs/DEVIATIONS.md`](./docs/DEVIATIONS.md) 集中記錄刻意設計決策（零 LLM、依賴精簡、移除自訂牌陣與開源顯示、OAuth Cookie 回跳），防止 AI 日後誤改既有決策。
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
