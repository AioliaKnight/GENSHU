"use client";

import React from "react";
import { MobileDisclosureSection } from "@/components/common/EditorialPrimitives";

export interface ClassicalProseBlockProps {
  canon?: string;
  citation?: string;
  bridge?: string;
  action?: string;
  fallbackText?: string;
  /** When true, the classical quote sits in a collapsible drawer so 390px cards stay scannable. */
  collapsibleCanon?: boolean;
  canonDrawerTitle?: string;
  /** When true, plain bridge/action lead and the canon quote follows (wiki search-first). */
  plainFirst?: boolean;
  className?: string;
}

function formatCitationChip(citation: string): string {
  const trimmed = citation.replace(/^依據：/, "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("《") && trimmed.endsWith("》")) return trimmed;
  if (trimmed.includes("《") && trimmed.includes("》")) return trimmed;
  return `《${trimmed}》`;
}

function QuoteBlock({
  canon,
  citation,
}: {
  canon?: string;
  citation?: string;
}) {
  if (!canon && !citation) return null;
  const chip = citation ? formatCitationChip(citation) : "";
  return (
    <figure className="reading-well rounded-lg px-3.5 py-3 border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-brand)] space-y-2">
      {canon && (
        <blockquote className="font-serif-editorial text-[13px] sm:text-[14.5px] leading-[1.82] text-[var(--text-main)]">
          「{canon.replace(/^「|」$/g, "")}」
        </blockquote>
      )}
      {chip && (
        <figcaption className="inline-flex max-w-full items-center min-h-[28px] px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-medium text-[var(--text-secondary)] tracking-[0.02em] whitespace-normal break-words">
          {chip}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Shared three-part classical reading: canon quote → plain bridge → action cue.
 * Pure props only; never imports lexicon databases.
 */
export function ClassicalProseBlock({
  canon,
  citation,
  bridge,
  action,
  fallbackText,
  collapsibleCanon = false,
  canonDrawerTitle = "原典深讀",
  plainFirst = false,
  className = "",
}: ClassicalProseBlockProps) {
  const hasStructured = Boolean(canon || citation || bridge || action);
  if (!hasStructured && !fallbackText) return null;

  const quote = <QuoteBlock canon={canon} citation={citation} />;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {hasStructured ? (
        <>
          {(() => {
            const canonNode =
              canon || citation ? (
                collapsibleCanon ? (
                  <MobileDisclosureSection title={canonDrawerTitle} badge={citation ? formatCitationChip(citation) : undefined}>
                    {quote}
                  </MobileDisclosureSection>
                ) : (
                  quote
                )
              ) : null;
            const plainNode = (
              <>
                {bridge && (
                  <p className="editorial-prose text-[13px] sm:text-[14.5px] leading-[1.86] text-[var(--text-secondary)]">
                    {bridge}
                  </p>
                )}
                {action && (
                  <div className="editorial-callout callout-jade text-[12.5px] sm:text-[13px] leading-[1.78]">
                    <strong className="tone-jade">行動提醒：</strong>
                    {action}
                  </div>
                )}
              </>
            );
            return plainFirst ? (
              <>
                {plainNode}
                {canonNode}
              </>
            ) : (
              <>
                {canonNode}
                {plainNode}
              </>
            );
          })()}
        </>
      ) : (
        <p className="editorial-prose text-[13px] sm:text-[14.5px] leading-[1.86] text-[var(--text-secondary)]">
          {fallbackText}
        </p>
      )}
    </div>
  );
}
