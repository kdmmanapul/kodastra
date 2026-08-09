/**
 * The /sprint offer — every number that goes stale lives here.
 * Reopening capacity next month? Edit WINDOW and slotsLeft, nothing else.
 */
export const SPRINT = {
  /** Shown in the eyebrow. Bump this whenever you reopen capacity. */
  window: "August 2026",
  /** Set to 0 to flip the page into "fully booked" mode. */
  slotsLeft: 3,
  deposit: "50%",
} as const;

export interface Package {
  id: string;
  name: string;
  goodFor: string;
  price: string;
  turnaround: string;
}

export const PACKAGES: Package[] = [
  {
    id: "quick-fix",
    name: "Quick Fix",
    goodFor: "Bugs, deployment, small integrations",
    price: "from $250",
    turnaround: "24–48 hours",
  },
  {
    id: "48-hour",
    name: "48-Hour Sprint",
    goodFor: "Features, AI automation, dashboards, integrations",
    price: "from $500",
    turnaround: "48 hours",
  },
  {
    id: "build",
    name: "Build Sprint",
    goodFor: "Larger features, mini-products, rebuilds",
    price: "from $1,000",
    turnaround: "3–5 days",
  },
  {
    id: "mvp",
    name: "MVP Sprint",
    goodFor: "A functional MVP or a larger end-to-end build",
    price: "from $2,000",
    turnaround: "7–14 days",
  },
];

export interface Capability {
  n: string;
  title: string;
  detail: string;
}

export const CAPABILITIES: Capability[] = [
  {
    n: "/01",
    title: "AI & Automation",
    detail: "AI agents, internal automation, LLM integrations, document processing.",
  },
  {
    n: "/02",
    title: "Web Apps",
    detail: "Next.js applications, dashboards, portals, SaaS features.",
  },
  {
    n: "/03",
    title: "Mobile",
    detail: "React Native features, APIs, fixes, store deployment.",
  },
  {
    n: "/04",
    title: "Web3",
    detail: "Wallet integration, token dashboards, contract integrations, analytics.",
  },
];

/** The rescue niche — the reason most urgent DMs get answered. */
export const RESCUE = [
  "Another developer disappeared mid-build?",
  "AI-generated codebase becoming unmanageable?",
  "Need to launch this week?",
];

export const TIMELINES = ["48 hours", "This week", "This month", "Still scoping"] as const;

export const BUDGETS = ["$250–500", "$500–1,000", "$1,000–2,500", "$2,500+"] as const;
