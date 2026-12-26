/**
 * Cross-subdomain Supabase auth cookie options.
 * Share cookies on genshu.app / *.genshu.app only.
 * localhost, 127.0.0.1, and *.vercel.app keep host-only cookies.
 */

export interface GenshuAuthCookieOptions {
  path: "/";
  sameSite: "lax";
  secure: boolean;
  domain?: ".genshu.app";
}

export function hostnameFromHostHeader(hostHeader: string | null | undefined): string {
  if (!hostHeader) return "";
  return hostHeader.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function shouldShareGenshuAuthCookie(hostname: string | null | undefined): boolean {
  const host = (hostname || "").trim().toLowerCase().replace(/\.$/, "");
  if (!host) return false;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") return false;
  if (host.endsWith(".vercel.app") || host === "vercel.app") return false;
  return host === "genshu.app" || host.endsWith(".genshu.app");
}

export function getGenshuAuthCookieOptions(
  hostname: string | null | undefined
): GenshuAuthCookieOptions {
  if (shouldShareGenshuAuthCookie(hostname)) {
    return {
      path: "/",
      sameSite: "lax",
      secure: true,
      domain: ".genshu.app",
    };
  }
  return {
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  };
}

export function mergeGenshuAuthCookieOptions<T extends Record<string, unknown>>(
  hostname: string | null | undefined,
  options?: T
): T & GenshuAuthCookieOptions {
  return {
    ...(options ?? ({} as T)),
    ...getGenshuAuthCookieOptions(hostname),
  };
}
