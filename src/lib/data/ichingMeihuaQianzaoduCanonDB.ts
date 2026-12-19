/**
 * 宋・邵雍《梅花易數・體用總訣》× 漢・《易緯・乾鑿度》16 條核心占斷原典庫
 *
 * 收錄：
 * 1. 《梅花易數》體用生剋五行總訣 5 條（MH-01 ~ MH-05）
 * 2. 《梅花易數》八大分類實戰斷訣 8 條（MH-06 ~ MH-13）
 * 3. 《易緯・乾鑿度》易含三義（易簡・變易・不易）核心辨證 3 條（QZ-01 ~ QZ-03）
 */

export interface MeihuaQianzaoduCanon {
  ruleId: string;
  sourceBook: "《梅花易數》" | "《易緯・乾鑿度》";
  category: "體用總訣" | "分類占斷" | "易道三義";
  title: string;
  classicalVerse: string;
  vernacularMeaning: string;
  modernGuidance: string;
}

export const MEIHUA_QIANZAODU_16_CANONS: readonly MeihuaQianzaoduCanon[] = [
  // 體用生剋總訣 (5)
  {
    ruleId: "MH-01",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "用生體・進益順遂訣",
    classicalVerse: "用卦生體卦，主有進益之喜；外來助力主動靠近，事成而省力。",
    vernacularMeaning: "外部環境與對方條件主動滋養自己，代表貴人相助、條件成熟、順水推舟可成。",
    modernGuidance: "順勢承接此刻遞上來的資源與合作提案，重點放在把細節做好以放大收穫。",
  },
  {
    ruleId: "MH-02",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體用比和・百事順遂訣",
    classicalVerse: "體用比和，則百事順遂；志同道合，協力而功倍。",
    vernacularMeaning: "雙方五行同氣相求、節奏一致，談判共識高且無須過度消耗就能達成協議。",
    modernGuidance: "適合推進合作簽約、團隊共創與人際深化，以真誠互惠換取長期雙贏。",
  },
  {
    ruleId: "MH-03",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體剋用・主動可成訣",
    classicalVerse: "體卦剋用卦，諸事吉，然必待己主動經營而後成。",
    vernacularMeaning: "你握有主導權與勝算，但結果不會天上掉下來，需要主動出擊與耐力落實。",
    modernGuidance: "明確開出條件並掌握推進節奏，主動聯繫關鍵決策者即可逐步拿下成果。",
  },
  {
    ruleId: "MH-04",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體生用・耗洩節流訣",
    classicalVerse: "體卦生用卦，主有耗失之患；付出多而回報緩，宜慎防資源流失。",
    vernacularMeaning: "能量、時間或資金正單向往外流出，容易出現付出與回收不成比例的情況。",
    modernGuidance: "立刻設定投入上限與驗收節點，避免無止盡補貼或為他人情緒過度買單。",
  },
  {
    ruleId: "MH-05",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "用剋體・遇阻避鋒訣",
    classicalVerse: "用卦剋體卦，諸事不宜強求；外力壓制，宜守正待時、借外應化煞。",
    vernacularMeaning: "客觀環境暫時逆風或對方立場強硬，正面硬闖成本極高，先避其鋒芒為上策。",
    modernGuidance: "延後重大拍板或改走迂迴方案，先強化自身籌碼，等下一波時機轉向再出手。",
  },
  // 八大分類占斷 (8)
  {
    ruleId: "MH-06",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "求財交易斷訣",
    classicalVerse: "求財以體為主、用為財；體剋用有財，用生體得財輕鬆，體生用防破耗。",
    vernacularMeaning: "看財運先辨主客強弱：若自身承載力夠強，可攻可守；若處於耗洩態，切忌盲目加碼。",
    modernGuidance: "簽約與投資前先算清最壞回撤，優先選擇現金流清晰、可控性高的方案。",
  },
  {
    ruleId: "MH-07",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "事業功名斷訣",
    classicalVerse: "占功名，體宜旺、用宜生體或比和；逢變卦回頭生體，主升遷得位。",
    vernacularMeaning: "職場進階講究實力旺相與平台共振，變卦走向揭示三至六個月內的真正趨勢。",
    modernGuidance: "把核心成果做成可量化的作品與簡報，主動對齊決策層最在乎的指標。",
  },
  {
    ruleId: "MH-08",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "婚姻情感斷訣",
    classicalVerse: "占婚姻，以體為主、用為婚；體用比和則琴瑟和鳴，相剋則多口舌磨合。",
    vernacularMeaning: "關係能否長久看彼此是否同頻互補；相生相和則輕鬆自然，相剋則需靠溝通降溫。",
    modernGuidance: "先對齊生活節奏與核心底線，用具體欣賞代替情緒猜測，關係會更穩固。",
  },
  {
    ruleId: "MH-09",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "出行遠行斷訣",
    classicalVerse: "占出行，體宜旺而用生體，主路途平順遇貴；若遇用剋體，宜備案防延誤。",
    vernacularMeaning: "遠行差旅與跨區移動重在順暢度與應變預案，忌臨行倉促與過度排滿。",
    modernGuidance: "預留交通緩衝時間並確認重要證件與備援行程，從容出發自能一路順心。",
  },
  {
    ruleId: "MH-10",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "家宅空間斷訣",
    classicalVerse: "占家宅，體為人、用為宅；宅生人則安穩聚氣，人剋宅則勞心整修。",
    vernacularMeaning: "居住環境應滋養人的作息與精神，而非讓人每天為雜亂動線耗神。",
    modernGuidance: "優先改善臥室光線、空氣對流與書桌整潔，空間清爽則心神自定。",
  },
  {
    ruleId: "MH-11",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "人事交往斷訣",
    classicalVerse: "占人事，以體為己、用為人；互卦見中間曲折，變卦見終局情誼。",
    vernacularMeaning: "看懂合作對象不能只聽開場承諾（主卦），更要觀察過程細節（互卦）與最終落點（變卦）。",
    modernGuidance: "先用小型協作測試對方的履約品質與誠信，再決定是否投入更深資源。",
  },
  {
    ruleId: "MH-12",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "身心調養斷訣",
    classicalVerse: "占疾病以體為身、用為症；體旺用衰則自癒迅速，體衰用旺宜速就醫靜養。",
    vernacularMeaning: "身體恢復力（體旺）永遠是根本，切忌在過度疲勞時仍透支體力。",
    modernGuidance: "若出現持續不適請及時尋求專業醫療評估，並優先確保充足睡眠與規律作息。",
  },
  {
    ruleId: "MH-13",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "外應機鋒斷訣",
    classicalVerse: "不動不占，不因事不占；觀物察聲，外應與卦象合參則神機立顯。",
    vernacularMeaning: "起卦講求心念專一與當下真實處境的呼應，切忌同一件事反覆重算自亂陣腳。",
    modernGuidance: "問事聚焦於「我接下來該如何行動」，拿到清晰方向後便專心落實。",
  },
  // 《易緯・乾鑿度》易含三義 (3)
  {
    ruleId: "QZ-01",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "易簡之義・化繁為簡",
    classicalVerse: "易一名而含三義：易簡一也，變易二也，不易三也。易者，其德也，光明四通，簡易立節。",
    vernacularMeaning: "最高明的規律往往最簡潔明瞭；看懂核心矛盾後，複雜局面就能化約為三步行動。",
    modernGuidance: "把眼前十個焦慮點濃縮成「唯一最關鍵的一件事」，先解開它其餘自然鬆動。",
  },
  {
    ruleId: "QZ-02",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "變易之義・審時度勢",
    classicalVerse: "變易者，其氣也；天地不變，不能通氣；君子隨時變通，故无咎。",
    vernacularMeaning: "世事從不停滯，唯有跟著時局與自身階段動態更新方法，才能持續立於不敗。",
    modernGuidance: "定期檢視哪些舊習慣已經過時，主動微調策略比被動等環境逼迫從容得多。",
  },
  {
    ruleId: "QZ-03",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "不易之義・守經達權",
    classicalVerse: "不易者，其位也；天在上，地在下，誠信與根本原則恆久不移。",
    vernacularMeaning: "外在工具與形式可以千變萬化，但內在的誠信、專業底線與核心價值不可動搖。",
    modernGuidance: "在變局中先守住不變的原則與口碑，你的長期信用就是最穩固的壓艙石。",
  },
];

export function lookupMeihuaQianzaoduCanon(
  tiElement: string,
  yongElement: string
): readonly MeihuaQianzaoduCanon[] {
  const gen: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  const ctrl: Record<string, string> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  let relId = "MH-02";
  if (tiElement === yongElement) relId = "MH-02";
  else if (gen[yongElement] === tiElement) relId = "MH-01";
  else if (ctrl[tiElement] === yongElement) relId = "MH-03";
  else if (gen[tiElement] === yongElement) relId = "MH-04";
  else if (ctrl[yongElement] === tiElement) relId = "MH-05";

  const relCanon = MEIHUA_QIANZAODU_16_CANONS.find((c) => c.ruleId === relId) ?? MEIHUA_QIANZAODU_16_CANONS[0];
  const principleCanon = MEIHUA_QIANZAODU_16_CANONS.find((c) => c.ruleId === "QZ-02") ?? MEIHUA_QIANZAODU_16_CANONS[14];
  return [relCanon, principleCanon];
}
