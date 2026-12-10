// One heading pattern for every home page section: a small label, the heading, and an
// optional line under it. Give the section `aria-labelledby` the same `id`.
//
// Home design system (keep sections on it):
//   corners:     square everywhere (globals.css sets every --radius-* token to 0, so rounded-sm…4xl
//                render square); only chips/badges use rounded-full, and only drawn devices (phone) are rounded
//   surfaces:    white, tint #F2F4F7, dark #18202E (alternate; never two tints or two darks in a row)
//   main action: "Get today's price", green #0F8A4B, h-12 (see CTA_CLASS)
import type { ReactNode } from "react";

export const CTA_LABEL = "Get today's price";

export const CTA_CLASS =
  "inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[#0F8A4B] px-6 text-base font-bold text-white transition-colors hover:bg-[#0B7440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8] motion-reduce:transition-none";

export default function SectionHead({
  id,
  eyebrow,
  title,
  sub,
  dark = false,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-[#FFC83D]" : "text-[#1D5BD8]"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 font-display text-3xl font-semibold leading-[1.08] sm:text-[44px] ${dark ? "text-white" : "text-[#18202E]"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{sub}</p>}
    </div>
  );
}
