"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitBrief, type BriefState } from "@/app/sprint/actions";
import { BUDGETS, TIMELINES } from "@/lib/sprint";
import { currentRef, track, visitorId, visits } from "@/lib/track";

const initialState: BriefState = { ok: false, message: "" };

const labelCls = "font-mono text-[0.66rem] tracking-[0.22em] text-kdim uppercase";
const fieldCls =
  "mt-3 w-full rounded-2xl border border-kline bg-kpanel px-5 py-4 text-[0.95rem] text-kink outline-none transition placeholder:text-kdim/60 focus:border-kvolt";

export default function BriefForm() {
  const [state, formAction, pending] = useActionState(submitBrief, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    // Stamped straight onto the DOM rather than held in state: the form keeps
    // a plain Server Action, so it still submits if hydration never lands.
    const set = (name: string, value: string) => {
      const el = form.elements.namedItem(name);
      if (el instanceof HTMLInputElement) el.value = value;
    };
    set("ref", currentRef());
    set("vid", visitorId());
    set("visit", String(visits()));
  }, []);

  /** One event the first time someone actually engages with the form. */
  function onFirstInput() {
    if (started.current) return;
    started.current = true;
    track("lead_start");
  }

  if (state.ok) {
    return (
      <div className="rounded-3xl border border-kvolt/40 bg-kpanel p-8 sm:p-10">
        <div className="font-mono text-[0.66rem] tracking-[0.22em] text-kvolt uppercase">
          Brief received
        </div>
        <p className="mt-4 text-[1.15rem] leading-[1.7] font-light">{state.message}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} onInput={onFirstInput} className="grid gap-8">
      <input type="hidden" name="ref" defaultValue="" />
      <input type="hidden" name="vid" defaultValue="" />
      <input type="hidden" name="visit" defaultValue="1" />
      {/* honeypot — hidden from people, irresistible to bots */}
      <div aria-hidden className="hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="scope" className={labelCls}>
          What do you need built?
        </label>
        <textarea
          id="scope"
          name="scope"
          rows={4}
          required
          placeholder="A Stripe checkout that keeps failing. Or an AI agent that reads invoices. Rough is fine."
          className={`${fieldCls} resize-y leading-[1.7]`}
        />
      </div>

      <fieldset>
        <legend className={labelCls}>When do you need it?</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {TIMELINES.map((t) => (
            <Choice key={t} name="timeline" value={t} />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelCls}>Budget</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {BUDGETS.map((b) => (
            <Choice key={b} name="budget" value={b} />
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="contact" className={labelCls}>
          Telegram / Messenger / Email
        </label>
        <input
          id="contact"
          name="contact"
          required
          placeholder="@yourhandle or you@company.com"
          className={fieldCls}
        />
      </div>

      {state.message && !state.ok && (
        <p aria-live="polite" className="text-[0.86rem] text-kvolt">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={pending}
          data-track-cta="Get a quote today"
          className="rounded-full bg-kvolt px-8 py-4 text-[0.78rem] font-bold tracking-[0.1em] text-kbg uppercase transition hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {pending ? "Sending…" : "Get a quote today →"}
        </button>
        <span className="text-[0.78rem] text-kdim">
          No discovery call required. You get a yes/no and a price.
        </span>
      </div>
    </form>
  );
}

/** Radio styled as a pill — the input itself stays real for keyboard and a11y. */
function Choice({ name, value }: { name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} className="peer sr-only" />
      <span className="block rounded-full border border-kline px-5 py-2.5 text-[0.82rem] text-kdim transition peer-checked:border-kvolt peer-checked:text-kvolt peer-focus-visible:border-kvolt hover:border-kdim hover:text-kink">
        {value}
      </span>
    </label>
  );
}
