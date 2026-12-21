import { TAROT_78_DECK, type TarotCardDef } from "../data/tarot78DB";
import {
  DAILY_ARCANA_TIER_META,
  DAILY_TAROT_PLAYBOOK_DB,
  type TarotElement4,
} from "../data/actionAndNarrativePlaybookDB";
import { fnv1a32 } from "../utils/mathCore";
import { taipeiToday } from "../utils/taipeiTime";
import { DAILY_TAROT_MANTRA_FRAMES, pickSiteLexicon } from "../data/siteWideLexiconDB";

export interface DailyTarotReading {
  dateStr: string;
  card: TarotCardDef;
  orientation: "upright" | "reversed";
  orientationLabel: string;
  dailyMantra: string;
  coreMessage: string;
  gentleCaution: string;
  microAction: string;
  shareQuote: string;
  /** v9.69: Arcana tier rhythm tag & daily focus arena */
  energyPhase?: string;
  focusArena?: string;
  tierFraming?: string;
}

/**
 * Fast, deterministic FNV-1a 32-bit hash so the same calendar date + user signature
 * always yields the exact same Daily Arcana card and playbook variant all day long.
 */

function normalizeElement4(raw: string): TarotElement4 {
  if (raw.includes("火")) return "火";
  if (raw.includes("土")) return "土";
  if (raw.includes("水")) return "水";
  return "風";
}

function resolveArcanaTier(
  card: TarotCardDef
): "major" | "court" | "minor_early" | "minor_mid" | "minor_late" {
  if (card.suit === "major") return "major";
  if (/(侍者|騎士|皇后|國王|Page|Knight|Queen|King)/.test(`${card.name} ${card.nameEn}`)) {
    return "court";
  }
  const num = card.number ?? 5;
  if (num <= 3) return "minor_early";
  if (num <= 7) return "minor_mid";
  return "minor_late";
}

/**
 * Draws a stable, deterministic "Card of the Day" (今日一牌) for a given YYYY-MM-DD
 * calendar date and personal seed (e.g. user name + birth date).
 */
export function drawDailyTarotCard(dateStr: string, userSeed = "guest"): DailyTarotReading {
  const cleanDate = dateStr.trim() || taipeiToday();
  const cleanSeed = userSeed.trim() || "guest";
  const h1 = fnv1a32(`GENSHU_DAILY_ARCANA|${cleanDate}|${cleanSeed}`);
  const h2 = fnv1a32(`GENSHU_DAILY_ORIENT|${cleanDate}|${cleanSeed}`);
  const h3 = fnv1a32(`GENSHU_DAILY_VARIANT|${cleanDate}|${cleanSeed}`);

  const cardIndex = h1 % TAROT_78_DECK.length;
  const card = TAROT_78_DECK[cardIndex];
  // ~72% upright, ~28% reversed for grounded daily guidance
  const orientation: "upright" | "reversed" = h2 % 100 < 72 ? "upright" : "reversed";
  const isUpright = orientation === "upright";

  const activeKeywords = isUpright ? card.uprightKeywords : card.reversedKeywords;
  const keywords = activeKeywords.slice(0, 3).join("・");
  const primaryText = isUpright ? card.uprightMeaning : card.reversedMeaning;

  const el4 = normalizeElement4(card.element);
  const pool = isUpright
    ? DAILY_TAROT_PLAYBOOK_DB[el4].upright
    : DAILY_TAROT_PLAYBOOK_DB[el4].reversed;
  const variant = pool[(h3 + cardIndex) % pool.length];
  const tierMeta = DAILY_ARCANA_TIER_META[resolveArcanaTier(card)];

  const mantraFrame = pickSiteLexicon(
    isUpright ? DAILY_TAROT_MANTRA_FRAMES.upright : DAILY_TAROT_MANTRA_FRAMES.reversed,
    `${cleanDate}|${cleanSeed}|${card.name}|${orientation}`,
    cardIndex
  );
  const dailyMantra = mantraFrame(isUpright ? keywords : activeKeywords[0] || card.name);

  const gentleCaution = variant.gentleCaution;
  const microAction = variant.microAction;

  const shareQuote = `【GENSHU · 玄樞・今日一牌 ${cleanDate}】${card.name}（${
    isUpright ? "正位" : "逆位"
  } · ${variant.focusArena}）\n${dailyMantra}\n今日小行動：${microAction}`;

  return {
    dateStr: cleanDate,
    card,
    orientation,
    orientationLabel: isUpright ? "正位" : "逆位",
    dailyMantra,
    coreMessage: primaryText,
    gentleCaution,
    microAction,
    shareQuote,
    energyPhase: tierMeta.phaseTag,
    focusArena: variant.focusArena,
    tierFraming: tierMeta.framing,
  };
}
