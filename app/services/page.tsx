import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageTracker from "@/components/PageTracker";
import Reveal from "@/components/Reveal";
import { graph, servicesIndex } from "@/lib/schema";
import {
  CARE_PLANS,
  PAYMENT_RULE,
  SERVICE_LIST,
  carePrice,
  packagePrice,
  starterFloor,
  startsAt,
} from "@/lib/services";
import { OG_BASE } from "@/lib/site";
import { PACKAGES } from "@/lib/sprint";

const description =
  "Kodastra's ten services with typical price ranges, from AI integration and SaaS to mobile apps, SEO, branding and games. One fixed price before work starts.";

export const metadata: Metadata = {
  title: "Services and Pricing",
  description,
  alternates: { canonical: "/services" },
  openGraph: { ...OG_BASE, url: "/services", title: "Services and Pricing | Kodastra", description },
};

const BTN_PRIMARY =
  "rounded-full bg-kvolt px-6 py-3 text-[0.78rem] font-bold tracking-[0.1em] text-kbg uppercase transition hover:-translate-y-0.5";
const H2 = "text-[clamp(1.9rem,5vw,3.6rem)] font-semibold tracking-[-0.03em]";

export default function Services() {
  const cheapest = PACKAGES[0];
  const largest = PACKAGES[PACKAGES.length - 1];

  const TERMS: [string, React.ReactNode][] = [
    [
      "One fixed price",
      "You see the scope and the price before any work starts. The ranges on each page are typical, not a quote.",
    ],
    [
      "Sprints for single features",
      <>
        Fixes, features and first versions run as{" "}
        <Link href="/sprint" className="text-kvolt underline-offset-4 hover:underline">
          sprints
        </Link>
        {`, starting at $${packagePrice(cheapest).toLocaleString("en-US")} for a quick fix and $${packagePrice(largest).toLocaleString("en-US")} for a first version, delivered in days.`}
      </>,
    ],
    ["How you pay", PAYMENT_RULE],
    [
      "Care after launch",
      `A monthly care plan keeps what we build monitored, updated and fixed, from ${carePrice(CARE_PLANS[0])}.`,
    ],
  ];

  return (
    <main className="mx-auto max-w-[1500px] px-[4vw] pt-24 pb-[10vh] sm:pt-32">
      <JsonLd data={graph(...servicesIndex())} />
      <PageTracker label="services" />

      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <Link
          href="/"
          className="font-mono text-[0.72rem] tracking-[0.14em] text-kdim uppercase transition hover:text-kvolt"
        >
          ← Home
        </Link>
        <span className="font-mono text-[0.72rem] text-kvolt">
          {String(SERVICE_LIST.length).padStart(2, "0")} services, one team
        </span>
      </div>

      <h1 className="rise-row text-[clamp(2.6rem,8vw,7rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
        <span>
          Services <span className="text-kvolt">and pricing.</span>
        </span>
      </h1>
      <p className="mt-6 max-w-2xl text-[1.15rem] leading-[1.85] font-light text-kink">
        What we build, what each one starts at, and how long it usually takes. Open a service for
        the full breakdown.
      </p>

      {/* the list */}
      <section className="mt-[8vh]">
        {SERVICE_LIST.map((s, i) => {
          const sprintFrom = starterFloor(s);
          return (
            <Reveal key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className={`group grid grid-cols-[auto_1fr_auto] items-center gap-x-[3vw] gap-y-3 border-t border-kline py-[3.2vh] transition-all duration-300 hover:pl-5 lg:grid-cols-[auto_1.5fr_1fr_auto_auto] ${
                  i === SERVICE_LIST.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="font-mono text-[0.76rem] text-kvolt">{s.n}</span>
                <h2 className="text-[clamp(1.4rem,3vw,2.3rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-kvolt">
                  {s.title}
                </h2>
                <p className="col-start-2 row-start-2 max-w-[44ch] text-[0.88rem] leading-[1.7] text-kdim lg:col-start-3 lg:row-start-1">
                  {s.short}
                </p>
                <div className="col-start-2 row-start-3 font-mono lg:col-start-4 lg:row-start-1 lg:min-w-[11rem] lg:text-right">
                  <div className="text-[0.62rem] tracking-[0.2em] text-kdim uppercase">
                    {sprintFrom === null ? "Starts at" : "Full builds from"}
                  </div>
                  <div className="mt-1 text-[1.25rem] font-medium">{startsAt(s)}</div>
                  <div className="mt-1 text-[0.68rem] text-kdim">
                    {sprintFrom === null
                      ? s.timeline
                      : `or a sprint from $${sprintFrom.toLocaleString("en-US")}`}
                  </div>
                </div>
                <span
                  aria-hidden
                  className="col-start-3 row-start-1 flex h-9 w-9 items-center justify-center rounded-full border border-kline text-sm transition-all duration-300 group-hover:border-kvolt group-hover:bg-kvolt group-hover:text-kbg lg:col-start-5 lg:h-10 lg:w-10"
                >
                  →
                </span>
              </Link>
            </Reveal>
          );
        })}
      </section>

      {/* how pricing works */}
      <section className="mt-[12vh]">
        <Reveal>
          <h2 className={`${H2} mb-[5vh]`}>How pricing works</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map(([title, text], i) => (
            <Reveal key={title}>
              <div className="h-full border-t border-kline py-7">
                <div className="font-mono text-[0.72rem] text-kvolt">
                  /{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-[1.2rem] font-semibold tracking-[-0.01em]">{title}</h3>
                <p className="mt-3 text-[0.9rem] leading-[1.7] text-kdim">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* care plans */}
      <section className="mt-[12vh]">
        <Reveal>
          <div className="mb-[5vh] flex flex-wrap items-baseline justify-between gap-3">
            <h2 className={H2}>After launch</h2>
            <span className="font-mono text-[0.72rem] text-kdim">
              ( OPTIONAL MONTHLY CARE PLANS )
            </span>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CARE_PLANS.map((plan) => (
            <Reveal key={plan.name}>
              <div className="h-full rounded-3xl border border-kline bg-kpanel p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-[1.6rem] font-semibold tracking-[-0.02em]">{plan.name}</h3>
                  <div className="font-mono text-[1.15rem] font-medium text-kvolt">
                    {carePrice(plan)}
                  </div>
                </div>
                <p className="mt-4 text-[0.95rem] leading-[1.8] text-kdim">{plan.includes}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 max-w-3xl text-[0.86rem] leading-[1.7] text-kdim">
            Care plans are for software and websites we built. Hosting and third-party services
            stay on your own accounts.
          </p>
        </Reveal>
      </section>

      {/* call to action */}
      <Reveal className="mt-[12vh]">
        <div className="rounded-3xl border border-kline bg-kpanel px-[5vw] py-[7vh] text-center">
          <div className="text-[0.72rem] tracking-[0.34em] text-kdim uppercase">
            Have a project in mind?
          </div>
          <div className="mt-5 text-[clamp(2rem,6vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em]">
            Let&apos;s build <span className="text-kvolt">yours.</span>
          </div>
          <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-[1.8] text-kdim">
            Tell us what you need. Get a scope, a fixed price and a start date.
          </p>
          <Link
            href="/start"
            data-track-cta="Start a project (services page)"
            className={`${BTN_PRIMARY} mt-8 inline-block`}
          >
            Start a project →
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
