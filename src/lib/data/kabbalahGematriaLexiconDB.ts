/**
 * Canonical Sacred Hebrew Gematria Lexicon & Pure Digital-Root Resonance Helpers
 * Pure data layer extracted from kabbalahGematriaEngine for clean layer separation.
 */

export interface SacredGematriaEntry {
  hebrew: string;
  transliteration: string;
  zhName: string;
  standard: number;
  gadol: number;
  category: "負存在三幕" | "十質點" | "神聖名與心法" | "盧里亞與路徑";
  meaning: string;
  linkedSephirahId?: string;
}

export const SACRED_GEMATRIA_LEXICON: SacredGematriaEntry[] = [
  { hebrew: "אהבה", transliteration: "Ahavah", zhName: "愛", standard: 13, gadol: 13, category: "神聖名與心法", meaning: "愛與合一共振（與「一 Echad = 13」同值）。依據：《Sefer Yetzirah》以降古典字母數秘傳統" },
  { hebrew: "אחד", transliteration: "Echad", zhName: "一・合一", standard: 13, gadol: 13, category: "神聖名與心法", meaning: "宇宙本源的合一，與「愛 Ahavah」數秘完全相同（13）" },
  { hebrew: "הוד", transliteration: "Hod", zhName: "榮耀", standard: 15, gadol: 15, category: "十質點", meaning: "第 8 質點榮耀，水星邏輯、語言與結構思辨", linkedSephirahId: "hod" },
  { hebrew: "חי", transliteration: "Chai", zhName: "生命", standard: 18, gadol: 18, category: "神聖名與心法", meaning: "猶太傳統最吉祥的「生命之數 18」，象徵活潑生機" },
  { hebrew: "אהיה", transliteration: "Eheieh", zhName: "我即自有", standard: 21, gadol: 21, category: "神聖名與心法", meaning: "王冠 Kether 之神名，純粹存在與無限潛能", linkedSephirahId: "kether" },
  { hebrew: "יהוה", transliteration: "YHVH", zhName: "四字聖名", standard: 26, gadol: 26, category: "神聖名與心法", meaning: "四界顯化總綱（Yod 火・Heh 水・Vav 風・Heh 土），剛好等於 13 × 2" },
  { hebrew: "אין", transliteration: "Ain", zhName: "無・零幕", standard: 61, gadol: 711, category: "負存在三幕", meaning: "第一道負存在之幕（0），萬物未顯前的純粹真空" },
  { hebrew: "בינה", transliteration: "Binah", zhName: "理解", standard: 67, gadol: 67, category: "十質點", meaning: "第 3 質點理解，土星邊界、系統孕育與深層洞察", linkedSephirahId: "binah" },
  { hebrew: "חסד", transliteration: "Chesed", zhName: "慈悲", standard: 72, gadol: 72, category: "十質點", meaning: "第 4 質點慈悲，木星擴張、寬容與 72 天使之數", linkedSephirahId: "chesed" },
  { hebrew: "חכמה", transliteration: "Chokhmah", zhName: "智慧", standard: 73, gadol: 73, category: "十質點", meaning: "第 2 質點智慧，原初直覺閃電與創發靈感", linkedSephirahId: "chokhmah" },
  { hebrew: "יסוד", transliteration: "Yesod", zhName: "基礎", standard: 80, gadol: 80, category: "十質點", meaning: "第 9 質點基礎，月亮潛意識、夢境與習慣底盤", linkedSephirahId: "yesod" },
  { hebrew: "אמן", transliteration: "Amen", zhName: "阿們・誠然", standard: 91, gadol: 741, category: "神聖名與心法", meaning: "YHVH (26) + Adonai (65) = 91，象徵天界意志與人間落地合一" },
  { hebrew: "קבלה", transliteration: "Kabbalah", zhName: "卡巴拉・接收", standard: 137, gadol: 137, category: "盧里亞與路徑", meaning: "「接收智慧」，恰與物理學精細結構常數倒數（≈137）呼應" },
  { hebrew: "נצח", transliteration: "Netzach", zhName: "勝利", standard: 148, gadol: 148, category: "十質點", meaning: "第 7 質點勝利，金星熱情、藝術與恆毅力", linkedSephirahId: "netzach" },
  { hebrew: "איןסוף", transliteration: "Ain Soph", zhName: "無限・雙零幕", standard: 207, gadol: 1577, category: "負存在三幕", meaning: "第二道負存在之幕（00），與「光 Aur = 207」完全同值" },
  { hebrew: "אור", transliteration: "Aur", zhName: "光", standard: 207, gadol: 207, category: "負存在三幕", meaning: "神聖原初之光（207），與「無限 Ain Soph」數秘共振" },
  { hebrew: "גבורה", transliteration: "Geburah", zhName: "嚴厲", standard: 216, gadol: 216, category: "十質點", meaning: "第 5 質點嚴厲，火星決斷、勇氣與 6³ 精煉幾何", linkedSephirahId: "geburah" },
  { hebrew: "צמצום", transliteration: "Tzimtzum", zhName: "收縮留白", standard: 266, gadol: 826, category: "盧里亞與路徑", meaning: "盧里亞卡巴拉首法：主動克制與留白，為新局騰出容器" },
  { hebrew: "שלום", transliteration: "Shalom", zhName: "平安・圓滿", standard: 376, gadol: 936, category: "神聖名與心法", meaning: "內外和諧與完整無缺，三柱平衡的最終狀態" },
  { hebrew: "שכינה", transliteration: "Shekhinah", zhName: "聖臨", standard: 385, gadol: 385, category: "盧里亞與路徑", meaning: "落實於物質界（王國）的臨在覺知與溫暖守護", linkedSephirahId: "malkuth" },
  { hebrew: "אמת", transliteration: "Emet", zhName: "真理", standard: 441, gadol: 441, category: "神聖名與心法", meaning: "由希伯來首字 א、中字 מ、末字 ת 構成，貫穿始終的真實（21²）" },
  { hebrew: "דעת", transliteration: "Da'ath", zhName: "隱秘知識", standard: 474, gadol: 474, category: "十質點", meaning: "跨越深淵的隱藏質點，象徵經驗內化後的頓悟", linkedSephirahId: "daath" },
  { hebrew: "מלכות", transliteration: "Malkuth", zhName: "王國", standard: 496, gadol: 496, category: "十質點", meaning: "第 10 質點王國，第三個完全數（496），代表現實落地成果", linkedSephirahId: "malkuth" },
  { hebrew: "תיקון", transliteration: "Tikkun", zhName: "器皿修復", standard: 566, gadol: 1216, category: "盧里亞與路徑", meaning: "盧里亞核心心法：收拾散落光點、把失衡轉化為成長槓桿" },
  { hebrew: "כתר", transliteration: "Kether", zhName: "王冠", standard: 620, gadol: 620, category: "十質點", meaning: "第 1 質點王冠，原初意志與 620 條光柱源頭", linkedSephirahId: "kether" },
  { hebrew: "תפארת", transliteration: "Tiphareth", zhName: "美麗", standard: 1081, gadol: 1081, category: "十質點", meaning: "第 6 質點美麗，太陽心輪樞紐，整棵生命之樹的和諧中心。依據：《Sefer Yetzirah・十質點》", linkedSephirahId: "tiphareth" },
  { hebrew: "לב", transliteration: "Lev", zhName: "心・32 智慧路徑", standard: 32, gadol: 32, category: "盧里亞與路徑", meaning: "「心」的數值恰為 32，呼應《創造之書》十質點加二十二字母之三十二智慧路徑" },
  { hebrew: "כבוד", transliteration: "Kavod", zhName: "榮光・份量", standard: 32, gadol: 32, category: "神聖名與心法", meaning: "「榮光與份量」同為 32，與「心 Lev」共振，象徵由心而生的沉穩氣度" },
  { hebrew: "אדם", transliteration: "Adam", zhName: "人・亞當", standard: 45, gadol: 605, category: "神聖名與心法", meaning: "標準值 45 恰等於四字聖名 Mah 全拼展開（45），象徵人在天地之間的平衡樞紐", linkedSephirahId: "tiphareth" },
  { hebrew: "חיים", transliteration: "Chaim", zhName: "生命（複數）", standard: 68, gadol: 628, category: "神聖名與心法", meaning: "源於生命（Chai = 18）的複數形式，象徵生機豐沛與長久延續" },
  { hebrew: "אלהים", transliteration: "Elohim", zhName: "造物法則", standard: 86, gadol: 646, category: "神聖名與心法", meaning: "自然秩序與結構法則之聖名（86），與「自然 HaTeva = 86」完全同值", linkedSephirahId: "binah" },
  { hebrew: "הטבע", transliteration: "HaTeva", zhName: "自然法則", standard: 86, gadol: 86, category: "盧里亞與路徑", meaning: "「自然」之數秘為 86，與 Elohim 同值，象徵內在靈性與客觀自然規律本為一體" },
  { hebrew: "ענג", transliteration: "Oneg", zhName: "喜悅・滋養", standard: 123, gadol: 123, category: "盧里亞與路徑", meaning: "拉馬克字母重排（Tzeruf）經典例：與「困擾 Nega = 123」同字母不同序，調整次序即化阻為喜" },
  { hebrew: "נגע", transliteration: "Nega", zhName: "困擾・磨練", standard: 123, gadol: 123, category: "盧里亞與路徑", meaning: "與「喜悅 Oneg」僅差字母排列順序，提醒先改動日常次序即可轉化壓力" },
  { hebrew: "רוח", transliteration: "Ruach", zhName: "氣息・心智", standard: 214, gadol: 214, category: "盧里亞與路徑", meaning: "靈魂五層之中樞（形成界心智與呼吸節律），連結情緒與清明判斷", linkedSephirahId: "tiphareth" },
  { hebrew: "ברכה", transliteration: "Berakhah", zhName: "祝福・湧泉", standard: 227, gadol: 227, category: "神聖名與心法", meaning: "源自「源泉與豐盈」，象徵善意循環帶來的長線滋養", linkedSephirahId: "chesed" },
  { hebrew: "עץחיים", transliteration: "Etz Chaim", zhName: "生命之樹", standard: 228, gadol: 1598, category: "盧里亞與路徑", meaning: "卡巴拉核心圖譜「生命之樹」，同時亦為盧里亞派代表典籍書名" },
  { hebrew: "פרדס", transliteration: "PaRDeS", zhName: "四層果園", standard: 344, gadol: 344, category: "盧里亞與路徑", meaning: "字面 Peshat・暗示 Remez・推演 Derash・洞見 Sod 四層解經之縮字總稱" },
  { hebrew: "נשמה", transliteration: "Neshamah", zhName: "高階靈魂", standard: 395, gadol: 395, category: "盧里亞與路徑", meaning: "創造界之高階直覺與清醒覺知，對應理解與深層洞察", linkedSephirahId: "binah" },
  { hebrew: "שמע", transliteration: "Shema", zhName: "聆聽・覺察", standard: 410, gadol: 410, category: "神聖名與心法", meaning: "深層聆聽與專注收攝，在紛雜訊號裡分辨核心真相" },
  { hebrew: "נפש", transliteration: "Nephesh", zhName: "生命動能", standard: 430, gadol: 430, category: "盧里亞與路徑", meaning: "物質界之身體活力與本能節律，對應基礎與王國的日常落實", linkedSephirahId: "malkuth" },
  { hebrew: "בראשית", transliteration: "Bereshit", zhName: "起初・開端", standard: 913, gadol: 913, category: "神聖名與心法", meaning: "創世首詞「在起初」，象徵萬事萬物從無形構想踏出第一步的臨界點", linkedSephirahId: "kether" },
];

export interface SeferYetzirahLetterPath {
  pathNumber: number;
  hebrewLetter: string;
  letterName: string;
  letterClass: "母字母" | "雙字母" | "單字母";
  correspondence: string;
  plainMeaning: string;
  citation: string;
}

/** Original Traditional Chinese summaries of public-domain Sefer Yetzirah letter classes. */
export const SEFER_YETZIRAH_22_PATHS: SeferYetzirahLetterPath[] = [
  { pathNumber: 11, hebrewLetter: "א", letterName: "Aleph", letterClass: "母字母", correspondence: "風／氣息", plainMeaning: "Aleph 為三母之一，象徵尚未分化的氣息與信任之躍。《創造之書》以氣為字母之先；阿格里帕亦以風與氣息為傳遞之媒。", citation: "依據：《Sefer Yetzirah・三母字母》" },
  { pathNumber: 12, hebrewLetter: "ב", letterName: "Beth", letterClass: "雙字母", correspondence: "水星／家宅", plainMeaning: "Beth 為雙字母，兼具開與合，對應言語與居所的容器。《創造之書》以雙字母配對立之力，開合之間要留門。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 13, hebrewLetter: "ג", letterName: "Gimel", letterClass: "雙字母", correspondence: "月亮／行旅", plainMeaning: "Gimel 如駱駝負載前行，象徵在明暗之間傳遞。月亮節律提醒：傳遞可以慢，但不要中斷。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 14, hebrewLetter: "ד", letterName: "Daleth", letterClass: "雙字母", correspondence: "金星／門扉", plainMeaning: "Daleth 為門，提醒豐盛需有可進出的界線。金星之和合仍要有可關閉的門。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 15, hebrewLetter: "ה", letterName: "Heh", letterClass: "單字母", correspondence: "牡羊／窗", plainMeaning: "Heh 為窗與呼吸，對應開創時看見外面的第一道光。單字母配方位與星座，先看見再跨步。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 16, hebrewLetter: "ו", letterName: "Vav", letterClass: "單字母", correspondence: "金牛／釘鉤", plainMeaning: "Vav 為鉤與連接，把價值固定在可延續的形式上。連接之後仍要檢查是否過緊。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 17, hebrewLetter: "ז", letterName: "Zayin", letterClass: "單字母", correspondence: "雙子／劍", plainMeaning: "Zayin 為劍，對應分辨與選擇，也提醒言語的鋒刃。選擇之後要把理由說清楚。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 18, hebrewLetter: "ח", letterName: "Cheth", letterClass: "單字母", correspondence: "巨蟹／籬笆", plainMeaning: "Cheth 為圍籬，保護內在生命，也劃出可安住的範圍。籬笆是為了安住，不是為了隔絕一切。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 19, hebrewLetter: "ט", letterName: "Teth", letterClass: "單字母", correspondence: "獅子／蛇盤", plainMeaning: "Teth 如盤繞之力量，象徵以柔馴剛的內在勇氣。勇氣用在保護，不用在壓過別人。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 20, hebrewLetter: "י", letterName: "Yod", letterClass: "單字母", correspondence: "處女／手", plainMeaning: "Yod 為手與種子，提醒精準的小動作能啟動大事。先做最小的那一步。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 21, hebrewLetter: "כ", letterName: "Kaph", letterClass: "雙字母", correspondence: "木星／掌心", plainMeaning: "Kaph 為掌，象徵施與受、擴張與掌握的分寸。掌心打開才能接住，握緊才能守住。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 22, hebrewLetter: "ל", letterName: "Lamed", letterClass: "單字母", correspondence: "天秤／刺棒", plainMeaning: "Lamed 為教鞭與平衡，對應學習、衡量與公正。衡量之後要能說出取捨。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 23, hebrewLetter: "מ", letterName: "Mem", letterClass: "母字母", correspondence: "水", plainMeaning: "Mem 為三母之水，象徵潛意識、流動與孕育。《創造之書》以水承氣，情緒需要河道。", citation: "依據：《Sefer Yetzirah・三母字母》" },
  { pathNumber: 24, hebrewLetter: "נ", letterName: "Nun", letterClass: "單字母", correspondence: "天蠍／魚", plainMeaning: "Nun 為魚，在深處游動，對應轉化與隱秘生命。深處的變化需要時間浮出。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 25, hebrewLetter: "ס", letterName: "Samekh", letterClass: "單字母", correspondence: "射手／支柱", plainMeaning: "Samekh 為支撐，對應信念、遠路與可靠的骨架。遠路要有可依靠的支柱。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 26, hebrewLetter: "ע", letterName: "Ayin", letterClass: "單字母", correspondence: "摩羯／眼", plainMeaning: "Ayin 為眼，提醒看見結構、限制與可攀登的階。看見限制之後才知道怎麼爬。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 27, hebrewLetter: "פ", letterName: "Peh", letterClass: "雙字母", correspondence: "火星／口", plainMeaning: "Peh 為口，兼具言語創造與衝突的開關。開口前先決定要建造還是要刺傷。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 28, hebrewLetter: "צ", letterName: "Tzaddi", letterClass: "單字母", correspondence: "水瓶／魚鉤", plainMeaning: "Tzaddi 為鉤，對應願景、社群與把理想拉回現實。理想要鉤回一件做得到的事。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 29, hebrewLetter: "ק", letterName: "Qoph", letterClass: "單字母", correspondence: "雙魚／後腦", plainMeaning: "Qoph 為後腦與循環，對應夢境、週期與尚未明說的感受。週期回來時，記得記下上次的教訓。", citation: "依據：《Sefer Yetzirah・十二單字母》" },
  { pathNumber: 30, hebrewLetter: "ר", letterName: "Resh", letterClass: "雙字母", correspondence: "太陽／頭", plainMeaning: "Resh 為頭，對應清明、方向與被看見的核心。太陽之明要用來照路，不用來炫耀。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
  { pathNumber: 31, hebrewLetter: "ש", letterName: "Shin", letterClass: "母字母", correspondence: "火", plainMeaning: "Shin 為三母之火，象徵轉化、審判與重新點燃。《創造之書》以火完成居所，火要有爐。", citation: "依據：《Sefer Yetzirah・三母字母》" },
  { pathNumber: 32, hebrewLetter: "ת", letterName: "Tav", letterClass: "雙字母", correspondence: "土星／記號", plainMeaning: "Tav 為印記與完成，對應界線、責任與週期的封印。完成之後蓋印，才算真正結束。", citation: "依據：《Sefer Yetzirah・七雙字母》" },
];

export function computeDigitalRoot(n: number): number {
  let v = Math.abs(Math.trunc(n));
  if (v === 0) return 0;
  while (v > 9) {
    v = String(v)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return v;
}

export function findGematriaResonances(targetValue: number): SacredGematriaEntry[] {
  if (targetValue <= 0) return [];
  const exact = SACRED_GEMATRIA_LEXICON.filter(
    (e) => e.standard === targetValue || e.gadol === targetValue,
  );
  if (exact.length > 0) return exact;

  // Fallback: closest entries within ±5 or sharing exact digital root
  const near = SACRED_GEMATRIA_LEXICON.filter((e) => Math.abs(e.standard - targetValue) <= 5);
  if (near.length > 0) return near.slice(0, 3);

  const root = computeDigitalRoot(targetValue);
  return SACRED_GEMATRIA_LEXICON.filter((e) => computeDigitalRoot(e.standard) === root).slice(0, 3);
}

export interface SeferYetzirahSephirahCanon {
  number: number;
  name: string;
  classicalLine: string;
  plainMeaning: string;
  citation: string;
}

/** 《創造之書》十質點古典句。二十二路徑表長度維持 22。 */
export const SEFER_YETZIRAH_SEPHIROTH_10_DB: readonly SeferYetzirahSephirahCanon[] = [
  { number: 1, name: "活神之靈", classicalLine: "Ten are the ineffable Sephiroth. Twenty-two are the Letters, the Foundation of all things.", plainMeaning: "十質點與二十二字母是根基。先數清楚，再談應用。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 2, name: "十而非九", classicalLine: "Ten is the number of the ineffable Sephiroth, ten and not nine, ten and not eleven.", plainMeaning: "結構要剛好：少一個會缺，多一個會亂。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 3, name: "十方無極", classicalLine: "The Ten ineffable Sephiroth have ten vast regions bound unto them; boundless in origin and having no ending.", plainMeaning: "每個質點都有方向與深度，讀盤時先定位自己站在哪一方。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 4, name: "閃電往返", classicalLine: "The Ten ineffable Sephiroth have the appearance of the Lightning flash.", plainMeaning: "能量下行如閃電，讀完要能回到日常行動。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 5, name: "炭火之焰", classicalLine: "like as a flame arising from a burning coal.", plainMeaning: "火焰不離炭火。理想若不連著身體與生活，就會飄走。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 6, name: "閉口守心", classicalLine: "seal up thy lips lest thou speak of them, and guard thy heart as thou considerest them.", plainMeaning: "深題不必一次說盡。先守心，再把能做的一小步說清楚。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 7, name: "三母字母", classicalLine: "there are Three Mothers, Seven Double and Twelve Simple letters.", plainMeaning: "三母為元素，七雙為對立之力，十二單為方向。分類清楚，路徑才不會混讀。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 8, name: "氣生字母", classicalLine: "from the Spirit He produced Air, and formed in it twenty-two sounds — the letters.", plainMeaning: "言語從氣息來。溝通前先讓呼吸穩下來。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 9, name: "水成泥形", classicalLine: "from the Air He formed the Waters, and from the formless and void made mire and clay.", plainMeaning: "構想要經過情緒與材料，才會變成可站立的形。", citation: "依據：《Sefer Yetzirah・第一章》" },
  { number: 10, name: "火成居所", classicalLine: "from the Water He formed Fire and made for Himself a Throne of Glory.", plainMeaning: "最後要以可見的成果安頓下來。王國的工作是交付。", citation: "依據：《Sefer Yetzirah・第一章》" },
];

export function lookupSeferYetzirahPath(pathNumber: number): SeferYetzirahLetterPath | undefined {
  return SEFER_YETZIRAH_22_PATHS.find((row) => row.pathNumber === pathNumber);
}

export function lookupSeferYetzirahSephirah(number: number): SeferYetzirahSephirahCanon | undefined {
  return SEFER_YETZIRAH_SEPHIROTH_10_DB.find((row) => row.number === number);
}
