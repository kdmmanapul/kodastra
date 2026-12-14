import type { NextRequest } from "next/server";
import { notify } from "@/lib/notify";

/** Events the page is allowed to report - anything else is dropped. */
const EVENTS = new Set(["view", "section", "cta", "lead_start", "page"]);

/**
 * Routine views of public pages (service pages, /start). They are a record to
 * keep in the sheet, not a ping to act on, so they never reach the chat.
 */
const QUIET = new Set(["page"]);

/** Crawlers and monitors run scripts too; their page views are not visitors. */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|pingdom|gtmetrix/i;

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

  const ua = request.headers.get("user-agent")?.slice(0, 200) ?? "";
  const quiet = QUIET.has(event);
  if (quiet && BOT.test(ua)) return new Response(null, { status: 204 });

  const ref = str(body.ref, 60) || "direct";
  const visit = Number(body.visit) || 1;
  const detail = str(body.detail, 80);
  const path = str(body.path, 120);

  await notify(
    "event",
    eventLine(event, ref, visit, detail, path),
    {
      event,
      ref,
      vid: str(body.vid, 16),
      visit,
      detail,
      path,
      referrer: str(body.referrer, 160),
      ua,
      at: new Date().toISOString(),
    },
    { chat: !quiet },
  );

  return new Response(null, { status: 204 });
}

function eventLine(
  event: string,
  ref: string,
  visit: number,
  detail: string,
  path: string,
): string {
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
      return `✍️ ${who} started filling the ${path === "/start" ? "project form" : "brief"}`;
    case "page":
      return `📄 ${who} viewed ${path}`;
    default:
      return `${who}: ${event}`;
  }
}
