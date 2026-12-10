import type { Metadata } from "next";
import Link from "next/link";
import { Barlow_Semi_Condensed } from "next/font/google";
import {
  ArrowRight,
  ArrowRightLeft,
  BadgeCheck,
  Building2,
  Check,
  FileText,
  Landmark,
  MapPinned,
  Receipt,
  Route,
  School,
  ShieldCheck,
  Truck,
  Umbrella,
  Users,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About NViQ Bharat — Vehicle Intelligence & Compliance Management Platform",
  description:
    "NViQ Bharat brings vehicle intelligence, fleet management and digital RTO compliance services together on one platform for corporates, multi-fleet operators, logistics companies and schools across India.",
};

const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-face",
});

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const h2 = "font-display text-3xl font-semibold leading-[1.1] sm:text-[44px]";

const intelligence = [
  "Real-time VLTD tracking",
  "Route history and trip playback",
  "Live vehicle monitoring",
  "Route deviation and overspeed alerts",
  "Vehicle movement and activity reports",
  "Theft protection and smart notifications",
];

const fleet = [
  "Centralized fleet monitoring",
  "Driver behaviour and performance monitoring",
  "Vehicle utilization insights",
  "Trip and operational expense monitoring",
  "Fleet productivity reports",
  "Customized tracking and ERP/API integration",
];

// href: the page for that work; wa: no page yet, so it opens WhatsApp with the job written.
const compliance: { icon: LucideIcon; title: string; desc: string; href?: string; wa?: string }[] = [
  { icon: FileText, title: "Registration & RC Services", desc: "Assistance with new registration, RC updates, ownership transfer and duplicate RC.", href: "/rto-services" },
  { icon: Landmark, title: "Tax & Permit Management", desc: "Road tax payments, tax clearance certificates, permit applications and renewals.", href: "/services/road-tax-clearance" },
  { icon: ArrowRightLeft, title: "NOC & Vehicle Transfer", desc: "Coordination for NOC and inter-state vehicle transfer processes.", href: "/rto-services/noc-other-state" },
  { icon: Wrench, title: "Fitness & Certification", desc: "Assistance with vehicle fitness procedures and applicable certifications.", href: "/rto-services/fitness-certificate" },
  { icon: Receipt, title: "Challan Management", desc: "Challan status checks, payment coordination and pending challan assistance.", href: "/services/challan-help" },
  { icon: Umbrella, title: "Insurance Services", desc: "Insurance renewal coordination and policy-related assistance.", href: "/services/insurance-renewal" },
  { icon: ShieldCheck, title: "AIS-140 / VLTD Compliance", desc: "Approved tracking devices, installation coordination, certification and compliance support.", href: "/vltd" },
  { icon: BadgeCheck, title: "Digital Documentation", desc: "Online document collection, application coordination, service tracking and digital delivery of available documents.", href: "/rto-services" },
];

const audiences: { icon: LucideIcon; title: string; desc: string; href: string }[] = [
  { icon: Building2, title: "Corporate Organizations", desc: "Companies managing employee transportation, business vehicles, logistics and distributed vehicle operations.", href: "/vltd/fleet" },
  { icon: Users, title: "Multi-Fleet Operators", desc: "Transporters, fleet management companies and commercial vehicle operators managing vehicles across multiple locations.", href: "/vltd/fleet" },
  { icon: Truck, title: "Logistics & Transportation Companies", desc: "Businesses looking for better vehicle visibility, driver monitoring, route optimization and operational control.", href: "/vltd/vehicle/national-permit-truck" },
  { icon: School, title: "Schools & Institutional Fleets", desc: "Educational institutions seeking better school transportation monitoring, vehicle safety and compliance management.", href: "/vltd/vehicle/school-bus" },
];

const reasons = [
  "More than VLTD tracking – complete vehicle intelligence",
  "Integrated fleet monitoring and management",
  "Digital-first vehicle compliance services",
  "Reduced paperwork and unnecessary physical visits",
  "Centralized vehicle and documentation management",
  "Better operational visibility and business insights",
  "Scalable solutions for growing fleets",
  "Dedicated customer support and service coordination",
  "Pan-India business vision and service network",
];

function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2.5 text-[15px] ${dark ? "text-slate-200" : "text-slate-700"}`}>
          <Check className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-[#FFC83D]" : "text-[#1D5BD8]"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* Flat illustrations in the same style as the home page drawings */
function TrackingArt() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full max-w-[400px]" aria-hidden="true">
      <rect x="20" y="14" width="280" height="152" fill="#FFFFFF" stroke="#D3DBE8" strokeWidth="2" />
      {/* map blocks */}
      <g fill="#F2F4F7">
        <rect x="34" y="28" width="70" height="40" />
        <rect x="116" y="28" width="56" height="40" />
        <rect x="184" y="28" width="102" height="40" />
        <rect x="34" y="82" width="46" height="70" />
        <rect x="92" y="82" width="80" height="30" />
        <rect x="92" y="124" width="80" height="28" />
        <rect x="184" y="82" width="50" height="70" />
        <rect x="246" y="82" width="40" height="70" />
      </g>
      <rect x="184" y="28" width="102" height="40" fill="#DDEFE3" />
      {/* route */}
      <path d="M60 140 V75 H178 V40 H262" fill="none" stroke="#1D5BD8" strokeWidth="5" strokeLinejoin="round" />
      {/* vehicle */}
      <rect x="50" y="128" width="20" height="26" rx="5" fill="#18202E" />
      <rect x="54" y="132" width="12" height="7" rx="2" fill="#BFD3FA" />
      {/* destination pin */}
      <path d="M262 46 c-9 -11 -13 -17 -13 -23 a13 13 0 0 1 26 0 c0 6 -4 12 -13 23z" fill="#1D5BD8" />
      <circle cx="262" cy="23" r="5" fill="#FFFFFF" />
      {/* alert chip */}
      <rect x="194" y="112" width="96" height="30" rx="6" fill="#18202E" />
      <circle cx="210" cy="127" r="6" fill="#E5484D" />
      <rect x="222" y="120" width="56" height="5" rx="2.5" fill="#FFC83D" />
      <rect x="222" y="130" width="38" height="4" rx="2" fill="#5B6478" />
    </svg>
  );
}

function FleetArt() {
  const rows = [
    { y: 34, dot: "#34D399" },
    { y: 76, dot: "#34D399" },
    { y: 118, dot: "#F5A524" },
  ];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full max-w-[400px]" aria-hidden="true">
      {/* vehicle list */}
      <rect x="16" y="20" width="150" height="140" fill="#FFFFFF" stroke="#D3DBE8" strokeWidth="2" />
      {rows.map(({ y, dot }) => (
        <g key={y}>
          {/* truck */}
          <rect x="28" y={y + 4} width="22" height="16" rx="2" fill="#1D5BD8" />
          <rect x="50" y={y + 9} width="10" height="11" rx="2" fill="#18202E" />
          <circle cx="35" cy={y + 22} r="3.5" fill="#18202E" />
          <circle cx="54" cy={y + 22} r="3.5" fill="#18202E" />
          {/* number plate */}
          <rect x="70" y={y + 5} width="52" height="14" rx="2" fill="#FFC83D" stroke="#18202E" strokeWidth="1.5" />
          <rect x="76" y={y + 10.5} width="40" height="3" rx="1.5" fill="#18202E" />
          <circle cx="146" cy={y + 12} r="6" fill={dot} />
        </g>
      ))}
      {/* report card */}
      <rect x="180" y="20" width="124" height="140" fill="#18202E" />
      <rect x="194" y="34" width="54" height="6" rx="3" fill="#FFC83D" />
      <rect x="194" y="46" width="34" height="4" rx="2" fill="#5B6478" />
      <g fill="#60A5FA">
        <rect x="196" y="112" width="14" height="32" />
        <rect x="218" y="96" width="14" height="48" />
        <rect x="240" y="104" width="14" height="40" />
      </g>
      <rect x="262" y="76" width="14" height="68" fill="#34D399" />
      <rect x="192" y="146" width="98" height="2" fill="#5B6478" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <div className={`${display.variable} bg-white text-[#18202E]`}>
      {/* HERO: tagline on the left, intro and service links on the right, then a strip of road */}
      <section className="relative overflow-hidden bg-[#EEF2F8]">
        <div className={`${wrap} grid gap-8 pb-12 pt-24 sm:pt-28 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:pb-16 lg:pt-32`}>
          <div>
            <span className="inline-flex items-center gap-2.5 border-2 border-[#18202E] bg-[#FFC83D] py-1 pl-1 pr-4 font-display text-lg font-bold tracking-[0.08em] text-[#18202E]">
              <span className="bg-[#1D5BD8] px-1.5 text-xs leading-6 tracking-normal text-white">IND</span>
              NViQ BHARAT
            </span>
            <h1 className="mt-6 font-display text-[56px] font-bold leading-[0.95] text-[#18202E] sm:text-7xl lg:text-[88px]">
              Drive with data.
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug text-[#1D5BD8] sm:text-[28px]">
              Vehicle Intelligence &amp; Compliance Management Platform
            </p>
          </div>
          <div className="lg:border-l-4 lg:border-[#1D5BD8] lg:pl-8">
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              NViQ Bharat Technology Pvt. Ltd. is a technology-driven company focused on transforming the way
              businesses manage vehicles, fleets and regulatory compliance.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="What we do">
              {[
                { icon: MapPinned, label: "VLTD tracking" },
                { icon: Route, label: "Fleet management" },
                { icon: ShieldCheck, label: "RTO & compliance" },
              ].map(({ icon: Icon, label }) => (
                <li key={label}>
                  <a
                    href="#what-title"
                    className="inline-flex items-center gap-2 border border-[#D3DBE8] bg-white px-3.5 py-2 text-sm font-semibold text-[#18202E] transition-colors hover:border-[#1D5BD8] hover:text-[#1D5BD8]"
                  >
                    <Icon className="h-4 w-4 text-[#1D5BD8]" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* road strip */}
        <div className="relative h-12 bg-[#18202E] sm:h-14" aria-hidden="true">
          <div
            className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2"
            style={{ backgroundImage: "repeating-linear-gradient(to right, #FFC83D 0 56px, transparent 56px 112px)" }}
          />
        </div>
      </section>

      {/* ABOUT US */}
      <section className="py-16 sm:py-24" aria-labelledby="about-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="about-title" className={h2}>About us</h2>
            <p className="mt-5 border-l-4 border-[#1D5BD8] pl-5 font-display text-2xl font-medium leading-snug text-[#18202E]">
              At NViQ, we believe vehicle technology should not just tell businesses where their vehicles are; it should help them manage
              their entire vehicle ecosystem more intelligently.
            </p>
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
            <p>
              We bring together <strong className="text-[#18202E]">Vehicle Intelligence</strong>,{" "}
              <strong className="text-[#18202E]">Fleet Management</strong> and{" "}
              <strong className="text-[#18202E]">Digital Compliance Services</strong> on one integrated platform, helping
              corporate organizations, enterprises and multi-fleet operators simplify their transportation operations.
            </p>
            <p>
              Our solutions go beyond conventional VLTD tracking. We combine real-time vehicle monitoring, driver
              performance insights, fleet operations, vehicle safety and compliance management to give businesses
              greater visibility, control and operational efficiency.
            </p>
            <p>
              Alongside fleet technology, we are building a digital ecosystem to simplify vehicle-related RTO services.
              From vehicle documentation, tax and permit management to registration-related services, NOC, challan
              assistance, insurance coordination and AIS-140 / VLTD compliance, our objective is to bring traditionally
              offline processes online.
            </p>
            <p>
              By connecting customers, digital systems and our RTO service network, we aim to minimize paperwork,
              eliminate unnecessary physical visits and manage vehicle-related services remotely, wherever government
              procedures permit.
            </p>
            <p className="font-semibold text-[#18202E]">
              Our mission is to make vehicle management smarter, compliance simpler and transportation operations more
              efficient across India.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-[#F2F4F7] py-16 sm:py-20" aria-labelledby="who-title">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
          <h2 id="who-title" className={h2}>Who we are</h2>
          <div className="space-y-4 text-[17px] leading-relaxed text-slate-600">
            <p className="font-display text-2xl font-medium leading-snug text-[#18202E]">
              We are a Vehicle Intelligence and Compliance Management company focused on building a connected digital
              ecosystem for the transportation industry.
            </p>
            <p>
              We combine VLTD tracking technology, fleet intelligence, operational management and digital RTO service coordination
              to help businesses manage their vehicles through a more transparent, efficient and technology-driven
              approach.
            </p>
            <p>
              Our focus is on simplifying complex vehicle operations and bringing essential services together under one
              platform.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-16 sm:py-24" aria-labelledby="what-title">
        <div className={wrap}>
          <h2 id="what-title" className={h2}>What we do</h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Three services, one platform: see your vehicles, run your fleet, and keep every vehicle compliant.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {[
              {
                icon: MapPinned,
                title: "Vehicle Intelligence & VLTD Tracking",
                lead: "We provide technology-driven vehicle monitoring and tracking solutions that deliver real-time visibility and actionable insights.",
                items: intelligence,
                href: "/vltd#tracking",
                cta: "See live tracking on your VLTD",
                art: <TrackingArt />,
              },
              {
                icon: Route,
                title: "Fleet Management & Business Intelligence",
                lead: "We help corporate organizations and multi-fleet operators improve operational control and fleet productivity.",
                items: fleet,
                href: "/vltd/fleet",
                cta: "See fleet VLTD for 10+ vehicles",
                art: <FleetArt />,
              },
            ].map(({ icon: Icon, title, lead, items, art, href, cta }) => (
              <article key={title} className="flex flex-col overflow-hidden rounded-3xl border border-[#E3E7EE] bg-white">
                <div className="flex h-52 items-center justify-center bg-[#E8EFFC] px-6 sm:h-60">{art}</div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D5BD8] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold leading-tight">{title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{lead}</p>
                  <div className="mt-6 border-t border-[#E3E7EE] pt-6">
                    <CheckList items={items} />
                  </div>
                  <Link href={href} className="mt-6 inline-flex items-center gap-1.5 self-start font-semibold text-[#1D5BD8] underline-offset-4 hover:underline">
                    {cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Compliance: the widest service, given the full width and the dark surface */}
          <article className="mt-5 overflow-hidden rounded-3xl bg-[#18202E] p-6 text-white sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC83D] text-[#18202E]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Digital Compliance &amp; RTO Services
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                  We aim to digitize the traditional RTO service ecosystem by bringing vehicle-related government
                  services and documentation processes online.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  Our objective is to provide customers with a single point of contact for managing their vehicle
                  compliance and RTO service requirements without repeatedly visiting RTO offices.
                </p>
                <p className="mt-6 border-l-4 border-[#FFC83D] pl-4 text-[15px] leading-relaxed text-white">
                  Through our digital platform and service network, we aim to make vehicle-related compliance more
                  accessible, transparent and convenient.
                </p>
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-[#FFC83D]">Our service ecosystem includes</h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {compliance.map(({ icon: Icon, title, desc, href, wa }) => {
                    const inner = (
                      <>
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-5 w-5 shrink-0 text-[#FFC83D]" aria-hidden="true" />
                          <span className="font-semibold group-hover:underline group-hover:underline-offset-4">{title}</span>
                          <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-white/40 group-hover:text-[#FFC83D]" aria-hidden="true" />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
                      </>
                    );
                    const card = "group block h-full rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFC83D]";
                    return (
                      <li key={title}>
                        {href ? (
                          <Link href={href} className={card}>{inner}</Link>
                        ) : (
                          <a href={whatsappHref(wa!)} target="_blank" rel="noopener noreferrer" className={card}>
                            {inner}
                            <span className="sr-only">(opens WhatsApp)</span>
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="bg-[#F2F4F7] py-16 sm:py-24" aria-labelledby="serve-title">
        <div className={wrap}>
          <h2 id="serve-title" className={h2}>Who we serve</h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Our primary focus is on businesses and organizations managing multiple vehicles.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map(({ icon: Icon, title, desc, href }) => (
              <li key={title} className="flex">
                <Link
                  href={href}
                  className="group flex flex-1 flex-col rounded-3xl border border-[#E3E7EE] bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(24,32,46,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD8]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFFC] text-[#1D5BD8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-tight group-hover:text-[#1D5BD8]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#1D5BD8]">
                    See fleet VLTD
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-slate-600">
            Have 10 or more vehicles?{" "}
            <Link href="/vltd/fleet" className="font-semibold text-[#1D5BD8] underline underline-offset-4">
              Send your vehicle list for a fleet price
            </Link>
            .
          </p>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-16 sm:py-24" aria-labelledby="why-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-20`}>
          <div>
            <h2 id="why-title" className={h2}>Why choose NViQ?</h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Tracking, fleet operations and compliance with one team and one platform.
            </p>
          </div>
          <ul className="grid border-t border-[#D9DEE6] sm:grid-cols-2 sm:gap-x-10">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 border-b border-[#D9DEE6] py-5 font-medium">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1D5BD8] text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#1D5BD8] py-16 text-white sm:py-24" aria-label="Vision and mission">
        <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFC83D]">Our corporate vision</h2>
            <p className="mt-4 font-display text-2xl font-medium leading-snug sm:text-[28px]">
              To become India&apos;s most trusted Vehicle Intelligence &amp; Compliance Management Platform, transforming
              the way businesses track, manage and operate their fleets while making vehicle-related compliance and RTO
              services simpler, smarter and digitally accessible.
            </p>
          </div>
          <div className="md:border-l md:border-white/25 md:pl-16">
            <h2 className="font-display text-2xl font-semibold text-[#FFC83D]">Our corporate mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-blue-50">
              To empower corporate organizations and multi-fleet operators with intelligent VLTD tracking, fleet
              management and end-to-end digital compliance solutions. We aim to improve operational efficiency, optimize
              costs, enhance vehicle safety and simplify regulatory processes through reliable, connected and data-driven
              technology.
            </p>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-16 sm:py-24" aria-labelledby="philosophy-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
          <h2 id="philosophy-title" className={h2}>Our philosophy</h2>
          <div>
            <blockquote className="font-display text-3xl font-semibold leading-[1.15] sm:text-[40px]">
              Every vehicle generates valuable data, and every vehicle-related process has the potential to become
              simpler through technology.
            </blockquote>
            <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-slate-600">
              <p>
                Our philosophy is to move beyond traditional VLTD tracking and create a connected ecosystem where
                fleet operations, vehicle intelligence and compliance services work together.
              </p>
              <p>
                We want businesses to spend less time managing paperwork, coordinating with multiple service providers
                and following up on vehicle-related processes, and more time focusing on growth and productivity.
              </p>
              <p>
                Through technology, data and a connected service network, we are working towards a smarter, more
                transparent and efficient transportation ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="pb-16 sm:pb-24" aria-label="Company details">
        <div className={wrap}>
          <dl className="grid overflow-hidden rounded-3xl border border-[#E3E7EE] bg-[#F2F4F7] sm:grid-cols-3">
            <div className="p-6 sm:p-8">
              <dt className="text-sm text-slate-500">Corporate Identity Number (CIN)</dt>
              <dd className="mt-1 font-display text-xl font-semibold tracking-wide">U62099RJ2026PTC113523</dd>
            </div>
            <div className="border-t border-[#E3E7EE] p-6 sm:border-l sm:border-t-0 sm:p-8">
              <dt className="text-sm text-slate-500">Registered address</dt>
              <dd className="mt-1">
                <address className="not-italic text-[15px] font-medium leading-relaxed">
                  NViQ Bharat Technology Pvt. Ltd.<br />
                  320, 3rd floor, Wonder Mall, Company Bagh Road,<br />
                  Katla, Sector 7, Alwar, Rajasthan 301001
                </address>
              </dd>
            </div>
            <div className="border-t border-[#E3E7EE] p-6 sm:border-l sm:border-t-0 sm:p-8">
              <dt className="text-sm text-slate-500">Talk to us</dt>
              <dd className="mt-1 text-[15px] font-medium">
                Phone numbers and the inquiry form are on our{" "}
                <Link href="/contact" className="font-semibold text-[#1D5BD8] underline-offset-4 hover:underline">
                  contact page
                </Link>
                .
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* CLOSING: the brand line on number-plate yellow, so it stands apart from the dark footer */}
      <section className="bg-[#FFC83D] py-16 text-[#18202E] sm:py-20">
        <div className={`${wrap} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between`}>
          <div>
            <p className="font-display text-xl font-semibold">NViQ Bharat. Drive with data.</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.05] sm:text-6xl">
              Smarter Fleets. Simplified Compliance. Better Business.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center self-start bg-[#18202E] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#2A3352] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18202E] lg:self-auto"
          >
            Send an inquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
