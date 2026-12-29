// Hero. "photo" = navy with a photo (VLTD pages). "desk" = light service-desk (RTO pages).
// The form or checker goes in `children` and sits beside the text on desktop, below it on phones.
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ crumbs, dark = false }: { crumbs: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", dark ? "text-white/80" : "text-ink-muted")}>
      <ol className="flex flex-wrap items-center gap-1">
        {crumbs.map((c, i) => (
          <li key={c.name} className="flex items-center gap-1">
            {c.href && i < crumbs.length - 1 ? (
              <Link href={c.href} className="underline-offset-4 hover:underline">{c.name}</Link>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.name}</span>
            )}
            {i < crumbs.length - 1 && <ChevronRight className="size-4" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Hero({
  variant = "photo",
  crumbs,
  eyebrow,
  title,
  highlight,
  intro,
  points,
  image,
  imageAlt = "",
  actions,
  children,
}: {
  variant?: "photo" | "desk";
  crumbs?: Crumb[];
  eyebrow?: string;
  /** The H1. Answer the main question in `intro`, the first paragraph. */
  title: string;
  /** A phrase inside `title` shown in amber (photo) or brand blue (desk). */
  highlight?: string;
  intro: string;
  points?: string[];
  /** Photo variant: a real fitment photo (own or licensed, see IMAGES.md). */
  image?: StaticImageData | string;
  imageAlt?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const dark = variant === "photo";
  const i = highlight ? title.indexOf(highlight) : -1;
  const heading =
    i >= 0 ? (
      <>
        {title.slice(0, i)}
        <span className={dark ? "text-amber-accent" : "text-brand-600"}>{highlight}</span>
        {title.slice(i + highlight!.length)}
      </>
    ) : (
      title
    );

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden pt-16", // clears the fixed 64px header
        dark ? "bg-navy-900 text-white" : "border-b border-line bg-surface text-ink",
      )}
    >
      {dark && image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/60" aria-hidden="true" />
        </>
      )}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8 lg:py-16">
        <div className="min-w-0">
          {crumbs && <div className="mb-4"><Breadcrumbs crumbs={crumbs} dark={dark} /></div>}
          {eyebrow && (
            <p className={cn("mb-2 text-sm font-semibold uppercase tracking-wider", dark ? "text-white/80" : "text-brand-600")}>{eyebrow}</p>
          )}
          <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">{heading}</h1>
          <p className={cn("mt-4 max-w-xl text-lg leading-relaxed", dark ? "text-white/90" : "text-ink-muted")}>{intro}</p>
          {points && (
            <ul className="mt-6 grid gap-2 text-base">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className={cn("mt-2 size-2 flex-none rounded-full", dark ? "bg-amber-accent" : "bg-brand-600")} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          {actions && <div className="mt-6 flex flex-wrap gap-4">{actions}</div>}
        </div>
        {children && <div className="min-w-0 self-start">{children}</div>}
      </div>
    </section>
  );
}
