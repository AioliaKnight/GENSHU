import type { StoryBlock } from "../types";

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-medium text-[var(--text-main)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part.replace(/\\([.\\])/g, "$1")}</span>;
  });
}

export function StoryMarkdownBlocks({
  blocks,
  fontSizeClass,
  lineHeightClass,
}: {
  blocks: StoryBlock[];
  fontSizeClass: string;
  lineHeightClass: string;
}) {
  return (
    <div className={`space-y-5 ${fontSizeClass} ${lineHeightClass} text-[var(--text-main)]`}>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 1 ? "h1" : block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={`${block.id}-${index}`}
              id={block.id}
              className="scroll-mt-28 font-[family-name:var(--font-noto-serif-tc)] text-[1.35rem] font-medium tracking-wide text-[var(--text-main)]"
            >
              {block.text}
            </Tag>
          );
        }
        if (block.type === "paragraph") {
          return (
            <p key={index} className="text-pretty">
              {renderInline(block.text)}
            </p>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l-2 border-[var(--accent-gold-ornament)] pl-4 text-[var(--text-muted)]"
            >
              {renderInline(block.text)}
            </blockquote>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "table") {
          return (
            <div key={index} className="overflow-x-auto">
              <table className="w-full min-w-[20rem] border-collapse text-left text-[0.95rem]">
                <thead>
                  <tr>
                    {block.headers.map((header) => (
                      <th
                        key={header}
                        className="border-b border-[var(--border-subtle)] px-2 py-2 font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${rowIndex}-${cellIndex}`}
                          className="border-b border-[var(--border-subtle)] px-2 py-2 align-top text-[var(--text-muted)]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === "hr") {
          return <hr key={index} className="border-[var(--border-subtle)]" />;
        }
        if (block.type === "dynamic_slot") {
          return (
            <div key={block.slot.id} className="space-y-3">
              {block.slot.sampleDialogue ? (
                <p className="text-pretty">{renderInline(block.slot.sampleDialogue)}</p>
              ) : null}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
