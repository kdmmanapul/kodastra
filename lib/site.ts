/**
 * Site identity and shared copy — the single source for page metadata,
 * JSON-LD structured data, /llms.txt and the on-page FAQ, so search engines,
 * answer engines and visitors all read the same facts.
 */
import { PROJECTS, isLive } from "@/lib/projects";
import { PACKAGES } from "@/lib/sprint";

export const SITE = {
  url: "https://kodastra.com",
  name: "Kodastra",
  /** Home page <title>; every other page is "<page> — Kodastra". */
  title: "Kodastra — Software Agency for AI, SaaS, 3D Web & Games",
  description:
    "Kodastra designs and engineers AI platforms, SaaS and business software, 3D websites and JavaScript games end-to-end, with Next.js, React and Vite.",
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
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "")}…`;
}

/** Services marquee on the home page. */
export const SERVICES = [
  "AI Software",
  "SaaS Platforms",
  "Business Software",
  "3D Websites",
  "JavaScript Games",
  "Commercial Software",
  "Next.js",
  "Vite",
];

/** The six disciplines: [number, title, one-line description]. */
export const DISCIPLINES: [string, string, string][] = [
  [
    "/01",
    "AI & Data Platforms",
    "LLM products, analytics engines, voice agents — production AI, not demos.",
  ],
  [
    "/02",
    "SaaS & Business Software",
    "From fintech suites to hospital dashboards: software companies run on.",
  ],
  [
    "/03",
    "E-commerce & Commercial Software",
    "Storefronts, carts and checkout flows engineered to convert.",
  ],
  [
    "/04",
    "3D & Interactive Web",
    "WebGL, Three.js, scroll-driven scenes and product configurators.",
  ],
  [
    "/05",
    "JavaScript Games & Playables",
    "Browser games, gamified campaigns and playable brand pieces.",
  ],
  [
    "/06",
    "Design & Brand Experiences",
    "Award-style art direction, motion and typography-first design systems.",
  ],
];

/** Technologies named across the work — feeds `knowsAbout` and keywords. */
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
];

const list = (items: string[]) =>
  new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(items);

const LIVE = PROJECTS.filter(isLive);
const CONCEPT_COUNT = PROJECTS.length - LIVE.length;

/**
 * Answer-first Q&A. Rendered visibly on the home page AND emitted as FAQPage
 * JSON-LD — structured data must match what's on the page. Sprint prices stay
 * off this list on purpose: /sprint is outreach-only and noindexed.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What does Kodastra do?",
    a: "Kodastra is a software agency. We design and engineer AI platforms, SaaS and business software, e-commerce, 3D websites and JavaScript games end-to-end — from product planning and design through to production code.",
  },
  {
    q: "Who is behind Kodastra?",
    a: "A small, founder-led studio. One builder at the core, with developers, UI/UX designers and QA brought in when a project needs more hands — so you talk to the person building it. Kodastra is always building something: client work, products of its own, and mobile apps and browser games built with AI-assisted workflows.",
  },
  {
    q: "Which technologies does Kodastra work with?",
    a: "Mostly Next.js, React, TypeScript and Vite on the web; React Native for mobile; Three.js, WebGL, Canvas and WebAudio for 3D and games; and LLM integrations for AI products. The stack follows the problem, not the other way round.",
  },
  {
    q: "Are the projects in the work index real?",
    a: `${LIVE.length} are live products — ${list(LIVE.map((p) => p.name))}. The other ${CONCEPT_COUNT} are Kodastra concept builds: fictional brands with real, working code, each with a case study and a demo site you can open. It's a selection, not the full list — most client work is under NDA.`,
  },
  {
    q: "How quickly can Kodastra ship?",
    a: `Through fixed-price build sprints: ${list(PACKAGES.map((p) => `${p.name} (${p.turnaround})`))}. If the scope doesn't fit a sprint, we'll say so instead of stretching it.`,
  },
  {
    q: "Can Kodastra rescue a stalled or messy project?",
    a: "Yes. If another developer disappeared mid-build or an AI-generated codebase has become unmanageable, we'll take a look and tell you honestly whether it's a fix or a rebuild.",
  },
  {
    q: "How do I start a project with Kodastra?",
    a: "Send a short brief at kodastra.com/sprint — four fields. If it fits one of the open slots, we'll reply with a price and a start date.",
  },
];
