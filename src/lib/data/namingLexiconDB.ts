import type { ElementName } from "../types";

export type NamingStyleTag = "詩詞古風" | "溫潤雅緻" | "大器格局" | "現代簡約";
export type NamingGenderTag = "male" | "female" | "unisex";

export interface NamingLexiconChar {
  char: string;
  element: ElementName;
  gender: NamingGenderTag;
  styles: NamingStyleTag[];
  meaning: string;
  source?: string;
}

export interface ClassicalNamePair {
  pair: string;
  gender: NamingGenderTag;
  style: NamingStyleTag;
  source: string;
  verse: string;
  meaning: string;
}

export const NAMING_STYLE_META: {
  key: NamingStyleTag;
  label: string;
  desc: string;
}[] = [
  { key: "詩詞古風", label: "詩詞古風", desc: "取材詩經、楚辭、唐詩宋詞典故，書卷氣韻悠長" },
  { key: "溫潤雅緻", label: "溫潤雅緻", desc: "溫文清雅、玉石花木意象，親和耐聽且具人文氣質" },
  { key: "大器格局", label: "大器格局", desc: "山川星辰、宏博軒昂，彰顯遠見承擔與開創氣度" },
  { key: "現代簡約", label: "現代簡約", desc: "筆畫勻稱、聲調俐落，兼顧書寫美感與當代辨識度" },
];

/**
 * 康熙五行 × 風格分類命名精選字庫（160 字・五行 100% 與 KANGXI_CHAR_DB 實查一致）
 * 每行至少 32 字，涵蓋男用、女用與中性字，供骰子隨機取名與專館選字使用。
 */
export const NAMING_CHAR_LEXICON: NamingLexiconChar[] = [
  // === 木行（32 字）===
  { char: "柏", element: "木", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "蒼柏長青、堅毅穩重", source: "《論語・子罕》" },
  { char: "梓", element: "木", gender: "unisex", styles: ["溫潤雅緻", "現代簡約"], meaning: "杞梓之材、文雅清貴", source: "《詩經・小雅》" },
  { char: "謙", element: "木", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "謙謙君子、厚德致遠", source: "《周易・謙卦》" },
  { char: "榮", element: "木", gender: "unisex", styles: ["大器格局"], meaning: "欣欣向榮、事業繁盛" },
  { char: "楷", element: "木", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "端方典範、氣度恢弘" },
  { char: "嘉", element: "木", gender: "unisex", styles: ["溫潤雅緻", "詩詞古風"], meaning: "嘉言懿行、溫雅得人", source: "《楚辭・九章》" },
  { char: "森", element: "木", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "林木森然、資源豐厚" },
  { char: "樺", element: "木", gender: "unisex", styles: ["溫潤雅緻", "現代簡約"], meaning: "挺拔清逸、氣質出眾" },
  { char: "萱", element: "木", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "忘憂萱草、明朗舒心", source: "《詩經・衛風》" },
  { char: "桐", element: "木", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "鳳棲梧桐、高潔清朗", source: "《詩經・大雅》" },
  { char: "語", element: "木", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "妙語如珠、溫婉善達" },
  { char: "雅", element: "木", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "端莊雅正、氣韻清華" },
  { char: "欣", element: "木", gender: "female", styles: ["現代簡約", "溫潤雅緻"], meaning: "欣然向陽、生氣勃發" },
  { char: "彥", element: "木", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "俊彥英才、才德兼修", source: "《詩經・鄭風》" },
  { char: "凱", element: "木", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "凱旋報捷、開朗果決" },
  { char: "傑", element: "木", gender: "male", styles: ["大器格局"], meaning: "俊傑拔萃、才幹出眾" },
  { char: "賢", element: "木", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "德才兼備、明理篤實" },
  { char: "毅", element: "木", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "剛毅篤行、持之以恆", source: "《論語・泰伯》" },
  { char: "穎", element: "木", gender: "female", styles: ["現代簡約", "溫潤雅緻"], meaning: "聰穎靈透、才華顯露" },
  { char: "佳", element: "木", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "佳人雅意、美好順遂" },
  { char: "君", element: "木", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "君子如玉、端方自持", source: "《詩經・秦風》" },
  { char: "景", element: "木", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "高山景行、前程開闊", source: "《詩經・小雅》" },
  { char: "栩", element: "木", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "栩栩如生、靈動雅趣" },
  { char: "桓", element: "木", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "盤桓穩健、威儀厚重", source: "《周易・屯卦》" },
  { char: "奕", element: "木", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "神采奕奕、光華盛美", source: "《詩經・小雅》" },
  { char: "芷", element: "木", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "岸芷汀蘭、清芬自芳", source: "《楚辭・離騷》" },
  { char: "若", element: "木", gender: "female", styles: ["詩詞古風", "現代簡約"], meaning: "杜若芳馨、從容自若", source: "《楚辭・九歌》" },
  { char: "薇", element: "木", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "采薇清雅、溫柔堅韌", source: "《詩經・小雅》" },
  { char: "蔚", element: "木", gender: "unisex", styles: ["大器格局", "詩詞古風"], meaning: "雲蒸霞蔚、文采斐然", source: "《周易・革卦》" },
  { char: "皓", element: "木", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "皓月當空、澄澈光明", source: "《詩經・陳風》" },
  { char: "禾", element: "木", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "嘉禾豐稔、純粹溫和" },
  { char: "筠", element: "木", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "松筠之節、清雅堅貞" },

  // === 火行（32 字）===
  { char: "哲", element: "火", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "明智通達、思辨透徹", source: "《詩經・大雅》" },
  { char: "朗", element: "火", gender: "male", styles: ["現代簡約", "大器格局"], meaning: "豁達通透、神采明朗" },
  { char: "彤", element: "火", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "丹彤溫熱、靈動雅緻", source: "《詩經・邶風》" },
  { char: "寧", element: "火", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "安寧致遠、內心篤定", source: "《詩經・小雅》" },
  { char: "德", element: "火", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "厚德載物、品格端方", source: "《周易・坤卦》" },
  { char: "庭", element: "火", gender: "unisex", styles: ["溫潤雅緻", "現代簡約"], meaning: "芝蘭玉庭、家業穩固" },
  { char: "昕", element: "火", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "晨光初啟、明朗開拓" },
  { char: "昱", element: "火", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "日光輝映、前程遠大" },
  { char: "晟", element: "火", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "光明興盛、朝氣蓬勃" },
  { char: "曜", element: "火", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "星曜璀璨、領袖氣場" },
  { char: "明", element: "火", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "明澈洞見、磊落光明", source: "《禮記・大學》" },
  { char: "晴", element: "火", gender: "female", styles: ["現代簡約", "溫潤雅緻"], meaning: "雨過天晴、開朗溫煦" },
  { char: "晨", element: "火", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "晨曦微露、生機盎然" },
  { char: "曦", element: "火", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "朝曦初照、溫暖明亮" },
  { char: "昭", element: "火", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "昭明有融、聲譽清朗", source: "《詩經・大雅》" },
  { char: "映", element: "火", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "清輝相映、溫柔靈秀" },
  { char: "熙", element: "火", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "熙和豐盛、溫潤光明", source: "《詩經・周頌》" },
  { char: "煥", element: "火", gender: "male", styles: ["大器格局"], meaning: "煥然一新、才華綻放" },
  { char: "煜", element: "火", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "光耀熠熠、能量充沛" },
  { char: "瑤", element: "火", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "瓊瑤美玉、清雅珍貴", source: "《詩經・衛風》" },
  { char: "瑾", element: "火", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "懷瑾握瑜、內外兼美", source: "《楚辭・九章》" },
  { char: "璇", element: "火", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "璇璣玉衡、瑰麗聰慧" },
  { char: "諾", element: "火", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "一諾千金、重信篤行" },
  { char: "致", element: "火", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "寧靜致遠、細膩專注", source: "《誡子書》" },
  { char: "暢", element: "火", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "舒暢通達、心胸豁朗" },
  { char: "彰", element: "火", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "文采昭彰、名聲顯揚" },
  { char: "晉", element: "火", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "日出晉升、步步高登", source: "《周易・晉卦》" },
  { char: "恬", element: "火", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "恬靜安然、淡雅從容" },
  { char: "煦", element: "火", gender: "unisex", styles: ["溫潤雅緻", "詩詞古風"], meaning: "春風和煦、溫厚待人" },
  { char: "臻", element: "火", gender: "unisex", styles: ["大器格局", "現代簡約"], meaning: "日臻完善、圓滿有成" },
  { char: "采", element: "火", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "文采斐然、神韻生動", source: "《詩經・周南》" },
  { char: "知", element: "火", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "知行合一、明理通達", source: "《禮記・中庸》" },

  // === 土行（32 字）===
  { char: "安", element: "土", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "沉穩安泰、心境平和" },
  { char: "宇", element: "土", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "氣宇軒昂、胸懷廣闊" },
  { char: "宥", element: "土", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "寬厚包容、貴人相助" },
  { char: "碩", element: "土", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "學識豐碩、厚積薄發", source: "《詩經・衛風》" },
  { char: "培", element: "土", gender: "male", styles: ["大器格局"], meaning: "厚植根基、栽培成才" },
  { char: "佑", element: "土", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "吉星護佑、順遂平安" },
  { char: "維", element: "土", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "思慮周密、守正持衡", source: "《詩經・小雅》" },
  { char: "辰", element: "土", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "日月星辰、蓄勢待發" },
  { char: "瑋", element: "土", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "瑰瑋美玉、珍貴非凡" },
  { char: "恩", element: "土", gender: "unisex", styles: ["溫潤雅緻", "現代簡約"], meaning: "厚澤仁心、人緣溫暖" },
  { char: "軒", element: "土", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "器宇軒昂、志向高遠" },
  { char: "羽", element: "土", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "輕盈展翼、清逸自在" },
  { char: "翔", element: "土", gender: "male", styles: ["大器格局"], meaning: "振翅高翔、開展藍圖" },
  { char: "遠", element: "土", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "行穩致遠、眼光長遠", source: "《楚辭・離騷》" },
  { char: "逸", element: "土", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "俊逸瀟灑、超然脫俗" },
  { char: "嵐", element: "土", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "山嵐清韻、靈秀溫婉" },
  { char: "岳", element: "土", gender: "male", styles: ["大器格局"], meaning: "五岳巍然、擔當沉穩" },
  { char: "峻", element: "土", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "崇山峻嶺、高潔果斷" },
  { char: "衡", element: "土", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "權衡精準、公正穩重" },
  { char: "融", element: "土", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "融會貫通、和樂圓融", source: "《左傳》" },
  { char: "悠", element: "土", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "悠然自得、韻致綿長", source: "《詩經・鄭風》" },
  { char: "晏", element: "土", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "海晏河清、安和朗暢" },
  { char: "韻", element: "土", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "氣韻生動、優雅和諧" },
  { char: "昀", element: "土", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "日光和勻、溫潤清朗" },
  { char: "琬", element: "土", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "琬琰美玉、溫潤端雅", source: "《楚辭・遠遊》" },
  { char: "玥", element: "土", gender: "female", styles: ["現代簡約", "溫潤雅緻"], meaning: "神珠明玥、清貴靈動" },
  { char: "婉", element: "土", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "清揚婉兮、柔美大方", source: "《詩經・鄭風》" },
  { char: "怡", element: "土", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "心曠神怡、溫和愉悅" },
  { char: "允", element: "土", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "允執厥中、誠信公正", source: "《尚書・大禹謨》" },
  { char: "亦", element: "土", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "從容淡定、不凡氣度" },
  { char: "攸", element: "土", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "君子攸寧、安適從容", source: "《詩經・小雅》" },
  { char: "懿", element: "土", gender: "female", styles: ["詩詞古風", "大器格局"], meaning: "嘉言懿德、端雅厚重", source: "《詩經・豳風》" },

  // === 金行（32 字）===
  { char: "睿", element: "金", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "睿智敏銳、洞見先機" },
  { char: "詩", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "溫文爾雅、靈感豐沛" },
  { char: "靖", element: "金", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "安靖致遠、處變不驚", source: "《詩經・周頌》" },
  { char: "宣", element: "金", gender: "unisex", styles: ["大器格局", "現代簡約"], meaning: "開朗通達、名聲遠播" },
  { char: "瑞", element: "金", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "祥瑞吉兆、順遂圓滿" },
  { char: "瑜", element: "金", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "美玉無瑕、才德兼備", source: "《楚辭・九章》" },
  { char: "誠", element: "金", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "信實篤行、合作得助", source: "《禮記・中庸》" },
  { char: "鈞", element: "金", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "千鈞重任、公正穩重" },
  { char: "銘", element: "金", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "銘記初心、名聲遠播" },
  { char: "宸", element: "金", gender: "unisex", styles: ["大器格局", "現代簡約"], meaning: "氣度宏大、居高望遠" },
  { char: "承", element: "金", gender: "male", styles: ["大器格局", "現代簡約"], meaning: "承先啟後、擔當有力" },
  { char: "靜", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "靜女其姝、沉靜澄明", source: "《詩經・邶風》" },
  { char: "瑄", element: "金", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "祭天大璧、溫潤清貴" },
  { char: "思", element: "金", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "慎思明辨、才思綿密", source: "《詩經・大雅》" },
  { char: "然", element: "金", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "泰然自若、坦蕩清朗" },
  { char: "修", element: "金", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "修遠自強、品格修明", source: "《楚辭・離騷》" },
  { char: "悅", element: "金", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "和悅舒朗、喜樂自在" },
  { char: "舒", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "望舒清朗、從容舒展", source: "《楚辭・離騷》" },
  { char: "書", element: "金", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "詩書傳家、博雅清貴" },
  { char: "丞", element: "金", gender: "male", styles: ["現代簡約", "大器格局"], meaning: "輔佐棟樑、俐落穩重" },
  { char: "琛", element: "金", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "珍寶奇琛、品格貴重", source: "《詩經・魯頌》" },
  { char: "初", element: "金", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "不忘初心、清朗純粹" },
  { char: "馨", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "明德惟馨、芬芳遠播", source: "《尚書・君陳》" },
  { char: "錦", element: "金", gender: "unisex", styles: ["大器格局", "溫潤雅緻"], meaning: "錦繡前程、華美豐盛" },
  { char: "齊", element: "金", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "見賢思齊、端正進取", source: "《論語・里仁》" },
  { char: "姝", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "靜女其姝、端莊秀美", source: "《詩經・邶風》" },
  { char: "韶", element: "金", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "韶華清韻、雅樂和鳴" },
  { char: "舟", element: "金", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "柏舟濟川、自在行遠", source: "《詩經・邶風》" },
  { char: "璨", element: "金", gender: "female", styles: ["溫潤雅緻", "詩詞古風"], meaning: "玉光璀璨、明豔清朗" },
  { char: "疏", element: "金", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "疏影清雅、灑脫不羈" },
  { char: "忱", element: "金", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "熱忱真摯、赤子初心" },
  { char: "旋", element: "金", gender: "unisex", styles: ["大器格局", "現代簡約"], meaning: "凱旋從容、靈動自如" },

  // === 水行（32 字）===
  { char: "博", element: "水", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "博學宏達、胸懷開闊", source: "《禮記・中庸》" },
  { char: "宏", element: "水", gender: "male", styles: ["大器格局"], meaning: "宏圖大展、氣宇恢弘" },
  { char: "霖", element: "水", gender: "unisex", styles: ["溫潤雅緻", "大器格局"], meaning: "甘霖潤物、貴人解厄" },
  { char: "涵", element: "水", gender: "unisex", styles: ["溫潤雅緻", "現代簡約"], meaning: "涵養深厚、包容通達" },
  { char: "淳", element: "水", gender: "unisex", styles: ["溫潤雅緻", "詩詞古風"], meaning: "淳厚真摯、長久福澤" },
  { char: "清", element: "水", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "清朗明澈、思緒澄明", source: "《詩經・鄭風》" },
  { char: "澤", element: "水", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "恩澤廣被、資源豐沛" },
  { char: "沛", element: "水", gender: "unisex", styles: ["現代簡約", "大器格局"], meaning: "生機充沛、精力豐盈" },
  { char: "淵", element: "水", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "學識淵博、底蘊深厚", source: "《詩經・邶風》" },
  { char: "瀚", element: "水", gender: "male", styles: ["大器格局"], meaning: "胸懷浩瀚、視野寬廣" },
  { char: "沐", element: "水", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "如沐春風、溫潤清朗" },
  { char: "澄", element: "水", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "澄澈明淨、心境清朗" },
  { char: "澈", element: "水", gender: "unisex", styles: ["現代簡約", "詩詞古風"], meaning: "清澈見底、通透靈明" },
  { char: "潤", element: "水", gender: "unisex", styles: ["溫潤雅緻", "詩詞古風"], meaning: "溫潤如玉、福澤綿長" },
  { char: "希", element: "水", gender: "unisex", styles: ["現代簡約", "溫潤雅緻"], meaning: "心懷希冀、清雅靈動" },
  { char: "帆", element: "水", gender: "male", styles: ["詩詞古風", "現代簡約"], meaning: "直掛雲帆、乘風破浪", source: "李白《行路難》" },
  { char: "雲", element: "水", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "青雲直上、自在高遠" },
  { char: "雯", element: "水", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "成紋彩雲、秀麗文雅" },
  { char: "妍", element: "水", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "慧質蘭妍、巧思明麗" },
  { char: "妤", element: "水", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "溫婉清雅、聰慧大方" },
  { char: "微", element: "水", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "見微知著、細膩敏銳" },
  { char: "恆", element: "水", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "如月之恆、持之以恆", source: "《詩經・小雅》" },
  { char: "翰", element: "水", gender: "male", styles: ["詩詞古風", "大器格局"], meaning: "文翰飛揚、才學兼備", source: "《詩經・大雅》" },
  { char: "鴻", element: "水", gender: "male", styles: ["大器格局", "詩詞古風"], meaning: "鴻鵠之志、大展宏圖" },
  { char: "瀾", element: "水", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "海晏安瀾、氣度從容" },
  { char: "洛", element: "水", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "洛水清韻、儒雅脫俗" },
  { char: "沁", element: "水", gender: "female", styles: ["溫潤雅緻", "現代簡約"], meaning: "沁人心脾、清新舒暢" },
  { char: "汐", element: "水", gender: "female", styles: ["現代簡約", "溫潤雅緻"], meaning: "潮汐有信、靈動柔雅" },
  { char: "霏", element: "水", gender: "female", styles: ["詩詞古風", "溫潤雅緻"], meaning: "雨雪霏霏、輕盈雅緻", source: "《詩經・小雅》" },
  { char: "霽", element: "水", gender: "unisex", styles: ["詩詞古風", "溫潤雅緻"], meaning: "光風霽月、開朗清和" },
  { char: "珩", element: "水", gender: "unisex", styles: ["詩詞古風", "大器格局"], meaning: "佩玉鳴珩、高潔清貴", source: "《詩經・小雅》" },
  { char: "文", element: "水", gender: "unisex", styles: ["詩詞古風", "現代簡約"], meaning: "文質彬彬、溫潤儒雅", source: "《論語・雍也》" },
];

/**
 * 經典詩詞典故雙字名典（54 組・全字經 KANGXI_CHAR_DB 實查核實）
 * 涵蓋《詩經》、《楚辭》、《唐詩》、《宋詞》、《周易》、《論語》高雅名字，支援骰子取名與專館一鍵套用。
 */
export const CLASSICAL_NAME_PAIR_DB: ClassicalNamePair[] = [
  // === 詩經系 ===
  { pair: "清揚", gender: "unisex", style: "詩詞古風", source: "《詩經・鄭風・野有蔓草》", verse: "有美一人，清揚婉兮。", meaning: "眉目清朗、神采飛揚，兼具溫潤儀態與明朗氣場。" },
  { pair: "景行", gender: "male", style: "大器格局", source: "《詩經・小雅・車舝》", verse: "高山仰止，景行行止。", meaning: "品德光明如大道，胸懷坦蕩、令人敬仰。" },
  { pair: "思齊", gender: "unisex", style: "詩詞古風", source: "《詩經・大雅・思齊》", verse: "思齊大任，文王之母。", meaning: "見賢思齊、端方自勉，氣度沉靜且具上進心。" },
  { pair: "攸寧", gender: "unisex", style: "溫潤雅緻", source: "《詩經・小雅・斯干》", verse: "風雨攸除，鳥鼠攸去，君子攸寧。", meaning: "安適平穩、心境篤定，寓意一生安康順遂。" },
  { pair: "明哲", gender: "male", style: "大器格局", source: "《詩經・大雅・烝民》", verse: "既明且哲，以保其身。", meaning: "洞明事理、智慧通達，遇事能見微知著。" },
  { pair: "婉清", gender: "female", style: "溫潤雅緻", source: "《詩經・鄭風・野有蔓草》", verse: "有美一人，婉如清揚。", meaning: "溫婉秀麗、氣質清澈，待人親切而自有風骨。" },
  { pair: "靜姝", gender: "female", style: "詩詞古風", source: "《詩經・邶風・靜女》", verse: "靜女其姝，俟我於城隅。", meaning: "沉靜端莊、秀外慧中，內斂之中見從容優雅。" },
  { pair: "采薇", gender: "female", style: "詩詞古風", source: "《詩經・小雅・采薇》", verse: "采薇采薇，薇亦作止。", meaning: "清雅堅韌、不忘初心，帶古典草木生機。" },
  { pair: "柏舟", gender: "male", style: "詩詞古風", source: "《詩經・邶風・柏舟》", verse: "汎彼柏舟，亦汎其流。", meaning: "如松柏造舟般穩固自持，歷經風浪仍守正前行。" },
  { pair: "德音", gender: "unisex", style: "詩詞古風", source: "《詩經・鄭風・有女同車》", verse: "彼美孟姜，德音不忘。", meaning: "聲譽清美、言行溫厚，長留佳話與好人緣。" },
  { pair: "維禎", gender: "male", style: "大器格局", source: "《詩經・大雅・文王》", verse: "王國克生，維周之禎。", meaning: "祥瑞棟樑、思慮周全，能為家族與團隊帶來福澤。" },
  { pair: "如璋", gender: "male", style: "詩詞古風", source: "《詩經・大雅・卷阿》", verse: "顒顒卬卬，如圭如璋。", meaning: "品格溫潤如美玉圭璋，高潔端方、氣宇不凡。" },
  { pair: "淑慎", gender: "female", style: "溫潤雅緻", source: "《詩經・邶風・燕燕》", verse: "終溫且惠，淑慎其身。", meaning: "溫和賢淑、處事細膩周全，深得長輩與夥伴信賴。" },
  { pair: "思柔", gender: "female", style: "溫潤雅緻", source: "《詩經・小雅・桑扈》", verse: "兕觥其觩，旨酒思柔。", meaning: "性情柔美溫雅、思慮細膩，舉止從容得體。" },
  { pair: "昭明", gender: "male", style: "大器格局", source: "《詩經・大雅・既醉》", verse: "昭明有融，高朗令終。", meaning: "光明磊落、聲譽遠播，後運長青而圓滿。" },
  { pair: "子衿", gender: "unisex", style: "詩詞古風", source: "《詩經・鄭風・子衿》", verse: "青青子衿，悠悠我心。", meaning: "文雅書卷氣息濃厚，念舊重情、風姿清朗。" },
  { pair: "令儀", gender: "female", style: "溫潤雅緻", source: "《詩經・小雅・湛露》", verse: "豈弟君子，莫不令儀。", meaning: "儀態端莊大方、言談溫潤得體，自帶貴氣親和力。" },
  { pair: "其琛", gender: "male", style: "詩詞古風", source: "《詩經・魯頌・泮水》", verse: "憬彼淮夷，來獻其琛。", meaning: "如稀世珍寶般才華出眾，品格貴重且具遠見。" },

  // === 楚辭系 ===
  { pair: "懷瑾", gender: "unisex", style: "詩詞古風", source: "《楚辭・九章・懷沙》", verse: "懷瑾握瑜兮，窮不知所示。", meaning: "懷抱美玉般的純淨品格與才華，溫潤而有內涵。" },
  { pair: "修遠", gender: "male", style: "大器格局", source: "《楚辭・離騷》", verse: "路漫漫其修遠兮，吾將上下而求索。", meaning: "志存高遠、勇於探索求真，具長遠格局與韌性。" },
  { pair: "望舒", gender: "female", style: "詩詞古風", source: "《楚辭・離騷》", verse: "前望舒使先驅兮，後飛廉使奔屬。", meaning: "月御雅稱，清輝柔和、心境舒朗，富浪漫詩意。" },
  { pair: "嘉樹", gender: "male", style: "溫潤雅緻", source: "《楚辭・九章・橘頌》", verse: "后皇嘉樹，橘徠服兮。", meaning: "如天地嘉木般根深葉茂、獨立不遷，生機盎然。" },
  { pair: "芷若", gender: "female", style: "詩詞古風", source: "《楚辭・九歌・湘夫人》", verse: "采芳洲兮杜若，將以遺兮下女。", meaning: "白芷與杜若雙芳並茂，清雅脫俗、蕙質蘭心。" },
  { pair: "瑾瑜", gender: "unisex", style: "溫潤雅緻", source: "《楚辭・九章・懷沙》", verse: "懷瑾握瑜兮，光華內蘊。", meaning: "雙玉相映、無瑕溫潤，寓意德才兼備與好人緣。" },
  { pair: "既明", gender: "male", style: "詩詞古風", source: "《楚辭・九歌・東君》", verse: "暾將出兮東方，照吾檻兮扶桑。", meaning: "破曉初明、思路清晰，具洞察局勢的先見之明。" },
  { pair: "蘭馨", gender: "female", style: "溫潤雅緻", source: "《楚辭・九歌・禮魂》", verse: "春蘭兮秋菊，長無絕兮終古。", meaning: "如幽蘭芬芳長遠，氣質高潔、福澤綿長。" },

  // === 唐詩宋詞系 ===
  { pair: "雲帆", gender: "male", style: "大器格局", source: "李白《行路難》", verse: "長風破浪會有時，直掛雲帆濟滄海。", meaning: "胸懷壯志、乘風破浪，善於把握時代趨勢開創事業。" },
  { pair: "疏桐", gender: "unisex", style: "詩詞古風", source: "蘇軾《卜算子》", verse: "缺月掛疏桐，漏斷人初靜。", meaning: "高潔清朗、不隨流俗，具文人雅士的從容風度。" },
  { pair: "星漢", gender: "male", style: "大器格局", source: "曹操《觀滄海》", verse: "星漢燦爛，若出其裡。", meaning: "氣吞星河、視野開闊，象徵非凡格局與領導力。" },
  { pair: "安瀾", gender: "unisex", style: "大器格局", source: "王融《曲水詩序》", verse: "河海安瀾，歲稔年豐。", meaning: "波瀾不驚、穩健致遠，在變動中保有從容定力。" },
  { pair: "初霽", gender: "unisex", style: "詩詞古風", source: "王維《山居秋暝》", verse: "空山新雨後，天氣晚來秋。", meaning: "雨後初晴、天朗氣清，心境澄明且自帶好運轉機。" },
  { pair: "景明", gender: "male", style: "大器格局", source: "范仲淹《岳陽樓記》", verse: "至若春和景明，波瀾不驚。", meaning: "春和明朗、胸襟開闊，處事通透而有遠見。" },
  { pair: "映雪", gender: "female", style: "詩詞古風", source: "孫康典故與唐詩意境", verse: "清輝映雪，勤學明志。", meaning: "澄淨靈秀、勤勉向學，氣質如雪光般清雅。" },
  { pair: "南風", gender: "unisex", style: "詩詞古風", source: "《南風歌》", verse: "南風之薰兮，可以解吾民之慍兮。", meaning: "和煦溫暖、如沐春風，極具親和力與療癒氣場。" },
  { pair: "千帆", gender: "male", style: "大器格局", source: "劉禹錫《酬樂天》", verse: "沉舟側畔千帆過，病樹前頭萬木春。", meaning: "生生不息、開闊進取，總能看見新局與希望。" },
  { pair: "書瑤", gender: "female", style: "溫潤雅緻", source: "《詩經》與唐宋書卷意象", verse: "書韻含香，瑤玉溫潤。", meaning: "兼具書香氣息與美玉溫潤，知性優雅且好學。" },
  { pair: "凌雲", gender: "male", style: "大器格局", source: "杜甫《戲為六絕句》", verse: "凌雲健筆意縱橫。", meaning: "志氣高遠、才思健朗，具備突破格局的魄力。" },
  { pair: "清和", gender: "unisex", style: "溫潤雅緻", source: "謝靈運《遊赤石進帆海》", verse: "首夏猶清和，芳草亦未歇。", meaning: "清朗溫和、進退有度，人際圓融且身心安泰。" },

  // === 周易・論語・現代雅緻系 ===
  { pair: "謙益", gender: "male", style: "大器格局", source: "《尚書・大禹謨》", verse: "滿招損，謙受益，時乃天道。", meaning: "謙虛自牧、廣納百川，越走越穩、貴人不斷。" },
  { pair: "允執", gender: "male", style: "詩詞古風", source: "《尚書・大禹謨》", verse: "人心惟危，道心惟微，惟精惟一，允執厥中。", meaning: "處事公正中庸、內心篤定，具高度信用與定力。" },
  { pair: "知行", gender: "male", style: "現代簡約", source: "王陽明《傳習錄》", verse: "知是行之始，行是知之成。", meaning: "明理篤行、言出必行，思考與執行並重。" },
  { pair: "致遠", gender: "male", style: "大器格局", source: "諸葛亮《誡子書》", verse: "非淡泊無以明志，非寧靜無以致遠。", meaning: "沉心定力、志向高遠，善於長線積累成就大業。" },
  { pair: "宏博", gender: "male", style: "大器格局", source: "《禮記・中庸》", verse: "博厚配地，高明配天，悠久無疆。", meaning: "學養淵博、胸懷宏大，資源與格局兼具。" },
  { pair: "知微", gender: "unisex", style: "現代簡約", source: "《韓非子・說林》", verse: "聖人見微以知萌，見端以知末。", meaning: "觀察敏銳、細膩通透，善於洞察趨勢先機。" },
  { pair: "涵泳", gender: "unisex", style: "溫潤雅緻", source: "朱熹《讀書之要》", verse: "優游涵泳，自得其趣。", meaning: "底蘊深厚、從容沉澱，在專業領域愈陳愈香。" },
  { pair: "蔚然", gender: "unisex", style: "現代簡約", source: "歐陽修《醉翁亭記》", verse: "望之蔚然而深秀者，琅琊也。", meaning: "文采豐盛、自然大器，給人清新蓬勃的印象。" },
  { pair: "承霖", gender: "male", style: "現代簡約", source: "傳統吉象組字", verse: "承德潤澤，甘霖及時。", meaning: "有承擔力且自帶貴人甘霖，助人亦得人助。" },
  { pair: "宇宸", gender: "male", style: "現代簡約", source: "當代大氣組字", verse: "氣宇軒昂，宸極明朗。", meaning: "格局寬闊、端方穩重，音律朗闊大方。" },
  { pair: "沐陽", gender: "unisex", style: "現代簡約", source: "當代溫煦組字", verse: "如沐朝陽，溫潤向光。", meaning: "陽光開朗、溫潤親切，自帶正向感染力。" },
  { pair: "語桐", gender: "female", style: "現代簡約", source: "當代清雅組字", verse: "妙語清音，鳳棲梧桐。", meaning: "談吐優雅、氣質清朗，兼具才氣與親和力。" },
  { pair: "晨曦", gender: "unisex", style: "現代簡約", source: "當代明朗組字", verse: "晨光初綻，朝曦滿懷。", meaning: "朝氣蓬勃、光明磊落，寓意人生步步向陽。" },
  { pair: "熙然", gender: "unisex", style: "溫潤雅緻", source: "《老子》與古典雅詞", verse: "眾人熙熙，泰然安和。", meaning: "溫暖和煦、從容自若，生活豐盈且心境舒泰。" },
  { pair: "睿誠", gender: "male", style: "現代簡約", source: "當代商雅組字", verse: "睿智明辨，信誠篤行。", meaning: "聰慧敏銳兼具誠信厚道，極利專業與合作口碑。" },
  { pair: "安禾", gender: "unisex", style: "現代簡約", source: "當代簡約組字", verse: "歲月安好，嘉禾豐年。", meaning: "純粹安穩、衣食豐足，筆畫俐落且耐看溫柔。" },
];
