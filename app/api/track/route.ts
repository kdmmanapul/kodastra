import type { NextRequest } from "next/server";
import { notify } from "@/lib/notify";

/** Events the page is allowed to report — anything else is dropped. */
const EVENTS = new Set(["view", "section", "cta", "lead_start"]);

const MAX_BODY = 2_000;

function str(v: unknown, max = 80): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return new Response(null, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return new Response(null, { status: 400 });
  }

  const event = str(body.event, 24);
  if (!EVENTS.has(event)) return new Response(null, { status: 400 });

  const ref = str(body.ref, 60) || "direct";
  const visit = Number(body.visit) || 1;
  const detail = str(body.detail, 60);

  await notify("event", eventLine(event, ref, visit, detail), {
    event,
    ref,
    vid: str(body.vid, 16),
    visit,
    detail,
    path: str(body.path, 120),
    referrer: str(body.referrer, 160),
    ua: request.headers.get("user-agent")?.slice(0, 200) ?? "",
    at: new Date().toISOString(),
  });

  return new Response(null, { status: 204 });
}

function eventLine(event: string, ref: string, visit: number, detail: string): string {
  const who = `\`${ref}\``;
  const nth = visit > 1 ? ` (visit #${visit})` : "";
  switch (event) {
    case "view":
      return `👀 ${who} opened /sprint${nth}`;
    case "section":
      return `📖 ${who} read the ${detail} section`;
    case "cta":
      return `🔥 ${who} clicked "${detail}"`;
    case "lead_start":
      return `✍️ ${who} started filling the brief`;
    default:
      return `${who} — ${event}`;
  }
}
