/**
 * Shared pieces for the generated Open Graph images (app/**\/opengraph-image.tsx).
 * ImageResponse renders with Satori: flexbox only, and every element with
 * more than one child needs display:flex. Fonts are the brand's own static
 * TTFs in assets/fonts (OFL), read at build time.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export const C = {
  bg: "#0b0b0d",
  panel: "#111114",
  ink: "#f0f0f2",
  dim: "#818189",
  volt: "#d4ff3f",
  line: "rgba(240,240,242,0.14)",
};

export async function ogFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [bold, medium, mono] = await Promise.all([
    readFile(join(dir, "SpaceGrotesk-700.ttf")),
    readFile(join(dir, "SpaceGrotesk-500.ttf")),
    readFile(join(dir, "JetBrainsMono-500.ttf")),
  ]);
  return [
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/**
 * Satori fades `transparent` through transparent *black*, which leaves grey
 * halos on light art. Browsers don't, so the site's art strings are fine -
 * for OG only, fade each stop to its own colour at zero alpha instead.
 */
export function ogArt(art: string): string {
  return art
    .replace(/rgba\((\d+),(\d+),(\d+),[\d.]+\),transparent/g, (m, r, g, b) =>
      m.replace(/transparent$/, `rgba(${r},${g},${b},0)`),
    )
    .replace(/(#[0-9a-f]{6}),transparent/gi, (_, hex) => `${hex},${hex}00`);
}

/** KODASTRA. - the nav wordmark. */
export function Wordmark({ size = 26 }: { size?: number }) {
  return (
    <div
      style={{
        display: "flex",
        fontFamily: "Space Grotesk",
        fontWeight: 700,
        fontSize: size,
        letterSpacing: size * 0.24,
        color: C.ink,
      }}
    >
      KODASTRA<span style={{ color: C.volt }}>.</span>
    </div>
  );
}

/** Compact mono caps label. */
export function Mono({ children, color = C.dim }: { children: string; color?: string }) {
  return (
    <span
      style={{ fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 3, color }}
    >
      {children}
    </span>
  );
}
