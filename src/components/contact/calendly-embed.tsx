"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { trackConversion } from "@/lib/first-touch";

type CalendlyApi = { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };

/**
 * Calendly booking in the site's dark colours. Nothing from Calendly loads until the visitor
 * presses the button: the embed blocked the contact page for over 2 seconds on phones and set
 * third-party cookies, so the form and the rest of the page now stay fast.
 */
export function CalendlyEmbed({ url }: { url: string }) {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  const themed = new URL(url);
  themed.searchParams.set("hide_gdpr_banner", "1");
  themed.searchParams.set("background_color", "0e1013");
  themed.searchParams.set("text_color", "f4f6f5");
  themed.searchParams.set("primary_color", "4bffa5");
  const embedUrl = themed.toString();

  const mount = () => {
    const calendly = (window as unknown as { Calendly?: CalendlyApi }).Calendly;
    if (calendly && host.current && !host.current.hasChildNodes()) {
      calendly.initInlineWidget({ url: embedUrl, parentElement: host.current });
    }
  };

  // Count a booking once Calendly confirms it.
  useEffect(() => {
    if (!open) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
        trackConversion("call-booked");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open]);

  if (!open) {
    return (
      <div className="glass rounded-[22px] p-6">
        <p className="text-muted">
          Pick a time that suits you. You get a calendar invite straight away, and I read your notes before we talk.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glow-mint mt-5 w-full rounded-full px-6 py-3.5 font-semibold"
        >
          See available times
        </button>
        <p className="mt-3 text-center text-xs text-subtle">
          Or{" "}
          <a href={url} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-text">
            open Calendly in a new tab
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[22px] border border-glass-line bg-surface">
      <div ref={host} style={{ minWidth: 320, height: 700 }} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" onReady={mount} />
    </div>
  );
}
