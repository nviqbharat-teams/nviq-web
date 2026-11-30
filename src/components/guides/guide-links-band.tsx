import Link from "next/link";
import { Section, SectionHead } from "@/components/landing/kit";
import { getGuide } from "@/data/guides";
import { guidePath } from "./guide-view";

// "Stuck at fitness?" links on VLTD location pages. Gives every RTO / state page a path
// to the problem guides (and Google a path to crawl them), worded for that place.
const EN_SLUGS = ["vltd-not-showing-in-vahan", "vltd-certificate", "vltd-renewal", "vltd-inspection-checklist"];
const HI_SLUGS = ["vltd-not-showing-in-vahan", "vltd-certificate", "what-is-vltd"];

export default function GuideLinksBand({ place, lang = "en", tone = "white" }: { place: string; lang?: "en" | "hi"; tone?: "white" | "grey" }) {
  const guides = (lang === "hi" ? HI_SLUGS : EN_SLUGS).map((s) => getGuide(s, lang)).filter((g) => g !== undefined);
  const title = lang === "hi" ? `${place} में फिटनेस पर VLTD की दिक्कत?` : `VLTD problem at fitness in ${place}?`;
  const sub =
    lang === "hi"
      ? "Vahan में VLTD न दिखना, सर्टिफिकेट में देरी या रिन्यूअल: कारण और उसी दिन का हल।"
      : "VLTD not showing in Vahan, certificate delayed or subscription expired: the causes and the same-day fix.";
  return (
    <Section tone={tone} labelledBy="guide-links-title">
      <div lang={lang}>
        <SectionHead id="guide-links-title" title={title} sub={sub} />
        <ul className="mt-6 grid gap-x-10 border-t border-[#D9DEE6] sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="border-b border-[#D9DEE6]">
              <Link href={guidePath(g)} className="block py-4 font-semibold text-[#1D5BD8] hover:underline">
                {g.title} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
