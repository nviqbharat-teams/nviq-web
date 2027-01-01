// One place for funnel analytics: trackEvent(name, payload) sends a clean event to GA4
// (through dataLayer, so it works before gtag.js has loaded) and to PostHog when a
// PostHog snippet is on the page (window.posthog). Never throws.
//
// Lead actions (calls, WhatsApp, form submits) still go through trackLead() in
// lead-attribution.ts, which also logs them to the NViQ backend. This file is for the
// funnel steps around them.
import { getPageGeo } from "@/lib/lead-attribution";

export type FunnelEvent =
  | "hero_form_start"
  | "hero_form_submit"
  | "cta_click"
  | "vltd_checker_complete"
  | "panic_button_check"
  | "segment_select"
  | "service_form_submit"
  | "popup_view"
  | "popup_close"
  | "reward_click"
  | "qr_shown";

type Payload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    posthog?: { capture: (event: string, props?: Record<string, unknown>) => void };
  }
}

// Same shape as the gtag() stub in layout.tsx: it pushes the `arguments` object.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtagPush(_command: string, _name: string, _params: Record<string, unknown>): void {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function trackEvent(name: FunnelEvent, payload: Payload = {}): void {
  if (typeof window === "undefined") return;
  try {
    const geo = getPageGeo(window.location.pathname);
    const clean: Record<string, unknown> = {
      page_path: window.location.pathname,
      page_type: geo.pageKind !== "other" ? geo.pageKind : geo.pageType,
      lang: window.location.pathname.startsWith("/hi") ? "hi" : "en",
    };
    for (const [k, v] of Object.entries(payload)) {
      if (v === undefined || v === "") continue;
      clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
    }
    gtagPush("event", name, clean);
    window.posthog?.capture(name, clean);
  } catch {
    // analytics must never break the page
  }
}

/** Kind of call to action, from where it points. */
export function ctaType(href: string): "whatsapp" | "call" | "app" | "link" | "button" {
  if (!href) return "button";
  if (href.startsWith("tel:")) return "call";
  if (/wa\.me|whatsapp\.com/i.test(href)) return "whatsapp";
  if (/play\.google\.com|apps\.apple\.com/i.test(href)) return "app";
  return "link";
}
