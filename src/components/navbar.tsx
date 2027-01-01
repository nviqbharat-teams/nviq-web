"use client";

// ONE site header for every page: logo, VLTD | RTO Services | RTO Codes | Partners | More, the language
// switch and one action button (its label follows the section: "Get price" on VLTD pages, "Send RTO inquiry"
// on RTO pages; position and style never change). Menus are state-driven: they open on hover (mouse) or
// click/Enter/Space, and close on outside click, Escape (focus goes back to the trigger), scroll and route
// change. Phones get a full-height drawer with accordions and a fixed Call / WhatsApp bar.
// Every link points at a page that exists; menus show the most-used links, the rest stay reachable from
// the section pages ("View all").
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck, BellRing, BookOpen, Briefcase, Bus, Car, ChevronDown, CircleAlert, CircleCheck, CircleHelp, ClipboardList,
  Code2, FileCheck2, FilePlus2, FileText, Fuel, Gavel, GraduationCap, Handshake, Hash, History, IndianRupee, Info,
  Landmark, LayoutGrid, Map, MapPin, Menu, MessageCircle, Phone, Pickaxe, Repeat, Route, Search, ShieldCheck, Smartphone, Truck,
  Users, Wrench, X, Zap, type LucideIcon,
} from "lucide-react";
import logoImg from "@/app/logo.jpeg";

import { useIsApp } from "@/context/is-app-context";
import { SALES_TEL_HREF } from "@/lib/contact";
import { isChromelessPath, isHindiPath, isRtoPath, languageTwinHref, pageWhatsappHref } from "@/lib/nav-context";

type NavLeaf = { href: string; label: string };
type NavGroup = { heading?: string; links: NavLeaf[] };
/** `match`: path prefixes that mark the item active. */
type NavItem = NavLeaf & { match: string[]; groups?: NavGroup[]; viewAll?: NavLeaf };

const LINKS_EN: NavItem[] = [
  {
    href: "/rto-services", label: "RTO Services", match: ["/rto-services", "/hi/rto-services", "/rto-agent"],
    groups: [
      {
        heading: "Permits",
        links: [
          { href: "/rto-services/national-permit", label: "National permit" },
          { href: "/rto-services/goods-permit", label: "Goods carriage permit" },
          { href: "/rto-services/tourist-permit", label: "All India tourist permit" },
          { href: "/rto-services/taxi-permit", label: "Taxi / cab permit" },
          { href: "/rto-services/bus-permit", label: "Bus permit" },
        ],
      },
      {
        heading: "Fitness & papers",
        links: [
          { href: "/rto-services/fitness-certificate", label: "Fitness certificate" },
          { href: "/rto-services/commercial-vehicle-registration", label: "New vehicle registration" },
          { href: "/rto-services/rc-transfer", label: "RC transfer" },
          { href: "/rto-services/noc-other-state", label: "NOC for other state" },
          { href: "/rto-services/hypothecation-removal", label: "Hypothecation removal" },
        ],
      },
      {
        heading: "Find help",
        links: [
          { href: "/rto-agent", label: "Find an RTO Agent" },
          { href: "/rto-services", label: "All RTO services" },
        ],
      },
    ],
  },
  { href: "/rto-code", label: "RTO Codes", match: ["/rto-code"] },
  {
    href: "/rto-partner", label: "Partners", match: ["/rto-partner", "/partner-badge"],
    groups: [
      {
        heading: "For RTO agents & consultants",
        links: [
          { href: "/rto-partner", label: "Partner program" },
          { href: "/rto-partner#apply", label: "Apply as a partner" },
          { href: "/partner-badge", label: "Partner badge" },
        ],
      },
    ],
  },
  {
    href: "/guides", label: "More", match: ["/guides", "/hi/guides", "/tools", "/hi/tools", "/fuel-prices", "/about", "/case-studies", "/faq", "/contact", "/services"],
    groups: [
      {
        heading: "Guides",
        links: [
          { href: "/guides", label: "Help guides" },
        ],
      },
      {
        heading: "Company",
        links: [
          { href: "/services", label: "All services" },
          { href: "/about", label: "About NViQ" },
          { href: "/case-studies", label: "Case studies" },
          { href: "/faq", label: "FAQ" },
          { href: "/contact", label: "Contact us" },
        ],
      },
    ],
  },
];

const LINKS_HI: NavItem[] = [
  {
    href: "/rto-services", label: "RTO सेवाएं", match: ["/rto-services", "/hi/rto-services", "/rto-agent"],
    groups: [
      {
        heading: "परमिट",
        links: [
          { href: "/hi/rto-services/national-permit", label: "नेशनल परमिट" },
          { href: "/hi/rto-services/goods-permit", label: "गुड्स कैरिज परमिट" },
          { href: "/hi/rto-services/tourist-permit", label: "ऑल इंडिया टूरिस्ट परमिट" },
          { href: "/hi/rto-services/taxi-permit", label: "टैक्सी / कैब परमिट" },
          { href: "/hi/rto-services/bus-permit", label: "बस परमिट" },
        ],
      },
      {
        heading: "फिटनेस और वाहन के कागज़",
        links: [
          { href: "/hi/rto-services/fitness-certificate", label: "फिटनेस सर्टिफिकेट" },
          { href: "/hi/rto-services/commercial-vehicle-registration", label: "नया वाहन रजिस्ट्रेशन" },
          { href: "/hi/rto-services/rc-transfer", label: "RC ट्रांसफर" },
          { href: "/hi/rto-services/noc-other-state", label: "दूसरे राज्य का NOC" },
          { href: "/hi/rto-services/hypothecation-removal", label: "हाइपोथिकेशन हटवाना" },
        ],
      },
      {
        heading: "मदद",
        links: [
          { href: "/rto-agent", label: "RTO एजेंट खोजें" },
          { href: "/rto-services", label: "सभी RTO सेवाएं" },
        ],
      },
    ],
  },
  { href: "/rto-code", label: "RTO कोड", match: ["/rto-code"] },
  {
    href: "/rto-partner", label: "पार्टनर", match: ["/rto-partner", "/partner-badge"],
    groups: [
      {
        heading: "RTO एजेंट और कंसल्टेंट के लिए",
        links: [
          { href: "/rto-partner", label: "पार्टनर प्रोग्राम" },
          { href: "/rto-partner#apply", label: "पार्टनर के लिए आवेदन" },
          { href: "/partner-badge", label: "पार्टनर बैज" },
        ],
      },
    ],
  },
  {
    href: "/hi/guides/vltd-kaise-lagwaye", label: "और", match: ["/guides", "/hi/guides", "/tools", "/hi/tools", "/fuel-prices", "/about", "/case-studies", "/faq", "/contact", "/services"],
    groups: [
      {
        heading: "गाइड",
        links: [
          { href: "/hi/guides/vltd-kaise-lagwaye", label: "VLTD कैसे लगवाएं" },
          { href: "/guides", label: "VLTD हेल्प गाइड" },
        ],
      },
      {
        heading: "कंपनी",
        links: [
          { href: "/services", label: "सभी सेवाएं" },
          { href: "/about", label: "NViQ के बारे में" },
          { href: "/case-studies", label: "केस स्टडी" },
          { href: "/faq", label: "सवाल-जवाब" },
          { href: "/contact", label: "संपर्क करें" },
        ],
      },
    ],
  },
];

// VLTD side only: the three-column Vehicle Services menu plus About and Contact, placed before "More".
const TAIL_EN: NavItem[] = [
  {
    href: "/vltd", label: "Vehicle Services", match: ["/vltd", "/hi/vltd", "/trucks", "/truck-passing", "/tools", "/hi/tools", "/fuel-prices", "/services"],
    groups: [
      {
        heading: "VLTD",
        links: [
          { href: "/vltd", label: "VLTD fitment & tagging" },
          { href: "/vltd#tracking", label: "Live tracking" },
          { href: "/vltd/fleet", label: "Fleet VLTD" },
          { href: "/vltd#states", label: "State & RTO" },
          { href: "/vltd", label: "View all VLTD pages" },
        ],
      },
      {
        heading: "RTO services",
        links: [
          { href: "/rto-services/fitness-certificate", label: "Fitness certificate" },
          { href: "/rto-services/national-permit", label: "National permit" },
          { href: "/rto-services/rc-transfer", label: "RC transfer" },
          { href: "/rto-services/noc-other-state", label: "NOC for other state" },
          { href: "/rto-services", label: "All RTO services" },
        ],
      },
      {
        heading: "Tools",
        links: [
          { href: "/tools/ais-140-checker", label: "VLTD check" },
          { href: "/tools/vltd-price", label: "Today's price" },
          { href: "/tools/fitness-checklist", label: "Fitness checklist" },
          { href: "/tools/challan-fine-estimator", label: "Challan estimator" },
          { href: "/fuel-prices", label: "Fuel prices" },
          { href: "/tools", label: "All free tools" },
        ],
      },
    ],
  },
  { href: "/about", label: "About", match: ["/about", "/case-studies"] },
  { href: "/contact", label: "Contact", match: ["/contact"] },
];
const TAIL_HI: NavItem[] = [
  {
    href: "/hi/vltd/rajasthan", label: "वाहन सेवाएं", match: ["/vltd", "/hi/vltd", "/trucks", "/truck-passing", "/tools", "/hi/tools", "/fuel-prices", "/services"],
    groups: [
      {
        heading: "VLTD",
        links: [
          { href: "/hi/vltd/rajasthan", label: "VLTD फिटमेंट और टैगिंग" },
          { href: "/vltd#tracking", label: "लाइव ट्रैकिंग" },
          { href: "/vltd/fleet", label: "फ्लीट VLTD" },
          { href: "/vltd#states", label: "राज्य और RTO" },
          { href: "/hi/vltd/rajasthan", label: "सभी VLTD पेज देखें" },
        ],
      },
      {
        heading: "RTO सेवाएं",
        links: [
          { href: "/hi/rto-services/fitness-certificate", label: "फिटनेस सर्टिफिकेट" },
          { href: "/hi/rto-services/national-permit", label: "नेशनल परमिट" },
          { href: "/hi/rto-services/rc-transfer", label: "RC ट्रांसफर" },
          { href: "/hi/rto-services/noc-other-state", label: "दूसरे राज्य का NOC" },
          { href: "/rto-services", label: "सभी RTO सेवाएं" },
        ],
      },
      {
        heading: "टूल",
        links: [
          { href: "/tools/ais-140-checker", label: "VLTD जांच" },
          { href: "/tools/vltd-price", label: "आज का रेट" },
          { href: "/tools/fitness-checklist", label: "फिटनेस चेकलिस्ट" },
          { href: "/tools/challan-fine-estimator", label: "चालान अनुमान" },
          { href: "/fuel-prices", label: "ईंधन के दाम" },
          { href: "/tools", label: "सभी मुफ्त टूल" },
        ],
      },
    ],
  },
  { href: "/about", label: "हमारे बारे में", match: ["/about", "/case-studies"] },
  { href: "/contact", label: "संपर्क", match: ["/contact"] },
];

// Icon for a menu link, picked from its path so the menu data above stays plain.
const ICONS: [RegExp, LucideIcon][] = [
  [/^\/vltd\/vehicle\/(school-bus|private-bus|tourist-bus)/, Bus],
  [/^\/vltd\/vehicle\/(taxi|app-cab|private-as-taxi)/, Car],
  [/^\/vltd\/vehicle\/maxi-cab/, Users],
  [/^\/vltd\/vehicle\/(national-permit-truck)/, Truck],
  [/^\/vltd\/vehicle\/mining-truck/, Pickaxe],
  [/^\/vltd\/vehicle\/pre-2019-psv/, History],
  [/^\/vltd\/vehicle\/ev-permit-exempt/, Zap],
  [/^\/vltd#tracking/, MapPin],
  [/^\/vltd#states/, Map],
  [/^\/vltd\/fleet|^\/trucks/, Truck],
  [/^\/truck-passing/, Route],
  [/^\/hi\/vltd|^\/vltd/, ShieldCheck],
  [/ais-140-checker/, CircleCheck],
  [/panic-button/, BellRing],
  [/vltd-price/, IndianRupee],
  [/fitness-checklist/, ClipboardList],
  [/challan/, Gavel],
  [/vltd-not-showing|vltd-kaise/, CircleAlert],
  [/^\/(hi\/)?guides/, BookOpen],
  [/^\/tools/, Wrench],
  [/fitness-certificate/, FileCheck2],
  [/goods-permit/, FileText],
  [/commercial-vehicle-registration/, FilePlus2],
  [/rc-transfer|noc-other-state/, Repeat],
  [/hypothecation/, Landmark],
  [/^\/(hi\/)?rto-services/, FileCheck2],
  [/^\/services/, LayoutGrid],
  [/^\/rto-partner/, Handshake],
  [/^\/(hi\/)?rto-services$/, LayoutGrid],
  [/national-permit|tourist-permit|taxi-permit|bus-permit/, FileText],
  [/^\/partner-badge/, BadgeCheck],
  [/^\/fuel-prices/, Fuel],
  [/^\/rto-code/, Hash],
  [/^\/rto-agent/, Search],
  [/^\/about/, Info],
  [/^\/case-studies/, Briefcase],
  [/^\/faq/, CircleHelp],
  [/^\/contact/, Phone],
];
function ItemIcon({ link }: { link: NavLeaf }) {
  return (
    <span className="flex size-7 flex-none items-center justify-center rounded-md bg-brand-50 text-brand-700 transition-colors group-hover/item:bg-brand-600 group-hover/item:text-white">
      {React.createElement(iconFor(link), { className: "size-4", "aria-hidden": true })}
    </span>
  );
}
function iconFor(l: NavLeaf): LucideIcon {
  // API and Schools Specific both go to /contact, so tell them apart by label.
  if (l.label === "API") return Code2;
  if (/School|स्कूल/.test(l.label) && l.href === "/contact") return GraduationCap;
  if (/Tracking|ट्रैकिंग/.test(l.label) && l.href === "/contact") return Smartphone;
  return ICONS.find(([re]) => re.test(l.href))?.[1] ?? ShieldCheck;
}

interface NavbarProps {
  /** Whether the navbar should be fixed to the top (default: true) */
  fixed?: boolean;
}

export default function Navbar({ fixed = true }: NavbarProps) {
  const pathname = usePathname();
  const isApp = useIsApp();
  const [menuOpen, setMenuOpen] = useState(false);
  // Desktop dropdown that is open (by label), and the mobile accordion that is open (null = follow the active page).
  const [open, setOpen] = useState<string | null>(null);
  const [openAcc, setOpenAcc] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverAt = useRef(0); // a click right after a hover-open must not close the menu again

  // Close everything on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpenAcc(null);
    setOpen(null);
  }

  // Dropdowns: close on outside press, Escape (focus returns to the trigger) and page scroll.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      navRef.current?.querySelector<HTMLElement>(`[data-menu="${open}"]`)?.focus();
    };
    const onScroll = () => setOpen(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  // Mobile drawer: lock page scroll, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const hoverOpen = useCallback((label: string, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverAt.current = Date.now();
    setOpen(label);
  }, []);
  const hoverClose = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(null), 150);
  }, []);

  const isHindi = isHindiPath(pathname);
  const rto = isRtoPath(pathname) || /^\/(hi\/)?(rto-code|partner-badge)(\/|$)/.test(pathname);
    const allLinks = isHindi ? LINKS_HI : LINKS_EN;
  // RTO pages: the mirror image, so the VLTD item is left out.
  // VLTD side: Vehicle Services, About, Contact, More. RTO side: only RTO Services, RTO Codes, Partners.
  const tail = isHindi ? TAIL_HI : TAIL_EN;
  const links = rto
    ? allLinks.filter((l) => /^\/rto-/.test(l.href))
    : [...tail, ...allLinks.filter((l) => l.href.includes("/guides"))];
  const isActive = (l: NavLeaf) => {
    const p = l.href.split("#")[0];
    return pathname === p;
  };
  const itemActive = (l: NavItem) => l.match.some((m) => pathname === m || pathname.startsWith(m + "/"));
  const activeLabel = links.find(itemActive)?.label;
  const langHref = languageTwinHref(pathname);
  const wa = pageWhatsappHref(pathname, isHindi);

  // One button, same place and style everywhere. It jumps to the other business: RTO work from VLTD pages, VLTD from RTO pages.
  const ctaLabel = rto ? (isHindi ? "VLTD चाहिए?" : "Want VLTD?") : isHindi ? "RTO का काम चाहिए?" : "Want RTO work?";
  const ctaFallback = rto ? (isHindi ? "/hi" : "/") : "/rto-services";
  const onCta = () => setMenuOpen(false);
  const ctaClass =
    "min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-brand-600 px-4 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";
  const tagline = !rto ? (isHindi ? "VLTD और GPS ट्रैकिंग" : "VLTD & vehicle tracking") : isHindi ? "RTO सेवाएं" : "RTO services";

  if (isApp || pathname.startsWith("/live/") || isChromelessPath(pathname)) return null;

  const linkCls = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${active ? "bg-brand-50 text-brand-700" : "text-navy-900 hover:bg-surface"}`;
  const accOpen = (l: NavItem) => (openAcc ?? activeLabel) === l.label;

  return (
    <div data-app-hide="true" className={pathname === "/contact" ? "hidden md:block" : undefined}>
      <div className={fixed ? "fixed left-0 right-0 top-0 z-50 flex flex-col" : "relative z-50 flex w-full flex-col"}>
        <header className="relative border-b border-line bg-white">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-2">
              <Link href={isHindi ? "/hi" : "/"} className="flex flex-shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-brand-600">
                <Image src={logoImg} alt="NViQ Bharat logo" width={44} height={44} className="h-11 w-11 flex-none object-contain" priority suppressHydrationWarning />
                <span className="flex flex-col leading-none">
                  <span className="text-xl font-black tracking-tight text-navy-900">
                    NV<span className="text-brand-600">i</span>Q
                  </span>
                  <span className="mt-1 hidden items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-success-700 min-[360px]:flex">{tagline}</span>
                </span>
              </Link>

              {/* Desktop */}
              <nav ref={navRef} className="hidden h-full items-center gap-1 lg:flex" aria-label="Main navigation">
                {links.map((l) =>
                  l.groups ? (
                    <div key={l.label} className="flex h-full items-center" onPointerEnter={(e) => hoverOpen(l.label, e)} onPointerLeave={hoverClose}>
                      <button
                        type="button"
                        data-menu={l.label}
                        aria-haspopup="true"
                        aria-expanded={open === l.label}
                        aria-controls={`menu-${l.label}`}
                        onClick={() => setOpen((cur) => (cur === l.label && Date.now() - hoverAt.current > 500 ? null : l.label))}
                        className={`${linkCls(itemActive(l))} gap-1`}
                      >
                        {l.label}
                        <ChevronDown className={`size-4 transition-transform ${open === l.label ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                      <div id={`menu-${l.label}`} hidden={open !== l.label} className="absolute inset-x-4 top-full z-50 pt-1 sm:inset-x-6 lg:inset-x-8">
                        <div className="mx-auto w-fit max-w-full overflow-y-auto rounded-xl border border-line bg-white p-3 shadow-lg" style={{ maxHeight: "calc(100dvh - 5rem)" }}>
                          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                            {l.groups.map((g) => (
                              <div key={g.heading} className="w-64 min-w-0">
                                {g.heading && <p className="px-3 pb-1 pt-1 text-sm font-bold text-slate-600">{g.heading}</p>}
                                {g.links.map((c) => (
                                  <Link key={c.label} href={c.href} onClick={() => setOpen(null)} className="group/item flex min-h-10 items-center gap-2.5 rounded-lg px-2 py-1 text-sm font-semibold leading-snug text-navy-900 hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand-600">
                                    <ItemIcon link={c} />
                                    {c.label}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </div>
                          {l.viewAll && (
                            <div className="mt-2 border-t border-line pt-2 text-center">
                              <Link href={l.viewAll.href} onClick={() => setOpen(null)} className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-bold text-brand-700 hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand-600">
                                {l.viewAll.label}
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link key={l.href} href={l.href} aria-current={isActive(l) ? "page" : undefined} className={linkCls(itemActive(l))}>
                      {l.label}
                    </Link>
                  ),
                )}
              </nav>

              <div className="flex items-center gap-2">
                <Link
                  href={langHref}
                  hrefLang={isHindi ? "en" : "hi"}
                  aria-label={isHindi ? "Switch to English" : "हिंदी में देखें"}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-sm font-bold text-navy-900 hover:border-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  {isHindi ? "English" : "हिंदी"}
                </Link>
                <Link href={ctaFallback} onClick={onCta} className={`${ctaClass} hidden lg:inline-flex`}>
                  {ctaLabel}
                </Link>
                <button
                  type="button"
                  className="flex size-11 items-center justify-center rounded-lg text-navy-900 hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand-600 lg:hidden"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMenuOpen((o) => !o)}
                >
                  {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile drawer: full height under the header, accordions, fixed Call / WhatsApp bar */}
        {menuOpen && (
          <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col bg-white lg:hidden">
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-3">
              <div className="flex flex-col gap-1">
                {links.map((l) =>
                  l.groups ? (
                    <div key={l.label}>
                      <button
                        type="button"
                        aria-expanded={accOpen(l)}
                        aria-controls={`acc-${l.label}`}
                        onClick={() => setOpenAcc(accOpen(l) ? "" : l.label)}
                        className={`${linkCls(itemActive(l))} w-full justify-between gap-2`}
                      >
                        {l.label}
                        <ChevronDown className={`size-4 transition-transform ${accOpen(l) ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                      <div id={`acc-${l.label}`} hidden={!accOpen(l)} className="flex flex-col gap-1 pb-2">
                        {l.groups.map((g) => (
                          <div key={g.heading} className="flex flex-col gap-1">
                            {g.heading && <span className="px-3 pt-2 text-sm font-bold text-slate-600">{g.heading}</span>}
                            {g.links.map((c) => (
                              <Link key={c.label} href={c.href} onClick={() => setMenuOpen(false)} className={`${linkCls(false)} gap-2.5 pl-4 text-sm`}>
                                <ItemIcon link={c} />
                                {c.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                        {l.viewAll && (
                          <Link href={l.viewAll.href} onClick={() => setMenuOpen(false)} className={`${linkCls(false)} pl-4 text-sm font-bold text-brand-700`}>
                            {l.viewAll.label}
                          </Link>
                        )}
                      </div>
                    </div>
                  ) : (
                    <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} aria-current={isActive(l) ? "page" : undefined} className={linkCls(itemActive(l))}>
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
              <Link href={ctaFallback} onClick={onCta} className={`${ctaClass} mt-4 flex w-full`}>
                {ctaLabel}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-line bg-white p-2" style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}>
              <a href={SALES_TEL_HREF} data-track="drawer_call" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy-900 text-sm font-bold text-white">
                <Phone className="size-5" aria-hidden="true" />
                {isHindi ? "कॉल करें" : "Call"}
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" data-track="drawer_whatsapp" className="flex min-h-12 items-center justify-center gap-2 rounded-lg text-sm font-bold text-emerald-700 ring-1 ring-inset ring-emerald-600">
                <MessageCircle className="size-5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
