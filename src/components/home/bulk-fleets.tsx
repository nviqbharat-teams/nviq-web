// "For fleets and organisations" on the home page: the bulk buyers the About page
// names (corporates, multi-fleet operators, logistics companies, schools). Each
// buyer links to the page that fits them, and the panel lists what a fleet gets on
// top of the single-vehicle fitting (from the About page's fleet list and the
// /vltd/fleet page). Fleet price is on request: no numbers here.
import Link from "next/link";
import { ArrowRight, Building2, Check, MessageCircle, School, Truck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHead, { CTA_CLASS } from "@/components/home/section-head";
import { whatsappHref } from "@/lib/contact";

const focus = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";

const BUYERS: { icon: LucideIcon; title: string; desc: string; href: string; track: string }[] = [
  { icon: Building2, title: "Corporate organizations", desc: "Staff transport, business vehicles and vehicles spread across branches.", href: "/vltd/fleet", track: "home_bulk_corporate" },
  { icon: Users, title: "Multi-fleet operators", desc: "Transporters and bus or cab operators with vehicles in many places.", href: "/vltd/fleet", track: "home_bulk_operators" },
  { icon: Truck, title: "Logistics and transport", desc: "See every truck, every route and every driver from one screen.", href: "/vltd/vehicle/national-permit-truck", track: "home_bulk_logistics" },
  { icon: School, title: "Schools and institutions", desc: "School buses and vans tracked for safety and kept ready for fitness.", href: "/vltd/vehicle/school-bus", track: "home_bulk_schools" },
];

const FLEET_GETS = [
  "One visit at your yard or depot, one invoice",
  "All vehicles tagged on Vahan in a batch",
  "Price per vehicle drops as the fleet grows",
  "All vehicles on one live map",
  "Driver behaviour and overspeed reports",
  "Trip, utilization and productivity reports",
  "Fitness and permit dates planned so no trip is lost",
  "ERP / API integration on request",
];

const WA_BULK = whatsappHref("Hi NViQ, I need AIS 140 VLTD for a fleet. Number of vehicles: ___. Please share the fleet price.");

export default function BulkFleets() {
  return (
    <section className="bg-[#F2F4F7] py-16 sm:py-24" aria-labelledby="bulk-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          id="bulk-title"
          eyebrow="Bulk and fleet orders"
          title="Running 10 vehicles or 500? One team for all of them."
          sub="For companies, transporters, logistics firms and schools with more than a few vehicles."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {BUYERS.map(({ icon: Icon, title, desc, href, track }) => (
              <li key={track} className="flex">
                <Link
                  href={href}
                  data-track={track}
                  className={`group flex flex-1 flex-col rounded-3xl border border-[#E3E7EE] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_18px_40px_-20px_rgba(24,32,46,0.45)] motion-reduce:transition-none ${focus}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFFC] text-[#1D5BD8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-[#18202E] group-hover:text-[#1D5BD8]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#1D5BD8]">
                    See how it works
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col rounded-3xl bg-[#18202E] p-6 text-white sm:p-8">
            <h3 className="font-display text-2xl font-semibold">What a fleet gets</h3>
            <ul className="mt-5 space-y-3">
              {FLEET_GETS.map((g) => (
                <li key={g} className="flex items-start gap-2.5 text-[15px] text-slate-200">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC83D]" aria-hidden="true" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3 pt-8">
              <a
                href={WA_BULK}
                target="_blank"
                rel="noopener noreferrer"
                data-track="home_bulk_whatsapp"
                className={`${CTA_CLASS} w-full`}
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Get fleet price on WhatsApp
              </a>
              <Link
                href="/vltd/fleet"
                data-track="home_bulk_fleet_page"
                className={`group inline-flex h-12 w-full items-center justify-center gap-2 border border-white/30 px-6 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10 motion-reduce:transition-none ${focus}`}
              >
                Send your vehicle list
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
