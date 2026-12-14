"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { HOME_PATHS, scrollToPath } from "@/lib/sections";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * A link to a home-page section by its clean URL (/work, /contact, …).
 * Already on the home page: update the address bar and scroll - no
 * navigation. Anywhere else: an ordinary navigation, and SectionScroller
 * takes it from there when the home page mounts.
 */
export default function SectionLink({ href, onClick, ...rest }: Props) {
  return (
    <Link
      href={href}
      scroll={false}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
          return;
        const here = window.location.pathname;
        // only section-to-section moves on the home page are handled here
        if (!HOME_PATHS.has(here) || !HOME_PATHS.has(href)) return;
        e.preventDefault();
        if (here === href) scrollToPath(href, "smooth");
        // pushState is synced into the Next.js router; SectionScroller sees
        // the new pathname and does the scrolling
        else window.history.pushState(null, "", href);
      }}
    />
  );
}
