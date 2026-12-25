/**
 * GENSHU · 玄樞 — 《子平真詮》格局成敗救應 × 《神峰通考》病藥說原典資料庫
 *
 * 考據來源（公領域古典原典）：
 * - 清・沈孝瞻《子平真詮》（徐樂吾評註本）：月令十格與外格共 18 格之成格條件、破格忌諱、救應解藥與四域實務視角
 * - 明・張楠《神峰通考》：病藥說十大失衡與中和證型、蓋頭截腳與去病為貴之處方邏輯
 *
 * 注意：ruleId 僅供內部資料索引與稽核腳本使用，嚴禁直接輸出至前台使用者介面文案。
 * Pure data layer (Test #66 Clean DAG compliant — zero imports from engines/ or components/).
 */

export interface ZipingPatternCanonEntry {
  ruleId: string;
  patternName: string;
  aliases: string[];
  book: "子平真詮";
  chapter: string;
  classicalQuote: string;
  formationCondition: string;
  breakerRisk: string;
  rescueMechanism: string;
  modernGuidance: string;
  /** 事業與職涯發揮角度（去套版、格局專屬） */
  careerLens: string;
  /** 婚姻與人際互動界線（去套版、格局專屬） */
  relationshipLens: string;
  /** 第二視角實務叮嚀，供跨年與多處呈現輪替避免重複 */
  alternateGuidance: string;
}

export interface ShenfengBingYaoEntry {
  ruleId: string;
  syndromeName: string;
  book: "神峰通考";
  chapter: string;
  classicalQuote: string;
  rootImbalance: string;
  remedyPrescription: string;
  actionGuardrail: string;
  /** 財運與資源調配對策（去套版、證型專屬） */
  wealthLens: string;
  /** 身心節律與精力調養對策（去套版、證型專屬） */
  healthRhythmLens: string;
}

export interface ZipingShenfengAuditResult {
  zipingPattern: ZipingPatternCanonEntry;
  shenfengPrescription: ShenfengBingYaoEntry;
  traceableRuleIds: string[];
  synthesisBrief: string;
}

export const ZIPING_ZHENQUAN_10_PATTERNS: readonly ZipingPatternCanonEntry[] = [
  {
    ruleId: "ZPZQ-01",
    patternName: "正官格",
    aliases: ["正官", "官星"],
    book: "子平真詮",
    chapter: "論正官・成格與破格",
    classicalQuote: "官星純粹，見財印相輔，不遭傷官刑沖，乃貴氣清純之格。",
    formationCondition: "月令正官清透，得財生官或印護官，身官兩停而無七殺混雜。",
    breakerRisk: "最忌傷官見官（挑釁規則、口舌官非）或官殺混雜（權責不清、雙重標準）。",
    rescueMechanism: "若遇傷官破官，得正印佩印制傷即轉危為安；若官殺混雜，得食傷去殺留官亦能復清。",
    modernGuidance: "適合制度清晰、重視信用與長期積累的專業賽道；遇規則衝突時先找授權依據與關鍵貴人，切忌情緒硬槓。",
    careerLens: "以制度信任與穩定交付立身，越是權責明晰、重視專業背書的組織與案場，越容易累積話語權。",
    relationshipLens: "重視承諾兌現與互相尊重，相處最怕模糊地帶與臨時反悔，把生活共識說在前面反而最省心。",
    alternateGuidance: "面對職責重疊或雙頭馬車時，主動整理書面邊界與優先順序，守住清純主線比四處救火更值錢。",
  },
  {
    ruleId: "ZPZQ-02",
    patternName: "七殺格",
    aliases: ["七殺", "偏官", "殺格"],
    book: "子平真詮",
    chapter: "論偏官・制化兩途",
    classicalQuote: "煞以攻身，似非美物，而大貴之格，多存七煞；蓋控制得宜，煞為我用。",
    formationCondition: "月令七殺當令，必須「食神制殺」或「印星化殺」，二途擇一而清。",
    breakerRisk: "忌財黨殺攻身（為短期利益扛過重風險），亦忌制化兩立互相打架（梟印奪食）。",
    rescueMechanism: "身弱殺旺首重印星化殺為權；身強殺旺則以食神精準制殺，化高壓危機為專業戰功。",
    modernGuidance: "天生具備處理高壓專案與危機拆彈的魄力；關鍵在於先立界線與專業方法論，絕不替別人背無上限的黑鍋。",
    careerLens: "在變局、轉型與高難度攻堅戰中最能顯出不可替代性，將壓力轉成標準流程與代表戰功是最大武器。",
    relationshipLens: "對親近的人保護欲強但語氣偏直，遇事習慣先扛再說；適度示弱並把界線講柔和，默契會倍增。",
    alternateGuidance: "高回報往往伴隨高壓條件，接下重責前先談妥資源授權與退場機制，讓七殺真正為你所用。",
  },
  {
    ruleId: "ZPZQ-03",
    patternName: "正財格",
    aliases: ["正財", "財格"],
    book: "子平真詮",
    chapter: "論財・生官護財",
    classicalQuote: "財為養命之源，喜身旺食生，或透官星以護財，忌比劫爭奪。",
    formationCondition: "月令正財得令，日主有根能勝財，配食傷生財或正官護財免受比劫分奪。",
    breakerRisk: "忌財多身弱（野心大於負荷、現金流緊繃）或比劫林立無官制（合夥分利失衡）。",
    rescueMechanism: "財多身弱喜比劫印星助身；比劫奪財則喜正官制劫或食神通關化劫生財。",
    modernGuidance: "長於穩健經營、成本控管與長期複利；合夥或簽約務必白紙黑字明定分潤比例，不憑交情口頭承諾。",
    careerLens: "擅長把抽象構想算清成本與回報，在營運管理、財務規劃與長期客戶深耕上最具複利優勢。",
    relationshipLens: "表達關心偏向務實照顧與生活品質安排，最看重金錢觀與日常分工是否公平踏實。",
    alternateGuidance: "收益穩步成長時記得同步拉高護城河與合約風控，避免因人情分潤或過度承擔拖慢累積節奏。",
  },
  {
    ruleId: "ZPZQ-04",
    patternName: "偏財格",
    aliases: ["偏財"],
    book: "子平真詮",
    chapter: "論財・浮財與實財",
    classicalQuote: "偏財乃眾人之財，貴在通變流轉，得食傷生發、官庫收藏，方能聚散有度。",
    formationCondition: "月令偏財透干，日主健旺能駕馭大局，配食傷開源與庫地守成。",
    breakerRisk: "忌比劫群奪（盲目跟風投資、人情借貸破口）或身弱逢殺耗財。",
    rescueMechanism: "逢比劫奪財時，以食傷轉化為共同專案，或以正官建立制度風控鎖住利潤。",
    modernGuidance: "商業嗅覺敏銳、擅長資源整合與波段機會；務必將高波動收益定期轉入防禦資產，避免左手進右手出。",
    careerLens: "對市場風口、跨界合作與商業談判反應極快，適合開拓新市場、商務整合與多渠道變現。",
    relationshipLens: "相處講究慷慨大方與生活新鮮感，但社交面廣容易分散心力，留出專屬陪伴時段能大幅穩固信任。",
    alternateGuidance: "機會多時更考驗取捨紀律，先把已經跑通的主力渠道做深，再拿盈餘去試水新題材。",
  },
  {
    ruleId: "ZPZQ-05",
    patternName: "正印格",
    aliases: ["正印", "印綬"],
    book: "子平真詮",
    chapter: "論印綬・生身與貪財壞印",
    classicalQuote: "印綬護身，最喜官殺相生，亦喜食傷吐秀；唯忌財星破印，損其清譽根基。",
    formationCondition: "月令正印當權，配官殺生印成「官印相生」，或身強印旺配食傷洩秀落地。",
    breakerRisk: "最忌「貪財壞印」（為眼前小利犧牲專業原則或進修根基），或印重無洩導致空想拖延。",
    rescueMechanism: "遇財破印時，得比劫制財護印或官星通關化財生印即可解圍；印過旺則以食傷輸出作品化理論為實績。",
    modernGuidance: "底氣來自專業證照、長期名聲與系統化知識；切忌為了短期快錢透支信任，定期把所學轉化為可交付的公開成果。",
    careerLens: "憑藉深厚知識底蘊、穩定口碑與整合研究能力勝出，越需要長期信任與專業公信力的領域越吃香。",
    relationshipLens: "內心重視安全感與精神共鳴，習慣先包容再消化；把真實底線溫和說出口，能避免悶在心裡累積疏離。",
    alternateGuidance: "當研究準備已經超過八成，別再等完美時機，直接推出具體成果讓市場回饋幫你修正細節。",
  },
  {
    ruleId: "ZPZQ-06",
    patternName: "偏印格",
    aliases: ["偏印", "梟神", "倒食"],
    book: "子平真詮",
    chapter: "論偏印・棄印就財與制梟",
    classicalQuote: "偏印雖能生身，然見食神則奪其秀氣；唯得偏財制梟，乃能轉偏為奇。",
    formationCondition: "月令偏印透出，配偏財制衡過度思慮，或配七殺化偏為權走冷門專精路線。",
    breakerRisk: "最忌「梟印奪食」（過度懷疑、自我內耗，打斷原本順暢的創作與收成節奏）。",
    rescueMechanism: "見偏財即能制梟護食，將孤僻直覺轉化為高辨識度的商業與研究護城河。",
    modernGuidance: "適合非主流研究、策略洞察與獨門技術；當發現自己陷入過度檢討而停工時，先定一個務實小交付打破內耗循環。",
    careerLens: "擅長從冷門切角看見別人忽略的結構盲點，在策略分析、獨立研發與特殊專技上極具辨識度。",
    relationshipLens: "需要獨立思考與獨處回充空間，對人情客套較敏感；讓伴侶理解你的靜默不是疏遠，互動會輕鬆許多。",
    alternateGuidance: "直覺敏銳是天賦，但別讓過度推演卡住行動；用小步快跑的實際驗證取代反覆自我懷疑。",
  },
  {
    ruleId: "ZPZQ-07",
    patternName: "食神格",
    aliases: ["食神"],
    book: "子平真詮",
    chapter: "論食神・生財與制殺",
    classicalQuote: "食神生財，清和溫潤；食神制煞，威武有度；二者不可兼雜，唯忌梟印奪食。",
    formationCondition: "月令食神清純，日主有氣，專走「食神生財」或「食神制殺」單一主軸。",
    breakerRisk: "最忌偏印倒食（突發變數打斷現金流或身心疲勞），以及身弱洩氣過度。",
    rescueMechanism: "遇梟印奪食，得財星制梟護食即解；身弱食旺則喜比劫助身以續航。",
    modernGuidance: "靠作品口碑、審美體驗與長期內容累積變現；保持穩定作息與輸出節奏，就是最穩固的聚財引擎。",
    careerLens: "以從容的專業手感、作品質感與好口碑贏得長期客戶，不靠硬碰硬也能做出高黏著度的代表作。",
    relationshipLens: "相處重視生活品味、輕鬆氛圍與彼此滋養，遇見分歧時用平和對話取代冷戰最能維持溫度。",
    alternateGuidance: "創作與輸出最怕被瑣事打斷，替自己保留不受打擾的深工作時段，才能把才華穩穩變成現金流。",
  },
  {
    ruleId: "ZPZQ-08",
    patternName: "傷官格",
    aliases: ["傷官"],
    book: "子平真詮",
    chapter: "論傷官・佩印與生財",
    classicalQuote: "傷官雖非吉神，實為秀氣，故文人學士，多於傷官格內得之；佩印生財，皆成大器。",
    formationCondition: "月令傷官當令，身弱喜「傷官佩印」收斂鋒芒，身強喜「傷官生財」直奔市場變現。",
    breakerRisk: "最忌「傷官見官」（與體制或主管正面衝突），以及無財無印流於孤芳自賞。",
    rescueMechanism: "若見官星，得財星通關（傷官生財、財生官）或印星制傷護官，皆能化阻力為舞台。",
    modernGuidance: "天生具備破框創新與精準點破問題的才華；表達意見前多給一個可落地替代方案，才華就能換成實權。",
    careerLens: "創意反應與問題診斷速度極快，在產品創新、品牌策劃與打破舊流程的場域最容易一戰成名。",
    relationshipLens: "真誠直率且對細節有高標準，容易一語道破痛點；在親密關係裡先接住情緒再談道理，摩擦會減半。",
    alternateGuidance: "把批判力轉成建設性的解決方案與作品，既保留鋒芒又讓外界願意為你的才華買單。",
  },
  {
    ruleId: "ZPZQ-09",
    patternName: "建祿格",
    aliases: ["建祿", "月劫", "祿格"],
    book: "子平真詮",
    chapter: "論陽刃與建祿月劫",
    classicalQuote: "祿劫無財官，則成空旺；必取財官食傷為用，方能成格立業。",
    formationCondition: "月令為日主臨官祿地，本氣幫身力強，須在原局或歲運透出財、官、食傷作舞台。",
    breakerRisk: "忌原局無財無官又見重重比劫（空有一身幹勁卻缺乏聚焦目標與外部賽道）。",
    rescueMechanism: "透正官則自律成事，透食傷生財則白手起家，關鍵在主動走出舒適圈承擔明確標的。",
    modernGuidance: "抗壓性與自主執行力極佳，屬於靠自己打江山的實幹型；越早選定單一核心賽道並建立外部指標，成就放大越快。",
    careerLens: "獨立作戰與親力親為的續航力很強，適合帶專案、白手拓荒或建立個人專業品牌。",
    relationshipLens: "個性獨立有主見，習慣自己解決難題；給伴侶參與決策的空間，關係會從並肩各自忙變成真正盟友。",
    alternateGuidance: "體力與幹勁充沛是本錢，把精力集中在能長期累積的單一戰場，遠勝同時追逐三四個分散方向。",
  },
  {
    ruleId: "ZPZQ-10",
    patternName: "陽刃格",
    aliases: ["陽刃", "羊刃"],
    book: "子平真詮",
    chapter: "論陽刃・喜官殺制伏",
    classicalQuote: "陽刃駕殺，威鎮邊疆；蓋刃旺如鋒，無官殺制之則過剛易折。",
    formationCondition: "月令陽刃極旺，必得七殺或正官精準制刃，成「陽刃駕殺」之大氣格局。",
    breakerRisk: "忌刃重無制又逢刑沖（衝動決策、硬碰硬損人傷己），或見財星無護引發爭奪。",
    rescueMechanism: "得官殺制刃成紀律，或見食傷洩刃生財轉化強大動能為高強度產出。",
    modernGuidance: "執行爆發力與危機膽識遠超常人；替自己設下冷靜期與紀律紅線，就能把銳氣轉化為頂尖競爭力。",
    careerLens: "臨危不亂、敢下重注與決斷力強，在競爭激烈或需要快速開疆拓土的崗位極具統御力。",
    relationshipLens: "愛憎分明且行動派，遇矛盾容易一時話重；先降速聽完對方立場再回應，剛柔並濟最長久。",
    alternateGuidance: "決斷前多留一道風控檢查，把強大衝勁導向高價值目標，避免在無謂人際對抗中消耗銳氣。",
  },
  {
    ruleId: "ZPZQ-11",
    patternName: "從旺格",
    aliases: ["從旺"],
    book: "子平真詮",
    chapter: "論外格用舍・從旺",
    classicalQuote: "四柱比劫林立，滿盤同氣，順其旺勢，唯喜比印食傷，忌見官殺逆犯。",
    formationCondition: "日主滿盤得令得地、同類五行極旺而無有力官殺剋制，順勢成從旺格。",
    breakerRisk: "最忌微弱官殺來犯旺勢（犯旺激怒、招致劇烈對抗），亦忌無食傷洩秀導致剛愎自用。",
    rescueMechanism: "行食傷洩秀運最美，能將滿腔氣勢化為具體作品與市場影響力。",
    modernGuidance: "適合獨立創辦、核心領袖或高自主權職位；把充沛衝勁導向作品輸出，避免陷入無謂權力拉鋸。",
    careerLens: "自主意識與號召力強，適合主導團隊方向或建立獨立事業，不宜長期受限於僵化繁瑣的層層審批。",
    relationshipLens: "重義氣、護短且主導感強，與理念相近、能互相欣賞而非事事較勁的對象最為合拍。",
    alternateGuidance: "順勢而為時聲勢極大，定期聽取外部客觀數據與作品回饋，能讓領先優勢走得更遠。",
  },
  {
    ruleId: "ZPZQ-12",
    patternName: "從強格",
    aliases: ["從強"],
    book: "子平真詮",
    chapter: "論外格用舍・從強",
    classicalQuote: "印比滿局，氣勢專一，順其生扶之勢，切忌財星破印犯旺。",
    formationCondition: "印星與比劫共同主導全局，氣勢專純無財官牽制，順從印比生發之勢。",
    breakerRisk: "最忌財星破印（因追逐短期利益而打亂既有專業護城河與團隊信任）。",
    rescueMechanism: "以比劫護印、食傷吐秀，穩住專業品牌就能在長跑中持續複利。",
    modernGuidance: "深耕單一領域的專家型結構；守住知識根基與口碑，比頻繁轉場追風口更能放大價值。",
    careerLens: "專注度高且底氣扎實，長期耕耘同一專業領域最能形成難以複製的權威地位。",
    relationshipLens: "慢熱但長情，看重價值觀契合與長期穩定感，一旦認定便極具承擔力。",
    alternateGuidance: "保持專業節奏不被短期誘惑帶偏，每年透過系統輸出強化口碑即可穩步墊高身價。",
  },
  {
    ruleId: "ZPZQ-13",
    patternName: "從財格",
    aliases: ["從財", "棄命從財"],
    book: "子平真詮",
    chapter: "論外格用舍・棄命從財",
    classicalQuote: "日主無根，滿盤皆財，棄命從之，喜食傷生財、財地行運，最忌比劫破局。",
    formationCondition: "日主極弱無根無印，滿盤財星與食傷氣勢貫通，徹底順從市場與資源流向。",
    breakerRisk: "最忌比劫與印星突然幫身（既想依附平台又想硬爭主導權，兩頭落空）。",
    rescueMechanism: "借力大平台、資本與核心夥伴，以食傷專業服務放大商業回報。",
    modernGuidance: "商業敏銳度與借勢能力極高；選擇資源充沛的賽道與強勢盟友同行，往往比單打獨鬥快數倍。",
    careerLens: "善於讀懂市場需求並順勢整合資源，依託成熟平台或高成長產業最能放大回報。",
    relationshipLens: "懂得體貼配合與營造務實生活感，選擇目標一致、財務觀透明的伴侶能彼此成就。",
    alternateGuidance: "借勢前行時重在選對平台與合作方，用專業交付換取長期分潤，不必硬扛全部前端風險。",
  },
  {
    ruleId: "ZPZQ-14",
    patternName: "從殺格",
    aliases: ["從殺", "棄命從殺", "從官"],
    book: "子平真詮",
    chapter: "論外格用舍・棄命從殺",
    classicalQuote: "滿盤官殺，日主無根，順從威權之勢，喜財生殺、忌食傷逆制與印星化洩。",
    formationCondition: "日主無根無助，全局官殺氣勢壓倒一切且得財星滋扶，徹底順應體制與大勢。",
    breakerRisk: "忌食傷硬撞體制（逆勢抗衡反遭重創），或微弱比劫助身引發猶豫。",
    rescueMechanism: "進入大型機構、專業高壓體系或核心幕僚位置，善用規則與紀律快速晉升。",
    modernGuidance: "擅長在大系統、高標準環境中脫穎而出；看懂遊戲規則並成為規則內最可靠的人，就能掌握實權。",
    careerLens: "對組織脈絡與高標準要求適應力極強，在大體系、核心幕僚或制度化賽道晉升速度最快。",
    relationshipLens: "重視對方格局與責任感，關係中講究彼此守信與共同成長，忌情緒化試探。",
    alternateGuidance: "順大勢而借權威，把精力放在關鍵績效與核心盟友信任上，避免做無益的邊緣爭執。",
  },
  {
    ruleId: "ZPZQ-15",
    patternName: "從兒格",
    aliases: ["從兒", "從食傷"],
    book: "子平真詮",
    chapter: "論外格用舍・從兒",
    classicalQuote: "從兒不管身強弱，只要吾兒又見兒；食傷生財氣貫通，最忌梟印奪食。",
    formationCondition: "全局食傷極旺且見財星承接（「吾兒又見兒」），才華與市場變現形成完整閉環。",
    breakerRisk: "最忌印星（過度保守審查或自我懷疑）與官殺（僵化框架）打斷創作流。",
    rescueMechanism: "持續以財星商業化驗證作品，靠市場正回饋維持源源不絕的創意動能。",
    modernGuidance: "天生內容、產品與創新驅動型人才；把想法快速做成能收費的作品，是維繫好運的關鍵引擎。",
    careerLens: "靈感源源不絕且擅長把點子轉成可體驗的產品，越自由、重視原創變現的舞台越能發光。",
    relationshipLens: "相處看重幽默感、靈魂對話與共同探索世界，給予彼此表達空間感情最鮮活。",
    alternateGuidance: "別被過多條框綁住手腳，持續推出小而美的商業作品，讓市場反饋自然推著你前進。",
  },
  {
    ruleId: "ZPZQ-16",
    patternName: "化氣格",
    aliases: ["化氣", "甲己化土", "乙庚化金", "丙辛化水", "丁壬化木", "戊癸化火"],
    book: "子平真詮",
    chapter: "論化氣・真化與假化",
    classicalQuote: "天干五合得月令化神引化，氣專勢純，化神為用，最忌妒合爭合與剋傷化神。",
    formationCondition: "日干與月干或時干緊貼五合，且月令當權助化、無爭合沖破，方成真化氣格。",
    breakerRisk: "忌爭合（立場搖擺、多重承諾互相牽制）或剋傷化神五行導致破格。",
    rescueMechanism: "專注單一核心同盟與價值主張，順應化神五行方向即可借勢成局。",
    modernGuidance: "擅長跨界融合與策略結盟；合作對象貴精不貴多，鎖定理念一致的關鍵夥伴就能產生質變。",
    careerLens: "具備把兩種截然不同資源融合成新價值的天賦，核心合夥與策略聯盟是放大槓桿的關鍵。",
    relationshipLens: "一旦遇見同頻對象便能深度契合，最忌同時拉扯多段模糊關係，專一聚焦最有力量。",
    alternateGuidance: "合作求精不求多，確保核心盟友方向一致，就能把單點優勢轉化為跨界質變。",
  },
  {
    ruleId: "ZPZQ-17",
    patternName: "專旺格（曲直／炎上／稼穡／從革／潤下）",
    aliases: ["專旺", "曲直", "炎上", "稼穡", "從革", "潤下"],
    book: "子平真詮",
    chapter: "論專旺・一行得氣",
    classicalQuote: "一行得氣，氣勢奔騰，喜順其生發與食傷吐秀，切忌官殺逆勢犯旺。",
    formationCondition: "地支會方或三合日主本氣，全局五行高度集中於單一元素且透干成勢。",
    breakerRisk: "忌官殺逆犯或強行平均發展（把最鋒利的長板磨平反而失去不可替代性）。",
    rescueMechanism: "順著本氣方向走到極致，並以食傷把單點極致天賦轉化為代表作。",
    modernGuidance: "屬於極端專才與風格鮮明型格局；與其補齊所有短板，不如把最強天賦推到業界前 1%。",
    careerLens: "個人風格與專長極度鮮明，把核心長板做到極致遠比追求面面俱到更具市場溢價。",
    relationshipLens: "情感濃度高且態度鮮明，與欣賞你獨特個性、願意互補協作的伴侶最容易走遠。",
    alternateGuidance: "別為了迎合大眾而削平個人特色，把最鋒利的專長持續輸出成作品就是最穩固的護城河。",
  },
  {
    ruleId: "ZPZQ-18",
    patternName: "兩神成象格",
    aliases: ["兩神成象", "兩氣成象"],
    book: "子平真詮",
    chapter: "論兩神成象・相生與相剋",
    classicalQuote: "兩氣均停成象，相生者喜通關洩秀，相剋者必得通關之神調停乃貴。",
    formationCondition: "原局由兩種強勢五行分庭抗禮（如木火通明、金水相涵、水火既濟），氣勢均衡。",
    breakerRisk: "忌第三股雜氣打破雙軸平衡，或兩氣相剋卻缺乏通關五行導致內耗。",
    rescueMechanism: "相生局走兩神順勢運即發；相剋局首重尋找「通關五行」作為雙邊橋樑。",
    modernGuidance: "天生具備跨領域雙引擎（如技術 × 美學、理性 × 商業）；善用橋樑角色整合兩端資源，回報最高。",
    careerLens: "同時掌握兩組互補能力，在跨部門整合、雙語或雙專長橋樑位置上特別難以替代。",
    relationshipLens: "內在同時兼具理性與感性兩面，溝通時讓對方知道你當下需要的是解方還是陪伴，默契最好。",
    alternateGuidance: "善用雙引擎優勢做資源整合，避免被第三股無關雜務分散原本均衡的節奏。",
  },
];

export const ZIPING_ZHENQUAN_18_PATTERNS = ZIPING_ZHENQUAN_10_PATTERNS;

export const SHENFENG_BINGYAO_6_SYNDROMES: readonly ShenfengBingYaoEntry[] = [
  {
    ruleId: "SFTK-01",
    syndromeName: "官殺過重無制（壓力過載證）",
    book: "神峰通考",
    chapter: "病藥說・有病方為貴",
    classicalQuote: "有病方為貴，無傷不是奇；格中如去病，財祿兩相隨。",
    rootImbalance: "外部責任、規則考核或環境壓力遠大於日主承載底氣，容易長期緊繃與過度迎合。",
    remedyPrescription: "首選「印星」補充知識護城河與休養空間，次選「食傷」建立清楚拒絕界線與專業輸出。",
    actionGuardrail: "接案或承擔職責前先核算時間上限，把說「不」寫成標準流程，別用燃燒健康換取認可。",
    wealthLens: "財務上切忌為了面子或外部期待硬扛超額承諾，穩健主業收入搭配清楚報價單最能保本。",
    healthRhythmLens: "壓力過載容易反映在肩頸緊繃與淺眠，固定下班切斷工作訊息並保留每週放空回充時段最見效。",
  },
  {
    ruleId: "SFTK-02",
    syndromeName: "財多身弱（負荷失衡證）",
    book: "神峰通考",
    chapter: "病藥說・財星見比劫",
    classicalQuote: "如用財見比肩為病，喜見官殺為藥也。",
    rootImbalance: "眼前機會與事務遠多於個人精力與資金儲備，容易看得到卻拿不穩、身心透支。",
    remedyPrescription: "以「比劫」尋找靠譜盟友分工共擔，以「印星」沉澱體力與核心方法，收斂戰線集中火力。",
    actionGuardrail: "同時推進的重點專案不超過 2 項；遇到高槓桿投資或過度擴張邀約，一律先留足 6 個月現金緩衝。",
    wealthLens: "先守住現金流安全墊再談放大規模，挑選投報比最高的一兩件事深做，遠勝全面撒網。",
    healthRhythmLens: "精力透支多半源自同時開太多戰線，把睡眠與飲食節律排進每日行程表，體力穩了財運才接得住。",
  },
  {
    ruleId: "SFTK-03",
    syndromeName: "印旺埋身（思多行少證）",
    book: "神峰通考",
    chapter: "病藥說・食傷忌印",
    classicalQuote: "如用食神傷官，以印為病，喜財為藥也。",
    rootImbalance: "資訊吸收、顧慮防備或依賴慣性過重，導致研究很多卻遲遲不願上線驗證。",
    remedyPrescription: "以「財星」設定務實的商業驗收日與收款目標，以「食傷」強制產出最小可行作品。",
    actionGuardrail: "每週為自己訂一個公開交付節點，先做到 75 分上線再迭代，避免陷入無止境準備。",
    wealthLens: "別讓好點子只停留在筆記裡，替每一階段學習設定具體變現驗收日，現金流才會跟著流動。",
    healthRhythmLens: "思慮過重容易腦疲勞與久坐循環差，用規律快走、流汗運動把注意力從腦袋拉回身體最舒暢。",
  },
  {
    ruleId: "SFTK-04",
    syndromeName: "食傷洩氣（燃燒輸出證）",
    book: "神峰通考",
    chapter: "病藥說・食傷洩身",
    classicalQuote: "若八字重重疊傷官食神，日主原又衰退弱，急須行印運以破其傷官。",
    rootImbalance: "想法、情緒表達與創意輸出消耗極快，容易前期爆發力強、後期能量枯竭。",
    remedyPrescription: "以「印星」建立固定睡眠、深度閱讀與回充機制，讓每次輸出背後都有系統化複用資產。",
    actionGuardrail: "把重複性創作整理成可複用的方法論，避免每次專案都從零硬磨透支心力。",
    wealthLens: "將一次性勞力輸出轉成可重複銷售的產品、教材或顧問標準包，既省力又能拉高利潤率。",
    healthRhythmLens: "高強度輸出後務必安排安靜回充日，忌連續熬夜趕工，守住睡眠深度才不會靈感斷電。",
  },
  {
    ruleId: "SFTK-05",
    syndromeName: "比劫奪財（內耗分利證）",
    book: "神峰通考",
    chapter: "病藥說・比劫奪財",
    classicalQuote: "如用財見比肩為病，喜見官殺為藥也。",
    rootImbalance: "同儕競爭激烈、合夥權責模糊，或人情支出與無效社交不斷稀釋自身成果。",
    remedyPrescription: "以「官星」建立清楚合約與分工紅線，或以「食傷」打造差異化個人品牌跳脫同質競爭。",
    actionGuardrail: "凡涉及金錢往來與股權分工一律白紙黑字，果斷刪減只耗時間不產價值的無效應酬。",
    wealthLens: "對親友借貸、跟風合夥與情緒性請客設下年度上限，把利潤優先鎖入獨立專戶最能聚財。",
    healthRhythmLens: "減少耗神的無效社交與比較心態，將省下的時間拿來運動與獨處復原，精力回升極快。",
  },
  {
    ruleId: "SFTK-06",
    syndromeName: "寒暖燥濕偏枯（調候失衡證）",
    book: "神峰通考",
    chapter: "病藥說・寒暖調候（兼參星命通例）",
    classicalQuote: "蓋人之造化，雖貴中和；若一於中和，則安得探其消息，而論其休咎也。",
    rootImbalance: "生於極寒（亥子丑月）或極燥（巳午未月）而缺乏反相五行調節，節奏容易過於保守緊縮或急躁冒進。",
    remedyPrescription: "寒濕局以「丙丁火」提振行動熱度與對外連結；炎燥局以「壬癸水」降溫止損、保留策略緩衝。",
    actionGuardrail: "重大決策前刻意引入與自己性格相反的顧問視角（急則緩之、冷則暖之），即可大幅降低判斷盲區。",
    wealthLens: "寒局宜借外力與主動曝光開源，燥局宜靠冷靜估值與分批進場防追高殺低。",
    healthRhythmLens: "對季節交替特別敏感，寒局重保暖與晨間日照，燥局重補水降火與午間短歇，體感落差最明顯。",
  },
  {
    ruleId: "SFTK-07",
    syndromeName: "蓋頭截腳（干支相剋證）",
    book: "神峰通考",
    chapter: "蓋頭說",
    classicalQuote: "八字中上四個字是頭也，下地支四字是肚腹四肢也。凡有所害之物，露出頭面，便是動物，就能作害。",
    rootImbalance: "表面意願與實際資源基礎方向相反，容易出現想推進卻卡在執行細節的斷層。",
    remedyPrescription: "透過歲運或外部團隊補齊缺失的通關五行，先打通執行面瓶頸再放大規模。",
    actionGuardrail: "任何新計畫啟動前先做 1 週小規模可行性驗證，確認底層資源到位再全力投入。",
    wealthLens: "投資與副業先用小額試單驗證回款週期，確認底層通路順暢再逐步加碼，避免卡在半途。",
    healthRhythmLens: "心急但體力跟不上時最容易煩躁，把大目標拆成每日可完成的輕量節奏，身心自然同步。",
  },
  {
    ruleId: "SFTK-08",
    syndromeName: "覆載失衡（上下不通證）",
    book: "神峰通考",
    chapter: "動靜說",
    classicalQuote: "以人之八字天干透露於上者，為之動也；以人之八字支隱藏於下者，為之靜也。",
    rootImbalance: "對外呈現的形象定位與私下真實能量配置不一致，長期硬撐容易疲累。",
    remedyPrescription: "調整工作形式與對外角色，讓外在定位貼合內在最順手的天賦節奏。",
    actionGuardrail: "定期盤點每週最耗電的三件事，能外包或標準化的果斷交出，只保留高順流核心工作。",
    wealthLens: "選擇與自身真實節奏相合的賺錢方式，不硬學別人的高壓模式，反而能走得久、留得多。",
    healthRhythmLens: "外在硬撐與內在疲憊落差大時容易慢性倦怠，每週預留半天完全不扮演任何角色的復原時間。",
  },
  {
    ruleId: "SFTK-09",
    syndromeName: "動靜失節（歲運躁動證）",
    book: "神峰通考",
    chapter: "動靜說",
    classicalQuote: "何以為之動也？其體屬陽，陽主動。何以為之靜也？其體屬陰，陰主靜。",
    rootImbalance: "流年多柱逢沖合時，外部邀約與變動接踵而至，若缺乏篩選標準極易被事件牽著走。",
    remedyPrescription: "以靜制動：事前寫好年度前三大不變原則，不符合原則的變動一律禮貌婉拒。",
    actionGuardrail: "面臨突發轉折時先緩 72 小時再拍板，確認是長期趨勢而非一時情緒衝動。",
    wealthLens: "變動期把資金分成核心長抱與機動小倉，絕不因一時消息面大幅換倉。",
    healthRhythmLens: "行程變動頻繁時容易打亂作息，出差或忙碌週更要守住固定起床與補水習慣。",
  },
  {
    ruleId: "SFTK-10",
    syndromeName: "真神得用（中和清純證）",
    book: "神峰通考",
    chapter: "病藥說・中和無病",
    classicalQuote: "若八字純然不旺不弱，原財官印俱無損傷，日干之氣又得中和，此是平常人也。",
    rootImbalance: "原局五行結構相對均衡，無劇烈偏枯衝突，反而在缺乏外部目標時容易安於現狀。",
    remedyPrescription: "主動設定具挑戰性的三年階梯目標，在平順底盤上疊加複利型資產與技能。",
    actionGuardrail: "順境中保持危機意識與每年一次技能升級，把平穩優勢轉化為長期領先距離。",
    wealthLens: "穩健底盤最適合做長期複利配置與定期定額，靠時間拉開財富差距而非賭短線暴漲。",
    healthRhythmLens: "底子平穩但忌久安鬆懈，維持每週三次規律心肺與肌力訓練，就能長期保持高續航狀態。",
  },
];

export const SHENFENG_BINGYAO_10_SYNDROMES = SHENFENG_BINGYAO_6_SYNDROMES;

/**
 * Deterministic live audit matching a BaZi chart against 《子平真詮》 & 《神峰通考》 canons.
 */
export function auditZipingShenfengCanon(params: {
  patternName?: string;
  dayMasterStrength: string;
  usefulGods: string[];
  avoidGods: string[];
  monthBranch: string;
  tenGodSummary?: string;
}): ZipingShenfengAuditResult {
  const patText = `${params.patternName || ""} ${params.tenGodSummary || ""}`;
  // 格局比對紀律（第二期信任修復）：只認 patternName 本身的精確比對。
  // 十神透干摘要（tenGodSummary）僅供神峰證型參照，絕不可參與格局判定——
  // 否則「正印格＋正官透干」會被子字串誤判為正官格（同系統內部矛盾）。
  const rawPattern = (params.patternName || "").trim();
  const corePattern = rawPattern.replace(/（[^）]*）/g, "").trim();
  const matchedZiping =
    ZIPING_ZHENQUAN_10_PATTERNS.find((entry) => entry.patternName === rawPattern) ??
    ZIPING_ZHENQUAN_10_PATTERNS.find(
      (entry) =>
        entry.patternName.replace(/（[^）]*）/g, "") === corePattern ||
        entry.aliases.some((alias) => alias === corePattern || `${alias}格` === corePattern),
    ) ??
    // 無對應原典條目（如比肩格／劫財格）時退至建祿格（月劫）中性條目，
    // 不再默默冒充正官格。
    ZIPING_ZHENQUAN_10_PATTERNS.find((entry) => entry.patternName === "建祿格")!;

  const strength = params.dayMasterStrength || "";
  const isBalanced = strength.includes("中和") || strength.includes("平衡");
  const isWeak = !isBalanced && (strength.includes("弱") || strength.includes("衰") || strength.includes("從"));
  const isStrong = !isBalanced && (strength.includes("旺") || strength.includes("強"));
  const isColdOrHot = ["亥", "子", "丑", "巳", "午", "未"].includes(params.monthBranch);
  const avoidStr = params.avoidGods.join("");

  let matchedShenfeng: ShenfengBingYaoEntry;
  if (isBalanced) {
    matchedShenfeng =
      isColdOrHot && (avoidStr.includes("水") || avoidStr.includes("火"))
        ? SHENFENG_BINGYAO_6_SYNDROMES[5] // 寒暖燥濕偏枯
        : SHENFENG_BINGYAO_6_SYNDROMES[9]; // 真神得用（中和清純證）
  } else if (isWeak && (patText.includes("七殺") || patText.includes("官"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[0]; // 官殺過重無制
  } else if (isWeak && patText.includes("財")) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[1]; // 財多身弱
  } else if (isWeak && (patText.includes("食") || patText.includes("傷"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[3]; // 食傷洩氣
  } else if (isStrong && patText.includes("印")) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[2]; // 印旺埋身
  } else if (isStrong && (patText.includes("祿") || patText.includes("刃") || patText.includes("劫"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[4]; // 比劫奪財
  } else if (isColdOrHot && (avoidStr.includes("水") || avoidStr.includes("火"))) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[5]; // 寒暖燥濕偏枯
  } else if (isStrong) {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[6]; // 蓋頭截腳
  } else {
    matchedShenfeng = SHENFENG_BINGYAO_6_SYNDROMES[7]; // 覆載失衡
  }

  const usefulLabel = params.usefulGods.length > 0 ? params.usefulGods.join("、") : "中和調候";
  const shortSyndrome = matchedShenfeng.syndromeName.split("（")[0];
  const variantIdx =
    (ZIPING_ZHENQUAN_10_PATTERNS.indexOf(matchedZiping) +
      SHENFENG_BINGYAO_6_SYNDROMES.indexOf(matchedShenfeng)) %
    3;
  const briefTemplates = [
    `本盤以《子平真詮》「${matchedZiping.patternName}」立局，對應《神峰通考》「${shortSyndrome}」之象，調節核心落在「${usefulLabel}」。`,
    `依《子平真詮》「${matchedZiping.patternName}」觀其成敗，並參《神峰通考》「${shortSyndrome}」對症調理，善用「${usefulLabel}」最能化阻力為助力。`,
    `格局主軸屬「${matchedZiping.patternName}」，體質重心對應《神峰通考》「${shortSyndrome}」，實務上以補強「${usefulLabel}」為最省力的平衡之道。`,
  ];

  return {
    zipingPattern: matchedZiping,
    shenfengPrescription: matchedShenfeng,
    traceableRuleIds: [matchedZiping.ruleId, matchedShenfeng.ruleId],
    synthesisBrief: briefTemplates[variantIdx],
  };
}

/** 《神峰通考》病藥／動靜／蓋頭增收（不計入 SFTK-01..10 稽核條數） */
export interface ShenfengDeepCanon {
  ruleId: string;
  citation: string;
  title: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const SHENFENG_BINGYAO_DEEP_DB: readonly ShenfengDeepCanon[] = [
  {
    ruleId: "SFXD-01",
    citation: "《神峰通考・病藥說》",
    title: "有病方為貴",
    classicalQuote: "有病方為貴，無傷不是奇；格中如去病，財祿兩相隨。",
    plainInterpretation: "盤中若有明顯偏枯，能找到對應的藥，反而較能成事。先指出病在哪裡，再談用神。",
  },
  {
    ruleId: "SFXD-02",
    citation: "《神峰通考・病藥說》",
    title: "病是所害之神，藥是去病之字",
    classicalQuote: "何以為之病？原八字中原所害之神也。何以為之藥？如八字原有所害之字，而得一字以去之。",
    plainInterpretation: "病是拖累全局的那個字，藥是能把它拿掉或制衡的那個字。先定位，再處方。",
  },
  {
    ruleId: "SFXD-03",
    citation: "《神峰通考・病藥說》",
    title: "從重者論",
    classicalQuote: "宜將以上各火做一處看，或為病，或非病。故曰：從重者論。此理是看命下手處。",
    plainInterpretation: "同一五行要合併計算輕重。先看最重的那股氣，避免被零碎藏干帶偏。",
  },
  {
    ruleId: "SFXD-04",
    citation: "《神峰通考・病藥說》",
    title: "病重藥重，仍取中和",
    classicalQuote: "或本身病重而得藥重，又宜行運，以取其中和。若病而藥，大富貴之人也。",
    plainInterpretation: "藥力太猛也要靠歲運回到中和。去病之後，重點轉為穩定節奏。",
  },
  {
    ruleId: "SFXD-05",
    citation: "《神峰通考・動靜說》",
    title: "天干為動，地支為靜",
    classicalQuote: "以人之八字天干透露於上者，為之動也；以人之八字支隱藏於下者，為之靜也。",
    plainInterpretation: "透出天干的力量較容易被看見、也較容易互相作用；藏在地支的力量要等沖合才顯。",
  },
  {
    ruleId: "SFXD-06",
    citation: "《神峰通考・動靜說》",
    title: "動攻動，靜攻靜",
    classicalQuote: "天干之動，只能攻得天干之動，不能攻地支之靜也。地支之靜，只能攻得地支之靜，不能攻天干之動也。",
    plainInterpretation: "天干交戰與地支交戰要分開看。表面衝突與底層結構不一定同時爆發。",
  },
  {
    ruleId: "SFXD-07",
    citation: "《神峰通考・動靜說》",
    title: "四庫須沖開",
    classicalQuote: "辰戌丑未四地支之物，乃天地四方收藏之庫，極牢固。真要沖開之，就如有了鎖匙。",
    plainInterpretation: "四庫收藏財官印，平常不易取出。逢沖才像拿到鑰匙，宜提前準備承接。",
  },
  {
    ruleId: "SFXD-08",
    citation: "《神峰通考・蓋頭說》",
    title: "天干如頭，地支如腹",
    classicalQuote: "八字中上四個字是頭也，下地支四字是肚腹四肢也。凡有所害之物，露出頭面，便是動物，就能作害。",
    plainInterpretation: "透干的忌神較難掩飾。先看天干露出什麼，再看地支是否撐得住。",
  },
  {
    ruleId: "SFXD-09",
    citation: "《神峰通考・蓋頭說》",
    title: "蓋頭決定出頭與否",
    classicalQuote: "雖運上地支有甲乙丙丁，亦被庚辛壬癸蓋了頭，此地支雖有甲乙丙丁，亦不能作福。",
    plainInterpretation: "地支有用神，若天干被忌神蓋住，力量仍出不來。歲運先看天干是否放行。",
  },
  {
    ruleId: "SFXD-10",
    citation: "《神峰通考・病藥說》",
    title: "中和無病則平常",
    classicalQuote: "若八字純然不旺不弱，原財官印俱無損傷，日干之氣又得中和，此是平常人也。",
    plainInterpretation: "結構太平穩時，爆發力未必強。可主動設定可累積的目標，把平穩轉成長線優勢。",
  },
];
