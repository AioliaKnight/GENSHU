/**
 * 《淵海子平・繼善篇／喜忌篇》×《千里命稿》× 盲派「五種做功法」原典資料庫
 *
 * 補足既有《窮通寶鑑》《子平真詮》《神峰通考》之外的兩大實戰維度：
 * 1. 盲派五種做功模式（MPZG-01..MPZG-05）：精準剖析「財官怎麼到手」的變現效率與賓主做功路徑。
 * 2. 《淵海子平》古訣 × 韋千里《千里命稿》現代語境斷語（YHZP-01..YHZP-12）：
 *    涵蓋月令提綱、四柱六親宮位、十神心性與歲運並臨／天克地沖實戰解方。
 */

export interface MangpaiZuogongEntry {
  ruleId: string;
  modeName: string;
  mechanismLabel: string;
  efficiencyTier: "高階做功（爆發變現）" | "中階做功（穩健積累）" | "借運啟動（大運引爆）";
  triggerTenGods: string[];
  classicalPrinciple: string;
  wealthCareerPath: string;
  pitfallGuardrail: string;
}

export interface YuanhaiQianliVerse {
  ruleId: string;
  sourceBook: "《淵海子平・繼善篇》" | "《淵海子平・喜忌篇》" | "《千里命稿》";
  topic: "月令提綱" | "宮位六親" | "財官變現" | "歲運沖併" | "十神心性";
  title: string;
  originalQuote: string;
  modernTranslation: string;
  actionTip: string;
}

export interface BaziMangpaiAuditResult {
  primaryZuogong: MangpaiZuogongEntry;
  matchedVerses: YuanhaiQianliVerse[];
  summary: string;
}

export const MANGPAI_FIVE_ZUOGONG_DB: MangpaiZuogongEntry[] = [
  {
    ruleId: "MPZG-01",
    modeName: "制用做功（以我之體，制彼之用）",
    mechanismLabel: "食傷制殺／比劫制財／印星制傷",
    efficiencyTier: "高階做功（爆發變現）",
    triggerTenGods: ["七殺", "食神", "傷官", "劫財"],
    classicalPrinciple: "盲派重「制」：凡命局有七殺、劫財等剛猛之神，以食傷或印星精準制伏，制盡則成大權大富。",
    wealthCareerPath: "擅長解決高難度危機、重組業務或拿下別人啃不動的大單，愈具挑戰的競爭場域變現倍率愈高。",
    pitfallGuardrail: "切忌「制之不盡反被反噬」：專案若缺足夠資源或後援切勿孤軍硬扛，先備齊籌碼再出手。",
  },
  {
    ruleId: "MPZG-02",
    modeName: "化用做功（轉化煞星，為我所用）",
    mechanismLabel: "殺印相生／官印相生／貪生忘克",
    efficiencyTier: "中階做功（穩健積累）",
    triggerTenGods: ["正印", "偏印", "正官", "七殺"],
    classicalPrinciple: "盲派重「化」：遇官殺壓力不硬碰硬，而以印星承接轉化，把外部考核轉為個人職權與學術頭銜。",
    wealthCareerPath: "極適合體制管理、專業執照、研究顧問、高階品牌與信任型事業，靠專業權威與制度位置穩定獲利。",
    pitfallGuardrail: "忌「印重無宣」流於空談與保守；定期把知識與管理經驗轉化為可交付的公開成果。",
  },
  {
    ruleId: "MPZG-03",
    modeName: "生用做功（源遠流長，才華變現）",
    mechanismLabel: "食傷生財／比劫生食傷",
    efficiencyTier: "高階做功（爆發變現）",
    triggerTenGods: ["食神", "傷官", "正財", "偏財"],
    classicalPrinciple: "盲派重「生」：以自身技藝、創意、表達（食傷）直接轉化為市場現金流（財星），不假外求。",
    wealthCareerPath: "最適合專業產品化、知識輸出、設計研發、商務拓展與自營品牌，作品與口碑直接對應收入曲線。",
    pitfallGuardrail: "忌「食傷洩秀太過而無財星收口」：別只顧做漂亮作品，務必同步建好定價、轉化與收款漏斗。",
  },
  {
    ruleId: "MPZG-04",
    modeName: "合用做功（合賓入主，資源整合）",
    mechanismLabel: "日主合財／日主合官／六合三合入坐支",
    efficiencyTier: "中階做功（穩健積累）",
    triggerTenGods: ["正財", "正官", "比肩"],
    classicalPrinciple: "盲派重「合」：賓位（年月）之財官透過天干五合或地支六合引歸主位（日時），主善借平台與人脈成事。",
    wealthCareerPath: "擅長跨界結盟、B2B 策略合作、企業高管與資源媒合，借力大型平台與合作夥伴放大收益。",
    pitfallGuardrail: "合多易失主見或利益糾纏不清；合夥與資源互換前必先界定股權、分潤與退出條款。",
  },
  {
    ruleId: "MPZG-05",
    modeName: "墓用做功（開庫收財，厚積薄發）",
    mechanismLabel: "辰戌丑未財官庫・逢刑沖開庫",
    efficiencyTier: "借運啟動（大運引爆）",
    triggerTenGods: ["偏財", "正財", "偏印"],
    classicalPrinciple: "盲派重「墓庫」：原局四庫（辰戌丑未）藏蓄財官，平時蓄勢待發，逢歲運刑沖鑰匙開庫即見資產躍升。",
    wealthCareerPath: "適合長週期資產配置、不動產／實業股權、系統累積型事業，耐得住前期沉澱就能在開庫大運一次收割。",
    pitfallGuardrail: "未開庫前切忌借貸加槓桿硬催；先厚植現金流與核心資產，待開庫年份精準出手。",
  },
];

export const YUANHAI_QIANLI_12_VERSES: YuanhaiQianliVerse[] = [
  {
    ruleId: "YHZP-01",
    sourceBook: "《淵海子平・繼善篇》",
    topic: "月令提綱",
    title: "人稟天地，命屬陰陽；取用憑於生月，當推究於淺深",
    originalQuote: "取用憑於生月，當推究於淺深；發覺在於日時，要消詳於強弱。",
    modernTranslation: "月令決定八字七成以上的先天資源與大環境底色，而日時二柱決定你真正落袋的執行力與晚年成果。",
    actionTip: "先順著月令大勢選對產業與環境，再用日時柱的個人優勢設計具體變現模式。",
  },
  {
    ruleId: "YHZP-02",
    sourceBook: "《淵海子平・繼善篇》",
    topic: "財官變現",
    title: "有官要有印，無刑足可誇；財旺生官，身強乃富",
    originalQuote: "有官要有印，無刑足可誇；財旺生官，身強乃富貴雙全。",
    modernTranslation: "光有職位（官）還需要制度與後援（印）護航；光有財路也必須自身精力與承載力（身強）跟得上，否則反成壓力。",
    actionTip: "接更大職權或大案前，先檢視團隊後勤與自身體力精力是否足以承載。",
  },
  {
    ruleId: "YHZP-03",
    sourceBook: "《淵海子平・繼善篇》",
    topic: "財官變現",
    title: "傷官見官，為禍百端；若見財印通關，反為大器",
    originalQuote: "傷官見官，為禍百端；然金水傷官喜見官，或以財印化之，反成權變奇才。",
    modernTranslation: "創新銳氣（傷官）直接衝撞現有規則（正官）最易引發摩擦；但只要拿出市場業績（財）或專業背書（印），反成改革贏家。",
    actionTip: "挑戰舊制度前，先用小規模業績數據或合規背書鋪路，能大幅降低反彈。",
  },
  {
    ruleId: "YHZP-04",
    sourceBook: "《淵海子平・喜忌篇》",
    topic: "歲運沖併",
    title: "提綱不可沖，沖之必有動；喜沖開庫，忌沖壞根",
    originalQuote: "四柱以月令為提綱，最忌歲運無情沖剋；若原局入墓待發，反喜逢沖開庫。",
    modernTranslation: "流年沖動月支多半對應職場、居所或核心合作變動；是危機還是轉機，端看沖的是用神根基還是待開的財庫。",
    actionTip: "逢沖之年主動規劃可控變動（如升級技能、調整崗位），能把被動衝擊轉為主動升級。",
  },
  {
    ruleId: "YHZP-05",
    sourceBook: "《淵海子平・喜忌篇》",
    topic: "宮位六親",
    title: "年為祖上根基，月為門戶提綱，日支為配耦之宮，時為歸宿子女",
    originalQuote: "年柱根苗、月柱花葉、日柱花實、時柱歸宿，四柱宮位各司其職。",
    modernTranslation: "四柱對應人生四階段與四大關係網：年看出身與早年大環境、月看事業門戶、日支看伴侶與核心安全感、時看晚年作品與傳承。",
    actionTip: "分析流年吉凶時對照被引動的宮位，就能精準鎖定應事落在事業、家庭還是投資。",
  },
  {
    ruleId: "YHZP-06",
    sourceBook: "《淵海子平・喜忌篇》",
    topic: "歲運沖併",
    title: "歲運並臨，不死自己也傷他人？現代正辨：視喜忌而定吉凶",
    originalQuote: "歲運並臨，獨羊刃七殺為凶，若逢財官印喜用並臨，反主雙喜臨門。",
    modernTranslation: "古諺常被斷章取義；實務上歲運並臨是「能量倍增放大器」——若為喜用反迎大躍升，唯獨忌神疊刃殺時須嚴控風險。",
    actionTip: "遇歲運干支相同之年，先核對該五行屬喜神或忌神：喜則加碼佈局，忌則保守控險與體檢。",
  },
  {
    ruleId: "YHZP-07",
    sourceBook: "《千里命稿》",
    topic: "十神心性",
    title: "論比肩劫財：獨立自主與資源競合的雙面刃",
    originalQuote: "比劫為幫身之星，身弱得之如雪中送炭；身強過旺則奪財爭利，宜食傷洩秀或官殺節制。",
    modernTranslation: "比劫旺者重義氣、執行獨立且不服輸，但也最容易在合夥分潤或同業價格戰中吃虧。",
    actionTip: "身強比劫旺者宜以專業創意（食傷）做出差異化定價，切忌盲目與親友口頭合夥。",
  },
  {
    ruleId: "YHZP-08",
    sourceBook: "《千里命稿》",
    topic: "十神心性",
    title: "論食神傷官：才華輸出與情緒管理的黃金比例",
    originalQuote: "食神溫厚如春風，善蓄福而精於藝；傷官銳利如寶劍，善開創而易招妒。",
    modernTranslation: "食傷皆主才華與表達，食神勝在從容耐看與體驗感，傷官勝在破框創意與高辨識度。",
    actionTip: "用傷官的銳度做產品差異化，用食神的溫潤做客戶留存，兩者結合最具商業生命力。",
  },
  {
    ruleId: "YHZP-09",
    sourceBook: "《千里命稿》",
    topic: "財官變現",
    title: "論正財偏財：薪資現金流與機會槓桿的雙軌思維",
    originalQuote: "正財乃辛勤所積，穩健持久；偏財乃眾人之財，善於流動與捕捉時機。",
    modernTranslation: "正財重視可預測的穩定現金流與複利，偏財重視商業敏感度、跨界套利與波段機會。",
    actionTip: "以正財思維守住核心生活與營運底盤，再用可承受波動的部位配置偏財機會。",
  },
  {
    ruleId: "YHZP-10",
    sourceBook: "《千里命稿》",
    topic: "十神心性",
    title: "論正官七殺：制度威信與危機破局的領導光譜",
    originalQuote: "正官如文臣治世，重法度與名譽；七殺如武將開疆，重魄力與危機應變。",
    modernTranslation: "正官格局適合在成熟體系穩健晉升、掌管制度；七殺格局適合開荒拓土、危機翻盤與高壓決策。",
    actionTip: "看清自己是正官型還是七殺型領袖，選錯戰場只會白費力氣，選對戰場則事半功倍。",
  },
  {
    ruleId: "YHZP-11",
    sourceBook: "《千里命稿》",
    topic: "十神心性",
    title: "論正印偏印：正統學術積累與非典型直覺洞察",
    originalQuote: "正印慈祥重正統，利文教名望；偏印（梟神）靈敏重偏門，利研究玄學與獨門技術。",
    modernTranslation: "正印善於吸收主流知識、建立穩定信任；偏印則具備罕見的冷門洞察、逆向思考與超強直覺。",
    actionTip: "偏印重者切忌孤芳自賞，多將獨特見解翻譯成市場聽得懂的商業語言。",
  },
  {
    ruleId: "YHZP-12",
    sourceBook: "《千里命稿》",
    topic: "宮位六親",
    title: "論大運流年交接：命好不如運好，運好不如流年得時",
    originalQuote: "原局定其規模與體質，大運定其十年趨勢，流年定其當下發動之機。",
    modernTranslation: "原局決定車子的馬力，大運決定十年的路況，流年決定今年的天氣；順風踩油門、逆風修底盤才是上策。",
    actionTip: "把人生規劃拆成「十年主線（大運）」與「年度節奏（流年）」，不因單年波動推翻長期戰略。",
  },
];

export function auditBaziMangpaiZuogong(input: {
  tenGodSummary: string;
  branches: string[];
  dayMasterStrength: string;
}): BaziMangpaiAuditResult {
  const tg = input.tenGodSummary || "";
  const hasTomb = input.branches.some((b) => b === "辰" || b === "戌" || b === "丑" || b === "未");

  let primaryZuogong = MANGPAI_FIVE_ZUOGONG_DB[3]; // 合用 default
  if ((tg.includes("七殺") && (tg.includes("食神") || tg.includes("傷官"))) || (tg.includes("傷官") && tg.includes("正官"))) {
    primaryZuogong = MANGPAI_FIVE_ZUOGONG_DB[0]; // 制用
  } else if ((tg.includes("正印") || tg.includes("偏印")) && (tg.includes("七殺") || tg.includes("正官"))) {
    primaryZuogong = MANGPAI_FIVE_ZUOGONG_DB[1]; // 化用
  } else if ((tg.includes("食神") || tg.includes("傷官")) && (tg.includes("正財") || tg.includes("偏財"))) {
    primaryZuogong = MANGPAI_FIVE_ZUOGONG_DB[2]; // 生用
  } else if (hasTomb && (tg.includes("財") || tg.includes("官"))) {
    primaryZuogong = MANGPAI_FIVE_ZUOGONG_DB[4]; // 墓用
  }

  const matchedVerses: YuanhaiQianliVerse[] = [YUANHAI_QIANLI_12_VERSES[0]];
  if (tg.includes("傷官") && tg.includes("正官")) {
    matchedVerses.push(YUANHAI_QIANLI_12_VERSES[2]);
  } else if (tg.includes("正財") || tg.includes("偏財")) {
    matchedVerses.push(YUANHAI_QIANLI_12_VERSES[8]);
  } else if (tg.includes("七殺") || tg.includes("正官")) {
    matchedVerses.push(YUANHAI_QIANLI_12_VERSES[9]);
  } else {
    matchedVerses.push(YUANHAI_QIANLI_12_VERSES[7]);
  }
  matchedVerses.push(YUANHAI_QIANLI_12_VERSES[11]);

  const summary = `盲派做功診斷：本局主採「${primaryZuogong.modeName}」（${primaryZuogong.efficiencyTier}），變現路徑著重${primaryZuogong.mechanismLabel}；輔參《淵海子平》《千里命稿》原典，宜依${input.dayMasterStrength}體質精準配速。`;

  return {
    primaryZuogong,
    matchedVerses,
    summary,
  };
}
