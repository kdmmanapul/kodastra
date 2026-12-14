/**
 * The services Kodastra sells: one source for the home page list, the
 * /services/<slug> pages, the Organization offer catalog and /llms.txt.
 * AI leads, then what we build, how it gets found, and the craft that makes
 * it memorable.
 *
 * PRICING: the lowest tier of each service is its "starts at" price. Five of
 * them were set by the owner in December 2026: SaaS and Mobile Apps at $5,000
 * (whole systems, not single features), E-commerce at $750, SEO at $300 and
 * Digital Marketing at $700. The rest sit on the sprint ladder in
 * lib/sprint.ts. The higher tiers scale up from each start and the top tier
 * is open-ended on purpose. Change a tier here and the page and its
 * structured data follow.
 *
 * AFFORDABLE START: SaaS and Mobile Apps start at $5,000 for a full build, so
 * their pages also offer sprints from lib/sprint.ts (`starter`) as a cheaper
 * first step. Keep that door open when changing prices.
 *
 * PAYMENT (set by the owner, December 2026): anything under $1,500 takes a
 * 50% down payment with the balance on delivery. From $1,500 up, payment is
 * split 30 / 40 / 30. See STAGED_FROM and PAYMENT_RULE below; every page that
 * states the terms reads them from there.
 *
 * FACTS: figures quoted in the copy (store review times, Google's SEO
 * guidance, the Ipsos and Baymard numbers, llms.txt usage) were checked in
 * December 2026. Re-check them when you next revise this file.
 */

import { PACKAGES, SPRINT, type Package } from "@/lib/sprint";

export interface Tier {
  name: string;
  /** What this size of engagement covers, in one sentence. */
  includes: string;
  timeline: string;
  /** USD. A tier with no `to` is open-ended and reads "from $X". */
  from: number;
  to?: number;
}

export interface Service {
  slug: string;
  /** Position in the list, e.g. "/03". Set from the order below. */
  n: string;
  title: string;
  /** One line for the home page row, search snippets and link previews. */
  short: string;
  /** The page's tagline. */
  promise: string;
  intro: string;
  /** "In plain terms": what the service is, for someone new to it. */
  explain: string[];
  deliverables: string[];
  /** Signs this is the right service. */
  fit: string[];
  tiers: Tier[];
  /** Overall span across the tiers. */
  timeline: string;
  /** What the ranges leave out: third-party costs, or what nobody can promise. */
  note: string;
  tools: string[];
  faq: { q: string; a: string }[];
  /** Related projects from lib/projects.ts, each with the reason it is here. */
  work: { slug: string; why: string }[];
  /** Sprints, by package id in lib/sprint.ts, offered as a cheaper first step. */
  starter?: { packageId: string; text: string }[];
  /** Evidence that is not a portfolio project, such as this site itself. */
  proof?: {
    title: string;
    intro: string;
    points: { label: string; href?: string }[];
    /** A clip the visitor can play, e.g. our own audio logo. */
    audio?: { src: string; label: string; length: string };
  };
}

const LIST: Omit<Service, "n">[] = [
  {
    slug: "ai-integration",
    title: "AI Integration & Agents",
    short: "Assistants, agents and voice AI wired into the product you already have.",
    promise: "AI inside the product you already have.",
    intro:
      "You don't need a new platform to use AI. We wire assistants, agents and voice into the software, site or app you already run, so it answers customers, finds information and takes action on its own.",
    explain: [
      "An AI integration connects a language model, such as Claude or GPT, to your own data and tools. Instead of a generic chatbot, you get an assistant that knows your products, your documents and your rules.",
      "An agent goes one step further. It doesn't only answer, it acts: it books the appointment, updates the order or files the ticket, then hands over to a person when it should.",
    ],
    deliverables: [
      "An assistant or agent that works inside your app, site or chat channels",
      "A connection to your data: documents, database, CRM or help centre",
      "Actions through your existing APIs, with limits on what the AI may do",
      "Voice in and out, when a spoken interface fits the job",
      "Guardrails, logging and a clean handover to a human",
      "Usage limits and cost monitoring, so the AI bill holds no surprises",
      "A swappable model layer, so you are never locked to one AI provider",
    ],
    fit: [
      "Your team answers the same questions every day",
      "Customers wait hours for replies a machine could give in seconds",
      "You have a product and want an AI feature that is useful, not a gimmick",
    ],
    tiers: [
      {
        name: "AI feature",
        includes:
          "One focused feature in your existing product, such as an assistant over your documents, smart search or a summariser.",
        timeline: "2-5 days",
        from: 500,
        to: 1000,
      },
      {
        name: "Custom agent",
        includes:
          "An agent connected to your data and one or two of your tools, with guardrails and human handover.",
        timeline: "1-3 weeks",
        from: 1000,
        to: 3000,
      },
      {
        name: "AI product",
        includes:
          "A multi-step or voice system with an admin view, logging and testing against real cases.",
        timeline: "3-6 weeks",
        from: 3000,
      },
    ],
    timeline: "2 days to 6 weeks",
    note: "AI model usage is billed by the provider and depends on volume. We estimate it before we start.",
    tools: ["LLM APIs", "Retrieval over your data", "Tool calling", "Voice", "Next.js"],
    faq: [
      {
        q: "Which AI models do you use?",
        a: "The one that fits the job and the budget. We build a swappable layer, so you can move between providers such as Anthropic and OpenAI without rebuilding the product.",
      },
      {
        q: "How do you keep our data safe?",
        a: "The AI gets only the data it needs for each request, it can only take the actions you approve, and every exchange is logged so you can review it. Anthropic and OpenAI both state that business API data is not used to train their models by default, and we agree up front which provider processes your data.",
      },
      {
        q: "What if the AI gets something wrong?",
        a: "We plan for it. Risky actions need confirmation, uncertain answers go to a person, and we test against real examples from your business before launch.",
      },
    ],
    work: [
      {
        slug: "nova-ai",
        why: "Answers plain-language questions about live data, with a documented point where the language model plugs in.",
      },
      {
        slug: "sentra",
        why: "A voice agent that takes an order end to end in the browser: speech in, dialogue, speech out.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Workflows & Automation",
    short: "Follow-ups, reports and support handled by AI, so your team gets its hours back.",
    promise: "The busywork, handled.",
    intro:
      "Every business has work nobody wants: chasing leads, copying data between tools, writing the weekly report. We build AI workflows that do it in the background, so your team spends its hours on the work only people can do.",
    explain: [
      "A workflow is a chain of steps that runs on its own. Something happens (a form is submitted, an invoice arrives, a customer goes quiet) and the system reacts: it reads, decides, writes and passes the result to the right place.",
      "Classic automation breaks when the input is messy. AI handles the messy part, like reading a PDF or drafting a reply in your tone, while fixed rules keep the important steps predictable.",
    ],
    deliverables: [
      "A map of the process and where the hours go",
      "Automations that connect the tools you already use",
      "Document reading: invoices, forms, contracts and emails turned into clean data",
      "Drafted follow-ups, replies and reports, sent automatically or held for approval",
      "Alerts when something needs a human",
      "A simple view of what ran and what it saved",
    ],
    fit: [
      "Someone on your team copies data between systems by hand",
      "Leads go cold because follow-ups depend on memory",
      "Reports take a day to assemble every week or month",
    ],
    tiers: [
      {
        name: "Single automation",
        includes: "One repeated task automated from trigger to result.",
        timeline: "24-48 hours",
        from: 250,
        to: 500,
      },
      {
        name: "Workflow",
        includes:
          "A multi-step process across two or three tools, with AI reading or writing where needed.",
        timeline: "3-5 days",
        from: 500,
        to: 1000,
      },
      {
        name: "Operations system",
        includes: "Several connected workflows with approvals, alerts and a dashboard.",
        timeline: "1-3 weeks",
        from: 1000,
      },
    ],
    timeline: "1 day to 3 weeks",
    note: "Subscriptions for the tools being connected, and any AI usage fees, stay on your own accounts.",
    tools: ["LLM APIs", "Webhooks and APIs", "Document parsing", "Scheduled jobs", "CRMs and sheets"],
    faq: [
      {
        q: "Do we need to change the tools we use?",
        a: "Usually not. We connect what you already have through its API or built-in integrations, and only suggest a change when a tool blocks the result.",
      },
      {
        q: "What happens when a step fails?",
        a: "It retries, then tells a person. Every run is logged, so nothing disappears silently.",
      },
      {
        q: "Can a person stay in the loop?",
        a: "Yes. Any step can wait for approval, and many teams start with approvals on, then switch them off once they trust the output.",
      },
    ],
    work: [
      {
        slug: "ledgerline",
        why: "Marking an invoice paid writes the revenue entry into the ledger automatically.",
      },
      {
        slug: "flowstate",
        why: "Writes the daily standup from board activity, with nobody typing it.",
      },
      {
        slug: "nova-ai",
        why: "Watches the metrics, flags anomalies and files them in an incident feed.",
      },
    ],
  },
  {
    slug: "saas-software",
    title: "SaaS & Business Software",
    short: "CRMs, dashboards and internal tools your whole operation runs on.",
    promise: "Software your whole operation runs on.",
    intro:
      "When spreadsheets and off-the-shelf tools stop fitting, you need software shaped around how you work. We design and build SaaS products, CRMs, dashboards and internal tools, from the first screen to production.",
    explain: [
      "Business software is the system your team logs into every day: the CRM that tracks customers, the dashboard that shows the numbers, the portal your clients use. SaaS is the same idea sold as a product, with accounts, plans and billing.",
      "We start from the workflow, not the feature list. The first version does the few things that matter well, ships fast, and is built so the next features slot in without a rewrite.",
    ],
    deliverables: [
      "Product planning: users, roles and the first version worth shipping",
      "UI/UX design for desktop and phone screens",
      "Accounts, roles and permissions",
      "Dashboards, reports and exports",
      "Payments and subscriptions where the product needs them",
      "Deployment, monitoring and a handover your team can maintain",
    ],
    fit: [
      "Your process lives in spreadsheets and chat threads",
      "You pay for a tool that does part of what you need and blocks the rest",
      "You have a SaaS idea and need a working product to show customers or investors",
    ],
    tiers: [
      {
        name: "Business tool",
        includes:
          "A complete tool for one team, built around one core workflow: a CRM, a booking system or an admin portal.",
        timeline: "3-5 weeks",
        from: 5000,
        to: 10000,
      },
      {
        name: "Business platform",
        includes:
          "Several connected modules with roles, reporting and integrations, such as operations, scheduling and payroll in one system.",
        timeline: "6-10 weeks",
        from: 10000,
        to: 20000,
      },
      {
        name: "SaaS product",
        includes:
          "A multi-tenant product with subscriptions, billing and onboarding, ready for paying customers.",
        timeline: "from 10 weeks",
        from: 20000,
      },
    ],
    timeline: "3 weeks to 3 months and up",
    starter: [
      {
        packageId: "mvp",
        text: "A working first version of your core flow, to test the idea with real users before committing to the full build.",
      },
      {
        packageId: "48-hour",
        text: "One feature, dashboard or integration added to software you already run.",
      },
    ],
    note: "Hosting, domains and third-party services run on your accounts at their normal rates.",
    tools: ["Next.js", "React", "TypeScript", "SQL databases", "Payments"],
    faq: [
      {
        q: "Can you work with our existing codebase?",
        a: "Yes. We add features to existing products, and if a codebase has become hard to maintain we'll tell you honestly whether it's a fix or a rebuild. Single features and fixes are quoted separately, as short sprints.",
      },
      {
        q: "What do you build with?",
        a: "Mostly Next.js, React and TypeScript, with the database and hosting that fit the product. The stack follows the problem, not the other way round.",
      },
      {
        q: "What happens after launch?",
        a: "You get a handover and documentation. From there a monthly care plan covers monitoring, updates and fixes, and new features run as further sprints whenever you need them.",
      },
    ],
    work: [
      {
        slug: "pemomo",
        why: "A consumer platform plus a separate dashboard for pet businesses, with bookings, reminders and staff roles.",
      },
      {
        slug: "hostd",
        why: "Scheduling, attendance, leave and payroll for hospitality teams in one system.",
      },
      {
        slug: "flowstate",
        why: "A project board with drag and drop, filters and a focus timer.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    short: "iOS and Android from one codebase, built to feel native and ship fast.",
    promise: "One codebase. iOS and Android.",
    intro:
      "Your customers live on their phones. We build mobile apps in React Native, so one codebase ships to both the App Store and Google Play, with the feel of a native app and without building everything twice.",
    explain: [
      "A native-feeling app used to mean two teams and two codebases. With React Native, most of the app is written once and runs on both platforms, while still using real native components for speed and feel.",
      "We also handle the parts that slow first-time app owners down: accounts, push notifications, payments, store listings and the review process.",
    ],
    deliverables: [
      "UX and screen design for phone sizes",
      "One React Native codebase for iOS and Android",
      "Sign-in, profiles and push notifications",
      "A backend and API, or a connection to the one you have",
      "In-app payments or subscriptions where needed",
      "App Store and Google Play submission",
    ],
    fit: [
      "Your web product needs the app your users keep asking for",
      "You want to test an app idea without funding two native teams",
      "An existing app needs features, fixes or a store release",
    ],
    tiers: [
      {
        name: "App MVP",
        includes:
          "A first version for both platforms built around one core flow, with accounts and store submission.",
        timeline: "4-6 weeks",
        from: 5000,
        to: 10000,
      },
      {
        name: "Full app",
        includes:
          "A complete app with several feature sets such as chat, bookings or payments, plus the backend behind it.",
        timeline: "8-12 weeks",
        from: 10000,
        to: 20000,
      },
      {
        name: "App platform",
        includes:
          "An app with a web dashboard for your team, or separate apps for customers and staff.",
        timeline: "from 12 weeks",
        from: 20000,
      },
    ],
    timeline: "4 weeks to 3 months and up",
    starter: [
      {
        packageId: "mvp",
        text: "A working first version of one core flow, on one platform or as a web app, to test the idea before the full store build.",
      },
      {
        packageId: "48-hour",
        text: "New screens, a round of fixes or a store release for an app you already have.",
      },
    ],
    note: "Apple and Google developer account fees are paid by you. Store review, and Google's 14-day closed test for new personal accounts, sit outside the build time.",
    tools: ["React Native", "TypeScript", "Push notifications", "App Store", "Google Play"],
    faq: [
      {
        q: "Do we need our own Apple and Google developer accounts?",
        a: "Yes. The app is published under your name, so the accounts are yours. We walk you through setting them up and handle the submission.",
      },
      {
        q: "How long does store approval take?",
        a: "Apple says it aims to review 90% of submissions within 48 hours. Google publishes no target, and a personal Google Play account created after November 2023 must run a closed test with at least 12 testers for 14 days before it can publish. We plan for both from day one.",
      },
      {
        q: "Will it feel like a real native app?",
        a: "Yes. React Native renders real native components, so scrolling, gestures and navigation behave the way users expect on each platform.",
      },
      {
        q: "Can you take over an app someone else started?",
        a: "Yes. We review the code first and tell you honestly whether it's a fix or a rebuild. Features and fixes on an existing app are quoted separately, as short sprints.",
      },
    ],
    work: [
      {
        slug: "stroke-of-love",
        why: "A React Native community app for stroke survivors, with stories, friendships and matchmaking.",
      },
      {
        slug: "pemomo",
        why: "Designed phone-first: pet care, community and bookings in one app.",
      },
    ],
  },
  {
    slug: "ecommerce-cms",
    title: "E-commerce & CMS",
    short: "Storefronts built to convert, with content your team edits without a developer.",
    promise: "Stores that sell. Content you control.",
    intro:
      "A storefront has one job: turn a visitor into a customer. We build fast online stores with a clear path from product to payment, and content systems that let your team update the site without calling a developer.",
    explain: [
      'E-commerce is everything between "I want that" and "order confirmed": product pages, cart, checkout, payment and confirmation emails. Baymard Institute puts average cart abandonment at about 70%, and a long or complicated checkout is one of the top reasons shoppers give, so that path is where we spend the effort.',
      "A CMS (content management system) is the editor behind the site. With one in place, your team changes text, images, products and pages on its own.",
    ],
    deliverables: [
      "Product, category and landing pages designed to convert",
      "Cart and checkout with your payment provider",
      "A CMS so your team edits products and pages",
      "Order, stock and customer emails",
      "Speed and SEO set up from day one",
      "Analytics on what sells and where visitors drop off",
    ],
    fit: [
      "You sell through chat or social and need a real store",
      "Your current store is slow or hard to update",
      "Every text change on your site needs a developer",
    ],
    tiers: [
      {
        name: "Landing or product page",
        includes: "One page built to convert, with checkout or an enquiry form.",
        timeline: "3-5 days",
        from: 750,
        to: 1500,
      },
      {
        name: "CMS website",
        includes: "A site of up to five pages that your team can edit, with SEO set up.",
        timeline: "1-2 weeks",
        from: 1500,
        to: 3000,
      },
      {
        name: "Online store",
        includes:
          "A storefront with catalogue, cart, checkout and order emails, on the platform that fits how you sell.",
        timeline: "2-4 weeks",
        from: 3000,
      },
    ],
    timeline: "3 days to 4 weeks",
    note: "Platform subscriptions, payment processing fees, domains and paid apps are billed to you by those providers.",
    tools: ["Next.js", "Headless CMS", "Payments", "Transactional email", "Analytics"],
    faq: [
      {
        q: "Which platform do you build on?",
        a: "The one that fits how you sell. A hosted platform is quicker when your needs are standard; a custom storefront gives more control over speed and design. We recommend one after reading your brief.",
      },
      {
        q: "Can we update products ourselves?",
        a: "Yes. That is the point of the CMS. We set it up and show your team how to use it.",
      },
      {
        q: "Can you move our existing store?",
        a: "Yes. Products, customers and content can be migrated, with redirects so existing links keep working and your search rankings are protected.",
      },
    ],
    work: [
      {
        slug: "maison-noir",
        why: "A full purchase path: product pages, a cart drawer and a three-step validated checkout.",
      },
      {
        slug: "haus-of-sound",
        why: "A box office with live stock that sells out, a validated checkout and barcode tickets.",
      },
      {
        slug: "ember-oak",
        why: "A reservation engine with real slot availability and a table map.",
      },
    ],
  },
  {
    slug: "seo-aeo",
    title: "SEO & AEO Marketing",
    short: "Built to rank on Google and get cited by ChatGPT, Claude and Perplexity.",
    promise: "Found on Google. Quoted by AI.",
    intro:
      "People no longer only search, they ask. We make sure your business shows up in both places: ranked on Google, and cited when someone asks ChatGPT, Claude or Perplexity for a recommendation.",
    explain: [
      "SEO (search engine optimization) is the work that gets your pages to rank: a fast site, a clear structure, the right words and other sites linking to you.",
      "AEO (answer engine optimization) is the same idea for AI assistants, which read your site, decide whether to trust it and quote it in their answers. What helps them is what helps people: pages that load as real text, clear answers near the top, and structured data that matches what the page says.",
      "We are straight about what is proven. Google says no special markup is needed for its AI answers, and studies show AI crawlers rarely read the llms.txt file so far. So we treat that file as a cheap extra and put the effort into the fundamentals.",
    ],
    deliverables: [
      "A technical audit: speed, indexing, structure and errors",
      "Titles, descriptions and social previews for every page",
      "Structured data that matches the visible page, so engines understand your business",
      "Answer-first FAQ and service content",
      "Sitemap, crawler rules for search and AI bots, and Search Console setup",
      "An llms.txt file as a low-cost extra",
      "A plain report of what changed and what to do next",
    ],
    fit: [
      "Your site looks good but nobody finds it",
      "Competitors appear in AI answers and you don't",
      "You are launching and want search set up right from day one",
    ],
    tiers: [
      {
        name: "Audit",
        includes:
          "An SEO and AEO review of a site up to about 20 pages, with a prioritised fix list.",
        timeline: "2-3 days",
        from: 300,
        to: 500,
      },
      {
        name: "Technical setup",
        includes:
          "We implement the fixes: metadata, structured data, sitemap, crawler rules and speed.",
        timeline: "3-5 days",
        from: 500,
        to: 1000,
      },
      {
        name: "Content and growth",
        includes: "Answer-first service pages and FAQ content, published and measured.",
        timeline: "2-4 weeks per round",
        from: 1000,
      },
    ],
    timeline: "2 days to 4 weeks",
    note: "Nobody can guarantee a ranking or an AI citation, and we don't sell either. Paid SEO tools and ad spend are separate.",
    tools: ["Structured data", "Search Console", "Core Web Vitals", "llms.txt", "Next.js"],
    faq: [
      {
        q: "How long until we see results?",
        a: "Some changes show within days. Google's own guidance is that others take several months, and its advice to businesses has long been to allow four months to a year for SEO work to pay off. Nobody can honestly guarantee a position. What we can promise is a site built the way search and answer engines want to read it.",
      },
      {
        q: "What is the difference between SEO and AEO?",
        a: "SEO earns you a place in the list of results. AEO earns you a mention inside the answer itself. They share a foundation, so we do them together.",
      },
      {
        q: "Does an llms.txt file get you into AI answers?",
        a: "Not by itself. It is a proposed standard, Google has said it does not use it, and a 2026 study of 137,000 sites found that 97% of llms.txt files got no AI requests at all. We add one because it costs little, and put the real effort into crawlable pages, clear answers and structured data.",
      },
      {
        q: "Do you write the content?",
        a: "Yes, with you. You know the business; we shape it into pages that answer real questions clearly.",
      },
    ],
    work: [],
    proof: {
      title: "This site is the case study",
      intro:
        "Everything on this page is running on kodastra.com right now. Open the files and check for yourself.",
      points: [
        {
          label:
            "Every page is prerendered HTML with its own title, description, canonical URL and link preview",
        },
        {
          label:
            "Structured data on every page: the organization, each service with its price ranges, every case study, breadcrumbs and FAQs",
        },
        {
          label: "FAQ answers on the page match the structured data word for word",
        },
        { label: "A sitemap that lists every indexable page", href: "/sitemap.xml" },
        {
          label: "Crawler rules that name the AI search bots they allow",
          href: "/robots.txt",
        },
        {
          label: "An llms.txt file generated from the same data as the pages",
          href: "/llms.txt",
        },
      ],
    },
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Sonic Branding",
    short: "Campaigns, content and a signature sound people recognise in seconds.",
    promise: "Seen, heard and remembered.",
    intro:
      "Attention is the scarce thing. We build the campaigns, content and landing pages that bring people in, and give your brand a sound of its own, so people recognise you with their eyes closed.",
    explain: [
      "Digital marketing is the path from a stranger scrolling to a customer buying: the post or ad that stops them, the page that convinces them and the follow-up that brings them back.",
      "Sonic branding is your logo for the ears: a short audio signature, a consistent brand voice and a set of sounds used across videos, ads, apps and voice agents. It is underused. Ipsos research on more than 2,000 US video ads found that ads with sonic brand cues were far more likely to be high performers, yet fewer than one in ten used them.",
    ],
    deliverables: [
      "Campaign concept, copy and visuals",
      "Landing pages built to convert the traffic you pay for",
      "Short-form video and motion content",
      "An audio logo: two to five seconds that are unmistakably you",
      "A brand voice for videos, ads and voice agents",
      "Tracking, so you know which channel pays for itself",
    ],
    fit: [
      "You post regularly but it doesn't turn into enquiries",
      "You are launching a product and need a campaign around it",
      "Your videos and ads use stock music anyone could have",
    ],
    tiers: [
      {
        name: "Audio logo",
        includes:
          "A signature sound of two to five seconds, with options to choose from and versions for video, app and ads.",
        timeline: "about 1 week",
        from: 700,
        to: 1500,
      },
      {
        name: "Campaign kit",
        includes: "A concept, one landing page, the copy and a set of visuals or short videos.",
        timeline: "1-2 weeks",
        from: 1500,
        to: 3000,
      },
      {
        name: "Launch campaign",
        includes:
          "A full campaign with landing page, content set, sonic identity and tracking.",
        timeline: "3-4 weeks",
        from: 3000,
      },
    ],
    timeline: "1 to 4 weeks",
    note: "Ad spend goes to the platforms directly. Voice talent, music licences and stock footage are extra when you want them.",
    tools: ["Landing pages", "Short-form video", "AI voice and music", "Motion", "Analytics"],
    faq: [
      {
        q: "Is ad spend included?",
        a: "No. The ranges cover strategy, creative and build. Ad budgets are paid by you, directly to the platforms.",
      },
      {
        q: "What is an audio logo used for?",
        a: "The start or end of videos, ads and podcasts, app launch screens, hold music and voice agents. Anywhere your brand is heard.",
      },
      {
        q: "Where can we use the sound once it's made?",
        a: "The usage rights are written into the fixed-price quote, so you know exactly where you can use it before we start.",
      },
      {
        q: "Do you use AI for content?",
        a: "Yes, where it helps: voice, music beds, variations and fast drafts. A person directs the idea and approves everything that ships.",
      },
    ],
    work: [
      {
        slug: "hostd",
        why: "A product landing page with one clear action: book a demo.",
      },
      {
        slug: "haus-of-sound",
        why: "A festival launch where the campaign site and the box office are one page.",
      },
      {
        slug: "neon-drift",
        why: "Every sound effect is synthesised in code. The game ships with no audio files.",
      },
      {
        slug: "sentra",
        why: "A voice agent with spoken replies: what a brand voice sounds like inside a product.",
      },
    ],
    // The clip is rendered by scripts/generate-audio-logo.mjs.
    proof: {
      title: "Hear ours",
      intro:
        "This is Kodastra's own audio logo: three rising notes, a bright landing and one last spark, the dot in our name. Press play.",
      audio: {
        src: "/audio/kodastra-audio-logo.mp3",
        label: "The Kodastra audio logo",
        length: "3 seconds",
      },
      points: [
        {
          label: "Three seconds long, sized for video intros, app launches and ad end cards",
        },
        {
          label:
            "Synthesised in code, note by note, so any pitch, tempo or tone can be changed and re-rendered",
        },
        {
          label: "No samples, stock music or recordings, so there is nothing to license",
        },
        {
          label: "Delivered as a lossless master plus a web-ready file",
        },
      ],
    },
  },
  {
    slug: "design-branding",
    title: "Design & Branding",
    short: "Identity, UI/UX and motion that make the first impression do the selling.",
    promise: "Look like the company you're becoming.",
    intro:
      "People judge a business in the first few seconds. We design the identity, the interface and the motion that make those seconds count, then hand you a system your team can keep using.",
    explain: [
      "Branding is more than a logo. It is the name, colours, type, tone of voice and the rules that keep them consistent wherever your business shows up.",
      "UI/UX design is how that brand behaves in a product: what users see, where they tap and how it feels. Good design is the reason one product feels trustworthy and another feels like a risk.",
    ],
    deliverables: [
      "Logo and wordmark, with usage rules",
      "Colour, type and a visual language",
      "UI/UX design for websites, apps and dashboards",
      "A design system: reusable components your developers build from",
      "Motion and interaction design",
      "Brand guidelines in one shareable file",
    ],
    fit: [
      "Your product works but looks like a prototype",
      "Your brand looks different on every channel",
      "You are launching and need an identity that can grow",
    ],
    tiers: [
      {
        name: "Brand starter",
        includes: "A logo, colours, type and a one-page guide.",
        timeline: "3-5 days",
        from: 250,
        to: 500,
      },
      {
        name: "UI/UX design",
        includes:
          "Screens and flows for one website or app feature set, up to about eight screens, ready for development.",
        timeline: "about 1 week",
        from: 500,
        to: 1000,
      },
      {
        name: "Identity and design system",
        includes: "A full brand identity plus a component library and guidelines.",
        timeline: "2-3 weeks",
        from: 1000,
      },
    ],
    timeline: "3 days to 3 weeks",
    note: "Font licences, stock imagery and printing are billed at cost when a project needs them.",
    tools: ["Brand identity", "UI/UX", "Design systems", "Motion", "Typography"],
    faq: [
      {
        q: "Do you design and build, or only design?",
        a: "Both. Design can be delivered on its own as files, or carried straight into development by the same team, which avoids the usual gap between mockup and product.",
      },
      {
        q: "What do we receive?",
        a: "Logo and asset files in the formats you need, plus a guideline document your team and future designers can follow. The quote lists every file you receive.",
      },
      {
        q: "Can you refresh an existing brand instead of starting over?",
        a: "Yes. Often the right move is to keep what people recognise and tighten everything around it.",
      },
    ],
    work: [
      {
        slug: "atelier-form",
        why: "An architecture studio identity built on type and restraint.",
      },
      {
        slug: "ember-oak",
        why: "A warm, ember-toned restaurant brand carried through every screen.",
      },
      {
        slug: "maison-noir",
        why: "A dark, editorial identity for a fashion house.",
      },
    ],
  },
  {
    slug: "3d-web",
    title: "3D & Interactive Web",
    short: "WebGL, Three.js and scroll-driven scenes people stop to play with.",
    promise: "Sites people stop and play with.",
    intro:
      "Most websites are read. A few are experienced. We build 3D and interactive pieces for the browser: products you can spin, scenes that move as you scroll and pages that respond to every gesture.",
    explain: [
      "Modern browsers render real-time 3D with no plugin and no download, using WebGL and Three.js. A product can be explored from every angle, or a story can unfold as the visitor scrolls.",
      "The craft is in making it fast. We keep models light, load them progressively and fall back gracefully on older phones, so the experience impresses without costing you visitors.",
    ],
    deliverables: [
      "3D product viewers and configurators",
      "Scroll-driven scenes and storytelling pages",
      "Interactive hero sections and micro-interactions",
      "Shareable states, so every configuration can be a link",
      "Performance tuning for phones",
      "Fallbacks for devices that can't run 3D",
    ],
    fit: [
      "Your product is physical and photos don't do it justice",
      "You are launching something and want the page itself to be talked about",
      "Your site looks like everyone else's in your industry",
    ],
    tiers: [
      {
        name: "Interactive section",
        includes: "A 3D or animated hero, or one interactive section, for an existing site.",
        timeline: "3-5 days",
        from: 500,
        to: 1000,
      },
      {
        name: "Product configurator",
        includes:
          "A 3D viewer for one product with colour or material options and shareable links, built on your existing model.",
        timeline: "1-3 weeks",
        from: 1000,
        to: 3000,
      },
      {
        name: "Immersive site",
        includes: "A full scroll-driven or 3D website.",
        timeline: "3-5 weeks",
        from: 3000,
      },
    ],
    timeline: "3 days to 5 weeks",
    note: "3D modelling is scoped separately when you don't have models. Licensed models and textures are billed at cost.",
    tools: ["Three.js", "WebGL", "Canvas", "Scroll animation", "TypeScript"],
    faq: [
      {
        q: "Will it work on phones?",
        a: "Yes. We test on mid-range phones, not only new ones, and serve a lighter version where the device needs it.",
      },
      {
        q: "Do we need to supply 3D models?",
        a: "If you have them, we optimise them for the web. If not, tell us what you have (CAD files, photos or drawings) and we'll scope the modelling as part of the project.",
      },
      {
        q: "Does 3D hurt SEO or loading speed?",
        a: "Not when it's built properly. Content stays as real text for search engines, and the 3D loads after the page is usable.",
      },
    ],
    work: [
      {
        slug: "orbital",
        why: "A product you can spin, engrave and share: every build is its own link.",
      },
      {
        slug: "neon-drift",
        why: "A pseudo-3D racing engine drawn in real time on a plain canvas.",
      },
    ],
  },
  {
    slug: "games",
    title: "Browser & Mobile Games",
    short: "Full games and playable campaigns for the browser and the phone.",
    promise: "Play is the best marketing.",
    intro:
      "People skip ads and play games. We build games for the browser and the phone: full titles of your own, or short playable campaigns that put your brand in someone's hands for minutes instead of seconds.",
    explain: [
      "A browser game runs instantly from a link, with nothing to install. That is why brands use playable campaigns for launches, events and promotions: there is no download between the invitation and the first tap.",
      "We design the loop (what the player does and why they come back), build it to run smoothly on ordinary phones, and add the parts that make it useful to a business: leaderboards, rewards, sign-ups and tracking.",
    ],
    deliverables: [
      "Game design: the core loop, levels and difficulty",
      "Art, animation and sound",
      "Browser builds that load in seconds",
      "Mobile builds for iOS and Android",
      "Leaderboards, rewards and sharing",
      "Lead capture and analytics for campaigns",
    ],
    fit: [
      "You want a campaign people choose to spend time with",
      "You have a game idea and need a playable first version",
      "Your event or launch needs something interactive",
    ],
    tiers: [
      {
        name: "Playable mini-game",
        includes: "One mechanic with your branding, ready to share by link.",
        timeline: "1-2 weeks",
        from: 500,
        to: 1000,
      },
      {
        name: "Campaign game",
        includes: "A polished game with leaderboard, rewards and lead capture.",
        timeline: "2-4 weeks",
        from: 1000,
        to: 3000,
      },
      {
        name: "Full game",
        includes: "A complete browser or mobile game with multiple levels or modes.",
        timeline: "from 4 weeks",
        from: 3000,
      },
    ],
    timeline: "1 week to 4 weeks and up",
    note: "Prizes, ad spend and app store fees are yours. Store review time sits outside the build.",
    tools: ["Canvas", "WebGL", "WebAudio", "TypeScript", "React Native"],
    faq: [
      {
        q: "Does the player need to install anything?",
        a: "Not for browser games. They open a link and play. Store versions for phones are available when you want a permanent presence.",
      },
      {
        q: "Can it carry our branding?",
        a: "Yes. Characters, colours, sounds and rewards are built around your brand.",
      },
      {
        q: "Can a game collect leads?",
        a: "Yes. Scores, rewards and sign-ups can feed your CRM or a simple sheet, with consent built in.",
      },
    ],
    work: [
      {
        slug: "aquarena",
        why: "A live aquarium game that plays instantly in the browser.",
      },
      {
        slug: "neon-drift",
        why: "An arcade racer with power-ups, combo scoring and a top-10 leaderboard.",
      },
    ],
  },
];

export const SERVICE_LIST: Service[] = LIST.map((s, i) => ({
  ...s,
  n: `/${String(i + 1).padStart(2, "0")}`,
}));

export function getService(slug: string): Service | undefined {
  return SERVICE_LIST.find((s) => s.slug === slug);
}

const usd = (n: number) => n.toLocaleString("en-US");

/** "$500-1,000" for a bounded tier, "from $2,000" for an open one. */
export const priceLabel = (t: Tier) =>
  t.to ? `$${usd(t.from)}-${usd(t.to)}` : `from $${usd(t.from)}`;

export const lowestPrice = (s: Service) => Math.min(...s.tiers.map((t) => t.from));

/** The lowest starting price across a service's tiers, e.g. "$500". */
export const startsAt = (s: Service) => `$${usd(lowestPrice(s))}`;

/* ------------------------------------------------- the affordable first step */

export interface Starter {
  pkg: Package;
  text: string;
}

/** The sprints a service offers as a cheaper way in, with live sprint prices. */
export function startersOf(s: Service): Starter[] {
  return (s.starter ?? []).flatMap(({ packageId, text }) => {
    const pkg = PACKAGES.find((p) => p.id === packageId);
    return pkg ? [{ pkg, text }] : [];
  });
}

/** "from $500" as a number. */
export const packagePrice = (pkg: Package) => Number(pkg.price.replace(/[^\d]/g, "")) || 0;

/** The cheapest sprint offered on a service's page, or null when it has none. */
export function starterFloor(s: Service): number | null {
  const prices = startersOf(s).map(({ pkg }) => packagePrice(pkg));
  return prices.length ? Math.min(...prices) : null;
}

/** The lowest price shown anywhere on a service's page. */
export const lowestOffer = (s: Service) => Math.min(lowestPrice(s), starterFloor(s) ?? Infinity);

/** One sentence on where prices start, for search snippets and /llms.txt. */
export function priceSummary(s: Service): string {
  const floor = starterFloor(s);
  return floor === null
    ? `Typical projects start at ${startsAt(s)}.`
    : `Full builds start at ${startsAt(s)}, with sprints from $${usd(floor)}.`;
}

/* ------------------------------------------------------------------- payment */

/**
 * Under this amount a project takes a 50% down payment (SPRINT.deposit) and
 * the balance on delivery. From it up, payment is split into the three stages.
 */
export const STAGED_FROM = 1500;
export const STAGES = ["30% to start", "40% at the midpoint review", "30% on delivery"];
export const stagedFrom = `$${usd(STAGED_FROM)}`;

/** Both halves of the rule, for anywhere the terms are spelled out. */
export const PAYMENT_RULE = `Projects under ${stagedFrom} take a ${SPRINT.deposit} down payment, with the balance on delivery. From ${stagedFrom} up, payment is split in three: ${STAGES.join(", ")}.`;

export function paymentTerms(s: Service): { staged: boolean; short: string } {
  // true when even the service's lowest tier is at or above the split
  const staged = lowestPrice(s) >= STAGED_FROM;
  return {
    staged,
    short: staged
      ? "30% to start, 40% midway, 30% on delivery"
      : `${SPRINT.deposit} down under ${stagedFrom}. From ${stagedFrom} up: 30 / 40 / 30`,
  };
}

/* ---------------------------------------------------------------- care plans */

/** What happens after launch, at a fixed monthly price (USD). */
export const CARE_PLANS: { name: string; price: number; includes: string }[] = [
  {
    name: "Care",
    price: 150,
    includes:
      "Uptime and error monitoring, security and dependency updates, backups, and fixes for anything we built.",
  },
  {
    name: "Care plus",
    price: 400,
    includes: "Everything in Care, plus up to six hours of changes and new requests each month.",
  },
];

export const carePrice = (plan: { price: number }) => `$${usd(plan.price)} a month`;

// Software and websites need looking after; identity, campaigns and SEO rounds don't.
const NO_CARE = new Set(["seo-aeo", "digital-marketing", "design-branding"]);
export const hasCare = (s: Service) => !NO_CARE.has(s.slug);

/** The same four steps whatever the service. */
export const PROCESS: { title: string; text: string }[] = [
  {
    title: "Send a brief",
    text: "A few fields, and rough is fine. Tell us what you need and when you need it.",
  },
  {
    title: "Get a fixed price",
    text: "We reply with the scope, one price and a start date, before any work begins.",
  },
  {
    title: "See it take shape",
    text: "We build in short sprints and share working progress as we go. Quick feedback from you keeps the timeline.",
  },
  {
    title: "Launch and handover",
    text: "We ship it, walk you through it and hand over what you need to run it.",
  },
];
