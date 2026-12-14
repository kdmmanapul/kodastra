"use server";

import { notify } from "@/lib/notify";
import { PROJECT_BUDGETS, PROJECT_TIMELINES } from "@/lib/project";
import { getService } from "@/lib/services";

export interface ProjectState {
  ok: boolean;
  message: string;
}

const MAX_DETAILS = 3_000;

function field(data: FormData, name: string, max: number): string {
  const v = data.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitProject(_prev: ProjectState, data: FormData): Promise<ProjectState> {
  // Honeypot: a real person never fills a hidden field. Answer as if it worked.
  if (field(data, "company", 100)) return { ok: true, message: "Got it. We'll reply shortly." };

  const details = field(data, "details", MAX_DETAILS);
  const contact = field(data, "contact", 200);
  const timeline = field(data, "timeline", 40);
  const budget = field(data, "budget", 40);
  // an unknown slug is treated as "not sure yet", never trusted as text
  const service = getService(field(data, "service", 60));

  if (details.length < 10) {
    return { ok: false, message: "Tell us a bit more about what you want to build." };
  }
  if (!contact) {
    return { ok: false, message: "Add a Telegram, Messenger or email so we can reply." };
  }
  if (timeline && !PROJECT_TIMELINES.includes(timeline as (typeof PROJECT_TIMELINES)[number])) {
    return { ok: false, message: "Pick one of the listed timelines." };
  }
  if (budget && !PROJECT_BUDGETS.includes(budget as (typeof PROJECT_BUDGETS)[number])) {
    return { ok: false, message: "Pick one of the listed budget ranges." };
  }

  const ref = field(data, "ref", 60) || "direct";
  const serviceName = service?.title ?? "Not sure yet";

  await notify(
    "lead",
    [
      `🚀 New project enquiry: \`${ref}\``,
      `**Service:** ${serviceName}`,
      `**Needs:** ${details}`,
      `**When:** ${timeline || "unspecified"}  ·  **Budget:** ${budget || "unspecified"}`,
      `**Contact:** ${contact}`,
    ].join("\n"),
    {
      ref,
      vid: field(data, "vid", 16),
      visit: Number(field(data, "visit", 6)) || 1,
      // the Leads sheet has one "scope" column, so the service rides in front
      scope: `[${serviceName}] ${details}`,
      service: service?.slug ?? "",
      timeline,
      budget,
      contact,
      source: "project",
      at: new Date().toISOString(),
    },
  );

  return {
    ok: true,
    message: "Got it. We'll come back with a scope, a fixed price and a start date.",
  };
}
