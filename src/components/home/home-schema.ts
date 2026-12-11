// JSON-LD for the home pages (/ and /hi): WebSite, the company as a LocalBusiness
// (same address as the footer, Contact page and Google Business Profile: keep all four
// identical), the VLTD Product (with an Offer once a public starting price is set in
// src/lib/pricing.ts), the fitment Service, and FAQPage for the questions on the page.
import { SALES_PHONE_DISPLAY, SAME_AS } from "@/lib/contact";
import { STARTING_PRICE_INR } from "@/lib/pricing";

const SITE = "https://www.naviqbharat.com";

export function homeJsonLd(faqs: { q: string; a: string }[], lang: "en" | "hi" = "en") {
  const pageUrl = lang === "hi" ? `${SITE}/hi` : SITE;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "NViQ Bharat",
        description: "AIS 140 VLTD & Mines VLTD Tracker Platform India",
        inLanguage: ["en-IN", "hi-IN"],
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE}/vltd?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE}/#organization`,
        name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
        alternateName: "NViQ Bharat",
        url: SITE,
        logo: `${SITE}/logo.jpeg`,
        image: `${SITE}/logo.jpeg`,
        telephone: SALES_PHONE_DISPLAY,
        address: {
          "@type": "PostalAddress",
          streetAddress: "320, 3rd floor, Wonder Mall, Company Bagh Road, Katla, Sector 7",
          addressLocality: "Alwar",
          addressRegion: "Rajasthan",
          postalCode: "301001",
          addressCountry: "IN",
        },
        // Hours as stated on the site (FAQ, footer): Monday to Saturday, 9 am to 7 pm.
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        areaServed: ["Rajasthan", "Delhi", "Haryana", "Punjab", "Chandigarh", "Uttar Pradesh", "Uttarakhand", "Himachal Pradesh", "Jammu and Kashmir", "Ladakh", "Gujarat", "Bihar", "India"],
        ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SALES_PHONE_DISPLAY,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "Hindi"],
          },
        ],
      },
      // Google rejects a Product without offers, review or aggregateRating, so the
      // Product is emitted only once a real starting price is set in lib/pricing.ts.
      // Never add made-up ratings or reviews to fill the gap.
      ...(STARTING_PRICE_INR
        ? [
            {
              "@type": "Product",
              "@id": `${SITE}/#vltd-product`,
              name: "NViQ AIS 140 VLTD & Mines VLTD Tracker",
              image: `${SITE}/logo.jpeg`,
              description:
                "Government-approved AIS 140 VLTD tracker for commercial vehicles, mining tippers, and dumpers with an emergency panic button and Vahan 4.0 sync.",
              brand: { "@type": "Brand", name: "NViQ" },
              offers: {
                "@type": "Offer",
                price: STARTING_PRICE_INR,
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
                url: pageUrl,
                seller: { "@id": `${SITE}/#organization` },
                description: "Yearly plan per vehicle: device with panic button, 1-year SIM and data, doorstep fitting, Vahan and mining portal activation, NViQ app.",
              },
            },
          ]
        : []),
      {
        "@type": "Service",
        "@id": `${SITE}/#vltd-service`,
        name: "AIS 140 VLTD Fitment & Mining Portal Whitelist Certification",
        serviceType: "Automotive VLTD Tracking & Compliance Certification",
        provider: { "@id": `${SITE}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
        description:
          "Doorstep installation of ARAI/ICAT certified AIS 140 devices with certificate upload to Vahan 4.0 and state mining portals (Rajasthan DMG, MP Khanij, Gujarat i-Khanij, Haryana e-Ravanna) in about 1 hour.",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
