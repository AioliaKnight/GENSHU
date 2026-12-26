const STATIC_EXT_RE = /\.(?:svg|png|jpe?g|gif|webp|ico|mp3|woff2?|txt|xml|json|webmanifest|map|css|js)$/i;

export const STORY_SITE_URL = "https://story.genshu.app";

export function hostnameFromHostHeader(hostHeader: string | null | undefined): string {
  if (!hostHeader) return "";
  return hostHeader.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function isStoryHostname(hostname: string | null | undefined): boolean {
  const host = (hostname || "").trim().toLowerCase();
  return host === "story.genshu.app" || host === "story.localhost";
}

export function isStoryHostHeader(hostHeader: string | null | undefined): boolean {
  return isStoryHostname(hostnameFromHostHeader(hostHeader));
}

export function shouldSkipStoryRewrite(pathname: string): boolean {
  if (!pathname) return true;
  if (pathname.startsWith("/_next")) return true;
  if (pathname.startsWith("/api")) return true;
  if (pathname === "/story" || pathname.startsWith("/story/")) return true;
  if (pathname === "/sitemap.xml" || pathname === "/robots.txt") return true;
  if (pathname === "/favicon.ico" || pathname === "/favicon.svg") return true;
  if (STATIC_EXT_RE.test(pathname)) return true;
  return false;
}

export function resolveStoryRewritePath(pathname: string): string | null {
  if (shouldSkipStoryRewrite(pathname)) return null;
  if (pathname === "/") return "/story";
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 1) return `/story/${parts[0]}`;
  if (parts.length === 2) return `/story/${parts[0]}/${parts[1]}`;
  return null;
}

export function storyPublicPath(bookSlug?: string, chapterSlug?: string, storyHost = false): string {
  if (storyHost) {
    if (bookSlug && chapterSlug) return `/${bookSlug}/${chapterSlug}`;
    if (bookSlug) return `/${bookSlug}`;
    return "/";
  }
  if (bookSlug && chapterSlug) return `/story/${bookSlug}/${chapterSlug}`;
  if (bookSlug) return `/story/${bookSlug}`;
  return "/story";
}
