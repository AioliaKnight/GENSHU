import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import {
  ZIWEI_SIHUA_QUANSHU,
  ZIWEI_SIHUA_ZHONGZHOU,
} from "@/lib/engines/classicalConstants";
import { STEMS } from "@/lib/utils/ganZhiCore";
import { findHiddenPartnerPalace } from "@/lib/data/ziweiXuanWeiCanonDB";

export type ZiWeiMutagenKey = "祿" | "權" | "科" | "忌";

export interface ZiWeiSelfHuaItem {
  palaceIndex: number;
  palaceName: string;
  palaceStem: string;
  direction: "離心自化" | "向心自化";
  sourcePalaceName: string;
  mutagen: ZiWeiMutagenKey;
  star: string;
  reading: string;
}

export interface ZiWeiLuJiClashItem {
  palaceIndex: number;
  palaceName: string;
  pattern: string;
  reading: string;
}

export interface ZiWeiDoubleJiBracketItem {
  palaceIndex: number;
  palaceName: string;
  leftPalace: string;
  rightPalace: string;
  reading: string;
}

export interface ZiWeiLayeredOverlayItem {
  palaceIndex: number;
  palaceName: string;
  severity: "高壓疊忌" | "祿忌交戰" | "雙祿共振" | "權科加權";
  layers: string[];
  reading: string;
}

export interface ZiWeiHiddenPartnerInsight {
  palaceIndex: number;
  palaceName: string;
  palaceBranch: string;
  partnerIndex: number;
  partnerName: string;
  partnerBranch: string;
  relationTag: "科明祿暗" | "明祿暗祿" | "暗合飛祿" | "暗合牽動" | "暗合呼應";
  note: string;
}

export interface ZiWeiTwoHopLeg {
  fromPalaceIndex: number;
  fromPalaceName: string;
  mutagen: ZiWeiMutagenKey;
  star: string;
  toPalaceIndex: number;
  toPalaceName: string;
  clashPalaceName?: string;
}

export interface ZiWeiTwoHopChainItem {
  palaceIndex: number;
  palaceName: string;
  palaceStem: string;
  luToJi: {
    steps: ZiWeiTwoHopLeg[];
    summary: string;
  } | null;
  jiToJi: {
    steps: ZiWeiTwoHopLeg[];
    summary: string;
  } | null;
}

export interface ZiWeiFlyingStarMasterReport {
  outwardSelfHua: ZiWeiSelfHuaItem[];
  inwardSelfHua: ZiWeiSelfHuaItem[];
  luJiClashes: ZiWeiLuJiClashItem[];
  doubleJiBrackets: ZiWeiDoubleJiBracketItem[];
  layeredOverlays: ZiWeiLayeredOverlayItem[];
  hiddenPartners: ZiWeiHiddenPartnerInsight[];
  twoHopChains: ZiWeiTwoHopChainItem[];
  triSquareLines: string[];
  decadalOverlayNote: string;
  summaryLine: string;
}

const MUTAGEN_ORDER: ZiWeiMutagenKey[] = ["祿", "權", "科", "忌"];

interface PalaceArenaProfile {
  domain: string;
  outwardLu: string;
  outwardQuan: string;
  outwardKe: string;
  outwardJi: string;
  inwardLu: string;
  inwardQuan: string;
  inwardKe: string;
  inwardJi: string;
}

const PALACE_ARENA_MAP: Record<string, PalaceArenaProfile> = {
  命宮: {
    domain: "自我定位與行事慣性",
    outwardLu: "處事隨和開朗、不愛計較小節，但容易答應太多或對自身優勢過於隨緣，宜設定長期核心目標鎖住累積。",
    outwardQuan: "面對壓力時主導欲與抗衡力立刻啟動，執行果決但須防在細節上過度堅持己見。",
    outwardKe: "自帶危機公關與自我修復感，遇到突發狀況能靠體面、邏輯與專業形象穩住局面。",
    outwardJi: "內在自我要求高且容易反覆檢視決策，常在「想做好」與「怕失誤」之間反覆消耗心力，宜用清單與截止日定錨。",
    inwardLu: "外出拓展或外部合作主動把機會與好感推向自己，越走進人群越容易收穫實質紅利。",
    inwardQuan: "外部環境與對手期待反推你扛起主導位，越具挑戰的任務越能激發你的掌權實力。",
    inwardKe: "外界口碑與貴人背書持續為個人品牌加分，適合透過公開發表或專業證照建立信任。",
    inwardJi: "遷移環境的人際課題容易牽動內心執念，外出合作前宜先釐清邊界與分工。",
  },
  兄弟宮: {
    domain: "平輩協作、手足與現金流蓄水池",
    outwardLu: "對平輩與夥伴慷慨大方、氣氛融洽，但現金儲備易因人情往來或臨時開支而流出，宜做專戶隔離。",
    outwardQuan: "在同儕或團隊內自然形成話語權，容易主導分工節奏，留意給夥伴留出發揮空間。",
    outwardKe: "同輩間互動講求體面與默契，遇到資金或協作卡關時常有熟悉夥伴出面協調。",
    outwardJi: "與手足、合夥人或近身夥伴易在細節認知上反覆磨合，金錢往來務必帳目分明。",
    inwardLu: "人脈圈與外圍合作方主動帶來平輩資源與現金流挹注，適合經營高信任小圈層。",
    inwardQuan: "外部社群或客戶需求倒逼團隊升級管理能力，可藉此建立標準化協作流程。",
    inwardKe: "外圍圈層對你的團隊或人際評價溫和正面，口碑轉介紹效率高。",
    inwardJi: "僕役圈層的波動容易直接耗損手頭周轉金，替人擔保或盲目合資須特別謹慎。",
  },
  夫妻宮: {
    domain: "親密關係、核心合夥與伴侶互動",
    outwardLu: "感情互動溫柔隨性、重感覺與默契，但也容易因過度順其自然而忽略長期承諾的具體落實。",
    outwardQuan: "在親密關係或一對一合夥中主見鮮明，遇到原則問題不輕易退讓，溝通時宜先對焦共識再談標準。",
    outwardKe: "重視關係中的尊重、美感與理性對話，即使出現摩擦也傾向以體面溝通收尾。",
    outwardJi: "對親密關係既在意又容易反覆試探或自我設防，避免用猜測替代直接對話，以具體生活節奏取代戲劇化期待。",
    inwardLu: "事業場域（官祿宮）的成長與成就會正向反饋感情溫度，共同目標能讓關係更穩固。",
    inwardQuan: "職場節奏與工作壓力容易外溢到伴侶互動中，宜明確切分公私時段。",
    inwardKe: "事業口碑與專業度為伴侶關係帶來安全感與信任加分，適合彼此成為智囊。",
    inwardJi: "工作上的執念或加班負荷易拉扯親密關係，穩定日常陪伴比空泛承諾更關鍵。",
  },
  子女宮: {
    domain: "子女教養、創意產出與合夥專案",
    outwardLu: "對晚輩、創作或副業充滿熱情與付出欲，但資源投放容易分散，宜聚焦單一高回報項目。",
    outwardQuan: "帶領團隊後輩或執行新專案時掌控力強，適合推動具明確里程碑的落地計畫。",
    outwardKe: "創意表達溫潤有條理，與晚輩或學員互動重啟發與方法論。",
    outwardJi: "在合夥分潤、創意打磨或晚輩教養上容易過度操心、反覆修改，宜設好驗收基準。",
    inwardLu: "家庭底氣與資產基礎（田宅宮）為新專案或子女發展提供充裕後盾。",
    inwardQuan: "居家或組織結構調整反推你在新專案上加速成形與扛責。",
    inwardKe: "穩定的家庭與後勤制度能有效緩衝外部合夥的不確定性。",
    inwardJi: "家庭或不動產瑣事容易牽制精力，啟動新合夥前宜先穩固後方基礎。",
  },
  財帛宮: {
    domain: "現金流變現、定價策略與消費節奏",
    outwardLu: "進財管道自然順暢，但也容易「賺得順、花得也快」，宜設定自動儲蓄或長期配置鎖住盈餘。",
    outwardQuan: "對金錢主導與投資決策果斷積極，敢爭取高報酬專案，同時須控管槓桿上限。",
    outwardKe: "理財風格偏向穩健透明與專業變現，適合靠技術顧問、品牌信譽累積長尾收入。",
    outwardJi: "對現金流安全感高度敏感，卻易因過度猶豫或情緒性補倉造成損耗，最宜採紀律化預算與停損線。",
    inwardLu: "精神視野與跨界品味（福德宮）能直接轉化為變現機會，靈感變現率高。",
    inwardQuan: "內在格局與進修升級反推你提高客單價與議價籌碼。",
    inwardKe: "良好的心態穩定度與口碑資產，能幫你在財務波動期做出理性取捨。",
    inwardJi: "焦慮或過度消耗心神會直接反映在財務判斷上，重大資金調度前先讓身心回穩。",
  },
  疾厄宮: {
    domain: "體質負荷、壓力反應與深層情緒",
    outwardLu: "身心恢復彈性佳、心態較能放寬，但容易因自覺狀態不錯而忽略作息與飲食節制。",
    outwardQuan: "身體抗壓與硬撐能力強，常在過勞臨界點才察覺疲倦，務必提前排入主動休復。",
    outwardKe: "對健康訊號與醫療資訊敏感度高，懂得及早保養與調整生活習慣。",
    outwardJi: "壓力容易往內積壓成慢性緊繃或睡眠淺眠，規律運動與情緒出口比硬扛更有效。",
    inwardLu: "長輩資源、體制支持與正面教養（父母宮）有助於改善生活節奏與健康照護。",
    inwardQuan: "上司或長輩的高標準要求容易轉化為身體負荷，宜學會適度說不。",
    inwardKe: "透過正規體檢、專業顧問或制度化作息，能快速化解潛在健康隱憂。",
    inwardJi: "來自長輩或體制面的壓力易牽動身心疲憊，宜劃清責任邊界並定期健檢。",
  },
  遷移宮: {
    domain: "外出發展、跨界人脈與公眾形象",
    outwardLu: "在外展現親和力與彈性，容易結交跨界朋友，但對外承諾宜留餘地以免過度分散。",
    outwardQuan: "一踏入外部舞台便展現強大氣場與開拓力，適合開荒市場或異地發展。",
    outwardKe: "對外名聲清朗、應對得體，適合代表團隊出席外部交流或公開場合。",
    outwardJi: "在外奔波或面對陌生環境時容易神經緊繃、防備心重，提前做好行前資訊準備可大幅降噪。",
    inwardLu: "本命特質與自信底氣主動向外輻射，自然吸引外部舞台與貴人邀約。",
    inwardQuan: "內在企圖心推著你主動跨出舒適圈，爭取更高層級的外部定位。",
    inwardKe: "紮實的個人修養與專業沉澱，讓你在外部場域具備高度可信度。",
    inwardJi: "內心的猶豫或完美主義容易影響對外展現，先完成再優化更能打開局面。",
  },
  僕役宮: {
    domain: "社群人脈、客戶結構與團隊協力",
    outwardLu: "待人熱絡、人緣開闊，容易聚集各路同好，但深淺交宜分層以免精力外漏。",
    outwardQuan: "在社群或客戶群體中容易吸引強勢或高主見的對象，合作宜事先寫清權責。",
    outwardKe: "人脈品質偏向知性與專業互助，適合以知識分享維繫長期關係。",
    outwardJi: "在朋友往來或團隊協作中容易因期待落差感到心累，篩選高契合度夥伴比盲目擴圈重要。",
    inwardLu: "近身手足與核心團隊（兄弟宮）的穩定運作，能自然放大外圍客戶與社群口碑。",
    inwardQuan: "核心班底的執行力反推外部市場與合作方更尊重你的專業標準。",
    inwardKe: "內部默契與紀律良好，外圍合作自然順暢少摩擦。",
    inwardJi: "內部現金流或同儕分歧容易外溢成客戶或團隊波動，宜先安內再攘外。",
  },
  官祿宮: {
    domain: "事業主軸、職涯升遷與專業定位",
    outwardLu: "工作彈性大、上手快且創意多，但容易對既定路線感到厭倦而分心，宜建立長期代表作。",
    outwardQuan: "職場企圖心與掌控欲明確，遇到專案瓶頸會主動接手破局，適合承擔關鍵負責人角色。",
    outwardKe: "職涯路徑重專業深度、品牌口碑與制度合規，適合長期深耕不可替代性。",
    outwardJi: "對工作品質極度執著，常因反覆打磨或承擔過多細節而倍感壓力，宜練習授權與抓大放小。",
    inwardLu: "伴侶或核心合夥人（夫妻宮）的支持與資源能直接替事業打開新局面。",
    inwardQuan: "一對一合夥或家庭責任反推你在職涯上加速升級與掌權。",
    inwardKe: "穩定和諧的夥伴關係為事業提供冷靜參謀與外部信譽加分。",
    inwardJi: "感情或核心合夥的摩擦容易干擾職場專注度，宜及早對齊長期方向。",
  },
  田宅宮: {
    domain: "家庭根基、不動產資產與後勤庫位",
    outwardLu: "居家氛圍寬鬆舒適、重生活品質，但資產累積容易隨性消費而分散，宜建立長期置產計畫。",
    outwardQuan: "在家庭或公司後勤體系中具主導權，適合主導空間規劃或資產結構升級。",
    outwardKe: "重視居家美感、整潔與家族名聲，資產管理偏穩健保守。",
    outwardJi: "對家務、居住環境或資產安全特別操心，易因小事反覆整理或變動，宜以長期持有思維取代頻繁異動。",
    inwardLu: "合夥專案與創意成果（子女宮）的獲利最終能實質回流家庭與資產庫位。",
    inwardQuan: "新事業線或子女成長需求反推家庭資源進行積極配置。",
    inwardKe: "清晰的專案規劃與理財紀律能穩固家庭長期資產底盤。",
    inwardJi: "外部投資或合夥風險易波及家庭安全墊，高波動標的切勿動用核心家用資金。",
  },
  福德宮: {
    domain: "精神格局、潛意識紓壓與長遠福澤",
    outwardLu: "心胸豁達、懂得享受當下與精神滋養，但情緒過於隨性時容易拖延重要規劃。",
    outwardQuan: "內在意志力強、不輕易服輸，精神世界充滿進取張力，宜搭配靜態放空平衡。",
    outwardKe: "精神品味細膩，適合透過閱讀、藝文或哲思沉澱獲得高質感復原力。",
    outwardJi: "思緒細密卻容易在夜深人靜時反覆推演未發生的擔憂，把煩惱寫成具體行動步數最能止念。",
    inwardLu: "實質收入與財務餘裕（財帛宮）能直接提升精神安全感與生活滿足度。",
    inwardQuan: "明確的財務目標與賺錢節奏反而讓內心更有掌控感與安定感。",
    inwardKe: "理性透明的收支管理能為精神世界帶來踏實的從容感。",
    inwardJi: "財務壓力或收支不穩最容易牽動內心焦慮，優先建立 6 個月緊急預備金可大幅穩定心境。",
  },
  父母宮: {
    domain: "長輩上司、學業考證與體制文書",
    outwardLu: "與長輩、師長或主管互動自然隨和，容易獲得口頭善意，但正式文件與約定仍宜落實白紙黑字。",
    outwardQuan: "面對權威或體制規則時具獨立主見，不易盲從，適合在明確規範下爭取自主權。",
    outwardKe: "在考證、學術文書與官方往來上表現得體，易獲師長或評審認可。",
    outwardJi: "與長輩或上司溝通時容易因語氣或標準不同而產生心結，重要文書合約務必逐條核對。",
    inwardLu: "良好的體能與情緒穩定度（疾厄宮）讓你在體制與學業表現上更從容。",
    inwardQuan: "自身硬實力與抗壓表現反推上司與長輩給予更大信任與授權。",
    inwardKe: "穩定的作息與健康狀態有助於考運、文書審批與專業形象累積。",
    inwardJi: "過度勞累或情緒緊繃時容易與長輩、主管擦槍走火，先照顧好狀態再談溝通。",
  },
};

const CORE_BRACKET_PALACES = new Set(["命宮", "命", "財帛", "財帛宮", "官祿", "官祿宮", "夫妻", "夫妻宮", "疾厄", "疾厄宮", "遷移", "遷移宮"]);
const CORE_TRISQUARE_NAMES = new Set(["命宮", "財帛宮", "官祿宮", "夫妻宮", "遷移宮", "福德宮"]);

function normalizePalaceTitle(name: string): string {
  return name.endsWith("宮") ? name : `${name}宮`;
}

function getPalaceStarNames(p: ZiWeiPalaceView): Set<string> {
  const set = new Set<string>();
  for (const s of p.majorStars || []) {
    if (!s.borrowed) set.add(s.name);
  }
  for (const s of p.minorStars || []) {
    set.add(s.name);
  }
  return set;
}

function buildSelfHuaReading(
  palaceTitle: string,
  direction: "離心自化" | "向心自化",
  mutagen: ZiWeiMutagenKey,
  star: string,
  sourcePalaceName: string
): string {
  const prof = PALACE_ARENA_MAP[palaceTitle] || PALACE_ARENA_MAP["命宮"];
  const body =
    direction === "離心自化"
      ? mutagen === "祿"
        ? prof.outwardLu
        : mutagen === "權"
        ? prof.outwardQuan
        : mutagen === "科"
        ? prof.outwardKe
        : prof.outwardJi
      : mutagen === "祿"
      ? prof.inwardLu
      : mutagen === "權"
      ? prof.inwardQuan
      : mutagen === "科"
      ? prof.inwardKe
      : prof.inwardJi;
  const prefix =
    direction === "離心自化"
      ? `${palaceTitle}（${prof.domain}）逢${star}離心自化${mutagen}：`
      : `${sourcePalaceName}飛${star}化${mutagen}射入${palaceTitle}（${prof.domain}）：`;
  return `${prefix}${body}`;
}

function formatPalaceStarsCompact(p: ZiWeiPalaceView): string {
  const majors = (p.majorStars || [])
    .filter((s) => !s.borrowed)
    .map((s) => `${s.name}${s.brightness || ""}${s.mutagen ? `(化${s.mutagen})` : ""}`);
  const minors = (p.minorStars || [])
    .slice(0, 4)
    .map((s) => `${s.name}${s.mutagen ? `(化${s.mutagen})` : ""}`);
  if (majors.length === 0) {
    return minors.length > 0 ? `無主星（輔：${minors.join("、")}）` : "空宮無主輔星";
  }
  return [...majors, ...minors].join("、");
}

function findStarPalaceIndex(palaces: ZiWeiPalaceView[], starName: string): number {
  return palaces.findIndex((p) => getPalaceStarNames(p).has(starName));
}

/**
 * Pure deterministic Northern-School Flying-Star & BaziQA v2.3.0 Thick-Chart Analyzer:
 * - Full 12-palace Outward Self-Hua (離心自化) & Inward Self-Hua (向心自化) with palace-specific narratives
 * - Same-palace Lu-Ji Clash (祿忌交戰 / 雙忌波動) & Double-Ji Bracketing (雙忌夾宮)
 * - Tri-Square (三方四正) compact audit lines with explicit empty-palace borrowing
 * - 3-Layer Natal × Decadal × Annual SiHua Overlay Matrix (本命 × 大限 × 流年疊宮四化)
 */
export function analyzeZiWeiFlyingStarMaster(ziwei: ZiWeiResult): ZiWeiFlyingStarMasterReport {
  const TEN_STEM_SIHUA = ziwei.siHuaSchool === "quanshu" ? ZIWEI_SIHUA_QUANSHU : ZIWEI_SIHUA_ZHONGZHOU;
  const palaces = ziwei.palaces || [];
  if (palaces.length !== 12) {
    return {
      outwardSelfHua: [],
      inwardSelfHua: [],
      luJiClashes: [],
      doubleJiBrackets: [],
      layeredOverlays: [],
      hiddenPartners: [],
      twoHopChains: [],
      triSquareLines: [],
      decadalOverlayNote: "十二宮資料尚未完整，暫無大限與流年疊宮分析。",
      summaryLine: "十二宮資料尚未完整，暫無飛星自化診斷。",
    };
  }

  const outwardSelfHua: ZiWeiSelfHuaItem[] = [];
  const inwardSelfHua: ZiWeiSelfHuaItem[] = [];
  const luJiClashes: ZiWeiLuJiClashItem[] = [];
  const doubleJiBrackets: ZiWeiDoubleJiBracketItem[] = [];
  const triSquareLines: string[] = [];

  const palaceHasJiSignal = new Array<boolean>(12).fill(false);

  for (let i = 0; i < 12; i++) {
    const p = palaces[i];
    const opp = palaces[(i + 6) % 12];
    const triA = palaces[(i + 4) % 12];
    const triB = palaces[(i + 8) % 12];
    const pStars = getPalaceStarNames(p);
    const pTitle = normalizePalaceTitle(p.name);
    const oppTitle = normalizePalaceTitle(opp.name);

    if (CORE_TRISQUARE_NAMES.has(pTitle)) {
      const hasResidentMajor = (p.majorStars || []).some((s) => !s.borrowed);
      const selfDesc = hasResidentMajor
        ? formatPalaceStarsCompact(p)
        : `空宮借對宮${oppTitle}星力`;
      triSquareLines.push(
        `${pTitle}(${p.heavenlyStem}${p.earthlyBranch}) ${selfDesc}｜對${oppTitle}(${opp.earthlyBranch}) ${formatPalaceStarsCompact(opp)}；三合${normalizePalaceTitle(triA.name)}(${triA.earthlyBranch})、${normalizePalaceTitle(triB.name)}(${triB.earthlyBranch})`
      );
    }

    let hasNatalLu = false;
    let hasNatalJi = false;
    for (const s of [...(p.majorStars || []), ...(p.minorStars || [])]) {
      if (s.mutagen === "祿") hasNatalLu = true;
      if (s.mutagen === "忌") hasNatalJi = true;
    }

    let hasOutwardLu = false;
    let hasOutwardJi = false;

    // 1. Outward Self-Hua (本宮宮干化星入本宮)
    const ownTable = TEN_STEM_SIHUA[p.heavenlyStem];
    if (ownTable) {
      ownTable.forEach((starName, idx) => {
        if (pStars.has(starName)) {
          const mut = MUTAGEN_ORDER[idx];
          if (mut === "祿") hasOutwardLu = true;
          if (mut === "忌") hasOutwardJi = true;
          outwardSelfHua.push({
            palaceIndex: p.index,
            palaceName: pTitle,
            palaceStem: p.heavenlyStem,
            direction: "離心自化",
            sourcePalaceName: pTitle,
            mutagen: mut,
            star: starName,
            reading: buildSelfHuaReading(pTitle, "離心自化", mut, starName, pTitle),
          });
        }
      });
    }

    // 2. Inward Self-Hua (對宮宮干化星射入本宮)
    const oppTable = TEN_STEM_SIHUA[opp.heavenlyStem];
    if (oppTable) {
      oppTable.forEach((starName, idx) => {
        if (pStars.has(starName)) {
          const mut = MUTAGEN_ORDER[idx];
          inwardSelfHua.push({
            palaceIndex: p.index,
            palaceName: pTitle,
            palaceStem: opp.heavenlyStem,
            direction: "向心自化",
            sourcePalaceName: oppTitle,
            mutagen: mut,
            star: starName,
            reading: buildSelfHuaReading(pTitle, "向心自化", mut, starName, oppTitle),
          });
        }
      });
    }

    if (hasNatalJi || hasOutwardJi) {
      palaceHasJiSignal[i] = true;
    }

    // 3. Same-palace Lu-Ji Clash (祿忌交戰 / 雙忌波動)
    const arena = PALACE_ARENA_MAP[pTitle]?.domain || "該宮核心領域";
    if (hasNatalLu && hasNatalJi) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年祿 × 生年忌同宮（祿忌交戰）",
        reading: `${pTitle}（${arena}）同時承載生年祿與生年忌，北派以「雙忌」級波動視之：機會與代價並存，最忌見好就加碼，宜分階段落袋。`,
      });
    } else if (hasNatalLu && hasOutwardJi) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年祿遇離心自化忌（祿隨忌走）",
        reading: `${pTitle}（${arena}）原具生年祿資源，卻因本宮自化忌而易在中後段折損，宜將成果轉置到制度化或穩健結構中控管。`,
      });
    } else if (hasNatalJi && hasOutwardLu) {
      luJiClashes.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        pattern: "生年忌遇離心自化祿（忌出拉扯）",
        reading: `${pTitle}（${arena}）雖有生年執念，但自化祿帶來「想放手又放不下」的擺盪，宜明確定義止損線而非反覆試探。`,
      });
    }
  }

  // 4. Double-Ji Bracketing (雙忌夾宮) on core palaces
  for (let i = 0; i < 12; i++) {
    const p = palaces[i];
    if (!CORE_BRACKET_PALACES.has(p.name)) continue;
    const leftIdx = (i + 11) % 12;
    const rightIdx = (i + 1) % 12;
    if (palaceHasJiSignal[leftIdx] && palaceHasJiSignal[rightIdx]) {
      const pTitle = normalizePalaceTitle(p.name);
      const lTitle = normalizePalaceTitle(palaces[leftIdx].name);
      const rTitle = normalizePalaceTitle(palaces[rightIdx].name);
      const arena = PALACE_ARENA_MAP[pTitle]?.domain || "核心決策";
      doubleJiBrackets.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        leftPalace: lTitle,
        rightPalace: rTitle,
        reading: `${pTitle}（${arena}）受左右鄰宮「${lTitle}」與「${rTitle}」忌星訊號夾制，決策空間較易受兩端牽制，宜預留 20% 以上緩衝資源並避免單線押注。`,
      });
    }
  }

  // 5. BaziQA v2.3.0 3-Layer Overlay (本命 × 大限 × 流年疊宮四化交會)
  const targetYear = ziwei.targetYearInfo?.year || new Date().getFullYear();
  const yearlyStem =
    ziwei.targetYearInfo?.yearlyStem || STEMS[(((targetYear - 4) % 10) + 10) % 10];
  const birthYear =
    ziwei.lunarMeta?.lunarYear ??
    (Number((ziwei.solarDate || "").split("-")[0]) || targetYear - 30);
  const nominalAge = Math.max(1, targetYear - birthYear + 1);
  const firstDecadalStart = Math.min(
    ...palaces.map((p) => (p.decadalRange ? p.decadalRange[0] : 999))
  );
  const decadalPalaceObj =
    nominalAge < firstDecadalStart
      ? null
      : palaces.find(
          (p) =>
            p.decadalRange &&
            nominalAge >= p.decadalRange[0] &&
            nominalAge <= p.decadalRange[1]
        ) ||
        palaces.find((p) => normalizePalaceTitle(p.name) === normalizePalaceTitle(ziwei.targetYearInfo?.decadalPalace || "")) ||
        null;

  const yearlyPalaceObj =
    palaces.find((p) => normalizePalaceTitle(p.name) === normalizePalaceTitle(ziwei.targetYearInfo?.yearlyPalace || "")) ||
    palaces[0];

  const decadalOverlayNote = decadalPalaceObj
    ? `${targetYear}（虛歲 ${nominalAge}）：大限命宮疊本命【${normalizePalaceTitle(decadalPalaceObj.name)}】（${decadalPalaceObj.heavenlyStem}${decadalPalaceObj.earthlyBranch}），流年命宮疊本命【${normalizePalaceTitle(yearlyPalaceObj.name)}】（流年干 ${yearlyStem}）。`
    : `${targetYear}（虛歲 ${nominalAge}）：尚未起十年大限（首限自虛歲 ${firstDecadalStart} 歲起，童限不作大限計），流年命宮疊本命【${normalizePalaceTitle(yearlyPalaceObj.name)}】（流年干 ${yearlyStem}）。`;

  // Track Natal / Decadal / Yearly mutagens per palace index
  const layerTagsPerPalace: Array<{ lu: string[]; quan: string[]; ke: string[]; ji: string[] }> =
    Array.from({ length: 12 }, () => ({ lu: [], quan: [], ke: [], ji: [] }));

  for (const s of ziwei.siHuaSummary || []) {
    const idx = palaces.findIndex((p) => normalizePalaceTitle(p.name) === normalizePalaceTitle(s.palace));
    if (idx < 0) continue;
    const tag = `生年${s.star}化${s.mutagen}`;
    if (s.mutagen === "祿") layerTagsPerPalace[idx].lu.push(tag);
    else if (s.mutagen === "權") layerTagsPerPalace[idx].quan.push(tag);
    else if (s.mutagen === "科") layerTagsPerPalace[idx].ke.push(tag);
    else if (s.mutagen === "忌") layerTagsPerPalace[idx].ji.push(tag);
  }

  const pushStemLayer = (stem: string, prefix: string) => {
    const table = TEN_STEM_SIHUA[stem];
    if (!table) return;
    table.forEach((starName, mIdx) => {
      const pIdx = findStarPalaceIndex(palaces, starName);
      if (pIdx < 0) return;
      const mut = MUTAGEN_ORDER[mIdx];
      const tag = `${prefix}${starName}化${mut}`;
      if (mut === "祿") layerTagsPerPalace[pIdx].lu.push(tag);
      else if (mut === "權") layerTagsPerPalace[pIdx].quan.push(tag);
      else if (mut === "科") layerTagsPerPalace[pIdx].ke.push(tag);
      else if (mut === "忌") layerTagsPerPalace[pIdx].ji.push(tag);
    });
  };

  if (decadalPalaceObj) {
    pushStemLayer(decadalPalaceObj.heavenlyStem, "大限");
  }
  pushStemLayer(yearlyStem, "流年");

  const layeredOverlays: ZiWeiLayeredOverlayItem[] = [];
  for (let i = 0; i < 12; i++) {
    const p = palaces[i];
    const pTitle = normalizePalaceTitle(p.name);
    const arena = PALACE_ARENA_MAP[pTitle]?.domain || "核心宮位";
    const bucket = layerTagsPerPalace[i];

    if (bucket.ji.length >= 2) {
      layeredOverlays.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        severity: "高壓疊忌",
        layers: bucket.ji,
        reading: `${pTitle}（${arena}）出現「${bucket.ji.join(" × ")}」雙重以上疊忌，是 ${targetYear} 年最需預留安全墊與降低執念的壓力熱點，宜採保守節奏與白紙黑字控管。`,
      });
    } else if (bucket.lu.length >= 1 && bucket.ji.length >= 1) {
      const combinedLayers = [...bucket.lu, ...bucket.ji];
      layeredOverlays.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        severity: "祿忌交戰",
        layers: combinedLayers,
        reading: `${pTitle}（${arena}）形成「${combinedLayers.join(" × ")}」跨層祿忌交會：當年看似機會誘人，但附帶隱性條件或中後段拉扯，宜見好就收、切忌放大槓桿。`,
      });
    } else if (bucket.lu.length >= 2) {
      layeredOverlays.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        severity: "雙祿共振",
        layers: bucket.lu,
        reading: `${pTitle}（${arena}）匯聚「${bucket.lu.join(" × ")}」雙祿共振，是 ${targetYear} 年資源流入與推進成果最順暢的主力窗口，值得主動投入。`,
      });
    } else if (bucket.quan.length >= 1 && bucket.ke.length >= 1) {
      const qkLayers = [...bucket.quan, ...bucket.ke];
      layeredOverlays.push({
        palaceIndex: p.index,
        palaceName: pTitle,
        severity: "權科加權",
        layers: qkLayers,
        reading: `${pTitle}（${arena}）會合「${qkLayers.join(" × ")}」權科並見，兼具實質主導力與名聲背書，利於升遷、談判、考證與建立專業權威。`,
      });
    }
  }

  // 6. Hidden Partner Palaces (六合暗合宮連動：科明祿暗 / 明祿暗祿 / 暗合飛祿 / 暗合牽動)
  const hiddenPartners: ZiWeiHiddenPartnerInsight[] = palaces.map((p, idx) => {
    const partner = findHiddenPartnerPalace(palaces, idx) || palaces[(idx + 11) % 12];
    const pTitle = normalizePalaceTitle(p.name);
    const partnerTitle = normalizePalaceTitle(partner.name);
    const pStars = getPalaceStarNames(p);
    const partnerStars = getPalaceStarNames(partner);
    const selfHasKe = [...(p.majorStars || []).filter((s) => !s.borrowed), ...(p.minorStars || [])].some(
      (s) => s.mutagen === "科"
    );
    const selfHasLu =
      pStars.has("祿存") ||
      [...(p.majorStars || []).filter((s) => !s.borrowed), ...(p.minorStars || [])].some(
        (s) => s.mutagen === "祿"
      );
    const partnerHasLu =
      partnerStars.has("祿存") ||
      [...(partner.majorStars || []).filter((s) => !s.borrowed), ...(partner.minorStars || [])].some(
        (s) => s.mutagen === "祿"
      );
    const partnerHasJi = [
      ...(partner.majorStars || []).filter((s) => !s.borrowed),
      ...(partner.minorStars || []),
    ].some((s) => s.mutagen === "忌");
    const partnerLuStar = TEN_STEM_SIHUA[partner.heavenlyStem]?.[0];
    const partnerFliesLuIn = Boolean(partnerLuStar && pStars.has(partnerLuStar));

    let relationTag: ZiWeiHiddenPartnerInsight["relationTag"] = "暗合呼應";
    let note = `${pTitle}與${partnerTitle}（${p.earthlyBranch}${partner.earthlyBranch}六合）暗中牽動，處理表面課題時可順帶檢視${partnerTitle}狀態。`;
    if (selfHasKe && partnerHasLu) {
      relationTag = "科明祿暗";
      note = `構成「科明祿暗」：${pTitle}檯面累積專業口碑，暗合${partnerTitle}藏著實質資源與私下貴人引薦。`;
    } else if (selfHasLu && partnerHasLu) {
      relationTag = "明祿暗祿";
      note = `構成「明祿暗祿」：${pTitle}與暗合${partnerTitle}皆見祿星，明暗雙線彼此補氣，宜同步顧穩兩邊現金與人脈。`;
    } else if (partnerFliesLuIn) {
      relationTag = "暗合飛祿";
      note = `暗合${partnerTitle}（${partner.heavenlyStem}干）暗飛${partnerLuStar}化祿入${pTitle}，常有低調而持續的隱性支援。`;
    } else if (partnerHasJi) {
      relationTag = "暗合牽動";
      note = `暗合${partnerTitle}帶生年化忌，該處的壓力或執念容易在私下影響${pTitle}判斷，提前梳理界線最省力。`;
    }

    return {
      palaceIndex: p.index,
      palaceName: pTitle,
      palaceBranch: p.earthlyBranch,
      partnerIndex: partner.index,
      partnerName: partnerTitle,
      partnerBranch: partner.earthlyBranch,
      relationTag,
      note,
    };
  });

  // 7. Liang Ruo-Yu Style 2-Hop Flying-Star Graph Chains (祿轉忌歸藏 × 忌轉忌連鎖，含防環 visited 保護)
  const buildLeg = (
    fromP: ZiWeiPalaceView,
    mutagen: ZiWeiMutagenKey
  ): ZiWeiTwoHopLeg | null => {
    const tuple = TEN_STEM_SIHUA[fromP.heavenlyStem];
    if (!tuple) return null;
    const mIdx = MUTAGEN_ORDER.indexOf(mutagen);
    const starName = tuple[mIdx];
    const targetIdx = findStarPalaceIndex(palaces, starName);
    if (targetIdx < 0) return null;
    const targetP = palaces[targetIdx];
    const clashP = mutagen === "忌" ? palaces[(targetIdx + 6) % 12] : null;
    return {
      fromPalaceIndex: fromP.index,
      fromPalaceName: normalizePalaceTitle(fromP.name),
      mutagen,
      star: starName,
      toPalaceIndex: targetP.index,
      toPalaceName: normalizePalaceTitle(targetP.name),
      clashPalaceName: clashP ? normalizePalaceTitle(clashP.name) : undefined,
    };
  };

  const twoHopChains: ZiWeiTwoHopChainItem[] = palaces.map((p) => {
    const pTitle = normalizePalaceTitle(p.name);
    const luStep1 = buildLeg(p, "祿");
    let luToJi: ZiWeiTwoHopChainItem["luToJi"] = null;
    if (luStep1) {
      const visited = new Set<number>([p.index]);
      const steps: ZiWeiTwoHopLeg[] = [luStep1];
      const midP = palaces[luStep1.toPalaceIndex];
      if (midP && !visited.has(midP.index)) {
        visited.add(midP.index);
        const luStep2 = buildLeg(midP, "忌");
        if (luStep2) steps.push(luStep2);
      }
      const last = steps[steps.length - 1];
      const summary =
        steps.length === 2
          ? `${pTitle}的機會由【${luStep1.toPalaceName}】（${luStep1.star}祿）帶動，再經轉化落歸【${last.toPalaceName}】（${last.star}忌${last.clashPalaceName ? `，沖${last.clashPalaceName}` : ""}）；資源多半沉澱於此，亦須留意對宮波動。`
          : `${pTitle}化祿入本宮【${luStep1.toPalaceName}】（${luStep1.star}自化祿），機會當下顯現宜即時鎖定收成，避免白白發散。`;
      luToJi = { steps, summary };
    }

    const jiStep1 = buildLeg(p, "忌");
    let jiToJi: ZiWeiTwoHopChainItem["jiToJi"] = null;
    if (jiStep1) {
      const visited = new Set<number>([p.index]);
      const steps: ZiWeiTwoHopLeg[] = [jiStep1];
      const midP = palaces[jiStep1.toPalaceIndex];
      if (midP && !visited.has(midP.index)) {
        visited.add(midP.index);
        const jiStep2 = buildLeg(midP, "忌");
        if (jiStep2) steps.push(jiStep2);
      }
      const last = steps[steps.length - 1];
      const summary =
        steps.length === 2
          ? `${pTitle}若在【${jiStep1.toPalaceName}】（${jiStep1.star}忌）卡住，壓力常連鎖牽動【${last.toPalaceName}】（${last.star}忌${last.clashPalaceName ? `，沖${last.clashPalaceName}` : ""}）；提早穩住第一站就能截斷擴散。`
          : `${pTitle}化忌返入本宮（${jiStep1.star}自化忌），課題多半由自身高標準或節奏反覆引發，設好停損線即可收斂。`;
      jiToJi = { steps, summary };
    }

    return {
      palaceIndex: p.index,
      palaceName: pTitle,
      palaceStem: p.heavenlyStem,
      luToJi,
      jiToJi,
    };
  });

  const auspiciousHiddenCount = hiddenPartners.filter(
    (h) => h.relationTag === "科明祿暗" || h.relationTag === "明祿暗祿" || h.relationTag === "暗合飛祿"
  ).length;
  const summaryLine = `全盤檢出離心自化 ${outwardSelfHua.length} 組、向心自化 ${inwardSelfHua.length} 組、祿忌交戰 ${luJiClashes.length} 處、雙忌夾宮 ${doubleJiBrackets.length} 處、暗合祿助 ${auspiciousHiddenCount} 處，${targetYear} 年三代疊宮交會 ${layeredOverlays.length} 處。`;

  return {
    outwardSelfHua,
    inwardSelfHua,
    luJiClashes,
    doubleJiBrackets,
    layeredOverlays,
    hiddenPartners,
    twoHopChains,
    triSquareLines,
    decadalOverlayNote,
    summaryLine,
  };
}
