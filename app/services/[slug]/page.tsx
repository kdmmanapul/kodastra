import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AudioSample from "@/components/AudioSample";
import JsonLd from "@/components/JsonLd";
import PageTracker from "@/components/PageTracker";
import ProjectShot from "@/components/ProjectShot";
import Reveal from "@/components/Reveal";
import { getProject } from "@/lib/projects";
import { graph, servicePage } from "@/lib/schema";
import {
  CARE_PLANS,
  PAYMENT_RULE,
  PROCESS,
  SERVICE_LIST,
  STAGES,
  carePrice,
  getService,
  hasCare,
  paymentTerms,
  priceLabel,
  priceSummary,
  stagedFrom,
  starterFloor,
  startersOf,
  startsAt,
} from "@/lib/services";
import { OG_BASE, clip } from "@/lib/site";
import { SPRINT } from "@/lib/sprint";

const BTN_PRIMARY =
  "rounded-full bg-kvolt px-6 py-3 text-[0.78rem] font-bold tracking-[0.1em] text-kbg uppercase transition hover:-translate-y-0.5";
const BTN_GHOST =
  "rounded-full border border-kline px-6 py-3 text-[0.78rem] font-bold tracking-[0.1em] uppercase transition hover:border-kvolt hover:text-kvolt";
const LABEL = "mb-5 text-[0.72rem] tracking-[0.3em] text-kvolt uppercase";
const H2 = "text-[clamp(1.9rem,5vw,3.6rem)] font-semibold tracking-[-0.03em]";

interface Props {
  params: Promise<{ slug: string }>;
}

// every service page is prerendered; an unknown slug is a hard 404
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_LIST.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};

  const path = `/services/${s.slug}`;
  const title = `${s.title}: What You Get and Pricing`;
  const description = clip(`${s.short} ${priceSummary(s)} One fixed price before work starts.`);
  return {
    title,
    description,
    keywords: [s.title, ...s.tools, `${s.title} pricing`, "software agency"],
    alternates: { canonical: path },
    openGraph: { ...OG_BASE, url: path, title: `${title} | Kodastra`, description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const idx = SERVICE_LIST.indexOf(s);
  const next = SERVICE_LIST[(idx + 1) % SERVICE_LIST.length];
  // each related project carries the reason it backs this service
  const related = s.work.flatMap(({ slug: workSlug, why }) => {
    const p = getProject(workSlug);
    return p ? [{ p, why }] : [];
  });
  const starters = startersOf(s);
  const sprintFrom = starterFloor(s);
  const pay = paymentTerms(s);
  // the enquiry form opens with this service already chosen
  const startHref = `/start?service=${s.slug}`;

  return (
    <main className="mx-auto max-w-[1200px] px-[4vw] pt-24 pb-[10vh] sm:pt-32">
      <JsonLd data={graph(...servicePage(s))} />
      <PageTracker label={`service:${s.slug}`} />

      {/* header */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <Link
          href="/services"
          className="font-mono text-[0.72rem] tracking-[0.14em] text-kdim uppercase transition hover:text-kvolt"
        >
          ← Services
        </Link>
        <span className="font-mono text-[0.72rem] text-kvolt">
          {s.n} of {String(SERVICE_LIST.length).padStart(2, "0")}
        </span>
      </div>

      <h1 className="rise-row text-[clamp(2.3rem,6.6vw,5.4rem)] leading-[1] font-semibold tracking-[-0.04em]">
        <span>{s.title}</span>
      </h1>
      <p className="mt-5 max-w-xl text-xl font-light text-kvolt">{s.promise}</p>
      <p className="mt-6 max-w-3xl text-[1.15rem] leading-[1.85] font-light text-kink">
        {s.intro}
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href={startHref}
          data-track-cta={`Get a fixed price: ${s.title}`}
          className={BTN_PRIMARY}
        >
          Get a fixed price →
        </Link>
        <a href="#pricing" className={BTN_GHOST}>
          See pricing
        </a>
      </div>

      {/* at a glance */}
      <Reveal className="mt-12">
        <div className="grid grid-cols-2 gap-6 border-y border-kline py-8 sm:grid-cols-4">
          {(
            [
              [
                sprintFrom === null ? "Starts at" : "Full builds from",
                startsAt(s),
                sprintFrom === null
                  ? null
                  : `or start with a sprint from $${sprintFrom.toLocaleString("en-US")}`,
              ],
              ["Typical timeline", s.timeline, null],
              ["Payment", pay.short, null],
              ["Built with", s.tools.join(" · "), null],
            ] as const
          ).map(([k, v, sub]) => (
            <div key={k}>
              <div className="font-mono text-[0.62rem] tracking-[0.2em] text-kdim uppercase">
                {k}
              </div>
              <div className="mt-2 text-sm leading-relaxed font-medium">{v}</div>
              {sub && <div className="mt-1 text-[0.78rem] leading-relaxed text-kvolt">{sub}</div>}
            </div>
          ))}
        </div>
      </Reveal>

      {/* explanation + deliverables */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <h2 className={LABEL}>In plain terms</h2>
          {s.explain.map((para) => (
            <p key={para} className="mb-5 text-[1.02rem] leading-[1.85] font-light text-kink/90">
              {para}
            </p>
          ))}

          <h2 className={`${LABEL} mt-12`}>A good fit if</h2>
          <ul>
            {s.fit.map((f) => (
              <li
                key={f}
                className="flex gap-4 border-t border-kline py-4 text-[0.95rem] leading-relaxed text-kink last:border-b"
              >
                <span aria-hidden className="text-kvolt">
                  ◆
                </span>
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h2 className={LABEL}>What you get</h2>
          <ul>
            {s.deliverables.map((d, i) => (
              <li
                key={d}
                className="flex gap-4 border-t border-kline py-4 text-[0.92rem] leading-relaxed text-kdim last:border-b"
              >
                <span className="font-mono text-[0.68rem] text-kvolt">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {d}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* pricing */}
      <section id="pricing" className="mt-[12vh] scroll-mt-24">
        <Reveal>
          <div className="mb-[5vh] flex flex-wrap items-baseline justify-between gap-3">
            <h2 className={H2}>Pricing</h2>
            <span className="font-mono text-[0.72rem] text-kdim">
              ( TYPICAL RANGES IN USD. ONE FIXED PRICE BEFORE WE START. )
            </span>
          </div>
        </Reveal>

        {s.tiers.map((t, i) => (
          <Reveal key={t.name}>
            <div
              className={`grid grid-cols-1 items-baseline gap-x-[4vw] gap-y-3 border-t border-kline py-[4vh] transition-all duration-300 hover:pl-5 sm:grid-cols-[1fr_1.1fr_auto] ${
                i === s.tiers.length - 1 ? "border-b" : ""
              }`}
            >
              <div>
                <h3 className="text-[clamp(1.35rem,3vw,2.2rem)] font-semibold tracking-[-0.02em]">
                  {t.name}
                </h3>
                <div className="mt-2 font-mono text-[0.68rem] tracking-[0.18em] text-kvolt uppercase">
                  {t.timeline}
                </div>
              </div>
              <p className="max-w-[40ch] text-[0.9rem] leading-[1.7] text-kdim">{t.includes}</p>
              <div className="font-mono text-[1.25rem] font-medium whitespace-nowrap sm:text-right">
                {priceLabel(t)}
              </div>
            </div>
          </Reveal>
        ))}

        {/* the affordable way in: the same sprints, at the same prices, as /sprint */}
        {starters.length > 0 && (
          <Reveal className="mt-10">
            <div className="rounded-3xl border border-kvolt/30 bg-kpanel px-6 py-8 sm:px-10">
              <div className="text-[0.72rem] tracking-[0.3em] text-kvolt uppercase">
                Not ready for the full build?
              </div>
              <h3 className="mt-3 text-[clamp(1.4rem,3vw,2rem)] font-semibold tracking-[-0.02em]">
                Start with a sprint
              </h3>
              <div className="mt-6">
                {starters.map(({ pkg, text }) => (
                  <div
                    key={pkg.id}
                    className="grid grid-cols-1 items-baseline gap-x-[4vw] gap-y-2 border-t border-kline py-5 sm:grid-cols-[1fr_1.4fr_auto]"
                  >
                    <div>
                      <div className="text-[1.15rem] font-semibold tracking-[-0.01em]">
                        {pkg.name}
                      </div>
                      <div className="mt-1.5 font-mono text-[0.68rem] tracking-[0.18em] text-kvolt uppercase">
                        {pkg.turnaround}
                      </div>
                    </div>
                    <p className="max-w-[46ch] text-[0.9rem] leading-[1.7] text-kdim">{text}</p>
                    <div className="font-mono text-[1.1rem] font-medium whitespace-nowrap sm:text-right">
                      {pkg.price}
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/sprint"
                data-track-cta={`See the sprints: ${s.title}`}
                className="mt-6 inline-block font-mono text-[0.76rem] tracking-[0.08em] text-kvolt underline-offset-4 hover:underline"
              >
                See all sprints →
              </Link>
            </div>
          </Reveal>
        )}

        <Reveal>
          <p className="mt-8 max-w-3xl text-[0.86rem] leading-[1.7] text-kdim">
            These are typical ranges, not a quote. You get one fixed price before any work starts.{" "}
            {pay.staged
              ? `Full builds are paid in three stages: ${STAGES.join(", ")}, each tied to a build you can review. A sprint under ${stagedFrom} takes a ${SPRINT.deposit} down payment, with the balance on delivery.`
              : PAYMENT_RULE}{" "}
            Timelines count from the day we have your deposit, content and access. If your project
            sits outside these ranges, we&apos;ll say so up front.
          </p>
          <p className="mt-4 max-w-3xl text-[0.86rem] leading-[1.7] text-kdim">
            <b className="font-medium text-kink">Good to know.</b> {s.note}
          </p>
        </Reveal>
      </section>

      {/* process */}
      <section className="mt-[12vh]">
        <Reveal>
          <h2 className={`${H2} mb-[5vh]`}>How it works</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.title}>
              <div className="h-full border-t border-kline py-7">
                <div className="font-mono text-[0.72rem] text-kvolt">
                  /{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-[1.2rem] font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.7] text-kdim">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* after launch: the monthly care plan */}
      {hasCare(s) && (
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
        </section>
      )}

      {/* proof that is not a portfolio project, e.g. this site itself */}
      {s.proof && (
        <section className="mt-[12vh]">
          <Reveal>
            <div className="rounded-3xl border border-kline bg-kpanel px-[5vw] py-[6vh] sm:px-12">
              <div className="text-[0.72rem] tracking-[0.3em] text-kvolt uppercase">Proof</div>
              <h2 className="mt-4 text-[clamp(1.7rem,4.2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                {s.proof.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.8] text-kdim">
                {s.proof.intro}
              </p>
              {s.proof.audio && (
                <div className="mt-8">
                  <AudioSample {...s.proof.audio} />
                </div>
              )}
              <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {s.proof.points.map(({ label, href }) => (
                  <li
                    key={label}
                    className="flex gap-4 border-t border-kline py-4 text-[0.92rem] leading-relaxed text-kink"
                  >
                    <span aria-hidden className="text-kvolt">
                      ◆
                    </span>
                    <span>
                      {label}
                      {href && (
                        <>
                          {" "}
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[0.8rem] whitespace-nowrap text-kvolt underline-offset-4 hover:underline"
                          >
                            {href} ↗
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      )}

      {/* related work */}
      {related.length > 0 && (
        <section className="mt-[12vh]">
          <Reveal>
            <div className="mb-[5vh] flex flex-wrap items-baseline justify-between gap-3">
              <h2 className={H2}>Related work</h2>
              <Link
                href="/work"
                scroll={false}
                className="font-mono text-[0.72rem] text-kdim transition hover:text-kvolt"
              >
                ( SEE ALL WORK → )
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(({ p, why }) => (
              <Reveal key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-kline bg-kpanel transition-colors hover:border-kvolt/60"
                >
                  <div className="relative h-44 overflow-hidden" style={{ background: p.art }}>
                    <ProjectShot p={p} sizes="(max-width: 640px) 92vw, 380px" />
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-xs text-white backdrop-blur-sm transition-transform group-hover:rotate-45">
                      ↗
                    </span>
                  </div>
                  <div className="border-t border-kline px-4 py-4">
                    <div className="flex items-center gap-2 text-[0.95rem] font-semibold">
                      {p.name}
                      {p.links && (
                        <span className="flex items-center gap-1.5 rounded-full border border-kvolt/40 px-2.5 py-0.5 font-mono text-[0.55rem] tracking-[0.08em] text-kvolt uppercase">
                          <span className="h-1 w-1 rounded-full bg-kvolt" />
                          Live
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-[0.84rem] leading-relaxed text-kdim">{why}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* questions, mirrored as FAQPage JSON-LD */}
      <section aria-labelledby="service-faq" className="mt-[12vh]">
        <Reveal>
          <h2 id="service-faq" className={`${H2} mb-[5vh]`}>
            Questions
          </h2>
        </Reveal>
        {s.faq.map(({ q, a }, i) => (
          <Reveal key={q}>
            <details
              className={`group border-t border-kline ${i === s.faq.length - 1 ? "border-b" : ""}`}
            >
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-[4vw] py-[3.4vh] transition-all duration-300 hover:pl-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[clamp(1.1rem,2.2vw,1.6rem)] font-semibold tracking-[-0.02em]">
                  {q}
                </h3>
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-kline text-lg transition-all duration-300 group-open:rotate-45 group-open:border-kvolt group-open:bg-kvolt group-open:text-kbg"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[68ch] pb-[3.4vh] text-[0.95rem] leading-[1.8] text-kdim">{a}</p>
            </details>
          </Reveal>
        ))}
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
            href={startHref}
            data-track-cta={`Start a project: ${s.title}`}
            className={`${BTN_PRIMARY} mt-8 inline-block`}
          >
            Start a project →
          </Link>
        </div>
      </Reveal>

      {/* next service */}
      <Reveal className="mt-[10vh]">
        <Link href={`/services/${next.slug}`} className="group block border-t border-kline pt-10">
          <div className="font-mono text-[0.66rem] tracking-[0.24em] text-kdim uppercase">
            Next service
          </div>
          <div className="mt-3 flex items-center justify-between gap-6">
            <span className="text-[clamp(1.7rem,5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em] transition-colors group-hover:text-kvolt">
              {next.title}
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-kline transition-all duration-300 group-hover:rotate-45 group-hover:border-kvolt group-hover:bg-kvolt group-hover:text-kbg">
              ↗
            </span>
          </div>
        </Link>
      </Reveal>
    </main>
  );
}
