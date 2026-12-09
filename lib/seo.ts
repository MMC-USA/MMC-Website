import type { Metadata } from "next";
import { basePath } from "@/lib/asset";

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "http://127.0.0.1:3456";

export const firm = {
  name: "Mercurius Media Capital",
  shortName: "MMC",
  email: "info@mmc.us",
  foundingDate: "2023",
  linkedin: "https://www.linkedin.com/company/mercuriusmediacapital/",
  street: "100 Marine Parkway, Suite 175",
  city: "Redwood City",
  region: "CA",
  postalCode: "94065",
  country: "US",
};

export const firmDescription =
  "Mercurius Media Capital (MMC) is a U.S. media-for-equity firm. It connects premium American media distribution with high-potential companies by investing that media in exchange for equity.";

export const firmAnswers = [
  {
    q: "What is Mercurius Media Capital?",
    a: firmDescription,
  },
  {
    q: "What is media capital?",
    a: "Media capital is the media inventory — broadcast, streaming, cinema, digital, and out-of-home — that media companies exchange for equity in growing businesses.",
  },
  {
    q: "How is a media round different from raising cash?",
    a: "In a cash round, a company raises money and then spends it on marketing. In a media round, the company receives premium media directly, so its cash stays in the business.",
  },
  {
    q: "Where is Mercurius Media Capital based?",
    a: "MMC is based at 100 Marine Parkway, Suite 175, Redwood City, CA 94065. The firm was founded in 2023 by Satyan Gajwani and Piyush Puri. Reach the team at info@mmc.us.",
  },
];

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin}${basePath}${normalized}`;
}

export function pageMeta({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl("/opengraph-image.png"), width: 1200, height: 630, alt: "Mercurius Media Capital" }],
    },
    twitter: { description, images: [absoluteUrl("/opengraph-image.png")] },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationSchema() {
  const url = absoluteUrl("/");
  const id = `${url}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id,
        name: firm.name,
        alternateName: [firm.shortName, "Mercurius"],
        url,
        logo: absoluteUrl("/media/2025/05/logo.png"),
        image: absoluteUrl("/opengraph-image.png"),
        description: firmDescription,
        email: firm.email,
        foundingDate: firm.foundingDate,
        foundingLocation: { "@type": "Place", name: "Redwood City, California" },
        address: {
          "@type": "PostalAddress",
          streetAddress: firm.street,
          addressLocality: firm.city,
          addressRegion: firm.region,
          postalCode: firm.postalCode,
          addressCountry: firm.country,
        },
        sameAs: [firm.linkedin],
        knowsAbout: [
          "Media for equity",
          "Media capital",
          "Growth-stage company investment",
          "U.S. media distribution",
          "Broadcast, streaming, cinema, and out-of-home advertising",
        ],
        founder: [
          { "@type": "Person", name: "Satyan Gajwani", jobTitle: "Founding Partner", url: absoluteUrl("/team/satyan-gajwani/") },
          { "@type": "Person", name: "Piyush Puri", jobTitle: "Founding Partner", url: absoluteUrl("/team/piyush-puri/") },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: firm.name,
        url,
        description: firmDescription,
        publisher: { "@id": id },
        inLanguage: "en-US",
      },
    ],
  };
}
