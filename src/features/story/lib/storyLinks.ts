import { isStoryHostname, storyPublicPath } from "./storyHost";

export function storyHref(bookSlug?: string, chapterSlug?: string, hostname?: string): string {
  const host =
    hostname ||
    (typeof window !== "undefined" ? window.location.hostname : "");
  return storyPublicPath(bookSlug, chapterSlug, isStoryHostname(host));
}

export function genshuStudioHref(module: string): string {
  const path = module === "natal" ? "/natal" : module === "home" ? "/home" : `/${module}`;
  return `https://www.genshu.app${path}`;
}
