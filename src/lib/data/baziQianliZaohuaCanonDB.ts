/**
 * 《千里命稿》（民國・韋千里）×《造化元鑰評註》（民國・徐樂吾）八字實戰雙璧原典庫
 *
 * 收錄：
 * 1. 《千里命稿》十神性情與現代職涯決策實斷 10 條（QL-01 ~ QL-10）
 * 2. 《造化元鑰評註》十天干四季調候與成敗樞紐 10 條（ZH-01 ~ ZH-10）
 *
 * 嚴格遵守零表情符號、確定性配對與現代白話決策轉譯原則。
 */

export interface QianliTenGodCanon {
  ruleId: string;
  tenGod: string;
  classicSource: "《千里命稿》";
  classicalQuote: string;
  temperamentCore: string;
  careerFit: string;
  modernDecisionAdvice: string;
}

export interface ZaohuaDayMasterCanon {
  ruleId: string;
  dayMaster: "甲" | "乙" | "丙" | "丁" | "戊" | "己" | "庚" | "辛" | "壬" | "癸";
  classicSource: "《造化元鑰評註》";
  classicalQuote: string;
  coreNeed: string;
  successKey: string;
  pitfallGuard: string;
}

export const QIANLI_10_TENGOD_CANONS: readonly QianliTenGodCanon[] = [
  {
    ruleId: "QL-01",
    tenGod: "正官",
    classicSource: "《千里命稿》",
    classicalQuote: "正官為約束之神，性主端莊誠信，循規蹈矩而重名譽，最忌傷官見官與官殺混雜。",
    temperamentCore: "重承諾、守體制、善於在明確規則與責任邊界內建立長期公信力。",
    careerFit: "公共治理、企業管理、法務合規、專案統籌、品牌信譽經營。",
    modernDecisionAdvice: "決策時先確認權責與底線，以口碑與制度槓桿放大影響力，避免因過度求全而錯失靈活窗口。",
  },
  {
    ruleId: "QL-02",
    tenGod: "七殺",
    classicSource: "《千里命稿》",
    classicalQuote: "七殺為威權果決之星，有制則為偏官大貴，無制則易流於急躁偏激，全憑食制印化。",
    temperamentCore: "抗壓強、反應快、越在危機與高競爭戰場越能激發領袖魄力。",
    careerFit: "危機處理、開疆闢土業務、創投併購、外科／急診、高強度產品攻堅。",
    modernDecisionAdvice: "把壓力轉化為可拆解的里程碑，為自己的強執行力配上冷靜覆盤機制（食神制殺、印星化殺）。",
  },
  {
    ruleId: "QL-03",
    tenGod: "正印",
    classicSource: "《千里命稿》",
    classicalQuote: "正印主慈祥厚重、好學深思，乃護身養氣之源；印旺無財則易清高自守而少變通。",
    temperamentCore: "底蘊深厚、吸收知識快、重精神安全感與長期信任關係。",
    careerFit: "研究教學、顧問智庫、出版編輯、醫療照護、文化資產與制度設計。",
    modernDecisionAdvice: "避免停留在「準備充分才動手」的保護殼裡，把累積的洞見轉化為具體作品與市場交換價值。",
  },
  {
    ruleId: "QL-04",
    tenGod: "偏印",
    classicSource: "《千里命稿》",
    classicalQuote: "偏印（梟神）機敏過人，善察幽微與非典型路徑；過重則多疑孤僻，得偏財制之反成奇才。",
    temperamentCore: "洞察力銳利、擅長冷門專精與逆向思考，對表面客套不感興趣。",
    careerFit: "深度研發、演算法架構、玄學心理分析、偵查稽核、設計與獨立策展。",
    modernDecisionAdvice: "定期用真實市場反饋校準直覺，別讓過度防備阻隔了願意合作的好夥伴。",
  },
  {
    ruleId: "QL-05",
    tenGod: "正財",
    classicSource: "《千里命稿》",
    classicalQuote: "正財主勤儉務實、量入為出，重現實回報與穩健累積；財旺身弱則易為物所累。",
    temperamentCore: "腳踏實地、對成本效益極度敏感、不輕信空洞口號。",
    careerFit: "財務規劃、供應鏈營運、商業分析、實體資產配置、穩定現金流事業。",
    modernDecisionAdvice: "守住穩健現金流的同時，適度投資在能提升個人單價的核心技能，別只靠工時換收益。",
  },
  {
    ruleId: "QL-06",
    tenGod: "偏財",
    classicSource: "《千里命稿》",
    classicalQuote: "偏財性豪爽大方、善交際調度，長於捕捉流動機會與眾人資源；忌比劫無制而散財。",
    temperamentCore: "視野開闊、手腕靈活、懂得透過人脈與跨界整合把餅做大。",
    careerFit: "商務拓展、資本運作、跨界行銷、貿易仲介、高彈性顧問專案。",
    modernDecisionAdvice: "敢衝機會的同時務必建立「利潤鎖定與合約防火牆」，避免賺得快、漏得也快。",
  },
  {
    ruleId: "QL-07",
    tenGod: "食神",
    classicSource: "《千里命稿》",
    classicalQuote: "食神乃溫厚秀氣之神，主品味、創作、口福與從容遠見；最怕梟神奪食而阻滯靈氣。",
    temperamentCore: "節奏溫潤、審美敏銳、擅長用讓人舒服的方式輸出高質感成果。",
    careerFit: "內容創作、品牌美學、餐飲生活風格、產品體驗設計、教育培訓。",
    modernDecisionAdvice: "保護自己的創作節奏與身心餘裕，你的好運往往來自「把喜歡的事做到極致精緻」。",
  },
  {
    ruleId: "QL-08",
    tenGod: "傷官",
    classicSource: "《千里命稿》",
    classicalQuote: "傷官才氣橫溢、不甘平庸，善破舊立新與犀利表達；見印配之則文采斐然、鋒芒收放自如。",
    temperamentCore: "創造力強、對平庸與低效零容忍、天生帶有顛覆者與演說家氣質。",
    careerFit: "獨立創作者、產品創新、法律辯護、藝術設計、高辨識度個人品牌。",
    modernDecisionAdvice: "把銳利觀點聚焦在解決真實問題而非勝負口舌，配上專業沉澱（傷官配印）即可大成。",
  },
  {
    ruleId: "QL-09",
    tenGod: "比肩",
    classicSource: "《千里命稿》",
    classicalQuote: "比肩主獨立自主、自尊心強，行事不喜依附他人；旺而有官殺食傷引導，則能自立門戶。",
    temperamentCore: "主見明確、講義氣、凡事習慣親力親為並追求對等尊重。",
    careerFit: "獨立專家、合夥主理人、技術工匠、自由接案、自主權高的專責團隊。",
    modernDecisionAdvice: "學會把標準化工作授權出去，將固執轉化為長期深耕單一賽道的定力。",
  },
  {
    ruleId: "QL-10",
    tenGod: "劫財",
    classicSource: "《千里命稿》",
    classicalQuote: "劫財氣盛膽大、行動迅捷，善於臨場博弈與團隊動員；無食傷化洩或官殺約束則易衝動失算。",
    temperamentCore: "勝負欲強、敢於在局勢未明前率先卡位、社交感染力突出。",
    careerFit: "市場突圍、競技與公關操盤、社群動員、快節奏商業談判。",
    modernDecisionAdvice: "重大財務與合夥決策一律設「24 小時冷靜期」與書面拆帳規則，用紀律放大爆發力。",
  },
];

export const ZAOHUA_10_DAYMASTER_CANONS: readonly ZaohuaDayMasterCanon[] = [
  {
    ruleId: "ZH-01",
    dayMaster: "甲",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "甲木參天，脫胎要火；春不容金，秋不容土；火熾乘龍，水宕騎虎。",
    coreNeed: "春甲喜丙火暖局發榮，秋甲喜庚金劈削配丁火煉器，冬甲急需丙火解凍、戊土培根。",
    successKey: "找準能讓你「向上扎根並被看見」的大平台或標竿任務，忌在瑣碎內耗裡自我消耗。",
    pitfallGuard: "水多木漂時避免漫無目標切換跑道；火旺木焚時務必保留休息與現金儲備。",
  },
  {
    ruleId: "ZH-02",
    dayMaster: "乙",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "乙木雖柔，刲羊解牛；懷丁抱丙，跨鳳乘猴；藤蘿繫甲，可春可秋。",
    coreNeed: "乙木最重丙火照暖與癸水潤澤，逢強援（藤蘿繫甲）能借勢登高、以柔克剛。",
    successKey: "善用聯盟、貴人網絡與彈性策略，你的核心優勢不在硬碰硬而在順勢借力。",
    pitfallGuard: "切忌在缺乏支撐點時孤軍硬扛，先選對生態位與合作夥伴再發力。",
  },
  {
    ruleId: "ZH-03",
    dayMaster: "丙",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "丙火猛烈，欺霜侮雪；能煆庚金，逢辛反怯；土眾成慈，水猖顯節。",
    coreNeed: "丙火如太陽普照，最愛壬水映輝成「日照江河」之象，最忌濕土晦光掩蔽志向。",
    successKey: "主動站上需要熱情、視野與公開表達的舞台，用清晰願景凝聚團隊。",
    pitfallGuard: "避免因過度熱心幫人收尾而稀釋主業，保持能量聚焦與界線感。",
  },
  {
    ruleId: "ZH-04",
    dayMaster: "丁",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "丁火柔中，內性昭融；抱乙而孝，合壬而忠；旺而不烈，衰而不窮，如有嫡母，可秋可冬。",
    coreNeed: "丁火如燈燭爐火，全賴甲木為薪（嫡母引丁）與庚金劈甲引燃，則長明不熄。",
    successKey: "深耕高精準度專業、策略顧問或溫暖細膩的品牌價值，靠深度勝過靠聲量。",
    pitfallGuard: "燃料（學習與人脈輸入）不足時切忌硬撐輸出，適時回充專業底蘊。",
  },
  {
    ruleId: "ZH-05",
    dayMaster: "戊",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "戊土固重，既中且正；靜翕動闢，萬物司命；水潤物生，土燥物病。",
    coreNeed: "戊土如高山厚岸，需甲木疏通不板結、丙火照暖有生機、癸水潤澤能載物。",
    successKey: "成為團隊中最可靠的承重牆與資源整合中樞，靠長期信用贏得大局。",
    pitfallGuard: "防範慣性太重與過度保守，定期引入新工具或敢言夥伴（甲木疏土）打破僵化。",
  },
  {
    ruleId: "ZH-06",
    dayMaster: "己",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "己土卑濕，中正蓄藏；不愁木盛，不畏水狂；火少火晦，金多金光。",
    coreNeed: "己土如田園沃土，首喜丙火祛寒除濕、癸水均勻滋潤，則能孕育萬物成材。",
    successKey: "擅長細緻協調、孵化人才與把混亂資源整理成可運作的系統。",
    pitfallGuard: "過度體貼容易吸納他人情緒垃圾，記得以清晰原則守護內在乾燥溫暖。",
  },
  {
    ruleId: "ZH-07",
    dayMaster: "庚",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "庚金帶煞，剛健為最；得水而清，得火而銳；土潤則生，土乾則脆。",
    coreNeed: "頑鐵非丁火鍛鍊不成大器，亦需甲木引丁或壬水淘洗方顯鋒芒清氣。",
    successKey: "主動接受高難度歷練與明確績效標準，越磨練越能打出不可替代的身價。",
    pitfallGuard: "戒除剛直過頭傷及盟友，在果決判斷之外留三分圓融溝通空間。",
  },
  {
    ruleId: "ZH-08",
    dayMaster: "辛",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "辛金軟弱，溫潤而清；畏土之疊，樂水之盈；能扶社稷，能救生靈。",
    coreNeed: "辛金如珠玉珍寶，最愛壬水淘洗煥發光彩，最忌厚土埋沒或烈火熔傷。",
    successKey: "走精緻化、高品味、高附加價值的精品路線，讓細節質感替你說話。",
    pitfallGuard: "避免陷入冗雜低效環境（土重埋金），果斷精簡無效社交與低品質承諾。",
  },
  {
    ruleId: "ZH-09",
    dayMaster: "壬",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "壬水通河，能洩金氣；剛中之德，周流不滯；通根透癸，沖天奔地；化則有情，從則相濟。",
    coreNeed: "壬水如大江奔海，非戊土築堤不能成勢，並喜丙火照暖、甲木洩秀以成大業。",
    successKey: "善於跨界流動、大局調度與資訊串聯，為你的寬廣格局配上一座清楚目標堤防。",
    pitfallGuard: "想法太多容易分散戰線，每季只鎖定一至兩個主戰場（戊土制水）才能匯流成海。",
  },
  {
    ruleId: "ZH-10",
    dayMaster: "癸",
    classicSource: "《造化元鑰評註》",
    classicalQuote: "癸水至弱，達於天津；得龍而運，功化斯神；不愁火土，不論庚辛；合戊見火，化象斯真。",
    coreNeed: "癸水如雨露清泉，重辛金發源、丙火蒸騰成雲，則能潤物無聲、以智取勝。",
    successKey: "憑藉細膩洞察、柔軟溝通與長期滲透力，在關鍵節點以小博大。",
    pitfallGuard: "別因過度敏感而內耗猜測，把直覺落實為具體驗證步驟就能化柔為強。",
  },
];

export interface QianliZaohuaLookupResult {
  dayMasterCanon: ZaohuaDayMasterCanon;
  tenGodCanon: QianliTenGodCanon;
  combinedVerdict: string;
}

export function lookupQianliZaohuaCanon(
  dayMaster: string,
  dominantTenGod?: string
): QianliZaohuaLookupResult {
  const dm = ZAOHUA_10_DAYMASTER_CANONS.find((item) => item.dayMaster === dayMaster) ?? ZAOHUA_10_DAYMASTER_CANONS[0];
  const tg =
    QIANLI_10_TENGOD_CANONS.find((item) => dominantTenGod && dominantTenGod.includes(item.tenGod)) ??
    QIANLI_10_TENGOD_CANONS[0];
  return {
    dayMasterCanon: dm,
    tenGodCanon: tg,
    combinedVerdict: [
      `《造化元鑰》論${dm.dayMaster}日主：${dm.successKey} 並參《千里命稿》${tg.tenGod}實斷：${tg.modernDecisionAdvice}`,
      `以${dm.dayMaster}日主底色觀之，${dm.successKey} 搭配${tg.tenGod}行氣特質，實務決策上${tg.modernDecisionAdvice}`,
      `《千里命稿》言${tg.tenGod}主「${tg.temperamentCore}」，落於${dm.dayMaster}日主身上，關鍵在於${dm.successKey}`,
      `結合《造化元鑰》調候心法與${tg.tenGod}性情：${dm.coreNeed} 落實到現代決策，${tg.modernDecisionAdvice}`,
    ][(ZAOHUA_10_DAYMASTER_CANONS.indexOf(dm) + QIANLI_10_TENGOD_CANONS.indexOf(tg)) % 4],
  };
}
