import { ImageResponse } from "next/og";
import { C, Mono, OG_SIZE, Wordmark, ogFonts } from "@/lib/og";

// What a /sprint link looks like when it's pasted into a DM.
export const alt = "Kodastra rapid build sprints — ship the feature you've been putting off";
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
            "radial-gradient(circle at 84% 42%, rgba(212,255,63,0.14), transparent 40%)",
          color: C.ink,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Wordmark />
          <Mono color={C.volt}>RAPID BUILD SPRINTS</Mono>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: -4,
          }}
        >
          <span>SHIP THE FEATURE</span>
          <span>YOU&apos;VE BEEN</span>
          <span style={{ color: C.volt }}>PUTTING OFF.</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Mono>48 HOURS – 14 DAYS · FIXED PRICE</Mono>
          <Mono color={C.ink}>kodastra.com/sprint</Mono>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
