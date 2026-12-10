// The NViQ VLTD customer app on Google Play (live tracking for vehicles fitted with our AIS 140 device).
// Every link carries a Play install referrer (utm_source / utm_medium / utm_campaign) so Play Console
// "Acquisition" shows which spot on the website brought each install.
export const APP_PACKAGE_ID = "com.nviqbharat.nviqapp";
export const APP_NAME = "NViQ VLTD";

export function appPlayHref(placement: string, lang: "en" | "hi" = "en"): string {
  const referrer = new URLSearchParams({
    utm_source: "naviqbharat.com",
    utm_medium: placement,
    utm_campaign: "website_app_promo",
  }).toString();
  const hl = lang === "hi" ? "hi_IN" : "en_IN";
  return `https://play.google.com/store/apps/details?id=${APP_PACKAGE_ID}&referrer=${encodeURIComponent(referrer)}&hl=${hl}`;
}

/** True for any Google Play link to our app; used by site-wide click tracking. */
export function isAppStoreHref(href: string): boolean {
  return href.includes("play.google.com") && href.includes(APP_PACKAGE_ID);
}
