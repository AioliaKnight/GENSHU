"use client";

import React from "react";
import { ArrowUpRight, Compass, Layers, Scale, ShieldAlert } from "lucide-react";
import type { TabKey } from "@/components/layout/MobileBottomNav";

interface RelatedLinkItem {
  target: TabKey;
  title: string;
  badge: string;
  reason: string;
}

interface ModuleRelationSpec {
  eyebrow: string;
  comparisonTitle: string;
  comparisonNote: string;
  /** Peak-End protective takeaway (Loss Aversion): one concrete blind spot to avoid */
  guardrail?: string;
  links: RelatedLinkItem[];
}

const DEFAULT_GUARDRAIL: Partial<Record<TabKey, string>> = {
  overview: "只看單一高分容易過度樂觀；先點「東西論證」確認矛盾修煉題，能避開一半以上的決策盲區。",
  cross: "東強西弱或西強東弱代表「外在機會與內在節奏錯位」，切忌硬衝——先回對應原典核對喜用與行運。",
  personal: "六大領域切忌同時全面開戰；每次只鎖定 1 條防踩雷紅線執行 30 天，最能守住既有成果。",
  "living-chart": "活盤校準紀錄保存在本機，偶爾漏打 1 天不會歸零；連續微調 7 天後就能看出真實個人波峰。",
  bazi: "切勿只憑單一神煞或身強身弱標籤下定論；務必合參調候與通關用神，避免補錯五行反增耗損。",
  ziwei: "看到流年化忌先別慌——化忌標示「最該守住的破口」，提早設下邊界反而能化危機為穩健資產。",
  natal: "刑沖相位是成長張力源頭而非宿命懲罰；搭配人類圖內在權威確認行動時機，能大幅減少內耗。",
  humandesign: "非我警訊（挫敗／苦澀／憤怒／失望）是最早的止損訊號；出現時先暫停承諾，比事後補救省力十倍。",
  kabbalah: "路徑失衡時容易陷入單柱偏執；對照三柱平衡能避免在衝動或過度壓抑中錯失關鍵轉機。",
  tarot: "同一件事短時間反覆重抽容易被焦慮干擾；先落地執行首抽提醒，滿一週再回頭覆盤最準。",
  runes: "逆位符文提醒「能量受阻需要改道」，強行硬碰只會耗損資源，先處理阻礙根源再推進。",
  iching: "易經重「時位」：潛龍勿用時盲目出頭最易受損，先看清當前爻位再決定進退。",
  liuyao: "旬空代表條件尚未成熟，切忌在條件落空時貿然簽約或大額投入，等出空應期再出手最穩。",
  kline: "築底年最忌槓桿擴張與情緒換軌；在低谷期練功蓄勢，才能在主升段來臨時完整吃到紅利。",
  timing: "「宜低調」日把關鍵簽約與高風險談判往後延 1～2 天，就能低成本避開可預見的溝通摩擦。",
  compat: "低分合盤的風險不在「不適合」，而在「沒事先講清楚分工邊界」；提早寫下協作協議即可防損。",
  tools: "風水與奇門佈局貴在減法與整潔；先移除煞氣雜物與壓迫動線，效果遠勝堆疊過多開運物。",
  crystal: "配戴礦石重在呼應本命喜用與日常覺察，切忌同時混戴過多相沖五行反而分散專注力。",
  bindrune: "合體符印建議精簡在 2～3 枚核心符文內，意圖越單一清晰，越能成為有效的日常行動錨點。",
  naming: "命名切忌只追單一五格吉數而忽略八字喜用與生肖字根；四維均衡才能避免顧此失彼。",
  face: "「七相」屬於後天動態回饋系統，切忌憑單一部位比例或暫時氣色下宿命定論；先觀神氣與睡眠節律，再合參八字喜用與大運。",
};

export const MODULE_RELATIONS: Record<TabKey, ModuleRelationSpec> = {
  overview: {
    eyebrow: "同源互參・由總論切入深層檢驗",
    comparisonTitle: "總覽決策路徑：先看原廠總論，再驗證東西異同與人生六大領域",
    comparisonNote:
      "原廠總論整合十脈核心結論；若想看東方（八字／紫微）與西方（星盤／人類圖）在哪些維度一致或互相拉扯，建議接著看「東西論證」與「人生專論」。",
    links: [
      { target: "cross", title: "東西論證", badge: "6×10 矩陣", reason: "檢視東西十脈的共識高分區與矛盾修煉題" },
      { target: "personal", title: "人生專論", badge: "六大領域", reason: "展開性格、事業、財富、感情、健康、人脈行動清單" },
      { target: "kline", title: "運勢 K 線", badge: "45 年趨勢", reason: "把今年定位放進整個人生十年大運座標裡看" },
    ],
  },
  cross: {
    eyebrow: "交叉核對・深入單一命理原典",
    comparisonTitle: "東西十脈互補邏輯：東方重「氣候與人事事件」，西方重「心理動機與能量機制」",
    comparisonNote:
      "若矩陣中出現東強西弱或西強東弱，代表你的外在環境節奏與內在心理需求存在落差，可點擊下方對應系統查看細部原典依據。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "東方氣候", reason: "核對四參合喜用神與原局五行流通結構" },
      { target: "ziwei", title: "紫微斗數", badge: "東方人事", reason: "查十二宮三方四正與流年四化飛星觸發點" },
      { target: "natal", title: "西洋星盤", badge: "西方心理", reason: "檢視本命行星相位、水逆雷達與吠陀大運" },
    ],
  },
  personal: {
    eyebrow: "專論落地・從本命延伸至關係與決策",
    comparisonTitle: "靜態本命 × 動態實戰：看懂個人規格後，直接對照時間軸與人際互動",
    comparisonNote:
      "人生專論聚焦你自己的六大領域操作手冊；若涉及特定伴侶／合夥人或當下單一難題，建議搭配「雙人合盤」與「即時占決」雙重驗證。",
    links: [
      { target: "compat", title: "雙人合盤", badge: "三脈配對", reason: "把本命喜用神與夫妻宮實際帶入雙人五行與比較盤" },
      { target: "kline", title: "運勢 K 線", badge: "時間窗口", reason: "對齊黃金十年大運與年度高低起伏波段" },
      { target: "tarot", title: "偉特塔羅", badge: "當下覺察", reason: "針對眼前的單一事業或感情抉擇抽牌深探" },
    ],
  },
  "living-chart": {
    eyebrow: "活盤互參・由貝氏校準回到原典與時間軸",
    comparisonTitle: "靜態先驗 × 動態活盤：校準完 6D 行為向量後，直接對照十脈原典與未來波段",
    comparisonNote:
      "活盤實驗室透過現代心理量表與里程碑日誌找出與你共振度最高的體系，並標記天性與後天落差；可點擊下方進入對應原典或檢視長期趨勢。",
    links: [
      { target: "cross", title: "東西論證", badge: "6×10 矩陣", reason: "核對十脈先天共識分數與東西體系分歧點" },
      { target: "kline", title: "運勢 K 線", badge: "宏觀週期", reason: "對照雙軌時間場中的十年大運與流年節奏" },
      { target: "personal", title: "人生專論", badge: "行動手冊", reason: "將活盤校準後的盲點護欄落實到六大生活領域" },
    ],
  },
  bazi: {
    eyebrow: "東方雙核互參・氣候結構 × 宮位人事",
    comparisonTitle: "八字 vs 紫微：八字看「五行強弱與大運氣候」，紫微看「十二宮人事細節」",
    comparisonNote:
      "八字四參合定出你的喜用五行與人生大運節奏，紫微斗數則補齊具體事件發生的宮位（官祿、財帛、夫妻、田宅），兩者交叉比對準確度最高。",
    links: [
      { target: "ziwei", title: "紫微斗數", badge: "宮位互參", reason: "對照八字格局與紫微命遷財官四化飛星" },
      { target: "kline", title: "運勢 K 線", badge: "大運走勢", reason: "將八字大運流年化為 45 年視覺化趨勢曲線" },
      { target: "naming", title: "命名工坊", badge: "取名改名", reason: "替新生兒取名或測試個人改名／藝名的康熙五格與喜用契合" },
    ],
  },
  ziwei: {
    eyebrow: "東方雙核互參・十二宮星曜 × 五行調候",
    comparisonTitle: "紫微 vs 八字：紫微精於「人際宮位與四化引動」，八字精於「五行平衡與體質」",
    comparisonNote:
      "紫微流年化忌或疊沖宮位能精準點出壓力來源；回到八字確認喜用調候，或前往雙人合盤檢視紫微四化互飛，可快速找到化解路徑。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "五行底盤", reason: "從四參合喜用神與窮通調候確認整體承載力" },
      { target: "compat", title: "雙人合盤", badge: "四化互飛", reason: "檢視你與伴侶／合夥人的紫微四化互飛影響" },
      { target: "cross", title: "東西論證", badge: "跨脈對照", reason: "比對紫微宮位訊號與西洋星盤是否同頻共振" },
    ],
  },
  natal: {
    eyebrow: "西方星曆互參・心理原型 × 身體決策機制",
    comparisonTitle: "西洋星盤 vs 人類圖：星盤看「行星性格與流年行運」，人類圖看「身體決策開關」",
    comparisonNote:
      "西洋星盤（含七政四餘、ACG 地理占星與印度吠陀）描繪你的心理動機與天時行運；人類圖則以同一套 NASA 星曆精算你的類型、策略與內在權威。",
    links: [
      { target: "humandesign", title: "人類圖", badge: "同源星曆", reason: "用同一出生星曆解碼 64 閘門與身體決策權威" },
      { target: "tarot", title: "偉特塔羅", badge: "原型共鳴", reason: "對照本命太陽／月亮與塔羅靈魂牌、卡巴拉路徑" },
      { target: "cross", title: "東西論證", badge: "東西對照", reason: "看星盤天頂與八字官祿格局是否指向同一賽道" },
    ],
  },
  humandesign: {
    eyebrow: "西方星曆互參・能量藍圖 × 原型覺察",
    comparisonTitle: "人類圖 vs 西洋星盤：人類圖給出「何時該回應／等待」，星盤指出「舞台與領域」",
    comparisonNote:
      "人類圖強調去制約與回歸內在權威；若想了解這套能量在具體流年、地理方位或人際相處上如何顯化，可搭配西洋星盤與人生專論交叉閱讀。",
    links: [
      { target: "natal", title: "西洋星盤", badge: "星盤全貌", reason: "檢視行星相位、水星逆行雷達與 ACG 地理優勢區" },
      { target: "personal", title: "人生專論", badge: "日常實踐", reason: "看內在權威與非我警訊如何落地於事業與感情" },
      { target: "cross", title: "東西論證", badge: "十脈合參", reason: "比對人類圖通道天賦與東方八字紫微的共通強項" },
    ],
  },
  kabbalah: {
    eyebrow: "卡巴拉與東西星曆互參・十質點 × 塔羅 22 路徑",
    comparisonTitle: "生命之樹 vs 塔羅與星盤：星盤定「行星座標」、生命之樹顯「意識進化地圖」、塔羅映「當下路徑」",
    comparisonNote:
      "卡巴拉生命之樹（Etz Chaim）以 10 質點與 22 條希伯來路徑貫通西洋星盤行星與 78 張偉特塔羅；可隨時切換至偉特塔羅抽新牌陣並即時投影回本頁 3D 星圖。",
    links: [
      { target: "tarot", title: "偉特塔羅", badge: "即時投影", reason: "抽出新塔羅牌陣並直接於生命之樹展開三柱四界解碼" },
      { target: "natal", title: "西洋星盤", badge: "行星同源", reason: "檢視映射至十質點的 NASA 本命行星相位與宮位" },
      { target: "humandesign", title: "人類圖", badge: "能量藍圖", reason: "將生命之樹三柱結構與人類圖能量中心交叉對照" },
    ],
  },
  tarot: {
    eyebrow: "三大占決互參・塔羅 × 盧恩 × 六爻比較",
    comparisonTitle: "該用塔羅、盧恩還是六爻？心理脈絡選塔羅、直覺核心選盧恩、是非應期選六爻",
    comparisonNote:
      "偉特塔羅（78 張實圖＋3D 卡巴拉）擅長拆解關係心理、潛意識阻礙與多層次局勢；若想用更精煉的北歐直覺符文或東方易理吉凶交叉印證同一題，可直接切換下方獨立工具。",
    links: [
      { target: "runes", title: "盧恩符文", badge: "北歐直覺", reason: "獨立 24 古弗薩克符文占卜、合體盧恩與水晶手鍊" },
      { target: "liuyao", title: "六爻占決", badge: "東方吉凶", reason: "用京房六爻納甲與大六壬三傳檢驗明確成敗與應期時間" },
      { target: "kabbalah", title: "生命之樹", badge: "卡巴拉投影", reason: "把抽出的牌陣投影到獨立 3D 生命之樹並查 Liber 777 原典" },
    ],
  },
  runes: {
    eyebrow: "三大占決與命理小工具互參・盧恩 × 符印鎖屏 × 開運水晶",
    comparisonTitle: "盧恩符文 vs 符印鎖屏：盧恩專精「24 古符占卜與生命靈數」，符印鎖屏專精「合體盧恩刺青與手機桌布」",
    comparisonNote:
      "抽完古弗薩克符文確認行動方向後，可前往「符印鎖屏」將守護符文製成專屬刺青線稿或手機鎖屏，或到「開運水晶」客製五行礦石手串。",
    links: [
      { target: "bindrune", title: "符印鎖屏", badge: "合體盧恩", reason: "將本命半月符與守護符文合成刺青線稿與高解析手機鎖屏" },
      { target: "crystal", title: "開運水晶", badge: "五行手串", reason: "依八字喜用神與符文吊墜客製 15 種天然礦石開運手串" },
      { target: "tarot", title: "偉特塔羅", badge: "細節脈絡", reason: "以 78 張牌陣與榮格原型展開更細膩的局勢分析" },
    ],
  },
  iching: {
    eyebrow: "東方易理與實戰占決互參・八卦全典 × 六爻納甲 × 風水方位",
    comparisonTitle: "易經八卦全典 vs 六爻占決：八卦全典專精「先後天體用、64 卦十翼與變爻結構」，六爻占決專精「六親六神與事件應期」",
    comparisonNote:
      "在「易經八卦」查完 64 卦卦辭、序卦名爻、六爻變爻與梅花體用後，可直接一鍵把六爻帶入「六爻占決」排京房納甲盤，或結合「奇門風水」落實後天八卦空間方位。",
    links: [
      { target: "liuyao", title: "六爻占決", badge: "無縫納甲", reason: "承接六爻與變爻，直接排京房六親、六神、伏神與大六壬三傳" },
      { target: "tools", title: "奇門風水", badge: "後天方位", reason: "把文王後天八卦落實到陽宅八宅與九宮飛星佈局" },
      { target: "kabbalah", title: "生命之樹", badge: "東西易理", reason: "對照《Liber 777》易經 64 卦與卡巴拉十質點跨文化對應" },
    ],
  },
  liuyao: {
    eyebrow: "東方占決與原典互參・六爻納甲 × 易經全典 × 奇門策略",
    comparisonTitle: "六爻占決 vs 易經八卦：六爻看「單一事件六親用神與應期」，易經八卦看「十翼原典、名爻心解與當位正應」",
    comparisonNote:
      "起完京房六爻或大六壬課後，可隨時一鍵跳回「易經八卦」詳讀本卦與之卦的完整十翼、序卦傳與名爻原典；或前往「奇門風水」挑選有利談判方位。",
    links: [
      { target: "iching", title: "易經八卦", badge: "原典詳讀", reason: "詳讀本卦／之卦 64 卦十翼原典、代表名爻、當位結構與八卦羅盤" },
      { target: "tools", title: "奇門風水", badge: "時空策略", reason: "排奇門遁甲 81 格與九宮飛星，找最佳談判與行動方位" },
      { target: "tarot", title: "偉特塔羅", badge: "心理互參", reason: "補充事件背後的雙方心理狀態與潛在盲點" },
    ],
  },
  kline: {
    eyebrow: "時間軸與決策互參・長線十年 × 短期擇吉",
    comparisonTitle: "運勢 K 線 vs 專屬擇吉：K 線看「45 年宏觀主升段與築底期」，擇吉看「7～14 日精準行動日」",
    comparisonNote:
      "先從 45 年 K 線確認目前處於擴張年還是蓄勢年，再前往「專屬擇吉」鎖定本週最佳簽約或發表吉日吉時，或回到「八字姓名」核對大運干支。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "7～14 日擇吉", reason: "依個人喜用神加權挑出期間黃金日與每日三個行動吉時" },
      { target: "bazi", title: "八字姓名", badge: "大運原典", reason: "深入檢視各步大運干支與四參合喜忌交互作用" },
      { target: "personal", title: "人生專論", badge: "流月節奏", reason: "對照今年 12 流月進攻月與風控守成月清單" },
    ],
  },
  timing: {
    eyebrow: "天時與空間互參・個人擇吉 × 大運趨勢 × 方位佈局",
    comparisonTitle: "專屬擇吉 vs 運勢 K 線與奇門風水：K 線定「年度大勢」、擇吉選「日課吉時」、奇門定「有利方位」",
    comparisonNote:
      "挑出最適合簽約、開業或出行的黃金日與吉時後，可搭配「奇門風水」確認當日談判方位，或結合「雙人合盤」檢視合作對象的適配度。",
    links: [
      { target: "kline", title: "運勢 K 線", badge: "45 年大勢", reason: "確認所選日期所處的年度流年與十年大運格局" },
      { target: "tools", title: "奇門風水", badge: "方位配合", reason: "以奇門遁甲 81 格與九宮飛星搭配吉時選定行動方位" },
      { target: "compat", title: "雙人合盤", badge: "合夥適配", reason: "簽約或重要合作前先核對雙方三脈五行與四化互補" },
    ],
  },
  compat: {
    eyebrow: "關係與空間互參・三脈合盤 × 擇吉簽約 × 陽宅共居",
    comparisonTitle: "三脈雙人合盤：融合「八字五行互補 × 紫微四化互飛 × 西洋比較盤」交叉評分",
    comparisonNote:
      "涵蓋伴侶、事業與全維度三視角比對；若雙方準備簽約合夥、求婚或同居設辦公室，可接著至「專屬擇吉」挑好日子，或至「奇門風水」核對空間方位。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "簽約約會日", reason: "為雙方簽約、見面或重要推進挑出個人化吉日吉時" },
      { target: "tools", title: "奇門風水", badge: "共居方位", reason: "檢視居家九宮飛星、陽宅卦象與辦公室吉方" },
      { target: "personal", title: "人生專論", badge: "關係原型", reason: "回看個人「親密關係與長期相處協議」專論" },
    ],
  },
  tools: {
    eyebrow: "空間與局勢互參・風水羅盤 × 專屬擇吉 × 奇門 81 格",
    comparisonTitle: "奇門風水：玄空九宮飛星羅盤 × 易經陽宅卦象 × 奇門遁甲 81 格",
    comparisonNote:
      "聚焦空間方位與時局策略；若需挑選搬家、簽約或入宅的個人化吉日吉時，可搭配「專屬擇吉」交叉參照。",
    links: [
      { target: "timing", title: "專屬擇吉", badge: "日課吉時", reason: "以喜用神加權黃曆篩選出最適合入宅、出行與開市的吉日" },
      { target: "compat", title: "雙人合盤", badge: "三脈合盤", reason: "八字、紫微飛星與西洋比較盤交叉評分" },
      { target: "liuyao", title: "六爻占決", badge: "一事一占", reason: "針對搬家、裝修或談判成敗起京房六爻納甲或大六壬課" },
    ],
  },
  crystal: {
    eyebrow: "命理小工具互參・五行水晶 × 符印鎖屏 × 八字喜用",
    comparisonTitle: "開運水晶工坊：將八字喜用五行化為日常隨身配戴的礦石能量配置",
    comparisonNote:
      "配珠方案自動對齊你的八字四參合喜用神與偏弱五行；可搭配「符印鎖屏」生成與吊墜呼應的專屬手機開運桌布，或至「奇門風水」佈局居家方位。",
    links: [
      { target: "bindrune", title: "符印鎖屏", badge: "同頻符印", reason: "設計與水晶吊墜呼應的個人化合體盧恩刺青與手機鎖屏" },
      { target: "bazi", title: "八字姓名", badge: "喜用依據", reason: "核對水晶手串所採用的四參合喜用五行與調候建議" },
      { target: "tools", title: "奇門風水", badge: "空間補運", reason: "將同一套喜用五行延伸至居家與辦公桌九宮方位" },
    ],
  },
  bindrune: {
    eyebrow: "命理小工具互參・合體盧恩 × 開運水晶 × 盧恩占卜",
    comparisonTitle: "符印鎖屏工坊：融合北歐 Bandrúnir 共柱符文與東方八字喜用的隨身視覺護符",
    comparisonNote:
      "製作完成專屬合體盧恩刺青線稿或手機鎖屏後，可搭配「開運水晶」客製同主題五行礦石手串，或回到「盧恩符文」查閱 24 枚古符原典。",
    links: [
      { target: "crystal", title: "開運水晶", badge: "五行手串", reason: "搭配同一套喜用五行與符文吊墜客製實體礦石手串" },
      { target: "runes", title: "盧恩符文", badge: "符文原典", reason: "查閱 24 枚古弗薩克符文古詩原意或進行三石神諭占卜" },
      { target: "bazi", title: "八字姓名", badge: "喜用校準", reason: "檢視符印五行配色所對齊的四參合喜用神" },
    ],
  },
  naming: {
    eyebrow: "命名與命理互參・新生兒取名 × 八字喜用 × 專屬擇吉",
    comparisonTitle: "命名工坊 vs 八字姓名：八字頁看「本人先天格局與現名合參」，命名工坊專精「新生兒取名、改名測試與多組候選評比」",
    comparisonNote:
      "選定寶寶或改名候選名單後，若準備辦理戶政登記、報戶口或正式啟用新名／藝名，可前往「專屬擇吉」挑出最佳良辰吉日。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "本命合參", reason: "檢視本人四柱原局、五行通關與現有本命姓名對照" },
      { target: "timing", title: "專屬擇吉", badge: "報戶口擇日", reason: "挑出最適合新生兒報戶口或正式更名啟用的吉日吉時" },
      { target: "crystal", title: "開運水晶", badge: "五行補運", reason: "搭配八字喜用挑選對應五行的隨身開運水晶手串" },
    ],
  },
  face: {
    eyebrow: "七階命運框架互參・七相觀氣 × 一命八字 × 二運紫微",
    comparisonTitle: "面相觀氣工坊：將「七相」納入玄樞七階哲學，以本機三停量測與《冰鑑》神骨氣色輔助自我覺察",
    comparisonNote:
      "傳統五術講究「一命二運三風水，四積陰德五讀書，六名七相」：面相反映近年作息、心境與社交第一印象，與八字（命）及紫微（運）合參最能看清當下該修補的節律。",
    links: [
      { target: "bazi", title: "八字姓名", badge: "一命定軸", reason: "核對面相氣色處方所對齊的八字喜用五行與調候建議" },
      { target: "ziwei", title: "紫微斗數", badge: "二運流年", reason: "對照面相三停流年區位與紫微大限、流年十二宮走勢" },
      { target: "living-chart", title: "活盤校準", badge: "動態回饋", reason: "將每日精力與神氣觀察記錄進貝葉斯活盤模型持續校準" },
    ],
  },
};

interface RelatedModulesStripProps {
  activeTab: TabKey;
  onNavigate: (tab: TabKey) => void;
}

/**
 * GENSHU Cross-Module Related Navigation & Comparison Strip
 * Provides contextual comparison cues and 1-click cross-links between related systems
 * after separating independent tools (e.g. Tarot vs Runes, Compat vs FengShui/Qimen).
 */
export function RelatedModulesStrip({ activeTab, onNavigate }: RelatedModulesStripProps) {
  const spec = MODULE_RELATIONS[activeTab];
  if (!spec) return null;

  return (
    <section
      aria-label="相關系統導覽與比較"
      className="surface-card rounded-xl border border-[var(--border-subtle)] p-3.5 sm:p-5 space-y-3 sm:space-y-3.5 mt-5 sm:mt-6 no-print"
    >
      <div className="space-y-1 pb-2 sm:pb-2.5 border-b border-[var(--border-subtle)]/75">
        <h3 className="font-serif-editorial font-bold text-[14px] sm:text-base text-[var(--text-main)] leading-snug">
          <span className="sm:hidden">延伸閱讀與下一步建議</span>
          <span className="hidden sm:inline">{spec.comparisonTitle}</span>
        </h3>
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono tracking-[0.06em] text-[var(--text-muted)]">
          <Scale className="w-3 h-3 tone-brand shrink-0" />
          <span>{spec.eyebrow}</span>
        </div>
      </div>

      {/* Peak-End Protective Takeaway (Ethical Loss-Aversion Guardrail) */}
      {(spec.guardrail || DEFAULT_GUARDRAIL[activeTab]) && (
        <div className="reading-well-accent rounded-lg px-3 py-2 sm:px-3.5 sm:py-2.5 text-[12px] sm:text-[13px] leading-[1.68] sm:leading-[1.74] flex items-start gap-2 sm:gap-2.5">
          <ShieldAlert className="w-4 h-4 tone-brand shrink-0 mt-0.5" />
          <div className="space-y-0.5 min-w-0">
            <span className="font-semibold text-[var(--text-main)] mr-1">本卷提醒：</span>
            <span className="text-[var(--text-secondary)]">
              {spec.guardrail || DEFAULT_GUARDRAIL[activeTab]}
            </span>
          </div>
        </div>
      )}

      <p className="hidden sm:block text-[12.5px] leading-[1.72] text-[var(--text-muted)]">
        {spec.comparisonNote}
      </p>

      {/* Hick's Law: Mobile shows #1 Primary full-width + #2/#3 compact 2-col; Desktop shows 3-col */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
        {spec.links.map((item, idx) => {
          const isPrimaryNext = idx === 0;
          return (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigate(item.target)}
              className={`group text-left rounded-xl p-3 sm:p-3.5 border cursor-pointer touch-manipulation btn-tactile flex flex-col justify-between gap-1.5 sm:gap-2 ${
                isPrimaryNext
                  ? "col-span-2 sm:col-span-1 bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)]"
                  : "col-span-1 surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-serif-editorial font-bold text-[13px] sm:text-[13.5px] text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors inline-flex items-center gap-1.5 min-w-0 truncate">
                  {item.target === "tools" || item.target === "runes" ? (
                    <Compass className="w-3.5 h-3.5 tone-gold shrink-0" />
                  ) : (
                    <Layers className="w-3.5 h-3.5 tone-brand shrink-0" />
                  )}
                  <span className="truncate">{item.title}</span>
                </span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                      isPrimaryNext
                        ? "bg-[var(--accent-brand)] text-[var(--btn-primary-text)]"
                        : "hidden sm:inline tier-tag-static"
                    }`}
                  >
                    {isPrimaryNext ? "建議下一步" : item.badge}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] transition-colors" />
                </span>
              </div>
              <p className={`text-[11px] sm:text-[11.5px] leading-snug sm:leading-relaxed text-[var(--text-secondary)] ${isPrimaryNext ? "" : "line-clamp-2 sm:line-clamp-none"}`}>
                {item.reason}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
