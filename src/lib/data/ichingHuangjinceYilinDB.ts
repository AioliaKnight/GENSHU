/**
 * 《卜筮正宗・黃金策千金賦》六大分科占斷總綱 × 《焦氏易林》核心變卦意象庫
 *
 * 1. 《卜筮正宗・黃金策》（HJC-01..HJC-06）：清代王洪緒彙編之六爻分類占斷實戰鐵律，
 *    明確指出求財、功名事業、婚姻感情、身心健康、法務官司、出行遷移的用神取法與應期樞紐。
 * 2. 《焦氏易林》（YILIN-01..YILIN-16）：西漢焦延壽變卦詩象精華，結合本卦與之卦動態提供古典文學意象與決策隱喻。
 */

export interface HuangjinceDomainRule {
  ruleId: string;
  domain: "求財投資" | "功名事業" | "婚姻感情" | "身心健康" | "法務官司" | "出行遷移";
  yongShen: string;
  yuanShen: string;
  jiShen: string;
  classicalVerse: string;
  timingKey: string;
  modernGuidance: string;
}

export interface YilinTransitionImage {
  ruleId: string;
  trigramKey: string;
  title: string;
  yilinVerse: string;
  symbolicImage: string;
  strategicTakeaway: string;
}

export const HUANGJINCE_6_DOMAINS_DB: HuangjinceDomainRule[] = [
  {
    ruleId: "HJC-01",
    domain: "求財投資",
    yongShen: "妻財爻（現金流與實質收益）",
    yuanShen: "子孫爻（財源、客群、產品力）",
    jiShen: "兄弟爻（競爭分潤、意外開支）",
    classicalVerse: "《黃金策》：財福俱旺，源遠流長；有財無福，一時之利；兄動劫財，防人爭奪。",
    timingKey: "妻財爻臨日辰、逢值、逢合或子孫爻發動生財之日為進帳應期。",
    modernGuidance: "判斷投資或專案能不能賺長久，先看「子孫（產品與客源）」是否旺相；若兄弟過旺，務必避開價格戰與不透明合夥。",
  },
  {
    ruleId: "HJC-02",
    domain: "功名事業",
    yongShen: "官鬼爻（職位、權責、核心專案）",
    yuanShen: "妻財爻（業績與預算支撐）",
    jiShen: "子孫爻（思變離職、挑戰體制）",
    classicalVerse: "《黃金策》：官旺身興，青雲直上；父動護官，文書必成；子動傷官，防多生變。",
    timingKey: "官鬼或父母爻臨值、出空、逢沖開墓庫之日為錄取、簽約或升遷應期。",
    modernGuidance: "求職、考證或晉升首重官鬼與父母（證照合約）雙旺；若子孫發動，代表你內心更傾向自主創業或自由接案。",
  },
  {
    ruleId: "HJC-03",
    domain: "婚姻感情",
    yongShen: "男占妻財爻／女占官鬼爻（兼看世應關係）",
    yuanShen: "世應相生相合（雙方意願共振）",
    jiShen: "世應相沖相剋、間爻發動（第三阻礙）",
    classicalVerse: "《黃金策》：世應相生，琴瑟和鳴；間爻發動，事多阻隔；財官得位，良緣可期。",
    timingKey: "用神與世爻逢六合、填實或沖開阻礙間爻之月日為關係明朗期。",
    modernGuidance: "感情能否走遠，不只看個人感覺，更看世應是否互生與間爻有無外部雜音；溝通先清掉誤會媒介最有效。",
  },
  {
    ruleId: "HJC-04",
    domain: "身心健康",
    yongShen: "世爻（自身元氣）與子孫爻（醫藥康復力）",
    yuanShen: "子孫旺相（對症調理、休養見效）",
    jiShen: "官鬼持世或化進神（壓力病灶纏綿）",
    classicalVerse: "《黃金策》：子孫為福德之神，醫藥之主；見子孫旺動制鬼，雖憂必癒。",
    timingKey: "子孫爻臨值制鬼、或官鬼入墓受剋之日為症狀明顯緩解期。",
    modernGuidance: "卦象僅供身心壓力與節奏提醒；遇持續不適務必尋求正規醫療評估，並同步縮減過勞源頭。",
  },
  {
    ruleId: "HJC-05",
    domain: "法務官司",
    yongShen: "官鬼爻（裁決機構）與父母爻（證據文書）",
    yuanShen: "世爻旺相得日建生扶（立場站得住腳）",
    jiShen: "官鬼剋世、應爻旺而剋世（對手佔優）",
    classicalVerse: "《黃金策》：世旺應衰，我勝彼負；官父相生助世，理直氣壯；若見世應相合，和解為上。",
    timingKey: "父母文書臨值或官鬼逢合之日為調解、開庭或結論出爐期。",
    modernGuidance: "談判與法務爭議首重「父母爻（完整書面證據鏈）」；若世應相合，以務實條件達成和解往往成本最低。",
  },
  {
    ruleId: "HJC-06",
    domain: "出行遷移",
    yongShen: "世爻（行人自身）與父母爻（交通／居所）",
    yuanShen: "世爻逢馬星生合（行程順暢）",
    jiShen: "官鬼發動剋世、父母逢沖破（延誤變動）",
    classicalVerse: "《黃金策》：世旺無傷，一路平安；驛馬生世，速達得利；鬼動剋身，改期慎行。",
    timingKey: "驛馬發動或世爻逢沖動啟程之日為實際動身或落地節點。",
    modernGuidance: "出差、搬遷或跨境佈局前先確認交通、簽證與合約細節（父母爻），預留緩衝時間即可化解多數突發延誤。",
  },
];

export const JIAOSHI_YILIN_16_IMAGES_DB: YilinTransitionImage[] = [
  {
    ruleId: "YILIN-01",
    trigramKey: "乾",
    title: "《焦氏易林・乾之象》道陟多阪，胡言連蹇；終得高岡，君子自強",
    yilinVerse: "道陟多阪，終登高岡；剛健有常，百事克昌。",
    symbolicImage: "攀登峻嶺雖多蜿蜒坡道，然步履剛健不停，終能登頂俯瞰全局。",
    strategicTakeaway: "主動扛起領導節奏，不因前期阻力動搖長期標準。",
  },
  {
    ruleId: "YILIN-02",
    trigramKey: "坤",
    title: "《焦氏易林・坤之象》不風不雨，白日皎皎；厚德載物，安貞獲吉",
    yilinVerse: "不風不雨，白日皎皎；厚載群生，倉廩豐飽。",
    symbolicImage: "晴朗平穩的大地氣場，適合默默耕耘、整合後勤與累積底蘊。",
    strategicTakeaway: "此時宜守中包容、穩固基本盤，借團隊協作而非孤軍突進。",
  },
  {
    ruleId: "YILIN-03",
    trigramKey: "震",
    title: "《焦氏易林・震之象》春雷一動，百草萌芽；驚而不亂，先聲奪人",
    yilinVerse: "雷行電發，萬物萌新；持敬不亂，反獲奇勳。",
    symbolicImage: "突發變動如同春雷乍響，雖帶來短暫震盪，卻也是破土新局的開端。",
    strategicTakeaway: "對突發消息保持冷靜，第一時間搶佔主動敘事與行動先機。",
  },
  {
    ruleId: "YILIN-04",
    trigramKey: "巽",
    title: "《焦氏易林・巽之象》清風微動，草木從偃；柔順滲透，漸進成局",
    yilinVerse: "清風入林，無孔不達；申命行事，久而見功。",
    symbolicImage: "和風細雨般的持續溝通與滲透，比一次硬碰硬更具穿透力。",
    strategicTakeaway: "透過分階段溝通、建立共識與口碑擴散，順勢拿下長期結果。",
  },
  {
    ruleId: "YILIN-05",
    trigramKey: "坎",
    title: "《焦氏易林・坎之象》涉川履冰，心誠乃濟；深谷藏珠，歷險成智",
    yilinVerse: "重淵多險，維心亨通；謹慎行舟，終達彼岸。",
    symbolicImage: "行經深水急流考驗定力與風險控管，但也蘊藏常人難以觸及的深層紅利。",
    strategicTakeaway: "備妥安全墊與替代方案，步步為營就能把風險化為護城河。",
  },
  {
    ruleId: "YILIN-06",
    trigramKey: "離",
    title: "《焦氏易林・離之象》明鏡高懸，照破群疑；文采昭著，依附中正",
    yilinVerse: "重明麗正，光被四方；去偽存真，名實相彰。",
    symbolicImage: "陽光穿透迷霧、真相與焦點清晰顯露，極利公開呈現與品牌曝光。",
    strategicTakeaway: "把資訊透明化、作品視覺化，靠專業辨識度贏得信任。",
  },
  {
    ruleId: "YILIN-07",
    trigramKey: "艮",
    title: "《焦氏易林・艮之象》止於其所，山岳不移；暫停復盤，蓄勢待發",
    yilinVerse: "高山仰止，止得其時；靜觀其變，無咎無悔。",
    symbolicImage: "山勢沉穩停駐，提醒此刻最值錢的動作是「停下來校準界線」。",
    strategicTakeaway: "切勿盲目擴張或情緒加碼，先收斂邊界、整理內部再出發。",
  },
  {
    ruleId: "YILIN-08",
    trigramKey: "兌",
    title: "《焦氏易林・兌之象》麗澤相滋，笑語生財；以誠相悅，貴人自來",
    yilinVerse: "雙澤相潤，喜氣盈門；和悅議事，事半功倍。",
    symbolicImage: "雙湖交匯、氛圍融洽，最利合作談判、社群凝聚與口碑傳播。",
    strategicTakeaway: "用雙贏語氣開啟對話，在輕鬆互動中敲定關鍵資源合作。",
  },
  {
    ruleId: "YILIN-09",
    trigramKey: "泰轉",
    title: "《焦氏易林・交泰之象》天地和合，上下通流；順風揚帆，宜早佈局",
    yilinVerse: "陰陽和暢，百脈通流；順勢而進，功業可收。",
    symbolicImage: "上下資源暢通無阻的黃金視窗期，適合推進核心合作與重點里程碑。",
    strategicTakeaway: "把握順暢視窗果斷簽署與執行，同時預留居安思危的備案。",
  },
  {
    ruleId: "YILIN-10",
    trigramKey: "否轉",
    title: "《焦氏易林・傾否之象》塞極必通，韜光養晦；去蕪存菁，靜待轉機",
    yilinVerse: "閉塞將盡，微陽已生；儉德避難，以待清平。",
    symbolicImage: "外在阻力雖大，但正是清理無效成本與練就內功的轉折前夜。",
    strategicTakeaway: "先砍掉低效消耗、保留核心現金與精力，待風向反轉即可率先突圍。",
  },
  {
    ruleId: "YILIN-11",
    trigramKey: "既濟",
    title: "《焦氏易林・既濟之象》水火相成，功業初定；慎終如始，防微杜漸",
    yilinVerse: "初吉終亂，戒於既成；常修制度，長保康寧。",
    symbolicImage: "階段性成果已經成形，真正的考驗在於收尾細節與後續維護。",
    strategicTakeaway: "完成度達 90% 時最不可鬆懈，把驗收、合約與售後閉環做滿。",
  },
  {
    ruleId: "YILIN-12",
    trigramKey: "未濟",
    title: "《焦氏易林・未濟之象》小狐汔濟，慎辨方物；留有餘地，後勁無窮",
    yilinVerse: "將濟未濟，慎擇其途；徐行審勢，終成大圖。",
    symbolicImage: "距目標僅一步之遙，切忌急躁搶快，精準分類與微調即可成功過河。",
    strategicTakeaway: "放慢最後一哩的決策速度，逐項核對前提假設再正式落地。",
  },
  {
    ruleId: "YILIN-13",
    trigramKey: "革轉",
    title: "《焦氏易林・革故之象》豹變文蔚，舊殼已蛻；順天應人，大破大立",
    yilinVerse: "革故鼎新，時至乃行；孚信於眾，百業更新。",
    symbolicImage: "舊模式已到天花板，唯有主動升級架構與定位才能打開下一輪成長。",
    strategicTakeaway: "先對核心團隊說明改革理由與願景，再俐落切換至新方案。",
  },
  {
    ruleId: "YILIN-14",
    trigramKey: "鼎轉",
    title: "《焦氏易林・凝命之象》鑄鼎象物，養賢聚能；系統成形，價值倍增",
    yilinVerse: "鼎器既立，調和五味；賢才並進，久遠其利。",
    symbolicImage: "資源、人才與方法論正在熔鑄成穩固容器，邁向可複製規模化階段。",
    strategicTakeaway: "把過往經驗沉澱為標準化流程與產品，準備承接更大量級的合作。",
  },
  {
    ruleId: "YILIN-15",
    trigramKey: "豐轉",
    title: "《焦氏易林・日中則昃》盛大豐盈，宜照天下；高峰控險，居盛思危",
    yilinVerse: "日中見盛，光輝遠揚；防盈戒滿，福澤綿長。",
    symbolicImage: "能量與成果正處波峰，既要大膽收割影響力，也要提早鎖定部分獲利。",
    strategicTakeaway: "趁高點擴大品牌護城河並落袋部分收益，避免在最高點過度槓桿。",
  },
  {
    ruleId: "YILIN-16",
    trigramKey: "復轉",
    title: "《焦氏易林・一陽來復》冬至微陽，生機重啟；小步試行，日漸宏大",
    yilinVerse: "剝極必復，一陽初萌；休養生息，漸見春榮。",
    symbolicImage: "低谷已經過去、新的生命力正悄然萌發，宜溫和培育而非拔苗助長。",
    strategicTakeaway: "從最小可行專案重新啟動節奏，讓正向回饋一步步滾大動能。",
  },
];

export function lookupYilinTransitionImage(primaryHexNum: number, changedHexNum?: number): YilinTransitionImage {
  const seed = Math.abs((primaryHexNum || 1) * 7 + (changedHexNum || primaryHexNum || 1) * 3);
  return JIAOSHI_YILIN_16_IMAGES_DB[seed % JIAOSHI_YILIN_16_IMAGES_DB.length];
}
