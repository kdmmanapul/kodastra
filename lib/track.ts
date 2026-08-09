"use client";

/**
 * First-party outreach analytics for /sprint.
 *
 * Each DM carries its own ?ref= tag, so a page open can be traced back to the
 * person it was sent to. Identity is a random id in localStorage — no cookies,
 * no third party, nothing personal until someone submits the brief form.
 */

const ENDPOINT = "/api/track";
const VID_KEY = "k_vid";
const REF_KEY = "k_ref";
const VISITS_KEY = "k_visits";

function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // private mode / storage disabled — degrade to anonymous
  }
}

function writeStore(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

export function visitorId(): string {
  const existing = readStore(VID_KEY);
  if (existing) return existing;
  const id = crypto.randomUUID().slice(0, 8);
  writeStore(VID_KEY, id);
  return id;
}

/**
 * The ref from the URL wins; otherwise fall back to the one we saw first, so a
 * return visit with a bare /sprint URL still lands on the right lead.
 */
export function currentRef(): string {
  const fromUrl = new URLSearchParams(window.location.search).get("ref");
  if (fromUrl) {
    const clean = fromUrl.slice(0, 60);
    writeStore(REF_KEY, clean);
    return clean;
  }
  return readStore(REF_KEY) ?? "direct";
}

/** Visit count for this browser — bumped once per page load by SprintTracker. */
export function bumpVisits(): number {
  const next = Number(readStore(VISITS_KEY) ?? "0") + 1;
  writeStore(VISITS_KEY, String(next));
  return next;
}

export function visits(): number {
  return Number(readStore(VISITS_KEY) ?? "1");
}

export function track(event: string, data: Record<string, unknown> = {}) {
  const body = JSON.stringify({
    event,
    ref: currentRef(),
    vid: visitorId(),
    visit: visits(),
    path: window.location.pathname,
    ...data,
  });

  // sendBeacon survives the CTA click that navigates away; fetch is the fallback.
  if (navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "application/json" }))) return;
  void fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}
