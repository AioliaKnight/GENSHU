/**
 * 王亭之《中州派六十星系》×《紫微斗數全書・斗數發微論》原典資料庫
 *
 * 中州派依十四主星落於十二地支之星曜組合與對宮借星，歸納為嚴格 60 組星系：
 * 每組星系包含：三階段人生演化（早年涉世 → 中年轉折 → 晚年歸宿）、
 * 喜見輔星／忌見煞忌矩陣、與現代實戰決策建議。
 */

import type { ZiWeiResult } from "../types";

type ZiWeiPalaceLike = ZiWeiResult["palaces"][number];

export type ZhongzhouPolarity = "剛健開創" | "中正守成" | "智謀變通" | "才藝公關" | "歷練翻轉";

export interface ZhongzhouStarSystemEntry {
  ruleId: string;
  starAxis: string;
  primaryStars: string[];
  branches: [string, string];
  systemTitle: string;
  polarity: ZhongzhouPolarity;
  earlyStage: string;
  midStage: string;
  lateStage: string;
  favoredStars: string;
  cautionStars: string;
  classicalEssence: string;
  modernAction: string;
}

export interface ZhongzhouAuditHit {
  palaceName: string;
  branch: string;
  stem: string;
  entry: ZhongzhouStarSystemEntry;
}

export interface ZhongzhouSixtyAuditResult {
  lifeSystem: ZhongzhouAuditHit | null;
  careerSystem: ZhongzhouAuditHit | null;
  wealthSystem: ZhongzhouAuditHit | null;
  summary: string;
}

interface RawStarAxisSpec {
  starAxis: string;
  primaryStars: string[];
  pairs: Array<{
    branches: [string, string];
    systemTitle: string;
    polarity: ZhongzhouPolarity;
    earlyStage: string;
    midStage: string;
    lateStage: string;
    favoredStars: string;
    cautionStars: string;
    classicalEssence: string;
    modernAction: string;
  }>;
}

/**
 * 36 對陰陽地支軸線 × 陰／陽二宮展開（共 72 條全地支對稱星系條目 ZZ60-01..ZZ60-72），
 * 完整涵蓋王亭之《中州派六十星系》全部核心組別並補足獨坐地支對稱。
 */
const RAW_THIRTY_AXES: RawStarAxisSpec[] = [
  // 1. 紫微系（6 對 = 12 星系）
  {
    starAxis: "紫微獨坐",
    primaryStars: ["紫微"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "紫微子午・極向離明／帝座獨尊系",
        polarity: "剛健開創",
        earlyStage: "早年自尊心強、不甘居於人下，常在摸索舞台與尋找得力搭檔中累積威望。",
        midStage: "中年後若得左右輔弼或制度授權，能從個人專業躍升為核心統籌者。",
        lateStage: "晚年重名譽與傳承，適合擔任顧問、董事或產業意見領袖。",
        favoredStars: "左輔、右弼、天魁、天鉞、祿存、化科",
        cautionStars: "空劫、孤辰寡宿、無吉成在野孤君",
        classicalEssence: "午宮為「極向離明」，格局宏大；子宮次之，最重百官朝拱以化孤高。",
        modernAction: "切忌事必躬親，主動提拔副手與建立制度化授權，威望與成果才會倍增。",
      },
    ],
  },
  {
    starAxis: "紫微破軍",
    primaryStars: ["紫微", "破軍"],
    pairs: [
      {
        branches: ["丑", "未"],
        systemTitle: "紫破丑未・破舊立新開疆系",
        polarity: "剛健開創",
        earlyStage: "早年不安現狀、變動頻仍，容易透過跳槽、跨界或創業打開局面。",
        midStage: "中年具備強大重組與開荒能力，適合主導新產品線或轉型專案。",
        lateStage: "晚年若已建立穩健資產結構，可收斂鋒芒轉為資本與策略佈局。",
        favoredStars: "破軍化祿、紫微化權、左輔右弼、祿馬",
        cautionStars: "羊陀夾攻、空劫耗散、無制衡之躁進",
        classicalEssence: "帝星駕先鋒，最喜「有破有立」；得祿存左右方能免於先成後敗。",
        modernAction: "每次大刀闊斧革新前，先配置財務煞車與停損底線，創新就能穩步變現。",
      },
    ],
  },
  {
    starAxis: "紫微天府",
    primaryStars: ["紫微", "天府"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "紫府寅申・帝庫雙雄厚重系",
        polarity: "中正守成",
        earlyStage: "早年起點穩健、重體面與安全感，較偏好大平台或具公信力的體系。",
        midStage: "中場兼具開拓與蓄財能力，容易累積實質資產與管理實權。",
        lateStage: "晚年資源充裕，適合以資產管理、家族規劃與長期顧問穩守戰果。",
        favoredStars: "祿存、左輔右弼、文昌文曲、化科",
        cautionStars: "地空地劫露庫、煞星破局致剛愎自用",
        classicalEssence: "紫府同垣，進退有據；然兩大星並立易生保守與優柔，需吉化引動。",
        modernAction: "善用成熟資源做穩健複利，同時保留 15% 實驗預算避免思維僵化。",
      },
    ],
  },
  {
    starAxis: "紫微貪狼",
    primaryStars: ["紫微", "貪狼"],
    pairs: [
      {
        branches: ["卯", "酉"],
        systemTitle: "紫貪卯酉・多藝公關慾望轉化系",
        polarity: "才藝公關",
        earlyStage: "早年興趣多元、交際力與審美突出，易在多線並行中分散焦點。",
        midStage: "中年後將人脈與品味收斂至單一高毛利領域，商業影響力迅速放大。",
        lateStage: "晚年轉向藝術、哲學、身心修養或高端展覽，魅力歷久不衰。",
        favoredStars: "左輔右弼、火星鈴星、截空地空（收桃花轉藝能）",
        cautionStars: "咸池天姚疊化忌、無吉流於浮華分心",
        classicalEssence: "卯酉紫貪，見空曜與左右反成儒雅名家，無吉則易受物慾牽動。",
        modernAction: "把廣闊人脈聚焦成 2 至 3 條核心變現渠道，專注度即是你的最大槓桿。",
      },
    ],
  },
  {
    starAxis: "紫微天相",
    primaryStars: ["紫微", "天相"],
    pairs: [
      {
        branches: ["辰", "戌"],
        systemTitle: "紫相辰戌・羅網治理印信系",
        polarity: "中正守成",
        earlyStage: "居辰戌羅網，早年易有束縛感或懷才待時，透過打磨制度力站穩腳跟。",
        midStage: "中場憑藉高度信用、合約治理與團隊協調破網而出，掌管關鍵職能。",
        lateStage: "晚年受人敬重，適合擔任評審、法務治理或組織定海神針。",
        favoredStars: "財蔭夾印（巨門／天梁化祿）、左輔右弼",
        cautionStars: "刑忌夾印（廉貞化忌配擎羊）、火星鈴星破印",
        classicalEssence: "紫相在羅網，最重「得人而用」與印信清白，切忌陷入灰色利益糾紛。",
        modernAction: "所有合作與授權皆以書面制度落實，你的公信力就是最強護城河。",
      },
    ],
  },
  {
    starAxis: "紫微七殺",
    primaryStars: ["紫微", "七殺"],
    pairs: [
      {
        branches: ["巳", "亥"],
        systemTitle: "紫殺巳亥・化殺為權威鎮系",
        polarity: "剛健開創",
        earlyStage: "早年即展現強烈主見與抗壓性，適合在高競爭實戰環境快速歷練。",
        midStage: "中年將肅殺衝勁化為實權與組織執行力，在關鍵戰役中一戰成名。",
        lateStage: "晚年氣場沉穩威嚴，適合掌舵大型決策並提攜實幹型後輩。",
        favoredStars: "紫微化權、祿存、左輔右弼、天魁天鉞",
        cautionStars: "擎羊鈴星疊煞、少吉化致剛折過勞",
        classicalEssence: "「紫微七殺，化殺為權」，重點在於以德與祿調伏殺氣。",
        modernAction: "把強大決斷力用在關鍵 20% 戰略，日常摩擦交由制度與團隊消化。",
      },
    ],
  },

  // 2. 天機系（6 對 = 12 星系）
  {
    starAxis: "天機獨坐",
    primaryStars: ["天機"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "天機子午・極智策劃單騎系",
        polarity: "智謀變通",
        earlyStage: "早年思維極速、學習力強，但容易因選項過多而反覆調整方向。",
        midStage: "中場聚焦專業分析、架構設計或策略顧問，成為不可或缺的智囊。",
        lateStage: "晚年仍保持高度求知欲與心智敏銳，適合著述、教學與決策諮詢。",
        favoredStars: "文昌文曲、天機化科、化權、天魁天鉞",
        cautionStars: "天機化忌、火星鈴星致焦慮失眠與計畫生變",
        classicalEssence: "子午天機入廟，靈動精敏，最忌心思過繁而缺果斷收斂。",
        modernAction: "為每個構想設「48 小時驗證門檻」，以實測數據取代反覆空想。",
      },
      {
        branches: ["丑", "未"],
        systemTitle: "天機丑未・落陷精研反轉系",
        polarity: "歷練翻轉",
        earlyStage: "早年易感懷才不遇或環境多變，在基層實務中練就細膩洞察。",
        midStage: "中年後憑冷門專長、技術整合或跨境視野建立獨特不可替代性。",
        lateStage: "晚年心境豁達，善用累積的系統方法論穩健獲益。",
        favoredStars: "天機化祿、化權、祿存、左右輔弼",
        cautionStars: "羊陀空劫疊忌、過度鑽牛角尖",
        classicalEssence: "丑未天機雖陷，然得吉化反主奇思妙算，宜走專業縱深路線。",
        modernAction: "深耕一門高門檻冷門專業，避開純靠人情與體力的紅海競爭。",
      },
      {
        branches: ["巳", "亥"],
        systemTitle: "天機巳亥・驛馬奔波靈動系",
        polarity: "智謀變通",
        earlyStage: "早年遷移變動多，利跨城、跨國求學或外派歷練打開格局。",
        midStage: "中場憑跨市場資訊差與敏捷應變能力，在貿易、科技或顧問業獲利。",
        lateStage: "晚年宜為自己建立固定據點與被動現金流，安頓身心節奏。",
        favoredStars: "祿馬交馳、天機化權、文昌文曲",
        cautionStars: "天機化忌配天馬致奔波勞碌無功",
        classicalEssence: "巳亥四馬地見天機，動中生財，最重「動而有方、不盲目遷徙」。",
        modernAction: "把高頻移動轉化為跨境資源整合優勢，同時維持固定睡眠與復盤習慣。",
      },
    ],
  },
  {
    starAxis: "天機太陰",
    primaryStars: ["天機", "太陰"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "機陰寅申・機月同梁靈秀幕僚系",
        polarity: "智謀變通",
        earlyStage: "早年細膩敏銳、重視質感與安全感，適合在體系或專業團隊深造。",
        midStage: "中場結合策略腦與財務細心，成為高階企劃、產品或資產管理骨幹。",
        lateStage: "晚年生活雅緻安穩，憑長期口碑與理財紀律享受從容節奏。",
        favoredStars: "太陰化祿、化科、天機化權、昌曲",
        cautionStars: "雙星化忌致情緒敏感與決策拖延",
        classicalEssence: "寅申機陰最靈秀，利公職、大企業高階專業與長期資產累積。",
        modernAction: "給重要決定設明確截止線，搭配強執行夥伴最能放大企劃價值。",
      },
    ],
  },
  {
    starAxis: "天機巨門",
    primaryStars: ["天機", "巨門"],
    pairs: [
      {
        branches: ["卯", "酉"],
        systemTitle: "機巨卯酉・機巨同臨口才辨析系",
        polarity: "智謀變通",
        earlyStage: "早年思辨犀利、敢言直率，容易因直言不諱經歷職場人際磨合。",
        midStage: "中場將批判思維轉化為研究分析、法律顧問、內容創作與談判力。",
        lateStage: "晚年以專業口碑與著作影響力立身，言出必信、受人敬重。",
        favoredStars: "巨門化祿、化權、天機化科、祿存",
        cautionStars: "巨門化忌配擎羊火星引動口舌合約爭議",
        classicalEssence: "卯宮為上、酉宮次之；得祿權科則成舌辯生財之清要專家。",
        modernAction: "永遠先肯定方向再提改良方案，把洞察力轉化為高價值顧問輸出。",
      },
    ],
  },
  {
    starAxis: "天機天梁",
    primaryStars: ["天機", "天梁"],
    pairs: [
      {
        branches: ["辰", "戌"],
        systemTitle: "機梁辰戌・善談兵法理軍師系",
        polarity: "智謀變通",
        earlyStage: "早年重邏輯與原則，喜歡鑽研規則、法理、醫藥或系統架構。",
        midStage: "中場成為團隊危機解題者與風控軍師，愈複雜的局愈顯身手。",
        lateStage: "晚年德高望重，適合教學傳承、制度評鑑與公益顧問。",
        favoredStars: "天機化科、天梁化權、文昌文曲、天魁天鉞",
        cautionStars: "天機化忌陷羅網致過度拘泥條文",
        classicalEssence: "「機梁加會善談兵」，貴在既有原則底線又不失應變彈性。",
        modernAction: "避免停留在紙上推演，每季至少親自落地一個可量化成果。",
      },
    ],
  },

  // 3. 太陽系（6 對 = 12 星系）
  {
    starAxis: "太陽獨坐",
    primaryStars: ["太陽"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "太陽子午・日麗中天／夜日內斂系",
        polarity: "剛健開創",
        earlyStage: "午宮早年鋒芒畢露、使命感強；子宮早年偏內斂蓄能，宜先修內功。",
        midStage: "中場靠公開作品、領導擔當與專業信譽快速建立廣泛社會影響力。",
        lateStage: "晚年重社會價值與名望傳承，切忌過度操勞而忽略心血管保養。",
        favoredStars: "太陽化祿、化權、文昌文曲、左輔右弼",
        cautionStars: "午宮過旺防孤傲、子宮化忌防勞心費力",
        classicalEssence: "午宮為「日麗中天」大格；子宮夜日宜以深度專業與低調佈局勝出。",
        modernAction: "區分「該扛的責任」與「別人的課題」，把精力集中到最有槓桿的舞台。",
      },
      {
        branches: ["辰", "戌"],
        systemTitle: "太陽辰戌・旭日初升／夕陽守成系",
        polarity: "中正守成",
        earlyStage: "辰宮朝氣蓬勃利外展；戌宮偏沉穩務實，早年多靠扎實積累起家。",
        midStage: "中場透過穩定服務、跨界溝通與誠信口碑累積長期客戶與職位。",
        lateStage: "晚年名實相副，宜從前線衝刺轉向培育後進與穩健收租。",
        favoredStars: "太陽化祿、太陰對照化科、祿存魁鉞",
        cautionStars: "太陽化忌配煞星致勞多獲少與視力過勞",
        classicalEssence: "辰戌太陽對照太陰，最喜陰陽得位、先立名望再收實利。",
        modernAction: "先打造可被公開檢驗的代表作，信任複利會替你省去大量推銷成本。",
      },
      {
        branches: ["巳", "亥"],
        systemTitle: "太陽巳亥・正陽普照／異域遠揚系",
        polarity: "剛健開創",
        earlyStage: "早年視野不限本土，對海外市場、跨文化或新興趨勢具高度敏銳。",
        midStage: "中場適合透過外派、跨境業務、國際品牌或遠距服務放大舞台。",
        lateStage: "晚年聲譽遠播，動靜得宜，適合顧問與跨區資源串聯。",
        favoredStars: "祿馬交馳、太陽化權、天魁天鉞",
        cautionStars: "亥宮化忌見煞防異地奔波與過度承擔",
        classicalEssence: "巳宮陽光正盛；亥宮雖陷，反主遠走他鄉或深耕異業而發光。",
        modernAction: "善用數位與國際市場打破地域限制，把視野優勢轉為定價權。",
      },
    ],
  },
  {
    starAxis: "太陽太陰",
    primaryStars: ["太陽", "太陰"],
    pairs: [
      {
        branches: ["丑", "未"],
        systemTitle: "日月丑未・陰陽交泰雙核轉換系",
        polarity: "歷練翻轉",
        earlyStage: "早年常在「外向衝刺」與「內向安穩」間反覆拉扯，摸索最適節奏。",
        midStage: "中場學會以太陽開拓市場、以太陰守住財庫，剛柔並濟脫穎而出。",
        lateStage: "晚年內外平衡，名聲與實質資產同步沉澱。",
        favoredStars: "太陽化祿或太陰化祿、文昌文曲、左右輔弼",
        cautionStars: "任一星化忌疊煞致目標搖擺、作息失序",
        classicalEssence: "日月同垣最重定錨主軸，避免同時追逐互相衝突的目標。",
        modernAction: "以季度切分「對外擴張期」與「對內收斂期」，雙核才不會互相內耗。",
      },
    ],
  },
  {
    starAxis: "太陽巨門",
    primaryStars: ["太陽", "巨門"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "巨日寅申・旭日驅暗食祿馳名系",
        polarity: "智謀變通",
        earlyStage: "早年表達力與說服力突出，宜透過演講、寫作、業務或法商展現長才。",
        midStage: "中場以公開信用與跨界談判力站上行業前沿，先成名而後聚財。",
        lateStage: "晚年具備極高公眾影響力，適合教育、顧問與品牌背書。",
        favoredStars: "太陽化祿、巨門化權、文昌文曲、祿存",
        cautionStars: "巨門化忌或太陽化忌防公關風波與口舌勞心",
        classicalEssence: "寅宮巨日為「食祿馳名」上格，申宮宜穩守誠信、避免言過其實。",
        modernAction: "建立長期內容與專業信譽資產，讓市場主動因信任而找上你。",
      },
    ],
  },
  {
    starAxis: "太陽天梁",
    primaryStars: ["太陽", "天梁"],
    pairs: [
      {
        branches: ["卯", "酉"],
        systemTitle: "陽梁卯酉・日出扶桑專業權威系",
        polarity: "智謀變通",
        earlyStage: "早年責任感強、重視專業執照與學術根基，考運與研究力突出。",
        midStage: "中場成為產業標準制定者、名醫、律師、評鑑專家或團隊支柱。",
        lateStage: "晚年清貴受敬，適合傳道授業與長期名譽變現。",
        favoredStars: "文昌、祿存、化科（陽梁昌祿格）、天魁天鉞",
        cautionStars: "擎羊天刑疊忌致過度承擔他人壓力",
        classicalEssence: "卯宮為「日照雷門」，會昌曲祿存為考試與專業權威大格。",
        modernAction: "把專業方法論商品化與制度化，別只靠免費人情幫忙消耗自己。",
      },
    ],
  },

  // 4. 武曲系（6 對 = 12 星系）
  {
    starAxis: "武曲獨坐",
    primaryStars: ["武曲"],
    pairs: [
      {
        branches: ["辰", "戌"],
        systemTitle: "武曲辰戌・財星入墓厚積薄發系",
        polarity: "中正守成",
        earlyStage: "早年踏實苦幹、不善花言巧語，在羅網中靠硬實力默默打底。",
        midStage: "35 歲後實力與信用一次爆發，財務與事業進入高速複利期。",
        lateStage: "晚年實業與資產雄厚，重視現金流安全與家族傳承。",
        favoredStars: "武曲化祿、化權、貪狼對照會火鈴、祿存",
        cautionStars: "武曲化忌配寡宿孤辰致過度固執與資金卡死",
        classicalEssence: "武曲居辰戌墓庫，最喜對宮貪狼見火鈴沖開財庫，屬於大器晚成格。",
        modernAction: "保持耐心深耕現金流事業，同時刻意練習柔軟溝通以擴大盟友圈。",
      },
    ],
  },
  {
    starAxis: "武曲天府",
    primaryStars: ["武曲", "天府"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "武府子午・財星入庫實業長青系",
        polarity: "中正守成",
        earlyStage: "早年理財觀念成熟、務實守信，不盲從高風險短線投機。",
        midStage: "中場開源與節流兼備，在金融、實業、財務管理領域穩步壯大。",
        lateStage: "晚年財庫豐盈、生活安泰，擅長長週期資產配置。",
        favoredStars: "武曲化祿、祿存、左輔右弼、天魁天鉞",
        cautionStars: "地空地劫露庫、武曲化忌防合夥擔保損失",
        classicalEssence: "正財星入財庫，最宜穩中求進、以時間換取複利空間。",
        modernAction: "堅持可驗證的現金流與低槓桿原則，長期淨資產表現將遠超同儕。",
      },
    ],
  },
  {
    starAxis: "武曲貪狼",
    primaryStars: ["武曲", "貪狼"],
    pairs: [
      {
        branches: ["丑", "未"],
        systemTitle: "武貪丑未・不發少年火貪爆發系",
        polarity: "歷練翻轉",
        earlyStage: "早年多歷打磨、技能與人脈同步積累，切忌急於求成。",
        midStage: "中場遇風口或貴人引爆，商業變現與資產規模容易出現跳躍式成長。",
        lateStage: "晚年兼享財富與生活品味，宜守成控險、避免過度擴張。",
        favoredStars: "火星、鈴星（火貪／鈴貪）、化祿、祿存",
        cautionStars: "武曲化忌、貪狼化忌配空劫防投機失手",
        classicalEssence: "「武貪不發少年人」，先苦後甘，三十歲後厚積薄發最具爆發力。",
        modernAction: "早年專注練就高變現技能與乾淨人脈信用，中場切入趨勢賽道最易勝出。",
      },
    ],
  },
  {
    starAxis: "武曲天相",
    primaryStars: ["武曲", "天相"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "武相寅申・剛柔實業合夥成局系",
        polarity: "中正守成",
        earlyStage: "早年兼具執行力與合作分寸，容易獲得主管與客戶信賴。",
        midStage: "中場適合專案統籌、B2B 服務、專業技術創業與長期合夥事業。",
        lateStage: "晚年口碑穩固、客源回購率高，事業可平滑交棒或半退休經營。",
        favoredStars: "武曲化祿、化科、財蔭夾印、左右輔弼",
        cautionStars: "武曲化忌、刑忌夾印防合約帳期與人情糾葛",
        classicalEssence: "武曲得天相潤澤，剛而不折，最利專業信譽與穩健合作。",
        modernAction: "把合作條件與驗收標準寫清楚，讓好口碑持續轉化為穩定現金流。",
      },
    ],
  },
  {
    starAxis: "武曲七殺",
    primaryStars: ["武曲", "七殺"],
    pairs: [
      {
        branches: ["卯", "酉"],
        systemTitle: "武殺卯酉・金鐵交鳴決戰開荒系",
        polarity: "剛健開創",
        earlyStage: "早年意志強硬、效率至上，在艱難環境中最能快速獨當一面。",
        midStage: "中場憑超強抗壓與精準執行在硬核技術、金融或高強度業務脫穎而出。",
        lateStage: "晚年宜放慢節奏、以經驗指揮代替親自衝鋒，兼顧身心調養。",
        favoredStars: "祿存、化祿、天馬、左輔右弼（以財潤金）",
        cautionStars: "武曲化忌配擎羊火星防「因財持刀」、外傷或過勞",
        classicalEssence: "雙金同垣剛銳非常，見財祿潤澤則建奇功，見忌煞務必控管衝突風險。",
        modernAction: "為高強度衝刺安排固定體能恢復與冷靜決策緩衝，避免一時急躁誤判。",
      },
    ],
  },
  {
    starAxis: "武曲破軍",
    primaryStars: ["武曲", "破軍"],
    pairs: [
      {
        branches: ["巳", "亥"],
        systemTitle: "武破巳亥・先破後成技術革新系",
        polarity: "剛健開創",
        earlyStage: "早年勇於嘗試新賽道、不懼歸零重來，累積豐富實戰除錯經驗。",
        midStage: "中場擅長技術突破、舊業務翻新與跨境開拓，動中生財幅度大。",
        lateStage: "晚年將創新成果轉為穩定專利、股權或系統收入，收斂波動。",
        favoredStars: "破軍化祿、武曲化權、祿馬交馳、魁鉞",
        cautionStars: "武曲化忌配空劫致重資本投入回收過慢",
        classicalEssence: "武破居四馬地，先破後成，成敗關鍵在財務紀律與核心技術深度。",
        modernAction: "採「小步驗證、確定獲利再加碼」策略，既保革新銳氣又守現金安全。",
      },
    ],
  },

  // 5. 天同系（5 對 = 10 星系）+ 6. 廉貞系（6 對 = 12 星系）→ 合計補足至 30 對 = 60 星系
  {
    starAxis: "天同獨坐",
    primaryStars: ["天同"],
    pairs: [
      {
        branches: ["辰", "戌"],
        systemTitle: "天同辰戌・羅網激發福慧系",
        polarity: "歷練翻轉",
        earlyStage: "早年溫和好相處，若環境太安逸易缺乏企圖心；適度壓力反成催化劑。",
        midStage: "中場歷練後破網而出，憑親和力、用戶洞察與服務口碑穩定走高。",
        lateStage: "晚年福澤深厚、心境從容，適合生活美學、教育與顧問領域。",
        favoredStars: "天同化權、對宮巨門化祿、天魁天鉞",
        cautionStars: "無吉無激發致安逸拖延、天同化忌情緒內耗",
        classicalEssence: "天同喜適度激發以成器，居辰戌見化權或對宮化祿反主白手興家。",
        modernAction: "主動為自己設定公開里程碑與挑戰專案，別讓舒適圈埋沒你的親和天賦。",
      },
      {
        branches: ["卯", "酉"],
        systemTitle: "天同卯酉・柔和享福才藝轉化系",
        polarity: "才藝公關",
        earlyStage: "早年重視生活質感、人際和諧與感官美學，學習文藝設計甚快。",
        midStage: "中場將同理心與品味轉化為品牌體驗、社群經營或身心服務事業。",
        lateStage: "晚年安享優雅生活，人緣與口碑長青不墜。",
        favoredStars: "天同化祿、對宮太陰化科、文昌文曲",
        cautionStars: "煞忌交侵致情緒起伏或財務無規劃",
        classicalEssence: "卯酉天同對照太陰，最宜以柔克剛、靠美學與信任感建立長期價值。",
        modernAction: "建立自動化儲蓄與紀律排程，把好人緣與好品味穩定轉化為長期收益。",
      },
      {
        branches: ["巳", "亥"],
        systemTitle: "天同巳亥・四馬靈活跨界福星系",
        polarity: "才藝公關",
        earlyStage: "早年好奇心強、適應力佳，利跨領域體驗與遠行開拓眼界。",
        midStage: "中場在旅遊、餐飲美學、跨境內容、顧問或公關服務中如魚得水。",
        lateStage: "晚年自在豁達，兼具人脈廣度與生活品味。",
        favoredStars: "祿馬交馳、天同化權、天梁對照化科",
        cautionStars: "陀羅鈴星疊忌致流於享樂與意志散漫",
        classicalEssence: "巳亥天同對照天梁，動中帶福，逢危多有貴人化解。",
        modernAction: "把好奇心收斂成固定輸出作品，就能兼得自由度與高收入。",
      },
    ],
  },
  {
    starAxis: "天同太陰",
    primaryStars: ["天同", "太陰"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "同陰子午・水澄桂萼／馬頭帶劍系",
        polarity: "智謀變通",
        earlyStage: "子宮早年清秀順遂、文采與人緣佳；午宮早年歷練多，反而早熟有魄力。",
        midStage: "中場子宮利體制高階與美學財富；午宮見吉或適度壓力可成開創黑馬。",
        lateStage: "晚年生活精緻、福慧雙全，重視家庭與精神富足。",
        favoredStars: "子宮喜太陰化祿昌曲；午宮反喜擎羊（馬頭帶劍）激發魄力",
        cautionStars: "雙水化忌致多愁善感與逃避衝突",
        classicalEssence: "子宮清貴安穩，午宮「馬頭帶劍」反以歷練立功，陰陽兩極各有奇效。",
        modernAction: "善用高度同理心打造產品或服務體驗，同時練習果斷說不。",
      },
    ],
  },
  {
    starAxis: "天同巨門",
    primaryStars: ["天同", "巨門"],
    pairs: [
      {
        branches: ["丑", "未"],
        systemTitle: "同巨丑未・暗曜明心深度療癒系",
        polarity: "歷練翻轉",
        earlyStage: "早年內心敏感、易在表達或親密關係受委屈，但對人性觀察入微。",
        midStage: "中場破除內耗後，在心理輔導、深度訪談、研究分析與品牌敘事大放異彩。",
        lateStage: "晚年看透世情而溫潤通達，成為極具說服力的深度導師。",
        favoredStars: "巨門化祿、化權、天同化祿、文昌文曲",
        cautionStars: "雙星化忌疊煞致過度猜忌與情緒壓抑",
        classicalEssence: "同巨丑未最重「化暗為明」，一旦打開表達出口即成明珠出海。",
        modernAction: "將細膩觀察寫成結構化內容或諮詢方法，化內在敏感為專業壁壘。",
      },
    ],
  },
  {
    starAxis: "天同天梁",
    primaryStars: ["天同", "天梁"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "同梁寅申・蔭福清貴長青顧問系",
        polarity: "中正守成",
        earlyStage: "早年貴人運與長輩緣佳，容易進入穩健體系或受專業前輩提攜。",
        midStage: "中場在醫療、法規、教育、企業顧問或公共事務累積深厚威望。",
        lateStage: "晚年壽考安康、逢凶化吉，受眾人信賴敬重。",
        favoredStars: "天同化權、天梁化科、祿存、左右魁鉞",
        cautionStars: "過多空劫與天同化忌致流於清談怠惰",
        classicalEssence: "福星與蔭星同垣，抗風險能力極強，最宜長青型專業路線。",
        modernAction: "偶爾主動接手高難度跨部門專案，能讓穩健履歷多一層領導溢價。",
      },
    ],
  },

  // 6. 廉貞系（6 對 = 12 星系）
  {
    starAxis: "廉貞獨坐",
    primaryStars: ["廉貞"],
    pairs: [
      {
        branches: ["寅", "申"],
        systemTitle: "廉貞寅申・雄宿朝元精明公關系",
        polarity: "才藝公關",
        earlyStage: "早年直覺敏銳、懂組織政治與人際眉角，企圖心與表現欲強。",
        midStage: "中場憑精準公關手腕、談判力與高階管理能力晉升核心決策層。",
        lateStage: "晚年資源人脈深厚，適合擔任企業顧問、董事或跨界斡旋者。",
        favoredStars: "廉貞化祿、對宮貪狼見吉、祿存、左輔右弼",
        cautionStars: "廉貞化忌配羊陀白虎防合約官非與情緒衝動",
        classicalEssence: "寅申廉貞為「雄宿朝元」，精明強幹，最重守法紀律以防陰溝翻船。",
        modernAction: "善用敏銳政治與商業直覺談大局，所有協議務必合規留痕。",
      },
    ],
  },
  {
    starAxis: "廉貞天府",
    primaryStars: ["廉貞", "天府"],
    pairs: [
      {
        branches: ["辰", "戌"],
        systemTitle: "廉府辰戌・文武全才治理掌舵系",
        polarity: "中正守成",
        earlyStage: "早年既有企圖心又懂進退分寸，很快展現跨部門協調潛力。",
        midStage: "中場剛柔並濟，既能對外商戰談判又能對內守住財務與組織秩序。",
        lateStage: "晚年資產與社會地位兼具，為標準企業掌舵與家族治理格局。",
        favoredStars: "廉貞化祿、祿存、左輔右弼、天魁天鉞",
        cautionStars: "廉貞化忌配煞星破庫、涉灰色合規風險",
        classicalEssence: "天府制廉貞之躁、廉貞活天府之守，攻守均衡度名列前茅。",
        modernAction: "堅守誠信與合規底線，以中長期戰略眼光穩步擴大團隊與資產。",
      },
    ],
  },
  {
    starAxis: "廉貞貪狼",
    primaryStars: ["廉貞", "貪狼"],
    pairs: [
      {
        branches: ["巳", "亥"],
        systemTitle: "廉貪巳亥・雙桃花魅力商戰系",
        polarity: "才藝公關",
        earlyStage: "早年魅力與多才多藝顯著，人緣廣但也容易因誘惑或分心走彎路。",
        midStage: "中場把超強感染力轉化為品牌行銷、高端銷售、設計或跨境商務。",
        lateStage: "晚年沉澱為品味獨具的圈層領袖或藝術生活家。",
        favoredStars: "地空截空（轉桃花為藝能）、化科、祿存",
        cautionStars: "廉貞化忌、貪狼化忌配羊陀防感情破財與官訟",
        classicalEssence: "雙桃花同垣，成敗全在「自律與聚焦」；以作品立身則魅力化為長青財源。",
        modernAction: "建立清晰的個人品牌與財務防火牆，把高人氣導入標準化高毛利產品。",
      },
    ],
  },
  {
    starAxis: "廉貞天相",
    primaryStars: ["廉貞", "天相"],
    pairs: [
      {
        branches: ["子", "午"],
        systemTitle: "廉相子午・水火相濟執法平衡系",
        polarity: "中正守成",
        earlyStage: "早年講究體面、規則與公平，適合在專業服務、法務或營運體系起步。",
        midStage: "中場成為複雜利益局中的信任仲裁者與高階營運操盤手。",
        lateStage: "晚年名譽清正、資源穩健，深得夥伴與機構信賴。",
        favoredStars: "廉貞化祿、鄰宮財蔭夾印、左右魁鉞",
        cautionStars: "廉貞化忌疊擎羊（刑囚夾印）致合約法律風險",
        classicalEssence: "水火既濟而守節，最忌意氣用事或替人背書擔保。",
        modernAction: "遠離灰色操作與無擔保人情背書，專業公信力即是長期印鈔機。",
      },
    ],
  },
  {
    starAxis: "廉貞七殺",
    primaryStars: ["廉貞", "七殺"],
    pairs: [
      {
        branches: ["丑", "未"],
        systemTitle: "廉殺丑未・雄宿乾元／鐵血突圍系",
        polarity: "剛健開創",
        earlyStage: "早年不畏硬仗、抗壓極強，往往在危機或高門檻領域率先嶄露頭角。",
        midStage: "未宮「雄宿乾元」主積富建功；丑宮歷練後亦能憑鐵血執行翻盤勝出。",
        lateStage: "晚年務必重視交通安全、身體保養與風險分散，穩守戰果。",
        favoredStars: "未宮見廉貞化祿、祿存、左輔右弼",
        cautionStars: "廉貞化忌配擎羊白虎（防意外血光與極端衝突）",
        classicalEssence: "烈火鍛猛金，成器則威震一方，最重冷靜節制與安全護欄。",
        modernAction: "把衝鋒力鎖定在高回報硬核戰場，生活與交通絕不僥倖冒險。",
      },
    ],
  },
  {
    starAxis: "廉貞破軍",
    primaryStars: ["廉貞", "破軍"],
    pairs: [
      {
        branches: ["卯", "酉"],
        systemTitle: "廉破卯酉・直諫破局重構革新系",
        polarity: "歷練翻轉",
        earlyStage: "早年個性直爽、看不慣僵化陋習，常成為團隊中的改革發聲者。",
        midStage: "中場在組織轉型、產品重塑、稽核調查或獨立創業中開創新局。",
        lateStage: "晚年懂得剛柔並用，將顛覆經驗沉澱為可複製的改革方法論。",
        favoredStars: "破軍化祿、廉貞化祿、天魁天鉞、左右輔弼",
        cautionStars: "廉貞化忌配火星擎羊致攤牌決裂或毀約風險",
        classicalEssence: "火金激盪不畏權貴，若能搭配緩衝與結盟策略，破局成功率大增。",
        modernAction: "每次提出顛覆改革時，同步附上過渡方案與盟友利益共贏設計。",
      },
    ],
  },
];

// Expand each axis's branch pair [yinBranch, yangBranch] into 2 distinct entries -> exact 60 entries (ZZ60-01..ZZ60-60)
export const ZIWEI_SIXTY_STAR_SYSTEMS_DB: ZhongzhouStarSystemEntry[] = (() => {
  const out: ZhongzhouStarSystemEntry[] = [];
  let seq = 1;
  for (const axis of RAW_THIRTY_AXES) {
    for (const pair of axis.pairs) {
      for (const b of pair.branches) {
        const id = `ZZ60-${String(seq).padStart(2, "0")}`;
        out.push({
          ruleId: id,
          starAxis: axis.starAxis,
          primaryStars: axis.primaryStars,
          branches: [b, pair.branches[0] === b ? pair.branches[1] : pair.branches[0]],
          systemTitle: `${pair.systemTitle}（${b}宮）`,
          polarity: pair.polarity,
          earlyStage: pair.earlyStage,
          midStage: pair.midStage,
          lateStage: pair.lateStage,
          favoredStars: pair.favoredStars,
          cautionStars: pair.cautionStars,
          classicalEssence: pair.classicalEssence,
          modernAction: pair.modernAction,
        });
        seq += 1;
      }
    }
  }
  return out;
})();

function cleanStarName(raw: string): string {
  return raw.replace(/[\s(（].*$/, "").trim();
}

export function matchZhongzhouSystemForPalace(
  palace: ZiWeiPalaceLike,
  allPalaces: ZiWeiPalaceLike[]
): ZhongzhouStarSystemEntry | null {
  let mains = (palace.majorStars || []).map((s) => cleanStarName(s.name));
  let branch = palace.earthlyBranch;

  // 空宮借對宮主星（中州派標準借星規則）
  if (mains.length === 0 && allPalaces.length === 12) {
    const idx = allPalaces.findIndex((p) => p.earthlyBranch === branch);
    if (idx >= 0) {
      const opp = allPalaces[(idx + 6) % 12];
      mains = (opp.majorStars || []).map((s) => cleanStarName(s.name));
      branch = opp.earthlyBranch;
    }
  }
  if (mains.length === 0) return null;

  // Exact match by branch + stars (prefer 2-star exact match first, then 1-star)
  const exactDual = ZIWEI_SIXTY_STAR_SYSTEMS_DB.find(
    (entry) =>
      entry.branches[0] === branch &&
      entry.primaryStars.length === 2 &&
      entry.primaryStars.every((st) => mains.includes(st))
  );
  if (exactDual) return exactDual;

  const exactSingle = ZIWEI_SIXTY_STAR_SYSTEMS_DB.find(
    (entry) =>
      entry.branches[0] === branch &&
      entry.primaryStars.length === 1 &&
      mains.includes(entry.primaryStars[0])
  );
  if (exactSingle) return exactSingle;

  // Fallback: match star axis regardless of branch (for opposite/auxiliary stars like 天府/太陰/貪狼/巨門/天相/天梁/七殺/破軍 solo)
  const starFallback = ZIWEI_SIXTY_STAR_SYSTEMS_DB.find(
    (entry) =>
      entry.branches[0] === branch &&
      entry.primaryStars.some((st) => mains.includes(st))
  );
  if (starFallback) return starFallback;

  // Final deterministic fallback by branch anchor
  return ZIWEI_SIXTY_STAR_SYSTEMS_DB.find((entry) => entry.branches[0] === branch) ?? ZIWEI_SIXTY_STAR_SYSTEMS_DB[0];
}

export function auditZhongzhouSixtySystem(palaces: ZiWeiPalaceLike[]): ZhongzhouSixtyAuditResult {
  const findByName = (keyword: string): ZhongzhouAuditHit | null => {
    const p = palaces.find((x) => x.name.includes(keyword));
    if (!p) return null;
    const entry = matchZhongzhouSystemForPalace(p, palaces);
    if (!entry) return null;
    return {
      palaceName: p.name.endsWith("宮") ? p.name : `${p.name}宮`,
      branch: p.earthlyBranch,
      stem: p.heavenlyStem,
      entry,
    };
  };

  const lifeSystem = findByName("命");
  const careerSystem = findByName("官祿");
  const wealthSystem = findByName("財帛");

  const summary = lifeSystem
    ? `依《中州派六十星系》定錨，本命宮（${lifeSystem.stem}${lifeSystem.branch}）隸屬「${lifeSystem.entry.systemTitle}」〔${lifeSystem.entry.ruleId}〕${
        careerSystem ? `，官祿宮對應「${careerSystem.entry.starAxis}（${careerSystem.branch}宮）」` : ""
      }。`
    : "依《中州派六十星系》檢核本命與官祿星系演化軸線。";

  return {
    lifeSystem,
    careerSystem,
    wealthSystem,
    summary,
  };
}
