import React from "react";
import { SALES_PHONE_E164 } from "@/lib/contact";

interface JsonLdSchemaProps {
  pageTitle: string;
  description: string;
  url: string;
  locationName: string;
  faqs?: { q: string; a: string }[];
  breadcrumbs: { name: string; item: string }[];
}

export default function JsonLdSchema({
  pageTitle,
  description,
  url,
  locationName,
  faqs,
  breadcrumbs,
}: JsonLdSchemaProps) {
  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: b.item,
    })),
  };

  // Service schema. Deliberately no Product + aggregateRating (a fixed rating repeated
  // on every page is "spammy structured data" to Google and can demote the whole site)
  // and no LocalBusiness/AutoRepair (there is no office at each RTO; claiming one
  // invites a doorway-page penalty). Ratings belong on the real Google Business Profile.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: pageTitle,
    serviceType: "AIS 140 VLTD GPS fitment and Vahan certificate",
    description,
    url,
    areaServed: {
      "@type": "AdministrativeArea",
      name: locationName,
    },
    provider: {
      "@type": "Organization",
      "@id": "https://www.naviqbharat.com/#organization",
      name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
      alternateName: "NViQ",
      url: "https://www.naviqbharat.com",
      logo: "https://www.naviqbharat.com/logo.jpeg",
      telephone: SALES_PHONE_E164,
    },
  };

  // FAQPage Schema
  const faqSchema = faqs && faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
