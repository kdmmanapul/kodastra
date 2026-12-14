import type { Metadata } from "next";
import Link from "next/link";
import HeroOrb from "@/components/HeroOrb";
import JsonLd from "@/components/JsonLd";
import ParticleField from "@/components/ParticleField";
import Preloader from "@/components/Preloader";
import Reveal from "@/components/Reveal";
import SectionScroller from "@/components/SectionScroller";
import WorkIndex from "@/components/WorkIndex";
import { PROJECTS } from "@/lib/projects";
import { graph, homePage } from "@/lib/schema";
import { DISCIPLINES as CAPS, FAQ, OG_BASE, SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  // title and description fall through from the layout's defaults
  alternates: { canonical: "/" },
  openGraph: { ...OG_BASE, url: "/", title: SITE.title, description: SITE.description },
};

export default function Home() {
  const marquee = SERVICES.map((s) => `◆ ${s}`).join("  ");

  return (
    <main>
      <JsonLd data={graph(...homePage())} />
      <SectionScroller />
      <Preloader />

      {/* hero — ported from the Vite hub */}
      <header className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden px-[4vw] pt-28 pb-[8vh] md:pt-0">
        <ParticleField className="absolute inset-0 h-full w-full opacity-55" />
        <div className="relative z-10 mb-[4vh] flex items-center gap-3 text-[0.6rem] tracking-[0.14em] whitespace-nowrap text-kdim uppercase sm:gap-[18px] sm:text-[0.74rem] sm:tracking-[0.3em]">
          <span className="h-px w-6 shrink-0 bg-kvolt sm:w-10" />
          Software Agency — Selected Work 2026
        </div>
        <h1 className="pointer-events-none relative z-10 text-[clamp(3rem,10.5vw,10rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
          <span className="rise-row">
            <span>WE BUILD</span>
          </span>
          <span className="rise-row rise-d1">
            <span className="text-kvolt">DIGITAL</span>
          </span>
          <span className="rise-row rise-d2">
            <span className="outline-ink">THINGS.</span>
          </span>
        </h1>
        {/* mobile: the globe flows under the headline · md+: floats in the right column */}
        <HeroOrb className="relative z-[5] mx-auto -my-4 aspect-square w-[min(82vw,360px)] md:absolute md:top-[46%] md:right-[26vw] md:mx-0 md:my-0 md:w-[clamp(420px,46vw,780px)] md:translate-x-1/2 md:-translate-y-1/2" />
        <div className="relative z-10 mt-[5vh] flex flex-wrap items-end justify-between gap-5 md:mt-[6vh]">
          <p className="max-w-[400px] text-[0.94rem] leading-[1.8] font-light text-kdim sm:text-[0.98rem]">
            AI platforms, business software, SaaS, 3D experiences and JavaScript games — designed
            and engineered end-to-end with{" "}
            <b className="font-medium text-kink">Next.js, Vite and whatever the problem demands.</b>
          </p>
          <div className="font-mono text-[0.76rem] text-kdim sm:text-right">
            <b className="block text-[2.6rem] leading-[1.1] font-medium text-kvolt">
              {PROJECTS.length}
            </b>
            projects you can open —
            <br />
            <span className="text-kink">the rest are under NDA.</span>
          </div>
        </div>
      </header>

      {/* services marquee */}
      <div className="overflow-hidden border-y border-kline py-4 whitespace-nowrap">
        <div className="marquee-track text-[0.82rem] tracking-[0.26em] text-kdim uppercase">
          <span className="text-kvolt">{marquee}</span> <span>{marquee}</span>{" "}
          <span className="text-kvolt">{marquee}</span> <span>{marquee}</span>
        </div>
      </div>

      {/* work index */}
      <section id="work" className="mx-auto max-w-[1500px] px-[4vw] py-[13vh]">
        <div className="mb-[7vh] flex flex-wrap items-baseline justify-between gap-3">
          <Reveal>
            <h2 className="text-[clamp(2rem,5.4vw,4.2rem)] font-semibold tracking-[-0.03em]">
              Selected work
            </h2>
          </Reveal>
          <span className="font-mono text-[0.68rem] text-kdim sm:text-[0.72rem]">
            <span className="sm:hidden">( TAP A PROJECT FOR THE CASE STUDY )</span>
            <span className="hidden sm:inline">( HOVER TO PREVIEW — CLICK FOR THE CASE STUDY )</span>
          </span>
        </div>
        <Reveal>
          <WorkIndex projects={PROJECTS} />
        </Reveal>
      </section>

      {/* services */}
      <section id="services" className="mx-auto max-w-[1500px] scroll-mt-24 px-[4vw] pb-[13vh]">
        <div className="mb-[7vh] flex flex-wrap items-baseline justify-between gap-3">
          <Reveal>
            <div>
              <div className="mb-4 flex items-center gap-[18px] text-[0.72rem] tracking-[0.3em] text-kdim uppercase">
                <span className="h-px w-10 bg-kvolt" />
                What we do
              </div>
              <h2 className="text-[clamp(2rem,5.4vw,4.2rem)] font-semibold tracking-[-0.03em]">
                Services
              </h2>
            </div>
          </Reveal>
          <span className="font-mono text-[0.72rem] text-kdim">
            ( {String(CAPS.length).padStart(2, "0")} DISCIPLINES — END TO END )
          </span>
        </div>
        {CAPS.map(([n, title, desc], i) => (
          <Reveal key={n}>
            <div
              className={`grid grid-cols-[auto_1fr] items-baseline gap-x-[4vw] gap-y-2 border-t border-kline py-[5vh] transition-all duration-300 hover:pl-5 sm:grid-cols-[auto_1fr_auto] ${
                i === CAPS.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="font-mono text-[0.76rem] text-kvolt">{n}</span>
              <h3 className="text-[clamp(1.5rem,3.6vw,2.8rem)] font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="col-start-2 max-w-[36ch] text-left text-[0.88rem] leading-[1.7] text-kdim sm:col-start-auto sm:text-right">
                {desc}
              </p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* faq — answer-first copy for search & answer engines; mirrored as FAQPage JSON-LD */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="mx-auto max-w-[1500px] scroll-mt-24 px-[4vw] pb-[13vh]"
      >
        <div className="mb-[7vh] flex flex-wrap items-baseline justify-between gap-3">
          <Reveal>
            <div>
              <div className="mb-4 flex items-center gap-[18px] text-[0.72rem] tracking-[0.3em] text-kdim uppercase">
                <span className="h-px w-10 bg-kvolt" />
                Straight answers
              </div>
              <h2
                id="faq-title"
                className="text-[clamp(2rem,5.4vw,4.2rem)] font-semibold tracking-[-0.03em]"
              >
                FAQ
              </h2>
            </div>
          </Reveal>
          <span className="font-mono text-[0.72rem] text-kdim">
            ( {String(FAQ.length).padStart(2, "0")} QUESTIONS )
          </span>
        </div>
        {FAQ.map(({ q, a }, i) => (
          <Reveal key={q}>
            <details
              className={`group border-t border-kline ${i === FAQ.length - 1 ? "border-b" : ""}`}
            >
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-x-[4vw] py-[4vh] transition-all duration-300 hover:pl-5 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-[0.76rem] text-kvolt">
                  /{String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[clamp(1.15rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em]">
                  {q}
                </h3>
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-kline text-lg transition-all duration-300 group-open:rotate-45 group-open:border-kvolt group-open:bg-kvolt group-open:text-kbg"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[68ch] pb-[4vh] pl-[calc(1.37rem+4vw)] text-[0.95rem] leading-[1.8] text-kdim">
                {a}
              </p>
            </details>
          </Reveal>
        ))}
      </section>

      {/* contact */}
      <section id="contact" className="px-[4vw] py-[16vh] text-center">
        <Reveal>
          <div className="mb-[4vh] text-[0.72rem] tracking-[0.34em] text-kdim uppercase">
            Have a project in mind?
          </div>
        </Reveal>
        <Reveal>
          <h2 className="text-[clamp(2.4rem,8.5vw,7.5rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
            {/* the whole line is one link — hovering anywhere sweeps the underline */}
            <Link href="/sprint" className="group">
              Let&apos;s build it — <span className="sweep text-kvolt">kodastra.com</span>
            </Link>
          </h2>
        </Reveal>
        <Reveal>
          <div className="mt-[5vh] text-[0.88rem] tracking-[0.08em] text-kdim">
            Live products up top; concept builds below — fictional brands, real code.
          </div>
        </Reveal>
      </section>
    </main>
  );
}
