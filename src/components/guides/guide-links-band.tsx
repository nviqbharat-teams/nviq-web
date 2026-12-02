import Link from "next/link";
import { Section, SectionHead } from "@/components/landing/kit";
import { getGuide } from "@/data/guides";
import { guidePath } from "./guide-view";

// "Stuck at fitness?" links on VLTD location pages. Gives every RTO / state page a path
// to the problem guides (and Google a path to crawl them), worded for that place.
const EN_SLUGS = ["vltd-not-showing-in-vahan", "vltd-replacement", "vltd-renewal", "vltd-certificate"];
const HI_SLUGS = ["vltd-not-showing-in-vahan", "vltd-replacement", "vltd-price", "vltd-renewal"];

// State-specific guides that lead the list on that state's pages.
const STATE_SLUGS: Record<string, string[]> = {
  rajasthan: ["rajasthan-vltd-rules", "mining-vltd-rawanna"],
};

export default function GuideLinksBand({
  place,
  lang = "en",
  tone = "white",
  stateSlug,
}: {
  place: string;
  lang?: "en" | "hi";
  tone?: "white" | "grey";
  stateSlug?: string;
}) {
  const slugs = [...(stateSlug ? STATE_SLUGS[stateSlug] ?? [] : []), ...(lang === "hi" ? HI_SLUGS : EN_SLUGS)];
  const guides = [...new Set(slugs)]
    .map((s) => getGuide(s, lang))
    .filter((g) => g !== undefined)
    .slice(0, 4);
  const title = lang === "hi" ? `${place} में फिटनेस पर VLTD की दिक्कत?` : `VLTD problem at fitness in ${place}?`;
  const sub =
    lang === "hi"
      ? "Vahan में VLTD न दिखना, पुराना डिवाइस बंद या कंपनी बंद, सर्टिफिकेट में देरी: कारण और उसी दिन का हल।"
      : "VLTD not showing in Vahan, old device dead or company closed, subscription expired: the causes and the same-day fix.";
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
