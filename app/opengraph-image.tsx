import { ImageResponse } from "next/og";
import { C, Mono, OG_SIZE, Wordmark, ogFonts } from "@/lib/og";

export const alt =
  "Kodastra — We build digital things: AI platforms, SaaS, 3D websites and JavaScript games";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          backgroundColor: C.bg,
          backgroundImage:
            "radial-gradient(circle at 84% 42%, rgba(212,255,63,0.17), transparent 40%)",
          color: C.ink,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Wordmark />
          <Mono>SOFTWARE AGENCY — SELECTED WORK</Mono>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: -5,
          }}
        >
          <span>WE BUILD</span>
          <span style={{ color: C.volt }}>DIGITAL</span>
          <span>THINGS.</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Mono>AI · SAAS · 3D WEB · JAVASCRIPT GAMES</Mono>
          <Mono color={C.ink}>kodastra.com</Mono>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
