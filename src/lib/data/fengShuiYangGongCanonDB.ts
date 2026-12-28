/**
 * 楊公風水形巒理氣專庫 (Yang Gong FengShui Landform & Qi Canon Database)
 * Pure data layer: zero imports from engines or UI.
 * Sources: 唐・楊筠松《撼龍經》《疑龍經》《天玉經》《青囊奧語》（公版古典轉寫繁體）
 */

export interface YangGongNineStarDragon {
  ruleId: string;
  starName: string;
  element: "木" | "土" | "金" | "火" | "水";
  landformShape: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  modernUrbanMapping: string;
  spaceTip: string;
}

export interface YangGongLandformRule {
  ruleId: string;
  title: string;
  domain: "形巒優先" | "水口與明堂" | "三般卦與理氣" | "現代空間轉譯";
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
  actionTip: string;
}

export const YANGGONG_NINE_STAR_DRAGONS_DB: readonly YangGongNineStarDragon[] = [
  {
    ruleId: "YG-D01",
    starName: "貪狼星（木）",
    element: "木",
    landformShape: "挺拔圓直如春筍、端正秀麗",
    citation: "《撼龍經・貪狼星》",
    classicalQuote: "貪狼星形如筍生，平地突起最清榮；若有文筆尖秀應，世代文章顯清名。",
    plainInterpretation: "貪狼屬木，主生發、創意、文教與長期成長性；形態端直而不過於孤削，最利於研究、教育與品牌內容累積。",
    modernUrbanMapping: "視野開朗、建築線條修長俐落、周邊綠帶與學區書香氣濃厚的環境。",
    spaceTip: "書房與工作室可配置挺拔常綠植栽與溫潤木質書桌，強化思緒延伸與專注力。",
  },
  {
    ruleId: "YG-D02",
    starName: "巨門星（土）",
    element: "土",
    landformShape: "方正厚重如屏帳、頂平體穩",
    citation: "《撼龍經・巨門星》",
    classicalQuote: "巨門星體正端方，四面周圍無缺傷；厚重敦實藏生氣，能聚人和與久長。",
    plainInterpretation: "巨門屬土，主信譽、厚載、家庭安定與企業護城河；格局方正無缺角，最能承載長期資金與穩定關係。",
    modernUrbanMapping: "格局方正、棟距寬敞、地基穩固且社區管理良善的住宅與商辦。",
    spaceTip: "客廳與核心辦公區保持動線方正開闊，避免在動線中央堆置雜物破壞穩定氣場。",
  },
  {
    ruleId: "YG-D03",
    starName: "祿存星（土）",
    element: "土",
    landformShape: "上圓下闊如覆釜、旁帶枝腳",
    citation: "《撼龍經・祿存星》",
    classicalQuote: "祿存體勢似瓢瓜，枝腳紛繁易雜斜；若得收斂歸正脈，亦能守業起田家。",
    plainInterpretation: "祿存氣勢偏厚雜，若缺乏梳理容易繁瑣分心；唯有收斂支線、立清規矩，才能化繁為實質資產。",
    modernUrbanMapping: "周邊巷弄較複雜、人車支線多的混合商住區，關鍵在於隔音與出入口收斂。",
    spaceTip: "玄關與收納區採封閉式櫃體整理雜物，視覺清爽後決策干擾會大幅下降。",
  },
  {
    ruleId: "YG-D04",
    starName: "文曲星（水）",
    element: "水",
    landformShape: "蜿蜒靈動如水波、柔順起伏",
    citation: "《撼龍經・文曲星》",
    classicalQuote: "文曲星形似水蛇，柔順蜿蜒意不斜；喜得清流環抱處，巧藝靈思潤物華。",
    plainInterpretation: "文曲屬水，主靈感、審美、傳播與人際彈性；流暢有度時才華橫溢，過度曲折無界時則易情緒浮動。",
    modernUrbanMapping: "臨河濱公園、弧線林蔭道或文化藝術聚落的柔和街廓。",
    spaceTip: "創作空間適合柔和間接光與流線型家具，同時設定固定截稿節奏穩住落地。",
  },
  {
    ruleId: "YG-D05",
    starName: "廉貞星（火）",
    element: "火",
    landformShape: "高聳尖銳如火焰、氣勢凌厲",
    citation: "《撼龍經・廉貞星》",
    classicalQuote: "廉貞火性最炎威，高聳層巒勢欲飛；必待剝換成柔秀，方堪作穴納清輝。",
    plainInterpretation: "廉貞屬火，代表高能見度、銳氣與突破力，但火氣太直易生燥壓，必須經過「剝換」轉為溫潤方能久居。",
    modernUrbanMapping: "高密度玻璃帷幕商辦核心或尖銳地標周邊，氣場強但節奏緊繃。",
    spaceTip: "高壓辦公環境宜加入霧面大地色織品與柔光濾鏡，幫神經系統適度降溫。",
  },
  {
    ruleId: "YG-D06",
    starName: "武曲星（金）",
    element: "金",
    landformShape: "圓淨飽滿如覆鐘、輪廓清晰",
    citation: "《撼龍經・武曲星》",
    classicalQuote: "武曲形圓如覆鐘，清剛挺立氣從容；不偏不倚成威望，定鼎決策最稱雄。",
    plainInterpretation: "武曲屬金，主執行力、專業權威、財務紀律與明快決斷；氣場純淨俐落，適合需要高度精準與信用背書的事業。",
    modernUrbanMapping: "建築立面簡潔俐落、採光通透且交通軸線清晰的核心商務區。",
    spaceTip: "桌面維持極簡留白與清楚分區，金屬與石材點綴宜克制俐落。",
  },
  {
    ruleId: "YG-D07",
    starName: "破軍星（金）",
    element: "金",
    landformShape: "前高後拖如走旗、峻峭多變",
    citation: "《撼龍經・破軍星》",
    classicalQuote: "破軍前峻後拖尾，氣勢雖猛須防毀；轉化剝換入貪武，反主開疆破舊軌。",
    plainInterpretation: "破軍主革故鼎新與打破僵局，適合轉型攻堅，但不宜作為長期安養靜居的唯一底色，需配合穩態格局收口。",
    modernUrbanMapping: "都市更新重劃區、大型交通樞紐或處於劇烈轉型期的商業街廓。",
    spaceTip: "變動期居住或辦公處，優先確保臥室安靜遮光與固定作息錨點，以靜制動。",
  },
  {
    ruleId: "YG-D08",
    starName: "左輔星（土）",
    element: "土",
    landformShape: "平緩圓淨如幞頭、護衛左右",
    citation: "《撼龍經・左輔右弼》",
    classicalQuote: "左輔星形似帽平，從容護衛主山清；不爭鋒芒能載物，常為貴局作長城。",
    plainInterpretation: "左輔象徵穩健護持、團隊後盾與細節把關，雖不張揚卻是撐起整體長期運作的關鍵護衛。",
    modernUrbanMapping: "左右建築高度協調、形成溫和合抱感的中低密度社區。",
    spaceTip: "座位背後宜有實牆或穩固書櫃形成靠山感，降低背後動線干擾。",
  },
  {
    ruleId: "YG-D09",
    starName: "右弼星（水）",
    element: "水",
    landformShape: "隱伏平洋如草蛇、潤物無聲",
    citation: "《撼龍經・左輔右弼》",
    classicalQuote: "右弼無形藏平洋，一線微隆氣自藏；動靜隨時能輔佐，隱然化險作安康。",
    plainInterpretation: "右弼主低調靈活的資源串聯與關鍵緩衝，在平地都市裡表現為看不見卻極好用的生活機能與人脈網絡。",
    modernUrbanMapping: "地勢平緩、步行機能完整、公園與巷弄尺度宜人的成熟生活圈。",
    spaceTip: "維持居家空氣流通與柔和自然光，讓空間在日常細節裡持續回補精力。",
  },
];

export const YANGGONG_LANDFORM_RULES_12_DB: readonly YangGongLandformRule[] = [
  {
    ruleId: "YG-R01",
    title: "形勢為體・理氣為用",
    domain: "形巒優先",
    citation: "《疑龍經・上篇》",
    classicalQuote: "先看形勢後看理，形勢不真法無憑；山川有情方聚氣，徒拘方位反失衡。",
    plainInterpretation: "風水實務永遠先看採光、通風、動線、噪聲與視覺壓迫（形巒），再談方位與流年飛星（理氣）；本末不可倒置。",
    actionTip: "調整空間先解決潮濕、陰暗、反光與動線卡頓，效果遠勝盲目擺放開運物。",
  },
  {
    ruleId: "YG-R02",
    title: "藏風聚氣・界水則止",
    domain: "水口與明堂",
    citation: "《青囊奧語・總綱》",
    classicalQuote: "氣乘風則散，界水則止；聚之使不散，行之使有止，故謂之風水。",
    plainInterpretation: "過強的穿堂直風會帶走安頓感，適度留白與動線緩衝（明堂）才能讓人一進門就放鬆聚焦。",
    actionTip: "大門與陽台直通時，以透光屏風、玄關櫃或大型植栽柔化風道，留住回氣感。",
  },
  {
    ruleId: "YG-R03",
    title: "明堂開朗・容納氣象",
    domain: "水口與明堂",
    citation: "《疑龍經・中篇》",
    classicalQuote: "明堂寬平能容萬馬，狹窄逼仄則心胸受束；前有照應後有靠，其氣自久。",
    plainInterpretation: "住宅前方與客廳主視野保留開闊留白，能直接改善心理壓迫感與決策視野。",
    actionTip: "書桌與沙發正前方保持整潔與適當景深，避免面向雜亂牆角或高壓堆疊物。",
  },
  {
    ruleId: "YG-R04",
    title: "水口關鎖・留住財氣與專注",
    domain: "水口與明堂",
    citation: "《天玉經・內傳中》",
    classicalQuote: "水口羅星緊閉藏，不教直去洩精光；去水曲折有情意，方知積累能長旺。",
    plainInterpretation: "都市中以街道車流與室內動線論水；出入口直衝急瀉容易讓人心浮花費散失，有玄關轉折與緩衝區則更聚財守成。",
    actionTip: "玄關處保持明亮、乾爽與單一落塵收納點，建立由外入內的靜心過渡。",
  },
  {
    ruleId: "YG-R05",
    title: "龍脈剝換・由剛轉柔方成器",
    domain: "形巒優先",
    citation: "《撼龍經・剝換論》",
    classicalQuote: "粗頑石骨須剝換，褪盡剛稜見清柔；嫩枝開帳方結作，猶如金玉歷磨修。",
    plainInterpretation: "過度剛硬尖銳的環境需要緩衝層過渡，正如高壓專業必須結合柔和溝通才能轉化為持久影響力。",
    actionTip: "面對尖角或硬質建築立面時，在窗邊以紗簾與圓葉植物做視覺軟化。",
  },
  {
    ruleId: "YG-R06",
    title: "四象護衛・左右平衡不偏廢",
    domain: "形巒優先",
    citation: "《疑龍經・下篇》",
    classicalQuote: "左青龍宜略動而秀，右白虎宜靜穩而馴；左右相顧不欺主，居之安泰。",
    plainInterpretation: "空間動靜分區清楚——左側偏主動工作溝通、右側偏沉靜收納與休息，生活秩序會明顯變穩。",
    actionTip: "辦公桌左側放常用文件與筆電主軸，右側保持低矮整潔，減少視覺壓迫。",
  },
  {
    ruleId: "YG-R07",
    title: "雌雄交媾・動靜相成",
    domain: "三般卦與理氣",
    citation: "《青囊奧語・陰陽論》",
    classicalQuote: "雌雄交媾在陰陽，靜山動水兩相望；孤陰不生獨陽滯，中和處處見安康。",
    plainInterpretation: "空間不能全靜（悶滯）也不能全動（噪雜）；把安靜的休憩區與明亮互動區明確切開，身心恢復速度倍增。",
    actionTip: "居家辦公者務必將工作桌與床鋪視線區隔，下班即切換燈光色溫作為儀式邊界。",
  },
  {
    ruleId: "YG-R08",
    title: "三般大卦・天地人元貫通",
    domain: "三般卦與理氣",
    citation: "《天玉經・內傳上》",
    classicalQuote: "江東一卦從來穩，八神四個一；江西一卦排龍位，八神四個二；南北八神共一卦，端的應無差。",
    plainInterpretation: "理氣核心在於讓坐向、門路與使用時序屬於同一套協調系統，避免動線、採光與作息互相拉扯。",
    actionTip: "規劃裝修時先定一條貫穿全屋的主動線與採光軸，再配置各房機能。",
  },
  {
    ruleId: "YG-R09",
    title: "玄空坐向・因運調頻而非死守",
    domain: "三般卦與理氣",
    citation: "《天玉經・內傳下》",
    classicalQuote: "識得父母三般卦，便是真神路；北斗七星去打劫，離宮要相合。",
    plainInterpretation: "空間的當旺方位隨元運與流年移轉（當今下元九運屬離火），懂得隨階段微調重點使用區，比大興土木更實際。",
    actionTip: "將年度重點閱讀或會議移至採光明亮、通風舒暢的當旺方位，順勢借力。",
  },
  {
    ruleId: "YG-R10",
    title: "高樓平洋・以氣口與光線定山向",
    domain: "現代空間轉譯",
    citation: "《疑龍經・平洋變法》",
    classicalQuote: "平洋一突勝千峰，不看高嶺看水風；氣口明暢即為向，屋宇整潔即聚龍。",
    plainInterpretation: "現代都市高樓集合住宅無真山真水，應以「最大採光窗面／陽台」與「大門動線」作為現代納氣的核心依據。",
    actionTip: "租屋或看房優先檢視自然光入室深度、對流窗位與樓層噪音，再評估坐向細節。",
  },
  {
    ruleId: "YG-R11",
    title: "聲光氣味・微環境即日常風水",
    domain: "現代空間轉譯",
    citation: "《青囊奧語・氣感補義》",
    classicalQuote: "氣清則神爽，氣濁則思昏；居室之要，唯在清亮潔淨、溫濕合度。",
    plainInterpretation: "空氣對流、適宜濕度（50%–60%）、無頻閃暖白光與低底噪，就是現代最直接可驗證的良性氣場。",
    actionTip: "每天開窗對流十分鐘並維持除濕清淨，專注力與睡眠深度的改善立即可感。",
  },
  {
    ruleId: "YG-R12",
    title: "人宅相應・格局隨心境共修",
    domain: "現代空間轉譯",
    citation: "《天玉經・外傳心法》",
    classicalQuote: "福地還須福人居，心氣平和宅自舒；整理器用明窗几，便是日常養氣初。",
    plainInterpretation: "環境會反塑人的節奏，而人的整潔習慣也在塑造環境；每週十五分鐘清空桌面與玄關，本身就是最高效的空間調頻。",
    actionTip: "建立每週日固定整理工作區與玄關的習慣，替新的一週留出清爽起步點。",
  },
];
