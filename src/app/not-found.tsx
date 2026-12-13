import Link from "next/link";
import { Compass, HeartHandshake, Home, Layers } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center p-4 sm:p-6">
      <div className="surface-card rounded-2xl border border-[var(--border-subtle)] max-w-lg w-full p-6 sm:p-8 space-y-5 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--accent-gold-bg)] tone-gold border border-[var(--accent-gold)]/30 font-serif font-extrabold text-lg tracking-widest mx-auto">
          玄樞
        </div>
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold tracking-widest uppercase tone-gold">
            404 · PAGE NOT FOUND
          </div>
          <h1 className="text-xl font-extrabold text-[var(--text-main)]">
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
            className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-semibold"
          >
            <Layers className="w-3.5 h-3.5 tone-indigo" />
            東西十脈論證
          </Link>
          <Link
            href="/?tab=tools"
            className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-semibold"
          >
            <HeartHandshake className="w-3.5 h-3.5 tone-cinnabar" />
            雙人合盤工坊
          </Link>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <Compass className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
          <span>天機玄樞 MingLi Studio｜人類原廠使用說明書</span>
        </div>
      </div>
    </div>
  );
}
