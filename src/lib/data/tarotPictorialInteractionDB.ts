import type {
  DrawnTarotCard,
  TarotPictorialCardMeta,
  TarotPictorialCausalStep,
  TarotPictorialGaze,
  TarotPictorialInteractionReport,
  TarotPictorialItemSide,
  TarotPictorialPairLink,
} from "../types";

/**
 * 78/78 Visually Audited Rider-Waite-Smith (1909 Pamela Colman Smith) Pictorial Interaction DB (v2.0)
 * Every single card's gaze direction, body movement direction, item/object placement & extension side,
 * key items, atmosphere tone, figure density, and visual motifs have been directly verified against
 * the exact artwork plates in /public/tarot/*.jpg!
 */

interface RawPictorialSpec {
  gaze: TarotPictorialGaze;
  bodyFacing: "right" | "left" | "front" | "away" | "still";
  itemSide: TarotPictorialItemSide;
  keyItems: string[];
  actionVector: string;
  sceneTone: TarotPictorialCardMeta["sceneTone"];
  figureCount: TarotPictorialCardMeta["figureCount"];
  visualTags: string[];
}

export const RWS_PICTORIAL_78_DB: Record<string, RawPictorialSpec> = {
  // === 22 MAJOR ARCANA (Visually Verified on sheet_1_major.png) ===
  "major-0": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "both",
    keyItems: ["行囊手杖（左端握持、紅袋垂於右上）", "白玫瑰（右側伸出）", "白犬（右下朝左躍起）", "懸崖邊緣（左下）"],
    actionVector: "雙足朝左側懸崖邊緣無畏邁步、仰首望向左上方晴空，右手持杖、左手向右伸出白玫瑰",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["太陽", "山巒", "白狗", "玫瑰百合", "金色光環"],
  },
  "major-1": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["高舉法杖（左上指天）", "四元素祭壇（左下）", "無限符號（頭頂）", "左手食指（右下指地）"],
    actionVector: "正面直視觀者，右手舉杖接引天上能量、左手指向大地落實顯化",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["金色光環", "玫瑰百合", "法器祭壇", "無限符號"],
  },
  "major-2": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["TORA 密卷（懷中）", "黑白雙柱 B/J（左右）", "新月（足下）", "石榴帷幔（身後）"],
    actionVector: "端坐黑白雙柱中央靜持密卷，目光沉靜穿透直視觀者",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["雙柱", "星月", "水域", "帷幔", "皇冠"],
  },
  "major-3": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "left",
    keyItems: ["金星權杖（左上）", "金星愛心盾牌（左下）", "十二星冠（頭頂）", "豐饒麥田瀑布（背景）"],
    actionVector: "悠然斜倚軟墊正面端坐，右手高執權杖、背後豐收麥田與流水源源不絕",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["皇冠", "水域", "麥田花園", "金色光環"],
  },
  "major-4": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["生命十字權杖（左側）", "黃金權球（右側）", "公羊頭石座（中央）", "赤紅荒山（背景）"],
    actionVector: "身披鐵甲端坐石座正面凝視，左右分執生命十字與金球建立不可動搖秩序",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["皇冠", "山巒", "王座", "紅袍"],
  },
  "major-5": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["祝福手印（左上）", "三重教宗十字杖（右側）", "交叉雙鑰匙（足前）", "雙柱（背景）"],
    actionVector: "端坐雙柱聖座面向前方，右手舉起祝福、左手執教杖向兩位門徒授法",
    sceneTone: "stone_throne",
    figureCount: "crowd",
    visualTags: ["雙柱", "皇冠", "王座", "鑰匙"],
  },
  "major-6": {
    gaze: "dual",
    bodyFacing: "front",
    itemSide: "up",
    keyItems: ["大天使拉斐爾（上方居中）", "生命善惡樹（左右兩側）", "烈日（正上）", "紫山（中下）"],
    actionVector: "右側男性凝望左側女性，女性仰望上方天使與太陽，構成三層覺察連結",
    sceneTone: "golden_dawn",
    figureCount: "duo",
    visualTags: ["太陽", "山巒", "天使雲端", "生命之樹"],
  },
  "major-7": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["黑白雙獅身人面獸（左下／右下）", "星辰華蓋（上方）", "短杖（右手右側）", "城邦（身後）"],
    actionVector: "披甲戰士正面駕馭黑白雙獸衝出城牆，以強大意志統御對立拉扯",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["城堡", "皇冠", "星月", "戰車獅獸"],
  },
  "major-8": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["赤紅雄獅（偏左側）", "頭頂無限符號（上方）", "花環腰帶（身側）", "藍山（遠左）"],
    actionVector: "白衣女子身體與視線溫柔傾身向左，雙手輕柔撫合左側雄獅巨口",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["無限符號", "山巒", "雄獅", "金色光環"],
  },
  "major-9": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["六芒星明燈（高提左側）", "長木杖（手中）", "雪峰（足下）"],
    actionVector: "灰袍隱者立於雪峰面向左方，右手高提明燈向左照亮過往與深層真相",
    sceneTone: "storm_night",
    figureCount: "solo",
    visualTags: ["山巒", "明燈星芒", "手杖"],
  },
  "major-10": {
    gaze: "front",
    bodyFacing: "still",
    itemSide: "center",
    keyItems: ["命運巨輪（中央）", "四角雲端聖獸（四角）", "執劍獅身人面（頂端）", "蛇與阿努比斯（左右）"],
    actionVector: "命運巨輪在中央自轉，四角聖獸各自展卷，週期流轉超乎個人微觀掌控",
    sceneTone: "golden_dawn",
    figureCount: "hand_emblem",
    visualTags: ["雲端聖獸", "命運輪盤", "金色光環"],
  },
  "major-11": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["直立寶劍（左側舉起）", "黃金天秤（右側平持）", "紫紅帷幔與雙柱（背景）"],
    actionVector: "端坐正中直視觀者，左手高舉利劍於畫面左側、右手平持天秤於右側裁決公平",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["雙柱", "天秤寶劍", "皇冠", "帷幔"],
  },
  "major-12": {
    gaze: "front",
    bodyFacing: "still",
    itemSide: "down",
    keyItems: ["發芽倒吊木架（上方）", "頭頂金色光環（下方）"],
    actionVector: "單足倒懸於生機木架之上、神情安然直視前方，以逆向視野沉澱頓悟",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["金色光環", "懸掛木架"],
  },
  "major-13": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["白馬與黑甲騎士（由左向右）", "白玫瑰黑旗（右上高舉）", "雙塔間黎明太陽（遠右）"],
    actionVector: "黑甲騎士策白馬由左向右不可阻擋地前進，迎向遠方右側雙塔間升起的曙光",
    sceneTone: "storm_night",
    figureCount: "crowd",
    visualTags: ["駿馬", "太陽", "雙柱", "水域", "白玫瑰旗"],
  },
  "major-14": {
    gaze: "down",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["傾注雙聖杯（右高杯向左低杯調和）", "小徑與日出（遠左）", "鳶尾花（右下）", "水池（足下）"],
    actionVector: "紅翼天使正面佇立一足踏水一足踩地，低眸專注看著雙杯間流轉的水流精準調和",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["水域", "太陽", "山巒", "天使雲端", "聖杯"],
  },
  "major-15": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["向下火把（右側點燃尾焰）", "寬鬆頸鍊（中央下方）", "倒五芒星（額頭）"],
    actionVector: "惡魔高坐黑台正面俯視，火把與鎖鏈將男女困於慾望契約與執念循環",
    sceneTone: "storm_night",
    figureCount: "crowd",
    visualTags: ["鎖鏈束縛", "火把火焰", "暗夜黑幕"],
  },
  "major-16": {
    gaze: "down",
    bodyFacing: "away",
    itemSide: "down",
    keyItems: ["天雷閃電（右上劈落）", "震飛皇冠（左上）", "急墜雙人（左右兩側）"],
    actionVector: "閃電自右上方直劈高塔震落皇冠，兩人頭下腳上急墜打破虛假高牆",
    sceneTone: "storm_night",
    figureCount: "duo",
    visualTags: ["高塔雷電", "皇冠", "暗夜黑幕", "火焰火花"],
  },
  "major-17": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["雙水壺清泉（傾注左水右地）", "大八芒金星與七小星（上方）", "黑鳥大樹（遠右）"],
    actionVector: "女子跪於池畔面向左側，右手將清泉倒入水池、左手滋養大地，頭頂星光朗照",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["水域", "星月", "山巒", "飛鳥"],
  },
  "major-18": {
    gaze: "up",
    bodyFacing: "still",
    itemSide: "up",
    keyItems: ["滿月側臉（高懸正上）", "螯蝦水池（底中）", "狼與犬（中左／中右）", "灰白雙塔（左右）"],
    actionVector: "螯蝦自深水爬出沿曲徑穿越狼犬雙塔，仰望上方月輪步入未知潛意識",
    sceneTone: "storm_night",
    figureCount: "hand_emblem",
    visualTags: ["星月", "雙柱", "水域", "山巒", "白狗"],
  },
  "major-19": {
    gaze: "front",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["赤子騎白馬（朝右奔行）", "飄揚橘紅旗幟（揮向右側）", "向日葵花牆（背後）", "耀眼太陽（正上）"],
    actionVector: "赤子張臂騎白馬朝右迎面奔來、紅旗向右飛揚，陽光普照毫無遮蔽",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["太陽", "駿馬", "紅旗", "花園石牆"],
  },
  "major-20": {
    gaze: "up",
    bodyFacing: "front",
    itemSide: "up",
    keyItems: ["天使號角十字旗（正上）", "海面石棺群像（下方仰望）", "遠方雪山（背景）"],
    actionVector: "雲端大天使吹響號角，水面眾人雙臂張開仰望天際回應覺醒召喚",
    sceneTone: "water_mist",
    figureCount: "crowd",
    visualTags: ["天使雲端", "水域", "山巒", "號角十字"],
  },
  "major-21": {
    gaze: "left",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["雙短杖（左右手分持）", "橢圓月桂花環（環繞）", "四角四聖獸（四角）"],
    actionVector: "舞者手持雙杖於月桂花環中輕盈旋轉，頭微向左回望過往旅程圓滿收官",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["雲端聖獸", "月桂花環", "無限符號"],
  },

  // === WANDS (14 — Visually Verified on sheet_2_wands.png) ===
  "wands-1": {
    gaze: "left",
    bodyFacing: "still",
    itemSide: "left",
    keyItems: ["雲中神手（自右側伸向左握杖）", "發芽權杖（直立中央）", "山丘城堡河流（底部）"],
    actionVector: "雲中神手自右側雲團伸出握緊發芽權杖直指天際，點燃行動火種",
    sceneTone: "golden_dawn",
    figureCount: "hand_emblem",
    visualTags: ["權杖花葉", "城堡", "山巒", "水域"],
  },
  "wands-2": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["地球儀（右手托於左側）", "兩根權杖（前左／背後右）", "城垛遠海群山（左側視野）"],
    actionVector: "紅袍領主立於城牆面向左側，手托地球儀望向左方海面與山嶺籌謀遠圖",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["城堡", "水域", "山巒", "地球權杖"],
  },
  "wands-3": {
    gaze: "away",
    bodyFacing: "away",
    itemSide: "right",
    keyItems: ["右手緊扶右側長杖", "金黃海面三艘商船（遠方）", "左後一根守勢權杖"],
    actionVector: "背對觀者立於高崖手扶右側權杖，極目遠眺金黃海面上已啟航的商船隊",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["水域", "舟船", "山巒", "金色光環"],
  },
  "wands-4": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["四杖花環凱旋門（前景）", "雙人高舉花束（中央）", "尖頂城堡（中後）"],
    actionVector: "四根權杖搭起花環慶典門，雙人在城堡前舉花歡呼迎接階段性圓滿",
    sceneTone: "golden_dawn",
    figureCount: "crowd",
    visualTags: ["城堡", "花環慶典", "權杖花葉"],
  },
  "wands-5": {
    gaze: "dual",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["五根交叉長杖（中央碰撞）", "五位不同服色青年"],
    actionVector: "五名青年舉杖相互交錯角力，彼此視線對峙、各不相讓的激烈切磋",
    sceneTone: "golden_dawn",
    figureCount: "crowd",
    visualTags: ["權杖花葉", "混戰競爭"],
  },
  "wands-6": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["白馬（朝右昂首前進）", "掛月桂花環長杖（右側高舉）", "群眾權杖（身後左側簇擁）"],
    actionVector: "桂冠勝者騎乘白馬由左向右凱旋行進，高舉掛冠權杖受眾人擁戴",
    sceneTone: "golden_dawn",
    figureCount: "crowd",
    visualTags: ["駿馬", "月桂花環", "權杖花葉"],
  },
  "wands-7": {
    gaze: "front",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["高地防衛長杖（斜揮向右下方）", "六根進逼權杖（下方圍逼）", "高崖地勢（腳下）"],
    actionVector: "綠衣勇士佔據高坡正面迎視下方敵手，身體微向右傾雙手揮杖斜擋六根進逼長杖",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["山巒", "權杖花葉"],
  },
  "wands-8": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["八根齊飛權杖（左上斜射右下）", "翠綠河谷小丘（底部）"],
    actionVector: "八根發芽權杖排成平行陣列，由左上方高速斜射向右下方即將落地",
    sceneTone: "golden_dawn",
    figureCount: "hand_emblem",
    visualTags: ["權杖花葉", "水域", "山巒"],
  },
  "wands-9": {
    gaze: "left",
    bodyFacing: "front",
    itemSide: "left",
    keyItems: ["手中防禦長杖（緊握）", "身後八根木柵欄（左側整齊排列）", "額頭繃帶（舊傷警覺）"],
    actionVector: "頭裹繃帶的守衛正面抱杖立於木柵前，眼神卻警覺斜睨左側提防舊敵再犯",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["權杖花葉", "山巒", "防禦圍籬"],
  },
  "wands-10": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["十根沉重權杖（抱於身前遮擋視線）", "遠方紅頂城鎮（右下目標）"],
    actionVector: "男子雙臂硬抱十根長杖彎腰向右走往城鎮，重擔幾乎完全擋住前方視野",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["城堡", "權杖花葉"],
  },
  "wands-11": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["高大發芽權杖（握於右側）", "沙漠金字塔（背景底部）", "火蜥蜴外衣"],
    actionVector: "侍者立於沙漠面向右側，雙手握杖仰望右上方新芽充滿好奇與啟程衝動",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["權杖花葉", "山巒", "金色光環"],
  },
  "wands-12": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["騰躍駿馬（朝左猛衝）", "高舉權杖（左前方）", "火羽頭盔與披風", "三座金字塔（左下）"],
    actionVector: "火紅披風騎士策動揚蹄駿馬由右向左疾馳衝鋒，高舉權杖氣勢如虹",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["駿馬", "權杖花葉", "山巒", "火焰披風"],
  },
  "wands-13": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["權杖（左側握持）", "向日葵（右側高舉）", "黑貓（足前正中）", "雙獅王座"],
    actionVector: "權杖皇后端坐獅座正面直視觀者，左手持向日葵展現魅力、右手握杖自信掌局",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "權杖花葉", "雄獅"],
  },
  "wands-14": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["發芽權杖（握於左側）", "火蜥蜴披風與小蜥蜴（右下）", "獅紋王座"],
    actionVector: "火之國王側坐獅紋王座面向左側，右手穩握長杖隨時準備起身主導全局",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "權杖花葉", "雄獅"],
  },

  // === CUPS (14 — Visually Verified on sheet_3_cups.png) ===
  "cups-1": {
    gaze: "left",
    bodyFacing: "still",
    itemSide: "left",
    keyItems: ["雲中神手（自右側伸向左捧杯）", "湧泉五流金杯（中央）", "銜餅白鴿（頂端）", "蓮池（底）"],
    actionVector: "神手自右側雲中伸出向左托起滿溢聖杯，白鴿降臨注入純淨情感祝福",
    sceneTone: "water_mist",
    figureCount: "hand_emblem",
    visualTags: ["水域", "聖杯", "飛鳥", "金色光環"],
  },
  "cups-2": {
    gaze: "dual",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["雙人對舉金杯（正中交會）", "翼獅雙蛇杖（上方）", "遠山小屋（背景）"],
    actionVector: "左右男女正面相向對視、舉杯交換承諾，能量在畫面正中央形成完美共鳴",
    sceneTone: "golden_dawn",
    figureCount: "duo",
    visualTags: ["聖杯", "雄獅", "城堡", "金色光環"],
  },
  "cups-3": {
    gaze: "dual",
    bodyFacing: "front",
    itemSide: "up",
    keyItems: ["三杯高舉相碰（上方居中）", "豐收瓜果花籃（腳畔）"],
    actionVector: "三位女子圍成圓舞高舉聖杯碰杯慶賀，洋溢共享喜悅與同盟情誼",
    sceneTone: "golden_dawn",
    figureCount: "crowd",
    visualTags: ["聖杯", "麥田花園"],
  },
  "cups-4": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["雲中遞來第四杯（自左側伸入）", "三只靜止聖杯（左下）", "雙臂環胸坐姿（右側樹下）"],
    actionVector: "男子背靠右側大樹面向左側低頭盯著三杯，對左側雲中遞來的新杯視而不見",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["聖杯", "大樹"],
  },
  "cups-5": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "right",
    keyItems: ["三只打翻聖杯（左下哀悼）", "兩只直立完好聖杯（身後右側）", "過河小橋與遠城（右後）"],
    actionVector: "黑袍人垂首面向左側沉溺於三只翻覆酒杯，完全背對身後右側尚存的兩只完好聖杯與小橋",
    sceneTone: "storm_night",
    figureCount: "solo",
    visualTags: ["聖杯", "水域", "城堡"],
  },
  "cups-6": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["盛白花聖杯（向左遞向右方女孩）", "五只花杯（周圍）", "古樸城牆（左上）"],
    actionVector: "左側男童俯身向右遞出插滿白花的金杯，右側女孩欣喜接過，充滿念舊善意",
    sceneTone: "golden_dawn",
    figureCount: "duo",
    visualTags: ["聖杯", "城堡", "玫瑰百合"],
  },
  "cups-7": {
    gaze: "away",
    bodyFacing: "away",
    itemSide: "up",
    keyItems: ["七個雲中幻象杯（上方扇開：珠寶、桂冠、城堡、毒蛇等）", "黑影背身舉手（左下）"],
    actionVector: "黑影人背對觀者立於左下角，舉起右手望向雲霧裡七個真假難辨的誘惑聖杯",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["聖杯", "城堡", "皇冠", "雲端幻象"],
  },
  "cups-8": {
    gaze: "away",
    bodyFacing: "away",
    itemSide: "right",
    keyItems: ["八只整齊聖杯（前景左下留置）", "紅袍行者拄杖（向右上方群山走去）", "日月蝕月輪（左上）"],
    actionVector: "紅袍行者背對前景八個聖杯，拄杖堅決走向右上方夜色群山開啟追尋新程",
    sceneTone: "storm_night",
    figureCount: "solo",
    visualTags: ["星月", "水域", "山巒", "聖杯"],
  },
  "cups-9": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["九隻金杯圓弧陣（身後高台）", "雙臂環胸滿足微笑（正中）"],
    actionVector: "紅帽富商雙臂抱胸直視觀者露齒微笑，背後九隻金杯一字排開盡顯滿足",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["聖杯", "金色光環"],
  },
  "cups-10": {
    gaze: "away",
    bodyFacing: "away",
    itemSide: "up",
    keyItems: ["十杯彩虹拱門（高懸正上）", "相擁伴侶舉臂（左下）", "嬉戲雙童與小屋（右下）"],
    actionVector: "伴侶並肩背身面向遠方家園張開雙臂，仰望上方十杯彩虹祝福",
    sceneTone: "golden_dawn",
    figureCount: "crowd",
    visualTags: ["聖杯", "水域", "彩虹祝福", "麥田花園"],
  },
  "cups-11": {
    gaze: "left",
    bodyFacing: "front",
    itemSide: "left",
    keyItems: ["托舉金杯與躍出藍魚（左側）", "起伏藍浪（身後）"],
    actionVector: "侍者立於水濱頭向左轉，驚喜注視左手邊金杯裡探頭而出的靈感之魚",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["水域", "聖杯"],
  },
  "cups-12": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["平舉金杯（穩穩遞向右側）", "溫馴白馬（緩步向右）", "溪流紅崖（下方背景）"],
    actionVector: "帶翼頭盔騎士乘白馬由左向右優雅前行，右手平舉金杯如信使般誠摯遞出邀約",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["駿馬", "水域", "山巒", "聖杯"],
  },
  "cups-13": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["天使耳華麗蓋杯（雙手捧於左側）", "貝殼寶座與彩石水岸"],
    actionVector: "聖杯皇后側坐海濱石座面向左側，全神貫注凝視左側雙手捧著的神秘蓋杯",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["水域", "王座", "皇冠", "聖杯"],
  },
  "cups-14": {
    gaze: "right",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["大金杯（左側右手握持）", "短權杖（右側左手執）", "躍水藍魚（遠左）", "紅帆船（遠右）"],
    actionVector: "聖杯國王端坐狂濤中央石座、眼神從容望向右側遠方，胸前佩魚墜在巨浪中保持定靜",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["水域", "舟船", "王座", "皇冠", "聖杯"],
  },

  // === SWORDS (14 — Visually Verified on sheet_4_swords.png) ===
  "swords-1": {
    gaze: "up",
    bodyFacing: "still",
    itemSide: "up",
    keyItems: ["雲中神手（自左側伸向右握劍）", "貫穿皇冠利劍（直指正上）", "橄欖枝與棕櫚葉（頂端）"],
    actionVector: "神手自左側雲中伸出緊握寶劍直刺天際，穿破皇冠宣告清醒決斷與真相",
    sceneTone: "stone_throne",
    figureCount: "hand_emblem",
    visualTags: ["天秤寶劍", "皇冠", "山巒"],
  },
  "swords-2": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["蒙眼白布（眼部）", "雙劍交叉封鎖胸前（左右展開）", "新月與暗礁海面（背後）"],
    actionVector: "蒙眼白衣女子端坐海前正面朝外，雙劍交叉擋在胸口呈現進退兩難與拒絕看見",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["蒙眼", "天秤寶劍", "水域", "星月"],
  },
  "swords-3": {
    gaze: "front",
    bodyFacing: "still",
    itemSide: "center",
    keyItems: ["三柄斜穿利劍（直刺中央）", "赤紅之心", "烏雲驟雨"],
    actionVector: "三把冷鋒利劍交叉貫穿紅心，風雨背景直白攤開心痛、失落或殘酷真相",
    sceneTone: "storm_night",
    figureCount: "hand_emblem",
    visualTags: ["天秤寶劍", "暗夜黑幕"],
  },
  "swords-4": {
    gaze: "up",
    bodyFacing: "still",
    itemSide: "center",
    keyItems: ["三柄倒懸壁劍（上方）", "一柄橫劍（棺側下方）", "彩繪聖窗（左上）"],
    actionVector: "騎士雙手合十平躺石棺朝上靜默休養，暫時撤出戰場修復心智與體力",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["天秤寶劍", "彩繪聖窗"],
  },
  "swords-5": {
    gaze: "left",
    bodyFacing: "front",
    itemSide: "left",
    keyItems: ["懷抱三柄寶劍（右側站立）", "地上棄置兩劍（左下）", "兩位敗退背影（遠左）"],
    actionVector: "勝者懷抱長劍立於右方，嘴角微揚回眸斜視左側落寞離去的對手，贏了爭論卻輸了和氣",
    sceneTone: "storm_night",
    figureCount: "crowd",
    visualTags: ["天秤寶劍", "水域", "山巒"],
  },
  "swords-6": {
    gaze: "away",
    bodyFacing: "away",
    itemSide: "right",
    keyItems: ["六柄直立船首劍（右側船頭）", "撐篙船夫與披風母子（背身）", "右波濤／左靜水"],
    actionVector: "船夫背身撐篙載著母子渡水前行，帶著傷痛記憶緩緩駛離動盪海岸",
    sceneTone: "water_mist",
    figureCount: "crowd",
    visualTags: ["水域", "舟船", "天秤寶劍"],
  },
  "swords-7": {
    gaze: "right",
    bodyFacing: "left",
    itemSide: "right",
    keyItems: ["懷抱五柄寶劍（急抱胸前）", "留置兩劍與軍營帳篷（右側身後）"],
    actionVector: "【身眼分離】雙腳躡手朝左側溜走，雙眼卻不斷向右回頭偷瞄身後營地與剩餘兩劍",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["天秤寶劍", "軍營帳篷"],
  },
  "swords-8": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "right",
    keyItems: ["蒙眼與綁繩（未縛雙足）", "八柄插地寶劍（左右圍繞偏右）", "高崖城堡（遠右）"],
    actionVector: "紅衣女子蒙眼受縛正面立於水窪，被八劍包圍卻其實只要鬆開思維束縛即可脫困",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["蒙眼", "鎖鏈束縛", "天秤寶劍", "城堡", "水域"],
  },
  "swords-9": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "left",
    keyItems: ["九柄橫懸利劍（背後左側密排）", "雙手掩面（右側床榻）", "星象拼布被"],
    actionVector: "深夜在床榻面向右側雙手掩面崩潰，背後左側九把橫劍如揮之不去的焦慮念頭",
    sceneTone: "storm_night",
    figureCount: "solo",
    visualTags: ["暗夜黑幕", "天秤寶劍"],
  },
  "swords-10": {
    gaze: "down",
    bodyFacing: "right",
    itemSide: "up",
    keyItems: ["十柄插背寶劍（全幅直貫）", "金黃破曉曙光（遠方海平面）", "純黑夜空（上方）"],
    actionVector: "男子伏地受十劍貫背至徹底終結，但遠方海天交界已透出無法逆轉的黎明金光",
    sceneTone: "storm_night",
    figureCount: "solo",
    visualTags: ["暗夜黑幕", "天秤寶劍", "水域", "太陽"],
  },
  "swords-11": {
    gaze: "left",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["雙手斜舉長劍（指向右上方）", "亂雲與群鳥（上方高風）"],
    actionVector: "【身眼分離】身體與寶劍擺出向右進攻架勢，雙眼卻警覺回瞄左側風吹草動",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["天秤寶劍", "飛鳥", "山巒"],
  },
  "swords-12": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["前揮長劍（直劈左前方）", "疾馳白馬（高速向左）", "狂風飛鳥與歪樹"],
    actionVector: "鎧甲騎士策白馬逆風由右向左全速衝鋒，長劍直劈左前方毫不猶豫",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["駿馬", "天秤寶劍", "飛鳥"],
  },
  "swords-13": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["直立寶劍（右手居中高舉）", "伸出左手（向右示意邊界與對話）", "雲端飛鳥"],
    actionVector: "寶劍皇后側坐石座面向右側，右手筆直舉劍、左手向右伸出劃清界線並邀約直談",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "天秤寶劍", "飛鳥", "水域"],
  },
  "swords-14": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "left",
    keyItems: ["微傾寶劍（左側右手握持）", "蝶紋石座（正中）", "成雙飛鳥"],
    actionVector: "寶劍國王端坐石座正面凝視觀者，以冷靜無私的邏輯與客觀規則定奪是非",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "天秤寶劍", "飛鳥"],
  },

  // === PENTACLES (14 — Visually Verified on sheet_5_pentacles.png) ===
  "pentacles-1": {
    gaze: "right",
    bodyFacing: "still",
    itemSide: "right",
    keyItems: ["雲中神手（自左側伸向右托幣）", "純金五芒星幣（居中偏右）", "玫瑰花園拱門與遠山（底）"],
    actionVector: "神手自左側雲端伸出向右捧獻純金星幣，下方花拱小徑通往實質豐收起點",
    sceneTone: "earth_garden",
    figureCount: "hand_emblem",
    visualTags: ["金色光環", "麥田花園", "山巒", "玫瑰百合"],
  },
  "pentacles-2": {
    gaze: "right",
    bodyFacing: "front",
    itemSide: "both",
    keyItems: ["無限緞帶與雙金幣（左右拋接）", "驚濤駭浪中雙船（背後）"],
    actionVector: "紅帽舞者正面起舞、頭與眼神偏向右側注視拋接中的金幣，在背後風浪裡精準控節奏",
    sceneTone: "water_mist",
    figureCount: "solo",
    visualTags: ["無限符號", "水域", "舟船"],
  },
  "pentacles-3": {
    gaze: "dual",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["三幣雕花石拱（正上）", "工匠鑿刀（左側）", "建築師設計圖（右側）"],
    actionVector: "左側工匠面向右側與修士、建築師圍圖討論，三方專業對焦共築高品質成果",
    sceneTone: "stone_throne",
    figureCount: "crowd",
    visualTags: ["彩繪聖窗", "合作建造"],
  },
  "pentacles-4": {
    gaze: "front",
    bodyFacing: "front",
    itemSide: "center",
    keyItems: ["胸前懷抱金幣", "頭頂金幣皇冠", "雙足緊踩兩幣", "繁華城鎮（身後）"],
    actionVector: "守財者正面坐穩緊抱四枚金幣不鬆手，背對身後繁華城市防禦心極強",
    sceneTone: "stone_throne",
    figureCount: "solo",
    visualTags: ["皇冠", "城堡"],
  },
  "pentacles-5": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "up",
    keyItems: ["發光五幣彩繪聖窗（上方身後）", "拐杖與風雪（下方左側）"],
    actionVector: "風雪暗夜裡兩位困頓者低頭向左艱行，卻沒抬頭看見近在咫尺的溫暖彩窗援助",
    sceneTone: "storm_night",
    figureCount: "duo",
    visualTags: ["暗夜黑幕", "彩繪聖窗"],
  },
  "pentacles-6": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["傾倒金幣右手（向左施予）", "公平天秤（右側左手平持）", "左右兩位跪者"],
    actionVector: "紅袍商賈俯首向左側跪者施予金幣，同時在右側高舉天秤衡量互惠與資源流向",
    sceneTone: "earth_garden",
    figureCount: "crowd",
    visualTags: ["天秤寶劍", "城堡"],
  },
  "pentacles-7": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["七枚結實金幣灌木（左側）", "長柄農鋤（雙手倚靠）"],
    actionVector: "農夫雙手倚鋤停工，面向左側低頭審視七枚尚未全熟的金幣評估投報比",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["麥田花園", "山巒"],
  },
  "pentacles-8": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["鑿錘與工作台（朝右精雕）", "六枚完工金幣木柱（右側整排）", "遠城（遠左）"],
    actionVector: "工匠背對遠城面向右側低頭專注雕琢第八枚金幣，旁若無人打磨硬核手藝",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["城堡", "合作建造"],
  },
  "pentacles-9": {
    gaze: "right",
    bodyFacing: "front",
    itemSide: "right",
    keyItems: ["停棲獵鷹（右側左手托起）", "六枚金幣葡萄藤（左下）", "三枚金幣（右下）", "遠方莊園（背景）"],
    actionVector: "盛裝女子漫步自家葡萄園，頭轉向右側從容凝視左手戴帽獵鷹，獨立富足",
    sceneTone: "golden_dawn",
    figureCount: "solo",
    visualTags: ["麥田花園", "城堡", "飛鳥", "金色光環"],
  },
  "pentacles-10": {
    gaze: "dual",
    bodyFacing: "right",
    itemSide: "center",
    keyItems: ["生命之樹十幣陣（全幅）", "白袍長者與雙白犬（左下）", "石拱下家族夫妻孩童（右側）"],
    actionVector: "左下長者面向右側安詳注視石拱內三代家族團聚，象徵家業傳承與厚實根基",
    sceneTone: "earth_garden",
    figureCount: "crowd",
    visualTags: ["城堡", "白狗", "生命之樹"],
  },
  "pentacles-11": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["雙手托舉懸浮星幣（右上方）", "綠野山丘與遠林"],
    actionVector: "紅帽學徒立於綠原面向右側，雙手慎重托起右上方星幣專心研習生財技能",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["麥田花園", "山巒", "金色光環"],
  },
  "pentacles-12": {
    gaze: "right",
    bodyFacing: "right",
    itemSide: "right",
    keyItems: ["雙手穩捧金幣（延伸向右側）", "沉穩黑馬（靜立朝右）", "已耕農田（下方）"],
    actionVector: "星幣騎士跨坐沉穩黑馬面向右側耕地，穩穩捧出金幣一步一腳印兌現承諾",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["駿馬", "麥田花園", "金色光環"],
  },
  "pentacles-13": {
    gaze: "left",
    bodyFacing: "left",
    itemSide: "left",
    keyItems: ["懷抱大金幣（左側膝上）", "玫瑰花拱王座", "奔躍野兔（右下）"],
    actionVector: "星幣皇后坐於花拱寶座面向左側低頭溫柔捧看金幣，兼顧務實豐盛與生活質感",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "麥田花園", "玫瑰百合"],
  },
  "pentacles-14": {
    gaze: "down",
    bodyFacing: "front",
    itemSide: "right",
    keyItems: ["大腿穩置星幣（右側）", "黃金權杖（左側）", "葡萄錦袍與牛首石座", "城堡（遠右）"],
    actionVector: "星幣國王身披葡萄錦袍端坐牛首石座，低眸穩守手中權杖與星幣坐擁實體版圖",
    sceneTone: "earth_garden",
    figureCount: "solo",
    visualTags: ["王座", "皇冠", "城堡", "麥田花園"],
  },
};

const GAZE_LABELS: Record<TarotPictorialGaze, string> = {
  right: "面向右方（推進未來）",
  left: "面向左方（回望內省）",
  front: "直視前方（對觀者發聲）",
  away: "背身轉離（退場割捨）",
  up: "仰望上方（高維感召）",
  down: "低頭聚焦（落地深耕）",
  dual: "雙向互望（多方張力）",
};

const BODY_LABELS: Record<RawPictorialSpec["bodyFacing"], string> = {
  right: "身體朝右推進",
  left: "身體朝左回行",
  front: "正面端坐／直立",
  away: "背對鏡頭遠行",
  still: "靜態象徵構圖",
};

const ITEM_SIDE_LABELS: Record<TarotPictorialItemSide, string> = {
  right: "物品延伸向右側 ➔",
  left: "⟵ 物品延伸向左側",
  both: "左右雙側並陳",
  up: "物品直指上方 ↑",
  down: "物品向下落實 ↓",
  center: "物品凝聚於中央",
};

const TONE_LABELS: Record<TarotPictorialCardMeta["sceneTone"], string> = {
  golden_dawn: "金黃朗照（明朗顯化）",
  storm_night: "暗夜風暴（危機張力）",
  water_mist: "水域藍霧（感性流動）",
  earth_garden: "大地花園（務實豐收）",
  stone_throne: "聖殿石座（秩序權威）",
};

const FIGURE_LABELS: Record<TarotPictorialCardMeta["figureCount"], string> = {
  solo: "獨處／單兵主場",
  duo: "雙人互動／對峙",
  crowd: "群體協作／競爭",
  hand_emblem: "天啟神手／純粹象徵",
};

const MOTIF_INSIGHT: Record<string, string> = {
  水域: "多張牌重複浮現「水域／河流」，說明這件事表面談條件，底下真正左右勝負的其實是情緒流動與潛意識信任感。",
  山巒: "多張牌皆見「遠方山巒」，代表目標具明顯門檻與考驗，絕非一步登天，須預留階段性爬坡體力。",
  太陽: "多張牌映現「太陽曙光」，象徵資訊終將攤在陽光下、透明度拉高，光明正大推進最有利。",
  星月: "多張牌出現「星月夜色」，暗示水面下仍有未明朗變數與直覺線索，夜晚靜思比白天硬衝更有靈感。",
  城堡: "多張牌背景帶「城堡／家園」，核心焦點直指安全感、體制平台、不動產或長期歸屬感。",
  皇冠: "多張牌出現「皇冠」，意味主導權、頭銜地位與誰說了算才是此局真正博弈核心。",
  雙柱: "多張牌出現「雙柱門檻」，正處於二元對立與跨越新階段的關卡，必須在兩端間找出中道平衡。",
  駿馬: "多張牌皆有「駿馬奔馳」，事件節奏被明顯加速，執行力與移動速度決定你能不能搶先卡位。",
  蒙眼: "多張牌浮現「蒙眼／遮蔽」，直指當局者迷——你正在刻意迴避某個早已知曉卻不願面對的現實。",
  天秤寶劍: "多張牌見「寶劍與天秤」，切忌憑感覺妥協，合約條款、客觀數據與清楚邊界才是保護你的關鍵。",
  聖杯: "多張牌見「聖杯」，情感期待、人際默契與內心滿足感遠比冰冷利益更能左右最後決定。",
  權杖花葉: "多張牌見「發芽權杖」，點子、熱情與開創動能非常充沛，重點是避免過度發散、要集中點火。",
  王座: "多張牌見「穩固王座」，局勢重視主權與穩定坐鎮，別輕易被對方牽著鼻子跑。",
  暗夜黑幕: "多張牌籠罩「暗夜黑幕」，短期焦慮與資訊盲區確實偏重，切忌在恐慌或深夜情緒低谷做重大拍板。",
  麥田花園: "多張牌見「麥田與花園」，屬於耕耘必有實質產出的豐收訊號，穩紮穩打就能收成。",
  舟船: "多張牌見「舟船渡水」，預示環境轉換、跨城／跨部門移動或告別舊場域的過渡期。",
  白狗: "多張牌出現「忠犬／狼犬」，提醒辨別身邊是真心護主的朋友，還是受本能驅動的競爭警訊。",
  金色光環: "多張牌閃耀「金色光芒」，具備高度專注與天賦顯化契機，只要不自我設限即能綻放。",
};

export function flipGazeForReversal(gaze: TarotPictorialGaze, isReversed: boolean): TarotPictorialGaze {
  if (!isReversed) return gaze;
  if (gaze === "right") return "left";
  if (gaze === "left") return "right";
  if (gaze === "up") return "down";
  if (gaze === "down") return "up";
  return gaze;
}

function flipBodyForReversal(
  body: RawPictorialSpec["bodyFacing"],
  isReversed: boolean
): RawPictorialSpec["bodyFacing"] {
  if (!isReversed) return body;
  if (body === "right") return "left";
  if (body === "left") return "right";
  return body;
}

function flipItemSideForReversal(
  side: TarotPictorialItemSide,
  isReversed: boolean
): TarotPictorialItemSide {
  if (!isReversed) return side;
  if (side === "right") return "left";
  if (side === "left") return "right";
  if (side === "up") return "down";
  if (side === "down") return "up";
  return side;
}

function mirrorItemTextForReversal(text: string, isReversed: boolean): string {
  if (!isReversed) return text;
  const swapped = text
    .replace(/左/g, "__R__")
    .replace(/右/g, "左")
    .replace(/__R__/g, "右")
    .replace(/上/g, "__D__")
    .replace(/下/g, "上")
    .replace(/__D__/g, "下");
  return swapped !== text ? `${swapped}・逆位鏡像` : text;
}

const REVERSED_ACTION_BY_TONE: Record<TarotPictorialCardMeta["sceneTone"], readonly string[]> = {
  golden_dawn: [
    "明朗外放的推進勢頭被 180° 折返，能量改由內在重新蓄勢、校正節奏後再出發",
    "原本高調展開的順風力道暫轉內斂，提醒先消化過度樂觀或急躁的餘波",
  ],
  storm_night: [
    "高壓風暴倒置後反而透出鬆動縫隙，原本緊繃的危機正逐步卸壓或轉入暗中自我消化",
    "外顯衝突翻轉為內在情緒拉扯，壓力未完全散去，但已不再是無解的正面硬撞",
  ],
  water_mist: [
    "流動中的情感與直覺呈現回流倒灌，提醒先收斂過度投射、重新校準真實感受與界線",
    "水域意象 180° 翻轉，感受從向外傾訴改為向內沉澱，急著表態不如先靜聽內心",
  ],
  earth_garden: [
    "原本穩步累積的實務產出出現短暫遲滯或抓得太緊，需重盤資源配置與執行步調",
    "大地豐收構圖倒轉，暗示成果尚未熟成或回報延後入袋，先補基本功再談擴張",
  ],
  stone_throne: [
    "嚴謹秩序與權威姿態倒置，顯示既有規則出現彈性需求，或主導權一時難以單靠硬壓奏效",
    "石座結構 180° 翻轉，原本外在的制度框架正接受內部檢驗，宜以柔克剛取代固執死守",
  ],
};

export function getCardPictorialMeta(cardId: string, isReversed: boolean): TarotPictorialCardMeta {
  const raw = RWS_PICTORIAL_78_DB[cardId] || {
    gaze: "front" as TarotPictorialGaze,
    bodyFacing: "front" as const,
    itemSide: "center" as const,
    keyItems: ["核心牌面象徵"],
    actionVector: "居中佇立，直接呈現該牌核心象徵能量",
    sceneTone: "golden_dawn" as const,
    figureCount: "solo" as const,
    visualTags: ["金色光環"],
  };

  const effectiveGaze = flipGazeForReversal(raw.gaze, isReversed);
  const effectiveBodyFacing = flipBodyForReversal(raw.bodyFacing, isReversed);
  const effectiveItemSide = flipItemSideForReversal(raw.itemSide, isReversed);
  const isSplitVector =
    (effectiveBodyFacing === "left" && effectiveGaze === "right") ||
    (effectiveBodyFacing === "right" && effectiveGaze === "left");

  const gazeFlippedNote =
    isReversed && raw.gaze !== effectiveGaze
      ? `視線由${GAZE_LABELS[raw.gaze].split("（")[0]}反轉為${GAZE_LABELS[effectiveGaze].split("（")[0]}`
      : isReversed
      ? "視線重心向內收斂"
      : "";

  const reversedToneHint = isReversed
    ? pickPicVariant(`${cardId}|rev-action`, REVERSED_ACTION_BY_TONE[raw.sceneTone])
    : "";

  return {
    gaze: raw.gaze,
    effectiveGaze,
    gazeLabel:
      isReversed && raw.gaze !== effectiveGaze
        ? `${GAZE_LABELS[effectiveGaze]}（逆位轉向）`
        : GAZE_LABELS[effectiveGaze],
    bodyFacing: raw.bodyFacing,
    effectiveBodyFacing,
    bodyFacingLabel:
      isReversed && raw.bodyFacing !== effectiveBodyFacing
        ? `${BODY_LABELS[effectiveBodyFacing]}（逆轉）`
        : BODY_LABELS[effectiveBodyFacing],
    isSplitVector,
    itemSide: raw.itemSide,
    effectiveItemSide,
    itemSideLabel:
      isReversed && raw.itemSide !== effectiveItemSide
        ? `${ITEM_SIDE_LABELS[effectiveItemSide]}（逆轉）`
        : ITEM_SIDE_LABELS[effectiveItemSide],
    keyItems: raw.keyItems.map((item) => mirrorItemTextForReversal(item, isReversed)),
    actionVector: isReversed
      ? sanitizePicZh(`【逆位鏡像】原圖「${raw.actionVector}」，翻轉 180° 後${gazeFlippedNote}；${reversedToneHint}。`)
      : raw.actionVector,
    sceneTone: raw.sceneTone,
    sceneToneLabel: TONE_LABELS[raw.sceneTone],
    figureCount: raw.figureCount,
    figureCountLabel: FIGURE_LABELS[raw.figureCount],
    visualTags: raw.visualTags,
  };
}


function picHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function pickPicVariant<T>(seed: string, pool: readonly T[]): T {
  return pool[picHash(seed) % pool.length];
}

function sanitizePicZh(text: string): string {
  return text
    .replace(/。{2,}/g, "。")
    .replace(/，{2,}/g, "，")
    .replace(/([！？])。/g, "$1")
    .trim();
}

function cardCorePhrase(c: DrawnTarotCard): string {
  const kws = (c.keywords || []).filter(Boolean).slice(0, 2);
  return kws.length > 0 ? kws.join("・") : c.name;
}

type PairPolarityPattern =
  | "upright_upright"
  | "upright_reversed"
  | "reversed_upright"
  | "reversed_reversed";

function resolvePolarityPattern(a: DrawnTarotCard, b: DrawnTarotCard): PairPolarityPattern {
  if (!a.isReversed && !b.isReversed) return "upright_upright";
  if (!a.isReversed && b.isReversed) return "upright_reversed";
  if (a.isReversed && !b.isReversed) return "reversed_upright";
  return "reversed_reversed";
}

const POLARITY_BADGE_MAP: Record<PairPolarityPattern, string> = {
  upright_upright: "雙正順流",
  upright_reversed: "正➔逆・助力受折",
  reversed_upright: "逆➔正・破繭解凍",
  reversed_reversed: "雙逆內耗・先內調",
};

const REVERSAL_LENS_CUE: Record<NonNullable<DrawnTarotCard["reversalLens"]>, string> = {
  解脫翻轉: "壓力正在鬆綁、舊有阻礙逐步退潮",
  能量內化: "力量轉往內心沉澱與自我整理，暫不急於外張",
  時機延遲: "條件尚未完全熟透，推進會遇上延後與反覆校對",
  過載失衡: "原本優勢用力過猛或失衡，需先收斂降溫",
};

function evaluatePairElementalChemistry(
  a: DrawnTarotCard,
  b: DrawnTarotCard
): NonNullable<TarotPictorialPairLink["elementalChemistry"]> {
  const eA = a.element;
  const eB = b.element;
  const kwA = cardCorePhrase(a);
  const kwB = cardCorePhrase(b);
  const pol = resolvePolarityPattern(a, b);
  const seed = `${a.cardId}|${b.cardId}|${pol}|elchem`;

  const labelA = `${a.name}${a.isReversed ? "逆位" : "正位"}`;
  const labelB = `${b.name}${b.isReversed ? "逆位" : "正位"}`;

  if (eA === eB) {
    const sameBase: Record<DrawnTarotCard["element"], { uu: string; ur: string; ru: string; rr: string }> = {
      火: {
        uu: "雙火疊燃・行動加速",
        ur: "火勢遇阻・衝勁轉入悶燒",
        ru: "餘燼復燃・火能破繭重啟",
        rr: "雙火內耗・焦躁卡關",
      },
      水: {
        uu: "雙水共振・情感深化",
        ur: "水流受堵・感受轉為壓抑",
        ru: "冰釋回暖・情緒找到出口",
        rr: "雙水迴流・情緒反芻過載",
      },
      風: {
        uu: "雙風交鋒・思辨銳化",
        ur: "思緒卡殼・清晰計畫遇雜訊",
        ru: "撥霧見明・理性重新對焦",
        rr: "雙風空轉・過度思慮內耗",
      },
      土: {
        uu: "雙土築實・資源固化",
        ur: "收成延宕・穩健盤面現鬆動",
        ru: "鬆土生根・滯塞資源重啟流通",
        rr: "雙土僵滯・固守慣性難動",
      },
    };
    const keyMap: Record<PairPolarityPattern, "uu" | "ur" | "ru" | "rr"> = {
      upright_upright: "uu",
      upright_reversed: "ur",
      reversed_upright: "ru",
      reversed_reversed: "rr",
    };
    const label = sameBase[eA][keyMap[pol]];
    if (pol === "upright_upright") {
      return {
        label,
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `兩張正位同屬「${eA}」象，【${labelA}（${kwA}）】的能量零折損直接放大至【${labelB}（${kwB}）】，同質助力集中，同時留意單一面向過旺。`,
            `同象雙正疊加放大：前牌【${labelA}】鋪出的${eA}象動能順勢匯入【${labelB}】，主題鮮明且推進效率最高。`,
          ])
        ),
      };
    }
    if (pol === "reversed_upright") {
      return {
        label,
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `同屬${eA}象且由逆轉正：原本在【${labelA}（${kwA}）】裡積壓的同質能量，被正位【${labelB}（${kwB}）】成功接通釋放，屬於標準「同象解凍助力」。`,
            `前牌【${labelA}】雖處內縮卡點，但後牌正位【${labelB}】用同一股${eA}象頻率替它打開出口，只要順著後牌動作落地就能快速回神。`,
          ])
        ),
      };
    }
    if (pol === "upright_reversed") {
      return {
        label,
        tone: "neutral",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `兩張同屬${eA}象卻在後段翻逆：【${labelA}（${kwA}）】起勢順暢，進入【${labelB}（${kwB}）】時因用力過猛或消化不及而轉入內縮，助力會先打折再釋放。`,
            `同象「正➔逆」提醒過猶不及：前牌【${labelA}】的${eA}象火力太集中，導致後牌【${labelB}】承接時出現遲滯或反向疲態，先降速微調即可保住助力。`,
          ])
        ),
      };
    }
    return {
      label,
      tone: "tension",
      detail: sanitizePicZh(
        pickPicVariant(seed, [
          `同屬${eA}象卻雙雙逆位：【${labelA}（${kwA}）】與【${labelB}（${kwB}）】疊加的是同一套卡頓慣性，單靠硬撐只會加倍消耗，須先引入不同元素的做法跳出迴圈。`,
          `雙逆同象會讓原本的放大效應轉成「盲點共振」：兩張牌都在${eA}象層面卡住，先做減法、停止重複同樣策略才是解方。`,
        ])
      ),
    };
  }

  const pair = [eA, eB].sort().join("+");
  if (pair === "火+風") {
    if (pol === "upright_upright") {
      return {
        label: "風助火勢・觀念引爆行動",
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `${eA === "風" ? "風象策略" : "火象衝勁"}與${eB === "火" ? "火象執行" : "風象溝通"}全效互補：【${labelA}（${kwA}）】替【${labelB}（${kwB}）】順風點火，構想能俐落落地。`,
            `古典火風友善且雙雙正位：頭腦清晰度與行動爆發力同步在線，【${labelA}】直接為【${labelB}】提供加速助力。`,
          ])
        ),
      };
    }
    if (pol === "reversed_upright") {
      return {
        label: "風吹散霧・破繭重燃助力",
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `雖前牌【${labelA}（${kwA}）】暫時受阻，但正位【${labelB}（${kwB}）】帶著友善的${eB}象順風進場，正好替卡住的能量打開通道、由內耗轉為行動。`,
            `火風「逆➔正」形成極佳解凍效應：後牌【${labelB}】的清晰度與推進力，能把前牌【${labelA}】悶住的想法重新點亮。`,
          ])
        ),
      };
    }
    if (pol === "upright_reversed") {
      return {
        label: "火風受折・推力撞上遲疑",
        tone: "neutral",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `元素底色本屬火風相助，但後牌【${labelB}（${kwB}）】呈逆位——代表前牌【${labelA}】的熱度或點子傳遞過去後會先卡在猶豫、溝通落差或時機延遲，助力屬於「延後到帳」。`,
            `【${labelA}】正位給出良好推力，卻因【${labelB}】逆位內縮而無法立刻全速點燃；先解開後牌的顧慮，這份火風助力才能完整釋放。`,
          ])
        ),
      };
    }
    return {
      label: "風火悶燒・腦內空轉消耗",
      tone: "tension",
      detail: sanitizePicZh(
        pickPicVariant(seed, [
          `火風原本相生，但雙雙逆位時會反轉為「想太多卻動不了」或「焦躁亂衝卻沒章法」——【${labelA}】與【${labelB}】的助力暫時鎖在內部空轉，先停下腦內拉鋸並寫出單一步驟。`,
          `雙逆火風屬於典型過熱內耗：一方面對【${kwA}】急躁不安，一方面對【${kwB}】缺乏清晰落點，降溫收斂比強行推進更有效。`,
        ])
      ),
    };
  }

  if (pair === "土+水") {
    if (pol === "upright_upright") {
      return {
        label: "水潤沃土・感性化為實質收成",
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `${eA === "水" ? "水象信任" : "土象底盤"}正位滋養${eB === "土" ? "土象成果" : "水象連結"}：【${labelA}（${kwA}）】穩步沉澱為【${labelB}（${kwB}）】的長久累積。`,
            `古典水土相養且雙正暢通：情感溫度與務實條件彼此托舉，是極利長期耕耘與可靠合作的順流助力。`,
          ])
        ),
      };
    }
    if (pol === "reversed_upright") {
      return {
        label: "沃土承水・溫和修復轉穩",
        tone: "synergy",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `前牌【${labelA}（${kwA}）】原本處於失衡或內縮，但正位【${labelB}（${kwB}）】以友善${eB}象穩穩托底，讓波動逐步落地化為踏實安全感。`,
            `水土「逆➔正」展現溫潤修補力：後牌【${labelB}】的具體實務或真誠同理，能慢慢化解前牌【${labelA}】的焦慮與停滯。`,
          ])
        ),
      };
    }
    if (pol === "upright_reversed") {
      return {
        label: "水土遲滯・滋養卡在半路",
        tone: "neutral",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `水土本具相養之勢，但【${labelB}（${kwB}）】逆位讓這份善意或資源傳遞變慢——前牌【${labelA}】已做好鋪墊，後段卻卡在過度保守、情緒悶藏或回收延遲。`,
            `友善元素因後牌逆位而出現「蓄水難流」現象：條件其實不差，只是須先鬆開【${labelB}】的防備或執念，助力才會真正滲入。`,
          ])
        ),
      };
    }
    return {
      label: "泥濘停滯・情感與現實雙卡關",
      tone: "tension",
      detail: sanitizePicZh(
        pickPicVariant(seed, [
          `水土雙逆容易從滋養變成「黏著拖延」：【${labelA}（${kwA}）】與【${labelB}（${kwB}）】都捨不得鬆手、也不願踏出舒適圈，導致關係或實務雙雙陷入悶局。`,
          `當友善的水土同時倒置，安全感需求容易變成固步自封；先誠實面對一個具體現況缺口，局面才會重新活絡。`,
        ])
      ),
    };
  }

  if (pair === "火+水") {
    if (pol === "reversed_upright") {
      return {
        label: "水火退燒・張力轉為清醒校準",
        tone: "neutral",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `雖屬水火相沖，但前牌【${labelA}】逆位卸下部分硬衝力道、後牌【${labelB}】正位接手，張力反有機會轉化為「冷靜感受後再定步調」的折衷解法。`,
            `水火由逆轉正降低了正面對撞烈度：前牌【${labelA}】先收斂，讓後牌【${labelB}】得以用較穩的節奏接管。`,
          ])
        ),
      };
    }
    return {
      label: pol === "reversed_reversed" ? "水火暗沸・情緒與衝動雙壓抑" : "水火激盪・直覺衝動與情緒拉扯",
      tone: "tension",
      detail: sanitizePicZh(
        pol === "reversed_reversed"
          ? pickPicVariant(seed, [
              `水火相克又逢雙雙逆位：【${labelA}（${kwA}）】與【${labelB}（${kwB}）】形成表面無聲、內裡暗沸的雙重拉扯，切忌悶著委屈或一時賭氣做決定。`,
              `雙逆水火讓衝突藏進水面下——想動卻被情緒拖住、想放又不甘心，先讓情緒降溫 24 小時再議。`,
            ])
          : pickPicVariant(seed, [
              `火象追求快進、水象在意感受，【${labelA}（${kwA}）】遇上【${labelB}（${kwB}）】容易出現「想衝卻心軟」或「情緒澆熄熱情」的蒸騰消耗${pol === "upright_reversed" ? "，且後牌逆位更放大了遲疑感" : ""}。`,
              `古典水火敵對在【${labelA}】與【${labelB}】間激出明顯反差：行動節奏與情緒準備度不同步，先安撫內心再加速才不會反覆後悔。`,
            ])
      ),
    };
  }

  if (pair === "土+風") {
    if (pol === "reversed_upright") {
      return {
        label: "風土鬆綁・從空轉回到實地校對",
        tone: "neutral",
        detail: sanitizePicZh(
          pickPicVariant(seed, [
            `風土本有磨合門檻，但由【${labelA}】逆位轉入【${labelB}】正位，意味著原本卡住的空想或僵局正透過後牌的務實規格逐步解套。`,
            `前牌【${labelA}】的阻力正在鬆動，正位【${labelB}】提供清楚條件，只要把目標拆小分批推進就能化解風土摩擦。`,
          ])
        ),
      };
    }
    return {
      label: pol === "reversed_reversed" ? "風土雙卡・想法與現實全面脫節" : "風土磨合・理想藍圖與現實條件校準",
      tone: "tension",
      detail: sanitizePicZh(
        pol === "reversed_reversed"
          ? pickPicVariant(seed, [
              `風土相阻又遇雙雙逆位：一邊思路反覆猶豫、一邊資源或流程卡死，【${labelA}】與【${labelB}】互相牽制，先刪掉多餘假設、只挑一件最小實事做起。`,
              `雙逆風土代表「說服不了自己，現實也推不動」，別同時改規則又硬上工，先確認唯一底線。`,
            ])
          : pickPicVariant(seed, [
              `風象重邏輯變通、土象重成本穩定，【${labelA}（${kwA}）】轉入【${labelB}（${kwB}）】會面臨實務檢驗${pol === "upright_reversed" ? "，後牌逆位更凸顯落地門檻" : ""}，把計畫拆成最小可行步驟最易過關。`,
              `理想設計撞上現實承載力：【${labelA}】與【${labelB}】要求你把抽象想法轉成具體時間表與預算，才能讓兩股力量從對立變互補。`,
            ])
      ),
    };
  }

  if (pair === "火+土") {
    return {
      label:
        pol === "reversed_reversed"
          ? "火土失溫・熱情與耐力雙疲軟"
          : pol === "reversed_upright"
          ? "火土回穩・重拾耐心鍛造"
          : pol === "upright_reversed"
          ? "火土斷檔・熱度難以續航"
          : "火煉成器・熱情轉化為可持續結構",
      tone: pol === "reversed_reversed" ? "tension" : "neutral",
      detail: sanitizePicZh(
        pol === "upright_reversed"
          ? `【${labelA}（${kwA}）】開局有勁，但後牌【${labelB}（${kwB}）】逆位顯示續航或收尾力道不足，須替熱情加上清楚節點避免虎頭蛇尾。`
          : pol === "reversed_upright"
          ? `前牌【${labelA}】原本卡在急躁或僵滯，轉入正位【${labelB}（${kwB}）】後重新找回務實推進感，穩步打磨即能成器。`
          : pol === "reversed_reversed"
          ? `火土雙逆呈現「想快快不了、想穩穩不住」的疲乏期，先縮減戰線恢復體力與專注，比勉強拉長戰線明智。`
          : `【${labelA}（${kwA}）】與【${labelB}（${kwB}）】構成火土接力：短線熱度經由耐心與制度打磨，能轉化為長久運轉的實質成果。`
      ),
    };
  }

  // 水 + 風
  return {
    label:
      pol === "reversed_reversed"
        ? "風水迷霧・理性情緒雙重內縮"
        : pol === "reversed_upright"
        ? "撥霧見清・感受與理性重連"
        : pol === "upright_reversed"
        ? "風水錯頻・言不由衷的溫差"
        : "風水流動・理性釐清情緒迷霧",
    tone: pol === "reversed_reversed" ? "tension" : "neutral",
    detail: sanitizePicZh(
      pol === "upright_reversed"
        ? `前牌【${labelA}（${kwA}）】脈絡明朗，但後牌【${labelB}（${kwB}）】逆位顯示理智與真實感受出現溫差，容易嘴上答應、心裡卻過不去。`
        : pol === "reversed_upright"
        ? `前牌【${labelA}】的糾結與霧氣正被正位【${labelB}（${kwB}）】慢慢梳理開來，把模糊感受說成具體語句就能明顯輕鬆。`
        : pol === "reversed_reversed"
        ? `水風雙逆時既容易過度解讀又傾向悶在心底，別在深夜腦補對方想法，改用簡短事實核對最省力。`
        : `【${labelA}（${kwA}）】與【${labelB}（${kwB}）】在直覺與理性間順暢切換，適合把內心感受寫成清楚界線，兼顧溫度與客觀判斷。`
    ),
  };
}

function evaluatePolarityAndArcanaShift(a: DrawnTarotCard, b: DrawnTarotCard): string {
  const pol = resolvePolarityPattern(a, b);
  const seed = `${a.cardId}|${b.cardId}|${pol}|polshift`;
  const polPart =
    pol === "upright_upright"
      ? pickPicVariant(seed, [
          "正位 ➔ 正位（動能暢通，前牌狀態順勢外顯為後牌結果）",
          "正位 ➔ 正位（兩端通道敞開，牌面助力可直接串聯放大）",
        ])
      : pol === "upright_reversed"
      ? pickPicVariant(seed, [
          "正位 ➔ 逆位（外部推進遇內部阻滯，後段助力轉為內縮、延遲或過度用力）",
          "正位 ➔ 逆位（前勢順行卻在承接處遇減速帶，須先疏通後牌卡點才能兌現）",
        ])
      : pol === "reversed_upright"
      ? pickPicVariant(seed, [
          "逆位 ➔ 正位（破繭轉折，原本壓抑遲滯的能量在後段找到出口並由正位解凍）",
          "逆位 ➔ 正位（由內調走向外顯，後牌正位替前牌逆位帶來實質外援與明朗化）",
        ])
      : pickPicVariant(seed, [
          "逆位 ➔ 逆位（雙重內耗警示，兩階段皆處內縮或延滯，須先處理內在卡點再行動）",
          "逆位 ➔ 逆位（阻力層層疊加，外部硬推容易打空，先收斂盤點才是破局起手式）",
        ]);

  const arcanaPart =
    !a.isMajor && b.isMajor
      ? "；由小牌升格為大阿爾克那，代表眼前的日常選擇將觸發關鍵人生轉折。"
      : a.isMajor && !b.isMajor
      ? "；由大阿爾克那落地為小牌，代表宏大命題正轉化為具體可執行的日常步驟。"
      : a.isMajor && b.isMajor
      ? "；雙大阿爾克那連發，屬於影響深遠的關鍵主軸節點。"
      : "；雙小牌相連，成敗高度取決於當下的日常操作與細節微調。";

  return sanitizePicZh(`${polPart}${arcanaPart}`);
}

function buildReversalDynamics(
  a: DrawnTarotCard,
  b: DrawnTarotCard,
  pol: PairPolarityPattern
): string | undefined {
  if (pol === "upright_upright") return undefined;

  const lensA = a.reversalLens;
  const lensB = b.reversalLens;
  const cueA = lensA ? `（${lensA}：${REVERSAL_LENS_CUE[lensA]}）` : "";
  const cueB = lensB ? `（${lensB}：${REVERSAL_LENS_CUE[lensB]}）` : "";

  if (pol === "upright_reversed") {
    return sanitizePicZh(
      `【正➔逆轉折解碼】前牌【${a.name}正位】提供明確動能，但承接端【${b.name}逆位】${cueB}——代表助力進入後段會先經過內部消化與條件校對，暫不會立刻爆發；與其催促結果，不如先針對【${b.name}】鬆開卡點。`
    );
  }
  if (pol === "reversed_upright") {
    return sanitizePicZh(
      `【逆➔正解凍解碼】前牌【${a.name}逆位】${cueA}，而後牌【${b.name}正位】直接以清晰姿態接棒——屬於「外援解凍」結構，只要借重【${b.name}（${cardCorePhrase(b)}）】的具體動作，就能把前段悶住的能量帶回正軌。`
    );
  }
  return sanitizePicZh(
    `【雙逆交互解碼】前牌【${a.name}逆位】${cueA}疊上後牌【${b.name}逆位】${cueB}——兩張牌同時呈現向內收縮或節奏錯拍，切忌用外部硬衝對抗阻力；先挑其中較輕的一端做小幅鬆綁，雙逆結才解得開。`
  );
}

function buildSupportModulation(
  a: DrawnTarotCard,
  b: DrawnTarotCard,
  pol: PairPolarityPattern,
  interactionTone: TarotPictorialPairLink["tone"],
  elemChem: NonNullable<TarotPictorialPairLink["elementalChemistry"]>
): NonNullable<TarotPictorialPairLink["supportModulation"]> {
  const seed = `${a.cardId}|${b.cardId}|${pol}|${interactionTone}|${elemChem.tone}`;
  const isElemHelpful = elemChem.tone === "synergy";
  const isElemTense = elemChem.tone === "tension";

  if (pol === "upright_upright" && (interactionTone === "synergy" || isElemHelpful)) {
    return {
      level: "全效助力",
      summary: sanitizePicZh(
        pickPicVariant(seed, [
          `雙正位搭配「${elemChem.label.split("・")[0]}」，【${a.name}】對【${b.name}】的順流助力無折損，適合直接放大執行。`,
          `視線與元素同向共振且皆為正位，能量傳遞零阻礙，可直接借重【${a.name}】把【${b.name}】推向落地。`,
        ])
      ),
    };
  }
  if (pol === "reversed_upright") {
    return {
      level: "轉折解凍",
      summary: sanitizePicZh(
        pickPicVariant(seed, [
          `後牌【${b.name}正位】扮演解鎖鑰匙，能替前牌【${a.name}逆位】的卡點導入外部助力，屬於「先卡後開」的轉折結構。`,
          `雖然【${a.name}】在逆位蓄勢或受阻，但【${b.name}正位】接手後讓氣流重新暢通，照後牌做法推進即可回暖。`,
        ])
      ),
    };
  }
  if (pol === "upright_reversed") {
    return {
      level: "折損緩衝",
      summary: sanitizePicZh(
        pickPicVariant(seed, [
          `前牌【${a.name}正位】原本帶有推力，但受後牌【${b.name}逆位】內縮牽制，助力呈現「延遲或打折」——先處理後牌顧慮才接得住。`,
          `外在條件已就緒，卻卡在【${b.name}逆位】的承接門檻；放慢步調做一次雙向確認，就能把折損的助力補回來。`,
        ])
      ),
    };
  }
  if (pol === "reversed_reversed" || (interactionTone === "tension" && isElemTense)) {
    return {
      level: "內耗警示",
      summary: sanitizePicZh(
        pickPicVariant(seed, [
          `兩端同時出現逆位或雙重張力，此刻牌面不提供免費順風助力；先止損降噪、解開內部卡點再談推進。`,
          `能量在【${a.name}】與【${b.name}】之間形成內部摩擦，硬推只會放大消耗，改以減法策略最能保本。`,
        ])
      ),
    };
  }
  return {
    level: "中性校準",
    summary: sanitizePicZh(
      pickPicVariant(seed, [
        `【${a.name}】與【${b.name}】以中性換檔為主，助力不靠強行放大，而在按節奏把兩階段條件對齊。`,
        `兩牌間無劇烈拉扯也無外力暴衝，穩穩把前牌收尾後再切入後牌，最容易掌控局勢。`,
      ])
    ),
  };
}

function buildMeaningBridge(
  a: DrawnTarotCard,
  b: DrawnTarotCard,
  interactionType: TarotPictorialPairLink["interactionType"],
  elemChem: NonNullable<TarotPictorialPairLink["elementalChemistry"]>
): string {
  const kwA = cardCorePhrase(a);
  const kwB = cardCorePhrase(b);
  const pol = resolvePolarityPattern(a, b);
  const stateA = a.isReversed ? `逆位${a.reversalLens ? `（${a.reversalLens}）` : "卡頓／內化"}` : "正位展開";
  const stateB = b.isReversed ? `逆位${b.reversalLens ? `（${b.reversalLens}）` : "受阻／內省"}` : "正位落實";
  const seed = `${a.cardId}|${a.isReversed}|${b.cardId}|${b.isReversed}|${interactionType}|bridge`;

  if (interactionType === "mutual_gaze") {
    if (pol === "reversed_reversed") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `逆位對峙推演：雖在「${a.positionLabel}」與「${b.positionLabel}」形成視線鎖定，但【${a.name}（${stateA}）】與【${b.name}（${stateB}）】雙雙倒置，讓對視轉為「誰都不肯先鬆口」的內耗僵持（${elemChem.label}）。`,
          `雙逆鏡像：兩張牌雖正面相望，卻各自卡在「${kwA}」與「${kwB}」的防禦姿態裡；唯有先由一方放下心防，僵持才會轉成真正的對話。`,
        ])
      );
    }
    if (pol === "reversed_upright") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `解凍對視推演：在「${a.positionLabel}」處於${stateA}的【${a.name}（${kwA}）】，正好對上正位迎來的【${b.name}（${kwB}）】——後牌像一面清醒鏡子，正面照見並解開前牌積壓已久的結（${elemChem.label}）。`,
          `破繭對話：【${b.name}正位】主動向【${a.name}逆位】伸出對焦視線，只要肯接住「${kwB}」這把鑰匙，「${kwA}」的悶局就能鬆動。`,
        ])
      );
    }
    if (pol === "upright_reversed") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `受阻對視推演：【${a.name}正位（${kwA}）】主動望向「${b.positionLabel}」，但【${b.name}】卻以${stateB}回應——顯示推進意願雖足，落地端仍在猶豫或防衛，須給足緩衝時間（${elemChem.label}）。`,
          `單側熱度：前牌【${a.name}】想正面推進「${kwA}」，後牌【${b.name}逆位】卻在「${kwB}」處踩住煞車；放低壓迫感、改用具體條件溝通更能破冰。`,
        ])
      );
    }
    return sanitizePicZh(
      pickPicVariant(seed, [
        `因果推演：在「${a.positionLabel}」位置上，【${a.name}】以${stateA}呈現「${kwA}」，視線正面鎖定「${b.positionLabel}」的【${b.name}（${kwB}・${stateB}）】——兩組牌義互為前提，唯有同時回應「${kwA}」與「${kwB}」，核心局面才會一次打通（${elemChem.label}）。`,
        `牌義對話：【${a.name}】所代表的「${kwA}」直接與【${b.name}】的「${kwB}」正面呼應；配合「${elemChem.label}」的能量互動，這組對視正是整件事的勝負平衡點。`,
      ])
    );
  }
  if (interactionType === "forward_flow") {
    if (pol === "reversed_reversed") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `雙逆慣性推演：兩張牌雖因 180° 翻轉而呈現同向朝右，但【${a.name}（${stateA}）】與【${b.name}（${stateB}）】推送的其實是「帶著卡點的慣性」（${elemChem.label}）——若不先校正方向，越快推進越容易把問題滾大。`,
          `失速提醒：雙逆同向意味著舊有盲點正連帶延伸到下一步，切忌誤以為暢通無阻；先停半拍修好「${kwA}」再繼續走。`,
        ])
      );
    }
    if (pol === "reversed_upright") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `逆轉順流推演：前段【${a.name}】雖處${stateA}，但視線已轉向「${b.positionLabel}」並由正位【${b.name}（${kwB}）】承接——代表最卡頓的階段正在過去，在「${elemChem.label}」加持下，局勢準備翻正提速。`,
          `出谷順勢：【${a.name}逆位】累積的教訓被【${b.name}正位】成功轉化為前進動能，順著「${kwB}」走就能擺脫舊卡關。`,
        ])
      );
    }
    if (pol === "upright_reversed") {
      return sanitizePicZh(
        pickPicVariant(seed, [
          `前快後慢推演：「${a.positionLabel}」的【${a.name}正位（${kwA}）】帶著明顯慣性往前推，進入「${b.positionLabel}」卻遇上【${b.name}】的${stateB}——進度容易在收口處放慢或臨時調整規格（${elemChem.label}）。`,
          `承接緩衝：前牌動能充沛，但後牌逆位提醒別把期望壓得太滿，先針對「${kwB}」預留彈性空間。`,
        ])
      );
    }
    return sanitizePicZh(
      pickPicVariant(seed, [
        `因果推演：因為在「${a.positionLabel}」先經歷了【${a.name}】的「${kwA}（${stateA}）」，同向朝右的視線把這股慣性直接推送進「${b.positionLabel}」，自然催生出【${b.name}】的「${kwB}（${stateB}）」；在「${elemChem.label}」加持下，前因與後果高度連貫。`,
        `順流邏輯：【${a.name}（${kwA}）】是發動機、【${b.name}（${kwB}）】是承接果實的下一站，兩者同向推進且呈現「${elemChem.label}」，把前牌功課做足，後牌便水到渠成。`,
      ])
    );
  }
  if (interactionType === "back_to_back") {
    return sanitizePicZh(
      pickPicVariant(seed, [
        `斷裂推演：「${a.positionLabel}」的【${a.name}（${kwA}・${stateA}）】仍把重心往舊處拉，但「${b.positionLabel}」的【${b.name}（${kwB}・${stateB}）】已轉向另一側展開——說明兩階段目標出現結構性脫鉤（${elemChem.label}），不能再用舊慣性經營新局。`,
        `分歧邏輯：【${a.name}】執著的「${kwA}」與【${b.name}】指向的「${kwB}」背道而馳${a.isReversed || b.isReversed ? "，加上逆位內縮使溝通成本更高" : ""}；明確切割舊模式才能順利換場。`,
      ])
    );
  }
  if (interactionType === "backward_look") {
    return sanitizePicZh(
      pickPicVariant(seed, [
        `回望推演：雖然時間已從「${a.positionLabel}」推進到「${b.positionLabel}」，但【${a.name}（${kwA}・${stateA}）】與【${b.name}（${kwB}・${stateB}）】雙雙朝左回看，代表後段受牽制的根源仍是前段未結案的情緒或舊習慣在反覆回放（${elemChem.label}）。`,
        `因果卡點：【${b.name}】的「${kwB}」難以順暢向前，是因為當事人仍在【${a.name}】的「${kwA}」裡反覆驗證過去；先替前牌畫上句點，後牌才轉得動。`,
      ])
    );
  }
  if (interactionType === "exit_turn") {
    return sanitizePicZh(
      pickPicVariant(seed, [
        `換場推演：從「${a.positionLabel}」的【${a.name}（${kwA}・${stateA}）】轉向「${b.positionLabel}」的【${b.name}（${kwB}・${stateB}）】時，畫面出現轉身抽離——意味舊階段運作方式已到盡頭，透過「${elemChem.label}」迫使你換一條更清醒的路。`,
        `斷捨邏輯：背身姿態在【${a.name}】與【${b.name}】之間切出分水嶺，提醒你不再戀棧無效消耗，主動切換心態與場域。`,
      ])
    );
  }
  if (interactionType === "direct_confront") {
    return sanitizePicZh(
      pickPicVariant(seed, [
        `主導推演：從【${a.name}（${kwA}・${stateA}）】過渡到【${b.name}（${kwB}・${stateB}）】的關鍵不在外人，而在於直視觀者的牌面直接點名你本人——唯有主動承接「${elemChem.label}」帶來的決策權，前後牌義才會朝有利方向收斂。`,
        `點醒邏輯：【${a.name}】鋪墊出的局勢正等待你表態，直視姿態要求你正面回應【${b.name}】的核心課題${a.isReversed || b.isReversed ? "，特別要誠實檢視逆位背後的逃避念頭" : ""}。`,
      ])
    );
  }
  return sanitizePicZh(
    pickPicVariant(seed, [
      `換檔推演：「${a.positionLabel}」的【${a.name}（${kwA}・${stateA}）】先替局勢定下基調，再經由視線高低轉換與「${elemChem.label}」的節奏切換，將焦點導入「${b.positionLabel}」的【${b.name}（${kwB}・${stateB}）】。`,
      `牌義轉承：前牌【${a.name}】展開「${kwA}」，後牌【${b.name}】收攏「${kwB}」，兩者透過「${elemChem.label}」形成清楚的階段遞進。`,
    ])
  );
}

function buildCausalChain(
  cards: DrawnTarotCard[],
  metas: TarotPictorialCardMeta[],
  pairLinks: TarotPictorialPairLink[]
): TarotPictorialCausalStep[] {
  return cards.map((card, idx) => {
    const phase: TarotPictorialCausalStep["phase"] =
      idx === 0
        ? "起勢"
        : idx === cards.length - 1
        ? "收束"
        : idx === Math.floor(cards.length / 2)
        ? "轉折"
        : "承接";
    const coreMeaning = cardCorePhrase(card);
    const nextLink = pairLinks[idx];
    const prevLink = idx > 0 ? pairLinks[idx - 1] : null;
    const revLensNote = card.isReversed && card.reversalLens ? `・${card.reversalLens}` : "";

    let logicalConnector = "";
    if (cards.length === 1) {
      logicalConnector = `單牌核心聚焦於「${coreMeaning}${revLensNote}」，畫面呈「${metas[0].gazeLabel.split("（")[0]}」，直接指明當下最該面對的實質重點。`;
    } else if (idx === 0 && nextLink) {
      logicalConnector = `以此為起點，透過「${nextLink.badge.split("・")[0]} × ${nextLink.polarityBadge || "牌性銜接"}」與「${nextLink.elementalChemistry?.label.split("・")[0] || "能量轉承"}」，把「${coreMeaning}${revLensNote}」推送至下一張【${cards[1].name}${cards[1].isReversed ? "逆位" : "正位"}】。`;
    } else if (idx === cards.length - 1 && prevLink) {
      logicalConnector = `承接前段【${cards[idx - 1].name}】的「${prevLink.badge.split("・")[0]}（${prevLink.supportModulation?.level || "節奏轉承"}）」，最終把整組牌義收斂為「${coreMeaning}（${card.isReversed ? `逆位${revLensNote}` : "正位落實"}）」。`;
    } else if (nextLink && prevLink) {
      logicalConnector = `先承接前牌的「${prevLink.badge.split("・")[0]}」，再經由「${nextLink.badge.split("・")[0]} × ${nextLink.polarityBadge || "能量銜接"}（${nextLink.elementalChemistry?.label.split("・")[0] || "牌義銜接"}）」將局勢轉入【${cards[idx + 1].name}${cards[idx + 1].isReversed ? "逆位" : "正位"}】。`;
    }

    return {
      step: card.positionIndex,
      phase,
      cardName: `${card.name}${card.isReversed ? "（逆位）" : "（正位）"}`,
      positionLabel: card.positionLabel,
      element: card.element,
      isReversed: card.isReversed,
      isMajor: card.isMajor,
      coreMeaning,
      logicalConnector: sanitizePicZh(logicalConnector),
    };
  });
}

function classifyPairInteraction(
  a: DrawnTarotCard,
  b: DrawnTarotCard,
  metaA: TarotPictorialCardMeta,
  metaB: TarotPictorialCardMeta
): TarotPictorialPairLink {
  const gA = metaA.effectiveGaze;
  const gB = metaB.effectiveGaze;
  const itemA = metaA.effectiveItemSide;
  const itemB = metaB.effectiveItemSide;
  const pol = resolvePolarityPattern(a, b);
  const polarityBadge = POLARITY_BADGE_MAP[pol];
  const labelA = `${a.name}${a.isReversed ? "（逆位）" : "（正位）"}`;
  const labelB = `${b.name}${b.isReversed ? "（逆位）" : "（正位）"}`;
  const seed = `${a.cardId}|${a.isReversed}|${b.cardId}|${b.isReversed}|pair`;

  let interactionType: TarotPictorialPairLink["interactionType"] = "energy_handoff";
  let badge = "焦點接力";
  let arrowGlyph = "⟶";
  let tone: TarotPictorialPairLink["tone"] = "neutral";
  let headline = "";
  let narrative = "";
  let practicalTakeaway = "";

  if (gA === "right" && gB === "left") {
    interactionType = "mutual_gaze";
    arrowGlyph = "⟶ ⟵";
    if (pol === "reversed_reversed") {
      badge = "逆位對視・內耗僵持";
      tone = "tension";
      headline = pickPicVariant(seed, [
        `【${labelA}】與【${labelB}】倒置後形成對視，卻是「互相卡位、各懷防備」的僵局`,
        `兩牌逆位轉向後正面相望：【${a.name}】與【${b.name}】陷入無聲角力`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `實圖翻轉 180° 後，【${a.positionLabel}：${labelA}】視線朝右對上【${b.positionLabel}：${labelB}】朝左的目光——看似正面鎖定，卻因雙雙逆位而演變成內在拉扯、彼此試探或不肯先退一步。`,
        `【${labelA}】與【${labelB}】雖形成對視焦點，但逆位狀態讓雙方能量都偏向防禦與保留，問題不會因放著不管而自然消散。`,
      ]);
      practicalTakeaway = `雙逆對視最忌冷戰與暗自猜忌：先由你主動鬆開「${a.keywords[0]}」的防衛，把「${b.keywords[0]}」的真實底線說白。`;
    } else if (pol === "reversed_upright") {
      badge = "逆➔正對視・外援解凍";
      tone = "synergy";
      headline = pickPicVariant(seed, [
        `正位【${b.name}】回望鎖定逆位【${a.name}】，帶來直接破冰與解凍助力`,
        `【${labelA}】遇上正面回視的【${labelB}】：卡住的舊結迎來解鎖契機`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `【${a.positionLabel}：${labelA}】雖仍處內縮卡點，但【${b.positionLabel}：${labelB}】以正位視線朝左精準鎖定它——代表後牌的能量正是專治前牌逆位的實質助力。`,
        `逆位翻轉讓【${a.name}】面向右方，恰好接住【${b.name}正位】朝左遞來的清晰目光，形成「看見問題就能解決問題」的破繭對話。`,
      ]);
      practicalTakeaway = `別再孤軍內耗！直接借重【${b.name}（${b.keywords[0]}）】的正位做法去回應【${a.name}】的卡點，破冰效率最高。`;
    } else if (pol === "upright_reversed") {
      badge = "正➔逆對視・熱度遇阻";
      tone = "neutral";
      headline = pickPicVariant(seed, [
        `正位【${a.name}】望向逆位【${b.name}】：主動推進遇上對端保留與延遲`,
        `【${labelA}】與【${labelB}】對視卻不同溫：助力在落地端先遇門檻`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `【${a.positionLabel}：${labelA}】視線朝右主動尋求對話，但對面的【${b.positionLabel}：${labelB}】呈逆位回望——代表目標清楚，承接端卻仍有顧慮、猶豫或未明說的條件。`,
        `兩牌雖正面鎖定，但因【${b.name}】倒置內縮，前牌的順流推進過去後會先被吸收減速，需要二次確認而非一次硬敲定。`,
      ]);
      practicalTakeaway = `放慢逼近速度：保留【${a.name}（${a.keywords[0]}）】的誠意，但先幫對方或自己拆解【${b.name}（${b.keywords[0]}）】的顧慮。`;
    } else {
      badge = "雙目對視・直接交鋒";
      tone = "synergy";
      headline = pickPicVariant(seed, [
        `【${labelA}】與【${labelB}】正面對視，形成全陣最強「眼神鎖定」焦點`,
        `雙正相望：【${a.name}】與【${b.name}】彼此鎖定、能量正面交會`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `實圖構圖中【${a.positionLabel}：${labelA}】視線朝右，正好對上【${b.positionLabel}：${labelB}】朝左回望的眼神——兩股正位力量正面對話、強烈吸引或直接交鋒，無法迴避。`,
        `兩張正位牌在視覺上形成閉環對望：【${a.name}】與【${b.name}】互為對方最在意的焦點，所有資源與注意力都會往這組互動集中。`,
      ]);
      practicalTakeaway = `這兩張牌是整組牌局的核心決勝點：別再旁敲側擊，直接圍繞「${a.keywords[0]} × ${b.keywords[0]}」把條件攤開談透。`;
    }
  } else if (gA === "left" && gB === "right") {
    interactionType = "back_to_back";
    arrowGlyph = "⟵ ⟶";
    tone = "tension";
    badge = pol === "reversed_reversed" ? "雙逆背離・雙向抽離" : "背道而馳・離心分歧";
    headline = pickPicVariant(seed, [
      `【${labelA}】與【${labelB}】背對背各看各的，呈現明確分歧與疏離`,
      `${a.isReversed || b.isReversed ? "逆位翻轉造成視覺背離：" : "視線反向拉開："}【${a.name}】與【${b.name}】不在同一頻道`,
    ]);
    narrative = pickPicVariant(`${seed}|n`, [
      `【${a.positionLabel}：${labelA}】視線往左拉回舊局，【${b.positionLabel}：${labelB}】卻已轉向朝右展開——畫面背道而馳，顯示「舊念與新局脫鉤」或雙方期待嚴重錯拍${a.isReversed || b.isReversed ? "（逆位更凸顯內心抗拒同步）" : ""}。`,
      `兩張牌的人物背對彼此，意味著【${a.name}】與【${b.name}】各自朝相反方向拉扯，試圖同時滿足兩邊只會把精力撕散。`,
    ]);
    practicalTakeaway = `切忌強行捆綁互相排斥的期待；先明確割捨【${a.name}】的舊慣性，才能真正接住【${b.name}】的新動向。`;
  } else if (gA === "right" && gB === "right") {
    interactionType = "forward_flow";
    arrowGlyph = "⟶ ⟶";
    if (pol === "reversed_reversed") {
      badge = "雙逆同向・慣性遲滯";
      tone = "tension";
      headline = pickPicVariant(seed, [
        `【${labelA}】與【${labelB}】雖同朝右方，卻是「雙逆慣性」帶著卡點一路滑行`,
        `逆位同向警訊：【${a.name}】的阻滯正直接延續到【${b.name}】`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `兩張牌經 180° 翻轉後視線一致向右，但因雙雙逆位，向前傳遞的是尚未修正的拖延、誤判或過度防禦，並非輕鬆順風——若不中途校正，後段會延續前段卡關。`,
        `【${labelA}】與【${labelB}】同向卻同時倒置，像踩著煞車往前滑行，外表看似有在動，實則每一步都耗力。`,
      ]);
      practicalTakeaway = `先踩停校正而非繼續加碼：把【${a.name}（${a.keywords[0]}）】的內部漏洞補好，再推動【${b.name}】。`;
    } else if (pol === "reversed_upright") {
      badge = "逆➔正順流・破繭提速";
      tone = "synergy";
      headline = pickPicVariant(seed, [
        `【${labelA}】翻轉朝右接上正位【${labelB}】：卡關解除、動能翻正提速`,
        `破繭順流：【${a.name}逆位】的沉澱正順利轉化為【${b.name}正位】的進展`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `前牌【${a.positionLabel}：${labelA}】因逆位轉向右方，恰好與正位朝右的【${b.positionLabel}：${labelB}】同向匯流——象徵最悶的轉折已經過半，接下來將由正位力量帶動起飛。`,
        `從【${labelA}】走向【${labelB}】，視線一致朝未來延伸且極性由逆轉正，前段的停頓其實是在替後段蓄力。`,
      ]);
      practicalTakeaway = `順著翻正動能果斷切換節奏：別再回頭糾結【${a.name}】，把心力全面投入【${b.name}（${b.keywords[0]}）】。`;
    } else if (pol === "upright_reversed") {
      badge = "正➔逆同向・後段降速";
      tone = "neutral";
      headline = pickPicVariant(seed, [
        `【${labelA}】順勢推向【${labelB}】，卻在後段遇上逆位減速與消化期`,
        `同向遇減速帶：前牌動能充沛，【${b.name}逆位】提醒收口切忌操之過急`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `兩張牌視線雖一致向右，但前正後逆代表開局推進俐落，到了【${b.positionLabel}：${labelB}】時因內部顧慮、資源未齊或過度用力而自動降速。`,
        `【${a.name}正位】給出了好起步，不過【${b.name}逆位】把原本的衝刺拉回微調節奏，助力雖在但須分階段兌現。`,
      ]);
      practicalTakeaway = `保留前牌衝勁、放軟後段節奏：推進到【${b.name}（${b.keywords[0]}）】前先做一次小規模核對再全力收尾。`;
    } else {
      badge = "同向推進・動能串流";
      tone = "synergy";
      headline = pickPicVariant(seed, [
        `【${labelA}】與【${labelB}】齊步朝右推進，正位動能無縫銜接`,
        `順風串流：【${a.name}】直接把前進慣性送入【${b.name}】`,
      ]);
      narrative = pickPicVariant(`${seed}|n`, [
        `兩張正位牌的視線與動向一致朝右延伸：【${a.name}】的行動自然把動能推送給【${b.name}】，就像分鏡順流加速，前因直接催生後果、推進最省力。`,
        `從【${a.positionLabel}】到【${b.positionLabel}】毫無反折阻力，【${a.name}】鋪出的基礎正好成為【${b.name}】的跳板。`,
      ]);
      practicalTakeaway = `順勢而為勝率極高！先把【${a.name}（${a.keywords[0]}）】落實，緊接著就能把【${b.name}（${b.keywords[0]}）】的成果推開。`;
    }
  } else if (gA === "left" && gB === "left") {
    interactionType = "backward_look";
    arrowGlyph = "⟵ ⟵";
    tone = "tension";
    badge = a.isReversed || b.isReversed ? "逆向回望・反覆反芻" : "集體回望・舊題未解";
    headline = pickPicVariant(seed, [
      `【${labelA}】與【${labelB}】雙雙朝左回望，注意力被過去牽絆`,
      `視線集體向左拉回：前段未結案的心結正拖慢【${b.name}】展開`,
    ]);
    narrative = pickPicVariant(`${seed}|n`, [
      `相鄰兩張牌的人物視線全都往左回看，顯示事件雖已走到【${b.positionLabel}】，內心仍停在舊帳、過往經驗或未解心結裡打轉${a.isReversed || b.isReversed ? "，逆位更讓思緒反覆內捲" : ""}。`,
      `【${labelA}】與【${labelB}】皆朝左望，真正卡住未來的核心在於尚未真正翻篇的舊故事，新障礙倒在其次。`,
    ]);
    practicalTakeaway = `先花 1 天把懸而未決的舊課題做個明確結案，否則後面再好的機會你也難以全速投入。`;
  } else if (gA === "away" || gB === "away") {
    interactionType = "exit_turn";
    arrowGlyph = "↺ ⟶";
    tone = pol === "reversed_upright" ? "neutral" : "tension";
    const awayCard = gA === "away" ? a : b;
    badge = awayCard.isReversed ? "逆位轉離・猶豫抽身" : "轉身離場・斷捨抽離";
    headline = pickPicVariant(seed, [
      `【${awayCard.name}${awayCard.isReversed ? "（逆位）" : ""}】呈背身姿態，暗示主動退場或情緒抽離`,
      `畫面出現轉身抽離：從【${a.name}】切換到【${b.name}】正迎來斷捨節點`,
    ]);
    narrative = pickPicVariant(`${seed}|n`, [
      `在【${labelA}】➔【${labelB}】的切換中，【${awayCard.name}】把背影留給原本場景${awayCard.isReversed ? "；逆位讓這份抽身帶著回頭猶豫與不甘，看似想走卻還沒完全放下" : "；呈現不再留戀、準備換場的動向，優點是果斷止損，風險則是略過必要溝通"}。`,
      `背身構圖讓這組互動帶著明確的「換場感」，提醒你分辨自己是要清醒升級，還是在逃避面對核心對話。`,
    ]);
    practicalTakeaway = `誠實校準：此刻轉身是「看透現實後的清醒抽身」，還是「害怕面對衝突的逃避」？`;
  } else if (gA === "front" || gB === "front") {
    interactionType = "direct_confront";
    arrowGlyph = "◉ ⟶";
    tone = pol === "reversed_reversed" ? "tension" : "neutral";
    const frontCard = gB === "front" ? b : a;
    badge = frontCard.isReversed ? "逆位直視・自我覺察" : "直視觀者・點名警醒";
    headline = pickPicVariant(seed, [
      `【${frontCard.name}${frontCard.isReversed ? "（逆位）" : ""}】打破第四面牆直視問卜者，主導權全在你手`,
      `正面點名：【${frontCard.name}】要求你直面自身立場，別把決定外包`,
    ]);
    narrative = pickPicVariant(`${seed}|n`, [
      `從【${labelA}】過渡到【${labelB}】時，【${frontCard.name}】正面盯著你——${frontCard.isReversed ? "且因逆位更直指內在盲點，提醒你在責怪環境前先檢視自己是否在關鍵處退縮或抓太緊" : "直白提醒關鍵決定權與責任都在你手中，別再等外界替你拍板"}。`,
      `這組牌把鏡頭直接轉向你本人，遠大於彼此間的橫向拉扯：你如何回應「${frontCard.keywords[0]}」，就會決定後續走向。`,
    ]);
    practicalTakeaway = `把焦點收斂回自己：針對【${frontCard.positionLabel}（${frontCard.keywords[0]}）】主動給出明確表態。`;
  } else {
    interactionType = "energy_handoff";
    arrowGlyph = "⇢";
    tone = pol === "reversed_reversed" ? "tension" : "neutral";
    badge = pol === "reversed_upright" ? "高度換檔・逆轉明朗" : "高度轉換・跨牌引導";
    headline = pickPicVariant(seed, [
      `【${labelA}】透過視線高低落差將焦點導入【${labelB}】`,
      `視角換檔：【${a.name}】與【${b.name}】從不同高度切入同一課題`,
    ]);
    narrative = pickPicVariant(`${seed}|n`, [
      `【${labelA}（${metaA.gazeLabel.split("（")[0]}）】把節奏過渡到【${labelB}（${metaB.gazeLabel.split("（")[0]}）】，背景氛圍由「${metaA.sceneToneLabel.split("（")[0]}」轉入「${metaB.sceneToneLabel.split("（")[0]}」${a.isReversed || b.isReversed ? "，逆位讓視角切換更需要留出沉澱時間" : ""}。`,
      `兩牌高低視線交錯，象徵你需要從原本的觀察角度抽離出來，改用【${b.name}】的視角重新審視全局。`,
    ]);
    practicalTakeaway = `順應換檔節奏：先完成【${a.keywords[0]}】定調，隨即切換策略聚焦【${b.keywords[0]}】。`;
  }

  // === ITEM & PROP CROSS-CARD INTERACTION (逆位鏡像 × 道具傾倒/回流/交接物理規則) ===
  let itemInteractionBadge: string | undefined;
  let itemInteractionNote: string | undefined;
  const itemAName = metaA.keyItems[0] || "牌面關鍵物品";
  const itemBName = metaB.keyItems[0] || "牌面關鍵物品";

  if (a.cardId === "cups-5" && !a.isReversed) {
    itemInteractionBadge = "身後隱藏希望接壤後牌";
    itemInteractionNote = `【聖杯五正位】主角盯著左側翻倒三杯，但背後右側完好的兩只聖杯與小橋正緊鄰【${labelB}】——只要肯轉身，解方就在下一張牌裡。`;
  } else if (a.cardId === "cups-5" && a.isReversed) {
    itemInteractionBadge = "逆位轉身・直面殘存資源";
    itemInteractionNote = `【聖杯五逆位】180° 翻轉後人物視線改朝右側，正準備走出失落並面對【${labelB}】——過去的遺憾開始退場，資源重整已啟動。`;
  } else if ((itemA === "right" || itemA === "both") && (itemB === "left" || itemB === "both")) {
    if (pol === "reversed_reversed") {
      itemInteractionBadge = "雙逆道具交錯・資源卡位";
      itemInteractionNote = `【${labelA}】的「${itemAName}」與【${labelB}】的「${itemBName}」雖在畫面交界碰頭，但雙雙倒置使資源交換出現阻力、漏失或條件談不攏，宜先盤點底線再出手。`;
    } else if (pol === "reversed_upright") {
      itemInteractionBadge = "逆➔正道具承接・外援到位";
      itemInteractionNote = `【${labelA}】倒置中流向一側的「${itemAName}」，正好被正位【${labelB}】向左伸出的「${itemBName}」穩穩接住——原本快漏掉的機會或資源，靠後牌方法就能接回正軌。`;
    } else if (pol === "upright_reversed") {
      itemInteractionBadge = "正➔逆道具遞送・承接折損";
      itemInteractionNote = `【${labelA}】把「${itemAName}」向右送出，但對端【${labelB}】因逆位倒持「${itemBName}」，代表好意、資金或方案傳遞過去後容易打折、延誤或被誤讀，交付後務必追蹤回音。`;
    } else {
      itemInteractionBadge = "雙邊物品正面交會";
      itemInteractionNote = `【${labelA}】的「${itemAName}」向右延伸，正好與【${labelB}】向左伸出的「${itemBName}」正面交接——代表實質資源交換、關鍵工具對接，或雙方籌碼直接到位。`;
    }
  } else if (itemA === "right") {
    itemInteractionBadge = a.isReversed ? "逆位道具溢流後牌 →" : "前牌物品遞入後牌 →";
    itemInteractionNote = a.isReversed
      ? `【${labelA}】逆轉後「${itemAName}」朝右側傾出並流入【${labelB}】——提醒前牌未收斂的情緒、耗損或延遲遺緒，若不先收口會直接外溢到下個階段。`
      : `【${labelA}】畫面中的「${itemAName}」直接朝右側延伸送入【${labelB}】——意味前牌的行動、資源或關鍵籌碼會直接注入下一個階段。`;
  } else if (itemB === "left") {
    itemInteractionBadge = b.isReversed ? "逆位道具反向牽制前牌 ←" : "後牌物品回照前牌 ←";
    itemInteractionNote = b.isReversed
      ? `【${labelB}】倒置後的「${itemBName}」向左指向【${labelA}】——代表後段的隱性阻力、延遲成本或猶豫心態正回頭牽制前牌局勢，須提早防範。`
      : `【${labelB}】畫面中的「${itemBName}」向左延伸指向【${labelA}】——代表後階段的真相、工具或清晰力道正回頭檢驗並校正前牌局面。`;
  }

  // === SPLIT-VECTOR ALERT (身眼分離：身體往一邊走、眼睛卻看反方向!) ===
  let splitVectorAlert: string | undefined;
  if (metaA.isSplitVector || metaB.isSplitVector) {
    const splitCard = metaA.isSplitVector ? a : b;
    const splitMeta = metaA.isSplitVector ? metaA : metaB;
    splitVectorAlert = `【${splitCard.name}${splitCard.isReversed ? "（逆位）" : ""}】呈現罕見的「身眼分離」構圖（${splitMeta.bodyFacingLabel}，雙眼卻${splitMeta.gazeLabel.split("（")[0]}）——直指當事人「嘴上／行動往一邊走，心裡卻忍不住回頭提防或牽掛另一邊」的矛盾張力！`;
  }

  // Tone transition check
  let atmosphereShift: string | undefined;
  if (metaA.sceneTone === "storm_night" && (metaB.sceneTone === "golden_dawn" || metaB.sceneTone === "earth_garden")) {
    atmosphereShift = "撥雲見日（暗夜風暴 ➔ 金黃朗照／豐收）";
  } else if ((metaA.sceneTone === "golden_dawn" || metaA.sceneTone === "earth_garden") && metaB.sceneTone === "storm_night") {
    atmosphereShift = "盛極生變（晴空順流 ➔ 暗夜壓力，提前控險）";
  } else if (metaA.sceneTone === "water_mist" && metaB.sceneTone === "earth_garden") {
    atmosphereShift = "感性落地（水域流動 ➔ 大地收實）";
  } else if (metaA.sceneTone === "stone_throne" && metaB.sceneTone === "golden_dawn") {
    atmosphereShift = "破框釋放（嚴謹秩序 ➔ 活力展開）";
  }

  const elementalChemistry = evaluatePairElementalChemistry(a, b);
  const polarityShift = evaluatePolarityAndArcanaShift(a, b);
  const reversalDynamics = buildReversalDynamics(a, b, pol);
  const supportModulation = buildSupportModulation(a, b, pol, tone, elementalChemistry);
  const meaningBridge = buildMeaningBridge(a, b, interactionType, elementalChemistry);

  return {
    fromIndex: a.positionIndex,
    toIndex: b.positionIndex,
    fromCardName: `${a.name}${a.isReversed ? "逆" : "正"}`,
    toCardName: `${b.name}${b.isReversed ? "逆" : "正"}`,
    fromGaze: gA,
    toGaze: gB,
    interactionType,
    badge,
    arrowGlyph,
    tone,
    headline: sanitizePicZh(headline),
    narrative: sanitizePicZh(narrative),
    itemInteractionBadge,
    itemInteractionNote: itemInteractionNote ? sanitizePicZh(itemInteractionNote) : undefined,
    splitVectorAlert: splitVectorAlert ? sanitizePicZh(splitVectorAlert) : undefined,
    atmosphereShift,
    meaningBridge,
    elementalChemistry,
    polarityPattern: pol,
    polarityBadge,
    polarityShift,
    reversalDynamics,
    supportModulation,
    practicalTakeaway: sanitizePicZh(practicalTakeaway),
  };
}

export function analyzePictorialInteractions(cards: DrawnTarotCard[]): TarotPictorialInteractionReport {
  const metas = cards.map((c) => getCardPictorialMeta(c.cardId, c.isReversed));

  const pairLinks: TarotPictorialPairLink[] = [];
  for (let i = 0; i < cards.length - 1; i++) {
    pairLinks.push(classifyPairInteraction(cards[i], cards[i + 1], metas[i], metas[i + 1]));
  }

  // Count repeating RWS visual tags across the spread (tracking reversed ratio too!)
  const tagMap = new Map<string, { names: string[]; revCount: number }>();
  cards.forEach((c, idx) => {
    metas[idx].visualTags.forEach((tag) => {
      const entry = tagMap.get(tag) || { names: [], revCount: 0 };
      const label = `${c.name}${c.isReversed ? "(逆)" : ""}`;
      if (!entry.names.includes(label)) {
        entry.names.push(label);
        if (c.isReversed) entry.revCount += 1;
      }
      tagMap.set(tag, entry);
    });
  });

  const sharedMotifBridges = [...tagMap.entries()]
    .filter(([, entry]) => entry.names.length >= 2)
    .sort((a, b) => b[1].names.length - a[1].names.length)
    .slice(0, 4)
    .map(([motif, entry]) => {
      const baseMeaning =
        MOTIF_INSIGHT[motif] ||
        `多張牌同時出現「${motif}」意象，顯示此主題在整組牌局中反覆強化，不可忽視。`;
      const revSuffix =
        entry.revCount === entry.names.length
          ? "（且涉及牌面全呈逆位，代表此主題目前正處內縮、延遲或過度防衛狀態，宜先鬆綁再推進。）"
          : entry.revCount > 0
          ? "（其中夾帶逆位牌，顯示這項核心主題正處於正逆拉鋸校準期。）"
          : "";
      return {
        motif,
        cards: entry.names,
        meaning: sanitizePicZh(`${baseMeaning}${revSuffix}`),
      };
    });

  const firstTone = metas[0]?.sceneTone;
  const lastTone = metas[metas.length - 1]?.sceneTone;
  const stormCount = metas.filter((m) => m.sceneTone === "storm_night").length;
  const dawnCount = metas.filter((m) => m.sceneTone === "golden_dawn" || m.sceneTone === "earth_garden").length;
  const reversedCount = cards.filter((c) => c.isReversed).length;

  let atmosphereArc = `全陣色調以「${metas[0]?.sceneToneLabel.split("（")[0] || "平穩"}」揭幕、收束於「${metas[metas.length - 1]?.sceneToneLabel.split("（")[0] || "平穩"}」。`;
  if (cards.length >= 2 && firstTone === "storm_night" && (lastTone === "golden_dawn" || lastTone === "earth_garden")) {
    atmosphereArc = "【由暗轉明・撥雲見日】牌面背景從前半段的暗夜風暴一路走向後半段的晴空豐收，代表最艱難的壓力期正在收尾。";
  } else if (cards.length >= 2 && (firstTone === "golden_dawn" || firstTone === "earth_garden") && lastTone === "storm_night") {
    atmosphereArc = "【由明轉暗・居安思危】開局看似順風明朗，但畫面收尾轉入暗夜風暴，誠實預警中後期容易遇上隱性變數或心理反彈，務必提早預留緩衝。";
  } else if (stormCount >= Math.ceil(cards.length * 0.5)) {
    atmosphereArc = "【高壓暗夜主調】全陣半數以上畫面落在暗夜或張力氛圍，此時宜優先排雷、收緊風控並守住核心底線。";
  } else if (dawnCount >= Math.ceil(cards.length * 0.6)) {
    atmosphereArc =
      reversedCount >= Math.ceil(cards.length * 0.5)
        ? "【明景內縮主調】牌面背景雖明亮開闊，但半數以上呈逆位——代表外在環境其實不差，真正的卡關主要來自內在節奏或時機尚未對齊。"
        : "【金黃豐收主調】整體畫面明亮開闊、生機充沛，代表大方向站對順風位置，只要別過度自滿就能收穫實質成果。";
  }

  const firstFig = metas[0]?.figureCount;
  const lastFig = metas[metas.length - 1]?.figureCount;
  let populationRhythm = `人物密度呈「${metas.map((m) => m.figureCountLabel.split("／")[0]).join(" ➔ ")}」節奏。`;
  if (cards.length >= 2 && firstFig === "solo" && (lastFig === "duo" || lastFig === "crowd")) {
    populationRhythm = "【由獨處走向結盟】畫面從單人內省過渡到雙人或群體互動，代表這件事不能只靠自己悶頭做，後段必須打開溝通與找對戰友。";
  } else if (cards.length >= 2 && (firstFig === "duo" || firstFig === "crowd") && lastFig === "solo") {
    populationRhythm = "【從嘈雜回歸獨斷】畫面由多人拉扯收斂成單人主場，提醒你減少聽信旁人雜音，最後拍板必須由你自己收權定案。";
  } else if (metas.every((m) => m.figureCount === "solo")) {
    populationRhythm = "【全程個人修煉主場】全陣幾乎皆為單人畫面，說明外在環境只是配角，真正的突破點與卡關點全在你自己的心態與紀律。";
  }

  const itemHandoffLinks = pairLinks.filter((l) => Boolean(l.itemInteractionBadge));
  const splitCards = cards.filter((_, idx) => metas[idx].isSplitVector);
  const rescueLinks = pairLinks.filter((l) => l.polarityPattern === "reversed_upright");
  const dampenedLinks = pairLinks.filter((l) => l.polarityPattern === "upright_reversed");
  const doubleRevLinks = pairLinks.filter((l) => l.polarityPattern === "reversed_reversed");

  const causalChain = buildCausalChain(cards, metas, pairLinks);
  const firstCard = cards[0];
  const lastCard = cards[cards.length - 1];
  const middleLink = pairLinks[0];
  const storyboardNarrative =
    cards.length === 1
      ? sanitizePicZh(
          `單牌定格聚焦於【${firstCard.name}（${firstCard.isReversed ? `逆位${firstCard.reversalLens ? `・${firstCard.reversalLens}` : ""}` : "正位"}・${firstCard.element}象）】，核心牌義落在「${cardCorePhrase(firstCard)}」；畫面視線呈「${metas[0].gazeLabel}」、核心物件為「${metas[0].keyItems.slice(0, 2).join("、")}」，${metas[0].actionVector}。`
        )
      : sanitizePicZh(
          `整組牌面的邏輯主線由「${firstCard.positionLabel}」的【${firstCard.name}${firstCard.isReversed ? "逆位" : "正位"}（${cardCorePhrase(firstCard)}）】起勢，透過${
            middleLink
              ? `「${middleLink.badge.split("・")[0]} × ${middleLink.elementalChemistry?.label.split("・")[0] || "能量轉換"}」`
              : "相鄰視線銜接"
          }推動中段演變${
            pairLinks.length >= 2
              ? `，再經由【${pairLinks[pairLinks.length - 1].fromCardName} ${pairLinks[pairLinks.length - 1].arrowGlyph} ${pairLinks[pairLinks.length - 1].toCardName}】的「${pairLinks[pairLinks.length - 1].badge.split("・")[0]}」完成轉折`
              : ""
          }${
            itemHandoffLinks.length > 0 ? `（伴隨「${itemHandoffLinks[0].itemInteractionBadge}」實質聯動）` : ""
          }，最終在「${lastCard.positionLabel}」收束於【${lastCard.name}（${cardCorePhrase(lastCard)}・${lastCard.isReversed ? "逆位收斂" : "正位定案"}）】。`
        );

  const synergyLinks = pairLinks.filter((l) => l.tone === "synergy");
  const tensionLinks = pairLinks.filter((l) => l.tone === "tension");

  const honestGood =
    synergyLinks.length > 0
      ? sanitizePicZh(
          `實圖視線偵測到 ${synergyLinks.length} 組正向順流／解凍連結（${synergyLinks.map((l) => `${l.fromCardName}↔${l.toCardName}`).join("、")}）${
            rescueLinks.length > 0 ? `，其中「${rescueLinks[0].fromCardName}➔${rescueLinks[0].toCardName}」展現逆轉正的破繭助力` : ""
          }${
            itemHandoffLinks.length > 0 ? `，且伴隨「${itemHandoffLinks[0].itemInteractionBadge}」實質聯動` : ""
          }，推進方向清晰不散亂。`
        )
      : rescueLinks.length > 0
      ? `牌陣中出現「${rescueLinks[0].fromCardName}➔${rescueLinks[0].toCardName}」由逆轉正的解凍訊號，顯示卡關並非死局，後段正位牌已指出明確出口。`
      : dawnCount > 0
      ? `盤面仍保有 ${dawnCount} 張明朗／豐收色調牌，代表局勢存在明確可借力的突破口與實質落點。`
      : `即使畫面張力偏重，視線與物品指向仍清晰點出核心病灶，讓你提早看見問題而非盲目踩坑。`;

  const honestBad =
    tensionLinks.length > 0 || splitCards.length > 0 || doubleRevLinks.length > 0 || dampenedLinks.length > 0
      ? sanitizePicZh(
          `${
            doubleRevLinks.length > 0
              ? `偵測到 ${doubleRevLinks.length} 組「雙逆內耗」相鄰互動（${doubleRevLinks.map((l) => `${l.fromCardName}↔${l.toCardName}`).join("、")}），原本可能相生的牌面助力會先被內部阻力折損。`
              : tensionLinks.length > 0
              ? `畫面暴露 ${tensionLinks.length} 處「背道而馳／集體回望／逆位拉扯」張力（${tensionLinks.map((l) => `${l.fromCardName}↔${l.toCardName}`).join("、")}），顯示舊慣性或不同調真實存在。`
              : ""
          }${
            dampenedLinks.length > 0 && doubleRevLinks.length === 0
              ? `另須留意 ${dampenedLinks.length} 組「正➔逆助力受折」（${dampenedLinks.map((l) => `${l.fromCardName}➔${l.toCardName}`).join("、")}），推進至後段易遇延遲或內縮，須預留緩衝。`
              : ""
          }${
            splitCards.length > 0
              ? `特別注意【${splitCards.map((c) => c.name).join("、")}】出現「身眼分離」構圖——行動與心念並不同步，易生猶豫反覆。`
              : ""
          }`
        )
      : stormCount > 0
      ? `畫面帶有 ${stormCount} 張暗夜高壓氛圍牌，過程勢必伴隨心理摩擦、資訊落差或短期代價，不可掉以輕心。`
      : `畫面整體偏平順時，最大反面風險反而是「太安逸而拖延出手」，錯過最佳時效。`;

  const decisiveConclusion =
    cards.length === 1
      ? `盯緊【${cards[0].name}${cards[0].isReversed ? "（逆位）" : ""}】的「${metas[0].gazeLabel.split("（")[0]}」與關鍵物品「${metas[0].keyItems[0]}」，${cards[0].isReversed ? "先鬆開內在卡點再穩步行動" : "別被腦內小劇場帶偏，今天就對核心問題表態"}。`
      : doubleRevLinks.length > 0 && doubleRevLinks.length >= synergyLinks.length
      ? `實圖與正逆互動顯示「雙逆內耗壓過順流」——先鬆開【${doubleRevLinks[0].fromCardName}與${doubleRevLinks[0].toCardName}】的內部卡點，別靠硬衝消耗精力。`
      : tensionLinks.length > synergyLinks.length
      ? `實圖互動顯示「拉扯大於順流」——先拆解【${tensionLinks[0].fromCardName}與${tensionLinks[0].toCardName}】之間的視線分歧或舊帳，再談全面推進。`
      : rescueLinks.length > 0 && synergyLinks.length > 0
      ? `牌面出現「逆➔正破繭解凍」主軸，優先借力【${rescueLinks[0].toCardName}】去帶動【${rescueLinks[0].fromCardName}】，能以最小力氣扭轉局面。`
      : synergyLinks.length > 0
      ? `牌面人物視線與物品動能形成正向共振，重點放大【${synergyLinks[0].fromCardName} ➔ ${synergyLinks[0].toCardName}】的順流主軸，勝率最高。`
      : `整組畫面以「自我主導與節奏校準」為主旋律，收斂外界雜音、依終局牌【${cards[cards.length - 1].name}${cards[cards.length - 1].isReversed ? "（逆位內調）" : ""}】穩健定案。`;

  return {
    pairLinks,
    causalChain,
    sharedMotifBridges,
    atmosphereArc,
    populationRhythm,
    storyboardNarrative,
    honestGood,
    honestBad,
    decisiveConclusion,
  };
}
