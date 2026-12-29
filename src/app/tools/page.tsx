import { Metadata } from "next";
import { SitePage } from "@/components/theme";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOOLS } from "@/components/tools/tool-page";
import { BASE_URL, BreadcrumbJsonLd, Breadcrumbs } from "@/components/landing/landing-shared";

const title = "Free VLTD & RTO Tools for Vehicle Owners";
const description = "Free tools: check if your vehicle needs AIS 140 VLTD, count panic buttons by seats, get a fitness document checklist, and get a VLTD quote for your fleet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE_URL}/tools` },
  openGraph: { title, description, url: `${BASE_URL}/tools`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

export default function ToolsHub() {
  return (
    <SitePage>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Free Tools", href: "/tools" }]} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Free Tools" }]} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="hm-h1 hm-page-title">Free tools for vehicle owners & RTO agents</h1>
        <p className="mt-3 text-gray-700">No sign-up. Answers in seconds.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="rounded-2xl border border-gray-200 p-6 hover:border-blue-400 hover:shadow-md transition-all">
              <h2 className="font-black text-gray-900">{t.name}</h2>
              <p className="mt-2 text-sm text-gray-600">{t.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700">
                Open tool <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-14 max-w-3xl" aria-labelledby="which-tool">
          <h2 id="which-tool" className="hm-h2 hm-h2--page">Which tool should I use?</h2>
          <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {[
              ["I am not sure my bus, taxi or truck needs a VLTD", "/tools/ais-140-checker", "Does my vehicle need AIS 140 VLTD?"],
              ["I run a bus or taxi and need to know the number of panic buttons", "/tools/panic-button-calculator", "Panic button calculator"],
              ["My fitness test is coming up and I want to know what to carry", "/tools/fitness-checklist", "Fitness document checklist"],
              ["I want a price for one vehicle or a whole fleet", "/tools/vltd-price", "VLTD price"],
              ["I want to know what a traffic fine could cost", "/tools/challan-fine-estimator", "Challan fine estimator"],
            ].map(([need, href, name]) => (
              <li key={href} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <span className="text-gray-800">{need}</span>
                <Link href={href} className="font-bold text-blue-700 underline underline-offset-4">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="hm-h2 hm-h2--page mt-12">How the tools work</h2>
          <p className="mt-4 text-gray-700">
            Every tool is free and needs no sign-up. The VLTD answers follow CMVR Rule 125H and the state rules our VLTD pages describe, so a result here matches what you will read there. A tool tells you what the rules say; it does not file anything. If you want us to check your vehicle on Vahan or do the work, each tool has a short form for that.
          </p>
          <p className="mt-4 text-gray-700">
            Need RTO work done, such as fitness, RC transfer or NOC? See our <Link href="/rto-services" className="font-bold text-blue-700 underline underline-offset-4">RTO services</Link>.
          </p>
        </section>
      </div>
    </SitePage>
  );
}
