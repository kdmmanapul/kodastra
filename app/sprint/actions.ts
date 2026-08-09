"use server";

import { notify } from "@/lib/notify";
import { BUDGETS, TIMELINES } from "@/lib/sprint";

export interface BriefState {
  ok: boolean;
  message: string;
}

const MAX_SCOPE = 2_000;

function field(data: FormData, name: string, max: number): string {
  const v = data.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitBrief(_prev: BriefState, data: FormData): Promise<BriefState> {
  // Honeypot: a real person never fills a hidden field. Answer as if it worked.
  if (field(data, "company", 100)) return { ok: true, message: "Got it — we'll reply shortly." };

  const scope = field(data, "scope", MAX_SCOPE);
  const contact = field(data, "contact", 200);
  const timeline = field(data, "timeline", 40);
  const budget = field(data, "budget", 40);

  if (scope.length < 10) {
    return { ok: false, message: "Tell us a bit more about what you need built." };
  }
  if (!contact) {
    return { ok: false, message: "Add a Telegram, Messenger or email so we can reply." };
  }
  if (timeline && !TIMELINES.includes(timeline as (typeof TIMELINES)[number])) {
    return { ok: false, message: "Pick one of the listed timelines." };
  }
  if (budget && !BUDGETS.includes(budget as (typeof BUDGETS)[number])) {
    return { ok: false, message: "Pick one of the listed budget ranges." };
  }

  const ref = field(data, "ref", 60) || "direct";

  await notify(
    "lead",
    [
      `🔥🔥🔥 New sprint brief — \`${ref}\``,
      `**Needs:** ${scope}`,
      `**When:** ${timeline || "unspecified"}  ·  **Budget:** ${budget || "unspecified"}`,
      `**Contact:** ${contact}`,
    ].join("\n"),
    {
      ref,
      vid: field(data, "vid", 16),
      visit: Number(field(data, "visit", 6)) || 1,
      scope,
      timeline,
      budget,
      contact,
      at: new Date().toISOString(),
    },
  );

  return { ok: true, message: "Got it. We'll come back with a yes/no and a quote today." };
}
