import { ZIWEI_SIHUA_ZHONGZHOU } from "@/lib/engines/classicalConstants";
import {
  buildCompatClassicalRationale,
  canonicalElementPairKey,
  composeCompat5DSummaries,
  composeCompatActionRuleEndings,
  composeCompatConvergence,
  composeCompatVerdictVariants,
  composeSharedAnnualGuidance,
  DAY_MASTER_RELATION_TRAITS_DB,
  ELEMENT_PAIR_ARCHETYPES_DB,
  lookupDayBranchInteraction,
  lookupSynastryPairDetail,
  lookupZiWeiFlyingLensTips,
  lookupZiWeiFlyingNote,
} from "../data/compatibilityNarrativeDB";
import type {
  BaziResult,
  BirthInput,
  CompatibilityDimensionScore,
  CompatibilityLensId,
  CompatibilityLensProfile,
  CompatibilityResult,
  ElementName,
  ZiWeiFlyingSiHuaEntry,
} from "../types";
import {
  calculateBazi,
  ELEMENT_CONTROLS,
  ELEMENT_PRODUCES,
  GAN_ELEMENT,
  ZHI_ELEMENT,
} from "./baziEngine";
import { normalizePctTo100 } from "./baziClassicsAndRules";
import { resolveSolarBirthInput } from "./birthInputResolver";
import { calculateNatalChart } from "./natalChartEngine";
import { calculateZiWei } from "./ziweiEngine";
import { calculateHumanDesign } from "./humanDesignEngine";
import { analyzeHumanDesignComposite } from "../data/humanDesignCompositeDB";
import { composeCompatLensProseParts } from "./classicalProseComposer";
import { pickByFingerprint } from "../utils/mathCore";

const COMPAT_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const COMPAT_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const COMPAT_ZODIAC_SIGNS = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
] as const;

const COMPOSITE_SUN_SIGN_THEMES: Record<string, string> = {
  牡羊座: "關係充滿開創感與直接行動力，適合一起挑戰新專案或說走就走的旅行。",
  金牛座: "外顯形象穩重踏實，擅長共同累積生活質感、房產或長期資產。",
  雙子座: "對外默契來自高頻交流與靈感碰撞，兩人像最佳談話與資訊拍檔。",
  巨蟹座: "自帶家的溫度與守護感，重視歸屬、飲食日常與彼此情緒後盾。",
  獅子座: "關係有舞台感與彼此欣賞的驕傲，互相捧場會讓雙方狀態同步發光。",
  處女座: "注重細節、分工與實務改善，在日常互相把關中建立深厚信任。",
  天秤座: "講求公平、美感與體面協商，外人眼中特別登對且善於社交協調。",
  天蠍座: "連結深沉專一、不愛敷衍，共同度過考驗後忠誠度極高。",
  射手座: "把關係活成成長與遠行，彼此保留視野空間反而越走越近。",
  摩羯座: "目標導向、重視承諾與社會實績，是標準能一起成事的長跑戰友。",
  水瓶座: "關係保有獨立靈魂與創新觀點，像知己夥伴般互相尊重界線。",
  雙魚座: "帶有溫柔共情與浪漫想像，在藝術、心靈與療癒日常裡特別同頻。",
};

const COMPOSITE_MOON_SIGN_THEMES: Record<string, string> = {
  牡羊座: "情緒來得快去得也快，有話直說、不隔夜冷戰最能維持安全感。",
  金牛座: "需要穩定的日常作息、美食與可靠承諾，規律生活就是最好的安撫。",
  雙子座: "靠聊天紓壓、靠交換觀點確認彼此還在同一個頻道上。",
  巨蟹座: "關起門來極重溫柔呵護與記憶儀式，彼此成為最安全的避風港。",
  獅子座: "需要被真誠肯定與用心對待，適時表達感謝與愛意能瞬間回暖。",
  處女座: "透過幫對方解決小事表達關心，記得多誇獎少挑剔細節。",
  天秤座: "重視和諧氣氛與雙向體貼，避免積壓委屈、定期和平對齊需求。",
  天蠍座: "情緒深度高且敏感，完全坦誠與守住邊界是信任的唯一基石。",
  射手座: "壓抑久了容易悶，一起換個環境散步或運動就能快速重啟好心情。",
  摩羯座: "內斂務實，不常把脆弱掛嘴邊，用穩定行動兌現承諾最令人安心。",
  水瓶座: "需要一點呼吸與獨處空間，各自回血後再相聚反而更親密。",
  雙魚座: "直覺敏銳、容易互相感染情緒，睡前留段安靜放鬆時光特別加分。",
};

const COMPOSITE_VENUS_SIGN_THEMES: Record<string, string> = {
  牡羊座: "愛之語言偏向主動出擊與新鮮體驗，偶爾製造小驚喜最加分。",
  金牛座: "偏好觸覺陪伴、高質感餐桌與實實在在的禮物與時間投入。",
  雙子座: "喜歡幽默對話、一起看展聽講座，精神互動是最持久的保鮮劑。",
  巨蟹座: "喜歡一起做飯、佈置居家與照顧彼此起居，越日常越甜蜜。",
  獅子座: "喜歡儀式感、大方讚美與共享高光時刻，別吝嗇展現偏愛。",
  處女座: "體貼藏在行程規劃與生活照顧裡，把貼心說出口更易被接住。",
  天秤座: "喜歡高雅約會、共同挑選美物與溫柔平等的雙向奔赴。",
  天蠍座: "追求深度專注的兩人世界，一次走心深談勝過十次泛泛應酬。",
  射手座: "喜歡戶外探索、異國美食與共同學習新事物，越玩越合拍。",
  摩羯座: "重視長期規劃與共同存下夢想基金，把未來變成可落地的藍圖。",
  水瓶座: "欣賞彼此獨特性，支持對方怪點子與理想目標最有吸引力。",
  雙魚座: "適合音樂、電影、海邊散步與無條件傾聽，溫柔流動最動人。",
};

const SHARED_LUCKY_ELEMENT_META: Record<
  ElementName,
  { palette: string; direction: string; activity: string }
> = {
  木: {
    palette: "竹青綠、苔綠與原木亞麻色系",
    direction: "東方・東南方位",
    activity: "一起走進森林步道、逛植物市集或在自然光木質咖啡館對齊計畫",
  },
  火: {
    palette: "淡朱砂、珊瑚暖陶與暖燭光色系",
    direction: "正南方位",
    activity: "共享熱騰騰料理、暖燈晚餐、看展或運動流汗點燃共同熱情",
  },
  土: {
    palette: "暖赭黃、米杏原陶與大地色系",
    direction: "本地居中・西南或東北方位",
    activity: "一起整理居家空間、逛陶器手作市集或規劃穩健儲蓄與置產目標",
  },
  金: {
    palette: "象牙月白、冷銀與俐落極簡金屬色系",
    direction: "正西・西北方位",
    activity: "用條列清單覆盤月度目標、做財務斷捨離或欣賞極簡建築與音樂",
  },
  水: {
    palette: "花青藍、煙雨縹藍與深海墨藍色系",
    direction: "正北方位",
    activity: "安排海邊／湖畔散步、泡湯放鬆或在靜謐夜裡進行深度對話",
  },
};

function circularMidpointDeg(degA: number, degB: number): number {
  const a = ((degA % 360) + 360) % 360;
  const b = ((degB % 360) + 360) % 360;
  let diff = b - a;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return (((a + diff / 2) % 360) + 360) % 360;
}

function signFromDeg(deg: number): string {
  const idx = Math.floor((((deg % 360) + 360) % 360) / 30) % 12;
  return COMPAT_ZODIAC_SIGNS[idx];
}

function getYearGanZhi(year: number): { gan: string; zhi: string; ganZhi: string; element: ElementName } {
  const gan = COMPAT_STEMS[((year - 4) % 10 + 10) % 10];
  const zhi = COMPAT_BRANCHES[((year - 4) % 12 + 12) % 12];
  return {
    gan,
    zhi,
    ganZhi: `${gan}${zhi}`,
    element: GAN_ELEMENT[gan] || "火",
  };
}

function scorePersonAnnualYear(bazi: BaziResult, yearGan: string, yearZhi: string): { score: number; tag: string } {
  const ganEl = GAN_ELEMENT[yearGan];
  const zhiEl = ZHI_ELEMENT[yearZhi];
  const dayZhi = bazi.pillars[2]?.zhi || "子";
  const branchRel = lookupDayBranchInteraction(dayZhi, yearZhi);

  let s = 60;
  const tags: string[] = [];

  if (ganEl && bazi.dayMaster.xiYong.includes(ganEl)) {
    s += 12;
    tags.push("天干得喜用");
  } else if (ganEl && bazi.dayMaster.jiShen.includes(ganEl)) {
    s -= 9;
    tags.push("天干遇考驗");
  }

  if (zhiEl && bazi.dayMaster.xiYong.includes(zhiEl)) {
    s += 10;
    tags.push("地支助旺");
  } else if (zhiEl && bazi.dayMaster.jiShen.includes(zhiEl)) {
    s -= 8;
    tags.push("地支承壓");
  }

  if (branchRel.type === "六合" || branchRel.type === "三合") {
    s += 9;
    tags.push(`日支${branchRel.type}`);
  } else if (branchRel.type === "六沖") {
    s -= 12;
    tags.push("夫妻宮逢沖");
  } else if (branchRel.type === "刑" || branchRel.type === "害") {
    s -= 6;
    tags.push(`日支逢${branchRel.type}`);
  }

  const clamped = Math.min(96, Math.max(36, Math.round(s)));
  const tag = tags.slice(0, 2).join("・") || (clamped >= 72 ? "流年順暢" : clamped <= 56 ? "宜穩守蓄力" : "平穩推進");
  return { score: clamped, tag };
}

// Compatibility Synastry (Three-System Deep Engine: BaZi + ZiWei 48-Palace Flying SiHua + Western 7-Planet 28-Pair Synastry + 3-Year Shared Transit + Midpoint Composite)
export function calculateCompatibility(personA: BirthInput, personB: BirthInput): CompatibilityResult {
  const resolvedA = resolveSolarBirthInput(personA).resolved;
  const resolvedB = resolveSolarBirthInput(personB).resolved;
  const aUnknownTime = Boolean(resolvedA.unknownTime);
  const bUnknownTime = Boolean(resolvedB.unknownTime);
  const hasUnknownTime = aUnknownTime || bUnknownTime;
  const a = calculateBazi(resolvedA);
  const b = calculateBazi(resolvedB);
  const hdComposite = analyzeHumanDesignComposite(calculateHumanDesign(resolvedA), calculateHumanDesign(resolvedB));

  const highlights: string[] = [];
  const cautions: string[] = [];

  const gradeFromScore = (s: number): CompatibilityResult["grade"] =>
    s >= 85 ? "天作共振" : s >= 72 ? "互補佳緣" : s >= 58 ? "磨合可期" : "需多體諒";

  const stemTraitA = DAY_MASTER_RELATION_TRAITS_DB[a.dayMaster.gan] || DAY_MASTER_RELATION_TRAITS_DB["甲"];
  const stemTraitB = DAY_MASTER_RELATION_TRAITS_DB[b.dayMaster.gan] || DAY_MASTER_RELATION_TRAITS_DB["丙"];

  // 1. Five-Element Complementarity (continuous full-vector supply A->B & B->A)
  const aTopEl = (Object.entries(a.elements).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0]) as BaziResult["dayMaster"]["element"];
  const bTopEl = (Object.entries(b.elements).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0]) as BaziResult["dayMaster"]["element"];

  const xiPctAtoB = b.dayMaster.xiYong.reduce((sum, el) => sum + (a.elements[el]?.pct || 0), 0);
  const jiPctAtoB = b.dayMaster.jiShen.reduce((sum, el) => sum + (a.elements[el]?.pct || 0), 0);
  const netAtoB = xiPctAtoB - jiPctAtoB;

  const xiPctBtoA = a.dayMaster.xiYong.reduce((sum, el) => sum + (b.elements[el]?.pct || 0), 0);
  const jiPctBtoA = a.dayMaster.jiShen.reduce((sum, el) => sum + (b.elements[el]?.pct || 0), 0);
  const netBtoA = xiPctBtoA - jiPctBtoA;

  const aFeedsB: "補喜用" | "偏忌神" | "中性平穩" =
    netAtoB >= 12 || (b.dayMaster.xiYong.includes(aTopEl) && netAtoB >= 4)
      ? "補喜用"
      : netAtoB <= -12 || (b.dayMaster.jiShen.includes(aTopEl) && netAtoB <= -4)
      ? "偏忌神"
      : "中性平穩";
  const bFeedsA: "補喜用" | "偏忌神" | "中性平穩" =
    netBtoA >= 12 || (a.dayMaster.xiYong.includes(bTopEl) && netBtoA >= 4)
      ? "補喜用"
      : netBtoA <= -12 || (a.dayMaster.jiShen.includes(bTopEl) && netBtoA <= -4)
      ? "偏忌神"
      : "中性平穩";

  const compScore = Math.round(
    58 +
      (netAtoB + netBtoA) * 0.45 +
      (aFeedsB === "補喜用" && bFeedsA === "補喜用" ? 4 : aFeedsB === "偏忌神" && bFeedsA === "偏忌神" ? -4 : 0)
  );

  if (aFeedsB === "補喜用") {
    highlights.push(
      `甲方五行喜用供給率 ${xiPctAtoB}% vs 忌神 ${jiPctAtoB}%（最旺【${aTopEl}】氣），正好接住乙方喜用神（${b.dayMaster.xiYong.join("、")}），日常相處就能自然幫對方補氣與帶旺決策。`
    );
  } else if (aFeedsB === "偏忌神") {
    cautions.push(
      `甲方五行對乙方喜用僅 ${xiPctAtoB}% vs 忌神 ${jiPctAtoB}%（最強【${aTopEl}】氣），相處久了容易讓乙方感到壓力偏重，保留各自獨處與決策空間很關鍵。`
    );
  }

  if (bFeedsA === "補喜用") {
    highlights.push(
      `乙方五行喜用供給率 ${xiPctBtoA}% vs 忌神 ${jiPctBtoA}%（最旺【${bTopEl}】氣），精準補益甲方喜用神（${a.dayMaster.xiYong.join("、")}），對方在關鍵節點能成為你的實質加分器。`
    );
  } else if (bFeedsA === "偏忌神") {
    cautions.push(
      `乙方五行對甲方喜用僅 ${xiPctBtoA}% vs 忌神 ${jiPctBtoA}%（最強【${bTopEl}】氣），牽涉大額開銷或長期承諾前建議先用條列共識對齊，別靠臨場默契。`
    );
  }

  // 2. Day Pillar Harmony (10-Stem Combos + 12-Branch Specific Interactions)
  let harmonyScore = 60;
  const ganCombos: Record<string, string> = {
    甲己: "中正之合（重承諾、講實務，適合一起打地基）",
    己甲: "中正之合（重承諾、講實務，適合一起打地基）",
    乙庚: "仁義之合（一柔一剛，外柔內決、很會替彼此撐腰）",
    庚乙: "仁義之合（一柔一剛，外柔內決、很會替彼此撐腰）",
    丙辛: "威制之合（吸引力強且有氣場火花，互補張力迷人）",
    辛丙: "威制之合（吸引力強且有氣場火花，互補張力迷人）",
    丁壬: "淫慝之合（情感濃烈細膩，很容易一見投緣、心有靈犀）",
    壬丁: "淫慝之合（情感濃烈細膩，很容易一見投緣、心有靈犀）",
    戊癸: "無情之合（跨界互補力極強，一個務實守成、一個靈活破局）",
    癸戊: "無情之合（跨界互補力極強，一個務實守成、一個靈活破局）",
  };

  const dayGanPair = a.dayMaster.gan + b.dayMaster.gan;
  const dayZhiA = a.pillars[2].zhi;
  const dayZhiB = b.pillars[2].zhi;
  const dayZhiPair = `${dayZhiA}${dayZhiB}`;
  const branchDetail = lookupDayBranchInteraction(dayZhiA, dayZhiB);

  let dayGanRelation = `日主【${a.dayMaster.gan}${a.dayMaster.element}（${stemTraitA.title}）× ${b.dayMaster.gan}${b.dayMaster.element}（${stemTraitB.title}）】平勢並行`;
  let hasGanCombo = false;
  const stemClashes =
    ELEMENT_CONTROLS[a.dayMaster.element] === b.dayMaster.element ||
    ELEMENT_CONTROLS[b.dayMaster.element] === a.dayMaster.element;
  const hasZhiCombo = branchDetail.type === "六合" || branchDetail.type === "三合";
  const hasZhiClash = branchDetail.type === "六沖";
  const hasZhiFriction =
    hasZhiClash || branchDetail.type === "刑" || branchDetail.type === "害" || branchDetail.type === "破";
  const frictionScoreDelta =
    branchDetail.type === "六沖" ? -18 : branchDetail.type === "刑" ? -12 : branchDetail.type === "害" ? -8 : branchDetail.type === "破" ? -6 : 0;
  const frictionEmotionDelta =
    branchDetail.type === "六沖" ? -18 : branchDetail.type === "刑" ? -10 : branchDetail.type === "害" ? -7 : branchDetail.type === "破" ? -5 : 0;
  const frictionLongevityDelta =
    branchDetail.type === "六沖" ? -5 : branchDetail.type === "刑" ? -3 : branchDetail.type === "害" || branchDetail.type === "破" ? -2 : 4;

  if (ganCombos[dayGanPair]) {
    harmonyScore += 22;
    hasGanCombo = true;
    dayGanRelation = `天干五合【${dayGanPair}】・${ganCombos[dayGanPair]}`;
    highlights.push(`雙方日干【${dayGanPair}】成${ganCombos[dayGanPair]}，天生磁場貼合、溝通切入點特別順。`);
  } else if (ELEMENT_PRODUCES[a.dayMaster.element] === b.dayMaster.element) {
    harmonyScore += 14;
    dayGanRelation = `日主相生（甲${a.dayMaster.gan}${a.dayMaster.element}生乙${b.dayMaster.gan}${b.dayMaster.element}・甲方主動滋養乙方）`;
    highlights.push(
      `甲方【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】生助乙方【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】，甲方容易在無形中照顧與點燃乙方，付出感強。`
    );
  } else if (ELEMENT_PRODUCES[b.dayMaster.element] === a.dayMaster.element) {
    harmonyScore += 14;
    dayGanRelation = `日主相生（乙${b.dayMaster.gan}${b.dayMaster.element}生甲${a.dayMaster.gan}${a.dayMaster.element}・乙方主動滋養甲方）`;
    highlights.push(
      `乙方【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】生助甲方【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】，乙方天然懂得接住你的想法並給予實質支撐。`
    );
  } else if (a.dayMaster.element === b.dayMaster.element) {
    harmonyScore += 8;
    dayGanRelation = `日主同氣（${a.dayMaster.gan}${a.dayMaster.element} × ${b.dayMaster.gan}${b.dayMaster.element}・三觀節奏貼近）`;
    highlights.push(
      `雙方同屬【${a.dayMaster.element}】氣日主（${stemTraitA.title} × ${stemTraitB.title}），看待世界與處理問題的底層邏輯接近，不需反覆解釋就能對頻。`
    );
  } else if (ELEMENT_CONTROLS[a.dayMaster.element] === b.dayMaster.element || ELEMENT_CONTROLS[b.dayMaster.element] === a.dayMaster.element) {
    harmonyScore -= 14;
    const controller = ELEMENT_CONTROLS[a.dayMaster.element] === b.dayMaster.element ? "甲方" : "乙方";
    dayGanRelation = `日主相克（${a.dayMaster.gan}${a.dayMaster.element}↔${b.dayMaster.gan}${b.dayMaster.element}・${controller}主導性偏強）`;
    cautions.push(
      `雙方日主【${a.dayMaster.gan}${a.dayMaster.element}↔${b.dayMaster.gan}${b.dayMaster.element}】帶有相克砥礪張力，${controller}說話與決策容易偏直，提前劃清主導權能大幅減少摩擦。`
    );
  }

  let dayZhiRelation = `${branchDetail.tag}`;
  if (branchDetail.type === "六合") {
    harmonyScore += 16;
    highlights.push(`夫妻宮【${dayZhiPair}】成${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "三合") {
    harmonyScore += 11;
    highlights.push(`日支【${dayZhiPair}】成${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "六沖") {
    harmonyScore -= 18;
    cautions.push(`日支【${dayZhiPair}】逢${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "刑" || branchDetail.type === "害" || branchDetail.type === "破") {
    harmonyScore += frictionScoreDelta;
    cautions.push(`日支【${dayZhiPair}】逢${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "同支") {
    harmonyScore += 6;
    dayZhiRelation = `${branchDetail.tag}（習慣相似、需防同時固執）`;
  }

  // Classical Multi-Pillar Hehun signals: 天合地合（鴛鴦合）、日柱天克地沖、月令提綱合沖
  if (hasGanCombo && branchDetail.type === "六合") {
    harmonyScore += 5;
    highlights.unshift(`【天合地合・鴛鴦合】日柱【${dayGanPair}/${dayZhiPair}】干合支合，默契與長線牽絆皆為上格。`);
  } else if (stemClashes && hasZhiClash) {
    harmonyScore -= 4;
    cautions.unshift(`【日柱天克地沖】雙方日柱【${dayGanPair}/${dayZhiPair}】干克支沖，價值觀與生活節奏易正面碰撞，宜早立邊界與降溫公約。`);
  }
  const monthZhiA = a.pillars[1]?.zhi;
  const monthZhiB = b.pillars[1]?.zhi;
  if (monthZhiA && monthZhiB) {
    const monthRel = lookupDayBranchInteraction(monthZhiA, monthZhiB);
    if (monthRel.type === "六合") {
      harmonyScore += 5;
      highlights.push(`月令提綱【${monthZhiA}${monthZhiB}】六合：出身節奏與處事氣候容易互相接住。`);
    } else if (monthRel.type === "三合") {
      harmonyScore += 3;
    } else if (monthRel.type === "六沖") {
      harmonyScore -= 6;
      cautions.push(`月令提綱【${monthZhiA}${monthZhiB}】六沖：對安全感與生活秩序的預設不同，共事或同居前宜先對齊作息與底線。`);
    } else if (monthRel.type === "刑") {
      harmonyScore -= 3;
    }
  }

  // 3. Archetype from 15 Five-Element Pair DB
  const pairKey = canonicalElementPairKey(a.dayMaster.element, b.dayMaster.element);
  const archetypeEntry = ELEMENT_PAIR_ARCHETYPES_DB[pairKey] || ELEMENT_PAIR_ARCHETYPES_DB["木_火"];

  // 4. ZiWei Mutual SiHua Flying (紫微四化互飛 × 48宮位專屬白話庫 + 雙視角提示)
  const zwA = calculateZiWei(resolvedA);
  const zwB = calculateZiWei(resolvedB);

  const SIHUA_TABLE = ZIWEI_SIHUA_ZHONGZHOU;

  const mingA = zwA.palaces.find((p) => p.name.includes("命"));
  const mingB = zwB.palaces.find((p) => p.name.includes("命"));
  const aMingStars = mingA?.majorStars.map((s) => s.name).join("・") || "空宮借星";
  const bMingStars = mingB?.majorStars.map((s) => s.name).join("・") || "空宮借星";

  const traceFly = (fromStem: string, targetPalaces: typeof zwB.palaces, label: string) => {
    const sh = SIHUA_TABLE[fromStem];
    if (!sh) {
      return {
        notes: [`${label}命干資訊保留，互動以平和溝通為主。`],
        entries: [] as ZiWeiFlyingSiHuaEntry[],
        delta: 0,
        hits: { love: 0, wealth: 0, career: 0, emotion: 0 },
      };
    }
    const [lu, quan, ke, ji] = sh;
    const findPalace = (star: string) =>
      targetPalaces.find(
        (p) => p.majorStars.some((s) => s.name === star) || p.minorStars.some((s) => s.name === star)
      )?.name;

    const notes: string[] = [];
    const entries: ZiWeiFlyingSiHuaEntry[] = [];
    let delta = 0;
    const hits = { love: 0, wealth: 0, career: 0, emotion: 0 };

    const record = (siHua: "化祿" | "化權" | "化科" | "化忌", star: string, palace: string | undefined) => {
      if (!palace) return;
      const reading = lookupZiWeiFlyingNote(siHua, palace);
      const { romanceTip, businessTip } = lookupZiWeiFlyingLensTips(siHua, palace);
      entries.push({ siHua, star, palace, reading, romanceTip, businessTip });
      notes.push(`${siHua}（${star}）飛入對方【${palace}】：${reading}`);
      if (siHua === "化祿") {
        delta += ["命宮", "夫妻", "福德", "財帛", "官祿"].some((k) => palace.includes(k)) ? 8 : 3;
        if (palace.includes("夫妻") || palace.includes("子女") || palace.includes("命")) hits.love += 9;
        if (palace.includes("財帛") || palace.includes("田宅") || palace.includes("兄弟")) hits.wealth += 9;
        if (palace.includes("官祿") || palace.includes("遷移") || palace.includes("僕役") || palace.includes("交友")) hits.career += 9;
        if (palace.includes("福德") || palace.includes("疾厄")) hits.emotion += 8;
      } else if (siHua === "化科") {
        delta += ["命宮", "夫妻", "福德", "官祿", "財帛"].some((k) => palace.includes(k)) ? 4 : 1;
        hits.emotion += 4;
        if (palace.includes("官祿") || palace.includes("遷移") || palace.includes("僕役") || palace.includes("交友")) hits.career += 5;
        if (palace.includes("夫妻") || palace.includes("福德")) hits.love += 5;
      } else if (siHua === "化權") {
        delta += ["官祿", "財帛", "遷移"].some((k) => palace.includes(k))
          ? 3
          : ["疾厄", "福德", "父母", "夫妻"].some((k) => palace.includes(k))
          ? -3
          : 0;
        if (palace.includes("官祿") || palace.includes("財帛") || palace.includes("遷移")) hits.career += 6;
        if (palace.includes("財帛")) hits.wealth += 4;
        if (palace.includes("夫妻") || palace.includes("福德")) hits.emotion -= 3;
      } else {
        const isCoreJi = ["命宮", "夫妻", "福德", "財帛", "田宅", "官祿", "遷移"].some((k) => palace.includes(k));
        delta -= isCoreJi ? 11 : 5;
        if (palace.includes("夫妻") || palace.includes("福德") || palace.includes("命")) hits.love -= 8;
        if (palace.includes("夫妻") || palace.includes("福德") || palace.includes("田宅") || palace.includes("疾厄")) hits.emotion -= 10;
        if (palace.includes("財帛") || palace.includes("兄弟") || palace.includes("官祿")) hits.wealth -= 9;
        if (palace.includes("官祿") || palace.includes("遷移")) hits.career -= 8;
        // Opposite-palace clash pressure (沖對宮)
        if (palace.includes("官祿")) hits.love -= 4; // 官祿忌沖夫妻
        if (palace.includes("福德")) hits.wealth -= 4; // 福德忌沖財帛
        if (palace.includes("僕役") || palace.includes("交友")) {
          hits.career -= 6;
          hits.wealth -= 5;
        }
      }
    };

    record("化祿", lu, findPalace(lu));
    record("化科", ke, findPalace(ke));
    record("化權", quan, findPalace(quan));
    record("化忌", ji, findPalace(ji));

    return { notes, entries, delta, hits };
  };

  const flyAB = traceFly(mingA?.heavenlyStem || a.dayMaster.gan, zwB.palaces, "甲方");
  const flyBA = traceFly(mingB?.heavenlyStem || b.dayMaster.gan, zwA.palaces, "乙方");
  const rawZiweiScore = Math.min(96, Math.max(26, 60 + flyAB.delta + flyBA.delta));
  // When either birth time is unknown, damp ZiWei palace-stem score 45% toward neutral baseline (60)
  const ziweiScore = hasUnknownTime
    ? Math.round(60 + (rawZiweiScore - 60) * 0.55)
    : rawZiweiScore;

  const abLu = flyAB.entries.find((e) => e.siHua === "化祿");
  const baLu = flyBA.entries.find((e) => e.siHua === "化祿");
  const abJi = flyAB.entries.find((e) => e.siHua === "化忌");
  const baJi = flyBA.entries.find((e) => e.siHua === "化忌");
  const abQuan = flyAB.entries.find((e) => e.siHua === "化權");
  const baKe = flyBA.entries.find((e) => e.siHua === "化科");

  if (abLu && ["夫妻", "命宮", "福德", "財帛", "官祿"].some((k) => abLu.palace.includes(k))) {
    highlights.push(`紫微甲飛乙化祿（${abLu.star}）落入對方【${abLu.palace}】：${abLu.reading}`);
  }
  if (baLu && ["夫妻", "命宮", "福德", "財帛", "官祿"].some((k) => baLu.palace.includes(k))) {
    highlights.push(`紫微乙飛甲化祿（${baLu.star}）落入甲方【${baLu.palace}】：${baLu.reading}`);
  }

  if (abJi && ["夫妻", "財帛", "福德", "田宅", "官祿"].some((k) => abJi.palace.includes(k))) {
    cautions.push(`紫微甲飛乙化忌（${abJi.star}）觸動對方【${abJi.palace}】：${abJi.reading}`);
  }
  if (baJi && ["夫妻", "財帛", "福德", "田宅", "官祿"].some((k) => baJi.palace.includes(k))) {
    cautions.push(`紫微乙飛甲化忌（${baJi.star}）落入甲方【${baJi.palace}】：${baJi.reading}`);
  }

  // 5. Western Synastry (EXPANDED to 7 Core Planets = 28 Pair DB: Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn)
  const ncA = calculateNatalChart(resolvedA);
  const ncB = calculateNatalChart(resolvedB);
  const coreKeys = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const PERSONAL_PLANETS = new Set(["Sun", "Moon", "Mercury", "Venus", "Mars"]);
  const synAspects: NonNullable<CompatibilityResult["westernSynastry"]>["aspects"] = [];
  let synScore = 60;
  let venusMarsBonus = 0;
  let moonEmotionBonus = 0;
  let sunCareerBonus = 0;
  let mercuryCommBonus = 0;
  let jupiterWealthBonus = 0;
  let saturnLongevityBonus = 0;

  const aspectDefs: { name: string; angle: number; orb: number; nature: "和諧" | "張力" | "融合"; delta: number }[] = [
    { name: "合相", angle: 0, orb: 6.0, nature: "融合", delta: 4 },
    { name: "三分拱", angle: 120, orb: 5.5, nature: "和諧", delta: 4.5 },
    { name: "六分相", angle: 60, orb: 4.5, nature: "和諧", delta: 3 },
    { name: "四分刑", angle: 90, orb: 5.0, nature: "張力", delta: -6.5 },
    { name: "二分沖", angle: 180, orb: 5.5, nature: "張力", delta: -5.5 },
  ];

  for (const kA of coreKeys) {
    const pA = ncA.planets.find((p) => p.key.toLowerCase() === kA.toLowerCase());
    if (!pA) continue;
    for (const kB of coreKeys) {
      const pB = ncB.planets.find((p) => p.key.toLowerCase() === kB.toLowerCase());
      if (!pB) continue;
      let diff = Math.abs(pA.longitude - pB.longitude) % 360;
      if (diff > 180) diff = 360 - diff;
      for (const ad of aspectDefs) {
        const orb = Math.abs(diff - ad.angle);
        if (orb <= ad.orb) {
          // Classical synastry polarity: Saturn hard-fusions with luminaries/personal planets carry weight/pressure;
          // Venus-Mars conjunction is classic chemistry (NOT a malefic penalty!).
          const isSaturnHardFusion =
            ad.name === "合相" &&
            ((kA === "Saturn" && (kB === "Sun" || kB === "Moon" || kB === "Venus" || kB === "Mars")) ||
              (kB === "Saturn" && (kA === "Sun" || kA === "Moon" || kA === "Venus" || kA === "Mars")));
          const effectiveNature: "和諧" | "張力" | "融合" = isSaturnHardFusion ? "張力" : ad.nature;
          const involvesMoon = kA === "Moon" || kB === "Moon";
          const timeConfidenceScale = hasUnknownTime && involvesMoon ? 0.5 : 1.0;
          const orbTightBonus = orb <= 2.0 ? 1.25 : 1.0;
          // Discount generational outer-to-outer aspects (e.g. same-year peers' Saturn-Saturn / Jupiter-Jupiter)
          const pairWeight =
            PERSONAL_PLANETS.has(kA) && PERSONAL_PLANETS.has(kB)
              ? 1.15
              : PERSONAL_PLANETS.has(kA) || PERSONAL_PLANETS.has(kB)
              ? 0.9
              : 0.35;
          synScore += (isSaturnHardFusion ? -3.0 : ad.delta) * orbTightBonus * timeConfidenceScale * pairWeight;
          const pairDetail = lookupSynastryPairDetail(kA, kB, effectiveNature);
          synAspects.push({
            planetA: pA.name,
            planetB: pB.name,
            planetAKey: kA,
            planetBKey: kB,
            type: ad.name,
            orb: Math.round(orb * 10) / 10,
            nature: effectiveNature,
            domain: pairDetail.domain,
            meaning: pairDetail.meaning,
          });
          if (
            (kA === "Venus" && kB === "Mars") ||
            (kA === "Mars" && kB === "Venus") ||
            (kA === "Venus" && kB === "Venus") ||
            (kA === "Sun" && kB === "Venus") ||
            (kA === "Venus" && kB === "Sun")
          ) {
            venusMarsBonus += effectiveNature === "張力" ? 3 : 8;
          }
          if (involvesMoon) {
            moonEmotionBonus += (effectiveNature === "張力" ? -4 : 6) * timeConfidenceScale;
          }
          if (kA === "Mercury" || kB === "Mercury") {
            mercuryCommBonus += effectiveNature === "張力" ? -4 : 6;
          }
          if (kA === "Jupiter" || kB === "Jupiter") {
            jupiterWealthBonus += effectiveNature === "張力" ? -2 : 7;
          }
          if (kA === "Saturn" || kB === "Saturn") {
            saturnLongevityBonus += effectiveNature === "張力" ? -3 : 6;
          }
          // Strictly symmetric Sun x {Sun, Mars, Jupiter, Saturn} career momentum
          const isSunCareerPair =
            (kA === "Sun" && (kB === "Sun" || kB === "Mars" || kB === "Jupiter" || kB === "Saturn")) ||
            (kB === "Sun" && (kA === "Mars" || kA === "Jupiter" || kA === "Saturn"));
          if (isSunCareerPair) {
            sunCareerBonus += effectiveNature === "張力" ? -3 : 6;
          }
          break;
        }
      }
    }
  }
  // Symmetric Ascendant Overlay (Sun/Moon/Venus/Mars conjunct partner's ASC within 4.0°) when both birth times are known
  if (!hasUnknownTime) {
    const getAscLon = (nc: typeof ncA): number | null => {
      const idx = COMPAT_ZODIAC_SIGNS.indexOf(nc.ascendantSign as (typeof COMPAT_ZODIAC_SIGNS)[number]);
      return idx >= 0 && typeof nc.ascendantDegree === "number" ? idx * 30 + nc.ascendantDegree : null;
    };
    const ascOverlayKeys: Array<{ key: string; bonus: number; chem: number }> = [
      { key: "Sun", bonus: 3.5, chem: 3 },
      { key: "Moon", bonus: 3.5, chem: 0 },
      { key: "Venus", bonus: 3.5, chem: 3 },
      { key: "Mars", bonus: 2.0, chem: 3 },
    ];
    const applyAscOverlay = (fromChart: typeof ncA, toChart: typeof ncB) => {
      const targetAsc = getAscLon(toChart);
      if (targetAsc === null) return;
      for (const spec of ascOverlayKeys) {
        const p = fromChart.planets.find((x) => x.key.toLowerCase() === spec.key.toLowerCase());
        if (!p) continue;
        let diff = Math.abs(p.longitude - targetAsc) % 360;
        if (diff > 180) diff = 360 - diff;
        if (diff <= 4.0) {
          synScore += spec.bonus;
          venusMarsBonus += spec.chem;
        }
      }
    };
    applyAscOverlay(ncA, ncB);
    applyAscOverlay(ncB, ncA);
  }
  synAspects.sort((x, y) => x.orb - y.orb);
  const clampedSynScore = Math.min(96, Math.max(26, Math.round(synScore)));

  if (synAspects.length > 0) {
    const topAsp = synAspects[0];
    if (topAsp.nature !== "張力") {
      highlights.push(`比較盤最緊密相位【甲${topAsp.planetA}×乙${topAsp.planetB} ${topAsp.type}（${topAsp.orb}°）】：${topAsp.meaning}`);
    } else {
      cautions.push(`比較盤核心張力【甲${topAsp.planetA}×乙${topAsp.planetB} ${topAsp.type}（${topAsp.orb}°）】：${topAsp.meaning}`);
    }
  }

  if (highlights.length === 0) {
    highlights.push(
      `雙方八字呈【${archetypeEntry.title}】平穩結構，無劇烈衝克，適合透過共同目標與生活節奏慢慢養出深厚默契。`
    );
  }
  if (cautions.length === 0) {
    cautions.push(
      `三脈盤面無明顯硬傷，日常留意【${a.dayMaster.gan}${a.dayMaster.element}×${b.dayMaster.gan}${b.dayMaster.element}】的節奏落差與各自獨處回血空間即可。`
    );
  }

  const elementComplementScore = Math.min(98, Math.max(24, compScore));
  const pillarHarmonyScore = Math.min(98, Math.max(24, harmonyScore));
  const score = Math.round(
    elementComplementScore * 0.35 +
      pillarHarmonyScore * 0.25 +
      ziweiScore * 0.2 +
      clampedSynScore * 0.2
  );
  const grade = gradeFromScore(score);

  // 6. Five-Dimension Breakdown
  const clampDim = (v: number) => Math.min(98, Math.max(26, Math.round(v)));
  const attractionScore = clampDim(
    56 +
      (hasGanCombo ? 16 : 0) +
      Math.max(-12, Math.min(18, venusMarsBonus)) +
      (flyAB.hits.love + flyBA.hits.love) * 0.7 +
      (a.dayMaster.element !== b.dayMaster.element ? 4 : 1)
  );
  const emotionScore = clampDim(
    58 +
      (branchDetail.type === "六合" ? 15 : branchDetail.type === "三合" ? 9 : hasZhiFriction ? frictionEmotionDelta : 2) +
      Math.max(-16, Math.min(16, moonEmotionBonus)) +
      (flyAB.hits.emotion + flyBA.hits.emotion) * 0.8
  );
  const careerScore = clampDim(
    54 +
      (aFeedsB === "補喜用" ? 12 : aFeedsB === "偏忌神" ? -10 : 0) +
      (bFeedsA === "補喜用" ? 12 : bFeedsA === "偏忌神" ? -10 : 0) +
      Math.max(-14, Math.min(14, sunCareerBonus + mercuryCommBonus * 0.6)) +
      (flyAB.hits.career + flyBA.hits.career) * 0.8
  );
  const wealthScore = clampDim(
    55 +
      (aFeedsB === "補喜用" ? 12 : aFeedsB === "偏忌神" ? -11 : 1) +
      (bFeedsA === "補喜用" ? 12 : bFeedsA === "偏忌神" ? -11 : 1) +
      Math.max(-12, Math.min(14, jupiterWealthBonus)) +
      (flyAB.hits.wealth + flyBA.hits.wealth) * 0.8
  );
  const longevityScore = clampDim(
    elementComplementScore * 0.36 +
      pillarHarmonyScore * 0.32 +
      ziweiScore * 0.22 +
      Math.max(-8, Math.min(12, saturnLongevityBonus)) +
      frictionLongevityDelta
  );

  const compatSeedKey = `${[a.dayMaster.gan + dayZhiA, b.dayMaster.gan + dayZhiB].sort().join("|")}|${score}|${synAspects[0]?.planetA || ""}`;
  const dimSummaries = composeCompat5DSummaries({
    seedKey: compatSeedKey,
    hasGanCombo,
    dayGanPair,
    stemTitleA: stemTraitA.title,
    stemTitleB: stemTraitB.title,
    businessRoleA: stemTraitA.businessRole.split(" / ")[0],
    businessRoleB: stemTraitB.businessRole.split(" / ")[0],
    relationTag: archetypeEntry.relationTag,
    venusMarsBonus,
    branchType: branchDetail.type,
    branchTag: branchDetail.tag,
    branchRomance: branchDetail.romance,
    dayZhiPair,
    moonSignA: ncA.moonSign,
    moonSignB: ncB.moonSign,
    aFeedsB,
    bFeedsA,
    aTopEl,
    bTopEl,
    careerScore,
    wealthScore,
    longevityScore,
    saturnLongevityBonus,
    jupiterWealthBonus,
  });

  const fiveDimensions: CompatibilityDimensionScore[] = [
    {
      id: "attraction",
      label: "吸引力與心動默契",
      score: attractionScore,
      summary: dimSummaries.attraction,
    },
    {
      id: "emotion",
      label: "情緒安全與居家節奏",
      score: emotionScore,
      summary: dimSummaries.emotion,
    },
    {
      id: "career",
      label: "事業合夥與執行效率",
      score: careerScore,
      summary: dimSummaries.career,
    },
    {
      id: "wealth",
      label: "財務觀念與資源帶旺",
      score: wealthScore,
      summary: dimSummaries.wealth,
    },
    {
      id: "longevity",
      label: "長線續航與抗壓韌性",
      score: longevityScore,
      summary: dimSummaries.longevity,
    },
  ];

  // 7. Concrete 3 Action Rules (All-Dimension Baseline — symmetric abJi / baJi coverage)
  const primaryJi = abJi || baJi;
  const primaryJiLabel = abJi
    ? `甲飛乙化忌觸發點（乙方【${abJi.palace}】）`
    : baJi
    ? `乙飛甲化忌觸發點（甲方【${baJi.palace}】）`
    : "";

  const actionRules: string[] = [
    aFeedsB === "補喜用" || bFeedsA === "補喜用"
      ? `善用五行帶旺流向：重大決定前多聽${aFeedsB === "補喜用" ? `甲方（旺${aTopEl}・${stemTraitA.title}）` : `乙方（旺${bTopEl}・${stemTraitB.title}）`}的直覺與建議，能幫另一方補齊盲點。`
      : `尊重【${a.dayMaster.gan}${a.dayMaster.element}×${b.dayMaster.gan}${b.dayMaster.element}】各自的主場：重要決定採「一方提案、另一方做風險把關」的分工模式。`,
    primaryJi
      ? `留意紫微${primaryJiLabel}：在此領域少用猜測與試探，直接把底線與期待講白反而最安心。`
      : `每週保留一次不談帳單與工作進度的純粹相處時光，維持兩人最初的輕鬆默契。`,
    hasZhiClash
      ? `日支【${dayZhiPair}】逢沖必設「情緒冷卻暗號」：起爭執時先各自離場 20 分鐘，等語氣降溫再只針對單一事件找解法。`
      : hasZhiFriction
      ? `日支【${dayZhiPair}】逢${branchDetail.type}，先把期待、帳目與行程寫清楚，爭執時只處理當下這一件事。`
      : synAspects.some((s) => s.nature === "張力")
      ? `面對比較盤張力相位（${synAspects.find((s) => s.nature === "張力")?.planetA}×${synAspects.find((s) => s.nature === "張力")?.planetB}），記得先接住對方情緒再討論對錯。`
      : `維持「7 成共同目標＋3 成各自獨處空間」的黃金比例，讓這段「${archetypeEntry.relationTag}」關係長久保鮮。`,
  ];

  // 8. East-West Synthesis (Convergence vs Contradiction Growth — Brand Core!)
  const eastScore = Math.round(elementComplementScore * 0.45 + pillarHarmonyScore * 0.3 + ziweiScore * 0.25);
  const westScore = clampedSynScore;
  const ewGap = Math.abs(eastScore - westScore);
  const alignmentLevel: "高度同頻" | "互補交錯" | "張力修煉" =
    ewGap <= 10 && eastScore >= 70 && westScore >= 70
      ? "高度同頻"
      : ewGap <= 15
      ? "互補交錯"
      : "張力修煉";

  const eastLuNote =
    abLu && baLu
      ? `，且雙向化祿互入【${abLu.palace}／${baLu.palace}】`
      : abLu
      ? `，且甲飛乙化祿入【${abLu.palace}】`
      : baLu
      ? `，且乙飛甲化祿入【${baLu.palace}】`
      : "";
  const eastVerdict = `東方八字×紫微綜合 ${eastScore} 分：五行【${a.dayMaster.element}×${b.dayMaster.element}】呈「${archetypeEntry.title}」，${dayZhiRelation}${eastLuNote}。`;
  const westVerdict =
    synAspects.length > 0
      ? `西方七星比較盤 ${westScore} 分：偵測到 ${synAspects.length} 組緊密相位，以「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}」主導外顯互動節奏。`
      : `西方七星比較盤 ${westScore} 分：太陽${ncA.sunSign}/${ncB.sunSign}、月亮${ncA.moonSign}/${ncB.moonSign} 呈獨立清爽格局，較少情緒糾纏。`;

  const convergence = composeCompatConvergence({
    seedKey: compatSeedKey,
    alignmentLevel,
    eastScore,
    westScore,
    eastWestTheme: archetypeEntry.eastWestTheme,
    archetypeTitle: archetypeEntry.title,
  });

  const tensionAsp = synAspects.find((s) => s.nature === "張力");
  const contradictionGrowth =
    tensionAsp && primaryJi
      ? `核心修煉題：東方紫微${primaryJiLabel}，西方比較盤同步點出【甲${tensionAsp.planetA}×乙${tensionAsp.planetB} ${tensionAsp.type}】張力——這代表雙方最在意也最怕受傷的區域重合，練習「不猜心、不冷戰、直接說需求」就能把阻力翻成深度信任。`
      : hasZhiClash
      ? `核心修煉題：日支【${dayZhiPair}】六沖提醒生活與節奏差異，但這正幫彼此補足原廠盲點——${archetypeEntry.eastWestTheme}`
      : hasZhiFriction
      ? `核心修煉題：日支【${dayZhiPair}】逢${branchDetail.tag}，提醒把期待與分工講白——${archetypeEntry.eastWestTheme}`
      : `核心修煉題：${archetypeEntry.eastWestTheme}`;

  // 9. Build 3 Genuinely Distinct Lens Profiles (all / romance / business)
  const romanceAspects = synAspects.filter((s) => s.domain === "romance" || s.domain === "both");
  const businessAspects = synAspects.filter((s) => s.domain === "business" || s.domain === "both");

  const ziweiLoveScore = clampDim(58 + (flyAB.hits.love + flyBA.hits.love) * 1.1 + (flyAB.hits.emotion + flyBA.hits.emotion) * 0.9);
  const westRomanceScore = clampDim(
    58 +
      romanceAspects.reduce((acc, s) => acc + (s.nature === "張力" ? -6.5 : 4.5), 0)
  );
  const romanceScore = clampDim(
    attractionScore * 0.28 +
      emotionScore * 0.30 +
      longevityScore * 0.16 +
      ziweiLoveScore * 0.14 +
      westRomanceScore * 0.12
  );

  const ziweiBizScore = clampDim(58 + (flyAB.hits.career + flyBA.hits.career) * 1.1 + (flyAB.hits.wealth + flyBA.hits.wealth) * 1.0);
  const westBizScore = clampDim(
    58 +
      businessAspects.reduce((acc, s) => acc + (s.nature === "張力" ? -6.5 : 4.5), 0)
  );
  const businessScore = clampDim(
    careerScore * 0.32 +
      wealthScore * 0.28 +
      elementComplementScore * 0.16 +
      ziweiBizScore * 0.14 +
      westBizScore * 0.10
  );

  const romanceHighlights: string[] = [];
  if (hasGanCombo) romanceHighlights.push(`日干【${dayGanPair}】五合：${ganCombos[dayGanPair]}`);
  if (branchDetail.type === "六合" || branchDetail.type === "三合") {
    romanceHighlights.push(`夫妻宮【${dayZhiPair}】${branchDetail.tag}：${branchDetail.romance}`);
  }
  const loveFly = [...flyAB.entries, ...flyBA.entries].find(
    (e) => (e.siHua === "化祿" || e.siHua === "化科") && ["夫妻", "福德", "子女", "命宮", "田宅"].some((k) => e.palace.includes(k))
  );
  if (loveFly) {
    romanceHighlights.push(`紫微【${loveFly.siHua}・${loveFly.star}】入【${loveFly.palace}】：${loveFly.reading}`);
  }
  const topRomAsp = romanceAspects.find((s) => s.nature !== "張力");
  if (topRomAsp) {
    romanceHighlights.push(`西洋【甲${topRomAsp.planetA}×乙${topRomAsp.planetB} ${topRomAsp.type}】：${topRomAsp.meaning}`);
  }
  if (romanceHighlights.length === 0) {
    romanceHighlights.push(`雙方呈「${archetypeEntry.romanceHeadline}」，月亮${ncA.moonSign}與月亮${ncB.moonSign}透過穩定陪伴累積安全感。`);
  }

  const romanceCautions: string[] = [];
  if (hasZhiFriction) {
    romanceCautions.push(`夫妻宮【${dayZhiPair}】${branchDetail.tag}：${branchDetail.romance}`);
  }
  const loveJi = [...flyAB.entries, ...flyBA.entries].find(
    (e) => e.siHua === "化忌" && ["夫妻", "福德", "子女", "田宅", "疾厄"].some((k) => e.palace.includes(k))
  );
  if (loveJi) {
    romanceCautions.push(`紫微化忌（${loveJi.star}）落【${loveJi.palace}】：${loveJi.reading}`);
  }
  const tensionRomAsp = romanceAspects.find((s) => s.nature === "張力");
  if (tensionRomAsp) {
    romanceCautions.push(`西洋親密張力【甲${tensionRomAsp.planetA}×乙${tensionRomAsp.planetB} ${tensionRomAsp.type}】：${tensionRomAsp.meaning}`);
  }
  if (romanceCautions.length === 0) {
    romanceCautions.push(`甲方地雷：${stemTraitA.blindSpot}；乙方地雷：${stemTraitB.blindSpot}。`);
  }

  const businessHighlights: string[] = [];
  if (aFeedsB === "補喜用") {
    businessHighlights.push(`甲方最旺【${aTopEl}】氣直補乙方喜用神，合作時甲方能為乙方補齊關鍵資源與破局決策。`);
  }
  if (bFeedsA === "補喜用") {
    businessHighlights.push(`乙方最旺【${bTopEl}】氣直補甲方喜用神，乙方是能幫你把想法變現或守住現金流的實戰貴人。`);
  }
  if (branchDetail.type === "六合" || branchDetail.type === "三合") {
    businessHighlights.push(`地支【${dayZhiPair}】${branchDetail.tag}：${branchDetail.business}`);
  }
  const bizFly = [...flyAB.entries, ...flyBA.entries].find(
    (e) => (e.siHua === "化祿" || e.siHua === "化權" || e.siHua === "化科") && ["官祿", "財帛", "遷移", "僕役", "交友", "兄弟"].some((k) => e.palace.includes(k))
  );
  if (bizFly) {
    businessHighlights.push(`紫微【${bizFly.siHua}・${bizFly.star}】入【${bizFly.palace}】：${bizFly.businessTip || bizFly.reading}`);
  }
  const topBizAsp = businessAspects.find((s) => s.nature !== "張力");
  if (topBizAsp) {
    businessHighlights.push(`西洋商務相位【甲${topBizAsp.planetA}×乙${topBizAsp.planetB} ${topBizAsp.type}】：${topBizAsp.meaning}`);
  }
  if (businessHighlights.length === 0) {
    businessHighlights.push(`商業分工定位清晰：甲方【${stemTraitA.businessRole}】搭配乙方【${stemTraitB.businessRole}】，各守專業主場效率最高。`);
  }

  const businessCautions: string[] = [];
  if (aFeedsB === "偏忌神" || bFeedsA === "偏忌神") {
    businessCautions.push(`五行存在偏忌神壓力流向，切忌「口頭合夥」或混用私人帳戶，所有授權與支出上限須白紙黑字。`);
  }
  if (hasZhiFriction) {
    businessCautions.push(`地支【${dayZhiPair}】${branchDetail.tag}：${branchDetail.business}`);
  }
  const bizJi = [...flyAB.entries, ...flyBA.entries].find(
    (e) => e.siHua === "化忌" && ["官祿", "財帛", "兄弟", "僕役", "交友", "遷移"].some((k) => e.palace.includes(k))
  );
  if (bizJi) {
    businessCautions.push(`紫微化忌（${bizJi.star}）落【${bizJi.palace}】：${bizJi.businessTip || bizJi.reading}`);
  }
  const tensionBizAsp = businessAspects.find((s) => s.nature === "張力");
  if (tensionBizAsp) {
    businessCautions.push(`西洋商務張力【甲${tensionBizAsp.planetA}×乙${tensionBizAsp.planetB} ${tensionBizAsp.type}】：${tensionBizAsp.meaning}`);
  }
  if (businessCautions.length === 0) {
    businessCautions.push(`合夥盲點提醒：甲方易犯「${stemTraitA.blindSpot}」，乙方易犯「${stemTraitB.blindSpot}」，建議設立月度財報與 KPI 覆盤。`);
  }

  const topSynNote =
    synAspects.length > 0
      ? `西洋比較盤以「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}」最為醒目，`
      : `西洋比較盤星體分布各自獨立流暢，`;
  const ziweiAnchor = abLu
    ? `紫微甲飛乙化祿落入【${abLu.palace}】替關係注入天然好感，`
    : baLu
    ? `紫微乙飛甲化祿落入【${baLu.palace}】帶來溫暖支撐，`
    : "";
  const classicalRationale = buildCompatClassicalRationale({
    dayGanRelation,
    branchType: branchDetail.type,
    hasLu: Boolean(abLu || baLu),
    luPalace: abLu?.palace || baLu?.palace,
    hasJi: Boolean(abJi || baJi),
    jiPalace: abJi?.palace || baJi?.palace,
    topSynAspectLabel: synAspects[0]
      ? `甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}`
      : undefined,
  });
  const overallAdvice = composeCompatVerdictVariants({
    seedKey: `${compatSeedKey}|overall`,
    mode: "overall",
    score,
    grade,
    title: archetypeEntry.title,
    leadContext: `你們屬於「${archetypeEntry.title}（${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title} × ${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}）」組合。${ziweiAnchor}${topSynNote}`,
  });

  const sameDayGan = a.dayMaster.gan === b.dayMaster.gan;
  const pairShortLabel = `${a.dayMaster.gan}${a.dayMaster.element} × ${b.dayMaster.gan}${b.dayMaster.element}・${archetypeEntry.title.split("・")[0]}`;
  const chemPool = [archetypeEntry.chemistryStory, ...(archetypeEntry.chemistryStoryVariants || [])];
  const selectedChemistryStory = pickByFingerprint(compatSeedKey, "compat-chem-story", chemPool);
  const allProse = composeCompatLensProseParts({
    fingerprint: `${compatSeedKey}|all`,
    lens: "all",
    pairLabel: pairShortLabel,
    factLine: `${selectedChemistryStory}`,
    detail: sameDayGan
      ? `甲乙雙方同屬【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】同氣日主，底層思維與行事節奏天然貼近`
      : `甲方為【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】，乙方為【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】`,
  });
  const romanceProse = composeCompatLensProseParts({
    fingerprint: `${compatSeedKey}|romance`,
    lens: "romance",
    pairLabel: pairShortLabel,
    factLine: sameDayGan
      ? `雙方同屬【${a.dayMaster.gan}${a.dayMaster.element}】${stemTraitA.romanceRole}，彼此一眼就懂對方的堅持與軟肋，但遇到原則題也容易同時硬碰硬`
      : `甲方【${a.dayMaster.gan}${a.dayMaster.element}】屬於${stemTraitA.romanceRole}，乙方【${b.dayMaster.gan}${b.dayMaster.element}】屬於${stemTraitB.romanceRole}`,
    detail: `雙方月亮落在${ncA.moonSign}與${ncB.moonSign}，${branchDetail.romance}`,
  });
  const businessProse = composeCompatLensProseParts({
    fingerprint: `${compatSeedKey}|business`,
    lens: "business",
    pairLabel: pairShortLabel,
    factLine: sameDayGan
      ? `雙方同具【${a.dayMaster.gan}${a.dayMaster.element}】「${stemTraitA.businessRole}」特質（優勢：${stemTraitA.businessEdge}），合作最關鍵的是主動切出不重疊的負責版圖`
      : `甲方【${a.dayMaster.gan}${a.dayMaster.element}】適合擔任「${stemTraitA.businessRole}」（優勢：${stemTraitA.businessEdge}），乙方【${b.dayMaster.gan}${b.dayMaster.element}】適合擔任「${stemTraitB.businessRole}」（優勢：${stemTraitB.businessEdge}）`,
    detail: branchDetail.business,
  });

  const { romanceRule3, businessRule3 } = composeCompatActionRuleEndings({
    seedKey: compatSeedKey,
    dayZhiPair,
    branchType: branchDetail.type,
    hasZhiClash,
    hasZhiFriction,
    elA: a.dayMaster.element,
    elB: b.dayMaster.element,
    businessScore,
    aFeedsB,
    bFeedsA,
  });

  const lensProfiles: Record<CompatibilityLensId, CompatibilityLensProfile> = {
    all: {
      id: "all",
      label: "全維度總評",
      score,
      grade,
      roleTag: archetypeEntry.relationTag,
      headline: archetypeEntry.title,
      narrative: allProse.fullText,
      classicalProse: {
        canon: allProse.canon,
        citation: "《三命通會》合盤參照",
        bridge: allProse.bridge,
        action: allProse.action,
        fallbackText: allProse.fullText,
      },
      roleSplit: {
        aRole: `${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}`,
        bRole: `${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}`,
        synergyFormula: `${archetypeEntry.subtitle}`,
      },
      cards: [
        { title: "感情互動與親密升溫", tone: "cinnabar", body: archetypeEntry.romanceScript },
        { title: "事業合夥與分工建議", tone: "gold", body: archetypeEntry.businessScript },
        { title: "財務觀念與共同理財", tone: "jade", body: archetypeEntry.moneyScript },
        { title: "吵架降溫與修復暗號", tone: "indigo", body: archetypeEntry.conflictResetScript },
        { title: `人類圖合盤連線（${hdComposite.definitionProfile.ratioKey}）`, tone: "indigo", body: `${hdComposite.overallSummary} ${hdComposite.classicalNote}` },
        { title: "專業理法與典籍緣故", tone: "gold", body: classicalRationale },
      ],
      actionRules,
      highlights,
      cautions,
      summaryVerdict: overallAdvice,
      priorityDimensionIds: ["attraction", "emotion", "career", "wealth", "longevity"],
      spotlightPalaces: ["命宮", "夫妻", "財帛", "官祿", "福德"],
      spotlightPlanets: ["太陽", "月亮", "金星", "火星", "水星", "木星", "土星"],
    },
    romance: {
      id: "romance",
      label: "伴侶感情模式",
      score: romanceScore,
      grade: gradeFromScore(romanceScore),
      roleTag: `伴侶默契・${branchDetail.type === "六合" ? "夫妻宮六合" : hasZhiFriction ? "節奏磨合型" : archetypeEntry.relationTag}`,
      headline: archetypeEntry.romanceHeadline,
      narrative: romanceProse.fullText,
      classicalProse: {
        canon: romanceProse.canon,
        citation: "《三命通會》× 夫妻宮合參",
        bridge: romanceProse.bridge,
        action: romanceProse.action,
        fallbackText: romanceProse.fullText,
      },
      roleSplit: {
        aRole: stemTraitA.romanceRole,
        bRole: stemTraitB.romanceRole,
        synergyFormula: `甲方最吃「${stemTraitA.romanceNeed}」；乙方最吃「${stemTraitB.romanceNeed}」。`,
      },
      cards: [
        {
          title: "親密升溫與心動維持",
          tone: "cinnabar",
          body: `${archetypeEntry.romanceScript}${topRomAsp ? ` 加上比較盤【甲${topRomAsp.planetA}×乙${topRomAsp.planetB} ${topRomAsp.type}】助攻，特別適合用共同體驗放大心動感。` : ""}`,
        },
        {
          title: "情緒安全與依附需求",
          tone: "indigo",
          body: `月亮${ncA.moonSign}（甲）遇上月亮${ncB.moonSign}（乙）：${stemTraitA.romanceNeed}；而對方的核心安全感密碼是「${stemTraitB.romanceNeed}」。`,
        },
        {
          title: `人類圖電磁與妥協通道（${hdComposite.definitionProfile.ratioKey}）`,
          tone: "jade",
          body: hdComposite.romanceSummary,
        },
        {
          title: "同居生活與日常公約",
          tone: "jade",
          body: `${archetypeEntry.cohabitationScript}（日支夫妻宮判讀：${branchDetail.romance}）`,
        },
        {
          title: "吵架熔斷與修復暗號",
          tone: "gold",
          body: archetypeEntry.conflictResetScript,
        },
      ],
      actionRules: [
        `記住彼此的安全感開關：安撫甲方時優先照顧「${stemTraitA.romanceNeed.slice(0, 22)}」，安撫乙方時優先給予「${stemTraitB.romanceNeed.slice(0, 22)}」。`,
        loveJi
          ? `紫微情感地雷在【${loveJi.palace}】（${loveJi.star}化忌）：遇到這類議題絕不冷戰試探，24 小時內溫和把真實感受講出來就能解套。`
          : `每週保留一次「不聊工作與帳單」的專屬約會夜，讓 ${a.dayMaster.element}×${b.dayMaster.element} 的熱度維持在線。`,
        romanceRule3,
      ],
      highlights: romanceHighlights,
      cautions: romanceCautions,
      summaryVerdict: composeCompatVerdictVariants({
        seedKey: `${compatSeedKey}|romance`,
        mode: "romance",
        score: romanceScore,
        grade: gradeFromScore(romanceScore),
        title: archetypeEntry.romanceHeadline,
        leadContext: loveFly ? `紫微【${loveFly.siHua}】落入【${loveFly.palace}】為感情注入長效甜度，` : "",
      }),
      priorityDimensionIds: ["attraction", "emotion", "longevity", "wealth", "career"],
      spotlightPalaces: ["夫妻", "福德", "子女", "田宅", "命宮"],
      spotlightPlanets: ["月亮", "金星", "火星", "太陽"],
    },
    business: {
      id: "business",
      label: "事業合夥模式",
      score: businessScore,
      grade: gradeFromScore(businessScore),
      roleTag: `合夥分工・${aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向帶財" : businessScore >= 78 ? "高戰力拍檔" : "需明確權責"}`,
      headline: archetypeEntry.businessHeadline,
      narrative: businessProse.fullText,
      classicalProse: {
        canon: businessProse.canon,
        citation: "《三命通會》× 財官分工參照",
        bridge: businessProse.bridge,
        action: businessProse.action,
        fallbackText: businessProse.fullText,
      },
      roleSplit: {
        aRole: `${stemTraitA.businessRole}（${stemTraitA.businessEdge}）`,
        bRole: `${stemTraitB.businessRole}（${stemTraitB.businessEdge}）`,
        synergyFormula: `${aFeedsB === "補喜用" ? `甲旺${aTopEl}直接補益乙方財運決策` : bFeedsA === "補喜用" ? `乙旺${bTopEl}直接補益甲方變現與穩定度` : `以「前端開拓 × 後端控管」雙軌互補，避免同領域搶拍板權`}。`,
      },
      cards: [
        {
          title: "商業分工與決策權責",
          tone: "gold",
          body: `${archetypeEntry.businessScript}${abQuan ? ` 紫微甲飛乙化權（${abQuan.star}）入【${abQuan.palace}】，該領域適合由甲方主導節奏。` : ""}`,
        },
        {
          title: "股權配置與分潤機制",
          tone: "jade",
          body: `${archetypeEntry.businessEquityScript}${baKe ? ` 加上乙飛甲化科（${baKe.star}）入【${baKe.palace}】，合作重信用與專業口碑。` : ""}`,
        },
        {
          title: "溝通效率與資金流控管",
          tone: "indigo",
          body: `${archetypeEntry.moneyScript}${topBizAsp ? ` 西洋比較盤【甲${topBizAsp.planetA}×乙${topBizAsp.planetB} ${topBizAsp.type}】進一步強化你們在策略與資源上的對齊。` : ""}`,
        },
        {
          title: `人類圖合夥能量連線（${hdComposite.definitionProfile.ratioKey}）`,
          tone: "indigo",
          body: hdComposite.businessSummary,
        },
        {
          title: "合夥地雷與防火牆條款",
          tone: "cinnabar",
          body: `${archetypeEntry.businessRiskScript}（雙方盲點：甲「${stemTraitA.blindSpot}」、乙「${stemTraitB.blindSpot}」。）`,
        },
      ],
      actionRules: [
        `立清「單一最終拍板人」：由甲方掌管【${stemTraitA.businessRole.split(" / ")[0]}】拍板權，乙方掌管【${stemTraitB.businessRole.split(" / ")[0]}】拍板權，絕不互相越權微管理。`,
        bizJi
          ? `紫微商業風險點在【${bizJi.palace}】（${bizJi.star}化忌）：涉及此環節的預算、合約與分潤必須全面書面化並設雙簽門檻。`
          : `建立「每月 1 號財報＋現金流警戒線」會議，用客觀數據取代感覺決策，徹底避免合夥心結。`,
        businessRule3,
      ],
      highlights: businessHighlights,
      cautions: businessCautions,
      summaryVerdict: composeCompatVerdictVariants({
        seedKey: `${compatSeedKey}|business`,
        mode: "business",
        score: businessScore,
        grade: gradeFromScore(businessScore),
        title: archetypeEntry.businessHeadline,
        leadContext: aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向五行互補喜用屬罕見的雙向帶財結構，" : "",
      }),
      priorityDimensionIds: ["career", "wealth", "longevity", "attraction", "emotion"],
      spotlightPalaces: ["官祿", "財帛", "遷移", "僕役", "交友", "兄弟"],
      spotlightPlanets: ["太陽", "水星", "木星", "土星", "火星"],
    },
  };

  // 10. NEW FEATURE: 3-Year Shared Annual Transit & Dual-Luck Synchrony Forecast
  const baseYear = resolvedA.targetYear || new Date().getFullYear();
  const sharedYears = [baseYear, baseYear + 1, baseYear + 2].map((yr, yearIdx) => {
    const gz = getYearGanZhi(yr);
    const resA = scorePersonAnnualYear(a, gz.gan, gz.zhi);
    const resB = scorePersonAnnualYear(b, gz.gan, gz.zhi);
    const avg = Math.round((resA.score + resB.score) / 2);
    const gap = Math.abs(resA.score - resB.score);
    const synchronyScore = Math.min(96, Math.max(30, Math.round(avg - gap * 0.25)));

    let phase: "雙雙順風期" | "一攻一守互補期" | "共同承壓磨合期" | "平穩深耕期";
    if (resA.score >= 68 && resB.score >= 68) {
      phase = "雙雙順風期";
    } else if (resA.score <= 54 && resB.score <= 54) {
      phase = "共同承壓磨合期";
    } else if (gap >= 14) {
      phase = "一攻一守互補期";
    } else {
      phase = "平穩深耕期";
    }
    const leader: "甲方" | "乙方" = resA.score >= resB.score ? "甲方" : "乙方";
    const supporter: "甲方" | "乙方" = resA.score >= resB.score ? "乙方" : "甲方";
    const milestoneGuidance = composeSharedAnnualGuidance({
      seedKey: compatSeedKey,
      year: yr,
      ganZhi: gz.ganZhi,
      yearElement: gz.element,
      yearIdx,
      phase,
      leader,
      supporter,
    });

    return {
      year: yr,
      ganZhi: gz.ganZhi,
      yearElement: gz.element,
      aScore: resA.score,
      bScore: resB.score,
      synchronyScore,
      phase,
      aTag: resA.tag,
      bTag: resB.tag,
      milestoneGuidance,
    };
  });
  const bestWindow = [...sharedYears].sort((x, y) => y.synchronyScore - x.synchronyScore)[0];
  const sharedAnnualForecast: NonNullable<CompatibilityResult["sharedAnnualForecast"]> = {
    baseYear,
    years: sharedYears,
    bestWindowYear: bestWindow.year,
    summary: `未來三年（${baseYear}–${baseYear + 2}）以 ${bestWindow.year} ${bestWindow.ganZhi}年雙人共運同步度最高（${bestWindow.synchronyScore} 分・${bestWindow.phase}），最適合作為共同推進關鍵里程碑的黃金窗口。`,
  };

  // 11. NEW FEATURE: Composite Midpoint Profile (Western Composite Sun/Moon/Venus + Joint Five-Element Shared Lucky Element)
  const getPlanetLon = (chart: typeof ncA, key: string): number =>
    chart.planets.find((p) => p.key.toLowerCase() === key.toLowerCase())?.longitude ?? 0;
  const compSunSign = signFromDeg(circularMidpointDeg(getPlanetLon(ncA, "Sun"), getPlanetLon(ncB, "Sun")));
  const compMoonSign = signFromDeg(circularMidpointDeg(getPlanetLon(ncA, "Moon"), getPlanetLon(ncB, "Moon")));
  const compVenusSign = signFromDeg(circularMidpointDeg(getPlanetLon(ncA, "Venus"), getPlanetLon(ncB, "Venus")));

  const ALL_ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];
  const rawJointWeights = Object.fromEntries(
    ALL_ELEMENTS.map((el) => [el, (a.elements[el]?.pct || 0) + (b.elements[el]?.pct || 0)])
  ) as Record<ElementName, number>;
  const jointElements = normalizePctTo100(rawJointWeights, ALL_ELEMENTS);

  const sharedXiOverlap = a.dayMaster.xiYong
    .filter((el) => b.dayMaster.xiYong.includes(el))
    .sort((x, y) => jointElements[x] - jointElements[y] || ALL_ELEMENTS.indexOf(x) - ALL_ELEMENTS.indexOf(y));
  const weakestJointEl = [...ALL_ELEMENTS].sort((x, y) => jointElements[x] - jointElements[y])[0];
  let sharedLuckyElement: ElementName;
  let sharedLuckyReason: string;
  if (sharedXiOverlap.length > 0) {
    sharedLuckyElement = sharedXiOverlap[0];
    sharedLuckyReason = `【${sharedLuckyElement}】行同時落在甲乙雙方的八字喜用神交集（共同比重 ${jointElements[sharedLuckyElement]}%），一起補這個元素能同步拉抬兩人運勢。`;
  } else if (ELEMENT_CONTROLS[aTopEl] === bTopEl) {
    sharedLuckyElement = ELEMENT_PRODUCES[aTopEl];
    sharedLuckyReason = `雙方最旺氣場呈【${aTopEl}克${bTopEl}】，引入通關用神【${sharedLuckyElement}】行（${aTopEl}生${sharedLuckyElement}、${sharedLuckyElement}生${bTopEl}）可把張力化為順流助力。`;
  } else if (ELEMENT_CONTROLS[bTopEl] === aTopEl) {
    sharedLuckyElement = ELEMENT_PRODUCES[bTopEl];
    sharedLuckyReason = `雙方最旺氣場呈【${bTopEl}克${aTopEl}】，引入通關用神【${sharedLuckyElement}】行（${bTopEl}生${sharedLuckyElement}、${sharedLuckyElement}生${aTopEl}）可自然潤滑互動。`;
  } else {
    sharedLuckyElement = weakestJointEl;
    sharedLuckyReason = `雙人原局五行加總以【${sharedLuckyElement}】行最稀缺（僅 ${jointElements[sharedLuckyElement]}%），共同環境補入此元素最能平衡兩人磁場。`;
  }
  const luckyMeta = SHARED_LUCKY_ELEMENT_META[sharedLuckyElement];

  const compositeProfile: NonNullable<CompatibilityResult["compositeProfile"]> = {
    compositeSunSign: compSunSign,
    compositeMoonSign: compMoonSign,
    compositeVenusSign: compVenusSign,
    compositeSunTheme: COMPOSITE_SUN_SIGN_THEMES[compSunSign] || COMPOSITE_SUN_SIGN_THEMES["天秤座"],
    compositeMoonTheme: COMPOSITE_MOON_SIGN_THEMES[compMoonSign] || COMPOSITE_MOON_SIGN_THEMES["巨蟹座"],
    compositeVenusTheme: COMPOSITE_VENUS_SIGN_THEMES[compVenusSign] || COMPOSITE_VENUS_SIGN_THEMES["金牛座"],
    jointElements,
    sharedLuckyElement,
    sharedLuckyReason,
    sharedLuckyPalette: luckyMeta.palette,
    sharedLuckyDirection: luckyMeta.direction,
    sharedLuckyActivity: luckyMeta.activity,
  };

  const timePrecision: NonNullable<CompatibilityResult["timePrecision"]> = {
    aUnknownTime,
    bUnknownTime,
    note: hasUnknownTime
      ? `${aUnknownTime && bUnknownTime ? "甲乙雙方" : aUnknownTime ? "甲方" : "乙方"}目前為「時辰未知（三柱模式）」，系統已自動對紫微命宮互飛與月亮相位套用保守折衷權重；八字日柱、五行互補與太陽／金火木土相位仍維持高精度。`
      : undefined,
  };

  const westernSummary =
    synAspects.length > 0
      ? `跨太陽、月亮、水星、金星、火星、木星、土星共偵測到 ${synAspects.length} 組核心相位，其中「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}（容許度 ${synAspects[0].orb}°）」影響力最深——${synAspects[0].meaning}`
      : `雙方太陽與月亮落在 ${ncA.sunSign}/${ncA.moonSign} 與 ${ncB.sunSign}/${ncB.moonSign}，七大核心行星呈獨立流暢分布、較少劇烈情緒拉扯，適合靠共同目標累積深層信任。`;

  return {
    score,
    grade,
    personA: {
      dayMaster: a.dayMaster.gan,
      element: a.dayMaster.element,
      xiYong: a.dayMaster.xiYong,
      topElement: aTopEl,
      dayBranch: dayZhiA,
      stemPersona: stemTraitA.title,
    },
    personB: {
      dayMaster: b.dayMaster.gan,
      element: b.dayMaster.element,
      xiYong: b.dayMaster.xiYong,
      topElement: bTopEl,
      dayBranch: dayZhiB,
      stemPersona: stemTraitB.title,
    },
    highlights,
    cautions,
    elementComplementScore,
    pillarHarmonyScore,
    archetype: {
      title: archetypeEntry.title,
      subtitle: archetypeEntry.subtitle,
      relationTag: archetypeEntry.relationTag,
      chemistryStory: selectedChemistryStory,
    },
    fiveDimensions,
    deepPlaybook: {
      romance: archetypeEntry.romanceScript,
      business: archetypeEntry.businessScript,
      money: archetypeEntry.moneyScript,
      conflictReset: archetypeEntry.conflictResetScript,
      actionRules,
    },
    lensProfiles,
    eastWestSynthesis: {
      alignmentLevel,
      eastScore,
      westScore,
      eastVerdict,
      westVerdict,
      convergence,
      contradictionGrowth,
    },
    baziDetails: {
      dayGanRelation,
      dayZhiRelation,
      dayZhiDetail: `${branchDetail.romance} 商業合作面：${branchDetail.business}`,
      aFeedsB,
      bFeedsA,
    },
    ziweiMutualSiHua: {
      aMingStars,
      bMingStars,
      aToB: flyAB.notes,
      bToA: flyBA.notes,
      aToBEntries: flyAB.entries,
      bToAEntries: flyBA.entries,
      score: ziweiScore,
    },
    westernSynastry: {
      aSunMoon: `太陽${ncA.sunSign}・月亮${ncA.moonSign}`,
      bSunMoon: `太陽${ncB.sunSign}・月亮${ncB.moonSign}`,
      aspects: synAspects.slice(0, 10),
      score: clampedSynScore,
      summary: westernSummary,
    },
    timePrecision,
    sharedAnnualForecast,
    compositeProfile,
    overallAdvice,
  };
}
