import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // /sprint gets pasted into DMs by hand — catch the near-misses.
  // Query strings (?ref=…) are carried over automatically.
  async redirects() {
    return ["/sprints", "/slots", "/slot"].map((source) => ({
      source,
      destination: "/sprint",
      permanent: false,
    }));
  },

  // Clean section URLs (/work, /services…) serve the home page; the client
  // scrolls to the section. See lib/sections.ts.
  async rewrites() {
    return ["/work", "/services", "/faq", "/contact"].map((source) => ({
      source,
      destination: "/",
    }));
  },

  // The concept demo sites are fictional brands ("Maison Noir", "Nova"…).
  // Keep them out of search results so nobody mistakes one for a real
  // company — their case studies under /work/* are the indexable pages.
  async headers() {
    return [
      {
        source: "/concepts/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
