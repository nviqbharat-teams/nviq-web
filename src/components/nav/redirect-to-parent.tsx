"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// Sends a visitor on a missing URL one level up: /vltd/rajasthan/nowhere -> /vltd/rajasthan.
// If the parent is missing too, that page's not-found runs this again, so the visitor
// ends on the nearest real page, or the home page.
//
// Done in the browser on purpose: reading the URL on the server (headers()) in the root
// not-found made every route in the app dynamic, so no page could be served from cache.
// Crawlers still get a real 404 status (with noindex) for the missing URL.
export default function RedirectToParent() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const segments = (pathname || "").split("/").filter(Boolean);
    if (segments.length === 0) return; // never redirect "/" to itself
    segments.pop();
    router.replace("/" + segments.join("/"));
  }, [pathname, router]);

  return null;
}
