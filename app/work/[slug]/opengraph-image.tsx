import { ImageResponse } from "next/og";
import { C, Mono, OG_SIZE, Wordmark, ogArt, ogFonts } from "@/lib/og";
import { PROJECTS, getProject, isLive } from "@/lib/projects";

export const alt = "Kodastra case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug) ?? PROJECTS[0];
  const n = String(PROJECTS.indexOf(p) + 1).padStart(2, "0");
  const live = isLive(p);
  const where = p.links?.[0]?.label ?? `kodastra.com/work/${p.slug}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 48,
          gap: 48,
          backgroundColor: C.bg,
          color: C.ink,
          fontFamily: "Space Grotesk",
        }}
      >
        {/* left: the case-study card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 520,
            padding: "12px 0 12px 24px",
          }}
        >
          <Wordmark size={24} />
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Mono color={C.volt}>{`CASE STUDY /${n} · ${live ? "LIVE PRODUCT" : "CONCEPT BUILD"}`}</Mono>
            <div
              style={{
                display: "flex",
                fontSize: p.name.length > 11 ? 68 : 84,
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: -2.5,
              }}
            >
              {p.name}
            </div>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: C.dim, lineHeight: 1.3 }}>
              {p.tagline}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", gap: 10 }}>
              {p.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    display: "flex",
                    border: `1.5px solid ${C.line}`,
                    borderRadius: 999,
                    padding: "6px 16px",
                    fontFamily: "JetBrains Mono",
                    fontSize: 17,
                    letterSpacing: 1.5,
                    color: C.dim,
                  }}
                >
                  {t.toUpperCase()}
                </span>
              ))}
            </div>
            <Mono color={C.ink}>{where}</Mono>
          </div>
        </div>

        {/* right: the project's art band, exactly as on the site */}
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 32,
            border: `1.5px solid ${C.line}`,
            background: ogArt(p.art),
            overflow: "hidden",
          }}
        >
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: 1,
              color: p.fg,
              textShadow: "0 4px 30px rgba(0,0,0,.45)",
              textAlign: "center",
              padding: "0 32px",
            }}
          >
            {p.name}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
