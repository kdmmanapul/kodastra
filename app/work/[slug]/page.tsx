import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { PROJECTS, appUrl, conceptUrl, getProject, isLive } from "@/lib/projects";
import { caseStudy, graph } from "@/lib/schema";
import { OG_BASE, clip } from "@/lib/site";

const BTN_PRIMARY =
  "rounded-full bg-kvolt px-6 py-3 text-[0.78rem] font-bold tracking-[0.1em] text-kbg uppercase transition hover:-translate-y-0.5";
const BTN_GHOST =
  "rounded-full border border-kline px-6 py-3 text-[0.78rem] font-bold tracking-[0.1em] uppercase transition hover:border-kvolt hover:text-kvolt";

interface Props {
  params: Promise<{ slug: string }>;
}

// every case study is prerendered; an unknown slug is a hard 404
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};

  const path = `/work/${p.slug}`;
  const kind = isLive(p) ? "Live product" : "Concept build";
  const description = clip(p.summary);
  return {
    title: p.full,
    description,
    keywords: [p.name, ...p.tags, ...p.stack, kind],
    alternates: { canonical: path },
    openGraph: {
      ...OG_BASE,
      type: "article",
      url: path,
      title: `${p.full} — Kodastra`,
      description,
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const app = appUrl(p);

  return (
    <main className="mx-auto max-w-[1200px] px-[4vw] pt-24 pb-[10vh] sm:pt-32">
      <JsonLd data={graph(...caseStudy(p))} />
      {/* header */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <Link
          href="/#work"
          className="font-mono text-[0.72rem] tracking-[0.14em] text-kdim uppercase transition hover:text-kvolt"
        >
          ← Index
        </Link>
        <span className="font-mono text-[0.72rem] text-kvolt">
          /{String(idx + 1).padStart(2, "0")} — {String(PROJECTS.length).padStart(2, "0")}
        </span>
      </div>

      <h1 className="rise-row text-[clamp(2.6rem,8vw,7rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
        <span>{p.name}</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg font-light text-kdim">{p.tagline}</p>

      {/* art band */}
      <Reveal className="mt-10">
        <div
          className="relative flex h-[clamp(220px,42vw,460px)] items-center justify-center overflow-hidden rounded-3xl border border-kline"
          style={{ background: p.art }}
        >
          <span
            className="text-[clamp(2rem,6vw,4.5rem)] font-bold tracking-wide"
            style={{ color: p.fg, textShadow: "0 4px 40px rgba(0,0,0,.45)" }}
          >
            {p.name}
          </span>
        </div>
      </Reveal>

      {/* meta grid */}
      <Reveal className="mt-10">
        <div className="grid grid-cols-2 gap-6 border-y border-kline py-8 sm:grid-cols-4">
          {(
            [
              p.links
                ? ["Live at", p.links.map((l) => l.label).join(" · ")]
                : ["Year", p.year ?? "—"],
              ["Role", p.role],
              ["Stack", p.stack.join(" · ")],
              ["Type", p.tags.join(" · ")],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <div className="font-mono text-[0.62rem] tracking-[0.2em] text-kdim uppercase">
                {k}
              </div>
              <div className="mt-2 text-sm leading-relaxed font-medium">{v}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* body */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <h2 className="mb-5 text-[0.72rem] tracking-[0.3em] text-kvolt uppercase">
            The project
          </h2>
          <p className="text-[1.15rem] leading-[1.85] font-light text-kink">{p.summary}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            {p.links ? (
              // live work: one button per public domain
              p.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={i === 0 ? BTN_PRIMARY : BTN_GHOST}
                >
                  Visit {l.label} ↗
                </a>
              ))
            ) : (
              <>
                <a href={conceptUrl(p)} target="_blank" rel="noreferrer" className={BTN_PRIMARY}>
                  View concept site ↗
                </a>
                {app && (
                  <a href={app} target="_blank" rel="noreferrer" className={BTN_GHOST}>
                    Launch working app ↗
                  </a>
                )}
              </>
            )}
          </div>
        </Reveal>

        <Reveal>
          <h2 className="mb-5 text-[0.72rem] tracking-[0.3em] text-kvolt uppercase">
            What we built
          </h2>
          <ul>
            {p.built.map((b, i) => (
              <li
                key={b}
                className="flex gap-4 border-t border-kline py-4 text-[0.92rem] leading-relaxed text-kdim last:border-b"
              >
                <span className="font-mono text-[0.68rem] text-kvolt">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* next project */}
      <Reveal className="mt-[12vh]">
        <Link href={`/work/${next.slug}`} className="group block border-t border-kline pt-10">
          <div className="font-mono text-[0.66rem] tracking-[0.24em] text-kdim uppercase">
            Next project
          </div>
          <div className="mt-3 flex items-center justify-between gap-6">
            <span className="text-[clamp(2rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.03em] transition-colors group-hover:text-kvolt">
              {next.name}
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
