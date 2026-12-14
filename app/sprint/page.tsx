import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import BriefForm from "@/components/sprint/BriefForm";
import SprintTracker from "@/components/sprint/SprintTracker";
import { PAYMENT_RULE } from "@/lib/services";
import { OG_BASE } from "@/lib/site";
import { CAPABILITIES, PACKAGES, RESCUE, SPRINT, sprintWindow } from "@/lib/sprint";

// The page names the current month, so re-render it at most once an hour
// instead of freezing the month it was built in.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const description = `Priority engineering slots for ${sprintWindow()}. 48-hour to 14-day turnaround on features, fixes, integrations and MVPs.`;
  return {
    title: "Rapid Build Sprints",
    description,
    alternates: { canonical: "/sprint" },
    // the link preview people see when this page is pasted into a DM
    openGraph: {
      ...OG_BASE,
      url: "/sprint",
      title: "Rapid Build Sprints | Kodastra",
      description,
    },
    // Outreach-only page: it should reach people through a DM, not a search for
    // "cheap developer". Drop this block if you ever want it indexed (and add
    // /sprint to app/sitemap.ts).
    robots: { index: false, follow: false },
  };
}

export default function Sprint() {
  const open = SPRINT.slotsLeft > 0;
  const month = sprintWindow();

  return (
    <main>
      <SprintTracker />

      {/* hero */}
      <header className="relative overflow-hidden px-[4vw] pt-32 pb-[10vh] sm:pt-40">
        <div className="dotfield pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px]">
          <div className="mb-[4vh] flex items-center gap-3 text-[0.6rem] tracking-[0.14em] whitespace-nowrap text-kdim uppercase sm:gap-[18px] sm:text-[0.74rem] sm:tracking-[0.3em]">
            <span className="h-px w-6 shrink-0 bg-kvolt sm:w-10" />
            {open
              ? `Limited development slots · ${month}`
              : `Fully booked · ${month}`}
          </div>

          <h1 className="text-[clamp(2.6rem,9vw,8rem)] leading-[0.94] font-semibold tracking-[-0.04em]">
            <span className="rise-row">
              <span>SHIP THE FEATURE</span>
            </span>
            <span className="rise-row rise-d1">
              <span>YOU&apos;VE BEEN</span>
            </span>
            <span className="rise-row rise-d2">
              <span className="text-kvolt">PUTTING OFF.</span>
            </span>
          </h1>

          <div className="mt-[6vh] flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-[520px] text-[0.98rem] leading-[1.8] font-light text-kdim">
              For a limited number of clients, Kodastra is opening priority engineering slots for
              businesses that need something{" "}
              <b className="font-medium text-kink">built, fixed, integrated or launched</b> quickly.
              48 hours to 14 days depending on scope.
            </p>
            <div className="font-mono text-[0.76rem] text-kdim sm:text-right">
              <b className="block text-[2.6rem] leading-[1.1] font-medium text-kvolt">
                {SPRINT.slotsLeft}
              </b>
              slots still open
              <br />
              this month
            </div>
          </div>

          <div className="mt-[7vh] flex flex-wrap gap-4">
            <a
              href="#brief"
              data-track-cta="Tell us what you need built (hero)"
              className="rounded-full bg-kvolt px-8 py-4 text-[0.78rem] font-bold tracking-[0.1em] text-kbg uppercase transition hover:-translate-y-0.5"
            >
              Tell us what you need built →
            </a>
            <a
              href="#packages"
              data-track-cta="See the sprints"
              className="rounded-full border border-kline px-8 py-4 text-[0.78rem] font-bold tracking-[0.1em] uppercase transition hover:border-kvolt hover:text-kvolt"
            >
              See the sprints
            </a>
          </div>
        </div>
      </header>

      {/* packages */}
      <section
        id="packages"
        data-track-section="packages"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-[4vw] pb-[12vh]"
      >
        <Reveal>
          <div className="mb-[6vh] flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[clamp(1.9rem,5vw,3.6rem)] font-semibold tracking-[-0.03em]">
              The sprints
            </h2>
            <span className="font-mono text-[0.72rem] text-kdim">
              ( FIXED PRICE, AGREED BEFORE WE START )
            </span>
          </div>
        </Reveal>

        {PACKAGES.map((p, i) => (
          <Reveal key={p.id}>
            <div
              className={`grid grid-cols-1 items-baseline gap-x-[4vw] gap-y-3 border-t border-kline py-[4.5vh] transition-all duration-300 hover:pl-5 sm:grid-cols-[1fr_1.1fr_auto] ${
                i === PACKAGES.length - 1 ? "border-b" : ""
              }`}
            >
              <div>
                <h3 className="text-[clamp(1.35rem,3vw,2.2rem)] font-semibold tracking-[-0.02em]">
                  {p.name}
                </h3>
                <div className="mt-2 font-mono text-[0.68rem] tracking-[0.18em] text-kvolt uppercase">
                  {p.turnaround}
                </div>
              </div>
              <p className="max-w-[40ch] text-[0.9rem] leading-[1.7] text-kdim">{p.goodFor}</p>
              <div className="font-mono text-[1.25rem] font-medium whitespace-nowrap sm:text-right">
                {p.price}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <p className="mt-8 text-[0.86rem] leading-[1.7] text-kdim">
            Fixed price agreed before we start. {PAYMENT_RULE}{" "}
            If the scope doesn&apos;t fit a sprint, we&apos;ll say so instead of stretching it.
          </p>
          <p className="mt-4 text-[0.86rem] leading-[1.7] text-kdim">
            Planning a whole product or platform?{" "}
            <Link
              href="/start"
              data-track-cta="Start a project (from sprint page)"
              className="text-kvolt underline-offset-4 hover:underline"
            >
              Start a project
            </Link>{" "}
            instead. Full builds are scoped and priced on their own.
          </p>
        </Reveal>
      </section>

      {/* what we take on */}
      <section
        data-track-section="capabilities"
        className="border-y border-kline bg-kpanel/40 px-[4vw] py-[12vh]"
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="mb-[6vh] flex items-center gap-[18px] text-[0.72rem] tracking-[0.3em] text-kdim uppercase">
              <span className="h-px w-10 bg-kvolt" />
              What fits in a sprint
            </div>
          </Reveal>
          <div className="grid gap-x-[4vw] gap-y-10 sm:grid-cols-2">
            {CAPABILITIES.map((c) => (
              <Reveal key={c.n}>
                <div className="border-t border-kline pt-6">
                  <span className="font-mono text-[0.72rem] text-kvolt">{c.n}</span>
                  <h3 className="mt-3 text-[clamp(1.3rem,2.6vw,1.9rem)] font-semibold tracking-[-0.02em]">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[0.9rem] leading-[1.75] text-kdim">
                    {c.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* rescue work */}
      <section
        data-track-section="rescue"
        className="mx-auto max-w-[1200px] px-[4vw] py-[13vh] text-center"
      >
        <Reveal>
          <div className="mb-[4vh] text-[0.72rem] tracking-[0.34em] text-kdim uppercase">
            Rescue work
          </div>
        </Reveal>
        {RESCUE.map((line) => (
          <Reveal key={line}>
            <p className="mx-auto max-w-[20ch] py-2 text-[clamp(1.5rem,4.6vw,3.2rem)] leading-[1.15] font-semibold tracking-[-0.03em] sm:max-w-none">
              {line}
            </p>
          </Reveal>
        ))}
        <Reveal>
          <p className="mt-[5vh] text-[1.05rem] text-kdim">
            We&apos;ll take a look and tell you honestly whether it&apos;s a fix or a rebuild.
          </p>
        </Reveal>
      </section>

      {/* the brief */}
      <section
        id="brief"
        data-track-section="brief"
        className="mx-auto max-w-[780px] scroll-mt-24 px-[4vw] pb-[16vh]"
      >
        <Reveal>
          <h2 className="text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            Tell us what you need built
          </h2>
          <p className="mt-4 mb-[6vh] text-[0.95rem] leading-[1.8] text-kdim">
            Four fields. If it fits one of the open slots, we&apos;ll reply today with a price and a
            start date.
          </p>
        </Reveal>
        <Reveal>
          <BriefForm />
        </Reveal>
        <Reveal>
          <p className="mt-10 text-[0.76rem] leading-[1.7] text-kdim">
            Rather talk first? Message us wherever you found this link, or head back to the{" "}
            <Link href="/work" scroll={false} className="text-kvolt underline-offset-4 hover:underline">
              work index
            </Link>{" "}
            to see what we&apos;ve shipped.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
