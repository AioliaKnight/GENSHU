import Link from "next/link";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { Compass, HeartHandshake, Home, Layers } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center p-4 sm:p-6">
      <div className="relative antique-frame archival-corner-frame rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-5 text-center overflow-hidden">
        <CelestialArchivalBackdrop align="center" />
        <div className="relative z-10 space-y-5">
          <div className="flex justify-center">
            <BrandEmblem size={54} variant="seal" />
          </div>
          <div className="space-y-1.5">
            <div className="editorial-eyebrow">
              404 · PAGE NOT FOUND
            </div>
            <h1 className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.06em] text-[var(--text-main)]">
              查無此命理章節頁面
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              此處卷軸暫時留白。請從下方入口返回 APP 首頁、原廠總論，或重新瀏覽產品介紹。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <Link
              href="/home"
              className="min-h-[42px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-imperial btn-tactile font-bold"
            >
              <Home className="w-3.5 h-3.5" />
              APP 首頁
            </Link>
            <Link
              href="/overview"
              className="min-h-[42px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold transition-colors"
            >
              <Layers className="w-3.5 h-3.5 tone-indigo" />
              原廠總論
            </Link>
            <Link
              href="/"
              className="min-h-[42px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold transition-colors"
            >
              <HeartHandshake className="w-3.5 h-3.5 tone-cinnabar" />
              產品介紹
            </Link>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Compass className="w-3.5 h-3.5 tone-gold" />
            <span>GENSHU · 玄樞｜東西方命理與自我覺察書房</span>
          </div>
        </div>
      </div>
    </div>
  );
}
