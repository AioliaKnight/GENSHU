"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { animate, m, useDragControls, useMotionValue, useTransform, type PanInfo } from "framer-motion";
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
 * Accessible Radix UI Dialog primitive styled for GENSHU · 玄樞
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
  const [isMobileSheet, setIsMobileSheet] = useState(false);
  const dragControls = useDragControls();
  const sheetY = useMotionValue(0);
  const backdropOpacity = useTransform(sheetY, [0, 320], [1, 0]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobileSheet(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (open) sheetY.set(0);
  }, [open, sheetY]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 88 || info.velocity.y > 420) {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        try {
          navigator.vibrate(6);
        } catch {
          // ignore
        }
      }
      animate(sheetY, 440, {
        type: "spring",
        stiffness: 420,
        damping: 38,
        onComplete: () => {
          onOpenChange(false);
          sheetY.set(0);
        },
      });
    } else {
      animate(sheetY, 0, { type: "spring", stiffness: 460, damping: 36 });
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <m.div
            style={isMobileSheet ? { opacity: backdropOpacity } : undefined}
            className="fixed inset-0 z-[95] bg-black/55 animate-modal-fade overscroll-contain"
          />
        </Dialog.Overlay>
        <div className="fixed inset-0 z-[96] flex items-end sm:items-center justify-center sm:p-4 pointer-events-none overscroll-contain">
          <Dialog.Content
            asChild
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <m.div
              style={isMobileSheet ? { y: sheetY } : undefined}
              drag={isMobileSheet ? "y" : false}
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 440 }}
              dragElastic={{ top: 0.04, bottom: 0.25 }}
              onDragEnd={isMobileSheet ? handleDragEnd : undefined}
              className={`pointer-events-auto relative w-full ${maxWidthClass} ${contentClassName} bg-[var(--bg-card)] text-[var(--text-main)] rounded-t-2xl sm:rounded-2xl border border-[var(--border-strong)] overflow-hidden flex flex-col focus:outline-none animate-modal-spring overscroll-contain will-change-transform`}
            >
              {/* Signature Song Ru-Celadon to Tea-Gold Glaze Hairline */}
              <div className="header-brand-hairline w-full shrink-0" aria-hidden="true" />
              <div
                onPointerDown={(e) => {
                  if (isMobileSheet) dragControls.start(e);
                }}
                className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0 touch-none cursor-grab active:cursor-grabbing"
              >
                <span className="w-10 h-1 rounded-full bg-[var(--border-strong)]/80" />
              </div>

              {/* Header */}
              <div
                onPointerDown={(e) => {
                  if (isMobileSheet) dragControls.start(e);
                }}
                className="song-dialog-header px-4 py-3 sm:px-5 sm:py-4 border-b border-[var(--accent-gold)]/20 flex items-center justify-between gap-2.5 sm:gap-3 shrink-0 touch-none sm:touch-auto"
              >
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
                  onPointerDown={(e) => e.stopPropagation()}
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-xl surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer touch-manipulation btn-tactile shrink-0 transition-colors"
                  aria-label="關閉視窗"
                >
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>

            {/* Body */}
            <div className={`min-h-0 ${bodyClassName} ${footer ? "pb-3" : "pb-[max(1.25rem,env(safe-area-inset-bottom))]"}`}>
              {children}
            </div>

            {/* Optional Sticky Footer (e.g. Prev/Next Navigation) */}
            {footer && (
              <div className="px-4 sm:px-5 py-3 border-t border-[var(--border-subtle)] surface-elevated/70 shrink-0 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
                {footer}
              </div>
            )}
            </m.div>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
