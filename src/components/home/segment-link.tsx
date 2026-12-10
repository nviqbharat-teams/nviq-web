"use client";

// A link that reports segment_select (which buyer type the visitor picked) on click.
import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/track";

export default function SegmentLink({
  href,
  segment,
  kind,
  className,
  children,
  external = false,
}: {
  href: string;
  segment: string;
  kind: "single" | "fleet";
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  const onClick = () => trackEvent("segment_select", { segment, kind });
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
