import { Metadata } from "next";
import Link from "next/link";
import RtoPartnerForm from "@/components/rto/rto-partner-form";
import RtoSearchSelector from "@/components/rto/rto-search-selector";
import {
  KitPage,
  PageHero,
  Section,
  SectionHead,
  Steps,
  TickList,
  FaqSection,
  FinalCta,
  AnchorButton,
} from "@/components/landing/kit";

export const metadata: Metadata = {
  title: "VLTD Dealership: Become a VLTD Dealer with No Minimum",
  description: "Start a VLTD dealership with NViQ: no minimum order, fitting help and renewal reminders. How dealer authorisation works, what you need, and how to apply.",
  keywords: null,
  openGraph: {
    title: "RTO Partner Program | AIS 140 VLTD for RTO Consultants & Agents",
    description:
      "AIS 140 VLTD partner programme for RTO agents, consultants and dealers.",
    url: "https://www.naviqbharat.com/rto-partner",
    siteName: "NViQ Bharat",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 800,
        height: 600,
        alt: "NViQ RTO Partner Dealership Program",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RTO Partner Program | AIS 140 VLTD for RTO Consultants & Agents",
    description:
      "AIS 140 VLTD partner programme for RTO agents, consultants and dealers.",
    images: ["/logo.jpeg"],
  },
  alternates: {
    canonical: "https://www.naviqbharat.com/rto-partner",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  authors: [{ name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED" }],
  creator: "NViQ Bharat",
  publisher: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
};

const RTO_FAQS = [
  {
    q: "How do I become an RTO-approved VLTD dealer?",
    a: "Under the Vahan SOP, a VLTD dealer is authorised by a device manufacturer, which gives the dealer its access on Vahan and the state backend. As an NViQ partner you bring the vehicles and NViQ supplies and tags the device.",
  },
  {
    q: "Can I take a VLTD distributorship in Rajasthan or my state?",
    a: "Yes. NViQ is an approved vendor on the Rajasthan VLTS portal and takes partners across Rajasthan and the other states we serve. Share your town and the RTOs you work at, and we tell you how the programme runs there.",
  },
  {
    q: "What margin does a VLTD dealer make?",
    a: "Dealer rates depend on your volume and state, so we share them on WhatsApp rather than on the website.",
  },
  {
    q: "Do I need a fitment centre licence or retro-fitment centre registration?",
    a: "It depends on the state: some register fitment centres, most do not ask an agent for one. When you join, we tell you what your state asks for.",
  },
  {
    q: "Can I generate fitment certificates from my mobile phone, and what are the conditions?",
    a: "Yes, from the partner app, after two checks: the device and panic button are fitted, and the device is sending live data to the server.",
  },
  {
    q: "Do I need to buy large quantities of VLTD devices upfront?",
    a: "No. There is no minimum order. You order devices as jobs come in.",
  },
  {
    q: "Who handles physical fitment in the vehicle?",
    a: "Either of us. If you have your own auto-electrician, they fit it. If not, we send a technician to your client's yard.",
  },
  {
    q: "How does client renewal support work in subsequent years?",
    a: "The vehicle stays linked to your partner code, and you get a reminder before its yearly plan is due.",
  },
];

const ADVANTAGES = [
  { title: "No minimum order", text: "Order devices as fitness jobs come in." },
  { title: "Fitting at your client's yard", text: "No electrician of your own? Our technician wires the device and panic button." },
  { title: "Certificate from the partner app", text: "Available once the device is fitted and sending live data." },
  { title: "Renewal reminders", text: "Vehicles need an active plan every year. You get a reminder for each one you registered." },
];

const ONBOARDING = [
  { title: "Apply", text: "Your state, city, the work you handle, name and mobile." },
  { title: "We call you", text: "We explain the rates and what your state asks of a dealer." },
  { title: "Get app access", text: "You receive a login for the partner app." },
  { title: "Fit the first vehicle", text: "We guide you through fitting and tagging." },
];

export default function RtoPartnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.naviqbharat.com/rto-partner#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.naviqbharat.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "RTO Consultant Partnership",
            item: "https://www.naviqbharat.com/rto-partner",
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": "https://www.naviqbharat.com/rto-partner#webpage",
        url: "https://www.naviqbharat.com/rto-partner",
        name: "RTO Partner Program | AIS 140 VLTD for RTO Consultants & Agents",
        description:
          "AIS 140 VLTD partner programme for RTO agents, consultants and dealers.",
        breadcrumb: {
          "@id": "https://www.naviqbharat.com/rto-partner#breadcrumb",
        },
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.naviqbharat.com/#website",
          name: "NViQ Bharat",
          url: "https://www.naviqbharat.com",
        },
        about: {
          "@id": "https://www.naviqbharat.com/rto-partner#service",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.naviqbharat.com/#organization",
        name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
        alternateName: "NViQ Bharat",
        url: "https://www.naviqbharat.com",
        logo: "https://www.naviqbharat.com/logo.jpeg",
        telephone: "+91 92570 38713",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91 92570 38713",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "Hindi"],
          },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://www.naviqbharat.com/rto-partner#service",
        name: "NViQ RTO partner programme",
        serviceType: "VLTD dealer programme",
        provider: {
          "@id": "https://www.naviqbharat.com/#organization",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        audience: {
          "@type": "Audience",
          audienceType:
            "RTO Consultants, Auto Consultants, Commercial Fleet Dealers, Vehicle Fitness Passing Agents",
        },
        description:
          "Partner programme for RTO agents, consultants and dealers who fit AIS 140 VLTD.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.naviqbharat.com/rto-partner#faq",
        mainEntity: RTO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <PageHero
        notice={
          <Link
            href="/rto-services"
            data-track="rto_partner_customer_switch"
            className="group flex flex-col gap-1 border-l-4 border-[#0F8A4B] bg-white/[0.07] px-4 py-3 text-sm hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:flex-row sm:items-center sm:gap-3"
          >
            <span className="text-slate-200">Need RTO work done for your vehicle? This page is for agents joining NViQ.</span>
            <span className="font-bold text-white underline underline-offset-4">See our RTO services →</span>
          </Link>
        }
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Consultant Partnership" }]}
        eyebrow="Approved vendor on vlts.rajasthan.gov.in"
        title="Become a VLTD dealer with NViQ"
        highlight="VLTD dealer"
        intro="For RTO agents, consultants and dealers. You bring the vehicles that need a VLTD. We supply the device at dealer rates, and fit it at your client's yard if you need a technician."
        points={["Dealer rates", "No minimum order", "Fitting at your client's yard", "Partner app"]}
        formId="apply"
      >
        <RtoPartnerForm variant="kit" />
      </PageHero>

      {/* ADVANTAGES */}
      <Section tone="grey" labelledBy="adv-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHead
            id="adv-title"
            title="What you get"
          />
          <TickList items={ADVANTAGES} />
        </div>
      </Section>

      {/* ONBOARDING */}
      <Section tone="grey" labelledBy="onboard-title">
        <SectionHead id="onboard-title" title="How to start" />
        <Steps steps={ONBOARDING} />
      </Section>

      {/* RTO DIRECTORY */}
      <Section id="rto-directory" labelledBy="dir-title">
        <SectionHead
          id="dir-title"
          title="Apply for your state"
          sub="Search by RTO code or city."
        />
        <div className="mt-10">
          <RtoSearchSelector />
        </div>
      </Section>

      <FaqSection faqs={RTO_FAQS} title="Partner questions" showContact={false} tone="white" />

      <FinalCta
        title="Ready to grow your RTO passing business?"
        sub="Send the form and we call you back."
        primary={<AnchorButton href="#apply">Send partner application</AnchorButton>}
      />
    </KitPage>
  );
}
