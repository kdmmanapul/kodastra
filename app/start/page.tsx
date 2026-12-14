import type { Metadata } from "next";
import Link from "next/link";
import PageTracker from "@/components/PageTracker";
import ProjectForm from "@/components/ProjectForm";
import Reveal from "@/components/Reveal";
import { PAYMENT_RULE, SERVICE_LIST } from "@/lib/services";
import { OG_BASE } from "@/lib/site";

const description =
  "Tell Kodastra what you want to build. You get a scope, one fixed price and a start date, with no discovery call required.";

export const metadata: Metadata = {
  title: "Start a Project",
  description,
  alternates: { canonical: "/start" },
  openGraph: { ...OG_BASE, url: "/start", title: "Start a Project | Kodastra", description },
};

const POINTS: [string, string][] = [
  ["One fixed price", "You see the scope and the price before any work starts."],
  ["Clear payment terms", PAYMENT_RULE],
  ["Looked after", "A monthly care plan covers monitoring, updates and fixes after launch."],
];

export default function Start() {
  const services = SERVICE_LIST.map(({ slug, title }) => ({ slug, title }));

  return (
    <main className="mx-auto max-w-[1200px] px-[4vw] pt-24 pb-[12vh] sm:pt-32">
      <PageTracker label="start" />

      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <Link
          href="/services"
          className="font-mono text-[0.72rem] tracking-[0.14em] text-kdim uppercase transition hover:text-kvolt"
        >
          ← Services and pricing
        </Link>
      </div>

      <h1 className="rise-row text-[clamp(2.6rem,8vw,6.4rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
        <span>
          Start a <span className="text-kvolt">project.</span>
        </span>
      </h1>
      <p className="mt-6 max-w-2xl text-[1.15rem] leading-[1.85] font-light text-kink">
        Tell us what you want to build. We reply with a scope, one fixed price and a start date.
      </p>

      <div className="mt-[8vh] grid grid-cols-1 gap-14 lg:grid-cols-[1.35fr_1fr]">
        <Reveal>
          <ProjectForm services={services} />
        </Reveal>

        <Reveal>
          <aside>
            <h2 className="mb-5 text-[0.72rem] tracking-[0.3em] text-kvolt uppercase">
              How it works
            </h2>
            <ul>
              {POINTS.map(([title, text]) => (
                <li key={title} className="border-t border-kline py-5 last:border-b">
                  <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">{title}</div>
                  <p className="mt-2 text-[0.9rem] leading-[1.7] text-kdim">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.86rem] leading-[1.7] text-kdim">
              Only need one feature or a fix?{" "}
              <Link
                href="/sprint"
                data-track-cta="See the sprints (from project form)"
                className="text-kvolt underline-offset-4 hover:underline"
              >
                A sprint
              </Link>{" "}
              is faster and costs less.
            </p>
          </aside>
        </Reveal>
      </div>
    </main>
  );
}
