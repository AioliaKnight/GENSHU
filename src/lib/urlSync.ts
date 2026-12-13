/**
 * Lightweight client-side URL query sync & reliable scroll-to-top helpers
 * for primary tabs (?tab=...) and secondary sub-tabs (?sub=...).
 */

/**
 * Reliably resets viewport scroll to the top on tab/sub-tab transitions.
 * Uses instant scrolling (immune to CSS `scroll-behavior: smooth` cancellation
 * during React commits or `next/dynamic` chunk mounts) plus a next-frame guard.
 */
export function scrollPageToTop(): void {
  if (typeof window === "undefined") return;
  const reset = () => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  };
  reset();
  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(reset);
  }
}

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
    nextUrl.hash = "";
    const target = nextUrl.pathname + nextUrl.search;
    if (target !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState({ ...(window.history.state || {}), sub }, "", target);
    }
  } catch {
    // ignore history restrictions
  }
}
