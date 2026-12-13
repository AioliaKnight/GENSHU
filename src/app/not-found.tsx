import Link from "next/link";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { Compass, HeartHandshake, Home, Layers } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center p-4 sm:p-6">
      <div className="relative antique-frame archival-corner-frame rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 text-center overflow-hidden">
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
              您造訪的網址可能已更名或不存在。請從下方快捷入口回到「人類原廠使用說明書」十脈排盤工作台。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <Link
              href="/"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-imperial font-bold"
            >
              <Home className="w-3.5 h-3.5" />
              原廠總論
            </Link>
            <Link
              href="/?tab=cross"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold transition-colors"
            >
              <Layers className="w-3.5 h-3.5 tone-indigo" />
              東西十脈論證
            </Link>
            <Link
              href="/?tab=tools"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold transition-colors"
            >
              <HeartHandshake className="w-3.5 h-3.5 tone-cinnabar" />
              雙人合盤工坊
            </Link>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Compass className="w-3.5 h-3.5 tone-gold" />
            <span>天機玄樞 MingLi Studio｜人類原廠使用說明書</span>
          </div>
        </div>
      </div>
    </div>
  );
}
