/**
 * Clean URLs for the home page's sections: /work instead of /#work.
 * (/services is not one of them: it is a page of its own.)
 *
 * next.config.ts rewrites each path to "/", so a direct visit serves the home
 * page (canonical stays "/" - no duplicate content), and SectionScroller
 * scrolls to the section. On the home page itself, SectionLink swaps the URL
 * with history.pushState and scrolls - no navigation, no preloader replay.
 */
export const SECTIONS: Record<string, string> = {
  "/work": "work",
  "/faq": "faq",
  "/contact": "contact",
};

export const HOME_PATHS = new Set(["/", ...Object.keys(SECTIONS)]);

/** Scroll to the section a home path names ("/" → the top). */
export function scrollToPath(path: string, behavior: ScrollBehavior) {
  const id = SECTIONS[path];
  const el = id ? document.getElementById(id) : null;
  if (el) el.scrollIntoView({ behavior, block: "start" });
  else window.scrollTo({ top: 0, behavior });
}
