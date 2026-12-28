/**
 * 八字十正格成敗救應 × 變格精典專庫 (BaZi Orthodox & Special Patterns Canon Database)
 * Pure data layer: zero imports from engines or UI.
 * Sources: 清・沈孝瞻《子平真詮》、明・萬民英《三命通會》（公版古典轉寫繁體）
 */

export interface BaziOrthodoxPatternCase {
  ruleId: string;
  patternName: string;
  tenGod: string;
  citation: string;
  classicalQuote: string;
  successCondition: string;
  breakWarning: string;
  rescueXiangShen: string;
  modernCareerArchetype: string;
  eraNote: string;
}

export interface BaziSpecialPatternCase {
  ruleId: string;
  patternName: string;
  category: "專旺格" | "從格" | "化氣與調候優先";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  favorableFlow: string;
  watchout: string;
}

export const BAZI_TEN_ORTHODOX_PATTERNS_DB: readonly BaziOrthodoxPatternCase[] = [
  {
    ruleId: "BG-O01",
    patternName: "正官格",
    tenGod: "正官",
    citation: "《子平真詮・論正官》",
    classicalQuote: "官以剋身，雖與七殺有別，終受彼制，何以為貴？蓋約身引善，以印護官、以財生官，最忌傷官破格。",
    successCondition: "月令正官清純不雜七殺，透財生官或透印護官，日主有根能任官星。",
    breakWarning: "見傷官透干直接剋官且無印星制傷，或官殺混雜無去留，易生體制摩擦與立場搖擺。",
    rescueXiangShen: "傷官見官以「正印」制傷護官為救；官殺混雜以「食傷合去其一」清格為救。",
    modernCareerArchetype: "組織治理、合規法務、大型機構管理、品牌公信力建立者。",
    eraNote: "古論單指朝廷仕途，現代廣泛對應重視信用背書、制度流程與長期職位晉升的專業路線。",
  },
  {
    ruleId: "BG-O02",
    patternName: "七殺格",
    tenGod: "七殺",
    citation: "《子平真詮・論偏官》",
    classicalQuote: "煞以攻身，似非美物，而大貴之格多存七煞；蓋控制得宜，煞為我用，如大英雄大豪傑，似難駕馭而終為我用也。",
    successCondition: "食神制殺有力（食神制殺格），或印星化殺生身（殺印相生格），日主有氣承載。",
    breakWarning: "財黨殺攻身且無印化，或食神制殺又逢梟印奪食，壓力容易轉成急躁透支。",
    rescueXiangShen: "殺重身輕以「印星」化殺為最穩救應；食神制殺逢梟印則以「財星」制印護食。",
    modernCareerArchetype: "危機轉型操盤手、創業開拓者、高難度談判與競爭賽道領軍人物。",
    eraNote: "古籍多以武將威權喻七殺，現代多呈現為高壓攻堅能力、市場破局魄力與抗風險定力。",
  },
  {
    ruleId: "BG-O03",
    patternName: "正財格",
    tenGod: "正財",
    citation: "《子平真詮・論財》",
    classicalQuote: "財為我剋，使用之物也；財旺生官，身強任財，最忌比劫爭財而無官衛、無食化。",
    successCondition: "日主健旺能任財星，輔以食神生財或正官護財，收支與信用俱佳。",
    breakWarning: "群比劫奪財而無官星制劫、亦無食傷通關，易因合夥分潤不清或人情擔保損財。",
    rescueXiangShen: "比劫奪財見「官星」護財或「食傷」化劫生財，即轉阻為通。",
    modernCareerArchetype: "財務規劃、實體營運、穩健企業經營與長約複利型商業領袖。",
    eraNote: "古論視正財為田產俸祿與守成，現代對應可預期現金流、精細成本管理與長期信用累積。",
  },
  {
    ruleId: "BG-O04",
    patternName: "偏財格",
    tenGod: "偏財",
    citation: "《三命通會・論偏財》",
    classicalQuote: "偏財乃眾人之財，宜露不宜藏，喜身旺而有食傷引財、官星護財，主慷慨通達而善調度資源。",
    successCondition: "身強財透、資源流通暢順，兼有調度人脈與市場波段的眼光。",
    breakWarning: "財多身弱扛不住大盤槓桿，或比劫過旺衝動擴張導致現金流緊繃。",
    rescueXiangShen: "財多身弱以「比劫印星」壯身擔財為救；過於散財則以「官星」立規約束。",
    modernCareerArchetype: "商業開發、資源整合、跨界投資、通路建構與專案操盤手。",
    eraNote: "古稱「眾人之財」，現代非常貼近資本運作、平台撮合、商業聯盟與市場機會捕手。",
  },
  {
    ruleId: "BG-O05",
    patternName: "正印格",
    tenGod: "正印",
    citation: "《子平真詮・論印綬》",
    classicalQuote: "印綬生我，乃母道也；官印相生則貴，印旺喜食傷洩秀，最忌貪財壞印而無比劫救。",
    successCondition: "官印相生清純，或印旺身強得食傷吐秀，兼具學識底蘊與實際產出。",
    breakWarning: "財星過重直剋印星且無官通關、無比劫護印，易在名譽、學習或關鍵支持上出現斷層。",
    rescueXiangShen: "貪財壞印以「比劫」制財護印，或以「官星」化財生印為正統救應。",
    modernCareerArchetype: "研究學者、高階顧問、教育傳承、品牌內容與方法論奠基者。",
    eraNote: "古重功名文譽，現代則體現為知識系統力、長期學習護城河與受人信賴的專業顧問角色。",
  },
  {
    ruleId: "BG-O06",
    patternName: "偏印格（梟神）",
    tenGod: "偏印",
    citation: "《子平真詮・論印綬・偏印補義》",
    classicalQuote: "偏印性敏而多奇思，最喜偏財制之使歸實用，若見食神無財制印，則成奪食之累。",
    successCondition: "偏印配偏財（財制梟印）讓靈感轉為務實價值，或殺印相生專攻硬核技術。",
    breakWarning: "梟印奪食而無偏財解圍，容易思慮過重、自我否定或計畫在臨門一腳被自己推翻。",
    rescueXiangShen: "梟神奪食以「偏財」制梟護食為第一藥神，落地變現即解心結。",
    modernCareerArchetype: "深度研發、策略分析、非典型設計、數據洞察與專業冷門領域專家。",
    eraNote: "古書對梟神語帶嚴厲，現代實務則是極具深度洞察、系統研究與差異化破框的優勢基因。",
  },
  {
    ruleId: "BG-O07",
    patternName: "食神格",
    tenGod: "食神",
    citation: "《子平真詮・論食神》",
    classicalQuote: "食神本屬洩氣，以其能生正財、能制七殺，故為福壽之星；最喜身旺食秀，忌梟印直奪。",
    successCondition: "食神生財（作品變現）或食神制殺（以專業解難題），日主有根氣支撐。",
    breakWarning: "見偏印貼身奪食而無財星化救，或食神過多洩身太過導致體力與專注分散。",
    rescueXiangShen: "見梟印以「財星」救食；食多身弱則反取「印星」收斂補元氣。",
    modernCareerArchetype: "產品創作者、設計美學、專業內容經營、餐飲生活美學與口碑服務領航者。",
    eraNote: "古以福祿壽考譽食神，現代精準對應原創產品力、專業手藝與讓人願意反覆回購的長期口碑。",
  },
  {
    ruleId: "BG-O08",
    patternName: "傷官格",
    tenGod: "傷官",
    citation: "《子平真詮・論傷官》",
    classicalQuote: "傷官雖非吉神，實為秀氣，故文人學士多於傷官格內得之；傷官配印、傷官生財，皆為上格。",
    successCondition: "傷官配印（才華有深度與分寸）或傷官生財（創意直接對接市場需求），格局極亮。",
    breakWarning: "傷官見官而無財通關、無印調停，容易因言語太直或挑戰權威徒增阻力。",
    rescueXiangShen: "傷官見官以「財星」化傷生官，或「正印」收斂銳氣為雙軌救應。",
    modernCareerArchetype: "創新創業、頂尖表達者、藝術創作、產品革新與高識別度個人品牌。",
    eraNote: "古人忌傷官犯上，現代社會反而高度獎勵傷官的破框創意與獨立表達，重點在配印或生財落地。",
  },
  {
    ruleId: "BG-O09",
    patternName: "建祿月劫格",
    tenGod: "比肩",
    citation: "《子平真詮・論建祿月劫》",
    classicalQuote: "祿劫本為身旺，月令無財官可取，須於四柱別尋財官食傷為用；透官喜財印，透財喜食傷。",
    successCondition: "四柱透出財、官、食傷清晰成象，把旺盛的自主執行力導向明確事業賽道。",
    breakWarning: "滿盤比劫林立卻無財官食傷疏導，精力無處安放、容易盲目比較或反覆換跑道。",
    rescueXiangShen: "以「食傷」洩秀生財最活潑，以「官殺」立標準紀律最成大器。",
    modernCareerArchetype: "白手起家創業者、獨立執業者、高自主性專業職人與自驅型團隊領袖。",
    eraNote: "古稱「建祿離祖成家」，現代代表極強的自驅力與獨立開局能力，宜早立清晰作品主線。",
  },
  {
    ruleId: "BG-O10",
    patternName: "陽刃格",
    tenGod: "劫財",
    citation: "《子平真詮・論陽刃》",
    classicalQuote: "陽刃者，劫我正財之神，乃正財之七煞也；然陽刃駕殺，威鎮邊疆，最喜官殺制伏，忌沖合並見。",
    successCondition: "陽刃駕殺（高膽識配高紀律）或正官制刃，能扛下他人不敢接的高難度重任。",
    breakWarning: "刃旺無官殺約束又逢地支刑沖，容易剛愎自用、高估承受度而過度冒險。",
    rescueXiangShen: "以「七殺」或「正官」定準繩，並輔以「印星」或「食傷」柔化互動節奏。",
    modernCareerArchetype: "硬核技術攻堅、併購重組、外科／精密專業、競技與高風險開拓操盤手。",
    eraNote: "古籍多論兵權剛勇，現代對應極強的決斷魄力與抗壓上限，只要配上嚴格風控規則即成大材。",
  },
];

export const BAZI_SPECIAL_PATTERNS_10_DB: readonly BaziSpecialPatternCase[] = [
  {
    ruleId: "BG-S01",
    patternName: "曲直格（木專旺）",
    category: "專旺格",
    citation: "《三命通會・論專旺格・曲直》",
    classicalQuote: "甲乙日生於亥卯未寅月，全木成局而無強金破格，順其生發之氣，喜水木火運。",
    plainInterpretation: "整盤能量高度集中於木的成長與仁厚特質，順著教育、內容、設計、生醫或長期育成賽道深耕最得勢。",
    favorableFlow: "水生木、木助木、火洩秀（以作品與表達釋放能量）。",
    watchout: "忌突遇強金硬砍與過剛對撞，遇體制衝突宜以火（溝通展現）調解。",
  },
  {
    ruleId: "BG-S02",
    patternName: "炎上格（火專旺）",
    category: "專旺格",
    citation: "《三命通會・論專旺格・炎上》",
    classicalQuote: "丙丁日遇寅午戌巳全火局，無強水激剋，光明磊落，喜木火土運而忌壬癸直沖。",
    plainInterpretation: "天生舞台感、號召力與熱情極強，適合公開表達、品牌領軍、能源科技與文化傳播。",
    favorableFlow: "木引火、火助勢、土洩秀（把熱度沉澱為穩定制度與資產）。",
    watchout: "注意控溫與睡眠節律，別讓高熱度轉成急躁耗竭。",
  },
  {
    ruleId: "BG-S03",
    patternName: "稼穡格（土專旺）",
    category: "專旺格",
    citation: "《三命通會・論專旺格・稼穡》",
    classicalQuote: "戊己日聚辰戌丑未四庫，厚重載物、信諾如山，喜火土金運而忌強木疏破。",
    plainInterpretation: "信用底盤、包容度與資產累積耐力驚人，適合不動產、平台營運、基礎建設與長期託管事業。",
    favorableFlow: "火暖土、土厚載、金洩秀（以精準標準與產品輸出提煉價值）。",
    watchout: "避免過度固執守舊，定期引入精簡工具（金）提升運轉效率。",
  },
  {
    ruleId: "BG-S04",
    patternName: "從革格（金專旺）",
    category: "專旺格",
    citation: "《三命通會・論專旺格・從革》",
    classicalQuote: "庚辛日成巳酉丑申金局，清剛果斷、重義守則，喜土金水運而忌烈火硬熔。",
    plainInterpretation: "具備極高的精準度、執行紀律與決斷力，適合金融風控、精密工程、法務仲裁與高標準管理。",
    favorableFlow: "土培金、金助威、水淘洗（以靈活策略與資訊洞察柔化剛性）。",
    watchout: "溝通時適度保留人情溫度，避免標準過嚴讓夥伴卻步。",
  },
  {
    ruleId: "BG-S05",
    patternName: "潤下格（水專旺）",
    category: "專旺格",
    citation: "《三命通會・論專旺格・潤下》",
    classicalQuote: "壬癸日成申子辰亥水局，智慮深遠、善因勢利導，喜金水木運而忌燥土橫截。",
    plainInterpretation: "資訊敏銳度、跨界流通與策略彈性極強，適合貿易、數據、媒體、顧問與跨國協作。",
    favorableFlow: "金生水、水匯流、木洩秀（把聰明洞察落成可成長的長期作品）。",
    watchout: "防止思緒過度發散、缺乏固定收口，用木（具體專案節點）收斂方向。",
  },
  {
    ruleId: "BG-S06",
    patternName: "從財格",
    category: "從格",
    citation: "《子平真詮・論從財》",
    classicalQuote: "日主全無根氣印比，滿盤財星當令，順勢從財，反喜食傷生財與財運，最忌比劫破局。",
    plainInterpretation: "屬於極度順應市場需求與資源流動的商業型體質，擅長借勢強平台、強夥伴與大趨勢借力打力。",
    favorableFlow: "順著市場客戶需求與現金流回饋設計產品，以合作槓桿取代單打獨鬥。",
    watchout: "不宜硬撐個人英雄主義，遇到分歧以商業共贏結構解決。",
  },
  {
    ruleId: "BG-S07",
    patternName: "從殺格",
    category: "從格",
    citation: "《子平真詮・論從殺》",
    classicalQuote: "滿盤官殺氣勢純一而日主無根，棄命從勢，喜財生官殺，善於在大型體制與高壓秩序中借權成事。",
    plainInterpretation: "對規則、權責與大型組織結構有高度適應力，懂得在大平台上把高壓任務做成亮眼戰績。",
    favorableFlow: "精準對齊高階目標、嚴守交付紀律，藉大系統資源放大影響力。",
    watchout: "留意長期高壓下的心理放鬆，下班後保留不需扮演角色的私密休息區。",
  },
  {
    ruleId: "BG-S08",
    patternName: "從兒格（從食傷）",
    category: "從格",
    citation: "《滴天髓闡微・從象篇》",
    classicalQuote: "從兒不管身強弱，只要吾兒又見兒；食傷成勢再見財星引通，聰慧靈動、以才藝創意立身。",
    plainInterpretation: "高度以創意、表達、產品魅力與專業內容作為核心引擎，只要有明確市場變現出口（財星），成長極為順暢。",
    favorableFlow: "持續輸出代表作並建立多元變現渠道，遠離僵化繁瑣的官僚流程。",
    watchout: "忌偏印過重打斷創作節奏，別被過多外部標準綁手綁腳。",
  },
  {
    ruleId: "BG-S09",
    patternName: "寒木向陽・冬夏調候優先律",
    category: "化氣與調候優先",
    citation: "《窮通寶鑑・調候總綱》",
    classicalQuote: "冬月寒凝非丙不暖，夏月炎燥非癸不潤；氣候失衡之盤，先論調候寒暖，再論格局高低。",
    plainInterpretation: "亥子丑冬生與巳午未夏生之盤，常須先看寒暖燥濕是否得解：格局定社會成就高度，調候定日常體感是否舒暢持久。",
    favorableFlow: "寒盤多接近陽光、熱情夥伴與明確舞台（火）；燥盤多留冷靜空間、流動資訊與柔潤節奏（水）。",
    watchout: "切忌只追外在頭銜卻忽略內在體感透支，身心氣候平衡才是長期勝出關鍵。",
  },
  {
    ruleId: "BG-S10",
    patternName: "五行兩強交戰・通關用神律",
    category: "化氣與調候優先",
    citation: "《滴天髓闡微・順逆通關》",
    classicalQuote: "兩神對峙相戰，不可助一抑一，唯取居間相生之五行通關，化干戈為玉帛。",
    plainInterpretation: "當命盤出現兩股強大五行正面對撞（如金木交戰取水通關、水火相戰取木通關），硬壓任何一邊都會內耗，引入居中轉譯的橋樑才最省力。",
    favorableFlow: "金木戰用「水」（溝通與研究）、水火戰用「木」（規劃與緩衝）、木土戰用「火」（熱情表態）、火金戰用「土」（制度落地）、土水戰用「金」（精準邊界）。",
    watchout: "通關五行必須避免落入忌神反增失衡，須結合全盤喜忌動態核對。",
  },
];
