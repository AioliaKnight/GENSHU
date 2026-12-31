import { Solar } from "lunar-typescript";
import { computeTenGod } from "../utils/ganZhiCore";
import type { ElementName, PillarDetail } from "../types";
import { BRANCHES, GAN_ELEMENT, STEMS, ZHI_ELEMENT } from "../utils/ganZhiCore";
import { LU_SHEN, YANG_REN_TRUE } from "./baziShenShaEngine";

export { BRANCHES, GAN_ELEMENT, STEMS, ZHI_ELEMENT };

export const GAN_POLARITY: Record<string, "陽" | "陰"> = {
  甲: "陽", 乙: "陰",
  丙: "陽", 丁: "陰",
  戊: "陽", 己: "陰",
  庚: "陽", 辛: "陰",
  壬: "陽", 癸: "陰",
};

export const ELEMENT_PRODUCES: Record<ElementName, ElementName> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};

export const ELEMENT_CONTROLS: Record<ElementName, ElementName> = {
  木: "土", 火: "金", 土: "水", 金: "木", 水: "火",
};

export const ELEMENT_PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水", 火: "木", 土: "火", 金: "土", 水: "金",
};

export const ELEMENT_CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金", 火: "水", 土: "木", 金: "火", 水: "土",
};

export const LIFE_STAGES_12 = ["長生", "沐浴", "冠帶", "臨官", "帝旺", "衰", "病", "死", "墓", "絕", "胎", "養"];

// 五陽順行、五陰逆行長生起點地支索引（子=0 .. 亥=11）
export const LIFE_STAGE_START: Record<string, { startIdx: number; forward: boolean }> = {
  甲: { startIdx: 11, forward: true },  // 亥
  乙: { startIdx: 6, forward: false },  // 午
  丙: { startIdx: 2, forward: true },   // 寅
  丁: { startIdx: 9, forward: false },  // 酉
  戊: { startIdx: 2, forward: true },   // 寅
  己: { startIdx: 9, forward: false },  // 酉
  庚: { startIdx: 5, forward: true },   // 巳
  辛: { startIdx: 0, forward: false },  // 子
  壬: { startIdx: 8, forward: true },   // 申
  癸: { startIdx: 3, forward: false },  // 卯
};

export function computeLifeStage(stem: string, branch: string): string {
  const cfg = LIFE_STAGE_START[stem];
  const bIdx = (BRANCHES as readonly string[]).indexOf(branch);
  if (!cfg || bIdx < 0) return "長生";
  const offset = cfg.forward
    ? (bIdx - cfg.startIdx + 12) % 12
    : (cfg.startIdx - bIdx + 12) % 12;
  return LIFE_STAGES_12[offset];
}

const CLASH_PAIRS_2 = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];
const COMBO_PAIRS_2 = ["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"];

export function getTenGod(dayGan: string, targetGan: string): string {
  const de = GAN_ELEMENT[dayGan];
  const te = GAN_ELEMENT[targetGan];
  const samePol = GAN_POLARITY[dayGan] === GAN_POLARITY[targetGan];
  if (de === te) return samePol ? "比肩" : "劫財";
  if (ELEMENT_PRODUCES[de] === te) return samePol ? "食神" : "傷官";
  if (ELEMENT_CONTROLS[de] === te) return samePol ? "偏財" : "正財";
  if (ELEMENT_CONTROLLED_BY[de] === te) return samePol ? "七殺" : "正官";
  return samePol ? "偏印" : "正印";
}

/**
 * Single Source of Truth for Monthly GanZhi Scoring (shared by BaZi 12-Month LiuYue & Personal Deep Profile!)
 * Guarantees ZERO scoring discrepancy across tabs for the exact same GanZhi month.
 */
export function scoreGanZhiMonth(
  gan: string,
  zhi: string,
  dayGan: string,
  dayZhi: string,
  xiYong: ElementName[],
  jiShen: ElementName[]
): {
  ganTenGod: string;
  ganElement: ElementName;
  zhiElement: ElementName;
  score: number;
  isClash: boolean;
  isCombo: boolean;
} {
  const ganElement = GAN_ELEMENT[gan] || "木";
  const zhiElement = ZHI_ELEMENT[zhi] || "木";
  const ganTenGod = getTenGod(dayGan, gan);
  const isClash = zhi !== dayZhi && CLASH_PAIRS_2.some((p) => p.includes(zhi) && p.includes(dayZhi));
  const isCombo = zhi !== dayZhi && COMBO_PAIRS_2.some((p) => p.includes(zhi) && p.includes(dayZhi));

  let raw = 68;
  if (xiYong.includes(ganElement)) raw += 8;
  else if (jiShen.includes(ganElement)) raw -= 7;

  if (xiYong.includes(zhiElement)) raw += 14;
  else if (jiShen.includes(zhiElement)) raw -= 12;

  if (isClash) raw -= 9;
  if (isCombo) raw += 6;

  const score = Math.min(95, Math.max(40, Math.round(raw)));
  return { ganTenGod, ganElement, zhiElement, score, isClash, isCombo };
}

// Authentic Verbatim《滴天髓·天干》十天干總論原文
export const DI_TIAN_SUI_STEM: Record<string, string> = {
  甲: "「甲木參天，脫胎要火。春不容金，秋不容土。火熾乘龍，水宕騎虎。地潤天和，植立千古。」",
  乙: "「乙木雖柔，刲羊解牛。懷丁抱丙，跨鳳乘猴。虛濕之地，騎馬亦憂。藤蘿繫甲，可春可秋。」",
  丙: "「丙火猛烈，欺霜侮雪。能煅庚金，逢辛反怯。土眾成慈，水猖顯節。虎馬犬鄉，甲來成滅。」",
  丁: "「丁火柔中，內性昭融。抱乙而孝，合壬而忠。旺而不烈，衰而不窮，如有嫡母，可秋可冬。」",
  戊: "「戊土固重，既中且正。靜翕動闢，萬物司命。水潤物生，火燥物病，若在艮坤，怕沖宜靜。」",
  己: "「己土卑濕，中正蓄藏。不愁木盛，不畏水狂。火少火晦，金多金光。若要物旺，宜助宜幫。」",
  庚: "「庚金帶煞，剛健為最。得水而清，得火而銳。土潤則生，土乾則脆。能贏甲兄，輸於乙妹。」",
  辛: "「辛金軟弱，溫潤而清。畏土之疊，樂水之盈。能扶社稷，能救生靈。熱則喜母，寒則喜丁。」",
  壬: "「壬水通河，能洩金氣，剛中之德，周流不滯。通根透癸，沖天奔地。化則有情，從則相濟。」",
  癸: "「癸水至弱，達於天津。得龍而運，功化斯神。不愁火土，不論庚辛，合戊見火，化象斯真。」",
};

// Authentic《窮通寶典》（欄江網）十天干 × 四季專屬調候用神庫
export type SeasonKey = "春" | "夏" | "秋" | "冬";

export const QIONG_TONG_MATRIX: Record<string, Record<SeasonKey, { yong: string; text: string }>> = {
  甲: {
    春: { yong: "丙火、癸水（早春寒重先丙後癸）", text: "春月甲木生發初旺，初春尚寒須丙火照暖解凍，仲春木盛宜庚金修枝成器、丁火引通。" },
    夏: { yong: "癸水、丁火（先癸潤根，次丁洩秀）", text: "夏月甲木根燥葉枯，急須癸水滋潤救枯，忌見烈火重重焚木，有水潤澤方成棟樑。" },
    秋: { yong: "庚金、丁火、丙火（劈甲引丁）", text: "秋月甲木氣凋金旺，丁火制庚兼成「木火通明」之象，水少則佐以壬癸護根。" },
    冬: { yong: "丙火、丁火、戊土（調候暖局為急）", text: "冬月甲木寒冰凍根，非丙火照暖不足以發榮，得戊土制水培根則貴氣自顯。" },
  },
  乙: {
    春: { yong: "丙火、癸水（向陽花木易逢春）", text: "春月乙木柔嫩舒展，首喜丙火暄照、癸水滋濡，忌庚辛金過重傷枝。" },
    夏: { yong: "癸水、丙火（先癸潤木，次見丙耀）", text: "夏月乙木燥烈乾枯，專取癸水甘露潤澤為急，見辛金發水源更佳。" },
    秋: { yong: "丙火、癸水（去金寒、護柔木）", text: "秋月金神司令，乙木柔弱畏克，最喜丙火制金暖局，若燥則以癸水濟之。" },
    冬: { yong: "丙火、戊土（寒谷回春專仗丙陽）", text: "冬月乙木凋零寒凍，專用丙火解寒，切忌水泛漂木，見戊土堤防方安。" },
  },
  丙: {
    春: { yong: "壬水、庚金（木旺防塞，取壬既濟）", text: "春月丙火得木生扶漸炎，最喜壬水照映成「江暉相映」之象，佐庚金發水源。" },
    夏: { yong: "壬水、庚金（炎暑專取壬水降燥）", text: "夏月丙火當令熾烈，急用壬水既濟、庚金生水，無水則火炎土燥難成大貴。" },
    秋: { yong: "壬水、甲木（陽氣轉衰，兼顧疏土扶陽）", text: "秋月丙火太陽西斜、氣勢漸收，見水旺則需甲木化煞生身，土重則宜甲疏通。" },
    冬: { yong: "甲木、戊土、壬水（寒冬須甲生扶、戊制狂水）", text: "冬月水旺克火，丙火勢孤，首取甲木生身化水，水過旺則以戊土築堤止水。" },
  },
  丁: {
    春: { yong: "甲木、庚金（劈甲引丁，長明不息）", text: "春月丁火喜甲木為嫡母生焰，更須庚金劈甲以引丁火，忌濕木塞火。" },
    夏: { yong: "壬水、癸水、庚金（潤局防烈）", text: "夏月丁火氣炎，宜見壬癸水調候制炎，佐甲木護根不致滅焰。" },
    秋: { yong: "甲木、庚金、丙火（金旺須甲扶、丙助暖）", text: "秋月丁火退氣，最愛甲木生扶、庚金劈甲，深秋寒露後得丙火相助更顯貴。" },
    冬: { yong: "甲木、庚金（嚴冬燈燭專仗甲木為薪）", text: "冬月水寒極冷，丁火如暗夜燈燭，非甲木生扶與庚金劈木不足以明耀四方。" },
  },
  戊: {
    春: { yong: "丙火、甲木、癸水（春土虛寒，先丙後癸）", text: "春月木旺克土，戊土受制且尚帶餘寒，必先取丙火化木生土，次以癸水潤澤。" },
    夏: { yong: "壬水、癸水、甲木（燥土須水潤、甲疏通）", text: "夏月火炎土燥，專取壬癸水潤土成良田，並用甲木疏鬆頑土方能育物。" },
    秋: { yong: "丙火、癸水、甲木（洩氣漸寒，丙暖癸潤）", text: "秋月金旺洩土氣，戊土漸虛轉涼，喜丙火生助暖局，佐癸水潤金滋土。" },
    冬: { yong: "丙火、甲木（寒土冰封，非丙不暖）", text: "冬月水冷土凍，專取丙火照暖解凍為第一要義，土實而有甲木疏之則貴。" },
  },
  己: {
    春: { yong: "丙火、癸水、甲木（春泥尚濕，先丙暄照）", text: "春月己土卑濕受木克，首重丙火照暖生土，次見癸水調和、甲木正官合身。" },
    夏: { yong: "癸水、丙火（焦土急須癸雨滋潤）", text: "夏月己土乾裂，急須癸水甘霖潤澤田園，水火既濟始生萬物。" },
    秋: { yong: "丙火、癸水（金旺洩身，丙暖為先）", text: "秋月金氣肅殺洩耗己土，宜丙火印星暖身護局，若燥則輔以癸水。" },
    冬: { yong: "丙火、戊土（冰泥寒凍，專仗丙陽）", text: "冬月己土成寒冰濕泥，非丙火照耀不能生發，水旺則須戊土幫身止水。" },
  },
  庚: {
    春: { yong: "丁火、甲木、戊土（弱金須土生、丁火煉）", text: "春月木旺金絕，庚金休囚，宜戊己土生扶、丁火鍛煉，忌水木過重耗身。" },
    夏: { yong: "壬水、戊土、癸水（烈火鎔金，急取壬水護金）", text: "夏月火旺克金，庚金受炙，專取壬水制火降溫、潤土生金，方成大器。" },
    秋: { yong: "丁火、甲木、壬水（剛金須丁火鍛煉、甲木引火）", text: "秋月庚金當令剛健，無火煉則為頑鐵，必得丁火鍛煉、甲木引丁方顯鋒芒。" },
    冬: { yong: "丙火、丁火、戊土（水冷金寒，非火不溫）", text: "冬月水旺洩金且氣寒，專取丙丁火暖局去寒，佐戊土止水培金。" },
  },
  辛: {
    春: { yong: "壬水、己土（珠玉喜壬淘洗、己土養）", text: "春月辛金休囚，初春餘寒佐以丙火，核心喜壬水淘洗珠玉、己土溫養不埋。" },
    夏: { yong: "壬水、己土、癸水（防烈火銷熔）", text: "夏月火炎克金，辛金珠玉最怕猛火熔毀，必得壬癸水濟火潤局，見己土護身。" },
    秋: { yong: "壬水、甲木（金水相涵，清貴非凡）", text: "秋月辛金當令清潤，最喜壬水淘洗成「金白水清」之貴格，忌厚土重重埋金。" },
    冬: { yong: "丙火、壬水（寒金得丙暖、壬淘洗）", text: "冬月水冷金寒，辛金凍凝無光，首取丙火照暖溫潤，佐壬水流通方顯清貴。" },
  },
  壬: {
    春: { yong: "戊土、庚金、丙火（水洩於木，宜庚發源、戊築堤）", text: "春月木旺洩水，壬水漸衰，喜庚金發水源、戊土制水有度，若寒則佐丙火。" },
    夏: { yong: "壬水、癸水、庚辛金（炎夏防涸，專取金水助源）", text: "夏月火土燥烈，壬水易涸，專取庚辛金發水源、比劫助流，忌燥土埋水。" },
    秋: { yong: "戊土、丁火、甲木（金白水清，須戊止流）", text: "秋月金旺生水，壬水汪洋，最喜戊土築堤定局、丁火財星合壬顯貴。" },
    冬: { yong: "丙火、戊土（寒江冰封，急須丙照戊堤）", text: "冬月壬水汪洋寒冷，專取丙火照暖解凍、戊土堤防不致泛濫，水火既濟為上。" },
  },
  癸: {
    春: { yong: "辛金、丙火（弱水須金發源、丙陽照暖）", text: "春月木盛洩癸，雨露漸乾，喜辛金發源生水、丙火照暖成春雨潤物之象。" },
    夏: { yong: "辛金、庚金、壬水（焦夏專取金生水）", text: "夏月火炎土燥，癸水至弱易蒸發，急須庚辛金生扶發源，無金則財多身弱。" },
    秋: { yong: "辛金、丙火、丁火（金旺水清，佐火暖局）", text: "秋月金白水清，癸水得生有源，仲秋以後漸寒宜見丙丁火暖局生輝。" },
    冬: { yong: "丙火、辛金（冬水冰結，非丙陽不能解凍）", text: "冬月癸水凝結成冰，首重丙火太陽解凍，火旺土實方能化冰為潤澤生機。" },
  },
};

export function getSeasonKey(monthBranch: string): SeasonKey {
  if ("寅卯辰".includes(monthBranch)) return "春";
  if ("巳午未".includes(monthBranch)) return "夏";
  if ("申酉戌".includes(monthBranch)) return "秋";
  return "冬";
}

export function getSeasonalTiaoHou(
  dayGan: string,
  monthBranch: string,
  xiYong: ElementName[],
  jiShen: ElementName[],
  strengthLabel: string,
  strengthScore: number
): { text: string; excerpt: string; yong: string } {
  const season = getSeasonKey(monthBranch);
  const entry = QIONG_TONG_MATRIX[dayGan]?.[season];
  if (entry) {
    // Reconcile《窮通寶典》seasonal TiaoHou with《子平》扶抑喜用神 so they NEVER contradict each other!
    const stemMatches = entry.yong.match(/[甲乙丙丁戊己庚辛壬癸]/g) || [];
    const alignedStems = stemMatches.filter((st) => xiYong.includes(GAN_ELEMENT[st]));
    const conflictStems = stemMatches.filter((st) => jiShen.includes(GAN_ELEMENT[st]));

    let reconcileNote = "";
    if (alignedStems.length > 0 && conflictStems.length > 0) {
      reconcileNote = `【扶抑×調候合參校準】本局日主${strengthLabel}（${strengthScore}分），應優先取與喜用神同向之【${alignedStems.join("、")}】為核心藥引；古典調候所列【${conflictStems.join("、")}】屬本局忌神方向，僅作環境微調參考、切忌過度加重耗身。`;
    } else if (alignedStems.length > 0) {
      reconcileNote = `【扶抑×調候高度共振】古典調候【${alignedStems.join("、")}】與你的核心喜用神（${xiYong.join("、")}）完全同向，雙重加持力道最強！`;
    } else if (conflictStems.length > 0) {
      reconcileNote = `【扶抑優先校準】本局日主${strengthLabel}（${strengthScore}分），須先以扶抑喜用神【${xiYong.join("、")}】穩住全局根基，再適量借季節溫潤調候，不可盲從單一調候而傷身。`;
    }

    return {
      yong: alignedStems.length > 0 ? `${alignedStems.join("、")}（調候×扶抑雙合）` : entry.yong,
      text: `${entry.text} ${reconcileNote}`,
      excerpt: `《窮通寶典·論${season}月${dayGan}日》：${dayGan}生${monthBranch}月，古法調候論【${entry.yong}】，合參本局衰旺當以【${xiYong.join("、")}】為總綱。`,
    };
  }
  return {
    yong: xiYong.join("、"),
    text: `依月令寒暖燥濕平衡調候，並以核心喜用神【${xiYong.join("、")}】為總綱。`,
    excerpt: "《窮通寶典》：先觀寒暖燥濕，合參抑扶格局。",
  };
}

/**
 * Authentic《子平真詮·論用神》透干取格法則：
 * 1. 月令本氣為比肩 → 建祿格；陽干月令羊刃 → 月刃格
 * 2. 否則檢查月令藏干（本氣優先，其次中氣、餘氣）是否透出於年、月、時天干；
 *    若有透出，即取透出之十神為正格（特別是辰戌丑未雜氣月）
 * 3. 若皆未透干，取月令本氣主事成格
 */
export function determinePattern(
  dayGan: string,
  monthZhi: string,
  monthHiddenStems: { gan: string; element: ElementName; tenGod: string }[],
  visibleStems: string[]
): { name: string; desc: string; basis: string } {
  const mainHidden = monthHiddenStems[0];
  const mainTenGod = mainHidden?.tenGod || "比肩";

  if (LU_SHEN[dayGan] === monthZhi) {
    return {
      name: "建祿格",
      desc: "月令得祿，日主根氣深厚，依《子平真詮》「建祿用財官」法則，喜財官透出或食傷洩秀成局。",
      basis: `月支【${monthZhi}】為${dayGan}日主之建祿位`,
    };
  }
  if (YANG_REN_TRUE[dayGan] === monthZhi) {
    return {
      name: "月刃格（陽刃格）",
      desc: "陽干月令逢真羊刃，剛健氣盛，喜七殺制刃（羊刃駕殺）或食傷洩秀，忌比劫再重爭財。",
      basis: `陽干【${dayGan}】生於【${monthZhi}】月逢正宗羊刃`,
    };
  }

  // Check透干 (protruding hidden stems in Year, Month, Hour heavenly stems)
  let chosen = mainHidden;
  let chosenReason = `月支【${monthZhi}】本氣藏干【${mainHidden?.gan || ""}】（${mainTenGod}）主事`;
  for (let i = 0; i < monthHiddenStems.length; i++) {
    const hs = monthHiddenStems[i];
    if (visibleStems.includes(hs.gan) && hs.tenGod !== "比肩" && hs.tenGod !== "劫財") {
      chosen = hs;
      chosenReason =
        i === 0
          ? `月支【${monthZhi}】本氣【${hs.gan}】透干，清純成格`
          : `月支【${monthZhi}】${i === 1 ? "中氣" : "餘氣"}【${hs.gan}】透出天干，依《子平真詮》透干取格`;
      break;
    }
  }

  const tg = chosen?.tenGod || mainTenGod;
  const map: Record<string, string> = {
    正官: "正官格 — 守序重信、具公信力與組織力，喜財生官、印護官，忌傷官無制直克。",
    七殺: "七殺格 — 魄力果決、能扛高壓破局，喜食神制殺或印星化殺，成權威開創之象。",
    正印: "正印格 — 溫潤重學、思考沉穩有底蘊，喜官殺生印，忌重財直接壞印。",
    偏印: "偏印格（梟神） — 洞察敏銳走獨特路徑，喜財星制梟或食神配印，忌無制奪食。",
    正財: "正財格 — 務實積累、重結構與複利，喜食傷生財、官星護財，忌比劫無制奪財。",
    偏財: "偏財格 — 格局寬廣善捕捉趨勢與商機，喜身強任財、官星衛財，忌比劫爭奪。",
    食神: "食神格 — 才華輸出溫厚穩定，喜財星引通食神生財，忌偏印（梟神）奪食。",
    傷官: "傷官格 — 銳氣創新敢破框架，喜配印制傷（傷官配印）或生財化秀。",
    比肩: "月劫建祿傾向 — 日主比助有力，宜見官殺規範或食傷生財以開展格局。",
    劫財: "月劫格 — 競爭意識強、行動果斷，宜官殺制劫或食傷洩秀，忌財弱逢劫。",
  };

  return {
    name: `${tg}格`,
    desc: map[tg] || "雜氣成格 — 視月令透干取用，靈活變通。",
    basis: chosenReason,
  };
}

// Detect Full Stem & Earthly Branch Interactions (天干五合 / 三會方局 / 三合局 / 六合 / 六沖 / 三刑自刑 / 六害)
// Returns both human-readable interaction notes and elemental resonance bonuses for accurate Day Master scoring
export function detectStemAndBranchInteractions(pillars: PillarDetail[]): {
  notes: string[];
  elementBoosts: Partial<Record<ElementName, number>>;
} {
  const stems = pillars.map((p) => p.gan);
  const branches = pillars.map((p) => p.zhi);
  const bSet = new Set(branches);
  const notes: string[] = [];
  const elementBoosts: Partial<Record<ElementName, number>> = {};

  const addBoost = (el: ElementName, val: number) => {
    elementBoosts[el] = (elementBoosts[el] || 0) + val;
  };

  // 1. 天干五合（相鄰柱優先，全盤亦檢出）
  const stemCombos: [string, string, string, ElementName][] = [
    ["甲", "己", "甲己中正合土", "土"],
    ["乙", "庚", "乙庚仁義合金", "金"],
    ["丙", "辛", "丙辛威制合水", "水"],
    ["丁", "壬", "丁壬淫匿合木", "木"],
    ["戊", "癸", "戊癸無情合火", "火"],
  ];
  for (let i = 0; i < stems.length; i++) {
    for (let j = i + 1; j < stems.length; j++) {
      for (const [x, y, lbl, el] of stemCombos) {
        if ((stems[i] === x && stems[j] === y) || (stems[i] === y && stems[j] === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}干${lbl}`);
          if (j === i + 1) addBoost(el, 0.5);
        }
      }
    }
  }

  // 1.5 天干爭合與妒合檢測（必須與日主緊貼：月干與時干同合日主！）
  // 二陽合一陰＝爭合（陽氣競逐）、二陰合一陽＝妒合（情感或資源牽扯）
  const dmStem = stems[2];
  const mStem = stems[1];
  const hStem = stems[3];
  if (mStem && hStem && mStem === hStem) {
    const isBound = stemCombos.some(
      ([x, y]) => (dmStem === x && mStem === y) || (dmStem === y && mStem === x)
    );
    if (isBound) {
      const flankIsYang = GAN_POLARITY[mStem] === "陽";
      notes.push(
        flankIsYang
          ? `月時雙${mStem}「爭合」日主${dmStem}（二陽爭合一陰・競爭互動與情感張力強）`
          : `月時雙${mStem}「妒合」日主${dmStem}（二陰妒合一陽・主多線選擇與界線課題）`
      );
    }
  }

  // 2. 地支三會方局（氣勢最強）
  const sanHui: [string[], string, ElementName][] = [
    [["寅", "卯", "辰"], "寅卯辰三會東方木局", "木"],
    [["巳", "午", "未"], "巳午未三會南方火局", "火"],
    [["申", "酉", "戌"], "申酉戌三會西方金局", "金"],
    [["亥", "子", "丑"], "亥子丑三會北方水局", "水"],
  ];
  for (const [triple, label, el] of sanHui) {
    if (triple.every((b) => bSet.has(b))) {
      notes.push(label);
      addBoost(el, 1.8);
    }
  }

  // 3. 地支三合局
  const sanHe: [string[], string, ElementName][] = [
    [["申", "子", "辰"], "申子辰三合水局", "水"],
    [["寅", "午", "戌"], "寅午戌三合火局", "火"],
    [["亥", "卯", "未"], "亥卯未三合木局", "木"],
    [["巳", "酉", "丑"], "巳酉丑三合金局", "金"],
  ];
  for (const [triple, label, el] of sanHe) {
    if (triple.every((b) => bSet.has(b))) {
      notes.push(label);
      addBoost(el, 1.2);
    }
  }

  // 4. 地支三刑（無恩之刑、恃勢之刑）
  if (["寅", "巳", "申"].every((b) => bSet.has(b))) notes.push("寅巳申三刑（無恩之刑・慎防合約與急變）");
  if (["丑", "戌", "未"].every((b) => bSet.has(b))) notes.push("丑戌未三刑（恃勢之刑・土旺忌執拗）");

  const sixCombos: [string, string, string][] = [
    ["子", "丑", "子丑六合土"], ["寅", "亥", "寅亥六合木"], ["卯", "戌", "卯戌六合火"],
    ["辰", "酉", "辰酉六合金"], ["巳", "申", "巳申六合水"], ["午", "未", "午未六合土"],
  ];
  const sixClashes: [string, string, string][] = [
    ["子", "午", "子午相沖"], ["丑", "未", "丑未相沖"], ["寅", "申", "寅申相沖"],
    ["卯", "酉", "卯酉相沖"], ["辰", "戌", "辰戌相沖"], ["巳", "亥", "巳亥相沖"],
  ];
  const sixHarms: [string, string, string][] = [
    ["子", "未", "子未相害"], ["丑", "午", "丑午相害"], ["寅", "巳", "寅巳刑害"],
    ["卯", "辰", "卯辰相害"], ["申", "亥", "申亥相害"], ["酉", "戌", "酉戌相害"],
  ];
  const sixBreaks: [string, string, string][] = [
    ["子", "酉", "子酉相破"], ["卯", "午", "卯午相破"], ["辰", "丑", "辰丑相破"],
    ["未", "戌", "未戌相破"], ["寅", "亥", "寅亥合中帶破"], ["巳", "申", "巳申合中帶破"],
  ];
  const selfPunish = new Set(["辰", "午", "酉", "亥"]);

  for (let i = 0; i < pillars.length; i++) {
    for (let j = i + 1; j < pillars.length; j++) {
      const a = pillars[i].zhi;
      const b = pillars[j].zhi;
      if (a === b) {
        if (selfPunish.has(a)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${a}${b}自刑`);
        }
        continue;
      }
      if ((a === "子" && b === "卯") || (a === "卯" && b === "子")) {
        notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}逢子卯無禮之刑`);
      }
      for (const [x, y, lbl] of sixCombos) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixClashes) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}逢${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixHarms) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixBreaks) {
        if ((a === x && b === y) || (a === y && b === x)) {
          if (!lbl.includes("合中帶破")) {
            notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
          }
        }
      }
    }
  }
  const uniqueNotes = Array.from(new Set(notes));
  const interactionPriority = (n: string): number => {
    if (/三會|三合|三刑|相沖|爭合|妒合/.test(n)) return 1;
    if (/無禮之刑|自刑|六合/.test(n)) return 2;
    return 3;
  };
  const prioritized = uniqueNotes
    .sort((a, b) => interactionPriority(a) - interactionPriority(b))
    .slice(0, 10);
  return { notes: prioritized, elementBoosts };
}

export function normalizePctTo100<K extends string>(
  weightsMap: Record<K, number>,
  keys: readonly K[]
): Record<K, number> {
  const total = keys.reduce((s, k) => s + Math.max(0, weightsMap[k] || 0), 0);
  const out = {} as Record<K, number>;
  if (total <= 0) {
    keys.forEach((k) => {
      out[k] = 0;
    });
    return out;
  }
  const exact = keys.map((k) => {
    const w = Math.max(0, weightsMap[k] || 0);
    const raw = (w / total) * 100;
    const floored = Math.floor(raw);
    return { k, raw, floored, rem: raw - floored, positive: w > 0 };
  });
  const remainder = 100 - exact.reduce((s, e) => s + e.floored, 0);
  const sortedByRem = [...exact]
    .filter((e) => e.positive)
    .sort((a, b) => b.rem - a.rem || b.raw - a.raw);
  for (let i = 0; i < remainder && i < sortedByRem.length; i++) {
    sortedByRem[i].floored += 1;
  }
  for (const e of exact) {
    out[e.k] = e.floored;
  }
  return out;
}

export function yearGanZhi(year: number): string {
  const offset = ((year - 4) % 60 + 60) % 60;
  return STEMS[offset % 10] + BRANCHES[offset % 12];
}

export function buildAdjacentHourAudit(params: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  dayGan: string;
  dayZhi: string;
  timeZhi: string;
  totalOffsetMin: number;
  isUnknownTime?: boolean;
  baziSect?: 1 | 2;
}) {
  const { year, month, day, hour, minute, dayGan, dayZhi, timeZhi, totalOffsetMin, isUnknownTime, baziSect = 1 } = params;
  const baseMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  const calcOffset = (deltaHours: number, label: string) => {
    const d = new Date(baseMs + deltaHours * 3600 * 1000);
    const sObj = Solar.fromYmdHms(
      d.getUTCFullYear(),
      d.getUTCMonth() + 1,
      d.getUTCDate(),
      d.getUTCHours(),
      d.getUTCMinutes(),
      0
    );
    const eObj = sObj.getLunar().getEightChar();
    eObj.setSect(baziSect === 2 ? 2 : 1);
    const dGan = eObj.getDayGan();
    const dZhi = eObj.getDayZhi();
    const tGan = eObj.getTimeGan();
    const tZhi = eObj.getTimeZhi();
    return {
      label,
      shichen: `${tZhi}時`,
      dayGanZhi: `${dGan}${dZhi}`,
      hourGanZhi: `${tGan}${tZhi}`,
      hourTenGod: computeTenGod(dGan, tGan),
      dayChanged: `${dGan}${dZhi}` !== `${dayGan}${dayZhi}`,
    };
  };
  const totalMins = hour * 60 + minute;
  const offsetFromOdd = ((totalMins - 60) % 120 + 120) % 120;
  const minutesToBoundary = Math.min(offsetFromOdd, 120 - offsetFromOdd);
  const isBoundarySensitive =
    minutesToBoundary <= 20 || Math.abs(totalOffsetMin) >= 15 || Boolean(isUnknownTime);
  const boundaryNote = isUnknownTime
    ? "出生時辰未確定，以下提供早／本／晚三時辰對照，可依自身晚年規劃、子女緣與個性細節反推校準。"
    : minutesToBoundary <= 20
    ? `真太陽時距相鄰時辰交界僅約 ${minutesToBoundary} 分鐘（屬時辰邊界敏感帶），建議同時檢視相鄰時柱與過往事件印證。`
    : Math.abs(totalOffsetMin) >= 15
    ? `出生地經度與均時差合計偏移 ${totalOffsetMin >= 0 ? "+" : ""}${totalOffsetMin} 分鐘，已依真太陽時自動歸位至「${timeZhi}時」。`
    : `真太陽時落於「${timeZhi}時」中段（距交界 ${minutesToBoundary} 分鐘），時柱穩定度高。`;
  const prev = calcOffset(-2, "早一時辰");
  const current = calcOffset(0, "本盤時辰");
  const next = calcOffset(2, "晚一時辰");
  return {
    isBoundarySensitive,
    minutesToBoundary,
    boundaryNote,
    prev,
    current: {
      label: current.label,
      shichen: current.shichen,
      dayGanZhi: current.dayGanZhi,
      hourGanZhi: current.hourGanZhi,
      hourTenGod: current.hourTenGod,
    },
    next,
  };
}

/**
 * Symmetric 2-XiYong / 2-JiShen / 1-Neutral (閒神) selector respecting 從格 / 專旺 / 扶抑 × 調候.
 * Keeps strong and weak charts on the exact same annual/DaYun scoring baseline.
 */
export function resolveSymmetricXiYongJiShen(params: {
  monthZhi: string;
  dmEl: ElementName;
  resourceEl: ElementName;
  outputEl: ElementName;
  wealthEl: ElementName;
  powerEl: ElementName;
  patternKind: string;
  isStrong: boolean;
  weights: Record<ElementName, number>;
  totalW: number;
}): { xiYong: ElementName[]; jiShen: ElementName[] } {
  const { monthZhi, dmEl, resourceEl, outputEl, wealthEl, powerEl, patternKind, isStrong, weights, totalW } = params;
  const seasonUrgencyBonus = (el: ElementName): number => {
    if ("亥子丑".includes(monthZhi)) return el === "火" ? 3.5 : el === "木" ? 1.2 : el === "水" ? -1.5 : 0;
    if ("巳午未".includes(monthZhi)) return el === "水" ? 3.5 : el === "金" ? 1.2 : el === "火" ? -1.5 : 0;
    if ("寅卯辰".includes(monthZhi)) return el === "火" ? 1.0 : el === "金" ? 0.6 : 0;
    if ("申酉戌".includes(monthZhi)) return el === "火" ? 1.0 : el === "水" ? 0.6 : 0;
    return 0;
  };
  if (patternKind === "真從" || patternKind === "假從") {
    const dominantNonSupport = ([outputEl, wealthEl, powerEl] as ElementName[]).sort(
      (a, b) => weights[b] - weights[a]
    );
    return { xiYong: dominantNonSupport.slice(0, 2), jiShen: [resourceEl, dmEl] };
  }
  if (patternKind === "專旺") {
    return { xiYong: [dmEl, outputEl], jiShen: [powerEl, resourceEl] };
  }
  if (isStrong) {
    const baseOrder: ElementName[] = [outputEl, wealthEl, powerEl];
    const ranked = [...baseOrder].sort((a, b) => {
      const diff = (seasonUrgencyBonus(b) - (weights[b] / totalW) * 4) - (seasonUrgencyBonus(a) - (weights[a] / totalW) * 4);
      return Math.abs(diff) > 0.15 ? diff : baseOrder.indexOf(a) - baseOrder.indexOf(b);
    });
    return { xiYong: ranked.slice(0, 2), jiShen: [dmEl, resourceEl] };
  }
  const baseWeak: ElementName[] = [resourceEl, dmEl];
  const xiYong = [...baseWeak].sort((a, b) => {
    const scoreA = seasonUrgencyBonus(a) + (a === resourceEl ? 0.35 : 0) - (weights[a] / totalW) * 2;
    const scoreB = seasonUrgencyBonus(b) + (b === resourceEl ? 0.35 : 0) - (weights[b] / totalW) * 2;
    return Math.abs(scoreB - scoreA) > 0.15 ? scoreB - scoreA : baseWeak.indexOf(a) - baseWeak.indexOf(b);
  });
  const baseWeakJi: ElementName[] = [powerEl, wealthEl, outputEl];
  const rankedWeakJi = [...baseWeakJi].sort((a, b) => {
    const diff = ((weights[b] / totalW) * 4 - seasonUrgencyBonus(b)) - ((weights[a] / totalW) * 4 - seasonUrgencyBonus(a));
    return Math.abs(diff) > 0.15 ? diff : baseWeakJi.indexOf(a) - baseWeakJi.indexOf(b);
  });
  return { xiYong, jiShen: rankedWeakJi.slice(0, 2) };
}
