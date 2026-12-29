"use client";

// Site header. Only: logo, VLTD Fitment, Permit, language switch and ONE action button.
// Everything else (RTO services, tools, guides, partner, about, contact) lives in the footer
// and in the page content, so the header stays simple. The same items show in the mobile menu.
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import logoImg from "@/app/logo.jpeg";

import { useLeadModal } from "@/context/lead-modal-context";
import { useIsApp } from "@/context/is-app-context";
import { isChromelessPath, isHindiPath, languageTwinHref, pageCta } from "@/lib/nav-context";

// `match`: path prefix that marks the link active, when it differs from href.
type NavLink = { href: string; label: string; match?: string };

// Permit goes to the goods permit page. National, tourist and taxi permit pages are linked
// from there (see rto-service-view.tsx), so the header does not list them.
const LINKS_EN: NavLink[] = [
  { href: "/vltd", label: "VLTD Fitment" },
  { href: "/rto-services/goods-permit", label: "Permit", match: "/rto-services/goods-permit" },
];
const LINKS_HI: NavLink[] = [
  { href: "/hi/vltd/rajasthan", match: "/hi/vltd", label: "VLTD फिटमेंट" },
  { href: "/hi/rto-services/goods-permit", match: "/hi/rto-services/goods-permit", label: "परमिट" },
];

interface NavbarProps {
  /** Whether the navbar should be fixed to the top (default: true) */
  fixed?: boolean;
}

export default function Navbar({ fixed = true }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { openLeadModal } = useLeadModal();
  const isApp = useIsApp();

  // Close mobile menu on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  const isHindi = isHindiPath(pathname);
  const links = isHindi ? LINKS_HI : LINKS_EN;
  const isActive = (l: NavLink) => {
    const p = l.match ?? l.href;
    return pathname === p || pathname.startsWith(p + "/");
  };
  const langHref = languageTwinHref(pathname);
  const cta = pageCta(pathname, isHindi);
  const tagline = isHindi ? "AIS 140 VLTD फिटमेंट" : "AIS 140 VLTD fitment";

  const ctaClass =
    "min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-brand-600 px-4 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";
  const renderCta = (className = "", onDone?: () => void) =>
    cta.kind === "link" ? (
      <a href={cta.href} onClick={onDone} className={`${ctaClass} ${className}`}>{cta.label}</a>
    ) : (
      <button type="button" onClick={() => { onDone?.(); openLeadModal("starter"); }} className={`${ctaClass} ${className}`}>
        {cta.label}
      </button>
    );

  if (isApp || pathname.startsWith("/live/") || isChromelessPath(pathname)) return null;

  const linkCls = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${active ? "bg-brand-50 text-brand-700" : "text-navy-900 hover:bg-surface"}`;

  return (
    <div data-app-hide="true" className={pathname === "/contact" ? "hidden md:block" : undefined}>
      <div className={fixed ? "fixed left-0 right-0 top-0 z-50 flex flex-col" : "relative z-50 flex w-full flex-col"}>
        {menuOpen && (
          <button type="button" aria-label="Close menu" tabIndex={-1} onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-navy-950/40 md:hidden" />
        )}

        <header className="relative border-b border-line bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-2">
              <Link href={isHindi ? "/hi" : "/"} className="flex flex-shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-brand-600">
                <Image src={logoImg} alt="NViQ Bharat logo" width={44} height={44} className="h-11 w-11 flex-none object-contain" priority suppressHydrationWarning />
                <span className="flex flex-col leading-none">
                  <span className="text-xl font-black tracking-tight text-navy-900">
                    NV<span className="text-brand-600">i</span>Q
                  </span>
                  <span className="mt-1 hidden items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-success-700 min-[360px]:flex">
                    {tagline}
                  </span>
                </span>
              </Link>

              {/* Desktop and tablet */}
              <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
                {links.map((l) => (
                  <Link key={l.href} href={l.href} aria-current={isActive(l) ? "page" : undefined} className={linkCls(isActive(l))}>
                    {l.label}
                  </Link>
                ))}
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
                {renderCta("hidden md:inline-flex")}
                <button
                  type="button"
                  className="flex size-11 items-center justify-center rounded-lg text-navy-900 hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand-600 md:hidden"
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

          {/* Mobile menu: the same items as the desktop header */}
          {menuOpen && (
            <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-4 py-4 shadow-lg md:hidden">
              <div className="flex flex-col gap-1">
                {links.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} aria-current={isActive(l) ? "page" : undefined} className={linkCls(isActive(l))}>
                    {l.label}
                  </Link>
                ))}
              </div>
              {renderCta("mt-4 flex w-full", () => setMenuOpen(false))}
            </div>
          )}
        </header>
      </div>
    </div>
  );
}
