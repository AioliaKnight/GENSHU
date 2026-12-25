/**
 * 宋・邵雍《梅花易數・體用總訣》× 漢・《易緯・乾鑿度》16 條核心占斷原典庫
 *
 * 收錄：
 * 1. 《梅花易數》體用生剋五行總訣 5 條（MH-01 ~ MH-05）
 * 2. 《梅花易數》八大分類實戰斷訣 8 條（MH-06 ~ MH-13）
 * 3. 《易緯・乾鑿度》易含三義（易簡・變易・不易）核心辨證 3 條（QZ-01 ~ QZ-03）
 * 4. 另以 MHX 增收體用黨勢、八卦生剋體、外應向背等公版條目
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
    classicalVerse: "用生體，有進益之喜。",
    vernacularMeaning: "《梅花易數・卷二・體用總訣》：用生體，有進益之喜。外卦生內卦，助力靠近，事情較省力。",
    modernGuidance: "順勢承接此刻遞上來的資源與合作提案，重點放在把細節做好以放大收穫。",
  },
  {
    ruleId: "MH-02",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體用比和・百事順遂訣",
    classicalVerse: "體用比和，則百事順遂。",
    vernacularMeaning: "《梅花易數・卷二・體用總訣》：體用比和，則百事順遂。主客同氣，節奏一致，合作較易成。",
    modernGuidance: "適合推進合作簽約、團隊共創與人際深化，以真誠互惠換取長期雙贏。",
  },
  {
    ruleId: "MH-03",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體剋用・主動可成訣",
    classicalVerse: "體克用，諸事吉。",
    vernacularMeaning: "《梅花易數・卷二・體用總訣》：體克用，諸事吉。自身握有主導，仍須主動經營而後成。",
    modernGuidance: "明確開出條件並掌握推進節奏，主動聯繫關鍵決策者即可逐步拿下成果。",
  },
  {
    ruleId: "MH-04",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "體生用・耗洩節流訣",
    classicalVerse: "體生用，有耗失之患。",
    vernacularMeaning: "《梅花易數・卷二・體用總訣》：體生用，有耗失之患。能量外洩，宜先設投入上限。",
    modernGuidance: "立刻設定投入上限與驗收節點，避免無止盡補貼或為他人情緒過度買單。",
  },
  {
    ruleId: "MH-05",
    sourceBook: "《梅花易數》",
    category: "體用總訣",
    title: "用剋體・遇阻避鋒訣",
    classicalVerse: "用克體，諸事不宜強求。",
    vernacularMeaning: "《梅花易數・卷二・體用總訣》：用克體，諸事不宜強求。外力壓制時先守正待時。",
    modernGuidance: "延後重大拍板或改走迂迴方案，先強化自身籌碼，等下一波時機轉向再出手。",
  },
  // 八大分類占斷 (8)
  {
    ruleId: "MH-06",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "求財交易斷訣",
    classicalVerse: "求財之占，體為己，用為財。體克用有財，用生體得財輕，體生用防耗。",
    vernacularMeaning: "《梅花易數・卷二・求財占》：先辨主客強弱。承載力夠則可攻可守，耗洩時不宜盲目加碼。",
    modernGuidance: "簽約與投資前先算清最壞回撤，優先選擇現金流清晰、可控性高的方案。",
  },
  {
    ruleId: "MH-07",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "事業功名斷訣",
    classicalVerse: "占功名，體宜旺，用宜生體或比和。",
    vernacularMeaning: "《梅花易數・卷二・求名占》：功名看體旺與用神相生。把成果做成可核對的作品再對齊決策。",
    modernGuidance: "把核心成果做成可量化的作品與簡報，主動對齊決策層最在乎的指標。",
  },
  {
    ruleId: "MH-08",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "婚姻情感斷訣",
    classicalVerse: "占婚姻，以體為主，用為婚姻。體用比和，婚姻吉利。",
    vernacularMeaning: "《梅花易數・卷二・婚姻占》：關係能否長久，先看彼此是否同頻。相剋時靠溝通降溫。",
    modernGuidance: "先對齊生活節奏與核心底線，用具體欣賞代替情緒猜測，關係會更穩固。",
  },
  {
    ruleId: "MH-09",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "出行遠行斷訣",
    classicalVerse: "占出行，體宜旺而用生體。",
    vernacularMeaning: "《梅花易數・卷二・出行占》：遠行重順暢與備案，忌臨行倉促。",
    modernGuidance: "預留交通緩衝時間並確認重要證件與備援行程，從容出發自能一路順心。",
  },
  {
    ruleId: "MH-10",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "家宅空間斷訣",
    classicalVerse: "占家宅，以體為主，用為家宅。體用比和，家宅安穩。",
    vernacularMeaning: "《梅花易數・卷二・家宅占》：居住環境應滋養作息，先改善光線、對流與整潔。",
    modernGuidance: "優先改善臥室光線、空氣對流與書桌整潔，空間清爽則心神自定。",
  },
  {
    ruleId: "MH-11",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "人事交往斷訣",
    classicalVerse: "人事之占，詳觀體用。體卦為主，用卦為賓。",
    vernacularMeaning: "《梅花易數・卷二・人事占》：開場承諾看主卦，過程看互卦，終局看變卦。",
    modernGuidance: "先用小型協作測試對方的履約品質與誠信，再決定是否投入更深資源。",
  },
  {
    ruleId: "MH-12",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "身心調養斷訣",
    classicalVerse: "占疾病，體為身，用為症。體旺用衰則易癒。",
    vernacularMeaning: "《梅花易數・卷二・疾病占》：恢復力是根本。持續不適應及時就醫，並守睡眠作息。",
    modernGuidance: "若出現持續不適請及時尋求專業醫療評估，並優先確保充足睡眠與規律作息。",
  },
  {
    ruleId: "MH-13",
    sourceBook: "《梅花易數》",
    category: "分類占斷",
    title: "外應機鋒斷訣",
    classicalVerse: "不動不占，不因事不占。",
    vernacularMeaning: "《梅花易數・卷三・三要靈應》：起卦須心念專一，並與當下外應合參。同一事不宜反覆重算。",
    modernGuidance: "問事聚焦於「我接下來該如何行動」，拿到清晰方向後便專心落實。",
  },
  // 《易緯・乾鑿度》易含三義 (3)
  {
    ruleId: "QZ-01",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "易簡之義・化繁為簡",
    classicalVerse: "易一名而含三義：易簡一也，變易二也，不易三也。",
    vernacularMeaning: "《易緯・乾鑿度》：易一名而含三義。先抓住最簡的核心，複雜局面才能化約。",
    modernGuidance: "把眼前十個焦慮點濃縮成「唯一最關鍵的一件事」，先解開它其餘自然鬆動。",
  },
  {
    ruleId: "QZ-02",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "變易之義・審時度勢",
    classicalVerse: "變易者，其氣也。天地不變，不能通氣。",
    vernacularMeaning: "《易緯・乾鑿度》：變易者，其氣也。方法須隨時局與自身階段更新。",
    modernGuidance: "定期檢視哪些舊習慣已經過時，主動微調策略比被動等環境逼迫從容得多。",
  },
  {
    ruleId: "QZ-03",
    sourceBook: "《易緯・乾鑿度》",
    category: "易道三義",
    title: "不易之義・守經達權",
    classicalVerse: "不易者，其位也。天在上，地在下。",
    vernacularMeaning: "《易緯・乾鑿度》：不易者，其位也。工具可變，誠信與專業底線不可移。",
    modernGuidance: "在變局中先守住不變的原則與口碑，你的長期信用就是最穩固的壓艙石。",
  },
];

/** 《梅花易數》體用／外應增收（不計入 MH/QZ 稽核條數） */
export interface MeihuaDeepCanon {
  ruleId: string;
  citation: string;
  title: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const MEIHUA_TIYONG_DEEP_CANONS: readonly MeihuaDeepCanon[] = [
  {
    ruleId: "MHX-01",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "體為主，用為事",
    classicalQuote: "大抵體用之說，體卦為主，用卦為事，互卦為事之中間，變卦為事之終。",
    plainInterpretation: "先定自己這一側為體，事情另一側為用。互卦看過程，變卦看結局。",
  },
  {
    ruleId: "MHX-02",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "體卦之氣宜盛",
    classicalQuote: "應體之卦氣宜盛不宜衰。盛者如春震巽、秋乾兌、夏離、冬坎、四季之月坤艮是也。",
    plainInterpretation: "先看自己是否得時。得時則可推進，失時則先蓄力，不宜硬拚。",
  },
  {
    ruleId: "MHX-03",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "體宜受生，不宜受剋",
    classicalQuote: "宜受他卦之生，不宜他卦之克。他卦者，謂用互變也。",
    plainInterpretation: "用、互、變若來生體，助力較實；若來剋體，先避鋒並補自身條件。",
  },
  {
    ruleId: "MHX-04",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "體黨多則體勢盛",
    classicalQuote: "體黨多而體勢盛，用黨多則體勢衰。",
    plainInterpretation: "同一五行在互變中重複出現，代表該方勢力加厚。先數清哪一邊人多勢眾。",
  },
  {
    ruleId: "MHX-05",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "用吉變凶先順後滯",
    classicalQuote: "用吉變凶者，先吉後凶；用凶變吉者，先凶後吉。",
    plainInterpretation: "開局順利不代表收官能成。把變卦當終局檢查，預留收尾方案。",
  },
  {
    ruleId: "MHX-06",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "乾卦生體",
    classicalQuote: "乾卦生體，則主公門中有喜益，或功名上有喜，或因官有財。",
    plainInterpretation: "乾來生體，多與制度、長輩或公部門資源有關。適合走正式程序爭取支持。",
  },
  {
    ruleId: "MHX-07",
    citation: "《梅花易數・卷二・體用總訣》",
    title: "坤卦生體",
    classicalQuote: "坤卦生體，主有田土之喜，或有田土進財，或得鄉人之益。",
    plainInterpretation: "坤來生體，利土地、倉儲、在地人脈與穩定供給。先把基礎盤點清楚。",
  },
  {
    ruleId: "MHX-08",
    citation: "《梅花易數・卷二・占卜總訣》",
    title: "先看爻辭，次看體用，又次看剋應",
    classicalQuote: "成卦之後先看《周易》爻辭。次看卦之體用，以論五行生克。又次看克應。",
    plainInterpretation: "斷卦順序是：先讀爻辭，再辨體用生剋，最後核對當下外應。三者合參才完整。",
  },
  {
    ruleId: "MHX-09",
    citation: "《梅花易數・卷三・三要靈應》",
    title: "三要者耳目心",
    classicalQuote: "三要者，運耳、目、心三者之要也。耳之於聽，目之於視，心之於思。",
    plainInterpretation: "外應來自當下所見、所聞與心念。占前先靜下來，才聽得見真正相關的訊號。",
  },
  {
    ruleId: "MHX-10",
    citation: "《梅花易數・卷三・三要靈應》",
    title: "坐遲行速",
    classicalQuote: "坐則應遲，行則應速，走則愈速，臥則愈遲。",
    plainInterpretation: "問事當下的動靜會影響應期。事情催得急，先確認自己是否已在行動中。",
  },
  {
    ruleId: "MHX-11",
    citation: "《梅花易數・卷三・三要靈應》",
    title: "外應審向背",
    classicalQuote: "凡占卜求應，必須審其向背。向者，為事物之應，相向而來；背者，謂事物之應，相背而去也。",
    plainInterpretation: "外應要看朝向自己還是離開。靠近的訊號較即時，離去的訊號多半已過。",
  },
  {
    ruleId: "MHX-12",
    citation: "《梅花易數・卷二・人事占》",
    title: "人事詳觀體用互變",
    classicalQuote: "人事之占，詳觀體用。體卦為主，用卦為賓。更詳觀互卦、變卦，復究盛衰。",
    plainInterpretation: "看人看事都先分主賓，再看過程與結局，最後核對雙方氣勢盛衰。",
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
