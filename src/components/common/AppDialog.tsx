"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface AppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  maxWidthClass?: string;
  contentClassName?: string;
  bodyClassName?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Accessible Radix UI Dialog primitive styled for GENSHU · 天機玄樞
 * - Flexbox viewport wrapper (eliminates translate-x/y + transform animation double-jump)
 * - Emil Kowalski custom easing curve (--ease-out-ui on desktop, --ease-drawer-ios on mobile)
 * - Strict overscroll-contain to prevent background scroll chaining on iOS/Android
 * - Prevents auto-focus viewport jump on mobile Safari/Chrome
 */
export function AppDialog({
  open,
  onOpenChange,
  title,
  description,
  icon,
  maxWidthClass = "sm:max-w-lg",
  contentClassName = "max-h-[86dvh]",
  bodyClassName = "overflow-y-auto flex-1 overscroll-contain",
  footer,
  children,
}: AppDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[95] bg-black/55 animate-modal-fade overscroll-contain" />
        <div className="fixed inset-0 z-[96] flex items-end sm:items-center justify-center sm:p-4 pointer-events-none overscroll-contain">
          <Dialog.Content
            onOpenAutoFocus={(e) => e.preventDefault()}
            className={`pointer-events-auto relative w-full ${maxWidthClass} ${contentClassName} bg-[var(--bg-card)] text-[var(--text-main)] rounded-t-2xl sm:rounded-2xl border border-[var(--border-strong)] overflow-hidden flex flex-col focus:outline-none animate-modal-spring overscroll-contain`}
          >
            {/* Single-Tone Song Ru-Celadon Top Hairline (Zero Traffic-Light Stripes) */}
            <div className="h-[2px] w-full bg-[var(--accent-brand)] shrink-0" />
            <div className="sm:hidden flex justify-center pt-2 pb-0.5 shrink-0">
              <span className="w-10 h-1 rounded-full bg-[var(--border-strong)]/70" />
            </div>

            {/* Header */}
            <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2.5 sm:gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                {icon && (
                  <div className="w-9 h-9 rounded-xl btn-imperial flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                )}
                <div className="min-w-0">
                  <Dialog.Title className="font-serif-editorial font-bold text-[15px] sm:text-base truncate">
                    {title}
                  </Dialog.Title>
                  {description && (
                    <Dialog.Description className="text-[11px] text-[var(--text-muted)] line-clamp-2 sm:truncate mt-0.5">
                      {description}
                    </Dialog.Description>
                  )}
                </div>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="w-10 h-10 rounded-xl surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer touch-manipulation btn-tactile shrink-0 transition-colors"
                  aria-label="關閉視窗"
                >
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>

            {/* Body */}
            <div className={`${bodyClassName} ${footer ? "pb-3" : "pb-[max(1.25rem,env(safe-area-inset-bottom))]"}`}>
              {children}
            </div>

            {/* Optional Sticky Footer (e.g. Prev/Next Navigation) */}
            {footer && (
              <div className="px-4 sm:px-5 py-3 border-t border-[var(--border-subtle)] surface-elevated/70 shrink-0 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
                {footer}
              </div>
            )}
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
