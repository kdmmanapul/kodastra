"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { scrollToPath } from "@/lib/sections";

/**
 * Keeps the home page's scroll position in step with its clean section URLs:
 * jumps straight to the section on arrival (/work, /services…), then glides
 * on every later change - nav clicks (pushState) and back/forward alike.
 *
 * The path is read from window.location, not the hook's value: /work is a
 * rewrite of the prerendered "/" page, and the hook is only used to know
 * *when* the URL changed. Nothing here renders, so no hydration mismatch.
 */
// Back/forward *into* the home page (e.g. from a case study) should land
// where the visitor left off, not snap to the section top - remember when
// the last history traversal happened so the arrival jump can stand down.
let poppedAt = 0;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedAt = Date.now();
  });
}

export default function SectionScroller() {
  const pathname = usePathname();
  const arrived = useRef(false);

  useEffect(() => {
    const first = !arrived.current;
    arrived.current = true;
    if (first && Date.now() - poppedAt < 1000) return;
    scrollToPath(window.location.pathname, first ? "instant" : "smooth");
  }, [pathname]);

  return null;
}
