import type {
  ElementName,
  NatalChartResult,
  NatalTarotSummary,
  TarotSpreadId,
} from "@/lib/types";
import type { TarotRitualTone, TarotSoundscapeId } from "./soundscapeEngine";

export type { TarotRitualTone, TarotSoundscapeId };

export type TarotAppTab =
  | "today"
  | "divination"
  | "academy"
  | "atlas"
  | "journal";

export type TarotAppMode = "embedded" | "standalone";

export type TarotReadingDepth = "intuitive" | "classical";

export interface TarotAppSettings {
  allowReversed: boolean;
  readingDepth: TarotReadingDepth;
  enableSound: boolean;
  enableHaptics: boolean;
  ambientTrack: TarotSoundscapeId;
  ambientVolume: number;
}

export const DEFAULT_TAROT_SETTINGS: TarotAppSettings = {
  allowReversed: true,
  readingDepth: "classical",
  enableSound: true,
  enableHaptics: true,
  ambientTrack: "singing_bowl",
  ambientVolume: 0.45,
};

export interface TarotQuizStats {
  answered: number;
  correct: number;
  streak: number;
  bestStreak: number;
}

export const DEFAULT_TAROT_QUIZ_STATS: TarotQuizStats = {
  answered: 0,
  correct: 0,
  streak: 0,
  bestStreak: 0,
};

export interface TarotJournalCardSnapshot {
  cardId: string;
  name: string;
  nameEn: string;
  positionLabel: string;
  reversed: boolean;
  element: string;
}

export interface TarotJournalEntry {
  id: string;
  createdAt: string;
  question: string;
  spreadId: TarotSpreadId;
  spreadName: string;
  cards: TarotJournalCardSnapshot[];
  note: string;
  verifiedStatus?: "pending" | "resonated" | "shifted";
  source?: "digital" | "physical";
  deckName?: string;
}

export interface TarotHostBridge {
  natalTarot?: NatalTarotSummary;
  natalChart?: NatalChartResult;
  targetYear?: number;
  userXiYong?: ElementName[];
  onOpenKabbalah?: () => void;
  onOpenNatal?: () => void;
}

export interface TarotPlatformAdapter {
  readonly runtime: "web" | "capacitor-ios" | "capacitor-android";
  readonly isNative: boolean;
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  haptic(style: "light" | "medium" | "selection"): Promise<void>;
  playTone(kind: TarotRitualTone): void;
  startAmbient(track: TarotSoundscapeId, volume: number): void;
  stopAmbient(): void;
  setAmbientVolume(volume: number): void;
  hideNativeSplash(): Promise<void>;
  configureStatusBarDark(): Promise<void>;
  shareText(payload: { title: string; text: string; url?: string }): Promise<boolean>;
}
