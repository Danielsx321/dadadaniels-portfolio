// Where a visitor first arrived from, kept for this browser tab only (sessionStorage, no cookie).
// The contact form sends it with the enquiry so every lead says where it came from.
// Nothing personal is stored: only the landing page, the referring site and any utm_* tags.

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type FirstTouch = {
  landing: string;
  referrer: string;
} & Partial<Record<(typeof UTM_KEYS)[number], string>>;

const KEY = "first-touch";
const cap = (v: string) => v.slice(0, 300);

/** Record the first page of this visit. Later pages in the same tab leave it alone. */
export function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const url = new URL(window.location.href);
    let referrer = "";
    if (document.referrer) {
      const ref = new URL(document.referrer);
      // Our own pages are not a source.
      if (ref.host !== url.host) referrer = cap(ref.origin + ref.pathname);
    }
    const touch: FirstTouch = { landing: cap(url.pathname + url.search), referrer };
    for (const k of UTM_KEYS) {
      const v = url.searchParams.get(k);
      if (v) touch[k] = cap(v);
    }
    sessionStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked or a malformed referrer: the enquiry simply goes without a source.
  }
}

export function readFirstTouch(): FirstTouch | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FirstTouch) : null;
  } catch {
    return null;
  }
}

/** Short label for reports: utm source, else the referring site, else direct. */
export function sourceLabel(t: FirstTouch | null) {
  if (!t) return "unknown";
  if (t.utm_source) return t.utm_source;
  if (t.referrer) {
    try {
      return new URL(t.referrer).hostname.replace(/^www\./, "");
    } catch {
      return "unknown";
    }
  }
  return "direct";
}

type Umami = { track: (event: string, data?: Record<string, string>) => void };

/** Count a conversion in Umami (no-op where the tracker is not loaded, e.g. local and previews). */
export function trackConversion(event: "enquiry-sent" | "call-booked") {
  const t = readFirstTouch();
  const umami = (window as unknown as { umami?: Umami }).umami;
  umami?.track(event, { landing: t?.landing ?? "unknown", source: sourceLabel(t) });
}
