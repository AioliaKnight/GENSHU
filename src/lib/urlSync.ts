/**
 * Lightweight client-side URL query sync helper for secondary sub-tabs (?sub=...)
 * Keeps deep-links shareable without disturbing primary ?tab= or hash anchors.
 */

export function readUrlSubTab<T extends string>(allowed: readonly T[], fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const sub = new URLSearchParams(window.location.search).get("sub");
    if (sub && (allowed as readonly string[]).includes(sub)) {
      return sub as T;
    }
  } catch {
    // ignore malformed URL
  }
  return fallback;
}

export function syncUrlSubTab(sub: string | null): void {
  if (typeof window === "undefined") return;
  try {
    const nextUrl = new URL(window.location.href);
    if (!sub) {
      nextUrl.searchParams.delete("sub");
    } else {
      nextUrl.searchParams.set("sub", sub);
    }
    const target = nextUrl.pathname + nextUrl.search + nextUrl.hash;
    if (target !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState({ ...(window.history.state || {}), sub }, "", target);
    }
  } catch {
    // ignore history restrictions
  }
}
