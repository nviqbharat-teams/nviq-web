import { Metadata } from "next";
import { BASE_URL, FaqJsonLd } from "@/components/landing/landing-shared";
import { PageHero, Sec, Faq, ChipLinks, TextLink, SitePage } from "@/components/theme";
import { ContactLine } from "@/components/contact-line";
import { HOME_FAQS } from "@/data/faqs";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";
import { RTO_SERVICES } from "@/data/rto-services";

// Every question the site answers, on one crawlable page. Written for the way
// people ask Google and AI assistants ("is VLTD compulsory for taxi?"), so one
// page can be cited for the whole topic. Content comes from the page data.

const title = "AIS 140 VLTD, VLTD Tracker & RTO Questions Answered";
const description =
  "Plain answers on AIS 140 VLTD rules, Vahan certificate time, mining portal approval, VLTD tracking and RTO fitness, permit, RC transfer and NOC work for commercial vehicles in India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE_URL}/faq` },
  openGraph: { title, description, url: `${BASE_URL}/faq`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

type Faq = { q: string; a: string };
type Group = { id: string; title: string; href: string; faqs: Faq[] };

function buildGroups(): Group[] {
  const seen = new Set<string>();
  const unique = (faqs: Faq[]) =>
    faqs.filter((f) => {
      const key = f.q.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  const groups: Group[] = [{ id: "general", title: "General", href: "/", faqs: unique(HOME_FAQS) }];
  for (const s of SEGMENTS) groups.push({ id: s.slug, title: s.name, href: segmentVltdHref(s.slug), faqs: unique(s.faqs) });
  for (const s of RTO_SERVICES) groups.push({ id: s.slug, title: s.name, href: `/rto-services/${s.slug}`, faqs: unique(s.faqs) });
  return groups.filter((g) => g.faqs.length > 0);
}

export default function FaqPage() {
  const groups = buildGroups();
  const all = groups.flatMap((g) => g.faqs);

  return (
    <SitePage>
      <FaqJsonLd
        faqs={all}
        breadcrumbs={[
          { name: "Home", item: `${BASE_URL}/` },
          { name: "FAQ", item: `${BASE_URL}/faq` },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "FAQ" }]}
        label="Questions and answers"
        title={title}
        intro={
          <>
            {all.length} questions vehicle owners, schools, transporters and RTO agents ask us most. Need an answer for your vehicle? Use the{" "}
            <TextLink href="/tools/ais-140-checker" light>
              free VLTD checker
            </TextLink>
            .
          </>
        }
        actions={<ContactLine className="hm-contact" />}
      />
      <Sec tone="white" narrow>
        <nav aria-label="Topics">
          <ChipLinks items={groups.map((g) => ({ href: `#${g.id}`, name: g.title }))} />
        </nav>
      </Sec>
      {groups.map((g, i) => (
        <Sec key={g.id} id={g.id} tone={i % 2 === 0 ? "surface" : "white"} title={g.title}>
          <Faq items={g.faqs.map((f) => ({ q: f.q, a: f.a }))} />
          <p className="hm-still">
            <TextLink href={g.href}>More on {g.title}</TextLink>
          </p>
        </Sec>
      ))}
    </SitePage>
  );
}
