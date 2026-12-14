/**
 * Site identity and shared copy: the single source for page metadata,
 * JSON-LD structured data, /llms.txt and the on-page FAQ, so search engines,
 * answer engines and visitors all read the same facts.
 */
import { PROJECTS, isLive } from "@/lib/projects";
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

const LIVE = PROJECTS.filter(isLive);
const CONCEPT_COUNT = PROJECTS.length - LIVE.length;

/**
 * Answer-first Q&A. Rendered visibly on the home page AND emitted as FAQPage
 * JSON-LD, because structured data must match what's on the page. Sprint
 * prices stay off this list on purpose: /sprint is outreach-only and noindexed.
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
    q: "Are the projects in the work index real?",
    a: `${LIVE.length} are live products you can visit today: ${list(LIVE.map((p) => p.name))}. The other ${CONCEPT_COUNT} are Kodastra concept builds, fictional brands with real, working code, each with a case study and a demo site you can open. It's a selection, not the full list. Most client work is under NDA.`,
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
    a: "Send a short brief at kodastra.com/sprint. It takes four fields. If it fits one of the open slots, we'll reply with a price and a start date.",
  },
];
