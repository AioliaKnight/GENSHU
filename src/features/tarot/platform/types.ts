import type {
  DrawnTarotCard,
  ElementName,
  NatalChartResult,
  NatalTarotSummary,
  TarotSpreadId,
} from "@/lib/types";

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
  enableSplash: boolean;
}

export const DEFAULT_TAROT_SETTINGS: TarotAppSettings = {
  allowReversed: true,
  readingDepth: "classical",
  enableSound: false,
  enableHaptics: true,
  enableSplash: true,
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
  playTone(kind: "shuffle" | "flip" | "chime"): void;
  hideNativeSplash(): Promise<void>;
  configureStatusBarDark(): Promise<void>;
  shareText(payload: { title: string; text: string; url?: string }): Promise<boolean>;
}
