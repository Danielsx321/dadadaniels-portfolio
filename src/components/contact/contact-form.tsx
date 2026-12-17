"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type ContactState } from "@/actions/contact";
import { budgets, heardFrom, services } from "@/content/contact";
import { readFirstTouch, trackConversion, UTM_KEYS } from "@/lib/first-touch";

const initial: ContactState = { ok: false };

const field =
  "mt-2 w-full rounded-2xl border border-glass-line bg-tint/4 px-4 py-3 text-base text-text placeholder:text-subtle focus:border-mint-ink/60";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const startedAt = useRef<HTMLInputElement>(null);
  const sourceFields = useRef<HTMLDivElement>(null);

  // Set after mount so the values stay out of the server-rendered HTML.
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
    // Where the visit started (src/lib/first-touch.ts), sent with the enquiry.
    const touch = readFirstTouch();
    const box = sourceFields.current;
    if (touch && box) {
      const values: Record<string, string | undefined> = {
        src_landing: touch.landing,
        src_referrer: touch.referrer,
        ...Object.fromEntries(UTM_KEYS.map((k) => [k, touch[k]])),
      };
      for (const input of box.querySelectorAll("input")) input.value = values[input.name] ?? "";
    }
  }, []);

  useEffect(() => {
    if (state.ok) trackConversion("enquiry-sent");
  }, [state.ok]);

  if (state.ok) {
    return (
      <div className="glass rounded-[22px] p-8 text-center">
        <span aria-hidden="true" className="mx-auto grid size-12 place-items-center rounded-full bg-mint text-xl text-on-mint">
          &#10003;
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">Message sent</h2>
        <p className="mt-2 text-muted">Thanks. I reply within 24 hours on weekdays.</p>
      </div>
    );
  }

  return (
    <form action={action} className="glass rounded-[22px] p-6 sm:p-8">
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="0" />
      <div ref={sourceFields} hidden>
        {["src_landing", "src_referrer", ...UTM_KEYS].map((k) => (
          <input key={k} type="hidden" name={k} defaultValue="" />
        ))}
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <p>
          <label htmlFor="name" className="text-sm text-muted">
            Your name
          </label>
          <input id="name" name="name" required maxLength={80} autoComplete="name" className={field} />
          {state.errors?.name && <span className="mt-1.5 block text-sm text-danger">{state.errors.name}</span>}
        </p>
        <p>
          <label htmlFor="email" className="text-sm text-muted">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
          {state.errors?.email && <span className="mt-1.5 block text-sm text-danger">{state.errors.email}</span>}
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <p>
          <label htmlFor="service" className="text-sm text-muted">
            What do you need?
          </label>
          <select id="service" name="service" required defaultValue={services[0]} className={field}>
            {services.map((s) => (
              <option key={s} value={s} className="bg-surface">
                {s}
              </option>
            ))}
          </select>
        </p>
        <p>
          <label htmlFor="budget" className="text-sm text-muted">
            Budget <span className="text-subtle">(optional)</span>
          </label>
          <select id="budget" name="budget" defaultValue="" className={field}>
            <option value="" className="bg-surface">
              Prefer not to say
            </option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-surface">
                {b}
              </option>
            ))}
          </select>
        </p>
      </div>

      <p className="mt-5">
        <label htmlFor="message" className="text-sm text-muted">
          What are you trying to build or fix?
        </label>
        <textarea id="message" name="message" required rows={6} minLength={20} maxLength={3000} className={field} />
        {state.errors?.message && <span className="mt-1.5 block text-sm text-danger">{state.errors.message}</span>}
      </p>

      <p className="mt-5">
        <label htmlFor="heard" className="text-sm text-muted">
          How did you hear about me? <span className="text-subtle">(optional)</span>
        </label>
        <select id="heard" name="heard" defaultValue="" className={field}>
          <option value="" className="bg-surface">
            Prefer not to say
          </option>
          {heardFrom.map((h) => (
            <option key={h} value={h} className="bg-surface">
              {h}
            </option>
          ))}
        </select>
      </p>

      {state.errors?.form && (
        <p role="alert" className="mt-5 rounded-2xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {state.errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="glow-mint mt-6 w-full rounded-full px-6 py-3.5 font-semibold disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
      <p className="mt-3 text-center text-xs text-subtle">I reply within 24 hours on weekdays.</p>
    </form>
  );
}
