/**
 * Route-change enter transition.
 *
 * A template remounts on every navigation, so wrapping the page here gives
 * SPA route changes (landing -> /home, studio to studio) a restrained fade
 * instead of a hard cut. Cross-document navigations (/night, /dream) are
 * carried by the View Transitions wordmark morph in globals.css; the root
 * crossfade stays off there because the fixed dock/header live in the root
 * snapshot and vanish on iOS Safari when it fades.
 *
 * The animation itself (.animate-page-enter) is opacity-only on phones so
 * the fixed bottom dock never re-anchors to this wrapper mid-transition.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}
