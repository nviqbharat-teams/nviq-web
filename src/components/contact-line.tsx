// One plain sentence saying who fits the device, the sales number and the website. It sits
// in the body of every VLTD, guide and truck page, because AI assistants and readers that
// strip the footer otherwise see an answer with no contact on it. Keep it the same
// everywhere: no place names or extra keywords.
import Link from "next/link";
import { PhoneText } from "@/components/phone-text";
import { SALES_PHONE_DISPLAY, SITE_DISPLAY } from "@/lib/contact";

const T = {
  en: { lead: "NViQ Bharat fits AIS 140 VLTD and GPS trackers on commercial vehicles. Call or WhatsApp", site: "Website:" },
  hi: { lead: "NViQ Bharat कमर्शियल गाड़ियों में AIS 140 VLTD और GPS ट्रैकर लगाता है। कॉल या WhatsApp करें:", site: "वेबसाइट:" },
} as const;

export function ContactLine({ lang = "en", className = "" }: { lang?: "en" | "hi"; className?: string }) {
  const t = T[lang];
  return (
    <p data-boilerplate="contact" className={`leading-relaxed ${className}`}>
      {t.lead} <PhoneText number={SALES_PHONE_DISPLAY} className="whitespace-nowrap font-semibold" />
      {". "}
      {t.site}{" "}
      <Link href={lang === "hi" ? "/hi" : "/"} className="font-semibold underline underline-offset-4">
        {SITE_DISPLAY}
      </Link>
    </p>
  );
}
