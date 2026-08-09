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
};

export default nextConfig;
