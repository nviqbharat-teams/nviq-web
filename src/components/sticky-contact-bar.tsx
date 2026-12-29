"use client";

// Sticky bottom bar on mobile/tablet (below the desktop-nav breakpoint):
// Call | WhatsApp | Get price. The app download is kept out of it on purpose (cold
// traffic should not be pulled away from the quote); it lives in the home plan section
// and the footer. Hidden inside the mobile app (html.is-app) and on the live-share page.
// Clicks are tracked by instrumentation-client (cta_click + whatsapp_click).
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Tag, Handshake, Send, FileText } from "lucide-react";
import { isChromelessPath, isHindiPath, isHomePath, isInquiryOnlyPath, pageWhatsappHref } from "@/lib/nav-context";
import { SALES_TEL_HREF } from "@/lib/contact";
import { useLeadModal } from "@/context/lead-modal-context";

export default function StickyContactBar() {
  const pathname = usePathname() || "/";
  const { openLeadModal } = useLeadModal();
  if (pathname.startsWith("/live/") || isChromelessPath(pathname)) return null;

  const hindi = isHindiPath(pathname);
  const wa = pageWhatsappHref(pathname, hindi);
  const isPartner = pathname.startsWith("/rto-partner");
  const inquiryOnly = isInquiryOnlyPath(pathname);
  const t = hindi
    ? { call: "कॉल करें", wa: "WhatsApp", price: "रेट पाएं", inquiry: "पूछताछ भेजें", apply: "पार्टनर फॉर्म भरें" }
    : { call: "Call", wa: "WhatsApp", price: "Get price", inquiry: "Send RTO inquiry", apply: "Apply as RTO partner" };

  const onPrice = () => {
    // Prefer the page's own form (it captures the lead with vehicle count / partner details).
    const ids = isPartner ? ["apply"] : ["quick-lead"];
    const form = ids.map((id) => document.getElementById(id)).find(Boolean);
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      form.querySelector<HTMLInputElement>("input[type=tel], input")?.focus({ preventScroll: true });
    } else {
      openLeadModal("starter");
    }
  };

  // The home pages take inquiries through the form only: one "Get my price" button, no call or WhatsApp.
  if (isHomePath(pathname)) {
    return (
      <>
        <div className="h-16 xl:hidden sticky-contact-spacer" aria-hidden="true" />
        <nav
          aria-label="Send inquiry"
          className="sticky-contact-bar fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] p-2 backdrop-blur xl:hidden"
          style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
        >
          <button
            type="button"
            data-track="sticky_get_price"
            onClick={onPrice}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1D5BD8] text-base font-bold text-white active:bg-[#164BB5]"
          >
            <FileText className="h-5 w-5" aria-hidden="true" />
            {hindi ? "तुरंत रेट पाएं" : "Get my price"}
          </button>
        </nav>
      </>
    );
  }

  // RTO services and RTO partner pages take inquiries through the form only.
  if (inquiryOnly) {
    return (
      <>
        <div className="h-16 xl:hidden sticky-contact-spacer" aria-hidden="true" />
        <nav
          aria-label="Send inquiry"
          className="sticky-contact-bar fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 p-2 backdrop-blur shadow-[0_-4px_16px_rgba(0,0,0,0.06)] xl:hidden"
          style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
        >
          <button
            type="button"
            data-track={isPartner ? "sticky_partner_apply" : "sticky_rto_inquiry"}
            onClick={onPrice}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#1D5BD8] text-sm font-bold text-white active:bg-[#164BB5]"
          >
            {isPartner ? <Handshake className="h-5 w-5" aria-hidden="true" /> : <Send className="h-5 w-5" aria-hidden="true" />}
            {isPartner ? t.apply : t.inquiry}
          </button>
        </nav>
      </>
    );
  }

  return (
    <>
      {/* Spacer so the bar never covers the footer */}
      <div className="h-16 xl:hidden sticky-contact-spacer" aria-hidden="true" />
      <nav
        aria-label="Quick contact"
        className="sticky-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-gray-200 bg-white/95 p-2 backdrop-blur shadow-[0_-4px_16px_rgba(0,0,0,0.06)] xl:hidden"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <a
          href={SALES_TEL_HREF}
          data-track="sticky_call"
          className="flex min-h-12 items-center justify-center gap-2 bg-[#0B1B34] text-sm font-bold text-white active:bg-black"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          {t.call}
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          data-track="sticky_whatsapp"
          className="flex min-h-12 items-center justify-center gap-2 text-sm font-bold text-emerald-700 ring-1 ring-inset ring-emerald-600 active:bg-emerald-50"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {t.wa}
        </a>
        <button
          type="button"
          data-track="sticky_get_price"
          onClick={onPrice}
          className="flex min-h-12 items-center justify-center gap-2 bg-[#1D5BD8] text-sm font-bold text-white active:bg-[#164BB5]"
        >
          <Tag className="h-5 w-5" aria-hidden="true" />
          {t.price}
        </button>
      </nav>
    </>
  );
}
