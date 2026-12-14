/**
 * Site identity and shared copy: the single source for page metadata,
 * JSON-LD structured data, /llms.txt and the on-page FAQ, so search engines,
 * answer engines and visitors all read the same facts.
 */
import { SERVICE_LIST, lowestPrice } from "@/lib/services";
import { PACKAGES } from "@/lib/sprint";

export const SITE = {
  url: "https://kodastra.com",
  name: "Kodastra",
  /** Home page <title>; every other page is "<page> | Kodastra". */
  title: "Kodastra | Software Agency for AI, SaaS, 3D Web & Games",
  description:
    "Kodastra builds AI integrations and automations, SaaS and mobile apps, e-commerce, 3D websites and games, plus the SEO, AEO, design and branding to grow them.",
  locale: "en_US",
  themeColor: "#0b0b0d",
} as const;

/** Shared Open Graph fields. Pages that set `openGraph` replace the layout's
 *  object wholesale (metadata merges shallowly), so they spread this first. */
export const OG_BASE = {
  siteName: SITE.name,
  locale: SITE.locale,
  type: "website",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, SITE.url).toString();

/** Trim to a search-snippet-sized description on a word boundary. */
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  // trailing punctuation, including any em or en dash, never ends a snippet
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:\u2014\u2013-]+$/, "")}…`;
}

/** Services marquee on the home page. */
export const SERVICES = [
  "AI Integration",
  "AI Agents",
  "Workflow Automation",
  "SaaS Platforms",
  "Mobile Apps",
  "E-commerce & CMS",
  "SEO & AEO",
  "Sonic Branding",
  "Design & Branding",
  "3D Websites",
  "Browser Games",
];

/** Technologies named across the work. Feeds `knowsAbout` and keywords. */
export const TECHNOLOGIES = [
  "Next.js",
  "React",
  "TypeScript",
  "Vite",
  "React Native",
  "Three.js",
  "WebGL",
  "Canvas",
  "WebAudio",
  "LLM integrations",
  "AI agents",
  "Workflow automation",
];

const list = (items: string[]) =>
  new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(items);

/**
 * Projects built to date. This is higher than the work index on purpose: most
 * client work is under NDA and can't be shown. Set by hand, so bump it when
 * another project ships.
 */
export const PROJECTS_BUILT = 34;

const STARTS = SERVICE_LIST.map(lowestPrice);
const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;
/** Where the largest builds begin: the highest open-ended tier across all services. */
const TOP_TIER = Math.max(...SERVICE_LIST.map((s) => s.tiers[s.tiers.length - 1].from));

/**
 * Answer-first Q&A. Rendered visibly on the home page AND emitted as FAQPage
 * JSON-LD, because structured data must match what's on the page. Service
 * prices come from lib/services.ts; the sprint packages' own prices stay off
 * this list on purpose, because /sprint is outreach-only and noindexed.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What does Kodastra do?",
    a: "Kodastra is a software agency. We build AI integrations and automated workflows, SaaS and business software, mobile apps, e-commerce and CMS sites, 3D websites and games. We also handle the SEO, AEO, digital marketing, design and branding that get them found, from product planning through to launch.",
  },
  {
    q: "Who is behind Kodastra?",
    a: "A founder-led studio. You work directly with the person leading the build, backed by developers, UI/UX designers and QA who join as the project needs them. Kodastra is always building something: client work, products of its own, and mobile apps and browser games built with AI-assisted workflows.",
  },
  {
    q: "Can Kodastra add AI to the software we already use?",
    a: "Yes. Most AI work starts with what you already have: an assistant inside your app, an agent that handles support or follow-ups, or a workflow that reads documents and files the report on its own. We connect the model to your data and tools, then add the guardrails, logging and human handover a production system needs.",
  },
  {
    q: "What is AEO, and does Kodastra offer it?",
    a: "AEO is answer engine optimization: structuring a site so AI assistants such as ChatGPT, Claude and Perplexity can read it, trust it and cite it. Kodastra builds it in alongside classic SEO, with crawlable pages, answer-first content and structured data, to give you the best chance of showing up in search results and in AI answers. Nobody can guarantee either.",
  },
  {
    q: "Which technologies does Kodastra work with?",
    a: "Mostly Next.js, React, TypeScript and Vite on the web; React Native for mobile; Three.js, WebGL, Canvas and WebAudio for 3D and games; and LLM integrations for AI products. The stack follows the problem, not the other way round.",
  },
  {
    q: "How quickly can Kodastra ship?",
    a: `Single features and first versions ship as fixed-price sprints: ${list(PACKAGES.map((p) => `${p.name} (${p.turnaround})`))}. Whole products run as staged projects over a few weeks to a few months, with a working build to review at each stage.`,
  },
  {
    q: "How much does a project with Kodastra cost?",
    a: `It depends on the service and the size of the build. Lighter jobs start at ${dollars(Math.min(...STARTS))}. Complete business software and mobile apps start at ${dollars(Math.max(...STARTS))}, and that is a starting point, not a ceiling: larger platforms run ${dollars(TOP_TIER)} and up. Every service page at kodastra.com/services lists its typical ranges, and you always get one fixed price before any work starts.`,
  },
  {
    q: "Can Kodastra rescue a stalled or messy project?",
    a: "Yes. If another developer disappeared mid-build or an AI-generated codebase has become unmanageable, we'll take a look and tell you honestly whether it's a fix or a rebuild.",
  },
  {
    q: "How do I start a project with Kodastra?",
    a: "Tell us what you need at kodastra.com/start. It takes a few fields, and we reply with a scope, a fixed price and a start date. For a single feature or a fix, kodastra.com/sprint is the fast lane.",
  },
];
