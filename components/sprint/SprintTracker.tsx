"use client";

import { useEffect } from "react";
import { bumpVisits, track } from "@/lib/track";

/**
 * The whole funnel in one mount. Keeps /sprint a Server Component: the page
 * marks what matters with data attributes and this listens for them.
 *
 *   <section data-track-section="pricing">   → fires once when scrolled into view
 *   <a data-track-cta="Book a slot">          → fires on click
 */
export default function SprintTracker() {
  useEffect(() => {
    bumpVisits();
    track("view", { referrer: document.referrer });

    const sections = document.querySelectorAll<HTMLElement>("[data-track-section]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          track("section", { detail: (e.target as HTMLElement).dataset.trackSection });
        }
      },
      { threshold: 0.4 },
    );
    for (const s of sections) io.observe(s);

    const onClick = (e: MouseEvent) => {
      const cta = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track-cta]");
      if (cta) track("cta", { detail: cta.dataset.trackCta });
    };
    document.addEventListener("click", onClick);

    return () => {
      io.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
