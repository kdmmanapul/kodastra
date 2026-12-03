"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

/**
 * Selected work — two layouts:
 * - mobile (< md): art-banner cards, tap targets the full card
 * - desktop (md+): the editorial index — full-width list rows; hovering a
 *   row floats a preview card that trails the cursor
 */
export default function WorkIndex({ projects }: { projects: Project[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState<Project | null>(null);

  function animate() {
    pos.current.x += (target.current.x - pos.current.x) * 0.16;
    pos.current.y += (target.current.y - pos.current.y) * 0.16;
    const card = cardRef.current;
    if (card) {
      card.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
    }
    raf.current = requestAnimationFrame(animate);
  }

  function onMove(e: React.MouseEvent) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function onEnter(p: Project) {
    setActive(p);
    cancelAnimationFrame(raf.current);
    // snap to the cursor on first hover so the card doesn't fly across the list
    pos.current = { ...target.current };
    raf.current = requestAnimationFrame(animate);
  }

  function onLeave() {
    setActive(null);
    cancelAnimationFrame(raf.current);
  }

  return (
    <>
      {/* ---- mobile: art-banner cards ---- */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="overflow-hidden rounded-2xl border border-kline bg-kpanel active:scale-[0.985] transition-transform"
          >
            <div
              className="relative flex h-44 items-center justify-center"
              style={{ background: p.art }}
            >
              <span
                className="px-4 text-center text-2xl font-bold tracking-wide"
                style={{ color: p.fg, textShadow: "0 4px 30px rgba(0,0,0,.45)" }}
              >
                {p.name}
              </span>
              <span className="absolute top-3 left-3 rounded-full bg-black/35 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.12em] text-white/80 backdrop-blur-sm">
                /{String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-xs text-white backdrop-blur-sm">
                ↗
              </span>
            </div>
            <div className="border-t border-kline px-4 py-3.5">
              <div className="text-[0.88rem] font-semibold">{p.full}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.links && (
                  <span className="flex items-center gap-1.5 rounded-full border border-kvolt/40 px-2.5 py-0.5 font-mono text-[0.55rem] tracking-[0.08em] text-kvolt uppercase">
                    <span className="h-1 w-1 rounded-full bg-kvolt" />
                    Live
                  </span>
                )}
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-kline px-2.5 py-0.5 font-mono text-[0.55rem] tracking-[0.08em] text-kdim uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* ---- desktop: hover-preview index rows ---- */}
      <div
        ref={wrapRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative hidden md:block"
      >
        {/* floating preview card (desktop hover only) */}
        <div
          ref={cardRef}
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-[240px] w-[340px] overflow-hidden rounded-2xl border border-kline shadow-2xl transition-opacity duration-300 lg:block ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          {active && (
            <div className="relative h-full w-full" style={{ background: active.art }}>
              <span
                className="absolute inset-0 flex items-center justify-center text-3xl font-bold tracking-wide"
                style={{ color: active.fg, textShadow: "0 4px 30px rgba(0,0,0,.45)" }}
              >
                {active.name}
              </span>
              <span className="absolute bottom-3 left-4 font-mono text-[0.6rem] tracking-[0.14em] text-white/80 uppercase">
                {active.tagline}
              </span>
            </div>
          )}
        </div>

        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            onMouseEnter={() => onEnter(p)}
            className={`group grid grid-cols-[auto_1fr_auto] items-center gap-x-8 border-t border-kline py-7 transition-all duration-300 ${
              active && active.slug !== p.slug ? "opacity-30" : ""
            } hover:pl-4 ${i === projects.length - 1 ? "border-b" : ""}`}
          >
            <span className="font-mono text-[0.72rem] text-kvolt">
              /{String(i + 1).padStart(2, "0")}
            </span>

            <span className="min-w-0">
              <span className="block text-[clamp(1.5rem,4.2vw,3.2rem)] leading-none font-semibold tracking-[-0.02em] transition-colors group-hover:text-kvolt">
                {p.name}
              </span>
              <span className="mt-2 flex flex-wrap items-center gap-2">
                {/* inline art chip for tablets, where the hover card never shows */}
                <span
                  className="inline-block h-4 w-7 rounded-sm border border-kline lg:hidden"
                  style={{ background: p.art }}
                />
                {p.links && (
                  <span className="flex items-center gap-1.5 rounded-full border border-kvolt/40 px-3 py-1 font-mono text-[0.58rem] tracking-[0.08em] text-kvolt uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-kvolt" />
                    Live
                  </span>
                )}
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-kline px-3 py-1 font-mono text-[0.58rem] tracking-[0.08em] text-kdim uppercase"
                  >
                    {t}
                  </span>
                ))}
              </span>
            </span>

            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-kline text-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-kvolt group-hover:bg-kvolt group-hover:text-kbg">
              ↗
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
