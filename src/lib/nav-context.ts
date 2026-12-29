// Page-aware navbar context: language-twin URL, intent-matched CTA and a
// pre-filled WhatsApp message. Client-safe (no large data imports).
import { getPageGeo } from "@/lib/lead-attribution";
import { whatsappHref } from "@/lib/contact";

/**
 * Pages shown without the site navbar, footer, sticky contact bar and app band: the client
 * company profile (/profile), which is also printed to PDF.
 */
export function isChromelessPath(pathname: string): boolean {
  return pathname === "/profile" || pathname.startsWith("/profile/");
}

export function isHindiPath(pathname: string): boolean {
  return pathname === "/hi" || pathname.startsWith("/hi/");
}

/** Hindi guide slugs with no English page. Keep in step with src/data/guides.ts. */
const HINDI_ONLY_GUIDES = new Set(["vltd-kaise-lagwaye"]);

/**
 * The same page in the other language, when it exists; else that language's home.
 * Hindi pages exist for: /hi, /hi/vltd/[state] and /hi/vltd/[state]/[city]/[rto] (main + focus + north belt),
 * and /hi/rto-services/[service](/[state]).
 */
export function languageTwinHref(pathname: string): string {
  if (isHindiPath(pathname)) {
    // Hindi guides that have no English twin: the English URL would be a 404.
    if (HINDI_ONLY_GUIDES.has(pathname.replace(/^\/hi\/guides\//, ""))) return "/guides";
    return pathname.replace(/^\/hi/, "") || "/";
  }

  const seg = pathname.split("/").filter(Boolean);
  const geo = getPageGeo(pathname);
  const hindiState = geo.priorityTier !== "other";

  if (seg[0] === "vltd" && seg.length === 2 && hindiState) return `/hi${pathname}`;
  if (seg[0] === "vltd" && seg.length === 4 && geo.rtoCode && hindiState) return `/hi${pathname}`;
  if (seg[0] === "rto-services" && seg.length === 2) return `/hi${pathname}`;
  if (seg[0] === "rto-services" && seg.length === 3 && hindiState) return `/hi${pathname}`;
  return "/hi";
}

/**
 * Pages that take inquiries through their own form only: no call or WhatsApp
 * links in the navbar or the mobile sticky bar. RTO services (English + Hindi),
 * RTO agent and the RTO partner programme.
 */
export function isInquiryOnlyPath(pathname: string): boolean {
  const path = pathname.replace(/^\/hi(?=\/|$)/, "") || "/";
  return /^\/(rto-services|rto-agent|rto-partner)(\/|$)/.test(path);
}

/** RTO work pages: services, RTO agent and the RTO partner programme (English + Hindi). They get their own navbar and footer, not the VLTD ones. */
export function isRtoPath(pathname: string): boolean {
  return isInquiryOnlyPath(pathname);
}

/** The home pages (/ and /hi): enquiries come through the page's own form only, like the RTO pages. */
export function isHomePath(pathname: string): boolean {
  return pathname === "/" || pathname === "/hi";
}

export type NavCta =
  | { kind: "lead"; label: string }
  | { kind: "link"; label: string; href: string };

/** Primary button text matched to what the visitor is looking at. */
export function pageCta(pathname: string, hindi: boolean): NavCta {
  const path = hindi ? pathname.replace(/^\/hi/, "") || "/" : pathname;
  const root = path.split("/").filter(Boolean)[0] || "";
  const { rtoCode } = getPageGeo(path);

  if (path === "/") {
    return { kind: "link", href: "#quick-lead", label: hindi ? "रेट पाएं" : "Get price" };
  }
  if (root === "rto-partner") {
    return { kind: "link", href: "#apply", label: hindi ? "पार्टनर बनें" : "Become a Partner" };
  }
  if (root === "rto-services" || root === "rto-agent") {
    return { kind: "link", href: "#quick-lead", label: hindi ? "पूछताछ भेजें" : "Send Inquiry" };
  }
  if (root === "vltd" && rtoCode) {
    return { kind: "lead", label: hindi ? `${rtoCode} का रेट पाएं` : `Get ${rtoCode} Price` };
  }
  return { kind: "lead", label: hindi ? "रेट पाएं" : "Get price" };
}

/** WhatsApp link with a message that already says what the visitor needs. */
export function pageWhatsappHref(pathname: string, hindi: boolean): string {
  const path = hindi ? pathname.replace(/^\/hi/, "") || "/" : pathname;
  const root = path.split("/").filter(Boolean)[0] || "";
  const { rtoCode } = getPageGeo(path);

  let need: string;
  if (root === "rto-partner") need = hindi ? "RTO पार्टनर (होलसेल रेट) के बारे में जानकारी चाहिए" : "I want to join as an RTO partner (wholesale rates)";
  else if (root === "vltd" && rtoCode) need = hindi ? `${rtoCode} में AIS 140 VLTD फिटमेंट चाहिए` : `I need AIS 140 VLTD fitment at ${rtoCode}`;
  else if (root === "rto-services") need = hindi ? "RTO सर्विस में मदद चाहिए" : "I need help with an RTO service";
  else need = hindi ? "मुझे AIS 140 VLTD चाहिए" : "I need AIS 140 VLTD for my vehicle";

  return whatsappHref(hindi ? `नमस्ते NViQ, ${need}। आज का रेट भेजें।` : `Hi NViQ, ${need}. Please share today's price.`);
}
