export type ChapterAccessTier = "free" | "preview" | "paid_unlock" | "subscription";
export type ChapterStatus = "draft" | "scheduled" | "published";

export type StoryCtaModule = "bazi" | "ziwei" | "natal" | "home" | "tarot";

export interface StoryDesignerNote {
  id: string;
  title: string;
  items: string[];
  sectionId: string;
  kind: "designer" | "dynamic_slot" | "spec";
}

export interface StoryDynamicSlot {
  id: string;
  title: string;
  instruction: string;
  sampleDialogue: string;
  sectionId: string;
}

export type StoryBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "hr" }
  | { type: "designer_note"; note: StoryDesignerNote }
  | { type: "spec"; note: StoryDesignerNote }
  | { type: "dynamic_slot"; slot: StoryDynamicSlot };

export interface StorySection {
  id: string;
  heading: string;
  level: 1 | 2 | 3;
  blocks: StoryBlock[];
  designerNotes: StoryDesignerNote[];
  dynamicSlots: StoryDynamicSlot[];
}

export interface ParsedStoryDocument {
  title: string;
  specNote: StoryDesignerNote | null;
  sections: StorySection[];
  designerNotes: StoryDesignerNote[];
  dynamicSlots: StoryDynamicSlot[];
  wordCount: number;
  readingMinutes: number;
  pureNovelText: string;
}

export interface StoryChapter {
  bookSlug: string;
  chapterSlug: string;
  title: string;
  subtitle: string;
  order: number;
  accessTier: ChapterAccessTier;
  status: ChapterStatus;
  publishedAt: string | null;
  scheduledFor: string | null;
  wordCount: number;
  readingMinutes: number;
  ctaModule: StoryCtaModule;
  ctaTitle: string;
  ctaBody: string;
  sourceFile: string | null;
  markdown: string | null;
}

export interface StoryBook {
  slug: string;
  title: string;
  subtitle: string;
  synopsis: string;
  coverSrc: string;
  coverAlt: string;
  statusLabel: string;
  settingFile: string;
  chapters: StoryChapter[];
}

export interface StoryCharacterDossier {
  name: string;
  role: string;
  summary: string;
}

export interface StorySettingDossier {
  title: string;
  lead: string;
  world: string;
  characters: StoryCharacterDossier[];
  rawMarkdown: string;
}

export interface StoryProgressState {
  bookSlug: string;
  chapterSlug: string;
  scrollPercent: number;
  completed: string[];
  updatedAt: string;
}

export interface StoryReaderPrefs {
  fontSize: "sm" | "md" | "lg";
  lineHeight: "tight" | "normal" | "loose";
  showDesignerNotes: boolean;
}
