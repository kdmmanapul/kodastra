import { ImageResponse } from "next/og";
import { C, Mono, OG_SIZE, Wordmark, ogFonts } from "@/lib/og";
import { SERVICE_LIST, getService } from "@/lib/services";

export const alt = "Kodastra service: what you get and pricing";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SERVICE_LIST.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug) ?? SERVICE_LIST[0];
  const total = String(SERVICE_LIST.length).padStart(2, "0");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: C.bg,
          backgroundImage:
            "radial-gradient(circle at 88% 14%, rgba(212,255,63,0.16), transparent 42%)",
          color: C.ink,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Wordmark />
          <Mono color={C.volt}>{`SERVICE ${s.n} OF ${total}`}</Mono>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: s.title.length > 24 ? 68 : 88,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            {s.title}
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 940,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.3,
              color: C.dim,
            }}
          >
            {s.short}
          </div>
        </div>

        {/* the three project sizes and how long each takes. Prices stay on the
            page, where they sit next to the "typical range, not a quote" note. */}
        <div style={{ display: "flex", gap: 16 }}>
          {s.tiers.map((t) => (
            <div
              key={t.name}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                gap: 8,
                padding: "18px 22px",
                border: `1.5px solid ${C.line}`,
                borderRadius: 20,
                backgroundColor: C.panel,
              }}
            >
              <span
                style={{
                  fontFamily: "JetBrains Mono",
                  fontSize: 15,
                  letterSpacing: 2,
                  color: C.dim,
                }}
              >
                {t.name.toUpperCase()}
              </span>
              <span style={{ fontSize: 30, fontWeight: 700 }}>{t.timeline}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
