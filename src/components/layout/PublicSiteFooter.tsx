import Link from "next/link";
import { BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";

const FOOTER_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/", label: "首頁" },
  { href: "/home", label: "APP 首頁" },
  { href: "/trust", label: "信任與方法" },
  { href: "/research", label: "原創研究" },
  { href: "/wiki", label: "玄樞百科" },
  { href: "/pricing", label: "方案定價" },
  { href: "/privacy", label: "隱私權政策" },
  { href: "/terms", label: "服務條款" },
  { href: "/night", label: "夜間營業" },
  { href: "/dream", label: "夢境海關" },
  { href: "/support", label: "支援與資料刪除" },
];

export function PublicSiteFooter({
  maxWidthClass = "max-w-5xl",
}: {
  maxWidthClass?: string;
}) {
  return (
    <footer className="py-7 mt-8 border-t border-[var(--border-subtle)]/70 bg-[var(--bg-page)] text-[var(--text-muted)]">
      <div className={`${maxWidthClass} mx-auto px-4 sm:px-6 mb-5`}>
        <SongColophonRule compact />
      </div>
      <div
        className={`${maxWidthClass} mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs`}
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          <BrandLockup size="sm" variant="seal" />
          <span className="opacity-40" aria-hidden="true">·</span>
          <span>東西方命理與自我覺察書房（僅供文化與生活參考）</span>
        </div>
        <nav aria-label="頁尾導覽" className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
            <a href="mailto:info@genshu.app" className="inline-flex min-h-[40px] items-center font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
              客服聯絡：info@genshu.app
            </a>
          </nav>
      </div>
    </footer>
  );
}
