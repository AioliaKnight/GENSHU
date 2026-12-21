# GENSHU · 玄樞 — 書房三靈獸陪伴系統與定心打卡成就架構規格書

> **適用對象**：產品設計、前端工程師、AI 開發代理與品牌內容展覽規劃人。  
> **單一程式碼事實來源**：[`src/lib/mascot/genshuTrioProfile.ts`](../src/lib/mascot/genshuTrioProfile.ts) · [`src/lib/mascot/mascotCompanionBank.ts`](../src/lib/mascot/mascotCompanionBank.ts) · [`src/lib/mascot/companionAchievements.ts`](../src/lib/mascot/companionAchievements.ts) · [`src/components/home/CompanionDockCard.tsx`](../src/components/home/CompanionDockCard.tsx) · [`src/components/home/MindSettlingRitualModal.tsx`](../src/components/home/MindSettlingRitualModal.tsx) · [`src/components/home/SettlingAchievementsModal.tsx`](../src/components/home/SettlingAchievementsModal.tsx)。  
> **相關規範**：[品牌識別指南 (`BRAND_CIS.md`)](../BRAND_CIS.md) ｜ [專案文件總索引 (`docs/README.md`)](./README.md) ｜ [AI 開發者全庫導覽 (`docs/AI_DEVELOPER_GUIDE.md`)](./AI_DEVELOPER_GUIDE.md)。

---

## 1. 系統定位與設計哲學（Companion-First Retention）

傳統命理工具普遍面臨「排完一次盤就流失」的一次性使用痛點。**GENSHU · 玄樞**於 APP 首頁（`/home`）與全站儀式流程建立**書房三靈獸陪伴系統**，結合宋代汝窯青瓷美學、物種專屬語助詞幽默互動、每日溫柔互動配額、Web Audio 沉浸式定心儀式與本機持久化打卡成就，將「偶爾算命」轉化為「每日安頓心神與陪伴閱讀的生活習慣」：

1. **零跨物種錯亂原則（Strict Continuity Invariant）**：同一個儀式或互動流程中，從開場、進行中到揭曉／完成，**嚴禁中途突變為另一隻靈獸**。僅切換同一隻靈獸的表情與姿勢圖（9 種預載零閃爍姿勢），維持角色真實陪伴感。
2. **零 Emoji 宋窯美學純度**：所有陪伴語錄、笑話、一言籤、儀式回饋與成就說明嚴格遵守全站 Zero-Emoji 規範（CI Test #62），以物種擬聲詞與 18 組宋窯向量器物圖檔取代繪文字。
3. **每日溫柔配額制（Non-Punitive Daily Quota）**：互動默契設有每日配額與午夜重置機制（每日上限 48 XP），防止無意義連點刷分；額度用完時不生硬封鎖，而是由靈獸以專屬可愛／搞笑額滿語錄回應，定心儀式則永遠保留無限次練習與打卡紀錄。
4. **本機優先零註冊門檻**：所有靈獸選擇、默契值（Bond XP）、每日互動配額、定心打卡日誌與 20 項成就解鎖狀態皆即時持久化於本機 `localStorage`，無需登入即可完整體驗。

---

## 2. 書房三靈獸角色聖經（Canonical Trio Character Bible）

三靈獸定義於 `GENSHU_MASCOT_TRIO`（`src/lib/mascot/genshuTrioProfile.ts`），各自擁有獨立物種設定、專屬語助詞、最愛點心（附專屬 SVG 圖檔）、職責分工與高解析零白邊透明 PNG 姿勢圖（三靈合計共 57 張，含塔羅專屬動作，置於 `public/mascot/`）：

| 識別碼 | 中文名 / 英文名 | 物種與外觀特徵 | 專屬語助詞（Verbal Tics） | 專屬最愛點心（餵點心 +3 XP） | 書房專長職責 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `xuanhu` | **玄小狐**<br>*Xuan-Hu* | 宋窯青瓷單尾靈狐，頭懸茶金星環、眸帶暖光 | 嚶嗚、嗷嗚、咻咻、呼嚕嚕 | **桂花茶酥**（`osmanthus-tea-pastry.svg`） | 占卜解盤、六爻銅錢、塔羅洗切揭牌、星軌洞察 |
| `shuhe` | **樞小鶴**<br>*Shu-He* | 丹頂銜卷小仙鶴，羽白似定窯、頂一點丹紅 | 嘎咕、啾啾、咕嚕咕嚕、噗嚕噗嚕、唳 | **松子糖球**（`pine-nut-candy.svg`） | 四步開卷儀式、晨昏報時、黃曆吉時派送、長文導讀 |
| `yaoni` | **窯小猊**<br>*Yao-Ni* | 宋窯雲紋小瑞獸，獅犬混血圓潤體態、配青瓷雲紋圍領 | 汪嗚、嗷嗚、哼唧、嗚哇、呼嚕嚕 | **青瓷小麻糬**（`celadon-mochi.svg`） | 書房守護、硃砂定心落印、情緒陪伴、反內耗降噪 |

### 2.1 九態零閃爍姿勢對照表（`poseSprites`）
`CompanionDockCard.tsx` 於切換靈獸時自動預載該靈獸全 9 種姿勢（`idle` / `happy` / `joke` / `scroll` / `zen` / `sleep` / `celebrate` / `snack` / `blush`），確保每次點擊互動即時切換姿勢零閃爍：
- **摸摸頭** → `happy` 姿勢 + 彈性微躍動畫（每日限 5 次，每次默契 `+2`）
- **餵點心** → `celebrate` 姿勢 + 歡喜跳躍動畫 + 專屬點心 SVG（每日限 3 次，每次默契 `+3`）
- **聽笑話** → `joke` 姿勢 + `giggle-shake` 搖晃動畫（每日限 5 次，每次默契 `+1`）
- **抽一言籤** → `scroll` 姿勢 + 亮卷微跳動畫（每日限 3 次，每次默契 `+2`）
- **此刻心情** → 依 5 種情緒（`energetic` → `celebrate`、`calm` / `anxious` → `zen`、`tired` / `spaceout` → `sleep`）即時切換（每日限 3 次，每次默契 `+1`）

### 2.2 全站儀式角色一致性鎖定表（Zero Species-Swap Matrix）
為徹底杜絕 v11.80 前出現的「起卦是小狐、收尾突變小鶴」等跨物種錯亂，全站所有多步驟儀式強制鎖定單一靈獸：

| 儀式流程 | 鎖定靈獸 | 場景狀態序列（`GenshuMascotScene` / Modal） |
| :--- | :---: | :--- |
| **京房六爻銅錢占卦** | `xuanhu`（玄小狐） | `iching-ready` → `iching-casting` → `iching-complete`（`xuanhu-joy-hop.png` + `happy-spin-hop`） |
| **偉特塔羅洗切揭牌** | `xuanhu`（玄小狐） | `tarot-question` → `tarot-shuffle`（提燈引路） → `tarot-drawn`（星卷揭曉） |
| **四步開卷啟盤儀式** | `shuhe`（樞小鶴） | `onboarding-step1` → `step2` → `step3` → `step4` → `calibrating` → `reveal` |
| **書房定心儀式視窗** | 跟隨使用者當前選定靈獸 | `idle`（`poseSprites.idle`）→ 進行中（`zen` / `yaoni-seal-charge.png`）→ 完成（`poseSprites.happy`） |

---

## 3. 十八組宋窯器物向量圖檔與 600+ 語錄、三靈獨立等級、閒聊話匣與分類小劇場（v11.93–v11.94 升級）

### 3.0 三靈獸獨立等級、45 則閒聊話匣、Lv.1 分類三靈小劇場與撫摸連擊
- **三靈各自獨立等級與被動（`MASCOT_INDIVIDUAL_TIERS`）**：玄小狐（案頭小狐→毒舌茶友→卦象軍師→緋紅秘策→九尾靈契，被動：抽一言籤附帶直斷彩蛋）、樞小鶴（青羽信使→記帳書童→星曆校官→丹頂御史→千年白鶴，被動：定心落印 +1 XP）、窯小猊（爐邊小獸→嗑糖球伴→暖窯招財→青瓷瑞獸→鎮宅金猊，被動：餵點心 +1 XP）。
- **閒聊話匣（45 則主題對話）與 Lv.1 分類「三靈小劇場」（36 齣）**：於 v11.93 移除重複感較高的靈感盲盒，改為更貼近日常陪伴的 45 則靈獸主題對話與 Lv.1 即可暢看的 36 齣分類三靈群聊短劇，並於 v11.94 將 Hero 時辰對話升級為零裁切內嵌語錄卡。
- **撫摸連擊 Combo（x3 / x5）**：3 秒內連點靈獸或「摸摸頭」累積心動連擊，顯示 `combo-heart-seal.svg` 並切換全新 `blush` 姿勢（`xuanhu-blush-combo.png`、`shuhe-sparkle-gift.png`、`yaoni-happy-zoomies.png`）與 24 則連擊隱藏語錄。
- **內建「說明」玩法引導（`study-guide-scroll.svg`）**：陪伴閣右上角提供可展開玩法規則卡片，一目了然展示獨立養成、連擊、閒聊話匣、小劇場與午夜配額。


### 3.1 十二組宋窯器物徽章（`public/mascot/emblems/`）
全組採純平面宋窯配色（汝窯天青、印泥朱砂、溫潤茶金、暖素宣箋）與零外陰影向量工藝，直接整合於定心儀式、靈獸陪伴閣與 20 枚成就徽章：

| 檔名 | 視覺器物 | 整合位置 |
| :--- | :--- | :--- |
| `wooden-fish-celadon.svg` | 青瓷靜心木魚 | `MindSettlingRitualModal`（九響木魚模式中央敲擊核心）、成就「木魚禪音師」 |
| `cinnabar-seal-hanko.svg` | 硃砂定心方印 | `MindSettlingRitualModal`（落印完成核心）、`SettlingAchievementsModal`（近 14 日印曆） |
| `tea-snack-plate.svg` | 宋窯茶點小碟 | 成就「茶酥投餵官」與點心通用視覺 |
| `osmanthus-tea-pastry.svg` | 桂花茶酥（玄小狐專屬） | `CompanionDockCard`（玄小狐「餵點心」專屬圖檔）、成就「御膳點心師」 |
| `pine-nut-candy.svg` | 松子糖球（樞小鶴專屬） | `CompanionDockCard`（樞小鶴「餵點心」專屬圖檔） |
| `celadon-mochi.svg` | 青瓷小麻糬（窯小猊專屬） | `CompanionDockCard`（窯小猊「餵點心」專屬圖檔） |
| `fortune-tube-gold.svg` | 鎏金書房籤筒 | `CompanionDockCard`（抽出一言籤卡片左側徽章）、成就「籤筒藏詩客」 |
| `celadon-lantern.svg` | 青瓷書房掌燈 | `SettlingAchievementsModal`（空狀態插畫與連續／互動類成就徽章） |
| `achievement-medallion.svg` | 鎏金書房成就徽章 | `SettlingAchievementsModal`（標題徽章與「書房日課滿貫」／「千年靈契成」） |
| `incense-censer-celadon.svg` | 宋窯博山香爐 | 成就「半月窯火明」、「深息入靜境」 |
| `celestial-scroll-seal.svg` | 茶金星軌書卷 | 成就「博覽籤詩錄」、「書房脫口秀」 |
| `study-tea-cup.svg` | 汝窯清茶盞 | 成就「心緒紀錄官」、「揉毛大宗師」 |

### 3.2 語錄、笑話、時辰問候與一言籤資料庫（`src/lib/mascot/mascotCompanionBank.ts`）
- **命理冷知識與輕鬆笑話（`MASCOT_JOKES_AND_ABSURD`）**：共 **150 則**（每隻靈獸 50 則），融合東西方命理雙關與日常冷笑話，100% 帶物種語助詞。
- **摸摸頭反應（`MASCOT_PET_REACTIONS`）**：共 **54 句**（每隻靈獸 18 句）。
- **餵點心反應（`MASCOT_SNACK_REACTIONS`）**：共 **60 句**（每隻靈獸 20 句），對應專屬茶點名稱。
- **每日額滿溫柔反應（`MASCOT_QUOTA_FULL_LINES`）**：共 **30 句**（3 靈獸 × 5 種互動 × 2 句），額度滿時以可愛語氣相約明日再續。
- **四時辰問候語錄（`MASCOT_SHICHEN_WHISPERS`）**：共 **36 句**（3 靈獸 × 晨光／午間／傍晚／靜夜 4 時段 × 3 句），由 `resolveShichenPeriod()` 自動依系統時間切換並以零裁切內嵌語錄卡呈現。
- **五心情共鳴（`MASCOT_MOOD_RESPONSES`）**：共 **45 句**（5 種心情 × 3 隻靈獸 × 3 句）。
- **定心完成鼓勵（`MASCOT_SETTLE_PRAISE`）**：共 **24 句**（每隻靈獸 8 句）。
- **全站戳戳閒聊（`MASCOT_POKE_BANTER`）**：共 **60 句**（每隻靈獸 20 句）。
- **書房一言籤（`STUDY_FORTUNE_SLIPS`）**：共 **48 支**（涵蓋大吉、上吉、中吉、小確幸、偷閒吉，附古典詩句與白話日常小提示）。
- **三靈小劇場（`TRIO_SKIT_DIALOGUES`，Lv.1 解鎖）**：共 **36 齣**三靈獸分類群聊短劇（支援主題篩選與即時切換）。
- **專屬才藝演出（`MASCOT_SIGNATURE_TRICKS`，Lv.3 解鎖）**：共 **18 句**（每隻靈獸 6 句，搭配 `xuanhu-fan-twirl.png`、`shuhe-bell-dance.png`、`yaoni-lucky-roll.png`）。
- **靈獸親批御守錦囊（`MASCOT_BLESSING_TALISMANS`，Lv.4 解鎖）**：共 **18 則**（每隻靈獸 6 則，含行動錦囊與微動作）。
- **千年靈契私房話（`MASCOT_LEVEL_FIVE_WHISPERS`，Lv.5 解鎖）**：共 **15 封**走心長信（每隻靈獸 5 封）。
- **靈獸默契五階解鎖曲線（`COMPANION_BOND_TIERS`）**：
  - `Lv.1 初識書友 (0 XP)`：9 態姿勢預載、專屬點心動作、基礎每日配額（48 XP／日）。
  - `Lv.2 案頭知己 (20 XP)`：解鎖「三靈小劇場」與檔案進階卷宗（小小地雷＋三靈互評吐槽）。
  - `Lv.3 靈犀伴讀 (60 XP)`：解鎖「專屬才藝秀」全新 3 款圖檔與編舞動畫，摸頭／點心／笑話每日配額各 +1（54 XP／日）。
  - `Lv.4 玄樞摯友 (140 XP)`：解鎖「靈獸親批御守錦囊」與頭像「宋窯旋轉星軌光環」。
  - `Lv.5 千年靈契 (300 XP)`：解鎖「千年靈契私房話」、陪伴閣「千年靈契印」稱號，抽籤／心情／定心每日配額再 +1（62 XP／日）。

---

## 4. 每日互動次數限制、沉浸式定心儀式與 20 枚成就系統

### 4.1 每日互動次數限制與默契配額（`DAILY_INTERACTION_LIMITS`）
每日配額於本機午夜自動重置（以 `YYYY-MM-DD` 為鍵），避免單日連點刷分並建立溫和節奏：

| 互動項目 | 每日計分上限 | 單次默契 XP | 每日最高 XP | 達上限後行為 |
| :--- | :---: | :---: | :---: | :--- |
| **摸摸頭 (`pet`)** | 5 次 | +2 | 10 | 不扣分、不生硬封鎖，改播靈獸「被揉鬆軟明天再續」可愛額滿台詞 |
| **餵點心 (`snack`)** | 3 次 | +3 | 9 | 改播靈獸「拍肚皮吃飽啦」額滿台詞 |
| **聽笑話 (`joke`)** | 5 次 | +1 | 5 | 改播靈獸「笑話庫已見底、明天補貨」額滿台詞 |
| **抽一言籤 (`slip`)** | 3 次 | +2 | 6 | 改播靈獸「今日三支籤已足、細細體會」額滿台詞 |
| **此刻心情 (`mood`)** | 3 次 | +1 | 3 | 改播靈獸「今日心緒皆已收好」額滿台詞 |
| **定心儀式 (`ritualXp`)** | 3 次計分 | +5 | 15 | **可無限次繼續練習與記錄打卡**，僅第 4 次起不再累加當日默契值 |
| **每日合計上限 (`MAX_DAILY_BOND_XP`)** | — | — | **48 XP** | 達成單日五項皆完成至少 1 次即計入「書房日課滿貫」成就 |

### 4.2 三模式定心儀式（`MindSettlingRitualModal.tsx`）
1. **三息定心（`quick-breath`）**：3 輪 × `4-2-4` 秒呼吸引導（30 秒），適合日常快速降噪。
2. **深沉歸息（`deep-breath`）**：4 輪 × `4-4-6` 秒深呼吸（56 秒），適合焦慮或睡前安神。
3. **靜心木魚（`wooden-fish`）**：9 響手動敲擊青瓷木魚，每響浮現一字書法靜心字（`靜、緩、定、明、安、息、清、順、圓`）與青瓷擴散波紋。
4. **純 Web Audio API 合成清音**：零外部音訊檔，即時合成空靈木魚敲擊聲（520→390Hz 雙泛音）、呼吸轉場 432Hz 輕音與完成頌缽和聲（396Hz + 594Hz），並支援一鍵靜音切換與觸覺震動回饋。

### 4.3 本機持久化 Schema（`localStorage` 契約）
所有鍵值由 `AppHomeClient.tsx` 與 `src/lib/mascot/companionAchievements.ts` 統一維護，不得任意變更鍵名以確保既有使用者資料無縫升級：

| localStorage Key | 型別與用途 |
| :--- | :--- |
| `genshu_active_mascot_v1` | `"xuanhu" \| "shuhe" \| "yaoni"` — 當前陪伴靈獸選擇 |
| `genshu_companion_bond_xp_v1` | `number` — 累計靈獸默契值 |
| `genshu_daily_seal_streak_v1` | `{ lastDate: string; count: number }` — 舊版相容連續天數紀錄 |
| `genshu_daily_attune_<YYYY-MM-DD>` | `"1"` — 當日是否已完成定心落印 |
| `genshu_settling_log_v1` | `SettlingCheckinEntry[]`（上限保留最新 180 筆）— 完整定心打卡時間、模式與陪伴靈獸日誌 |
| `genshu_companion_stats_v1` | `CompanionInteractionStats` — 累計摸頭、餵點心、聽笑話、抽籤、心情、木魚／深息次數、日課滿貫天數與已互動靈獸集合 |
| `genshu_companion_daily_quota_v1` | `DailyCompanionQuota` — 當日各互動剩餘配額、今日已獲默契與日課滿貫標記（跨日自動歸零） |
| `genshu_unlocked_achievements_v1` | `string[]` — 已解鎖成就 ID 清單（用於即時比對新解鎖項目並彈出慶祝提示） |

### 4.4 二十枚書房成就全覽（4 大分類，`COMPANION_ACHIEVEMENTS`）

| 分類 | 成就 ID | 徽章名稱 | 解鎖條件 |
| :--- | :--- | :--- | :--- |
| **定心打卡** | `first_seal` | 初落定心印 | 累計完成 1 次書房定心儀式 |
| **定心打卡** | `streak_3` | 三日靜心流 | 連續 3 天完成定心打卡 |
| **定心打卡** | `streak_7` | 七日青瓷燈 | 連續 7 天完成定心打卡 |
| **定心打卡** | `streak_14` | 半月窯火明 | 連續 14 天完成定心打卡 |
| **定心打卡** | `wooden_fish_3` | 木魚禪音師 | 完成 3 次「靜心敲木魚」九響儀式 |
| **定心打卡** | `deep_breath_5` | 深息入靜境 | 完成 5 次「深沉歸息」呼吸引導 |
| **靈獸互動** | `pet_5` | 靈獸順毛手 | 摸摸頭累計 5 次 |
| **靈獸互動** | `pet_20` | 揉毛大宗師 | 摸摸頭累計 20 次 |
| **靈獸互動** | `snack_3` | 茶酥投餵官 | 餵靈獸專屬點心累計 3 次 |
| **靈獸互動** | `snack_10` | 御膳點心師 | 餵靈獸專屬點心累計 10 次 |
| **靈獸互動** | `joke_5` | 書房笑點王 | 聽靈獸講笑話累計 5 次 |
| **靈獸互動** | `joke_15` | 書房脫口秀 | 聽靈獸講笑話累計 15 次 |
| **靈獸互動** | `all_three_mascots` | 三靈全制霸 | 先後與玄小狐、樞小鶴、窯小猊皆互動過 |
| **書房雅趣** | `slip_5` | 籤筒藏詩客 | 抽出 5 支書房一言籤 |
| **書房雅趣** | `slip_15` | 博覽籤詩錄 | 抽出 15 支書房一言籤 |
| **書房雅趣** | `mood_5` | 心緒紀錄官 | 分享此刻心情累計 5 次 |
| **養成里程碑** | `ritual_10` | 十回歸息者 | 累計完成 10 次書房定心儀式 |
| **養成里程碑** | `daily_full_day` | 書房日課滿貫 | 單日完成摸頭、點心、笑話、抽籤與定心儀式各至少 1 次 |
| **養成里程碑** | `bond_lv3` | 靈犀伴讀契 | 靈獸默契值累積達 60（升級至 Lv.3 靈犀伴讀） |
| **養成里程碑** | `bond_lv5` | 千年靈契成 | 靈獸默契值累積達 300（滿級 Lv.5 千年靈契） |

---

## 7. 跨頁同步、出現位置配置與介面減法規範（v12.110 – v12.115）

1. **單一主角配置（消除 `/home` 雙重靈獸衝突）**：`/home` 由 `CompanionDockCard`（錨點 `#spirit-sanctuary`）擔任唯一主要靈獸互動席，搭配 Hero 區同步顯示當值靈獸；`DailyBriefingCard.tsx` 移除重複靈獸插畫，改為低干擾羅盤印章徽記。
2. **跨頁選擇即時同步**：`GenshuMascotScene.tsx` 支援 `preferredMascot?: MascotId`；`AppHomeClient.tsx` 切換靈獸時同步寫入 `genshu_active_mascot_v1` 並派發 `genshu:mascot-sync` 自訂事件。
3. **活盤實驗室低干擾陪伴條（`LivingChartSpiritStrip.tsx`）**：掛載於 `/living-chart` 頁尾導覽內，依四大階段（`radar` / `pulse` / `checkup` / `explore`）提供對應陪伴語、持久化收合狀態（`genshu_living_spirit_collapsed_v1`）與返回 `/home#spirit-sanctuary` 連結。
4. **對話介面減法紀律**：按鈕與小劇場卡片禁止露出內部題庫／對話數量（如 `45 則`、`36 齣`、`第 X/36 齣`）或心情剩餘配額分數，讓對話氣泡與陪伴感維持清爽直覺。
5. **書房陪伴語氣定調（v12.119）**：與主站冷靜俐落的當代編輯分析語氣互補，靈獸系統透過台詞自然呈現**可愛、機智、略帶冷幽默的溫暖陪伴**，精準點破日常小劇場並給予零壓力的心理接住；前台介面與品牌頁嚴禁出現「無厘頭」「反差萌」「搞笑」等後台自貼標籤（見 `docs/BRAND_VOICE_AND_TONE.md` §1、§3）。

## 7. v12.228 塔羅專屬動作擴充與獨立版 GENSHU | TAROT 整合
- 新增 3 張 `256×256` 透明塔羅動作圖檔（`shuhe-tarot-reading.png`、`xuanhu-tarot-shuffle.png`、`yaoni-tarot-cheer.png`），全庫達 **57 張 PNG（100% 掛接零閒置）**。
- 擴充 `MascotPoseKey`（新增 `trick` 與 `tarot`）並註冊 9 組新場景，將原先未使用的 7 張才藝與三視圖圖檔全數接通至互動場景與 `CompanionDockCard`。
- 新增 `src/features/tarot/components/TarotMascotCompanion.tsx` 並掛載於 `TarotAppShell.tsx`，與主站同步靈獸選擇並支援五分頁情境伴讀與收合。
