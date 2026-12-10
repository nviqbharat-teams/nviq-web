// "More services" strip on the home page, under the main service tiles. Lists the
// smaller jobs the same team does (the ones the About page names), so an owner who
// came for VLTD knows they can bring their fleet, RC, permit, challan or insurance
// work too. Jobs with their own page link there; the rest open WhatsApp with the
// job already written. No prices or timings here.
import Link from "next/link";
import {
  ArrowRightLeft,
  ArrowUpRight,
  FileCheck2,
  FileText,
  IndianRupee,
  Landmark,
  MessageCircle,
  Receipt,
  Truck,
  Umbrella,
  Unlock,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whatsappHref } from "@/lib/contact";

const focus = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";

type Item = { icon: LucideIcon; title: string; hint: string; track: string } & ({ href: string } | { wa: string });

export const OTHER_SERVICES: Item[] = [
  { icon: Truck, title: "Fleet VLTD (10+ vehicles)", hint: "One visit at your yard, one invoice", href: "/vltd/fleet", track: "home_more_fleet" },
  { icon: Wrench, title: "Fitness certificate", hint: "Papers checked, VLTD fitted if needed", href: "/rto-services/fitness-certificate", track: "home_more_fitness" },
  { icon: FileCheck2, title: "Goods permit", hint: "New permit and renewal", href: "/rto-services/goods-permit", track: "home_more_permit" },
  { icon: FileText, title: "New registration", hint: "Commercial vehicle RC", href: "/rto-services/commercial-vehicle-registration", track: "home_more_registration" },
  { icon: ArrowRightLeft, title: "RC transfer", hint: "Change of owner", href: "/rto-services/rc-transfer", track: "home_more_rc_transfer" },
  { icon: Landmark, title: "NOC for other state", hint: "Moving a vehicle out of state", href: "/rto-services/noc-other-state", track: "home_more_noc" },
  { icon: Unlock, title: "Hypothecation removal", hint: "Loan closed, bank name off RC", href: "/rto-services/hypothecation-removal", track: "home_more_hypothecation" },
  { icon: IndianRupee, title: "Road tax & tax clearance", hint: "Payment and certificate", wa: "Hi NViQ, I need help with road tax / tax clearance for my vehicle.", track: "home_more_tax" },
  { icon: Receipt, title: "Challan help", hint: "Check and clear pending challans", wa: "Hi NViQ, I need help checking and clearing challans on my vehicle.", track: "home_more_challan" },
  { icon: Umbrella, title: "Insurance renewal", hint: "Policy renewal for your vehicle", wa: "Hi NViQ, I need help renewing my vehicle insurance.", track: "home_more_insurance" },
];

const row = `group flex h-full items-center gap-3 rounded-2xl border border-[#E3E7EE] bg-white px-4 py-3.5 transition-colors hover:border-[#1D5BD8]/40 hover:bg-[#F7F9FD] ${focus}`;

function Body({ item, external }: { item: Item; external: boolean }) {
  const Icon = item.icon;
  const Arrow = external ? MessageCircle : ArrowUpRight;
  return (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FE] text-[#1D5BD8]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-tight text-[#18202E] group-hover:text-[#1D5BD8]">{item.title}</span>
        <span className="mt-0.5 block text-[13px] text-slate-500">{item.hint}</span>
      </span>
      <Arrow className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1D5BD8]" aria-hidden="true" />
    </>
  );
}

export default function OtherServices() {
  return (
    <div className="mt-10 sm:mt-14">
      <h3 id="more-services-title" className="font-display text-2xl font-semibold text-[#18202E] sm:text-[28px]">
        More work we take off your hands
      </h3>
      <p className="mt-2 max-w-2xl text-slate-600">
        Fleet fitting, RTO papers, challans and insurance, handled by the same team. Send your vehicle number and the job.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {OTHER_SERVICES.map((item) => (
          <li key={item.track}>
            {"href" in item ? (
              <Link href={item.href} data-track={item.track} className={row}>
                <Body item={item} external={false} />
              </Link>
            ) : (
              <a href={whatsappHref(item.wa)} target="_blank" rel="noopener noreferrer" data-track={item.track} className={row}>
                <Body item={item} external />
                <span className="sr-only">(opens WhatsApp)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
