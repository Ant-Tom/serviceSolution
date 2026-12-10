import { company } from "@/content/site";
import { absoluteUrl, siteUrl } from "@/lib/seo";

/** Структурированные данные Schema.org для Яндекса и Google. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Экранируем «<», чтобы текст не мог закрыть тег script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationId = `${siteUrl}/#organization`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": organizationId,
  name: company.fullName,
  alternateName: company.name,
  description: company.tagline,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icon.svg"),
  image: absoluteUrl("/opengraph-image"),
  telephone: company.phone,
  email: company.email,
  foundingDate: String(company.since),
  address: {
    "@type": "PostalAddress",
    streetAddress: "пр. Ямашева, 37А",
    addressLocality: "Казань",
    addressRegion: "Республика Татарстан",
    addressCountry: "RU",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  areaServed: "Россия",
};

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
