"use client";

import { useEffect, useRef } from "react";

/** Upward-drifting particle field (the Vite hub's hero ambience, ported). */
export default function ParticleField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let W = 0;
    let H = 0;
    let dots: { x: number; y: number; v: number; s: number }[] = [];

    function size() {
      if (!c) return;
      W = c.width = c.offsetWidth * dpr;
      H = c.height = c.offsetHeight * dpr;
      dots = Array.from({ length: Math.floor(W / 28) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        v: (Math.random() * 0.4 + 0.15) * dpr,
        s: Math.random() < 0.12 ? 2.4 : 1.2,
      }));
    }
    size();
    window.addEventListener("resize", size);

    let raf = 0;
    function frame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.y -= d.v;
        if (d.y < 0) d.y = H;
        ctx.fillStyle = d.s > 2 ? "rgba(212,255,63,.9)" : "rgba(240,240,242,.35)";
        ctx.fillRect(d.x, d.y, d.s * dpr, d.s * dpr);
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
