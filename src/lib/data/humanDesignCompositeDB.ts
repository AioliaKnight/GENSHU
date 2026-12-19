/**
 * Human Design Dual-Person Composite Connection Chart Database & Engine
 *
 * Inspired by verified open-source GitHub Human Design repositories:
 * - jdempcy/hdkit (★177 — foundational open-source BodyGraph toolkit)
 * - AnthonyDavidAdams/bodygraph-api (NASA DE440 ephemeris + Connection Chart: Electromagnetic / Compromise / Dominance / Companionship)
 * - timvink/mcp-gethumandesign (Human Design relationship dynamics & electromagnetic channel solver)
 *
 * Grounded in Ra Uru Hu《The Definitive Book of Human Design · Connection Charts》:
 *  - 4 Connection Channel Dynamics: Electromagnetic (電磁) / Companionship (夥伴) / Dominance (主導) / Compromise (妥協)
 *  - 5 Composite Definition Ratios: 9-0 Nowhere to Go / 8-1 Have Some Fun / 7-2 Work to Do / 6-3 Better to Be Free / 5-4 Need Space
 */

import type { HDCenterKey, HumanDesignResult } from "@/lib/types";
import { HD_GATES_DB } from "./astroAndHumanDesignDB";
import { ALL_CHANNELS } from "./humanDesignChannelsDB";
import { pickHdVariant, sanitizeHdZh } from "./humanDesignNarrativeDB";

export type HDConnectionChannelKind =
  | "electromagnetic"
  | "companionship"
  | "dominance"
  | "compromise";

export interface HDCompositeChannelHit {
  kind: HDConnectionChannelKind;
  kindLabel: string;
  channelId: string;
  channelName: string;
  circuit: string;
  detail: string;
  dominantSide?: "A" | "B";
}

export interface HDCompositeDefinitionProfile {
  ratioKey: string; // e.g. "9-0", "8-1", "7-2", "6-3", "5-4"
  titleZh: string;
  titleEn: string;
  theme: string;
  relationalGuide: string;
  classicalBasis: string;
}

export interface HumanDesignCompositeResult {
  definedCenterCount: number;
  openCenterCount: number;
  definitionProfile: HDCompositeDefinitionProfile;
  electromagnetic: HDCompositeChannelHit[];
  companionship: HDCompositeChannelHit[];
  dominance: HDCompositeChannelHit[];
  compromise: HDCompositeChannelHit[];
  headline: string;
  romanceSummary: string;
  businessSummary: string;
  overallSummary: string;
  classicalNote: string;
}

export const HD_COMPOSITE_DEFINITION_DB: Record<string, HDCompositeDefinitionProfile> = {
  "9-0": {
    ratioKey: "9-0",
    titleZh: "9-0 無處可去（極高黏著閉環）",
    titleEn: "Nowhere to Go",
    theme: "九大能量中心全數接通，兩人合體即成自給自足的小宇宙",
    relationalGuide: "彼此吸引力極強、一待在一起就覺得完整，但長期黏太緊容易產生窒息感；刻意安排各自獨處與獨立社交圈，反而能讓這段關係長保新鮮。",
    classicalBasis: "《人類圖全書・合盤定義》9-0 格局：能量全數封閉循環，缺乏開放中心透氣，保鮮秘訣在於規律保留個人空間。",
  },
  "8-1": {
    ratioKey: "8-1",
    titleZh: "8-1 一起玩耍（高默契共樂型）",
    titleEn: "Have Some Fun",
    theme: "八個中心接通、僅留一個開放窗口透氣，默契高且相處輕鬆",
    relationalGuide: "屬於伴侶與核心拍檔最討喜的黃金比例之一：既有高度歸屬感，又保留一扇向外界呼吸的窗；一起旅行、共創專案或培養共同興趣會越玩越合拍。",
    classicalBasis: "《人類圖全書・合盤定義》8-1 格局：結構穩固且留有唯一開放中心作為共同成長的焦點與透氣閥。",
  },
  "7-2": {
    ratioKey: "7-2",
    titleZh: "7-2 尚待努力（磨合升級型）",
    titleEn: "Work to Do",
    theme: "七個中心接通、兩個中心開放，穩定中有明確的共同功課",
    relationalGuide: "兩人的共同底盤扎實，但會在那兩個開放中心的議題上反覆校準步調；把期待講白、建立固定溝通儀式，每次磨合都會讓關係更上一層樓。",
    classicalBasis: "《人類圖全書・合盤定義》7-2 格局：具備足夠向心力，同時保留兩塊開放場域促使雙方持續對話與調適。",
  },
  "6-3": {
    ratioKey: "6-3",
    titleZh: "6-3 好點子（自由探索型）",
    titleEn: "Better to Be Free",
    theme: "六個中心接通、三個中心開放，重視獨立空間與多元刺激",
    relationalGuide: "適合保各自事業主場與朋友群，再用共同願景把彼此串起來；少用傳統框架綁住對方，越尊重自由度、彼此回頭分享的火花越迷人。",
    classicalBasis: "《人類圖全書・合盤定義》6-3 格局：開放比例達三分之一，關係重在互相啟發與保有彈性邊界。",
  },
  "5-4": {
    ratioKey: "5-4",
    titleZh: "5-4 單獨相處（高彈性空間型）",
    titleEn: "Need Space",
    theme: "近半數中心維持開放，極度需要留白與各自充電的節奏",
    relationalGuide: "這類組合非常適合「各自精采、定期相聚」的相處模式，無論伴侶或合夥都宜拉開物理與決策邊界，先各自充飽電再合體效率最高。",
    classicalBasis: "《人類圖全書・合盤定義》5-4 及以下開放格局：大量開放中心易放大環境雜訊，保留高比例獨立空間最能維持清明。",
  },
};

export const HD_CONNECTION_CHANNEL_META: Record<
  HDConnectionChannelKind,
  { labelZh: string; enName: string; plainEssence: string }
> = {
  electromagnetic: {
    labelZh: "電磁通道",
    enName: "Electromagnetic",
    plainEssence: "各持一端閘門、一碰面瞬間接通的化學火花與互補引力",
  },
  companionship: {
    labelZh: "夥伴通道",
    enName: "Companionship",
    plainEssence: "雙方各自擁有同一條完整通道，最不費力的同頻理解",
  },
  dominance: {
    labelZh: "主導通道",
    enName: "Dominance",
    plainEssence: "一方完整定義、另一方雙端皆空，形成單向帶領與學習氣場",
  },
  compromise: {
    labelZh: "妥協通道",
    enName: "Compromise",
    plainEssence: "一方完整定義、另一方僅持單邊懸掛閘門，最需要體諒與協調的磨合點",
  },
};

function getCompositeDefinitionProfile(definedCount: number): HDCompositeDefinitionProfile {
  if (definedCount >= 9) return HD_COMPOSITE_DEFINITION_DB["9-0"];
  if (definedCount === 8) return HD_COMPOSITE_DEFINITION_DB["8-1"];
  if (definedCount === 7) return HD_COMPOSITE_DEFINITION_DB["7-2"];
  if (definedCount === 6) return HD_COMPOSITE_DEFINITION_DB["6-3"];
  return {
    ...HD_COMPOSITE_DEFINITION_DB["5-4"],
    ratioKey: `${definedCount}-${9 - definedCount}`,
    titleZh: `${definedCount}-${9 - definedCount} 單獨相處（高彈性空間型）`,
  };
}

/**
 * Deterministic Human Design Dual-Person Connection Chart solver.
 */
export function analyzeHumanDesignComposite(
  hdA: HumanDesignResult,
  hdB: HumanDesignResult
): HumanDesignCompositeResult {
  const gatesA = new Set<number>([
    ...hdA.personality.map((p) => p.gate),
    ...hdA.design.map((d) => d.gate),
  ]);
  const gatesB = new Set<number>([
    ...hdB.personality.map((p) => p.gate),
    ...hdB.design.map((d) => d.gate),
  ]);

  const compositeDefinedCenters = new Set<HDCenterKey>([
    ...hdA.definedCenters,
    ...hdB.definedCenters,
  ]);

  const electromagnetic: HDCompositeChannelHit[] = [];
  const companionship: HDCompositeChannelHit[] = [];
  const dominance: HDCompositeChannelHit[] = [];
  const compromise: HDCompositeChannelHit[] = [];

  for (const ch of ALL_CHANNELS) {
    const [g1, g2] = ch.gates;
    const a1 = gatesA.has(g1);
    const a2 = gatesA.has(g2);
    const b1 = gatesB.has(g1);
    const b2 = gatesB.has(g2);

    const aComplete = a1 && a2;
    const bComplete = b1 && b2;
    const aPartial = a1 !== a2;
    const bPartial = b1 !== b2;
    const unionComplete = (a1 || b1) && (a2 || b2);

    if (!unionComplete) continue;

    compositeDefinedCenters.add(ch.centers[0]);
    compositeDefinedCenters.add(ch.centers[1]);

    if (aComplete && bComplete) {
      const idx = companionship.length;
      companionship.push({
        kind: "companionship",
        kindLabel: "夥伴通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|p|${ch.id}|${idx}`, [
            `雙方原本都擁有 ${ch.id} ${ch.name}，在「${ch.theme}」上幾乎不用解釋就能彼此懂對方。`,
            `同具 ${ch.id} ${ch.name} 讓你們在「${ch.theme}」領域節奏一致，討論決策時特別省力默契。`,
            `這條共享的 ${ch.id} ${ch.name} 是彼此最穩的同頻底盤，遇事往往能不約而同想到一塊。`,
          ])
        ),
      });
    } else if (!aComplete && !bComplete) {
      const idx = electromagnetic.length;
      const aGate = a1 ? g1 : g2;
      const bGate = b1 ? g1 : g2;
      const gAMeta = HD_GATES_DB[aGate];
      const gBMeta = HD_GATES_DB[bGate];
      electromagnetic.push({
        kind: "electromagnetic",
        kindLabel: "電磁通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|e|${ch.id}|${idx}`, [
            `甲方持 ${aGate} 號（${gAMeta?.iching || ""}）× 乙方持 ${bGate} 號（${gBMeta?.iching || ""}）一碰即接通 ${ch.id} ${ch.name}，激發出「${ch.theme}」的強烈火花。`,
            `${aGate} 號與 ${bGate} 號互補接通 ${ch.id} ${ch.name}，兩人合體時能瞬間點亮「${ch.theme}」的嶄新動能，磁吸感鮮明。`,
            `各持半邊閘門（甲 ${aGate} 號／乙 ${bGate} 號）共構 ${ch.id} ${ch.name}，在「${ch.theme}」上能創造出單獨一人難以激發的化學綜效。`,
          ])
        ),
      });
    } else if (aComplete && !b1 && !b2) {
      const idx = dominance.length;
      dominance.push({
        kind: "dominance",
        kindLabel: "主導通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        dominantSide: "A",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|dA|${ch.id}|${idx}`, [
            `甲方自帶完整 ${ch.id} ${ch.name}，能自然帶領乙方體驗「${ch.theme}」的節奏。`,
            `在 ${ch.id} ${ch.name} 的議題上，甲方具備穩定主場優勢，交由甲方掌舵「${ch.theme}」最能事半功倍。`,
            `甲方完整的 ${ch.id} ${ch.name} 會成為乙方的學習窗口，只要保持平等尊重，能替關係注入清晰方向。`,
          ])
        ),
      });
    } else if (bComplete && !a1 && !a2) {
      const idx = dominance.length;
      dominance.push({
        kind: "dominance",
        kindLabel: "主導通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        dominantSide: "B",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|dB|${ch.id}|${idx}`, [
            `乙方自帶完整 ${ch.id} ${ch.name}，能自然引導甲方打開「${ch.theme}」的新視野。`,
            `在 ${ch.id} ${ch.name} 領域由乙方天然領航，分工上讓乙方主導「${ch.theme}」相關判斷最為流暢。`,
            `乙方完整的 ${ch.id} ${ch.name} 替兩人補上穩健定力，甲方樂於借力時最能發揮互補效益。`,
          ])
        ),
      });
    } else if (aComplete && bPartial) {
      const idx = compromise.length;
      const bGate = b1 ? g1 : g2;
      compromise.push({
        kind: "compromise",
        kindLabel: "妥協通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        dominantSide: "A",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|cA|${ch.id}|${idx}`, [
            `甲方握有完整 ${ch.id} ${ch.name}、乙方僅持 ${bGate} 號單端；討論「${ch.theme}」時乙方容易覺得自己必須配合甲方步調，宜多留表達空間。`,
            `${ch.id} ${ch.name} 屬甲方主導的結構張力點（乙方持 ${bGate} 號）；涉及「${ch.theme}」時事前對齊期待，可避免乙方累積無聲委屈。`,
            `面對「${ch.theme}」議題，甲方節奏較強勢而乙方易感被牽動；把 ${ch.id} ${ch.name} 的決策規則講明，就能化解結構性拉鋸。`,
          ])
        ),
      });
    } else if (bComplete && aPartial) {
      const idx = compromise.length;
      const aGate = a1 ? g1 : g2;
      compromise.push({
        kind: "compromise",
        kindLabel: "妥協通道",
        channelId: ch.id,
        channelName: ch.name,
        circuit: ch.circuit || "集體邏輯迴路",
        dominantSide: "B",
        detail: sanitizeHdZh(
          pickHdVariant(`comp|cB|${ch.id}|${idx}`, [
            `乙方握有完整 ${ch.id} ${ch.name}、甲方僅持 ${aGate} 號單端；面對「${ch.theme}」議題時甲方較易感到遷就，事前說清期待最能減少內耗。`,
            `${ch.id} ${ch.name} 由乙方握有完整通道、甲方僅持 ${aGate} 號；處理「${ch.theme}」時宜多聽甲方心聲，讓雙方步調都能被妥善照顧。`,
            `在「${ch.theme}」上乙方天然氣場較強，甲方容易不知不覺配合；把 ${ch.id} ${ch.name} 相關界線先談好最能長久和諧。`,
          ])
        ),
      });
    }
  }

  const definedCenterCount = compositeDefinedCenters.size;
  const openCenterCount = 9 - definedCenterCount;
  const definitionProfile = getCompositeDefinitionProfile(definedCenterCount);

  const emNames = electromagnetic.slice(0, 2).map((c) => `${c.channelId} ${c.channelName}`).join("、");
  const compNames = companionship.slice(0, 2).map((c) => `${c.channelId} ${c.channelName}`).join("、");
  const comprNames = compromise.slice(0, 2).map((c) => `${c.channelId} ${c.channelName}`).join("、");

  const headline = `${definitionProfile.titleZh}｜電磁 ${electromagnetic.length} ・夥伴 ${companionship.length} ・主導 ${dominance.length} ・妥協 ${compromise.length}`;

  const overallParts: string[] = [
    `兩人疊盤形成【${definitionProfile.titleZh}】：${definitionProfile.relationalGuide}`,
  ];
  if (electromagnetic.length > 0) {
    overallParts.push(`最強化學火花來自 ${electromagnetic.length} 條電磁通道（${emNames}），彼此一靠近就能補齊對方原本沒有的動能。`);
  }
  if (companionship.length > 0) {
    overallParts.push(`默契底盤由 ${companionship.length} 條夥伴通道（${compNames}）托住，相處自然省力。`);
  }
  if (compromise.length > 0) {
    overallParts.push(`最需體諒的磨合點在 ${compromise.length} 條妥協通道（${comprNames}），先理解這是結構節奏差就能大幅降溫。`);
  }

  const romanceSummary =
    electromagnetic.length > 0
      ? `人類圖合盤屬【${definitionProfile.titleZh}】，共激發 ${electromagnetic.length} 條電磁通道（${emNames}）——這正是雙方特別來電、彼此互補的核心吸引源；${compromise.length > 0 ? `同時留意 ${comprNames} 的妥協張力，輪流主導會更甜蜜。` : "且妥協通道偏少，日常相處少見委屈拉扯。"}`
      : `人類圖合盤屬【${definitionProfile.titleZh}】，偏向溫潤耐看的陪伴型氣場${companionship.length > 0 ? `（共享 ${compNames} 夥伴通道）` : ""}；${definitionProfile.relationalGuide}`;

  const businessSummary =
    dominance.length > 0 || electromagnetic.length > 0
      ? `人類圖合盤呈【${definitionProfile.titleZh}】：${electromagnetic.length > 0 ? `透過 ${emNames} 電磁互補能做出單打獨鬥做不到的專案綜效；` : ""}${dominance.length > 0 ? `${dominance.length} 條主導通道適合直接轉成明確分工權責；` : ""}${compromise.length > 0 ? `涉及 ${comprNames} 妥協通道的業務務必白紙黑字切開拍板權。` : "合作權責邊界相對清爽。"}`
      : `人類圖合盤屬【${definitionProfile.titleZh}】，${definitionProfile.relationalGuide}`;

  const classicalNote = `${definitionProfile.classicalBasis}（依 Ra Uru Hu《人類圖全書》雙人連線圖四類通道互動法則推演）。`;

  return {
    definedCenterCount,
    openCenterCount,
    definitionProfile,
    electromagnetic,
    companionship,
    dominance,
    compromise,
    headline,
    romanceSummary,
    businessSummary,
    overallSummary: overallParts.join(" "),
    classicalNote,
  };
}
