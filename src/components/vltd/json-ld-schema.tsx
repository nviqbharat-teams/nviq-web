import React from "react";
import { ORGANIZATION_LD } from "@/lib/contact";

interface JsonLdSchemaProps {
  pageTitle: string;
  description: string;
  url: string;
  locationName: string;
  faqs?: { q: string; a: string }[];
  /** false on pages about a place where we do not offer the service. */
  service?: boolean;
  breadcrumbs: { name: string; item: string }[];
}

export default function JsonLdSchema({
  pageTitle,
  description,
  url,
  locationName,
  faqs,
  service = true,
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
  // and no LocalBusiness at the page's own city: the provider is the one real office in
  // Alwar, and areaServed says where we fit. `faqs` must be the FAQs shown on the page. Ratings belong on the real Google Business Profile.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: pageTitle,
    serviceType: "AIS 140 VLTD fitment and Vahan certificate",
    description,
    url,
    areaServed: {
      "@type": "AdministrativeArea",
      name: locationName,
    },
    provider: ORGANIZATION_LD,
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
      {service && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
