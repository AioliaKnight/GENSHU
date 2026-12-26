import type {
  ParsedStoryDocument,
  StoryBlock,
  StoryDesignerNote,
  StoryDynamicSlot,
  StorySection,
} from "../types";

const HEADING_RE = /^(#{1,3})\s+(.*)$/;
const HR_RE = /^(?:-{3,}|\*{3,}|_{3,})$/;
const LIST_RE = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/;
const QUOTE_RE = /^>\s?(.*)$/;
const TABLE_ROW_RE = /^\|(.+)\|$/;
const TABLE_SEP_RE = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/;
const ONE_COL_SEP_RE = /^\|\s*:?-{3,}:?\s*\|$/;

function stripMd(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\\([.\\])/g, "$1")
    .trim();
}

function slugify(text: string, fallback: string): string {
  const cleaned = stripMd(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || fallback;
}

function isTableRow(line: string): boolean {
  return TABLE_ROW_RE.test(line.trim());
}

function splitTableCells(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function classifyMetaHeader(header: string): { kind: "spec" | "designer" | "slot"; title: string } | null {
  const raw = stripMd(header).replace(/^【/, "").replace(/】$/, "").trim();
  if (raw === "專案規格與章節規劃") {
    return { kind: "spec", title: raw };
  }
  const designer = raw.match(/^遊戲設計備註｜(.+)$/);
  if (designer) return { kind: "designer", title: designer[1].trim() };
  const slot = raw.match(/^動態台詞插槽｜(.+)$/);
  if (slot) return { kind: "slot", title: slot[1].trim() };
  return null;
}

export function normalizeDesignerNoteItems(body: string): string[] {
  const withBreaks = body.replace(/\u000b/g, "\n").replace(/\r/g, "");
  const unescaped = withBreaks.replace(/(\d+)\\([.)])/g, "$1$2");
  const pieces = unescaped
    .split(/(?:^|\n|(?<=[。！？；]))\s*(?=\d+[.)]\s)/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (pieces.length <= 1) {
    const single = stripMd(unescaped.replace(/\n+/g, " ").trim());
    return single ? [single] : [];
  }
  return pieces.map((part) => stripMd(part.replace(/^\d+[.)]\s*/, "").replace(/\n+/g, " ").trim())).filter(Boolean);
}

function extractDynamicSlot(body: string, title: string, sectionId: string, index: number): StoryDynamicSlot {
  const normalized = body.replace(/\u000b/g, "\n").trim();
  const match = normalized.match(/^(（系統執行說明：[\s\S]*?）)\s*(「[\s\S]*」)\s*$/);
  if (match) {
    return {
      id: `slot-${sectionId}-${index}`,
      title,
      instruction: match[1].trim(),
      sampleDialogue: match[2].trim(),
      sectionId,
    };
  }
  const dialogue = normalized.match(/「[\s\S]*」/);
  return {
    id: `slot-${sectionId}-${index}`,
    title,
    instruction: dialogue ? normalized.replace(dialogue[0], "").trim() : normalized,
    sampleDialogue: dialogue ? dialogue[0].trim() : "",
    sectionId,
  };
}

function countWords(text: string): number {
  const cjk = text.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z0-9]+(?:'[A-Za-z0-9]+)?/g)?.length ?? 0;
  return cjk + latin;
}

function readingMinutesFor(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 400));
}

function parseMarkdownBlocks(markdown: string): {
  title: string;
  specNote: StoryDesignerNote | null;
  sections: StorySection[];
} {
  const lines = markdown.replace(/^\uFEFF/, "").split("\n");
  const sections: StorySection[] = [];
  let current: StorySection = {
    id: "lead",
    heading: "",
    level: 1,
    blocks: [],
    designerNotes: [],
    dynamicSlots: [],
  };
  let title = "";
  let specNote: StoryDesignerNote | null = null;
  let i = 0;
  let noteIndex = 0;
  let slotIndex = 0;

  const pushSection = () => {
    if (current.heading || current.blocks.length || current.designerNotes.length || current.dynamicSlots.length) {
      sections.push(current);
    }
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    const heading = trimmed.match(HEADING_RE);
    if (heading) {
      pushSection();
      const level = heading[1].length as 1 | 2 | 3;
      const text = stripMd(heading[2]);
      if (!title && level === 1) title = text;
      current = {
        id: slugify(text, `section-${sections.length + 1}`),
        heading: text,
        level,
        blocks: [{ type: "heading", level, text, id: slugify(text, `h-${sections.length + 1}`) }],
        designerNotes: [],
        dynamicSlots: [],
      };
      i += 1;
      continue;
    }

    if (HR_RE.test(trimmed)) {
      current.blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    if (
      isTableRow(trimmed) &&
      i + 2 < lines.length &&
      ONE_COL_SEP_RE.test(lines[i + 1].trim()) &&
      isTableRow(lines[i + 2].trim()) &&
      splitTableCells(trimmed).length === 1
    ) {
      const header = splitTableCells(trimmed)[0] || "";
      const body = splitTableCells(lines[i + 2].trim())[0] || "";
      const meta = classifyMetaHeader(header);
      if (meta?.kind === "spec") {
        specNote = {
          id: "spec-planning",
          title: meta.title,
          items: normalizeDesignerNoteItems(body),
          sectionId: current.id,
          kind: "spec",
        };
        current.blocks.push({ type: "spec", note: specNote });
        i += 3;
        continue;
      }
      if (meta?.kind === "designer") {
        noteIndex += 1;
        const note: StoryDesignerNote = {
          id: `note-${current.id}-${noteIndex}`,
          title: meta.title,
          items: normalizeDesignerNoteItems(body),
          sectionId: current.id,
          kind: "designer",
        };
        current.designerNotes.push(note);
        current.blocks.push({ type: "designer_note", note });
        i += 3;
        continue;
      }
      if (meta?.kind === "slot") {
        slotIndex += 1;
        const slot = extractDynamicSlot(body, meta.title, current.id, slotIndex);
        current.dynamicSlots.push(slot);
        current.blocks.push({ type: "dynamic_slot", slot });
        i += 3;
        continue;
      }
    }

    if (isTableRow(trimmed) && i + 1 < lines.length && TABLE_SEP_RE.test(lines[i + 1].trim())) {
      const headers = splitTableCells(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i].trim()) && !TABLE_SEP_RE.test(lines[i].trim())) {
        rows.push(splitTableCells(lines[i].trim()));
        i += 1;
      }
      current.blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (QUOTE_RE.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && QUOTE_RE.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(QUOTE_RE, "$1"));
        i += 1;
      }
      current.blocks.push({ type: "quote", text: quoteLines.join("\n") });
      continue;
    }

    if (LIST_RE.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && LIST_RE.test(lines[i].trim())) {
        items.push(stripMd(lines[i].trim().replace(LIST_RE, "$1")));
        i += 1;
      }
      current.blocks.push({ type: "list", items });
      continue;
    }

    const para: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !HEADING_RE.test(lines[i].trim()) &&
      !HR_RE.test(lines[i].trim()) &&
      !isTableRow(lines[i].trim()) &&
      !LIST_RE.test(lines[i].trim()) &&
      !QUOTE_RE.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    current.blocks.push({ type: "paragraph", text: para.join("") });
  }

  pushSection();
  if (!title) title = sections[0]?.heading || "未命名章節";
  return { title, specNote, sections };
}

export function renderPureNovelText(doc: Pick<ParsedStoryDocument, "sections">): string {
  const parts: string[] = [];
  for (const section of doc.sections) {
    for (const block of section.blocks) {
      if (block.type === "heading") parts.push(block.text);
      else if (block.type === "paragraph" || block.type === "quote") parts.push(block.text);
      else if (block.type === "list") parts.push(block.items.join("\n"));
      else if (block.type === "table") {
        parts.push(block.headers.join("｜"));
        for (const row of block.rows) parts.push(row.join("｜"));
      } else if (block.type === "dynamic_slot" && block.slot.sampleDialogue) {
        parts.push(block.slot.sampleDialogue);
      }
    }
  }
  return parts.join("\n\n").trim();
}

export function parseStoryMarkdown(markdown: string): ParsedStoryDocument {
  const { title, specNote, sections } = parseMarkdownBlocks(markdown);
  const designerNotes = sections.flatMap((section) => section.designerNotes);
  const dynamicSlots = sections.flatMap((section) => section.dynamicSlots);
  const pureNovelText = renderPureNovelText({ sections });
  const wordCount = countWords(pureNovelText);
  return {
    title,
    specNote,
    sections,
    designerNotes,
    dynamicSlots,
    wordCount,
    readingMinutes: readingMinutesFor(wordCount),
    pureNovelText,
  };
}

export function visibleBlocks(section: StorySection, showDesignerNotes: boolean): StoryBlock[] {
  return section.blocks.filter((block) => {
    if (block.type === "spec" || block.type === "designer_note") return showDesignerNotes;
    return true;
  });
}
