/**
 * 西洋古典占星進階典籍資料庫：
 * 1. Dorotheus of Sidon《Carmen Astrologicum（占星五書）》三分性主星三時期人生劇本（DORO-01..DORO-04）
 * 2. William Lilly《Christian Astrology（1647）》核心宮主星飛宮事件鏈（LILLY-01..LILLY-12）
 * 3. Guido Bonatti《Liber Astronomiae》6 條實戰判斷格言（BONATTI-01..BONATTI-06）
 * 4. J. M. Ashmand《Tetrabiblos》（1822）與 Lilly 行星狀態補篇（PTOLEMY-CA / LILLY-CA）
 *
 * 消費者文案為公版原典的自行繁體轉寫，不沿用近現代版權譯本。
 */

import type { NatalChartResult } from "../types";

export interface DorotheusTriplicityRule {
  ruleId: string;
  element: "火象" | "土象" | "風象" | "水象";
  signs: string[];
  dayRulers: [string, string, string]; // [Early 0-30, Middle 30-55, Late 55+]
  nightRulers: [string, string, string];
  classicalMeaning: string;
}

export interface LillyHouseRulerChain {
  ruleId: string;
  sourceHouse: number;
  targetHouse: number;
  title: string;
  classicalVerdict: string;
  modernGuidance: string;
}

export interface BonattiConsideration {
  ruleId: string;
  latinTitle: string;
  titleZh: string;
  principle: string;
  modernApplication: string;
}

export interface DorotheusLillyAuditResult {
  isDayChart: boolean;
  sectLightLabel: string;
  triplicityElement: DorotheusTriplicityRule["element"];
  stages: Array<{
    stageLabel: string;
    ageRange: string;
    rulerKey: string;
    rulerZh: string;
    housePlaced: number | null;
    signPlaced: string | null;
    note: string;
  }>;
  flyingChains: LillyHouseRulerChain[];
  bonattiNote: BonattiConsideration;
  summary: string;
}

const PLANET_ZH: Record<string, string> = {
  sun: "太陽",
  moon: "月亮",
  mercury: "水星",
  venus: "金星",
  mars: "火星",
  jupiter: "木星",
  saturn: "土星",
};

const SIGN_ORDER = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
];

// Classical 7-planet traditional rulers (0=Aries..11=Pisces)
const CLASSICAL_SIGN_RULER = [
  "mars", "venus", "mercury", "moon", "sun", "mercury",
  "venus", "mars", "jupiter", "saturn", "saturn", "jupiter",
] as const;

export const DOROTHEUS_TRIPLICITY_4_DB: DorotheusTriplicityRule[] = [
  {
    ruleId: "DORO-01",
    element: "火象",
    signs: ["牡羊座", "獅子座", "射手座"],
    dayRulers: ["sun", "jupiter", "saturn"],
    nightRulers: ["jupiter", "sun", "saturn"],
    classicalMeaning: "火象三分性主星由太陽、木星與土星接力，人生呈現「開創展現 → 視野擴張 → 制度沉澱」的烈焰弧線。依據：《占星五書・三分性主星》；晝夜次序參照古典三分法自行轉寫。",
  },
  {
    ruleId: "DORO-02",
    element: "土象",
    signs: ["金牛座", "處女座", "摩羯座"],
    dayRulers: ["venus", "moon", "mars"],
    nightRulers: ["moon", "venus", "mars"],
    classicalMeaning: "土象三分性由金星、月亮與火星接力，重視實質安全感與資源建設，晚年反而保有強烈行動與實業貫徹力。依據：《占星五書・三分性主星》",
  },
  {
    ruleId: "DORO-03",
    element: "風象",
    signs: ["雙子座", "天秤座", "水瓶座"],
    dayRulers: ["saturn", "mercury", "jupiter"],
    nightRulers: ["mercury", "saturn", "jupiter"],
    classicalMeaning: "風象三分性由土星、水星與木星接力，智識、人脈與思想結構隨年齡愈加宏闊，晚年多成智者與顧問。依據：《占星五書・三分性主星》",
  },
  {
    ruleId: "DORO-04",
    element: "水象",
    signs: ["巨蟹座", "天蠍座", "雙魚座"],
    dayRulers: ["venus", "mars", "moon"],
    nightRulers: ["mars", "venus", "moon"],
    classicalMeaning: "水象三分性由金星、火星與月亮接力，情感深度與意志歷練交織，最終歸於內在澄明與深層滋養。依據：《占星五書・三分性主星》",
  },
];

export const LILLY_HOUSE_RULER_12_DB: LillyHouseRulerChain[] = [
  {
    ruleId: "LILLY-01",
    sourceHouse: 1,
    targetHouse: 1,
    title: "命主星落第 1 宮（自力主導）",
    classicalVerdict: "命主守本宮，主意志獨立、命運主導權高度掌握在自己手中。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "不適合長期依附他人決策，建立個人品牌或獨立主導專案最能釋放潛能。",
  },
  {
    ruleId: "LILLY-02",
    sourceHouse: 1,
    targetHouse: 2,
    title: "命主星飛入第 2 宮（資源財帛導向）",
    classicalVerdict: "命主入財宮，一生重心與安全感緊扣實質資產、定價權與現金流。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "把個人專長直接商品化，明確的財務目標會成為你最強行動引擎。",
  },
  {
    ruleId: "LILLY-03",
    sourceHouse: 1,
    targetHouse: 10,
    title: "命主星飛入第 10 宮（事業名望導向）",
    classicalVerdict: "命主登中天官祿宮，天生具公開舞台企圖與社會影響力意識。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "勇於承擔可見度高的領導職或公開代表作，名譽與地位會自然牽動全局。",
  },
  {
    ruleId: "LILLY-04",
    sourceHouse: 1,
    targetHouse: 7,
    title: "命主星飛入第 7 宮（合夥伴侶共振）",
    classicalVerdict: "命主入合作與伴侶宮，關鍵轉折與成就高度連動於一對一盟友與伴侶。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "慎選核心合夥人與客戶群，高質量的一對一盟約能讓你事半功倍。",
  },
  {
    ruleId: "LILLY-05",
    sourceHouse: 10,
    targetHouse: 2,
    title: "事業主（10宮主）飛入第 2 宮（專業直接變現）",
    classicalVerdict: "官祿主入財帛宮，職位聲望與個人現金收入直接掛鉤，利金融與實業。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "適合績效導向、高單價顧問、金融與自主定價型事業，實力直接反映在報表。",
  },
  {
    ruleId: "LILLY-06",
    sourceHouse: 10,
    targetHouse: 10,
    title: "事業主（10宮主）守第 10 宮（天職權威）",
    classicalVerdict: "官祿主歸位，職業主軸清晰穩固，易在所屬行業建立權威地位。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "專注深耕主航道、累積公開頭銜與長期口碑，切忌頻繁轉換無關跑道。",
  },
  {
    ruleId: "LILLY-07",
    sourceHouse: 10,
    targetHouse: 11,
    title: "事業主（10宮主）飛入第 11 宮（社群與平台紅利）",
    classicalVerdict: "官祿主入福德社群宮，事業成長仰賴圈層網絡、平台生態與跨界盟友。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "積極經營高價值社群、產業聯盟與規模化平台產品，人脈槓桿效益極大。",
  },
  {
    ruleId: "LILLY-08",
    sourceHouse: 10,
    targetHouse: 9,
    title: "事業主（10宮主）飛入第 9 宮（跨境學術與出版）",
    classicalVerdict: "官祿主入遷移高教宮，利國際業務、高等教育、法律出版與思想傳播。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "把專業視野放大至國際市場、知識系統或高階教學，舞台遠大於本土。",
  },
  {
    ruleId: "LILLY-09",
    sourceHouse: 2,
    targetHouse: 10,
    title: "財帛主（2宮主）飛入第 10 宮（名望帶財）",
    classicalVerdict: "財星登官祿，收入來源高度受惠於職位晉升、專業背書與公眾信譽。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "先投資在專業資格、領導履歷與品牌信譽，高階溢價自然隨之而來。",
  },
  {
    ruleId: "LILLY-10",
    sourceHouse: 2,
    targetHouse: 11,
    title: "財帛主（2宮主）飛入第 11 宮（規模複利財）",
    classicalVerdict: "財宮主入十一宮利得之地，主透過團隊分潤、股權或規模化通路聚財。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "優先佈局可重複擴張的訂閱、通路或股權收益，而非單純出賣工時。",
  },
  {
    ruleId: "LILLY-11",
    sourceHouse: 7,
    targetHouse: 10,
    title: "伴侶合作主（7宮主）飛入第 10 宮（強強聯手）",
    classicalVerdict: "夫妻合作宮主登中天，伴侶或重要合作對象往往具備事業助力與社會地位。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "在職場與高端社群中容易遇見志同道合的夥伴，適合共同打造事業版圖。",
  },
  {
    ruleId: "LILLY-12",
    sourceHouse: 1,
    targetHouse: 9,
    title: "命主星飛入第 9 宮（遠行求道與宏觀視野）",
    classicalVerdict: "命主入第九宮，天生具哲思、跨文化適應力與終身學習動能。依據：《Christian Astrology・宮主星飛宮》",
    modernGuidance: "定期跨界學習、海外交流或系統化著述，能不斷刷新你的人生天花板。",
  },
];

export const BONATTI_6_CONSIDERATIONS_DB: BonattiConsideration[] = [
  {
    ruleId: "BONATTI-01",
    latinTitle: "Sect & Benefic Mitigation",
    titleZh: "晝夜分派與行星力道校準",
    principle: "晝生盤以木星為最強吉星、火星最具破壞力；夜生盤以金星為最強吉星、土星考驗最深。",
    modernApplication: "判讀本命與流年危機時，優先檢查與你晝夜派別相符的天然吉星是否形成解救相位。",
  },
  {
    ruleId: "BONATTI-02",
    latinTitle: "Combustion vs. Cazimi",
    titleZh: "焦傷（Combust）與日心加冕（Cazimi）",
    principle: "行星距太陽 8.5° 內多呈隱伏耗損，但若精準合日於 17′ 內則為日心加冕，能量極致昇華。",
    modernApplication: "焦傷之星宜轉向幕後深耕與長期蓄力，避免在未成熟前過度曝光透支。",
  },
  {
    ruleId: "BONATTI-03",
    latinTitle: "Translation of Light",
    titleZh: "光線傳遞（媒介促成）",
    principle: "當兩顆主力星未直接成相，第三顆快速星（如月亮或水星）依次觸碰兩者，即能充當橋樑促成其事。",
    modernApplication: "談判或專案卡關時，尋找具備雙方信任的第三媒介人往往比直接硬碰更有效。",
  },
  {
    ruleId: "BONATTI-04",
    latinTitle: "Void of Course Moon",
    titleZh: "月亮空亡（決策暫緩訊號）",
    principle: "月亮離開當前星座前不再與任何古典行星成主相位時，新啟動之事容易雷聲大雨點小。",
    modernApplication: "重要簽約與新事業發佈宜避開月亮空亡時段，改作盤點、修繕與內部整理。",
  },
  {
    ruleId: "BONATTI-05",
    latinTitle: "Reception Over Aspect",
    titleZh: "接納互容勝過單純吉相",
    principle: "即使兩星呈四分相（90°），只要彼此具備廟旺接納（Reception），張力反能化為高效率協作。",
    modernApplication: "不要害怕有摩擦的合作關係，只要雙方底層利益與資源互補，磨合後產出更高。",
  },
  {
    ruleId: "BONATTI-06",
    latinTitle: "Angular Strength Priority",
    titleZh: "角宮（1/4/7/10）優先顯化鐵律",
    principle: "落於角宮的行星行動力與人生可見度最高，續宮次之，果宮則偏重內在籌備與幕後影響。",
    modernApplication: "優先把精力投入角宮行星對應的事業、合作與個人主場，成果最容易被外界看見。",
  },
];

export interface ClassicalPlanetConditionCanon {
  ruleId: string;
  sourceBook: string;
  title: string;
  originalPrinciple: string;
  plainMeaning: string;
}

export const PTOLEMY_ASHMAND_CONDITION_DB: ClassicalPlanetConditionCanon[] = [
  { ruleId: "PTOLEMY-CA-01", sourceBook: "《四書・卷一》Ashmand 1822", title: "行星本質與晝夜", originalPrinciple: "The Sun is heating and drying; the Moon moistening; Saturn cooling; Jupiter tempering; Mars heating; Venus moistening; Mercury variable.", plainMeaning: "先辨行星本質與晝夜，再論廟旺，判斷才不會只看單一標籤。依據：《四書・卷一・行星性質》" },
  { ruleId: "PTOLEMY-CA-02", sourceBook: "《四書・卷一》Ashmand 1822", title: "廟旺與失勢落陷", originalPrinciple: "Houses and exaltations strengthen; the opposite places weaken a planet's proper virtue.", plainMeaning: "入廟入旺增力，失勢落陷減力，但仍須合看宮位與相位。依據：《四書・卷一・行星宮位》" },
  { ruleId: "PTOLEMY-CA-03", sourceBook: "《四書・卷一》Ashmand 1822", title: "相位與光線", originalPrinciple: "Application and separation of rays show whether a matter is coming on or passing away.", plainMeaning: "入相位看事情正在靠近，離相位看事情正在過去，時機判斷要看光線往來。依據：《四書・卷一・光線離合》" },
  { ruleId: "PTOLEMY-CA-04", sourceBook: "《四書・卷三》Ashmand 1822", title: "命主與氣質", originalPrinciple: "The lord of the nativity and the places of the luminaries describe the native's temperament.", plainMeaning: "命主星與日月所落，描述一個人的基本氣質與用力方向。依據：《四書・卷三・氣質》" },
];

export const LILLY_CONDITION_DB: ClassicalPlanetConditionCanon[] = [
  { ruleId: "LILLY-CA-01", sourceBook: "《Christian Astrology・1647》", title: "燃燒與日心", originalPrinciple: "A planet within eight degrees of the Sun is combust; within seventeen minutes, cazimi and fortified.", plainMeaning: "近日常被日光蓋過，宜轉入幕後深耕；極近合日則如被加冕，宜謹慎使用曝光。依據：《Christian Astrology・燃燒與日心》" },
  { ruleId: "LILLY-CA-02", sourceBook: "《Christian Astrology・1647》", title: "順行逆行與速度", originalPrinciple: "Direct and swift planets perform sooner; retrograde or slow planets delay and revisit.", plainMeaning: "順行且快的星推進較速；逆行或遲緩則事情反覆、需要重做。依據：《Christian Astrology・行星速度》" },
  { ruleId: "LILLY-CA-03", sourceBook: "《Christian Astrology・1647》", title: "接納勝過空有吉相", originalPrinciple: "A square with reception may perform more than a trine without reception.", plainMeaning: "有接納的緊張相位，往往比沒有接納的和諧相位更能把事情做成。依據：《Christian Astrology・論接納》" },
  { ruleId: "LILLY-CA-04", sourceBook: "《Christian Astrology・1647》", title: "偶然尊貴：角宮與光線", originalPrinciple: "Angular position, freedom from combustion, and good aspects are accidental fortitudes.", plainMeaning: "角宮、不受燃燒、得到吉照，屬於後天加分，可補先天尊貴之不足。依據：《Christian Astrology・偶然尊貴》" },
];

function findSignIndex(signName: string): number {
  const idx = SIGN_ORDER.findIndex((s) => signName.includes(s.slice(0, 2)));
  return idx >= 0 ? idx : 0;
}

export function auditDorotheusLillyCanon(natalChart: NatalChartResult): DorotheusLillyAuditResult {
  const sun = natalChart.planets.find((p) => p.key.toLowerCase() === "sun");
  const moon = natalChart.planets.find((p) => p.key.toLowerCase() === "moon");
  const isDayChart = sun ? sun.house >= 7 && sun.house <= 12 : true;
  const sectLightSign = isDayChart ? natalChart.sunSign : natalChart.moonSign;
  const sectLightLabel = isDayChart ? `晝盤主燈・太陽落${natalChart.sunSign}` : `夜盤主燈・月亮落${natalChart.moonSign}`;

  const triplicityRule =
    DOROTHEUS_TRIPLICITY_4_DB.find((r) => r.signs.some((s) => sectLightSign.includes(s.slice(0, 2)))) ??
    DOROTHEUS_TRIPLICITY_4_DB[0];

  const rulers = isDayChart ? triplicityRule.dayRulers : triplicityRule.nightRulers;
  const stageMeta = [
    { label: "早期主星", ageRange: "0–30 歲（打底與探索期）" },
    { label: "中期主星", ageRange: "30–55 歲（核心發力期）" },
    { label: "晚期主星", ageRange: "55 歲後（收成與傳承期）" },
  ];

  const stages = rulers.map((rKey, idx) => {
    const p = natalChart.planets.find((pl) => pl.key.toLowerCase() === rKey);
    const rulerZh = PLANET_ZH[rKey] || rKey;
    const h = p?.house ?? null;
    const s = p?.sign ?? null;
    const isAngular = h !== null && (h === 1 || h === 4 || h === 7 || h === 10);
    return {
      stageLabel: stageMeta[idx].label,
      ageRange: stageMeta[idx].ageRange,
      rulerKey: rKey,
      rulerZh,
      housePlaced: h,
      signPlaced: s,
      note:
        h !== null && s
          ? `${rulerZh}落第 ${h} 宮（${s}），${isAngular ? "居角宮顯化力強，該階段舞台可見度高" : "重中長期累積與策略深耕"}。`
          : `由${rulerZh}掌管該人生階段節奏。`,
    };
  });

  // Compute Lilly flying house chains for 1st, 10th, 2nd, 7th whole-sign rulers
  const ascIdx = findSignIndex(natalChart.ascendantSign);
  const flyingChains: LillyHouseRulerChain[] = [];
  for (const srcHouse of [1, 10, 2, 7]) {
    const cuspSignIdx = (ascIdx + srcHouse - 1) % 12;
    const rulerKey = CLASSICAL_SIGN_RULER[cuspSignIdx];
    const rulerPlanet = natalChart.planets.find((p) => p.key.toLowerCase() === rulerKey);
    if (!rulerPlanet) continue;
    const matched = LILLY_HOUSE_RULER_12_DB.find(
      (c) => c.sourceHouse === srcHouse && c.targetHouse === rulerPlanet.house
    );
    if (matched) {
      flyingChains.push(matched);
    } else if (flyingChains.length < 2) {
      flyingChains.push({
        ruleId: `LILLY-DYN-${srcHouse}-${rulerPlanet.house}`,
        sourceHouse: srcHouse,
        targetHouse: rulerPlanet.house,
        title: `第 ${srcHouse} 宮主（${PLANET_ZH[rulerKey]}）飛入第 ${rulerPlanet.house} 宮`,
        classicalVerdict: `依 William Lilly 飛宮理法，第 ${srcHouse} 宮資源與議題將透過第 ${rulerPlanet.house} 宮場域顯化。依據：《Christian Astrology・宮主星飛宮》`,
        modernGuidance: `主動把第 ${srcHouse} 宮目標導向第 ${rulerPlanet.house} 宮相關人脈、資產或技能場域，能大幅提高轉換率。`,
      });
    }
  }

  const bonattiNote = isDayChart ? BONATTI_6_CONSIDERATIONS_DB[0] : BONATTI_6_CONSIDERATIONS_DB[4];

  const summary = `《占星五書》三分性三時期（${sectLightLabel}・${triplicityRule.element}）：早年由${stages[0].rulerZh}（${stages[0].housePlaced ?? "?"}宮）領航、中年轉${stages[1].rulerZh}（${stages[1].housePlaced ?? "?"}宮）主導、晚年歸${stages[2].rulerZh}（${stages[2].housePlaced ?? "?"}宮）收成。`;

  return {
    isDayChart,
    sectLightLabel,
    triplicityElement: triplicityRule.element,
    stages,
    flyingChains: flyingChains.slice(0, 3),
    bonattiNote,
    summary,
  };
}
