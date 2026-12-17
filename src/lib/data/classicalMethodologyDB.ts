/**
 * Classical Metaphysics Methodology, School Divergence & Structural Reading DB
 *
 * Synthesizes canonical reading principles from:
 * - 《子平真詮》 (Ziping Zhenquan — Monthly Command & Pattern Integrity)
 * - 《淵海子平》 (Yuanhai Ziping — Five-Element Mediation & Ten-God Mechanics)
 * - 《三命通會》 (Sanming Tonghui — Classical Structural Patterns & Failures)
 * - 《滴天髓》 (Ditian Sui — Balance, Flow & Climate Regulation)
 * - 《紫微斗數全書》 (Zi Wei Dou Shu Quanshu — Sanfang Sizheng & Four Transformations)
 * - Modern deterministic engineering methodologies (openfate-ai/bazi-engine, TheCrazyAnt/bazi-ziwei,
 *   Sudo-Biao/Chinese-Metaphysics-Platform).
 *
 * Strictly pure data module (zero runtime engine imports).
 */

export interface ClassicalReadingStep {
  id: string;
  order: number;
  title: string;
  classicalBasis: string;
  plainSummary: string;
  actionRule: string;
}

export interface SchoolDivergenceEntry {
  id: string;
  topic: string;
  tradition: "八字" | "紫微" | "西洋占星" | "跨系統";
  schoolA: { name: string; rule: string };
  schoolB: { name: string; rule: string };
  genshuDefault: string;
  plainGuidance: string;
}

export interface ClassicalMechanismEntry {
  id: string;
  name: string;
  sourceBook: string;
  classicalQuote: string;
  plainMechanism: string;
  riskWarning: string;
  modernLever: string;
}

/**
 * 四步結構化讀盤心法（定結構 → 回測驗運 → 分層定位 → 落實窗口動作）
 * 參考現代確定性術數工程方法論，避免把評分表讀成宿命判決。
 */
export const CLASSICAL_READING_STEPS: ClassicalReadingStep[] = [
  {
    id: "structure",
    order: 1,
    title: "先定原局結構，不急著看吉凶分數",
    classicalBasis: "《子平真詮》「八字用神，專求月令」；《紫微斗數全書》「先觀命身三方四正，後論行限」。",
    plainSummary: "命盤呈現的是你的出廠結構與能量傾向，而非固定結局。先看懂自己最省力的做事方式，比急著問好壞更有價值。",
    actionRule: "先讀原廠總論的四格規格（天賦、省力環境、過熱警訊、東西張力），確認你的底層作業系統。",
  },
  {
    id: "backtest",
    order: 2,
    title: "回測驗運優先於前測未來",
    classicalBasis: "傳統實盤必先「驗前事以定格局真偽」，確認真太陽時與派別口徑與真實人生吻合。",
    plainSummary: "切換全域西元年流年器，先回看過去 2 至 3 個你印象最深刻的轉折年份（如轉職、搬遷、感情變化），比對盤面是否精準對應。",
    actionRule: "若歷史關鍵年高度吻合，代表你的時辰與結構判讀極為可靠，再往今年與明年推演最安心。",
  },
  {
    id: "layering",
    order: 3,
    title: "分層定位：大運看氣候，流年看事件觸發",
    classicalBasis: "《滴天髓》重「歲運並臨與喜忌輕重」；紫微論「本命定體、大限定向、流年應事」。",
    plainSummary: "十年大運與大限決定這段時期的順逆底色，流年流月則是把潛在課題點亮成具體事件的開關。",
    actionRule: "順風大運遇小回檔視為修正與加碼窗口；築底大運遇流年短衝則以守成練功、控管代價為主。",
  },
  {
    id: "net-benefit",
    order: 4,
    title: "看淨收益與行動窗口，不追求零風險年份",
    classicalBasis: "古籍實戰無十全無瑕之歲運，皆講「病藥相權、趨利避害」。",
    plainSummary: "任何年份都能挑出刑沖或化忌，重點在於看清這一步的淨收益與代價，把判斷落實成具體時間窗口與防禦動作。",
    actionRule: "每個重大決策只問兩件事：順風月怎麼放大成果？壓力月怎麼提前設好止損與緩衝？",
  },
];

/**
 * 六大常見流派口徑透明對照表（把分歧攤開講清楚，不藏私、不硬給單一口徑）
 */
export const SCHOOL_DIVERGENCE_CATALOG: SchoolDivergenceEntry[] = [
  {
    id: "late-zi-hour",
    topic: "晚子時（23:00–24:00）換日口徑",
    tradition: "八字",
    schoolA: { name: "夜子時派（現代主流）", rule: "23:00 起日柱維持當日，僅時柱換用隔日子時天干。" },
    schoolB: { name: "全換日派（古法早子派）", rule: "23:00 起直接視為隔日，日柱與時柱同步進位。" },
    genshuDefault: "預設依出生地真太陽時校準後採用標準夜子時口徑，並於交界區間主動提示流派差異。",
    plainGuidance: "若出生時間落在 22:45–00:15 之間，建議透過「回測驗運」比對兩組日柱的過去大事件，最能確認自身對應格局。",
  },
  {
    id: "follow-vs-weak",
    topic: "身極弱與「從格」判準分歧",
    tradition: "八字",
    schoolA: { name: "嚴格真從派（子平真詮系）", rule: "必須地支無根、天干無印比生扶，方可論從財／從殺／從兒。" },
    schoolB: { name: "寬鬆假從派（現代實戰系）", rule: "印比微弱受克或遠隔無力時，即以假從格順勢取用。" },
    genshuDefault: "採用「四參合定用」（旺衰 × 格局 × 調候 × 流通）交叉複核，避免單憑強弱分數誤翻喜忌。",
    plainGuidance: "遇到身極弱盤時，先回測過往走印比年（順或悶）還是走財官年（衝或累），即可一眼驗證自己屬身弱抑或從格。",
  },
  {
    id: "sanhe-vs-feixing",
    topic: "中州三合星情 vs. 北派飛星四化",
    tradition: "紫微",
    schoolA: { name: "中州三合派", rule: "重視十四主星廟旺、輔煞格局與三方四正之星性組合。" },
    schoolB: { name: "北派飛星／欽天派", rule: "以宮干十干四化飛入宮位與離心／向心自化追蹤事件因果流向。" },
    genshuDefault: "玄樞雙軌並行：星盤主視覺呈現三方四正星情，同時提供完整宮干飛星四化與自化避雷清單。",
    plainGuidance: "三合派幫你看懂「你是什麼樣的性格與格局」，飛星派幫你看懂「資源與壓力具體流向哪一個生活領域」。",
  },
  {
    id: "empty-palace-weight",
    topic: "紫微空宮借星權重與飛星邊界",
    tradition: "紫微",
    schoolA: { name: "三合借星法", rule: "本宮無主星時借對宮主星約七成力量參看，重視環境可塑性。" },
    schoolB: { name: "北派嚴格飛星法", rule: "宮干四化一律只飛往本宮實際落座之正星，不對空宮借星發動飛化。" },
    genshuDefault: "星情解讀採借星參看，飛星引擎則嚴守只飛本宮正星之古典法則。",
    plainGuidance: "空宮代表該領域極度吃環境與合作夥伴，選對舞台就能把對宮主星的優點放大發揮。",
  },
  {
    id: "tropical-vs-sidereal",
    topic: "西洋回歸黃道 vs. 印度吠陀恆星黃道",
    tradition: "西洋占星",
    schoolA: { name: "回歸黃道（Tropical）", rule: "以春分點為白羊 0 度，貼合四季太陽節氣與心理原型。" },
    schoolB: { name: "恆星黃道（Sidereal / Lahiri）", rule: "扣除歲差（約 24 度）對齊實際恆星背景，重事件業力與大運週期。" },
    genshuDefault: "西洋本命盤採回歸黃道，印度吠陀月宿與大運模組則獨立採用真實恆星歲差精算。",
    plainGuidance: "兩者在同一個人的身上常相差約一個星座——回歸盤看心理氣質與表達風格，吠陀盤看長期運勢大運節奏。",
  },
  {
    id: "placidus-vs-wholesign",
    topic: "星盤分宮制（Placidus vs. Whole Sign）",
    tradition: "西洋占星",
    schoolA: { name: "Placidus 象限分宮", rule: "依出生緯度與時間精算不等宮位，現代心理占星最常用。" },
    schoolB: { name: "Whole Sign 整宮制", rule: "上升星座整宮為第一宮，希臘古典占星與高緯度地區最穩定。" },
    genshuDefault: "以 Placidus 精算精確宮頭與四軸（ASC/MC/DSC/IC），並在古典詮釋層兼顧整宮宮位邏輯。",
    plainGuidance: "若行星落在兩宮交界 3 度內，建議同時參考前後兩宮主題，往往能更貼切描繪你的真實生活重心。",
  },
];

/**
 * 古典八字六大關鍵生克結構白話解碼（直引原典、白話拆解、風險警訊與現代槓桿）
 */
export const CLASSICAL_MECHANISM_DB: ClassicalMechanismEntry[] = [
  {
    id: "mediation",
    name: "通關（兩行交戰取通關之物）",
    sourceBook: "《淵海子平》",
    classicalQuote: "兩神成象或五行相戰，得居中相生之氣以化敵為友，謂之通關。",
    plainMechanism: "當命盤裡兩股強大力量正面對撞（如金木交戰、水火相沖），中間那顆能同時承接並轉化的五行就是「橋樑」。",
    riskWarning: "缺少橋樑時，容易陷入「能力越強、內耗越重」的拉鋸，想衝事業卻傷健康，或想講理卻傷感情。",
    modernLever: "刻意引入對應通關五行的工作角色、合夥人或流程中介，能讓原本互相抵銷的能量變成推動力。",
  },
  {
    id: "owl-seizes-food",
    name: "梟印奪食（偏印克食神）",
    sourceBook: "《三命通會》",
    classicalQuote: "食神最怕偏印來奪，謂之梟神奪食，主思路受阻、計畫反覆。",
    plainMechanism: "食神代表穩定產出、創意與生活質感；偏印代表過度思考、防禦與突發焦慮。兩者相見容易「想太多把行動卡死」。",
    riskWarning: "流年逢梟印奪食時，最容易臨時取消計畫、自我否定、腸胃緊繃或因過度猶豫錯失良機。",
    modernLever: "以「財星制梟」為解方——改用具體交付期限、最小可行成品（MVP）與明確商業回饋來打破空轉。",
  },
  {
    id: "killing-generates-seal",
    name: "殺印相生（化壓力為權威）",
    sourceBook: "《子平真詮》",
    classicalQuote: "七殺本為攻身之物，得印綬化殺生身，轉凶為權，文武兼資。",
    plainMechanism: "七殺是外部高壓、競爭與難題，正印是沉澱學習、方法論與貴人支持；兩者串通代表你能把危機轉化為專業威信。",
    riskWarning: "若只見七殺不見印星，容易硬扛過勞；若印星過重無財疏通，又可能變得保守拖延。",
    modernLever: "把每一次高壓專案都沉澱成可複製的 SOP、知識體系或顧問方法論，壓力越大身價越高。",
  },
  {
    id: "hurting-meets-officer",
    name: "傷官見官（破框創意撞上既定制度）",
    sourceBook: "《子平真詮》",
    classicalQuote: "傷官見官，為禍百端；然金水傷官喜見官，配印化傷亦能成大格。",
    plainMechanism: "傷官是犀利洞察、反共識與革新力；正官是規範、頭銜與體制。正面相撞會產生強烈的職場摩擦與口舌是非。",
    riskWarning: "在階層森嚴的環境裡容易因言辭太直、質疑舊規而得罪主管，或因流程細節疏漏惹上合約糾紛。",
    modernLever: "主動選擇重視創新、顧問、產品變革或獨立專業的舞台，並用書面證據與同理緩衝包裝犀利觀點。",
  },
  {
    id: "food-controls-killing",
    name: "食神制殺（以專業才華馴服高難度挑戰）",
    sourceBook: "《滴天髓》",
    classicalQuote: "食神制殺，英雄獨壓萬人；重在制之有度，不可過洩。",
    plainMechanism: "用冷靜的專業技術、策略與作品（食神）去拆解高難度風險（七殺），屬於標準的實戰解題型格局。",
    riskWarning: "最怕同時又見梟印來破壞食神，或為了證明自己而接下超出體能負荷的硬仗。",
    modernLever: "專攻市場上別人嫌麻煩、技術門檻高的硬骨頭問題，用實打實的成果建立不可替代性。",
  },
  {
    id: "wealth-officer-seal-flow",
    name: "財官印全（資源 → 權責 → 信用之正向循環）",
    sourceBook: "《淵海子平》",
    classicalQuote: "財生官、官生印、印生身，五行順生有情，主根基穩厚。",
    plainMechanism: "商業價值（財）帶來社會信任與職責（官），職責累積聲譽與貴人（印），最後反哺自身底氣，是極穩健的複利結構。",
    riskWarning: "若位置排列錯置（如財星直接壞印）或流年沖破其中一環，容易出現為了短期利益犧牲長期信用的風險。",
    modernLever: "重視契約精神、長期品牌信用與穩健現金流，切忌因一時短利而破壞辛苦建立的口碑護城河。",
  },
];
