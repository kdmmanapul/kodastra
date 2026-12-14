/**
 * Server-only - imported from route handlers and Server Actions, never a
 * Client Component: these URLs must not reach the browser bundle.
 *
 * Every signal from the site (sprint and project enquiries, page events) fans
 * out to two kinds of destination, in parallel, and neither can break the page
 * or block the other:
 *
 *   Chat   - the ping you act on.   Discord/Slack incoming webhook, { content }.
 *   Sheet  - the record you keep.   Google Apps Script endpoint, raw JSON.
 *
 *   KODASTRA_WEBHOOK_URL        chat: page events (views, reads, CTA clicks)
 *   KODASTRA_LEAD_WEBHOOK_URL   chat: form submissions; falls back to the above
 *   KODASTRA_SHEET_WEBHOOK_URL  sheet: everything, appended as rows
 *
 * Each variable is independently on/off: fill it in and that destination is
 * used, blank it out and it isn't. Any combination is valid, including none -
 * signals always land in the server log first, as one JSON line each.
 */
export async function notify(
  channel: "event" | "lead",
  summary: string,
  payload: Record<string, unknown>,
  // chat: false keeps a signal out of the chat channel: it is still logged and
  // still written to the sheet. Used for routine page views on public pages.
  options: { chat?: boolean } = {},
) {
  console.log(JSON.stringify({ kind: `sprint.${channel}`, ...payload }));

  const chat =
    channel === "lead"
      ? (endpoint("KODASTRA_LEAD_WEBHOOK_URL") ?? endpoint("KODASTRA_WEBHOOK_URL"))
      : endpoint("KODASTRA_WEBHOOK_URL");
  const sheet = endpoint("KODASTRA_SHEET_WEBHOOK_URL");

  announceOnce(chat, sheet);

  const sends: Promise<void>[] = [];
  // `content` is Discord's field, `text` is Slack's - sending both means one
  // URL swap moves you between them with no code change.
  if (chat && options.chat !== false) {
    sends.push(post("chat", chat, { content: summary, text: summary }));
  }
  if (sheet) sends.push(post("sheet", sheet, { kind: channel, summary, ...payload }));

  await Promise.allSettled(sends);
}

/**
 * A destination is on only if its variable holds a real URL. Absent, blank and
 * whitespace all mean off - so a key left empty in .env.local behaves exactly
 * like a key that isn't there, and `??` above still reaches the fallback.
 */
function endpoint(name: string): string | undefined {
  const url = process.env[name]?.trim();
  if (!url) return undefined;
  if (!/^https?:\/\//i.test(url)) {
    console.error(`sprint notify: ${name} is set but is not an http(s) URL, ignoring it`);
    return undefined;
  }
  return url;
}

let announced = false;

/** One line per server start, so you can see whether a var actually took. */
function announceOnce(chat: string | undefined, sheet: string | undefined) {
  if (announced || process.env.NODE_ENV === "production") return;
  announced = true;
  console.log(`sprint notify → chat: ${chat ? "on" : "off"}, sheet: ${sheet ? "on" : "off"}`);
}

async function post(name: string, url: string, body: unknown) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
    // Apps Script answers a POST with a 302 to its own domain; fetch follows it.
    if (!res.ok) console.error(`sprint notify: ${name} responded ${res.status}`);
  } catch (err) {
    console.error(`sprint notify: ${name} failed`, err);
  }
}
