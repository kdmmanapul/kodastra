"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Quiet analytics for public pages (service pages, /start). One "page" event
 * per load, which is recorded but never pings the chat, plus a "cta" event for
 * a click on anything marked data-track-cta, which does.
 *
 * It does not bump the visit counter: that number belongs to /sprint, where it
 * means "times this lead came back".
 */
export default function PageTracker({ label }: { label: string }) {
  useEffect(() => {
    track("page", { detail: label, referrer: document.referrer });

    const onClick = (e: MouseEvent) => {
      const cta = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track-cta]");
      if (cta) track("cta", { detail: cta.dataset.trackCta });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [label]);

  return null;
}
