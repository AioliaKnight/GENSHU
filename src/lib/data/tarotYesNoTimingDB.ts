/**
 * GENSHU · TAROT — 78-Card Structured Polarity, Timing & Shadow Reference DB
 * Inspired by open Rider-Waite-Smith structured datasets (Tarotoo / TaroSchenker)
 * and Golden Dawn / Book T elemental speed correspondences.
 */

export type TarotYesNoPolarity = "yes" | "no" | "maybe";

export interface TarotYesNoTimingMeta {
  yesNo: TarotYesNoPolarity;
  yesNoReversed: TarotYesNoPolarity;
  timing: string;
  shadowPitfall: string;
}

export const TAROT_YES_NO_LABEL: Record<TarotYesNoPolarity, string> = {
  yes: "偏向「是」",
  no: "偏向「否」",
  maybe: "視條件／保留",
};

const MAJOR_META: Record<string, TarotYesNoTimingMeta> = {
  "major-0": { yesNo: "yes", yesNoReversed: "no", timing: "即時契機 · 隨時啟動", shadowPitfall: "忽略現實風險底線，把衝動誤認為自由" },
  "major-1": { yesNo: "yes", yesNoReversed: "no", timing: "迅速顯化 · 數日～數週", shadowPitfall: "過度炫技或分散焦點，缺乏落地執行" },
  "major-2": { yesNo: "maybe", yesNoReversed: "no", timing: "靜候浮現 · 一個月相週期", shadowPitfall: "以逃避行動取代直覺等待，遲遲不表態" },
  "major-3": { yesNo: "yes", yesNoReversed: "maybe", timing: "自然熟成 · 數週～一季", shadowPitfall: "過度溺愛或依賴感官舒適，失去自我界線" },
  "major-4": { yesNo: "yes", yesNoReversed: "no", timing: "按表推進 · 數週～數月", shadowPitfall: "將秩序變成僵化控制，抗拒彈性調整" },
  "major-5": { yesNo: "yes", yesNoReversed: "maybe", timing: "循序建立 · 數月週期", shadowPitfall: "盲從體制與權威期待，壓抑內在真實價值" },
  "major-6": { yesNo: "yes", yesNoReversed: "no", timing: "抉擇當下 · 數週內見明朗", shadowPitfall: "兩邊都想討好而不做取捨，導致價值分裂" },
  "major-7": { yesNo: "yes", yesNoReversed: "no", timing: "高速推進 · 數日～數週", shadowPitfall: "只顧衝刺勝負而忽略內在矛盾與方向校準" },
  "major-8": { yesNo: "yes", yesNoReversed: "no", timing: "穩定轉化 · 數週～一季", shadowPitfall: "用硬撐或自我懷疑取代溫柔而堅定的耐心" },
  "major-9": { yesNo: "maybe", yesNoReversed: "no", timing: "沉澱緩行 · 數月內省期", shadowPitfall: "把健康獨處變成封閉孤立，拒絕外界回饋" },
  "major-10": { yesNo: "yes", yesNoReversed: "maybe", timing: "轉折臨界 · 突發或季節交替", shadowPitfall: "把可控選擇全歸咎於運氣，放棄主動布局" },
  "major-11": { yesNo: "maybe", yesNoReversed: "no", timing: "因果結算 · 合約或評核節點", shadowPitfall: "陷入過度苛責或雙重標準，忽略實證責任" },
  "major-12": { yesNo: "maybe", yesNoReversed: "no", timing: "暫緩懸置 · 需轉換視角後解鎖", shadowPitfall: "無意義自我犧牲或拖延決策，錯失轉念時機" },
  "major-13": { yesNo: "no", yesNoReversed: "no", timing: "階段終結 · 舊局收尾後重生", shadowPitfall: "緊抓已結束的關係或模式，拉長陣痛期" },
  "major-14": { yesNo: "yes", yesNoReversed: "no", timing: "漸進調和 · 數週～數月", shadowPitfall: "過度求快或走極端，破壞原本的節奏平衡" },
  "major-15": { yesNo: "no", yesNoReversed: "yes", timing: "執念滯留 · 鬆綁後才轉動", shadowPitfall: "明知條件失衡卻因短期誘惑或恐懼不願抽身" },
  "major-16": { yesNo: "no", yesNoReversed: "maybe", timing: "突發劇變 · 瞬間重組", shadowPitfall: "忽視長期裂痕直到外力震盪才被迫面對" },
  "major-17": { yesNo: "yes", yesNoReversed: "maybe", timing: "溫和修復 · 數月～長期", shadowPitfall: "過度理想化或因過往挫折而提前失去信心" },
  "major-18": { yesNo: "maybe", yesNoReversed: "yes", timing: "迷霧未散 · 至少一個月相週期", shadowPitfall: "把焦慮投射當作事實，未查證便急著定論" },
  "major-19": { yesNo: "yes", yesNoReversed: "maybe", timing: "明朗顯著 · 數週～一季內", shadowPitfall: "過度樂觀忽略細節，或因自我懷疑遮蔽光芒" },
  "major-20": { yesNo: "yes", yesNoReversed: "no", timing: "關鍵總結 · 重要評核或轉折點", shadowPitfall: "沉溺於懊悔與外界評價，遲遲不敢回應召喚" },
  "major-21": { yesNo: "yes", yesNoReversed: "maybe", timing: "圓滿收官 · 完整週期結束", shadowPitfall: "最後一哩畏縮或畫地自限，未完成關鍵收尾" },
};

const MINOR_META: Record<string, TarotYesNoTimingMeta> = {
  // Wands (火元素 · 行動迅速，多為日～週)
  "wands-1": { yesNo: "yes", yesNoReversed: "no", timing: "火花初燃 · 數日～兩週", shadowPitfall: "三分鐘熱度，只點火卻未規劃後續資源" },
  "wands-2": { yesNo: "maybe", yesNoReversed: "no", timing: "布局評估 · 2～6 週", shadowPitfall: "永遠停在紙上藍圖，害怕踏出舒適圈" },
  "wands-3": { yesNo: "yes", yesNoReversed: "no", timing: "向外拓展 · 數週～一季", shadowPitfall: "低估跨界與長期等待成本，急於立刻收成" },
  "wands-4": { yesNo: "yes", yesNoReversed: "maybe", timing: "歡慶節點 · 數週內", shadowPitfall: "過早安於階段性成果，忽略地基穩固" },
  "wands-5": { yesNo: "no", yesNoReversed: "maybe", timing: "磨合拉鋸 · 數週內見分曉", shadowPitfall: "陷入無規則內耗，為爭輸贏忘記共同目標" },
  "wands-6": { yesNo: "yes", yesNoReversed: "no", timing: "捷報迅速 · 數日～數週", shadowPitfall: "過度在意掌聲與面子，聽不進逆耳忠言" },
  "wands-7": { yesNo: "yes", yesNoReversed: "no", timing: "防守攻堅 · 數週內", shadowPitfall: "把每個回饋都視為攻擊，耗盡精力硬扛" },
  "wands-8": { yesNo: "yes", yesNoReversed: "no", timing: "極速進展 · 數小時～數日", shadowPitfall: "節奏過快漏看關鍵條款，倉促拍板" },
  "wands-9": { yesNo: "maybe", yesNoReversed: "no", timing: "耐力考驗 · 數週撐過臨界", shadowPitfall: "過度防備與疲憊硬撐，拒絕合理分擔" },
  "wands-10": { yesNo: "no", yesNoReversed: "maybe", timing: "超載緩行 · 卸負後加速", shadowPitfall: "什麼都攬在自己身上，導致過勞與視線受阻" },
  "wands-11": { yesNo: "yes", yesNoReversed: "maybe", timing: "新訊抵達 · 數日～兩週", shadowPitfall: "熱情洋溢但缺乏耐心，容易半途轉向" },
  "wands-12": { yesNo: "yes", yesNoReversed: "no", timing: "迅猛推進 · 數日～數週", shadowPitfall: "衝勁過頭缺乏煞車，忽略細節與他人步調" },
  "wands-13": { yesNo: "yes", yesNoReversed: "no", timing: "主導推進 · 數週內見效", shadowPitfall: "自信過盛變成主導欲，或暗生嫉妒比較" },
  "wands-14": { yesNo: "yes", yesNoReversed: "no", timing: "長線領航 · 數週～一季", shadowPitfall: "只看宏大願景而強壓細節，失去傾聽彈性" },

  // Cups (水元素 · 情感與關係流動，多為週～月)
  "cups-1": { yesNo: "yes", yesNoReversed: "no", timing: "心動萌芽 · 數日～數週", shadowPitfall: "壓抑真實感受，或把一時心動當成完整承諾" },
  "cups-2": { yesNo: "yes", yesNoReversed: "no", timing: "雙向契合 · 數週內", shadowPitfall: "過度追求表面和諧而迴避必要界線溝通" },
  "cups-3": { yesNo: "yes", yesNoReversed: "maybe", timing: "聚會共振 · 數日～數週", shadowPitfall: "沉溺社交熱鬧或八卦，分散核心專注力" },
  "cups-4": { yesNo: "no", yesNoReversed: "yes", timing: "觀望停滯 · 心態轉念後啟動", shadowPitfall: "過度倦怠挑剔，錯過眼前遞來的新機會" },
  "cups-5": { yesNo: "no", yesNoReversed: "yes", timing: "消化失落 · 數週～數月", shadowPitfall: "只盯著打翻的三個杯子，忽略身後仍有的資源" },
  "cups-6": { yesNo: "yes", yesNoReversed: "maybe", timing: "舊緣回溫 · 數週內", shadowPitfall: "過度美化過去濾鏡，逃避當下成長課題" },
  "cups-7": { yesNo: "maybe", yesNoReversed: "yes", timing: "選項未明 · 聚焦後才明朗", shadowPitfall: "沉迷空想與過多選項，遲遲不落地驗證" },
  "cups-8": { yesNo: "no", yesNoReversed: "maybe", timing: "轉身離場 · 數週～數月", shadowPitfall: "因害怕未知而在已無滋養的局裡反覆留戀" },
  "cups-9": { yesNo: "yes", yesNoReversed: "maybe", timing: "心願滿足 · 數週～一季", shadowPitfall: "沉溺自我滿足或表面虛榮，忽略深層空虛" },
  "cups-10": { yesNo: "yes", yesNoReversed: "maybe", timing: "圓滿歸屬 · 數月～長期", shadowPitfall: "執著完美家庭或關係模板，壓抑真實摩擦" },
  "cups-11": { yesNo: "yes", yesNoReversed: "maybe", timing: "溫柔訊息 · 數日～數週", shadowPitfall: "過度天真敏感，把想像當成對方承諾" },
  "cups-12": { yesNo: "yes", yesNoReversed: "no", timing: "浪漫邀約 · 數週內", shadowPitfall: "重氣氛輕兌現，情緒退潮後容易猶豫抽離" },
  "cups-13": { yesNo: "yes", yesNoReversed: "maybe", timing: "深層共感 · 數週～數月", shadowPitfall: "過度吸收他人情緒而掏空自己，失去界線" },
  "cups-14": { yesNo: "yes", yesNoReversed: "no", timing: "穩重定調 · 數週～一季", shadowPitfall: "表面冷靜壓抑實則用情緒冷處理操控局勢" },

  // Swords (風元素 · 思辨與決斷，變化迅速)
  "swords-1": { yesNo: "yes", yesNoReversed: "no", timing: "一劍定音 · 數日內明朗", shadowPitfall: "言詞過於銳利傷人，或思緒混亂強下結論" },
  "swords-2": { yesNo: "maybe", yesNoReversed: "yes", timing: "僵局暫停 · 揭開資訊後推進", shadowPitfall: "刻意蒙眼維持表面和平，逃避面對兩難" },
  "swords-3": { yesNo: "no", yesNoReversed: "maybe", timing: "真相刺痛 · 數週療癒期", shadowPitfall: "反覆咀嚼傷痛敘事，拒絕接受已浮現的事實" },
  "swords-4": { yesNo: "maybe", yesNoReversed: "yes", timing: "休養暫停 · 數週修復後再動", shadowPitfall: "該休息時硬撐焦慮，或休養過度變成逃避" },
  "swords-5": { yesNo: "no", yesNoReversed: "maybe", timing: "衝突急轉 · 短期消耗", shadowPitfall: "贏了口舌與短期利益卻輸掉長期信任關係" },
  "swords-6": { yesNo: "yes", yesNoReversed: "no", timing: "平穩過渡 · 數週～數月", shadowPitfall: "身體離開舊環境但心智仍背負過往包袱" },
  "swords-7": { yesNo: "no", yesNoReversed: "maybe", timing: "暗中盤算 · 短期易生變數", shadowPitfall: "投機取巧或隱瞞關鍵資訊，反增信任風險" },
  "swords-8": { yesNo: "no", yesNoReversed: "yes", timing: "心智受困 · 鬆開念頭即轉動", shadowPitfall: "把假設性恐懼當成真實牢籠，放棄主動求援" },
  "swords-9": { yesNo: "no", yesNoReversed: "maybe", timing: "焦慮高峰 · 天亮釐清後緩解", shadowPitfall: "深夜災難化思考，把最壞劇本當作必然結果" },
  "swords-10": { yesNo: "no", yesNoReversed: "yes", timing: "谷底終結 · 徹底結束後翻頁", shadowPitfall: "過度戲劇化受害者心態，看不到遠方曙光" },
  "swords-11": { yesNo: "maybe", yesNoReversed: "no", timing: "消息偵察 · 數日～兩週", shadowPitfall: "過度監控試探或尖銳吐槽，缺乏實質行動" },
  "swords-12": { yesNo: "yes", yesNoReversed: "no", timing: "疾風直衝 · 數日內見真章", shadowPitfall: "語氣衝撞且不顧後果，忽略對方立場與細節" },
  "swords-13": { yesNo: "maybe", yesNoReversed: "no", timing: "理性裁決 · 數週內定案", shadowPitfall: "以過度冷酷或諷刺作為自我保護的盔甲" },
  "swords-14": { yesNo: "yes", yesNoReversed: "no", timing: "原則定調 · 專業評估節點", shadowPitfall: "只看邏輯是非而忽略情感溫度，顯得專斷" },

  // Pentacles (土元素 · 物質與結構累積，多為月～季／年)
  "pentacles-1": { yesNo: "yes", yesNoReversed: "no", timing: "實質種子 · 數週～一季落地", shadowPitfall: "只顧眼前小利或缺乏規劃，讓好機會空轉" },
  "pentacles-2": { yesNo: "maybe", yesNoReversed: "no", timing: "動態平衡 · 持續數週調整", shadowPitfall: "同時兼顧過多線頭導致失衡，忘了設優先序" },
  "pentacles-3": { yesNo: "yes", yesNoReversed: "no", timing: "協作打磨 · 數週～數月", shadowPitfall: "各自為政不肯對齊規格，或忽視專業分工" },
  "pentacles-4": { yesNo: "maybe", yesNoReversed: "yes", timing: "守成緩慢 · 數月～長期", shadowPitfall: "因匱乏恐懼死守資源，反讓資金與關係僵化" },
  "pentacles-5": { yesNo: "no", yesNoReversed: "yes", timing: "緊縮低谷 · 求助後逐步回溫", shadowPitfall: "陷入孤立羞恥感，看不見身旁可求助的亮光" },
  "pentacles-6": { yesNo: "yes", yesNoReversed: "no", timing: "資源流動 · 數週～數月", shadowPitfall: "附帶隱形條件的施予，或長期單向失衡付出" },
  "pentacles-7": { yesNo: "maybe", yesNoReversed: "no", timing: "耐心檢視 · 一季～半年", shadowPitfall: "因短期看不到暴利而中途放棄原本正確的耕耘" },
  "pentacles-8": { yesNo: "yes", yesNoReversed: "no", timing: "精進累積 · 數月穩健成長", shadowPitfall: "陷入完美主義或機械式忙碌，忘記抬頭看方向" },
  "pentacles-9": { yesNo: "yes", yesNoReversed: "maybe", timing: "豐盛獨立 · 數月～一季", shadowPitfall: "過度追求體面表象，或習慣獨自扛下一切" },
  "pentacles-10": { yesNo: "yes", yesNoReversed: "no", timing: "長遠傳承 · 半年～數年", shadowPitfall: "只顧家族與資產延續壓力，忽略內在真實需求" },
  "pentacles-11": { yesNo: "yes", yesNoReversed: "no", timing: "踏實起步 · 數週～數月", shadowPitfall: "拖延執行或只學不練，缺乏持續交付紀律" },
  "pentacles-12": { yesNo: "yes", yesNoReversed: "no", timing: "穩健緩進 · 數月～一季", shadowPitfall: "過於固執保守變成原地踏步，抗拒必要創新" },
  "pentacles-13": { yesNo: "yes", yesNoReversed: "maybe", timing: "富足滋養 · 數月穩定收成", shadowPitfall: "過度操勞照顧他人與家務，忽略自身界線與休息" },
  "pentacles-14": { yesNo: "yes", yesNoReversed: "no", timing: "長線豐收 · 一季～一年", shadowPitfall: "過度重視物質安全與掌控，對改變過於保守" },
};

export const TAROT_78_YES_NO_TIMING: Record<string, TarotYesNoTimingMeta> = {
  ...MAJOR_META,
  ...MINOR_META,
};

export function getTarotYesNoTiming(cardId: string): TarotYesNoTimingMeta | undefined {
  return TAROT_78_YES_NO_TIMING[cardId];
}
