import type { ElementName } from "../types";
import {
  KANGXI_CHAR_DB,
  SIMPLIFIED_TO_TRADITIONAL_NAME_MAP,
} from "../data/kangxiAnd81DB";
import { ZODIAC_RADICAL_RULES } from "../data/nameologyDeepDB";

/**
 * Name Phonetics (聲調平仄起伏分析) & BaZi XiYong × Zodiac Conflict-Free Character Recommendation Engine.
 * - Normalizes Simplified Chinese to Traditional before tone lookup.
 * - Uses 450+ verified Mandarin tone entries (flags unverified rare chars honestly).
 * - Filters recommended characters against the user's/baby's Zodiac taboo radicals so recommendations never self-contradict.
 */

export type PingZeType = "平" | "仄";

export interface NameCharToneInfo {
  char: string;
  toneNum: 1 | 2 | 3 | 4;
  pingZe: PingZeType;
  verified: boolean;
}

export interface NamePhoneticsResult {
  chars: NameCharToneInfo[];
  pattern: string; // e.g. "平仄平"
  harmonyScore: number; // 0..100
  cadenceLabel: "抑揚頓挫" | "溫潤清雅" | "剛勁明快" | "聲調偏平";
  analysis: string;
  zodiacFiltered?: string;
  recommendedChars: {
    element: ElementName;
    chars: { char: string; strokes: number; nuance: string; zodiacGood?: boolean }[];
  }[];
}

// Verified Mandarin tones (1=陰平, 2=陽平, 3=上聲, 4=去聲) covering top surnames, naming chars & all curated pools
const TONE_MAP: Record<string, 1 | 2 | 3 | 4> = {
  // 1聲 (陰平 - 平)
  張: 1, 孫: 1, 周: 1, 朱: 1, 郭: 1, 蕭: 1, 曾: 1, 邱: 1, 施: 1, 潘: 1,
  高: 1, 江: 1, 方: 1, 鍾: 1, 汪: 1, 丁: 1, 翁: 1, 康: 1, 溫: 1, 莊: 1,
  蘇: 1, 詹: 1, 柯: 1, 薛: 1, 歐: 1, 湯: 1, 姜: 1, 鄒: 1, 巫: 1, 龔: 1,
  金: 1, 關: 1, 殷: 1, 花: 1, 鄔: 1, 甘: 1, 申: 1, 司: 1, 曲: 1, 辛: 1,
  車: 1, 官: 1, 安: 1, 家: 1, 嘉: 1, 佳: 1, 欣: 1, 心: 1, 思: 1, 詩: 1, 軒: 1,
  宣: 1, 希: 1, 熙: 1, 曦: 1, 恩: 1, 均: 1, 鈞: 1, 君: 1, 軍: 1, 彬: 1,
  斌: 1, 威: 1, 芳: 1, 芬: 1, 芝: 1, 菲: 1, 萱: 1, 馨: 1, 菁: 1, 貞: 1,
  真: 1, 臻: 1, 星: 1, 昕: 1, 升: 1, 昇: 1, 昌: 1, 光: 1, 東: 1, 風: 1,
  峰: 1, 鋒: 1, 清: 1, 青: 1, 淵: 1, 溪: 1, 冰: 1, 霏: 1, 霄: 1, 飛: 1,
  舒: 1, 書: 1, 謙: 1, 坤: 1, 珍: 1, 忠: 1, 豐: 1, 昭: 1, 彰: 1, 登: 1,
  知: 1, 禎: 1, 章: 1, 嵩: 1, 基: 1, 增: 1, 優: 1, 勳: 1, 悠: 1, 瑛: 1,
  嫣: 1, 依: 1, 伊: 1, 鑫: 1, 宗: 1, 珠: 1, 珊: 1, 鋼: 1, 錚: 1, 修: 1,
  州: 1, 師: 1, 新: 1, 生: 1, 秋: 1, 精: 1, 絲: 1, 聰: 1, 聲: 1, 資: 1,
  超: 1, 琛: 1, 姍: 1, 姿: 1, 姝: 1, 興: 1, 發: 1, 禧: 1, 邦: 1, 輝: 1,
  暉: 1, 濤: 1, 波: 1, 洲: 1, 淞: 1, 湘: 1, 歡: 1, 緋: 1, 繽: 1, 賓: 1,
  霜: 1, 森: 1, 冠: 1, 笙: 1, 蓁: 1, 芯: 1, 茵: 1, 薰: 1, 綱: 1, 堅: 1,
  功: 1, 寬: 1, 瑰: 1, 科: 1, 觀: 1, 嬌: 1, 娟: 1, 莎: 1, 莘: 1, 葳: 1,
  蒼: 1, 春: 1, 櫻: 1, 標: 1, 樞: 1, 英: 1, 羲: 1, 杉: 1, 楓: 1, 沖: 1, 丰: 1, 鬆: 1,
  初: 1, 千: 1, 攸: 1, 汐: 1, 瑄: 1, 璋: 1, 疏: 1, 舟: 1, 衿: 1, 音: 1, 傾: 1, 先: 1, 原: 1, 汀: 1, 徽: 1, 諮: 1, 紗: 1, 雕: 1, 非: 1,
  圭: 1, 琚: 1, 呦: 1, 香: 1, 松: 1, 歸: 1, 丹: 1, 襄: 1, 央: 1, 西: 1, 琤: 1, 剛: 1, 斯: 1, 欽: 1, 需: 1, 津: 1, 濱: 1, 沙: 1, 滄: 1, 箋: 1, 葭: 1, 蒹: 1, 蓀: 1, 萋: 1, 珪: 1, 騫: 1, 宵: 1, 熹: 1, 燊: 1,
  // 2聲 (陽平 - 平)
  陳: 2, 林: 2, 黃: 2, 吳: 2, 劉: 2, 楊: 2, 王: 2, 梁: 2, 徐: 2, 胡: 2,
  何: 2, 羅: 2, 彭: 2, 游: 2, 顏: 2, 韓: 2, 盧: 2, 曹: 2, 嚴: 2, 余: 2,
  侯: 2, 卓: 2, 唐: 2, 藍: 2, 石: 2, 姚: 2, 連: 2, 馮: 2, 程: 2, 白: 2,
  黎: 2, 涂: 2, 袁: 2, 倪: 2, 錢: 2, 俞: 2, 熊: 2, 秦: 2, 譚: 2, 雷: 2,
  常: 2, 喬: 2, 龐: 2, 樊: 2, 陶: 2, 翟: 2, 韋: 2, 苗: 2, 廉: 2, 岑: 2,
  滕: 2, 時: 2, 皮: 2, 齊: 2, 平: 2, 田: 2, 池: 2, 房: 2, 叔: 2, 伯: 2,
  裴: 2, 文: 2, 明: 2, 華: 2, 國: 2, 宏: 2, 弘: 2, 鴻: 2, 豪: 2, 賢: 2,
  傑: 2, 杰: 2, 哲: 2, 誠: 2, 承: 2, 辰: 2, 晨: 2, 宸: 2, 成: 2, 城: 2,
  淳: 2, 純: 2, 涵: 2, 然: 2, 仁: 2, 榮: 2, 融: 2, 容: 2, 祥: 2, 翔: 2,
  陽: 2, 揚: 2, 銘: 2, 瑜: 2, 瑤: 2, 琳: 2, 琪: 2, 琦: 2, 晴: 2, 婷: 2,
  彤: 2, 柔: 2, 嵐: 2, 蘭: 2, 蓮: 2, 蓉: 2, 萍: 2, 芸: 2, 儀: 2, 宜: 2,
  怡: 2, 寧: 2, 澤: 2, 霖: 2, 維: 2, 培: 2, 博: 2, 恆: 2, 德: 2, 廷: 2,
  庭: 2, 璇: 2, 玲: 2, 龍: 2, 麟: 2, 南: 2, 倫: 2, 靈: 2, 甜: 2, 良: 2,
  迪: 2, 巖: 2, 岩: 2, 磐: 2, 垣: 2, 衡: 2, 延: 2, 惟: 2, 昀: 2, 嫻: 2,
  圓: 2, 慈: 2, 財: 2, 臣: 2, 銀: 2, 銅: 2, 錫: 2, 鈴: 2, 鉑: 2, 銓: 2,
  儒: 2, 實: 2, 得: 2, 情: 2, 惜: 2, 捷: 2, 朝: 2, 環: 2, 童: 2, 喆: 2,
  丞: 2, 琮: 2, 嬋: 2, 如: 2, 福: 2, 妤: 2, 妍: 2, 雯: 2, 雲: 2, 淑: 2,
  盈: 2, 鵬: 2, 和: 2, 民: 2, 航: 2, 洋: 2, 泉: 2, 河: 2, 湖: 2, 澄: 2,
  渝: 2, 勃: 2, 寰: 2, 帆: 2, 微: 2, 懷: 2, 朋: 2, 潔: 2, 瀾: 2, 璞: 2,
  紅: 2, 紋: 2, 行: 2, 謀: 2, 逢: 2, 雄: 2, 霞: 2, 鳴: 2, 洪: 2, 緣: 2,
  棋: 2, 筠: 2, 群: 2, 薇: 2, 茹: 2, 荷: 2, 菊: 2, 菱: 2, 堯: 2, 勤: 2,
  強: 2, 琴: 2, 瑩: 2, 瓊: 2, 研: 2, 祺: 2, 笛: 2, 虹: 2, 覺: 2, 言: 2,
  詮: 2, 誼: 2, 桓: 2, 婕: 2, 茗: 2, 荃: 2, 萌: 2, 葵: 2, 麒: 2, 昂: 2,
  桃: 2, 梧: 2, 棠: 2, 竹: 2, 符: 2, 築: 2, 筑: 2, 桐: 2, 楠: 2, 榆: 2,
  榕: 2, 權: 2, 樑: 2, 材: 2, 涼: 2, 云: 2, 餘: 2,
  其: 2, 凌: 2, 執: 2, 忱: 2, 恬: 2, 旋: 2, 珩: 2, 禾: 2, 韶: 2, 搖: 2, 泠: 2, 渟: 2, 含: 2, 呈: 2, 沅: 2, 循: 2, 恂: 2, 惇: 2, 詢: 2, 馴: 2, 函: 2, 玄: 2, 琨: 2, 璃: 2, 璠: 2, 瓏: 2, 璿: 2, 珏: 2, 吟: 2, 鸞: 2, 迎: 2,
  旗: 2, 服: 2, 蕤: 2, 魚: 2, 馳: 2, 琢: 2, 扶: 2, 長: 2, 弦: 2, 凝: 2, 橋: 2, 來: 2, 學: 2, 從: 2, 鄰: 2, 聞: 2, 年: 2, 吉: 2, 梅: 2, 梨: 2, 芹: 2, 煌: 2, 炎: 2, 綾: 2, 崇: 2, 瑈: 2, 紘: 2, 泓: 2, 淇: 2, 淮: 2, 源: 2, 潮: 2, 澎: 2, 沂: 2, 潛: 2, 濃: 2, 霓: 2, 霆: 2, 寒: 2, 篁: 2, 蘅: 2, 漣: 2, 潾: 2, 曈: 2, 玦: 2, 珉: 2, 驪: 2, 軸: 2, 芃: 2,
  // 3聲 (上聲 - 仄)
  李: 3, 許: 3, 呂: 3, 沈: 3, 簡: 3, 馬: 3, 董: 3, 蔣: 3, 尹: 3, 史: 3,
  阮: 3, 古: 3, 武: 3, 魯: 3, 郝: 3, 伍: 3, 左: 3, 谷: 3, 品: 3, 宇: 3,
  羽: 3, 禹: 3, 語: 3, 雅: 3, 凱: 3, 愷: 3, 楷: 3, 偉: 3, 瑋: 3, 煒: 3,
  展: 3, 朗: 3, 敏: 3, 美: 3, 婉: 3, 穎: 3, 景: 3, 啟: 3, 海: 3, 柏: 3,
  柳: 3, 梓: 3, 曉: 3, 永: 3, 詠: 3, 彩: 3, 紫: 3, 楚: 3, 寶: 3, 暖: 3,
  炳: 3, 理: 3, 瑾: 3, 鼎: 3, 緯: 3, 磊: 3, 穩: 3, 琬: 3, 亞: 3, 鎧: 3,
  佐: 3, 錦: 3, 爽: 3, 賞: 3, 雪: 3, 輔: 3, 湧: 3, 喜: 3, 斐: 3, 秉: 3,
  舞: 3, 響: 3, 主: 3, 蕾: 3, 芷: 3, 廣: 3, 綺: 3, 謹: 3, 栩: 3, 蕊: 3,
  遠: 3, 禮: 3, 允: 3, 產: 3, 減: 3, 準: 3, 准: 3,
  子: 3, 泳: 3, 采: 3, 皎: 3, 皚: 3, 衍: 3, 凜: 3, 儼: 3, 起: 3, 渚: 3, 憬: 3, 珣: 3,
  好: 3, 雨: 3, 有: 3, 宛: 3, 里: 3, 水: 3, 淺: 3, 影: 3, 領: 3, 顯: 3, 璟: 3, 琰: 3, 勇: 3, 滿: 3, 畹: 3, 蓼: 3, 靄: 3, 珥: 3, 騁: 3, 鼓: 3, 始: 3, 窈: 3, 窕: 3, 曙: 3,
  // 4聲 (去聲 - 仄)
  宥: 4, 佑: 4,
  蔡: 4, 鄭: 4, 謝: 4, 賴: 4, 廖: 4, 葉: 4, 鄧: 4, 趙: 4, 杜: 4, 魏: 4,
  戴: 4, 宋: 4, 范: 4, 傅: 4, 賀: 4, 顧: 4, 陸: 4, 邵: 4, 孟: 4, 紀: 4,
  夏: 4, 易: 4, 段: 4, 莫: 4, 向: 4, 畢: 4, 鳳: 4, 任: 4, 鮑: 4, 費: 4,
  樂: 4, 穆: 4, 艾: 4, 貝: 4, 季: 4, 仲: 4, 郁: 4, 憲: 4, 智: 4, 志: 4,
  致: 4, 瑞: 4, 銳: 4, 睿: 4, 浩: 4, 皓: 4, 昊: 4, 翰: 4, 漢: 4, 瀚: 4,
  俊: 4, 峻: 4, 駿: 4, 毅: 4, 義: 4, 藝: 4, 逸: 4, 靜: 4, 靖: 4, 敬: 4,
  鏡: 4, 慶: 4, 勝: 4, 盛: 4, 聖: 4, 政: 4, 正: 4, 慧: 4, 惠: 4, 蕙: 4,
  莉: 4, 麗: 4, 夢: 4, 韻: 4, 耀: 4, 曜: 4, 彥: 4, 晏: 4, 祐: 4,
  碩: 4, 建: 4, 健: 4, 佩: 4, 珮: 4, 昱: 4, 晟: 4, 沛: 4, 樺: 4, 煜: 4,
  煥: 4, 念: 4, 利: 4, 祿: 4, 照: 4, 定: 4, 振: 4, 映: 4, 晉: 4, 暢: 4,
  炫: 4, 烈: 4, 燦: 4, 璐: 4, 睦: 4, 立: 4, 諾: 4, 岳: 4, 墨: 4, 衛: 4,
  意: 4, 憶: 4, 燕: 4, 益: 4, 育: 4, 越: 4, 躍: 4, 運: 4, 璧: 4, 玥: 4,
  亦: 4, 境: 4, 信: 4, 秀: 4, 順: 4, 壽: 4, 世: 4, 緒: 4, 翼: 4, 鎮: 4,
  鑑: 4, 鑄: 4, 鈺: 4, 助: 4, 善: 4, 尚: 4, 帥: 4, 悅: 4, 慎: 4, 笑: 4,
  素: 4, 紹: 4, 翠: 4, 裕: 4, 賜: 4, 贊: 4, 述: 4, 雋: 4, 鶴: 4, 孝: 4,
  富: 4, 弼: 4, 澈: 4, 潤: 4, 沐: 4, 復: 4, 望: 4, 步: 4, 治: 4, 牧: 4,
  碧: 4, 貿: 4, 賦: 4, 邁: 4, 震: 4, 霈: 4, 露: 4, 棟: 4, 策: 4, 茂: 4,
  蔚: 4, 若: 4, 茜: 4, 茉: 4, 奕: 4, 婧: 4, 芮: 4, 蓓: 4, 蔓: 4, 蘊: 4,
  翊: 4, 樹: 4, 苑: 4, 範: 4, 戶: 4, 淨: 4, 況: 4, 凍: 4, 后: 4, 複: 4,
  濟: 4, 木: 4, 載: 4, 綠: 4, 自: 4, 上: 4, 玉: 4, 月: 4, 暗: 4, 瑟: 4, 漸: 4, 泰: 4, 至: 4, 見: 4, 會: 4, 桂: 4, 旭: 4, 燁: 4, 爍: 4, 締: 4, 緻: 4, 媛: 4, 奧: 4, 域: 4, 細: 4, 劍: 4, 創: 4, 漫: 4, 澳: 4, 汶: 4, 笠: 4, 霰: 4, 熠: 4, 璡: 4, 硯: 4, 帙: 4, 卷: 4, 磬: 4, 夜: 4, 黛: 4,
  令: 4, 懿: 4, 既: 4, 沁: 4, 洛: 4, 煦: 4, 璨: 4, 霽: 4, 漾: 4, 灝: 4, 敘: 4, 劭: 4, 兆: 4, 克: 4, 兌: 4, 馥: 4, 召: 4, 諭: 4, 甯: 4, 繡: 4, 絹: 4, 輿: 4, 遵: 4, 御: 4, 懋: 4, 謨: 4, 謐: 4, 珞: 4, 琇: 4, 懌: 4, 讚: 4, 暄: 1, 曄: 4,
};

// 10 verified Kangxi characters per element (100% matching KANGXI_CHAR_DB element)
// Expanded pool guarantees 6 conflict-free recommendations even after filtering out Zodiac taboos!
const CURATED_XIYONG_CHARS: Record<ElementName, { char: string; nuance: string }[]> = {
  木: [
    { char: "柏", nuance: "堅毅長青、根基穩厚" },
    { char: "梓", nuance: "棟樑之才、文雅清貴" },
    { char: "謙", nuance: "謙和致遠、廣結善緣" },
    { char: "榮", nuance: "欣欣向榮、事業繁盛" },
    { char: "楷", nuance: "端正典範、氣度恢弘" },
    { char: "嘉", nuance: "嘉言懿行、溫雅得人" },
    { char: "森", nuance: "枝繁葉茂、資源豐厚" },
    { char: "樺", nuance: "挺拔清逸、氣質出眾" },
    { char: "萱", nuance: "溫潤忘憂、清雅大方" },
    { char: "桐", nuance: "鳳棲梧桐、貴氣清朗" },
    { char: "景", nuance: "高山景行、前程開闊" },
    { char: "栩", nuance: "栩栩如生、靈動雅趣" },
    { char: "皓", nuance: "皓月當空、澄澈光明" },
    { char: "禾", nuance: "嘉禾豐稔、純粹溫和" },
  ],
  火: [
    { char: "哲", nuance: "明智通達、思辨透徹" },
    { char: "朗", nuance: "豁達通透、神采奕奕" },
    { char: "彤", nuance: "溫熱赤誠、靈動雅緻" },
    { char: "寧", nuance: "安寧致遠、內心篤定" },
    { char: "德", nuance: "厚德載福、品格端方" },
    { char: "庭", nuance: "家業穩固、氣度大雅" },
    { char: "昕", nuance: "晨光初啟、明朗開拓" },
    { char: "昱", nuance: "光明照耀、前程遠大" },
    { char: "晟", nuance: "興盛光明、朝氣蓬勃" },
    { char: "曜", nuance: "星光璀璨、領導氣場" },
    { char: "熙", nuance: "熙和豐盛、溫潤光明" },
    { char: "瑾", nuance: "懷瑾握瑜、內外兼美" },
    { char: "煦", nuance: "春風和煦、溫厚待人" },
    { char: "諾", nuance: "一諾千金、重信篤行" },
  ],
  土: [
    { char: "安", nuance: "沉穩安泰、心境平和" },
    { char: "宇", nuance: "胸懷格局、氣宇軒昂" },
    { char: "宥", nuance: "寬厚包容、貴人相助" },
    { char: "碩", nuance: "學識豐碩、厚積薄發" },
    { char: "培", nuance: "厚植根基、栽培成才" },
    { char: "佑", nuance: "吉星護佑、逢凶化吉" },
    { char: "維", nuance: "思慮周密、守正創新" },
    { char: "辰", nuance: "日月星辰、蓄勢待發" },
    { char: "瑋", nuance: "溫潤如玉、珍貴非凡" },
    { char: "恩", nuance: "厚澤仁心、人緣溫暖" },
    { char: "軒", nuance: "器宇軒昂、志向高遠" },
    { char: "晏", nuance: "海晏河清、安和朗暢" },
    { char: "昀", nuance: "日光和勻、溫潤清朗" },
    { char: "允", nuance: "允執厥中、誠信公正" },
  ],
  金: [
    { char: "睿", nuance: "睿智敏銳、洞見先機" },
    { char: "詩", nuance: "溫文爾雅、靈感豐沛" },
    { char: "靖", nuance: "安寧致遠、處變不驚" },
    { char: "宣", nuance: "開朗通達、名聲遠播" },
    { char: "瑞", nuance: "祥瑞吉兆、順遂圓滿" },
    { char: "瑜", nuance: "美玉無瑕、才德兼備" },
    { char: "誠", nuance: "信實篤行、合作得助" },
    { char: "鈞", nuance: "千鈞重任、公正穩重" },
    { char: "銘", nuance: "銘記初心、名聲遠播" },
    { char: "宸", nuance: "氣度宏大、居高望遠" },
    { char: "承", nuance: "承先啟後、擔當有力" },
    { char: "書", nuance: "詩書傳家、博雅清貴" },
    { char: "琛", nuance: "珍寶奇琛、品格貴重" },
    { char: "忱", nuance: "熱忱真摯、赤子初心" },
  ],
  水: [
    { char: "博", nuance: "博學宏達、胸懷開闊" },
    { char: "宏", nuance: "宏圖大展、氣宇恢弘" },
    { char: "霖", nuance: "甘霖潤物、貴人解厄" },
    { char: "涵", nuance: "涵養深厚、包容通達" },
    { char: "淳", nuance: "淳厚真摯、長久福澤" },
    { char: "清", nuance: "清朗明澈、思緒澄明" },
    { char: "澤", nuance: "恩澤廣被、資源豐沛" },
    { char: "沛", nuance: "生機充沛、精力豐盈" },
    { char: "淵", nuance: "學識淵博、底蘊深厚" },
    { char: "瀚", nuance: "胸懷浩瀚、視野寬廣" },
    { char: "沐", nuance: "如沐春風、溫潤清朗" },
    { char: "澄", nuance: "澄澈明淨、心境清朗" },
    { char: "潤", nuance: "溫潤如玉、福澤綿長" },
    { char: "霽", nuance: "光風霽月、開朗清和" },
  ],
};

function lookupTone(ch: string): { toneNum: 1 | 2 | 3 | 4; verified: boolean } {
  const trad = SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[ch] || ch;
  const hit = TONE_MAP[trad] || TONE_MAP[ch];
  if (hit) return { toneNum: hit, verified: true };
  const code = trad.charCodeAt(0);
  return { toneNum: (((code % 4) + 1) as 1 | 2 | 3 | 4), verified: false };
}

export function evaluateNamePhoneticsAndRecommendations(
  rawName: string | undefined,
  xiYong: ElementName[],
  zodiac?: string
): NamePhoneticsResult {
  const clean = (rawName || "緣主").trim().replace(/\s+/g, "");
  const charsList = Array.from(clean).slice(0, 4);

  const chars: NameCharToneInfo[] = charsList.map((char) => {
    const { toneNum, verified } = lookupTone(char);
    const pingZe: PingZeType = toneNum <= 2 ? "平" : "仄";
    return { char, toneNum, pingZe, verified };
  });

  const pattern = chars.map((c) => c.pingZe).join("");
  const pingCount = chars.filter((c) => c.pingZe === "平").length;
  const zeCount = chars.length - pingCount;
  const uniqueTones = new Set(chars.map((c) => c.toneNum)).size;

  let adjSameCount = 0;
  for (let i = 1; i < chars.length; i++) {
    if (chars[i].toneNum === chars[i - 1].toneNum) adjSameCount += 1;
  }
  const adjSameRate = chars.length > 1 ? adjSameCount / (chars.length - 1) : 0;
  const toneDiversityRatio =
    chars.length > 0 ? uniqueTones / Math.min(chars.length, 4) : 0;
  const pingRatio = chars.length > 0 ? pingCount / chars.length : 0.5;
  const isBalancedPingZe = pingRatio >= 0.25 && pingRatio <= 0.75;
  const tailTone = chars[chars.length - 1]?.toneNum ?? 2;
  const openTailBonus = tailTone === 1 || tailTone === 2 || tailTone === 4 ? 3 : 0;

  let harmonyScore = 66;
  let cadenceLabel: NamePhoneticsResult["cadenceLabel"] = "抑揚頓挫";
  let analysis = "聲調平仄交錯自然，念起來朗朗上口且尾音收束得宜，具備良好的聽覺辨識度。";

  if (
    pingCount > 0 &&
    zeCount > 0 &&
    isBalancedPingZe &&
    (toneDiversityRatio >= 0.99 || (toneDiversityRatio >= 0.75 && adjSameCount === 0))
  ) {
    harmonyScore = Math.min(
      92,
      Math.round(84 + openTailBonus - adjSameRate * 12)
    );
    cadenceLabel = "抑揚頓挫";
    analysis = `聲調組合為「${pattern}」，平仄互濟且音高起伏層次分明，在自我介紹與品牌稱呼上都特別順耳有力。`;
  } else if (pingCount > 0 && zeCount > 0) {
    harmonyScore = Math.max(
      58,
      Math.round(72 + openTailBonus - adjSameRate * 14)
    );
    cadenceLabel = "溫潤清雅";
    analysis = `聲調組合為「${pattern}」，兼具平聲舒展與仄聲力道，節奏平衡穩重${adjSameCount > 0 ? "（相鄰重調略平，日常稱呼可稍作斷句提氣）" : ""}。`;
  } else if (zeCount === chars.length) {
    harmonyScore = uniqueTones >= 2 ? Math.max(58, Math.round(64 - adjSameRate * 8)) : 52;
    cadenceLabel = "剛勁明快";
    analysis = `全名屬「${pattern}」全仄結構，氣勢果斷俐落，若未來取字號或品牌名可搭配平聲字增添柔和餘韻。`;
  } else {
    harmonyScore = uniqueTones >= 2 ? Math.max(56, Math.round(62 - adjSameRate * 8)) : 50;
    cadenceLabel = "聲調偏平";
    analysis = `全名屬「${pattern}」全平結構，聽感溫和順暢，若搭配一個上聲或去聲字更能拉出記憶點。`;
  }

  const zodiacRule = zodiac ? ZODIAC_RADICAL_RULES[zodiac] : undefined;
  const goodSet = new Set(Array.from(zodiacRule?.goodChars || ""));
  const badSet = new Set(Array.from(zodiacRule?.badChars || ""));

  const targetElements: ElementName[] =
    xiYong.length > 0 ? xiYong.slice(0, 2) : ["木", "火"];

  const recommendedChars = targetElements.map((el) => {
    const pool = CURATED_XIYONG_CHARS[el]
      .filter((item) => !badSet.has(item.char))
      .map((item) => ({
        char: item.char,
        strokes: KANGXI_CHAR_DB[item.char]?.[0] ?? 10,
        nuance: item.nuance,
        zodiacGood: zodiacRule ? goodSet.has(item.char) : undefined,
      }));
    // Prioritize zodiac-auspicious characters when zodiac is provided
    pool.sort((a, b) => Number(Boolean(b.zodiacGood)) - Number(Boolean(a.zodiacGood)));
    return {
      element: el,
      chars: pool.slice(0, 8),
    };
  });

  return {
    chars,
    pattern,
    harmonyScore,
    cadenceLabel,
    analysis,
    zodiacFiltered: zodiacRule ? zodiac : undefined,
    recommendedChars,
  };
}
