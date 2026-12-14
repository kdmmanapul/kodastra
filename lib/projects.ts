/**
 * The Kodastra index - single source of truth for the work list: live client
 * and product work first (entries with `links`), then the 12 concept projects.
 * Swap CONCEPT_BASE / APP_URLS for live domains when the portfolio deploys.
 */
import type { StaticImageData } from "next/image";

// Screenshots (assets/work). Live sites are captured from production - crop
// out anything personal (signed-in emails, member names) before adding one.
import alphaIntelShot from "@/assets/work/alpha-intel.webp";
import aquarenaShot from "@/assets/work/aquarena.webp";
import atelierFormShot from "@/assets/work/atelier-form.webp";
import emberOakShot from "@/assets/work/ember-oak.webp";
import flowstateShot from "@/assets/work/flowstate.webp";
import hausOfSoundShot from "@/assets/work/haus-of-sound.webp";
import hostdShot from "@/assets/work/hostd.webp";
import ledgerlineShot from "@/assets/work/ledgerline.webp";
import maisonNoirShot from "@/assets/work/maison-noir.webp";
import neonDriftShot from "@/assets/work/neon-drift.webp";
import novaAiShot from "@/assets/work/nova-ai.webp";
import orbitalShot from "@/assets/work/orbital.webp";
import pemomoShot from "@/assets/work/pemomo.webp";
import pulseShot from "@/assets/work/pulse.webp";
import sentraShot from "@/assets/work/sentra.webp";
import strokeOfLoveShot from "@/assets/work/stroke-of-love.webp";
import vantageShot from "@/assets/work/vantage.webp";

/**
 * Concept sites are embedded in this app: the Vite portfolio's built output
 * lives in public/concepts/ (rebuild: `npm run build` in portfolio/, copy
 * dist → public/concepts). One deploy ships all 12 sites - no separate hosting.
 */
export const CONCEPT_BASE = "/concepts";

export const APP_URLS: Record<string, string> = {
  flowstate: "http://localhost:3000",
  "nova-ai": "http://localhost:3001",
  sentra: "http://localhost:5174",
  ledgerline: "http://localhost:3002",
  "maison-noir": "http://localhost:3003",
  "neon-drift": "http://localhost:5175",
  orbital: "http://localhost:5176",
  vantage: "http://localhost:3004",
  pulse: "http://localhost:3007",
  "ember-oak": "http://localhost:5177",
  "haus-of-sound": "http://localhost:5178",
  "atelier-form": "http://localhost:3008",
};

export interface Project {
  slug: string;
  name: string;
  full: string;
  tagline: string;
  tags: string[];
  /** Shown on concept case studies; live projects show their domains instead. */
  year?: string;
  role: string;
  stack: string[];
  art: string;
  fg: string;
  summary: string;
  built: string[];
  /** Live, shipped work: public domains. Absent on concept builds. */
  links?: { label: string; href: string }[];
  /** Screenshot shown in previews and on the case study, over `art`. */
  shot: StaticImageData;
  /** "phone": a mobile screen, shown upright on the art instead of full-bleed. */
  device?: "phone";
  /** The product broken into its parts, for case studies that go deeper. */
  modules?: { title: string; text: string }[];
  /** How long the build took, e.g. "4 months". Shown when set. */
  duration?: string;
  /** Measured outcomes. Only real numbers belong here. */
  results?: { value: string; label: string }[];
  /** A client's own words. Only a real, approved quote belongs here. */
  quote?: { text: string; name: string; role: string };
}

export function isLive(p: Project): boolean {
  return Boolean(p.links?.length);
}

export function conceptUrl(p: Project): string {
  return `${CONCEPT_BASE}/${p.slug}/index.html`;
}

export function appUrl(p: Project): string | null {
  return APP_URLS[p.slug] ?? null;
}

export const PROJECTS: Project[] = [
  /* ---- live work ---- */
  {
    slug: "pemomo",
    name: "Pemomo",
    full: "Pemomo: Pet Care & Social Networking Platform",
    tagline: "Pet care and pet community, in one place.",
    tags: ["Pet care", "Social", "SaaS"],
    role: "Technical Co-founder · Product · Engineering",
    stack: ["Next.js"],
    art: "radial-gradient(ellipse 60% 60% at 30% 35%,rgba(238,107,71,.7),transparent 60%),radial-gradient(ellipse 50% 50% at 75% 70%,rgba(245,181,63,.55),transparent 58%),linear-gradient(150deg,#fff6ef,#fff1e2)",
    fg: "#1b2340",
    summary:
      "A consumer pet care and social platform for pet parents, with a separate management dashboard for the service providers who look after their pets: grooming salons, clinics and pet hotels. As technical co-founder, the work spans product planning through development.",
    built: [
      "Consumer platform that pairs pet care with a social network for pet parents",
      "Pemomo for pet businesses: a dashboard for grooming salons, clinics and pet hotels",
      "Booking links customers use without installing an app, with automatic reminders 24h and 2h before visits",
      "Rebooking nudges, daily sales by service, staff and payment method, and owner / manager / staff roles",
    ],
    links: [
      { label: "pemomo.com", href: "https://pemomo.com" },
      { label: "admin.pemomo.com", href: "https://admin.pemomo.com" },
    ],
    shot: pemomoShot,
    device: "phone",
    modules: [
      {
        title: "Care bookings",
        text: "Pet parents book groomers and vets from real-time slots offered by verified partners nearby, with reminders included.",
      },
      {
        title: "Health records",
        text: "Each pet's records in one place, with vaccine reminders so nothing is missed.",
      },
      {
        title: "Community",
        text: "Sharing moments, joining local packs and meeting pet parents nearby.",
      },
      {
        title: "Walks",
        text: "Recorded routes, streaks and milestones that turn the daily walk into a habit.",
      },
      {
        title: "Business dashboard",
        text: "A separate dashboard where grooming salons, clinics and pet hotels manage bookings and customers.",
      },
      {
        title: "Reminders and reporting",
        text: "Automatic reminders 24 hours and 2 hours before a visit, rebooking nudges, daily sales by service, staff and payment method, and owner, manager and staff roles.",
      },
    ],
  },
  {
    slug: "hostd",
    name: "Hostd",
    full: "Hostd: CRM & Business Management",
    tagline: "Hospitality runs better here.",
    tags: ["CRM", "F&B", "Business Software"],
    role: "Product · Engineering",
    stack: ["Next.js"],
    art: "radial-gradient(ellipse 60% 65% at 72% 28%,rgba(255,79,31,.75),transparent 62%),radial-gradient(ellipse 45% 45% at 22% 78%,rgba(255,140,90,.4),transparent 60%),linear-gradient(150deg,#f7f0e7,#efe4d6)",
    fg: "#201b18",
    summary:
      "Customer relationship and business management software for food and beverage businesses. It's a hospitality operating system that puts a restaurant's people, payroll and operations in one place, with less admin and a lot more clarity.",
    built: [
      "Shift scheduling with time & attendance tracking",
      "Leave management and employee records in one system",
      "Connected payroll: allowances, deductions and service charge, built around PH requirements (SSS, PhilHealth, Pag-IBIG, BIR)",
    ],
    links: [{ label: "hostd.ph", href: "https://hostd.ph" }],
    shot: hostdShot,
    modules: [
      {
        title: "Scheduling",
        text: "Conflict-free rosters built in minutes, with one clear view of shifts, swaps and changes for every team member.",
      },
      {
        title: "Time and attendance",
        text: "Clock-ins become accurate timecards, with late arrivals, overtime and missed punches caught before payroll day.",
      },
      {
        title: "Leave management",
        text: "Requests, approvals and balances in one place, visible to managers and employees alike.",
      },
      {
        title: "Connected payroll",
        text: "Approved hours flow into payroll outputs, with allowances, deductions and service charge handled along the way.",
      },
      {
        title: "Employee records",
        text: "Contracts, roles, documents and employment history, organised across every property and department.",
      },
      {
        title: "Operational clarity",
        text: "Labour, attendance and team trends at a glance, across more than one property.",
      },
    ],
  },
  {
    slug: "alpha-intel",
    name: "Alpha Intel",
    full: "Alpha Intel: Digital Media Platform",
    tagline: "Intelligence and insights on crypto, Web3, tech and AI.",
    tags: ["Media", "Crypto", "Web3"],
    role: "Product · Engineering",
    stack: ["React", "Next.js"],
    art: "radial-gradient(ellipse 60% 55% at 35% 40%,rgba(162,254,0,.45),transparent 60%),radial-gradient(ellipse 45% 45% at 75% 70%,rgba(221,255,226,.18),transparent 55%),#090b09",
    fg: "#fff",
    summary:
      "A React-based media website covering cryptocurrency, Web3, technology and AI. News and analysis are organised by category, with a newsletter, reader accounts and community features built around the content.",
    built: [
      "Category-driven publishing: Breaking News, Altcoins, Technology, Web3, Regulation, AI",
      "Newsletter subscription and reader login / registration",
      "Community hub: courses, giveaways, daily quests, live events, KOLs & partners",
    ],
    links: [{ label: "alphaintelmedia.com", href: "https://alphaintelmedia.com" }],
    shot: alphaIntelShot,
  },
  {
    slug: "aquarena",
    name: "Aquarena",
    full: "Aquarena: Aquarium Browser Game",
    tagline: "An aquarium you can play.",
    tags: ["Game", "Browser", "Playable"],
    role: "Game design · Engineering",
    stack: ["Next.js"],
    art: "radial-gradient(ellipse 65% 55% at 50% 20%,rgba(126,212,255,.5),transparent 62%),radial-gradient(circle at 70% 55%,rgba(245,166,35,.75),transparent 6%),radial-gradient(circle at 30% 45%,rgba(74,222,128,.55),transparent 5%),linear-gradient(180deg,#022c42 0 80%,#ffe2a8 80%)",
    fg: "#fff",
    summary:
      "An aquarium-themed browser game that blends web development with interactive gameplay, playable instantly in the browser with no install required.",
    built: [
      "Interactive aquarium gameplay that runs entirely in the browser",
      "Game UI and loop built with web technologies on a Next.js app",
    ],
    links: [{ label: "aquarena.fun", href: "https://aquarena.fun" }],
    shot: aquarenaShot,
  },
  {
    slug: "stroke-of-love",
    name: "Stroke of Love",
    full: "Stroke of Love: Community & Social Connection Platform",
    tagline: "Love rebuilds life, stroke by stroke.",
    tags: ["Community", "Mobile", "Social"],
    role: "Mobile Engineering",
    stack: ["React Native"],
    art: "radial-gradient(ellipse 60% 60% at 35% 35%,rgba(222,80,82,.6),transparent 60%),radial-gradient(ellipse 50% 50% at 75% 70%,rgba(47,123,191,.35),transparent 58%),linear-gradient(150deg,#fff6f4,#fbe6e3)",
    fg: "#3a1012",
    summary:
      "A community and mobile app for stroke survivors: a place to connect with others, share personal stories, find resources and support, build friendships and even match romantically. Mobile development in React Native.",
    built: [
      "React Native mobile app for the stroke-survivor community",
      "Social connection: sharing personal stories and building friendships",
      "Matchmaking for survivors looking for a romantic connection",
      "Resources and support surfaced alongside the community",
    ],
    links: [{ label: "strokeoflove.net", href: "https://strokeoflove.net" }],
    shot: strokeOfLoveShot,
  },

  /* ---- concept builds ---- */
  {
    slug: "nova-ai",
    name: "NOVA",
    full: "Nova: AI Analytics Platform",
    tagline: "Ask your data anything.",
    tags: ["AI", "SaaS", "Dashboard"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Next.js", "TypeScript", "Canvas charts"],
    art: "radial-gradient(ellipse 70% 60% at 30% 30%,rgba(124,92,255,.75),transparent 60%),radial-gradient(ellipse 50% 50% at 75% 70%,rgba(77,227,255,.5),transparent 55%),#050508",
    fg: "#fff",
    summary:
      "A dark analytics platform where the interesting part isn't the charts. It's the anomalies. Nova runs a rolling z-score detector over a seeded metrics engine, surfaces incidents in a live feed, and answers natural-language questions about the data with a swappable LLM seam.",
    built: [
      "Seeded simulation engine with injected incidents, so every demo tells the same story",
      "Rolling z-score anomaly detection (window 14, threshold 2.2) with an incident feed",
      "“Ask Nova”: computed natural-language answers with a documented askLLM() swap point",
      "Validated colorblind-safe chart palette, crosshair tooltips, table view",
    ],
    shot: novaAiShot,
  },
  {
    slug: "sentra",
    name: "Sentra.",
    full: "Sentra: AI Voice Agent",
    tagline: "A voice agent you can actually talk to.",
    tags: ["AI", "Voice", "Editorial"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Vite", "React", "Web Speech API"],
    art: "radial-gradient(ellipse 80% 80% at 70% 20%,#fff 0%,#f7f4ef 55%),linear-gradient(160deg,#f7f4ef,#efe9df)",
    fg: "#161412",
    summary:
      "An editorial-styled voice agent that takes coffee orders end-to-end in the browser: speech-to-text, intent + slot-filling dialogue, spoken replies, and a live waveform mic orb. No backend, no API keys.",
    built: [
      "STT/TTS wrappers over the Web Speech API with graceful fallbacks",
      "Intent engine with slot-filling context (drink, size, milk) and an order store",
      "AnalyserNode waveform visualization on the mic orb",
      "Typed React architecture converted from vanilla, strict TS",
    ],
    shot: sentraShot,
  },
  {
    slug: "ledgerline",
    name: "Ledgerline",
    full: "Ledgerline: Finance Autopilot",
    tagline: "Invoices, cashflow and ledger, on rails.",
    tags: ["Fintech", "B2B", "Dashboard"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Next.js", "TypeScript", "Canvas charts"],
    art: "radial-gradient(ellipse 60% 70% at 70% 30%,rgba(198,245,106,.8),transparent 60%),linear-gradient(150deg,#fbfbf9,#e3f2eb)",
    fg: "#101613",
    summary:
      "A light-mode finance suite for independent firms: invoices with real lifecycle math, a running-balance ledger, and a cashflow chart with a palette engineered to survive protanopia. Expenses are amber, not red, on purpose.",
    built: [
      "Invoice lifecycle where marking paid writes a revenue transaction into the ledger",
      "Running-balance ledger and cashflow chart with validated CVD-safe palette (ΔE 33)",
      "Full CRUD with hydration-safe localStorage persistence and JSON backup",
    ],
    shot: ledgerlineShot,
  },
  {
    slug: "maison-noir",
    name: "MAISON NOIR",
    full: "Maison Noir: Luxury E-commerce",
    tagline: "Quiet luxury, loud engineering.",
    tags: ["E-commerce", "Luxury", "Editorial"],
    year: "2026",
    role: "Design · Engineering",
    stack: ["Next.js", "SSG", "TypeScript"],
    art: "radial-gradient(ellipse 60% 50% at 35% 60%,rgba(179,147,98,.5),transparent 62%),linear-gradient(160deg,#181512,#0d0c0b)",
    fg: "#efe9df",
    summary:
      "A dark, editorial fashion house storefront: nine pieces, statically generated product pages, a cart drawer, and a three-step validated checkout with test-card autofill. It's the full purchase path, not a lookbook.",
    built: [
      "Statically generated product pages via generateStaticParams",
      "Cart context with drawer, quantity math, and order placement",
      "Three-step checkout with field validation and a demo card autofill",
    ],
    shot: maisonNoirShot,
  },
  {
    slug: "orbital",
    name: "ORBITAL One",
    full: "Orbital: 3D Product Configurator",
    tagline: "Spin it, engrave it, share it.",
    tags: ["3D", "Three.js", "WebGL"],
    year: "2026",
    role: "3D · Engineering",
    stack: ["Vite", "Three.js", "TypeScript"],
    art: "radial-gradient(ellipse 65% 60% at 60% 45%,rgba(255,92,26,.65),transparent 60%),radial-gradient(ellipse 40% 40% at 25% 70%,rgba(106,140,255,.4),transparent 55%),#08090b",
    fg: "#fff",
    summary:
      "A real-time 3D headphone configurator: finishes, pads and rings with tweened color transitions, live CanvasTexture engraving, computed pricing, and a URL-hash build codec so any configuration is a shareable link.",
    built: [
      "Three.js stage with OrbitControls and autorotate-on-idle",
      "CanvasTexture engraving rendered live onto the model",
      "encodeBuild/decodeBuild URL codec, so every build is a link",
    ],
    shot: orbitalShot,
  },
  {
    slug: "neon-drift",
    name: "NEON DRIFT",
    full: "Neon Drift: Browser Game",
    tagline: "6 kB of synthwave violence.",
    tags: ["Game", "Canvas", "Playable"],
    year: "2026",
    role: "Game design · Engineering",
    stack: ["Vite", "Canvas 2D", "WebAudio"],
    art: "linear-gradient(180deg,#2a0a4a 0 55%,#ff2d95 55% 57%,#070010 57%),radial-gradient(circle at 50% 48%,rgba(255,180,45,.85),transparent 26%)",
    fg: "#fff",
    summary:
      "A pseudo-3D lane racer that ships at ~6 kB gzipped with zero assets: five palette-shifted levels, shield/magnet/slow power-ups, near-miss combos, particles, synthesized sound effects, and a local top-10 leaderboard with arcade initials.",
    built: [
      "Pseudo-3D lane projection engine on Canvas 2D",
      "WebAudio-synthesized SFX, so the entire game has no asset files",
      "Power-ups, near-miss combo scoring, per-level palettes, particle system",
      "Top-10 leaderboard with 3-letter initials entry",
    ],
    shot: neonDriftShot,
  },
  {
    slug: "flowstate",
    name: "Flowstate",
    full: "Flowstate: Project Management SaaS",
    tagline: "Kanban that writes your standup.",
    tags: ["SaaS", "Product", "Light UI"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Next.js", "TypeScript", "HTML5 DnD"],
    art: "radial-gradient(ellipse 70% 70% at 30% 30%,#cabdff,transparent 62%),radial-gradient(ellipse 60% 60% at 75% 75%,#ffd6ef,transparent 60%),#f6f5ff",
    fg: "#1c1633",
    summary:
      "A pastel project-management app with drag-and-drop kanban, filters, a focus timer, and an auto-generated standup summary. The whole board persists locally and survives refresh without a backend.",
    built: [
      "HTML5 drag-and-drop board with columns, labels and filters",
      "Auto-standup: yesterday/today/blockers generated from board activity",
      "Focus timer, task modal, hydration-safe localStorage store",
    ],
    shot: flowstateShot,
  },
  {
    slug: "atelier-form",
    name: "ATELIER FORM",
    full: "Atelier Form: Architecture Studio",
    tagline: "Concrete, set in type.",
    tags: ["Editorial", "Brutalist", "Portfolio"],
    year: "2026",
    role: "Design",
    stack: ["Vite", "Vanilla JS"],
    art: "linear-gradient(165deg,#d8d6d0 0 40%,#8b8a86 40% 41%,#3a3937 41% 75%,#111 75%)",
    fg: "#f4f3f0",
    summary:
      "A brutalist architecture studio with a working archive and commission desk: ten fictional works you can filter by typology and status, statically generated case pages, and a four-step brief builder that files real commission briefs with reference codes.",
    built: [
      "Filterable, sortable project archive: typology, status, year",
      "Ten SSG case pages with fact tables and 'the argument' essays",
      "Commission brief builder: four steps, validation, AF-XXX reference codes",
      "Filed briefs persist locally with withdraw workflow",
    ],
    shot: atelierFormShot,
  },
  {
    slug: "ember-oak",
    name: "Ember & Oak",
    full: "Ember & Oak: Fine Dining",
    tagline: "Fire-first cooking, ember-lit web.",
    tags: ["Hospitality", "Brand", "Immersive"],
    year: "2026",
    role: "Design",
    stack: ["Vite", "Vanilla JS"],
    art: "radial-gradient(ellipse 55% 40% at 50% 80%,rgba(255,122,47,.7),transparent 62%),linear-gradient(180deg,#171310,#241a12)",
    fg: "#efe6da",
    summary:
      "A warm, ember-toned restaurant brand with a fully working reservation engine: pick an evening and party size, watch real slot availability, choose your exact table on the floor map (hearth counter, garden trellis, private room) and walk away with a confirmation code.",
    built: [
      "Deterministic availability engine: weekends and the 19:00 peak actually run hotter",
      "Interactive SVG floor map with per-table availability and zone storytelling",
      "Three-step booking flow with validation and confirmation codes",
      "My-reservations list with cancellation, persisted locally",
    ],
    shot: emberOakShot,
  },
  {
    slug: "pulse",
    name: "Pulse",
    full: "Pulse: Health-tech Platform",
    tagline: "Every bed, every heartbeat, one screen.",
    tags: ["MedTech", "Enterprise", "Realtime"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Next.js", "TypeScript"],
    art: "radial-gradient(ellipse 65% 60% at 70% 30%,rgba(11,191,168,.5),transparent 58%),linear-gradient(150deg,#f8fafc,#e8effc)",
    fg: "#0c1b2a",
    summary:
      "A live hospital ward monitor: twelve beds streaming vitals in real time, NEWS2-style early-warning scores computed on every tick, scripted deterioration arcs (sepsis, hypoxia), and an acknowledge-alert workflow where interventions actually turn the patient around.",
    built: [
      "Seeded vitals engine: random-walk telemetry with scripted deterioration arcs",
      "NEWS2-style early-warning scoring with Stable / Watch / Critical states",
      "Alert feed with acknowledge-and-intervene workflow that feeds back into the sim",
      "Per-bed sparklines and a trend drawer with four live canvas charts",
    ],
    shot: pulseShot,
  },
  {
    slug: "vantage",
    name: "VANTAGE",
    full: "Vantage: Global Logistics",
    tagline: "A control tower for everything moving.",
    tags: ["Enterprise", "Logistics", "Data"],
    year: "2026",
    role: "Product · Engineering",
    stack: ["Next.js", "TypeScript", "Canvas map"],
    art: "radial-gradient(ellipse 55% 55% at 65% 45%,rgba(255,176,32,.45),transparent 58%),radial-gradient(ellipse 40% 40% at 25% 70%,rgba(45,216,143,.3),transparent 55%),#0a0f1a",
    fg: "#e9edf4",
    summary:
      "A live freight control tower: a canvas world map with curved routes and moving shipments, KPI bar, live event feed, fleet table, and an exception workflow where you execute recovery plans on stuck shipments.",
    built: [
      "Tick-based freight simulation with exceptions and recovery actions",
      "Canvas map with quadratic-curve routes and click-to-select shipments",
      "KPI computation, live feed, filterable fleet table",
    ],
    shot: vantageShot,
  },
  {
    slug: "haus-of-sound",
    name: "HAUS OF SOUND",
    full: "Haus of Sound: Music Festival",
    tagline: "Three days. Zero chill.",
    tags: ["Creative", "Event", "Loud"],
    year: "2026",
    role: "Design",
    stack: ["Vite", "Vanilla JS"],
    art: "linear-gradient(120deg,#0a0a0a 0 55%,#c8ff00 55% 58%,#0a0a0a 58% 78%,#ff3d00 78% 80%,#0a0a0a 80%)",
    fg: "#c8ff00",
    summary:
      "A maximalist festival brand with a functional box office: twelve ticket products across three days and three tiers, live stock that actually sells out, a validated checkout, and barcode tickets issued to your name, all in ~4 kB of vanilla TypeScript.",
    built: [
      "Ticketing engine with persistent stock: sold out means sold out",
      "GA / VIP / Backstage tiers, day and weekend passes, low-stock badges",
      "Checkout with validation, test-card autofill, and per-unit ticket codes",
      "Barcode ticket wall rendered deterministically from each code",
    ],
    shot: hausOfSoundShot,
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
