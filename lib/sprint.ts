/**
 * The /sprint offer - every number that goes stale lives here.
 * The month now looks after itself; slotsLeft is still yours to keep honest.
 */
export const SPRINT = {
  /**
   * The month shown on /sprint. "auto" follows the calendar, so the page can
   * never sit on a past month again. To pin it (say you are only taking work
   * for next month), write the label instead, e.g. "January 2027".
   */
  window: "auto" as string,
  /** Set to 0 to flip the page into "fully booked" mode. */
  slotsLeft: 3,
  deposit: "50%",
} as const;

/** The sprint window as shown on the page, e.g. "December 2026". */
export function sprintWindow(now: Date = new Date()): string {
  if (SPRINT.window !== "auto") return SPRINT.window;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(now);
}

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
    goodFor: "Bugs, deployment, quick integrations",
    price: "from $250",
    turnaround: "24-48 hours",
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
    turnaround: "3-5 days",
  },
  {
    id: "mvp",
    name: "MVP Sprint",
    goodFor: "A working first version built around one core flow",
    price: "from $2,000",
    turnaround: "7-14 days",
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

/** The rescue niche - the reason most urgent DMs get answered. */
export const RESCUE = [
  "Another developer disappeared mid-build?",
  "AI-generated codebase becoming unmanageable?",
  "Need to launch this week?",
];

export const TIMELINES = ["48 hours", "This week", "This month", "Still scoping"] as const;

export const BUDGETS = ["$250-500", "$500-1,000", "$1,000-2,500", "$2,500+"] as const;
